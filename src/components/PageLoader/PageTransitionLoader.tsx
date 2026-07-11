"use client";

import { useEffect, useState } from "react";
import { PageLoader } from "@/components/PageLoader/PageLoader";

const pageLoaderLinkSelector = "a[data-page-loader-link]";
const pageLoaderFormSelector = "form[data-page-loader-form]";

function clickShouldNavigate(event: MouseEvent) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function linkShouldShowLoader(anchor: HTMLAnchorElement) {
  if (anchor.target && anchor.target !== "_self") {
    return false;
  }

  if (anchor.hasAttribute("download")) {
    return false;
  }

  const nextUrl = new URL(anchor.href, window.location.href);

  if (nextUrl.origin !== window.location.origin) {
    return false;
  }

  const currentUrl = new URL(window.location.href);
  const nextRoute = `${nextUrl.pathname}${nextUrl.search}`;
  const currentRoute = `${currentUrl.pathname}${currentUrl.search}`;

  return nextRoute !== currentRoute;
}

export function PageTransitionLoader() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!clickShouldNavigate(event)) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>(pageLoaderLinkSelector);

      if (!anchor || !linkShouldShowLoader(anchor)) {
        return;
      }

      event.preventDefault();
      setIsLoading(true);

      window.requestAnimationFrame(() => {
        window.location.assign(anchor.href);
      });
    }

    function handleSubmit(event: SubmitEvent) {
      const target = event.target;

      if (
        target instanceof HTMLFormElement &&
        target.matches(pageLoaderFormSelector)
      ) {
        setIsLoading(true);
      }
    }

    function handlePageShow() {
      setIsLoading(false);
    }

    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit, true);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit, true);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  return isLoading ? <PageLoader /> : null;
}

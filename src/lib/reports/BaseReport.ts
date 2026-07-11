import { formatAppDateTime } from "@/lib/date-format";

export type ReportRow = {
  id: string;
  values: {
    label: string;
    value: string;
    updatedAt: string;
  };
};

export abstract class BaseReport {
  private readonly title: string;
  private readonly generatedAt: Date;

  constructor(title: string, generatedAt = new Date()) {
    this.title = title;
    this.generatedAt = generatedAt;
  }

  getTitle() {
    return this.title;
  }

  getGeneratedAt() {
    return this.generatedAt;
  }

  getFormattedGeneratedAt() {
    return formatAppDateTime(this.generatedAt);
  }

  protected formatDateTime(date: Date) {
    return formatAppDateTime(date);
  }

  abstract generateRows(): ReportRow[];
}

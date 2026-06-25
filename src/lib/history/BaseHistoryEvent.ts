export type ContactHistoryChange = {
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
};

export abstract class BaseHistoryEvent {
  protected normalizeValue(value: unknown) {
    if (value === null || value === undefined) {
      return null;
    }

    const stringValue = String(value).trim();

    return stringValue.length > 0 ? stringValue : null;
  }

  protected valuesAreDifferent(oldValue: unknown, newValue: unknown) {
    return this.normalizeValue(oldValue) !== this.normalizeValue(newValue);
  }

  protected createChange(
    fieldName: string,
    oldValue: unknown,
    newValue: unknown,
  ): ContactHistoryChange {
    return {
      fieldName,
      oldValue: this.normalizeValue(oldValue),
      newValue: this.normalizeValue(newValue),
    };
  }

  abstract getChanges(): ContactHistoryChange[];
}

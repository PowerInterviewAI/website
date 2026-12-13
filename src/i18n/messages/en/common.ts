import type { PluralForms } from '@/i18n/format';

/** Strings reused across sections. */
export const common = {
  step: 'Step {n}',
  languageNoun: { one: 'interview language', other: 'interview languages' } as PluralForms,
};

export type Common = typeof common;

export interface LTReplacement {
  value: string;
}

export interface LTRule {
  id: string;
  description: string;
  category: { id: string; name: string };
}

export interface LTMatch {
  message: string;
  offset: number;
  length: number;
  replacements: LTReplacement[];
  rule: LTRule;
}

export interface CheckResult {
  matches: LTMatch[];
}

export interface TextSegment {
  text: string;
  isDiff: boolean;
  isError: boolean;
  errorMessage: string;
  errorReplacements: string[];
}

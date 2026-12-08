type PasswordRuleId = "length" | "uppercase" | "lowercase";

type PasswordRule = {
  id: PasswordRuleId;
  label: string;
  test: (value: string) => boolean;
};

type PasswordRuleResult = PasswordRule & {
  passed: boolean;
};

const passwordRules: PasswordRule[] = [
  {
    id: "length",
    label: "At least 6 characters",
    test: (value) => value.length >= 6,
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    id: "lowercase",
    label: "One lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
];

const validatePassword = (value: string): PasswordRuleResult[] =>
  passwordRules.map((rule) => ({ ...rule, passed: rule.test(value) }));

const isPasswordValid = (results: PasswordRuleResult[]): boolean =>
  results.every((rule) => rule.passed);

const formatPasswordRequirements = (results: PasswordRuleResult[]): string => {
  const unmet = results
    .filter((rule) => !rule.passed)
    .map((rule) => rule.label.toLowerCase());

  if (unmet.length === 0) {
    return "";
  }

  if (unmet.length === 1) {
    return `Password must include ${unmet[0]}.`;
  }

  const head = unmet.slice(0, -1).join(", ");
  const tail = unmet[unmet.length - 1];

  return `Password must include ${head} and ${tail}.`;
};

export { formatPasswordRequirements, isPasswordValid, validatePassword };
export type { PasswordRule, PasswordRuleId, PasswordRuleResult };

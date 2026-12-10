type SignInValues = {
  email: string;
  password: string;
};

type SignInField = keyof SignInValues;

type SignInFieldErrors = Partial<Record<SignInField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateSignIn = (values: SignInValues): SignInFieldErrors => {
  const errors: SignInFieldErrors = {};

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Enter your password.";
  }

  return errors;
};

export { validateSignIn };
export type { SignInField, SignInFieldErrors, SignInValues };

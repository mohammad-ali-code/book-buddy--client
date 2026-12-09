type SignUpValues = {
  name: string;
  email: string;
  image: string;
};

type SignUpField = keyof SignUpValues;

type SignUpFieldErrors = Partial<Record<SignUpField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const validateSignUp = (values: SignUpValues): SignUpFieldErrors => {
  const errors: SignUpFieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const image = values.image.trim();
  if (!image) {
    errors.image = "Enter a link to your profile photo.";
  } else if (!isHttpUrl(image)) {
    errors.image = "Enter a valid http(s) image URL.";
  }

  return errors;
};

export { validateSignUp };
export type { SignUpField, SignUpFieldErrors, SignUpValues };

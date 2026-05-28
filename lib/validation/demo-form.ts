export type DemoFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
};

export type DemoFormErrors = Partial<Record<keyof DemoFormData, string>>;

const NAME_PATTERN = /^[a-zA-Z\s'-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateDemoForm(data: DemoFormData): DemoFormErrors {
  const errors: DemoFormErrors = {};
  const firstName = data.firstName.trim();
  const lastName = data.lastName.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const companyName = data.companyName.trim();

  if (!firstName) {
    errors.firstName = "First name is required";
  } else if (firstName.length < 2) {
    errors.firstName = "First name must be at least 2 characters";
  } else if (!NAME_PATTERN.test(firstName)) {
    errors.firstName = "First name contains invalid characters";
  }

  if (lastName) {
    if (lastName.length < 2) {
      errors.lastName = "Last name must be at least 2 characters";
    } else if (!NAME_PATTERN.test(lastName)) {
      errors.lastName = "Last name contains invalid characters";
    }
  }

  if (!email) {
    errors.email = "Work email is required";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      errors.phone = "Please enter a valid phone number (10 digits)";
    }
  }

  if (companyName) {
    if (companyName.length < 2) {
      errors.companyName = "Company name must be at least 2 characters";
    } else if (companyName.length > 100) {
      errors.companyName = "Company name must be 100 characters or fewer";
    }
  }

  return errors;
}

export function hasDemoFormErrors(errors: DemoFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

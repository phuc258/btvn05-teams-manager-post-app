export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  gender: "male" | "female" | "other";
  birthday: string;
}

export interface UpdateUserFormData {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  gender: "male" | "female" | "other";
  birthday: string;
  avatar: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

// Validate email format
export const validateEmail = (email: string): string => {
  if (!email.trim()) {
    return "Email không được để trống";
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    return "Email không hợp lệ";
  }
  return "";
};

// Validate password
export const validatePassword = (password: string): string => {
  if (!password) {
    return "Mật khẩu không được để trống";
  }
  if (password.length < 6) {
    return "Mật khẩu phải có ít nhất 6 ký tự";
  }
  return "";
};

// Validate name
export const validateName = (name: string): string => {
  if (!name.trim()) {
    return "Tên không được để trống";
  }
  if (name.trim().length < 2) {
    return "Tên phải có ít nhất 2 ký tự";
  }
  return "";
};

// Validate phone number
export const validatePhoneNumber = (phoneNumber: string): string => {
  if (phoneNumber && !/^[0-9]{10,11}$/.test(phoneNumber)) {
    return "Số điện thoại phải có 10-11 chữ số";
  }
  return "";
};

// Validate confirm password
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): string => {
  if (!confirmPassword) {
    return "Vui lòng xác nhận mật khẩu";
  }
  if (password !== confirmPassword) {
    return "Mật khẩu không khớp";
  }
  return "";
};

// Validate login form
export const validateLoginForm = (
  formData: LoginFormData,
): ValidationErrors => {
  const errors: ValidationErrors = {
    email: "",
    password: "",
  };

  errors.email = validateEmail(formData.email);
  errors.password = validatePassword(formData.password);

  return errors;
};

// Validate register form
export const validateRegisterForm = (
  formData: RegisterFormData,
): ValidationErrors => {
  const errors: ValidationErrors = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    birthday: "",
  };

  errors.name = validateName(formData.name);
  errors.email = validateEmail(formData.email);
  errors.password = validatePassword(formData.password);
  errors.confirmPassword = validateConfirmPassword(
    formData.password,
    formData.confirmPassword,
  );
  errors.phoneNumber = validatePhoneNumber(formData.phoneNumber);

  return errors;
};

// Check if form has any errors
export const hasErrors = (errors: ValidationErrors): boolean => {
  return Object.values(errors).some((error) => error !== "");
};

// Validate update user form
export const validateUpdateUserForm = (
  formData: UpdateUserFormData,
): ValidationErrors => {
  const errors: ValidationErrors = {
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    avatar: "",
  };

  errors.name = validateName(formData.name);
  errors.email = validateEmail(formData.email);
  errors.password = validatePassword(formData.password);
  errors.phoneNumber = validatePhoneNumber(formData.phoneNumber);

  return errors;
};

// Validation rules for react-hook-form
export const userUpdateValidationRules = {
  name: {
    required: "Tên không được để trống",
    minLength: {
      value: 2,
      message: "Tên phải có ít nhất 2 ký tự",
    },
  },
  email: {
    required: "Email không được để trống",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "Email không hợp lệ",
    },
  },
  password: {
    required: "Mật khẩu không được để trống",
    minLength: {
      value: 6,
      message: "Mật khẩu phải có ít nhất 6 ký tự",
    },
  },
  phoneNumber: {
    pattern: {
      value: /^[0-9]{10,11}$/,
      message: "Số điện thoại phải có 10-11 chữ số",
    },
  },
};

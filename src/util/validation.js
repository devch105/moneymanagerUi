  export const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) return "Please enter a valid email address";

    return null;
  };

  export const validatePassword = (password) => {
    if (!password.trim()) return "Password is required";

    if (password.length < 8) return "Password must be at least 8 characters";

    if (!/[A-Z]/.test(password))
      return "Password must contain an uppercase letter";

    if (!/[a-z]/.test(password))
      return "Password must contain a lowercase letter";

    if (!/\d/.test(password)) return "Password must contain a number";

    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password))
      return "Password must contain a special character";

    return null;
  };
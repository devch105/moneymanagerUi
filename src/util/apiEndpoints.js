export const BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

export const API_ENDPOINTS = {
  LOGIN: `${BASE_URL}/login`,
  REGISTER: `${BASE_URL}/register`,
  RESEND_VERIFICATION: `${BASE_URL}/resend-verification`,
  CLOUDINARY_UPLOAD: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`,
  USER_INFO: `${BASE_URL}/profile`,
  GET_ALL_CATEGORIES: `${BASE_URL}/categories`,
  ADD_CATEGORY: `${BASE_URL}/categories/create`,
  UPDATE_CATEGORY: `${BASE_URL}/categories`,
  DELETE_CATEGORY:`${BASE_URL}/categories`,
  GET_ALL_INCOME: `${BASE_URL}/incomes`,
  CATEGORY_BY_TYPE: (type) =>
    `${BASE_URL}/categories/${type}`,
  ADD_INCOME: `${BASE_URL}/incomes`,
  DELETE_INCOME: (incomeId) =>
    `${BASE_URL}/incomes/${incomeId}`,
  INCOME_EXCEL_DOWNLOAD:
    `${BASE_URL}/excel/download/income`,
  EMAIL_INCOME:
    `${BASE_URL}/email/income-excel`,
  GET_ALL_EXPENSE: `${BASE_URL}/expenses`,
  DELETE_EXPENSE: (expenseId) => `${BASE_URL}/expenses/${expenseId}`,
  ADD_EXPENSE: `${BASE_URL}/expenses`,
  EXPENSE_EXCEL_DOWNLOAD:
    `${BASE_URL}/excel/download/expense`,
  EXPENSE_EMAIL:
    `${BASE_URL}/email/expense-excel`,
  APPLY_FILTERS:
     `${BASE_URL}/filter`,
  DASHBOARD_DATA:`${BASE_URL}/dashboard`,
  ACTIVATE_ACCOUNT: (token) => `${BASE_URL}/activate?token=${token}`,
  GET_INCOME_BY_MONTH: (year,month) => `${BASE_URL}/incomes/${year}/${month}`,
  GET_EXPENSE_BY_MONTH: (year,month) => `${BASE_URL}/expenses/${year}/${month}`,
  UPDATE_PROFILE: `${BASE_URL}/update`,
  OTP_VERIFY: `${BASE_URL}/verify-otp`,
};
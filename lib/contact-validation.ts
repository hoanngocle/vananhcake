export type ContactValues = { name: string; email: string; phone: string; subject: string; message: string };
export function validateContact(values: ContactValues): Partial<Record<keyof ContactValues, string>> {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  for (const key of ['name','email','phone','subject','message'] as const) {
    if (!values[key].trim()) errors[key] = 'Vui lòng điền thông tin này.';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Vui lòng nhập email hợp lệ.';
  const digits = values.phone.replace(/\D/g, '');
  if (values.phone.trim() && (!/^\+?[\d\s().-]+$/.test(values.phone.trim()) || digits.length < 9 || digits.length > 15)) errors.phone = 'Vui lòng nhập số điện thoại hợp lệ.';
  return errors;
}

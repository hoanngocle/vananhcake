import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../lib/contact-validation.ts';

const valid = { name: 'Vân Anh', email: 'anh@example.com', phone: '0901234567', subject: 'Tư vấn bánh', message: 'Tôi muốn hỏi về các loại bánh.' };
test('accept a complete contact message', () => assert.deepEqual(validateContact(valid), {}));
test('all empty fields are identified', () => {
  const errors = validateContact({ name:' ',email:'',phone:'',subject:'',message:'' });
  assert.equal(Object.keys(errors).length, 5);
});
test('reject malformed email and phone', () => {
  const errors = validateContact({ ...valid, email:'bad@', phone:'abc' });
  assert.ok(errors.email); assert.ok(errors.phone);
});
test('accept international phone formatting and trim input', () => {
  assert.deepEqual(validateContact({ ...valid, email:' anh@example.com ', phone:'+84 (90) 123-4567' }), {});
});

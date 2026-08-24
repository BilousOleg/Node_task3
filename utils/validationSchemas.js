const yup = require('yup');

const NAME_VALIDATION_SCHEMA = yup.string().trim().min(2).max(32);

const EMAIL_VALIDATION_SCHEMA = yup.string().email();

const TEL_VALIDATION_SCHEMA = yup
  .string()
  .matches(/^\+\d{12}$/, 'Tel must be like +XX XXX XXX XX XX');

module.exports.CREATE_CUSTOMER_VALIDATION_SCHEMA = yup.object({
  firstName: NAME_VALIDATION_SCHEMA.required(),
  lastName: NAME_VALIDATION_SCHEMA.required(),
  email: EMAIL_VALIDATION_SCHEMA,
  tel: TEL_VALIDATION_SCHEMA,
});

module.exports.UPDATE_CUSTOMER_VALIDATION_SCHEMA = yup.object({
  firstName: NAME_VALIDATION_SCHEMA,
  lastName: NAME_VALIDATION_SCHEMA,
  email: EMAIL_VALIDATION_SCHEMA,
  tel: TEL_VALIDATION_SCHEMA,
});

module.exports.PAGINATION_VALIDATION_SCHEMA = yup.object({
  page: yup
    .number()
    .typeError('Page must be a number')
    .integer('Page must be an integer')
    .min(1, 'Page must be greater than 0')
    .default(1),

  results: yup
    .number()
    .typeError('Results must be a number')
    .integer('Results must be an integer')
    .min(1, 'Results must be greater than 0')
    .max(100, 'Results must not exceed 100')
    .default(10),
});

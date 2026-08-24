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

module.exports.CUSTOMER_PHONES_VALIDATION_SCHEMA = yup
  .object({
    brand: yup.string().trim().min(1, 'Brand cannot be empty'),
    startDate: yup.date().typeError('startDate must be a valid date'),
    endDate: yup.date().typeError('endDate must be a valid date'),
  })
  // окрема частина перевірок, яка оброблює весь об'єкт схеми, перевіряючи
  // відсутність або одночасну наявність і startDate, і endDate (а також порівнює їх)
  .test('date-range', function (value) {
    const { startDate, endDate } = value;

    if (!startDate && !endDate) {
      return true;
    }

    if (!startDate) {
      return this.createError({
        path: 'startDate',
        message: 'startDate is required when endDate is provided',
      });
    }

    if (!endDate) {
      return this.createError({
        path: 'endDate',
        message: 'endDate is required when startDate is provided',
      });
    }

    if (endDate < startDate) {
      return this.createError({
        path: 'endDate',
        message: 'endDate must be greater than or equal to startDate',
      });
    }

    return true;
  });

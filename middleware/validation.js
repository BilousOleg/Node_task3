const {
  CREATE_CUSTOMER_VALIDATION_SCHEMA,
  PAGINATION_VALIDATION_SCHEMA,
  UPDATE_CUSTOMER_VALIDATION_SCHEMA,
  CUSTOMER_PHONES_VALIDATION_SCHEMA,
} = require('../utils/validationSchemas');

module.exports.validateCustomerOnCreate = async (req, res, next) => {
  const { body } = req;

  try {
    req.body = await CREATE_CUSTOMER_VALIDATION_SCHEMA.validate(body);

    next();
  } catch (err) {
    next(err);
  }
};

module.exports.validatePagination = async (req, res, next) => {
  try {
    req.query = await PAGINATION_VALIDATION_SCHEMA.validate(req.query);

    next();
  } catch (err) {
    next(err);
  }
};

module.exports.validateCustomerOnUpdate = async (req, res, next) => {
  const { body } = req;

  try {
    req.body = await UPDATE_CUSTOMER_VALIDATION_SCHEMA.validate(body);

    next();
  } catch (err) {
    next(err);
  }
};

module.exports.validateCustomerPhonesQuery = async (req, res, next) => {
  try {
    req.query = await CUSTOMER_PHONES_VALIDATION_SCHEMA.validate(req.query, {
      abortEarly: true,
    });

    next();
  } catch (err) {
    next(err);
  }
};

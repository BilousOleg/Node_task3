const { ValidationError } = require('yup');

module.exports.validationErrorHandler = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(422).send({ message: err.errors[0] });
  }
  next(err);
};

// Вирішив обробляти випадок foreign_key_violation у окремому middleware, а не в контролері
module.exports.databaseErrorHandler = (err, req, res, next) => {
  if (err.code === '23503') {
    return next(createError(409, 'Operation conflicts with related data'));
  }

  next(err);
};

module.exports.errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return;
  }
  console.log('err :>> ', err);
  res.status(err.status ?? 500).send(err.message ?? 'Server Error');
};

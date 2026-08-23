const createError = require('http-errors');
const { Customer } = require('./../models');

module.exports.createCustomer = async (req, res, next) => {
  const { body } = req;

  try {
    const createdCustomer = await Customer.create(body);
    if (!createdCustomer) {
      return next(createError(400, 'Something went wrong'));
    }
    res.status(201).send(createdCustomer);
  } catch (err) {
    next(createError(500, 'Server Error'));
  }
};

module.exports.getAllCustomers = async (req, res, next) => {
  const { pagination } = req;
  try {
    const foundCustomers = await Customer.getAll(pagination);
    res.status(200).send(foundCustomers);
  } catch (err) {
    next(createError(500, 'Server Error'));
  }
};

module.exports.getByIdCustomer = async (req, res, next) => {
  const { id } = req.params;

  try {
    const foundCustomer = await Customer.getById(id);

    if (!foundCustomer) {
      // TODO createHttpError
      return next(createError(404, 'Customer Not Found'));
    }

    res.status(200).send(foundCustomer);
  } catch (err) {
    next(createError(500, 'Server Error'));
  }
};

module.exports.updateByIdCustomer = async (req, res, next) => {
  const {
    params: { id },
    body,
  } = req;

  try {
    const foundCustomer = await Customer.updateById(id, body);

    if (!foundCustomer) {
      return next(createError(404, 'Customer Not Found'));
    }

    res.status(200).send(foundCustomer);
  } catch (err) {
    next(err);
  }
};

module.exports.deleteByIdCustomer = async (req, res, next) => {
  const { id } = req.params;

  try {
    const foundCustomer = await Customer.deleteById(id);

    if (!foundCustomer) {
      return next(createError(404, 'Customer Not Found'));
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

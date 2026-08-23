const createError = require('http-errors');
const { Phone } = require('../models');

module.exports.getAllPhones = async (req, res, next) => {
  const { pagination } = req;

  try {
    const foundCustomers = await Phone.getAll(pagination);
    res.status(200).send(foundCustomers);
  } catch (err) {
    next(createError(500, 'Server Error'));
  }
};

module.exports.getCustomerPhones = async (req, res, next) => {
  const { id } = req.params;
  const { brand, startDate, endDate } = req.query;

  try {
    if ((startDate && !endDate) || (!startDate && endDate)) {
      return next(createError(400, 'Both startDate and endDate are required'));
    }

    const foundPhones = await Phone.getCustomerPhones(id, {
      brand,
      startDate,
      endDate,
    });

    res.status(200).send(foundPhones);
  } catch (err) {
    next(createError(500, 'Server Error'));
  }
};

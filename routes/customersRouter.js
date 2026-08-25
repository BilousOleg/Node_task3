const { Router } = require('express');
const { customerControllers, phoneControllers } = require('./../controllers');
const { validation, pagination } = require('../middleware');

// /api/customers
const customersRouter = Router();

customersRouter
  .route('/')
  .post(validation.validateCustomerOnCreate, customerControllers.createCustomer)
  .get(
    validation.validatePagination,
    pagination.paginateEntity,
    customerControllers.getAllCustomers
  );

customersRouter
  .route('/:id')
  .get(customerControllers.getByIdCustomer)
  .patch(
    validation.validateCustomerOnUpdate,
    customerControllers.updateByIdCustomer
  )
  .delete(customerControllers.deleteByIdCustomer);

// Розумію, що, можливо, під такий шлях можна було створити окремий роутер, але вирішив залишити тут, адже endpoint всього один.
customersRouter
  .route('/:id/phones')
  .get(
    validation.validateCustomerPhonesQuery,
    phoneControllers.getCustomerPhones
  );

module.exports = customersRouter;

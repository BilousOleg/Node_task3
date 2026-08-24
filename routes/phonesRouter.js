const { Router } = require('express');
const { pagination, validation } = require('../middleware');
const { phoneControllers } = require('../controllers');

// /api/phones
const phonesRouter = Router();

phonesRouter
  .route('/')
  .get(
    validation.validatePagination,
    pagination.paginateEntity,
    phoneControllers.getAllPhones
  );

module.exports = phonesRouter;

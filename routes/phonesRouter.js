const { Router } = require('express');
const { pagination } = require('../middleware');
const { phoneControllers } = require('../controllers');

// /api/phones
const phonesRouter = Router();

phonesRouter
  .route('/')
  .get(pagination.paginatePhone, phoneControllers.getAllPhones);

module.exports = phonesRouter;

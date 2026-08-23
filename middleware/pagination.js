module.exports.paginateCustomer = (req, res, next) => {
  // page, results => limit, offset
  const { page = 1, results = 10 } = req.query;

  const pagination = {
    limit: Number(results),
    offset: (page - 1) * results,
  };

  req.pagination = pagination;

  next();
};

// Функції майже ідентичні (інша назва та дефолтні значення), тому можна було б зробити одну параметризовану, але поки так

module.exports.paginatePhone = (req, res, next) => {
  // page, results => limit, offset
  const { page = 1, results = 8 } = req.query;

  const pagination = {
    limit: Number(results),
    offset: (page - 1) * results,
  };

  req.pagination = pagination;

  next();
};

module.exports.paginateEntity = (req, res, next) => {
  // page, results => limit, offset
  const { page, results } = req.query;

  req.pagination = {
    limit: results,
    offset: (page - 1) * results,
  };

  next();
};

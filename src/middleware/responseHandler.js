const responseHandler = (req, res, next) => {
  // 1. Response Sukses Standar
  res.success = (data = null, message = 'Success', statusCode = 200) => {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  };

  // 2. Response Gagal / Error
  res.error = (message = 'Internal Server Error', statusCode = 500, errors = null) => {
    const response = {
      success: false,
      message,
    };

    // Jika ada detail error tambahan (seperti error validasi Zod)
    if (errors) {
      response.errors = errors;
    }

    return res.status(statusCode).json(response);
  };

  // 3. Response Sukses dengan Paginasi Data
  res.successPagination = (data = [], paginationOpts = {}, message = 'Success') => {
    const { page = 1, limit = 10, totalItems = 0 } = paginationOpts;
    const totalPages = Math.ceil(totalItems / limit);

    return res.status(200).json({
      success: true,
      message,
      data,
      meta: {
        currentPage: Number(page),
        perPage: Number(limit),
        totalItems: Number(totalItems),
        totalPages: totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    });
  };

  next();
};

module.exports = responseHandler;
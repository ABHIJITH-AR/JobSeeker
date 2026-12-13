const { validationResult } = require('express-validator');
const { cleanupRequestFiles } = require('./upload');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Multer has already written any uploaded files to disk before this
    // middleware runs. If the request body is invalid, remove them so we do
    // not leave orphaned logos / notification PDFs behind.
    cleanupRequestFiles(req);
    return res.status(422).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  return next();
}

module.exports = validate;

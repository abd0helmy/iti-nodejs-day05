import { CustomError } from '../utils/CustomError.util.js';

export default function notFound(req, res, next) {
  next(new CustomError(`Route ${req.originalUrl} not found`, 404));
}


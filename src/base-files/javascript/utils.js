export function generateJavaScriptAPIResponse() {
  return `// API Response utility class

class APIResponse {
  constructor(statusCode, data, message = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }

  // Static factory methods
  static success(data, message = 'Success', statusCode = 200) {
    return new APIResponse(statusCode, data, message);
  }

  static created(data, message = 'Resource created successfully') {
    return new APIResponse(201, data, message);
  }

  static noContent(message = 'No content') {
    return new APIResponse(204, null, message);
  }

  // Send response
  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }
}

export default APIResponse;
`;
}

export function generateJavaScriptAPIError() {
  return `// API Error utility class

class APIError extends Error {
  constructor(statusCode, message, isOperational = true, stack = '') {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.success = false;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  // Static factory methods for common errors
  static badRequest(message = 'Bad Request') {
    return new APIError(400, message);
  }

  static unauthorized(message = 'Unauthorized') {
    return new APIError(401, message);
  }

  static forbidden(message = 'Forbidden') {
    return new APIError(403, message);
  }

  static notFound(message = 'Resource not found') {
    return new APIError(404, message);
  }

  static conflict(message = 'Conflict') {
    return new APIError(409, message);
  }

  static unprocessableEntity(message = 'Unprocessable Entity') {
    return new APIError(422, message);
  }

  static tooManyRequests(message = 'Too many requests') {
    return new APIError(429, message);
  }

  static internal(message = 'Internal Server Error') {
    return new APIError(500, message, false);
  }

  static serviceUnavailable(message = 'Service Unavailable') {
    return new APIError(503, message, false);
  }
}

export default APIError;
`;
}

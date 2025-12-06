export function generateTypeScriptAPIResponse() {
  return `// API Response utility class

class APIResponse<T = any> {
  statusCode: number;
  data: T | null;
  message: string;
  success: boolean;

  constructor(statusCode: number, data: T | null, message: string = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }

  // Static factory methods
  static success<T>(data: T, message: string = 'Success', statusCode: number = 200): APIResponse<T> {
    return new APIResponse(statusCode, data, message);
  }

  static created<T>(data: T, message: string = 'Resource created successfully'): APIResponse<T> {
    return new APIResponse(201, data, message);
  }

  static noContent(message: string = 'No content'): APIResponse<null> {
    return new APIResponse(204, null, message);
  }

  // Send response
  send(res: any): any {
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

export function generateTypeScriptAPIError() {
  return `// API Error utility class

class APIError extends Error {
  statusCode: number;
  isOperational: boolean;
  success: boolean;

  constructor(statusCode: number, message: string, isOperational: boolean = true, stack: string = '') {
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
  static badRequest(message: string = 'Bad Request'): APIError {
    return new APIError(400, message);
  }

  static unauthorized(message: string = 'Unauthorized'): APIError {
    return new APIError(401, message);
  }

  static forbidden(message: string = 'Forbidden'): APIError {
    return new APIError(403, message);
  }

  static notFound(message: string = 'Resource not found'): APIError {
    return new APIError(404, message);
  }

  static conflict(message: string = 'Conflict'): APIError {
    return new APIError(409, message);
  }

  static unprocessableEntity(message: string = 'Unprocessable Entity'): APIError {
    return new APIError(422, message);
  }

  static tooManyRequests(message: string = 'Too many requests'): APIError {
    return new APIError(429, message);
  }

  static internal(message: string = 'Internal Server Error'): APIError {
    return new APIError(500, message, false);
  }

  static serviceUnavailable(message: string = 'Service Unavailable'): APIError {
    return new APIError(503, message, false);
  }
}

export default APIError;
`;
}

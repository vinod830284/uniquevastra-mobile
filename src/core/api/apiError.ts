export class ApiError extends Error {
  public status: number;
  public errorCode?: string;
  public details?: any;

  constructor(status: number, message: string, errorCode?: string, details?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errorCode = errorCode;
    this.details = details;
  }

  static fromResponse(status: number, data?: any): ApiError {
    const rawMessage = data?.message || data?.error || 'An unexpected error occurred';
    const message = Array.isArray(rawMessage) ? rawMessage.join(', ') : rawMessage;
    const errorCode = data?.errorCode;

    switch (status) {
      case 400:
        return new ApiError(400, message || 'Invalid request parameters', errorCode, data);
      case 401:
        return new ApiError(401, message || 'Invalid credentials or session expired', errorCode, data);
      case 403:
        return new ApiError(403, "You don't have permission to perform this action.", errorCode, data);
      case 404:
        return new ApiError(404, message || 'Requested item was not found', errorCode, data);
      case 409:
        return new ApiError(409, message || 'Stock or cart status changed. Please refresh.', errorCode, data);
      case 422:
        return new ApiError(422, message || 'Validation failed', errorCode, data);
      case 429:
        return new ApiError(429, 'Too many requests. Please try again in a moment.', errorCode, data);
      case 500:
      default:
        return new ApiError(status, message || 'Server error. Please try again later.', errorCode, data);
    }
  }
}

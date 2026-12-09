import { API_BASE_URL } from '../config/appConfig.js';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function readPayload(response) {
  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('json')) {
    return response.json().catch(() => null);
  }

  return response.text().catch(() => null);
}

async function request(baseUrl, path, options = {}) {
  let response;

  const headers = {
    ...(options.body == null ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  };

  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers,
      credentials: 'omit',
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError(
        `Cannot connect to ${baseUrl}. Check that the service is running and the URL is correct.`,
        0,
      );
    }
    throw error;
  }

  const payload = await readPayload(response);
  if (!response.ok) {
    throw new ApiError(
      payload?.message ||
        payload?.detail ||
        payload?.title ||
        (typeof payload === 'string'
          ? payload
          : 'Something went wrong. Please try again.'),
      response.status,
    );
  }

  return payload;
}

async function requestBlob(baseUrl, path) {
  let response;

  try {
    response = await fetch(`${baseUrl}${path}`, { credentials: 'omit' });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError(
        `Cannot connect to ${baseUrl}. Check that the service is running.`,
        0,
      );
    }
    throw error;
  }

  if (!response.ok) {
    const payload = await readPayload(response);
    throw new ApiError(
      payload?.message ||
        payload?.detail ||
        payload?.title ||
        (typeof payload === 'string'
          ? payload
          : 'Unable to download the requested file.'),
      response.status,
    );
  }

  return {
    blob: await response.blob(),
    contentDisposition: response.headers.get('content-disposition') || '',
    contentType: response.headers.get('content-type') || 'application/octet-stream',
  };
}

export const api = {
  get: (path) => request(API_BASE_URL, path),
  post: (path, body) =>
    request(API_BASE_URL, path, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  download: (path) => requestBlob(API_BASE_URL, path),
};

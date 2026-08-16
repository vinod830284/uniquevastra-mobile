import { axiosHttpClient } from './axiosClient';

/**
 * Re-export Axios HTTP client abstraction for Mobile Application.
 * Keeps backward compatibility for API repositories while routing all requests
 * through the centralized Axios client and interceptors.
 */
export const httpClient = axiosHttpClient;

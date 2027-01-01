const MOCK_DELAY_MS = 500;

/** Resolves like a network call would. Delete this once the services call a real API. */
export function mockRequest<T>(response: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(response), MOCK_DELAY_MS));
}

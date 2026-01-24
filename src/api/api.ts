const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    const baseUrl = 'https://696dfe0ed7bacd2dd7154bc2.mockapi.io/post-app/v1/';
    const response = await fetch(`${baseUrl}${endpoint}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json() as Promise<T>;
  },
};

export default api;
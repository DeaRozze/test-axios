import { ref } from "vue";

export function useApi() {
  const data = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const execute = async (apiCall, ...args) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiCall(...args);
      data.value = response.data;
      return response;
    } catch (err) {
      error.value = {
        message: err.response?.data?.message || err.message,
        status: err.response?.status,
        data: err.response?.data,
      };
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const reset = () => {
    data.value = null;
    error.value = null;
    loading.value = false;
  };

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
}

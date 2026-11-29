import { useState } from "react";
import { toast } from "react-hot-toast";

const useFetch = (cb) => {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const fn = async (...args) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await cb(...args);
      setData(response);
      setError(null);
      return response;
    } catch (err) {
      const message = err.response?.status === 503
        ? "The service is temporarily unavailable. Please try again shortly."
        : err.response?.data?.message || err.message || "An error occurred";
      const customError = new Error(message);
      customError.status = err.response?.status;
      setError(customError);
      toast.error(message);
      throw customError;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fn, setData };
};

export default useFetch;

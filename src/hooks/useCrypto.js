import axios from "axios";
import { useEffect, useState } from "react";

export function useCryptos(type = "all") {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCryptos = async () => {
      try {
        setLoading(true);
        setError(null);

        let url = "http://localhost:5050/api/crypto";
        if (type === "gainers") {
          url = "http://localhost:5050/api/crypto/gainers";
        } else if (type === "new") {
          url = "http://localhost:5050/api/crypto/new";
        }

        const response = await axios.get(url);
        const payload = response.data;
        setCryptos(Array.isArray(payload) ? payload : payload?.data ?? []);
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message ||
          "Failed to load crypto data";
        setError(message);
        setCryptos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCryptos();
  }, [type]);

  return { cryptos, loading, error };
}

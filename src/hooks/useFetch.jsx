import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(
            `Failed to fetch data: ${response.status}`
          );
        }

        const result = await response.json();

        /*
          StungEvents list response:
          {
            ok: true,
            count: 3,
            events: [...]
          }

          Single event response:
          {
            ok: true,
            event: {...}
          }
        */

        if (Array.isArray(result.events)) {
          setData(result.events);
        } else if (result.event) {
          setData(result.event);
        } else {
          setData(result);
        }
      } catch (err) {
        console.error("API Error:", err);
        setError(err.message || "Unable to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return {
    data,
    loading,
    error,
  };
}

export default useFetch;
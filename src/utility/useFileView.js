import { useEffect, useState } from "react";
import ApiCall from "./ApiCall";

const useFileView = fileKey => {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!fileKey) {
      setUrl(null);
      return;
    }

    let mounted = true;
    setLoading(true);

    ApiCall.post("file-view", { key: fileKey }, response => {
      if (!mounted) {
        return;
      }

      if (response?.success && response?.data?.presignedUrl) {
        setUrl(response.data.presignedUrl);
      } else {
        setUrl(null);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [fileKey]);

  return { url, loading };
};

export default useFileView;

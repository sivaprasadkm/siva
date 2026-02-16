import { useState } from "react";
import axios from "axios";

export function useContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    const formData = new FormData(e.target);
    const accessKey = formData.get("access_key");

    if (!accessKey) {
      setStatus("Form key missing. Add VITE_WEB3FORMS_ACCESS_KEY in your .env file.");
      return;
    }

    try {
      const { data } = await axios.post("https://api.web3forms.com/submit", formData);

      if (!data?.success) {
        setStatus(data?.message || "Form submission failed.");
        return;
      }

      setStatus("Message sent successfully!");
      e.target.reset();
    } catch (error) {
      setStatus(error?.response?.data?.message || "Something went wrong.");
    }
  };

  return { handleSubmit, status };
}

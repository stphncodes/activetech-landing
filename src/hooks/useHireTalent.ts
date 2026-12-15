import { useState } from "react";
import { HireTalentFormData } from "../constants/validators/HireTalent.validator";

export default function useHireTalent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  /** `company` is the honeypot field: empty for real visitors. */
  const submitHireTalent = async (
    formData: HireTalentFormData,
    company = ""
  ) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch("/api/hire-talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, company }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.error || "Failed to send your request. Please try again."
        );
      }

      setSuccess(true);
    } catch (error) {
      console.error("Error sending hire talent request:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to send your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSuccess(false);
    setError(null);
  };

  return { submitHireTalent, loading, error, success, reset };
}

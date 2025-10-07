// Função para converter strings de data em Date objects
export function convertDateStrings(obj: any): any {
  // console.log("obj", obj);
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => convertDateStrings(item));
  }

  if (typeof obj === "object") {
    const converted = { ...obj };
    for (const [key, value] of Object.entries(converted)) {
      const isDateKey =
        key.toLowerCase().includes("date") ||
        key.toLowerCase().includes("when") ||
        key.toLowerCase().includes("createdat") ||
        key.toLowerCase().includes("updatedat");

      if (typeof value === "string" && isDateKey) {
        try {
          converted[key] = new Date(value);
        } catch {
          converted[key] = undefined;
        }
      } else if (typeof value === "object" && value !== null) {
        // Se já é um objeto Date, mantém como está
        if (value instanceof Date) {
          converted[key] = value;
        } else {
          // Recursivamente processa objetos aninhados
          converted[key] = convertDateStrings(value);
        }
      }
    }
    // console.log("converted", converted);
    return converted;
  }

  return obj;
}

export const formatDate = (date: Date | string | undefined | null) => {
  // console.log("date", date);
  // Handle null/undefined cases
  if (!date) return "--";

  try {
    // Convert to Date object if it's a string
    const dateObj = typeof date === "string" ? new Date(date) : date;

    // Validate if it's a valid date
    if (isNaN(dateObj.getTime())) return "--";

    // Format the date consistently
    return dateObj.toLocaleDateString("pt-PT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch (error) {
    // Fallback for any unexpected errors
    console.warn("Error formatting date:", error);
    return "--";
  }
};

export const isValidDate = (date: string | Date) => {
  if (typeof date === "string") {
    return !isNaN(new Date(date).getTime());
  }
  return !isNaN(date.getTime());
};

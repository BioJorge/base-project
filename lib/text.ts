export function capitalizeFirstLetter(
  string: string,
  lowercaseRest: boolean = true
) {
  return (
    string.charAt(0).toUpperCase() +
    (lowercaseRest ? string.slice(1).toLowerCase() : string.slice(1))
  );
}

export function capitalizeFirstLetterOfEachWord(
  string: string,
  lowercaseRest: boolean = true
) {
  return string
    .split(" ")
    .map((word) => capitalizeFirstLetter(word, lowercaseRest))
    .join(" ");
}

// sanitize string to avoid special characters but keep spaces
export const sanitizeString = (str: string) => {
  if (!str === null || str === undefined) {
    return "";
  }
  return str?.replace(/[^a-zA-Z0-9\s]/g, "") || "";
};

// sanitize rich text input to handle empty values from ReactQuill
export const sanitizeRichTextInput = (
  input: string | null | undefined
): string | null => {
  if (!input) {
    return null;
  }

  // Check for common "empty" patterns from ReactQuill and other rich text editors
  const isEmptyPattern = (text: string): boolean => {
    // Remove only whitespace and line breaks, keep HTML structure
    const trimmed = text.replace(/\s+/g, "").toLowerCase();

    // Common empty patterns from rich text editors
    const emptyPatterns = [
      "<p><br></p>",
      "<p><br/></p>",
      "<p></p>",
      "<div><br></div>",
      "<div><br/></div>",
      "<div></div>",
      "<p>&nbsp;</p>",
      "<div>&nbsp;</div>",
      "<p><br>&nbsp;</p>",
      "<div><br>&nbsp;</div>",
      // Multiple empty paragraphs
      "<p><br></p><p><br></p>",
      "<p></p><p></p>",
      // Mixed empty elements
      "<p><br></p><div></div>",
    ];

    return emptyPatterns.includes(trimmed);
  };

  // If it matches empty patterns, return null
  if (isEmptyPattern(input)) {
    return null;
  }

  // Otherwise, return the original input (preserving valid HTML)
  return input;
};

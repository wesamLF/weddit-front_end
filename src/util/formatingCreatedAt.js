export const formatDate = (dateString) => {
  if (!dateString) return ""; // handle empty or null
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

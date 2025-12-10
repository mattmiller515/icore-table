export const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
};

export const formatDateTime = (date: Date) => {
  return date.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatTimeAgo = (date: Date) => {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

  if (diffInDays < 1 && now.getDate() === date.getDate()) {
    return "today";
  }

  if (diffInDays < 7) {
    return "this week";
  }

  if (
    now.getMonth() === date.getMonth() &&
    now.getFullYear() === date.getFullYear()
  ) {
    return "this month";
  }

  if (now.getFullYear() === date.getFullYear()) {
    return "this year";
  }

  return "more than one year ago";
};

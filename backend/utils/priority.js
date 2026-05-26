export const calculatePriorityScore = (importance, dueDate, status) => {
  if (status === 'completed') {
    return 0.00;
  }

  const currentDate = new Date();
  const due = new Date(dueDate);

  // Time difference in milliseconds
  const diffTime = due.getTime() - currentDate.getTime();
  
  // Convert milliseconds to days (decimal representation)
  const daysUntilDue = diffTime / (1000 * 60 * 60 * 24);

  // priorityScore = (importance * 10) + (100 / max(daysUntilDue, 1))
  const score = (importance * 10) + (100 / Math.max(daysUntilDue, 1));

  // Round result to 2 decimals
  return Math.round((score + Number.EPSILON) * 100) / 100;
};

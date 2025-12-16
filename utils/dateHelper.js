/**
 * Get start and end of today
 * @returns {Object} Object with start and end Date objects
 */
export const getTodayRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date();
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Get date range for a specific day
 * @param {Date} date - The date to get range for
 * @returns {Object} Object with start and end Date objects
 */
export const getDayRange = (date = new Date()) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Get start and end of current week (Sunday to Saturday)
 * @returns {Object} Object with start and end Date objects
 */
export const getWeekRange = () => {
  const now = new Date();
  const dayOfWeek = now.getDay();

  const start = new Date(now);
  start.setDate(now.getDate() - dayOfWeek);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now);
  end.setDate(now.getDate() + (6 - dayOfWeek));
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Get start and end of current month
 * @returns {Object} Object with start and end Date objects
 */
export const getMonthRange = () => {
  const now = new Date();

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Get date range for the next N days
 * @param {number} days - Number of days ahead
 * @returns {Object} Object with start and end Date objects
 */
export const getUpcomingRange = (days = 7) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date();
  end.setDate(end.getDate() + days);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Check if a date is today
 * @param {Date} date - Date to check
 * @returns {boolean}
 */
export const isToday = (date) => {
  const today = new Date();
  const compareDate = new Date(date);

  return (
    compareDate.getDate() === today.getDate() &&
    compareDate.getMonth() === today.getMonth() &&
    compareDate.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if a date is in the past
 * @param {Date} date - Date to check
 * @returns {boolean}
 */
export const isPast = (date) => {
  return new Date(date) < new Date();
};

/**
 * Format date to readable string
 * @param {Date} date - Date to format
 * @returns {string}
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

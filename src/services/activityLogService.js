import { apiClient } from './api';
import { delay } from '../utils/helpers';
import { getMockLogs } from '../mocks/initialData';

export const activityLogService = {
  // GET /api/activity-logs
  getAll: async ({ search = '', actionType = '', startDate = '', endDate = '' } = {}) => {
    try {
      const res = await apiClient.get('/activity-logs', { search, actionType, startDate, endDate });
      if (res && res.data) return res;
    } catch {
      // Fallback
    }

    await delay(200);
    let logs = getMockLogs();

    if (search) {
      const q = search.toLowerCase();
      logs = logs.filter(
        (l) =>
          l.actorName.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q) ||
          l.actionType.toLowerCase().includes(q)
      );
    }

    if (actionType) {
      logs = logs.filter((l) => l.actionType === actionType);
    }

    if (startDate) {
      logs = logs.filter((l) => new Date(l.timestamp) >= new Date(startDate));
    }

    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      logs = logs.filter((l) => new Date(l.timestamp) <= end);
    }

    return {
      success: true,
      data: logs,
    };
  },
};

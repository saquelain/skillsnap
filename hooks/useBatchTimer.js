import { useState, useEffect, useCallback } from 'react';
import { fetchBatchTimer, calculateTimeRemaining } from '@/lib/batchTimer';

export function useBatchTimer() {
  const [timerData, setTimerData] = useState({
    deadline: null,
    seatsRemaining: {},
    timeRemaining: { hours: 0, minutes: 0, seconds: 0, isExpired: false },
    isLoading: true,
    error: null
  });

  const fetchTimer = useCallback(async () => {
    try {
      const data = await fetchBatchTimer();
      setTimerData(prev => ({
        ...prev,
        deadline: data.deadline,
        seatsRemaining: data.seatsRemaining,
        isLoading: false,
        error: null
      }));
    } catch (error) {
      setTimerData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchTimer();
  }, [fetchTimer]);

  // Re-fetch every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchTimer();
    }, 60000);

    return () => clearInterval(interval);
  }, [fetchTimer]);

  // Update countdown every second
  useEffect(() => {
    if (!timerData.deadline) return;

    const interval = setInterval(() => {
      const remaining = calculateTimeRemaining(timerData.deadline);
      
      setTimerData(prev => ({
        ...prev,
        timeRemaining: remaining
      }));

      // Refresh timer if expired
      if (remaining.isExpired) {
        fetchTimer();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timerData.deadline, fetchTimer]);

  return timerData;
}
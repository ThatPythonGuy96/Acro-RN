
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@music_player_queues';

export const saveQueueState = async (state) => {
    try {
        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );
        return true;
    } catch (error) {
        console.error('Queue storage error:', error);
        return false;
    }
};

export const loadQueueState = async () => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);

        if (!stored) {
            return {
                queues: [],
                activeQueueId: null,
            };
        }

        const parsed = JSON.parse(stored);

        return {
            queues: Array.isArray(parsed.queues)
                ? parsed.queues
                : [],
            activeQueueId: parsed.activeQueueId ?? null,
        };
    } catch (error) {
        console.error('Queue restoration error:', error);

        return {
            queues: [],
            activeQueueId: null,
        };
    }
};

export const clearQueueStorage = async () => {
    try {
        await AsyncStorage.removeItem(QUEUE_STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear queues:', error);
    }
};
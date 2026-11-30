import { createContext, useContext, useMemo, useState } from 'react';
import { useAudioPlayer } from 'expo-audio';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
    const player = useAudioPlayer(null);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [queueSource, setQueueSource] = useState(null);

    const playTrack = async (track) => {
        if (!track?.url) return;

        player.replace(track.url);
        setCurrentTrack(track);
        player.play();
    };

    const playFromList = (track, tracks, source = null) => {
        if (!track || !tracks?.length) return;

        const index = tracks.findIndex(
            item => String(item.id) === String(track.id)
        );

        if (index === -1) return;

        const audioQueue = [...tracks];

        setQueue(audioQueue);
        setCurrentIndex(index);
        setCurrentTrack(track);
        setQueueSource(source);

        player.replace(track.uri ?? track.url);
        player.play();
    };

    const playNext = () => {
        if (!queue.length) return;

        const nextIndex = currentIndex + 1;

        if (nextIndex >= queue.length) return;

        const nextTrack = queue[nextIndex];

        setCurrentIndex(nextIndex);
        setCurrentTrack(nextTrack);

        player.replace(nextTrack.uri ?? nextTrack.url);
        player.play();
    };

    const playPrevious = () => {
        if (!queue.length) return;

        const previousIndex = currentIndex - 1;

        if (previousIndex < 0) return;

        const previousTrack = queue[previousIndex];

        setCurrentIndex(previousIndex);
        setCurrentTrack(previousTrack);

        player.replace(previousTrack.uri ?? previousTrack.url);
        player.play();
    };

    const createQueue = () => {

    };

    const deleteQueue = () => {

    };

    const value = useMemo(() => ({
        player, currentTrack, playTrack, queue, playFromList, queueSource, currentIndex, playNext, playPrevious, createQueue, deleteQueue,
    }), [
        player, currentTrack, queue, playFromList, queueSource, currentIndex, playNext, playPrevious, createQueue, deleteQueue,
    ]);

    return (
        <PlayerContext.Provider value={value}>
            {children}
        </PlayerContext.Provider>
    );
}

export const usePlayer = () => {
    const context = useContext(PlayerContext);

    if (!context) {
        throw new Error('usePlayer must be used inside PlayerProvider');
    }

    return context;
};

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as MediaLibrary from 'expo-media-library/legacy';
import {
    getTracksAsync,
    getAlbumsAsync,
    getArtistsAsync,
    getTrackMetadataAsync,
    getTracksByAlbumAsync,
    getTracksByArtistAsync,
    getAlbumsByArtistAsync,
} from '@nodefinity/react-native-music-library';

const AudioContext = createContext(null);

const INITIAL_TRACK_LIMIT = 1000;
const TRACK_PAGE_SIZE = 250;

const PROGRESS_WEIGHTS = { tracks: 70, albums: 15, artists: 15 };
const EMPTY_TASK_PROGRESS = { tracks: 0, albums: 0, artists: 0 };

export function AudioProvider({ children }) {
    const [permission, requestPermission] = MediaLibrary.usePermissions({ granularPermissions: ['audio'] });
    const [ready, setReady] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const [lists, setLists] = useState([]);

    const [albums, setAlbums] = useState([]);
    const [albumTracks, setAlbumTracks] = useState([])

    const [artists, setArtists] = useState([]);
    const [artistTracks, setArtistTracks] = useState([])
    const [artistAlbums, setArtistAlbums] = useState([])

    const [tracksHasNextPage, setTracksHasNextPage] = useState(false);
    const [tracksEndCursor, setTracksEndCursor] = useState(null);
    const [loadingMoreTracks, setLoadingMoreTracks] = useState(false);

    const loadingTracksRef = useRef(false);
    const taskProgressRef = useRef({ ...EMPTY_TASK_PROGRESS });

    const resetProgress = useCallback(() => {
        taskProgressRef.current = { ...EMPTY_TASK_PROGRESS };
        setLoadProgress(0);
    }, []);

    const reportProgress = useCallback((task, fraction) => {
        const tasks = taskProgressRef.current;
        tasks[task] = Math.max(tasks[task], Math.min(fraction, 1));

        const total = Object.keys(PROGRESS_WEIGHTS).reduce(
            (sum, key) => sum + PROGRESS_WEIGHTS[key] * tasks[key],
            0
        ) / 100;

        setLoadProgress(previous => Math.max(previous, total));
    }, []);

    const loadTracks = useCallback(async () => {
        try {
            let items = [];
            let after;
            let hasNextPage = false;
            let endCursor = null;

            do {
                const result = await getTracksAsync({
                    first: Math.min(TRACK_PAGE_SIZE, INITIAL_TRACK_LIMIT - items.length),
                    after,
                    sortBy: ['title', true],
                });

                items = items.concat(result.items || []);
                hasNextPage = !!result.hasNextPage;
                endCursor = result.endCursor || null;
                after = endCursor ?? undefined;

                // totalCount is optional in the library, so fall back to the initial limit
                const target = Math.min(result.totalCount ?? INITIAL_TRACK_LIMIT, INITIAL_TRACK_LIMIT);
                reportProgress('tracks', target ? items.length / target : 1);
            } while (hasNextPage && endCursor && items.length < INITIAL_TRACK_LIMIT);

            setLists(items);
            setTracksHasNextPage(hasNextPage);
            setTracksEndCursor(endCursor);
        } catch (error) {
            console.error('Failed to load tracks:', error);
        } finally {
            reportProgress('tracks', 1);
        }
    }, [reportProgress]);

    const loadMoreSongs = useCallback(async () => {
        if (
            loadingTracksRef.current ||
            !tracksHasNextPage ||
            !tracksEndCursor
        ) return;

        loadingTracksRef.current = true;
        setLoadingMoreTracks(true);

        try {
            const result = await getTracksAsync({
                first: 400,
                after: tracksEndCursor,
                sortBy: ['title', true]
            });

            setLists(previous => [
                ...previous,
                ...(result.items || [])
            ]);

            setTracksHasNextPage(!!result.hasNextPage);
            setTracksEndCursor(result.endCursor || null);
        } catch (error) {
            console.warn('Failed to load more songs:', error);
        } finally {
            loadingTracksRef.current = false;
            setLoadingMoreTracks(false);
        }
    }, [tracksHasNextPage, tracksEndCursor]);

    const loadAlbums = useCallback(async () => {
        try {
            const result = await getAlbumsAsync({
                first: 1000,
                sortBy: ['title', true],
            });
            setAlbums(result.items || []);
        } catch (error) {
            console.error('Failed to load albums:', error);
        } finally {
            reportProgress('albums', 1);
        }
    }, [reportProgress]);

    const loadArtists = useCallback(async () => {
        try {
            const result = await getArtistsAsync({
                first: 300,
                sortBy: ['title', true],
            });
            setArtists(result.items || []);
        } catch (error) {
            console.error('Failed to load artists:', error);
        } finally {
            reportProgress('artists', 1);
        }
    }, [reportProgress])

    const loadAlbumTracks = useCallback(async (albumId) => {
        try {
            const result = await getTracksByAlbumAsync(albumId, {
                first: 100,
                sortBy: ['title', true]
            });
            setAlbumTracks(result || []);
            setReady(true);
        } catch (error) {
            console.error('Failed to load album tracks:', error);
            setReady(true);
        }
    }, [])

    const loadArtistTracks = useCallback(async (artistId) => {
        try {
            const result = await getTracksByArtistAsync(artistId, {
                first: 300,
                sortBy: ['title', true]
            });
            console.log(result[0])
            // setArtistTracks(result || []);
            setReady(true);
        } catch (error) {
            console.error('Failed to load artist tracks:', error);
            setReady(true);
        }
    }, [])

    const loadArtistAlbums = useCallback(async (artistId) => {
        try {
            const result = await getAlbumsByArtistAsync(artistId, {
                first: 100,
                sortBy: ['title', true],
            });
            setArtistAlbums(result.items || []);
            setReady(true);
        } catch (error) {
            console.log('Failed to load artist albums:', error);
            setReady(true);
        }
    }, [])

    const getSongMetadata = useCallback(async (trackId) => {
        try {
            const metadata = await getTrackMetadataAsync(trackId);
            return metadata;
        } catch (error) {
            console.warn('Failed to get song metadata:', error);
            return null;
        }
    }, []);

    const findAlbumForTrack = useCallback((track) => {
        const title = track?.album;
        if (!title) return null;

        const normalized = title.toLowerCase();
        const artistName = track?.artist?.toLowerCase();

        const matches = albums.filter(
            a => a.title?.toLowerCase() === normalized
        );

        console.log(matches)

        if (matches.length <= 1) return matches[0] ?? null;

        return (
            matches.find(a => a.artist?.toLowerCase() === artistName) ?? matches[0]
        );
    }, [albums]);

    const findArtistForTrack = useCallback((track) => {
        const title = track?.artist;
        if (!title) return null;

        const normalized = title.toLowerCase();
        const artistName = track?.artist?.toLowerCase();

        const matches = artists.filter(
            a => a.title?.toLowerCase() === normalized
        );

        console.log(matches)

        if (matches.length <= 1) return matches[0] ?? null;

        return (
            matches.find(a => a.artist?.toLowerCase() === artistName) ?? matches[0]
        );
    }, [artists]);

    useEffect(() => {
        if (!permission) return;
        if (!permission.granted) {
            setReady(true);
            return;
        }

        let cancelled = false;

        const boot = async () => {
            setReady(false);
            resetProgress();

            await Promise.all([loadTracks(), loadAlbums(), loadArtists()]);

            if (!cancelled) setReady(true);
        };

        boot();

        return () => {
            cancelled = true;
        };
    }, [permission?.granted, loadTracks, loadAlbums, loadArtists, resetProgress]);

    const value = useMemo(
        () => ({
            permission, requestPermission, ready, loadProgress, lists, getSongMetadata, loadMoreSongs, loadAlbums, albums, artists, loadArtists,
            loadAlbumTracks, loadArtistTracks, loadArtistAlbums, loadingMoreTracks, loadTracks, albumTracks, findAlbumForTrack, artistTracks,
            artistAlbums, findArtistForTrack
        }),
        [
            permission, requestPermission, ready, loadProgress, lists, getSongMetadata, loadMoreSongs, loadAlbums, albums, artists, loadArtists,
            loadAlbumTracks, loadArtistTracks, loadArtistAlbums, loadingMoreTracks, loadTracks, albumTracks, findAlbumForTrack, artistTracks,
            artistAlbums, findArtistForTrack
        ]
    );

    return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export const useMedia = () => useContext(AudioContext);
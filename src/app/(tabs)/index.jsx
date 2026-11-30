import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { formatDuration } from '../../utils/format';
import { useEvent } from 'expo';
import { Lucide } from '@react-native-vector-icons/lucide';
import { usePlayer } from '../../context/PlayerContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import IndexAction from '../../components/IndexAction';
import { useMedia } from '../../context/AudioContext';

const Index = () => {
    const insets = useSafeAreaInsets();
    const { track_id } = useLocalSearchParams();
    const router = useRouter();
    const [playing, setPlaying] = useState();
    const { findAlbumForTrack, findArtistForTrack } = useMedia();
    const { player, currentTrack, playNext, playPrevious } = usePlayer();
    const { width, height } = useWindowDimensions();

    const { currentTime } = useEvent(
        player,
        'timeUpdate',
        { currentTime: player.currentTime }
    );

    useEffect(() => {
        if (currentTrack?.url) {
            player.play();
            setPlaying(true)
        }
    }, [track_id, currentTrack?.url, player]);

    const duration = currentTrack?.duration || 0;

    const progress = duration
        ? Math.min((currentTime / duration) * 100, 100)
        : 0;

    const artworkSize = Math.min(width - 48, height * 0.43, 380);

    const openAlbum = (track) => {
        const album = findAlbumForTrack(track);
        if (!album) return;
        router.push(`/album/${album.id}`);
    };

    const openArtist = (track) => {
        const artist = findArtistForTrack(track);
        if (!artist) return;
        router.push(`/artist/${artist.id}`);
    }

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>

            {/* Album Artwork */}
            <View style={styles.artworkContainer}>
                {currentTrack?.artwork ? (
                    <Image
                        source={currentTrack?.artwork}
                        style={[
                            styles.artwork,
                            {
                                width: artworkSize,
                                height: artworkSize
                            }
                        ]}
                        contentFit="cover"
                        transition={300}
                    />
                ) : (
                    <View
                        style={[
                            styles.artwork,
                            styles.artworkPlaceholder,
                            {
                                width: artworkSize,
                                height: artworkSize
                            }
                        ]}
                    >
                        <Lucide
                            name="music-2"
                            size={80}
                            color="#666"
                        />
                    </View>
                )}
            </View>

            {/* Action */}
            <View>
                <IndexAction />
            </View>

            {/* Song Information */}
            <View style={styles.songInfo}>
                <View style={styles.songDetails}>
                    <Text
                        style={styles.songTitle}
                        numberOfLines={1}
                    >
                        {currentTrack?.title || "[No song in queue]"}
                    </Text>

                    <Pressable onPress={() => openArtist(currentTrack)}>
                        <Text
                            style={styles.artist}
                            numberOfLines={1}
                        >
                            {currentTrack?.artist || '[Unknown]'}
                        </Text>
                    </Pressable>

                    <Pressable onPress={() => openAlbum(currentTrack)}>
                        <Text style={styles.album} numberOfLines={1}>
                            {currentTrack?.album || '[Unknown]'}
                        </Text>
                    </Pressable>
                </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressTrack}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${progress}%` }
                        ]}
                    />
                    <View
                        style={[
                            styles.progressThumb,
                            { left: `${progress}%` }
                        ]}
                    />
                </View>

                <View style={styles.timeContainer}>
                    <Text style={styles.timeText}>
                        {formatDuration(currentTime)}
                    </Text>

                    <Text style={styles.timeText}>
                        {formatDuration(duration)}
                    </Text>
                </View>
            </View>

            {/* Playback Controls */}
            <View style={styles.controls}>

                {/* Add or remove song from Favourite */}
                <Pressable
                    onPress={() => playPrevious()}
                    style={styles.skipButton}
                >
                    <Lucide
                        name="heart"
                        size={45}
                        color="#fff"
                    />
                </Pressable>

                {/* Play previous song */}
                <Pressable
                    onPress={() => playPrevious()}
                    style={styles.skipButton}
                >
                    <Lucide
                        name="circle-arrow-left"
                        size={55}
                        color="#fff"
                    />
                </Pressable>

                {/* Play / Pause */}
                <Pressable
                    onPress={() => {
                        player?.playing
                            ? player?.pause()
                            : player?.play();
                    }}
                    style={styles.playButton}
                >
                    <Lucide
                        name={player?.playing ? 'pause' : 'play'}
                        size={32}
                        color="#111"
                        fill="#111"
                    />
                </Pressable>

                {/* Play next song */}
                <Pressable
                    onPress={() => playNext()}
                    style={styles.skipButton}
                >
                    <Lucide
                        name="circle-arrow-right"
                        size={55}
                        color="#fff"
                    />
                </Pressable>

                {/* Play previous song */}
                <Pressable
                    onPress={() => playPrevious()}
                    style={styles.skipButton}
                >
                    <Lucide
                        name="list-plus"
                        size={35}
                        color="#fff"
                    />
                </Pressable>

            </View>

        </View>
    );
};

export default Index;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 12,
        justifyContent: 'space-between'
    },

    artworkContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12
    },

    artwork: {
        borderRadius: 18,
        backgroundColor: '#25262c'
    },

    artworkPlaceholder: {
        alignItems: 'center',
        justifyContent: 'center'
    },

    songInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 16
    },

    songDetails: {
        flex: 1,
        marginRight: 16
    },

    songTitle: {
        color: '#fff',
        fontSize: 23,
        fontWeight: '700'
    },

    artist: {
        color: '#999',
        fontSize: 19,
        marginTop: 7
    },

    album: {
        color: '#999',
        fontSize: 20,
        marginTop: 7
    },

    albumButton: {
        width: 42,
        height: 42,
        alignItems: 'center',
        justifyContent: 'center'
    },

    progressContainer: {
        marginTop: 25
    },

    progressTrack: {
        height: 4,
        backgroundColor: '#383940',
        borderRadius: 10,
        justifyContent: 'center'
    },

    progressFill: {
        height: 4,
        backgroundColor: '#fff',
        borderRadius: 10
    },

    progressThumb: {
        position: 'absolute',
        width: 12,
        height: 12,
        borderRadius: 10,
        backgroundColor: '#fff',
        marginLeft: -6
    },

    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12
    },

    timeText: {
        color: '#888',
        fontSize: 12,
        fontVariant: ['tabular-nums']
    },

    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        // gap: 45,
        marginTop: 15
    },

    playButton: {
        width: 76,
        height: 76,
        borderRadius: 40,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
    },

    skipButton: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center'
    },

    skipLabel: {
        position: 'absolute',
        fontSize: 9,
        fontWeight: '700',
        color: '#fff',
        top: 20
    },

    bottomInfo: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 15
    },

    bottomText: {
        color: '#777',
        fontSize: 12
    },

    emptyContainer: {
        flex: 1,
        backgroundColor: '#111216',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30
    },

    emptyTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        marginTop: 20
    },

    emptySubtitle: {
        color: '#888',
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center'
    },

    backButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 25,
        marginTop: 25
    },

    backText: {
        color: '#111',
        fontWeight: '600'
    }
});

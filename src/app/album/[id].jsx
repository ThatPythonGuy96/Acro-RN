import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router';
import { useMedia } from '../../context/AudioContext';
import SongTile from '../../components/SongTile';
import { usePlayer } from '../../context/PlayerContext';
import { useEffect } from 'react';

const GAP = 5;

const Album = () => {
    const { id } = useLocalSearchParams();
    const { albums, ready, albumTracks, loadMoreSongs, loadingMoreTracks, loadAlbumTracks } = useMedia();
    const { playTrack, playFromList } = usePlayer();

    if (!ready) return null;

    const album = albums.find(
        item => String(item.id) === String(id)
    );

    if (!album) return null;

    const openSong = (track) => {
        playTrack(track);

        playFromList(track, albumTracks, {
            type: `${album.title}`,
            name: `${album.title}`,
        });
    };

    useEffect(() => {
        loadAlbumTracks(id);
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.textWhite}>{album.title}</Text>

            <FlatList
                data={albumTracks}
                keyExtractor={item => String(item.id)}
                contentContainerStyle={{
                    gap: GAP,
                    paddingBottom: 100,
                }}
                onEndReached={loadMoreSongs}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    loadingMoreTracks
                        ? <ActivityIndicator style={{ padding: 16 }} />
                        : null
                }
                renderItem={({ item }) => (
                    <SongTile item={item} openSong={openSong} />
                )}
            />
        </View>
    )
}

export default Album

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'black',
        flex: 1
    },
    textWhite: {
        color: 'white'
    }
})
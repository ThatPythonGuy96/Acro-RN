import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router';
import { usePlayer } from '../../context/PlayerContext';
import { useMedia } from '../../context/AudioContext';
import { useEffect } from 'react';
import SongTile from '../../components/SongTile';

const GAP = 5;

const Artist = () => {
    const { id } = useLocalSearchParams();
    const { playTrack, playFromList } = usePlayer();
    const { artists, ready, artistTracks, loadMoreSongs, loadingMoreTracks, loadArtistAlbums, loadArtistTracks } = useMedia();
    
    if (!ready) return null;

    const artist = artists.find(
        item => String(item.id) === String(id)
    );

    if (!artist) return null;

    const openSong = (track) => {
        playTrack(track);

        playFromList(track, albumTracks, {
            type: `${artist.title}`,
            name: `${artist.title}`,
        });
    };

    useEffect(() => {
        // loadArtistAlbums(id);
        loadArtistTracks(id)
    }, [])

    console.log(artistTracks[0])

    return (
        <View style={styles.container}>
            <Text style={styles.textWhite}>{artist.title}</Text>

            {/* <FlatList
                data={artistTracks}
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
            /> */}
        </View>
    )
}

export default Artist

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'black',
        flex: 1
    },
    textWhite: {
        color: 'white'
    }
})
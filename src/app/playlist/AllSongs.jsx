import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useMedia } from '../../context/AudioContext';
import SongTile from '../../components/SongTile';
import { usePlayer } from '../../context/PlayerContext';
import { useRouter } from 'expo-router';

const GAP = 5;

const AllSongs = () => {
	const { lists, loadMoreSongs, loadingMoreTracks } = useMedia();
	const { playTrack, playFromList } = usePlayer();
	const router = useRouter();

	const openSong = (track) => {
		playTrack(track);

		playFromList(track, lists, {
			type: 'all-songs',
			name: 'All Songs',
		});

		router.navigate('/');
	};

	return (
		<View style={styles.container}>
			<Text style={styles.textWhite}>Playlist {lists.length}</Text>
			{lists.length === 0 ? (
				<Text>No audio files found.</Text>
			) : (
				<FlatList
					data={lists}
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
			)}
		</View>
	)
}

export default AllSongs

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
		backgroundColor: 'black'
	},
	textWhite: {
		color: 'white'
	}
});
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { usePlayer } from '../../context/PlayerContext'
import SongTile from '../../components/SongTile';
import { useMedia } from '../../context/AudioContext'

const GAP = 5;

const Queue = () => {
	const { queue, playTrack, playFromList, queueSource } = usePlayer();
	const { lists, loadMoreSongs, loadingMoreTracks } = useMedia();

	const openSong = (track) => {
		playTrack(track);

		playFromList(track, lists, {
			type: 'all-songs',
			name: 'All Songs',
		});
	};


	return (
		<View>
			<Text style={[styles.text]}>Queues {queueSource ? queueSource?.name : 'No queue'}: {queue?.length}</Text>
			<FlatList
				data={queue}
				keyExtractor={item => item.id}
				contentContainerStyle={{ gap: GAP, paddingBottom: 30 }}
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

export default Queue

const styles = StyleSheet.create({
	text: {
		color: 'white'
	}
})
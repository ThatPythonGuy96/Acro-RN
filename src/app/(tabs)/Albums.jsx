import { FlatList, StyleSheet, Text, View } from 'react-native'
import { useMedia } from '../../context/AudioContext'
import AlbumTile from '../../components/AlbumTile'

const GAP = 2;

const Albums = () => {
	const { albums } = useMedia();

	return (
		<View style={styles.container}>
			<Text>Albums {albums.length}</Text>
			{albums.length === 0 ? (
				<Text>No Albums found.</Text>
			) : (
				<FlatList
					data={albums}
					numColumns={3}
					keyExtractor={item => item.id}
					contentContainerStyle={{ gap: GAP, paddingBottom: 30 }}
					columnWrapperStyle={{ gap: GAP }}
					renderItem={({ item }) => (
						<AlbumTile item={item} />
					)}
				/>
			)}
		</View>
	)
}

export default Albums

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 10
	}
})
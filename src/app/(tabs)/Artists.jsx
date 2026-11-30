import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useMedia } from '../../context/AudioContext';
import ArtistTile from '../../components/ArtistTile';

const Artists = () => {
	const { artists } = useMedia();

	return (
		<View>
			<Text>Artists {artists.length}</Text>
			{artists.length === 0 ? (
				<Text>No Artist found.</Text>
			) : (
				<FlatList
					data={artists}
					keyExtractor={item => item.id}
					contentContainerStyle={{ gap: 5, paddingBottom: 30 }}
					renderItem={({ item }) => (
						<ArtistTile item={item} />
					)}
				/>
			)}
		</View>
	)
}

export default Artists

const styles = StyleSheet.create({})
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import Lucide from '@react-native-vector-icons/lucide';

const Playlists = [
	{ id: 'allSongs', name: 'All Songs', icon: 'disc-3', route:'../playlist/AllSongs'},
	{ id: 'favorite', name: 'Favorite', icon: 'heart', route:'../playlist/Favourite'},
	{ id: 'recentlyPlayed', name: 'Recently Played', icon: 'clock', route:'../playlist/RecentlyPlayed'},
	{ id: 'recentlyAdded', name: 'Recently Added', icon: 'clock-plus', route:'../playlist/RecentlyAdded'},
	{ id: 'mostPlayed', name: 'Most Played', icon: 'flame', route:'../playlist/MostPlayed'},
	{ id: 'notPlayed', name: 'Not Played', icon: 'circle-off', route:'../playlist/NotPlayed'},
];

const Playlist = () => {
	const router = useRouter();

	return (
		<View style={styles.container}>
			<View>
				<FlatList
					data={Playlists}
					keyExtractor={item => item.id}
					renderItem={({ item }) => (
						<Link href={item.route}>
							<View style={{ flexDirection: 'row', alignContent: 'center', paddingVertical: 10, gap: 15}}>
								<Lucide name={item.icon} size={23} color='white' />
								<Text style={[styles.white, { fontSize: 23 }]}>{item.name}</Text>
							</View>
						</Link>
					)}
				/>
			</View>

			<View>
				<Text>My Playlist</Text>
			</View>
		</View>
	)
}

export default Playlist;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
	},
	white: {
		color: 'white'
	}
});
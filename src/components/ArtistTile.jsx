import { Link } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'

const ArtistTile = ({ item }) => {

    return (
        <Link href={`/artist/${item.id}`} asChild>
            <Pressable style={styles.artistTile}>
                <Text style={styles.textWhite}>{item.title}</Text>
                <Text style={styles.textWhite}>Albums: {item.albumCount}</Text>
                <Text style={styles.textWhite}>Tracks: {item.trackCount}</Text>
            </Pressable>
        </Link>
    )
}

export default ArtistTile

const styles = StyleSheet.create({
    artistTile: {
        borderColor: 'grey',
        borderWidth: .5,
        paddingHorizontal: 20
    },
    textWhite: {
        color: 'white'
    }
})
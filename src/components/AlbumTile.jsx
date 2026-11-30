import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';

const AlbumTile = ({ item }) => {
    return (
        <Link href={`/album/${item.id}`} asChild>
            <Pressable style={{ width: 100, justifyContent: 'center', alignItems: 'center' }}>
                <Image source={item.artwork} style={styles.image} />
                <View style={{ flexDirection: 'row' }}>
                    <View>
                        <Text numberOfLines={1} style={styles.textWhite}>{item.title}</Text>
                        <Text style={styles.textWhite}>{item.artist}</Text>
                    </View>

                    <Text style={styles.textWhite}>{item.trackCount}</Text>
                </View>
            </Pressable>
        </Link>
    )
}

export default AlbumTile

const styles = StyleSheet.create({
    image: {
        width: '100%',
        aspectRatio: 1
    },
    textWhite: {
        color: 'white'
    }
})
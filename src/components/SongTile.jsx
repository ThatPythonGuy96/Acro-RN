import {
    View,
    Text,
    Image,
    Pressable,
    StyleSheet,
} from 'react-native';
import { Lucide } from '@react-native-vector-icons/lucide';
import { formatDuration } from '../utils/format'

const SongTile = ({ item, openSong, onMenuPress }) => {
    return (
        <Pressable style={styles.container} onPress={() => openSong(item)}>
            <Image
                source={{ uri: item.artwork }}
                style={styles.artwork}
            />

            <View style={styles.details}>
                <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
                    {item.title}
                </Text>

                <Text style={styles.artist} numberOfLines={1}>
                    {item.artist}
                </Text>

                <Text style={styles.album} numberOfLines={1} ellipsizeMode="tail">
                    {item.album}
                </Text>
            </View>

            <Text style={styles.duration}>{formatDuration(item.duration)}</Text>

            <Pressable
                style={styles.menuButton}
                onPress={() => onMenuPress?.(item)}
                hitSlop={8}
            >
                <Lucide name="ellipsis" size={22} color="#000" />
            </Pressable>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 60,
        paddingHorizontal: 5,
        gap: 9,
    },
    artwork: {
        width: 50,
        height: 50,
        borderRadius: 5,
        backgroundColor: '#252525',
    },
    details: {
        flex: 1,
        minWidth: 0,
        justifyContent: 'center',
        gap: 1,
    },
    title: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
    artist: {
        color: '#ccc',
        fontSize: 12,
    },
    album: {
        color: '#aaa',
        fontSize: 12,
    },
    duration: {
        color: '#ddd',
        fontSize: 11,
        marginRight: 5,
    },
    menuButton: {
        width: 36,
        height: 36,
        borderRadius: 7,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default SongTile;
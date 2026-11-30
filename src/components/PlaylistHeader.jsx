import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Lucide } from '@react-native-vector-icons/lucide';

const PlaylistHeader = ({ screen }) => {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Pressable onPress={() => router.back()}>
                <Lucide name="arrow-left" size={20} color="white" />
            </Pressable>

            <Text style={styles.title}>{screen}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#121212',
    },
    title: {
        color: 'white',
        fontSize: 18,
        marginLeft: 16,
        fontWeight: '600',
    },
});

export default PlaylistHeader;
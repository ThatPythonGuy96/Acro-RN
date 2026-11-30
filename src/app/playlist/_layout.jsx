import { Stack } from 'expo-router';
import PlaylistHeader from '../../components/PlaylistHeader';

const titles = {
    AllSongs: 'All Songs',
    MostRecent: 'Most Recent',
    MostPlayed: 'Most Played',
    Favourite: 'Favourite',
    NotPlayed: 'Not Played',
    RecentlyAdded: 'Recently Added',
    RecentlyPlayed: 'Recently Played'
};

export default function PlaylistLayout() {
    return (
        <Stack
            screenOptions={{
                header: ({ route }) => (
                    <PlaylistHeader screen={titles[route.name] ?? route.name} />
                ),
                headerShown: true,
            }}
        >
            <Stack.Screen name='AllSongs' options={{ headerShown: false }} />
            <Stack.Screen name='Favourite' options={{ headerShown: false }} />
            <Stack.Screen name='MostPlayed' options={{ headerShown: false }} />
            <Stack.Screen name='RecentlyPlayed' options={{ headerShown: false }} />
            <Stack.Screen name='RecentlyAdded' options={{ headerShown: false }} />
            <Stack.Screen name='NotPlayed' options={{ headerShown: false }} />
        </Stack>
    )
}
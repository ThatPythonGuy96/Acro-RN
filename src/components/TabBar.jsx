import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Lucide } from '@react-native-vector-icons/lucide';
import { router } from 'expo-router';

const ICONS = {
    index: 'images',
    Queue: 'list-music',
    Albums: 'disc-3',
    Artists: 'user-round',
    Folders: 'folder',
    Playlist: 'list-video',
    Genres: 'tag',
    More: 'ellipsis-vertical'
};

export default function FloatingTabBar({ state, descriptors, navigation }) {
    const insets = useSafeAreaInsets();

    return (
        <View
            pointerEvents="box-none"
            style={[styles.wrapper, { bottom: Math.max(insets.bottom, 0) }]}
        >
            <View style={styles.bar}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const focused = state.index === index;

                    const onPress = () => {
                        const event = navigation?.emit?.({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });
                        if (!focused && !event?.defaultPrevented) {
                            if (navigation?.navigate) {
                                navigation.navigate(route.name);
                            } else {
                                router.navigate(route.name === 'index' ? '/' : `/${route.name}`);
                            }
                        }
                    };

                    const onLongPress = () =>
                        navigation?.emit?.({ type: 'tabLongPress', target: route.key });

                    const iconName = ICONS[route.name] ?? 'ellipse';

                    return (
                        <Pressable
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={focused ? { selected: true } : {}}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={[styles.tab, focused && styles.tabActive]}
                        >
                            <Lucide
                                name={iconName}
                                size={21}
                                color={focused ? '#ffffff' : '#c1bfbf'}
                            />
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    bar: {
        flexDirection: 'row',
        backgroundColor: '#000000',
        // padding: 7,
        width: '100%',
        height: 70,
        justifyContent: 'space-around',
        elevation: 3,
        shadowColor: '#fcfcfc',
    },
    tab: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 7,
        paddingHorizontal: 8,
        borderTopColor: '#eee',
        gap: 6,
    },
    tabActive: {
        borderTopColor: '#FF713D',
        borderTopWidth: 1.5
    },
    label: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 10,
    },
    labelActive: {
        color: '#fff',
        fontWeight: '900',
        fontSize: 11
    }
});
import { useEffect, useState } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AudioProvider, useMedia } from '../context/AudioContext';
import { PlayerProvider } from '../context/PlayerContext'
import AcroLoadingScreen from '../components/AcroLoadingScreen';

SplashScreen.preventAutoHideAsync();

const hideNativeSplash = () => SplashScreen.hideAsync().catch(() => {});

function PermissionScreen({ permission, requestPermission }) {
    return (
        <View style={{ flex: 1, backgroundColor: 'black', paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: 'white' }}>Acro needs access to your audios.</Text>
            <Text style={{ color: 'white' }}>Permission: {permission?.status}</Text>
            <Pressable
                style={{ marginTop: 16, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 24, backgroundColor: '#4f46e5' }}
                onPress={() => (permission?.canAskAgain ? requestPermission() : Linking.openSettings())}
            >
                <Text style={{ color: 'white' }}>
                    {permission?.canAskAgain ? 'Allow access' : 'Open settings'}
                </Text>
            </Pressable>
        </View>
    );
}

function AppShell() {
    const { ready, loadProgress, permission, requestPermission } = useMedia();
    const [splashDone, setSplashDone] = useState(false);
    const [timedOut, setTimedOut] = useState(false);
    const insets = useSafeAreaInsets();

    // No access → skip the splash and go straight to the permission screen
    const needsPermission = ready && !permission?.granted;
    const showSplash = !needsPermission && !splashDone && !timedOut;

    // Ask for access. AudioProvider starts loading by itself once it's granted.
    useEffect(() => {
        const askForPermission = async () => {
            try {
                if (!permission?.granted) {
                    await requestPermission();
                }
            } catch (error) {
                console.warn('Permission request failed:', error);
            }
        };

        askForPermission();
    }, []);

    // Safety net: never trap the user on the splash if loading hangs
    useEffect(() => {
        const t = setTimeout(() => setTimedOut(true), 15000);
        return () => clearTimeout(t);
    }, []);

    // Fallback: once the JS splash is gone, the native one must be gone too
    useEffect(() => {
        if (!showSplash) hideNativeSplash();
    }, [showSplash]);

    if (showSplash) {
        return (
            <AcroLoadingScreen
                progress={loadProgress}
                onLayout={hideNativeSplash} // reveal the JS splash as soon as it's on screen
                onComplete={() => setSplashDone(true)}
            />
        );
    }

    if (!permission?.granted) {
        return <PermissionScreen permission={permission} requestPermission={requestPermission} />;
    }

    return (
        <Stack screenOptions={{ contentStyle: { paddingTop: insets.top } }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="playlist" options={{ headerShown: false }} />
            <Stack.Screen name="album/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="artist/[id]" options={{ headerShown: false }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar style="dark" />
            <SafeAreaProvider>
                <AudioProvider>
                    <PlayerProvider>
                        <AppShell />
                    </PlayerProvider>
                </AudioProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
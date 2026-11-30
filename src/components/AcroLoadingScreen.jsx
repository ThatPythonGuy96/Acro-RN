import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    Image,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// progress: 0 → 1 (real loading progress from AudioContext)
// onComplete: fires once the bar has visibly reached 100%
export default function AcroLoadingScreen({ progress = 0, onLayout, onComplete }) {
    const animatedProgress = useRef(new Animated.Value(0)).current;
    const [percentage, setPercentage] = useState(0);

    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();

    useEffect(() => {
        const id = animatedProgress.addListener(({ value }) => {
            setPercentage(Math.round(value * 100));
        });

        return () => animatedProgress.removeListener(id);
    }, [animatedProgress]);

    useEffect(() => {
        const target = Math.min(Math.max(progress, 0), 1);

        // Starting a new timing on the same value cancels the previous one,
        // so rapid progress updates just keep re-aiming the bar.
        Animated.timing(animatedProgress, {
            toValue: target,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished && target >= 1) onCompleteRef.current?.();
        });
    }, [progress, animatedProgress]);

    const progressWidth = animatedProgress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <View
            style={styles.container}
            onLayout={onLayout}
        >
            <View style={styles.artworkContainer}>
                <Image
                    source={require('../../assets/acro-splash-artwork.jpg')}
                    style={{
                        width: width * 0.92,
                        height: width * 0.92,
                    }}
                    resizeMode="contain"
                />
            </View>

            <View
                style={[
                    styles.footer,
                    { paddingBottom: Math.max(insets.bottom, 20) + 12 },
                ]}
            >
                <View style={styles.progressTrack}>
                    <Animated.View
                        style={[
                            styles.progressFill,
                            { width: progressWidth },
                        ]}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
        justifyContent: 'center',
    },
    artworkContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    footer: {
        paddingHorizontal: 30,
        paddingTop: 20,
    },
    progressTrack: {
        height: 4,
        backgroundColor: '#30312B',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FF713D',
        borderRadius: 10,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 30,
    },
    loadingText: {
        color: '#A5A89E',
        fontSize: 15,
        letterSpacing: 4,
        fontWeight: '500',
    },
    percentage: {
        color: '#A5A89E',
        fontSize: 15,
        letterSpacing: 1,
    },
});
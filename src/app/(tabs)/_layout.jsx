import { Tabs } from "expo-router";
import FloatingTabBar from "../../components/TabBar";

export default function _layout() {

    return (
        <Tabs 
            tabBar={(props) => <FloatingTabBar {...props} />} 
            screenOptions={{ headerShown: false, animation: 'shift', sceneStyle: {paddingBottom: 70, backgroundColor: 'black'} }}
        >
            <Tabs.Screen name='Queue' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name="index" options={{ title: '', animation: 'shift' }} />
            <Tabs.Screen name='Albums' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name='Artists' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name='Genres' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name='Folders' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name='Playlist' options={{ title: '', animation: 'shift'}} />
            <Tabs.Screen name='More' options={{ title: '', animation: 'shift'}} />
        </Tabs>
            
    )
}
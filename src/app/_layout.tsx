import { Stack } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Nav from '../shared/ui/base/Nav';
import Icon from '../shared/ui/base/Icon';


export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <Stack screenOptions={{ headerTitle: () => ( <Icon name='logo' /> ) }}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="(auth)" />
                </Stack>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
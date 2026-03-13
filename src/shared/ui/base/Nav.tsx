import { View, Text, Image } from 'react-native';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import Icon from './Icon';


export default function Nav({ route }: NativeStackHeaderProps) {
    return (
        <View>
            <Icon name='logo' />
        </View>
    );
}
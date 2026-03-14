import { View, Text, Image } from 'react-native';
import { Icon, Button } from '@shared/ui';
import { NavsProps } from '@/shared/types/types';


export function Nav({ route }: NavsProps) {
    return (
        <Navigations route={route} />
    )
}

export function Navigations({ route }: NavsProps) {
    const isAuth = route?.name?.includes('(auth)');

    if (isAuth) return null;

    return (
        <View>
            <Button type='outline'>
                <Icon name='add' size={20} />
            </Button>
            <Button type='outline'>
                <Icon name='settings' size={20} />
            </Button>
            <Button type='outline'>
                <Icon name='logout' size={20} />
            </Button>
        </View>
    );
}

export function Bottom() {
    return (
        <View>
            <Button type='icon'>
                <Icon name='home' size={20} />
            </Button>
            <Button type='icon'>
                <Icon name='img' size={20} />
            </Button>
            <Button type='icon'>
                <Icon name='group' size={20} />
            </Button>
            <Button type='icon'>
                <Icon name='chat' size={20} />
            </Button>
        </View>
    )
}
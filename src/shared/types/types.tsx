import { StyleProp, ImageStyle } from "react-native";
import LogoSvg from '@assets/logo.svg';


export const icons = {
    logo: LogoSvg
}

export type IconName = keyof typeof icons;

export type IconProps = {
    name: IconName;
    size?: number;
    style?: StyleProp<ImageStyle>;
};
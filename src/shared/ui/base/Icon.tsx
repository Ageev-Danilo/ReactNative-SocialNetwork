import { icons, IconProps } from '../../types/types';


export default function Icon({ name, size = 24, style }: IconProps) {
    const Svg = icons[name];
    return <Svg width={size} height={size} />;
}
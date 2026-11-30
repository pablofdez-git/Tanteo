import Svg, { Path } from 'react-native-svg';

// Silueta de meeple, sacada de los mockups. Se pinta del color que se le pida.
export default function Meeple({ size, color }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M12 2.5a3 3 0 0 1 3 3c0 .8-.3 1.5-.8 2l4.9 2.4c.9.4 1.3 1.4.9 2.3-.3.6-.9 1-1.6 1h-1.6l2.4 6.3c.3.7-.3 1.5-1 1.5h-3.8L12 17l-2.4 4H5.8c-.7 0-1.3-.8-1-1.5L7.2 13H5.6c-.7 0-1.3-.4-1.6-1-.4-.9 0-1.9.9-2.3L9.8 7.5a3 3 0 0 1 2.2-5z"
      />
    </Svg>
  );
}

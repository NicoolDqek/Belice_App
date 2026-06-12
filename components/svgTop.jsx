import { StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function SvgTop() {
  return (
     
    <Svg 
      width="100%" 
      height="40%" 
      viewBox="0 0 600 1200"
      preserveAspectRatio="xMidYMin slice"  
      style={StyleSheet.absoluteFillObject}  
    >
      <Path fill="#ffffff" d="M0 0h600v1200H0z" />
      <Path
        fill="#300300"
        d="m0 521 16.7-29c16.6-29 50-87 83.3-91.8 33.3-4.9 66.7 43.5 100 52s66.7-22.9 100-43.4 66.7-30.1 100-12.1 66.7 63.6 100 79.5c33.3 15.8 66.7 1.8 83.3-5.2l16.7-7V0H0Z"
      />
      <Path
        fill="#450808"
        d="m0 381 16.7-22.5C33.3 336 66.7 291 100 271s66.7-15 100 6.5 66.7 59.5 100 86.8c33.3 27.4 66.7 44 100 41.2 33.3-2.8 66.7-25.2 100-37s66.7-13.2 83.3-13.8l16.7-.7V0H0Z"
      />
      <Path
        fill="#5a100b"
        d="m0 126 16.7 23.8c16.6 23.9 50 71.5 83.3 69.2 33.3-2.3 66.7-54.7 100-54.8 33.3-.2 66.7 51.8 100 61.3s66.7-23.5 100-48.2c33.3-24.6 66.7-41 100-26.5s66.7 59.9 83.3 82.5L600 256V0H0Z"
      />
    </Svg>
  );
}
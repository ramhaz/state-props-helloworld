import React from "react"; // why do we improt ?
import { Text, View } from 'react-native'; // why like this? ?
// is this the function ? 
//"our import Text, View is mentioned in our function "
const HelloWorldApp = () => {
  return(  
    <View 
      style={{ // the View/style isw like the modifier/paddings in kotlin where we style the text,
        flex:1,
        justifyContent: 'center',
        alignItems:'center'
       }}>
        <Text> Hello World!</Text>
    </View>
  );
};
export default HelloWorldApp // why do we export ?


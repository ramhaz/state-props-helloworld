import React from 'react';
import { StyleSheet, Text, TextInput, View, } from 'react-native';
// i want to build some textinput. like how we did in kotlin
// our import from "textInput" does the magic 
const styles = StyleSheet.create({
    center:{
            alignItems: 'center'
    },
   
});


const WriteText= () => {
    return(// everything thats in view is out scope
        <View style={{ // the View/style is like the modifier/paddings in kotlin where we style the text,
        flex:1,
        justifyContent: 'center',
        alignItems:'center'
       }}
       >
            <Text> hello skrive herinde</Text>
            <TextInput 
            style={{
                height: 50,
                borderColor: 'gray',
                borderWidth: 1
            }}
            defaultValue='srkive'
            />
        </View>
    );
};

// i order to make it paste it alot of times we can make a 
// class that does that.
// so we make a new function/ componanat to do it. 
const Texts = () =>{
    return(
        <View style={{
            flex:1,
            justifyContent: 'center',
            alignItems: 'center'
        }}
        >
            <WriteText/>
            <WriteText/>
            <WriteText/>
        </View>
    );
};

// before is acturally styled the "writeText"
// but all that dosent matter when we export another "const"
// so we add a new style

export default Texts;


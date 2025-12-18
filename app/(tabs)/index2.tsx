import React from 'react';
import { StyleSheet, Text, View, } from 'react-native';
const styles = StyleSheet.create({
    center:{
            alignItems: 'center'
    },
   
});

type GreetingProps = {
    name : string;
}

type AgeProps = {
    age : number; // interger is numbeer and not "int"
}

const Greeting = (props: GreetingProps) => {
    return (   // name er 
        <View style={styles.center}>
            <Text>Hello {props.name}!</Text>
        </View>
    );
};

const MyAge = (props: AgeProps) => {
    return( // but in order to show it wee need to write it as as a text 
        <View style={styles.center}>
            <Text>my age is {props.age}</Text>
        </View>

    );
};


const LotsOfGreetings = () =>{  
    return (    
        <View style={[styles.center, {top: 50}]}>
            <Greeting name="Rami"/>
            <MyAge age={21}/> 
            

            <Greeting name="Anders"/>
             <MyAge age={500}/>

            <Greeting name="Daniyal"/>
             <MyAge age={25}/>

        </View>
    );
};
export default LotsOfGreetings
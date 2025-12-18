import React from "react"; // why do we improt ?
import { Text, View, StyleSheet, FlatList } from 'react-native'; // why like this? ?

const styels = StyleSheet.create({
    container:{
        flex: 1,
        paddingTop: 22,
        justifyContent: 'center',
        alignItems: 'center'

    },
    item:{
        padding:10,
        fontSize:18,
        height:10
    }
});

const FlatListBasics = () =>{
    return(
       <View style ={styels.container}>
            <FlatList 
                data={[
                    {key:'r'}, // content of the list 
                    {key:'ra'},
                    {key:'ram'},
                    {key:'rami'},
                ]}
                renderItem={({item}) => <Text style ={styels.item}>{item.key}
                </Text>}
            />
       </View>
    );
};



export default FlatListBasics;

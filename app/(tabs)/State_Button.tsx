import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';
type CarProps = {
    name: string 
}
const CarDriving = (props: CarProps) =>{
    const[isDriving, setIsDriving] = useState(true) 
    return(
        <View >
            <Text>
                {props.name}  {isDriving? 
                'no flue and cant driving': 
                ' now i can drive thanks for fuledriving '} !
            </Text>
            <Button
                onPress={()=>{
                    setIsDriving(false)
                }}
                disabled={!isDriving} 
                title={isDriving ? 
                    'Press ME SO i CAN GET FLUE' : 
                    'nice i can drive now'} 
                />
        </View>
    );
};
const something =() =>{
    return(
        <>
            <CarDriving name = "BMW"/>
            <CarDriving name = "Mercedes"/>
        </>
    )   
};
export default something;


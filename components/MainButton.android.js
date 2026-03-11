import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TouchableNativeFeedback, Platform } from 'react-native';

import Colors from '../constants/colors';

const MainButton = props => {
    let ButtonComponent = TouchableOpacity;

    if (Platform.Version >= 21) {
        ButtonComponent = TouchableNativeFeedback;
    }

    return (
    <View style = {styles.buttonContainer}>
    <ButtonComponent activeOpacity = {1} onPress = {props.onPress}>
        <View style = {styles.button}>
            <Text style = {styles.buttonText}>{props.children}</Text>
        </View>
    </ButtonComponent>
    </View>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        borderRadius: 25,
        overflow: 'hidden'
    },
    
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 6,
        paddingHorizontal: 9,
        borderRadius: 27,
    },
    buttonText: { 
        color: 'white',
        fontFamily: 'open-sans',
        fontSize: 18,
        textAlign: 'center',
    },
});

export default MainButton;
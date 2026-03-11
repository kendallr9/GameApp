import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import Colors from '../constants/colors';

const MainButton = props => {

    return (
    <TouchableOpacity activeOpacity = {1} onPress = {props.onPress}>
        <View style = {styles.button}>
            <Text style = {styles.buttonText}>{props.children}</Text>
        </View>
    </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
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
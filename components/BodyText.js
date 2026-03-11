import React from 'react';
import { Text, StyleSheet } from 'react-native';
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';

const BodyText = props => 
<Text style = {{...styles.body, ...props.style}}> {props.children} </Text>;

const styles = StyleSheet.create({
    body: {
        fontFamily: 'open-sans'
    }
});

export default BodyText;


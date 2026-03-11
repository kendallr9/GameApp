import React from 'react';
import { Text, StyleSheet } from 'react-native';
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';

const TitleText = props => <Text style = {{...styles.title, ...props.style }}> {props.children} </Text>;

const styles = StyleSheet.create({
    title: {
        fontFamily: 'open-sans-bold',
        fontSize: 18
    }
});

export default TitleText;


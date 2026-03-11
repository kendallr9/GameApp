import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const NumberContainer = props => {
    return (
        <View style = {styles.container}>
            <Text style = {styles.number}> {props.children} </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderWidth: 2,
        borderColor: Colors.accent,
        padding: 9,
        borderRadius: 9,
        marginVertical: 9,
        alignItems: 'center',
        justifyContent: 'center',

    },
    number: {
        color: Colors.primary,
        fontSize: 21

    }
});

export default NumberContainer;
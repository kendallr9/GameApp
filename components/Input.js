import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
 
const Input = props => {
    return <TextInput {...props} style = {{...styles.input, ...props.style}}/>;
};

const styles = StyleSheet.create({
    input: {
        height: 30,
        borderBottomColor: 'grey',
        borderBottomWidth: .6,
        marginVertical: 9
    }
});

export default Input;
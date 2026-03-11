import React from 'react';
import {View, StyleSheet} from 'react-native';

const Card = props => {
    return <View style = {{...styles.card, ...props.style}} >{props.children}</View>
};

const styles = StyleSheet.create({
    card: {
            shadowColor: 'black',
            shadowOffset: {width: 0, height: 3},
            shadowRadius: 0,
            shadowOpacity: 0.27,
            elevation: 6,
            padding: 15,
            borderRadius: 9,
            backgroundColor: 'white'
    }
});

export default Card;

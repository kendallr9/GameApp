import React from 'react';
import { View, Text, Button, StyleSheet, Image, ColorPropType, 
    Dimensions, ScrollView } from 'react-native';

import BodyText from '../components/BodyText';
import TitleText from '../components/TitleText';
import Colors from '../constants/colors';
import MainButton from '../components/MainButton';


const GameOverScreen = props => {
return(
    <ScrollView>
    <View style = {styles.screen}>
        <TitleText> The Game is Over! </TitleText>
        <View style = {styles.imageContatiner}> 
        <Image
         source = {require('../assets/success.png')} 
        // source = {{uri:'https://i.pinimg.com/originals/c0/42/a7/c042a7dee5d88b6de04a803e9f66a6a6.jpg'}} 
        style = {styles.image} 
        resizeMode = "contain"/>
        </View>
        <View style = {styles.resultContainer}>
        <BodyText style = {styles.resultText}> I needed <Text style = {styles.highlight}> {props.roundsNumber} </Text> 
        rounds to guess your number <Text style = {styles.highlight}> {props.userNumber} </Text> 
        <Text> Thank You for playing, Let's play again </Text>
         </BodyText>
        </View>
        <MainButton onPress = {props.onRestart}> NEW GAME </MainButton>
    </View>
    </ScrollView>
);
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 9,
    },
    image: {
        width: '120%',
        height: '120%',
        
    },
    imageContatiner: {
        // width: '80%',
        width: Dimensions.get('window').width * 0.7,
        // height: '80%',
        height: Dimensions.get('window').width * 0.7,
        borderRadius: (Dimensions.get('window').height * 0.7) / 2,
        // minWidth: 200,
        borderWidth: 3,
        borderColor: 'black',
        overflow: 'hidden',
        // margin: 30,
        marginVertical: Dimensions.get('window').height/ 33,
    },
    resultContainer:{
        marginHorizontal: 12,
        marginVertical: 15,
        marginVertical: Dimensions.get('window').height/ 33,
    },
    resultText: {
        textAlign: 'center',
        fontSize: 15,
        fontSize: Dimensions.get('window').height < 400 ? 15 : 18,
    }, 
    highlight: {
        color: 'red',
        fontFamily: 'open-sans-bold'
    }
});

export default GameOverScreen;
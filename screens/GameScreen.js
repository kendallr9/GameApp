import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, FlatList, Dimensions } from 'react-native';
import Card from '../components/CardView';
import { Ionicons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';

import NumberContainer from '../components/NumberContainer';
import DefaultStyles from '../constants/default-styles';
import BodyText from '../components/BodyText';
import MainButton from '../components/MainButton';


const generateRandomBetween = (min, max, exclude) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    const rndNum = Math.floor(Math.random() * (max -min)) + min;
    if (rndNum === exclude){
        return generateRandomBetween(min, max, exclude);
    } else {
        return rndNum;
    }

};

const renderListItem = (listLength, itemData ) => (
<View style = {styles.listItem}> 
<BodyText> # {listLength - itemData.index} </BodyText>
<BodyText> {itemData.item} </BodyText>
</View>
);

const GameScreen = props => {
// ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);

    const initialGuess = generateRandomBetween(1, 100, props.userChoice);
    const [currentGuess, setCurrentGuess] = useState(initialGuess);
    // const [rounds, setRounds] = useState([]);
    const [pastGuesses, setpastGuesses] = useState([initialGuess.toString()]);
    const [availableDeviceWidth, setAvailableDeviceWidth] = useState(Dimensions.get('window').width);
    const [availableDeviceHeight, setAvailableDeviceHeight] = useState(Dimensions.get('window').height);
    const currentLow = useRef(1);
    const currentHigh = useRef(100);

    const { userChoice, onGameOver } = props;

    useEffect(() => {
        const updateLayout = () => {
            setAvailableDeviceWidth(Dimensions.get('window').width);
            setAvailableDeviceHeight(Dimensions.get('window').height);
        };
        Dimensions.addEventListener('change', updateLayout);

        return () => {
            Dimensions.removeEventListener('change', updateLayout);
        };
    });

    useEffect(() => {
                if (currentGuess === userChoice) {
                    onGameOver(pastGuesses.length);
             }
    }, [currentGuess, userChoice, onGameOver ]); 

    const nextGuessHandler = direction => {
        if ((direction === 'lower' && currentGuess < props.userChoice) || (direction === 'greater' && currentGuess > props.userChoice)){
            Alert.alert('Honesty is key', 'Be honest', [{ text: 'My Apologies!', style: 'cancel'}]);
            return;
        }
        if ( direction === 'lower'){
            currentHigh.current = currentGuess;
        } else {
            currentLow.current = currentGuess + 1;
        
        }
        const nextNumber = generateRandomBetween(currentLow.current, currentHigh.current, currentGuess);
        setCurrentGuess(nextNumber); 
        setpastGuesses(curPastGuesses => [nextNumber.toString(),...curPastGuesses])
        // setRounds(curRounds => curRounds + 1);

    };

    // if (Dimensions.get('window').height > 600){
    //     return <View> ... </View>
    // };
    let listContainerStyle = styles.listContainer;

    if (availableDeviceWidth < 350) {
        listContainerStyle = styles.listContainerBig;
    }

    if (availableDeviceHeight < 500) {
        return (
            <View style = {styles.screen}>
          <Text style = {DefaultStyles.title}> Opponent's Guess </Text>  
          <View style = {styles.controls}>
          <MainButton onPress = {nextGuessHandler.bind(this, 'lower')}> LOWER 
              <Ionicons name = "md-remove" size = {24} color = "white" /> 
              </MainButton>
          <NumberContainer> {currentGuess} </NumberContainer>
              <MainButton onPress = {nextGuessHandler.bind(this, 'greater')}> GREATER
               <Ionicons name = "md-add" size = {24} color = "white" /> 
               </MainButton>
               </View>
          <View style = {listContainerStyle}>
          {/* <ScrollView contentContainerStyle = {styles.list}>
              {pastGuesses.map((guess, index) => renderListItem(guess, pastGuesses.length - index))}
          </ScrollView> */}
          <FlatList 
          keyExtractor = {(item) => item} 
          data = {pastGuesses} 
          renderItem = {renderListItem.bind(this, pastGuesses.length)}
          contentContainerStyle = {styles.list}/>
          </View>
        </View>
        );
    }

    return(
        <View style = {styles.screen}>
          <Text style = {DefaultStyles.title}> Opponent's Guess </Text>  
          <NumberContainer> {currentGuess} </NumberContainer>
          <Card style = {styles.buttonContainer}>
              <MainButton onPress = {nextGuessHandler.bind(this, 'lower')}> 
              LOWER <Ionicons name = "md-remove" size = {24} color = "white" /> </MainButton>
              <MainButton onPress = {nextGuessHandler.bind(this, 'greater')}> 
              GREATER <Ionicons name = "md-add" size = {24} color = "white" /> </MainButton>
          </Card>
          <View style = {listContainerStyle}>
          {/* <ScrollView contentContainerStyle = {styles.list}>
              {pastGuesses.map((guess, index) => renderListItem(guess, pastGuesses.length - index))}
          </ScrollView> */}
          <FlatList 
          keyExtractor = {(item) => item} 
          data = {pastGuesses} 
          renderItem = {renderListItem.bind(this, pastGuesses.length)}
          contentContainerStyle = {styles.list}/>
          </View>
        </View>
    )
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        padding: 9,
        alignItems: 'center'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: Dimensions.get('window').height > 600 ? 20 : 5,
        // width: 300,
        width: Dimensions.get('window').width > 350 ? '60%' : '90%',
        maxWidth: '90%'
    },
    controls:{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '80%'

    },
    listContainer:{
        flex: 1,
        width: '60%',
        // width: Dimensions.get('window').width > 350 ? '60%' : '80%'
    },
    listContainerBig: {
        flex: 1,
        width: '80%'
    },

    list:{
        flexGrow: 1,
        // alignItems: 'center',
        justifyContent: 'flex-start'
    },
    listItem:{
        flexDirection: 'row',
        borderColor: '#ccc',
        borderWidth: .9,
        padding: 15,
        // mariginVertical: 12,
        backgroundColor: 'white',
        justifyContent: 'space-between',
        width: '100%'
    }
});

export default GameScreen;

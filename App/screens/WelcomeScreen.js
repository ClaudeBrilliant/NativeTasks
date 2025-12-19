import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image, ImageBackground } from 'react-native-web'

export default function WelcomeScreen() {
  return (
   <ImageBackground
   style={styles.background}
   source={require('../assets/background.jpg')}>
    <View style= {styles.logoContainer}>
      <Image source={require("../assets/logo.png")}></Image>
      <Text>Plan your day ahead</Text>

    </View>
    <View style={ styles.loginButton}></View>
     <View style={ styles.registerButton}></View>
   </ImageBackground>
  )
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center'
    },

    logoContainer:{
        position: 'absolute',
        top: 70,
        alignItems: 'center'
    },
    
    loginButton:{
        width: '100%',
        height: 70,
        backgroundColor: '#fc5c65',

    },

    logo: {
        width: 100,
        height: 100,
        position: 'absolute',
        top: 70,
        
    },

    registerButton:{
        width: '100%',
        height: 70,
        backgroundColor: '#4ecdc4',
    }
});
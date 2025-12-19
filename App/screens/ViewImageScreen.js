import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import colors from '../config/colors'
import { Image } from 'react-native-web'

export default function ViewImageScreen() {
  return (
    <View style={styles.container}>
        <View style={styles.closeIcon}>
            <Text style={{fontSize: 30, color: 'white'}}>X</Text>
        </View>
        <View style={styles.deleteIcon}>
            <Text style={{fontSize: 30, color: 'white'}}>🗑️</Text>
        </View>
        <Image resizeMode="contain" 
        style={styles.image} 
        source={require("../assets/logo.png")}></Image>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center'
    },

    closeIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#fc5c65',
        position: 'absolute',
        top: 40,
        left: 30,
    },

    deleteIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#4ecdc4',
        position: 'absolute',
        top: 40,
        right: 30,
    },

    image: {
        width: 100,
        height: 100
    }
});
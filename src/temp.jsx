/* eslint-disable react-native/no-inline-styles */
import { Alert, Image, Pressable, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const DemoPractice = () => {
 const theme = useColorScheme()
  console.log(theme,"theme")
  const isDarkMode = theme === "dark";


  return (
    <SafeAreaView style={[styles.container,{backgroundColor: isDarkMode ? "black" : "white"}]}>
       <Text style={[styles.text,{color : isDarkMode ?"white":"black" }]}>Hello...</Text>
      <Image
        style ={{width:300 ,height:300}}  
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH6KDJbemBCMgSREUYSm94HIQxXTPhJRA3fA&s"
        }}
      />
      <TouchableOpacity style={{padding: 10,backgroundColor:"yellow"}} onPress={()=> Alert.alert("Pressed!!! ")}>
        <Text>Button</Text>
      </TouchableOpacity>
      <Pressable style={{padding: 10,backgroundColor:"green"}} onPress={()=> Alert.alert("Pressed!!! ")}>
        <Text>Button</Text>
      </Pressable>
     
    </SafeAreaView>
  );
}

export default DemoPractice

const styles = StyleSheet.create({})
/* eslint-disable react-native/no-inline-styles */
import { StyleSheet} from 'react-native'
import React from 'react'
import DemoPractice from './src/temp';
import HomeScreen from './src/screen/HomeScreen'
import { SafeAreaView } from 'react-native-safe-area-context';


const App = () => {


  return (
    <SafeAreaView>
       {/* <DemoPractice/> */}
       <HomeScreen />
    </SafeAreaView>
    
  );
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    justifyContent:"center",
    gap:10,
  },

  text:{
    fontSize:20,
    fontWeight:"bold",
    color:"black"
  }

})
import React, { useState } from 'react';
 
import { View, TextInput, StyleSheet,Text } from 'react-native'; 
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function BarSection() {
 
  const [text, setText] = useState(''); 

  return (
    <View style={styles.search}>
   <Text style={styles.tittle}>Direccion</Text>
    <View style={styles.addressContainer}>
 
  <Feather name="map-pin" size={20} color="white" style={styles.icon} />
  
  <Text style={styles.addressText}>
    Bogota, Suba cll 137a, #154a - 76
  </Text>
</View>
<View style={styles.inputContainer}>
  <FontAwesome name="search" size={24} color="gray" />
      <TextInput
        style={styles.input}  
        placeholder="Buscar productos..."
        placeholderTextColor="#999"  
        onChangeText={(newText) => setText(newText)}
        value={text}
      /></View>
    </View>
  );
}

const styles = StyleSheet.create({
 search: {
    height: 170,
    padding: 20,
    width: '100%',
    flexDirection:'column',
    justifyContent:'space-between',
 
    
  }, addressContainer:{
    flexDirection:'row',
      paddingBottom:10
    

  }, tittle:{
    color: 'gray',
     fontSize: 13,
     fontWeight: '400',
     letterSpacing: 2
  },
  adress:{
    fontSize: 16,
    padding: 5,
    color: 'white',
  },
 inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    width: '100%',
  },
  input: {
    height: 60,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'black',
    width: '95%'
  },
  icon:{
  paddingEnd:10
  },
   addressText:{
     color: 'white',
     fontSize: 16,
     fontWeight: '600'
  }
});

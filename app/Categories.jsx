
import React from 'react'
import { Text, View,TextInput, StyleSheet } from 'react-native'
import { Search } from 'lucide-react-native'; 
import { Stack } from 'expo-router';
import CategoriesResult from '../components/layouts/CategoriesResult';

export default function CategoriesScreen() {
  return (
    <View style={styles.categoriesContainer}>
        <Stack.Screen 
          options={{
            title: 'Categorias',
             headerTitle: 'Categorias', 
            headerTransparent: false,
            headerShadowVisible: false,
            headerTintColor: '#ffffff',
            headerTitleAlign: 'center',
            headerStyle: {
            backgroundColor: '#380604',
               
            },
          }}
        />
       <View style={styles.inputContainer}>
     <TextInput
     placeholder='Buscar...'
     style={styles.input}
     >
    
     </TextInput>
      <Search color="black" size={23} style={styles.icon}/> 
    </View >

    <CategoriesResult/>
    </View>
  )
}

const styles = StyleSheet.create({
  categoriesContainer:{
    padding:20,
    flex:1,
    backgroundColor:'white'
  },
 inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 10,
    width: '100%',
    elevation:3
     
  },
  input: {
    height: 60,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'black',
    width: '90%',
     
  },
 
  
});

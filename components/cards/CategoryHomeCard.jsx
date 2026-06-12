import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { FlatList } from 'react-native-web'
import {IMAGES} from '../../constants/theme'
import { Image } from 'expo-image';


export default function CategoryHomeCard({item,index,height,padding,width}) {
  return (
    <View style={[styles.categorieCard, { height, width}]}>
    <Image source={IMAGES[item.slug]} style={styles.imagenCategory}></Image>
    <Text style={[styles.categoryName,{padding}]}>{item.name}</Text>

    </View>
  )
}

const styles = StyleSheet.create({
  
categorieCard:{
backgroundColor:'#e7c2c2',
margin:10,
padding: 20,
paddingVertical:5,
borderRadius:20,
elevation:10,
overflow: 'hidden'
 


  },
imagenCategory:{
  
  width: 80, 
  height: 80,
},
categoryName:{
  textAlign: 'center',
  fontWeight: '500',
 

}

})
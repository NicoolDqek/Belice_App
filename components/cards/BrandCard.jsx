import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { FlatList } from 'react-native-web'
import {IMAGES} from '../../constants/theme'
import { Image } from 'expo-image';


export default function BrandCard({item,index}) {
  return (
    <View style={styles.brandCard}>
    <Image source={item.image_url} style={styles.imagenbrand}></Image>

    </View>
  )
}

const styles = StyleSheet.create({
  
brandCard:{
backgroundColor:'#5a1d1d',
margin:5,
borderRadius:10,
elevation:10,
 width: 170, 
height:120,
overflow: 'hidden', 

  },
imagenbrand:{
  borderRadius:10,
  width: '100%', 
  height:  '100%',
  contentFit:'cover'
},
brandName:{
  textAlign: 'center',
  fontWeight: '500',
  letterSpacing: 2,
  paddingTop: 2,
  maxWidth: 100
}

})
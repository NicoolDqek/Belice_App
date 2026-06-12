import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'

import { Dimensions, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Feather from '@expo/vector-icons/Feather';
 
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { Row } from '@expo/ui/jetpack-compose';

 

export default function Banners({ item, index, scrollX }) {

  const rnAnimatedStyle = useAnimatedStyle(() => {
    return {
        transform: [
  {
    translateX: interpolate(
      scrollX.value,
      [
        (index - 1) * 300,
        index * 300,
        (index + 1) * 300,
      ],
      [-30, 0, 30],
      Extrapolation.CLAMP
    ),
  },

  {
    scale: interpolate(
      scrollX.value,
      [
        (index - 1) * 300,
        index * 300,
        (index + 1) * 300,
      ],
      [0.9, 1, 0.9],
      Extrapolation.CLAMP
    ),
  },
]
    }
  })

  return (
    <Animated.View style={[styles.bannerItem, rnAnimatedStyle]}>
      
        <Image source={{ uri: item.image_url }} style={styles.image} />
        
        <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']} style={[styles.background, { justifyContent: 'flex-end' }]}>
          

          <View style={{ gap: 10, }}>
            <Text style={styles.title}>{item.title}</Text>  
            <Text style={styles.description}>{item.description}</Text>   
            <View style={{flexDirection: 'row'}}>
            <Pressable style={styles.buy}>
            <Text style={styles.buttonText}>Comprar</Text>
            </Pressable> 
            <Pressable style={styles.view}>
            <Text style={styles.buttonText}>Ver</Text>
            </Pressable>   

          </View>
          </View>  

       
          
        </LinearGradient>
       
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  bannerItem: {
  justifyContent: 'center',
  alignItems: 'center',
  width: 300,
  marginRight: 20,
  elevation: 10
  
},
    image: {
        width:300,
        height:500,
        borderRadius:20
    },
    background: {
        position: 'absolute', 
        padding: 20,
         width: 300,
        height:500,
        justifyContent: 'space-between',
        borderRadius:20

    },
    
    title: {
        color: "white",
        fontSize: 18,
        fontWeight: '600',
        letterSpacing: 1.5
    },
    description: {
        color: 'white',
        fontSize: 12,
        fontWeight: '300',  
        letterSpacing: 1.2
    },
    buy:{
    backgroundColor: "rgb(100, 12, 12)",
    padding: 10,
    marginEnd: 10,
    borderRadius: 10
    
    },
    view:{
    borderColor: "rgb(239, 239, 239)",
    borderWidth:1,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "rgba(130, 91, 91, 0.5)",

    },
    buttonText:{
     color:'white',
     fontSize: 15,
     fontWeight: '500',
     letterSpacing: 3
     
    }
})

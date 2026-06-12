import React, { useState } from 'react'
import { Image, Pressable, TouchableOpacity } from 'react-native'
import { StyleSheet, Text, View } from 'react-native'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { IMAGES } from '../../constants/theme'
 export default function CartCard() {

    const [selected, setSelected] = useState(false);    
  return (
    <View   style={styles.cardLarge}>
      <View style={styles.cardSelect}>
      <TouchableOpacity 
      style={styles.container} 
      onPress={() => setSelected(!selected)}
      activeOpacity={0.8}
    >
      <FontAwesome 
        name={selected ? "dot-circle-o" : "circle-o"} 
        size={24} 
        color={selected ? "#5a0202ce" : "#8c8b8bce"} 
      />
      
    </TouchableOpacity>
      </View>
      <View style={styles.cardImg}>
    <Image source={IMAGES.png} style={styles.imgCart}></Image>
      </View>
      <View style={styles.dataCard}>
       
            <View style={styles.top}>
              <Text>Champagne Veuve Clicquot</Text>
              <Text>750ml</Text>
            </View>

            <View style={styles.bottom}>
              <Text style={styles.price}>$305.000</Text>
          <View
  style={{
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
  }}
>
  <Pressable
    style={{
      width: 25,
      height: 25,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f5f5f5",
      color:'gray'
    }}
  >
    <Text style={{ fontSize: 15 }}>-</Text>
  </Pressable>

  <View
    style={{
      width: 25,
      height: 25,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text style={{fontSize: 20, color:'black',fontWeight:600}}>1</Text>
  </View>

  <Pressable
    style={{
      width: 25,
      height: 25,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f5f5f5",
      color:'gray'
    }}
  >
    <Text style={{ fontSize: 15}}>+</Text>
  </Pressable>
</View>
            </View>



      </View>
    
    </View>
  )
}

const styles = StyleSheet.create({
  cardLarge: {
    width: '100%',
    alignItems:'center',
    elevation:10,
    backgroundColor:'white',
    flexDirection: 'row',
    borderRadius:20,
    height: 130
    
  },
  cardSelect: {
   flex:1,
   justifyContent:'center',
   alignItems:'center'
  },
  cardImg: {
  paddingVertical:4
   
  },
  imgCart: {
    flex:2,
     height: 100,
     width: 70
  },
dataCard: {
flex:4,
justifyContent:'space-evenly',
height:'100%',
padding:10
},
  top: {
 
    
  },bottom: {
     flexDirection:'row',
     justifyContent: 'space-between',
     paddingRight:20
 
    
    },
  price: {
   fontSize:20,
   fontWeight: '700',
   letterSpacing:2
  },
});

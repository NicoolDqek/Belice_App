 
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function ItemsCards({ item, index }) {

  const router=useRouter()

  return (
    <Pressable onPress={() => router.push(`/item/${item.id}`)}>

    <View style={styles.itemCard}>
      <View style={styles.itemimg}>
        
        <Image style={styles.imgItem} source={{ uri: item.image_url }} /> 
      </View>
    
    
      <View style={styles.itemDescription}>

       <View style={{flexDirection: 'row', justifyContent:'space-around',alignItems:'center'}}>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.package}>Six Pack</Text>
      </View>
        <Text style={styles.text}>{item.name}</Text>
        </View> 
      
      <View style={styles.size}><Text style={[styles.text, {color: 'white'}]}>1.5L</Text></View>
      
    </View></Pressable>
  )
}

const styles = StyleSheet.create({
  itemCard: {
    height: 200,
    width: 180,
    backgroundColor: "white",
    margin: 5,
    borderRadius: 20,
    elevation: 5,
    overflow: 'hidden', 
    position: 'relative'
  },
  itemimg: {
    height:'70%',
    width: '100%',
    backgroundColor: 'purple', 
    justifyContent: 'center', 
    alignItems: 'center',
  },
  imgItem: {
    height: '100%', 
    width: '100%', 
    contentFit: 'cover'
  },
  itemDescription:{
    padding: 6,
    position: 'relative'

  },
  text: {
    color: 'gray',
    fontWeight: '600',
    padding:2,
    fontWeight:'700',
    fontSize: 14,


  },
  price:{
    fontWeight:'700',
    fontSize: 16,
    padding: 0,
    color: '#772727',
    

  },
  package:{
    fontSize: 14,
    color: '#9b9b9b',
    fontWeight:'700',
    

  },
  size:{
    position:'absolute',
    right:0,
    padding: 5,
    backgroundColor: '#751818',
    borderBottomLeftRadius:10,
     

  }
})

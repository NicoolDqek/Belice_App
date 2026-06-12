import React from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import itemsData from '../../assets/mocks/itema.json'
import ItemsCards from '../cards/ItemsCards'
import { Text } from 'react-native'
export default function TopPick() {
  return (
    <View style={styles.topContainer}>
       <View style={{flexDirection: 'row', alignItems:'space-between',justifyContent:'space-between'}}> 
<Text style={styles.title}>TOP PICK</Text>
<Text style={styles.see}>Ver Mas</Text>

       </View>
        
      <FlatList
      data={itemsData.slice(0, 4)}
      renderItem={({item,index})=> (<ItemsCards item={item} index={index}/>)}
      keyExtractor={(item)=> item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      paddingVertical={10}
      >
    

      </FlatList>
    </View>
  )
}

const styles = StyleSheet.create({
title:{
    fontSize: 14,
    paddingStart:15,
    fontWeight: '900',
    letterSpacing: 3,
    color: 'gray'
},
    topContainer:{
        paddingVertical:5,
        paddingHorizontal:10,
        height: 'auto',
       
    },
    see:{
         fontSize: 15,
        paddingHorizontal:10,
        fontWeight: '900',
        width:100,
        color: 'gray',
        letterSpacing: 3,

    }

})

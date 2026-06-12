import React from 'react'
import { FlatList, StyleSheet, View,Text, Pressable} from 'react-native'
import categories from '../../assets/mocks/categories.json'
import CategoryHomeCard from '../cards/CategoryHomeCard'
import { useRouter } from 'expo-router'
export default function CategoriesHome() {

  const router= useRouter()
  
  return (
    <View style={styles.categories}>
       <View style={{flexDirection: 'row', alignItems:'space-between',justifyContent:'space-between'}}> 
      <Text style={styles.title}>CATEGORIES</Text>
      <Pressable
      onPress={()=>router.push('/Categories')}
      ><Text style={styles.see}>Ver Mas</Text></Pressable>
      
      
             </View>
      <FlatList
      data={categories}
      renderItem={({item,index}) => (
      <CategoryHomeCard item={item} index={index} />
      )}
      keyExtractor={(item) => item.id.toString()}
      horizontal
      showsHorizontalScrollIndicator={false}
      />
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

    },
  categories:{
    height: 'auto',
    paddingVertical:30,
     
    justifyContent: 'center',
    
  },
  textCaterogory:{
   
  }
})
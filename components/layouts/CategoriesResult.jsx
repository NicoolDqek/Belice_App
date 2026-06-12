import React, { useEffect, useState } from 'react'
import { Pressable, StyleSheet, View, Text, ScrollView, FlatList } from 'react-native'
import CategoryHomeCard from '../cards/CategoryHomeCard'
import DATA_TARJETAS from '../../assets/mocks/categories.json'
export default function CategoriesResult() {
    const [category, setCategory] = useState(DATA_TARJETAS[0]?.id || '')
 
   
    const filtrar = DATA_TARJETAS.find(r => r.id === category)

    const subcategoriasAMostrar =  filtrar ?  filtrar.subcategories : []

  return (
    <View style={styles.categoriesSection}>
      
      <View style={styles.categoriesSidebar} showsVerticalScrollIndicator={false}>
        <FlatList
        data={DATA_TARJETAS}
        keyExtractor={(item, index) => index.toString()}
        numColumns={1}  
        renderItem={({ item }) => (
          
         <Pressable
         onPress={()=> setCategory(item.id)}
         style={styles.categoryButton}>
          <Text style={styles.categoryText}>{item.name}</Text>
        </Pressable>
       
        )}
      />
        
      </View>

 
      <FlatList
        data={subcategoriasAMostrar}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator= {false}
        
        numColumns={2}  
        columnWrapperStyle={styles.row}  
        style={styles.cardsContainer}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
             <CategoryHomeCard item={item} height={140} padding={2} width={120}/>
          </View>
        )}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  categoriesSection: {
    flex: 1,
    flexDirection: 'row',
    marginTop:10,
  },
  categoriesSidebar: {
    flex: .3, 
    
 
  },
  cardsContainer: {
    flex: 3, 
  },
  categoryButton: {
    paddingVertical: 15,
    marginVertical: 5,
    alignItems: 'flex-start',
   
  },
  categoryText: {
    fontWeight: '800',
    
     

  },
  row: {
    justifyContent: 'space-between',  
  },
  cardWrapper: {
    flex: 1,
    
  },
})

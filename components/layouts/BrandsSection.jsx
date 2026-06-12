import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import BrandData from '../../assets/mocks/brand.json'
import BrandCard from '../cards/BrandCard'

export default function BrandSection() {
  return (
    <View style={styles.brands}>
      <View style={styles.header}> 
        <Text style={styles.title}>MARCAS</Text>
        <Text style={styles.see}>Ver Mas</Text>
      </View>

      <FlatList
        numColumns={2} 
        columnWrapperStyle={styles.row} 
        data={BrandData.slice(0, 4)}
        renderItem={({ item, index }) => (
          <BrandCard item={item} index={index} />
        )}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false} 
      />
    </View>
  )
}

const styles = StyleSheet.create({
  brands: {
    marginBottom: 10,
    marginTop: 10,

    paddingBottom: 20,
    width: '100%', 
  },
  header: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
   
  },
  title: {
    fontSize: 14,
    paddingStart: 15,
    fontWeight: '900',
    letterSpacing: 3,
    color: 'gray'
  },  
  see: {
    fontSize: 15,
    paddingHorizontal: 15,
    fontWeight: '900',
    color: 'gray',
    letterSpacing: 3,
  },
  row: {
    flex: 1,
    justifyContent: 'space-between', 
    paddingHorizontal: 15,
    marginBottom: 15, 
  }
})

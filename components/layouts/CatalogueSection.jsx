import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import dataitems from '../../assets/mocks/itema.json';
import ItemsCards from '../../components/cards/ItemsCards';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function CatalogueSection() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['Top']}>
        <View style={styles.encabezado}>
       <Text style={styles.result}>120 Resultados</Text>

       <Pressable style={styles.filterBUtton}>
        <Ionicons name="filter" size={25} style={styles.icon} />

       </Pressable>
      
        </View>
      <FlatList
        numColumns={2}
        data={dataitems}
        renderItem={({ item, index }) => (
          <ItemsCards item={item} index={index} />
        )}
        keyExtractor={(item) => item.id.toString()}
        style={styles.search}
        contentContainerStyle={styles.scrollContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 50, 
    borderTopRightRadius: 50,
  
  },encabezado:{
    flexDirection: 'row',
    padding: 10,
    alignItems:'center',
    justifyContent: 'space-between'
  },
  result:{
    paddingTop:10,  
    paddingLeft:12,
    fontWeight: 'bold',
    fontSize: 16,
    color: 'gray'

  },
  search: {
    flex: 1,
    width: '100%',
    
  },
  scrollContent: {
    flexGrow: 1,
  },
  filterBUtton:{
      paddingTop:10,  
    paddingRight:15,
    fontWeight: 'bold',
    fontSize: 16,
    
  }, icon:{
    backgroundColor: '#d5d3d3',
    padding:5,
    borderRadius:10,
    elevation:5,
    color: '#560a0a'
  }
});

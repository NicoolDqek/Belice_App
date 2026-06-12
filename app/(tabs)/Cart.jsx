import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import CartCard from '../../components/cards/CartCard'
import { Stack } from 'expo-router'
import { FontAwesome, FontAwesome6, Fontisto } from '@expo/vector-icons'

export default function CartScreen() {

      const [selected, setSelected] = useState(false);    
  
  return (
    <View style={{padding:10,flex:1}}> 
      <Stack.Screen 
          options={{
            title: 'Carrito',
             headerTitle: 'Carrito de Compras', 
            headerTransparent: false,
            headerShadowVisible: false,
            headerTintColor: '#ffffff',
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#380604',
               
            },
          }}
        />
      <CartCard/>
      <View style={styles.fixedFooter}>
              <View style={styles.footerTab}>
  <TouchableOpacity 
 
      onPress={() => setSelected(!selected)}
      activeOpacity={0.8}
    >
      <FontAwesome
        name={selected ? "dot-circle-o" : "circle-o"} 
        size={24} 
        color={selected ? "#5a0202ce" : "#8c8b8bce"} 
        style={styles.footerIcon}
      />      
    </TouchableOpacity>
     <Text style={styles.footerTabText}>ALL</Text>

              </View>
      
              <View style={styles.footerTab}>
                <Text style={styles.footerTabText}>TOTAL:</Text>
                <Text style={styles.footerTabText}> $100.000</Text>
              </View>
      
              <TouchableOpacity style={styles.buyButton}>
                <Text style={styles.buyButtonText}>Comprar Ahora</Text>
              </TouchableOpacity>
            </View>
    </View>
  )
}

const styles= StyleSheet.create({
  fixedFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  footerIcon:{
  marginRight: 5
  },
  footerTab: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    flexDirection: 'row'
  },
  footerTabText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#5a0202ce',
    
  },
  buyButton: {
    
    backgroundColor: '#530101ef',
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation:4,
    width: 130
  },
  buyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

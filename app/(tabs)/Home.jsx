import React from 'react'
import { ScrollView, View } from 'react-native'
import { Stack } from 'expo-router'
import { useHeaderHeight } from '@react-navigation/elements'
import Slider from '../../components/layouts/Slider'
import CategoriesHome from '../../components/layouts/CategoriesHome'
import TopPick from '../../components/layouts/TopPick'
import Brads from '../../components/layouts/Combo'
import Combo from '../../components/layouts/Combo'
import BrandSection from '../../components/layouts/BrandsSection'

export default function HomeScreen() {

  return (
     <ScrollView showsVerticalScrollIndicator={false}>
    <View style={{ flex: 1 }}>
     <Stack.Screen 
  options={{
    title: 'Home',
    headerTransparent: false,
    headerShadowVisible: false,
    headerTintColor: '#ffffff',
    headerTitleAlign: 'left',
    headerStyle: {
      backgroundColor: '#380604',
       
    },
  }}
/>
      <Slider />
      <CategoriesHome/>
      <TopPick/>
      <BrandSection/>
      <Combo/>
    </View></ScrollView>
  )
}

 
import { Stack } from 'expo-router';
import {  StyleSheet, Text, View } from 'react-native';
import BarSection from '../../components/layouts/BarSection'
import CatalogueSection from '../../components/layouts/CatalogueSection'

export default function CatalogueScreen() {
  return (
    <View style={styles.catalogue}>
        <Stack.Screen 
      options={{
        title: 'Catalogue',
         headerTitle: '', 
        headerTransparent: false,
        headerShadowVisible: false,
        headerTintColor: '#ffffff',
        headerTitleAlign: 'left',
        headerStyle: {
          backgroundColor: '#380604',
           
        },
      }}
    />

<BarSection/>
<CatalogueSection/>
 
  
    </View>
  );
}

const styles = StyleSheet.create({
   catalogue:{
          flex: 1,
          backgroundColor: '#380604',
           position: 'relative',
           
           

   },search:{
    
   }
});

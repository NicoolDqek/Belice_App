import { Stack, Tabs } from 'expo-router';
import React from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { HapticTab } from '@/components/haptic-tab';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Fontisto from '@expo/vector-icons/Fontisto';
export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="Home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) =><Fontisto name="home" size={24} color={color}/>,
        }}
      /> 

      <Tabs.Screen
        name="Catalogue"
        options={{
          title: 'Catalogue',
          tabBarIcon: ({ color }) => <Fontisto name="nav-icon-grid" size={20} color={color} />,
        }}
      />
        <Tabs.Screen
        name="Cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => <Fontisto name="shopping-basket" size={24} color={color}/>,
        }}
      />
         <Tabs.Screen
        name="Favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) =>  <FontAwesome6 name="heart" size={24} color={color} />,
        }}
      />
        <Tabs.Screen
        name="Perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <FontAwesome name="user-circle-o" size={24} color={color}/>,
        }}
      /> 

   
    </Tabs>
    

    
  );
}

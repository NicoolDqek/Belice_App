import { useRoute } from '@react-navigation/native';
import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react'
import { Pressable, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import items from '../../assets/mocks/itema.json'
import { Image } from 'expo-image';
import { IMAGES } from '../../constants/theme';
import { StyleSheet } from 'react-native';
import { ImageBackground } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import { ScrollView } from 'react-native';
import Fontisto from '@expo/vector-icons/Fontisto';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function ItemDetails() {

      const route = useRoute();
const { id } = useLocalSearchParams();

const item = items.find(item => item.id == id)
 const precioFormateado = new Intl.NumberFormat('es-CO').format(item.price  * 0.90);
  return (
    <View style={styles.detailScreen} >
<StatusBar style="auto" />
        <Stack.Screen
         options={{
    title: 'Detalles',
    headerTransparent: true,
    headerShadowVisible: false,
    headerTintColor: '#431111',
    headerTitleAlign: 'center',

    headerStyle: {
      backgroundColor: 'transparent',
    },
    headerTitleStyle:{
        fontWeight: 'bold',
        fontSize: 20,
    
    },
     
   
  }}
/>


 
    <ImageBackground source={IMAGES.viñedo} style={styles.headerimg}>
        
    </ImageBackground>

    <ScrollView style={styles.detailsection}>
      <View style={styles.detailCard}>
        
        <View style={{ flexDirection: 'row', width: '100%' }}>
          
          <View style={styles.imgItem}>
            <Image style={styles.imgcard} source={IMAGES.png} />
          </View>

          <View style={{ flex: 1 }}> 
            <View style={styles.tabledata}>
              
              <View style={styles.row}>
                <View style={styles.colunm}>
                  <Text style={styles.tittle}>Categoria</Text>
                  <Text style={styles.data}>{item.category}</Text>
                </View>
                <View style={styles.colunm}>
                  <Text style={styles.tittle}>Capacidad</Text>
                  <Text style={styles.data}>{item.capacidad}</Text>
                </View>
              </View>

              <View style={styles.row}>
                <View style={styles.colunm}>
                  <Text style={styles.tittle}>Años</Text>
                  <Text style={styles.data}>{item.ano_conserva}</Text>
                </View>
                <View style={styles.colunm}>
                  <Text style={styles.tittle}>N. Alcohol</Text>
                  <Text style={styles.data}>{item.nivel_alcohol}</Text>
                </View>
              </View>

              <View style={styles.row}>
                <View style={styles.colunm}>
                  <Text style={styles.tittle}>Origen</Text>
                  <Text style={styles.data}>Francia</Text>
                </View>
                <View style={styles.colunm} /> 
              </View>

            </View>
          </View>

        </View>
     <View style={styles.nameItem}>
     <Text style={styles.name}>{item.name}</Text>
     <Text style={styles.brand}>{item.marca}</Text>
     

     <View style={styles.priceSection}>
<View style={styles.prices}>
     <Text style={styles.price}>${precioFormateado}</Text>
     <Text style={styles.desc}>${item.price}</Text>
     </View>
     <View style={styles.shares}>
      <AntDesign name="message" size={24} color="black" style={styles.icon}/>
      <FontAwesome name="share" size={24} color="black" style={styles.icon}/>
    
     </View>

     </View>

<View style={styles.extradata}>

    <View style={styles.colunmB}>
                  <Text style={styles.tittlet}>Ventas  </Text>
                  <Text style={styles.datat}>1000</Text>
                </View>
                 <View style={styles.colunmB}>
                  <Text style={styles.tittlet}>Reservas  </Text>
                  <Text style={styles.datat}>120</Text>
                </View>        
                    <Pressable style={{ flexDirection:'row'}}>
                        <Text style={styles.tittlet}>Comentarios </Text>
                  <Text style={styles.datat}>100</Text>
                    </Pressable>
                  
</View>



</View>
      </View>  
    </ScrollView> 
     <View style={styles.fixedFooter}>
        <TouchableOpacity style={styles.footerTab}>
          <FontAwesome6 name="heart" size={24} color="#5a0202ce" />
          <Text style={styles.footerTabText}>Deseos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerTab}>
         <Fontisto name="shopping-basket" size={24} color="#5a0202ce"/>
          <Text style={styles.footerTabText}>Carrito</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Comprar Ahora</Text>
        </TouchableOpacity>
      </View>
  

  </View>
  )
}
 
 


const styles= StyleSheet.create({

    detailScreen: {
        flex: 1,
        backgroundColor: 'white',
       
    },
    headerimg:{
        height: 300,
        width: '100%',
      
    }, 
    detailsection:{
        flex: 1,
        marginTop: -70, 
        backgroundColor:"white",
        borderTopLeftRadius:40,
        borderTopRightRadius:40,
        padding: 24,  
         overflow: 'visible', 
    },
    detailCard: {
    width:'100%',

     
    },
    imgItem:{
    marginTop:-170,
    backgroundColor:'transparent',
    

  
    },
    imgcard:{
        height: 400,
        width:100,
        
    },
    tabledata: {
      justifyContent:'center',
     padding: 10,
     marginLeft: 20
    
   
    },
    row:{
     
     flexDirection: 'row',
     paddingVertical: 8,
     width: '100%'

    },
    colunm:{
     flexDirection:'column',
     flex: 1,
     padding: 2,

     

    },
    tittle:{
     color: '#a69e9ece',
     fontWeight: '900',
     letterSpacing: 2,
     fontSize: 15
    
    },
    data:{
     color: '#383636ce',
     fontWeight: '700',
     paddingTop:5,
     fontSize: 15,
    },
    nameItem:{

    },
    name:{
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: 2,
        paddingTop: 10
        
    },
    brand:{
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 2,
        color: '#8c8b8bce',
        paddingVertical: 10
    },
    priceSection:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems: 'center'
    },
    prices:{
        paddingVertical:10
    
    },
    price:{
        fontSize: 30,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#520808ce',
    },
    desc:{
    textDecorationLine: 'line-through',
    color: '#8c8b8bce',
    fontWeight: '700',
    },shares:{
        flexDirection: 'row',
        padding:10
    },
    icon: {
        padding:10,
        backgroundColor: '#530101ef',
        borderRadius:30,
        marginHorizontal:10,
        color:'white',
        elevation: 5
    }, 
    
    extradata:{
        flexDirection: 'row',
        paddingVertical:20,
        borderTopColor:'gray',
        borderWidth: 1,
        borderLeftWidth:0,
        borderRightWidth:0,
        borderTopColor: '#97979759',
        borderBottomColor:'#97979767',
        width: '100%',
        justifyContent: 'center',
        alignItems:'center',
        marginTop:10
       

    },colunmB:{
        flexDirection: 'row',
        alignItems:'center',
        flex:1,
        marginHorizontal:6,
        
        

    },tittlet:{
       fontWeight: '900',
       color: '#6d6d6dce',
       fontSize:14
    },
    datat:{
    fontWeight: '900',
    color: '#000000ce',
    fontSize:14
    }, 
    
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
  footerTab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  footerTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5a0202ce',
    marginTop: 2,
  },
  buyButton: {
    flex: 2,
    backgroundColor: '#530101ef',
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    elevation:4
  },
  buyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',}
})

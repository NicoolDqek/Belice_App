import React, { useState } from 'react'; 
import { Image } from 'expo-image';
import { Button, Platform, Pressable, StyleSheet, Text, TextInput, View, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import SvgTop from '../../components/svgTop';
import DateTimePicker from "@react-native-community/datetimepicker";
 
import DropdownComponent from '../../components/Dropdown';


export default function registerScreen() {
  const router = useRouter();
  

  const [scrollY, setScrollY] = useState(0);


  const dentroDeLasOndas = scrollY > 60; 
  
  const colorDinamicoTitulo = dentroDeLasOndas ? '#ffffff' : '#630606';
  const colorDinamicoSubtitulo = dentroDeLasOndas ? '#e0e0e0' : '#919090';
  const marginDinamicoTitulo= dentroDeLasOndas ? 30 : 20

  const [date, setDate] = useState(new Date());

  const [show, setShow] = useState(false);

 const handleChange = (event, selectedDate) => {

  setShow(false);

  if (selectedDate) {
    setDate(selectedDate);
  }
};

const formattedDate =
  date instanceof Date
    ? date.toISOString().split("T")[0]
    : "";
 
  
  return (
    <View style={styles.container}>
     
      <SvgTop/>
      
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16} 
        onScroll={(event) => {
          const y = event.nativeEvent.contentOffset.y;
          setScrollY(y); 
        }}
      >
        <View style={styles.formContainer}>
         
          <Text style={[styles.titulo, { color: colorDinamicoTitulo }]}>
            Crear Cuenta
          </Text>
          <Text style={[styles.subtitle, { color: colorDinamicoSubtitulo }, { marginBottom: marginDinamicoTitulo }]}>
            Ingresa sus datos personales
          </Text>
         
          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color:colorDinamicoTitulo}]}>Nombres</Text>
              <TextInput placeholder='Ej: nicool' placeholderTextColor="gray" style={styles.textInput} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel,{color:colorDinamicoTitulo}]}>Apellidos</Text>
              <TextInput placeholder='Ej: Cueca ' placeholderTextColor="gray" style={styles.textInput} />
            </View>
          </View>
         
          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>E-mail</Text>
              <TextInput placeholder='Nicoolqek@gmail.com' placeholderTextColor="gray" keyboardType='email-address' style={styles.textInput} />
            </View>
          </View>  

          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Contraseña</Text>
              <TextInput placeholder='********' placeholderTextColor="gray" secureTextEntry={true} style={styles.textInput} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Confirmar Contraseña</Text>
              <TextInput placeholder='*********' placeholderTextColor="gray" secureTextEntry={true} style={styles.textInput} />
            </View>
          </View>   

          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Pressable  onPress={() => setShow(true)}><Text style={styles.inputLabel}>Fecha Nacimiento</Text>
              <TextInput placeholder='AA/MM/DD' placeholderTextColor="gray"
  value={formattedDate}
  editable={false}
  placeholder="Seleccionar fecha"
  placeholderTextColor="gray"
  style={styles.textInput}
/></Pressable>
             {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={handleChange}
            
        />
      )} 
            </View>
             <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ciudad</Text>
               <DropdownComponent/>
            </View>
          </View>   
         
          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Direccion</Text>
              <TextInput placeholder='cll 137a..' placeholderTextColor="gray" style={styles.textInput} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Telefono</Text>
              <TextInput placeholder='3118...' placeholderTextColor="gray" keyboardType='phone-pad' style={styles.textInput} />
            </View>
          </View>   
        </View>
  
        <View style={styles.linkSection}>
          <Pressable onPress={() => router.push('/auth/Login')}>
            <Text style={styles.login}>Ya tengo cuenta</Text>
          </Pressable>
          
        </View>
        
        <Pressable style={styles.loginBuntton}>
          <Text style={styles.buttonText}>Registrarse</Text>
        </Pressable>
      </ScrollView>

      <StatusBar style="light"/> 
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff", 
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 290,  
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 15,
  },
  inputGroup: {
    flex: 1,        
    marginHorizontal: 6, 
  },
  textInput: {
    borderWidth: 1,
    padding: 10,
    fontSize: 16,
    elevation: 4,
    borderRadius: 10,
    backgroundColor: "#eeeaea",
    color: "#000",
    borderColor: '#ccc'
  },
  titulo: {
    fontSize: 44,
    fontWeight: "900",
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    letterSpacing: 2,
    marginBottom: 25
  },
  inputLabel:{
    marginBottom: 6,
    color: "#630606",
    fontWeight: "400",
    fontSize: 13,
    letterSpacing: 1,
  },
  linkSection: {
    flexDirection: "row",
    justifyContent: "center",
    width: '100%',
    marginTop: 6
  },
  login: {
    color: "gray",
    textDecorationLine: "underline",
    textDecorationColor: 'gray',
    fontWeight: "500",
    fontSize: 16,
    
  },
  loginBuntton: {
    padding: 12,
    backgroundColor: "#630606",
    width: "60%",
    borderRadius: 10,
    marginTop: 20,
    alignSelf: 'center'
  },
  buttonText:{
    color: "#f9eeee",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 4,
  }
});

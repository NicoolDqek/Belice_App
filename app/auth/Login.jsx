import { Image } from 'expo-image';
import { Button, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import SvgTop from '../../components/svgTop';



export default function LoginScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      
      <SvgTop/>
      
    
      <View style={styles.formContainer}>
        <Text style={styles.titulo}>Bienvenido</Text>
        <Text style={styles.subtitle}>Ingresa en su cuenta</Text>
       
         
        <View style={styles.inputGroup}>
  <Text style={styles.inputLabel}>E-mail</Text>

  <TextInput
    placeholder='Nicoolqek@gmail.com'
    placeholderTextColor="gray"
    style={styles.textInput}
  />
</View>

<View style={styles.inputGroup}>
  <Text style={styles.inputLabel}>Contraseña</Text>

  <TextInput
    placeholder='Contraseña'
    placeholderTextColor="gray"
    secureTextEntry={true}
    style={styles.textInput}
  />
</View>
       
         
      </View>

      <View style={styles.linkSection}>
        <Pressable   onPress={() =>router.push('/auth/Register')}>
          <Text style={styles.forgotten}>¿No tienes cuenta?</Text>
        </Pressable>

<Text style={styles.forgotten}>¿olvidades tu contraseña?</Text>

      </View>
      

      <Pressable
      style={styles.loginBuntton}
      onPress={() => router.push('/(tabs)/Home')}
      >
      <Text style={styles.buttonText}>Ingresar</Text>
      </Pressable>
      <StatusBar style="light"/> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",  
    alignItems: "center",
    justifyContent: "center"
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 200, 
 

  },
  titulo: {
    fontSize: 60,
    color: "#630606", 
    fontWeight: "900",
    letterSpacing: 2,
    
  
  },
  subtitle: {
    fontSize: 15,
    color: "#919090",
  textAlign: "right",
  letterSpacing:2

  },
  inputGroup:{
 width: "80%",
 marginTop: 20,

  },
  inputLabel:{
   marginBottom: 6,
  color: "#630606",
  fontWeight: "400",
  paddingStart:20,
  fontSize:13,
  letterSpacing:2

  },
  textInput: {
    padding: 10,
    paddingStart: 30,
    width: "100%",
    height: 50,
    elevation: 5,
    borderRadius: 10,
    backgroundColor: "#ebebeb",
    color: "#000"
  },
  linkSection: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around"
  },
  forgotten: {
    color: "gray",
    textDecorationLine: "underline",
     textDecorationColor: 'gray',
     fontWeight: "500",
     margin: 10,
     marginBottom: 0
     

  },
  loginBuntton: {
    padding:7,
    backgroundColor:"#630606",
    width: "50%",
    borderRadius: 10,
    marginTop:30
    
    
  },
  buttonText:{
  color: "#f9eeee",
  textAlign: "center",
  fontSize:18,
  fontWeight:"700",
  letterSpacing: 4,
  }
});

import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  const [estatura, setEstatura]=useState();
  const [peso, setPeso]=useState();
  const [resultadoIMC, setResultadoIMC]=useState();
  const [gradoObesidad,setGradoObesidad]=useState();

  const convetirFloat=(valor)=>{
    return parseFloat(valor).toFixed(2);
  };
  const calcularIMC=()=>{
    let estaturaFloat=convetirFloat(estatura);
    let pesoFloat=convetirFloat(peso);
    let IMC=(pesoFloat)/(estaturaFloat)**2;
    setResultadoIMC(IMC.toFixed(2));
    setGradoObesidad(imprimirGradoObsidad(IMC));
  };
  const imprimirGradoObsidad=(valorIMC)=>{
    if(valorIMC <=15)
      return "Delgadez muy severa";

    if(valorIMC >15 && valorIMC <=15.9)//-----------
      return "Delgadez severa";

    if(valorIMC >16 && valorIMC <=18.4)//-----------
      return "Delgadez";

    if(valorIMC >18.5 && valorIMC <=24.9)//------
      return "Peso saludable";

    if(valorIMC >25 && valorIMC <=29.9)//---------
      return "Sobrepeso";

    if(valorIMC >30 && valorIMC <=34.9)//-------
      return "Obesidad moderada";

    if(valorIMC >35 && valorIMC <=39.9) //---------
      return "Obesidad severa";

    if(valorIMC >=40 )//-------
      return "Obesidad muy severa";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>RETO 25: </Text>
      <Text style={styles.titulo}>CALCULADORA IMC</Text>
      <TextInput
        style={styles.cajaTxt}
        value={estatura}
        onChangeText={(dato)=>{
          setEstatura(dato);
        }}
        placeholder='Ingrese estatura en metros ejm: 1.70'
      />
      <TextInput
        style={styles.cajaTxt}
        value={peso}
        onChangeText={(dato)=>{
          setPeso(dato);
        }}
        placeholder='Ingrese peso en kg ejm: 75' 
      />
      <Button
        title='CALCULAR IMC'
        onPress={calcularIMC}
      />
      <Text style={styles.subTitulo}>Resultados:</Text>
      <Text style={styles.label} >Tu IMC es: {resultadoIMC}</Text>
      <Text  style={styles.label}>Tu grado de obesidad es: {gradoObesidad}</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems:'stretch',

    marginHorizontal:10
  },

  titulo:{
    fontSize:30,
    fontWeight:'bold',
    marginBottom:20,
    textAlign:'center'
  },
    subTitulo:{
    fontSize:20,
    fontWeight:'bold',
    marginVertical:20,
    textAlign:'center'
  },
  cajaTxt:{
    borderWidth:2,
    borderColor:'gray',
    textAlign:'center',
    marginBottom:10,
    marginHorizontal:50,
    paddingVertical:20
  },
  label:{
    fontSize:15,
    textAlign:'center'
  },
});

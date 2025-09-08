import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import Testimonio from './Componentes/Testimonio';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll}>
        <View style={styles.encabezado}>
          <Image style={styles.enca} source={require('./imagenes/encabezado.png')}></Image>
          <Text style={styles.tituloText}>Esto es lo que dicen nuestros alumnos sobre FreeCodeCamp:</Text>
        </View>

        <View>
          <Testimonio
            imagen={require('./imagenes/Shawn.png')}
            nombre='Shawn Wang'
            pais='en Singapur'
            cargo='Ingeniero de Software'
            empresa='en Amazon'
            testimonio='"Da miedo cambiar de carrera. Solo gané la confianza de que podía programar trabajando a través de los cientos de horas de lecciones gratuitas en freeCodeCamp. Dentro de un año tuve un trabajo de seis cifras como ingeniero de software. freeCodeCamp cambió mi vida."'
            cropLeft 
          ></Testimonio>

          <Testimonio
            imagen={require('./imagenes/Sarah.png')}
            nombre='Sarah Chima'
            pais='en Nigeria'
            cargo='Ingeniera de Software'
            empresa='en ChatDesk'
            testimonio='"FreeCodeCamp fue la puerta de entrada a mi carrera como desarrollador de software. El plan de estudios bien estructurado llevó mis conocimientos de programación de un nivel de principiante total a un nivel muy seguro. Era todo lo que necesitaba para conseguir mi primer trabajo de desarrollador en una empresa increíble."'
          ></Testimonio>

          <Testimonio
            imagen={require('./imagenes/Emma.png')}
            nombre='Emma Bostian'
            pais='en Suecia'
            cargo='Ingeniera de Software'
            empresa='en Spotify'
            testimonio='"Siempre he tenido problemas para aprender JavaScript. 
            He tomado muchos cursos, pero el curso de freeCodeCamp fue el que se quedó. Estudiar JavaScript, así como estructuras de datos y algoritmos en freeCodeCamp me dio las habilidades y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify."'
          ></Testimonio>
        </View>
        <StatusBar style="auto" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#f8f8f8ff', 
    alignItems: 'center', 
    justifyContent: 'center', 
  },

  encabezado: {
    flex: 1,
    backgroundColor: '#f8f8f8ff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    paddingBlockEnd: 10,
  },

  tituloText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },

  enca: {
    width:'100%',
    height:80,
    alignSelf: 'center',
  },
  
  scroll: {
    width: '100%'
  }
});
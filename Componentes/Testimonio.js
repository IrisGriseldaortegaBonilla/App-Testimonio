import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

function Testimonio(props) {
  return (
    <View style={styles.testimonios}>
      <View style={styles.imagenview}>
       <Image
          style={[styles.image, props.cropLeft && styles.imageCropLeft]}
          source={props.imagen}
          resizeMode="cover"
        />
      </View>
      
      <View style={styles.infoview}>
        <View style={styles.agrupartexto}>
          <Text style={styles.stylebold}>{props.nombre}</Text>
          <Text style={styles.text2}> {props.pais}</Text>
        </View>

        <View style={styles.agrupartexto}>
          <Text style={styles.text2}>{props.cargo}</Text>
          <Text style={styles.stylebold}> {props.empresa}</Text>
        </View>

        <Text style={styles.text1}>{props.testimonio}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  imagenview: {
    flex: 1.5,
    alignSelf: 'center',
    overflow: 'hidden', 
  },

  infoview: {
    flex: 2.3,
    alignSelf:'center',
  },

  agrupartexto: {
    flexDirection: 'row',
    justifyContent: 'center',
    textAlign: 'center',
    paddingBlockEnd: 10,
  },

  testimonios: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'row',
    minHeight: 250,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,
    elevation: 9,
    marginBottom: 15,
    marginTop: 10,
  },
  
  image: {
    width:'110%',
    height:250,
  },
  
  imageCropLeft: {
  marginLeft: -20, 
},

  stylebold: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  text1: {
    fontSize: 15,
    textAlign: 'justify',
    padding: 10,
  },
  
  text2: {
    fontSize: 15,
  },

  imageShawn: {
  width: 120,
  height: 250,
},
})

export default Testimonio;

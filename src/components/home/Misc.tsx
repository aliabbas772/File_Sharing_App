import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'
import CustomText from '../global/CustomText'
import { commonStyles } from '../../styles/commonStyles'

const Misc = () => {
  return (
    <View style={styles.container}>
      <CustomText fontSize={13} fontFamily="Okra-Bold">
        Explore
      </CustomText>

      <Image
        style={styles.addBanner}
        source={require('../../assets/icons/adbanner.png')}
      />

      <View style={commonStyles.flexRowBetween}>
        <CustomText fontSize={22} fontFamily="Okra-Bold" style={styles.text}>
        #1 World Best File Sharing App
      </CustomText>

      <Image
        style={styles.image}
        source={require('../../assets/icons/share_logo.jpg')}
      />
      </View>

      <CustomText style={styles.text2} fontFamily="Okra-Bold" >
        Made with ❤️ - Ali
      </CustomText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  addBanner: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginVertical: 25,
  },
  text: {
    width: '60%',
    opacity: 0.5
  },
  text2: {
    opacity: 0.5,
    marginTop: 10
  },
  image: {
    resizeMode: 'contain',
    width: '35%',
    height: 120,
  }

})

export default Misc
import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import CustomText from '../global/CustomText'

const BreakerText:FC<{ text: String }> = ({ text }) => {
  return (
    <View style={styles.breakerContainer}>
      <View style={styles.horizontalLine} />
            <CustomText
            fontFamily="Okra-Medium"
            color="#ffffff"
            fontSize={12}
            style={styles.breakertext}
            >
              {text}
          </CustomText>
       <View style={styles.horizontalLine} />
    </View>
  )
}

export default BreakerText

const styles = StyleSheet.create({

    breakerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
        width: "80%"
    },
    horizontalLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#aba5a5ff',
    },
    breakertext: {
        marginHorizontal: 10,
        color: "#fff",
        opacity: 0.8,
        textAlign: 'center'
    }
})
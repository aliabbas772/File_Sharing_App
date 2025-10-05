import { View, Text, TouchableOpacity } from 'react-native'
import React, { FC } from 'react'
import { optionStyles } from '../../styles/optionsStyles'
import { Colors } from '../../utils/Constants'
import CustomText from '../global/CustomText'
import Icon from '../global/icon'
import { useTCP } from '../../service/TCPProvider'
import { navigate } from '../../utils/NavigationUtil'
import { pickDocument, pickImage } from '../../utils/libraryHelpers'

const Options: FC<{
  isHome?: boolean,
  onFilePickedUp?: (file: any) => void,
  onMediaPickedUp?: (media: any) => void
}> = ({
  isHome,
  onFilePickedUp,
  onMediaPickedUp
}) => {

    const { isConnected } = useTCP();

    const handleUniversalPicker = async (type: string) => {
      if(isHome){
        if(isConnected) {
          navigate('ConnectionScreen')
        }
        else {
          navigate('SendScreen')
        }
        return
      }

      if(type === 'images' && onMediaPickedUp) {
        pickImage(onMediaPickedUp)
      }

      if(type === 'file' && onFilePickedUp) {
        pickDocument(onFilePickedUp)
    }
  }

    return (
      <View style={optionStyles.container}>
        <TouchableOpacity style={optionStyles.subContainer} onPress={() => { handleUniversalPicker('images')}}>
          <Icon name="images" iconFamily="Ionicons" size={20} color={Colors.primary} />
          <CustomText style={{ marginTop: 4, textAlign: 'center' }} fontFamily="Okra-Medium"> Photo </CustomText>
        </TouchableOpacity>

        <TouchableOpacity style={optionStyles.subContainer} onPress={() => { handleUniversalPicker('file') }}>
          <Icon name="musical-notes-sharp" iconFamily="Ionicons" size={20} color={Colors.primary} />
          <CustomText style={{ marginTop: 4, textAlign: 'center' }} fontFamily="Okra-Medium"> Audio </CustomText>
        </TouchableOpacity>

        <TouchableOpacity style={optionStyles.subContainer} onPress={() => {  handleUniversalPicker('file') }}>
          <Icon name="folder-open" iconFamily="Ionicons" size={20} color={Colors.primary} />
          <CustomText style={{ marginTop: 4, textAlign: 'center' }} fontFamily="Okra-Medium"> Files </CustomText>
        </TouchableOpacity>

        <TouchableOpacity style={optionStyles.subContainer} onPress={() => { handleUniversalPicker('file') }}>
          <Icon name="contacts" iconFamily="MaterialIcons" size={20} color={Colors.primary} />
          <CustomText style={{ marginTop: 4, textAlign: 'center' }} fontFamily="Okra-Medium"> Contacts </CustomText>
        </TouchableOpacity>
      </View>
    )
  }

export default Options


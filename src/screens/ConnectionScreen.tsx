import { View, Text, TouchableOpacity, FlatList, Platform, ActivityIndicator } from 'react-native'
import React, { FC, useEffect } from 'react'
import Icon from '../components/global/icon'
import { useTCP } from '../service/TCPProvider';
import { navigate, resetAndNavigate } from '../utils/NavigationUtil';
import { LinearEasing } from 'react-native-reanimated/lib/typescript/css/easing';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { sendStyles } from '../styles/sendStyles';
import { connectionStyles } from '../styles/connectionStyles';
import CustomText from '../components/global/CustomText';
import Options from '../components/home/Options';
import { formatFileSize } from '../utils/libraryHelpers';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { Colors } from '../utils/Constants';

const ConnectionScreen: FC = () => {

  const {
    connectedDevice,
    receivedFiles,
    sentFiles,
    isConnected,
    disconnect,
    sendFileAck,
    totalReceivedBytes,
    totalSentBytes,
  } = useTCP();

  const [activeTab, setActiveTab] = React.useState<'SENT' | 'RECEIVED'>('SENT');

  const renderThumbnail = (mimeType: string) => {
    switch (mimeType) {
      case 'mp3':
        return <Icon name="musical-notes" size={24} color="blue" iconFamily="Ionicons" />
      case 'mp4':
        return <Icon name="videocam" size={24} color="green" iconFamily="Ionicons" />
      case 'jpg':
        return <Icon name="image" size={24} color="orange" iconFamily="Ionicons" />
      case 'pdf':
        return <Icon name="document" size={24} color="red" iconFamily="Ionicons" />
      default:
        return <Icon name="folder" size={24} color="gray" iconFamily="Ionicons" />
    }
  }

  const onMediaPickedUp = (image: any) => {
    console.log('Picked image', image);
    sendFileAck(image, 'image');
  }

  const onFilePickedUp = (file: any) => {
    console.log('Picked file', file);
    sendFileAck(file, 'image');
  }

  useEffect(() => {
    if (!isConnected) {
      resetAndNavigate('HomeScreen')
    }
  }, [isConnected])

  const handleTabChange = (tab: 'SENT' | 'RECEIVED') => {
    setActiveTab(tab);
  }

  const renderItem = ({ item }: any) => {
    return (
      <View style={connectionStyles.fileItem}>
        <View style={connectionStyles.fileInfoContainer}>
          {renderThumbnail(item?.mimeType)}
          <View style={connectionStyles?.fileDetails}>
            <CustomText
              numberOfLines={1}
              fontFamily='Okra-Bold'
              fontSize={10}
            >
              {item?.name}
            </CustomText>
            <CustomText>
              {item?.mimeType} * {formatFileSize(item.size)}
            </CustomText>
          </View>
        </View>

        {item?.available ? (
          <TouchableOpacity
            onPress={() => {
              const normalizedPath =
                Platform.OS === 'ios' ? `file://${item?.url}` : item?.url;
              if (Platform.OS === 'ios') {
                ReactNativeBlobUtil.ios
                  .openDocument(normalizedPath)
                  .then(() => console.log('File opened successfully'))
                  .catch((err) => console.log('Error opening file', err))
              } else {
                ReactNativeBlobUtil.android
                  .actionViewIntent(normalizedPath, '*/*')
                  .then(() => console.log('File opened successfully'))
                  .catch((err) => console.log('Error opening file', err))
              }
            }}
            style={connectionStyles.openButton}
          >

            <CustomText
              numberOfLines={1}
              color="#fff"
              fontFamily='Okra-Bold'
              fontSize={9}
            > Open
            </CustomText>
          </TouchableOpacity>
        ) : (
          <ActivityIndicator size="small" color={Colors.primary} />
        )}

      </View>
    )
  }

  return (
    <LinearGradient
      colors={['#FFFFFF', '#8689ED', '#A066E5']}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}>
      <SafeAreaView />
      <View style={sendStyles.mainContainer}>
        <View style={connectionStyles.container}>
          <View style={connectionStyles.connectionContainer}>
            <View style={{ width: '55%' }}>
              <CustomText
                numberOfLines={1}
                fontFamily='Okra-Medium'>
                Connected with
              </CustomText>

              <CustomText
                numberOfLines={1}
                fontFamily='Okra-Bold'
                fontSize={14}>
                {connectedDevice || 'Unknown'}
              </CustomText>
            </View>
            <TouchableOpacity onPress={disconnect} style={connectionStyles.disconnectButton}>
              <Icon name="remove-circle" iconFamily="Ionicons" size={12} color="red" />
              <CustomText
                numberOfLines={1}
                fontSize={10}
                fontFamily='Okra-Bold'>
                Disconnect
              </CustomText>
            </TouchableOpacity>
          </View>

          <Options
            onFilePickedUp={onFilePickedUp}
            onMediaPickedUp={onMediaPickedUp}
          />

          <View style={connectionStyles.fileContainer}>
            <View style={connectionStyles.fileContainer}>
              <View style={connectionStyles.sendReceiveButtonContainer}>
                <TouchableOpacity
                  onPress={() => handleTabChange('SENT')}
                  style={[
                    connectionStyles.sendReceiveButton,
                    activeTab === 'SENT'
                      ? connectionStyles.activeButton
                      : connectionStyles.inactiveButton,
                  ]}>
                  <Icon
                    name="cloud-upload"
                    size={12}
                    color={activeTab === 'SENT' ? 'fff' : 'blue'}
                    iconFamily="Ionicons" />
                  <CustomText
                    numberOfLines={1}
                    fontFamily="Okra-Bold"
                    fontSize={9}
                    color={activeTab === 'SENT' ? '#fff' : '#000'}>
                    SENT
                  </CustomText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleTabChange('RECEIVED')}
                  style={[
                    connectionStyles.sendReceiveButton,
                    activeTab === 'RECEIVED'
                      ? connectionStyles.activeButton
                      : connectionStyles.inactiveButton,
                  ]}>
                  <Icon
                    name="cloud-upload"
                    size={12}
                    color={activeTab === 'RECEIVED' ? '#fff' : 'blue'}
                    iconFamily="Ionicons" />
                  <CustomText
                    numberOfLines={1}
                    fontFamily="Okra-Bold"
                    fontSize={9}
                    color={activeTab === 'RECEIVED' ? '#fff' : '#000'}>
                    RECEIVED
                  </CustomText>
                </TouchableOpacity>
              </View>

              <View style={connectionStyles.sendReceiveDataContainer}>
                <CustomText fontFamily="Okra-Bold" fontSize={9}>
                  {formatFileSize(
                    (activeTab === 'SENT'
                      ? totalSentBytes
                      : totalReceivedBytes) || 0,
                  )}
                </CustomText>
                <CustomText fontFamily="Okra-Bold" fontSize={12}>
                  /
                </CustomText>
                <CustomText fontFamily="Okra-Bold" fontSize={10}>
                  {activeTab === 'SENT'
                    ? formatFileSize(
                      sentFiles?.reduce(
                        (total: number, file: any) => total + file.size,
                        0
                      ),
                    )
                    : formatFileSize(
                      receivedFiles?.reduce(
                        (total: number, file: any) => total + file.size,
                        0,
                      ),
                    )}
                </CustomText>
              </View>
            </View>

            {(activeTab === 'SENT'
              ? sentFiles?.length
              : receivedFiles?.length) > 0 ? (
              <FlatList
                data={activeTab === 'SENT' ? sentFiles : receivedFiles}
                keyExtractor={item => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={connectionStyles.fileList}
              />
            ) : (
              <View style={connectionStyles.noDataContainer}>
                <CustomText
                  numberOfLines={1}
                  fontFamily="Okra-Medium"
                  fontSize={11}>
                  {activeTab === 'SENT'
                    ? 'No files sent yet. '
                    : 'No files received yet. '}
                </CustomText>
              </View>
            )}

          </View>
        </View>
        <TouchableOpacity onPress={() => resetAndNavigate('HomeScreen')} style={sendStyles.backButton}>
          <Icon
            name="arrow-back"
            iconFamily='Ionicons'
            size={14}
            color="#000"
          ></Icon>
        </TouchableOpacity>

      </View >
    </LinearGradient >
  )
}

export default ConnectionScreen
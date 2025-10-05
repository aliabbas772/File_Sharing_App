import { View, Text, Platform, ActivityIndicator, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import RNFS from 'react-native-fs'
import Icon from '../components/global/icon'
import LinearGradient from 'react-native-linear-gradient'
import { sendStyles } from '../styles/sendStyles'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomText from '../components/global/CustomText'
import { Colors } from '../utils/Constants'
import { connectionStyles } from '../styles/connectionStyles'
import { formatFileSize } from '../utils/libraryHelpers'
import ReactNativeBlobUtil from 'react-native-blob-util'
import { goBack } from '../utils/NavigationUtil'

const ReceivedFileScreen = () => {

    const [receivedFiles, setReceivedFiles] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)

    const getFilesFromDirectory = async () => {
        setIsLoading(true)
        const platformPath =
            Platform.OS === 'android' ?
                `${RNFS.DownloadDirectoryPath}/` :
                `${RNFS.DocumentDirectoryPath}/`;

        try {
            const exists = await RNFS.exists(platformPath)
            if (!exists) {
                setReceivedFiles([])
                setIsLoading(false)
                return
            }

            const files = await RNFS.readDir(platformPath)

            const formattedFiles = files.map(file => ({
                id: file.name,
                name: file.name,
                size: file.size,
                uri: file.path,
                mimeType: file.name.split('.').pop() || 'unknown'
            }));

            setReceivedFiles(formattedFiles)

        } catch (error) {
            console.error('Error Fetching Files: ', error)
            setReceivedFiles([])
        } finally {
            setIsLoading(false)
        }
    }
    useEffect(() => {
        getFilesFromDirectory();
    }, [])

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

    const renderItem = ({ item }: any) => (
        <View style={connectionStyles.fileItem}>
            <View style={connectionStyles.fileInfoContainer}>
                {renderThumbnail(item?.mimeType)}
                <View style={connectionStyles.fileDetails}>
                    <CustomText
                        numberOfLines={1}
                        fontFamily='Okra-Bold'
                        fontSize={8}
                    >
                        {item.name}
                    </CustomText>
                    <CustomText
                        numberOfLines={1}
                        fontFamily='Okra-Medium'
                        fontSize={8}
                    >
                        {item.mimeType} * {formatFileSize(item.size)}
                    </CustomText>
                </View>
            </View>

            <TouchableOpacity onPress={() =>{
                const normalizedPath =
                Platform.OS === 'ios' ? `file://${item?.url}` : item?.url;
                if (Platform.OS === 'ios'){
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
        </View>
    )

    return (
        <LinearGradient
            colors={['#FFFFFF', '#e4dffbff', "#D0C7F8"]}
            style={sendStyles.container}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}>
            <SafeAreaView />

            <View style={sendStyles.mainContainer}>
                <CustomText
                    fontFamily="Okra-Bold"
                    fontSize={15}
                    color="#fff"
                    style={{ textAlign: 'center', margin: 10 }}
                >
                    All Received Files
                </CustomText>

                {isLoading ? (
                    <ActivityIndicator size="small" color={Colors.primary} />

                ) : receivedFiles.length > 0 ? (

                    <View style={{ flex: 1 }}>
                        <FlatList
                            data={receivedFiles}
                            keyExtractor={item => item.id}
                            renderItem={renderItem}
                            contentContainerStyle={connectionStyles.fileList}
                        />
                    </View>
                ) : (
                    <View style={connectionStyles.noDataContainer}>
                        <CustomText
                            numberOfLines={1}
                            fontSize={11}
                            fontFamily='Okra-Medium'
                        >
                            No Files Received yet.
                        </CustomText>
                    </View>

                )}

                <TouchableOpacity onPress={goBack} style={sendStyles.backButton}>
                    <Icon
                    name="arrow-back"
                    iconFamily='Ionicons'
                    size={14}
                    color="#000"
                    ></Icon>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    )
}

export default ReceivedFileScreen
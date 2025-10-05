import { View, Text, TouchableOpacity, Image, Platform } from 'react-native'
import React, { FC, useEffect, useRef, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { sendStyles } from '../styles/sendStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '../components/global/icon';
import CustomText from '../components/global/CustomText';
import BreakerText from '../components/ui/BreakerText';
import LottieView from 'lottie-react-native';
import QRGeneratorModal from '../components/modals/QRGeneratorModal';
import DeviceInfo from 'react-native-device-info';
import { goBack, navigate } from '../utils/NavigationUtil';
import { useTCP } from '../service/TCPProvider';
import { getBroadcastIPAddress, getLocalIPAddress } from '../utils/networkUtils';
import dgram from 'react-native-udp';

const ReceiveScreen: FC = () => {

  const [qrValue, setQrValue] = useState('');
  const [isScannerVisible, setIsScannerVisible] = useState(false);
  const { startServer, server, isConnected } = useTCP();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const setupServer = async () => {
    const deviceName = await DeviceInfo.getDeviceName();
    const ip = await getLocalIPAddress();
    const port = 4000

    if (!server) {
      startServer(port);
    }

    setQrValue(`tcp://${ip}:${port}|${deviceName}`);;
    console.log(`Server info: ${ip}:${port}`);
  }

  const sendDiscoverySignal = async () => {
    const deviceName = await DeviceInfo.getDeviceName();
    const broadcastAddress = await getBroadcastIPAddress();
    const targetAddress = broadcastAddress || "255.255.255.255";
    const port = 57143

    const client = dgram.createSocket({
      type: 'udp4',
      reusePort: true
    })
  

  clearInterval.bind(() => { 
    try {
      if(Platform.OS === 'ios'){
        client.setBroadcast(true)
      }
      client.send(`${qrValue}`, 0, `${qrValue}`.length, port, targetAddress, (err) => {
        if (err) {
          console.error("Error sending discovery signal: ", err)
        } else {
          console.log(`${deviceName} Discovery signal sent to: ${targetAddress}`)
        }
        client.close()
      })
    } catch (error) {
      console.error("Failed to set broadcast or send: ", error)
      client.close()
    }
  })
  }

  useEffect(() => {
    if (!qrValue) {
      return;
    }
    sendDiscoverySignal();
    intervalRef.current = setInterval(sendDiscoverySignal, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [qrValue])

  const handleGoBack = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    goBack();
  }

  useEffect(() => {
    if(isConnected){
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      navigate('ConnectionScreen')
    }
  }, [isConnected])

  useEffect(() => {
    setupServer();
  })

  return (
    <LinearGradient
      colors={['#FFFFFF', 'rgba(145, 233, 247, 1)', 'cyan']}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}>
      <SafeAreaView />

      <View style={sendStyles.mainContainer}>
        <View style={sendStyles.infoContainer}>
          <Icon name="blur-on" iconFamily='MaterialIcons' size={40} color="#fff" />

          <CustomText
            fontFamily="Okra-Bold"
            color="#fff"
            fontSize={16}
            style={{ marginTop: 20 }}
          >
            Receiving From Nearby Devices
          </CustomText>

          <CustomText
            fontFamily="Okra-Medium"
            color="#fff"
            fontSize={12}
            style={{ textAlign: 'center' }}
          >
            Ensure your device is connected to the sender's hotspot network.
          </CustomText>

          <BreakerText text="or" />

          <TouchableOpacity
            style={sendStyles.qrButton}
            onPress={() => {
              setIsScannerVisible(true)
            }}
          >
            <Icon
              name='qr-code-2'
              iconFamily='MaterialIcons'
              color={"cyan"}
              size={16}
            ></Icon>
            <CustomText
              fontFamily="Okra-Bold"
              color={'cyan'}
            >
              Show Qr
            </CustomText>
          </TouchableOpacity>
        </View>

        <View style={sendStyles.animationContainer}>
          <View style={sendStyles.lottieContainer}>
            <LottieView
              style={sendStyles.lottie}
              source={(require('../assets/animations/scan.json'))}
              autoPlay
              loop={true}
              hardwareAccelerationAndroid
            />
          </View>
          <Image
            source={require('../assets/icons/share_logo.jpg')}
            style={sendStyles.profileImage}
          />
        </View>
        <TouchableOpacity onPress={handleGoBack} style={sendStyles.backButton}>
          <Icon
            name="arrow-back"
            iconFamily='Ionicons'
            size={14}
            color="#000"
          ></Icon>
        </TouchableOpacity>
      </View>

      {isScannerVisible &&
        <QRGeneratorModal
          visible={isScannerVisible}
          onClose={() => setIsScannerVisible(false)}>
        </QRGeneratorModal>
      }

    </LinearGradient>
  )
}

export default ReceiveScreen
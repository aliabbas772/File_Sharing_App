import { View, Text, TouchableOpacity, Image, Platform, Animated, Easing } from 'react-native'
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
import { connect } from 'net';
import QRScannerModal from '../components/modals/QRScannerModal';
import { screenWidth } from '../utils/Constants';

const SendScreen: FC = () => {

  const { connectToServer, isConnected } = useTCP();
  const [isScannerVisible, setIsScannerVisible] = useState(false);
  const [nearbyDevices, setNearbyDevices] = useState<any[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const deviceNames = [
    'oppo',
    'Samsung S56',
    'Oneplus 9',
    'Vivo X1',
    'realme',
    'huawei',
    'xiaomi',
    'nokia',
    'iPhone 16 Pro',
    'sony',
    'lg',
    'Redmi'
  ]

  const handleScan = (data: any) => {
    const [connectionData, deviceName] = data.replace('tcp://', '').split('|')
    const [host, port] = connectionData.split(':')
    connectToServer(host, parseInt(port, 10), deviceName)
  }

  const handleGoBack = () => {
    goBack();
  }

  const listenForDevices = async () => {
    const server = dgram.createSocket({
      type: 'udp4',
      reusePort: true
    });
    const port = 57143;
    server.bind(port, () => {
      console.log(`Listening for nearby devices...`);
    });

    server.on('message', (msg, rinfo) => {
      const [connectionData, otherDevice] = msg
        ?.toString()
        ?.replace('tcp://', '')
        ?.split('|');

      setNearbyDevices((prevDevices) => {
        const deviceExists = prevDevices?.some(device => device?.name === otherDevice)
        if (!deviceExists) {
          const newDevice = {
            id: '${Date.now()}_${Math.random()}',
            name: otherDevice,
            image: require('../assets/icons/device.jpeg'),
            fullAddress: msg?.toString(),
            position: getRandomPosition(150, prevDevices?.map((d) => d.position), 50),
            scale: new Animated.Value(0)
          }
          Animated.timing(newDevice.scale, {
            toValue: 1,
            duration: 1500,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true
          }).start()
          return [...prevDevices, newDevice]
        }
        return prevDevices
      })
    })
  }

  const getRandomPosition = (radius: number, existingPositions: { x: number; y: number }[], minDistance: number) => {
    let position: any;
    let isOverlapping;

    do {
      const angle = Math.random() * 360;
      const distance = Math.random() * (radius - 50) + 50;
      const x = distance * Math.cos((angle * Math.PI) / 180);
      const y = distance * Math.sin((angle * Math.PI) / 180);
      position = { x, y };

      isOverlapping = existingPositions?.some((pos) => {
        const dx = pos.x - position.x;
        const dy = pos.y - position.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        return dist < minDistance;
      });
    } while (isOverlapping);

    return position;
  }

  useEffect(() => {
    if (isConnected) {
      navigate('ConnectionScreen')
    }
  }, [isConnected])

  useEffect(() => {

    let udpServer: any;
    const setupServer = async () => {
      udpServer = await listenForDevices();
    }
    setupServer();

    return () => {
      if (udpServer) {
        udpServer.close(() => {
          console.log('UDP server closed');
        });
      }
      setNearbyDevices([])
    }

  }, [])

  //   useEffect(() => {
  //   const timer = setInterval(() => {
  //     if (nearbyDevices.length < deviceNames.length) {
  //       const newDevice = {
  //         id: `${nearbyDevices. length +1}`,
  //         name: deviceNames[nearbyDevices.length],
  //         image: require('../assets/icons/device.jpeg'),
  //         position: getRandomPosition(150, nearbyDevices.map(d => d.position), 50),
  //         scale: new Animated.Value(0),
  //       }
  //       setNearbyDevices(prevDevices => [...prevDevices, newDevice]);
  //       Animated.timing(newDevice.scale, {
  //         toValue: 1,
  //         duration: 500,
  //         easing: Easing.out(Easing.ease),
  //         useNativeDriver: true,
  //       }).start();
  //     } else {
  //       clearInterval(timer);
  //     }
  //     }, 2000)
  //   return () => clearInterval(timer)
  // }, [nearbyDevices]);

  return (
    <LinearGradient
      colors={['#FFFFFF', '#8689ED', '#A066E5']}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}>
      <SafeAreaView />

      <View style={sendStyles.mainContainer}>
        <View style={sendStyles.infoContainer}>
          <Icon name="search" iconFamily='Ionicons' size={40} color="#fff" />

          <CustomText
            fontFamily="Okra-Bold"
            color="#fff"
            fontSize={16}
            style={{ marginTop: 20 }}
          >
            Looking For Nearby Devices
          </CustomText>

          <CustomText
            fontFamily="Okra-Medium"
            color="#fff"
            fontSize={12}
            style={{ textAlign: 'center' }}
          >
            Ensure your device's hotpot is active and the receiver's device is connected to it.
          </CustomText>

          <BreakerText text="or" />

          <TouchableOpacity
            style={sendStyles.qrButton}
            onPress={() => {
              setIsScannerVisible(true)
            }}
          >
            <Icon
              name='qr-code-scanner'
              iconFamily='MaterialIcons'
              color={"cyan"}
              size={16}
            ></Icon>
            <CustomText
              fontFamily="Okra-Bold"
              color={'cyan'}
            >
              Scan Qr
            </CustomText>
          </TouchableOpacity>
        </View>

        <View style={sendStyles.animationContainer}>
          <View style={sendStyles.lottieContainer}>
            <LottieView
              style={sendStyles.lottie}
              source={(require('../assets/animations/scanner.json'))}
              autoPlay
              loop={true}
              hardwareAccelerationAndroid
            />
            {
              nearbyDevices?.map((device) => (
                <Animated.View
                  key={device?.id}
                  style={[
                    sendStyles.deviceDot,
                    {
                      transform: [{ scale: device.scale }],
                      left: screenWidth / 2.33 + device.position?.x,
                      top: screenWidth / 2.2 + device.position?.y
                    }
                  ]}
                >
                  <TouchableOpacity style={sendStyles.popup} onPress={() => handleScan(device?.fullAdress)}>
                    <Image source={device.image} style={sendStyles.deviceImage} />
                    <CustomText
                      numberOfLines={1}
                      color='#333'
                      fontFamily='Okra-Bold'
                      fontSize={8}
                      style={sendStyles.deviceText}>
                      {device.name}
                    </CustomText>
                  </TouchableOpacity>
                </Animated.View>
              ))}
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

      {
        isScannerVisible &&
        <QRScannerModal
          visible={isScannerVisible}
          onClose={() => setIsScannerVisible(false)}>
        </QRScannerModal>
      }

    </LinearGradient >
  )
}

export default SendScreen
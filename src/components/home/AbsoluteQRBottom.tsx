import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { bottomTabStyles } from '../../styles/bottomTabStyle';
import Icon from '../global/icon';
import { navigate } from '../../utils/NavigationUtil';
import QRScannerModal from '../modals/QRScannerModal';

const AbsoluteQRBottom = () => {
    const [isVisible, setIsVisible] = React.useState(false);
    return (
        <>
            <View style={bottomTabStyles.container}>

                <TouchableOpacity
                    onPress={() => navigate('ReceivedFileScreen')}>
                    <Icon
                        name="apps-sharp"
                        iconFamily="Ionicons"
                        size={23}
                        color="#333"
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    style={bottomTabStyles.qrCode}
                    onPress={() => setIsVisible(true)}>
                    <Icon
                        name="qr-code-scanner"
                        iconFamily="MaterialIcons"
                        size={26}
                        color="#fff"
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => setIsVisible(true)}>
                    <Icon
                        name="coffee"
                        iconFamily="MaterialIcons"
                        size={26}
                        color="#333"
                    />
                </TouchableOpacity>
            </View>

            {isVisible && 
            <QRScannerModal visible={isVisible} onClose={() => setIsVisible(false)}
            />
            }
        </>
    )
}

export default AbsoluteQRBottom
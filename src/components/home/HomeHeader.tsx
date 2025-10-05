import { View, Text, SafeAreaViewBase, TouchableOpacity, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { homeHeaderStyles } from '../../styles/homeHeaderStyles'
import { commonStyles } from '../../styles/commonStyles'
import Icon from '../global/icon'
import logo from '../../assets/images/logo_text.png'
import profile from '../../assets/images/profile.jpg'
import { Colors, screenHeight, screenWidth, svgPath } from '../../utils/Constants'
import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg'
import QRGeneratorModal from '../modals/QRGeneratorModal'

const HomeHeader = () => {
    const [isVisible, setIsVisible] = React.useState(false);
    return (
        <View style={homeHeaderStyles.mainContainer}>
            <SafeAreaView />
            <View style={[commonStyles.flexRowBetween, homeHeaderStyles.container]}>
                <TouchableOpacity>
                    <Icon name='menu' size={22} color='#fff' iconFamily={'Ionicons'} />
                </TouchableOpacity>
                <Image
                    source={logo}
                    style={homeHeaderStyles.logo}
                />
                <TouchableOpacity onPress={() => setIsVisible(true)}>
                    <Image
                        source={profile}
                        style={homeHeaderStyles.profile}
                    />
                </TouchableOpacity>
            </View>
            <Svg
                height={screenHeight * 0.18}
                width={screenWidth}
                viewBox="0 0 1440 220"
                style={homeHeaderStyles.curve}>
                <Defs>
                    <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0%" stopColor={Colors.primary} stopOpacity="1" />
                        <Stop offset="100%" stopColor="#beb5e4ff" stopOpacity="1" />
                    </LinearGradient>
                </Defs>
                <Path fill={Colors.primary} d={svgPath} />
                <Path fill="url(#grad)" d={svgPath} />
            </Svg>

            {isVisible &&
                (<QRGeneratorModal
                    visible={isVisible}
                    onClose={() => setIsVisible(false)}
                />
                )}
        </View>
    )
}

export default HomeHeader
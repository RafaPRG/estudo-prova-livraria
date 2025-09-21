import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { ScreenPerfil } from '../screens'
import { colors } from '../styles/colors'
import { Ionicons } from '@expo/vector-icons'
import { CameraScreen } from '../screens/livros'
import { ImagemStackNavigation } from './ImagemStackNavigation'

const Tab = createBottomTabNavigator({
    screens: {
        Perfil: ScreenPerfil,
        Livros: CameraScreen
    }
})

export function BottomTabNavigation() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveBackgroundColor: colors.primary,
                tabBarActiveTintColor: colors.white,
                tabBarStyle: {height: 50},
                headerShown: false,
                tabBarInactiveBackgroundColor: colors.primary,
                tabBarInactiveTintColor: colors.white,
            }}
        >
            <Tab.Screen name='Perfil' component={ScreenPerfil} 
                options={{
                    tabBarIcon: () => (
                        <Ionicons name="person" size={24} color={colors.white} />
                    ),
                }}
            />
            <Tab.Screen
                name="Livros"
                component={ImagemStackNavigation} // <- mantém o Stack
                options={{ tabBarIcon: () => <Ionicons name="book-outline" size={24} color={colors.white} /> }}
                />
        </Tab.Navigator>
    )
}
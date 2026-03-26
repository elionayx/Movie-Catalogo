import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MovieNavigator from './MovieNavigator';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          
          tabBarStyle: {
            position: 'absolute',
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            height: 70,
            margin: 15,
            elevation: 10,
          },

          tabBarActiveTintColor: '#E11D48',
          tabBarInactiveTintColor: '#999',

          tabBarLabelStyle: {
            fontSize: 12,
            marginBottom: 5,
          },

          tabBarIcon: ({ color, size }) => {
            let iconName: any;

            if (route.name === 'Filmes') {
              iconName = 'film';
            } else if (route.name === 'Perfil') {
              iconName = 'person';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Filmes" component={MovieNavigator} />
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
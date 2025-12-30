
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthProvider } from '../../context/AuthProvider';
import HomeScreen from '../home/homeScreen';
import RestorMenu from '../locationMenu/restorMenu';
import CustomizeMenu from '../locationMenu/CustomizeMenu';
import Header from '../header/Header';
import Paynow from '../payNow/paynow';
import TrackOrder from '../TrackOrder/TrackOrder';

const Stack = createNativeStackNavigator();

const linking = {
    prefixes: [],
    config: {
        screens: {
            Home: 'home',
            TrackOrder: 'track-order',
            Promotions: 'promotions',
            Menu: 'menu',
            'customize-item': 'customize-item',
            Paynow: 'paynow',
        },
    },
};

const PERSISTENCE_KEY = 'NAVIGATION_STATE';

const AppNavigator = () => {
    const [isReady, setIsReady] = useState(false);
    const [initialState, setInitialState] = useState();

    useEffect(() => {
        const restoreState = async () => {
            try {
                const savedState = await AsyncStorage.getItem(PERSISTENCE_KEY);
                if (savedState !== null) {
                    setInitialState(JSON.parse(savedState));
                }
            } catch (e) {
                console.warn('Failed to load navigation state:', e);
            } finally {
                setIsReady(true);
            }
        };

        restoreState();
    }, []);

    if (!isReady) {
        return null; // Render a loading screen or return null while state is being restored
    }

    return (
        <>
            <StatusBar style="light" translucent={false} backgroundColor="transparent" />
            <AuthProvider>
                <NavigationContainer
                    linking={linking}
                    initialState={initialState}
                    onStateChange={async (state) => {
                        try {
                            await AsyncStorage.setItem(PERSISTENCE_KEY, JSON.stringify(state));
                        } catch (e) {
                            console.warn('Failed to save navigation state:', e);
                        }
                    }}
                >
                    <Stack.Navigator>
                        <Stack.Screen
                            name="Home"
                            component={HomeScreen}
                            options={({ route, navigation }) => ({
                                header: (props) => <Header route={route} navigation={navigation} />,
                            })}

                        />
                        <Stack.Screen name="TrackOrder" component={TrackOrder}
                            options={({ route, navigation }) => ({
                                header: (props) => <Header route={route} navigation={navigation} />,
                            })} />
                        <Stack.Screen name="Promotions" component={HomeScreen} />
                        <Stack.Screen name="Menu" component={RestorMenu}
                            options={({ route, navigation }) => ({
                                header: (props) => <Header route={route} navigation={navigation} />,
                            })}
                        />
                        <Stack.Screen name="customize-item" component={CustomizeMenu}
                            options={({ route, navigation }) => ({
                                header: (props) => <Header route={route} navigation={navigation} />,
                            })} />
                        <Stack.Screen name="Paynow" component={Paynow}
                            options={({ route, navigation }) => ({
                                header: (props) => <Header route={route} navigation={navigation} />,
                            })}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
            </AuthProvider>
        </>
    );
};

export default AppNavigator



// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { StatusBar } from 'react-native';
// import { AuthProvider } from '../../context/AuthProvider';
// import HomeScreen from '../home/homeScreen';
// import RestorMenu from '../locationMenu/restorMenu';
// import CustomizeMenu from '../locationMenu/CustomizeMenu';

// const Stack = createNativeStackNavigator();

// const AppNavigator = () => {

//     return (
//         <>

//             <StatusBar
//                 style="light"
//                 translucent={false}
//                 backgroundColor="transparent"
//             />
//             <AuthProvider>
//                 <NavigationContainer>
//                     <Stack.Navigator screenOptions={{ headerShown: false }}>
//                         <Stack.Screen name="Home" component={HomeScreen} />
//                         <Stack.Screen name="TrackOrder" component={HomeScreen} />
//                         <Stack.Screen name="Promotions" component={HomeScreen} />
//                         <Stack.Screen name="Menu" component={RestorMenu} />
//                         <Stack.Screen name="customize-item" component={CustomizeMenu} />
//                     </Stack.Navigator>
//                 </NavigationContainer>
//             </AuthProvider>
//         </>
//     );
// };

// export default AppNavigator;

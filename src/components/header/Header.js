import React, { useContext, useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Drawer from './drawer';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthProvider';
import CartDrawer from './cartDrawer';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Header = ({ route }) => {

    const { isWeb, variable, addToCart, setHomeScreenScrollEnabled, userDetails } = useContext(AuthContext)



    const styles = StyleSheet.create({
        headerContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: variable.color.headerbg,
            paddingHorizontal: 10,
            zIndex: 0,
        },
        logoContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        logo: {
            width: isWeb ? 200 : 50,
            height: isWeb ? 85 : 50,
            resizeMode: 'contain',
        },
        welcomeText: {
            color: variable.color.white,
            fontSize: variable.font.font16,
            textAlign: 'center',
            paddingHorizontal: isWeb ? 15 : 6,
            fontFamily: variable.fontFamily.montserratMedium
        },
        cartIcon: {
            marginRight: 10,
            paddingLeft: isWeb ? 20 : 5,
            borderLeftWidth: 1,
            borderColor: variable.color.white,
        },
        menuIcon: {
            marginLeft: 8,
        },
        icon: {
            width: 20,
            height: 20,
            tintColor: variable.color.white,
        },
        navLinks: {
            fontSize: variable.font.font14,
            fontWeight: "bold",
            flexDirection: 'row',
        },
        link: {
            color: variable.color.white,
            fontWeight: "bold",
            fontSize: variable.font.font14,
            marginHorizontal: 20,
            fontFamily: variable.fontFamily.montserratMedium
        },
        activeLink: {
            color: variable.color.white,
            fontWeight: "bold",
            paddingBottom: 6,
            fontSize: variable.font.font14,
            marginHorizontal: 20,
            position: "relative",
            fontFamily: variable.fontFamily.montserratMedium
        },
        before: {
            position: "absolute",
            top: 25,
            left: 18,
            width: 32,
            height: 5,
            borderRadius: 10,
            backgroundColor: variable.color.yellow,
        }
    });


    const [drawerVisible, setDrawerVisible] = useState(false);
    const [cartDrawer, setCartDrawer] = useState(false);
    const navigation = useNavigation();

    const toggleDrawer = () => {
        setDrawerVisible(!drawerVisible);

    };
    const toggleCartDrawer = () => {
        setCartDrawer(!cartDrawer);
        setHomeScreenScrollEnabled(cartDrawer)
    };

    const AddCustomeInfo = async () => {
        try {
            const getCartId = await AsyncStorage.getItem("cartId")

            const payload = {
                "firstName": "chirag",
                "lastName": "korat",
                "address": "abc",
                "country": "India",
                "state": "Gujrat",
                "city": "Surat",
                "email": "chirag.aditri90@gmail.com",
                "phoneNumber": "8460963125",
                "zipCode": "123456"
            }


            const response = await axios.post(`https://localhost:7063/api/CustomerInfo/add-customer-info?cartID=${getCartId}`, payload)
            if (response.status === 200) {
                await AsyncStorage.setItem("userId", response?.data);
            }

        } catch (error) {

        }
    }
    useEffect(() => {
        AddCustomeInfo()
    }, [])
    const currentRoute = navigation.getState().routes[navigation.getState().index].name;

    return (
        <View>
            {!isWeb ?
                <>
                    <View style={styles.headerContainer}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('../../images/logo.png')}
                                style={styles.logo}
                            />
                        </View>

                        <View
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                        >
                            <Image source={require('../../images/user.png')} style={styles.icon} />
                            <Text style={styles.welcomeText}>Welcome, {userDetails?.firstName || "User"}</Text>
                            <TouchableOpacity style={styles.cartIcon} onPress={toggleCartDrawer}>
                                <Image source={require('../../images/cart.png')} style={styles.icon} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.menuIcon}
                                onPress={toggleDrawer}
                            >
                                <Image source={require('../../images/menu.png')} style={styles.icon} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <Drawer visible={drawerVisible} onClose={toggleDrawer} />
                </>
                :
                <View style={styles.headerContainer}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../../images/logo.png')}
                            style={styles.logo}
                        />
                    </View>
                    <View>
                        <View style={styles.navLinks}>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Home')}
                            >
                                <Text
                                    // style={styles.activeLink}
                                    style={currentRoute === 'Home' ? styles.activeLink : styles.link}
                                >HOME</Text>
                                {
                                    currentRoute === 'Home' &&
                                    <View style={styles.before} />
                                }
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Promotions')}
                            >
                                <Text
                                    // style={styles.link}
                                    style={currentRoute === 'Promotions' ? styles.activeLink : styles.link}
                                >PROMOTIONS</Text>
                                {
                                    currentRoute === 'Promotions' &&
                                    <View style={styles.before} />
                                }
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('TrackOrder')}
                            >
                                <Text
                                    style={currentRoute === 'TrackOrder' ? styles.activeLink : styles.link}
                                // style={styles.link}
                                >TRACK MY ORDER</Text>
                                {
                                    currentRoute === 'TrackOrder' &&
                                    <View style={styles.before} />
                                }
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                        <Image source={require('../../images/user.png')} style={styles.icon} />
                        <Text style={styles.welcomeText}>Welcome, {userDetails?.firstName || "User"}</Text>
                        {
                            route?.name !== "Home" &&
                            <TouchableOpacity style={styles.cartIcon} onPress={toggleCartDrawer}>
                                <Image source={require('../../images/cart.png')} style={styles.icon} />
                            </TouchableOpacity>
                        }

                    </View>


                </View>
            }
            <CartDrawer visible={cartDrawer} onClose={toggleCartDrawer} cartItem={addToCart} />
        </View>
    )
};



export default Header;

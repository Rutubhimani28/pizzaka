import React, { createContext, useEffect, useState } from 'react';
import { Dimensions, Platform } from 'react-native';

import * as Location from 'expo-location';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [homeScreenScrollEnabled, setHomeScreenScrollEnabled] = useState(true);
    const [addToCart, setAddToCart] = useState([]);
    const [userDetails, setUserDetails] = useState([]);
    const [cardFoodData, setCardFoodData] = useState([]);

    const windowWidth = Dimensions.get('window').width;
    // const isWeb = Platform?.OS === "web" 
    const isWeb = windowWidth > 768

    const variable = {
        color: {
            aqua: "#f0f8ff",
            red: "#F17452",
            lightRed: "#ffb39e",
            white: "#fff",
            gray: "#fff9",
            yellow: "#ffe21b",
            lightYellow: "#fef4d7",
            black: "#000",
            headerbg: "#232220",
            tooltipbg: "#403e3e"
        },
        font: {
            font35: 35,
            font23: 23,
            font20: 20,
            font19: 19,
            font18: 18,
            font16: 16,
            font14: 14,
            font12: 12,
            font10: 10,
            // filter: grayscale(1);
        },
        fontFamily: {
            montserratMedium: Platform?.OS === "web" ? `"Montserrat", sans-serif` : "",
            montserratLight: Platform?.OS === "web" ? `"Montserrat", sans-serif` : "",
            FrankMedium: Platform?.OS === "web" ? `"Frank Ruhl Libre", serif` : '',
            KanitMedium: Platform?.OS === "web" ? `"Kanit", sans-serif` : '',
            lexendMedium: Platform?.OS === "web" ? `"Lexend", sans-serif` : '',
            NunitoMedium: Platform?.OS === "web" ? `"Nunito Sans", sans-serif` : '',
            minion: Platform?.OS === "web" ? `'Minion Pro Regular'` : '',
            // montserratMedium: Platform?.OS === "web" ? `"Montserrat", sans-serif` : "Montserrat-Regular",
            // montserratLight: Platform?.OS === "web" ? `"Montserrat", sans-serif` : "Montserrat-Light",
            // FrankMedium: Platform?.OS === "web" ? `"Frank Ruhl Libre", serif` : 'FrankRuhlLibre-Medium',
            // KanitMedium: Platform?.OS === "web" ? `"Kanit", sans-serif` : 'Kanit-Medium',
            // lexendMedium: Platform?.OS === "web" ? `"Lexend", sans-serif` : 'Lexend-Regular',
            // NunitoMedium: Platform?.OS === "web" ? `"Nunito Sans", sans-serif` : 'NunitoSans_7pt-Regular',
            // minion: Platform?.OS === "web" ? `'Minion Pro Regular'` : 'MinionPro-Medium'
        }
    }

    const [location, setLocation] = useState(null);
    const [address, setAddress] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    useEffect(() => {
        (async () => {
            // Request location permission
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            // Get current position
            let { coords } = await Location.getCurrentPositionAsync({});
            setLocation(coords);

            // Reverse geocode the location to get address
            let reverseGeocode = await Location.reverseGeocodeAsync({
                latitude: coords.latitude,
                longitude: coords.longitude,
            });

            // Assume reverseGeocode returns an array; get the first result
            if (reverseGeocode.length > 0) {
                setAddress(reverseGeocode[0]);
            }
        })();
    }, []);

    let text = 'Waiting..';
    if (errorMsg) {
        text = errorMsg;
    } else if (address) {
        text = `Address: ${address.street}, ${address.city}, ${address.region}, ${address.country}`;
    } else if (location) {
        text = `Latitude: ${location.latitude}, Longitude: ${location.longitude}`;
    }

    return (
        <AuthContext.Provider value={{
            isWeb,
            variable,
            location,
            homeScreenScrollEnabled,
            setHomeScreenScrollEnabled,
            addToCart,
            setAddToCart,
            cardFoodData,
            setCardFoodData,
            userDetails,
            setUserDetails
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider };



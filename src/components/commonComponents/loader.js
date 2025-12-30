// // BouncingLoader.js
// import React, { useRef, useEffect } from 'react';
// import { View, Animated, StyleSheet } from 'react-native';

// const BouncingLoader = () => {
//     const translateYValue = useRef(new Animated.Value(0)).current;

//     useEffect(() => {
//         Animated.loop(
//             Animated.sequence([
//                 Animated.timing(translateYValue, {
//                     toValue: -30,
//                     duration: 500,
//                     useNativeDriver: true,
//                 }),
//                 Animated.timing(translateYValue, {
//                     toValue: 0,
//                     duration: 500,
//                     useNativeDriver: true,
//                 }),
//             ])
//         ).start();
//     }, [translateYValue]);

//     return (
//         <View style={styles.container}>
//             <Animated.View style={[styles.loader, { transform: [{ translateY: translateYValue }] }]} />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         justifyContent: 'center',
//         alignItems: 'center',
//         flex: 1,
//     },
//     loader: {
//         width: 20,
//         height: 20,
//         borderRadius: 10,
//         backgroundColor: '#3442df',
//     },
// });

// export default BouncingLoader;
// BouncingDotsLoader.js

import React, { useRef, useEffect, useContext } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';

const BouncingDotsLoader = () => {
    const { isWeb, variable, location } = useContext(AuthContext);
    const dot1TranslateY = useRef(new Animated.Value(0)).current;
    const dot2TranslateY = useRef(new Animated.Value(0)).current;
    const dot3TranslateY = useRef(new Animated.Value(0)).current;

    const styles = StyleSheet.create({
        container: {
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            flex: 1,
            marginVertical: 30
        },
        dot: {
            width: 10,
            height: 10,
            borderRadius: 50,
            backgroundColor: variable.color.red,
            marginHorizontal: 5,
        },
    });


    useEffect(() => {
        const createAnimation = (dot, delay) => {
            return Animated.sequence([
                Animated.timing(dot, {
                    toValue: -10,
                    duration: 300,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.timing(dot, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]);
        };

        Animated.loop(
            Animated.stagger(100, [
                createAnimation(dot1TranslateY, 0),
                createAnimation(dot2TranslateY, 150),
                createAnimation(dot3TranslateY, 300),
            ])
        ).start();
    }, [dot1TranslateY, dot2TranslateY, dot3TranslateY]);


    return (
        <View style={styles.container}>
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot1TranslateY }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot2TranslateY }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot3TranslateY }] }]} />
        </View>
    );
};

export default BouncingDotsLoader;

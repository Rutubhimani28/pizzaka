import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

const Field = (props) => {

    return (
        <View style={styles.container}>
            {props?.leftIcon && props?.leftIcon}
            <TextInput
                {...props}
                style={styles.input}
                placeholder={props?.placeholder || "Enter Hear"}
                value={props?.value}
                onChangeText={props?.onChangeText}
            />
        </View>
    );
};

export default Field;

const styles = StyleSheet.create({
    container: {
        margin: 10,
        // padding: 3,
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 10,
        backgroundColor: "#fff",
        shadowColor: "#000",
        // alignItems: "stretch",
        // width: "100%",
        borderColor: "#ddd",
        borderWidth: 1,
        borderRadius: 5,
    },
    input: {
        height: 40,
        paddingLeft: 10,
    },
});
// -----------------------------------------------------


// import React, { useState, useEffect, useRef } from "react";
// import { StyleSheet, TextInput, View, Animated, Text } from "react-native";

// const Field = (props) => {
//     const [placeholderIndex, setPlaceholderIndex] = useState(0);
//     const data = ["zipcode", "food", "restaurant"];
//     const animatedValue = useRef(new Animated.Value(0)).current;

//     useEffect(() => {
//         const interval = setInterval(() => {
//             Animated.sequence([
//                 Animated.timing(animatedValue, {
//                     toValue: 1,
//                     duration: 500,
//                     useNativeDriver: true,
//                 }),
//                 Animated.timing(animatedValue, {
//                     toValue: 0,
//                     duration: 0,
//                     useNativeDriver: true,
//                 }),
//             ]).start(() => {
//                 setPlaceholderIndex((prevIndex) => (prevIndex + 1) % data.length);
//             });
//         }, 1000);

//         return () => clearInterval(interval);
//     }, []);

//     const translateY = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, -20],
//     });

//     const opacity = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [1, 0],
//     });

//     const nextTranslateY = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [20, 0],
//     });

//     const nextOpacity = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, 1],
//     });

//     return (
//         <View style={styles.container}>
//             {props?.leftIcon && props?.leftIcon}
//             <View style={styles.inputContainer}>
//                 {!props?.value && <View style={styles.placeholderContainer}>
//                     <Text style={styles.staticText}>{props?.placeholder || "Enter Here"} </Text>
//                     <View style={styles.animatedContainer}>
//                         <Animated.View style={{ opacity, transform: [{ translateY }] }}>
//                             <Text style={styles.animatedText}>{data[placeholderIndex]}</Text>
//                         </Animated.View>
//                         <Animated.View style={{ opacity: nextOpacity, transform: [{ translateY: nextTranslateY }] }}>
//                             <Text style={styles.animatedText}>{data[(placeholderIndex + 1) % data.length]}</Text>
//                         </Animated.View>
//                     </View>
//                 </View>}
//                 <TextInput
//                     {...props}
//                     style={styles.input}
//                     placeholder=""
//                     value={props?.value}
//                     onChangeText={props?.onChangeText}
//                 />
//             </View>
//         </View>
//     );
// };

// export default Field;

// const styles = StyleSheet.create({
//     container: {
//         margin: 10,
//         padding: 10,
//         flexDirection: "row",
//         alignItems: "center",
//         borderRadius: 10,
//         backgroundColor: "#fff",
//         shadowColor: "#000",
//     },
//     inputContainer: {
//         flex: 1,
//         position: "relative",
//     },
//     placeholderContainer: {
//         position: "absolute",
//         flexDirection: "row",
//         alignItems: "center",
//         left: 10,
//         top: 10,
//     },
//     staticText: {
//         color: "#aaa",
//         fontSize: 16,
//     },
//     animatedContainer: {
//         position: "relative",
//         height: 20, // Adjust height to fit the animated text
//         overflow: "hidden",
//     },
//     animatedText: {
//         color: "#aaa",
//         fontSize: 16,
//     },
//     input: {
//         height: 40,
//         width: "100%",
//         borderColor: "#ddd",
//         borderWidth: 1,
//         borderRadius: 5,
//         paddingLeft: 10,
//     },
// });







// --------------------------------------
// import React, { useState, useEffect, useRef } from "react";
// import { StyleSheet, TextInput, View, Animated, Text } from "react-native";

// const Field = (props) => {
//     const [placeholderIndex, setPlaceholderIndex] = useState(0);
//     const data = ["zipcode", "food", "restaurant"];
//     const animatedValue = useRef(new Animated.Value(0)).current;

//     useEffect(() => {
//         const interval = setInterval(() => {
//             Animated.sequence([
//                 Animated.timing(animatedValue, {
//                     toValue: 1,
//                     duration: 500,
//                     useNativeDriver: true,
//                 }),
//                 Animated.timing(animatedValue, {
//                     toValue: 0,
//                     duration: 0,
//                     useNativeDriver: true,
//                 }),
//             ]).start(() => {
//                 setPlaceholderIndex((prevIndex) => (prevIndex + 1) % data.length);
//             });
//         }, 1000);

//         return () => clearInterval(interval);
//     }, []);

//     const translateY = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, -20],
//     });

//     const opacity = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [1, 0],
//     });

//     return (
//         <View style={styles.container}>
//             {props?.leftIcon && props?.leftIcon}
//             <View style={styles.inputContainer}>
//                 <Animated.View style={{ ...styles.placeholderContainer, opacity, transform: [{ translateY }] }}>
//                     <Text style={styles.placeholderText}>{`Search by '${data[placeholderIndex]}'`}</Text>
//                 </Animated.View>
//                 <TextInput
//                     {...props}
//                     style={styles.input}
//                     placeholder=""
//                     value={props?.value}
//                     onChangeText={props?.onChangeText}
//                 />
//             </View>
//         </View>
//     );
// };

// export default Field;

// const styles = StyleSheet.create({
//     container: {
//         margin: 10,
//         padding: 10,
//         flexDirection: "row",
//         alignItems: "center",
//         borderRadius: 10,
//         backgroundColor: "#fff",
//         shadowColor: "#000",
//     },
//     inputContainer: {
//         flex: 1,
//         position: "relative",
//     },
//     placeholderContainer: {
//         position: "absolute",
//         left: 10,
//         top: 10,
//     },
//     placeholderText: {
//         color: "#aaa",
//         fontSize: 16,
//     },
//     input: {
//         height: 40,
//         width: "100%",
//         borderColor: "#ddd",
//         borderWidth: 1,
//         borderRadius: 5,
//         paddingLeft: 10,
//     },
// });

import React, { useContext, useEffect, useRef, useState } from "react";
import { Animated, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../context/AuthProvider";

const SearchBox = (props) => {
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    const [displayList, setDisplayList] = useState(true);
    const [filteredData, setFilteredData] = useState([]);
    const [data, setData] = useState([...props?.data]);
    const [searchData, setSearchData] = useState([...props?.searchData]);
    const animatedValue = useRef(new Animated.Value(0)).current;
    const { isWeb } = useContext(AuthContext);
    const inputRef = useRef(null);

    useEffect(() => {
        if (data.length > 1) {
            const interval = setInterval(() => {
                Animated.sequence([
                    Animated.timing(animatedValue, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(animatedValue, {
                        toValue: 0,
                        duration: 0,
                        useNativeDriver: true,
                    }),
                ]).start(() => {
                    setPlaceholderIndex((prevIndex) => (prevIndex + 1) % data.length);
                });
            }, 2000);

            return () => clearInterval(interval);
        }
    }, []);

    useEffect(() => {
        if (props?.value === "") {
            setFilteredData([]);
        } else {
            const filtered = searchData?.filter((item) =>
                item.toLowerCase().includes(props?.value?.toLowerCase())
            );
            setFilteredData(filtered || []);
        }
    }, [props?.value]);

    useEffect(() => {
        setSearchData(props?.searchData);
    }, [props.searchData]);

    const translateY = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -30],
    });

    const opacity = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0],
    });

    const nextTranslateY = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [30, 0],
    });

    const nextOpacity = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
    });

    const styles = StyleSheet.create({
        searchWrapper: {
            flexDirection: "column",
            width: isWeb ? "45%" : "70%",
        },
        container: {
            flexDirection: "row",
            alignItems: "center",
            borderRadius: 5,
            backgroundColor: "#fff",
            shadowColor: "#000",
            borderColor: "#ddd",
            borderWidth: 1,
            zIndex: 12,
            position: 'relative',
        },
        inputContainer: {
            flex: 1,
            position: "relative",
        },
        placeholderContainer: {
            position: "absolute",
            flexDirection: "row",
            alignItems: "center",
            left: 10,
            top: 10,
        },
        staticText: {
            color: "#5f6368",
            fontSize: 16,
            fontWeight: "bold"
        },
        animatedContainer: {
            position: "relative",
            height: 20,
            overflow: "hidden",
        },
        animatedText: {
            color: "#5f6368",
            fontSize: 16,
            fontWeight: "bold"
        },
        input: {
            height: 40,
            width: "100%",
            paddingLeft: 10,
            outlineStyle: "none",
        },
        listContainer: {
            maxHeight: 200,
            backgroundColor: "#fff",
            borderColor: "#ddd",
            borderWidth: 1,
            borderRadius: 5,
            position: "absolute",
            top: "100%",
            left: 0,
            width: "100%",
            zIndex: 10,
            elevation: 10, // Optional: Ensure it renders above other elements
        },
        listItem: {
            padding: 10,
            borderBottomColor: "#ddd",
            borderBottomWidth: 1,
        },
        listItemText: {
            fontSize: 16,
        },
    });

    return (
        <View style={styles.searchWrapper}>
            <View style={styles.container}>
                {props?.leftIcon && props?.leftIcon}
                <View style={styles.inputContainer}>
                    {!props?.value && (
                        <View style={styles.placeholderContainer}>
                            <Text style={styles.staticText} onPress={() => inputRef.current?.focus()}>{props?.placeholder} </Text>
                            <View style={styles.animatedContainer}>
                                <Animated.View style={{ opacity, transform: [{ translateY }] }}>
                                    <Text onPress={() => inputRef.current?.focus()} style={styles.animatedText}>{`'${data[placeholderIndex]}'`}</Text>
                                </Animated.View>
                                <Animated.View style={{ opacity: nextOpacity, transform: [{ translateY: nextTranslateY }] }}>
                                    <Text onPress={() => inputRef.current?.focus()} style={styles.animatedText}>{`'${data[(placeholderIndex + 1) % data.length]}'`}</Text>
                                </Animated.View>
                            </View>
                        </View>
                    )}
                    <TextInput
                        {...props}
                        ref={inputRef}
                        style={styles.input}
                        placeholder=""
                        value={props?.value}
                        onBlur={() => {
                            props?.setScrollEnabled && props?.setScrollEnabled(true);
                            // setDisplayList(false)
                        }}
                        onChangeText={(e) => {
                            setDisplayList(true);
                            props.onChangeText(e);
                            props?.setScrollEnabled && props?.setScrollEnabled(false);
                        }}
                    />
                </View>
            </View>
            {displayList && filteredData && filteredData.length > 0 && (
                <View style={styles.listContainer}>
                    <FlatList
                        data={filteredData}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.listItem} onPress={() => {
                                setDisplayList(false);
                                props.listOnchange(item);
                                props?.setScrollEnabled && props?.setScrollEnabled(true);
                            }}>
                                <Text style={styles.listItemText}>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </View>
    );
};

export default SearchBox;







// import React, { useContext, useEffect, useRef, useState } from "react";
// import { Animated, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// import { AuthContext } from "../../context/AuthProvider";

// const SearchBox = (props) => {
//     const [placeholderIndex, setPlaceholderIndex] = useState(0);
//     const [displayList, setDisplayList] = useState(true);
//     const [filteredData, setFilteredData] = useState([]);
//     const [data, setData] = useState([...props?.data]);
//     const [searchData, setSearchData] = useState([...props?.searchData]);
//     const animatedValue = useRef(new Animated.Value(0)).current;
//     const { isWeb } = useContext(AuthContext);
//     const inputRef = useRef(null);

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

//     useEffect(() => {
//         if (props?.value === "") {
//             setFilteredData([]);
//         } else {
//             const filtered = searchData?.filter((item) =>
//                 item.toLowerCase().includes(props?.value?.toLowerCase())
//             );
//             setFilteredData(filtered || []);
//         }
//     }, [props?.value]);

//     useEffect(() => {
//         setSearchData(props?.searchData)
//     }, [props.searchData]);

//     const translateY = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, -30],
//     });

//     const opacity = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [1, 0],
//     });

//     const nextTranslateY = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [30, 0],
//     });

//     const nextOpacity = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, 1],
//     });

//     const styles = StyleSheet.create({
//         searchWrapper: {
//             flexDirection: "column",
//             width: isWeb ? "45%" : "70%"

//         },
//         container: {
//             flexDirection: "row",
//             alignItems: "center",
//             borderRadius: 5,
//             backgroundColor: "#fff",
//             shadowColor: "#000",
//             borderColor: "#ddd",
//             borderWidth: 1,
//             zIndex: 12,
//         },
//         inputContainer: {
//             flex: 1,
//             position: "relative",
//         },
//         placeholderContainer: {
//             position: "absolute",
//             flexDirection: "row",
//             alignItems: "center",
//             left: 10,
//             top: 10,
//         },
//         staticText: {
//             color: "#5f6368",
//             fontSize: 16,
//             fontWeight: "bold"
//         },
//         animatedContainer: {
//             position: "relative",
//             height: 20,
//             overflow: "hidden",
//         },
//         animatedText: {
//             color: "#5f6368",
//             fontSize: 16,
//             fontWeight: "bold"
//         },
//         input: {
//             height: 40,
//             width: "100%",
//             paddingLeft: 10,
//             outlineStyle: "none",
//         },
//         listContainer: {
//             maxHeight: isWeb ? 200 : "",
//             // overflow: "scroll",
//             backgroundColor: "#fff",
//             borderColor: "#ddd",
//             borderWidth: 1,
//             borderRadius: 5,
//             position: "absolute",
//             top: "100%",
//             left: 0,
//             width: "100%",
//             zIndex: 10,
//         },
//         listItem: {
//             padding: 10,
//             borderBottomColor: "#ddd",
//             borderBottomWidth: 1,
//         },
//         listItemText: {
//             fontSize: 16,
//         },
//     });

//     return (
//         <View style={styles.searchWrapper}>
//             <View style={styles.container}>
//                 {props?.leftIcon && props?.leftIcon}
//                 <View style={styles.inputContainer}>
//                     {!props?.value && (
//                         <View style={styles.placeholderContainer}>
//                             <Text style={styles.staticText} onPress={() => inputRef.current?.focus()}>{props?.placeholder} </Text>
//                             <View style={styles.animatedContainer}>
//                                 <Animated.View style={{ opacity, transform: [{ translateY }] }}>
//                                     <Text onPress={() => inputRef.current?.focus()} style={styles.animatedText}>{`'${data[placeholderIndex]}'`}</Text>
//                                 </Animated.View>
//                                 <Animated.View style={{ opacity: nextOpacity, transform: [{ translateY: nextTranslateY }] }}>
//                                     <Text onPress={() => inputRef.current?.focus()} style={styles.animatedText}>{`'${data[(placeholderIndex + 1) % data.length]}'`}</Text>
//                                 </Animated.View>
//                             </View>
//                         </View>
//                     )}
//                     <TextInput
//                         {...props}
//                         ref={inputRef}
//                         // style={{ outlineStyle: 'none' }}
//                         style={styles.input}
//                         placeholder=""
//                         value={props?.value}
//                         onBlur={() => setDisplayList(false)}
//                         onChangeText={(e) => {
//                             setDisplayList(true)
//                             props.onChangeText(e)
//                         }}
//                     />
//                 </View>
//             </View>
//             {displayList && filteredData && filteredData?.length > 0 && (
//                 <ScrollView style={styles.listContainer}>
//                     <FlatList
//                         data={filteredData}
//                         keyExtractor={(item, index) => index.toString()}
//                         scrollEnabled={true}
//                         renderItem={({ item }) => (
//                             <TouchableOpacity style={styles.listItem} onPress={() => {
//                                 setDisplayList(false)
//                                 props.listOnchange(item)
//                             }}>
//                                 <Text style={styles.listItemText}>{item}</Text>
//                             </TouchableOpacity>
//                         )}
//                     />
//                 </ScrollView>
//             )}
//         </View>
//     );
// };

// export default SearchBox;


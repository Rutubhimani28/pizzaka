import React, { useRef, useState, useEffect, useContext } from 'react';
import { View, Image, StyleSheet, Dimensions, FlatList, Animated, Platform } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';
import Swiper from 'react-native-swiper';

const { width } = Dimensions.get('window');

// Duplicate the data for infinite scrolling

const Slider = (props) => {
    const { isWeb, variable } = useContext(AuthContext);
    const flatListRef = useRef();
    const [data, setData] = useState([...props?.imageList]);
    const [currentIndex, setCurrentIndex] = useState(data.length);

    const dataWithLoop = [...data, ...data, ...data];

    useEffect(() => {

        const interval = setInterval(() => {
            if (Platform.OS === "web") {
                let newIndex = currentIndex + 1;
                setCurrentIndex(newIndex);

                flatListRef.current.scrollToOffset({ animated: true, offset: newIndex * width });

                if (newIndex === dataWithLoop.length - data.length) {
                    setTimeout(() => {
                        flatListRef.current.scrollToOffset({ animated: false, offset: data.length * width });
                        setCurrentIndex(data.length);
                    }, 1000); // Match the duration of the scroll animation
                }
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    React.useEffect(() => {
        setData(props?.imageList)
    }, [props?.imageList])

    const styles = StyleSheet.create({
        container: {
            height: isWeb ? 500 : 130,
            width: '100%',
        },
        slide: {
            justifyContent: 'center',
            alignItems: 'center',
            width,
        },
        image: {
            width: '100%',
            height: isWeb ? 500 : 150,
            resizeMode: "stretch"

        },
    });

    const appStyles = StyleSheet.create({
        wrapper: {
            height: isWeb ? 500 : 130,
        },
        slide: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: variable.color.white,
        },
        image: {
            width: "100%",
            height: "100%",
        },
        title: {
            fontSize: 16,
            fontWeight: 'bold',
            textAlign: 'center',
            marginTop: 10,
        },
        dot: {
            width: 0,
            height: 0,

        },
        activeDot: {
            width: 0,
            height: 0,
        },
    });

    return (
        <>
            {Platform.OS === "web" ? (
                <View style={styles.container}>
                    <FlatList
                        ref={flatListRef}
                        key={dataWithLoop}
                        data={dataWithLoop}
                        keyExtractor={(item, index) => index.toString()}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        scrollEnabled={false}
                        initialScrollIndex={data.length}
                        getItemLayout={(data, index) => ({ length: width, offset: width * index, index })}
                        renderItem={({ item }) => (
                            <View style={styles.slide}>
                                <Image source={{ uri: item?.image }} style={styles.image} />
                            </View>
                        )}
                    />
                </View>
            ) : (
                <Swiper
                    style={appStyles.wrapper}
                    showsButtons={false}
                    loop={true}
                    autoplay={true}
                    autoplayTimeout={5}
                    dotStyle={appStyles.dot}
                    activeDotStyle={appStyles.activeDot}
                    smoothTransition={true}
                >
                    {imageListApp.map((item, index) => (
                        <View style={appStyles.slide} key={index}>
                            {/* <Image source={item.image} style={appStyles.image} /> */}
                            <Image source={{ uri: item?.image }} style={styles.image} />
                        </View>
                    ))}
                </Swiper>
            )}
        </>
    );
};

export default Slider;


const imageListApp = [
    {
        "name": "Limited Time Offer",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/a0bf53f1-dc20-41a1-3166-50fe7a563a00/public"
    },
    {
        "name": "Exclusive Deal",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6674f7a6-a6ba-4bd9-7fdc-1abb68fb5300/public"
    },
    {
        "name": "Top Pick",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/bf54a98d-6419-47dd-7cc2-074eff1d0700/public"
    },
    {
        "name": "Seasonal Special",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0e5bfe48-1a12-4227-6c6d-3121faf7a400/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6db5b116-43e8-4881-dc71-377636104b00/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/67f393a7-7df9-4d2b-0546-30628a9c1900/public"
    },
    {
        "name": "Best Seller",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/17bc361d-c6d0-4d80-789b-0eb63f690500/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/191ee3e5-6f4a-4de8-10d0-383c1f2da400/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/346fce1a-1c6a-4f00-c68f-cd0f9db7ff00/public"
    },
    {
        "name": "Limited Time Offer",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/a0bf53f1-dc20-41a1-3166-50fe7a563a00/public"
    },
    {
        "name": "Exclusive Deal",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6674f7a6-a6ba-4bd9-7fdc-1abb68fb5300/public"
    },
    {
        "name": "Top Pick",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/bf54a98d-6419-47dd-7cc2-074eff1d0700/public"
    },
    {
        "name": "Seasonal Special",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0e5bfe48-1a12-4227-6c6d-3121faf7a400/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6db5b116-43e8-4881-dc71-377636104b00/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/67f393a7-7df9-4d2b-0546-30628a9c1900/public"
    },
    {
        "name": "Best Seller",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/17bc361d-c6d0-4d80-789b-0eb63f690500/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/191ee3e5-6f4a-4de8-10d0-383c1f2da400/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/346fce1a-1c6a-4f00-c68f-cd0f9db7ff00/public"
    },
    {
        "name": "Limited Time Offer",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/a0bf53f1-dc20-41a1-3166-50fe7a563a00/public"
    },
    {
        "name": "Exclusive Deal",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6674f7a6-a6ba-4bd9-7fdc-1abb68fb5300/public"
    },
    {
        "name": "Top Pick",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/bf54a98d-6419-47dd-7cc2-074eff1d0700/public"
    },
    {
        "name": "Seasonal Special",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0e5bfe48-1a12-4227-6c6d-3121faf7a400/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/6db5b116-43e8-4881-dc71-377636104b00/public"
    },
    {
        "name": "New Arrival",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/67f393a7-7df9-4d2b-0546-30628a9c1900/public"
    },
    {
        "name": "Best Seller",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/17bc361d-c6d0-4d80-789b-0eb63f690500/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/191ee3e5-6f4a-4de8-10d0-383c1f2da400/public"
    },
    {
        "name": "Special Discount",
        "image": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/346fce1a-1c6a-4f00-c68f-cd0f9db7ff00/public"
    }
]

// ---------------------------------------------------------------------------------------

// import React, { useRef, useState, useEffect, useContext } from 'react';
// import { View, Image, StyleSheet, Dimensions, FlatList, Platform, Animated } from 'react-native';
// import { AuthContext } from '../context/AuthProvider';

// const { width } = Dimensions.get('window');

// const data = [
//     { name: 'Domino\'s Pizza', image: require('../../images/bnr1.png') },
//     { name: 'McDonald\'s', image: require('../../images/loc2bnr.png') },
//     { name: 'Subway', image: require('../../images/bnr1.png') },
//     { name: 'Wendy\'s', image: require('../../images/loc2bnr.png') },
// ];

// const RestaurantSlider = () => {
//     const { isWeb, variable } = useContext(AuthContext);
//     const scrollX = useRef(new Animated.Value(0)).current;
//     const flatListRef = useRef();
//     const [currentIndex, setCurrentIndex] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             let newIndex = currentIndex + 1;
//             if (newIndex >= data.length) {
//                 newIndex = 0;
//             }
//             setCurrentIndex(newIndex);
//             flatListRef.current.scrollToOffset({ animated: true, offset: newIndex * width });
//         }, 3000);

//         return () => clearInterval(interval);
//     }, [currentIndex]);

//     const styles = StyleSheet.create({
//         container: {
//             height: isWeb ? 500 : 130,
//             width: '100%',
//         },
//         slide: {
//             justifyContent: 'center',
//             alignItems: 'center',
//             width,
//         },
//         image: {
//             width: '100%',
//             height: isWeb ? 500 : 130,
//         },
//     });

//     return (
//         <View style={styles.container}>
//             <FlatList
//                 ref={flatListRef}
//                 data={data}
//                 keyExtractor={(item, index) => index.toString()}
//                 horizontal
//                 pagingEnabled
//                 showsHorizontalScrollIndicator={false}
//                 scrollEnabled={false}
//                 renderItem={({ item }) => (
//                     <View style={styles.slide}>
//                         <Image source={item.image} style={styles.image} />
//                     </View>
//                 )}
//             />
//         </View>
//     );
// };

// export default RestaurantSlider;


// ----------------------------------------------------------------------------------------

// import React, { useContext } from 'react';
// import { View, Text, Image, StyleSheet, Dimensions, Platform } from 'react-native';
// import Swiper from 'react-native-swiper';
// import { AuthContext } from '../context/AuthProvider';

// const data = [
//     { name: 'Domino\'s Pizza', image: require('../../images/bnr1.png') },
//     { name: 'McDonald\'s', image: require('../../images/loc2bnr.png') },
//     { name: 'Subway', image: require('../../images/bnr1.png') },
//     { name: 'Wendy\'s', image: require('../../images/loc2bnr.png') },
// ];

// const RestaurantSlider = () => {
//     const { isWeb, variable } = useContext(AuthContext)

//     const styles = StyleSheet.create({
//         wrapper: {
//             height: isWeb ? 500 : 130,
//         },
//         slide: {
//             flex: 1,
//             justifyContent: 'center',
//             alignItems: 'center',
//             backgroundColor: variable.color.white,
//         },
//         image: {
//             width: "100%",
//             height: "100%",
//         },
//         title: {
//             fontSize: 16,
//             fontWeight: 'bold',
//             textAlign: 'center',
//             marginTop: 10,
//         },
//         dot: {
//             width: 0,
//             height: 0,

//         },
//         activeDot: {
//             width: 0,
//             height: 0,
//         },
//     });

//     return (
//         <Swiper
//             style={styles.wrapper}
//             showsButtons={false}
//             loop={true}
//             autoplay={true}
//             autoplayTimeout={3}
//             dotStyle={styles.dot}
//             activeDotStyle={styles.activeDot}
//             smoothTransition={true}
//         >
//             {data.map((item, index) => (
//                 <View style={styles.slide} key={index}>
//                     {/* <Text style={styles.title}>{item.name}</Text> */}
//                     <Image source={item.image} style={styles.image} />
//                 </View>
//             ))}
//         </Swiper>
//     );
// };

// export default RestaurantSlider;

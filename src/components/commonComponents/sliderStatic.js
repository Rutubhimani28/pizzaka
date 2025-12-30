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
                                <Image source={item.image} style={styles.image} />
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
                    {imageList?.map((item, index) => (
                        <View style={appStyles.slide} key={index}>
                            <Image source={item.image} style={appStyles.image} />
                        </View>
                    ))}
                </Swiper>
            )}
        </>
    );
};

export default Slider;

const imageList = [
    { name: 'Domino\'s Pizza', image: require('../../images/bnr1.png') },
    { name: 'McDonald\'s', image: require('../../images/loc2bnr.png') },
    { name: 'Subway', image: require('../../images/bnr1.png') },
    { name: 'Wendy\'s', image: require('../../images/loc2bnr.png') },
]

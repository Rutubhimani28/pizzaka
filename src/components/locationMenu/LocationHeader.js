import React, { useContext, useEffect, useState } from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import axios from 'axios';
import { RadioButton } from 'react-native-paper';
import { constant } from '../../constant';
import { AuthContext } from '../../context/AuthProvider';
import ChefSlider from '../commonComponents/chefSlider';
import SearchBox from '../commonComponents/SearchBox';
import SliderStatic from "../commonComponents/sliderStatic";
import Footer from '../footer/footer';
import Header from '../header/Header';
import MenuCard from './menuCard';
import Slider from '../commonComponents/slider';


const LocationHeader = (props) => {
    // const { bannerData, bannerDescription } = props;
    const { locationId } = props;
    const { isWeb, variable, setHomeScreenScrollEnabled } = useContext(AuthContext);
    const [checked, setChecked] = useState('first');
    const [searchValue, setSearchValue] = useState("");
    const [data, setData] = useState([]);
    const [bannerImg, setBannerImg] = useState([]);
    const [bannerData, setBannerData] = useState([]);
    const [bannerDescription, setBannerDescription] = useState({});

    const getbannerData = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${locationId}/promotional-banners`);
            if (response.status === 200) {
                const filteredData = response?.data?.filter((item) => item?.promotionalBannerImageUrl !== "")
                setBannerData(filteredData);

            }

        } catch (error) {
            console.log(error);

        }
    }

    const getBannerContent = async (subCategoryId) => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/locationRestaurant/${locationId}`);
            if (response.status === 200) {
                setBannerDescription(response?.data);
            }

        } catch (error) {

        }
    }
    useEffect(() => {
        getBannerContent()
        getbannerData()
    }, [])
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            zIndex: -1
        },
        image: {
            width: '100%',
            height: isWeb ? 500 : 300,
            resizeMode: "stretch"
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        footer: {
            marginTop: 24,
            alignItems: 'center',
        },
        deliveryOptions: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            paddingHorizontal: 32,
        },
        deliveryText: {
            fontSize: 16,
            color: '#333',
        },
        pickupText: {
            fontSize: 16,
            color: '#333',
        },
        openButton: {
            backgroundColor: '#4caf50',
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 24,
            alignItems: 'center',
            marginTop: 16,
        },
        openButtonText: {
            fontSize: 16,
            color: '#fff',
            fontWeight: 'bold',
        },
        bannerContent: {
            backgroundColor: variable.color.white,
            padding: isWeb ? 16 : 10,
            position: "absolute",
            bottom: isWeb ? -90 : -200,
            left: 0,
            width: "100%",
            flexDirection: isWeb ? "row" : "column",
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
            marginBottom: 50,
            zIndex: 0
        },
        cardHeadingIcon: {
            height: isWeb ? 20 : 20,
            width: isWeb ? 20 : 20,
            marginRight: 6,
            marginLeft: 10,
        },
        restroname: {
            marginLeft: 15,
            fontWeight: "bold",
            fontSize: variable.font.font16,
            fontFamily: variable.fontFamily.NunitoMedium,
            marginBottom: 5
        },
        restroOpen: {
            flexDirection: isWeb ? "row" : "column",
            justifyContent: "space-between",
            marginTop: isWeb ? 10 : "",
            marginLeft: -25,
            alignItems: "center",
            width: isWeb ? "50%" : "100%"
        },
        open: {
            backgroundColor: "#b5d2ba",
            color: "#0e6b08",
            padding: isWeb ? 10 : 4,
            borderRadius: isWeb ? 10 : 5,
            fontSize: isWeb ? variable.font.font18 : variable.font.font16,
            fontWeight: "bold",
            fontFamily: variable.fontFamily.montserratMedium
        },
        title: {
            fontSize: isWeb ? variable.font.font19 : variable.font.font16,
            fontWeight: "bold",
            textAlign: "left",
            fontFamily: variable.fontFamily.montserratMedium
        },
    });

    return (
        <View>
            {/* <Header /> */}
            <View style={styles.container}>
                <View style={{ zIndex: -1 }}>
                    <Slider
                        imageList={bannerData.map((item) => ({
                            name: item?.name,
                            image: item?.promotionalBannerImageUrl
                        }))}
                    />


                    {/* <SliderStatic
                        imageList={[
                            { name: 'Domino\'s Pizza', image: require('../../images/bnr1.png') },
                            { name: 'McDonald\'s', image: require('../../images/loc2bnr.png') },
                            { name: 'Subway', image: require('../../images/bnr1.png') },
                            { name: 'Wendy\'s', image: require('../../images/loc2bnr.png') },
                        ]}
                    /> */}
                    {/* <View style={{ position: "relative" }}> */}
                    {/* <Image source={require("../../images/loc2bnr.png")} style={styles.image} /> */}
                    {/* </View> */}
                    {isWeb ?
                        <View style={styles.bannerContent}>
                            <View style={{ flexDirection: "row", width: isWeb ? "50%" : "100%" }}>
                                <View style={{ position: "relative", backgroundColor: "red", marginRight: isWeb ? 120 : 90 }} >
                                    <View style={{
                                        position: "absolute",
                                        top: -42,
                                        background: "white",
                                        backgroundColor: variable.color.white,
                                        padding: 7,
                                        paddingBottom: 10,
                                        paddingTop: 21,
                                        zIndex: 10,
                                        paddingVertical: isWeb ? "" : 30,
                                        flex: 1,
                                        shadowColor: variable.color.black,
                                        shadowOffset: { width: 1, height: 4 },
                                        shadowOpacity: 0.23,
                                        shadowRadius: 6,
                                        elevation: 4,
                                        borderTopRightRadius: isWeb ? 150 : 100,
                                        borderTopLeftRadius: isWeb ? 150 : 100,
                                    }}>
                                        <Image source={{ uri: bannerDescription?.imageURL }} style={{ width: 90, height: 90, resizeMode: "contain" }} />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.restroname}>{bannerDescription?.locationName}</Text>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Image
                                            source={require("../../images/gps.png")}
                                            style={styles.cardHeadingIcon}
                                        />
                                        <Text style={{ fontSize: 12, display: "flex", flexWrap: "wrap", width: isWeb ? "100%" : 180, fontFamily: variable.fontFamily.NunitoMedium }}>{bannerDescription?.address?.line1},{bannerDescription?.address?.line2}</Text>
                                    </View>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Image
                                            source={require("../../images/telephone.png")}
                                            style={styles.cardHeadingIcon}
                                        />
                                        <Text style={{ fontSize: 12, fontFamily: variable.fontFamily.NunitoMedium }}>{bannerDescription?.phoneNumber}</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.restroOpen}>
                                <View style={{ flexDirection: "row", width: "50%", alignItems: "center" }}>
                                    {
                                        bannerDescription?.services?.delivery === true &&
                                        <>
                                            <Image
                                                source={require("../../images/takeaway.png")}
                                                style={styles.cardHeadingIcon}
                                            />
                                            <Text style={{ fontFamily: variable.fontFamily.NunitoMedium, marginRight: 10 }}>Delivery</Text>
                                        </>
                                    }
                                    {
                                        bannerDescription?.services?.pickUp === true &&
                                        <>
                                            <Image
                                                source={require("../../images/scooter.png")}
                                                style={styles.cardHeadingIcon}
                                            />
                                            <Text style={{ fontFamily: variable.fontFamily.NunitoMedium }}>Pickup</Text>
                                        </>
                                    }


                                </View>
                                <View style={{ flexDirection: "row", width: "50%" }}>

                                    <Text style={styles.open}>Open</Text>
                                </View>
                            </View>

                        </View>
                        :
                        <View style={styles.bannerContent}>
                            <View style={{ flexDirection: "row", width: isWeb ? "50%" : "100%" }}>
                                <View style={{ position: "relative", marginRight: isWeb ? 120 : 0 }} >
                                    <View style={{
                                        padding: 10,
                                        zIndex: 10,
                                        flex: 1,
                                    }}>
                                        <Image source={require("../../images/img1.png")} style={{ width: 45, height: 45, resizeMode: "contain" }} />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.restroname}>Domino's</Text>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Image
                                            source={require("../../images/gps.png")}
                                            style={styles.cardHeadingIcon}
                                        />
                                        <Text style={{ fontSize: 12, display: "flex", width: isWeb ? "100%" : 250, fontFamily: variable.fontFamily.NunitoMedium }}>Suite# 2 street 5 Boulevard, Panjab - 54000</Text>
                                    </View>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Image
                                            source={require("../../images/telephone.png")}
                                            style={styles.cardHeadingIcon}
                                        />
                                        <Text style={{ fontSize: 12, fontFamily: variable.fontFamily.NunitoMedium }}>+91 9876543210</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.restroOpen}>
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <RadioButton
                                        value="first"
                                        color={variable.color.yellow}
                                        status={checked === 'first' ? 'checked' : 'unchecked'}
                                        onPress={() => setChecked('first')}
                                    />
                                    <Text style={{ fontSize: 12, fontFamily: variable.fontFamily.NunitoMedium }} >Delivery</Text>
                                    <RadioButton
                                        value="second"
                                        color={variable.color.yellow}
                                        status={checked === 'second' ? 'checked' : 'unchecked'}
                                        onPress={() => setChecked('second')}
                                    />
                                    <Text style={{ fontSize: 12, fontFamily: variable.fontFamily.NunitoMedium }} >Pickup</Text>
                                </View>
                                <View style={{ flexDirection: "row", width: "50%", marginLeft: 28, marginTop: 5 }}>

                                    <Text style={styles.open}>Open</Text>
                                </View>
                            </View>

                        </View>
                    }
                </View>
            </View>
        </View>
    );
};


export default LocationHeader;

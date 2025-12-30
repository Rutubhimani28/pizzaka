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
import LocationHeader from './LocationHeader';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCartData } from '../../redux/slice/CartSlice';


const RestroMenu = (props) => {
    const { isWeb, variable, setHomeScreenScrollEnabled, cardFoodData, setCardFoodData } = useContext(AuthContext);
    const [checked, setChecked] = useState('first');
    const [searchValue, setSearchValue] = useState("");
    const [data, setData] = useState([]);
    const [bannerImg, setBannerImg] = useState([]);
    const [tabData, setTabData] = useState([]);
    const [chefData, setChefData] = useState([]);
    const [activeData, setActiveData] = useState({});
    const [bannerData, setBannerData] = useState([]);
    const [bannerDescription, setBannerDescription] = useState({});
    const dispatch = useDispatch()
    const cartData = useSelector((state) => state?.cartDetails?.data?.data)


    const styles = StyleSheet.create({
        container: {
            flex: 1,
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
            padding: 10,
            position: "absolute",
            bottom: isWeb ? 0 : -150,
            left: 0,
            width: "100%",
            flexDirection: isWeb ? "row" : "column",
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
        },
        cardHeadingIcon: {
            height: isWeb ? 25 : 20,
            width: isWeb ? 25 : 20,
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

    const getChefData = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${props?.route?.params?.locationId}/cheff-recommended`);
            if (response.status === 200) {
                setChefData(response?.data);
            }

        } catch (error) {
            console.log(error);

        }
    }
    const getTabData = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/SubCategoryList?locationId=${props?.route?.params?.locationId}`);
            if (response.status === 200) {
                setTabData(response?.data);
            }
        } catch (error) {
            console.log(error);
        }
    }


    // const getFoodMenu = async (subCategoryId = activeData?.key) => {
    //     dispatch(fetchCartData())

    //     try {
    //         const response = await axios.get(
    //             `${constant?.baseUrl}/LocationFood/location/${props?.route?.params?.locationId}/subcategory/${subCategoryId}/food-menus`);
    //         if (response.status === 200) {
    //             const updatedData = response?.data?.map((item1) => {
    //                 const match = cartData?.items?.find((item2) => item2?.foodMenuId === item1?.id);
    //                 console.log(match, "updatedData---:match", cartData)

    //                 if (match) {
    //                     return {
    //                         ...item1,
    //                         qty: match?.quantity,
    //                     };
    //                 }
    //                 return item1;
    //             });
    //             console.log(updatedData, "updatedData")
    //             // setData(response?.data);
    //             setData(updatedData);
    //             setCardFoodData(updatedData)
    //             // setData(prevData => [...updatedData]);
    //             // setCardFoodData(prevCardData => [...updatedData]);

    //         }

    //     } catch (error) {

    //     }
    // }

    const getFoodMenu = async (subCategoryId = activeData?.key) => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${props?.route?.params?.locationId}/subcategory/${subCategoryId}/food-menus`
            );
            if (response.status === 200) {
                const updatedData = response?.data?.map((foodItem) => {

                    const matchingCartItem = cartData?.items?.find(
                        (cartItem) => cartItem?.foodMenuId === foodItem?.id
                    );

                    return {
                        ...foodItem,
                        qty: matchingCartItem ? matchingCartItem?.quantity : 0,
                    };
                });
                setData(updatedData);
                setCardFoodData(updatedData);
            }
        } catch (error) {
            console.error("Error fetching food menu or cart data:", error);
        }
    };

    const getSearchData = async (subCategoryId, searchString) => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${props?.route?.params?.locationId}/subcategory/${subCategoryId}/food-menus/${searchString}`);
            if (response.status === 200) {
                setData(response?.data);
                setCardFoodData(response?.data)
            } else {
                setData([]);
            }
        } catch (error) {
            setData([]);
            console.log(error);

        }
    }

    useEffect(() => {
        // getLocationFoodData()
        getTabData()
        getChefData()
        // getbannerData()
        // getBannerContent()
    }, [])

    useEffect(() => {
        activeData?.key && getFoodMenu(activeData?.key)
    }, [activeData])

    useEffect(() => {
        activeData?.key && getSearchData(activeData?.key, searchValue)
    }, [activeData, searchValue])


    return (
        <ScrollView>
            {/* <Header /> */}
            <View style={styles.container}>
                <LocationHeader
                    locationId={props?.route?.params?.locationId}
                // bannerData={bannerData} bannerDescription={bannerDescription} 
                />
                <View style={{ justifyContent: "center", alignItems: "center", marginVertical: 20, marginTop: isWeb ? 70 : 180 }}>
                    <SearchBox
                        leftIcon={
                            <TouchableOpacity
                            // onPress={() => getCardData("search")}
                            >
                                <Image
                                    source={require("../../images/magnifying-glass.png")}
                                    style={{ width: 15, height: 15, marginLeft: 12, marginRight: 5 }}
                                />
                            </TouchableOpacity>
                        }
                        placeholder="Search by"
                        value={searchValue}
                        setScrollEnabled={setHomeScreenScrollEnabled}
                        data={["Food"]}
                        // searchData={searchData}
                        listOnchange={(e) => setSearchValue(e)}
                        searchData={[]}
                        onChangeText={(e) => {
                            getSearchData(activeData?.key, e);
                            setSearchValue(e)
                        }}
                    />
                </View>
                <View style={{ marginLeft: isWeb ? 20 : 10, marginBottom: 20, zIndex: -1 }}>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginBottom: 10 }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={styles.title}>
                        Find the menu you want!!
                    </Text>
                    <Text style={{ fontSize: isWeb ? 14 : 10, fontFamily: variable.fontFamily.montserratMedium }}>
                        Browse out top categories here to discover diffrent food cuisine.
                    </Text>
                </View>
                <MenuCard
                    data={data}
                    tabData={tabData}
                    setActiveData={setActiveData}
                    getFoodMenu={getFoodMenu}
                />
            </View>
            <ImageBackground source={require('../../images/chefdpickbg.png')} style={{ width: "100%", height: isWeb ? 500 : 550, marginVertical: 30, alignItems: "center", justifyContent: "center", paddingVertical: 20 }} >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                        source={require("../../images/cap.png")}
                        style={{ width: 90, height: 90, marginRight: 15 }}
                    />
                    <Text style={{ fontSize: isWeb ? variable.font.font35 : variable.font.font18, paddingVertical: 15, color: variable.color.red, fontWeight: "bold", fontFamily: variable.fontFamily.minion }}>
                        CHEF'S PICK
                    </Text>
                </View>
                <ChefSlider data={chefData} />
            </ImageBackground>
            <Footer />
        </ScrollView>
    );
};


export default RestroMenu;

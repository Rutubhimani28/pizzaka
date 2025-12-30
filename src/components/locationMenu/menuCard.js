// src/screens/HomeScreen.js

import React, { useContext, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    ScrollView,
    Platform,
    TextInput,
    ActivityIndicator,
    Pressable,
    Button,
} from "react-native";
import { Card, Icon } from "react-native-elements";
import { AuthContext } from "../../context/AuthProvider";
import { Tooltip } from "react-native-elements";
import Popover from "react-native-popover-view";
import moment from "moment";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import Tabs from "../commonComponents/tab/Tabs";
import ActionBtn from "../commonComponents/ActionBtn";
import CommonCard from "../commonComponents/card";
import { constant } from "../../constant";
import CustomAlert from "../commonComponents/Alert";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchCartData } from '../../redux/slice/CartSlice';
import { useDispatch, useSelector } from "react-redux";

const MenuCard = (props) => {
    const { data, tabData, setActiveData, getFoodMenu } = props
    const { isWeb, variable, location, setAddToCart, addToCart, cardFoodData } = useContext(AuthContext);

    const [loading, setIsLoading] = useState(false);
    const [alertVisible, setAlertVisible] = useState(false);

    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [cardData, setCardData] = useState([]);
    const [showMore, setShowMore] = useState(Array(cardData?.length).fill(false));
    const [modify, setModify] = useState({});
    const [modifyData, setModifyData] = useState([]);
    const [viewCart, setViewCart] = useState([]);
    const dispatch = useDispatch();
    const toggleShowMore = (index) => {
        let newShowMore = [...showMore];
        newShowMore[index] = !newShowMore[index];
        setShowMore(newShowMore);
    };
    const cartData = useSelector((state) => state?.cartDetails?.data?.data)

    const getLocationFoodBySubCategory = async (props) => {
        const payload = {
            "locationId": props?.id,
            "subCategoryId": props?.subCategoryId,
            "searchText": null,
            "foodType": props?.foodType
        }
        setIsLoading(true);
        try {
            // const response = await axios.post(`https://pizzakaodevapi-bqdnacfudnazbdg8.eastus-01.azurewebsites.net/api/LocationFood/getBySubCategoryId`, payload);
            const response = await axios.post(`${constant?.baseUrl}/LocationFood/getBySubCategoryId`, payload);
            if (response.status === 200) {
                setAlertVisible(true)

            }
        } catch (err) {
            console.log(err, "server error");
        } finally {
            setIsLoading(false);
        }
    };
    const getCartItem = async (cartId) => {
        const getCartId = await AsyncStorage.getItem("cartId")

        try {
            const response = await axios.get(
                `${constant?.baseUrl}/FoodCart/view-cart?cartId=${getCartId}`);
            if (response.status === 200) {
                setAddToCart(response)
                setViewCart(response)
            }


        } catch (error) {

        }
    }
    const getSubMenuItem = async (cartId) => {

        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/GetChildModifiersByParentId?parentModifierId=${modify?.parentModifierId}&subCategoryId=${modify?.subCategoryId}&locationId=${modify?.locationId}`);
            // if (response.status === 200) {
            //     const uniqueFoodNames = new Set();
            //     const uniqueData = response?.data?.filter(item => {
            //         if (!uniqueFoodNames.has(item?.foodName)) {
            //             uniqueFoodNames.add(item?.foodName);
            //             return true;
            //         }
            //         return false;
            //     });
            //     setModifyData(uniqueData)
            //     // setModifyData(response?.data)
            // }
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

                setModifyData(updatedData)
            }

        } catch (error) {

        }
    }

    const onAddToCart = async (item, qty) => {

        let payload = {
            "isCustomized": false,
            "isActive": true,
            "foodMenuId": item?.id,
            "FoodImageUrl": item?.imageUrl,
            "Description": item?.description,
            "foodName": item?.foodName,
            "locationId": item?.locationId,
            "categoryId": item?.categoryId,
            "subCategoryId": item?.subCategoryId,
            "price": item?.price,
            "quantity": qty,
            "selectedSize": {
                "name": " ",
                "price": 0
            },
            "selectedPizzaCrusts": {
                "name": " ",
                "price": 0
            },
            "selectedPizzaSauces": {
                "name": " ",
                "price": 0
            },
            "selectedDefaultToppings": [
                {
                    "id": " ",
                    "name": " ",
                    "price": 0
                }
            ],
            "selectedCustomToppings": [
                {
                    "id": " ",
                    "name": " ",
                    "price": 0
                }
            ],
            "selectedRemovableBaseIngredients": [
                {
                    "id": " ",
                    "name": " ",
                    "price": 0
                }
            ],
            "selectedSubstitutes": [
                {
                    "baseIngredientName": " ",
                    "substituteItems": {
                        "substituteName": " ",
                        "price": 0,
                        "substituteItemId": " "
                    }
                }
            ],
            "specialInstructions": " ",
        }
        try {
            const response = await axios.post(`${constant?.baseUrl}/FoodCart/add-cart-item?cartId=66d84dcf204ab3cf346d6101`, payload);
            const cartId = response?.data?.cartId

            await AsyncStorage.setItem("cartId", cartId)
            getFoodMenu();
            dispatch(fetchCartData())
            // getCartItem(cartId)
        } catch (error) {
            console.log(error);
        }
    }

    const RemoveCartItem = async (data) => {

        const cartItem = cartData?.items?.find((item) => item?.foodMenuId === data?.id)

        try {
            const response = await axios.delete(`${constant?.baseUrl}/FoodCart/remove-cart-item?cartId=66d84dcf204ab3cf346d6101&cartItemId=${cartItem?.cartItemId}&deleteItem=false`)

            const cartId = '66d84dcf204ab3cf346d6101'
            // await AsyncStorage.setItem("cartId", '66d84dcf204ab3cf346d6101')
            // getCartItem(cartId)
            dispatch(fetchCartData())
        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        getCartItem()
        onAddToCart()
        dispatch(fetchCartData());
    }, [])
    useEffect(() => {
        getCartItem()
        getSubMenuItem()
    }, [modify])

    const styles = StyleSheet.create({
        container: {
            zIndex: -1
        },
        card: {
            borderRadius: 15,
            paddingVertical: 15,
            paddingHorizontal: 10,
            flexDirection: "column",
            justifyContent: "center",
            marginHorizontal: isWeb ? 5 : "",
            alignItems: "center",
            width: isWeb ? "18%" : "",
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
            zIndex: -1,
            height: isWeb ? 270 : "",
            maxHeight: isWeb ? 350 : "",
        },
        disabledcard: {
            filter: "grayscale(1)",
            borderRadius: 15,
            padding: 0,
            width: isWeb ? "30%" : "",
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
            zIndex: -1,
            height: isWeb ? 375 : "",
            maxHeight: isWeb ? 550 : "",
        },
        menuImage: {
            width: isWeb ? 120 : 200,
            height: isWeb ? 120 : 200,
            borderRadius: 100,
            marginTop: 15,
            justifyContent: "center",
            alignItems: "center",
        },
        restroHeading: {
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 10,
        },

        menuName: {
            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
            fontWeight: "bold",
            marginVertical: 10,
            // fontFamily: isWeb ? `"Frank Ruhl Libre", serif` : "",
        },
        menuDesc: {
            fontSize: variable.font.font14,
            fontWeight: "bold",
            justifyContent: "center",
            textAlign: "center",
            // fontFamily: isWeb ? `"Frank Ruhl Libre", serif` : "",
        },
        restaurantTime: {
            fontSize: variable.font14,
            color: variable.color.black,
        },
        tooltipContainer: {
            padding: 10,
        },
        cardFooter: {
            justifyContent: "space-between",
            flexDirection: "row"
        },
        orderType: {
            backgroundColor: variable.color.lightYellow,
            paddingVertical: 5,
            paddingHorizontal: 20,
            borderRadius: 5,
            fontWeight: "semibold"
        },
        orderCount: {
            backgroundColor: variable.color.lightYellow,
            padding: 5,
            paddingHorizontal: 10,
            marginHorizontal: 5,
            borderRadius: 5,
            fontWeight: "semibold"
        },
        webWrapper: {
            flexDirection: "row",
            flexWrap: "wrap",
            // justifyContent: "flex-start",
            alignItems: "flex-start",
            margin: 4,
            zIndex: -1,
        },
        showMoreText: {
            color: "blue",
            textDecorationLine: "underline",
            marginLeft: 20,
        },
    });

    const GourmetPizzaRoute = (props) => {


        return (
            <View>

                {modify?.foodType === "modifier" ?
                    <>

                        {!isWeb ? (
                            <>
                                <View style={{ flexDirection: "row", marginLeft: 40, alignItems: "flex-start" }}>
                                    <TouchableOpacity style={{ paddingHorizontal: 10, paddingTop: 5 }} onPress={() => setModify({})}>
                                        <Image source={require('../../images/back.png')} style={{ height: 18, width: 18 }} />
                                    </TouchableOpacity>
                                    <View style={{ flexDirection: "column" }}>
                                        <Text style={{
                                            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
                                            fontWeight: 'bold',
                                            marginTop: 5,
                                            marginBottom: 5,
                                            fontFamily: variable.fontFamily.FrankMedium,
                                        }}>
                                            {modify?.foodName}
                                        </Text>
                                        <Text style={{
                                            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
                                            marginTop: 5,
                                            marginBottom: 5,
                                            fontFamily: variable.fontFamily.FrankMedium,
                                        }}>
                                            {modify?.description}
                                        </Text>
                                    </View>

                                </View>
                                {modifyData?.length > 0 && modifyData.map((item, i) => (
                                    <CommonCard
                                        key={i}
                                        item={{ ...item, index: i }}
                                        toggleShowMore={() => toggleShowMore(i)}
                                        isWeb={isWeb}
                                        onCustomize={(qty) => onAddToCart(item, qty)}
                                        variable={variable}
                                        isModify={true}
                                        getFoodMenu={getFoodMenu}
                                        getCartItem={getCartItem}
                                        removeCartItem={() => RemoveCartItem(item)}
                                        hoveredIndex={hoveredIndex}
                                        setHoveredIndex={setHoveredIndex}
                                    />
                                ))}
                            </>
                        ) : (
                            <>
                                <View style={{ flexDirection: "row", marginLeft: 40, alignItems: "flex-start" }}>
                                    <TouchableOpacity style={{ paddingHorizontal: 10, paddingTop: 5 }} onPress={() => setModify({})}>
                                        <Image source={require('../../images/back.png')} style={{ height: 18, width: 18 }} />
                                    </TouchableOpacity>
                                    <View style={{ flexDirection: "column" }}>
                                        <Text style={{
                                            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
                                            fontWeight: 'bold',
                                            marginTop: 5,
                                            marginBottom: 5,
                                            fontFamily: variable.fontFamily.FrankMedium,
                                        }}>
                                            {modify?.foodName}
                                        </Text>
                                        <Text style={{
                                            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
                                            marginTop: 5,
                                            marginBottom: 5,
                                            fontFamily: variable.fontFamily.FrankMedium,
                                        }}>
                                            {modify?.description}
                                        </Text>
                                    </View>

                                </View>
                                <View style={[styles.webWrapper]}>
                                    <>
                                        {modifyData?.length > 0 && modifyData.map((item, i) => (
                                            <CommonCard
                                                key={i}
                                                item={{ ...item, index: i }}
                                                isWeb={isWeb}
                                                variable={variable}
                                                isModify={true}
                                                getFoodMenu={getFoodMenu}
                                                getCartItem={getCartItem}
                                                toggleShowMore={() => toggleShowMore(i)}
                                                onCustomize={(qty) => onAddToCart(item, qty)}
                                                removeCartItem={() => RemoveCartItem(item)}
                                                hoveredIndex={hoveredIndex}
                                                setHoveredIndex={setHoveredIndex}
                                            />
                                        ))}
                                    </>

                                </View>
                            </>
                        )}
                    </>
                    :
                    <>
                        {!isWeb ? (
                            props?.data?.length > 0 && props?.data?.map((item, i) => (
                                <CommonCard
                                    key={i}
                                    item={{ ...item, index: i }}
                                    toggleShowMore={() => toggleShowMore(i)}
                                    isWeb={isWeb}
                                    onCustomize={(qty) => onAddToCart(item, qty)}
                                    variable={variable}
                                    modify={modify}
                                    setModify={setModify}
                                    getCartItem={getCartItem}
                                    removeCartItem={() => RemoveCartItem(item)}
                                />
                            ))
                        ) : (
                            <View style={styles.webWrapper}>
                                {props?.data?.length > 0 && props?.data.map((item, i) => (
                                    <CommonCard
                                        key={i}
                                        item={{ ...item, index: i }}
                                        isWeb={isWeb}
                                        variable={variable}
                                        setModify={setModify}
                                        modify={modify}
                                        getFoodMenu={getFoodMenu}
                                        getCartItem={getCartItem}
                                        toggleShowMore={() => toggleShowMore(i)}
                                        onCustomize={(qty) => onAddToCart(item, qty)}
                                        removeCartItem={() => RemoveCartItem(item)}
                                        hoveredIndex={hoveredIndex}
                                        setHoveredIndex={setHoveredIndex}
                                    />
                                ))}
                            </View>
                        )}
                    </>

                }
            </View>
        )
    };

    return (
        <ScrollView style={styles.container} >
            {tabData?.length > 0 &&
                <Tabs
                    setModify={setModify}
                    setModifyData={setModifyData}
                    setActiveData={setActiveData}
                    tabList={tabData?.map(item => ({
                        key: item?.subCategoryId,
                        title: item?.subCategoryName,
                        component: GourmetPizzaRoute,
                        props: { data: data }
                    }))}
                />
            }
            {/* <Tabs
                tabList={[
                    { key: 'veg', title: 'Veg Pizza', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'gourmet', title: 'Gourmet Pizza', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'beverages', title: 'Beverages', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'Bread', title: 'Garlic Bread & More', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'pizzamania', title: 'Pizza Mania', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'desserts', title: 'Desserts', component: GourmetPizzaRoute, props: { data: data } },
                    { key: 'nonVeg', title: 'Non-veg Pizza', component: GourmetPizzaRoute, props: { data: data } },
                ]}
            /> */}
            {/* </ScrollView> */}
            <CustomAlert visible={alertVisible} message="Press Ok To Close" onOkPress={() => {
                setAlertVisible(false)
            }} />


        </ScrollView>
    );
};

export default MenuCard;

const menuItems = [
    {
        "foodType": "independent-food-item",
        "foodName": "Nobis eos voluptate",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "Sed voluptatibus ut ",
        "subCategory": "Ad molestiae asperio",
        "categoryId": "66ab077c9e2e233064730131",
        "subCategoryId": "ba0d1ca0-024f-4786-9f1f-ef06dc49cb21",
        "description": "Consequatur quibusd",
        "displayOrder": 10,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/c06c3a6a47844b898b306c1380334bc8.png",
        "cuisineId": "667a407ce66cb253a3e2b7b9",
        "cuisineName": "French",
        "prepArea": "Kitchen",
        "price": 5,
        "taxId": "66a33e90c941414adcaa888a",
        "taxName": "Obcaecati minus earu",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "sizes": [
            {
                "name": "Large",
                "price": 4
            },
            {
                "name": "Medium",
                "price": 3
            }
        ],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "substitutes": [
            {
                "baseIngredientName": "Tomato",
                "substituteItems": [
                    {
                        "substituteName": "Potato",
                        "price": 6
                    }
                ]
            }
        ],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/80d698bac1a9424ea2ba2f47296d1bb0.png",
        "isChefRecommended": false,
        "hasPromotionalBanner": true,
        "id": "66b1bb51f873bd97bbf8d3db",
        "createdBy": "",
        "createdAt": "2024-08-06T11:27:37.923+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T11:50:34.219+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Buffalo Wings",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "Sed voluptatibus ut ",
        "subCategory": "Ad molestiae asperio",
        "categoryId": "66ab077c9e2e233064730131",
        "subCategoryId": "ba0d1ca0-024f-4786-9f1f-ef06dc49cb21",
        "description": "Eat Delicious Buffalo Wings",
        "displayOrder": 1,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/d69605cb99714b028cbb5a4338db39a9.png",
        "cuisineId": "666a7745ef49b6d22376851c",
        "cuisineName": "English",
        "prepArea": "Kitchen",
        "price": 5,
        "taxId": "66a32b44c941414adcaa8889",
        "taxName": "Exercitationem recus",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "sizes": [
            {
                "name": "Large",
                "price": 2
            }
        ],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "substitutes": [
            {
                "baseIngredientName": "Onion",
                "substituteItems": [
                    {
                        "substituteName": "Potato",
                        "price": 12
                    }
                ]
            }
        ],
        "isCustmizationAllowed": true,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/25b49f8b4d414037aa58d120ffee81ed.png",
        "isChefRecommended": false,
        "hasPromotionalBanner": true,
        "id": "66b1cd54c723aafaa7a9ad8f",
        "createdBy": "",
        "createdAt": "2024-08-06T12:44:28.811+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T12:44:28.811+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Clam Chowder",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "Sed voluptatibus ut ",
        "subCategory": "Ad molestiae asperio",
        "categoryId": "66ab077c9e2e233064730131",
        "subCategoryId": "ba0d1ca0-024f-4786-9f1f-ef06dc49cb21",
        "description": "Eat Delicious Clam Chowder",
        "displayOrder": 3,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/92cf1ba0952d4a18ad256861dbf19d94.png",
        "cuisineId": "667a407ce66cb253a3e2b7b9",
        "cuisineName": "French",
        "prepArea": "Kitchen",
        "price": 3,
        "taxId": "66a32b44c941414adcaa8889",
        "taxName": "Exercitationem recus",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Cabbage",
                "price": 0
            }
        ],
        "sizes": [
            {
                "name": "Large",
                "price": 2
            }
        ],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [
            {
                "name": "Cabbage",
                "price": 0
            }
        ],
        "substitutes": [
            {
                "baseIngredientName": "Cabbage",
                "substituteItems": [
                    {
                        "substituteName": "Onion",
                        "price": 3
                    }
                ]
            }
        ],
        "isCustmizationAllowed": true,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": false,
        "hasPromotionalBanner": false,
        "id": "66b1d03ac723aafaa7a9ad90",
        "createdBy": "",
        "createdAt": "2024-08-06T12:56:50.519+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T12:56:50.519+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Grilled Salmon",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "test category",
        "subCategory": "test food subcategory",
        "categoryId": "66ab04779e2e233064730130",
        "subCategoryId": "c48c22db-313c-4274-bf6c-644c336e709b",
        "description": "Eat Delicious Grilled Salmon",
        "displayOrder": 4,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/cd865fa2dea243769df5e35a207d578b.png",
        "cuisineId": "666a7745ef49b6d22376851c",
        "cuisineName": "English",
        "prepArea": "Bar",
        "price": 6,
        "taxId": "66a33e90c941414adcaa888a",
        "taxName": "Obcaecati minus earu",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Potato",
                "price": 0
            }
        ],
        "sizes": [
            {
                "name": "",
                "price": 0
            }
        ],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": false,
        "hasPromotionalBanner": false,
        "id": "66b1d0a6c723aafaa7a9ad91",
        "createdBy": "",
        "createdAt": "2024-08-06T12:58:38.661+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T12:58:38.661+05:30",
        "isActive": true
    },
    {
        "foodType": "combo",
        "foodName": "Mushroom Risotto",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "test category",
        "subCategory": "test food subcategory",
        "categoryId": "66ab04779e2e233064730130",
        "subCategoryId": "c48c22db-313c-4274-bf6c-644c336e709b",
        "description": "",
        "displayOrder": 3,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/eaf842516ac14b739d02e377fbbdf2e3.png",
        "cuisineId": "",
        "cuisineName": "",
        "prepArea": "",
        "price": 5,
        "taxId": "66a32b44c941414adcaa8889",
        "taxName": "Exercitationem recus",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [
            {
                "id": "",
                "groupName": "Classic Combos",
                "foodItems": [
                    {
                        "id": "66b1d03ac723aafaa7a9ad90",
                        "foodName": "Clam Chowder"
                    },
                    {
                        "id": "66b1d0a6c723aafaa7a9ad91",
                        "foodName": "Grilled Salmon"
                    }
                ]
            }
        ],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b1dd3bc723aafaa7a9ad92",
        "createdBy": "",
        "createdAt": "2024-08-06T13:52:19.333+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T13:52:19.333+05:30",
        "isActive": true
    },
    {
        "foodType": "combo",
        "foodName": "Comfort Combo",
        "locationId": "6683aa4bbe7ea3779acfdfad",
        "category": "test category",
        "subCategory": "test food subcategory",
        "categoryId": "66ab04779e2e233064730130",
        "subCategoryId": "c48c22db-313c-4274-bf6c-644c336e709b",
        "description": "",
        "displayOrder": 1,
        "imageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/2e99ff5156e74d3e8c0655b4a1acfc94.png",
        "cuisineId": "",
        "cuisineName": "",
        "prepArea": "",
        "price": 34,
        "taxId": "66a33e90c941414adcaa888a",
        "taxName": "Obcaecati minus earu",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [
            {
                "id": "",
                "groupName": "Southern Comfort",
                "foodItems": [
                    {
                        "id": "66b1d03ac723aafaa7a9ad90",
                        "foodName": "Clam Chowder"
                    },
                    {
                        "id": "66b1d0a6c723aafaa7a9ad91",
                        "foodName": "Grilled Salmon"
                    }
                ]
            }
        ],
        "promotionalBannerImageUrl": "https://cinema360blob.blob.core.windows.net/cinema360/68fd04e704944decab2e7de824642151.png",
        "isChefRecommended": true,
        "hasPromotionalBanner": true,
        "id": "66b1def9c723aafaa7a9ad93",
        "createdBy": "",
        "createdAt": "2024-08-06T13:59:45.469+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-06T13:59:45.469+05:30",
        "isActive": true
    }
]

const newCardData = [
    {
        "foodType": "independent-food-item",
        "foodName": "Chocolate Muffin",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Cakes",
        "subCategory": "Muffins",
        "categoryId": "66b97e0cdb437c8f19b96902",
        "subCategoryId": "a9802805-d7dd-4e98-866a-f7b7a6a0439e",
        "description": "Eat Delicious Chocolate Muffin",
        "displayOrder": 1,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/7196aa39-dd45-4705-c819-4c70aad43c00/public",
        "cuisineId": "667a5569e66cb253a3e2b7bb",
        "cuisineName": "Contnental Food",
        "prepArea": "Kitchen",
        "price": 2,
        "taxId": "66a37e30383ff82c656960b1",
        "taxName": "GST",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            },
            {
                "name": "Potato",
                "price": 0
            },
            {
                "name": "Cabbage",
                "price": 0
            }
        ],
        "sizes": [
            {
                "name": "Small",
                "price": 2
            }
        ],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [
            {
                "name": "Onion",
                "price": 0
            },
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Potato",
                "price": 0
            },
            {
                "name": "Cabbage",
                "price": 0
            }
        ],
        "substitutes": [
            {
                "baseIngredientName": "Tomato",
                "substituteItems": [
                    {
                        "substituteName": "Pepper",
                        "price": 1
                    }
                ]
            }
        ],
        "isCustmizationAllowed": true,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/ea5efabc-2d2a-4108-29c0-7dbe60eaef00/public",
        "isChefRecommended": false,
        "hasPromotionalBanner": true,
        "id": "66b980fedb437c8f19b96909",
        "createdBy": "",
        "createdAt": "2024-08-12T08:56:54.313+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:32:41.14+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Tomato Soup",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Starters",
        "subCategory": "Soups",
        "categoryId": "66b97e6ddb437c8f19b96904",
        "subCategoryId": "a4b9bf4a-0933-4683-8111-1df44f82da7a",
        "description": "Get Delicious Tomato Soup",
        "displayOrder": 2,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/901bc578-0a28-4c7c-6f22-3099354dfd00/public",
        "cuisineId": "667a5569e66cb253a3e2b7bb",
        "cuisineName": "Contnental Food",
        "prepArea": "Kitchen",
        "price": 2,
        "taxId": "66ba081ea42ec265357d8a11",
        "taxName": "Zero Tax",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b98223db437c8f19b9690a",
        "createdBy": "",
        "createdAt": "2024-08-12T09:01:47.273+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:34:05.775+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Spaghetti Carbonara",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Pasta",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "53027a21-74a0-4207-b2c6-f6a80842ead1",
        "description": "Eat Delicious Spaghetti Carbonara",
        "displayOrder": 2,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/fa49d448-5850-49ea-98b0-5e8f93fc3800/public",
        "cuisineId": "666ae28e7f2bbcfc6efb0d14",
        "cuisineName": "Chinese",
        "prepArea": "Kitchen",
        "price": 5,
        "taxId": "66a37e30383ff82c656960b1",
        "taxName": "GST",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Onion",
                "price": 0
            },
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Cheese slice",
                "price": 0
            },
            {
                "name": "Garlic",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": false,
        "hasPromotionalBanner": false,
        "id": "66b98291db437c8f19b9690b",
        "createdBy": "",
        "createdAt": "2024-08-12T09:03:37.33+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:34:42.312+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Grilled Salmon",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Seafood",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "d7553341-677f-4a14-a827-b984e252d889",
        "description": "Eat Delicious Grilled Salmon",
        "displayOrder": 2,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/c732ec61-0f95-4c65-4f15-b94e22785b00/public",
        "cuisineId": "667a5569e66cb253a3e2b7bb",
        "cuisineName": "Contnental Food",
        "prepArea": "Kitchen",
        "price": 3,
        "taxId": "66ba081ea42ec265357d8a11",
        "taxName": "Zero Tax",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Potato",
                "price": 0
            },
            {
                "name": "Cabbage",
                "price": 0
            },
            {
                "name": "Cheese slice",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b983a8db437c8f19b9690c",
        "createdBy": "",
        "createdAt": "2024-08-12T09:08:16.066+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:35:04.692+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Penne Arrabbiata",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Pasta",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "53027a21-74a0-4207-b2c6-f6a80842ead1",
        "description": "Eat Penne Arrabbiata",
        "displayOrder": 2,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/766b3f27-8efd-4644-83e8-c635e9c8cb00/public",
        "cuisineId": "666ae28e7f2bbcfc6efb0d14",
        "cuisineName": "Chinese",
        "prepArea": "Kitchen",
        "price": 4,
        "taxId": "66a37e1a383ff82c656960b0",
        "taxName": "Service Tax",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b9840edb437c8f19b9690d",
        "createdBy": "",
        "createdAt": "2024-08-12T09:09:58.112+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:35:21.568+05:30",
        "isActive": true
    },
    {
        "foodType": "independent-food-item",
        "foodName": "Pasta Primavera",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Pasta",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "53027a21-74a0-4207-b2c6-f6a80842ead1",
        "description": "Eat Delicious Pasta Primavera ",
        "displayOrder": 2,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/463ea6de-2d10-4ad3-0c4c-905846e4b800/public",
        "cuisineId": "667a5569e66cb253a3e2b7bb",
        "cuisineName": "Contnental Food",
        "prepArea": "Kitchen",
        "price": 6,
        "taxId": "66a37e1a383ff82c656960b0",
        "taxName": "Service Tax",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            },
            {
                "name": "Cabbage",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": false,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b98582db437c8f19b9690e",
        "createdBy": "",
        "createdAt": "2024-08-12T09:16:10.74+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:35:50.936+05:30",
        "isActive": true
    },
    {
        "foodType": "combo",
        "foodName": "Comfort Classic",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Desserts",
        "subCategory": "Ice Cream",
        "categoryId": "66b97e94db437c8f19b96905",
        "subCategoryId": "b1caa10b-1595-480d-89cd-8ab9c884e7e2",
        "description": "",
        "displayOrder": 1,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/830531b4-b91d-483b-4802-02645368c600/public",
        "cuisineId": "",
        "cuisineName": "",
        "prepArea": "",
        "price": 3,
        "taxId": "66a37e30383ff82c656960b1",
        "taxName": "GST",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [
            {
                "id": "",
                "groupName": "Comfort Classics",
                "foodItems": [
                    {
                        "id": "66b98223db437c8f19b9690a",
                        "foodName": "Tomato Soup"
                    },
                    {
                        "id": "66b980fedb437c8f19b96909",
                        "foodName": "Chocolate Muffin"
                    }
                ]
            },
            {
                "id": "",
                "groupName": "Main Course",
                "foodItems": [
                    {
                        "id": "66b98582db437c8f19b9690e",
                        "foodName": "Pasta Primavera"
                    },
                    {
                        "id": "66b983a8db437c8f19b9690c",
                        "foodName": "Grilled Salmon"
                    }
                ]
            }
        ],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b9882edb437c8f19b9690f",
        "createdBy": "",
        "createdAt": "2024-08-12T09:27:34.806+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:36:43.221+05:30",
        "isActive": true
    },
    {
        "foodType": "combo",
        "foodName": "Gourmet Feast",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Seafood",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "d7553341-677f-4a14-a827-b984e252d889",
        "description": "",
        "displayOrder": 1,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/519709d3-5f45-4b68-95bf-73ea51ad6a00/public",
        "cuisineId": "",
        "cuisineName": "",
        "prepArea": "",
        "price": 3,
        "taxId": "66ba081ea42ec265357d8a11",
        "taxName": "Zero Tax",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [
            {
                "id": "",
                "groupName": "Gourmet Feast",
                "foodItems": [
                    {
                        "id": "66b983a8db437c8f19b9690c",
                        "foodName": "Grilled Salmon"
                    },
                    {
                        "id": "66b98291db437c8f19b9690b",
                        "foodName": "Spaghetti Carbonara"
                    }
                ]
            },
            {
                "id": "",
                "groupName": "Dessert",
                "foodItems": [
                    {
                        "id": "66b980fedb437c8f19b96909",
                        "foodName": "Chocolate Muffin"
                    },
                    {
                        "id": "66b9a0acff201bcd7c96d451",
                        "foodName": " Tomato basil Bruschetta"
                    }
                ]
            }
        ],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b98838db437c8f19b96910",
        "createdBy": "",
        "createdAt": "2024-08-12T09:27:44.673+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:42:56.703+05:30",
        "isActive": true
    },
    {
        "foodType": "combo",
        "foodName": "Italian Delight",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Main Courses",
        "subCategory": "Pasta",
        "categoryId": "66b97ec3db437c8f19b96906",
        "subCategoryId": "53027a21-74a0-4207-b2c6-f6a80842ead1",
        "description": "",
        "displayOrder": 1,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/07980e01-fa1e-44a8-b504-4d836a1a9000/public",
        "cuisineId": "",
        "cuisineName": "",
        "prepArea": "",
        "price": 2,
        "taxId": "66a37e30383ff82c656960b1",
        "taxName": "GST",
        "parentModifierId": "",
        "modifierName": "",
        "modifierDescription": "",
        "baseIngredients": [],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [
            {
                "id": "",
                "groupName": "Italian Delight",
                "foodItems": [
                    {
                        "id": "66b98291db437c8f19b9690b",
                        "foodName": "Spaghetti Carbonara"
                    },
                    {
                        "id": "66b98582db437c8f19b9690e",
                        "foodName": "Pasta Primavera"
                    },
                    {
                        "id": "66b9840edb437c8f19b9690d",
                        "foodName": "Penne Arrabbiata"
                    }
                ]
            }
        ],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": true,
        "hasPromotionalBanner": false,
        "id": "66b9894adb437c8f19b96911",
        "createdBy": "",
        "createdAt": "2024-08-12T09:32:18.66+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T18:43:19.161+05:30",
        "isActive": true
    },
    {
        "foodType": "modifier",
        "foodName": "Reprehenderit incidu",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Starters",
        "subCategory": "Spring Rolls",
        "categoryId": "66b97e6ddb437c8f19b96904",
        "subCategoryId": "29cc3b41-6367-4be9-b5f6-a188bfcee0ed",
        "description": "Cum impedit quo ull",
        "displayOrder": 59,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/02a471e8-4276-449c-c909-91a21f81ef00/public",
        "cuisineId": "666ae28e7f2bbcfc6efb0d14",
        "cuisineName": "Chinese",
        "prepArea": "Kitchen",
        "price": 11,
        "taxId": "66a33e90c941414adcaa888a",
        "taxName": "Obcaecati minus earu",
        "parentModifierId": "47290144-edcc-475f-b689-c5b9462211f1",
        "modifierName": "Possimus aliqua Es",
        "modifierDescription": "Cumque eligendi magn",
        "baseIngredients": [
            {
                "name": "Onion",
                "price": 0
            },
            {
                "name": "Potato",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": false,
        "hasPromotionalBanner": false,
        "id": "66b99e04ff201bcd7c96d450",
        "createdBy": "",
        "createdAt": "2024-08-12T11:00:44.701+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T12:35:32.359+05:30",
        "isActive": true
    },
    {
        "foodType": "modifier",
        "foodName": " Bruschetta",
        "locationId": "6683abe7be7ea3779acfdfd1",
        "category": "Starters",
        "subCategory": "Soups",
        "categoryId": "66b97e6ddb437c8f19b96904",
        "subCategoryId": "a4b9bf4a-0933-4683-8111-1df44f82da7a",
        "description": "Eat  Bruschetta",
        "displayOrder": 1,
        "imageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/f1b622ab-35b8-49f7-d56d-23283bf20800/public",
        "cuisineId": "666ae28e7f2bbcfc6efb0d14",
        "cuisineName": "Chinese",
        "prepArea": "Kitchen",
        "price": 3,
        "taxId": "66a3778afb18afc7384b63c7",
        "taxName": "test 3",
        "parentModifierId": "eb4226ad-6982-4513-a68a-277f3936ac40",
        "modifierName": " Tomato basil Bruschetta",
        "modifierDescription": "Yummy Tomato basil Bruschetta",
        "baseIngredients": [
            {
                "name": "Tomato",
                "price": 0
            },
            {
                "name": "Onion",
                "price": 0
            }
        ],
        "sizes": [],
        "pizzaCrusts": [],
        "pizzaSauces": [],
        "defaultToppings": [],
        "customToppings": [],
        "removableBaseIngredients": [],
        "substitutes": [],
        "isCustmizationAllowed": false,
        "isSwapDefaultToppingsAllowed": false,
        "isAddOnsAllowed": true,
        "isVisible": true,
        "foodComboGroups": [],
        "promotionalBannerImageUrl": "",
        "isChefRecommended": false,
        "hasPromotionalBanner": false,
        "id": "66b9a0acff201bcd7c96d451",
        "createdBy": "",
        "createdAt": "2024-08-12T11:12:04.863+05:30",
        "updatedBy": "",
        "updatedAt": "2024-08-12T11:12:04.863+05:30",
        "isActive": true
    }
]
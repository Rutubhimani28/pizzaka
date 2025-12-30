import React, { useRef, useState, useEffect, useContext } from 'react';
import { View, Image, StyleSheet, Dimensions, FlatList, Animated, Platform } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';
import Swiper from 'react-native-swiper';
import { Card } from "react-native-elements";
import { Text } from 'react-native';
import ActionBtn from './ActionBtn';
import axios from 'axios';
import { constant } from '../../constant';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCartData } from '../../redux/slice/CartSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';


const { width } = Dimensions.get('window');

// Duplicate the data for infinite scrolling

const Slider = (props) => {
    // const { data } = props
    const { isWeb, variable, setAddToCart } = useContext(AuthContext);
    const flatListRef = useRef();
    const dispatch = useDispatch()
    const dummyData = [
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
            "taxes": [
                "66ba081ea42ec265357d8a11"
            ],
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
            "taxes": [
                "66ba081ea42ec265357d8a11"
            ],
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
            "promotionalBannerImageUrl": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/4e2ff45c-7e62-4a12-f88b-0b45505bd300/public",
            "isChefRecommended": true,
            "hasPromotionalBanner": true,
            "id": "66b983a8db437c8f19b9690c",
            "createdBy": "",
            "createdAt": "2024-08-12T09:08:16.066+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-12T19:16:40.255+05:30",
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
            "taxes": [
                "66a37e1a383ff82c656960b0"
            ],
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
            "taxes": [
                "66a37e1a383ff82c656960b0"
            ],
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
            "taxes": [
                "66a37e30383ff82c656960b1"
            ],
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
            "taxes": [
                "66ba081ea42ec265357d8a11"
            ],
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
            "taxes": [
                "66a37e30383ff82c656960b1"
            ],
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
        }
    ]
    const navigation = useNavigation();

    const [data, setData] = useState([...props?.data]);
    const [showCount, setShowCount] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(data.length);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const cartData = useSelector((state) => state?.cartDetails?.data?.data)
    const [count, setCount] = useState(1);
    const [foodQty, setFoodQty] = useState({});


    const dataWithLoop = [...data, ...data, ...data];

    useEffect(() => {

        const interval = setInterval(() => {
            if (Platform.OS === "web") {
                let newIndex = currentIndex + 1;
                setCurrentIndex(newIndex);

                flatListRef.current.scrollToOffset({ animated: true, offset: newIndex * (width / 5) });

                if (newIndex === dataWithLoop.length - data.length) {
                    setTimeout(() => {
                        flatListRef.current.scrollToOffset({ animated: false, offset: data.length * (width / 5) });
                        setCurrentIndex(data.length);
                    }, 1000); // Match the duration of the scroll animation
                }
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    // const AddtoCart = async (item) => {

    //     let payload = {
    //         "isCustomized": true,
    //         "isActive": true,
    //         "foodMenuId": item?.id,
    //         "foodName": item?.foodName,
    //         "FoodImageUrl": item?.imageUrl,
    //         "Description": item?.description,
    //         "locationId": item?.locationId,
    //         "categoryId": item?.categoryId,
    //         "subCategoryId": item?.subCategoryId,
    //         "price": item?.price,
    //         "quantity": 0,
    //         "selectedSize": {
    //             "name": "",
    //             "price": 0
    //         },
    //         "selectedPizzaCrusts": {
    //             "name": "",
    //             "price": 0
    //         },
    //         "selectedPizzaSauces": {
    //             "name": "",
    //             "price": 0
    //         },
    //         "selectedDefaultToppings": [
    //             {
    //                 "id": "",
    //                 "name": "",
    //                 "price": 0
    //             }
    //         ],
    //         "selectedCustomToppings": [
    //             {
    //                 "id": "",
    //                 "name": "",
    //                 "price": 0
    //             }
    //         ],
    //         "selectedRemovableBaseIngredients": [
    //             {
    //                 "id": "",
    //                 "name": "",
    //                 "price": 0
    //             }
    //         ],
    //         "selectedSubstitutes": [
    //             {
    //                 "baseIngredientName": "",
    //                 "substituteItems": {
    //                     "substituteName": "",
    //                     "price": 0,
    //                     "substituteItemId": ""
    //                 }
    //             }
    //         ],
    //         "specialInstructions": "",
    //         "UserId": ""
    //     }
    //     try {
    //         const response = await axios.post(`${constant?.baseUrl}/FoodCart/add-cart-item?cartId=66d078e3be1f286ad40b2189`, payload);

    //     } catch (error) {
    //         console.log(error);
    //     }
    // }
    useEffect(() => {
        setData(props?.data)
        // setData(dummyData)
    }, [props?.data])

    const getCartItem = async (cartId) => {
        const getCartId = await AsyncStorage.getItem("cartId")

        try {
            const response = await axios.get(
                `${constant?.baseUrl}/FoodCart/view-cart?cartId=${getCartId}`);
            if (response.status === 200) {
                setAddToCart(response)
            }


        } catch (error) {

        }
    }
    const onAddToCart = async (qty, item) => {



        // const removeItem = foodmenu?.removableBaseIngredients?.filter((item, i) => removableItems[i] === false)

        // const selectedSubstituteItem = foodmenu?.substitutes?.map((substitute, i) => ({
        //     ...substitute,
        //     substituteItems: substitute?.substituteItems?.find((item, index) => Boolean(selectedSubstitute?.[i]?.selectedItem?.includes(item?.substituteName))) ?? {}
        // }))
        // const customTopping = foodmenu?.customToppings?.map((item, i) => ({
        //     imageUrl: item?.imageUrl,
        //     name: item?.name,
        //     price: item?.price,
        //     Id: item?.toppingId
        // }))

        // const defaultTopping = foodmenu?.defaultToppings?.map((item, i) => ({
        //     Id: item?.toppingId,
        //     name: item?.name,
        //     price: item?.price * (defultCount?.[i] || 0)
        // }))
        // const crustPrice = foodmenu?.pizzaCrusts.find((item) => item.name === selectedCrust)
        // const saucesPrice = foodmenu?.pizzaSauces.find((item) => item.name === selectedSauce)


        let payload = {
            "isCustomized": false,
            "isActive": true,
            "FoodImageUrl": item?.imageUrl,
            "Description": item?.description,
            "foodMenuId": item?.id,
            "foodName": item?.foodName,
            "locationId": item?.locationId,
            "categoryId": item?.categoryId,
            "subCategoryId": item?.subCategoryId,
            "price": item?.foodType === "customized-pizza" ? getTotal() : item?.price,
            "quantity": qty,
            "selectedSize": {},
            "selectedPizzaCrusts": {},
            "selectedPizzaSauces": {},
            "selectedDefaultToppings": [
                {
                    "id": "",
                    "name": "",
                    "price": 0
                }
            ],
            "selectedCustomToppings": [
                {
                    "id": "",
                    "name": "",
                    "price": 0
                }
            ],
            "selectedRemovableBaseIngredients": [
                {
                    "id": "",
                    "name": "",
                    "price": 0
                }
            ],
            "selectedSubstitutes": [
                {
                    "baseIngredientName": "",
                    "substituteItems": {
                        "substituteName": "",
                        "price": 0,
                        "substituteItemId": ""
                    }
                }
            ],
            "selectedAddOns": [],
            "specialInstructions": " ",
            "UserId": ""
        }
        // payload.removableItems = foodmenu?.removableBaseIngredients?.filter((item, i) => removableItems[i] === false)
        // payload.removableItems = foodmenu?.baseIngredients?.filter((item, i) => removableBaseItems[i] === false)

        try {
            const response = await axios.post(`${constant?.baseUrl}/FoodCart/add-cart-item?cartId=66d84dcf204ab3cf346d6101`, payload);
            const cartId = response?.data?.cartId
            await AsyncStorage.setItem("cartId", cartId)
            // getCartItem(cartId)
            dispatch(fetchCartData())


        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    }

    const getTotal = () => {
        let total = 0;
        const totalAddOns = selectedAddOns.reduce((total, addOn) => {
            return total + addOn.price * addOn.quantity;
        }, 0);

        const totalSubStituteItemPrice = foodmenu?.substitutes?.reduce((total, substitute, i) => {
            const selectedItem = substitute?.substituteItems?.find((item) =>
                Boolean(selectedSubstitute?.[i]?.selectedItem?.includes(item?.substituteName))
            ) || {};

            return total + (selectedItem.price || 0);
        }, 0);

        const selectedSubstitutePrice = selectedSubstitute?.substituteItems?.reduce((sum, item) => {
            return sum + item?.price;
        }, 0) || 0;
        const crustPrice = foodmenu?.pizzaCrusts?.find((item) => item?.name === selectedCrust)
        const saucesPrice = foodmenu?.pizzaSauces?.find((item) => item?.name === selectedSauce)

        const totalCustomData = selectedCustomItems.reduce((total, item) => total + item.price, 0);

        const totalDefaultData = foodmenu?.defaultToppings?.reduce((defaultDataPrice, item, i) => {
            return defaultDataPrice + (item?.price || 0) * (count?.[i] || 0);
        }, 0);

        total =
            // totalAddOns
            // +
            foodmenu?.price
            + selectedSize?.price
            + totalCustomData
            + totalDefaultData
            + Number(crustPrice?.price || 0)
            + Number(saucesPrice?.price || 0)
            + selectedSubstitutePrice
            + totalSubStituteItemPrice
        return Number(total)?.toFixed(2);
    }
    // const incrementCount = (qty) => {

    //     setCount(count + qty);
    //     onAddToCart(qty + 1);
    // };

    // const decrementCount = (qty) => {
    //     setCount(qty - 1);
    //     removeCartItem()
    //     getFoodMenu()
    // };


    const getQuantity = () => {
        const updatedQuantities = {}; // Object to store quantities for each item
        cartData?.items?.forEach((viewData) => {
            updatedQuantities[viewData.foodMenuId] = viewData.quantity; // Store quantity for the corresponding foodMenuId
        });
        setFoodQty(updatedQuantities); // Update state with all quantities
    };

    useEffect(() => {
        getQuantity();
    }, [cartData]);

    const incrementCount = (itemId, currentQty, item) => {
        const newQty = (currentQty || 1) + 1;
        setFoodQty((prevQty) => ({ ...prevQty, [itemId]: newQty }));
        onAddToCart(newQty, item);
    };

    // Decrement function
    const decrementCount = (itemId, currentQty, item) => {
        const newQty = (currentQty > 1) ? currentQty - 1 : 0;
        setFoodQty((prevQty) => ({ ...prevQty, [itemId]: newQty }));
        if (newQty === 0) {
            removeCartItem(itemId);
        } else {
            onAddToCart(newQty, item);
        }
    };


    const styles = StyleSheet.create({
        container: {
            // height: isWeb ? 300 : 130,
            width: '100%',
        },
        slide: {
            justifyContent: 'center',
            alignItems: 'center',
            width: isWeb ? width / 5 : width,
            margin: 0,
        },
        image: {
            width: '100%',
            height: isWeb ? 300 : 150,
            resizeMode: "stretch"
        },
        card: {
            paddingVertical: 15,
            paddingHorizontal: 10,
            flexDirection: "column",
            justifyContent: "center",
            // marginHorizontal: isWeb ? 5 : "",
            // alignItems: "center",
            borderRadius: 15,
            width: isWeb ? 210 : 300,
            // shadowColor: variable.color.black,
            // shadowOffset: { width: 1, height: 4 },
            // shadowOpacity: 0.23,
            // shadowRadius: 6,
            // elevation: 4,
            // zIndex: -1,
            height: isWeb ? 270 : 360,
            maxHeight: isWeb ? 350 : "",
        },
        menuImage: {
            width: isWeb ? 140 : 200,
            height: isWeb ? 120 : 200,
            // borderRadius: 100,
            marginTop: 15,
            justifyContent: "center",
            alignItems: "center",
            resizeMode: "stretch"
        },
        restroHeading: {
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 10,
            height: 75
        },

        menuName: {
            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
            fontWeight: "bold",
            marginBottom: 10,
            // fontFamily: `"Frank Ruhl Libre", serif`,
        },
        menuDesc: {
            fontSize: variable.font.font14,
            fontWeight: "bold",
            justifyContent: "center",
            textAlign: "center",
            // fontFamily: `"Frank Ruhl Libre", serif`,
        },
        restaurantTime: {
            fontSize: variable.font14,
            color: variable.color.black,
        },
        cardFooter: {
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center"
        },
        orderType: {
            backgroundColor: variable.color.lightYellow,
            paddingVertical: 5,
            paddingHorizontal: 20,
            borderRadius: 5,
            fontWeight: "semibold"
        },
        webWrapper: {
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-around",
            color: variable.color.white,
            alignItems: "flex-start",
            margin: 4,
            zIndex: -1,
        },
        showMoreText: {
            color: "blue",
            textDecorationLine: "underline",
            marginLeft: 20,
        },
        // scene: {
        //     flex: 1,
        //     alignItems: 'center',
        //     justifyContent: 'center',
        // },
        dot: {
            width: 5,
            height: 5,
        },
        activeDot: {
            width: 5,
            height: 5,
        },
    });

    const appStyles = StyleSheet.create({
        wrapper: {
            height: isWeb ? 500 : "100%",
        },
        // slide: {
        //     flex: 1,
        //     justifyContent: 'center',
        //     alignItems: 'center',
        //     backgroundColor: variable.color.white,
        // },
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
            marginVertical: 20,
            width: 5,
            height: 5,
            backgroundColor: variable.color.gray
        },
        activeDot: {
            width: 10,
            height: 10,
            marginVertical: 20,
            borderRadius: 100,
            backgroundColor: variable.color.red
        },

    });

    return (
        <>
            {Platform.OS === "web" ? (
                <View style={styles.container}>
                    <FlatList
                        ref={flatListRef}
                        data={dataWithLoop}
                        key={dataWithLoop}
                        keyExtractor={(item, index) => index.toString()}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={true}
                        scrollEnabled={false}
                        initialScrollIndex={data.length}
                        getItemLayout={(data, index) => ({ length: (width / 5), offset: (width / 5) * index, index })}
                        renderItem={({ item, i }) => (
                            <View style={styles.slide} key={i}>
                                <View style={styles.webWrapper}>
                                    <Card containerStyle={styles.card}>
                                        <View style={{ justifyContent: "center", alignItems: "center" }}>
                                            <Image
                                                source={{ uri: item?.imageUrl }}
                                                style={styles.menuImage}
                                            />
                                        </View>
                                        <View style={styles.restroHeading}>
                                            <Text style={styles.menuName}>{item?.foodName}</Text>
                                            {/* <Text style={styles.menuDesc}>{item.description}</Text> */}
                                            <View
                                                style={[{
                                                    cursor: "pointer",
                                                    borderRadius: "4px",
                                                    marginBottom: "5px",
                                                    position: "relative",
                                                }, styles.menuDesc]}
                                            // onMouseEnter={() => setHoveredIndex(index)}
                                            // onMouseLeave={() => setHoveredIndex(null)}
                                            >
                                                <Text>
                                                    {item?.description.length > 20
                                                        ? `${item?.description.slice(0, 20)}...`
                                                        : item?.description}
                                                </Text>
                                            </View>
                                            {/* {hoveredIndex === index && (
                                                <View
                                                    key={i}
                                                    style={{
                                                        padding: "10px",
                                                        backgroundColor: variable.color.white,
                                                        position: "absolute",
                                                        top: -35,
                                                        left: 40,
                                                        color: variable.color.tooltipbg,
                                                        borderRadius: "4px",
                                                        wordWrap: "break-word",
                                                        maxWidth: "400px",
                                                        zIndex: 10,
                                                        boxShadow: "0px 1px 8px 0px black",
                                                    }}
                                                >
                                                    {item?.description}
                                                </View>
                                            )} */}
                                        </View>
                                        {/* <View style={styles.cardFooter}>
                                            <Text >${item?.price}</Text>

                                            {item?.isCustmizationAllowed === true ?
                                                <ActionBtn
                                                    label="Customize"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => {

                                                        navigation.navigate('customize-item', { Id: item?.id, data: item, type: "Customize" })
                                                    }}
                                                />
                                                :
                                                <ActionBtn
                                                    label="Add"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => AddtoCart(item)}
                                                />
                                            }
                                           
                                        </View> */}
                                        <View style={styles.cardFooter}>
                                            {
                                                item?.foodType !== "build-your-own-pizza" &&
                                                <Text>${item.price}</Text>
                                            }
                                            {/* item?.isCustmizationAllowed === true ? */}
                                            {item?.foodType === "build-your-own-pizza" ?
                                                <ActionBtn
                                                    label="Build your own pizza"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => {
                                                        // onAddToCart()
                                                        navigation.navigate('customize-item', { Id: item?.id, data: item, type: "build-your-own-pizza" })
                                                        // navigation.navigate('customize-item', { Id: item?.id, data: item })
                                                    }}
                                                />
                                                :
                                                (item?.foodType === "modifier" && isModify === undefined) ?
                                                    <ActionBtn
                                                        label="Customize"
                                                        btnColor={variable.color.lightYellow}
                                                        color={variable.color.red}
                                                        onPress={() => {
                                                            setModify(item)
                                                        }}
                                                    />
                                                    :
                                                    item?.isCustmizationAllowed === true ?
                                                        <ActionBtn
                                                            label="Customize"
                                                            btnColor={variable.color.lightYellow}
                                                            color={variable.color.red}
                                                            onPress={() => {
                                                                navigation.navigate('customize-item', { Id: item?.id, data: item, type: "Customize" })
                                                            }}
                                                        />
                                                        :
                                                        <>
                                                            {
                                                                !showCount?.includes(item?.id) && !foodQty[item?.id] &&
                                                                <ActionBtn
                                                                    label="Add"
                                                                    btnColor={variable.color.lightYellow}
                                                                    color={variable.color.red}
                                                                    onPress={() => {
                                                                        setShowCount((pre) => [...pre, item?.id])
                                                                        onAddToCart(1, item)
                                                                    }}
                                                                />
                                                            }
                                                            {(showCount?.includes(item?.id) || foodQty[item?.id]) && (
                                                                <>
                                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                                        <ActionBtn
                                                                            label="-"
                                                                            size="sm"
                                                                            btnColor={variable.color.lightYellow}
                                                                            color={variable.color.red}
                                                                            // onPress={() => decrementCount(item?.qty)}
                                                                            onPress={() => decrementCount(item?.id, foodQty[item?.id], item)}
                                                                        />
                                                                        <Text style={{ marginHorizontal: 8, color: variable.color.red }}>
                                                                            {foodQty[item?.id] || 1}
                                                                        </Text>
                                                                        <ActionBtn
                                                                            label="+"
                                                                            size="sm"
                                                                            btnColor={variable.color.lightYellow}
                                                                            color={variable.color.red}
                                                                            // onPress={() => incrementCount(item?.qty)}
                                                                            onPress={() => incrementCount(item?.id, foodQty[item?.id], item)}

                                                                        />
                                                                    </View>
                                                                </>
                                                            )}
                                                        </>
                                            }
                                        </View>
                                    </Card>
                                </View>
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
                    autoplayTimeout={2}
                    dotStyle={appStyles.dot}
                    activeDotStyle={appStyles.activeDot}
                    smoothTransition={true}
                >
                    {data.map((item, i) => (
                        <View style={styles.slide} key={i}>
                            <View style={styles.webWrapper}>
                                <Card containerStyle={styles.card}>
                                    <View style={{ justifyContent: "center", alignItems: "center" }}>
                                        <Image
                                            source={{ uri: item?.imageUrl }}
                                            style={styles.menuImage}
                                        />
                                    </View>
                                    <View style={styles.restroHeading}>
                                        <Text style={styles.menuName}>{item?.foodName}</Text>
                                        {/* <Text style={styles.menuDesc}>{item.description}</Text> */}
                                        <View
                                            style={[{
                                                cursor: "pointer",
                                                borderRadius: 4,
                                                marginBottom: 5,
                                                position: "relative",
                                            }, styles.menuDesc]}
                                        // onMouseEnter={() => setHoveredIndex(index)}
                                        // onMouseLeave={() => setHoveredIndex(null)}
                                        >
                                            <Text>
                                                {item?.description.length > 20
                                                    ? `${item?.description.slice(0, 20)}...`
                                                    : item?.description}
                                            </Text>
                                        </View>
                                        {/* {hoveredIndex === index && (
                                                <View
                                                    key={i}
                                                    style={{
                                                        padding: "10px",
                                                        backgroundColor: variable.color.white,
                                                        position: "absolute",
                                                        top: -35,
                                                        left: 40,
                                                        color: variable.color.tooltipbg,
                                                        borderRadius: "4px",
                                                        wordWrap: "break-word",
                                                        maxWidth: "400px",
                                                        zIndex: 10,
                                                        boxShadow: "0px 1px 8px 0px black",
                                                    }}
                                                >
                                                    {item?.description}
                                                </View>
                                            )} */}
                                    </View>
                                    {/* <View style={styles.cardFooter}>
                                            <Text >${item?.price}</Text>

                                            {item?.isCustmizationAllowed === true ?
                                                <ActionBtn
                                                    label="Customize"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => {

                                                        navigation.navigate('customize-item', { Id: item?.id, data: item, type: "Customize" })
                                                    }}
                                                />
                                                :
                                                <ActionBtn
                                                    label="Add"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => AddtoCart(item)}
                                                />
                                            }
                                           
                                        </View> */}
                                    <View style={styles.cardFooter}>
                                        {
                                            item?.foodType !== "build-your-own-pizza" &&
                                            <Text>${item.price}</Text>
                                        }
                                        {/* item?.isCustmizationAllowed === true ? */}
                                        {item?.foodType === "build-your-own-pizza" ?
                                            <ActionBtn
                                                label="Build your own pizza"
                                                btnColor={variable.color.lightYellow}
                                                color={variable.color.red}
                                                onPress={() => {
                                                    // onAddToCart()
                                                    navigation.navigate('customize-item', { Id: item?.id, data: item, type: "build-your-own-pizza" })
                                                    // navigation.navigate('customize-item', { Id: item?.id, data: item })
                                                }}
                                            />
                                            :
                                            (item?.foodType === "modifier" && isModify === undefined) ?
                                                <ActionBtn
                                                    label="Customize"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => {
                                                        setModify(item)
                                                    }}
                                                />
                                                :
                                                item?.isCustmizationAllowed === true ?
                                                    <ActionBtn
                                                        label="Customize"
                                                        btnColor={variable.color.lightYellow}
                                                        color={variable.color.red}
                                                        onPress={() => {
                                                            navigation.navigate('customize-item', { Id: item?.id, data: item, type: "Customize" })
                                                        }}
                                                    />
                                                    :
                                                    <>
                                                        {
                                                            !showCount?.includes(item?.id) && !foodQty[item?.id] &&
                                                            <ActionBtn
                                                                label="Add"
                                                                btnColor={variable.color.lightYellow}
                                                                color={variable.color.red}
                                                                onPress={() => {
                                                                    setShowCount((pre) => [...pre, item?.id])
                                                                    onAddToCart(1, item)
                                                                }}
                                                            />
                                                        }
                                                        {(showCount?.includes(item?.id) || foodQty[item?.id]) && (
                                                            <>
                                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                                    <ActionBtn
                                                                        label="-"
                                                                        size="sm"
                                                                        btnColor={variable.color.lightYellow}
                                                                        color={variable.color.red}
                                                                        // onPress={() => decrementCount(item?.qty)}
                                                                        onPress={() => decrementCount(item?.id, foodQty[item?.id], item)}
                                                                    />
                                                                    <Text style={{ marginHorizontal: 8, color: variable.color.red }}>
                                                                        {foodQty[item?.id] || 1}
                                                                    </Text>
                                                                    <ActionBtn
                                                                        label="+"
                                                                        size="sm"
                                                                        btnColor={variable.color.lightYellow}
                                                                        color={variable.color.red}
                                                                        // onPress={() => incrementCount(item?.qty)}
                                                                        onPress={() => incrementCount(item?.id, foodQty[item?.id], item)}

                                                                    />
                                                                </View>
                                                            </>
                                                        )}
                                                    </>
                                        }
                                    </View>
                                </Card>
                            </View>
                        </View>
                    ))}
                </Swiper>
            )}
        </>
    );
};

export default Slider;
// <View style={appStyles.slide} key={index}>
//     <Card containerStyle={styles.card}>
//         <View style={{ justifyContent: "center", alignItems: "center" }}>
//             <Image
//                 source={{ uri: item?.imageUrl }}
//                 style={styles.menuImage}
//             />
//         </View>
//         <View style={styles.restroHeading}>
//             <Text style={styles.menuName}>{item?.foodName}</Text>
//             <View
//                 style={[{
//                     cursor: "pointer",
//                     // borderRadius: "4px",
//                     marginBottom: "5px",
//                     position: "relative",
//                 }, styles.menuDesc]}
//             >
//                 <Text style={{ textAlign: "center" }}>
//                     {item?.description.length > 20
//                         ? `${item?.description.slice(0, 50)}...`
//                         : item?.description}
//                 </Text>
//             </View>

//         </View>
//         <View style={styles.cardFooter}>
//             <Text >${item?.price}</Text>
//             {item?.isAddOnsAllowed === true &&
//                 <ActionBtn
//                     label="Add"
//                     btnColor={variable.color.lightYellow}
//                     color={variable.color.red}
//                 // onPress={() => AddtoCart(item)}
//                 />
//             }
//             {item?.isCustmizationAllowed === true &&
//                 <ActionBtn
//                     label="Customize"
//                     btnColor={variable.color.lightYellow}
//                     color={variable.color.red}
//                 // onPress={() => {
//                 //     navigation.navigate('customize-item', { Id: item?.id, data: item, type: "Customize" })
//                 // }}
//                 />
//             }
//             {/* <Text style={styles.orderType}>{item.orderType}</Text> */}

//         </View>
//     </Card>
// </View>


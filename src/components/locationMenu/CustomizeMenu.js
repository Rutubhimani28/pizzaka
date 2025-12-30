import React, { useContext, useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Button, StyleSheet, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import { constant } from '../../constant';
import { AuthContext } from '../../context/AuthProvider';
import Footer from '../footer/footer';
import LocationHeader from './LocationHeader';
import { Card } from 'react-native-elements';
import ActionBtn from '../commonComponents/ActionBtn';
import BuildYourOwnPizza from './BuildYourOwnPizza'
import CustomizePizza from './Customizepizza'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchCartData } from '../../redux/slice/CartSlice';
import { useDispatch } from 'react-redux';

const CustomizeMenu = (props) => {
    const { Id } = props
    const dispatch = useDispatch()
    const { isWeb, variable, setHomeScreenScrollEnabled, homeScreenScrollEnabled, addToCart, setAddToCart } = useContext(AuthContext);
    const [foodmenu, setFoodmenu] = useState([])
    const [selectedSize, setSelectedSize] = useState(foodmenu?.sizes?.[0] || {});
    const [selectedSizesCustom, setSelectedSizesCustom] = useState("Large");
    // const [countCustom, setCountCustom] = useState(Array(customTopping.length).fill(0));
    const [addonsData, setAddonsData] = useState([])
    const [count, setCount] = useState(Array(addonsData.length).fill(0));
    const [selectedSubstitute, setSelectedSubstitute] = useState([]);
    const [defultCount, setDefultCount] = useState(Array(foodmenu?.defaultToppings?.length).fill(0));
    const [selectedSauce, setSelectedSauce] = useState(null);
    const [selectedCrust, setSelectedCrust] = useState(null);
    const [removableItems, setRemovableItems] = useState([]);
    const [removableBaseItems, setRemovableBaseItems] = useState(foodmenu?.baseIngredients?.map(() => true));
    const [selectedDefaultIndex, setSelectedDefaultIndex] = useState(null);
    const [selectedCustomItems, setSelectedCustomItems] = useState([]);


    // const incrementCount = (index) => {
    //     const newCount = [...count];
    //     newCount[index] += 1;
    //     setCount(newCount);
    // };

    // const decrementCount = (index) => {
    //     const newCount = [...count];
    //     newCount[index] = newCount[index] > 0 ? newCount[index] - 1 : 0;
    //     setCount(newCount);
    // };

    const [selectedAddOns, setSelectedAddOns] = useState([]);

    const incrementCount = (index) => {
        const addon = addonsData[index];
        setSelectedAddOns((prevAddOns) => {
            const existingAddOn = prevAddOns.find((item) => item.id === addon.id);

            if (existingAddOn) {
                return prevAddOns.map((item) =>
                    item.id === addon.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [
                    ...prevAddOns,
                    {
                        id: addon.id,
                        name: addon.foodName,
                        price: addon.price,
                        quantity: 1,
                    },
                ];
            }
        });
    };

    const decrementCount = (index) => {
        const addon = addonsData[index];
        setSelectedAddOns((prevAddOns) => {
            const existingAddOn = prevAddOns.find((item) => item.id === addon.id);

            if (existingAddOn) {
                if (existingAddOn.quantity > 1) {
                    return prevAddOns.map((item) =>
                        item.id === addon.id
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    );
                } else {
                    return prevAddOns.filter((item) => item.id !== addon.id);
                }
            } else {
                return prevAddOns;
            }
        });
    };


    const incrementCountCustom = (index) => {
        const newCount = [...countCustom];
        newCount[index] += 1;
        setCountCustom(newCount);
    };
    const decrementCountCustom = (index) => {
        const newCount = [...countCustom];
        newCount[index] = newCount[index] > 0 ? newCount[index] - 1 : 0;
        setCountCustom(newCount);
    };
    // const handleAddRemovebtn = (newSize, index) => {
    //     const updatedSizes = [...removableItems];
    //     updatedSizes[index] = newSize;
    //     setRemovableItems(updatedSizes);
    // };
    // const handleAddRemovebtn = (isAdd, index) => {
    //     const substitute = foodmenu.substitutes[index];

    //     if (isAdd) {
    //         setSelectedSubstitutes(prev => [
    //             ...prev,
    //             {
    //                 baseIngredientName: substitute.baseIngredientName,
    //                 substituteItems: substitute.substituteItems
    //             }
    //         ]);
    //     } else {
    //         setSelectedSubstitutes(prev => prev.filter((_, i) => i !== index));
    //     }
    // };
    const handleAddRemovebtn = (isAdd, index) => {
        const substitute = foodmenu.substitutes[index];

        if (isAdd) {
            setSelectedSubstitute({
                baseIngredientName: substitute.baseIngredientName,
                substituteItems: substitute.substituteItems
            });
        } else {
            setSelectedSubstitute(null);
        }
    };
    const handleSubsituteAddRemovebtn = (isAdd, type, index, subIndex) => {
        const substitute = foodmenu.substitutes[index];
        let selectedList = [...selectedSubstitute];
        if (isAdd) {
            selectedList[index] = { selectedItem: type === "substituteName" ? substitute?.substituteItems.map((item, i) => i === subIndex && item?.substituteName) : substitute?.baseIngredientName };
            setSelectedSubstitute(selectedList)
        } else {
            selectedList[index] = false
            setSelectedSubstitute(selectedList)
        }
    };

    const handleCoustomAddRemovebtn = (item) => {
        const isSelected = selectedCustomItems.some(selectedItem => selectedItem.name === item.name);

        if (isSelected) {
            setSelectedCustomItems(prevItems => prevItems.filter(selectedItem => selectedItem.name !== item.name));
        } else {
            setSelectedCustomItems(prevItems => [...prevItems, item]);
        }
    };
    const sortedByPrice = foodmenu?.sizes?.sort((a, b) => a.price - b.price);


    const handleBaseAddRemovebtn = (newSize, index) => {
        const updatedSizes = [...removableBaseItems];
        updatedSizes[index] = newSize;
        setRemovableBaseItems(updatedSizes);
    };
    const handleSizeSelectCustome = (newSize, index) => {
        const updatedSizes = [...selectedSizesCustom];
        updatedSizes[index] = newSize;
        setSelectedSizesCustom(updatedSizes);
    };

    const getAddonsItem = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${props?.route?.params?.data?.locationId}/addons`);
            if (response.status === 200) {
                setAddonsData(response?.data);
                setCount(Array(response?.data.length).fill(0))
            }

        } catch (error) {

        }
    }

    const getfoodMenuDetails = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/foodMenuDetails/location/${props?.route?.params?.data?.locationId}/foodmenu/${props?.route?.params?.data?.id ? props?.route?.params?.data?.id : props?.route?.params?.Id}`);
            if (response.status === 200) {
                // setSelectedSubstitute(responseData?.substitutes?.map((item) => ({
                setSelectedSubstitute(response?.data?.substitutes?.map((item) => ({
                    selectedItem: item?.baseIngredientName
                })))

                // setFoodmenu(responseData);
                setFoodmenu(response?.data);
                setSelectedSize(response?.data?.sizes?.[0])
                // setRemovableItems(response?.data?.removableBaseIngredients)
                setRemovableBaseItems(response?.data?.baseIngredients)
            }

        } catch (error) {
            console.log(error);

        }
    }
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

    useEffect(() => {
        getCartItem()
    }, [])

    const onAddToCart = async () => {


        const addonsItem = addonsData?.map((item, i) => ({
            name: item?.foodName,
            price: item?.price * (count?.[i] || 0)
        }))
        const removeItem = foodmenu?.removableBaseIngredients?.filter((item, i) => removableItems[i] === false)

        const selectedSubstituteItem = foodmenu?.substitutes?.map((substitute, i) => ({
            ...substitute,
            substituteItems: substitute?.substituteItems?.find((item, index) => Boolean(selectedSubstitute?.[i]?.selectedItem?.includes(item?.substituteName))) ?? {}
        }))
        const customTopping = foodmenu?.customToppings?.map((item, i) => ({
            imageUrl: item?.imageUrl,
            name: item?.name,
            price: item?.price,
            Id: item?.toppingId
        }))

        const defaultTopping = foodmenu?.defaultToppings?.map((item, i) => ({
            Id: item?.toppingId,
            name: item?.name,
            price: item?.price * (defultCount?.[i] || 0)
        }))
        const crustPrice = foodmenu?.pizzaCrusts.find((item) => item.name === selectedCrust)
        const saucesPrice = foodmenu?.pizzaSauces.find((item) => item.name === selectedSauce)

        const SelectedAddonsData = selectedAddOns?.map((item) => ({
            "id": item?.id,
            "name": item?.name,
            "price": item?.price,
            "quantity": item?.quantity
        }))

        let payload = {
            "isCustomized": true,
            "isActive": true,
            "FoodImageUrl": foodmenu?.imageUrl,
            "Description": foodmenu?.description,
            "foodMenuId": props?.route?.params?.data?.id,
            "foodName": foodmenu?.foodName,
            "locationId": foodmenu?.locationId,
            "categoryId": foodmenu?.categoryId,
            "subCategoryId": foodmenu?.subCategoryId,
            "price": getTotal(),
            // "price": foodmenu?.foodType === "customized-pizza" ? getTotal() : foodmenu?.price,
            "quantity": 1,
            "selectedSize": selectedSize,
            "selectedPizzaCrusts": crustPrice || {},
            "selectedPizzaSauces": saucesPrice || {},
            "selectedDefaultToppings": defaultTopping,
            "selectedCustomToppings": customTopping,
            "selectedRemovableBaseIngredients": removeItem,
            "selectedSubstitutes": selectedSubstituteItem,
            "selectedAddOns": SelectedAddonsData,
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
            console.log(error);

        }
    }

    const getTotal = () => {
        let total = 0;
        const totalAddOns = selectedAddOns.reduce((total, addOn) => {
            return total + addOn.price * addOn.quantity;
        }, 0);

        const addOns = foodmenu?.isAddOnsAllowed === true ? totalAddOns : 0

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
            addOns
            +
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
    console.log(getTotal());
    const handleDefaultAddRemovebtn = (item, index) => {
        // const updatedToppings = defaultToppings.filter((_, i) => i !== index);
        // setDefaultToppings(updatedToppings);
        if (selectedDefaultIndex === index) {
            setSelectedDefaultIndex(null); // Deselect if already selected
        } else {
            setSelectedDefaultIndex(index); // Select the current index
        }
    };
    const renderAddonsItem = ({ item, index }) => {
        const selectedAddOn = selectedAddOns.find((addon) => addon.id === item.id);
        const quantity = selectedAddOn ? selectedAddOn.quantity : 0;
        return (
            <>
                <Card containerStyle={styles.card}>
                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={{ uri: item?.imageUrl }} style={styles.menuImage} />
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>

                        <View style={{ fontWeight: "bold" }}>
                            <Text style={{ fontWeight: "bold" }}>{item?.foodName}</Text>
                        </View>
                        <View style={{ fontWeight: "bold" }}>
                            <Text style={{ fontWeight: "bold" }}>${item?.price}</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "center" }}>
                        <ActionBtn
                            label="-"
                            size="sm"
                            btnColor={variable.color.lightYellow}
                            color={variable.color.red}
                            onPress={() => decrementCount(index)}
                        />
                        <Text style={{ marginHorizontal: 8, color: variable.color.red, fontWeight: 'bold' }}>
                            {quantity}
                        </Text>
                        {/* <Text style={{ marginHorizontal: 8, color: variable.color.red, fontWeight: 'bold' }}>
                        {count[index] ? Number(count[index]) : 0}
                    </Text> */}
                        <ActionBtn
                            label="+"
                            size="sm"
                            btnColor={variable.color.lightYellow}
                            color={variable.color.red}
                            onPress={() => incrementCount(index)}
                        />
                    </View>
                </Card>
            </>
        )
    }
    const renderCustomItem = ({ item, index }) => {
        const isSelected = selectedCustomItems.some(selectedItem => selectedItem.name === item.name);

        return (
            <Card containerStyle={styles.card} key={index}>
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Image source={{ uri: item?.imageUrl }} style={styles.menuImage} />
                </View>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>
                    <View style={{ fontWeight: "bold" }}>
                        <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                    </View>
                    <View style={{ fontWeight: "bold" }}>
                        <Text style={{ fontWeight: "bold" }}>${item.price}</Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={{
                        padding: 6,
                        borderRadius: 4,
                        borderWidth: 1,
                        borderColor: isSelected ? variable.color.red : '#f0f0f0',
                        flex: 1,
                        margin: 4,
                        width: "50%",
                        paddingHorizontal: 20,
                        alignItems: 'center',
                        justifyContent: "center",
                        placeSelf: "center"

                    }}
                    onPress={() => handleCoustomAddRemovebtn(item)}
                >
                    <Text style={{ color: isSelected ? variable.color.red : '#000', fontWeight: "bold" }}>
                        {isSelected ? "Remove" : "Add"}
                    </Text>
                </TouchableOpacity>
            </Card>
        );
    }

    useEffect(() => {
        getAddonsItem()
        getfoodMenuDetails()
    }, [props])

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            marginHorizontal: 5
        },
        menuImage: {
            width: isWeb ? 150 : 120,
            height: isWeb ? 120 : 120,
            // borderRadius: 100,
            marginHorizontal: 20,
            resizeMode: "stretch"
        },
        menuContent: {
            marginLeft: 10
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
        card: {
            borderRadius: 15,
            paddingVertical: 15,
            paddingHorizontal: 10,
            flexDirection: 'column',
            // justifyContent: 'center',
            // marginHorizontal: isWeb ? 12 : '',
            // width: isWeb ? '18%' : '',
            // shadowColor: variable.color.black,
            // shadowOffset: { width: 1, height: 4 },
            // shadowOpacity: 0.23,
            // shadowRadius: 6,
            // elevation: 4,
            zIndex: -1,
            marginHorizontal: 0,
            marginRight: 20

            // height: isWeb ? 270 : '',
            // maxHeight: isWeb ? 350 : '',
        },
    });

    return (
        <ScrollView scrollEnabled={homeScreenScrollEnabled}>
            <View style={styles.container}>
                {/* <LocationHeader locationId={props?.route?.params?.data?.locationId} /> */}
                {
                    foodmenu?.foodType === "build-your-own-pizza" ?
                        <BuildYourOwnPizza
                            data={foodmenu}
                            id={props?.route?.params?.Id}
                            locationId={props?.route?.params?.data?.locationId} />

                        :
                        foodmenu?.foodType === "customized-pizza" ?
                            <CustomizePizza
                                foodmenu={foodmenu}
                                id={props?.route?.params?.Id}
                                locationId={props?.route?.params?.data?.locationId} />
                            :
                            <View style={{ marginHorizontal: 20, marginTop: isWeb ? 35 : 5 }}>
                                <View style={{ alignItems: 'center', marginTop: isWeb ? 20 : 5, flexDirection: isWeb ? "row" : "column", marginHorizontal: 8 }}>
                                    <Image
                                        source={{ uri: foodmenu?.imageUrl }}
                                        style={{ width: 200, height: 200, marginRight: isWeb ? 20 : "" }}
                                    />
                                    <View style={{ textAlign: isWeb ? "left" : "center", alignItem: "flex-start", flexDirection: isWeb ? "row" : "column", justifyContent: isWeb ? "space-between" : "", width: isWeb ? "80%" : "" }}>
                                        <View>
                                            <Text style={{ fontSize: 24, fontWeight: 'bold', marginTop: 16, textAlign: isWeb ? "left" : "center" }}> {foodmenu?.foodName}</Text>
                                            <Text style={{ fontSize: 16, color: '#888', textAlign: isWeb ? "left" : "center", marginVertical: 8, marginLeft: isWeb ? 10 : "" }}>
                                                {foodmenu?.description}
                                            </Text>
                                        </View>
                                        {/* <Text style={{ fontSize: 18, fontWeight: 'bold', color: variable.color.red, textAlign: isWeb ? "left" : "center", marginTop: isWeb ? 16 : "" }}>${foodmenu?.price}</Text> */}
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: variable.color.red, textAlign: isWeb ? "left" : "center", marginTop: isWeb ? 16 : "" }}>${getTotal()}</Text>
                                    </View>
                                </View>

                                {/* Size Selection */}
                                <View style={{ flexDirection: isWeb ? 'row' : "column", marginVertical: 16, flexWrap: "wrap", }}>
                                    {sortedByPrice?.map((item, i) => (
                                        <TouchableOpacity
                                            key={i}
                                            style={{
                                                padding: 10,
                                                borderRadius: 5,
                                                paddingVertical: 14,
                                                borderWidth: 1,
                                                borderColor: selectedSize?.name === item?.name ? variable.color.red : '#f0f0f0',
                                                backgroundColor: selectedSize?.name === item?.name ? variable.color.lightYellow : '#fff',
                                                flexDirection: "row",
                                                margin: isWeb ? 4 : "",
                                                marginVertical: 4,
                                                // width: isWeb ? "50%" : "100%",
                                                width: isWeb ? "300px" : "100%",
                                                paddingHorizontal: 20,
                                                alignItems: 'center',
                                                justifyContent: "space-between",
                                                shadowOffset: { width: 1, height: 1 },
                                                shadowOpacity: 0.10,
                                                shadowRadius: 6,
                                                elevation: 1,
                                            }}
                                            onPress={() => {
                                                setSelectedSize(item);
                                            }}
                                        >
                                            {/* {
                                                selectedSize?.name === item?.name ?
                                                    <Image source={require('../../images/pc.png')} style={{ width: 40, height: 40, borderRadius: 100 }} />
                                                    :
                                                    <Image source={require('../../images/p.png')} style={{ width: 40, height: 40, borderRadius: 100 }} />
                                            } */}
                                            <View>
                                                <Text style={{ color: selectedSize?.name === item?.name ? variable.color.red : '#000', fontWeight: "500" }}>{item?.name}</Text>
                                            </View>
                                            <View>
                                                <Text style={{ color: selectedSize?.name === item?.name ? variable.color.red : '#000', fontWeight: "500" }}>(+) ${item?.price}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                {/* Sauce and Crust Selection */}
                                {/* <View style={{
                                    marginVertical: 16, flexDirection: isWeb ? "row" : "column", width: "100%",
                                }}>
                                    <View style={{
                                        borderColor: '#ccc',
                                        borderWidth: 1,
                                        borderRadius: 5,
                                        marginBottom: 20,
                                        marginRight: 5,
                                        width: isWeb ? '40%' : "100%",
                                        // width: isWeb ? '49.5%' : "100%",
                                    }}>

                                        <Picker
                                            selectedValue={selectedSauce || "Select_Sauce"}
                                            onValueChange={(itemValue) => setSelectedSauce(itemValue)}
                                            style={{
                                                borderRadius: 5,
                                                height: 50,
                                                paddingHorizontal: 10,
                                                borderColor: variable.color.gray,
                                                fontSize: variable.font.font16,
                                            }}
                                        >
                                            <Picker.Item label="Select Sauce" value="Select_Sauce" enabled={false} />
                                            {
                                                foodmenu?.pizzaSauces?.map((item, index) => (
                                                    <Picker.Item key={item.price} label={item.name} value={item.name} />

                                                ))}
                                        </Picker>

                                    </View>
                                    <View style={{
                                        borderColor: '#ccc',
                                        marginLeft: isWeb ? 5 : "",
                                        borderWidth: 1,
                                        width: isWeb ? '40%' : "100%",
                                        borderRadius: 5,
                                        marginBottom: 20,
                                    }}>
                                        <Picker
                                            selectedValue={selectedCrust || "Select_Crust"}
                                            onValueChange={(itemValue) => setSelectedCrust(itemValue)}
                                            style={{
                                                height: 50,
                                                borderRadius: 5,
                                                paddingHorizontal: 10,
                                                borderColor: variable.color.gray,
                                                fontSize: variable.font.font16,
                                                width: '100%',
                                            }}
                                        >
                                            <Picker.Item label="Select Crust" value="Select_Crust" enabled={false} />
                                            {
                                                foodmenu?.pizzaCrusts?.map((item, index) => (
                                                    <Picker.Item key={item.price} label={item.name} value={item.name} />

                                                ))}
                                        </Picker>
                                    </View>
                                </View> */}

                                {/* Remove Toppings */}
                                {foodmenu?.removableBaseIngredients?.length > 0 &&
                                    <>
                                        <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, }}>
                                            <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                                        </View>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Removable Items</Text>
                                        <View style={{ flexDirection: isWeb ? 'row' : "column" }}>

                                            <FlatList
                                                data={foodmenu?.removableBaseIngredients}
                                                keyExtractor={(item, index) => index.toString()}
                                                horizontal
                                                showsHorizontalScrollIndicator={false}
                                                renderItem={({ item, index }) => (
                                                    <Card containerStyle={styles.card} key={item?.removableItemId}>
                                                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                            <Image source={{ uri: item?.removableItemImageUrl }} style={styles.menuImage} />
                                                        </View>
                                                        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 12, marginHorizontal: 5 }}>
                                                            <View style={{ fontWeight: "bold" }}>
                                                                <Text style={{ fontWeight: "bold" }}>{item?.removableItemName}</Text>
                                                            </View>
                                                        </View>
                                                        <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                                            <TouchableOpacity
                                                                onPress={() => {
                                                                    if (removableItems?.some((removableItem) => removableItem?.removableItemId === item?.removableItemId)) {
                                                                        setRemovableItems(removableItems.filter(removableItem => removableItem?.removableItemId !== item?.removableItemId));
                                                                    } else {
                                                                        setRemovableItems([...removableItems, item]);
                                                                    }
                                                                }}
                                                                style={{
                                                                    padding: 6,
                                                                    borderRadius: 4,
                                                                    borderWidth: 1,
                                                                    borderColor: removableItems?.some((removableItem) => removableItem?.removableItemId === item?.removableItemId) ? variable.color.red : '#000',
                                                                    flex: 1,
                                                                    margin: 4,
                                                                    width: isWeb ? "50%" : "65%",
                                                                    paddingHorizontal: isWeb ? 20 : 15,
                                                                    alignItems: 'center',
                                                                    justifyContent: "center"
                                                                }}
                                                            >
                                                                <Text style={{ color: removableItems?.some((removableItem) => removableItem?.removableItemId === item?.removableItemId) ? variable.color.red : '#000', paddingLeft: isWeb ? 10 : 0, fontWeight: "bold" }}>
                                                                    {removableItems?.some((removableItem) => removableItem?.removableItemId === item?.removableItemId) ? "Add" : "Remove"}
                                                                </Text>
                                                            </TouchableOpacity>
                                                        </View>
                                                    </Card>
                                                )}
                                            />



                                        </View>

                                    </>}


                                {/* Feel free */}
                                {foodmenu?.substitutes?.length > 0 &&
                                    <>
                                        <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 25 }}>
                                            <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                                        </View>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Feel free to subsitute from options</Text>
                                        <View style={{ flexDirection: isWeb ? 'row' : 'column', flexWrap: 'wrap' }}>
                                            <FlatList
                                                data={foodmenu?.substitutes}
                                                keyExtractor={(item, index) => index.toString()}
                                                renderItem={({ item: substitute, index: i }) => (
                                                    <View style={{ flexDirection: 'row', marginBottom: 20, alignItems: 'center' }}>
                                                        <Card containerStyle={[styles.card, { marginRight: 10 }]}>
                                                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                                <Image source={{ uri: substitute?.baseIngredientImageUrl }} style={styles.menuImage} />
                                                            </View>

                                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10, marginHorizontal: 5 }}>
                                                                <Text style={{ fontWeight: 'bold' }}>{substitute.baseIngredientName}</Text>
                                                                <Text style={{ fontWeight: 'bold' }}>$0</Text>
                                                            </View>

                                                            <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                                                <TouchableOpacity
                                                                    style={{
                                                                        padding: 6,
                                                                        borderRadius: 4,
                                                                        borderWidth: 1,
                                                                        borderColor: selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? variable.color.red : '#000',
                                                                        flex: 1,
                                                                        margin: 4,
                                                                        width: isWeb ? "50%" : "65%",
                                                                        paddingHorizontal: isWeb ? 20 : 15,
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center'
                                                                    }}
                                                                    onPress={() => handleSubsituteAddRemovebtn(selectedSubstitute?.[i]?.selectedItem !== substitute.baseIngredientName, "baseIngredientName", i)}
                                                                >
                                                                    <Text style={{ color: selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? variable.color.red : '#000', paddingLeft: isWeb ? 10 : 0, fontWeight: 'bold' }}>
                                                                        {selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? "Remove" : "Add"}
                                                                    </Text>
                                                                </TouchableOpacity>
                                                            </View>
                                                        </Card>

                                                        <FlatList
                                                            data={substitute.substituteItems}
                                                            keyExtractor={(subItem, subIndex) => subIndex.toString()}
                                                            horizontal
                                                            renderItem={({ item: subItem, index: j }) => (
                                                                <Card containerStyle={[styles.card, { marginRight: 10 }]}>
                                                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                                        <Image source={{ uri: subItem?.substituteItemImageUrl }} style={styles.menuImage} />
                                                                    </View>
                                                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10, marginHorizontal: 5 }}>
                                                                        <Text style={{ fontWeight: 'bold' }}>{subItem.substituteName}</Text>
                                                                        <Text style={{ fontWeight: 'bold' }}>${subItem.price}</Text>
                                                                    </View>

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                                                        <TouchableOpacity
                                                                            style={{
                                                                                padding: 6,
                                                                                borderRadius: 4,
                                                                                borderWidth: 1,
                                                                                flex: 1,
                                                                                borderColor: selectedSubstitute?.[i]?.selectedItem?.includes(subItem.substituteName) ? variable.color.red : '#000',
                                                                                margin: 4,
                                                                                width: isWeb ? "50%" : "65%",
                                                                                paddingHorizontal: isWeb ? 20 : 15,
                                                                                alignItems: 'center',
                                                                                justifyContent: 'center'
                                                                            }}
                                                                            onPress={() => handleSubsituteAddRemovebtn(Boolean(!selectedSubstitute?.[i]?.selectedItem?.includes(subItem.substituteName)), "substituteName", i, j)}
                                                                        >
                                                                            <Text style={{ color: selectedSubstitute?.[i]?.selectedItem?.includes(subItem.substituteName) ? variable.color.red : '#000', paddingLeft: isWeb ? 10 : 0, fontWeight: 'bold' }}>
                                                                                {selectedSubstitute?.[i]?.selectedItem?.includes(subItem.substituteName) ? "Remove" : "Add"}
                                                                            </Text>
                                                                        </TouchableOpacity>
                                                                    </View>
                                                                </Card>
                                                            )}
                                                        />
                                                    </View>
                                                )}
                                            />



                                            {/* {foodmenu?.substitutes?.map((substitute, i) => (
                                                <View key={i} style={{ flexDirection: 'row', marginBottom: 20, alignItems: 'center' }}>
                                                    <Card containerStyle={[styles.card, { marginRight: 10 }]}>
                                                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                            <Image source={{ uri: substitute?.baseIngredientImageUrl }} style={styles.menuImage} />
                                                        </View>

                                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10, marginHorizontal: 5 }}>
                                                            <Text style={{ fontWeight: 'bold' }}>{substitute.baseIngredientName}</Text>
                                                            <Text style={{ fontWeight: 'bold' }}>$0</Text>
                                                        </View>
                                                        <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                                            <TouchableOpacity
                                                                style={{
                                                                    padding: 6,
                                                                    borderRadius: 4,
                                                                    borderWidth: 1,
                                                                    // borderColor: selectedSubstitute?.baseIngredientName === substitute.baseIngredientName ? variable.color.red : '#000',
                                                                    borderColor: selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? variable.color.red : '#000',
                                                                    flex: 1,
                                                                    margin: 4,
                                                                    width: '50%',
                                                                    paddingHorizontal: 20,
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center'
                                                                }}
                                                                onPress={() => handleSubsituteAddRemovebtn(selectedSubstitute?.[i]?.selectedItem !== substitute.baseIngredientName, "baseIngredientName", i)}
                                                            >
                                                                <Text style={{ color: selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? variable.color.red : '#000', paddingLeft: 10, fontWeight: 'bold' }}>
                                                                    {selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? "Remove" : "Add"}
                                                                </Text>
                                                            </TouchableOpacity>
                                                        </View>
                                                    </Card>

                                                    {substitute.substituteItems.map((item, j) => (
                                                        <Card key={j} containerStyle={[styles.card, { marginRight: 10 }]}>
                                                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                                <Image source={{ uri: item?.substituteItemImageUrl }} style={styles.menuImage} />
                                                            </View>
                                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10, marginHorizontal: 5 }}>
                                                                <View style={{ fontWeight: 'bold' }}>
                                                                    <Text style={{ fontWeight: 'bold' }}>{item.substituteName}</Text>
                                                                </View>
                                                                <View style={{ fontWeight: 'bold' }}>
                                                                    <Text style={{ fontWeight: 'bold' }}>${item.price}</Text>
                                                                </View>
                                                            </View>
                                                            <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                                                <TouchableOpacity
                                                                    style={{
                                                                        padding: 6,
                                                                        borderRadius: 4,
                                                                        borderWidth: 1,
                                                                        flex: 1,
                                                                        borderColor: selectedSubstitute?.[i]?.selectedItem?.includes(item.substituteName) ? variable.color.red : '#000',
                                                                        margin: 4,
                                                                        width: '50%',
                                                                        paddingHorizontal: 20,
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center'
                                                                    }}
                                                                    onPress={() => handleSubsituteAddRemovebtn(Boolean(!selectedSubstitute?.[i]?.selectedItem?.includes(item.substituteName)), "substituteName", i, j)}
                                                                >
                                                                    <Text style={{ color: selectedSubstitute?.[i]?.selectedItem?.includes(item.substituteName) ? variable.color.red : '#000', paddingLeft: 10, fontWeight: 'bold' }}>
                                                                        {selectedSubstitute?.[i]?.selectedItem?.includes(item.substituteName) ? "Remove" : "Add"}
                                                                    </Text>
                                                                </TouchableOpacity>
                                                            </View>
                                                        </Card>
                                                    ))}
                                                </View>
                                            ))} */}

                                        </View>
                                    </>
                                }
                                {/* Custom Toppings */}
                                {
                                    foodmenu?.customToppings?.length > 0 &&
                                    <>
                                        <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 40 }}>
                                            <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                                        </View>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Custom Toppings</Text>
                                        <View style={{ flexDirection: isWeb ? 'row' : "column", justifyContent: 'flex-start' }}>
                                            <FlatList
                                                data={foodmenu?.customToppings}
                                                keyExtractor={(item, index) => index.toString()}
                                                horizontal
                                                showsHorizontalScrollIndicator={false}
                                                renderItem={renderCustomItem}
                                            />
                                        </View>
                                    </>
                                }
                                {/* Default Toppings */}
                                {
                                    foodmenu?.defaultToppings?.length > 0 &&
                                    <>
                                        <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 15 }}>
                                            <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                                        </View>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Default Toppings</Text>
                                        <View style={{ flexDirection: isWeb ? 'row' : "column" }}>
                                            <FlatList
                                                data={foodmenu?.defaultToppings}
                                                keyExtractor={(item, index) => index.toString()}
                                                horizontal
                                                showsHorizontalScrollIndicator={false}
                                                renderItem={({ item, index }) => (
                                                    <Card key={index} containerStyle={styles.card}>
                                                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                            <Image source={{ uri: item?.imageUrl }} style={styles.menuImage} />
                                                        </View>
                                                        <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>
                                                            <View>
                                                                <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                                                            </View>
                                                            <View>
                                                                <Text style={{ fontWeight: "bold" }}>${item.price}</Text>
                                                            </View>
                                                        </View>
                                                        <TouchableOpacity
                                                            style={{
                                                                padding: 6,
                                                                borderRadius: 4,
                                                                borderWidth: 1,
                                                                borderColor: selectedDefaultIndex === index ? variable.color.red : '#f0f0f0',
                                                                flex: 1,
                                                                margin: 4,
                                                                flexDirection: "row",
                                                                width: "50%",
                                                                justifyContent: "center",
                                                                // paddingHorizontal: 20,
                                                                alignItems: 'center',
                                                                placeSelf: "center"
                                                            }}
                                                            onPress={() => handleDefaultAddRemovebtn(item, index)}
                                                        >
                                                            <Text style={{ color: selectedDefaultIndex === index ? variable.color.red : '#000', fontWeight: "bold" }}>  {selectedDefaultIndex === index ? "Add" : "Remove"}</Text>
                                                        </TouchableOpacity>
                                                    </Card>
                                                )}
                                            />

                                        </View>
                                    </>
                                }

                                {/* Add-ons*/}
                                <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 25 }}>
                                    <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                                </View>
                                <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Add-ons</Text>
                                <View style={{ flexDirection: isWeb ? 'row' : "column" }}>
                                    <FlatList
                                        data={addonsData}
                                        keyExtractor={(item, index) => index.toString()}
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        renderItem={renderAddonsItem}
                                    />
                                </View>

                                {/* Add to Cart Button */}
                                <View style={{ marginVertical: isWeb ? 25 : 16, justifyContent: "space-between", flex: 1, flexDirection: "row", alignItems: "center" }}>
                                    <Text style={{ fontWeight: "bold", }}>Total ${getTotal()}</Text>
                                    <ActionBtn
                                        label="Add to Cart"
                                        size="sm"
                                        btnColor={variable.color.red}
                                        color={variable.color.lightYellow}
                                        onPress={() => onAddToCart()}
                                    />
                                </View>
                            </View>
                }
            </View>
            <Footer />
        </ScrollView>
    );
};
export default CustomizeMenu;


// Drawer.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { constant } from '../../constant';
import { AuthContext } from '../../context/AuthProvider';
import { fetchCartData } from '../../redux/slice/CartSlice';
import ActionBtn from '../commonComponents/ActionBtn';

const CartDrawer = ({ visible, onClose, cartItem }) => {
    if (!visible) return null;
    const { isWeb, variable } = useContext(AuthContext)
    const [button, setButton] = useState(true)
    const [count, setCount] = useState(1);
    const [showCount, setShowCount] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Pick Up');
    const dispatch = useDispatch()
    const cartData = useSelector((state) => state?.cartDetails?.data?.data)
    const navigation = useNavigation();

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        let data = cartItem?.data?.items
        let optimizeData = data?.reduce((acc, item) => {
            if (item?.isCustomized === false) {
                const existingIndex = acc.findIndex((foodItem) => foodItem?.foodName === item?.foodName);
                const qtyLength = data?.filter((foodItem) => foodItem?.foodName === item?.foodName)

                if (existingIndex !== -1) {
                    // Replace the existing item in acc
                    acc[existingIndex] = {
                        ...item,
                        quantity: qtyLength?.length
                    };
                } else {
                    // If not found, push the item to acc
                    acc.push(item);
                }
            } else {
                // If isCustomized is true, just push the item
                acc.push(item);
            }

            return acc;
        }, []);
        setCartItems(optimizeData || [])
    }, [cartItem])

    const handleToggle = (option) => {
        setSelectedOption(option);
    };

    const incrementCount = (item, quantity) => {
        let inCount = count + 1
        setCount(quantity + 1);
        onAddToCart(item, quantity)

    };

    const decrementCount = (quantity, cartItemId) => {
        let deCount = quantity > 0 ? quantity - 1 : 0
        setCount(deCount);
        RemoveSingleCartItem(cartItemId)

    };

    const RemoveCartItem = async (cartItemId) => {
        try {
            const response = await axios.delete(`${constant?.baseUrl}/FoodCart/remove-cart-item?cartId=66d84dcf204ab3cf346d6101&cartItemId=${cartItemId}&deleteItem=true`)
            // https://localhost:7063/api/FoodCart/remove-cart-item?cartId=66d84dcf204ab3cf346d6101&cartItemId=3c430339-2d73-41fd-90de-363015489d5f&deleteItem=true

            const cartId = '66d84dcf204ab3cf346d6101'
            // await AsyncStorage.setItem("cartId", '66d84dcf204ab3cf346d6101')
            // getCartItem(cartId)
            dispatch(fetchCartData())
        } catch (error) {
            console.log(error);

        }
    }
    const RemoveSingleCartItem = async (cartItemId) => {
        try {
            const response = await axios.delete(`${constant?.baseUrl}/FoodCart/remove-cart-item?cartId=66d84dcf204ab3cf346d6101&cartItemId=${cartItemId}&deleteItem=false`)
            // https://localhost:7063/api/FoodCart/remove-cart-item?cartId=66d84dcf204ab3cf346d6101&cartItemId=3c430339-2d73-41fd-90de-363015489d5f&deleteItem=true

            const cartId = '66d84dcf204ab3cf346d6101'
            // await AsyncStorage.setItem("cartId", '66d84dcf204ab3cf346d6101')
            // getCartItem(cartId)
            dispatch(fetchCartData())
        } catch (error) {
            console.log(error);

        }
    }

    const onAddToCart = async (item, qty) => {

        const size = {
            "name": item?.selectedSize?.name,
            "price": item?.selectedSize?.price
        }
        const pizzaCrusts = {
            "name": item?.selectedPizzaCrusts?.name,
            "price": item?.selectedPizzaCrusts?.price
        }
        const pizzaSauces = {
            "name": item?.selectedPizzaSauces?.name,
            "price": item?.selectedPizzaSauces?.price
        }

        let payload = {
            "isCustomized": item?.isCustomized === true ? true : false,
            "isActive": true,
            "foodMenuId": item?.foodMenuId,
            "FoodImageUrl": item?.foodImageUrl,
            "Description": item?.description,
            "foodName": item?.foodName,
            "locationId": item?.locationId,
            "categoryId": item?.categoryId,
            "subCategoryId": item?.subCategoryId,
            "price": item?.price,
            "quantity": qty,
            "selectedSize": size,
            "selectedPizzaCrusts": pizzaCrusts,
            "selectedPizzaSauces": pizzaSauces,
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
            "UserId": ""
        }
        try {
            const response = await axios.post(`${constant?.baseUrl}/FoodCart/add-cart-item?cartId=66d84dcf204ab3cf346d6101`, payload);
            const cartId = response?.data?.cartId
            await AsyncStorage.setItem("cartId", cartId)
            dispatch(fetchCartData())
            // getCartItem(cartId)
        } catch (error) {
            console.log(error);
        }
    }

    const styles = StyleSheet.create({
        overlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 9999,
        },
        drawerContainer: {
            position: 'absolute',
            top: isWeb ? 85 : 50,
            right: -10,
            width: isWeb ? 400 : 300,
            height: isWeb ? 465 : 500,
            justifyContent: "space-between",
            overflow: "auto",
            backgroundColor: variable.color.white,
            zIndex: 10000,
            elevation: 10, // Optional: For Android shadow support
        },
        container: {
            padding: 20,
            backgroundColor: '#fff',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
        },
        headerTitle: {
            fontSize: 20,
            fontWeight: 'bold',
        },
        closeButton: {
            padding: 10,
        },
        closeButtonText: {
            fontSize: 18,
            color: '#333',
        },
        toggleButtons: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 20,
            marginTop: 10
        },
        toggleButton: {
            flex: 1,
            padding: 10,
            marginHorizontal: 5,
            color: variable.color.white,
            borderWidth: 1,
            borderRadius: 5,
            borderColor: '#ddd',
            alignItems: 'center',
        },
        selectedButton: {
            backgroundColor: '#F68D42',
        },
        buttonText: {
            fontSize: 16,
            color: variable.color.red,
        },
        selectedButtonText: {
            fontSize: 16,
            color: variable.color.white,
        },
        orderItem: {
            flexDirection: 'row',
            marginBottom: 20,
        },
        pizzaImage: {
            width: 100,
            height: 100,
            borderRadius: 50,
        },
        itemDetails: {
            flex: 1,
            marginLeft: 15,
        },
        itemTitle: {
            fontSize: 18,
            fontWeight: 'bold',
        },
        itemPrice: {
            fontSize: 18,
            color: '#000',
            marginTop: 5,
            marginBottom: 10,
        },
        itemDescription: {
            fontSize: 14,
            color: '#555',
            marginBottom: 10,
            flexDirection: "row"
        },
        quantityControl: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        quantityButton: {
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#ddd',
        },
        quantityText: {
            fontSize: 16,
            marginHorizontal: 10,
        },
        customizeButton: {
            marginLeft: 10,
            padding: 5,
            backgroundColor: '#f0c14b',
            borderRadius: 3,
        },
        customizeText: {
            fontSize: 14,
            color: '#333',
        },
        deleteButton: {
            marginLeft: 10,
        },
        deleteText: {
            fontSize: 18,
            color: '#FF6347',
        },
        instructionInput: {
            borderWidth: 1,
            borderColor: '#ddd',
            padding: 10,
            borderRadius: 5,
            marginBottom: 30,
        },
    });

    return (
        <View style={styles.drawerContainer}>
            <View style={styles.container}>
                <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, }}>
                    <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                </View>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Your Order</Text>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeButtonText}>X</Text>
                    </TouchableOpacity>
                </View>
                {/* Toggle Buttons */}
                <View style={styles.toggleButtons}>
                    <TouchableOpacity
                        style={[
                            styles.toggleButton,
                            selectedOption === 'Pick Up' && styles.selectedButton,
                        ]}
                        onPress={() => handleToggle('Pick Up')}
                    >
                        <Text style={[selectedOption === 'Pick Up' ? styles.selectedButtonText : styles.buttonText]}>Pick Up</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.toggleButton,
                            selectedOption === 'Delivery' && styles.selectedButton,
                        ]}
                        onPress={() => handleToggle('Delivery')}
                    >
                        <Text style={[selectedOption === 'Delivery' ? styles.selectedButtonText : styles.buttonText]}>Delivery</Text>
                    </TouchableOpacity>
                </View>
                {/* {cartItem?.data?.items?.map((item) => ( */}
                {cartData?.items?.map((item, i) => (
                    <>
                        {/* Order Item */}
                        <View style={styles.orderItem} key={i}>

                            <Image
                                source={{ uri: item?.foodImageUrl }}
                                style={styles.pizzaImage}
                            />
                            <View style={styles.itemDetails}>
                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>

                                    <Text style={styles.itemTitle}>{item?.foodName}</Text>
                                    <Text style={styles.itemTitle}>${item?.price}</Text>
                                </View>
                                <Text style={styles.itemDescription}>
                                    {item?.description}
                                </Text>
                                {(item?.selectedSize.name || item?.selectedPizzaCrusts?.name || item?.selectedPizzaSauces?.name) ?
                                    <Text style={[styles.itemDescription, { marginTop: 2 }]}>
                                        {item?.selectedSize.name != " " &&
                                            <Text>{item?.selectedSize.name || ""}</Text>
                                        }
                                        {item?.selectedPizzaCrusts?.name != " " &&
                                            <Text style={{ borderLeftWidth: 1, borderColor: "#000", paddingLeft: 5, marginLeft: 5 }}> {item?.selectedPizzaCrusts?.name || ""}</Text>
                                        }
                                        {item?.selectedPizzaSauces?.name != " " &&
                                            <Text style={{ borderLeftWidth: 1, borderColor: "#000", paddingLeft: 5, marginLeft: 5 }}>{item?.selectedPizzaSauces?.name || ""} </Text>
                                        }
                                    </Text>
                                    : ""
                                }
                                <View style={styles.quantityControl}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <ActionBtn
                                            label="-"
                                            size="sm"
                                            btnColor={variable.color.lightYellow}
                                            color={variable.color.red}
                                            onPress={() => decrementCount(item?.quantity, item?.cartItemId)}
                                        />
                                        <Text style={{ marginHorizontal: 8, color: variable.color.red }}>
                                            {item?.quantity}
                                        </Text>
                                        <ActionBtn
                                            label="+"
                                            size="sm"
                                            btnColor={variable.color.lightYellow}
                                            color={variable.color.red}
                                            onPress={() => incrementCount(item, item?.quantity)}
                                        />
                                    </View>
                                    {item?.isCustomized === true &&
                                        <View style={{ marginLeft: 5 }}>
                                            <ActionBtn
                                                label="Customize"
                                                size="sm"
                                                btnColor={variable.color.lightYellow}
                                                color={variable.color.red}
                                                onPress={() => {
                                                    navigation.navigate('customize-item', { Id: item?.foodMenuId, data: item, type: "Customize" })
                                                    onClose()
                                                }}
                                            />
                                        </View>
                                    }
                                    <TouchableOpacity style={styles.deleteButton} onPress={() => RemoveCartItem(item?.cartItemId)}>
                                        <Image
                                            source={require('../../images/delete.png')}
                                            style={{ height: 15, width: 15 }}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

                        {/* Instruction Input */}
                    </>
                ))
                }

                {cartData?.items?.length > 0 &&
                    <TextInput
                        style={styles.instructionInput}
                        placeholder="Add Instruction"
                    />
                }
            </View>
            <View style={styles.container}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <Text style={styles.itemTitle}>TOTAL AMOUNT</Text>
                    <Text style={[styles.itemTitle, { color: variable.color.red }]}>${cartData?.totalPrice || 0}</Text>
                </View>
                {isWeb ?
                    <Pressable
                        style={[
                            styles.toggleButton,
                            styles.selectedButton,
                        ]}
                        onPress={() => {
                            navigation.navigate('Paynow')
                        }}
                    >
                        <Text style={[styles.selectedButtonText, { fontWeight: "bold" }]}>PAYNOW</Text>
                    </Pressable>
                    :
                    <ActionBtn
                        label="PAYNOW"
                        borderColor={variable.color.red}
                        btnColor={variable.color.red}
                        onPress={() => {
                            navigation.navigate('Paynow')
                        }} />
                }
            </View>
            {/* <TouchableOpacity
                // style={styles.overlay} 
                onPress={onClose} /> */}
        </View>
    );
};


export default CartDrawer;

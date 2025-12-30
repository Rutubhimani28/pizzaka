import React, { useContext, useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Button, StyleSheet, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import { constant } from '../../constant';
import { AuthContext } from '../../context/AuthProvider';
import Footer from '../footer/footer';
import LocationHeader from './LocationHeader';
import { Card, Icon } from 'react-native-elements';
import ActionBtn from '../commonComponents/ActionBtn';
import { LinkingContext } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { fetchCartData } from '../../redux/slice/CartSlice';
import { Dropdown } from 'react-native-element-dropdown';


const BuildYourOwnPizza = (props) => {
    const { data, locationId, id } = props
    const dispatch = useDispatch()
    const { isWeb, variable, setHomeScreenScrollEnabled, addToCart, setAddToCart } = useContext(AuthContext)
    const [foodmenu, setFoodmenu] = useState([])
    const [size, setSize] = useState(0);
    const [selectedCustomItems, setSelectedCustomItems] = useState([]);
    const [selectedSize, setSelectedSize] = useState(data?.sizes?.[0] || {});
    const [selectedCustomButtons, setSelectedCustomeButtons] = useState({});
    const [selectedSizesCustom, setSelectedSizesCustom] = useState(data?.customToppings?.map(() => "Regular"));
    const [selectedSizesDefault, setSelectedSizesDefault] = useState([]);
    const [selectedDefaultButtons, setSelectedDefaultButtons] = useState({});
    const [addonsData, setAddonsData] = useState([])
    const [countCustom, setCountCustom] = useState(Array(data?.customToppings.length).fill(0));
    const [count, setCount] = useState(Array(addonsData.length).fill(0));
    const [defultCount, setDefultCount] = useState(Array(data?.defaultToppings?.length).fill(0));
    const [selectedSubstitute, setSelectedSubstitute] = useState([]);
    const [defaultToppings, setDefaultToppings] = useState(data?.defaultToppings || []);
    const [removableItems, setRemovableItems] = useState([]);
    const [selectedDefaultIndex, setSelectedDefaultIndex] = useState(null);
    const [removableBaseItems, setRemovableBaseItems] = useState(data?.BaseIngredients?.map(() => true));
    const [selectedAddOns, setSelectedAddOns] = useState([]);
    const [selectedSauce, setSelectedSauce] = useState(null);
    const [selectedCrust, setSelectedCrust] = useState(null);


    const handleSelectCrust = (sauce) => {
        setSelectedCrust(sauce.name);
    };
    const handleSelectSauce = (sauce) => {
        setSelectedSauce(sauce.name);
    };

    const renderCurstItem = (item) => {
        const isChecked = selectedCrust === item?.name;
        return (
            <View style={styles.itemContainer}>
                <Text>{item.name}</Text>
                {!item.isDefault && (
                    <View style={styles.checkboxContainer}>
                        <Text style={{ marginRight: 3 }}>(+${item.price})</Text>
                        <TouchableOpacity
                            style={[
                                styles.customCheckbox,
                                { backgroundColor: isChecked ? "orange" : "white", borderColor: isChecked ? "orange" : "gray" } // Change border color
                            ]}
                            onPress={() => handleSelectCrust(item)}
                        >
                            {isChecked && (
                                <Icon name="check" size={16} color="white" /> // Show checkmark if checked
                            )}
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        )
    };
    const renderSauceItem = (item) => {
        const isChecked = selectedSauce === item?.name;
        return (
            <View style={styles.itemContainer}>
                <Text>{item.name}</Text>
                {!item.isDefault && (
                    <View style={styles.checkboxContainer}>
                        <Text style={{ marginRight: 3 }}>(+${item.price})</Text>
                        <TouchableOpacity
                            style={[
                                styles.customCheckbox,
                                { backgroundColor: isChecked ? "orange" : "white", borderColor: isChecked ? "orange" : "gray" } // Change border color
                            ]}
                            onPress={() => handleSelectSauce(item)}
                        >
                            {isChecked && (
                                <Icon name="check" size={16} color="white" /> // Show checkmark if checked
                            )}
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        )
    };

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

    const defaultIncrementCount = (index) => {
        const newCount = [...defultCount];
        newCount[index] += 1;
        setDefultCount(newCount);
    };

    const defaultDecrementCount = (index) => {
        const newCount = [...defultCount];
        newCount[index] = newCount[index] > 0 ? newCount[index] - 1 : 0;
        setDefultCount(newCount);
    };

    const handleCoustomAddRemovebtn = (item) => {
        const isSelected = selectedCustomItems.some(selectedItem => selectedItem.name === item.name);

        if (isSelected) {
            setSelectedCustomItems(prevItems => prevItems.filter(selectedItem => selectedItem.name !== item.name));
        } else {
            setSelectedCustomItems(prevItems => [...prevItems, item]);
        }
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
    const handleBaseAddRemovebtn = (newSize, index) => {
        const updatedSizes = [...removableBaseItems];
        updatedSizes[index] = newSize;
        setRemovableBaseItems(updatedSizes);
    };
    const handleSizeSelectCustom = (newSize, index) => {
        const updatedSizes = [...selectedSizesCustom];
        updatedSizes[index] = newSize;
        setSelectedSizesCustom(updatedSizes);
    };
    const handleSizeSelectCustome = (newSize, index) => {
        const updatedSizes = [...selectedSizesCustom];
        updatedSizes[index] = newSize;
        setSelectedSizesCustom(updatedSizes);
    };

    const handleSizeSelectDefault = (newSize, index) => {
        const updatedSizes = [...selectedSizesDefault];
        updatedSizes[index] = newSize;
        setSelectedSizesDefault(updatedSizes);
    };


    const handleSubsituteAddRemovebtn = (isAdd, type, index, subIndex) => {
        const substitute = data.substitutes[index];
        let selectedList = [...selectedSubstitute];
        if (isAdd) {
            selectedList[index] = { selectedItem: type === "substituteName" ? substitute?.substituteItems.map((item, i) => i === subIndex && item?.substituteName) : substitute?.baseIngredientName };
            setSelectedSubstitute(selectedList)
        } else {
            selectedList[index] = false
            setSelectedSubstitute(selectedList)
        }
    };
    const handlePress = (index, position) => {
        setSelectedDefaultButtons(prevState => ({
            ...prevState,
            [index]: position // Set the selected button for the specific index
        }));
    };
    const handleCustomPress = (index, position) => {
        setSelectedCustomeButtons(prevState => ({
            ...prevState,
            [index]: position // Set the selected button for the specific index
        }));
    };

    const getAddonsItem = async () => {
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationFood/location/${locationId}/addons`);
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
                // `${constant?.baseUrl}/LocationFood/foodMenuDetails/location/${props?.route?.params?.data?.locationId}/foodmenu/${props?.route?.params?.data?.id}`);
                `${constant?.baseUrl}/LocationFood/foodMenuDetails/location/6683db939912a5ce6823e31f/foodmenu/66b5edc4365ba8a0be84ac7b`);
            if (response.status === 200) {
                setFoodmenu(response?.data);
                setRemovableItems(response?.data?.removableBaseIngredients)
                setRemovableBaseItems(response?.data?.baseIngredients)
            }

        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        setSelectedSubstitute(data?.substitutes?.map((item) => ({
            selectedItem: item?.baseIngredientName
        })))
    }, [data])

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
    const onAddToCart = async () => {
        const addonsItem = addonsData?.map((item, i) => ({
            name: item?.foodName,
            price: item?.price * (count?.[i] || 0)
        }))
        const SelectedAddonsData = selectedAddOns?.map((item) => ({
            "id": item?.id,
            "name": item?.name,
            "price": item?.price,
            "quantity": item?.quantity
        }))

        const customTopping = data?.customToppings?.map((item, i) => ({
            imageUrl: item?.imageUrl,
            name: item?.name,
            price: selectedSizesCustom[i] === "Extra" ? item?.extraPrice : selectedSizesCustom[i] === "Regular" ? item?.price : selectedSizesCustom[i] === "None" ? 0 : item?.price,
            Id: item?.toppingId,
            side: selectedCustomButtons[i] || ""
        }))

        const defaultTopping = data?.defaultToppings?.map((item, i) => ({
            Id: item?.toppingId,
            name: item?.name,
            // price: item?.price * (defultCount?.[i] || 0),
            price: selectedSizesDefault[i] === "Extra" ? item?.extraPrice : selectedSizesDefault[i] === "Regular" ? item?.price : selectedSizesDefault[i] === "None" ? item?.price : item?.price,
            side: selectedDefaultButtons[i] || ""
        }))

        const selectedSubstituteItem = data?.substitutes?.map((substitute, i) => ({
            ...substitute,
            substituteItems: substitute?.substituteItems?.find((item, index) => Boolean(selectedSubstitute?.[i]?.selectedItem?.includes(item?.substituteName))) ?? {}
        }))

        const removeItem = data?.RemovableBaseIngredients?.filter((item, i) => removableItems[i] === false)
        const removeBaseIngredientsItem = data?.BaseIngredients?.filter((item, i) => removableBaseItems[i] === false)

        const crustPrice = data?.pizzaCrusts.find((item) => item.name === selectedCrust)
        const saucesPrice = data?.pizzaSauces.find((item) => item.name === selectedSauce)

        let payload = {
            "isCustomized": true,
            "isActive": true,
            "FoodImageUrl": data?.imageUrl,
            "Description": data?.description,
            "foodMenuId": id,
            "foodName": data?.foodName,
            "categoryId": data?.categoryId,
            "locationId": data?.locationId,
            "subCategoryId": data?.subCategoryId,
            "price": getTotal(),
            // "price": data?.price,
            "quantity": 1,
            "selectedSize": selectedSize,
            "selectedPizzaCrusts": crustPrice,
            "selectedPizzaSauces": saucesPrice,
            "selectedDefaultToppings": defaultTopping,
            "selectedCustomToppings": customTopping,
            "selectedRemovableBaseIngredients": removeBaseIngredientsItem,
            "selectedSubstitutes": selectedSubstituteItem,
            "specialInstructions": " ",
            "selectedAddOns": SelectedAddonsData,
            "UserId": ""
        }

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

    // const sortOrder = ["Regular", "Medium", "Large"];

    // const sortedSizes = data?.sizes.sort((a, b) => {
    //     return sortOrder.indexOf(a.name) - sortOrder.indexOf(b.name);
    // });


    const sortedByPrice = data?.sizes.sort((a, b) => a.price - b.price);


    useEffect(() => {
        getCartItem()
    }, [])

    const getTotal = () => {
        let total = 0;

        const totalAddOns = selectedAddOns.reduce((total, addOn) => {
            return total + addOn.price * addOn.quantity;
        }, 0);


        // const totalCustomData = data?.customToppings.reduce((total, item, index) => {
        //     const selectedButton = selectedCustomButtons[index];

        //     const itemPrice = ['left', 'whole', 'right'].includes(selectedButton) ? selectedSizesCustom[index] === "Extra" ? item.price * 2 : item.price : 0;
        //     return total + itemPrice;
        // }, 0);

        // const totalDefaultData = data?.defaultToppings?.reduce((defaultDataPrice, item, i) => {
        //     return defaultDataPrice + (item?.price || 0) * (count?.[i] || 0);
        // }, 0);
        const totalCustomData = data?.customToppings.reduce((total, item, index) => {
            const selectedButton = selectedCustomButtons[index];

            // const itemPrice = ['left', 'whole', 'right'].includes(selectedButton) ? selectedSizesCustom[index] === "Extra" ? item.extraPrice : selectedSizesCustom[index] === "Regular" ? item.price : selectedSizesCustom[index] === "None" ? 0 : 0 : 0;
            let itemPrice = 0;
            if (['left', 'whole', 'right'].includes(selectedButton)) {
                if (selectedSizesCustom[index] === "Extra") {
                    itemPrice = item.extraPrice;
                } else if (selectedSizesCustom[index] === "Regular") {
                    itemPrice = item.price;
                } else if (selectedSizesCustom[index] === "None") {
                    itemPrice = 0;
                } else {
                    itemPrice = 0;
                }
            }
            return total + itemPrice;
        }, 0);

        const totalDefaultData = data?.defaultToppings.reduce((total, item, index) => {
            const selectedButton = selectedDefaultButtons[index];
            let itemPrice = 0;

            if (['left', 'whole', 'right'].includes(selectedButton)) {
                if (selectedSizesDefault[index] === "Extra") {
                    itemPrice = item.extraPrice;
                } else if (selectedSizesDefault[index] === "Regular") {
                    itemPrice = item.price;
                } else if (selectedSizesDefault[index] === "None") {
                    itemPrice = item.price;
                }
            }
            return total + itemPrice;
        }, 0);

        const totalSubStituteItemPrice = data?.substitutes?.reduce((total, substitute, i) => {
            const selectedItem = substitute?.substituteItems?.find((item) =>
                Boolean(selectedSubstitute?.[i]?.selectedItem?.includes(item?.substituteName))
            ) || {};

            return total + (selectedItem?.price || 0);
        }, 0);

        const crustPrice = data?.pizzaCrusts.find((item) => item.name === selectedCrust)
        const saucesPrice = data?.pizzaSauces.find((item) => item.name === selectedSauce)

        total =
            totalAddOns
            + selectedSize?.price
            + totalCustomData
            + totalDefaultData
            + Number(crustPrice?.price || 0)
            + Number(saucesPrice?.price || 0)
            + (data?.price || 0)
            // + (selectedSize?.price || 0)
            // + totalSubStituteItemPrice
            ;

        return Number(total).toFixed(2);
    };
    const handleDefaultAddRemovebtn = (item, index) => {
        // const updatedToppings = defaultToppings.filter((_, i) => i !== index);
        // setDefaultToppings(updatedToppings);
        if (selectedDefaultIndex === index) {
            setSelectedDefaultIndex(null); // Deselect if already selected
        } else {
            setSelectedDefaultIndex(index); // Select the current index
        }
    };
    const renderDefaultItem = ({ item, index }) => {
        const selectedButton = selectedDefaultButtons[index];

        return (
            <Card key={index} containerStyle={styles.card}>
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Image source={require('../../images/3.png')} style={styles.menuImage} />
                </View>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>
                    <View>
                        <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                    </View>
                    <View>
                        <Text style={{ fontWeight: "bold" }}>${item.price}</Text>
                    </View>
                </View>
                {/* <TouchableOpacity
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
            </TouchableOpacity> */}
                <View style={styles.iconContainer}>
                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'left' && styles.activeIcon,
                            selectedSizesDefault[index] !== "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handlePress(index, 'left')}
                        onPress={() => selectedSizesDefault[index] !== "None" && handlePress(index, 'left')} // Disable interaction
                        disabled={selectedSizesDefault[index] === "None"}
                    >
                        <View
                            style={[
                                styles.leftIcon,
                                selectedButton === 'left' && styles.activeInnerIcon,
                                selectedSizesDefault[index] === "None" && styles.leftIcon
                            ]}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'whole' && styles.activeIcon,
                            selectedSizesDefault[index] === "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handlePress(index, 'whole')}
                        onPress={() => selectedSizesDefault[index] !== "None" && handlePress(index, 'whole')} // Disable interaction
                        disabled={selectedSizesDefault[index] === "None"}
                    >
                        <View
                            style={[
                                styles.middleIcon,
                                selectedButton === 'whole' && styles.activeInnerIcon,
                                selectedSizesDefault[index] === "None" && styles.middleIcon
                            ]}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'right' && styles.activeIcon,
                            selectedSizesDefault[index] === "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handlePress(index, 'right')}
                        onPress={() => selectedSizesDefault[index] !== "None" && handlePress(index, 'right')} // Disable interaction
                        disabled={selectedSizesDefault[index] === "None"}
                    >
                        <View
                            style={[
                                styles.rightIcon,
                                selectedButton === 'right' && styles.activeInnerIcon,
                                selectedSizesDefault[index] === "None" && styles.rightIcon
                            ]}
                        />
                    </TouchableOpacity>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <TouchableOpacity
                        key={`none-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesDefault[index] === "None" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesDefault[index] === "None" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesDefault[index] === "None" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "50%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectDefault("None", index)}
                    >
                        <Text style={{ color: selectedSizesDefault[index] === "None" ? variable.color.red : '#000', paddingLeft: 8, fontWeight: "bold", fontSize: 13 }}>
                            None
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        key={`regular-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesDefault[index] === "Regular" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesDefault[index] === "Regular" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesDefault[index] === "Regular" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "32%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectDefault("Regular", index)}
                    >
                        <Text style={{ color: selectedSizesDefault[index] === "Regular" ? variable.color.red : '#000', fontWeight: "bold", fontSize: 13 }}>
                            Regular
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        key={`Extra-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesDefault[index] === "Extra" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesDefault[index] === "Extra" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesDefault[index] === "Extra" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "32%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectDefault("Extra", index)}
                    >
                        <Text style={{ color: selectedSizesDefault[index] === "Extra" ? variable.color.red : '#000', paddingLeft: 8, fontWeight: "bold", fontSize: 13 }}>
                            Extra
                        </Text>
                    </TouchableOpacity>
                </View>
            </Card>
        )
    }
    const renderCustomItem = ({ item, index }) => {
        const isSelected = selectedCustomItems.some(selectedItem => selectedItem.name === item.name);
        const selectedButton = selectedCustomButtons[index];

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
                {/* <TouchableOpacity
                    style={{
                        padding: 6,
                        borderRadius: 4,
                        borderWidth: 1,
                        borderColor: isSelected ? variable.color.red : '#f0f0f0',
                        flex: 1,
                        margin: 4,
                        width: "32%",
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
                </TouchableOpacity> */}
                <View style={styles.iconContainer}>
                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'left' && styles.activeIcon,
                            selectedSizesCustom[index] === "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handleCustomPress(index, 'left')}
                        onPress={() => selectedSizesCustom[index] !== "None" && handleCustomPress(index, 'left')} // Disable interaction
                        disabled={selectedSizesCustom[index] === "None"}
                    >
                        <View
                            style={[
                                styles.leftIcon,
                                selectedButton === 'left' && styles.activeInnerIcon,
                                selectedSizesCustom[index] === "None" && styles.leftIcon

                            ]}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'whole' && styles.activeIcon,
                            selectedSizesCustom[index] === "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handleCustomPress(index, 'whole')}
                        onPress={() => selectedSizesCustom[index] !== "None" && handleCustomPress(index, 'whole')} // Disable interaction
                        disabled={selectedSizesCustom[index] === "None"}
                    >
                        <View
                            style={[
                                styles.middleIcon,
                                selectedButton === 'whole' && styles.activeInnerIcon,
                                selectedSizesCustom[index] === "None" && styles.middleIcon

                            ]}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.iconWrapper,
                            selectedButton === 'right' && styles.activeIcon,
                            selectedSizesCustom[index] === "None" && styles.iconWrapper
                        ]}
                        // onPress={() => handleCustomPress(index, 'right')}
                        onPress={() => selectedSizesCustom[index] !== "None" && handleCustomPress(index, 'right')} // Disable interaction
                        disabled={selectedSizesCustom[index] === "None"}
                    >
                        <View
                            style={[
                                styles.rightIcon,
                                selectedButton === 'right' && styles.activeInnerIcon,
                                selectedSizesCustom[index] === "None" && styles.rightIcon
                            ]}
                        />
                    </TouchableOpacity>
                </View>
                {/* {(selectedButton === 'left' || selectedButton === 'whole' || selectedButton === 'right') && */}

                <View style={{ flexDirection: "row", width: "230px" }}>
                    <TouchableOpacity
                        key={`None-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesCustom[index] === "None" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesCustom[index] === "None" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesCustom[index] === "None" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "32%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectCustome("None", index)}
                    >
                        <Text style={{ color: selectedSizesCustom[index] === "None" ? variable.color.red : '#000', paddingLeft: 8, fontWeight: "bold", fontSize: 13 }}>
                            None
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        key={`regular-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesCustom[index] === "Regular" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesCustom[index] === "Regular" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesCustom[index] === "Regular" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "32%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectCustome("Regular", index)}
                    >
                        <Text style={{ color: selectedSizesCustom[index] === "Regular" ? variable.color.red : '#000', fontWeight: "bold", fontSize: 13 }}>
                            Regular
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        key={`Extra-${index}`}
                        style={{
                            padding: 6,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: selectedSizesCustom[index] === "Extra" ? variable.color.lightYellow : "#f0f0f0",
                            backgroundColor: selectedSizesCustom[index] === "Extra" ? variable.color.lightYellow : variable.color.white,
                            color: selectedSizesCustom[index] === "Extra" ? variable.color.red : '#f0f0f0',
                            flex: 1,
                            margin: 4,
                            flexDirection: "row",
                            width: "32%",
                            paddingHorizontal: 10,
                            alignItems: 'center',
                        }}
                        onPress={() => handleSizeSelectCustome("Extra", index)}
                    >
                        <Text style={{ color: selectedSizesCustom[index] === "Extra" ? variable.color.red : '#000', paddingLeft: 8, fontWeight: "bold", fontSize: 13 }}>
                            Extra
                        </Text>
                    </TouchableOpacity>


                </View>
                {/* } */}
            </Card>
        );
    }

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

    useEffect(() => {
        getAddonsItem()
        getfoodMenuDetails()
    }, [])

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
            marginRight: 20,
            width: "250px"

            // height: isWeb ? 270 : '',
            // maxHeight: isWeb ? 350 : '',
        },
        iconContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
        },
        iconWrapper: {
            width: 22,
            height: 22,
            borderRadius: 25,
            justifyContent: 'center',
            alignItems: 'center',
            margin: 4,
            borderColor: '#ccc',
            borderWidth: 1,
        },
        activeIcon: {
            backgroundColor: '#fff',
            borderColor: '#ff6b6b',
            borderWidth: 1,
        },
        activeInnerIcon: {
            backgroundColor: '#ff6b6b',
        },
        leftIcon: {
            width: 8,
            height: 12,
            backgroundColor: '#ccc',
            borderTopLeftRadius: 10,
            borderBottomLeftRadius: 10,
            marginRight: 6,
        },
        middleIcon: {
            width: 12,
            height: 12,
            borderRadius: 9,
            backgroundColor: '#ccc',

        },
        rightIcon: {
            width: 8,
            height: 12,
            backgroundColor: '#ccc',

            borderTopRightRadius: 10,
            borderBottomRightRadius: 10,
            marginLeft: 6,
        },
        dropdown: {
            padding: 10,
            borderWidth: 1,
            borderRadius: 5,
            width: "40%",
            height: 50,
            marginRight: 10,
            backgroundColor: variable.color.white
        },
        dropdownContainer: {
            borderRadius: 8,
        },
        itemContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: 15,
        },
        checkboxContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        customCheckbox: {
            width: 20,
            height: 20,
            borderWidth: 2,
            borderColor: 'gray', // Unchecked color by default
            alignItems: 'center',
            justifyContent: 'center',
        },
    });

    return (
        <View style={{ marginHorizontal: 20, marginTop: isWeb ? 35 : 15 }}>
            <View style={{ alignItems: 'center', marginTop: isWeb ? 20 : 25, flexDirection: isWeb ? "row" : "column", marginHorizontal: 8 }}>
                <Image
                    source={{ uri: data?.imageUrl }}
                    // source={require('../../images/img1.png')}
                    style={{ width: 200, height: 200, marginRight: isWeb ? 20 : "" }}
                />
                <View style={{ textAlign: isWeb ? "left" : "center", alignItem: "flex-start", flexDirection: isWeb ? "row" : "column", justifyContent: isWeb ? "space-between" : "", width: isWeb ? "80%" : "" }}>
                    <View>
                        <Text style={{ fontSize: 24, fontWeight: 'bold', marginTop: 16, textAlign: isWeb ? "left" : "center" }}> {data?.foodName}</Text>
                        <Text style={{ fontSize: 16, color: '#888', textAlign: isWeb ? "left" : "center", marginVertical: 8, marginLeft: isWeb ? 10 : "" }}>
                            {data?.description}
                        </Text>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: variable.color.red, textAlign: isWeb ? "left" : "center", marginTop: isWeb ? 16 : "" }}>${getTotal()}</Text>
                    {/* <Text style={{ fontSize: 18, fontWeight: 'bold', color: variable.color.red, textAlign: isWeb ? "left" : "center", marginTop: isWeb ? 16 : "" }}>${data?.price}</Text> */}
                </View>
            </View>

            {/* Size Selection */}
            <View style={{ flexDirection: isWeb ? 'row' : "column", justifyContent: 'flex-start', marginVertical: 16, flexWrap: "wrap", }}>
                {/* {data?.sizes?.map((item, i) => ( */}
                {sortedByPrice?.map((item, i) => (
                    <TouchableOpacity
                        key={i}
                        style={{
                            padding: 10,
                            paddingVertical: 14,
                            borderRadius: 5,
                            borderWidth: 1,
                            borderColor: size === i ? variable.color.red : '#f0f0f0',
                            backgroundColor: size === i ? variable.color.lightYellow : '#fff',
                            // flex: 1,
                            flexDirection: "row",
                            margin: isWeb ? 4 : "",
                            marginVertical: 4,
                            width: isWeb ? "300px" : "100%",
                            // width: isWeb ? "50%" : "100%",
                            paddingHorizontal: 20,
                            justifyContent: "space-between",
                            alignItems: 'center',
                            shadowOffset: { width: 1, height: 1 },
                            shadowOpacity: 0.10,
                            shadowRadius: 6,
                            elevation: 1,
                        }}
                        onPress={() => {
                            setSize(i);
                            setSelectedSize(item);
                        }}
                    >
                        {/* {
                            size === i ?
                                <Image source={require('../../images/pc.png')} style={{ width: 40, height: 40, borderRadius: 100 }} />
                                :
                                <Image source={require('../../images/p.png')} style={{ width: 40, height: 40, borderRadius: 100 }} />
                        } */}
                        <View>
                            <Text style={{ color: size === i ? variable.color.red : '#000', fontWeight: "500" }}>{item?.name}</Text>
                        </View>
                        <View>
                            <Text style={{ color: size === i ? variable.color.red : '#000', fontWeight: "500" }}>(+) ${item?.price}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Sauce and Crust Selection */}
            <View style={{
                marginVertical: 16, flexDirection: isWeb ? "row" : "column", width: "100%",
            }}>
                {/* <View style={{
                    borderColor: '#ccc',
                    borderWidth: 1,
                    borderRadius: 5,
                    marginBottom: 20,
                    marginRight: 5,
                    width: isWeb ? '40%' : "100%",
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
                            data?.pizzaSauces?.map((item, index) => (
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
                            data?.pizzaCrusts?.map((item, index) => (
                                <Picker.Item key={item.price} label={item.name} value={item.name} />

                            ))}

                    </Picker>
                </View> */}

                <Dropdown
                    data={data?.pizzaSauces}
                    labelField="name"
                    valueField="name"
                    placeholder={"Select Sauce"}
                    value={selectedSauce}
                    onChange={item => handleSelectSauce(item)}
                    renderItem={renderSauceItem}
                    style={styles.dropdown}
                    containerStyle={styles.dropdownContainer}
                />
                <Dropdown
                    data={data?.pizzaCrusts}
                    labelField="name"
                    valueField="name"
                    placeholder={"Select Crust"}
                    value={selectedCrust}
                    onChange={item => handleSelectCrust(item)}
                    renderItem={renderCurstItem}
                    style={styles.dropdown}
                    containerStyle={styles.dropdownContainer}
                />
            </View >

            {/* Remove Toppings */}
            {
                data?.removableBaseIngredients.length > 0 &&
                <>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Removable Items</Text>
                    <View style={{ flexDirection: isWeb ? 'row' : "column" }}>
                        {/* {data?.RemovableBaseIngredients?.map((item, i) => (
                            <>
                                <Card containerStyle={styles.card}>
                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                        <Image source={require('../../images/5.png')} style={styles.menuImage} />
                                    </View>
                                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>

                                        <View style={{ fontWeight: "bold" }}>
                                            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                                        </View>
                                        <View style={{ fontWeight: "bold" }}>
                                            <Text style={{ fontWeight: "bold" }}>${item.price * count[i]}</Text>
                                        </View>
                                    </View>
                                    <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                        {['Remove'].map((item) => (
                                            <TouchableOpacity
                                                key={item}
                                                style={{
                                                    padding: 6,
                                                    borderRadius: 4,
                                                    borderWidth: 1,
                                                    borderColor: item === removableItems[i] ? variable.color.red : '#000',
                                                    flex: 1,
                                                    margin: 4,
                                                    width: "50%",
                                                    paddingHorizontal: 20,
                                                    alignItems: 'center',
                                                    justifyContent: "center"
                                                }}
                                                onPress={() => handleAddRemovebtn(false, i)}
                                            >
                                                <Text style={{ color: item === removableItems[i] ? variable.color.red : '#000', paddingLeft: 10, fontWeight: "bold" }}>{item}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </Card>
                            </>
                        ))} */}
                        {data?.removableBaseIngredients?.map((item, i) => (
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
                                            if (removableItems.includes(item?.removableItemId)) {
                                                setRemovableItems(removableItems.filter(id => id !== item?.removableItemId));
                                            } else {
                                                setRemovableItems([...removableItems, item?.removableItemId]);
                                            }
                                        }}
                                        style={{
                                            padding: 6,
                                            borderRadius: 4,
                                            borderWidth: 1,
                                            borderColor: removableItems.includes(item?.removableItemId) ? variable.color.red : '#000',
                                            flex: 1,
                                            margin: 4,
                                            width: "50%",
                                            paddingHorizontal: 20,
                                            alignItems: 'center',
                                            justifyContent: "center"
                                        }}
                                    >
                                        <Text style={{ color: removableItems.includes(item?.removableItemId) ? variable.color.red : '#000', fontWeight: "bold" }}>
                                            Remove
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </Card>
                        ))}

                    </View>
                </>
            }
            {/* BaseIngredients */}
            {
                data?.baseIngredients?.length > 0 &&
                <>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 15 }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Base Ingredients</Text>
                    <View style={{ flexDirection: isWeb ? 'row' : "column" }}>
                        {data?.BaseIngredients?.map((item, i) => (
                            <>
                                <Card containerStyle={styles.card}>
                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                        <Image source={require('../../images/5.png')} style={styles.menuImage} />
                                    </View>
                                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 5 }}>

                                        <View style={{ fontWeight: "bold" }}>
                                            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                                        </View>
                                        <View style={{ fontWeight: "bold" }}>
                                            <Text style={{ fontWeight: "bold" }}>${item.price * count[i]}</Text>
                                        </View>
                                    </View>
                                    <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
                                        {['Remove'].map((item) => (
                                            <TouchableOpacity
                                                key={item}
                                                style={{
                                                    padding: 6,
                                                    borderRadius: 4,
                                                    borderWidth: 1,
                                                    borderColor: item === removableBaseItems[i] ? variable.color.red : '#f0f0f0',
                                                    flex: 1,
                                                    margin: 4,
                                                    width: "50%",
                                                    paddingHorizontal: 20,
                                                    alignItems: 'center',
                                                    justifyContent: "center"
                                                }}
                                                onPress={() => handleBaseAddRemovebtn(item, i)}
                                            >
                                                <Text style={{ color: item === removableBaseItems[i] ? variable.color.red : '#000', paddingLeft: 10, fontWeight: "bold" }}>{item}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </Card>
                            </>
                        ))}
                    </View>
                </>
            }
            {/* Feel free */}

            {
                data?.substitutes?.length > 0 &&
                <>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 25 }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Feel free to subsitute from options</Text>
                    <View style={{ flexDirection: isWeb ? 'row' : 'column', flexWrap: 'wrap' }}>
                        {data?.substitutes?.map((substitute, i) => (
                            <View key={i} style={{ flexDirection: 'row', marginBottom: 20, alignItems: 'center' }}>
                                <Card containerStyle={[styles.card, { marginRight: 10 }]}>
                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                        <Image source={require('../../images/1.png')} style={styles.menuImage} />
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
                                                {/* <Text style={{ color: selectedSubstitute?.baseIngredientName === substitute.baseIngredientName ? variable.color.red : '#000', paddingLeft: 10, fontWeight: 'bold' }}> */}
                                                {selectedSubstitute?.[i]?.selectedItem === substitute.baseIngredientName ? "Remove" : "Add"}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </Card>

                                {substitute?.substituteItems.map((item, j) => (
                                    <Card key={j} containerStyle={[styles.card, { marginRight: 10 }]}>
                                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                            <Image source={require('../../images/2.png')} style={styles.menuImage} />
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
                                                    {/* <Text style={{ color: selectedSubstitute?.baseIngredientName === substitute.baseIngredientName ? variable.color.red : '#000', paddingLeft: 10, fontWeight: 'bold' }}> */}
                                                    {selectedSubstitute?.[i]?.selectedItem?.includes(item.substituteName) ? "Remove" : "Add"}
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </Card>
                                ))}
                            </View>
                        ))}
                    </View>
                </>
            }
            {/* Custom Toppings */}
            {
                data?.customToppings?.length > 0 &&
                <>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 40 }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Custom Toppings</Text>
                    <View style={{ flexDirection: isWeb ? 'row' : "column", justifyContent: 'flex-start' }}>
                        <FlatList
                            data={data?.customToppings}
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
                data?.defaultToppings?.length > 0 &&
                <>
                    <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 15 }}>
                        <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Default Toppings</Text>
                    <View style={{ flexDirection: isWeb ? 'row' : "column" }}>
                        <FlatList
                            data={data?.defaultToppings}
                            keyExtractor={(item, index) => index.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            renderItem={renderDefaultItem}
                        />
                    </View>
                </>
            }

            {/* Add-ons*/}
            {
                addonsData.length > 0 &&
                <>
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
                </>
            }

            {/* Add to Cart Button */}
            <View style={{ marginVertical: isWeb ? 25 : 16, justifyContent: "space-between", flex: 1, flexDirection: "row", alignItems: "center" }}>
                <Text style={{ fontWeight: "bold", }}>Total ${getTotal()}</Text>
                <ActionBtn
                    label="Add to Cart"
                    size="sm"
                    btnColor={(selectedSauce === null && selectedCrust === null) ? variable.color.lightRed : variable.color.red}
                    color={variable.color.lightYellow}
                    disabled={selectedSauce === null && selectedCrust === null}
                    onPress={() => onAddToCart()}
                />
            </View>
        </View >
    );
};
export default BuildYourOwnPizza;

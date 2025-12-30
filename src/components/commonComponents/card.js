import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-elements';
import ActionBtn from './ActionBtn';
import CustomAlert from './Alert';
import Popover from "react-native-popover-view";

import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCartData } from '../../redux/slice/CartSlice';

const CommonCard = ({ item, isWeb, i, variable, onAlertOk, onCustomize, setModify, isModify, removeCartItem, getFoodMenu, getCartItem }) => {

    const navigation = useNavigation();
    const [showMore, setShowMore] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(false);
    const [showCount, setShowCount] = useState(false);
    const dispatch = useDispatch()
    const data = useSelector((state) => state?.cartDetails?.data?.data)
    const [count, setCount] = useState(1);
    const [foodQty, setFoodQty] = useState();


    const getQuantity = () => {
        data?.items?.map((ViewData) => {
            if (ViewData.foodMenuId === item.id) {
                setFoodQty(ViewData.quantity)
            }
        })
    }

    useEffect(() => {
        getQuantity()
    }, [])



    const incrementCount = (qty) => {
        setCount(count + qty);
        onCustomize(qty + 1)
        // dispatch(fetchCartData())
        // getFoodMenu()
    };

    const decrementCount = (qty) => {
        setCount(qty - 1);
        removeCartItem()
        // dispatch(fetchCartData())
        getFoodMenu()


    };


    const toggleShowMore = () => {
        setShowMore(prevShowMore => !prevShowMore);
    };
    const styles = StyleSheet.create({
        card: {
            borderRadius: 15,
            paddingVertical: 15,
            paddingHorizontal: 10,
            flexDirection: 'column',
            justifyContent: 'center',
            marginHorizontal: isWeb ? 12 : '',
            width: isWeb ? '18%' : '',
            // shadowColor: variable.color.black,
            // shadowOffset: { width: 1, height: 4 },
            // shadowOpacity: 0.23,
            // shadowRadius: 6,
            // elevation: 4,
            zIndex: -1,
            height: isWeb ? 280 : '',
            maxHeight: isWeb ? 350 : '',
            position: "relative"
        },
        menuImage: {
            width: isWeb ? 120 : 200,
            height: isWeb ? 120 : 200,
            borderRadius: 100,
            marginTop: 15,
            justifyContent: 'center',
            alignItems: 'center',
        },
        restroHeading: {
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 10,
            width: '100%',
            height: "75px"
        },
        menuName: {
            fontSize: isWeb ? variable.font.font16 : variable.font.font18,
            fontWeight: 'bold',
            marginTop: 5,
            marginBottom: 5,
            textAlign: 'center',
            fontFamily: variable.fontFamily.FrankMedium,
        },
        tooltipContainer: {
            padding: 10,
        },
        popover: {
            padding: 10,
            backgroundColor: "#f9f9f9",
            borderColor: "#ddd",
            borderWidth: 1,
            borderRadius: 4,
            position: "absolute",
            top: "100%",
            left: 0,
            width: 280,
        },
        popoverContainer: {
            position: "absolute",
            top: "100%",
            left: 0,
        },
        cardFooter: {
            justifyContent: item?.foodType === "build-your-own-pizza" ? "center" : 'space-between',
            flexDirection: 'row',
            // marginBottom: 15,
            alignItems: "center",
            marginTop: 'auto',
        },
        orderType: {
            backgroundColor: variable.color.lightYellow,
            paddingVertical: 5,
            paddingHorizontal: 20,
            borderRadius: 5,
            fontWeight: 'semibold',
        },
        orderCount: {
            backgroundColor: variable.color.lightYellow,
            padding: 5,
            paddingHorizontal: 10,
            marginHorizontal: 5,
            borderRadius: 5,
            fontWeight: 'semibold',
        },
        showMoreText: {
            color: 'blue',
            textDecorationLine: 'underline',
            marginLeft: 20,
        },
        hoverTooltip: {
            padding: 10,
            backgroundColor: variable.color.white,
            position: 'absolute',
            top: -22,
            left: 0,
            color: variable.color.tooltipbg,
            borderRadius: 4,
            wordWrap: 'break-word',
            width: 200,
            maxWidth: 200,
            zIndex: 10,
            boxShadow: '0px 1px 8px 0px black',
        },
        hoverable: {
            cursor: 'pointer',
            borderRadius: 4,
            marginBottom: 5,
            position: 'relative',
        },
    });
    return (
        <>
            <Card containerStyle={styles.card}>
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Image source={{ uri: item.imageUrl }} style={styles.menuImage} />
                </View>
                <View style={styles.restroHeading}>
                    <Text style={styles.menuName}>{item.foodName}</Text>
                    {/* <Text style={styles.tooltipContainer}>
                    {item.description}
                </Text> */}
                    {/* <View
                    key={i}
                    style={{
                        cursor: "pointer",
                        borderRadius: "4px",
                        marginBottom: "5px",
                        position: "relative",
                    }}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    {item?.description?.length > 20
                        ? `${item?.description?.slice(0, 20)}...`
                        : item?.description}
                </View>
                {hoveredIndex === i && (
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
                            maxWidth: "200px",
                            zIndex: 10,
                            boxShadow: "0px 1px 8px 0px black",
                        }}
                    >
                        {item?.description}
                    </View>
                )} */}
                    {
                        isWeb ?
                            <>
                                <View
                                    style={styles.hoverable}
                                    onMouseEnter={() => setHoveredIndex(true)}
                                    onMouseLeave={() => setHoveredIndex(false)}
                                >
                                    <Text>{item?.description?.length > 20
                                        ? `${item?.description?.slice(0, 20)}...`
                                        : item?.description}</Text>
                                </View>
                                {hoveredIndex === true && (
                                    <View style={styles.hoverTooltip}>
                                        <Text>{item?.description}</Text>
                                    </View>
                                )}
                            </>
                            :
                            <>
                                <Popover
                                    from={
                                        <TouchableOpacity>
                                            <Text>{item?.description?.length > 20
                                                ? `${item?.description?.slice(0, 20)}...`
                                                : item?.description}</Text>
                                        </TouchableOpacity>
                                    }
                                >
                                    <Text style={styles.tooltipContainer}>
                                        <View style={styles.hoverTooltip}>
                                            <Text>{item?.description}</Text>
                                        </View>
                                    </Text>
                                </Popover>
                            </>
                    }
                </View>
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
                                // onCustomize()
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
                                        (!showCount && !foodQty) &&
                                        <ActionBtn
                                            label="Add"
                                            btnColor={variable.color.lightYellow}
                                            color={variable.color.red}
                                            onPress={() => {
                                                setShowCount(true)
                                                onCustomize(1)
                                            }}
                                        />
                                    }
                                    {showCount || foodQty && (
                                        <>
                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                <ActionBtn
                                                    label="-"
                                                    size="sm"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => decrementCount(item?.qty)}
                                                />
                                                <Text style={{ marginHorizontal: 8, color: variable.color.red }}>
                                                    {foodQty || item?.qty}
                                                </Text>
                                                <ActionBtn
                                                    label="+"
                                                    size="sm"
                                                    btnColor={variable.color.lightYellow}
                                                    color={variable.color.red}
                                                    onPress={() => incrementCount(item?.qty)}
                                                />
                                            </View>
                                        </>
                                    )}
                                </>
                    }
                </View>

            </Card>
        </>

    );
};

export default CommonCard;


{/* <View style={styles.restroHeading}>
    <Text style={styles.menuName}>{item.foodName}</Text>
    <Text style={styles.tooltipContainer}>
        {showMore ? item.description : `${item.description.slice(0, 60)}${item.description.length > 60 ? '...' : ''}`}
        </Text>
        {item.description.length > 60 && (
            <TouchableOpacity onPress={toggleShowMore}>
            <Text style={styles.showMoreText}>{showMore ? 'Show Less' : 'Show More'}</Text>
            </TouchableOpacity>
    )}
    </View> */}




{/* <Text style={styles.tooltipContainer}
    >
        {showMore ? item.description : `${item.description.slice(0, 20)}${item.description.length > 20 ? '...' : ''}`}
    </Text>
    {item.description.length > 20 && (
        <TouchableOpacity onPress={toggleShowMore}>
            <Text style={styles.showMoreText}>{showMore ? 'Show Less' : 'Show More'}</Text>
        </TouchableOpacity>
    )} */}


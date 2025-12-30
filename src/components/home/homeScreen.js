// src/screens/HomeScreen.js
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import {
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { Card } from "react-native-elements";
import Popover from "react-native-popover-view";
import { AuthContext } from "../../context/AuthProvider";
import ActionBtn from "../commonComponents/ActionBtn";
import Loader from "../commonComponents/loader";
import SearchBox from "../commonComponents/SearchBox";
import Footer from "../footer/footer";
import Header from "../header/Header";
import Slider from "../commonComponents/slider";
import Tabs from "../commonComponents/tab/Tabs";
// import baseUrl from '../../constant.js'
import { constant } from '../../constant'
import { useSelector } from "react-redux";



const CustomAlert = ({ visible, onClose }) => {
    const { isWeb, variable, } = useContext(AuthContext);

    const navigation = useNavigation()
    const styles = StyleSheet.create({
        overlay: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
        },
        alertContainer: {
            backgroundColor: 'white',
            padding: 20,
            borderRadius: 10,
            width: isWeb ? "25%" : '80%',
            alignItems: 'center',
        },
        title: {
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 10,
        },
        message: {
            fontSize: 16,
            marginBottom: 20
        },
        message2: {
            fontSize: 16,
            marginBottom: 20
        },
        button: {
            backgroundColor: '#007BFF', // Set your desired color
            padding: 10,
            borderRadius: 5,
        },
        buttonText: {
            color: 'white',
            fontSize: 16,
        },
    });
    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.alertContainer}>
                    <Text style={styles.message}>
                        Sorry, we are closed today
                    </Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {
                            onClose();
                        }}
                    >
                        <Text style={styles.buttonText}>OK </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const HomeScreen = () => {
    const navigation = useNavigation();
    const { isWeb, variable, location, homeScreenScrollEnabled, setHomeScreenScrollEnabled } = useContext(AuthContext);
    const initalCount = 21;
    const [visibleCount, setVisibleCount] = useState(initalCount);
    const [pageNumber, setPageNumber] = useState(0);
    const [loadMoreVisible, setLoadMoreVisible] = useState(true);
    const [loading, setIsLoading] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [searchValue, setSearchValue] = useState("");
    const [cardData, setCardData] = useState([]);
    const [searchData, setSearchData] = useState([]);
    const [bannerData, setBannerData] = useState([]);
    const [alertVisible, setAlertVisible] = useState(false);

    const data = useSelector((state) => state?.counterDetails)

    const handleLoadMore = () => {
        setPageNumber((prevPageNumber) => prevPageNumber + 1);
        setVisibleCount((prevCount) => prevCount + initalCount);
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: variable.color.white,
        },
        headerImage: {
            width: "100%",
            height: isWeb ? 400 : 130,
        },
        leftIcon: {
            marginRight: 10,
        },
        title: {
            fontSize: variable.font.font19,
            fontWeight: "bold",
            margin: 20,
            marginTop: 35,
            textAlign: "center",
            fontFamily: variable.fontFamily.lexendMedium
        },
        card: {
            position: "relative",
            borderRadius: 15,
            padding: 0,
            width: isWeb ? "30%" : "90%",
            marginBottom: isWeb ? 30 : 20,
            marginLeft: isWeb ? 24 : "",
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
            zIndex: -1,
            height: isWeb ? 370 : "",
            maxHeight: isWeb ? 550 : "",
        },
        disabledcard: {
            filter: "grayscale(1)",
            borderRadius: 15,
            padding: 0,
            width: isWeb ? "30%" : "",
            marginBottom: isWeb ? 30 : 20,
            shadowColor: variable.color.black,
            shadowOffset: { width: 1, height: 4 },
            shadowOpacity: 0.23,
            shadowRadius: 6,
            elevation: 4,
            zIndex: -1,
            height: isWeb ? 370 : "",
            maxHeight: isWeb ? 550 : "",
        },
        restaurantImage: {
            width: "100%",
            height: 200,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
        },
        NoImage: {
            width: 400,
            height: 200,
        },
        restroHeading: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 10,
            flexWrap: "wrap",
            borderBottomWidth: 1,
            borderColor: variable.color.white,
        },
        locationPart: {
            flexDirection: "row",
            alignItems: "center",
            // paddingVertical: 10,
            // flexWrap: "wrap"
        },
        addressLocation: {
            flex: 1,
            paddingVertical: 5,
            paddingBottom: 15,
            paddingLeft: 2,
            flexDirection: "row",
            alignItems: "center",
            fontFamily: variable.fontFamily.NunitoMedium
        },
        Time: {
            flex: 1,
            paddingVertical: 5,
            flexDirection: "column",
            fontFamily: variable.fontFamily.NunitoMedium
            // alignItems: "center",
        },
        cardHeadingIcon: {
            height: isWeb ? 25 : 20,
            width: isWeb ? 25 : 20,
            marginRight: 6,
            marginLeft: 10,
        },
        restaurantName: {
            fontSize: isWeb ? variable.font.font23 : variable.font.font18,
            fontWeight: "bold",
            margin: 10,
            // fontFamily: `"Frank Ruhl Libre", serif`,
        },
        restaurantTime: {
            fontSize: variable.font14,
            color: variable.color.black,
        },
        deliveryOptions: {
            flexDirection: "row",
            justifyContent: "space-around",
            marginVertical: 10,
            alignItems: "center",
            marginRight: 10
        },
        smalltitle: {
            fontSize: variable.font.font14,
            fontFamily: variable.fontFamily.KanitMedium
        },
        address: {
            flexDirection: "column",
            justifyContent: "start",
            marginVertical: 10,
            flexWrap: "wrap",
            marginVertical: 10,
        },
        cardLogo: {
            height: isWeb ? 38 : 25,
            width: isWeb ? 130 : 80,
            marginLeft: 15,
            marginRight: 10,
            marginBottom: 10,
            resizeMode: "stretch"
        },
        containerFooter: {
            alignItems: "center",
            // zIndex: -1,
            marginBottom: 28,
        },
        searchWrapper: {
            justifyContent: "center",
            display: "flex",
            alignItems: "center",
        },
        webWrapper: {
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: isWeb ? "left" : "center",
            alignItems: "flex-start",
            margin: 4,
            zIndex: -1,
            marginTop: isWeb ? "" : 20
        },
        itemContainer: {
            position: "relative",
            marginBottom: 10,
        },
        item: {
            padding: 10,
            backgroundColor: "white",
            borderColor: "#ccc",
            borderWidth: 1,
            borderRadius: 4,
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
            width: 200,
        },
        popoverContainer: {
            position: "absolute",
            top: "100%",
            left: 0,
        },
        tooltipContainer: {
            padding: 10,
        },
        showMoreText: {
            color: "blue",
            textDecorationLine: "underline",
            marginLeft: 20,
        },
    });

    function updateOperatingTimes(schedule) {
        const currentTime = new Date(); // Get the current date and time

        schedule.forEach((day) => {
            day.hasAdded = false; // Initialize hasAdded to false for each day

            if (day.operatingTimes) {
                day.operatingTimes.forEach((timeSlot) => {
                    if (timeSlot.startTime && timeSlot.endTime) {
                        const [startHour, startMinute, startSecond] = timeSlot.startTime
                            .split(":")
                            .map(Number);
                        const [endHour, endMinute, endSecond] = timeSlot.endTime
                            .split(":")
                            .map(Number);

                        const startTime = new Date();
                        startTime.setHours(startHour, startMinute, startSecond);

                        const endTime = new Date();
                        endTime.setHours(endHour, endMinute, endSecond);

                        if (currentTime >= startTime && currentTime <= endTime) {
                            day.hasAdded = true; // Set hasAdded to true if the current time is within any operating time
                        }
                    }
                });
            }
        });

        return schedule;
    }

    const getCardData = async (page, newSearchValue) => {
        setIsLoading(true);
        if (!location) {
            setIsLoading(false);
            return;
        }
        let payload = {
            userLocationGeoPoints: {
                longitude: location.longitude, // 72.8311
                latitude: location.latitude, // 21.1702
            },
            searchText: newSearchValue || '',
            pageNumber: page,
            pageSize: 21,
        };
        page === "search" && delete payload.pageNumber;
        try {
            const response = await axios.post(
                `${constant?.baseUrl}/LocationRestaurant`,
                payload
            );

            if (response.status === 200) {
                let hasAddedData = response?.data?.map((item) => ({
                    ...item,
                    locationRestaurant: {
                        ...item?.locationRestaurant,
                        validDays: updateOperatingTimes(item?.locationRestaurant?.validDays),
                    },
                }));

                hasAddedData?.sort((dataA, dataB) => {
                    const validDaysA = dataA?.locationRestaurant?.validDays?.some((item) => item?.hasAdded)
                    const validDaysB = dataB?.locationRestaurant?.validDays?.some((item) => item?.hasAdded)
                    return validDaysB - validDaysA
                })

                setCardData(page === "search" ? response?.data : [...cardData, ...hasAddedData]);
                setLoadMoreVisible(response?.data?.length > 0 ? true : false);
            }
            // if (response.status === 200) {
            // let data = page === "search" ? response?.data : [...cardData, ...response?.data];
            // let hasAddedData = data.map((item) => ({
            // ...item,
            // locationRestaurant: {
            // ...item?.locationRestaurant,
            // validDays: updateOperatingTimes(item?.locationRestaurant?.validDays),
            // },
            // }));

            // hasAddedData?.sort((dataA, dataB) => {
            // const validDaysA = dataA?.locationRestaurant?.validDays?.some((item) => item?.hasAdded)
            // const validDaysB = dataB?.locationRestaurant?.validDays?.some((item) => item?.hasAdded)
            // return validDaysB - validDaysA
            // })

            // setLoadMoreVisible(response?.data?.length > 0 ? true : false);
            // setCardData(hasAddedData);
            // // page === "search" ? setCardData(response?.data) : setCardData((pre) => [...pre, ...response?.data]);
            // }
        } catch (err) {
            setLoadMoreVisible(cardData?.length === 0 && false);
            console.log(err, "server error");
        } finally {
            setIsLoading(false);
        }
    };

    const getBannerData = async () => {
        try {
            const response = await axios.get(`${constant?.baseUrl}/CompanyBanner/CompanyBanner`)
            response.data.map((item) => {
                setBannerData((pre) => [...pre, {
                    name: item.bannerTitle,
                    image: item.bannerImageUrl
                }])
            })
            // setBannerData(response.data)

        } catch (error) {

        }
    }

    const getSearchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(
                `${constant?.baseUrl}/LocationRestaurant`
            );

            if (response.status === 200) {
                setSearchData(response?.data);
            }
        } catch (err) {
            console.log(err, "server error");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getCardData(pageNumber);
    }, [pageNumber, location]);

    useEffect(() => {
        getSearchData();
        getBannerData();
    }, []);

    const filterValidDays = (validDays) => {
        const uniqueTimes = new Set();
        const filteredDays = [];

        validDays.forEach((day) => {
            const startTime = day.operatingTimes[0]?.startTime;
            const endTime = day.operatingTimes[0]?.endTime;
            if (startTime && endTime) {
                const timeString = `${startTime} - ${endTime}`;
                if (!uniqueTimes.has(timeString)) {
                    uniqueTimes.add(timeString);
                    filteredDays.push(day);
                }
            }
        });

        return filteredDays;
    };


    return (
        <ScrollView style={styles.container} scrollEnabled={homeScreenScrollEnabled}>
            {/* <Header /> */}
            {/* <Slider
				imageList={[
					{ name: 'Domino\'s Pizza', image: require('../../images/bnr1.png') },
					{ name: 'McDonald\'s', image: require('../../images/loc2bnr.png') },
					{ name: 'Subway', image: require('../../images/bnr1.png') },
					{ name: 'Wendy\'s', image: require('../../images/loc2bnr.png') },
				]}
			/> */}
            <Slider
                imageList={bannerData}
            />

            <View style={styles.searchWrapper}>
                <Text style={styles.title}>
                    Discover restaurants that deliver near you
                </Text>
                <SearchBox
                    leftIcon={
                        <TouchableOpacity onPress={() => getCardData("search")}>
                            <Image
                                source={require("../../images/magnifying-glass.png")}
                                style={{ width: 15, height: 15, marginLeft: 12, marginRight: 5 }}
                            />
                        </TouchableOpacity>
                    }
                    placeholder="Search by"
                    value={searchValue}
                    setScrollEnabled={setHomeScreenScrollEnabled}
                    data={["Zipcode", "Food", "Restaurant"]}
                    searchData={searchData}
                    listOnchange={(e) => {
                        setSearchValue(e)
                        getCardData("search", e)
                    }}
                    // searchData={[
                    //     "Spice Villa",
                    //     "Silver Spoon",
                    //     "Urban Tadka",
                    //     "The Yellow Chili",
                    //     "Khichdi Samrat",
                    //     "Sizzling Salsa",
                    //     "Level 5 Terrace Restro",
                    //     "Jashan",
                    //     "Kansar Gujarati Thali",
                    //     "Blue Coriander",
                    //     "Coffee Culture",
                    //     "Bademiya",
                    //     "Leopold Cafe",
                    //     "Cafe Mondegar",
                    //     "The Table",
                    //     "Trishna",
                    //     "Britannia & Co.",
                    //     "Shree Krishna",
                    //     "Candies",
                    //     "Pali Village Cafe",
                    //     "Karim's",
                    //     "Indian Accent",
                    //     "Bukhara",
                    //     "Moti Mahal",
                    //     "Olive Bar & Kitchen",
                    //     "Farzi Cafe",
                    //     "The Big Chill",
                    //     "Lodi - The Garden Restaurant",
                    //     "Smoke House Deli",
                    //     "Saravana Bhavan",
                    //     "395007",
                    //     "395009",
                    //     "395006",
                    //     "395003",
                    //     "394210",
                    //     "395001",
                    //     "400005",
                    //     "400039",
                    //     "400001",
                    //     "400038",
                    //     "400028",
                    //     "400050",
                    //     "110006",
                    //     "110003",
                    //     "110021",
                    //     "110002",
                    //     "110030",
                    //     "110001",
                    //     "110016",
                    //     "Cillum enim sint el",
                    //     "test independent food",
                    //     "Expedita velit ulla",
                    //     "Perspiciatis volupt",
                    //     "Delectus vel labori"
                    // ]}
                    onChangeText={(e) => {
                        e?.length >= 3 ? getCardData("search", e) : getCardData("search", "");
                        setSearchValue(e)
                    }}
                />
            </View>

            {/* <SearchBox /> */}
            {/* {!isWeb ? cardData?.length > 0 && cardData?.slice(0, visibleCount)?.map((item, i) => ( */}
            {console.log(cardData, "cardData:_____________")}
            {cardData.length > 0 ?
                <>


                    <View style={styles.webWrapper} >
                        {cardData &&
                            cardData.length > 0 &&
                            cardData.slice(0, visibleCount).map((item, i) => {
                                const filteredValidDays = filterValidDays(item?.locationRestaurant?.validDays);
                                const fullAddress = `${item?.locationRestaurant?.address?.line1 || ''}, ${item?.locationRestaurant?.address?.line2 || ''}`;

                                return (
                                    <Card
                                        key={i}
                                        containerStyle={styles.card
                                            // item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded)
                                            //     ? styles.card
                                            //     : styles.disabledcard
                                        }
                                    >
                                        {/* <Text>{item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && "KKKKKKKK"}</Text> */}
                                        <TouchableOpacity onPress={() => !item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && setAlertVisible(true)}>
                                            <Image
                                                // source={{ uri: item?.locationRestaurant?.imageURL }}
                                                source={{ uri: item?.foodImageUri }}
                                                style={styles.restaurantImage}
                                            />

                                            <View style={styles.restroHeading}>
                                                <TouchableOpacity onPress={() => { item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && navigation.navigate('Menu', { locationId: item?.id }) }}>
                                                    <Image
                                                        source={{ uri: item?.locationRestaurant?.imageURL }}
                                                        style={styles.cardLogo}
                                                    />
                                                </TouchableOpacity>
                                                <View style={styles.deliveryOptions}>
                                                    {item?.locationRestaurant?.services?.delivery === true &&
                                                        <>
                                                            <Image
                                                                source={require("../../images/scooter.png")}
                                                                style={styles.cardHeadingIcon}
                                                            />
                                                            <Text style={styles.smalltitle}>Delivery</Text>
                                                        </>
                                                    }
                                                    {/* {item?.locationRestaurant?.services?.pickUp === true && */}
                                                    <>
                                                        <Image
                                                            source={require("../../images/takeaway.png")}
                                                            style={styles.cardHeadingIcon}
                                                        />
                                                        <Text style={styles.smalltitle}>Pickup</Text>
                                                    </>
                                                    {/* } */}
                                                </View>
                                            </View>
                                            {/* <View style={styles.locationPart}>
												<View style={{ flex: 1 }}>
													<View style={styles.Time}>

														{filteredValidDays
															.slice(0, 2)
															.map((dayItem, index) => (
																<View
																	key={index}
																	style={{
																		flex: 1,
																		flexDirection: "row",
																		marginVertical: 3,
																	}}
																>
																	<Image
																		source={require("../../images/clock.png")}
																		style={[
																			styles.cardHeadingIcon,
																			{ width: 16, height: 16, marginLeft: 15 },
																		]}
																	/>
																	<Text style={{ marginLeft: 4 }}>
																		{`${moment(
																			dayItem?.operatingTimes?.[0]?.startTime,
																			"HH:mm:ss"
																		).format("hh:mm A")
																			} - ${moment(
																				dayItem?.operatingTimes?.[0]?.endTime,
																				"HH:mm:ss"
																			).format("hh:mm A")
																			} `}
																	</Text>
																</View>
															))}

													</View>
													<View style={styles.addressLocation}>
														<Image
															source={require("../../images/gps.png")}
															style={styles.cardHeadingIcon}
														/>
														<View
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
															{item?.locationRestaurant?.address.length > 20
																? `${item?.locationRestaurant?.address.slice(0, 20)}...`
																: item?.locationRestaurant?.address}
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
																{item?.locationRestaurant?.address}
															</View>
														)}
													</View>
												</View>
											</View> */}
                                            <View style={styles.locationPart}>
                                                <View style={{ flex: 1 }}>
                                                    <View style={styles.Time}>
                                                        {filteredValidDays.slice(0, 2).map((dayItem, index) => (
                                                            <View
                                                                key={index}
                                                                style={{
                                                                    flexDirection: "row",
                                                                    marginVertical: 3,
                                                                    alignItems: "center",
                                                                }}
                                                            >
                                                                <Image
                                                                    source={require("../../images/clock.png")}
                                                                    style={[
                                                                        styles.cardHeadingIcon,
                                                                        { width: 16, height: 16, marginLeft: 15 },
                                                                    ]}
                                                                />
                                                                <Text style={{ marginLeft: 4 }}>
                                                                    {`${moment(
                                                                        dayItem?.operatingTimes?.[0]?.startTime,
                                                                        "HH:mm:ss"
                                                                    ).format("hh:mm A")} - ${moment(
                                                                        dayItem?.operatingTimes?.[0]?.endTime,
                                                                        "HH:mm:ss"
                                                                    ).format("hh:mm A")}`}
                                                                </Text>
                                                            </View>
                                                        ))}
                                                    </View>
                                                    <View style={{ marginTop: filteredValidDays.length === 0 ? 45 : filteredValidDays.length === 1 ? 23 : 0 }}>
                                                        <View style={styles.addressLocation}>
                                                            <Image
                                                                source={require("../../images/gps.png")}
                                                                style={styles.cardHeadingIcon}
                                                            />
                                                            <View
                                                                key={i}
                                                                style={{
                                                                    cursor: "pointer",
                                                                    borderRadius: 4,
                                                                    position: "relative",
                                                                }}
                                                                onMouseEnter={() => setHoveredIndex(i)}
                                                                onMouseLeave={() => setHoveredIndex(null)}
                                                            >
                                                                <Text>

                                                                    {fullAddress.length > 20
                                                                        ? `${fullAddress.slice(0, 20)}...`
                                                                        : fullAddress}
                                                                    {/* {item?.locationRestaurant?.address?.line1?.length > 20
                                                                    ? `${item?.locationRestaurant?.address?.line1?.slice(0, 20)}...`
                                                                    : item?.locationRestaurant?.address?.line1} ,
                                                                {item?.locationRestaurant?.address?.line2?.length > 20
                                                                    ? `${item?.locationRestaurant?.address?.line2?.slice(0, 20)}...`
                                                                    : item?.locationRestaurant?.address?.line2} */}
                                                                </Text>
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
                                                                    {item?.locationRestaurant?.address?.line1},{item?.locationRestaurant?.address?.line2}
                                                                </View>
                                                            )}
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>

                                        </TouchableOpacity>
                                    </Card>
                                );
                            })}
                    </View>

                </>
                :
                <View style={{ alignItems: "center", zIndex: -1 }}>

                    <Image
                        source={require('../../images/noImage.png')}
                        style={styles.NoImage}
                    />
                </View>
            }
            <CustomAlert visible={alertVisible} onClose={() => setAlertVisible(false)} />
            <View style={styles.containerFooter}>
                {loading && (
                    <View>
                        <Loader />
                    </View>
                )}
                {loadMoreVisible && (
                    <ActionBtn
                        label="LOAD MORE"
                        enable={!loading}
                        borderColor={variable.color.red}
                        onPress={handleLoadMore}
                    />
                )}
                {/* )} */}
            </View>

            <Footer />
        </ScrollView>
    );
};

export default HomeScreen;

const cardDataapp = [
    {
        "id": "6683abe7be7ea3779acfdfd1",
        "locationRestaurant": {
            "company_ID": "66aa2648d84a413416099c64",
            "locationName": "Silver Spoon",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Gujarat",
            "city": "Surat",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8311,
                "latitude": 21.1702
            },
            "phoneNumber": "(123) 345-749-8383",
            "email": "test@3gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "04:03:00",
                            "endTime": "21:56:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/ac6d8aeb-1ce6-4ccd-36d8-279bfbc80000/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                }
            ],
            "id": "6683abe7be7ea3779acfdfd1",
            "createdBy": "",
            "createdAt": "2024-07-02T12:57:33.548+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T15:54:36.144+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683b8fdbe7ea3779acfe002",
        "locationRestaurant": {
            "company_ID": "66aa2648d84a413416099c64",
            "locationName": "Urban Tadka",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Gujarat",
            "city": "Surat",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8311,
                "latitude": 21.1702
            },
            "phoneNumber": "(123) 478-934-9302",
            "email": "test36@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "04:03:00",
                            "endTime": "20:31:00"
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "13:05:00",
                            "endTime": "21:09:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "13:41:00",
                            "endTime": "16:33:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/91f958e4-8c93-453b-c88c-11b6ad51a900/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                },
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                }
            ],
            "id": "6683b8fdbe7ea3779acfe002",
            "createdBy": "",
            "createdAt": "2024-07-02T13:53:25.731+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T15:53:55.961+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683b96abe7ea3779acfe029",
        "locationRestaurant": {
            "company_ID": "66aa2648d84a413416099c64",
            "locationName": "The Yellow Chili",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Gujarat",
            "city": "Surat",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8311,
                "latitude": 21.1702
            },
            "phoneNumber": "(123) 378-838-7843",
            "email": "test35@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "00:02:00",
                            "endTime": "10:40:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "06:40:00",
                            "endTime": "16:43:00"
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "02:47:00",
                            "endTime": "23:55:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "00:20:00",
                            "endTime": "23:11:00"
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "20:41:00",
                            "endTime": "21:00:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/68bc3881-18a4-4cf2-6b81-df1cf378a600/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                },
                {
                    "cuisineId": "667a407ce66cb253a3e2b7b9",
                    "name": "French"
                }
            ],
            "id": "6683b96abe7ea3779acfe029",
            "createdBy": "",
            "createdAt": "2024-07-02T13:55:14.608+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T15:55:02.604+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d55e9e59f516d2c94468",
        "locationRestaurant": {
            "company_ID": "66aa2648d84a413416099c64",
            "locationName": "Khichdi Samrat",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Gujarat",
            "city": "Surat",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8311,
                "latitude": 21.1702
            },
            "phoneNumber": "(123) 845-758-8586",
            "email": "test233@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "03:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/9b1dceae-2a01-4d30-cf6b-ab25a25cb900/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                }
            ],
            "id": "6683d55e9e59f516d2c94468",
            "createdBy": "",
            "createdAt": "2024-07-02T15:54:30.919+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T15:55:26.685+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d5a49e59f516d2c94486",
        "locationRestaurant": {
            "company_ID": "66aa26dcd84a413416099c66",
            "locationName": "Sizzling Salsa",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Gujarat",
            "city": "Surat",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8311,
                "latitude": 21.1702
            },
            "phoneNumber": "(123) 845-758-8586",
            "email": "test233@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "03:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/de87b7c6-6cad-4755-7905-55092f9ae400/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d5a49e59f516d2c94486",
            "createdBy": "",
            "createdAt": "2024-07-02T15:55:40.982+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T15:53:18.611+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683aa4bbe7ea3779acfdfad",
        "locationRestaurant": {
            "company_ID": "66aa2648d84a413416099c64",
            "locationName": "Spice Villa",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 345-534-5896",
            "email": "test2@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "03:17:00",
                            "endTime": "04:18:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "00:56:00",
                            "endTime": "16:33:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "08:43:00",
                            "endTime": "18:37:00"
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "10:22:00",
                            "endTime": "13:13:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/33901350-7ac0-4574-00db-0335b7c84b00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                },
                {
                    "cuisineId": "667a407ce66cb253a3e2b7b9",
                    "name": "French"
                }
            ],
            "id": "6683aa4bbe7ea3779acfdfad",
            "createdBy": "",
            "createdAt": "2024-07-02T12:50:31.716+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-08T12:22:29.255+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d5f89e59f516d2c944d6",
        "locationRestaurant": {
            "company_ID": "66aa26dcd84a413416099c66",
            "locationName": "Dunkin Donuts",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39421",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 835-768-8486",
            "email": "test73@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Australia/Sydney",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/7b5bd935-9f99-475e-748f-d307ff8f4f00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d5f89e59f516d2c944d6",
            "createdBy": "",
            "createdAt": "2024-07-02T18:21:27.973+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:20:19.607+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683d6539e59f516d2c944f3",
        "locationRestaurant": {
            "company_ID": "66aa26dcd84a413416099c66",
            "locationName": "KFC ",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 445-338-8086",
            "email": "test93@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/ab13065c-a228-4045-44bd-46b98da18e00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d6539e59f516d2c944f3",
            "createdBy": "",
            "createdAt": "2024-07-02T18:22:35.264+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:20:42.197+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683d6949e59f516d2c944f9",
        "locationRestaurant": {
            "company_ID": "66aa26dcd84a413416099c66",
            "locationName": "La Pino's Pizza",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 665-338-8086",
            "email": "test69@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:35:00",
                            "endTime": "22:39:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/9eff4bd9-8d11-4570-2379-408381c32400/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                }
            ],
            "id": "6683d6949e59f516d2c944f9",
            "createdBy": "",
            "createdAt": "2024-07-02T18:29:09.791+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:21:21.414+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683d7fdcf4e862fdc8b33ab",
        "locationRestaurant": {
            "company_ID": "66aa26dcd84a413416099c66",
            "locationName": "Star Bucks",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 477-747-9385",
            "email": "test356@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:05:00",
                            "endTime": "06:05:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/78fbd134-6ab4-42c3-540e-9041f75f2900/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                }
            ],
            "id": "6683d7fdcf4e862fdc8b33ab",
            "createdBy": "",
            "createdAt": "2024-07-02T18:42:31.497+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:24:40.334+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683d8bbcf4e862fdc8b33be",
        "locationRestaurant": {
            "company_ID": "66b342d96c2041a30174dd84",
            "locationName": "Burger King ",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "39500",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 645-456-7689",
            "email": "test46@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/fc0ceea5-e8b7-4326-fa35-a0d9b61f4100/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                }
            ],
            "id": "6683d8bbcf4e862fdc8b33be",
            "createdBy": "",
            "createdAt": "2024-07-02T18:47:30.721+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:28:58.74+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d914cf4e862fdc8b33bf",
        "locationRestaurant": {
            "company_ID": "66b342d96c2041a30174dd84",
            "locationName": "McDonalds",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "40000",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 335-886-7689",
            "email": "test67@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": true
            },
            "timezone": "America/Halifax",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/2c9d8ace-d71b-447e-11cb-6fd878dddb00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "6672dc2eda55a7979bea38f3",
                    "name": "Gujrati"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d914cf4e862fdc8b33bf",
            "createdBy": "",
            "createdAt": "2024-07-02T16:10:20.89+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:29:54.627+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d94ccf4e862fdc8b33c0",
        "locationRestaurant": {
            "company_ID": "66b342d96c2041a30174dd84",
            "locationName": "Leopold Cafe",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Maharashtra",
            "city": "Mumbai",
            "zipcode": "40003",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 335-886-7689",
            "email": "test67@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": true
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/99e69348-a681-4b99-9157-75c42470b300/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "6672dc2eda55a7979bea38f3",
                    "name": "Gujrati"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667e5e7ee8062d3c9ecaa37e",
                    "name": "LN2 Cusine"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d94ccf4e862fdc8b33c0",
            "createdBy": "",
            "createdAt": "2024-07-02T16:11:16.361+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:48:57.325+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683d996cf4e862fdc8b33c1",
        "locationRestaurant": {
            "company_ID": "66b342d96c2041a30174dd84",
            "locationName": "Cafe Mondegar",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Maharashtra",
            "city": "Mumbai",
            "zipcode": "40000",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 335-777-7689",
            "email": "test88@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": true,
                "dineIn": false
            },
            "timezone": "Asia/Kabul",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:09:00",
                            "endTime": "06:09:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/7f806bee-07af-44bb-3758-cb14fffef700/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                },
                {
                    "cuisineId": "667a5549e66cb253a3e2b7ba",
                    "name": "Frenh"
                },
                {
                    "cuisineId": "6672dc2eda55a7979bea38f3",
                    "name": "Gujrati"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                },
                {
                    "cuisineId": "666a8be9a066e244d273516e",
                    "name": "Japanese"
                },
                {
                    "cuisineId": "667a9666e66cb253a3e2b7bc",
                    "name": "Mexican"
                }
            ],
            "id": "6683d996cf4e862fdc8b33c1",
            "createdBy": "",
            "createdAt": "2024-07-02T16:12:30.814+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:49:37.845+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683db249912a5ce6823e31e",
        "locationRestaurant": {
            "company_ID": "66b342d96c2041a30174dd84",
            "locationName": "Nestle",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "40000",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 467-654-8975",
            "email": "test23@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/59738636-06c4-4696-01ad-518616804c00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                }
            ],
            "id": "6683db249912a5ce6823e31e",
            "createdBy": "",
            "createdAt": "2024-07-02T17:42:47.566+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:30:58.851+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/959a2273-81ff-4f0c-ce56-302688b97c00/public"
    },
    {
        "id": "6683db939912a5ce6823e31f",
        "locationRestaurant": {
            "company_ID": "66b3433c6c2041a30174dd86",
            "locationName": "Dominos",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "40000",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 858-758-8585",
            "email": "test23@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "07:22:00",
                            "endTime": "10:20:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/e1c8383c-e036-4afc-85dd-cf0d7378bf00/public",
            "imageIconURL": null,
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                }
            ],
            "id": "6683db939912a5ce6823e31f",
            "createdBy": "",
            "createdAt": "2024-07-02T16:20:59.654+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-12T08:27:13.293+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683dbc89912a5ce6823e320",
        "locationRestaurant": {
            "company_ID": "66b3433c6c2041a30174dd86",
            "locationName": "Britannia & Co.",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "State of Maharashtra",
            "city": "Mumbai",
            "zipcode": "40003",
            "geoPoints": {
                "longitude": 72.8777,
                "latitude": 19.076
            },
            "phoneNumber": "(123) 858-666-8585",
            "email": "test2377@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "07:22:00",
                            "endTime": "10:20:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/32de4f0c-0c2b-43d1-1423-2803c91ad700/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                }
            ],
            "id": "6683dbc89912a5ce6823e320",
            "createdBy": "",
            "createdAt": "2024-07-02T16:21:52.558+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-11T14:42:15.758+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/0a2393bb-df03-452b-08c2-70eb08003d00/public"
    },
    {
        "id": "6683e80f9912a5ce6823e326",
        "locationRestaurant": {
            "company_ID": "66b5a287365ba8a0be84ac71",
            "locationName": "Bukhara",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Delhi",
            "city": "New Delhi",
            "zipcode": "11002",
            "geoPoints": {
                "longitude": 77.209,
                "latitude": 28.6139
            },
            "phoneNumber": "(123) 354-378-3773",
            "email": "test23@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kolkata",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "06:14:00",
                            "endTime": "09:16:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/e5e4c2be-f91c-4fec-726d-ab04f7a9e100/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                }
            ],
            "id": "6683e80f9912a5ce6823e326",
            "createdBy": "",
            "createdAt": "2024-07-02T17:14:15.633+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:35:08.554+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/d490f5ee-c8d3-4bd2-49a7-37b5f3905e00/public"
    },
    {
        "id": "6683e95b9912a5ce6823e327",
        "locationRestaurant": {
            "company_ID": "66b5a4b6365ba8a0be84ac73",
            "locationName": "Moti Mahal",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Delhi",
            "city": "New Delhi",
            "zipcode": "11000",
            "geoPoints": {
                "longitude": 77.209,
                "latitude": 28.6139
            },
            "phoneNumber": "(123) 354-378-3773",
            "email": "test2@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kabul",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "06:20:00",
                            "endTime": "07:20:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/c62a9a7d-366b-4949-28b0-2c4f887feb00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "667a5569e66cb253a3e2b7bb",
                    "name": "Contnental Food"
                },
                {
                    "cuisineId": "666a7745ef49b6d22376851c",
                    "name": "English"
                }
            ],
            "id": "6683e95b9912a5ce6823e327",
            "createdBy": "",
            "createdAt": "2024-07-02T17:19:47.274+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:36:52.416+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/4a1aa379-14c5-4bf5-956b-4cdd8532ae00/public"
    },
    {
        "id": "6683ea7b9912a5ce6823e328",
        "locationRestaurant": {
            "company_ID": "66b5a4b6365ba8a0be84ac73",
            "locationName": "Olive Bar & Kitchen",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Delhi",
            "city": "New Delhi",
            "zipcode": "11003",
            "geoPoints": {
                "longitude": 77.209,
                "latitude": 28.6139
            },
            "phoneNumber": "(123) 354-378-3773",
            "email": "test2@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kabul",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "00:09:00",
                            "endTime": "03:44:00"
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "03:30:00",
                            "endTime": "13:13:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "13:47:00",
                            "endTime": "18:40:00"
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "03:22:00",
                            "endTime": "22:21:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/72d8b928-38c5-4baf-a283-a416d4715900/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666ae28e7f2bbcfc6efb0d14",
                    "name": "Chinese"
                }
            ],
            "id": "6683ea7b9912a5ce6823e328",
            "createdBy": "",
            "createdAt": "2024-07-02T17:24:35.627+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:37:46.778+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/4a1aa379-14c5-4bf5-956b-4cdd8532ae00/public"
    },
    {
        "id": "6697c5840f0a77c5437a965e",
        "locationRestaurant": {
            "company_ID": "66b5a4b6365ba8a0be84ac73",
            "locationName": "Farzi Cafe",
            "address": {
                "line1": "101 Pine Street",
                "line2": "Unit 12C"
            },
            "country": "India",
            "state": "Delhi",
            "city": "New Delhi",
            "zipcode": "11000",
            "geoPoints": {
                "longitude": 77.209,
                "latitude": 28.6139
            },
            "phoneNumber": "(123) 345-534-5896",
            "email": "test2@gmail.com",
            "services": {
                "pickUp": true,
                "delivery": false,
                "dineIn": false
            },
            "timezone": "Asia/Kabul",
            "visible": true,
            "validDays": [
                {
                    "day": 1,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "01:29:00",
                            "endTime": "19:53:00"
                        }
                    ]
                },
                {
                    "day": 2,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "14:30:00",
                            "endTime": "17:53:00"
                        }
                    ]
                },
                {
                    "day": 3,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 4,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "05:26:00",
                            "endTime": "14:03:00"
                        }
                    ]
                },
                {
                    "day": 5,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "17:10:00",
                            "endTime": "19:36:00"
                        }
                    ]
                },
                {
                    "day": 6,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": null,
                            "endTime": null
                        }
                    ]
                },
                {
                    "day": 7,
                    "hasAdded": false,
                    "operatingTimes": [
                        {
                            "startTime": "00:41:00",
                            "endTime": "04:16:00"
                        }
                    ]
                }
            ],
            "imageURL": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/c85056e0-0d0f-413d-62c2-ff13f53a2b00/public",
            "imageIconURL": "",
            "cuisines": [
                {
                    "cuisineId": "666a7745ef49b6d22376851b",
                    "name": "Italian"
                }
            ],
            "id": "6697c5840f0a77c5437a965e",
            "createdBy": "",
            "createdAt": "2024-07-17T18:52:11.986+05:30",
            "updatedBy": "",
            "updatedAt": "2024-08-07T12:38:31.857+05:30",
            "isActive": true
        },
        "foodImageUri": "https://imagedelivery.net/PSRp5MxEH3h6KRwrT5i0dg/4a1aa379-14c5-4bf5-956b-4cdd8532ae00/public"
    }
]
// {!isWeb ? (
// cardDataapp?.length > 0 &&
//     cardDataapp?.slice(0, visibleCount)?.map((item, i) => {
//         const filteredValidDays = filterValidDays(item?.locationRestaurant?.validDays);
//         const fullAddress = `${item?.locationRestaurant?.address?.line1 || ''}, ${item?.locationRestaurant?.address?.line2 || ''}`;

//         return (
//             <Card key={i} containerStyle={styles.card} >
//                 <TouchableOpacity onPress={() => !item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && setAlertVisible(true)} >
//                     {/* <Text>{item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && "KKKKKKKK"}</Text> */}
//                     {/* {item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) ? */}
//                     <Image
//                         source={{ uri: item?.foodImageUri }}
//                         style={styles.restaurantImage}
//                     />
//                     <View style={styles.restroHeading}>
//                         {/* <TouchableOpacity onPress={() => { item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) && navigation.navigate('Menu', { id: item?.locationRestaurant?.company_ID }) }}> */}
//                         <TouchableOpacity onPress={() => { navigation.navigate('Menu', { locationId: item?.id }) }}>
//                             <Image
//                                 source={{ uri: item?.locationRestaurant?.imageURL }}
//                                 style={styles.cardLogo}
//                             />
//                         </TouchableOpacity>
//                         <View style={styles.deliveryOptions}>
//                             {item?.locationRestaurant?.services.delivery === true &&
//                                 <>
//                                     {/* item?.locationRestaurant?.validDays?.some((item) => item?.hasAdded) ? */}
//                                     <Image
//                                         source={require("../../images/scooter.png")}
//                                         style={styles.cardHeadingIcon}
//                                     />
//                                     <Text style={styles.smalltitle}>Delivery</Text>
//                                 </>
//                             }
//                             {/* {item?.locationRestaurant?.services.pickUp === true && */}
//                             <>
//                                 <Image
//                                     source={require("../../images/takeaway.png")}
//                                     style={styles.cardHeadingIcon}
//                                 />
//                                 <Text style={styles.smalltitle}>Pickup</Text>
//                             </>
//                             {/* } */}
//                         </View>
//                     </View>
//                     <View style={styles.locationPart}>
//                         {/* <Image source={item.logo} style={styles.cardLogo} /> */}
//                         <View style={{ flex: 1 }}>
//                             <View style={styles.Time}>
//                                 {filteredValidDays.slice(0, 2).map((dayItem, index) => (
//                                     <View
//                                         key={index}
//                                         style={{
//                                             flex: 1,
//                                             flexDirection: "row",
//                                             marginVertical: 3,
//                                         }}
//                                     >
//                                         <Image
//                                             source={require("../../images/clock.png")}
//                                             style={[
//                                                 styles.cardHeadingIcon,
//                                                 { width: 16, height: 16, marginLeft: 15 },
//                                             ]}
//                                         />
//                                         <Text style={{ marginLeft: 4 }}>
//                                             {`${moment(
//                                                 dayItem?.operatingTimes?.[0]?.startTime,
//                                                 "HH:mm:ss"
//                                             ).format("hh:mm A")
//                                                 } - ${moment(
//                                                     dayItem?.operatingTimes?.[0]?.endTime,
//                                                     "HH:mm:ss"
//                                                 ).format("hh:mm A")
//                                                 } `}
//                                         </Text>
//                                     </View>
//                                 ))}
//                             </View>
//                             <View style={{ marginTop: filteredValidDays.length === 0 ? 45 : filteredValidDays.length === 1 ? 23 : 0 }}>
//                                 <View style={styles.addressLocation}>
//                                     <Image
//                                         source={require("../../images/gps.png")}
//                                         style={styles.cardHeadingIcon}
//                                     />
//                                     <Popover
//                                         from={
//                                             <TouchableOpacity>
//                                                 <Text>
//                                                     {/* {item?.locationRestaurant?.address.length > 20
//                                                     ? `${item?.locationRestaurant?.address.slice(0, 20)}...`
//                                                     : item?.locationRestaurant?.address}{" "} */}
//                                                     {fullAddress.length > 20
//                                                         ? `${fullAddress.slice(0, 20)}...`
//                                                         : fullAddress}
//                                                 </Text>
//                                             </TouchableOpacity>
//                                         }
//                                     >
//                                         <Text style={styles.tooltipContainer}>
//                                             {item?.locationRestaurant?.address?.line1},{item?.locationRestaurant?.address?.line2}
//                                         </Text>
//                                     </Popover>
//                                 </View>
//                             </View>
//                         </View>
//                     </View>
//                 </TouchableOpacity>
//             </Card>
//         );
//     })
// ) : (
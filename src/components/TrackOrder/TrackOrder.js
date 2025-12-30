import React, { useContext } from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import Footer from '../footer/footer'
import { AuthContext } from '../../context/AuthProvider'
import { Card } from 'react-native-paper'
import ActionBtn from '../commonComponents/ActionBtn'
import { TouchableOpacity } from 'react-native'

const TrackOrder = () => {
    const { isWeb, variable, setHomeScreenScrollEnabled, addToCart, setAddToCart } = useContext(AuthContext)


    const styles = StyleSheet.create({
        card: {
            borderRadius: 15,
            paddingVertical: 15,
            paddingHorizontal: 10,
            zIndex: -1,
            marginVertical: 20,
            backgroundColor: "#fff"
        },
        cardHeader: {
            flexDirection: isWeb ? "row" : "column",
            justifyContent: "space-between",
            margin: 10,
            borderBottomColor: "#ccc",
            borderBottomWidth: 1,
            paddingVertical: 10
        },
        cardContent: {
            flexDirection: isWeb ? "row" : "column",
            justifyContent: "space-between",
            margin: 10
        },
        container: {
            flexDirection: 'column',
            alignItems: 'flex-start',
            paddingVertical: 20,
        },
        stepContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        circleFilled: {
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: '#FF6347', // You can change this color
            borderWidth: 2,
            borderColor: '#ddd',
            marginRight: 10,
        },
        circleEmpty: {
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: '#fff',
            borderWidth: 2,
            borderColor: '#FF6347',
            marginRight: 10,
        },
        stepText: {
            fontSize: 16,
            fontWeight: 'bold',
        },
        line: {
            height: 40,
            width: 1,
            backgroundColor: '#ccc',
            marginLeft: 10
        },
        activeIcon: {
            backgroundColor: '#fff',
            borderColor: '#ff6b6b',
            borderWidth: 1,
        },
        activeInnerIcon: {
            backgroundColor: '#ff6b6b',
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
            marginRight: 4,
            borderColor: '#ccc',
            borderWidth: 1,
        },
        middleIcon: {
            width: 10,
            height: 10,
            borderRadius: 9,
            backgroundColor: '#ccc',

        },
    });


    return (
        <ScrollView>
            <View style={{ padding: 40 }}>
                <View style={{ height: 3, width: 70, backgroundColor: "#d4d4d4", borderRadius: 30, marginTop: 15 }}>
                    <View style={{ height: 3, width: 30, backgroundColor: variable.color.red, borderRadius: 30 }}></View>
                </View>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>Track Order</Text>
                <Text style={{ fontSize: 14, fontWeight: '400', marginTop: 3 }}>View your order history and check your delivery status for item.</Text>
                <Card style={styles.card}>

                    <View style={styles.cardHeader}>
                        <View>
                            <Text style={{ fontWeight: "bold" }}>#5621054</Text>
                            <Text style={{ fontWeight: "400" }}>Placed on 25 july 2024 | 2:30PM</Text>
                        </View>
                        <View style={{ marginTop: isWeb ? 0 : 10 }}>
                            <ActionBtn
                                label="Delivery"
                                size="xl"
                                color={variable.color.lightYellow}
                                btnColor={variable.color.red}
                                onPress={() => VerifyOtp()}
                            />
                        </View>
                    </View>
                    <View style={styles.cardContent}>
                        <View style={{ width: "60%", flexDirection: isWeb ? "row" : "column", justifyContent: "flex-start", alignItems: "flex-start" }}>
                            <View>
                                <Image source={require('../../images/3.png')} style={{ height: 100, width: 100, resizeMode: "contain" }} />

                            </View>
                            <View style={{ paddingLeft: 10 }}>
                                <View style={{ marginTop: 15, width: isWeb ? 150 : 200 }}>
                                    <Text style={{ fontWeight: "bold", fontSize: 22, marginBottom: 5 }}>Veg Alfredo</Text>
                                    <Text style={{ fontWeight: "400", color: "#5b5959ba" }}>Removable item with Tomato  Subsitute with Spaghetti Add-on  Coke</Text>

                                </View>
                                <View style={{ marginTop: 15, width: isWeb ? 150 : 200 }}>
                                    <Text style={{ fontWeight: "bold", fontSize: 22, marginBottom: 5 }}>Your Address</Text>
                                    <Text style={{ fontWeight: "400", color: "#5b5959ba" }}>93, Songbird cir, blackvilla, South  Carolina, USA-29817</Text>
                                </View>
                            </View>
                        </View>
                        <View style={{ width: "40%" }}><View style={styles.container}>
                            {/* Step 1 */}
                            <View style={styles.stepContainer}>
                                {/* <View style={styles.circleFilled} /> */}
                                <TouchableOpacity
                                    style={[
                                        styles.iconWrapper,
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.middleIcon,
                                            styles.activeInnerIcon,
                                        ]}
                                    />
                                </TouchableOpacity>
                                <Text style={styles.stepText}>Order Accepted</Text>
                            </View>

                            {/* Line */}
                            <View style={styles.line} />

                            {/* Step 2 */}
                            <View style={styles.stepContainer}>
                                {/* <View style={styles.circleFilled} /> */}
                                <TouchableOpacity
                                    style={[
                                        styles.iconWrapper,
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.middleIcon,
                                            styles.activeInnerIcon,
                                        ]}
                                    />
                                </TouchableOpacity>
                                <Text style={styles.stepText}>Cooking</Text>
                            </View>

                            {/* Line */}
                            <View style={styles.line} />

                            {/* Step 3 */}
                            <View style={styles.stepContainer}>
                                {/* <View style={styles.circleFilled} /> */}
                                <TouchableOpacity
                                    style={[
                                        styles.iconWrapper,
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.middleIcon,
                                            styles.activeInnerIcon,
                                        ]}
                                    />
                                </TouchableOpacity>
                                <Text style={styles.stepText}>Preparing</Text>
                            </View>

                            {/* Line */}
                            <View style={styles.line} />

                            {/* Step 4 */}
                            <View style={styles.stepContainer}>
                                {/* <View style={styles.circleEmpty} /> */}
                                <TouchableOpacity
                                    style={[
                                        styles.iconWrapper,
                                    ]}
                                >
                                    {/* <View
                                        style={[
                                            styles.middleIcon,
                                            styles.activeInnerIcon,
                                        ]}
                                    /> */}
                                </TouchableOpacity>
                                <Text style={styles.stepText}>Out for Delivery</Text>
                            </View>
                        </View></View>
                    </View>
                </Card>
            </View>
            <Footer />
        </ScrollView>
    )
}

export default TrackOrder

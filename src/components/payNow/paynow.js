import React, { useContext, useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Image,
    Button,
    Modal,
    ImageBackground,
    Platform,
} from "react-native";
import Footer from "../footer/footer";
import ActionBtn from "../commonComponents/ActionBtn";
import { AuthContext } from "../../context/AuthProvider";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";
import DatePicker from 'react-datepicker';
import { Picker } from '@react-native-picker/picker';
import 'react-datepicker/dist/react-datepicker.css';

import './paynow.css'
import { constant } from "../../constant";

const Paynow = () => {
    const { isWeb, variable, setUserDetails } = useContext(AuthContext);

    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [regphoneNumber, setRegPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [selectOption, setSelectOption] = useState("As Guest");
    const [currentStep, setCurrentStep] = useState([0]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [guestModal, setGuestModal] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const [date, setDate] = useState(new Date());
    const [startDate, setStartDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const [openOtp, setOpenOtp] = useState(false);
    const [guestDetail, setGuestDetail] = useState({
        firstName: "",
        lastName: "",
        address: "",
        country: "",
        state: "",
        city: "",
        email: "",
        phoneNumber: "",
        zipCode: ""
    });



    const [addresses, setAddresses] = useState([
        {
            id: 1,
            firstname: "Smith",
            lastname: "Jones",
            address: "93 Songbird Cir, Blackville, SC",
            country: "South",
            state: "carolina",
            city: "usa",
            zip: 345678,
            phone: "+33 (907) 555-0101",
            type: "Home",
        },
        {
            id: 2,
            firstname: "Kin",
            lastname: "Jones",
            address: "102 Songbird Cir, Blackville, SC",
            country: "South",
            state: "carolina",
            city: "usa",
            zip: 345678,
            phone: "+33 (907) 555-0101",
            type: "Home",
        },
        {
            id: 3,
            firstname: "Jones",
            lastname: "Jones",
            address: "193 Songbird Cir, Blackville, SC",
            country: "South",
            state: "carolina",
            city: "usa",
            zip: 345678,
            phone: "+33 (907) 555-0101",
            type: "Office",
        },
    ]);
    const cartData = useSelector((state) => state?.cartDetails?.data?.data);
    const steps = [
        {
            title: "Account",
            img: require("../../images/user1.png"),
            activeImg: require("../../images/userOrange.png"),
        },
        {
            title: "Address",
            img: require("../../images/location-active.png"),
            activeImg: require("../../images/location-activeOrang.png"),
        },
        {
            title: "Payment",
            img: require("../../images/wallet-add-active.png"),
            activeImg: require("../../images/wallet-add-activeOrange.png"),
        },
        {
            title: "Confirm",
            img: require("../../images/verify.png"),
            activeImg: require("../../images/verifyOrange.png"),
        },
    ];

    const AddCustomeInfo = async () => {
        try {
            const getCartId = await AsyncStorage.getItem("cartId")

            const payload = guestDetail


            const response = await axios.post(`${constant?.baseUrl}/CustomerInfo/add-customer-info?cartID=${getCartId}`, payload)
            if (response.status === 200) {
                await AsyncStorage.setItem("userId", response?.data);
                setUserDetails(guestDetail)
            }

        } catch (error) {

        }
    }
    const handleNextStep = (index) => {
        // Check if the current step is already in the array
        setActiveStep((pre) => pre + 1);
        if (!currentStep.includes(index)) {
            setCurrentStep((prevSteps) => [...prevSteps, index]); // Push the new step into the array
        }
    };

    console.log("verify", activeStep, currentStep);

    const SentOtp = async () => {

        try {
            const user = await AsyncStorage.getItem("userId");

            const response = await axios.post(
                `${constant?.baseUrl}/Otp/send-otp?email=${email}&CustomerId=${user}`
            );
        } catch (error) {
            console.log(error);
        }
    };
    const VerifyOtp = async () => {
        try {
            const user = await AsyncStorage.getItem("userId");
            const response = await axios.post(
                `${constant?.baseUrl}/Otp/verify-customer?CustomerId=${user}&otp=${otp}`
            );
            if (response.status === 200) {
                // handleNextStep(currentStep.length);
                AddCustomeInfo();
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleAddAddress = () => {
        // Add the new address to the list
        setAddresses([...addresses, { id: addresses.length + 1, ...guestDetail }]);
        // Reset the modal
        setIsModalVisible(false);
        setGuestDetail({
            name: "",
            address: "",
            country: "",
            state: "",
            city: "",
            zip: "",
            phone: "",
            type: "",
        });
    };


    const handleGuestOtpsent = () => {
        SentOtp()
        setOpenOtp(true)
    }

    useEffect(() => {
        AddCustomeInfo()
    }, [])
    const styles = StyleSheet.create({
        container: {
            flexDirection: isWeb ? "row" : "column",
            padding: 20,
            backgroundColor: "#F5F5F5",
            paddingTop: 40,
        },
        loginContainer: {
            flex: 1,
            marginRight: isWeb ? 20 : 0,
            padding: 25,
            backgroundColor: "#fff",
            borderRadius: 10,
        },
        stepIndicator: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 20,
        },
        step: {
            fontSize: 14,
            color: "#ccc",
        },
        stepActive: {
            fontSize: 14,
            color: "#FA541C",
        },
        title: {
            fontSize: 16,
            fontWeight: "bold",
            marginBottom: 20,
            textAlign: "center",
            marginTop: isWeb ? undefined : 20
        },
        buttonContainer: {
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 30,
        },
        button: {
            backgroundColor: "#FA541C",
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 5,
        },
        buttonText: {
            color: "#fff",
            fontSize: 14,
        },
        input: {
            borderColor: "#ccc",
            borderWidth: 1,
            borderRadius: 5,
            padding: 10,
            width: isWeb ? "60%" : "64%",
        },
        otpContainer: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
        },
        otpButton: {
            backgroundColor: "#FFB800",
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 5,
        },
        otpButtonText: {
            color: "#fff",
        },
        nextButton: {
            backgroundColor: "#FA541C",
            paddingVertical: 10,
            marginTop: 20,
            borderRadius: 5,
        },
        nextButtonText: {
            color: "#fff",
            textAlign: "center",
            fontSize: 16,
        },
        cartContainer: {
            flex: 1,
            padding: 20,
            backgroundColor: "#fff",
            borderRadius: 10,
        },
        cartTitle: {
            fontSize: variable.font.font23,
            fontWeight: "bold",
            marginBottom: 20,
        },
        cartItem: {
            marginBottom: 20,
        },
        itemTitle: {
            fontSize: 16,
            fontWeight: "bold",
        },
        itemPrice: {
            color: "#FA541C",
            fontSize: 16,
            fontWeight: "bold",
        },
        itemDetails: {
            color: "#666",
        },
        billDetails: {
            marginTop: 20,
        },
        billText: {
            flexDirection: "row",
            justifyContent: "space-between",
            fontSize: 14,
            marginBottom: 5,
        },
        summaryBg: {
            flex: 1,
            padding: 20,
            backgroundColor: "#fff",
            borderRadius: 10,
            height: isWeb ? "100%" : undefined,
            width: isWeb ? "100%" : undefined,
            resizeMode: "stretch",
        },
        stepContainer: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
        },
        stepWrapper: {
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
        },
        circle: {
            height: isWeb ? 50 : 45,
            width: isWeb ? 50 : 45,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 2,
        },
        activeCircle: {
            borderColor: "#f17452", // Orange color for active step
            borderStyle: "dashed",
        },
        inactiveCircle: {
            borderColor: "#c4c4c4", // Gray color for inactive step
            borderStyle: "dashed",
        },
        icon: {
            width: isWeb ? 30 : 20,
            height: isWeb ? 30 : 20,
        },
        activeText: {
            color: "#f17452", // Orange color for active text
            marginTop: 5,
            fontSize: isWeb ? 14 : 12
        },
        inactiveText: {
            fontSize: isWeb ? 14 : 12,
            color: "#c4c4c4", // Gray color for inactive text
            marginTop: 5,
        },
        dashedLine: {
            position: "absolute",
            top: isWeb ? 25 : 18,
            left: 52, // Adjust based on icon size
            width: isWeb ? 155 : 20, // Adjust based on spacing between steps
            height: 2,
            borderStyle: "dashed",
            borderBottomWidth: 2,
            // borderBottomColor: '#c4c4c4', // Line color
        },
        activeDashedLine: {
            borderColor: "#f17452", // Orange color for active step's right-side line
        },
        inactiveDashedLine: {
            borderColor: "#c4c4c4", // Gray color for inactive steps
        },
        datePicker: {
            width: "92%",
            borderRadius: 5,
            padding: 11,
            borderWidth: 1,
            borderColor: "#cccccc"
        },
        container1: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        datePicker1: {
            width: 300,  // Set your custom width here
            height: 200, // Set your custom height here
        },
    });

    const addressStyles = StyleSheet.create({
        container: {
            // padding: 16,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
        },
        card: {
            backgroundColor: "#fff",
            marginBottom: 16,
            borderRadius: 8,
            borderWidth: 1,
            justifyContent: "center",
            borderColor: "#ddd",
            width: "48%",
        },
        cardTitle: {
            fontSize: 16,
            fontWeight: "bold",
        },
        addCard: {
            backgroundColor: "#ff7f50",
            padding: 16,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#ddd",
        },
        addCardText: {
            color: "#fff",
            fontWeight: "bold",
        },
        modalContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
        },
        modalContent: {
            width: 300,
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 8,
        },
        input: {
            borderBottomWidth: 1,
            marginBottom: 12,
            padding: 8,
        },
        closeButtonCircle: {
            position: "absolute",
            top: -18, // Adjust position
            right: -25, // Adjust position
            backgroundColor: variable.color.red, // Red background for the circle
            width: 60, // Width of the circle
            height: 60, // Height of the circle
            borderRadius: 100, // To make it circular
            justifyContent: "center",
            alignItems: "flex-start",
            padding: 14,
            paddingTop: 20,
        },
        closeButtonText: {
            color: "#ffffff", // White text color for the "X"
            fontWeight: "bold",
            fontSize: 18,
        },
        modalContent: {
            backgroundColor: "white",
            borderRadius: 10,
            padding: 20,
            width: isWeb ? "50%" : "90%",
            height: 430,
            overflowY: "auto",
            overflowX: "hidden",
        },
        modalTitle: {
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
            textAlign: "left",
        },
        input: {
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 5,
            padding: 10,
            marginBottom: 10,
        },
        row: {
            flexDirection: "row",
            justifyContent: "space-between",
        },
        buttonRow: {
            flexDirection: isWeb ? "row" : "column",
            justifyContent: "flex-end",
            marginTop: 20,
        },
    });

    return (
        <ScrollView>
            <View style={styles.container}>
                <View style={{ width: isWeb ? "60%" : "100%" }}>
                    {/* Account / Login Section */}
                    <View style={styles.loginContainer}>
                        <View style={styles.stepContainer}>
                            {steps.map((step, index) => (
                                <View key={index} style={styles.stepWrapper}>
                                    <View
                                        style={[
                                            styles.circle,
                                            currentStep.includes(index)
                                                ? styles.activeCircle
                                                : styles.inactiveCircle,
                                        ]}
                                    >
                                        <Image
                                            source={
                                                currentStep.includes(index) ? step.activeImg : step.img
                                            }
                                            style={styles.icon}
                                        />
                                    </View>

                                    <Text
                                        style={
                                            currentStep.includes(index)
                                                ? styles.activeText
                                                : styles.inactiveText
                                        }
                                    >
                                        {step.title}
                                    </Text>

                                    {index !== steps.length - 1 && (
                                        <View
                                            style={[
                                                styles.dashedLine,
                                                currentStep.includes(index)
                                                    ? styles.activeDashedLine
                                                    : styles.inactiveDashedLine,
                                            ]}
                                        ></View>
                                    )}
                                </View>
                            ))}
                        </View>

                        {activeStep === 0 && (
                            <>
                                <Text style={styles.title}>
                                    To place your order now, log in to your existing account or
                                    sign up
                                </Text>

                                {/* Login Buttons */}
                                <View style={styles.buttonContainer}>
                                    <View style={{ marginHorizontal: 10 }}>
                                        <ActionBtn
                                            label="Log In"
                                            size="md"
                                            btnColor={
                                                selectOption === "Log In"
                                                    ? variable.color.lightYellow
                                                    : variable.color.white
                                            }
                                            borderColor={
                                                selectOption !== "Log In" && variable.color.red
                                            }
                                            color={variable.color.red}
                                            onPress={() => setSelectOption("Log In")}
                                        />
                                    </View>

                                    <View style={{ marginHorizontal: 10 }}>
                                        <ActionBtn
                                            label="Sign Up"
                                            size="md"
                                            color={variable.color.red}
                                            btnColor={
                                                selectOption === "Sign Up"
                                                    ? variable.color.lightYellow
                                                    : variable.color.white
                                            }
                                            borderColor={
                                                selectOption !== "Sign Up" && variable.color.red
                                            }
                                            onPress={() => setSelectOption("Sign Up")}
                                        />
                                    </View>

                                    <View style={{ marginHorizontal: 10 }}>
                                        <ActionBtn
                                            label="As Guest"
                                            size="md"
                                            color={variable.color.red}
                                            btnColor={
                                                selectOption === "As Guest"
                                                    ? variable.color.lightYellow
                                                    : variable.color.white
                                            }
                                            borderColor={
                                                selectOption !== "As Guest" && variable.color.red
                                            }
                                            onPress={() => { setSelectOption("As Guest"); setGuestModal(true) }}
                                        />
                                    </View>
                                </View>
                                {/* Phone Number and OTP Input */}
                                {selectOption === "Log In" &&
                                    <>
                                        <Text
                                            style={{ marginBottom: 5, marginLeft: 2, fontWeight: "bold" }}
                                        >
                                            Email
                                        </Text>
                                        <View style={styles.otpContainer}>
                                            <TextInput
                                                style={styles.input}
                                                value={email}
                                                onChangeText={setEmail}
                                            />

                                            <View style={{ width: isWeb ? "36%" : "32%", paddingLeft: 5 }}>
                                                <ActionBtn
                                                    label="Share OTP"
                                                    size={"md"}
                                                    fontSize={variable.font.font12}
                                                    color={variable.color.red}
                                                    btnColor={variable.color.white}
                                                    borderColor={variable.color.red}
                                                    onPress={() => SentOtp()}
                                                />
                                            </View>
                                        </View>
                                        <Text
                                            style={{ marginBottom: 5, marginLeft: 2, fontWeight: "bold" }}
                                        >
                                            Enter OTP
                                        </Text>
                                        <View style={styles.otpContainer}>
                                            <TextInput
                                                style={styles.input}
                                                keyboardType="number-pad"
                                                value={otp}
                                                onChangeText={setOtp}
                                            />

                                            <View style={{ width: isWeb ? "36%" : "32%", paddingLeft: 5 }}>
                                                <ActionBtn
                                                    label="Next"
                                                    size={isWeb ? "xl" : "md"}
                                                    fontSize={variable.font.font12}
                                                    color={variable.color.lightYellow}
                                                    btnColor={variable.color.red}
                                                    onPress={() => VerifyOtp()}
                                                />
                                            </View>
                                        </View>
                                    </>
                                }
                                {selectOption === "Sign Up" &&
                                    <>
                                        <View style={styles.otpContainer}>

                                            <View style={{ flexDirection: isWeb ? "row" : "column", width: isWeb ? "60%" : "64%", justifyContent: isWeb ? "space-between" : "flex-start" }}>

                                                <View sty={{ width: "50%" }}>

                                                    <Text
                                                        style={{ marginBottom: 5, marginLeft: 2, fontWeight: "bold" }}
                                                    >
                                                        Username
                                                    </Text>
                                                    <TextInput
                                                        style={[styles.input, { width: "100%" }]}
                                                        value={username}
                                                        onChangeText={setUsername}
                                                    />
                                                </View>
                                                <View sty={{ width: "50%" }}>

                                                    <Text
                                                        style={{ marginBottom: 5, marginLeft: 2, fontWeight: "bold" }}
                                                    >
                                                        Phone No.
                                                    </Text>
                                                    <TextInput
                                                        style={[styles.input, { width: "100%" }]}
                                                        value={regphoneNumber}
                                                        onChangeText={setRegPhoneNumber}
                                                    />
                                                </View>

                                            </View>
                                            <View style={{ width: isWeb ? "36%" : "30%", placeSelf: isWeb ? "" : "end" }}>
                                                <ActionBtn
                                                    label="Share OTP"
                                                    size="md"
                                                    color={variable.color.red}
                                                    btnColor={variable.color.white}
                                                    borderColor={variable.color.red}
                                                    onPress={() => SentOtp()}
                                                />
                                            </View>
                                        </View>
                                        <Text
                                            style={{ marginBottom: 5, marginLeft: 2, fontWeight: "bold" }}
                                        >
                                            Enter OTP
                                        </Text>
                                        <View style={styles.otpContainer}>
                                            <TextInput
                                                style={styles.input}
                                                keyboardType="number-pad"
                                                value={otp}
                                                onChangeText={setOtp}
                                            />

                                            <View style={{ width: isWeb ? "36%" : "30%" }}>
                                                <ActionBtn
                                                    label="Next"
                                                    size={isWeb ? "xl" : "md"}
                                                    color={variable.color.lightYellow}
                                                    btnColor={variable.color.red}
                                                    onPress={() => VerifyOtp()}
                                                />
                                            </View>
                                        </View>
                                    </>
                                }
                                {/* Guest modal */}
                                {/* <Modal
                                    visible={guestModal}
                                    animationType="slide"
                                    transparent={true}
                                >
                                    <View style={[addressStyles.modalContainer, { height: "80%", width: "90%" }]}>
                                        <ScrollView>
                                            <View style={addressStyles.modalContent}>
                                                <Text style={addressStyles.modalTitle}>
                                                    Your Details
                                                </Text>
                                                <TouchableOpacity
                                                    style={addressStyles.closeButtonCircle}
                                                    onPress={() => setGuestModal(false)}
                                                >
                                                    <Text style={addressStyles.closeButtonText}>X</Text>
                                                </TouchableOpacity>
                                                <View style={[addressStyles.row, { flexDirection: isWeb ? "row" : "column" }]}>
                                                    <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            First name
                                                        </Text>
                                                        <TextInput
                                                            value={guestDetail.firstName}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({
                                                                    ...guestDetail,
                                                                    firstName: text,
                                                                })
                                                            }
                                                            style={[addressStyles.input, { width: "100%" }]}
                                                        />
                                                    </View>
                                                    <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Last name
                                                        </Text>
                                                        <TextInput
                                                            value={guestDetail.lastName}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({ ...guestDetail, lastName: text })
                                                            }
                                                            style={addressStyles.input}
                                                        />
                                                    </View>
                                                    <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                        <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                            Address
                                                        </Text>
                                                        <TextInput
                                                            value={guestDetail.address}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({ ...guestDetail, address: text })
                                                            }
                                                            style={[addressStyles.input, { width: "100%" }]}
                                                        />
                                                    </View>
                                                    <View style={[addressStyles.row, { flexDirection: isWeb ? "row" : "column" }]}>

                                                        <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                            <Text
                                                                style={{ fontWeight: "500", paddingBottom: 5 }}
                                                            >
                                                                Select State
                                                            </Text>
                                                            <Picker
                                                                selectedValue={guestDetail.state}
                                                                style={[addressStyles.input]}
                                                                onValueChange={(itemValue) =>
                                                                    setGuestDetail({
                                                                        ...guestDetail,
                                                                        state: itemValue,
                                                                    })
                                                                }
                                                            >
                                                                <Picker.Item label="Select State" value="" />
                                                                <Picker.Item label="California" value="california" />
                                                                <Picker.Item label="Texas" value="texas" />
                                                            </Picker>
                                                        </View>
                                                        <View style={{ width: "48%" }}>
                                                            <Text
                                                                style={{ fontWeight: "500", paddingBottom: 5 }}
                                                            >
                                                                Select City
                                                            </Text>
                                                            <Picker
                                                                selectedValue={guestDetail.city}
                                                                style={[addressStyles.input]}
                                                                onValueChange={(itemValue) =>
                                                                    setGuestDetail({
                                                                        ...guestDetail,
                                                                        city: itemValue,
                                                                    })
                                                                }
                                                            >
                                                                <Picker.Item label="Select City " value="" />
                                                                <Picker.Item label="Los Angeles" value="Los Angeles" />
                                                                <Picker.Item label="San Francisco" value="San Francisco" />
                                                            </Picker>
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>
                                        </ScrollView>
                                    </View>
                                </Modal> */}

                                <Modal
                                    visible={guestModal}
                                    animationType="slide"
                                    transparent={true}
                                >
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
                                        <View style={{ width: '90%', maxHeight: '80%', backgroundColor: 'white', borderRadius: 10, padding: 20 }}>
                                            <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                                                <View style={addressStyles.modalContainer}>
                                                    <View style={addressStyles.modalContent}>
                                                        <Text style={addressStyles.modalTitle}>Your Details</Text>

                                                        <TouchableOpacity
                                                            style={addressStyles.closeButtonCircle}
                                                            onPress={() => setGuestModal(false)}
                                                        >
                                                            <Text style={addressStyles.closeButtonText}>X</Text>
                                                        </TouchableOpacity>

                                                        <View style={[addressStyles.row, { flexDirection: isWeb ? "row" : "column" }]}>
                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>First name</Text>
                                                                <TextInput
                                                                    value={guestDetail.firstName}
                                                                    onChangeText={(text) => setGuestDetail({ ...guestDetail, firstName: text })}
                                                                    style={[addressStyles.input, { width: "100%" }]}
                                                                />
                                                            </View>

                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>Last name</Text>
                                                                <TextInput
                                                                    value={guestDetail.lastName}
                                                                    onChangeText={(text) => setGuestDetail({ ...guestDetail, lastName: text })}
                                                                    style={addressStyles.input}
                                                                />
                                                            </View>

                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>Address</Text>
                                                                <TextInput
                                                                    value={guestDetail.address}
                                                                    onChangeText={(text) => setGuestDetail({ ...guestDetail, address: text })}
                                                                    style={[addressStyles.input, { width: "100%" }]}
                                                                />
                                                            </View>


                                                        </View>
                                                        <View style={[addressStyles.row, { flexDirection: isWeb ? "row" : "column" }]}>
                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>Select State</Text>
                                                                <Picker
                                                                    selectedValue={guestDetail.state}
                                                                    style={[addressStyles.input]}
                                                                    onValueChange={(itemValue) =>
                                                                        setGuestDetail({ ...guestDetail, state: itemValue })
                                                                    }
                                                                >
                                                                    <Picker.Item label="Select State" value="" />
                                                                    <Picker.Item label="California" value="california" />
                                                                    <Picker.Item label="Texas" value="texas" />
                                                                </Picker>
                                                            </View>

                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>Select City</Text>
                                                                <Picker
                                                                    selectedValue={guestDetail.city}
                                                                    style={[addressStyles.input]}
                                                                    onValueChange={(itemValue) =>
                                                                        setGuestDetail({ ...guestDetail, city: itemValue })
                                                                    }
                                                                >
                                                                    <Picker.Item label="Select City" value="" />
                                                                    <Picker.Item label="Los Angeles" value="Los Angeles" />
                                                                    <Picker.Item label="San Francisco" value="San Francisco" />
                                                                </Picker>
                                                            </View>
                                                        </View>
                                                        <View style={[addressStyles.row, { flexDirection: isWeb ? "row" : "column" }]}>
                                                            <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                <Text
                                                                    style={{ fontWeight: "500", paddingBottom: 5 }}
                                                                >
                                                                    Phone no
                                                                </Text>

                                                                <TextInput
                                                                    value={guestDetail.phone}
                                                                    onChangeText={(text) =>
                                                                        setGuestDetail({ ...guestDetail, phoneNumber: text })
                                                                    }
                                                                    // value={email}
                                                                    // onChangeText={setEmail}
                                                                    style={[addressStyles.input, { width: "100%" }]}
                                                                />
                                                            </View>
                                                            {
                                                                openOtp &&
                                                                <View style={{ width: isWeb ? "48%" : "100%" }}>
                                                                    <Text
                                                                        style={{ fontWeight: "500", paddingBottom: 5 }}
                                                                    >
                                                                        Enter Otp
                                                                    </Text>

                                                                    <TextInput
                                                                        // value={guestDetail.enterOtp}
                                                                        // onChangeText={(text) =>
                                                                        //     setGuestDetail({ ...guestDetail, enterOtp: text })
                                                                        // }
                                                                        value={otp}
                                                                        onChangeText={setOtp}
                                                                        style={[addressStyles.input, { width: "100%" }]}
                                                                    />
                                                                </View>
                                                            }
                                                        </View>
                                                        <View style={addressStyles.buttonRow}>

                                                            {!openOtp &&
                                                                <View style={{ marginHorizontal: 10 }}>
                                                                    <ActionBtn
                                                                        label="SUBMIT"
                                                                        size="md"
                                                                        radius={0}
                                                                        btnColor={variable.color.red}
                                                                        color={variable.color.lightYellow}
                                                                        // onPress={handleAddAddress}
                                                                        onPress={() => handleGuestOtpsent()}
                                                                    />
                                                                </View>
                                                            }
                                                            {openOtp &&
                                                                <>
                                                                    <View style={{ marginHorizontal: 10 }}>
                                                                        <ActionBtn
                                                                            label="VERIFY CODE"
                                                                            size="md"
                                                                            radius={0}
                                                                            btnColor={variable.color.red}
                                                                            color={variable.color.lightYellow}
                                                                            onPress={() => VerifyOtp()}
                                                                        />
                                                                    </View>
                                                                    <View style={{ marginHorizontal: 10 }}>
                                                                        <ActionBtn
                                                                            label="RESEND CODE"
                                                                            size="md"
                                                                            radius={0}
                                                                            color={"#807d7d"}
                                                                            btnColor={"#f1f1f1"}
                                                                            onPress={() => setOpenOtp(true)}
                                                                        />
                                                                    </View>
                                                                </>
                                                            }
                                                        </View>
                                                    </View>
                                                </View>
                                            </ScrollView>
                                        </View>
                                    </View>
                                </Modal>


                                {/*   
                                                
                                               
                                          

                                           

                                           
                                            
                                    </View> */}

                            </>
                        )}
                        {activeStep === 1 && (
                            <>
                                <View
                                    style={{
                                        height: 3,
                                        width: 70,
                                        backgroundColor: "#d4d4d4",
                                        borderRadius: 30,
                                        marginTop: 20,
                                        marginBottom: 5,
                                    }}
                                >
                                    <View
                                        style={{
                                            height: 3,
                                            width: 30,
                                            backgroundColor: variable.color.red,
                                            borderRadius: 30,
                                        }}
                                    ></View>
                                </View>
                                <Text style={{ fontWeight: "bold", fontSize: 20 }}>
                                    Address Info
                                </Text>
                                <Text style={{ marginBottom: 20 }}>
                                    You've add some address before,you can select one of below.
                                </Text>

                                <View style={addressStyles.container}>
                                    {addresses.map((address) => (
                                        <View key={address.id} style={addressStyles.card}>
                                            <View
                                                style={{
                                                    flexDirection: "row",
                                                    justifyContent: "space-between",
                                                    padding: 16,
                                                    borderBottomWidth: 1,
                                                    borderColor: "#ddd",
                                                }}
                                            >
                                                <View
                                                    style={{
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                    }}
                                                >
                                                    {address.type === "Home" ? (
                                                        <Image
                                                            source={require("../../images/home.png")}
                                                            style={{ height: 20, width: 20, marginRight: 5 }}
                                                        />
                                                    ) : (
                                                        <Image
                                                            source={require("../../images/building.png")}
                                                            style={{ height: 20, width: 20, marginRight: 5 }}
                                                        />
                                                    )}
                                                    <Text style={addressStyles.cardTitle}>
                                                        {address.type}
                                                    </Text>
                                                </View>
                                                <ActionBtn
                                                    label="Edit"
                                                    size="sm"
                                                    color={variable.color.red}
                                                    btnColor={variable.color.lightYellow}
                                                    onPress={() => console.log("edit")}
                                                />
                                            </View>
                                            <View
                                                style={{
                                                    padding: 10,
                                                    paddingHorizontal: 16,
                                                    borderBottomWidth: 1,
                                                    borderColor: "#ddd",
                                                }}
                                            >
                                                <Text
                                                    style={{
                                                        fontWeight: "500",
                                                        paddingBottom: 5,
                                                        fontSize: 15,
                                                    }}
                                                >
                                                    {address.firstname} {address?.lastname}
                                                </Text>
                                                <Text style={{ textTransform: "capitalize" }}>
                                                    {address.address}
                                                </Text>
                                                <Text style={{ textTransform: "capitalize" }}>
                                                    {address.country} {address.state}
                                                </Text>
                                                <Text style={{ textTransform: "capitalize" }}>
                                                    {address.city} - {address?.zip}
                                                </Text>
                                                <Text style={{ textTransform: "capitalize" }}>
                                                    {address.phone}
                                                </Text>
                                            </View>
                                            <View
                                                style={{
                                                    padding: 8,
                                                    paddingHorizontal: 16,
                                                    width: 150,
                                                }}
                                            >
                                                <ActionBtn
                                                    label="Deliver Here"
                                                    size="sm"
                                                    color={"#807d7d"}
                                                    btnColor={"#f1f1f1"}
                                                    onPress={() => handleNextStep(currentStep.length)}
                                                />
                                            </View>
                                        </View>
                                    ))}

                                    {/* Add New Address Card */}
                                    <TouchableOpacity
                                        style={[addressStyles.card, { padding: 16 }]}
                                    >
                                        <View
                                            style={{ justifyContent: "center", alignItems: "center" }}
                                        >
                                            <ActionBtn
                                                label="Add New Address"
                                                size="sm"
                                                btnColor={variable.color.red}
                                                color={variable.color.lightYellow}
                                                onPress={() => setIsModalVisible(true)}
                                            />
                                        </View>
                                    </TouchableOpacity>

                                    {/* Modal for Adding a New Address */}
                                    <Modal
                                        visible={isModalVisible}
                                        animationType="slide"
                                        transparent={true}
                                    >
                                        <View style={addressStyles.modalContainer}>
                                            <View style={addressStyles.modalContent}>
                                                <Text style={addressStyles.modalTitle}>
                                                    Address Details
                                                </Text>
                                                <TouchableOpacity
                                                    style={addressStyles.closeButtonCircle}
                                                    onPress={() => setIsModalVisible(false)}
                                                >
                                                    <Text style={addressStyles.closeButtonText}>X</Text>
                                                </TouchableOpacity>
                                                <View style={addressStyles.row}>
                                                    <View style={{ width: "48%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            First name
                                                        </Text>
                                                        <TextInput
                                                            // placeholder="Firstname"
                                                            value={guestDetail.firstName}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({
                                                                    ...guestDetail,
                                                                    firstname: text,
                                                                })
                                                            }
                                                            style={[addressStyles.input, { width: "100%" }]}
                                                        />
                                                    </View>
                                                    <View style={{ width: "48%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Last name
                                                        </Text>
                                                        <TextInput
                                                            value={guestDetail.lastName}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({ ...guestDetail, lastname: text })
                                                            }
                                                            style={addressStyles.input}
                                                        />
                                                    </View>
                                                </View>
                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                    Address
                                                </Text>
                                                <TextInput
                                                    value={guestDetail.address}
                                                    onChangeText={(text) =>
                                                        setGuestDetail({ ...guestDetail, address: text })
                                                    }
                                                    style={[addressStyles.input, { width: "100%" }]}
                                                />

                                                <View style={addressStyles.row}>
                                                    <View style={{ width: "32%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Select Country
                                                        </Text>

                                                        <Picker
                                                            selectedValue={guestDetail.country}
                                                            style={[addressStyles.input]}
                                                            onValueChange={(itemValue) =>
                                                                setGuestDetail({
                                                                    ...guestDetail,
                                                                    country: itemValue,
                                                                })
                                                            }
                                                        >
                                                            {/* Country options here */}
                                                            <Picker.Item label="" value="" />
                                                            <Picker.Item label="USA" value="usa" />
                                                            <Picker.Item label="India" value="india" />
                                                        </Picker>
                                                    </View>
                                                    <View style={{ width: "32%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Select State
                                                        </Text>
                                                        <Picker
                                                            selectedValue={guestDetail.state}
                                                            style={[addressStyles.input]}
                                                            onValueChange={(itemValue) =>
                                                                setGuestDetail({
                                                                    ...guestDetail,
                                                                    state: itemValue,
                                                                })
                                                            }
                                                        >
                                                            {/* State options here */}
                                                            <Picker.Item label="" value="" />
                                                            <Picker.Item
                                                                label="California"
                                                                value="california"
                                                            />
                                                            <Picker.Item label="Texas" value="texas" />
                                                        </Picker>
                                                    </View>
                                                    <View style={{ width: "32%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Select City
                                                        </Text>
                                                        <Picker
                                                            selectedValue={guestDetail.city}
                                                            style={[addressStyles.input]}
                                                            onValueChange={(itemValue) =>
                                                                setGuestDetail({
                                                                    ...guestDetail,
                                                                    city: itemValue,
                                                                })
                                                            }
                                                        >
                                                            {/* City options here */}
                                                            <Picker.Item label="    " value="" />
                                                            <Picker.Item label="Los Angeles" value="la" />
                                                            <Picker.Item label="San Francisco" value="sf" />
                                                        </Picker>
                                                    </View>
                                                </View>

                                                <View style={addressStyles.row}>
                                                    <View style={{ width: "48%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Zip
                                                        </Text>

                                                        <TextInput
                                                            value={guestDetail.zip}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({ ...guestDetail, zip: text })
                                                            }
                                                            style={addressStyles.input}
                                                        />
                                                    </View>
                                                    <View style={{ width: "48%" }}>
                                                        <Text
                                                            style={{ fontWeight: "500", paddingBottom: 5 }}
                                                        >
                                                            Phone no
                                                        </Text>

                                                        <TextInput
                                                            value={guestDetail.phone}
                                                            onChangeText={(text) =>
                                                                setGuestDetail({ ...guestDetail, phone: text })
                                                            }
                                                            style={[addressStyles.input, { width: "100%" }]}
                                                        />
                                                    </View>
                                                </View>

                                                <View style={addressStyles.buttonRow}>
                                                    <View style={{ marginHorizontal: 10 }}>
                                                        <ActionBtn
                                                            label="CANCEL"
                                                            size="md"
                                                            radius={"0"}
                                                            color={"#000"}
                                                            btnColor={"#f1f1f1"}
                                                            onPress={() => setIsModalVisible(false)}
                                                        />
                                                    </View>
                                                    <View style={{ marginHorizontal: 10 }}>
                                                        <ActionBtn
                                                            label="SUBMIT"
                                                            size="md"
                                                            radius={"0"}
                                                            btnColor={variable.color.red}
                                                            color={variable.color.lightYellow}
                                                            onPress={handleAddAddress}
                                                        />
                                                    </View>
                                                </View>
                                            </View>
                                        </View>
                                    </Modal>
                                </View>
                            </>
                        )}
                        {activeStep === 2 && (
                            <>
                                <View
                                    style={{
                                        height: 3,
                                        width: 70,
                                        backgroundColor: "#d4d4d4",
                                        borderRadius: 30,
                                        marginTop: 20,
                                        marginBottom: 5,
                                    }}
                                >
                                    <View
                                        style={{
                                            height: 3,
                                            width: 30,
                                            backgroundColor: variable.color.red,
                                            borderRadius: 30,
                                        }}
                                    ></View>
                                </View>
                                <Text style={{ fontWeight: "bold", fontSize: 20 }}>
                                    Make Payment
                                </Text>
                                <Text style={{ marginBottom: 20 }}>Payment method</Text>

                                <View style={[addressStyles.card, { width: "100%" }]}>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            justifyContent: "space-between",
                                            padding: 16,
                                            borderBottomWidth: 1,
                                            borderColor: "#ddd",
                                        }}
                                    >
                                        <Text>Credit / Debit Card</Text>
                                    </View>
                                    <View
                                        style={{
                                            padding: 10,
                                            paddingHorizontal: 16,
                                        }}
                                    >
                                        <View style={addressStyles.row}>
                                            <View style={{ width: "48%" }}>
                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                    Card Holder Name
                                                </Text>
                                                <TextInput
                                                    placeholder="Enter Card Name"
                                                    value={guestDetail.cardname}
                                                    // onChangeText={(text) =>
                                                    //     setNewAddress({ ...newAddress, firstname: text })
                                                    // }
                                                    style={[addressStyles.input, { width: "100%" }]}
                                                />
                                            </View>
                                            <View style={{ width: "48%" }}>
                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                    Card Number
                                                </Text>
                                                <TextInput
                                                    placeholder="Enter Card Number"
                                                    value={guestDetail.cardNumner}
                                                    // onChangeText={(text) =>
                                                    //     setNewAddress({ ...newAddress, lastname: text })
                                                    // }
                                                    style={addressStyles.input}
                                                />
                                            </View>
                                        </View>
                                    </View>
                                    <View
                                        style={{
                                            padding: 10,
                                            paddingHorizontal: 16,
                                            borderBottomWidth: 1,
                                            borderColor: "#ddd",
                                        }}
                                    >
                                        <View style={addressStyles.row}>
                                            <View style={{ width: "48%" }}>
                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                    Exp.Date
                                                </Text>


                                                {/* <View > */}
                                                <DatePicker
                                                    selected={startDate}
                                                    onChange={(date) => setStartDate(date)}
                                                    dateFormat="MM-dd-yyyy"
                                                    className="dateInput web-datepicker"
                                                />
                                                {/* </View> */}
                                                {/* <View style={styles.container1}>
                                                    <DatePicker
                                                        modal
                                                        open={open}
                                                        date={date}
                                                        onConfirm={(newDate) => {
                                                            setOpen(false);
                                                            setDate(newDate);
                                                        }}
                                                        onCancel={() => {
                                                            setOpen(false);
                                                        }}
                                                        style={styles.datePicker1}
                                                    />
                                                </View> */}

                                            </View>
                                            <View style={{ width: "48%" }}>
                                                <Text style={{ fontWeight: "500", paddingBottom: 5 }}>
                                                    CVV
                                                </Text>
                                                <TextInput
                                                    placeholder="Enter your CVVV"
                                                    value={guestDetail.lastName}
                                                    onChangeText={(text) =>
                                                        setGuestDetail({ ...guestDetail, lastname: text })
                                                    }
                                                    style={addressStyles.input}
                                                />
                                            </View>
                                        </View>
                                    </View>
                                    <View
                                        style={[addressStyles.buttonRow, { paddingBottom: 10 }]}
                                    >
                                        <View style={{ marginHorizontal: 10 }}>
                                            <ActionBtn
                                                label="CANCEL"
                                                size="md"
                                                radius={"0"}
                                                color={"#000"}
                                                btnColor={"#f1f1f1"}
                                                onPress={() => setIsModalVisible(false)}
                                            />
                                        </View>
                                        <View style={{ marginHorizontal: 10 }}>
                                            <ActionBtn
                                                label="PAYNOW"
                                                size="md"
                                                radius={"0"}
                                                btnColor={variable.color.red}
                                                color={variable.color.lightYellow}
                                                onPress={() => handleNextStep(currentStep.length)} />
                                        </View>
                                    </View>
                                </View>
                            </>
                        )}
                        {activeStep === 3 && (
                            <View style={{ textAlign: "center", justifyContent: "center", alignItems: "center" }}>
                                <Image source={require('../../images/s.png')} style={{ height: 150, width: 150 }} />
                                <Text style={{ textAlign: "center", paddingBottom: 15, fontWeight: "500", fontSize: variable.font.font16 }}>
                                    Your Order has been successfully placed
                                </Text>
                                <ActionBtn
                                    label="TRACK ORDER"
                                    size="xl"
                                    color={variable.color.lightYellow}
                                    btnColor={variable.color.red}
                                    onPress={() => VerifyOtp()}
                                />
                            </View>
                        )}
                    </View>
                </View>

                {/* Cart Summary Section */}
                <View
                    style={{
                        width: isWeb ? "40%" : "100%",
                        height: "380px",
                        borderRadius: 10,
                        marginTop: isWeb ? "" : 10
                    }}
                >
                    {/* <View style={styles.cartContainer}> */}
                    <ImageBackground
                        source={require("../../images/sbg.png")}
                        style={[styles.summaryBg, { borderRadius: 10, overflow: "hidden" }]}
                    >
                        <View
                            style={{
                                height: 3,
                                width: 70,
                                backgroundColor: "#d4d4d4",
                                borderRadius: 30,
                                marginBottom: 10,
                            }}
                        >
                            <View
                                style={{
                                    height: 3,
                                    width: 30,
                                    backgroundColor: variable.color.red,
                                    borderRadius: 30,
                                }}
                            ></View>
                        </View>
                        <Text style={styles.cartTitle}>Cart Summary</Text>
                        <View style={styles.cartItem}>
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={styles.itemTitle}>McVeggie</Text>
                                <Text style={styles.itemPrice}>${cartData?.totalPrice}</Text>
                            </View>
                            <Text style={styles.itemDetails}>Removable item with Tomato</Text>
                            <Text style={styles.itemDetails}>
                                Substitute with Regular Cheese Bread
                            </Text>
                        </View>

                        <View style={styles.billDetails}>
                            <Text
                                style={{ fontSize: variable.font.font18, marginBottom: 10 }}
                            >
                                Bill Details
                            </Text>
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={[styles.billText, { color: "#2b292999" }]}>
                                    Sub Total
                                </Text>
                                <Text style={styles.billText}>${cartData?.totalPrice}</Text>
                            </View>
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={[styles.billText, { color: "#2b292999" }]}>
                                    Delivery Charge (2 kms)
                                </Text>
                                <Text style={styles.billText}>Free</Text>
                            </View>
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={[styles.billText, { color: "#2b292999" }]}>
                                    Discount
                                </Text>
                                <Text style={styles.billText}>$00.00</Text>
                            </View>
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    borderTopColor: variable.color.black,
                                    borderTopWidth: 1,
                                    paddingTop: 10,
                                    marginTop: 10,
                                }}
                            >
                                <Text style={styles.billText}>To Pay</Text>
                                <Text style={styles.billText}>${cartData?.totalPrice}</Text>
                            </View>
                        </View>
                    </ImageBackground>
                    {/* </View> */}
                </View>
            </View>
            <Footer />
        </ScrollView>
    );
};

export default Paynow;

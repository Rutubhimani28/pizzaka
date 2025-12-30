import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, WebView, ImageBackground } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';

const Footer = () => {
    const { isWeb, variable } = useContext(AuthContext)
    const styles = StyleSheet.create({
        footerbg: {
            height: isWeb ? "100%" : "",
            resizeMode: "stretch"
        },
        footerWrapper: {
            flex: 1,
            paddingVertical: isWeb ? 30 : 0,
            justifyContent: "space-between",
            flexDirection: isWeb ? "row" : "column"
        },
        footer: {
            padding: 20,
            // backgroundColor: '#111',
        },
        logoWrap: {
            borderBottomWidth: 0.5,
            borderColor: variable.color.gray
        },
        logo: {
            // width: 100,
            // height: 30,
            // resizeMode: 'contain',
            width: isWeb ? 200 : 50,
            height: isWeb ? 100 : 30,
            resizeMode: 'contain',
        },
        giftCardContainer: {
            flexDirection: 'row',
            alignItems: 'start',
            marginVertical: 10,
        },
        giftCardImage: {
            width: isWeb ? 200 : 70,
            height: isWeb ? 100 : 50,
            marginRight: 10,
            borderRadius: 10,
            resizeMode: 'contain',
        },
        giftCardText: {
            fontSize: isWeb ? variable.font.font20 : variable.font.font14,
            color: variable.color.white,
            fontWeight: 'bold',
            fontFamily: variable.fontFamily.montserratMedium
        },
        buynow: {
            color: variable.color.gray,
            fontSize: isWeb ? variable.font.font18 : variable.font.font14,
            fontFamily: variable.fontFamily.montserratMedium
        },
        section: {
            marginVertical: 10,
        },
        sectionTitle: {
            color: variable.color.white,
            fontWeight: 'bold',
            borderLeftWidth: 3,
            borderColor: variable.color.yellow,
            paddingLeft: 8,
            fontSize: isWeb ? variable.font.font20 : variable.font.font14,
            marginBottom: isWeb ? 14 : 6,
            fontFamily: variable.fontFamily.montserratMedium
        },
        sectionItem: {
            fontWeight: 'bold',
            fontSize: isWeb ? variable.font.font18 : variable.font.font14,
            color: variable.color.gray,
            marginBottom: isWeb ? 14 : 6,
            fontFamily: variable.fontFamily.montserratMedium
        },
        copyright: {
            fontSize: isWeb ? variable.font.font18 : variable.font.font14,
            color: variable.color.aqua,
            // marginTop: 20,
            // fontFamily: variable.fontFamily.montserratLight,
            fontWeight: "300"
        },
    });

    return (
        <View style={{ zIndex: -1 }}>
            <ImageBackground source={require('../../images/footer-bg.jpg')} style={styles.footerbg} >
                <View style={styles.footer}>
                    <View style={styles.logoWrap}>
                        <Image
                            source={require('../../images/logo.png')}
                            style={styles.logo}
                        />
                    </View>
                    <View style={styles.footerWrapper}>
                        <View>
                            <TouchableOpacity style={styles.giftCardContainer}>
                                <Image
                                    source={require('../../images/card.png')}
                                    style={styles.giftCardImage}
                                />
                                <View>
                                    <Text style={styles.giftCardText}>GIVE AN PIZZAKA </Text>
                                    <Text style={styles.giftCardText}>GIFT CARD TODAY! </Text>
                                    <Text style={styles.buynow}>Buy Now</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>COMPANY</Text>
                            <Text style={styles.sectionItem}>Contact Us</Text>
                            <Text style={styles.sectionItem}>About Us</Text>
                            <Text style={styles.sectionItem}>Careers</Text>
                            <Text style={styles.sectionItem}>Press</Text>
                        </View>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>HELP</Text>
                            <Text style={styles.sectionItem}>Privacy Policy</Text>
                            <Text style={styles.sectionItem}>Terms & Condition</Text>
                        </View>

                    </View>
                    <Text style={styles.copyright}>
                        Copyright © 2023, Aditri Tech World. All Rights Reserved.
                    </Text>
                </View>
            </ImageBackground>
        </View>
    );
};


export default Footer;

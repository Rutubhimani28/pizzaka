// Drawer.js
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';
import { useNavigation } from '@react-navigation/native';

const Drawer = ({ visible, onClose }) => {
    if (!visible) return null;
    const { isWeb, variable } = useContext(AuthContext)
    const navigation = useNavigation();
    const currentRoute = navigation.getState().routes[navigation.getState().index].name;


    const styles = StyleSheet.create({
        drawerContainer: {
            position: 'absolute',
            top: 40,
            right: 0,
            width: 250,
            height: 800,
            // height: '100%',
            backgroundColor: variable.color.headerbg,
            zIndex: 10000,
        },
        drawerContent: {
            // flex: 1,
            padding: 20,
        },
        closeButton: {
            alignSelf: 'flex-end',
            marginBottom: 20,
        },
        closeButtonText: {
            color: variable.color.white,
            fontSize: 18,
        },
        drawerItem: {
            marginVertical: 10,
        },
        drawerItemText: {
            color: variable.color.white,
            fontSize: 18,
            fontFamily: variable.fontFamily.montserratMedium
        },
        overlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        link: {
            color: variable.color.white,
            fontWeight: "bold",
            fontSize: variable.font.font14,
            marginHorizontal: 20,
            fontFamily: variable.fontFamily.montserratMedium
        },
        activeLink: {
            color: variable.color.white,
            fontWeight: "bold",
            paddingBottom: 6,
            fontSize: variable.font.font14,
            marginHorizontal: 20,
            position: "relative",
            fontFamily: variable.fontFamily.montserratMedium
        },
        before: {
            position: "absolute",
            top: 25,
            left: 18,
            width: 32,
            height: 5,
            borderRadius: 10,
            backgroundColor: variable.color.yellow,
        }
    });
    return (
        <View style={styles.drawerContainer}>
            <View style={styles.drawerContent}>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
                    <Text style={[styles.drawerItemText, currentRoute === 'Home' ? styles.activeLink : styles.link]}>Home</Text>
                    {
                        currentRoute === 'Home' &&
                        <View style={styles.before} />
                    }
                </TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Promotions')}>
                    <Text style={[styles.drawerItemText, currentRoute === 'Promotions' ? styles.activeLink : styles.link]}>Promotions</Text>
                    {
                        currentRoute === 'Promotions' &&
                        <View style={styles.before} />
                    }
                </TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('TrackOrder')}>
                    <Text style={[styles.drawerItemText, currentRoute === 'TrackOrder' ? styles.activeLink : styles.link]}>Track My Order</Text>
                    {
                        currentRoute === 'TrackOrder' &&
                        <View style={styles.before} />
                    }
                </TouchableOpacity>
            </View>
            <TouchableOpacity
                // style={styles.overlay} 
                onPress={onClose} />
        </View>
    );
};


export default Drawer;

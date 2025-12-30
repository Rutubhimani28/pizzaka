import React from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";


const CustomAlert = ({ visible, onClose, message, onOkPress }) => {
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
            width: '80%',
            alignItems: 'center',
        },
        title: {
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 10,
        },
        message: {
            fontSize: 16,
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
                    <Text style={styles.message}>{message}</Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {
                            onOkPress()
                        }}
                    >
                        <Text style={styles.buttonText}>Ok</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default CustomAlert;
import React, { useContext } from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import { AuthContext } from '../../context/AuthProvider'

const ActionBtn = (props) => {

    const { isWeb, variable, } = useContext(AuthContext)
    const orangeBtn = StyleSheet.create({
        button: {
            backgroundColor: props?.btnColor || (props?.enable ? variable.color.red : variable.color.lightRed),
            paddingVertical: props?.size === "sm" ? 5 : props?.size === "md" ? 10 : props?.size === "xl" ? 10 : 10,
            paddingHorizontal: props?.size === "sm" ? 5 : props?.size === "md" ? 10 : props?.size === "xl" ? 40 : 15,
            borderRadius: props?.radius ? props?.radius : 5,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: props?.borderColor ? props?.borderColor : props?.btnColor
        },
        buttonText: {
            color: props?.color || variable.color.white,
            fontSize:props?.fontSize|| variable.font.font14,
            fontWeight: 'bold',
            // textTransform: 'uppercase',
            fontFamily: variable.fontFamily.NunitoMedium

        },
    });
    return (
        <TouchableOpacity {...props} style={orangeBtn.button} disabled={props?.disabled}>
            <Text style={orangeBtn.buttonText}>{props?.label}</Text>
        </TouchableOpacity>
    )
}

export default ActionBtn


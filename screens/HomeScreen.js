import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Pressable } from 'react-native';
import { colors } from '../theme/colors';
import { Feather } from '@expo/vector-icons'; 
import ToWakeUpScreen from './ToWakeUpScreen';
import FallAsleepScreen from './FallAsleepScreen';


export default function HomeScreen() {
    const [modeActive, setModeActive] = useState('ToWakeUp');

    return (
        <SafeAreaView style={styles.container}>

            {/* Nombre de la App y botón de ajustes */}
            <View style={styles.header}>
                <Text style={styles.appName}>Sleepy</Text>
                <Pressable style={styles.settingsButton}>
                    {/* Usamos el icono nativo de Feather (Un usuario simple) */}
                    <Feather name="user" size={24} color={colors.textMain} />
                </Pressable>
            </View>

            {/*Botón para alternar entre modos*/}
            <View style={styles.toggleContainer}>
                <Pressable
                    style={[styles.toggleButton, modeActive === 'ToWakeUp' && styles.toggleButtonActive]}
                    onPress={() => setModeActive('ToWakeUp')}
                >
                    <Text style={[styles.toggleButtonText, modeActive === 'ToWakeUp' && styles.toggleButtonTextActive]}>To Wake Up</Text>
                </Pressable>
                
                <Pressable
                    style={[styles.toggleButton, modeActive === 'ToSleep' && styles.toggleButtonActive]}
                    onPress={() => setModeActive('ToSleep')}
                >
                    <Text style={[styles.toggleButtonText, modeActive === 'ToSleep' && styles.toggleButtonTextActive]}>To Sleep</Text>
                </Pressable>
            </View>

            {/*Renderizado condicional según el modo activo*/}
            <View style={styles.contentContainer}>
                {modeActive === 'ToWakeUp' ? (
                    <ToWakeUpScreen />
                ) : (
                    <FallAsleepScreen />
                )}
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    appName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.primary,
        textAlignVertical: 'center',
    },
    settingsButton: {
        width: 44,
        height: 44,
        borderWidth: 1,
        borderColor: colors.textMain,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    toggleContainer: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'center',
        padding: 10,
    },
    toggleButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.textMain,
        marginHorizontal: 5,
    },
    toggleButtonActive: {
        backgroundColor: colors.primary,
    },
    toggleButtonText: {
        color: colors.textMain,
        fontSize: 16,
    },
    toggleButtonTextActive: {
        color: colors.background,
    },
    contentContainer: {
        flex: 1,
        marginTop: 20,
    }
});
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { colors } from '../theme/colors';
import TimeDialPicker from '../components/TimeDialPicker';

export default function ToWakeUpScreen() {
  // 1. LOS ESTADOS (La memoria de la pantalla)
  const [wakeTime, setWakeTime] = useState({ hours: 7, minutes: 30 }); // La hora elegida en el reloj
  const [isCountingDown, setIsCountingDown] = useState(false); // ¿Está la alarma activada?
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0 }); // Lo que falta para despertar

  // 2. EL MOTOR DE LA CUENTA ATRÁS (Se ejecuta solo cuando isCountingDown es true)
  useEffect(() => {
    let interval;

    if (isCountingDown) {
      // Función que calcula cuánto falta
      const calculateTimeLeft = () => {
        const now = new Date();
        const target = new Date();
        
        target.setHours(wakeTime.hours, wakeTime.minutes, 0, 0);

        // Si la hora objetivo ya pasó hoy, significa que la alarma es para mañana
        if (now.getTime() > target.getTime()) {
          target.setDate(target.getDate() + 1);
        }

        const diffInMs = target.getTime() - now.getTime();
        const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
        
        setTimeLeft({
          hours: Math.floor(diffInMinutes / 60),
          minutes: diffInMinutes % 60
        });
      };

      // Calculamos inmediatamente al darle al botón
      calculateTimeLeft();
      
      // Y luego configuramos el bucle para que recalcule cada 60 segundos
      interval = setInterval(calculateTimeLeft, 60000);
    }

    // Cuando apagamos la alarma, destruimos el bucle para ahorrar batería
    return () => clearInterval(interval);
  }, [isCountingDown, wakeTime]); // Dependencias: Si cambian, el useEffect se reinicia


  return (
    <View style={styles.container}>
      
      <View style={styles.heroSection}>
        <Text style={styles.title}>¿Hora de{'\n'}descansar?</Text>
        <Text style={styles.subtitle}>Ajusta la hora a la que quieres despertarte.</Text>
      </View>

      {/* RENDERIZADO CONDICIONAL: ¿Elegir hora o mostrar cuenta atrás? */}
      {!isCountingDown ? (
        
        /* MODO 1: ELIGIENDO LA HORA */
        <>
          <TimeDialPicker 
            initialTime={wakeTime} 
            onTimeChange={setWakeTime} // Se guarda la hora que el usuario elige
            bottomText="AJUSTA TU HORA"
          />

          <Pressable 
            style={styles.startButton}
            onPress={() => setIsCountingDown(true)} // Empieza la cuenta atrás
          >
            <Text style={styles.startButtonText}>Iniciar Descanso</Text>
          </Pressable>
        </>

      ) : (

        /* MODO 2: CUENTA ATRÁS ACTIVA */
        <View style={styles.countdownContainer}>
          <Text style={styles.sleepingText}>🌙 Shhh... Durmiendo</Text>
          
          <Text style={styles.timeLeftText}>
            Faltan {timeLeft.hours}h y {timeLeft.minutes}m
          </Text>
          <Text style={styles.targetTimeText}>
            Alarma a las {String(wakeTime.hours).padStart(2, '0')}:{String(wakeTime.minutes).padStart(2, '0')}
          </Text>

          <Pressable 
            style={[styles.startButton, { backgroundColor: 'transparent', borderColor: colors.primary, borderWidth: 1 }]}
            onPress={() => setIsCountingDown(false)} // Apagamos el motor
          >
            <Text style={[styles.startButtonText, { color: colors.primary }]}>Cancelar Alarma</Text>
          </Pressable>
        </View>

      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20, 
  },
  heroSection: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 36, fontWeight: '800', color: colors.primary, textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.textSecondary, fontWeight: '500' },
  
  // Estilos del Botón
  startButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 30,
    elevation: 5,
  },
  startButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Estilos del modo Cuenta Atrás
  countdownContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.8,
  },
  sleepingText: { fontSize: 24, color: '#bdc5e9', marginBottom: 20, fontWeight: 'bold' },
  timeLeftText: { fontSize: 40, color: '#ffffff', fontWeight: '800', marginBottom: 10 },
  targetTimeText: { fontSize: 16, color: colors.textSecondary, trackingWidest: 1, textTransform: 'uppercase' },
});
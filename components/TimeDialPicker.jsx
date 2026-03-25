import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Dimensions, PanResponder, Pressable } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');
const VIEW_SIZE = Math.min(width * 0.75, 300); // Tamaño máximo de 300px
const CX = VIEW_SIZE / 2;
const CY = VIEW_SIZE / 2;
const R = (VIEW_SIZE / 2) - 20;
const STROKE_WIDTH = 12;
const HANDLE_R = 12;

export default function TimeDialPicker({ initialTime = { hours: 7, minutes: 30 }, onTimeChange, bottomText = "ADJUST YOUR TIME" }) {
  
  // Memoria interna del reloj
  const [time, setTime] = useState(initialTime);

  // Matemáticas para calcular la hora según dónde tocas en el círculo
  const updateTimeFromEvent = (evt) => {
    const { locationX, locationY } = evt.nativeEvent;
    
    // Calculamos el ángulo desde el centro
    const dx = locationX - CX;
    const dy = locationY - CY;
    let angle = Math.atan2(dy, dx) + Math.PI / 2;
    if (angle < 0) angle += 2 * Math.PI;

    // Convertimos el ángulo (0 a 360) en minutos (0 a 720)
    const totalMinutes = (angle / (2 * Math.PI)) * 720;
    let h = Math.floor(totalMinutes / 60);
    let m = Math.floor(totalMinutes % 60);

    // Redondeamos los minutos de 5 en 5 para que sea más fácil de usar
    m = Math.round(m / 5) * 5;
    if (m === 60) { m = 0; h += 1; }
    if (h >= 12) h = 0;

    // Respetamos si el usuario estaba en AM o PM
    const isPM = time.hours >= 12;
    const finalHours = isPM ? h + 12 : h;

    const newTime = { hours: finalHours, minutes: m };
    setTime(newTime);
    if (onTimeChange) onTimeChange(newTime); // Le avisamos a la pantalla principal
  };

  // El detector de arrastre nativo de React
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => updateTimeFromEvent(evt), // Al tocar
      onPanResponderMove: (evt) => updateTimeFromEvent(evt),  // Al arrastrar
    })
  ).current;

  // Función para cambiar entre AM y PM al tocar el centro
  const toggleAmPm = () => {
    const newHours = (time.hours + 12) % 24;
    const newTime = { ...time, hours: newHours };
    setTime(newTime);
    if (onTimeChange) onTimeChange(newTime);
  };

  
  // 1. Calculamos qué porcentaje del reloj hemos recorrido (de 0 a 1)
  let fraction = (time.hours % 12 + time.minutes / 60) / 12;
  
  // 2. EL TRUCO: Si es exactamente las 12:00 (fracción 0), le damos un valor minúsculo.
  // Así evitamos que el inicio y el fin colapsen en el mismo píxel exacto.
  if (fraction === 0) fraction = 0.0001;

  // 3. Calculamos el ángulo en base a la fracción (-PI/2 es arriba del todo)
  const drawAngle = fraction * 2 * Math.PI - Math.PI / 2;
  
  // 4. Posición de la bolita brillante
  const handleX = CX + R * Math.cos(drawAngle) - HANDLE_R;
  const handleY = CY + R * Math.sin(drawAngle) - HANDLE_R;
  
  // 5. Posición final de la línea dorada
  const endX = CX + R * Math.cos(drawAngle);
  const endY = CY + R * Math.sin(drawAngle);
  
  // 6. Si pasamos de las 6 (mitad del reloj), avisamos al SVG de que el arco es "grande"
  const largeArcFlag = fraction > 0.5 ? '1' : '0';
  const d = `M ${CX} ${CY - R} A ${R} ${R} 0 ${largeArcFlag} 1 ${endX} ${endY}`;

  // 7. Textos para el centro del reloj
  const hours12 = time.hours % 12 || 12;
  const period = time.hours >= 12 ? 'PM' : 'AM';
  const formattedHours = String(hours12).padStart(2, '0');
  const formattedMinutes = String(time.minutes).padStart(2, '0');
  


  return (
    <View style={styles.container}>
      
      {/* Añadimos el {...panResponder.panHandlers} para que el círculo detecte el dedo */}
      <View style={{ width: VIEW_SIZE, height: VIEW_SIZE, alignItems: 'center', justifyContent: 'center' }} {...panResponder.panHandlers}>
        
        <Svg width={VIEW_SIZE} height={VIEW_SIZE} viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`} style={{ position: 'absolute' }}>
          <Circle cx={CX} cy={CY} r={R} stroke="rgba(33, 41, 66, 0.4)" strokeWidth={STROKE_WIDTH} fill="transparent" />
          <Path d={d} stroke={colors.primary} strokeWidth={STROKE_WIDTH} fill="transparent" strokeLinecap="round" />
        </Svg>

        <View style={[styles.handleContainer, { left: handleX, top: handleY, position: 'absolute' }]}>
          <View style={styles.handleInner} />
        </View>

        {/* Zona central clickeable para cambiar AM/PM */}
        <Pressable onPress={toggleAmPm} style={styles.timeTextContainer}>
          <Text style={styles.timeTextMain}>{formattedHours}:{formattedMinutes}</Text>
          <View style={styles.amPmBadge}>
            <Text style={styles.timeTextAmPm}>{period}</Text>
          </View>
        </Pressable>

      </View>

      <Text style={styles.bottomText}>{bottomText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 30 },
  handleContainer: {
    width: HANDLE_R * 2, height: HANDLE_R * 2, borderRadius: HANDLE_R,
    backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 10,
    elevation: 5,
  },
  handleInner: { width: HANDLE_R * 1.5, height: HANDLE_R * 1.5, borderRadius: HANDLE_R * 0.75, backgroundColor: colors.primary },
  timeTextContainer: { alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 10 },
  timeTextMain: { color: '#ffffff', fontSize: 60, fontWeight: '800' },
  amPmBadge: { backgroundColor: 'rgba(253, 233, 175, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: -5 },
  timeTextAmPm: { color: colors.primary, fontSize: 16, fontWeight: 'bold', letterSpacing: 2 },
  bottomText: { color: colors.textSecondary, fontSize: 14, fontWeight: '700', marginTop: 15, letterSpacing: 1 }
});
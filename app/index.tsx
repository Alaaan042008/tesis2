import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';

import { useHomeAnimations } from '../components/HomeAnimations';
import styles from '../components/HomeStyles';

export default function HomeScreen() {
  const router = useRouter();

  const {
    fadeTitle,
    slideText,
    fadeText,
    scaleBtn,
    fadeBtn,
    pulseAnim,
    rotate,
  } = useHomeAnimations();

  const handlePress = () => {
    router.push('/tour');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={styles.bgLayer1} />
      <View style={styles.bgLayer2} />
      <View style={styles.bgLayer3} />

      <View style={[styles.circle, styles.circleTopRight]} />
      <View style={[styles.circle, styles.circleBottomLeft]} />
      <View style={[styles.circle, styles.circleMid]} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.topSection}>
          <Animated.View style={[styles.badge, { opacity: fadeTitle }]}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>Tour Virtual Interactivo</Text>
          </Animated.View>

          <Animated.Text style={[styles.title, { opacity: fadeTitle }]}>
            Explora Cada{'\n'}
            <Text style={styles.titleAccent}>Rincón</Text>
          </Animated.Text>

          <Animated.View style={[styles.icon360Wrapper, { opacity: fadeTitle }]}>
            <Animated.View style={[styles.icon360Ring, { transform: [{ rotate }] }]} />
            <Text style={styles.icon360Text}>360°</Text>
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.descCard,
            { opacity: fadeText, transform: [{ translateY: slideText }] },
          ]}
        >
          <View style={styles.cardAccentLine} />
          <Text style={styles.descTitle}>Sobre el Recorrido</Text>

          <Text style={styles.descText}>
            Bienvenido a nuestra experiencia inmersiva en 360°.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>360°</Text>
              <Text style={styles.statLabel}>Vista completa</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.btnWrapper,
            { opacity: fadeBtn, transform: [{ scale: scaleBtn }] },
          ]}
        >
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <TouchableOpacity style={styles.btn} onPress={handlePress}>
              <Text style={styles.btnLabel}>Recorrido 360°</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>

      </ScrollView>
    </View>
  );
}
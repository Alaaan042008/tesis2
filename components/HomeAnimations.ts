import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export const useHomeAnimations = () => {
  const fadeTitle = useRef(new Animated.Value(0)).current;
  const slideText = useRef(new Animated.Value(40)).current;
  const fadeText = useRef(new Animated.Value(0)).current;
  const scaleBtn = useRef(new Animated.Value(0.85)).current;
  const fadeBtn = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeTitle, {
        toValue: 1, duration: 900, useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeText, {
          toValue: 1, duration: 700, useNativeDriver: true,
        }),
        Animated.timing(slideText, {
          toValue: 0, duration: 700, useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(fadeBtn, {
          toValue: 1, duration: 600, useNativeDriver: true,
        }),
        Animated.spring(scaleBtn, {
          toValue: 1, useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.06, duration: 1200, useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1, duration: 1200, useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1, duration: 8000, useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return {
    fadeTitle,
    slideText,
    fadeText,
    scaleBtn,
    fadeBtn,
    pulseAnim,
    rotate,
  };
};
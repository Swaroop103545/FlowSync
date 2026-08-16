import { Feather } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Platform, 
  LayoutAnimation, 
  UIManager 
} from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function CustomTabBar({ state, descriptors, navigation }: { state: any, descriptors: any, navigation: any }) {
  
  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
  }, [state.index]);

  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];

        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const dynamicIconName = 
          route.name === 'index' || route.name === 'DashBoardTab' ? 'home' : 
          route.name === 'AISummaryTab' ? 'aperture' : 
          route.name === 'ProfileTab' ? 'user' : 'circle';

        return (
          <TouchableOpacity 
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            style={styles.tabButton}
            activeOpacity={0.8}
          >
            {/* Animated Pill Container */}
            <View style={[styles.pillContainer, isFocused && styles.activePillContainer]}>
              <Feather 
                name={dynamicIconName}
                size={20} 
                color={isFocused ? '#1C2024' : '#8A8A9E'} 
              />
              {/* Text pops in smoothly with layout animation */}
              {isFocused && (
                <Text numberOfLines={1} style={styles.activeTabText}>
                  {label}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    height: 75,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    paddingHorizontal: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  activePillContainer: {
    backgroundColor: '#C5D66C',
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: '#C5D66C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    borderRadius: 10
  },
  activeTabText: {
    fontSize: 12,
    color: '#1C2024',
    fontWeight: '700',
    marginLeft: 6,
  },
});
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

export interface FilterItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  backgroundColor: string;
  textColor: string;
  navScreen?: string;
}

interface FilterPillsProps {
  items: FilterItem[];
  selectedId?: string;
  onSelect?: (item: FilterItem) => void;
  containerStyle?: ViewStyle;
  navScreen?: any;
}

export default function FilterPills({
  items,
  selectedId,
  onSelect,
  containerStyle,
  navScreen
}: FilterPillsProps) {
  return (
    <View style={[styles.rowContainer, containerStyle]}>
      {items.map((item) => {
        const isSelected = selectedId === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => {
              if (item.navScreen) {
                navScreen?.navigate(item.navScreen);
              }
              onSelect?.(item);
            }}
            style={[
              styles.filterPill,
              { backgroundColor: item.backgroundColor },
              isSelected && styles.selectedPill,
            ]}
            activeOpacity={0.8}
          >
            {item.icon}
            <Text style={[styles.filterText, { color: item.textColor }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
  },
  filterPill: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderRadius: 18,
    marginHorizontal: 2,
  },
  selectedPill: {
    borderWidth: 1.5,
    borderColor: '#1C2024',
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});
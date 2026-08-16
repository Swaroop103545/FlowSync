import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';

// Define typed icon names from @expo/vector-icons
type FeatherIconName = keyof typeof Feather.glyphMap;
type IoniconsName = keyof typeof Ionicons.glyphMap;

export interface HeaderProps {
  title: string;
  titleIcon?: FeatherIconName;
  leftActionIcon?: FeatherIconName;
  onLeftActionClick?: () => void;
  rightActionIcon?: FeatherIconName;
  rightActionLabel?: string;
  onRightActionClick?: () => void;
  isRightActionCircular?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  titleIcon,
  leftActionIcon,
  onLeftActionClick,
  rightActionIcon,
  rightActionLabel,
  onRightActionClick,
  isRightActionCircular = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {leftActionIcon && (
          <TouchableOpacity 
            onPress={onLeftActionClick} 
            style={styles.leftActionButton}
            activeOpacity={0.7}
          >
            <Feather name={leftActionIcon} size={24} color="#334155" />
          </TouchableOpacity>
        )}

        <View style={styles.titleContainer}>
          {titleIcon && (
            <Feather name={titleIcon} size={24} color="#334155" style={styles.titleIcon} />
          )}
          <Text style={styles.titleText}>{title}</Text>
        </View>
      </View>

      {(rightActionIcon || rightActionLabel) && (
        <View>
          {isRightActionCircular ? (
            <TouchableOpacity
              onPress={onRightActionClick}
              style={styles.circularButton}
              activeOpacity={0.7}
            >
              {rightActionIcon && <Feather name={rightActionIcon} size={20} color="#334155" />}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={onRightActionClick}
              style={styles.labelButton}
              activeOpacity={0.7}
            >
              {rightActionIcon && <Feather name={rightActionIcon} size={22} color="#334155" />}
              {rightActionLabel && <Text style={styles.rightActionText}>{rightActionLabel}</Text>}
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftActionButton: {
    paddingRight: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIcon: {
    marginRight: 8,
  },
  titleText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  circularButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rightActionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
});
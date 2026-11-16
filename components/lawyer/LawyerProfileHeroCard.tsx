import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface LawyerProfileHeroCardProps {
  name?: string;
  role?: string;
  verifiedOrg?: string;
  chamber?: string;
  initials?: string;
  onPress?: () => void;
}

export function LawyerProfileHeroCard({
  name = 'John Perera',
  role = 'Attorney-at-Law',
  verifiedOrg = 'BASL verified',
  chamber = 'Perera & Associates, Colombo 03',
  initials = 'JP',
  onPress,
}: LawyerProfileHeroCardProps) {
  const { isDark } = useAppTheme();

  const CardWrapper = onPress ? TouchableOpacity : View;

  return (
    <CardWrapper
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#182C23' : '#213B30',
          borderColor: isDark ? '#233F32' : '#2A4A3C',
        },
      ]}>
      {/* Monogram Avatar */}
      <View
        style={[
          styles.avatar,
          {
            backgroundColor: isDark ? '#254236' : '#2D4E3F',
          },
        ]}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      {/* Profile Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.nameText}>{name}</Text>
        <Text style={styles.roleText}>
          {role} · {verifiedOrg}
        </Text>
        <Text style={styles.chamberText}>{chamber}</Text>
      </View>
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
    color: '#DCE8E1',
    letterSpacing: 0.5,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  nameText: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
    color: '#FAF8F5',
    marginBottom: 3,
  },
  roleText: {
    fontSize: 12,
    color: '#A7BDB2',
    marginBottom: 3,
  },
  chamberText: {
    fontSize: 12,
    color: '#D4AD66',
    fontWeight: '500',
  },
});

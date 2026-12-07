import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  variant?: 'navy' | 'outline';
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  icon,
  variant = 'navy',
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  if (variant === 'outline') {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        className="h-14 flex-row items-center justify-center gap-2.5 rounded-2xl border border-borderWarm bg-white px-5 active:opacity-80"
        style={{ opacity: isDisabled ? 0.5 : 1 }}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.navy} />
        ) : (
          <>
            {icon}
            <Text className="text-base font-semibold text-navy">{label}</Text>
          </>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      className="h-14 flex-row items-center justify-center gap-3 rounded-2xl px-5 active:opacity-90"
      style={{
        backgroundColor: COLORS.navy,
        opacity: isDisabled ? 0.55 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <View className="flex-row items-center gap-3">
          {icon}
          <Text className="text-base font-semibold text-white">{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

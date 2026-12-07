import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';

interface StepHeaderProps {
  step: number;
  totalSteps?: number;
  onBack?: () => void;
}

export function StepHeader({
  step,
  totalSteps = 5,
  onBack,
}: StepHeaderProps) {
  const progressPercent = Math.min(100, Math.max(0, (step / totalSteps) * 100));

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <View className="px-5 pt-2 pb-4">
      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="h-9 w-9 items-center justify-center rounded-full active:bg-sand"
        >
          <ArrowLeft size={20} color={COLORS.ink} strokeWidth={2} />
        </Pressable>

        <Text className="text-sm font-medium text-muted">
          Step {step} of {totalSteps}
        </Text>

        <View className="h-9 w-9" />
      </View>

      <View
        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: COLORS.terracottaTrack }}
      >
        <View
          className="h-full rounded-full"
          style={{
            width: `${progressPercent}%`,
            backgroundColor: COLORS.terracotta,
          }}
        />
      </View>
    </View>
  );
}

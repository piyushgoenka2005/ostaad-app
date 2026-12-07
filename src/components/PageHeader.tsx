import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { COLORS } from '@/constants/colors';

export function PageHeader({ onBack }: { onBack?: () => void }) {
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
    <View className="px-5 pt-2 pb-2">
      <Pressable
        onPress={handleBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        className="h-9 w-9 items-center justify-center rounded-full active:bg-sand"
      >
        <ArrowLeft size={20} color={COLORS.ink} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

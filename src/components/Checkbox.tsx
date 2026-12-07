import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { COLORS } from '@/constants/colors';

export function Checkbox({
  checked,
  size = 22,
}: {
  checked: boolean;
  size?: number;
}) {
  return (
    <View
      className="items-center justify-center rounded-md border"
      style={{
        width: size,
        height: size,
        backgroundColor: checked ? COLORS.navy : '#FFFFFF',
        borderColor: checked ? COLORS.navy : COLORS.borderWarm,
      }}
    >
      {checked ? (
        <Check size={Math.round(size * 0.65)} color="#FFFFFF" strokeWidth={2.8} />
      ) : null}
    </View>
  );
}

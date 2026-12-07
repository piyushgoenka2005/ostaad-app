import { Inbox, Sparkles } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OstaadLogo } from '@/components/OstaadLogo';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';

export default function InquiriesTab() {
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }}
      >
        <View className="px-6 pt-3">
          <View className="py-2">
            <OstaadLogo />
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-3 text-[28px] font-bold leading-8 text-ink"
          >
            Quotation Inquiries
          </Text>
          <Text className="mt-1.5 text-sm leading-5 text-muted">
            Receive live customer material requests and update your price quote
            for each inquiry.
          </Text>

          <View className="mt-6 items-center rounded-2xl border border-borderWarm bg-white px-5 py-8">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-sand">
              <Inbox size={26} color={COLORS.terracotta} />
            </View>
            <Text className="mt-4 text-base font-bold text-ink">
              Waiting for quotation enquiries
            </Text>
            <Text className="mt-1.5 text-center text-sm leading-5 text-muted">
              Customer quotation requests for your stocked materials will appear
              here. You can submit and update your rate directly for each
              enquiry.
            </Text>

            <View className="mt-4 flex-row items-center gap-1.5 rounded-full bg-sand px-3 py-1.5">
              <Sparkles size={13} color={COLORS.terracotta} />
              <Text className="text-xs font-medium text-ink">
                Live quote-per-enquiry active
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

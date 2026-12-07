import { router } from 'expo-router';
import {
  Calendar,
  Check,
  CreditCard,
  MapPin,
  Phone,
  Store,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PageHeader } from '@/components/PageHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

function formatReadableDate(iso: string | null | undefined): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) return 'Today';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function VerificationChecklistRow({
  icon,
  label,
  completed,
  onPress,
  showDivider = true,
}: {
  icon: ReactNode;
  label: string;
  completed: boolean;
  onPress?: () => void;
  showDivider?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className={`flex-row items-center justify-between py-4 ${
        showDivider ? 'border-b border-borderWarm' : ''
      }`}
    >
      <View className="flex-row items-center gap-3.5">
        {icon}
        <Text className="text-base font-medium text-ink">{label}</Text>
      </View>

      {completed ? (
        <View
          className="h-6 w-6 items-center justify-center rounded-full"
          style={{ backgroundColor: COLORS.sageText }}
        >
          <Check size={14} color="#FFFFFF" strokeWidth={3} />
        </View>
      ) : (
        <Text
          className="text-xs font-semibold"
          style={{ color: COLORS.terracotta }}
        >
          Upload
        </Text>
      )}
    </Pressable>
  );
}

export default function VerificationStatusScreen() {
  const { draft, profile } = useVendorSignup();
  const { documents } = useAccount();

  const phoneDone = Boolean(profile?.phoneNumber || draft.phoneNumber);
  const locationDone = Boolean(
    (profile?.pincode || draft.pincode) && (profile?.area || draft.area)
  );
  const photoDone = Boolean(profile?.selfie?.uri || draft.selfie?.uri);
  const kycDoc = documents.find((d) => d.type === 'owner_id');
  const kycDone = kycDoc?.status === 'uploaded';

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <PageHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className="px-6 pt-2">
          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="text-[30px] font-bold leading-9 text-ink"
          >
            Verification & KYC
          </Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Complete your shop details to build trust and get more customer
            inquiries.
          </Text>

          {/* Status banner */}
          <View
            className="mt-6 flex-row items-center gap-4 rounded-2xl p-4"
            style={{ backgroundColor: COLORS.sageBg }}
          >
            <View
              className="h-11 w-11 items-center justify-center rounded-full"
              style={{ backgroundColor: COLORS.sageText }}
            >
              <Check size={22} color="#FFFFFF" strokeWidth={2.8} />
            </View>
            <View className="flex-1">
              <Text
                style={{ fontFamily: DISPLAY_FONT, color: COLORS.ink }}
                className="text-lg font-bold"
              >
                {kycDone ? 'Verified Shop' : 'Active Shop'}
              </Text>
              <Text className="mt-0.5 text-sm text-muted">
                {kycDone
                  ? 'Your shop and documents are up to date.'
                  : 'Your shop is active. Add KYC ID anytime.'}
              </Text>
            </View>
          </View>

          {/* Checklist */}
          <View className="mt-4 px-1">
            <VerificationChecklistRow
              icon={<Phone size={19} color={COLORS.terracotta} />}
              label="Phone number"
              completed={phoneDone}
            />
            <VerificationChecklistRow
              icon={<MapPin size={19} color={COLORS.terracotta} />}
              label="Shop location"
              completed={locationDone}
            />
            <VerificationChecklistRow
              icon={<CreditCard size={19} color={COLORS.terracotta} />}
              label="Shop owner ID (KYC)"
              completed={kycDone}
              onPress={() => router.push('/account/documents')}
            />
            <VerificationChecklistRow
              icon={<Store size={19} color={COLORS.terracotta} />}
              label="Shop photo"
              completed={photoDone}
              showDivider={false}
            />
          </View>

          {/* Active date footer */}
          <View className="mt-5 flex-row items-center justify-between border-t border-borderWarm px-1 pt-4">
            <View className="flex-row items-center gap-3">
              <Calendar size={18} color={COLORS.terracotta} />
              <Text className="text-sm font-medium text-muted">
                Active since
              </Text>
            </View>
            <Text className="text-sm font-semibold text-ink">
              {formatReadableDate(profile?.signedUpAt)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

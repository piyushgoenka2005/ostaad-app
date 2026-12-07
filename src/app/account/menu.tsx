import { Image } from 'expo-image';
import { router } from 'expo-router';
import {
  Check,
  ChevronRight,
  HelpCircle,
  Info,
  Lock,
  LogOut,
  User,
  X,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OstaadLogo } from '@/components/OstaadLogo';
import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

export default function AccountMenuScreen() {
  const { draft, profile, updateProfileDetails, resetOnboarding } =
    useVendorSignup();
  const { documents } = useAccount();

  const shopName = profile?.shopName || draft.shopName || 'Maa Tara Hardware';
  const pincode = profile?.pincode || draft.pincode || '—';
  const area = profile?.area || draft.area || '';
  const phoneNumber = profile?.phoneNumber || draft.phoneNumber || '';
  const selfieUri = profile?.selfie?.uri || draft.selfie?.uri || '';
  const hasAllCoreDocs = documents
    .slice(0, 3)
    .every((doc) => doc.status === 'uploaded');

  const [editOpen, setEditOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [editShopName, setEditShopName] = useState(shopName);
  const [editPhone, setEditPhone] = useState(phoneNumber);
  const [editArea, setEditArea] = useState(area);
  const [editPin, setEditPin] = useState(pincode === '—' ? '' : pincode);

  const openEditProfile = () => {
    setEditShopName(shopName);
    setEditPhone(phoneNumber);
    setEditArea(area);
    setEditPin(pincode === '—' ? '' : pincode);
    setEditOpen(true);
  };

  const handleSaveProfile = () => {
    if (editShopName.trim().length < 2) {
      Alert.alert('Shop name required', 'Please enter a valid shop name.');
      return;
    }
    updateProfileDetails({
      shopName: editShopName.trim(),
      phoneNumber: editPhone.replace(/\D/g, ''),
      area: editArea.trim(),
      pincode: editPin.replace(/\D/g, ''),
    });
    setEditOpen(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out of this vendor session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: async () => {
            await resetOnboarding();
            router.replace('/');
          },
        },
      ]
    );
  };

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
            Account
          </Text>

          {/* Shop header card */}
          <View className="mt-5 flex-row items-center gap-3.5 rounded-2xl border border-borderWarm bg-white p-3.5">
            <View className="h-20 w-20 overflow-hidden rounded-xl bg-sand">
              <Image
                source={
                  selfieUri
                    ? { uri: selfieUri }
                    : require('@/assets/images/welcome-shop.jpg')
                }
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
              />
            </View>

            <View className="flex-1">
              <Text
                numberOfLines={1}
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-lg font-bold text-ink"
              >
                {shopName}
              </Text>
              <Text className="mt-0.5 text-sm text-muted">PIN {pincode}</Text>

              <View
                className="mt-2 self-start flex-row items-center gap-1 rounded-md px-2 py-0.5"
                style={{ backgroundColor: COLORS.sageBg }}
              >
                <Check size={12} color={COLORS.sageText} strokeWidth={2.5} />
                <Text
                  className="text-xs font-semibold"
                  style={{ color: COLORS.sageText }}
                >
                  {hasAllCoreDocs ? 'Verified' : 'Active'}
                </Text>
              </View>
            </View>
          </View>

          {/* Menu list */}
          <View className="mt-4 px-1">
            <Pressable
              onPress={openEditProfile}
              className="flex-row items-center justify-between border-b border-borderWarm py-4 active:opacity-70"
            >
              <View className="flex-row items-center gap-3.5">
                <User size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">
                  Edit profile
                </Text>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Account Sign-in',
                  'Your OSTAAD vendor account uses Phone / Google sign-in. Password settings will sync once Cloudflare Auth is connected.'
                )
              }
              className="flex-row items-center justify-between border-b border-borderWarm py-4 active:opacity-70"
            >
              <View className="flex-row items-center gap-3.5">
                <Lock size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">
                  Change password
                </Text>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Help & Support',
                  'Need help with your OSTAAD shop account or quotations? Reach us at support@ostaad.shop.'
                )
              }
              className="flex-row items-center justify-between border-b border-borderWarm py-4 active:opacity-70"
            >
              <View className="flex-row items-center gap-3.5">
                <HelpCircle size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">
                  Help & support
                </Text>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={() => setAboutOpen(true)}
              className="flex-row items-center justify-between border-b border-borderWarm py-4 active:opacity-70"
            >
              <View className="flex-row items-center gap-3.5">
                <Info size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">
                  About OSTAAD
                </Text>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>
          </View>

          {/* Log out button */}
          <Pressable
            onPress={handleLogout}
            accessibilityRole="button"
            className="mt-5 flex-row items-center gap-3 rounded-2xl border border-borderWarm bg-white px-4 py-3.5 active:opacity-80"
          >
            <LogOut size={19} color={COLORS.danger} />
            <Text
              className="text-base font-semibold"
              style={{ color: COLORS.danger }}
            >
              Log out
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEditOpen(false)}
      >
        <View className="flex-1 justify-end bg-black/45">
          <View className="rounded-t-3xl bg-cream px-6 pt-5 pb-8">
            <View className="flex-row items-center justify-between pb-3">
              <Text
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-xl font-bold text-ink"
              >
                Edit Profile
              </Text>
              <Pressable
                onPress={() => setEditOpen(false)}
                className="h-8 w-8 items-center justify-center rounded-full bg-sand"
              >
                <X size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <View className="gap-3">
              <View>
                <Text className="mb-1 text-xs font-medium text-muted">
                  Shop Name
                </Text>
                <TextInput
                  value={editShopName}
                  onChangeText={setEditShopName}
                  className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>
              <View>
                <Text className="mb-1 text-xs font-medium text-muted">
                  Phone Number
                </Text>
                <TextInput
                  value={editPhone}
                  onChangeText={(v) => setEditPhone(v.replace(/\D/g, ''))}
                  keyboardType="phone-pad"
                  maxLength={10}
                  className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>
              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Text className="mb-1 text-xs font-medium text-muted">
                    Area
                  </Text>
                  <TextInput
                    value={editArea}
                    onChangeText={setEditArea}
                    className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                  />
                </View>
                <View className="w-28">
                  <Text className="mb-1 text-xs font-medium text-muted">
                    PIN Code
                  </Text>
                  <TextInput
                    value={editPin}
                    onChangeText={(v) => setEditPin(v.replace(/\D/g, ''))}
                    keyboardType="number-pad"
                    maxLength={6}
                    className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                  />
                </View>
              </View>
            </View>

            <View className="mt-5">
              <PrimaryButton label="Save Changes" onPress={handleSaveProfile} />
            </View>
          </View>
        </View>
      </Modal>

      {/* About OSTAAD Modal */}
      <Modal
        visible={aboutOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAboutOpen(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/45 px-6">
          <View className="w-full rounded-3xl bg-cream p-6">
            <View className="flex-row items-center justify-between">
              <OstaadLogo size={32} />
              <Pressable
                onPress={() => setAboutOpen(false)}
                className="h-8 w-8 items-center justify-center rounded-full bg-sand"
              >
                <X size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <Text className="mt-4 text-sm leading-6 text-muted">
              OSTAAD Vendor App connects verified building material suppliers
              across West Bengal with live homeowner and contractor quotation
              enquiries.
            </Text>
            <Text className="mt-3 text-xs font-medium text-muted">
              Version 1.0.0
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

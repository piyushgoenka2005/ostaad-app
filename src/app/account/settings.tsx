import {
  Bell,
  ChevronDown,
  Contrast,
  Globe,
  Mail,
  Megaphone,
  X,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PageHeader } from '@/components/PageHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import type { AppLanguage, AppThemeMode } from '@/types/account';

const LANGUAGES: AppLanguage[] = ['English', 'বাংলা', 'हिन्दी'];
const THEMES: AppThemeMode[] = ['Light', 'System'];

function SettingToggleRow({
  icon,
  title,
  subtitle,
  value,
  onValueChange,
  showDivider = true,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  showDivider?: boolean;
}) {
  return (
    <View
      className={`flex-row items-center justify-between py-4 ${
        showDivider ? 'border-b border-borderWarm' : ''
      }`}
    >
      <View className="flex-1 flex-row items-center gap-3.5 pr-3">
        {icon}
        <View className="flex-1">
          <Text className="text-base font-medium text-ink">{title}</Text>
          <Text className="mt-0.5 text-xs text-muted">{subtitle}</Text>
        </View>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#D6D0C4', true: COLORS.navy }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default function AppSettingsScreen() {
  const { settings, updateSettings } = useAccount();
  const [pickerType, setPickerType] = useState<'language' | 'theme' | null>(
    null
  );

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
            App Settings
          </Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Manage how you use the OSTAAD app.
          </Text>

          <View className="mt-5 px-1">
            <SettingToggleRow
              icon={<Bell size={20} color={COLORS.terracotta} />}
              title="Price update reminders"
              subtitle="Get reminders to update your quote rates"
              value={settings.priceUpdateReminders}
              onValueChange={(val) =>
                updateSettings({ priceUpdateReminders: val })
              }
            />
            <SettingToggleRow
              icon={<Mail size={20} color={COLORS.terracotta} />}
              title="Inquiry notifications"
              subtitle="Get notified for new quotation requests"
              value={settings.inquiryNotifications}
              onValueChange={(val) =>
                updateSettings({ inquiryNotifications: val })
              }
            />
            <SettingToggleRow
              icon={<Megaphone size={20} color={COLORS.terracotta} />}
              title="Offers & updates"
              subtitle="Product updates and new features"
              value={settings.offersAndUpdates}
              onValueChange={(val) =>
                updateSettings({ offersAndUpdates: val })
              }
              showDivider={false}
            />
          </View>

          <View className="mt-5 gap-3">
            <Pressable
              onPress={() => setPickerType('language')}
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-80"
            >
              <View className="flex-row items-center gap-3.5">
                <Globe size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">Language</Text>
              </View>
              <View className="flex-row items-center gap-1.5">
                <Text className="text-sm font-medium text-muted">
                  {settings.language}
                </Text>
                <ChevronDown size={16} color={COLORS.muted} />
              </View>
            </Pressable>

            <Pressable
              onPress={() => setPickerType('theme')}
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-80"
            >
              <View className="flex-row items-center gap-3.5">
                <Contrast size={19} color={COLORS.terracotta} />
                <Text className="text-base font-medium text-ink">Theme</Text>
              </View>
              <View className="flex-row items-center gap-1.5">
                <Text className="text-sm font-medium text-muted">
                  {settings.theme}
                </Text>
                <ChevronDown size={16} color={COLORS.muted} />
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={pickerType !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerType(null)}
      >
        <View className="flex-1 justify-end bg-black/45">
          <View className="rounded-t-3xl bg-cream px-6 pt-5 pb-8">
            <View className="flex-row items-center justify-between pb-3">
              <Text
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-xl font-bold text-ink"
              >
                {pickerType === 'language' ? 'Select Language' : 'Select Theme'}
              </Text>
              <Pressable
                onPress={() => setPickerType(null)}
                className="h-8 w-8 items-center justify-center rounded-full bg-sand"
              >
                <X size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <View className="gap-2">
              {(pickerType === 'language' ? LANGUAGES : THEMES).map(
                (option) => {
                  const isActive =
                    pickerType === 'language'
                      ? settings.language === option
                      : settings.theme === option;

                  return (
                    <Pressable
                      key={option}
                      onPress={() => {
                        if (pickerType === 'language') {
                          updateSettings({ language: option as AppLanguage });
                        } else {
                          updateSettings({ theme: option as AppThemeMode });
                        }
                        setPickerType(null);
                      }}
                      className="rounded-xl border px-4 py-3.5"
                      style={{
                        borderColor: isActive ? COLORS.navy : COLORS.borderWarm,
                        backgroundColor: isActive ? COLORS.navy : '#FFFFFF',
                      }}
                    >
                      <Text
                        className="text-sm font-semibold"
                        style={{ color: isActive ? '#FFFFFF' : COLORS.ink }}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                }
              )}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

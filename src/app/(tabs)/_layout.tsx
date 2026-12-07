import { Tabs } from 'expo-router';
import { Home, Package, Tag, User } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';

type TabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

const TAB_CONFIG = [
  { name: 'home', label: 'Home', Icon: Home },
  { name: 'products', label: 'Products', Icon: Package },
  { name: 'inquiries', label: 'Inquiries', Icon: Tag },
  { name: 'account', label: 'Account', Icon: User },
] as const;

function VendorTabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-t border-borderWarm bg-white px-3 pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 10) }}
    >
      <View className="flex-row items-center justify-between gap-1.5">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG.find((t) => t.name === route.name);
          if (!config) return null;

          const { Icon, label } = config;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              className="flex-1 items-center justify-center rounded-2xl py-2"
              style={{
                backgroundColor: isFocused ? COLORS.navy : 'transparent',
              }}
            >
              <Icon
                size={20}
                color={isFocused ? '#FFFFFF' : COLORS.muted}
                strokeWidth={isFocused ? 2.2 : 1.9}
              />
              <Text
                numberOfLines={1}
                className="mt-1 text-[11px] font-semibold"
                style={{
                  color: isFocused ? '#FFFFFF' : COLORS.muted,
                }}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <VendorTabBar {...props} />}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="products" options={{ title: 'Products' }} />
      <Tabs.Screen name="inquiries" options={{ title: 'Inquiries' }} />
      <Tabs.Screen name="account" options={{ title: 'Account' }} />
    </Tabs>
  );
}

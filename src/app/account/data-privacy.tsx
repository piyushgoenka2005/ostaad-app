import { router } from 'expo-router';
import { ChevronRight, Database, Download, Trash2, X } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Share, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PageHeader } from '@/components/PageHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import { useCatalogue } from '@/context/CatalogueContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

export default function DataPrivacyScreen() {
  const { draft, profile, resetOnboarding } = useVendorSignup();
  const {
    selectedCategoryIds,
    selectedProductIds,
    selectedBrandIds,
    savedCatalogue,
    resetCatalogue,
  } = useCatalogue();
  const { documents, settings, resetDocumentsOnly, resetAllAccountData } =
    useAccount();

  const [manageModalOpen, setManageModalOpen] = useState(false);

  const handleDownloadData = async () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        vendorProfile: profile ?? draft,
        catalogue: savedCatalogue ?? {
          selectedCategoryIds,
          selectedProductIds,
          selectedBrandIds,
        },
        documents: documents.map((d) => ({
          id: d.id,
          type: d.type,
          title: d.title,
          subtitle: d.subtitle,
          status: d.status,
          updatedAt: d.updatedAt,
        })),
        settings,
      },
      null,
      2
    );

    try {
      await Share.share({
        title: 'OSTAAD Shop & Catalogue Data',
        message: payload,
      });
    } catch {
      Alert.alert('Export Ready', payload.slice(0, 500));
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete my account',
      'This will permanently clear your local shop profile, catalogue, documents, and settings from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await Promise.all([
              resetOnboarding(),
              resetCatalogue(),
              resetAllAccountData(),
            ]);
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
            Data & Privacy
          </Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Control your shop data on OSTAAD.
          </Text>

          <View className="mt-6 gap-3.5">
            <Pressable
              onPress={() => void handleDownloadData()}
              accessibilityRole="button"
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-85"
            >
              <View className="flex-1 flex-row items-center gap-3.5 pr-2">
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-sand">
                  <Download size={19} color={COLORS.ink} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-ink">
                    Download my data
                  </Text>
                  <Text className="mt-0.5 text-xs text-muted">
                    Get a copy of your shop and catalogue data
                  </Text>
                </View>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={() => setManageModalOpen(true)}
              accessibilityRole="button"
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-85"
            >
              <View className="flex-1 flex-row items-center gap-3.5 pr-2">
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-sand">
                  <Database size={19} color={COLORS.ink} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-ink">
                    Manage data
                  </Text>
                  <Text className="mt-0.5 text-xs text-muted">
                    Update or delete specific data
                  </Text>
                </View>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={handleDeleteAccount}
              accessibilityRole="button"
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-85"
            >
              <View className="flex-1 flex-row items-center gap-3.5 pr-2">
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                  <Trash2 size={19} color={COLORS.danger} />
                </View>
                <View className="flex-1">
                  <Text
                    className="text-base font-bold"
                    style={{ color: COLORS.danger }}
                  >
                    Delete my account
                  </Text>
                  <Text className="mt-0.5 text-xs text-muted">
                    Permanently remove your shop and data
                  </Text>
                </View>
              </View>
              <ChevronRight size={18} color={COLORS.danger} />
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={manageModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setManageModalOpen(false)}
      >
        <View className="flex-1 justify-end bg-black/45">
          <View className="rounded-t-3xl bg-cream px-6 pt-5 pb-8">
            <View className="flex-row items-center justify-between pb-3">
              <Text
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-xl font-bold text-ink"
              >
                Manage Local Data
              </Text>
              <Pressable
                onPress={() => setManageModalOpen(false)}
                className="h-8 w-8 items-center justify-center rounded-full bg-sand"
              >
                <X size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <View className="gap-3">
              <Pressable
                onPress={async () => {
                  await resetCatalogue();
                  setManageModalOpen(false);
                  Alert.alert('Cleared', 'Your saved catalogue selection has been reset.');
                }}
                className="rounded-xl border border-borderWarm bg-white p-4 active:bg-sand"
              >
                <Text className="text-sm font-bold text-ink">
                  Clear Catalogue Selections
                </Text>
                <Text className="mt-0.5 text-xs text-muted">
                  Remove saved categories, products, and brands
                </Text>
              </Pressable>

              <Pressable
                onPress={async () => {
                  await resetDocumentsOnly();
                  setManageModalOpen(false);
                  Alert.alert('Cleared', 'Uploaded shop documents have been reset.');
                }}
                className="rounded-xl border border-borderWarm bg-white p-4 active:bg-sand"
              >
                <Text className="text-sm font-bold text-ink">
                  Clear Uploaded Documents
                </Text>
                <Text className="mt-0.5 text-xs text-muted">
                  Reset GST, ID, and Business Proof attachments
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import {
  Camera,
  ChevronRight,
  CreditCard,
  FileText,
  Image as ImageIcon,
  Plus,
  Store,
  Trash2,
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

import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import type { ShopDocument, ShopDocumentType } from '@/types/account';

function DocumentIcon({ type }: { type: ShopDocumentType }) {
  if (type === 'owner_id') {
    return <CreditCard size={20} color={COLORS.terracotta} />;
  }
  if (type === 'business_proof') {
    return <Store size={20} color={COLORS.terracotta} />;
  }
  return <FileText size={20} color={COLORS.terracotta} />;
}

export default function ShopDocumentsScreen() {
  const { documents, upsertDocument, removeDocument } = useAccount();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingDoc, setEditingDoc] = useState<ShopDocument | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const openEditModal = (doc: ShopDocument) => {
    setEditingDoc(doc);
    setTitle(doc.title);
    setSubtitle(doc.subtitle);
    setFileUri(doc.fileUri);
    setFileName(doc.fileName);
    setModalVisible(true);
  };

  const openNewModal = () => {
    setEditingDoc(null);
    setTitle('');
    setSubtitle('');
    setFileUri(null);
    setFileName(null);
    setModalVisible(true);
  };

  const pickImage = async (fromCamera: boolean) => {
    try {
      if (fromCamera) {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Permission needed',
            'Please allow camera access to photograph your document.'
          );
          return;
        }
        const res = await ImagePicker.launchCameraAsync({
          quality: 0.8,
          allowsEditing: true,
        });
        if (!res.canceled && res.assets[0]) {
          const asset = res.assets[0];
          setFileUri(asset.uri);
          setFileName(asset.fileName ?? `document-${Date.now()}.jpg`);
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Permission needed',
            'Please allow photo library access to attach a document.'
          );
          return;
        }
        const res = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          quality: 0.8,
        });
        if (!res.canceled && res.assets[0]) {
          const asset = res.assets[0];
          setFileUri(asset.uri);
          setFileName(asset.fileName ?? `document-${Date.now()}.jpg`);
        }
      }
    } catch {
      Alert.alert('Upload error', 'Could not select document image.');
    }
  };

  const handleSave = () => {
    const cleanTitle = title.trim();
    if (cleanTitle.length < 2) {
      Alert.alert('Document name required', 'Please enter a document title.');
      return;
    }
    upsertDocument({
      id: editingDoc?.id,
      type: editingDoc?.type ?? 'other',
      title: cleanTitle,
      subtitle: subtitle.trim() || 'Shop verification document',
      fileUri,
      fileName,
    });
    setModalVisible(false);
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
            Shop Documents
          </Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Upload and manage your shop documents.
          </Text>

          <View className="mt-6 gap-3.5">
            {documents.map((doc) => {
              const isUploaded = doc.status === 'uploaded';
              return (
                <Pressable
                  key={doc.id}
                  onPress={() => openEditModal(doc)}
                  accessibilityRole="button"
                  className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4 active:opacity-85"
                >
                  <View className="flex-1 flex-row items-center gap-3.5 pr-2">
                    <View className="h-10 w-10 items-center justify-center rounded-xl bg-sand">
                      <DocumentIcon type={doc.type} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-bold text-ink">
                        {doc.title}
                      </Text>
                      <Text
                        numberOfLines={1}
                        className="mt-0.5 text-xs text-muted"
                      >
                        {doc.fileName || doc.subtitle}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center gap-2">
                    <View
                      className="rounded-md px-2.5 py-1"
                      style={{
                        backgroundColor: isUploaded
                          ? COLORS.sageBg
                          : COLORS.sand,
                      }}
                    >
                      <Text
                        className="text-xs font-semibold"
                        style={{
                          color: isUploaded ? COLORS.sageText : COLORS.ink,
                        }}
                      >
                        {isUploaded ? 'Uploaded' : 'Add'}
                      </Text>
                    </View>
                    <ChevronRight size={18} color={COLORS.muted} />
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={openNewModal}
            accessibilityRole="button"
            className="mt-5 h-13 flex-row items-center justify-center gap-2 rounded-2xl border bg-sand/60 py-3.5 active:opacity-80"
            style={{ borderColor: COLORS.terracotta }}
          >
            <Plus size={18} color={COLORS.terracotta} strokeWidth={2.5} />
            <Text
              className="text-sm font-semibold"
              style={{ color: COLORS.terracotta }}
            >
              Upload New Document
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Upload / Edit modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/45">
          <View className="rounded-t-3xl bg-cream px-6 pt-5 pb-8">
            <View className="flex-row items-center justify-between">
              <Text
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-xl font-bold text-ink"
              >
                {editingDoc ? editingDoc.title : 'Upload New Document'}
              </Text>
              <Pressable
                onPress={() => setModalVisible(false)}
                hitSlop={10}
                className="h-8 w-8 items-center justify-center rounded-full bg-sand"
              >
                <X size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <View className="mt-4 gap-3">
              <View>
                <Text className="mb-1 text-xs font-medium text-muted">
                  Document Title
                </Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="e.g. Trade Licence"
                  placeholderTextColor="#9CA3AF"
                  className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>

              <View>
                <Text className="mb-1 text-xs font-medium text-muted">
                  {editingDoc?.type === 'gst'
                    ? 'GSTIN / Reference'
                    : 'Document Details'}
                </Text>
                <TextInput
                  value={subtitle}
                  onChangeText={setSubtitle}
                  placeholder={
                    editingDoc?.type === 'gst'
                      ? 'e.g. GSTIN: 19ABCDE1234F1Z5'
                      : 'e.g. Aadhaar / PAN / Licence no.'
                  }
                  placeholderTextColor="#9CA3AF"
                  className="h-12 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>

              {fileUri ? (
                <View className="overflow-hidden rounded-2xl border border-borderWarm bg-white p-2.5">
                  <Image
                    source={{ uri: fileUri }}
                    style={{ width: '100%', height: 150, borderRadius: 12 }}
                    contentFit="cover"
                  />
                  <Text
                    numberOfLines={1}
                    className="mt-2 text-xs font-medium text-muted"
                  >
                    {fileName || 'Attached image'}
                  </Text>
                </View>
              ) : null}

              <View className="flex-row gap-3">
                <Pressable
                  onPress={() => void pickImage(true)}
                  className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-borderWarm bg-white active:bg-sand"
                >
                  <Camera size={16} color={COLORS.navy} />
                  <Text className="text-xs font-semibold text-navy">
                    Take Photo
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => void pickImage(false)}
                  className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-borderWarm bg-white active:bg-sand"
                >
                  <ImageIcon size={16} color={COLORS.navy} />
                  <Text className="text-xs font-semibold text-navy">
                    Choose Image
                  </Text>
                </Pressable>
              </View>
            </View>

            <View className="mt-5 gap-2.5">
              <PrimaryButton label="Save Document" onPress={handleSave} />

              {editingDoc ? (
                <Pressable
                  onPress={() => {
                    removeDocument(editingDoc.id);
                    setModalVisible(false);
                  }}
                  className="flex-row items-center justify-center gap-1.5 py-2 active:opacity-70"
                >
                  <Trash2 size={14} color={COLORS.danger} />
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: COLORS.danger }}
                  >
                    Clear attachment
                  </Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

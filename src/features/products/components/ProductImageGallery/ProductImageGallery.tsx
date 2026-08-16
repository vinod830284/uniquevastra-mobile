import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { ImageOff, Maximize2, X } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './ProductImageGallery.styles';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const GALLERY_HEIGHT = WINDOW_WIDTH * 1.2; // 4:5 aspect ratio

export interface ProductImageGalleryProps {
  images: string[];
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = React.memo(
  ({ images }) => {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [modalIndex, setModalIndex] = useState<number>(0);

    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const slideSize = event.nativeEvent.layoutMeasurement.width;
      const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
      if (index !== activeIndex && index >= 0 && index < images.length) {
        setActiveIndex(index);
      }
    };

    const handleImageTap = (index: number) => {
      setModalIndex(index);
      setModalVisible(true);
    };

    if (!images || images.length === 0) {
      return (
        <View style={[styles.placeholderContainer, { height: GALLERY_HEIGHT }]}>
          <ImageOff color={colors.gray400} size={36} />
          <AppText color={colors.textMuted} style={styles.placeholderText} variant="caption">
            UNIQUEVASTRA IMAGE
          </AppText>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        {/* Main Swipeable Image List */}
        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={images}
          keyExtractor={(_, index) => index.toString()}
          onScroll={onScroll}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              activeOpacity={0.95}
              accessibilityLabel={`Product image ${index + 1} of ${images.length}`}
              accessibilityRole="imagebutton"
              style={styles.imageItem}
              onPress={() => handleImageTap(index)}
            >
              <Image resizeMode="cover" source={{ uri: item }} style={styles.image} />
              <View style={styles.zoomHint}>
                <Maximize2 color={colors.surface} size={14} />
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Pagination Dot Indicator */}
        {images.length > 1 && (
          <View style={styles.pagination}>
            {images.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.dot,
                  activeIndex === idx ? styles.activeDot : null,
                ]}
              />
            ))}
          </View>
        )}

        {/* Fullscreen Image Viewer Modal */}
        <Modal
          transparent
          animationType="fade"
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalHeader}>
              <AppText color={colors.surface} variant="caption" weight="700">
                {modalIndex + 1} / {images.length}
              </AppText>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
                <X color={colors.surface} size={24} />
              </TouchableOpacity>
            </View>

            <FlatList
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              data={images}
              initialScrollIndex={modalIndex}
              getItemLayout={(_, index) => ({
                length: WINDOW_WIDTH,
                offset: WINDOW_WIDTH * index,
                index,
              })}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.modalSlide}>
                  <Image resizeMode="contain" source={{ uri: item }} style={styles.fullscreenImage} />
                </View>
              )}
            />
          </View>
        </Modal>
      </View>
    );
  }
);

ProductImageGallery.displayName = 'ProductImageGallery';

import React, { useState } from 'react';
import { Image, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { X } from 'lucide-react-native';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewImageGrid.styles';

export interface ReviewImageGridProps {
  images?: string[];
}

export const ReviewImageGrid: React.FC<ReviewImageGridProps> = React.memo(
  ({ images }) => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (!images || images.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.gridRow}>
          {images.map((imgUrl, index) => (
            <TouchableOpacity
              key={`${imgUrl}_${index}`}
              activeOpacity={0.85}
              style={styles.thumbnailWrapper}
              onPress={() => setSelectedImage(imgUrl)}
            >
              <Image
                resizeMode="cover"
                source={{ uri: imgUrl }}
                style={styles.thumbnail}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Fullscreen Image Modal */}
        <Modal
          animationType="fade"
          transparent
          visible={!!selectedImage}
          onRequestClose={() => setSelectedImage(null)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.closeBtn}
              onPress={() => setSelectedImage(null)}
            >
              <X color={colors.surface} size={24} />
            </TouchableOpacity>

            {selectedImage && (
              <Image
                resizeMode="contain"
                source={{ uri: selectedImage }}
                style={styles.fullImage}
              />
            )}
          </View>
        </Modal>
      </View>
    );
  }
);

ReviewImageGrid.displayName = 'ReviewImageGrid';

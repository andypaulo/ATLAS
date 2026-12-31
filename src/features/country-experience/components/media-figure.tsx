import { ExternalLink, Image as ImageIcon } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import type { EditorialMedia } from '@/types/country-experience';

interface MediaFigureProps {
  media: EditorialMedia;
  aspectRatio?: number;
  compact?: boolean;
}

/**
 * Figura editorial com legenda, crédito, licença e fallback tipográfico limpo
 * caso a imagem externa não carregue (ex.: ambiente offline).
 */
export function MediaFigure({ media, aspectRatio = 16 / 9, compact = false }: MediaFigureProps) {
  const { palette } = useAtlasTheme();
  const [failed, setFailed] = useState(false);

  const sourceObj = typeof media.source === 'string' ? { uri: media.source } : media.source;

  const openSource = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(media.sourceUrl, '_blank', 'noopener,noreferrer');
    } else {
      void Linking.openURL(media.sourceUrl);
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.frame,
          {
            aspectRatio,
            backgroundColor: palette.surface.pill,
            borderColor: palette.surface.border,
          },
          compact && styles.frameCompact,
        ]}
      >
        {!failed ? (
          <Image
            source={sourceObj}
            resizeMode={media.kind === 'flag' ? 'contain' : 'cover'}
            style={styles.image}
            accessibilityLabel={media.title}
            onError={() => setFailed(true)}
          />
        ) : (
          <View style={styles.fallback}>
            <ImageIcon size={22} color={palette.text.muted} />
            <Text style={[styles.fallbackTitle, { color: palette.text.primary }]} numberOfLines={2}>
              {media.title}
            </Text>
            <Text style={[styles.fallbackHint, { color: palette.text.muted }]}>
              Imagem externa indisponível neste momento
            </Text>
          </View>
        )}
      </View>

      <View style={styles.captionBlock}>
        <Text style={[styles.caption, { color: palette.text.secondary }]}>{media.caption}</Text>
        <Pressable onPress={openSource} style={styles.creditRow}>
          <Text style={[styles.credit, { color: palette.text.muted }]} numberOfLines={1}>
            {media.credit} · {media.license}
            {media.yearLabel ? ` · ${media.yearLabel}` : ''}
          </Text>
          <ExternalLink size={11} color={palette.text.muted} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  frame: {
    width: '100%',
    borderRadius: Radii.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  frameCompact: {
    borderRadius: Radii.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
  },
  fallbackTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
    textAlign: 'center',
  },
  fallbackHint: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    textAlign: 'center',
  },
  captionBlock: {
    gap: 3,
  },
  caption: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12,
    lineHeight: 17,
  },
  creditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
  },
  credit: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '600',
  },
});

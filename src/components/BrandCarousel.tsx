import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

const { width: W } = Dimensions.get('window');

// ─── Types ────────────────────────────────────────────────────────────────────

type ContentType = 'emoji' | 'text';

type Brand = {
  id: string;
  bg: string;
  content: ContentType;
  value: string;
  color?: string;
  large?: boolean;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold' | '600' | '700' | '800';
  letterSpacing?: number;
};

type Slide = {
  title: string;
  subtitle: string;
  brands: Brand[];
};

// ─── Slide Data ───────────────────────────────────────────────────────────────
//  Row pattern: [Red | White | Black] / [White | Red | White] / [Black | White | Red]
//  This mirrors the checkerboard layout in the Figma.

const SLIDES: Slide[] = [
  {
    title: '30+ brands & unbeatable offers',
    subtitle: 'Across fashion, home & everyday essentials',
    brands: [
      // Row 1
      { id: '1', bg: '#C8102E', content: 'emoji', value: '🧳' },
      { id: '2', bg: '#FFFFFF', content: 'emoji', value: '🛋️' },
      { id: '3', bg: '#000000', content: 'text', value: 'ZARA', color: '#FFFFFF', fontSize: 14, fontWeight: '800', letterSpacing: 2 },
      // Row 2
      { id: '4', bg: '#FFFFFF', content: 'emoji', value: '💄' },
      { id: '5', bg: '#C8102E', content: 'emoji', value: '🔥', large: true },
      { id: '6', bg: '#FFFFFF', content: 'emoji', value: '👕' },
      // Row 3
      { id: '7', bg: '#000000', content: 'text', value: 'adidas', color: '#FFFFFF', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
      { id: '8', bg: '#FFFFFF', content: 'emoji', value: '👟' },
      { id: '9', bg: '#C8102E', content: 'text', value: "LEVI'S", color: '#FFFFFF', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
    ],
  },
  {
    title: '30+ brands & unbeatable offers',
    subtitle: 'New arrivals every week — shop now',
    brands: [
      { id: '1', bg: '#C8102E', content: 'emoji', value: '👗' },
      { id: '2', bg: '#FFFFFF', content: 'emoji', value: '🏡' },
      { id: '3', bg: '#000000', content: 'emoji', value: '👔' },
      { id: '4', bg: '#FFFFFF', content: 'emoji', value: '🎒' },
      { id: '5', bg: '#C8102E', content: 'emoji', value: '⌚', large: true },
      { id: '6', bg: '#FFFFFF', content: 'emoji', value: '💍' },
      { id: '7', bg: '#000000', content: 'emoji', value: '🕶️' },
      { id: '8', bg: '#FFFFFF', content: 'emoji', value: '👒' },
      { id: '9', bg: '#C8102E', content: 'emoji', value: '👜' },
    ],
  },
  {
    title: '30+ brands & unbeatable offers',
    subtitle: 'Shop, save & repeat — only at Fashion Factory',
    brands: [
      { id: '1', bg: '#C8102E', content: 'emoji', value: '🧴' },
      { id: '2', bg: '#FFFFFF', content: 'emoji', value: '🌿' },
      { id: '3', bg: '#000000', content: 'emoji', value: '📱' },
      { id: '4', bg: '#FFFFFF', content: 'emoji', value: '🎮' },
      { id: '5', bg: '#C8102E', content: 'emoji', value: '🎧', large: true },
      { id: '6', bg: '#FFFFFF', content: 'emoji', value: '⚽' },
      { id: '7', bg: '#000000', content: 'emoji', value: '🚴' },
      { id: '8', bg: '#FFFFFF', content: 'emoji', value: '🎨' },
      { id: '9', bg: '#C8102E', content: 'emoji', value: '🧸' },
    ],
  },
];

// Render grid as explicit rows for precise row-level alignment
const GRID_ROWS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
];

const CIRCLE_SIZE = 72;
const CIRCLE_SIZE_LARGE = 84;
const CIRCLE_GAP = 10;

// ─── BrandCircle ──────────────────────────────────────────────────────────────

function BrandCircle({ brand }: { brand: Brand }) {
  const size = brand.large ? CIRCLE_SIZE_LARGE : CIRCLE_SIZE;
  const isWhite = brand.bg === '#FFFFFF';
  const emojiSize = brand.large ? 30 : 24;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: brand.bg,
        alignItems: 'center',
        justifyContent: 'center',
        margin: CIRCLE_GAP / 2,
        // Subtle shadow on white circles to lift them off the pink background
        ...(isWhite && {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
          elevation: 4,
        }),
      }}
    >
      {brand.content === 'emoji' ? (
        <Text style={{ fontSize: emojiSize }}>{brand.value}</Text>
      ) : (
        <Text
          style={{
            color: brand.color ?? '#FFFFFF',
            fontSize: brand.fontSize ?? 12,
            fontWeight: brand.fontWeight ?? '700',
            letterSpacing: brand.letterSpacing ?? 0,
            textAlign: 'center',
          }}
        >
          {brand.value}
        </Text>
      )}
    </View>
  );
}

// ─── BrandCarousel ────────────────────────────────────────────────────────────

export default function BrandCarousel() {
  const scrollRef = useRef<ScrollView>(null);
  const indexRef = useRef(0); // tracks index without closure staleness
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % SLIDES.length;
      scrollRef.current?.scrollTo({ x: next * W, animated: true });
      indexRef.current = next;
      setActiveIndex(next);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / W);
    indexRef.current = index;
    setActiveIndex(index);
  };

  return (
    <View>
      {/* ── Scrollable Slides ─────────────────────────────────── */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumScrollEnd}
      >
        {SLIDES.map((slide, i) => (
          <View
            key={i}
            style={{ width: W, alignItems: 'center', paddingHorizontal: 20 }}
          >
            {/* 3×3 Brand Grid */}
            <View style={{ marginBottom: 22 }}>
              {GRID_ROWS.map((row, rowIdx) => (
                <View
                  key={rowIdx}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {row.map((brandIdx) => (
                    <BrandCircle
                      key={slide.brands[brandIdx].id}
                      brand={slide.brands[brandIdx]}
                    />
                  ))}
                </View>
              ))}
            </View>

            {/* Slide Title */}
            <Text
              style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1A1A1A',
                textAlign: 'center',
                marginBottom: 6,
                paddingHorizontal: 10,
              }}
            >
              {slide.title}
            </Text>

            {/* Slide Subtitle */}
            <Text
              style={{
                fontSize: 13,
                color: '#737373',
                textAlign: 'center',
                paddingHorizontal: 20,
              }}
            >
              {slide.subtitle}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* ── Pagination Dots ───────────────────────────────────── */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 18,
        }}
      >
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={{
              // Active dot is a wider pill; inactive dots are small circles
              width: i === activeIndex ? 20 : 7,
              height: 7,
              borderRadius: 3.5,
              backgroundColor: i === activeIndex ? '#E5303A' : '#CFCFCF',
              marginHorizontal: 3,
            }}
          />
        ))}
      </View>
    </View>
  );
}

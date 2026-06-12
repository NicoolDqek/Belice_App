// Slider.jsx

import React from 'react'
import { StyleSheet, View } from 'react-native'

import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated'

import banners from '../../assets/mocks/banners.json'
import Banners from '../cards/Banners'

export default function Slider() {

  const scrollX = useSharedValue(0)

  const onScrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x
    },
  })

  return (
    <View style={styles.slider}>

      <Animated.FlatList
        data={banners}
        renderItem={({ item, index }) => (
          <Banners
            item={item}
            index={index}
            scrollX={scrollX}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        horizontal

        snapToInterval={320}
        decelerationRate="fast"

        showsHorizontalScrollIndicator={false}
        onScroll={onScrollHandler}
        scrollEventThrottle={15}

        contentContainerStyle={{
          paddingHorizontal: 4,
        }}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  slider: {
    paddingHorizontal:20,
    paddingBottom:20,
    backgroundColor: '#380604',
    borderBottomLeftRadius:40,
    borderBottomRightRadius:40
   
  },
})
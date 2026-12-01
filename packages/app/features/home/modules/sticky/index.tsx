import { memo } from "react"
import { Segment, Sprite } from "@my/ui"
import { useRouter } from "app/hooks/router"
import { ImageBackground } from "react-native"
import { SPRITE_NAME, IMAGES } from "@my/assets"
import { useGameStore, useRem } from "app/store"
import { XStackProps, YStack, View, Text } from "tamagui"
import { useTranslation } from "react-i18next"

const TabComponent = memo<{ tab: Recordable, isActive: boolean, onPress: () => void }>(({ tab, onPress }) => {
  const rem = useRem()

  return (
    <View onPress={onPress} height="100%">
      <ImageBackground
        resizeMode="stretch"
        source={IMAGES.category_game_bg_25[tab.value]}
        style={{ aspectRatio: 1, height: "100%", marginLeft: rem(8), justifyContent: "center", alignItems: "center" }}
      >
        <Sprite iconName={tab.value} source={SPRITE_NAME.CATEGORY_GAME_25} width={rem(40)} height={rem(40)} />
        <Text fontSize={rem(12)} numberOfLines={1}>{tab.label}</Text>
      </ImageBackground>
    </View>
  )
})

export function Sticky(props: XStackProps) {
  const rem = useRem()
  const router = useRouter()
  const { t } = useTranslation()
  const homeList = useGameStore(state => state.homeList)

  /** 切换 tab */
  const handleTabChange = (value: string | number) => {
    router.push(`/game/search?type=${value}&id=0`)
  }

  return (
    <YStack pb={rem(8)} position="relative" {...props}>
      <Segment
        shrink
        bg="$background"
        height={rem(80)}
        TabComponent={TabComponent}
        onValueChange={handleTabChange}
        tabs={homeList.map((item) => ({ label: t(`sort.${item.code}`), value: item.code }))}
      />
    </YStack>
  )
}
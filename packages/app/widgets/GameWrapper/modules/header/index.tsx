import { Sprite } from "@my/ui"
import { SPRITE_NAME } from "@my/assets"
import { forwardRef } from "react"
import { XStack, YStack, View, Text, XStackProps, TamaguiElement } from "tamagui"

export const GameWrapperHeader = forwardRef<TamaguiElement, XStackProps & { platform?: Recordable }>((
  {
    platform = {},
    ...props
  },
  ref
) => {
  return (
    <XStack ref={ref} bg="$surfaceRaisedL2" px={16} py={8} items="center" {...props}>
      <Sprite iconName={platform.code} source={SPRITE_NAME.CATEGORY_PLATFORM_25} width={24} height={24} />
      <Text ml={8}>{platform.name}</Text>
      {/* 斜分隔线 */}
      <View width={1} height={24} mx={12} bg="$borderBrand" rotate="30deg" />
      {/* 数量 */}
      <YStack items="center">
        <Text fontSize={10} fontWeight="600" lineHeight={12}>{platform.gameList?.length ?? 0}</Text>
        <Text fontSize={8} lineHeight={10} opacity={0.5}>All</Text>
      </YStack>
    </XStack>
  )
})

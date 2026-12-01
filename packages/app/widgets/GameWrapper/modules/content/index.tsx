import { LazyImage } from "@my/ui"
import { forwardRef } from "react"
import { XStack, YStack, XStackProps, TamaguiElement } from "tamagui"
import { GameCard } from "app/widgets/GameCard"

/** 折叠状态下显示的数量 */
export const PAGE_SIZE = 16

export const GameWrapperContent = forwardRef<TamaguiElement, XStackProps & { showAll?: boolean, platform?: Recordable }>((
  {
    showAll,
    platform = {},
    ...props
  },
  ref
) => {
  // 4 列网格：外层 padding 4 + 单元格 padding 4 => 边距 8、间距 8
  return (
    <XStack p={4} flexWrap="wrap" ref={ref} {...props}>
      {
        platform.target === 'hall'
        ? <YStack width="100%" p={4}><LazyImage width="100%" height={100} borderRadius={8} uri={platform.background} lazy/></YStack>
        : platform.gameList.map((game: Recordable, index: number) => (
          (showAll || index < PAGE_SIZE) && (
            <YStack key={game.id} width="25%" p={4}>
              <GameCard item={game} borderRadius={8} gap={0} p={0} lazy={index < PAGE_SIZE} hoverStyle={{ scale: 1.05 }} />
            </YStack>
          )
        ))
      }
    </XStack>
  )
})

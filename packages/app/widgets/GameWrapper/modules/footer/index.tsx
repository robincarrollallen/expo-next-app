import { ChevronDown, ChevronUp } from "@tamagui/lucide-icons"
import { forwardRef } from "react"
import { XStack, YStack, Text, YStackProps, TamaguiElement } from "tamagui"

export const GameWrapperFooter = forwardRef<TamaguiElement, YStackProps & { showAll?: boolean, count?: number, total?: number, onPress?: () => void }>((
  {
    showAll,
    count = 0,
    total = 0,
    onPress,
    ...props
  },
  ref
) => {
  return (
    <YStack gap={4} justify="center" items="center" p={24} ref={ref} {...props}>
      <Text fontSize={12}>Displaying {count} of {total} Games</Text>
      <XStack items="center" cursor="pointer" onPress={onPress}>
        <Text fontSize={12} color="$textBrandPrimary">{showAll ? 'Collapse' : 'Display All'}</Text>
        <YStack ml={4} p={2} bg="$textBrandPrimary" style={{ borderRadius: 999 }}>
          {showAll ? <ChevronUp size={10} color="$background" /> : <ChevronDown size={10} color="$background" />}
        </YStack>
      </XStack>
    </YStack>
  )
})

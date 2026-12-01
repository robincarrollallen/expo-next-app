import { YStack } from "tamagui"
import { useGameStore } from "app/store"
import { GameWrapperWidget } from "app/widgets/GameWrapper"


export const GameList = () => {
  const homeList = useGameStore(state => state.homeList)
  
  return (
    <>
      {homeList.map((item) => ( 
        <YStack key={item.id} gap={16} mb={16} px={16}>
          {item.platformList.map((platform) => <GameWrapperWidget key={platform.id} platform={platform} />)}
        </YStack>
      ))}
    </>
  )
}
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';
import { Breed } from '../models/Breed';
import { useStore } from '../store/useStore';
import { Box, PressableBox } from './Box';
import { Icon } from './Icon';
import { Text } from './Text';

interface Props {
  breed: Breed;
}

export const BreedCard = ({ breed }: Props) => {
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const CARD_WIDTH = width * 0.45;
  const { addFavorite, removeFavorite } = useStore();
  const favorite = useStore((state) =>
    state.favorites.some((b) => b.id === breed.id),
  );

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(breed.id);
    } else {
      addFavorite(breed);
    }
  };

  return (
    <Link href={`/details/${breed.id}`} asChild>
      <PressableBox
        width={CARD_WIDTH}
        backgroundColor="backgroundSurface"
        borderRadius="s16"
        marginBottom="s20"
        overflow="hidden"
        style={{
          shadowColor: colors.black,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        }}
      >
        <Box height={180} width={'100%'}>
          <Image
            source={{
              uri: breed.image?.url || 'https://via.placeholder.com/300',
            }}
            style={{
              width: '100%',
              height: '100%',
            }}
            contentFit="cover"
            transition={500}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: '40%',
            }}
          />
          <PressableBox
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              backgroundColor: 'rgba(0,0,0,0.3)',
              borderRadius: 20,
              padding: 6,
            }}
            onPress={(e) => {
              e.stopPropagation();
              toggleFavorite();
            }}
          >
            <Icon
              name={favorite ? 'heart' : 'heartOutline'}
              size={24}
              color={favorite ? 'errorOriginal' : 'white'}
            />
          </PressableBox>
        </Box>
        <Box padding="s12" gap="s4">
          <Text preset="paragraphLarge" numberOfLines={1}>
            {breed.name}
          </Text>
          <Text preset="paragraphCaption" color="textOpacity">
            {breed.breed_group || 'Unknown Group'}
          </Text>
        </Box>
      </PressableBox>
    </Link>
  );
};

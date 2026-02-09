import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box, Container, ScrollView, Text } from '@/src/components';
import { useDetailsViewModel } from './viewModel';

export const DetailsScreen = () => {
  const insets = useSafeAreaInsets();
  const { breed, isLoading } = useDetailsViewModel();

  if (!breed)
    return (
      <Container
        isLoading={isLoading}
        justifyContent="center"
        alignItems="center"
      >
        <Text preset="paragraphMedium">Breed not found</Text>
      </Container>
    );

  return (
    <Container isLoading={isLoading} hideSafeAreaBottom hideSafeAreaTop>
      <ScrollView>
        <Box height={400} width="100%" position="relative">
          <Image
            source={{ uri: breed?.image?.url }}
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
              height: '50%',
            }}
          />
          <Box position="absolute" bottom={40} left={20} right={20}>
            <Text preset="headingLarge" color="white">
              {breed?.name}
            </Text>
            <Text preset="headingSmall" color="white">
              {breed?.breed_group}
            </Text>
          </Box>
        </Box>

        <Box
          padding="s24"
          backgroundColor="backgroundSurface"
          style={{
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            marginTop: -30,
          }}
        >
          {/* Description */}
          {breed?.description && (
            <Box marginBottom="s24">
              <Text preset="paragraphMedium" color="textOpacity">
                {breed.description}
              </Text>
            </Box>
          )}

          {/* Temperament Tags */}
          {breed?.temperament && (
            <Box marginBottom="s24">
              <Text preset="headingSmall" marginBottom="s12" fontWeight="bold">
                Temperament
              </Text>
              <Box flexDirection="row" flexWrap="wrap" gap="s8">
                {breed.temperament.split(', ').map((temp) => (
                  <Box
                    key={temp}
                    backgroundColor="primaryLightest"
                    paddingVertical="s6"
                    paddingHorizontal="s12"
                    borderRadius="s12"
                  >
                    <Text
                      preset="paragraphCaption"
                      color="primaryOriginal"
                      fontWeight="bold"
                    >
                      {temp}
                    </Text>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* Stats Grid */}
          <Box
            flexDirection="row"
            justifyContent="space-between"
            marginBottom="s24"
            backgroundColor="backgroundOriginal"
            padding="s16"
            borderRadius="s16"
          >
            <Box alignItems="center" gap="s4" flex={1}>
              <Text
                preset="paragraphCaption"
                color="textOpacity"
                textTransform="uppercase"
              >
                Weight
              </Text>
              {breed?.weight?.metric?.includes(';') ? (
                breed.weight.metric.split('; ').map((val) => (
                  <Text
                    key={val}
                    preset="paragraphCaption"
                    fontWeight="bold"
                    textAlign="center"
                  >
                    {val} kg
                  </Text>
                ))
              ) : (
                <Text preset="paragraphMedium" fontWeight="bold">
                  {breed?.weight?.metric} kg
                </Text>
              )}
            </Box>
            <Box width={1} height="100%" backgroundColor="borderOriginal" />
            <Box alignItems="center" gap="s4" flex={1}>
              <Text
                preset="paragraphCaption"
                color="textOpacity"
                textTransform="uppercase"
              >
                Height
              </Text>
              {breed?.height?.metric?.includes(';') ? (
                breed.height.metric.split('; ').map((val) => (
                  <Text
                    key={val}
                    preset="paragraphCaption"
                    fontWeight="bold"
                    textAlign="center"
                  >
                    {val} cm
                  </Text>
                ))
              ) : (
                <Text preset="paragraphMedium" fontWeight="bold">
                  {breed?.height?.metric} cm
                </Text>
              )}
            </Box>
            <Box width={1} height="100%" backgroundColor="borderOriginal" />
            <Box alignItems="center" gap="s4" flex={1}>
              <Text
                preset="paragraphCaption"
                color="textOpacity"
                textTransform="uppercase"
              >
                Life Span
              </Text>
              <Text
                preset="paragraphMedium"
                fontWeight="bold"
                textAlign="center"
              >
                {breed?.life_span}
              </Text>
            </Box>
          </Box>

          {/* Additional Info: Origin & Bred For */}
          {(breed?.origin || breed?.bred_for || breed?.history) && (
            <Box gap="s16" marginBottom="s24">
              {breed.origin && (
                <Box>
                  <Text
                    preset="headingSmall"
                    marginBottom="s4"
                    fontWeight="bold"
                  >
                    Origin
                  </Text>
                  <Text preset="paragraphMedium" color="textOpacity">
                    {breed.origin}
                  </Text>
                </Box>
              )}
              {breed.bred_for && (
                <Box>
                  <Text
                    preset="headingSmall"
                    marginBottom="s4"
                    fontWeight="bold"
                  >
                    Bred For
                  </Text>
                  <Text preset="paragraphMedium" color="textOpacity">
                    {breed.bred_for}
                  </Text>
                </Box>
              )}
              {breed.history && (
                <Box>
                  <Text
                    preset="headingSmall"
                    marginBottom="s4"
                    fontWeight="bold"
                  >
                    History
                  </Text>
                  <Text
                    preset="paragraphMedium"
                    color="textOpacity"
                    style={{ lineHeight: 24 }}
                  >
                    {breed.history}
                  </Text>
                </Box>
              )}
            </Box>
          )}

          <Box height={insets.bottom} />
        </Box>
      </ScrollView>
    </Container>
  );
};

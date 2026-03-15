import { Locale } from '@/i18n/routing';
import { GameCardRecord } from '@/services/data';
import { Grid, GridItem } from '@chakra-ui/react';

import GameItem from '../game-item';

interface Props {
  data: GameCardRecord[];
  spanIndex: number;
  locale: Locale;
  channel?: string;
  accent?: string;
}

export default function GameList({ data, locale, channel, spanIndex, accent }: Props) {
  return (
    <Grid
      templateRows={{ base: "repeat(4, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" }}
      templateColumns={{ base: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" }}
      gap={{ base: 3, md: 4, lg: 5 }}
    >
      {data?.map((game, index) => {
        const span = index === spanIndex ? 2 : 1;
        return (
          <GridItem
            key={index}
            rowSpan={{ base: index === spanIndex ? 2 : 1, md: span }}
            colSpan={{ base: index === spanIndex ? 2 : 1, md: span }}
          >
            <GameItem
              data={game}
              locale={locale}
              channel={channel}
              variant={index === spanIndex ? "featured" : "default"}
              accent={accent}
            />
          </GridItem>
        );
      })}
    </Grid>
  );
}

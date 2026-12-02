import type { ReactNode } from 'react';

import styles from './styles.module.css';

type Kind = 'telescopium' | 'external';

type Area = 'browser' | 'image' | 'broker';

interface Party {
  area: Area;
  kind: Kind;
  name: string;
  caption: string;
}

const parties: Party[] = [
  {
    area: 'browser',
    kind: 'telescopium',
    name: 'Telescopium, in the browser',
    caption: 'Sends queries and reads entities. Keeps the list of brokers.',
  },
  {
    area: 'image',
    kind: 'telescopium',
    name: 'Telescopium container',
    caption: 'Serves the app and /config.json. Holds no data.',
  },
  {
    area: 'broker',
    kind: 'external',
    name: 'Context broker',
    caption: 'Holds the entities and the saved queries, and runs every query.',
  },
];

type Arrow = 'toBroker' | 'toImage';

const arrows: Arrow[] = ['toBroker', 'toImage'];

export default function DeploymentShape(): ReactNode {
  return (
    <figure
      className={styles.shape}
      aria-label="The browser loads Telescopium from its container and sends every query to the context broker, which also stores the saved queries.">
      {parties.map((party) => (
        <div
          key={party.area}
          className={`${styles.node} ${styles[party.kind]} ${styles[party.area]}`}>
          <span className={styles.name}>{party.name}</span>
          <span className={styles.caption}>{party.caption}</span>
        </div>
      ))}
      {arrows.map((arrow) => (
        <span
          key={arrow}
          aria-hidden="true"
          className={`${styles.arrow} ${styles[arrow]}`}
        />
      ))}
    </figure>
  );
}

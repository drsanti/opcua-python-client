import { DataValue } from 'node-opcua';

import { QdsNodeId } from './QdsNodeId';
import { QNetVectorNodeIds } from './QNetVectorNodeIds';
import { QNetScalarNodeIds } from './QNetScalarNodeIds';
import { QdvNodeId } from './QdvNodeId';

export { QNetVectorNodeIds, QNetScalarNodeIds, QdsNodeId, QdvNodeId };

/** Redefine */
export type QNetLinksData = DataValue;

import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { assertConsumerPin } from '../shared/dust-wave-platform/packages/test-core/src/consumer-pin.js';

const root = fileURLToPath(new URL('../', import.meta.url));
test('uses the recorded immutable Platform commit and package versions', () => {
  assertConsumerPin({ root,
  "expectedCommit": "a913553dd0f923fcb3e59f54833b23f4e3976ac1",
  "packages": {
    "admin-shell": "0.30.0",
    "document-core": "0.2.0",
    "media-core": "0.7.1",
    "worker-core": "0.27.0",
    "test-core": "0.9.0",
    "node-core": "0.1.0"
  },
  "lockfiles": [
    {
      "path": "package-lock.json",
      "packages": {
        "shared/dust-wave-platform/packages/admin-shell": "0.30.0",
        "shared/dust-wave-platform/packages/document-core": "0.2.0",
        "shared/dust-wave-platform/packages/media-core": "0.7.1",
        "shared/dust-wave-platform/packages/worker-core": "0.27.0"
      }
    }
  ]

  });
});

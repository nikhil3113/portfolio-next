#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/d7a34f7e231f2d6654152c2b4cd49738cc6918b7f3daf43fc1c4ec53f8b86142/contract';
import endContract from '../../snapshots/d7a34f7e231f2d6654152c2b4cd49738cc6918b7f3daf43fc1c4ec53f8b86142/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  createCollection,
  createIndex,
} from '@prisma/orm-mongo/migration';

class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      createCollection('Contact'),
      createCollection('Project'),
      createIndex('Blog', [{ direction: 1, field: 'slug' }], {
        name: 'Blog_slug_key',
        unique: true,
      }),
      createIndex('User', [{ direction: 1, field: 'email' }], {
        name: 'User_email_key',
        unique: true,
      }),
    ];
  }
}

export default M;
MigrationCLI.run(import.meta.url, M);

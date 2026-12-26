#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2e4f35c50890eecb2709c2e5d9652d049b800582bb633ad93ec60a4a251914a4/contract';
import endContract from '../../snapshots/2e4f35c50890eecb2709c2e5d9652d049b800582bb633ad93ec60a4a251914a4/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d7a34f7e231f2d6654152c2b4cd49738cc6918b7f3daf43fc1c4ec53f8b86142/contract';
import startContract from '../../snapshots/d7a34f7e231f2d6654152c2b4cd49738cc6918b7f3daf43fc1c4ec53f8b86142/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, collMod } from '@prisma/orm-mongo/migration';

class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      collMod(
        'Blog',
        {
          validator: {
            $jsonSchema: {
              additionalProperties: false,
              bsonType: 'object',
              properties: {
                _id: { bsonType: 'objectId' },
                author: { bsonType: 'string' },
                content: { bsonType: 'string' },
                createdAt: { bsonType: 'date' },
                h1: { bsonType: 'string' },
                imageUrl: { bsonType: 'string' },
                isPublished: { bsonType: 'bool' },
                metaDescription: { bsonType: 'string' },
                metaTitle: { bsonType: ['null', 'string'] },
                slug: { bsonType: 'string' },
                updatedAt: { bsonType: 'date' },
                views: { bsonType: 'long' },
              },
              required: [
                '_id',
                'author',
                'content',
                'createdAt',
                'h1',
                'imageUrl',
                'isPublished',
                'metaDescription',
                'slug',
                'updatedAt',
                'views',
              ],
            },
          },
          validationLevel: 'strict',
          validationAction: 'error',
        },
        {
          id: 'validator.Blog.add',
          label: 'Add validator on Blog',
          operationClass: 'widening',
          checkDocuments: true,
        },
      ),
      collMod(
        'Contact',
        {
          validator: {
            $jsonSchema: {
              additionalProperties: false,
              bsonType: 'object',
              properties: {
                _id: { bsonType: 'objectId' },
                createdAt: { bsonType: ['null', 'date'] },
                email: { bsonType: 'string' },
                isRead: { bsonType: ['null', 'bool'] },
                message: { bsonType: 'string' },
                name: { bsonType: 'string' },
              },
              required: ['_id', 'email', 'message', 'name'],
            },
          },
          validationLevel: 'strict',
          validationAction: 'error',
        },
        {
          id: 'validator.Contact.add',
          label: 'Add validator on Contact',
          operationClass: 'widening',
          checkDocuments: true,
        },
      ),
      collMod(
        'Project',
        {
          validator: {
            $jsonSchema: {
              additionalProperties: false,
              bsonType: 'object',
              properties: {
                _id: { bsonType: 'objectId' },
                createdAt: { bsonType: 'date' },
                description: { bsonType: 'string' },
                githubLink: { bsonType: 'string' },
                hidden: { bsonType: 'bool' },
                imageUrl: { bsonType: 'string' },
                siteLink: { bsonType: 'string' },
                tags: { bsonType: 'array', items: { bsonType: 'string' } },
                title: { bsonType: 'string' },
                updatedAt: { bsonType: 'date' },
              },
              required: [
                '_id',
                'createdAt',
                'description',
                'githubLink',
                'hidden',
                'imageUrl',
                'siteLink',
                'tags',
                'title',
                'updatedAt',
              ],
            },
          },
          validationLevel: 'strict',
          validationAction: 'error',
        },
        {
          id: 'validator.Project.add',
          label: 'Add validator on Project',
          operationClass: 'widening',
          checkDocuments: true,
        },
      ),
      collMod(
        'User',
        {
          validator: {
            $jsonSchema: {
              additionalProperties: false,
              bsonType: 'object',
              properties: {
                _id: { bsonType: 'objectId' },
                email: { bsonType: 'string' },
                password: { bsonType: 'string' },
              },
              required: ['_id', 'email', 'password'],
            },
          },
          validationLevel: 'strict',
          validationAction: 'error',
        },
        {
          id: 'validator.User.add',
          label: 'Add validator on User',
          operationClass: 'widening',
          checkDocuments: true,
        },
      ),
    ];
  }
}

export default M;
MigrationCLI.run(import.meta.url, M);

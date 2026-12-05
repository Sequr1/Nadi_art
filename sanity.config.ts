import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './schemas'

const ARTIST_INFO_ID = 'artistInfo'

export default defineConfig({
  name: 'default',
  title: 'Nadi Art Studio',

  projectId: 'wombesw7',
  dataset: 'production',

  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Контент')
          .items([
            S.listItem()
              .title('О художнике')
              .id(ARTIST_INFO_ID)
              .child(
                S.document()
                  .schemaType('artistInfo')
                  .documentId(ARTIST_INFO_ID)
                  .title('О художнике')
              ),
            S.divider(),
            S.documentTypeListItem('artwork').title('Картины'),
            S.documentTypeListItem('series').title('Серии'),
            S.documentTypeListItem('thought').title('Дневник / Мысли'),
            S.divider(),
            S.documentTypeListItem('workshop').title('Творческие встречи'),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})

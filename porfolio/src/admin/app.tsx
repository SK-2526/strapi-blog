import type { StrapiApp } from '@strapi/strapi/admin'
import type { ComponentType } from 'react'

export default {
  config: {
    locales: [],
  },

  register(app: StrapiApp) {
    app.customFields.register({
      name: 'icon-picker',
      type: 'text',

      intlLabel: {
        id: 'icon-picker.label',
        defaultMessage: 'Icon Picker',
      },

      intlDescription: {
        id: 'icon-picker.description',
        defaultMessage: 'Search and select Strapi icons',
      },

      components: {
        Input: async () => {
          const { default: IconPicker } =
            await import('./components/IconPicker')

          return {
            default: IconPicker as unknown as ComponentType,
          }
        },
      },
    })
  },

  bootstrap() {},
}
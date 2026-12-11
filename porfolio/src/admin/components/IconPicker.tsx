import {
  forwardRef,
  useState,
  type ComponentType,
  type SVGProps,
} from 'react'

import * as StrapiIcons from '@strapi/icons'

interface Props {
  name: string
  value?: string | null
  disabled?: boolean
  required?: boolean
  error?: string
  intlLabel?: {
    defaultMessage: string
  }
  onChange: (event: any) => void
}

// Dynamically load Strapi icon components
const icons = Object.entries(StrapiIcons)
  .filter(([name, component]) =>
    /^[A-Z]/.test(name) &&
    component &&
    (
      typeof component === 'function' ||
      typeof component === 'object'
    )
  )
  .map(([name, component]) => ({
    name,
    Icon: component as ComponentType<SVGProps<SVGSVGElement>>,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

const IconPicker = forwardRef<HTMLInputElement, Props>(
  function IconPicker(
    {
      name,
      value,
      disabled,
      required,
      error,
      intlLabel,
      onChange,
    },
    ref
  ) {
    const [search, setSearch] = useState('')
    const [isOpen, setIsOpen] = useState(false)

    const selectedIconName =
      value?.match(/data-icon-name="([^"]+)"/)?.[1]

    // Filter icons using search
    const filteredIcons = icons.filter((icon) =>
      icon.name.toLowerCase().includes(
        search.toLowerCase()
      )
    )

    // Save selected SVG in Strapi
    const selectIcon = (svg: string | null) => {
      onChange({
        target: {
          name,
          value: svg,
          type: 'text',
        },
      })

      setIsOpen(false)
      setSearch('')
    }

    // Capture SVG from rendered icon
    const captureIcon = (
      button: HTMLButtonElement,
      iconName: string
    ) => {
      const svg = button.querySelector('svg')

      if (!svg) return

      const clonedSvg = svg.cloneNode(true) as SVGSVGElement

      clonedSvg.setAttribute(
        'xmlns',
        'http://www.w3.org/2000/svg'
      )

      clonedSvg.setAttribute('width', '28')
      clonedSvg.setAttribute('height', '28')
      clonedSvg.setAttribute('color', '#60a5fa')
      clonedSvg.setAttribute('data-icon-name', iconName)

      clonedSvg.removeAttribute('class')
      clonedSvg.querySelectorAll('[class]').forEach((element) => {
        element.removeAttribute('class')
      })

      selectIcon(clonedSvg.outerHTML)
    }

    // Convert stored SVG into image URL
    const getImageSrc = (svg: string) =>
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

    return (
      <div style={{ width: '100%' }}>

        {/* Field label */}
        <label
          htmlFor={name}
          style={{
            display: 'block',
            fontWeight: 600,
            fontSize: 10,
            marginBottom: 8,
          }}
        >
          {intlLabel?.defaultMessage || 'Select Icon'}
          {required && ' *'}
        </label>

        {/* Selected icon dropdown */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            width: '100%',
            padding: 12,
            border: '1px solid #a5a5ba',
            borderRadius: 4,
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        >
          {value && value.startsWith('<svg') && (
            <img
              src={getImageSrc(value)}
              width={28}
              height={28}
              alt=""
            />
          )}

          <span style={{fontSize: 11}}>
            {selectedIconName ||
              (value ? 'Selected icon' : 'Choose an icon')}
          </span>

          <span style={{ marginLeft: 'auto' }}>
            ▼
          </span>
        </button>

        {/* Searchable icon picker */}
        {isOpen && !disabled && (
          <div
            style={{
              border: '1px solid #a5a5ba',
              borderRadius: 4,
              padding: 12,
              marginTop: 8, 
              }}
          >

            {/* Search input */}
            <input
              ref={ref}
              id={name}
              type="text"
              placeholder="Search icons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: 10,
                fontSize: 13,
                border: '1px solid #a5a5ba',
                borderRadius: 4,
                marginBottom: 12,
              }}
            />

            <p style={{ marginBottom: 12 , fontSize: 10 }}>
              {filteredIcons.length} icons available
            </p>

            {/* Icon grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fill, minmax(100px, 1fr))',
                gap: 8,
                maxHeight: 300,
                overflowY: 'auto',
              }}
            >

              {filteredIcons.map(({ name: iconName, Icon }) => (
                <button
                  key={iconName}
                  type="button"
                  title={iconName}
                  onClick={(e) =>
                    captureIcon(e.currentTarget, iconName)
                  }
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    padding: 12,
                    border:
                      selectedIconName === iconName
                        ? '2px solid #4945ff'
                        : '1px solid #a5a5ba',
                    borderRadius: 6,
                    cursor: 'pointer',
                  }}
                >

                  {/* Render directly inside Strapi theme */}
                  <Icon
                    width={28}
                    height={28}
                    color="#60a5fa"
                  />

                  <span
                    style={{
                      fontSize: 11,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {iconName}
                  </span>

                </button>
              ))}

            </div>

            {filteredIcons.length === 0 && (
              <p>No matching icons found.</p>
            )}

          </div>
        )}

        {/* Remove selected icon */}
        {value && !disabled && !required && (
          <button
            type="button"
            onClick={() => selectIcon(null)}
            style={{
              marginTop: 8,
              color: '#f87171',
              cursor: 'pointer',
              fontSize: 11
            }}
          >
            Remove icon
          </button>
        )}

        {/* Validation error */}
        {error && (
          <p style={{ color: '#d02b20', marginTop: 8 }}>
            {error}
          </p>
        )}

      </div>
    )
  }
)

export default IconPicker
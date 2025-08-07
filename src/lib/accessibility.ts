// Accessibility utilities for WCAG 2.1 compliance

// Color contrast utilities
export class ColorContrast {
  // Calculate relative luminance
  static getRelativeLuminance(r: number, g: number, b: number): number {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  }

  // Calculate contrast ratio
  static getContrastRatio(l1: number, l2: number): number {
    const lighter = Math.max(l1, l2)
    const darker = Math.min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)
  }

  // Check if contrast meets WCAG AA standards
  static meetsWCAGAA(foreground: string, background: string, isLargeText: boolean = false): boolean {
    const ratio = this.getContrastRatio(
      this.getRelativeLuminance(...this.hexToRgb(foreground)),
      this.getRelativeLuminance(...this.hexToRgb(background))
    )
    
    const requiredRatio = isLargeText ? 3 : 4.5
    return ratio >= requiredRatio
  }

  // Convert hex color to RGB
  static hexToRgb(hex: string): [number, number, number] {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    if (!result) throw new Error('Invalid hex color')
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ]
  }
}

// Focus management utilities
export class FocusManager {
  static focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  
  constructor(private container: HTMLElement) {}

  // Trap focus within a container
  static trapFocus(container: HTMLElement): () => void {
    const focusableElements = container.querySelectorAll(this.focusableElements) as NodeListOf<HTMLElement>
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement.focus()
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    firstElement?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }

  // Move focus to first focusable element
  static focusFirstElement(container: HTMLElement): void {
    const focusableElements = container.querySelectorAll(this.focusableElements) as NodeListOf<HTMLElement>
    focusableElements[0]?.focus()
  }

  // Skip to main content
  static createSkipLink(): HTMLAnchorElement {
    const skipLink = document.createElement('a')
    skipLink.href = '#main-content'
    skipLink.textContent = 'Skip to main content'
    skipLink.className = 'skip-link'
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 6px;
      background: #000;
      color: #fff;
      padding: 8px;
      text-decoration: none;
      z-index: 1000;
    `
    
    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px'
    })
    
    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px'
    })

    return skipLink
  }
}

// ARIA utilities
export class AriaUtils {
  // Announce message to screen readers
  static announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message

    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  // Set focus management attributes
  static setFocusManagement(element: HTMLElement, trapFocus: boolean = false): void {
    if (trapFocus) {
      element.setAttribute('aria-modal', 'true')
      element.setAttribute('role', 'dialog')
    }
  }

  // Update progress for screen readers
  static updateProgress(current: number, total: number): void {
    const percentage = Math.round((current / total) * 100)
    this.announce(`Progress: ${percentage}% complete`)
  }
}

// Keyboard navigation utilities
export class KeyboardNavigation {
  // Handle arrow key navigation
  static handleArrowKeys(
    event: KeyboardEvent,
    items: HTMLElement[],
    currentIndex: number,
    onSelect: (index: number) => void
  ): number {
    let newIndex = currentIndex

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault()
        newIndex = (currentIndex + 1) % items.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault()
        newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1
        break
      case 'Home':
        event.preventDefault()
        newIndex = 0
        break
      case 'End':
        event.preventDefault()
        newIndex = items.length - 1
        break
    }

    if (newIndex !== currentIndex) {
      onSelect(newIndex)
    }

    return newIndex
  }

  // Handle escape key
  static handleEscape(event: KeyboardEvent, onEscape: () => void): void {
    if (event.key === 'Escape') {
      event.preventDefault()
      onEscape()
    }
  }
}

// Screen reader utilities
export class ScreenReader {
  // Hide element visually but keep it accessible to screen readers
  static srOnly(element: HTMLElement): void {
    element.style.cssText = `
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    `
  }

  // Show element to screen readers only
  static srOnlyClass = 'sr-only'

  // Add screen reader only class
  static addSrOnlyClass(element: HTMLElement): void {
    element.classList.add(this.srOnlyClass)
  }

  // Remove screen reader only class
  static removeSrOnlyClass(element: HTMLElement): void {
    element.classList.remove(this.srOnlyClass)
  }
}

// Form accessibility utilities
export class FormAccessibility {
  // Associate label with input
  static associateLabel(input: HTMLInputElement, label: HTMLLabelElement): void {
    const id = input.id || `input-${Math.random().toString(36).substr(2, 9)}`
    input.id = id
    label.htmlFor = id
  }

  // Add error message association
  static addErrorMessage(input: HTMLInputElement, errorMessage: HTMLElement): void {
    const errorId = `error-${input.id}`
    errorMessage.id = errorId
    input.setAttribute('aria-describedby', errorId)
    input.setAttribute('aria-invalid', 'true')
  }

  // Remove error message association
  static removeErrorMessage(input: HTMLInputElement): void {
    input.removeAttribute('aria-describedby')
    input.removeAttribute('aria-invalid')
  }

  // Validate form accessibility
  static validateFormAccessibility(form: HTMLFormElement): string[] {
    const errors: string[] = []
    const inputs = form.querySelectorAll('input, select, textarea')

    inputs.forEach((input) => {
      const inputElement = input as HTMLInputElement
      
      // Check for labels
      if (!inputElement.labels?.length && inputElement.type !== 'hidden') {
        errors.push(`Input ${inputElement.name || inputElement.id} is missing a label`)
      }

      // Check for required field indicators
      if (inputElement.required && !inputElement.getAttribute('aria-required')) {
        errors.push(`Required input ${inputElement.name || inputElement.id} should have aria-required attribute`)
      }
    })

    return errors
  }
}

// Image accessibility utilities
export class ImageAccessibility {
  // Add alt text to image
  static addAltText(img: HTMLImageElement, altText: string): void {
    img.alt = altText
  }

  // Mark decorative image
  static markDecorative(img: HTMLImageElement): void {
    img.alt = ''
    img.setAttribute('role', 'presentation')
  }

  // Add long description for complex images
  static addLongDescription(img: HTMLImageElement, description: string): void {
    const descId = `desc-${img.id || Math.random().toString(36).substr(2, 9)}`
    img.setAttribute('aria-describedby', descId)
    
    const descElement = document.createElement('div')
    descElement.id = descId
    descElement.className = 'sr-only'
    descElement.textContent = description
    
    img.parentNode?.insertBefore(descElement, img.nextSibling)
  }
}

// Table accessibility utilities
export class TableAccessibility {
  // Add table headers
  static addTableHeaders(table: HTMLTableElement, headers: string[]): void {
    const thead = table.querySelector('thead') || table.createTHead()
    const headerRow = thead.querySelector('tr') || thead.insertRow()
    
    headers.forEach((header, index) => {
      const th = headerRow.cells[index] || headerRow.insertCell()
      th.textContent = header
      th.setAttribute('scope', 'col')
    })
  }

  // Add row headers
  static addRowHeaders(table: HTMLTableElement, headers: string[]): void {
    const tbody = table.querySelector('tbody')
    if (!tbody) return

    const rows = tbody.rows
    headers.forEach((header, index) => {
      if (rows[index]) {
        const th = rows[index].cells[0] || rows[index].insertCell(0)
        th.textContent = header
        th.setAttribute('scope', 'row')
      }
    })
  }
}

// Accessibility testing utilities
export class AccessibilityTester {
  // Test color contrast
  static testColorContrast(foreground: string, background: string): {
    passes: boolean
    ratio: number
    level: 'AA' | 'AAA' | 'FAIL'
  } {
    const ratio = ColorContrast.getContrastRatio(
      ColorContrast.getRelativeLuminance(...ColorContrast.hexToRgb(foreground)),
      ColorContrast.getRelativeLuminance(...ColorContrast.hexToRgb(background))
    )

    return {
      passes: ratio >= 4.5,
      ratio,
      level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'FAIL'
    }
  }

  // Test keyboard navigation
  static testKeyboardNavigation(element: HTMLElement): boolean {
    const focusableElements = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    return focusableElements.length > 0
  }

  // Test screen reader compatibility
  static testScreenReaderCompatibility(element: HTMLElement): string[] {
    const issues: string[] = []
    
    // Check for images without alt text
    const images = element.querySelectorAll('img')
    images.forEach(img => {
      if (!img.alt && !img.getAttribute('role')) {
        issues.push('Image missing alt text or decorative role')
      }
    })

    // Check for form inputs without labels
    const inputs = element.querySelectorAll('input, select, textarea')
    inputs.forEach(input => {
      const inputElement = input as HTMLInputElement
      if (!inputElement.labels?.length && inputElement.type !== 'hidden') {
        issues.push('Form input missing label')
      }
    })

    return issues
  }
} 
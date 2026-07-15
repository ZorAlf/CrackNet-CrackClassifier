---
name: Structural Integrity Design System
colors:
  surface: '#F8FAFC'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#444653'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#757684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3755c3'
  primary: '#00288e'
  on-primary: '#ffffff'
  primary-container: '#1e40af'
  on-primary-container: '#a8b8ff'
  inverse-primary: '#b8c4ff'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#611e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#872d00'
  on-tertiary-container: '#ffa583'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b8c4ff'
  on-primary-fixed: '#001453'
  on-primary-fixed-variant: '#173bab'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb59a'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#802a00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  white: '#FFFFFF'
  border: '#E2E8F0'
  status-warning: '#F47920'
  status-critical: '#B91C1C'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  margin-mobile: 16px
  margin-desktop: 32px
  gutter: 24px
  container-max: 1280px
---

## Brand & Style

The application is a research-based classification tool developed as part of an academic study on building crack severity classification using deep learning.

The design should feel professional, transparent, and focused on usability rather than marketing.

The interface should resemble a modern research application rather than a commercial AI SaaS platform.

Visual emphasis should be placed on image analysis workflows, classification results, and research credibility.

Avoid startup-style marketing patterns such as excessive feature promotion, repeated CTA sections, social proof blocks, usage statistics, testimonials, and AI-centric decorative elements.

## Colors

The palette is anchored in a spectrum of professional blues, establishing a sense of stability and institutional trust. 

- **Primary & Secondary:** Use `#1E40AF` for primary actions and `#3B82F6` for interactive elements like links and toggles. 
- **Neutral:** The system relies heavily on `#F8FAFC` for page backgrounds to maintain a "clean room" aesthetic. `#64748B` is utilized for secondary text and icons to ensure they don't compete with primary data.
- **Accents:** While avoiding gradients, the system uses `#F47920` (derived from the reference guide) specifically for highlighting structural concerns and warnings.
- **Functional Contrast:** Borders and dividers use `#E2E8F0` to maintain subtle sectioning without breaking the flow of whitespace.

## Typography

The system utilizes **Inter** exclusively to leverage its exceptional legibility in technical contexts. 

- **Hierarchy:** Dramatic scale differences between headlines and body text help organize long research reports or inspection logs. 
- **Readability:** Body text is set with slightly increased line-height to ensure comfortable reading of technical descriptions. 
- **Utility:** Use `label-sm` with its uppercase styling for metadata, timestamps, and classification tags to differentiate them from prose.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy for desktop to maintain structural integrity of data reports, transitioning to a fluid model for mobile field inspections.

- **Grid:** A 12-column grid is used for the desktop dashboard view, with a maximum container width of 1280px to prevent excessive line lengths in research text.
- **Rhythm:** An 8px base unit (4px for micro-adjustments) governs all margins and padding. 
- **Reflow:** On mobile devices, the 12 columns collapse into a single-column stack. Side margins reduce to 16px to maximize the viewport for analyzing high-resolution crack imagery.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** combined with **Ambient Shadows**. 

- **Surface Levels:** The base page uses the primary background color. Information is housed in white cards that sit "above" the background.
- **Shadow Profile:** Shadows should be extremely soft and diffused, using the primary blue color slightly tinted into the shadow (e.g., `rgba(30, 64, 175, 0.05)`). This provides a sense of depth without the harshness of black shadows.
- **Interactive Depth:** On hover, cards should slightly lift (increase shadow spread) to indicate interactivity.
- **Flat Borders:** Instead of deep shadows for every element, use 1px subtle borders in `#E2E8F0` for secondary containers to maintain a clean, professional look.

## Shapes

Content cards should feel approachable and modern while maintaining an academic and professional character.

Rounded corners are used to improve readability and visual comfort, not to create a startup SaaS aesthetic.

## Components

- **Buttons:** Primary buttons use a solid `#1E40AF` fill with white text. Secondary buttons use a subtle ghost style with a `#3B82F6` border. High-priority "Classify" buttons should utilize the `rounded-lg` radius for a prominent touch target.
- **Classification Chips:** Use small, rounded-pill chips for tags (e.g., "Hairline," "Structural," "Non-Structural"). Backgrounds for these chips should be low-opacity versions of the status colors (e.g., light orange for warnings).
- **Cards:** The primary container for AI results. Cards must include a clear header, a 1.5rem corner radius, and a soft ambient shadow. Whitespace within cards should be at least 24px.
- **Input Fields:** Minimalist design with a 1px `#E2E8F0` border that transforms to a 2px `#3B82F6` border on focus. No heavy inner shadows.
- **Lists:** Data lists should use "zebra-striping" with the background color `#F8FAFC` on alternate rows to maintain readability in large datasets.
- **Image Viewports:** Large, rounded containers for building photos. Ensure a "zoom" or "full-screen" icon is present in a consistent top-right location using a thin-stroke Lucide style.
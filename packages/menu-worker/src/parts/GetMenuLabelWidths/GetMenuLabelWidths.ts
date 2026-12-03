import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as TextMeasurementWorker from '../TextMeasurementWorker/TextMeasurementWorker.ts'

const FontWeight = 400
const FontSize = 13
const FontFamily = 'system-ui, Ubuntu, Droid Sans, sans-serif'
const LetterSpacing = 0
const IsMonospaceFont = false
const CharWidth = 8

const getLabels = (items: readonly Partial<Pick<MenuEntry, 'flags' | 'label'>>[]): readonly string[] => {
  return items.map((item) => item.label).filter((label): label is string => typeof label === 'string' && label.length > 0)
}

export const getMenuLabelWidths = async (items: readonly Partial<Pick<MenuEntry, 'flags' | 'label'>>[]): Promise<readonly number[]> => {
  const labels = getLabels(items)
  return TextMeasurementWorker.measureTextWidths(labels, FontWeight, FontSize, FontFamily, LetterSpacing, IsMonospaceFont, CharWidth)
}

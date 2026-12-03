const contexts: Record<PropertyKey, unknown> = Object.create(null)

// TODO all context keys should be numeric
// comparing numbers is faster and more efficient than comparing strings every time
// e.g. map 'focus.editor' -> 1
// e.g. map 'focus.explorer' -> 2
// Context.get(1), Context.get(2)

export const get = (key: PropertyKey): unknown => {
  return contexts[key]
}

export const getAll = (): Readonly<Record<PropertyKey, unknown>> => {
  return contexts
}

export const set = (key: PropertyKey, value: unknown): void => {
  contexts[key] = value
}

export const remove = (key: PropertyKey): void => {
  delete contexts[key]
}

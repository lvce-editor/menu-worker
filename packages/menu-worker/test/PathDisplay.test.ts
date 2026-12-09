import { expect, test } from '@jest/globals'
import * as PathDisplay from '../src/parts/PathDisplay/PathDisplay.ts'

test('getTitle with empty uri', () => {
  expect(PathDisplay.getTitle('', '')).toBe('')
  expect(PathDisplay.getTitle('/home/user', '')).toBe('')
})

test('getTitle with homeDir prefix', () => {
  expect(PathDisplay.getTitle('/home/user', '/home/user/project')).toBe('~/project')
  expect(PathDisplay.getTitle('/home/user', '/home/user')).toBe('~')
  expect(PathDisplay.getTitle('/home/user', '/home/user/sub/folder')).toBe('~/sub/folder')
})

test('getTitle does not abbreviate a sibling of the home directory', () => {
  expect(PathDisplay.getTitle('/home/user', '/home/user2/project')).toBe('/home/user2/project')
})

test('getTitle with file:// protocol', () => {
  expect(PathDisplay.getTitle('', 'file:///path/to/file')).toBe('/path/to/file')
  expect(PathDisplay.getTitle('/home/user', 'file:///path/to/file')).toBe('/path/to/file')
  expect(PathDisplay.getTitle('/home/user', 'file:///home/user/project')).toBe('~/project')
})

test('getTitle decodes file uri paths', () => {
  expect(PathDisplay.getTitle('/home/user', 'file:///home/user/workspace%20with%20spaces%20%E2%80%93%20%C3%BC')).toBe('~/workspace with spaces – ü')
  expect(PathDisplay.getTitle('', 'file:///work/%ZZ')).toBe('/work/%ZZ')
})

test('getTitle returns uri as is when no conditions match', () => {
  expect(PathDisplay.getTitle('', '/some/path')).toBe('/some/path')
  expect(PathDisplay.getTitle('/home/user', '/other/path')).toBe('/other/path')
  expect(PathDisplay.getTitle('/home/user', 'http://example.com')).toBe('http://example.com')
})

test('getHomeDir', () => {
  expect(PathDisplay.getHomeDir('file:///home/user/project')).toBe('/home/user')
  expect(PathDisplay.getHomeDir('/Users/user/project')).toBe('/Users/user')
  expect(PathDisplay.getHomeDir('file:///usr/lib/project')).toBe('')
})

test('getTitle displays remote SSH paths and hosts', () => {
  expect(PathDisplay.getTitle('/home/user', 'remote-ssh://dev/home/user/project')).toBe('/home/user/project [SSH: dev]')
  expect(PathDisplay.getTitle('', 'remote-ssh://dev:2222/work/my%20project')).toBe('/work/my project [SSH: dev:2222]')
  expect(PathDisplay.getTitle('', 'remote-ssh://[::1]/work')).toBe('/work [SSH: [::1]]')
  expect(PathDisplay.getTitle('', 'remote-ssh://dev')).toBe('/ [SSH: dev]')
})

test('getTitle preserves malformed remote SSH uris', () => {
  for (const uri of ['remote-ssh://[', 'remote-ssh://dev/%ZZ', 'remote-ssh:///work']) {
    expect(PathDisplay.getTitle('', uri)).toBe(uri)
  }
})

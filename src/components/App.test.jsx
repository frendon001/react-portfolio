import { render, screen } from '@testing-library/react'
import { createElement } from 'react'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('App', () => {
  it('renders the portfolio home page', () => {
    render(createElement(App))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Fausto Rendon' }),
    ).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'My Projects' })).toBeTruthy()
  })
})

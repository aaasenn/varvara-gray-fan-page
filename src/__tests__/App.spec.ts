import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('renders the Varvara Gray landing page', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Varvara Gray')
    expect(wrapper.text()).toContain('Blocks of her San Andreas life')
  })
})

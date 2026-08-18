import '@testing-library/jest-dom'

import { cleanup, fireEvent, render, screen } from '@testing-library/react'

import { initKeaTests } from '~/test/init'

import { LemonTableLink } from './LemonTableLink'

describe('LemonTableLink', () => {
    beforeEach(() => {
        initKeaTests()
    })

    afterEach(cleanup)

    it('calls onClick when only onClick is provided, without a to', () => {
        const onClick = jest.fn()
        render(<LemonTableLink title="my theme" onClick={onClick} />)
        fireEvent.click(screen.getByText('my theme'))
        expect(onClick).toHaveBeenCalledTimes(1)
    })
})

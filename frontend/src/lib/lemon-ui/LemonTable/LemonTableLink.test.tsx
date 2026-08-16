import '@testing-library/jest-dom'

import { fireEvent, render, screen } from '@testing-library/react'

import { LemonTableLink } from './LemonTableLink'

describe('LemonTableLink', () => {
    it('invokes onClick when no to is provided', () => {
        const onClick = jest.fn()
        render(<LemonTableLink onClick={onClick} title="my theme" />)

        fireEvent.click(screen.getByText('my theme'))
        expect(onClick).toHaveBeenCalledTimes(1)
    })
})

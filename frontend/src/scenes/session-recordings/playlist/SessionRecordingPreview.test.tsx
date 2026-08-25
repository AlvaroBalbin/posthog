import { SessionRecordingType } from '~/types'

import { gatherIconProperties } from './SessionRecordingPreview'

const mockRecording: SessionRecordingType = {
    id: 's1',
    viewed: false,
    viewers: [],
    recording_duration: 30,
    start_time: '2021-01-01T00:00:00Z',
    end_time: '2021-01-01T00:00:30Z',
    snapshot_source: 'web',
    person: {
        distinct_ids: ['distinct-id'],
        properties: { $geoip_country_code: 'US' },
    },
}

describe('gatherIconProperties', () => {
    it('uses the recording properties country when they have loaded', () => {
        const iconProperties = gatherIconProperties({ $geoip_country_code: 'AR' }, mockRecording)

        expect(iconProperties.find((p) => p.property === '$geoip_country_code')?.value).toEqual('AR')
    })

    it('does not fall back to the person profile country before the recording properties load', () => {
        const iconProperties = gatherIconProperties(undefined, mockRecording)

        expect(iconProperties.find((p) => p.property === '$geoip_country_code')).toBeUndefined()
    })

    it('falls back to the person profile for other properties before the recording properties load', () => {
        const recording: SessionRecordingType = {
            ...mockRecording,
            person: {
                distinct_ids: ['distinct-id'],
                properties: { $geoip_country_code: 'US', $browser: 'Chrome' },
            },
        }

        const iconProperties = gatherIconProperties(undefined, recording)

        expect(iconProperties.find((p) => p.property === '$browser')?.value).toEqual('Chrome')
    })
})

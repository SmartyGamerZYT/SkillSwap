import { describe, it, expect, vi } from 'vitest';
import { callGroqChat } from '../services/groqService';

describe('groqService', () => {
  it('calls the server-side /api/groq proxy without exposing API keys', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ content: 'Recommended peer: React Mentor' }),
    } as Response);

    const result = await callGroqChat([{ role: 'user', content: 'Recommend a peer' }]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/groq');
    expect(options?.method).toBe('POST');
    expect(JSON.stringify(options?.headers)).not.toContain('gsk_');
    expect(result).toBe('Recommended peer: React Mentor');
  });

  it('returns fallback message when /api/groq returns non-ok status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    const result = await callGroqChat([{ role: 'user', content: 'Hello' }]);
    expect(result).toContain('AI engine is currently processing');
  });

  it('handles network errors gracefully', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));

    const result = await callGroqChat([{ role: 'user', content: 'Hello' }]);
    expect(result).toContain('could not be generated');
  });
});

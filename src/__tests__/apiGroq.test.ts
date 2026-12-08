import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
// @ts-expect-error serverless JS handler
import handler from '../../api/groq.js';

function createMockRes() {
  const res: any = {
    statusCode: 200,
    body: null as any,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: any) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

describe('api/groq serverless handler', () => {
  beforeEach(() => {
    vi.stubEnv('GROQ_API_KEY', 'test-server-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('rejects non-POST requests with 405', async () => {
    const req: any = { method: 'GET' };
    const res = createMockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(405);
  });

  it('returns 500 when GROQ_API_KEY is not configured', async () => {
    vi.stubEnv('GROQ_API_KEY', '');
    const req: any = { method: 'POST', body: { messages: [{ role: 'user', content: 'hi' }] } };
    const res = createMockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(500);
    expect(res.body.error).toContain('GROQ_API_KEY');
  });

  it('returns 400 when messages array is missing', async () => {
    const req: any = { method: 'POST', body: {} };
    const res = createMockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(400);
  });

  it('returns 200 with model response and falls back on primary failure', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: false,
        status: 429,
        text: async () => 'rate limit',
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: 'Fallback reply' } }] }),
      } as Response);

    const req: any = {
      method: 'POST',
      body: { messages: [{ role: 'user', content: 'Match me' }] },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(res.statusCode).toBe(200);
    expect(res.body.content).toBe('Fallback reply');
  });
});

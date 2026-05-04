import React from 'react';
import { render, screen } from '@testing-library/react';
import { QueryClientContext } from '@tanstack/react-query';
import { WagmiContext } from 'wagmi';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import Avatar from './Avatar';

const mockUseConfig = vi.fn<() => unknown>(() => ({ id: 'config' }));
const mockUseChainId = vi.fn<(args: unknown) => number>(() => 1);
const mockUseEnsName = vi.fn<(args: unknown) => { data: string | null }>(() => ({ data: null }));
const mockUseEnsAvatar = vi.fn<(args: unknown) => { data: string | null }>(() => ({ data: null }));

vi.mock('jazzicon', () => ({
  default: (size: number) => {
    const el = document.createElement('div');
    el.setAttribute('data-testid', 'mock-jazzicon');
    el.setAttribute('data-size', String(size));
    return el;
  },
}));

vi.mock('wagmi', async () => {
  const actual = await vi.importActual<typeof import('wagmi')>('wagmi');
  return {
    ...actual,
    useConfig: () => mockUseConfig(),
    useChainId: (args: unknown) => mockUseChainId(args),
    useEnsName: (args: unknown) => mockUseEnsName(args),
    useEnsAvatar: (args: unknown) => mockUseEnsAvatar(args),
  };
});

describe('Avatar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders jazzicon fallback without providers', () => {
    render(<Avatar address="0x1234567890123456789012345678901234567890" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('mock-jazzicon')).toBeInTheDocument();
  });

  it('renders ENS image when ENS name and avatar are resolved', () => {
    mockUseEnsName.mockReturnValueOnce({ data: 'alice.eth' });
    mockUseEnsAvatar.mockReturnValueOnce({ data: 'https://example.com/avatar.png' });

    render(
      <QueryClientContext.Provider value={{} as never}>
        <WagmiContext.Provider value={{} as never}>
          <Avatar address="0x1234567890123456789012345678901234567890" />
        </WagmiContext.Provider>
      </QueryClientContext.Provider>,
    );

    expect(screen.getByRole('img')).toHaveAttribute('src', 'https://example.com/avatar.png');
  });

  it('passes custom gatewayUrls into useEnsAvatar', () => {
    render(
      <QueryClientContext.Provider value={{} as never}>
        <WagmiContext.Provider value={{} as never}>
          <Avatar
            address="0x1234567890123456789012345678901234567890"
            gatewayUrls={['https://gateway.example.com']}
          />
        </WagmiContext.Provider>
      </QueryClientContext.Provider>,
    );

    expect(mockUseEnsAvatar).toHaveBeenCalled();
    expect(mockUseEnsAvatar.mock.calls[0][0]).toMatchObject({
      gatewayUrls: ['https://gateway.example.com'],
    });
  });

  it('skips ENS resolution when skipENS is true', () => {
    render(
      <QueryClientContext.Provider value={{} as never}>
        <WagmiContext.Provider value={{} as never}>
          <Avatar address="0x1234567890123456789012345678901234567890" skipENS />
        </WagmiContext.Provider>
      </QueryClientContext.Provider>,
    );

    expect(mockUseEnsName.mock.calls[0][0]).toMatchObject({ address: undefined });
  });
});

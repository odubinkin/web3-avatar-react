import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Avatar from '../src';
import type { AvatarProps } from '../src';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createConfig, http, WagmiProvider } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';

const mainnetConfig = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(undefined, { retryCount: 0 }),
  },
});

const sepoliaConfig = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(undefined, { retryCount: 0 }),
  },
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});
const defaultArgs: AvatarProps = {
  address: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
  size: 42,
  skipENS: false,
};

const meta: Meta<typeof Avatar> = {
  title: 'Avatar/With Providers',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'ENS-first avatar for React + wagmi/viem with Jazzicon fallback. Defaults work with only `address`.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <WagmiProvider config={mainnetConfig}>
        <QueryClientProvider client={queryClient}>
          <Story />
        </QueryClientProvider>
      </WagmiProvider>
    ),
  ],
  argTypes: {
    size: { control: { type: 'number', min: 16, max: 128, step: 2 } },
    skipENS: { control: 'boolean' },
    chainId: { control: 'number' },
    gatewayUrls: { control: 'object' },
    className: { control: 'text' },
    alt: { control: 'text' },
    fallbackGenerator: {
      control: 'select',
      options: ['jazzicon', 'gravatar'],
    },
  },
  args: defaultArgs,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EnsDisabled: Story = {
  args: {
    skipENS: true,
  },
};

export const CustomSizeAndStyle: Story = {
  args: {
    size: 72,
    style: {
      border: '2px solid #0ea5e9',
      boxShadow: '0 4px 14px rgba(14,165,233,0.35)',
    },
  },
};

export const CustomGatewayUrls: Story = {
  args: {
    gatewayUrls: ['https://ipfs.io', 'https://cloudflare-ipfs.com'],
  },
};

export const DifferentAddressFallback: Story = {
  args: {
    address: '0xdaE732e20bd2E105D12f8CE38d486E3a202f2893',
  },
};

export const GravatarFallback: Story = {
  args: {
    skipENS: true,
    fallbackGenerator: 'gravatar',
  },
};

export const ChainOverride: Story = {
  render: (args) => (
    <WagmiProvider config={sepoliaConfig}>
      <QueryClientProvider client={queryClient}>
        <Avatar {...defaultArgs} {...args} chainId={sepolia.id} />
      </QueryClientProvider>
    </WagmiProvider>
  ),
};

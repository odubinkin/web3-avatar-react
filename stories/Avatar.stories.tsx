import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import Avatar from '../src/Avatar/Avatar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, createConfig, WagmiProvider } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta: Meta<typeof Avatar> = {
  title: 'Example/Avatar (with wagmi context)',
  component: Avatar,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    //backgroundColor: { control: 'color' },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: {}, // onClick: fn() },
  decorators: [
    (Story) => (
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <Story />
        </QueryClientProvider>
      </WagmiProvider>
    ),
  ],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

 // Wagmi config
const config = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(),
  },
});
const queryClient = new QueryClient();

const customConfig = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
});

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const WithAvatar: Story = {
  args: {
    address: "0x4f3465bD9C3157fe4092f91CC267560C62388523",
  },
};

export const WithoutAvatar: Story = {
  args: {
    address: "0xdaE732e20bd2E105D12f8CE38d486E3a202f2893"
  },
};

export const ENSDisabled: Story = {
  args: {
    address: "0x4f3465bD9C3157fe4092f91CC267560C62388523",
    skipENS: true
  },
};

export const CustomConfig: Story = {
  render: (args) => <Avatar {...args} config={customConfig} />, // Custom config can't be passed with args because of circular structure
  args: {
    address: "0x4f3465bD9C3157fe4092f91CC267560C62388523",
    chainId: sepolia.id,
  },
};

export const WrongChain: Story = {
  args: {
    address: "0x4f3465bD9C3157fe4092f91CC267560C62388523",
    chainId: sepolia.id,
  },
};

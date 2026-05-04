import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Avatar from '../src';

const meta: Meta<typeof Avatar> = {
  title: 'Avatar/Without Providers',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Demonstrates fallback-only behavior when QueryClientProvider/WagmiProvider are not present.',
      },
    },
  },
  tags: ['autodocs'],
  args: {
    address: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
    size: 42,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const MissingProvidersFallback: Story = {};

export const SilentFallbackWithSkipEns: Story = {
  args: {
    skipENS: true,
  },
};

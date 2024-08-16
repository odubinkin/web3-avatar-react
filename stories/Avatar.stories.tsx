import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import Avatar from '../src/Avatar/Avatar';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta: Meta<typeof Avatar> = {
  title: 'Example/Avatar',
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
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    address: "0x4f3465bD9C3157fe4092f91CC267560C62388523"
//    primary: true,
//    label: 'Avatar',
  },
};

export const Secondary: Story = {
  args: {
    address: "0xdaE732e20bd2E105D12f8CE38d486E3a202f2893"
//    label: 'Avatar',
  },
};

export const Large: Story = {
  args: {
    address: "0xdaE732e20bd2E105D12f8CE38d486E3a202f2893"
//    size: 'large',
//    label: 'Avatar',
  },
};

export const Small: Story = {
  args: {
    address: "0xdaE732e20bd2E105D12f8CE38d486E3a202f2893"
//    size: 'small',
//    label: 'Avatar',
  },
};

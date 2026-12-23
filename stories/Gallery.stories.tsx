import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createConfig, http, WagmiProvider } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import Avatar from '../src';
import './gallery.css';

const config = createConfig({
  chains: [mainnet],
  transports: { [mainnet.id]: http('https://ethereum-rpc.publicnode.com') },
});
const client = new QueryClient({
  defaultOptions: { queries: { staleTime: 300_000, retry: false } },
});

const wallets = [
  ['vitalik.eth', '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045'],
  ['nick.eth', '0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5'],
  ['raffy.eth', '0x51050ec063d393217B436747617aD1C2285Aeeee'],
  ['brantly.eth', '0x983110309620D911731Ac0932219af06091b6744'],
  ['0xdesigner.eth', '0xAbb485fdC925dc375B5d095a30fcae7f136Fd007'],
] as const;

const sources = [
  ['ENS', 'Profile image', {}],
  ['Jazzicon', 'Generated', { skipENS: true }],
  ['Gravatar', 'Identicon', { skipENS: true, fallbackGenerator: 'gravatar' }],
] as const;

function Gallery() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={client}>
        <main className="wallet-gallery">
          <section>
            <h1>Wallet avatars</h1>
            <table>
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  {wallets.map(([name]) => <th scope="col" key={name}>{name}</th>)}
                </tr>
              </thead>
              <tbody>
                {sources.map(([source, description, props]) => (
                  <tr key={source}>
                    <th scope="row">{source}<small>{description}</small></th>
                    {wallets.map(([name, address]) => (
                      <td key={address}>
                        <Avatar address={address} size={112} alt={name} {...props} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default {
  title: 'Avatar/Gallery',
  component: Gallery,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Gallery>;

export const Comparison: StoryObj<typeof Gallery> = {};

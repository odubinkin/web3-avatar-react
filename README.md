# web3-avatar-react

React avatar component for wagmi/viem applications with ENS-first rendering and Jazzicon fallback.

## Install

```bash
npm install web3-avatar-react
```

## Run Storybook

```bash
npm install
npm run storybook
```

Storybook will be available at `http://localhost:6006`.

Build static Storybook:

```bash
npm run build-storybook
```

Required peer dependencies:
- `react >= 18`
- `react-dom >= 18`
- `wagmi >= 3`
- `viem >= 2`
- `@tanstack/react-query >= 5`

## Quick Start

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createConfig, http, WagmiProvider } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import Avatar from 'web3-avatar-react';

const config = createConfig({
  chains: [mainnet],
  transports: { [mainnet.id]: http() },
});

const queryClient = new QueryClient();

export function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Avatar address="0x4f3465bD9C3157fe4092f91CC267560C62388523" />
      </QueryClientProvider>
    </WagmiProvider>
  );
}
```

## Behavior

- If ENS avatar exists, component renders `<img>`.
- If ENS is unavailable or disabled, component renders deterministic Jazzicon fallback.
- If required providers are missing, component still renders fallback icon.

## API

`AvatarProps`:

- `address: 0x...` (required) - wallet address used for ENS and fallback seed.
- `size?: number` - avatar width/height in px, default `42`.
- `chainId?: number` - ENS lookup chain override.
- `skipENS?: boolean` - disable ENS lookup, default `false`.
- `config?: Config` - custom wagmi config override.
- `gatewayUrls?: readonly string[]` - custom ENS avatar gateway URLs.
- `alt?: string` - alt text fallback, default `"ENS avatar"`.
- `className?: string` - CSS class for avatar element.
- `style?: React.CSSProperties` - inline style merged with default circular style.

## Storybook Scenarios

- Provider-backed default flow.
- ENS disabled fallback flow.
- Custom size/style overrides.
- Custom gateway URL overrides.
- Chain override flow.
- Missing providers fallback behavior.

## Security Note

As of May 4, 2026, `npm audit` reports known moderate vulnerabilities in the transitive chain used by `jazzicon` (`color`/`color-string`). The package keeps `jazzicon` intentionally for deterministic fallback compatibility.

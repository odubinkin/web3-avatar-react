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

## Requirements

`Avatar` resolves ENS only when both providers are present:
- `WagmiProvider`
- `QueryClientProvider`

Without them, component renders fallback Jazzicon.

## Behavior

- If ENS avatar exists, component renders `<img>`.
- If ENS is unavailable or disabled, component renders deterministic Jazzicon fallback.
- If required providers are missing, component still renders fallback icon.

## API

### `AvatarProps`

- `address: \`0x${string}\`` (required)  
  EVM address used for ENS resolution and deterministic Jazzicon seed.

- `size?: number` (default: `42`)  
  Width and height of avatar in pixels.

- `chainId?: number`  
  Explicit chain for ENS resolution.  
  If omitted, uses current chain from wagmi context.

- `skipENS?: boolean` (default: `false`)  
  Disables ENS lookup and always renders fallback icon.

- `config?: Config`  
  Optional wagmi config override.  
  If omitted, uses config from surrounding `WagmiProvider`.

- `gatewayUrls?: readonly string[]` (default: `['https://cloudflare-ipfs.com']`)  
  Custom gateway list used by `useEnsAvatar` for IPFS/media resolution.

- `alt?: string` (default: `'ENS avatar'`)  
  Alt text for `<img>` when ENS avatar is rendered.

- `className?: string`  
  Class applied to both fallback container and ENS `<img>`.

- `style?: React.CSSProperties`  
  Inline style merged with component defaults:
  - `width: size`
  - `height: size`
  - `borderRadius: '50%'`
  - `overflow: 'hidden'`

- `fallbackGenerator?: 'jazzicon' | 'gravatar'` (default: `'jazzicon'`)  
  Chooses fallback generation mode when ENS is unavailable or disabled.

## Configuration Guide

### 1. Basic ENS-first usage

```tsx
<Avatar address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" />
```

### 2. Force deterministic fallback icon

```tsx
<Avatar address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" skipENS />
```

### 3. Override chain for ENS lookup

```tsx
<Avatar address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" chainId={1} />
```

### 4. Custom gateways for ENS avatar media

```tsx
<Avatar
  address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
  gatewayUrls={['https://ipfs.io', 'https://cloudflare-ipfs.com']}
/>
```

### 5. Style and sizing

```tsx
<Avatar
  address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
  size={64}
  className="avatar"
  style={{ border: '2px solid #0ea5e9' }}
/>
```

### 6. Custom wagmi config per component

```tsx
<Avatar
  address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
  config={customWagmiConfig}
/>
```

### 7. Use Gravatar fallback mode

```tsx
<Avatar
  address="0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
  skipENS
  fallbackGenerator="gravatar"
/>
```

## Network and CORS Notes

- ENS resolution is a browser JSON-RPC call. Browser enforces CORS and sends preflight `OPTIONS`.
- Public RPC endpoints may still deny your local origin (`http://localhost:*`) and then ENS avatar cannot load.
- This is expected behavior for many public nodes and does not mean `Avatar` is broken.

### Local Storybook behavior

When running Storybook locally, ENS avatar may not load because of RPC CORS policy.

To reduce noisy repeated failed requests in Storybook examples, use:

```tsx
const config = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(undefined, { retryCount: 0 }),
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
```

For production/browser apps, prefer RPC providers that explicitly allow your frontend origin or proxy requests via your backend.

## Storybook Scenarios

- Provider-backed default flow.
- ENS disabled fallback flow.
- Custom size/style overrides.
- Custom gateway URL overrides.
- Chain override flow.
- Gravatar fallback mode.
- Missing providers fallback behavior.

## Security Note

As of May 4, 2026, `npm audit` reports known moderate vulnerabilities in the transitive chain used by `jazzicon` (`color`/`color-string`). The package keeps `jazzicon` intentionally for deterministic fallback compatibility.

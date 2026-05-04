import React, { CSSProperties, useContext, useEffect, useRef } from 'react';
import { Config, useChainId, useConfig, useEnsAvatar, useEnsName, WagmiContext } from 'wagmi';
import { normalize } from 'viem/ens';
import jazzicon from 'jazzicon';
import md5 from 'blueimp-md5';
import { QueryClientContext } from '@tanstack/react-query';

/**
 * Props for the `Avatar` component.
 */
export interface AvatarProps {
  /**
   * EVM address used for ENS lookup and deterministic fallback icon generation.
   */
  address: `0x${string}`;
  /**
   * Width and height of the avatar in pixels.
   * @default 42
   */
  size?: number;
  /**
   * Optional chain ID for ENS resolution.
   * When omitted, uses the current chain from `wagmi`.
   */
  chainId?: number;
  /**
   * Disables ENS lookup and always renders fallback icon.
   * @default false
   */
  skipENS?: boolean;
  /**
   * Optional custom wagmi config.
   * If omitted, uses config from surrounding `WagmiProvider`.
   */
  config?: Config;
  /**
   * Optional custom IPFS/HTTP gateway URLs used by `useEnsAvatar`.
   * @default ['https://cloudflare-ipfs.com']
   */
  gatewayUrls?: readonly string[];
  /**
   * Custom alt text for ENS avatar image.
   * @default 'ENS avatar'
   */
  alt?: string;
  /**
   * Optional CSS class for both fallback and ENS image elements.
   */
  className?: string;
  /**
   * Optional inline style merged with default circular sizing style.
   */
  style?: CSSProperties;
  /**
   * Fallback avatar generator used when ENS is unavailable or disabled.
   * @default 'jazzicon'
   */
  fallbackGenerator?: 'jazzicon' | 'gravatar';
}

const DEFAULT_GATEWAY_URLS = ['https://cloudflare-ipfs.com'] as const;
const GRAVATAR_BASE_URL = 'https://www.gravatar.com/avatar';

/**
 * Renders an ENS avatar for an address when available.
 * Falls back to a deterministic Jazzicon when ENS resolution is disabled,
 * unavailable, or provider contexts are missing.
 *
 * @param props Component options for ENS and fallback rendering.
 * @returns React element with either `<img>` ENS avatar or Jazzicon fallback.
 */
const Avatar: React.FC<AvatarProps> = ({
  address,
  size = 42,
  chainId,
  skipENS = false,
  config,
  gatewayUrls = DEFAULT_GATEWAY_URLS,
  alt = 'ENS avatar',
  className,
  style,
  fallbackGenerator = 'jazzicon',
}) => {
  const queryContext = useContext(QueryClientContext);
  const wagmiContext = useContext(WagmiContext);
  const ref = useRef<HTMLDivElement>(null);
  const hasRequiredProviders = Boolean(queryContext && wagmiContext);

  useEffect(() => {
    if (fallbackGenerator === 'jazzicon' && ref.current) {
      ref.current.innerHTML = '';
      ref.current.appendChild(jazzicon(size, parseInt(address.slice(2, 10), 16)));
    }
  }, [address, size, fallbackGenerator]);

  const containerStyle: CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    overflow: 'hidden',
    ...style,
  };

  const fallbackAvatar = fallbackGenerator === 'gravatar'
    ? (
      <img
        src={`${GRAVATAR_BASE_URL}/${md5(address.toLowerCase())}?d=identicon&s=${size}`}
        alt={alt}
        className={className}
        style={containerStyle}
      />
      )
    : <div ref={ref} className={className} style={containerStyle} />;

  if (!hasRequiredProviders) {
    if (!skipENS) {
      console.error(
        "To resolve ENS, Avatar must be used inside both QueryClientProvider and WagmiProvider.",
      );
    }
    return fallbackAvatar;
  }

  const wagmiConfig = useConfig();
  const resolvedConfig = config || wagmiConfig;
  const currentChainId = useChainId({ config: resolvedConfig });
  const resolvedChainId = chainId || currentChainId;

  const { data: name } = useEnsName({
    address: skipENS ? undefined : address,
    chainId: resolvedChainId,
    config: resolvedConfig,
  });

  const { data: ensAvatar } = useEnsAvatar({
    name: skipENS ? undefined : normalize(name || ''),
    gatewayUrls: [...gatewayUrls],
    chainId: resolvedChainId,
    config: resolvedConfig,
  });

  if (skipENS || !name || !ensAvatar) {
    return fallbackAvatar;
  }

  return (
    <img
      src={ensAvatar}
      alt={name || alt}
      className={className}
      style={containerStyle}
    />
  );
};

export default Avatar;

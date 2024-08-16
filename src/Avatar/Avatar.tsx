import React, { useContext, useEffect, useRef } from 'react';
import { createConfig, http, useEnsAvatar, WagmiContext } from 'wagmi';
import { mainnet } from 'viem/chains';
import { normalize } from 'viem/ens';
import jazzicon from '@metamask/jazzicon';
import { QueryClientContext } from '@tanstack/react-query';

interface AvatarProps {
    address: `0x${string}`;
    name: string | undefined;
    size?: number;
}

const config = createConfig({
    chains: [mainnet],
    transports: {
      [mainnet.id]: http(),
    },
})

const wagmiGatewayUrls = ['https://cloudflare-ipfs.com']

const Avatar: React.FC<AvatarProps> = ({ address, name, size = 42 }) => {
    const queryContext = useContext(QueryClientContext);
    const wagmiContext = useContext(WagmiContext);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.innerHTML = ''; // Clear the container
            ref.current.appendChild(jazzicon(size, parseInt(address.slice(2, 10), 16)));
        }
    }, [address, size]);

    if (!queryContext || !wagmiContext) {
        console.error(
            "Avatar must be used within QueryClientProvider from '@tanstack/query-core' and WagmiContext from 'wagmi'"
        );
        return <div ref={ref} style={{ width: size, height: size, borderRadius: '50%' }} />;
    }

    const { data: ensAvatar, error } = useEnsAvatar({
        name: normalize(name || ''),
        gatewayUrls: wagmiGatewayUrls,
        chainId: mainnet.id,
        config
    });

    useEffect(() => {
        console.log('ENS Avatar:', ensAvatar, error);
    }, [ensAvatar, error]);

    if (!name || !ensAvatar) {
        return <div ref={ref} style={{ width: size, height: size, borderRadius: '50%' }} />;
    }

    return <img src={ensAvatar} alt={name} style={{ width: size, height: size, borderRadius: '50%' }} />;
};

export default Avatar;
import React, { useContext, useEffect, useRef } from 'react';
import { Config, createConfig, http, useChainId, useConfig, useEnsAvatar, useEnsName, WagmiContext } from 'wagmi';
import { mainnet } from 'viem/chains';
import { normalize } from 'viem/ens';
import jazzicon from '@metamask/jazzicon';
import { QueryClientContext } from '@tanstack/react-query';

interface AvatarProps {
    address: `0x${string}`;
    size?: number;
    chainId?: number;
    skipENS?: boolean;
    config?: Config
}

const wagmiGatewayUrls = ['https://cloudflare-ipfs.com']

const Avatar: React.FC<AvatarProps> = ({ 
    address, 
    size = 42,
    chainId = undefined,
    skipENS = false,
    config = undefined
}) => {
    const queryContext = useContext(QueryClientContext);
    const wagmiContext = useContext(WagmiContext);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.innerHTML = ''; // Clear the container
            ref.current.appendChild(jazzicon(size, parseInt(address.slice(2, 10), 16)));
        }
    }, [address, size]);

    const jazziconContainer = <div ref={ref} style={{ width: size, height: size, borderRadius: '50%' }} />;
    
    if (!queryContext || !wagmiContext) {
        !skipENS && console.error(
            "To work with ENS, Avatar component must be used within QueryClientProvider from '@tanstack/query-core' and WagmiContext from 'wagmi'"
        );
        return jazziconContainer;
    }

    const wagmiConfig = useConfig()
    const wagmiChainId = useChainId({config: config || wagmiConfig})

    const {data: name, error: nameError} = useEnsName({
        address: skipENS ? undefined : address,
        chainId: chainId || wagmiChainId,
        config: config || wagmiConfig
    })

    const { data: ensAvatar, error: avatarError } = useEnsAvatar({
        name: skipENS ? undefined : normalize(name || ''),
        gatewayUrls: wagmiGatewayUrls,
        chainId: chainId || wagmiChainId,
        config: config || wagmiConfig
    });

    useEffect(() => {
        console.log('ENS Name:', name, nameError)
        console.log('ENS Avatar:', ensAvatar, avatarError);
    }, [name, ensAvatar, avatarError, nameError]);

    if (skipENS || !name || !ensAvatar) {
        return jazziconContainer;
    }

    return <img src={ensAvatar} alt={name} style={{ width: size, height: size, borderRadius: '50%' }} />;
};

export default Avatar;
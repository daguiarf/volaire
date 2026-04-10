const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? 'VOLAIRE',
  krakenApiUrl:
    process.env.NEXT_PUBLIC_KRAKEN_API_URL ?? 'https://api.kraken.com/0/public',
  defaultPair: process.env.NEXT_PUBLIC_DEFAULT_PAIR ?? 'XBTUSD',
};

export { env };
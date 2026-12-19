# DNCoin Explorer

A React frontend block explorer for DNCoin (`DNC`). Forked from
[lAmeR1/kaspa-explorer](https://github.com/lAmeR1/kaspa-explorer).

It reads chain data from a DNCoin indexer REST API (for example
[dncoin-indexer](https://github.com/syetynavestioxoto-sudo/dncoin-indexer)) and
renders blocks, transactions and addresses using the `dnc:` prefix.

## Configuration

`src/explorer_constants.js` defaults to a local indexer:

- `REACT_APP_API_SERVER` — REST base URL (default `http://localhost:8500`)
- `WS_SERVER` — websocket endpoint (default `ws://localhost:8500`)
- `REACT_APP_NETWORK` — `mainnet` (default) or `testnet-10`

Address prefix is `dnc:` (testnet `dnctest:`), ticker `DNC`, and BPS is 1.

## Development

```bash
npm install
npm start
```

Build for production with `npm run build`.

Donations / support: use any `dnc:` address; this fork is community maintained.

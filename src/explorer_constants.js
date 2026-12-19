let SOCKET_SERVER = process.env.WS_SERVER || "ws://localhost:8500";
let SUFFIX = ""
let API_SERVER = process.env.REACT_APP_API_SERVER || "http://localhost:8500"
let ADDRESS_PREFIX = "dnc:"
let KASPA_UNIT = "DNC"

let BPS = 1


switch (process.env.REACT_APP_NETWORK) {
    case "testnet-10":
        SOCKET_SERVER = "ws://localhost:8500";
        ADDRESS_PREFIX = "dnctest:"
        if (!API_SERVER) {
            API_SERVER = "http://localhost:8500"
        }
        SUFFIX = " TN10"
        KASPA_UNIT = "TDNC"
        break;
    case "testnet-11":
        SOCKET_SERVER = "ws://localhost:8500";
        ADDRESS_PREFIX = "dnctest:"
        if (!API_SERVER) {
            API_SERVER = "http://localhost:8500"
        }
        SUFFIX = " TN11"
        KASPA_UNIT = "TDNC"
        BPS = 1
        break;

    // mainnet
    default:
        SOCKET_SERVER = "ws://localhost:8500";
        if (!API_SERVER) {
            API_SERVER = "http://localhost:8500"
        }
        break;
}

export { SOCKET_SERVER, SUFFIX, API_SERVER, ADDRESS_PREFIX, BPS, KASPA_UNIT }
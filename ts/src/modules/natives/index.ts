interface NativeAddon {
    hello: () => string;
}

// eslint-disable-next-line @typescript-eslint/no-var-requires
const myAddon = require('../../../../modules/natives/build/Release/addon') as NativeAddon;

console.log(myAddon.hello());

export {};

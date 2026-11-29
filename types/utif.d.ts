declare module 'utif' {
  interface UTIFImage {
    width?: number
    height?: number
    t256?: number[]
    t257?: number[]
    [key: string]: unknown
  }

  interface UTIFModule {
    decode(buffer: ArrayBuffer): UTIFImage[]
    decodeImage(buffer: ArrayBuffer, ifd: UTIFImage, ifds?: UTIFImage[]): void
    toRGBA8(ifd: UTIFImage): Uint8Array
  }

  const UTIF: UTIFModule
  export = UTIF
}

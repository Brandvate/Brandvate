const gif = (name: string) => `https://motionsites.ai/assets/hero-${name}.gif`

const marqueeImages = [
  'space-voyage-preview-eECLH3Yc',
  'codenest-preview-Cgppc2qV',
  'vex-ventures-preview-BczMFIiw',
  'stellar-ai-v2-preview-DjvxjG3C',
  'asme-preview-B_nGDnTP',
  'transform-data-preview-Cx5OU29N',
  'vitara-preview-Cjz2QYyU',
  'terra-preview-BFjrCr7T',
  'skyelite-preview-DHaZIgUv',
  'aethera-preview-DknSlcTa',
  'designpro-preview-D8c5_een',
  'stellar-ai-preview-D3HL6bw1',
  'xportfolio-preview-D4A8maiC',
  'orbit-web3-preview-BXt4OttD',
  'nexora-preview-cx5HmUgo',
  'evr-ventures-preview-DZxeVFEX',
  'planet-orbit-preview-DWAP8Z1P',
  'new-era-preview-CocuDUm9',
  'wealth-preview-B70idl_u',
  'luminex-preview-CxOP7ce6',
  'celestia-preview-0yO3jXO8',
].map(gif)

export const rowOneImages = marqueeImages.slice(0, 11)
export const rowTwoImages = marqueeImages.slice(11)

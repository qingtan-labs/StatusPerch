import { version } from '../package.json';

export const githubUrl = 'https://github.com/qingtan-labs/StatusPerch';
export const releaseTag = `v${version}`;
export const releaseUrl = `${githubUrl}/releases/tag/${releaseTag}`;
const assetBase = `${githubUrl}/releases/download/${releaseTag}`;
export const downloadUrl = `${assetBase}/StatusPerch-${version}-Universal.dmg`;
export const checksumUrl = `${assetBase}/SHA256SUMS`;
export const dmgSHA256 = '1f26afa2264d809dd0c5716bfd2a52c1ad0971efaa1a7f2735e72234ee8c4322';

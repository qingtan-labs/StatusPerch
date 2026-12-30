import { version } from '../package.json';

export const githubUrl = 'https://github.com/qingtan-labs/StatusPerch';
export const releaseTag = `v${version}`;
export const releaseUrl = `${githubUrl}/releases/tag/${releaseTag}`;
const assetBase = `${githubUrl}/releases/download/${releaseTag}`;
export const downloadUrl = `${assetBase}/StatusPerch-${version}-Universal.dmg`;
export const checksumUrl = `${assetBase}/SHA256SUMS`;
export const dmgSHA256 = '68109fb23f613b42a23090fee13cd01ffec0b3012d16fcf0610f0266d5aa816d';

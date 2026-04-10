export interface Asset {
  id: string;
  altname: string;
  name: string;
  decimals: number;
  displayDecimals: number;
  status?: string;
  collateralValue?: number | null;
}
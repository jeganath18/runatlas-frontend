export type PricingRegion = 'india' | 'international'
export type MonthlyPrices = { amount: number; amountUsd: number; contact?: string }
export const defaultPrices: MonthlyPrices = { amount: 1399, amountUsd: 15 }

export function suggestedPricingRegion(): PricingRegion {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const india = zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta'
  const indianLocale = (!zone || zone === 'UTC') && navigator.languages.some(language => /-IN$/i.test(language))
  return india || indianLocale ? 'india' : 'international'
}

export function monthlyPrice(prices: MonthlyPrices, region: PricingRegion) {
  return region === 'india'
    ? '₹' + prices.amount.toLocaleString('en-IN')
    : '$' + prices.amountUsd.toLocaleString('en-US')
}

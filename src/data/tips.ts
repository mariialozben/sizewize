export interface Tip {
  id: number
  text: string
}

export const tips: Tip[] = [
  { id: 0, text: "H&M runs small across tops — size up one from your usual." },
  { id: 1, text: "Alpha sizes (XS–XXL) are standardised internationally, but cut varies by brand." },
  { id: 2, text: "For the most accurate shoe size, measure your foot length at the end of the day when feet are largest." },
  { id: 3, text: "Uniqlo uses an Asian fit — many people size up 1–2 steps from their usual." },
  { id: 4, text: "COS uses oversized, relaxed cuts — you may want to size down." },
  { id: 5, text: "Jeans stretch 1–2 cm at the waist after wear. Size true if you prefer a slim fit." },
  { id: 6, text: "Shoulder fit is the hardest to alter. Always prioritise shoulder seams when buying tops." },
  { id: 7, text: "EU shoe sizes are more consistent across brands than US or UK sizes." },
  { id: 8, text: "Waist measurements in cm are more precise than alpha sizing for bottoms." },
  { id: 9, text: "For activewear, size down 1 step from your usual — most brands allow for stretch." },
  { id: 10, text: "Zara runs true to EU sizing — a reliable reference if you know your EU size." },
  { id: 11, text: "Nike runs true; athletic fit is slimmer through the torso than standard sizing." },
  { id: 12, text: "Adding your bust and waist measurements doubles your recommendation accuracy." },
  { id: 13, text: "JP shoe sizes (cm) are the most precise — match to your actual foot length." },
  { id: 14, text: "When in doubt between two sizes, size up — it's easier to tailor down." },
]

export function getTipOfTheDay(): Tip {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000
  )
  return tips[dayOfYear % tips.length]
}

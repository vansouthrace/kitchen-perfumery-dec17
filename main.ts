import fs from 'node:fs';

// DIY inspired-by perfume recipe; every ingredient in grams, total 10.00g.
const entry = `Kitchen Perfumery: Inspired-by Libre (DIY, not the original formula)
Makes one small 10.00g spray bottle.

Ingredients (weigh everything in grams):
- Perfumer's alcohol: 7.80g
- Distilled water: 0.20g
- Lavender essential oil: 0.70g
- Mandarin essential oil (FCF): 0.30g
- Blackcurrant bud absolute, 10% dilution: 0.10g
- Petitgrain essential oil: 0.20g
- Orange blossom absolute, 10% dilution: 0.20g
- Jasmine absolute, 10% dilution: 0.15g
- Vanilla absolute, 10% dilution: 0.15g
- Cedarwood essential oil: 0.10g
- Skin-safe musk fragrance oil: 0.05g
- Ambergris-inspired accord (ambroxan type), 10% dilution: 0.05g
Total: 10.00g
Weigh the 10% dilutions exactly as supplied; do not swap in undiluted
absolutes gram-for-gram, or the scent and skin load will be far too strong.

Notes: lavender, mandarin, blackcurrant and petitgrain on top;
lavender, orange blossom and jasmine in the heart;
musk, vanilla, cedar and ambergris-inspired warmth in the base.

Steps:
1. Put the alcohol in a clean glass bottle on a kitchen scale.
2. Add the base and heart materials first (musk, ambergris accord, cedar,
   vanilla, jasmine, orange blossom), then the top notes (lavender,
   mandarin, blackcurrant, petitgrain). Swirl gently after each addition.
3. Add the distilled water drop by drop last; it may turn slightly cloudy,
   which usually clears as it rests.
4. Cap tightly and macerate in a dark cupboard for 2 to 4 weeks, shaking
   gently once a day for the first week.
5. If any sediment remains, pour through a plain coffee filter into a
   small spray bottle and label it with the date.

Safety: patch-test one spray on your inner elbow and wait 24 hours before
wearing it; stop using it if irritation appears. Keep away from eyes,
broken skin, children and open flame, and never drink it.
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt (perfume recipe, 10.00g total)');

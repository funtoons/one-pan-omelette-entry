import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Brown-Butter Miso Omelette (serves 1, 20cm nonstick pan)
3 large eggs, 1 tbsp water, 1/8 tsp salt, 15g butter, 2 tsp white miso, 2 spring onions sliced, 30g grated cheddar, 1 tsp chili crisp, 1/2 tsp sesame seeds, 1/4 tsp pepper.
1. Whisk eggs/water/salt 30 sec, no streaks. Mix miso + 1 tsp warm water.
2. Medium-low: melt butter 45-60 sec till foaming/nutty-golden. Add eggs.
3. Stir slowly 20 sec, shaking pan; low 30 sec. Scatter cheddar, half the onions.
4. ~90 sec total, edges set, centre glossy-wet: drizzle miso, fold in half onto warm plate. Rest 30 sec; top with remaining onions, chili crisp, sesame, pepper.
Variations: 1) Kimchi-crisp: swap miso/onions for 60g squeezed kimchi + 1 tsp sesame oil. 2) Mushroom-thyme: fry 80g mushrooms in butter 3 min first; 1 tsp thyme; cheddar becomes 30g Gruyere.
Tips: 1) Low heat, pull glossy: carryover finishes it, fluffy/golden, never rubbery. 2) Whisk only till uniform; foam collapses. 3) Warm dry fillings; cold wet ones steam/toughen eggs.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

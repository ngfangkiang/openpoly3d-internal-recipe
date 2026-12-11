// Asset: sliced_quesadilla | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: Sliced quesadilla with oozing melted cheese, grill marks, and a rustic ceramic plate.
// Style: vinyl_chibi, plump G2 rounded bevels with warm colors.

export const meta = {
    id: 'sliced_quesadilla',
    name: 'Sliced Quesadilla',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['quesadilla', 'mexican', 'cheese', 'food', 'pickup', 'snack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        toastingLevel: { type: 'select', group: 'style', default: 'perfect', options: ['light', 'perfect', 'golden_char'] },
        plateColor: { type: 'color', group: 'style', default: '' },
        cheeseOoze: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 1.0, step: 0.10 },
        hasPlatter: { type: 'boolean', group: 'structure', default: true },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Hot Quesadilla', values: { toastingLevel: 'perfect', plateColor: '', cheeseOoze: 0.75, hasPlatter: true, nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Mini Slice Solo', values: { toastingLevel: 'light', plateColor: '', cheeseOoze: 0.40, hasPlatter: false, nightGlow: false, scale: 0.80 } },
        grand_max: { label: 'Grand Cheese Fiesta', values: { toastingLevel: 'golden_char', plateColor: '', cheeseOoze: 1.00, hasPlatter: true, nightGlow: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Midnight Taco', values: { toastingLevel: 'perfect', plateColor: '#00E5FF', cheeseOoze: 0.80, hasPlatter: true, nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Charred Slices Solo', values: { toastingLevel: 'golden_char', plateColor: '#FF8A80', cheeseOoze: 0.65, hasPlatter: false, nightGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['delicious_taco', 'chunky_guacamole_bowl', 'golden_vinyl_ranger', 'treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const toastingLevel = pick(options.toastingLevel, ['light', 'perfect', 'golden_char'], 'perfect');
    const plateColor = typeof options.plateColor === 'string' ? options.plateColor.trim() : '';
    const cheeseOoze = clamp(options.cheeseOoze, 0.40, 1.0, 0.75);
    const hasPlatter = options.hasPlatter !== undefined ? Boolean(options.hasPlatter) : true;
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ toastingLevel, plateColor, cheeseOoze, hasPlatter, nightGlow, scale: S });

    const TOAST_PALETTES = {
        light: { tortilla: '#FFF6E5', grill: '#D4A24C', crust: '#E2C285' },
        perfect: { tortilla: '#E2C285', grill: '#9C6B3F', crust: '#6E4726' },
        golden_char: { tortilla: '#C98F53', grill: '#3A414A', crust: '#3A414A' }
    };
    const pal = TOAST_PALETTES[toastingLevel] || TOAST_PALETTES.perfect;
    const resolvedPlateColor = resolveHex(plateColor, '#B8C4D0'); // Default bright steel/blue-grey ceramic

    // PBR Roughness & Styling
    const matTortilla = makeMat('mat_tortilla', 'organic_skin', { color: pal.tortilla, roughness: 0.80, metalness: 0.02, microKind: 'bark' });
    const matGrill = makeMat('mat_grill_marks', 'primary_surface', { color: pal.grill, roughness: 0.90, metalness: 0.0 });
    const matCheese = makeMat('mat_melted_cheese', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.12,
        emissive: '#FF9E2C', emissiveIntensity: nightGlow ? 1.20 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const matPlate = makeMat('mat_plate', 'secondary_trim', { color: resolvedPlateColor, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = TOAST_PALETTES[applied.toastingLevel] || TOAST_PALETTES.perfect;
        if (matByName.mat_tortilla) matByName.mat_tortilla.color.set(p.tortilla);
        if (matByName.mat_grill_marks) matByName.mat_grill_marks.color.set(p.grill);
        
        const platColor = rHex(applied.plateColor, '#B8C4D0');
        if (matByName.mat_plate) matByName.mat_plate.color.set(platColor);

        if (matByName.mat_melted_cheese) {
            const cheeseColor = '#FF9E2C';
            setDayEmissive(matByName.mat_melted_cheese, cheeseColor, 0.18);
            setNightEmissive(matByName.mat_melted_cheese, cheeseColor, applied.nightGlow ? 1.20 : 0.18);
        }
    });

    const L = strictLayout({
        S,
        plateRadius: 0.18 * S,
        plateHeight: 0.016 * S,
        quesadillaRadius: 0.13 * S,
        thickness: 0.024 * S
    });

    // 1. Plato / Plate Base
    if (hasPlatter) {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.plateRadius * 0.70, 0], [L.plateRadius, L.plateHeight * 0.40],
            [L.plateRadius * 0.98, L.plateHeight], [L.plateRadius * 0.88, L.plateHeight * 0.70],
            [0, L.plateHeight * 0.20]
        ], 18));
        animGroup.add(makeMesh('quesadilla_platter', plateGeo, matPlate));
        plateGeo.dispose();
    }

    // 2. Build Sliced Quesadilla halves / quarters
    const buildSlice = (sliceId, rotAngle, widthScalar = 1.0) => {
        const sliceGroup = new THREE.Group();
        sliceGroup.name = `slice_group_${sliceId}`;
        
        // Elevate slightly above the plate
        sliceGroup.position.y = hasPlatter ? L.plateHeight * 0.65 : 0.005 * S;
        sliceGroup.rotation.y = rotAngle;

        // Tortilla Top half shell (using beveled rounded box to represent thick fold)
        const outerTortillaGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.quesadillaRadius * 1.1, 
            L.thickness * 0.35, 
            L.quesadillaRadius * 0.65, 
            0.006 * S, 1, 2.0
        ));
        
        const tortillaMeshTop = makeMesh(`tortilla_top_${sliceId}`, outerTortillaGeo, matTortilla);
        tortillaMeshTop.position.set(0, L.thickness * 0.5, 0);
        sliceGroup.add(tortillaMeshTop);

        const tortillaMeshBottom = makeMesh(`tortilla_bottom_${sliceId}`, outerTortillaGeo, matTortilla);
        tortillaMeshBottom.position.set(0, -L.thickness * 0.05, 0);
        sliceGroup.add(tortillaMeshBottom);
        
        outerTortillaGeo.dispose();

        // Cheese Filling - Thick Melted Core
        const cheeseGeo = makeRoundedBox(
            L.quesadillaRadius * 1.05, 
            L.thickness * 0.45, 
            L.quesadillaRadius * 0.58, 
            0.005 * S, 1, 2.0
        );
        const cheeseCore = makeMesh(`cheese_filling_${sliceId}`, cheeseGeo, matCheese);
        cheeseCore.position.set(0, L.thickness * 0.22, 0);
        sliceGroup.add(cheeseCore);
        cheeseGeo.dispose();

        // 3. Cheese Oozing Droplets / Struts
        if (cheeseOoze > 0.45) {
            const oozeCount = Math.floor(cheeseOoze * 4);
            const oozeBlobGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
            for (let i = 0; i < oozeCount; i++) {
                const oozingDrip = makeMesh(`cheese_drip_${sliceId}_${i}`, oozeBlobGeo, matCheese);
                // Position drops escaping the outer lip edges
                const angle = (i - (oozeCount - 1) * 0.5) * 0.4;
                const r = L.quesadillaRadius * 0.5;
                oozingDrip.position.set(Math.sin(angle) * r, L.thickness * 0.12, Math.cos(angle) * r * 0.6);
                oozingDrip.scale.set(1.0, 1.4, 1.0); // drip elongation
                sliceGroup.add(oozingDrip);
            }
            oozeBlobGeo.dispose();
        }

        // 4. Grill Marks (Chunky dark stripes on top)
        const stripeGeo = makeRoundedBox(0.004 * S, 0.002 * S, L.quesadillaRadius * 0.48, 0.001 * S, 1, 1.5);
        for (let i = -2; i <= 2; i++) {
            const grillStripe = makeMesh(`grill_mark_${sliceId}_${i + 2}`, stripeGeo, matGrill);
            grillStripe.position.set(i * 0.024 * S, L.thickness * 0.70, 0);
            grillStripe.rotation.y = 0.12; // Slight rustic angle
            sliceGroup.add(grillStripe);
        }
        stripeGeo.dispose();

        return sliceGroup;
    };

    // Construct overlapping classic cut slices
    // Slice 1: Main central display
    const sliceA = buildSlice('A', 0.2, 1.0);
    sliceA.position.set(-0.018 * S, 0, 0.005 * S);
    animGroup.add(sliceA);

    // Slice 2: Stacked at an angle to show off depth
    const sliceB = buildSlice('B', -0.5, 0.95);
    sliceB.position.set(0.024 * S, L.thickness * 0.38, -0.012 * S);
    animGroup.add(sliceB);

    // 5. Autocolliders and standard interactive points
    addSocket('pickup_center', animGroup, [0, L.thickness * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_quesadilla_main', type: 'box', size: [L.quesadillaRadius * 2, L.thickness * 2, L.quesadillaRadius], parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
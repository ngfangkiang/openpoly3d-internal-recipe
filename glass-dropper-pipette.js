// Asset: glass_dropper_pipette | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Medical / Chemistry Lab Gear) | Style: clinical_lab_pro

export const meta = {
    id: 'glass_dropper_pipette',
    name: 'Glass Dropper Pipette',
    pack: 'science_edu',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_tool'],
    sceneTags: ['pipette', 'dropper', 'science', 'chemistry', 'medical', 'lab', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'epic'] },
        liquidColor: { type: 'color', group: 'style', default: '#FF3B6B' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 0.75, step: 0.05 },
        bulbType: { type: 'select', group: 'structure', default: 'classic_bulb', options: ['classic_bulb', 'ergonomic_winged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Acid Dropper', values: { rarity: 'common', liquidColor: '#FF3B6B', fillRatio: 0.35, bulbType: 'classic_bulb', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Vial Dropper', values: { rarity: 'common', liquidColor: '#00E5FF', fillRatio: 0.15, bulbType: 'classic_bulb', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Lab Pipette', values: { rarity: 'epic', liquidColor: '#00FF66', fillRatio: 0.65, bulbType: 'ergonomic_winged', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Glow Pipette', values: { rarity: 'epic', liquidColor: '#A371F7', fillRatio: 0.50, bulbType: 'ergonomic_winged', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Dropper', values: { rarity: 'uncommon', liquidColor: '#FFFFFF', fillRatio: 0.0, bulbType: 'classic_bulb', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chemistry_beaker', 'laboratory_microscope', 'test_tube_rack', 'centrifuge_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'epic'], 'common');
    const liquidColor = typeof options.liquidColor === 'string' ? options.liquidColor.trim() : '#FF3B6B';
    const fillRatio = clamp(options.fillRatio, 0.0, 0.75, 0.35);
    const bulbType = pick(options.bulbType, ['classic_bulb', 'ergonomic_winged'], 'classic_bulb');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, liquidColor, fillRatio, bulbType, nightMode, scale: S });

    const PALETTES = {
        common: { rubber: '#3A414A', hardware: '#B8C4D0' },
        uncommon: { rubber: '#C93B4B', hardware: '#D4A24C' },
        epic: { rubber: '#2F6FD6', hardware: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const liqHex = resolveHex(liquidColor, '#FF3B6B');

    // Layout Proportions (Unified clinical_lab_pro style guide)
    const L = strictLayout({
        S,
        totalH: 0.38 * S,
        tipH: 0.04 * S,
        bodyH: 0.22 * S,
        capH: 0.025 * S,
        bulbH: 0.095 * S,
        rTip: 0.008 * S,
        rBody: 0.016 * S,
        rFlange: 0.025 * S,
        rBulb: 0.024 * S
    });

    // Materials Configuration
    const matGlass = makeMat('mat_pipette_glass', 'glass_clear', {
        color: '#E0F7FF',
        roughness: 0.05,
        metalness: 0.15,
        transparent: true,
        opacity: 0.35,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_pipette_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matRubber = makeMat('mat_pipette_bulb', 'organic_skin', {
        color: pal.rubber,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'rubber'
    });

    const matHardware = makeMat('mat_pipette_collar', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.liquidColor, '#FF3B6B');
        if (matByName.mat_pipette_bulb) matByName.mat_pipette_bulb.color.set(p.rubber);
        if (matByName.mat_pipette_collar) matByName.mat_pipette_collar.color.set(p.hardware);
        if (matByName.mat_pipette_liquid) {
            matByName.mat_pipette_liquid.color.set(g);
            setDayEmissive(matByName.mat_pipette_liquid, g, 0.40);
            setNightEmissive(matByName.mat_pipette_liquid, g, 1.60);
        }
    });

    // 1. Pipette Glass Body & Tip (Single seamless Watertight Lathe profile)
    // Sits on y = 0 up to y = L.tipH + L.bodyH
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rTip * 0.75, 0],
        [L.rTip, L.tipH * 0.5],
        [L.rBody * 0.65, L.tipH],
        [L.rBody, L.tipH + 0.02 * S],
        [L.rBody, L.tipH + L.bodyH - 0.015 * S],
        [L.rFlange, L.tipH + L.bodyH],
        [L.rBody * 0.85, L.tipH + L.bodyH],
        [L.rBody * 0.85, L.tipH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pipette_glass_tube', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Liquid Core (Inside the Glass tube, opaque glossy PBR)
    if (fillRatio > 0.01) {
        const liqTopY = L.tipH + (L.bodyH - 0.03 * S) * fillRatio;
        const liqGeo = makeLatheProfile([
            [0, 0.005 * S],
            [L.rTip * 0.70, 0.005 * S],
            [L.rTip * 0.85, L.tipH * 0.5],
            [L.rBody * 0.55, L.tipH],
            [L.rBody * 0.90, L.tipH + 0.015 * S],
            [L.rBody * 0.90, liqTopY],
            [0, liqTopY]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('pipette_inner_liquid', liqGeo, matLiquid, false)));
        liqGeo.dispose();
    }

    // 3. Compression Collar / Metal Flange Rim
    const collarY = L.tipH + L.bodyH;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.95, collarY],
        [L.rFlange * 1.08, collarY],
        [L.rFlange * 1.08, collarY + L.capH * 0.45],
        [L.rBody * 1.15, collarY + L.capH],
        [L.rBody * 0.95, collarY + L.capH]
    ], 14));
    animGroup.add(makeMesh('pipette_metal_collar', collarGeo, matHardware));
    collarGeo.dispose();

    // 4. Rubber Squeeze Bulb
    const bulbStartY = collarY + L.capH;
    let bulbGeo;
    if (bulbType === 'classic_bulb') {
        bulbGeo = makeLatheProfile([
            [0, bulbStartY],
            [L.rBody * 0.95, bulbStartY],
            [L.rBody * 1.05, bulbStartY + L.bulbH * 0.15],
            [L.rBulb * 1.25, bulbStartY + L.bulbH * 0.55],
            [L.rBulb * 1.10, bulbStartY + L.bulbH * 0.85],
            [0, bulbStartY + L.bulbH]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('pipette_rubber_bulb', bulbGeo, matRubber)));
    } else {
        // Ergonomic Winged bulb shape (Chibi Sci-Fi / Lab theme)
        bulbGeo = makeLatheProfile([
            [0, bulbStartY],
            [L.rBody * 0.95, bulbStartY],
            [L.rBody * 1.12, bulbStartY + L.bulbH * 0.20],
            [L.rBulb * 1.10, bulbStartY + L.bulbH * 0.45],
            [L.rBulb * 1.28, bulbStartY + L.bulbH * 0.70],
            [L.rBulb * 0.65, bulbStartY + L.bulbH * 0.90],
            [0, bulbStartY + L.bulbH]
        ], 16);
        const bulbMesh = markNamedPart(makeMesh('pipette_rubber_bulb', bulbGeo, matRubber));
        animGroup.add(bulbMesh);

        // Add 3D tactile grip fins / wings
        const wingGeo = makeRoundedBox(0.008 * S, L.bulbH * 0.55, 0.016 * S, 0.003 * S, 1, 2.2);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const wing = makeMesh(`pipette_bulb_wing_${i + 1}`, wingGeo, matRubber);
            wing.position.set(
                Math.cos(ang) * L.rBulb * 1.05,
                bulbStartY + L.bulbH * 0.5,
                Math.sin(ang) * L.rBulb * 1.05
            );
            wing.rotation.y = -ang;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }
    bulbGeo.dispose();

    // 5. Embossed Volume Measurement Graduations / Marks (Clinical Detailing)
    const markGeo = makeRoundedBox(0.003 * S, 0.003 * S, L.rBody * 0.28, 0.001 * S, 1, 2.0);
    for (let j = 0; j < 5; j++) {
        const hY = L.tipH + 0.03 * S + j * (L.bodyH * 0.16);
        const angle = Math.PI * 0.25; // Placed at a front-visible angle
        const gradMark = makeMesh(`pipette_grad_mark_${j + 1}`, markGeo, matHardware);
        gradMark.position.set(Math.cos(angle) * L.rBody * 1.02, hY, Math.sin(angle) * L.rBody * 1.02);
        gradMark.rotation.y = -angle;
        animGroup.add(gradMark);
    }
    markGeo.dispose();

    // Standard Loot Sockets & Autocolliders
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pipette_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
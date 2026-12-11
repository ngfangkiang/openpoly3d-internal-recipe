// Asset: steel_garden_wheelbarrow | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Cozy Artisan Farm Variant | MIT License

export const meta = {
    id: 'steel_garden_wheelbarrow',
    name: 'Steel Garden Wheelbarrow',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'wheeled_vehicle'],
    sceneTags: ['tool', 'farm', 'rustic', 'utility', 'garden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rustic_green', options: ['rustic_green', 'forged_steel', 'barn_red'] },
        weatheringPreset: { type: 'select', group: 'style', default: 'worn', options: ['none', 'subtle', 'worn'] },
        tubDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.35, max: 0.50, step: 0.05 },
        loadCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 6, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rustic Garden Green', values: { colorway: 'rustic_green', weatheringPreset: 'worn', tubDepth: 0.42, loadCount: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clean Yardbarrow', values: { colorway: 'forged_steel', weatheringPreset: 'subtle', tubDepth: 0.35, loadCount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overloaded Barnbarrow', values: { colorway: 'barn_red', weatheringPreset: 'worn', tubDepth: 0.50, loadCount: 6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Nightbarrow', values: { colorway: 'rustic_green', weatheringPreset: 'worn', tubDepth: 0.42, loadCount: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Steel Barrow', values: { colorway: 'forged_steel', weatheringPreset: 'none', tubDepth: 0.45, loadCount: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_spade_shovel', 'barn_hay_bale', 'wooden_vegetable_crate', 'forged_anvils_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, registerJoint,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rustic_green', 'forged_steel', 'barn_red'], 'rustic_green');
    const weatheringPreset = pick(options.weatheringPreset, ['none', 'subtle', 'worn'], 'worn');
    const tubDepth = clamp(options.tubDepth, 0.35, 0.50, 0.42);
    const loadCount = clamp(Math.round(options.loadCount), 0, 6, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, weatheringPreset, tubDepth, loadCount, nightMode, scale: S });

    const PALETTES = {
        rustic_green: { primary: '#2E6F40', metal: '#4A505A', wood: '#9C6B3F' },
        forged_steel: { primary: '#7A828E', metal: '#3A414A', wood: '#6E4726' },
        barn_red: { primary: '#C93B4B', metal: '#32373F', wood: '#9C6B3F' }
    };
    const pal = PALETTES[colorway] || PALETTES.rustic_green;

    const L = strictLayout({
        S,
        wheelR: 0.18 * S,
        wheelW: 0.08 * S,
        wheelZ: 0.44 * S,
        tubW: 0.56 * S,
        tubL: 0.72 * S,
        tubH: tubDepth * S,
        deckY: 0.34 * S,
        handleL: 1.25 * S,
        handleSpread: 0.50 * S,
        handleH: 0.62 * S
    });

    const matTub = makeMat('mat_wheelbarrow_tub', 'primary_surface', {
        color: pal.primary,
        roughness: 0.62,
        metalness: 0.12,
        weathering: weatheringPreset
    });
    const matWood = makeMat('mat_wheelbarrow_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'wood',
        weathering: weatheringPreset
    });
    const matMetal = makeMat('mat_wheelbarrow_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.78,
        aoAxis: 'radial_x',
        weathering: weatheringPreset
    });
    const matTire = makeMat('mat_wheelbarrow_tire', 'secondary_trim', {
        color: '#282C34',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matLootSoil = makeMat('mat_wheelbarrow_soil', 'stone_mineral', {
        color: '#423327',
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'stone'
    });
    const matLootPumpkin = makeMat('mat_wheelbarrow_pumpkin', 'primary_surface', {
        color: '#FF8A00',
        roughness: 0.56,
        metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_wheelbarrow_lantern', 'emissive_core', {
        color: '#FF9E2C',
        roughness: 0.15,
        metalness: 0.05,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.8 : 0.0,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.8
    });

    registerStyleUpdater((applied, { matByName, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rustic_green;
        if (matByName.mat_wheelbarrow_tub) matByName.mat_wheelbarrow_tub.color.set(p.primary);
        if (matByName.mat_wheelbarrow_wood) matByName.mat_wheelbarrow_wood.color.set(p.wood);
        if (matByName.mat_wheelbarrow_metal) matByName.mat_wheelbarrow_metal.color.set(p.metal);
        if (matByName.mat_wheelbarrow_lantern) {
            setNightEmissive(matByName.mat_wheelbarrow_lantern, '#FF9E2C', applied.nightMode ? 1.8 : 0.0);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 12], y: [-360, 360] }
    }));

    const leftHandleStart = [-L.handleSpread * 0.12, L.deckY + 0.04 * S, L.wheelZ];
    const leftHandleEnd = [-L.handleSpread * 0.50, L.handleH, -L.handleL + L.wheelZ];
    const leftShaft = makeStrutBetween('shaft_l', leftHandleStart, leftHandleEnd, 0.024 * S, matWood, { parent: chassisPivot });
    
    const rightHandleStart = [L.handleSpread * 0.12, L.deckY + 0.04 * S, L.wheelZ];
    const rightHandleEnd = [L.handleSpread * 0.50, L.handleH, -L.handleL + L.wheelZ];
    const rightShaft = makeStrutBetween('shaft_r', rightHandleStart, rightHandleEnd, 0.024 * S, matWood, { parent: chassisPivot });

    const gripGeo = makeLatheProfile([[0.028 * S, 0], [0.031 * S, 0.04 * S], [0.031 * S, 0.12 * S], [0.026 * S, 0.16 * S]], 8);
    gripGeo.rotateX(Math.PI * 0.5);

    const gripL = makeMesh('grip_l', gripGeo, matMetal);
    gripL.position.copy(leftShaft.position).addScaledVector(new THREE.Vector3().subVectors(new THREE.Vector3(...leftHandleEnd), new THREE.Vector3(...leftHandleStart)).normalize(), 0.04 * S);
    gripL.lookAt(new THREE.Vector3(...leftHandleStart));
    
    const gripR = makeMesh('grip_r', gripGeo, matMetal);
    gripR.position.copy(rightShaft.position).addScaledVector(new THREE.Vector3().subVectors(new THREE.Vector3(...rightHandleEnd), new THREE.Vector3(...rightHandleStart)).normalize(), 0.04 * S);
    gripR.lookAt(new THREE.Vector3(...rightHandleStart));

    chassisPivot.add(gripL, gripR);
    gripGeo.dispose();

    const legYBot = 0.01 * S;
    const leftLegYTop = L.deckY - 0.04 * S;
    const leftLegZ = -L.tubL * 0.32 + L.wheelZ;
    makeStrutBetween('leg_l1', [-L.handleSpread * 0.38, leftLegYTop, leftLegZ], [-L.handleSpread * 0.40, legYBot, leftLegZ], 0.016 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('leg_l2', [-L.handleSpread * 0.40, legYBot, leftLegZ], [-L.handleSpread * 0.44, leftLegYTop, leftLegZ - 0.18 * S], 0.016 * S, matMetal, { parent: chassisPivot });

    const rightLegZ = -L.tubL * 0.32 + L.wheelZ;
    makeStrutBetween('leg_r1', [L.handleSpread * 0.38, leftLegYTop, rightLegZ], [L.handleSpread * 0.40, legYBot, rightLegZ], 0.016 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('leg_r2', [L.handleSpread * 0.40, legYBot, rightLegZ], [L.handleSpread * 0.44, leftLegYTop, rightLegZ - 0.18 * S], 0.016 * S, matMetal, { parent: chassisPivot });

    const bracketZ = L.tubL * 0.12 + L.wheelZ;
    makeStrutBetween('front_bracket_l', [-L.handleSpread * 0.22, L.deckY, bracketZ], [-0.04 * S, L.deckY + 0.12 * S, L.wheelZ + 0.12 * S], 0.012 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('front_bracket_r', [L.handleSpread * 0.22, L.deckY, bracketZ], [0.04 * S, L.deckY + 0.12 * S, L.wheelZ + 0.12 * S], 0.012 * S, matMetal, { parent: chassisPivot });

    const tubCenterZ = -L.tubL * 0.15 + L.wheelZ;
    const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubL, 0.03 * S, 0.025 * S, 0.015 * S, { upAxis: '+y' });
    const tubMesh = makeMesh('steel_tub', bakeConvexEdgeHighlight(tubGeo), matTub);
    tubMesh.position.set(0, L.deckY + L.tubH * 0.5 + 0.01 * S, tubCenterZ);
    chassisPivot.add(tubMesh);
    tubGeo.dispose();

    const axleY = L.wheelR;
    const axleZ = L.wheelZ;
    makeStrutBetween('axle_shaft', [-0.14 * S, axleY, axleZ], [0.14 * S, axleY, axleZ], 0.018 * S, matMetal, { parent: chassisPivot });

    const wheelPivot = mountPivotAtLocal('wheel_pivot', chassisPivot, [0, axleY, axleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });

    const tireGeo = makeLatheProfile([
        [0.02 * S, -0.04 * S], [L.wheelR, -0.04 * S],
        [L.wheelR + 0.01 * S, -0.02 * S], [L.wheelR + 0.01 * S, 0.02 * S],
        [L.wheelR, 0.04 * S], [0.02 * S, 0.04 * S]
    ], 12);
    tireGeo.rotateZ(Math.PI * 0.5);
    const tireMesh = makeMesh('front_tire', tireGeo, matTire);
    wheelPivot.add(tireMesh);
    tireGeo.dispose();

    const hubGeo = makeLatheProfile([[0.015 * S, -0.038 * S], [0.032 * S, -0.038 * S], [0.032 * S, 0.038 * S], [0.015 * S, 0.038 * S]], 8);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubMesh = makeMesh('wheel_hub', hubGeo, matMetal);
    wheelPivot.add(hubMesh);
    hubGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const pA = [0, 0, 0];
        const pB = [0, L.wheelR * Math.cos(angle), L.wheelR * Math.sin(angle)];
        makeStrutBetween(`spoke_${i}`, pA, pB, 0.008 * S, matMetal, { parent: wheelPivot });
    }

    if (loadCount > 0) {
        const soilW = L.tubW * 0.90;
        const soilL = L.tubL * 0.90;
        const soilH = L.tubH * 0.42;
        const soilGeo = makeRoundedBox(soilW, soilH, soilL, 0.04 * S, { segments: 2, smoothness: 2.1 });
        const soilMesh = makeMesh('load_soil_base', soilGeo, matLootSoil);
        soilMesh.position.set(0, L.deckY + soilH * 0.5 + 0.02 * S, tubCenterZ);
        chassisPivot.add(soilMesh);
        soilGeo.dispose();

        const maxLoot = Math.min(loadCount, 6);
        for (let idx = 0; idx < maxLoot; idx++) {
            const rSize = (0.08 + (idx % 3) * 0.02) * S;
            const itemGeo = makeRoundedBox(rSize * 2.1, rSize * 1.8, rSize * 1.9, rSize * 0.4, { segments: 2, smoothness: 2.3 });
            const itemMesh = makeMesh(`load_item_${idx}`, itemGeo, matLootPumpkin);
            
            const offsetDir = idx % 2 === 0 ? 1 : -1;
            const xOff = offsetDir * 0.12 * S * (idx > 1 ? 1.1 : 0.4);
            const zOff = (idx - 1.5) * 0.15 * S;
            const yOff = L.deckY + soilH + rSize * 0.35 + (idx % 2 === 0 ? 0.02 : 0) * S;

            itemMesh.position.set(xOff, yOff, tubCenterZ + zOff);
            itemMesh.rotation.set(0.12 * offsetDir, 0.44 * offsetDir, 0.08 * offsetDir);
            chassisPivot.add(itemMesh);
            itemGeo.dispose();
        }
    }

    if (nightMode) {
        const lanternPivot = mountPivotAtLocal('lantern_offset', chassisPivot, [0, L.deckY + L.tubH + 0.28 * S, tubCenterZ - L.tubL * 0.15]);
        makeStrutBetween('lantern_hanger', [0, -0.16 * S, 0], [0, 0, 0], 0.008 * S, matMetal, { parent: lanternPivot });

        const lanternCapGeo = makeLatheProfile([[0, 0.05 * S], [0.06 * S, 0.04 * S], [0.07 * S, 0.02 * S], [0.03 * S, 0.02 * S], [0, 0.01 * S]], 8);
        const capMesh = makeMesh('lantern_cap', lanternCapGeo, matMetal);
        capMesh.position.set(0, -0.04 * S, 0);
        lanternPivot.add(capMesh);
        lanternCapGeo.dispose();

        const bulbGeo = makeRoundedBox(0.048 * S, 0.085 * S, 0.048 * S, 0.02 * S, 2, 2.5);
        const bulbMesh = makeMesh('lantern_glow_core', bulbGeo, matLanternGlow, false);
        bulbMesh.position.set(0, -0.11 * S, 0);
        lanternPivot.add(bulbMesh);
        bulbGeo.dispose();

        addSocket('vfx_lantern_glint', lanternPivot, [0, -0.11 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addSocket('prop_slot_cargo', chassisPivot, [0, L.deckY + L.tubH * 0.6 + 0.02 * S, tubCenterZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(chassisPivot, { name: 'col_wheelbarrow', type: 'box', parentNode: chassisPivot, layer: 'prop' });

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
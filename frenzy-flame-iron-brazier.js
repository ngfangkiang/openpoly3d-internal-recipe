// Asset: frenzy_flame_iron_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: A medieval gothic iron brazier holding a chaotic, glowing frenzy flame.
// Features forged metal ribbons, structured rivets, a stone base plinth, and dual-state emissive flames.

export const meta = {
    id: 'frenzy_flame_iron_brazier',
    name: 'Frenzy Flame Iron Brazier',
    pack: 'lighting_lamps',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['luminaire_signage', 'surface_placement'],
    sceneTags: ['brazier', 'lamp', 'fire', 'dungeon', 'iron', 'gothic', 'frenzy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_frenzy', options: ['forged_frenzy', 'gilded_abyss', 'rusted_chaos'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        brazierHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.10 },
        bowlRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        flameScale: { type: 'number', group: 'structure', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Frenzy Brazier', values: { colorway: 'forged_frenzy', accentColor: '', brazierHeight: 1.25, bowlRadius: 0.36, hasSpikes: true, flameScale: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Diminutive Fire Basin', values: { colorway: 'rusted_chaos', accentColor: '', brazierHeight: 0.95, bowlRadius: 0.28, hasSpikes: false, flameScale: 0.6, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Colossal Chaos Beacon', values: { colorway: 'gilded_abyss', accentColor: '', brazierHeight: 1.55, bowlRadius: 0.44, hasSpikes: true, flameScale: 1.4, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Unleashed Frenzy Beacon', values: { colorway: 'forged_frenzy', accentColor: '#FF3B6B', brazierHeight: 1.25, bowlRadius: 0.36, hasSpikes: true, flameScale: 1.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Abyssal Column', values: { colorway: 'gilded_abyss', accentColor: '#00E5FF', brazierHeight: 1.45, bowlRadius: 0.32, hasSpikes: true, flameScale: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options & configure parameters
    const colorway = pick(options.colorway, ['forged_frenzy', 'gilded_abyss', 'rusted_chaos'], 'forged_frenzy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const brazierHeight = clamp(options.brazierHeight, 0.95, 1.55, 1.25);
    const bowlRadius = clamp(options.bowlRadius, 0.28, 0.44, 0.36);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const flameScale = clamp(options.flameScale, 0.6, 1.4, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, brazierHeight, bowlRadius, hasSpikes, flameScale, nightMode, scale: S });

    // Palette Configurations
    const PALETTES = {
        forged_frenzy: { metal: '#3A414A', trim: '#D4A24C', stone: '#525964', flame: '#FF9E2C', glow: '#FF3B6B' },
        gilded_abyss: { metal: '#2E333B', trim: '#E2C285', stone: '#3A414A', flame: '#00E5FF', glow: '#2F6FD6' },
        rusted_chaos: { metal: '#5A3A22', trim: '#C93B4B', stone: '#7A828E', flame: '#FF8A80', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_frenzy;
    const flameColorHex = resolveHex(accentColor, pal.flame);
    const glowColorHex = resolveHex(accentColor, pal.glow);

    // Dynamic Layout Calculations
    const L = strictLayout({
        S,
        totalH: brazierHeight * S,
        bowlR: bowlRadius * S,
        bowlH: 0.24 * S,
        baseW: 0.46 * S,
        baseH: 0.16 * S,
        strutRadius: 0.018 * S,
        collarH: 0.08 * S,
        flameH: 0.48 * S * flameScale
    });

    // PBR Roughness & Metalness Material setup
    const matMetal = makeMat('mat_brazier_iron', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_brazier_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.85 });
    const matStone = makeMat('mat_brazier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    
    // Day/Night-Decoupled flame emissive
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: flameColorHex, roughness: 0.12, metalness: 0.05,
        emissive: flameColorHex, emissiveIntensity: nightMode ? 2.50 : 0.45,
        dayEmissive: flameColorHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowColorHex, nightEmissiveIntensity: 3.00,
        nightUseAccent: true
    });

    // Register Dynamic Style Updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_frenzy;
        const fCol = rHex(applied.accentColor, p.flame);
        const gCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.metal);
        if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
        if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(fCol);
            setDayEmissive(matByName.mat_brazier_flame, fCol, 0.45);
            setNightEmissive(matByName.mat_brazier_flame, gCol, 3.00);
        }
    });

    // 1. Base Stone Pedestal (Octagonal bevelled design)
    const stoneBaseGeo = makeLatheProfile([
        [0, 0],
        [L.baseW * 0.5, 0],
        [L.baseW * 0.48, L.baseH * 0.4],
        [L.baseW * 0.38, L.baseH],
        [0, L.baseH]
    ], 8); // 8 segments for structural octagonal stone feel
    const stoneBase = markNamedPart(makeMesh('brazier_stone_base', stoneBaseGeo, matStone));
    stoneBase.position.set(0, 0, 0);
    animGroup.add(stoneBase);
    stoneBaseGeo.dispose();

    // 2. Central Structural Pillar
    const pillarH = L.totalH - L.bowlH - L.baseH;
    const pillarGeo = makeLatheProfile([
        [0, 0],
        [0.05 * S, 0],
        [0.04 * S, pillarH * 0.15],
        [0.03 * S, pillarH * 0.5],
        [0.045 * S, pillarH * 0.85],
        [0.06 * S, pillarH],
        [0, pillarH]
    ], 12);
    const pillar = makeMesh('brazier_central_pillar', pillarGeo, matMetal);
    pillar.position.set(0, L.baseH, 0);
    animGroup.add(pillar);
    pillarGeo.dispose();

    // Ornate Trim Collar
    const collarGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.075 * S, L.collarH * 0.3],
        [0.075 * S, L.collarH * 0.7],
        [0.055 * S, L.collarH],
        [0, L.collarH]
    ], 12);
    const collar = makeMesh('brazier_trim_collar', collarGeo, matTrim);
    collar.position.set(0, L.baseH + pillarH * 0.4, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // 3. Forged Metal Ribs / Supports (Tri-bracket support around central pillar)
    for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        // Lower support bracket
        const lowerStart = [0.12 * S * cos, L.baseH + 0.02 * S, 0.12 * S * sin];
        const lowerEnd = [0.18 * S * cos, L.baseH + pillarH * 0.3, 0.18 * S * sin];
        makeStrutBetween(`brazier_support_low_${i}`, lowerStart, lowerEnd, L.strutRadius, matMetal, { parent: animGroup, embed: 0.01 });

        // Upper support basket bracket
        const upperStart = [0.045 * S * cos, L.baseH + pillarH * 0.85, 0.045 * S * sin];
        const upperEnd = [L.bowlR * 0.85 * cos, L.totalH - L.bowlH * 0.3, L.bowlR * 0.85 * sin];
        makeStrutBetween(`brazier_support_up_${i}`, upperStart, upperEnd, L.strutRadius, matMetal, { parent: animGroup, embed: 0.01 });
    }

    // 4. The Fire Basin / Bowl
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [L.bowlR * 0.4, L.bowlH * 0.1],
        [L.bowlR, L.bowlH * 0.6],
        [L.bowlR * 1.05, L.bowlH * 0.95],
        [L.bowlR * 0.98, L.bowlH],
        [L.bowlR * 0.9, L.bowlH * 0.95],
        [L.bowlR * 0.38, L.bowlH * 0.25],
        [0, L.bowlH * 0.2] // Inside recessed cavity depth
    ], 16);
    const bowl = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matMetal));
    bowl.position.set(0, L.totalH - L.bowlH, 0);
    animGroup.add(bowl);
    bowlGeo.dispose();

    // Decorative Iron Ring handles on the bowl sides
    for (const sgn of [-1, 1]) {
        const handleOffset = makeOffsetGroup(animGroup, `brazier_handle_offset_${sgn > 0 ? 'l' : 'r'}`, {
            pos: [sgn * L.bowlR, L.totalH - L.bowlH * 0.5, 0],
            rot: [0, 0, sgn * 0.25]
        });
        const ringGeo = makeLatheProfile([
            [0.04 * S, -0.01 * S],
            [0.05 * S, 0],
            [0.04 * S, 0.01 * S],
            [0.03 * S, 0]
        ], 10);
        const handleRing = makeMesh(`brazier_handle_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matTrim);
        handleRing.rotation.x = Math.PI / 2;
        handleOffset.add(handleRing);
        ringGeo.dispose();
    }

    // Gothic Spikes lining the outer rim of the basin
    if (hasSpikes) {
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI * 2) / 6;
            const sx = Math.cos(angle) * (L.bowlR * 1.02);
            const sz = Math.sin(angle) * (L.bowlR * 1.02);
            const spikeBase = [sx, L.totalH - L.bowlH * 0.2, sz];
            const spikeTip = [sx * 1.05, L.totalH + 0.12 * S, sz * 1.05];
            makeStrutBetween(`brazier_rim_spike_${i}`, spikeBase, spikeTip, 0.012 * S, matMetal, { parent: animGroup });
        }
    }

    // 5. The Chaotic Frenzy Flame (Volumetric layered procedural flame model)
    const flameContainer = makeOffsetGroup(animGroup, 'frenzy_flame_container', {
        pos: [0, L.totalH - L.bowlH * 0.5, 0]
    });

    // Multi-layered petal-like segments for stylized flickering flame volume
    const flameLayersCount = 5;
    for (let i = 0; i < flameLayersCount; i++) {
        const angleOffset = (i * Math.PI * 2) / flameLayersCount;
        const waveScale = 1.0 - (i * 0.08);
        const radialDist = 0.08 * S * (i / flameLayersCount);

        const flameSegmentGeo = makeLatheProfile([
            [0, 0],
            [L.bowlR * 0.3 * waveScale, L.flameH * 0.2],
            [L.bowlR * 0.4 * waveScale, L.flameH * 0.45],
            [L.bowlR * 0.2 * waveScale, L.flameH * 0.75],
            [0, L.flameH]
        ], 10);

        const flameMesh = makeMesh(`frenzy_flame_layer_${i}`, flameSegmentGeo, matFlame);
        
        // Tilt each flame layer slightly outwards to create a chaotic, flared fire profile
        flameMesh.position.set(Math.cos(angleOffset) * radialDist, 0, Math.sin(angleOffset) * radialDist);
        flameMesh.rotation.set(0.15 + (i * 0.05), angleOffset, -0.1 + (i * 0.02));
        
        flameContainer.add(flameMesh);
        flameSegmentGeo.dispose();
    }

    // Central core sphere for dense internal light scattering/emission profile
    const coreGeo = new THREE.SphereGeometry(L.bowlR * 0.45, 12, 12);
    const centralCore = makeMesh('frenzy_flame_core', coreGeo, matFlame, false);
    centralCore.position.set(0, L.flameH * 0.25, 0);
    flameContainer.add(centralCore);

    // Sockets & Colliders
    addSocket('flame_emission_point', animGroup, [0, L.totalH + L.flameH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_signifier'] });
    addAutoCollider(animGroup, { name: 'col_brazier_main', type: 'cylinder', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
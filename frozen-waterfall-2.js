// Asset: frozen_waterfall | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Description: A monumental frozen cascade designed for frozen fjord biomes with crystalline ice sheets.

export const meta = {
    id: 'frozen_waterfall',
    name: 'Frozen Waterfall',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'bioluminescent_glow', 'climbable_structure'],
    sceneTags: ['nature', 'arctic', 'tundra', 'ice', 'waterfall', 'landmark', 'glacier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_blue', options: ['glacial_blue', 'aurora_green', 'shadow_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        height: { type: 'number', group: 'proportion', default: 5.6, min: 4.5, max: 7.2, step: 0.4 },
        hasIcicles: { type: 'boolean', group: 'structure', default: true },
        hasMistVapor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Blue Waterfall', values: { colorway: 'glacial_blue', accentColor: '', height: 5.6, hasIcicles: true, hasMistVapor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Frost Mound', values: { colorway: 'glacial_blue', accentColor: '', height: 4.5, hasIcicles: false, hasMistVapor: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Colossal Cascade Wall', values: { colorway: 'shadow_frost', accentColor: '', height: 7.2, hasIcicles: true, hasMistVapor: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Peak', values: { colorway: 'aurora_green', accentColor: '#00FFCC', height: 6.0, hasIcicles: true, hasMistVapor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ice Pillar', values: { colorway: 'shadow_frost', accentColor: '#A066FF', height: 5.8, hasIcicles: false, hasMistVapor: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glacial_bridge', 'snowy_pine_tree', 'ice_shard_cluster', 'tundra_ruined_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeErodedVortexGeo, makeVolumetricShellPair, makeVfxAlphaGradient,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_blue', 'aurora_green', 'shadow_frost'], 'glacial_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const height = clamp(options.height, 4.5, 7.2, 5.6);
    const hasIcicles = options.hasIcicles !== undefined ? Boolean(options.hasIcicles) : true;
    const hasMistVapor = options.hasMistVapor !== undefined ? Boolean(options.hasMistVapor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, height, hasIcicles, hasMistVapor, nightMode, scale: S });

    const PALETTES = {
        glacial_blue: { stone: '#4C5D6E', packedSnow: '#EEF5FB', solidIce: '#8FD3F4', glow: '#00E5FF', water: '#57B5E5' },
        aurora_green: { stone: '#3F4D4A', packedSnow: '#E6EFEA', solidIce: '#8CEAD2', glow: '#00FF9E', water: '#4AC9A7' },
        shadow_frost: { stone: '#2B2B38', packedSnow: '#DCE2EC', solidIce: '#A399E5', glow: '#FF3B6B', water: '#6E5CE5' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 5.4 * S, plinthD: 4.8 * S, plinthH: 0.36 * S,
        cliffW: 4.2 * S, cliffD: 2.8 * S, cliffH: height * S,
        streamW: 1.8 * S, streamD: 0.18 * S, streamCurveZ: 0.54 * S
    });

    // Material definitions following 5-Tier PBR Roughness Ladder
    const matRock = makeMat('mat_wf_rock', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.05 });
    const matSnow = makeMat('mat_wf_snow', 'primary_surface', { color: pal.packedSnow, roughness: 0.84, metalness: 0.01 });
    const matIce = makeMat('mat_wf_ice', 'primary_surface', { color: pal.solidIce, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.82 });
    
    // Core glow/flow materials with vertex-fade & PBR enhancements
    const matFlow = makeMat('mat_wf_flow', 'emissive_core', {
        color: pal.water, roughness: 0.08, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    
    const texMist = makeVfxAlphaGradient('soft_smoke_puff', { size: 128, steps: 3, colorRamp: [pal.packedSnow, pal.solidIce, pal.water] });
    const matMist = makeMat('mat_wf_mist', 'emissive_core', {
        color: '#FFFFFF', map: texMist, alphaTest: 0.25, side: THREE.DoubleSide,
        roughness: 0.25, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matFlow, { scrollUV: [0, -0.65], pulseHz: 0.9, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matMist, { scrollUV: [0.15, 0.45], pulseHz: 1.1, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_rock) matByName.mat_wf_rock.color.set(p.stone);
        if (matByName.mat_wf_snow) matByName.mat_wf_snow.color.set(p.packedSnow);
        if (matByName.mat_wf_ice) matByName.mat_wf_ice.color.set(p.solidIce);
        if (matByName.mat_wf_flow) {
            matByName.mat_wf_flow.color.set(p.water);
            setDayEmissive(matByName.mat_wf_flow, g, 0.65);
            setNightEmissive(matByName.mat_wf_flow, g, 1.65);
        }
        if (matByName.mat_wf_mist) {
            setDayEmissive(matByName.mat_wf_mist, g, 0.35);
            setNightEmissive(matByName.mat_wf_mist, g, 1.25);
        }
    });

    // 1. Foundation Tundra Plinth (miniature toy diorama style)
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45);
    const plinth = markNamedPart(makeMesh('waterfall_plinth', plinthGeo, matRock));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Ground layer snow coating
    const plinthSnowGeo = makeRoundedBox(L.plinthW * 0.96, 0.08 * S, L.plinthD * 0.96, 0.08 * S, 1, 2.3);
    const plinthSnow = makeMesh('waterfall_ground_snow', plinthSnowGeo, matSnow);
    plinthSnow.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthSnow);
    plinthSnowGeo.dispose();

    // 2. Chiseled Backing Cliff Wall (Sculpted organic rock & shelf mass)
    const cliffBaseY = L.plinthH - 0.02 * S;
    const cliffGeo = makeRoundedBox(L.cliffW, L.cliffH, L.cliffD, 0.24 * S, 3, 2.35, 0.92);
    const cliff = markNamedPart(makeMesh('waterfall_backing_cliff', cliffGeo, matRock));
    cliff.position.set(0, cliffBaseY + L.cliffH * 0.5, -0.62 * S);
    animGroup.add(cliff);
    cliffGeo.dispose();

    // Snowy peaks capping the cliff shelves
    const capSnowGeo = makeRoundedBox(L.cliffW * 0.94, 0.18 * S, L.cliffD * 0.94, 0.12 * S, 2, 2.4, 0.90);
    const capSnow = makeMesh('waterfall_cliff_snow_cap', capSnowGeo, matSnow);
    capSnow.position.set(0, cliffBaseY + L.cliffH + 0.04 * S, -0.62 * S);
    animGroup.add(capSnow);
    capSnowGeo.dispose();

    // Left and Right flanking buttress rocks for visual depth and framing
    const flankGeo = makeRoundedBox(1.2 * S, L.cliffH * 0.72, 1.2 * S, 0.16 * S, 2, 2.5, 0.88);
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const sideRock = makeMesh(`waterfall_cliff_flank_${side}`, flankGeo, matRock);
        sideRock.position.set(sgn * (L.cliffW * 0.44), cliffBaseY + L.cliffH * 0.36, -0.22 * S);
        sideRock.rotation.y = sgn * 0.18;
        animGroup.add(sideRock);
    }
    flankGeo.dispose();

    // 3. The Grand Frozen Cascade (Central main glacial sheet)
    const flowPoints = [];
    const stepCount = 14;
    for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const y = cliffBaseY + L.cliffH - t * L.cliffH;
        // Curve forward gently as it descends to simulate natural fluid dynamics
        const z = -0.42 * S + L.streamCurveZ * Math.sin(t * Math.PI * 0.5) * (1 - t * 0.15);
        flowPoints.push(new THREE.Vector3(0, y, z));
    }

    const flowGeo = makeTaperedTube(flowPoints, [L.streamW * 0.82, L.streamW * 0.95, L.streamW * 1.15], 16, 6, {
        profile: 'd_trim',
        aspect: 0.15,
        capEnds: true
    });
    const frozenFlow = markNamedPart(makeMesh('waterfall_main_flow', flowGeo, matFlow));
    animGroup.add(frozenFlow);
    flowGeo.dispose();

    // Surrounding crystal-ice columns framing the sides of the frozen flow
    const colGeo = makeTaperedTube([
        new THREE.Vector3(0, cliffBaseY + L.cliffH * 0.82, 0),
        new THREE.Vector3(0, cliffBaseY + L.cliffH * 0.45, 0.18 * S),
        new THREE.Vector3(0, cliffBaseY + 0.12 * S, 0.28 * S)
    ], [0.18 * S, 0.24 * S, 0.32 * S], 6, 5, { profile: 'round' });

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const iceCol = makeMesh(`waterfall_ice_pillar_${side}`, colGeo, matIce);
        iceCol.position.set(sgn * (L.streamW * 0.54), 0, -0.12 * S);
        animGroup.add(iceCol);
    }
    colGeo.dispose();

    // 4. Secondary Features (Icicles & Vapor effects)
    if (hasIcicles) {
        // Sculpt dangling icicles from the top headwall using tapered tubes
        const iciclePoints = [
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0, -0.68 * S, 0),
            new THREE.Vector3(0, -1.15 * S, 0)
        ];
        const icicleGeo = makeTaperedTube(iciclePoints, [0.12 * S, 0.06 * S, 0.01 * S], 4, 4, { profile: 'round' });
        
        for (let j = 0; j < 5; j++) {
            const ix = -L.streamW * 0.65 + (j / 4) * L.streamW * 1.3;
            const iz = -0.32 * S + Math.sin(j) * 0.08 * S;
            const iy = cliffBaseY + L.cliffH - 0.08 * S;
            const icicle = makeMesh(`waterfall_icicle_cluster_${j + 1}`, icicleGeo, matIce);
            icicle.position.set(ix, iy, iz);
            animGroup.add(icicle);
        }
        icicleGeo.dispose();
    }

    if (hasMistVapor) {
        // Dense volumetric cloud-puff mist at the base of the cascade
        const mistGeo = makeErodedVortexGeo(L.streamW * 0.54, L.streamW * 1.25, 0.92 * S, {
            radialSeg: 12,
            heightSeg: 4,
            twistTurns: 0.65
        });
        const groundMist = markNamedPart(makeMesh('waterfall_base_vapor', mistGeo, matMist, false));
        groundMist.position.set(0, L.plinthH, L.streamCurveZ * 0.94);
        animGroup.add(groundMist);
        mistGeo.dispose();
    }

    // 5. Ground debris & scattered ice shards sitting flat on the snow layer
    const shardGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.24 * S, 0.04 * S, 2, 2.3);
    const shardXPositions = [-1.45 * S, -0.86 * S, 0.94 * S, 1.55 * S];
    const shardZPositions = [1.25 * S, 1.54 * S, 1.48 * S, 1.15 * S];
    
    for (let k = 0; k < 4; k++) {
        const shard = makeMesh(`waterfall_debris_ice_${k + 1}`, shardGeo, matIce);
        shard.position.set(shardXPositions[k], L.plinthH + 0.06 * S, shardZPositions[k]);
        shard.rotation.set(0.12, k * 1.1, -0.08);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, cliffBaseY + L.cliffH + 0.08 * S, -0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_waterfall_cliffs', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
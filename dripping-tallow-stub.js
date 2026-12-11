// Asset: dripping_tallow_stub | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Description: Stylized melting wax candle stub with procedural flowing drippings, warm amber emissive wick, and a weathered bronze holder base.

export const meta = {
    id: 'dripping_tallow_stub',
    name: 'Dripping Tallow Stub',
    pack: 'lighting_lamps',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'table_or_floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['light_source', 'melting_wax', 'cozy_ambience'],
    sceneTags: ['lamp', 'candle', 'wax', 'cozy', 'dungeon', 'lighting'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beeswax_warm', options: ['beeswax_warm', 'ghost_white', 'decay_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        height: { type: 'number', group: 'proportion', default: 0.32, min: 0.22, max: 0.48, step: 0.05 },
        meltAmount: { type: 'number', group: 'structure', default: 0.55, min: 0.20, max: 0.90, step: 0.10 },
        hasHolderPlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: true }
    },
    presets: {
        default_hero: { label: 'Cozy Beeswax Stub', values: { colorway: 'beeswax_warm', accentColor: '', height: 0.32, meltAmount: 0.55, hasHolderPlate: true, nightMode: true } },
        compact_min: { label: 'Melted Wax Pool', values: { colorway: 'beeswax_warm', accentColor: '', height: 0.22, meltAmount: 0.85, hasHolderPlate: false, nightMode: true } },
        grand_max: { label: 'Towering Gothic Pillar', values: { colorway: 'ghost_white', accentColor: '', height: 0.48, meltAmount: 0.30, hasHolderPlate: true, nightMode: true } },
        night_or_state: { label: 'Active Ritual Glow', values: { colorway: 'decay_green', accentColor: '#FF9E2C', height: 0.32, meltAmount: 0.65, hasHolderPlate: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Crypt Tallow', values: { colorway: 'ghost_white', accentColor: '#FF6B4A', height: 0.40, meltAmount: 0.50, hasHolderPlate: false, nightMode: false } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_arcane_vortex_rune', 'dungeon_wall_torch', 'mystic_scroll_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beeswax_warm', 'ghost_white', 'decay_green'], 'beeswax_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const height = clamp(options.height, 0.22, 0.48, 0.32);
    const meltAmount = clamp(options.meltAmount, 0.20, 0.90, 0.55);
    const hasHolderPlate = options.hasHolderPlate !== undefined ? Boolean(options.hasHolderPlate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, height, meltAmount, hasHolderPlate, nightMode });

    const PALETTES = {
        beeswax_warm: { wax: '#E2C285', trim: '#C99D5C', flame: '#FF9E2C', holder: '#3A3024' },
        ghost_white: { wax: '#EEF5FB', trim: '#B8C4D0', flame: '#FF6B4A', holder: '#2E333B' },
        decay_green: { wax: '#7D9C74', trim: '#516E47', flame: '#00E5FF', holder: '#1A211D' }
    };
    const pal = PALETTES[colorway] || PALETTES.beeswax_warm;
    const flameGlowHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        H: height,
        waxR: 0.08 * (1.0 + (1.0 - meltAmount) * 0.15),
        waxH: height * (1.0 - meltAmount * 0.45),
        plateR: 0.18,
        plateH: 0.024,
        wickH: 0.035,
        flameR: 0.028,
        flameH: 0.055
    });

    const matWax = makeMat('mat_candle_wax', 'organic_skin', {
        color: pal.wax,
        roughness: 0.42,
        metalness: 0.02,
        surfaceFinish: 'satin',
        aoMode: 'warm',
        aoBottom: 0.35,
        aoTop: 1.0
    });

    const matWick = makeMat('mat_candle_wick', 'wood_natural', {
        color: '#1C1610',
        roughness: 0.88,
        metalness: 0.01
    });

    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.10,
        metalness: 0.0,
        emissive: flameGlowHex,
        emissiveIntensity: nightMode ? 2.2 : 0.95,
        dayEmissive: flameGlowHex,
        dayEmissiveIntensity: 0.95,
        nightEmissive: flameGlowHex,
        nightEmissiveIntensity: 2.2,
        nightUseAccent: true
    });

    const matHolder = makeMat('mat_candle_holder', 'metal_hardware', {
        color: pal.holder,
        roughness: 0.35,
        metalness: 0.55,
        microKind: 'metal'
    });

    registerMaterialEffect(matFlame, { pulseHz: 2.1, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beeswax_warm;
        const fHex = rHex(applied.accentColor, p.flame);

        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
        if (matByName.mat_candle_holder) matByName.mat_candle_holder.color.set(p.holder);
        if (matByName.mat_candle_flame) {
            setDayEmissive(matByName.mat_candle_flame, fHex, 0.95);
            setNightEmissive(matByName.mat_candle_flame, fHex, 2.2);
        }
    });

    const rootOffset = makeOffsetGroup(animGroup, 'candle_offset', [0, 0, 0], [0, 0, 0]);

    if (hasHolderPlate) {
        const plateGeo = makeLatheProfile([
            [0, 0],
            [L.plateR * 0.9, 0],
            [L.plateR, L.plateH * 0.4],
            [L.plateR * 0.94, L.plateH * 0.8],
            [L.plateR * 0.4, L.plateH * 0.3],
            [L.waxR * 1.3, L.plateH * 0.3],
            [L.waxR * 1.15, L.plateH * 0.8],
            [0, L.plateH * 0.7]
        ], 18);
        const holderPlate = makeMesh('candle_holder_plate', plateGeo, matHolder);
        rootOffset.add(holderPlate);

        const handlePivot = mountPivotAtLocal('candle_handle_pivot', rootOffset, [L.plateR * 0.9, L.plateH * 0.5, 0]);
        const ringGeo = makeLatheProfile([
            [0.024, -0.008],
            [0.032, 0.0],
            [0.024, 0.008],
            [0.018, 0.0]
        ], 12);
        ringGeo.rotateZ(Math.PI * 0.5);
        const handleRing = makeMesh('candle_handle_ring', ringGeo, matHolder);
        handlePivot.add(handleRing);
        ringGeo.dispose();
    }

    const waxBaseY = hasHolderPlate ? L.plateH * 0.65 : 0.0;
    const candlePivot = mountPivotAtLocal('candle_wax_pivot', rootOffset, [0, waxBaseY, 0]);

    const steps = 14;
    const pairs = [];
    pairs.push([0, 0]);
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const currY = t * L.waxH;
        const flare = 1.0 + meltAmount * 0.3 * Math.exp(-t * 2.5);
        const waviness = 1.0 + Math.sin(t * Math.PI * 2.5) * 0.04 * meltAmount;
        const rad = L.waxR * flare * waviness;
        pairs.push([rad, currY]);
    }
    pairs.push([L.waxR * 0.8, L.waxH]);
    pairs.push([0, L.waxH * 0.98]);

    const waxCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, 16)));
    const waxBody = makeMesh('candle_wax_body', waxCoreGeo, matWax);
    candlePivot.add(waxBody);

    const meltCount = Math.floor(3 + meltAmount * 5);
    for (let m = 0; m < meltCount; m++) {
        const ang = (m / meltCount) * Math.PI * 2 + m * 0.25;
        const dropLen = L.waxH * (0.35 + (m % 3) * 0.15) * meltAmount;
        const dropYStart = L.waxH * 0.92;
        
        const dripPoints = [];
        const dropSteps = 6;
        for (let j = 0; j <= dropSteps; j++) {
            const dt = j / dropSteps;
            const dy = dropYStart - dt * dropLen;
            const bulge = 0.006 + Math.sin(dt * Math.PI) * 0.008 * (1.0 + dt * 0.8);
            const rOffset = L.waxR * (1.02 + (1.0 - dt) * 0.03);
            const dx = Math.cos(ang) * rOffset;
            const dz = Math.sin(ang) * rOffset;
            dripPoints.push([dx, dy, dz]);
        }

        const dripGeo = makeTaperedTube(dripPoints, [0.004, 0.008, 0.012, 0.015, 0.010, 0.003], 6, 8, { profile: 'round' });
        const dripMesh = makeMesh(`candle_wax_drip_${m + 1}`, dripGeo, matWax);
        candlePivot.add(dripMesh);
        dripGeo.dispose();
    }

    const blobCount = Math.floor(2 + meltAmount * 3);
    for (let b = 0; b < blobCount; b++) {
        const bang = b * (Math.PI * 2 / blobCount) + 0.45;
        const brad = L.waxR * (0.95 + b * 0.08);
        const bx = Math.cos(bang) * brad;
        const bz = Math.sin(bang) * brad;
        const blobGeo = makeSmoothBlob(0.014 + (b % 2) * 0.006, { amp: 0.003, freq: 1.8 });
        const blobMesh = makeMesh(`candle_wax_puddle_${b + 1}`, blobGeo, matWax);
        blobMesh.position.set(bx, 0.004, bz);
        candlePivot.add(blobMesh);
    }

    const wickPivot = mountPivotAtLocal('candle_wick_pivot', candlePivot, [0, L.waxH, 0]);
    const wickPoints = [
        [0, 0, 0],
        [0.002, L.wickH * 0.4, 0.001],
        [-0.003, L.wickH * 0.8, 0.003],
        [-0.006, L.wickH, 0.005]
    ];
    const wickGeo = makeTaperedTube(wickPoints, 0.0035, 4, 6, { profile: 'round' });
    const wickMesh = makeMesh('candle_wick_mesh', wickGeo, matWick);
    wickPivot.add(wickMesh);
    wickGeo.dispose();

    const flamePivot = mountPivotAtLocal('candle_flame_pivot', wickPivot, [-0.006, L.wickH * 0.9, 0.005], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.005, 0.005] },
        idleMotion: { spinRpm: 0, bobAmpMeters: 0.003, bobHz: 1.6, swayAmpDeg: 4, swayHz: 2.2 }
    });

    const flamePoints = [];
    const flameSteps = 8;
    for (let f = 0; f <= flameSteps; f++) {
        const ft = f / flameSteps;
        const fy = ft * L.flameH;
        const fr = L.flameR * Math.sin(ft * Math.PI * 0.8) * (1.0 - ft * 0.65);
        flamePoints.push([0, fy, 0]);
    }
    const flameGeo = makeTaperedTube(flamePoints, [0.002, 0.014, 0.024, 0.028, 0.020, 0.012, 0.005, 0.001], 8, 8, { profile: 'round' });
    const flameMesh = markNamedPart(makeMesh('candle_flame_mesh', flameGeo, matFlame, false));
    flameMesh.userData.allowFloat = true;
    flamePivot.add(flameMesh);
    flameGeo.dispose();

    const haloGeo = makeSmoothBlob(L.flameR * 2.8, { amp: 0.008, freq: 1.2 });
    const matHalo = makeMat('mat_candle_halo', 'emissive_core', {
        color: flameGlowHex,
        roughness: 0.1,
        metalness: 0.0,
        transparent: true,
        opacity: 0.28,
        emissive: flameGlowHex,
        emissiveIntensity: nightMode ? 1.5 : 0.65,
        dayEmissive: flameGlowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: flameGlowHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const haloMesh = makeMesh('candle_flame_halo', haloGeo, matHalo, false);
    haloMesh.position.set(0, L.flameH * 0.5, 0);
    haloMesh.userData.allowFloat = true;
    flamePivot.add(haloMesh);

    addSocket('flame_origin', flamePivot, [0, L.flameH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_light_glow'] });
    addAutoCollider(rootOffset, { name: 'col_candle_bounds', type: 'capsule', parentNode: rootOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
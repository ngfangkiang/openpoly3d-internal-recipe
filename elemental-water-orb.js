// Asset: elemental_water_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted volumetric elemental water orb with counter-rotating hydro streams, tidal vortex crown, and basalt rune plinth.
// glTF 2.0 zero-flicker hybrid: single BLEND outer water halo + MASK alphaTest streams/flipbooks + opaque basalt/brass/crystal contrast.

export const meta = {
    id: 'elemental_water_orb',
    name: 'Elemental Water Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['elemental_vfx', 'rotary_orb', 'night_beacon'],
    sceneTags: ['vfx', 'water', 'orb', 'elemental', 'magic', 'aqua', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_aqua', options: ['abyssal_aqua', 'glacial_frost', 'bioluminescent_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        dropletCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasTidalCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Abyssal Tide Orb', values: { colorway: 'abyssal_aqua', accentColor: '', radius: 1.0, dropletCount: 6, hasTidalCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Frost Focus', values: { colorway: 'glacial_frost', accentColor: '', radius: 0.75, dropletCount: 4, hasTidalCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Maelstrom Sphere', values: { colorway: 'abyssal_aqua', accentColor: '#00E5FF', radius: 1.35, dropletCount: 8, hasTidalCrown: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'bioluminescent_reef', accentColor: '#22F0FF', radius: 1.05, dropletCount: 6, hasTidalCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Glacial Astrolabe', values: { colorway: 'glacial_frost', accentColor: '#7CE8FF', radius: 1.20, dropletCount: 8, hasTidalCrown: false, nightMode: false } }
    },
    relatedAssets: ['elemental_fire_orb', 'elemental_wind_orb', 'elemental_earth_orb', 'hydro_rune_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_aqua', 'glacial_frost', 'bioluminescent_reef'], 'abyssal_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const dropletCount = clampInt(options.dropletCount, 4, 8, 6);
    const hasTidalCrown = options.hasTidalCrown !== undefined ? Boolean(options.hasTidalCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, dropletCount, hasTidalCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        abyssal_aqua: {
            ramp: ['#FFFFFF', '#8CF4FF', '#0088E8', '#0D2558'],
            glow: '#00D8FF',
            waterDeep: '#0B4F8C',
            crystal: '#7CE8FF',
            basalt: '#222C38',
            brass: '#C99B4B',
            sealBg: '#121A26'
        },
        glacial_frost: {
            ramp: ['#FFFFFF', '#D6F8FF', '#5EC2F2', '#1B3F6E'],
            glow: '#7CE8FF',
            waterDeep: '#2A6EA6',
            crystal: '#C4F4FF',
            basalt: '#2B3645',
            brass: '#B8C4D0',
            sealBg: '#162230'
        },
        bioluminescent_reef: {
            ramp: ['#FFFFFF', '#8CFFE8', '#00C2A8', '#0E324A'],
            glow: '#22F0FF',
            waterDeep: '#0B6E75',
            crystal: '#73FFE6',
            basalt: '#1D2B33',
            brass: '#D4A24C',
            sealBg: '#0E1E26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rPlinth: radius * 0.66,
        plinthH: radius * 0.09,
        rRingOuter: radius * 0.88,
        rRingInner: radius * 0.50,
        rOrb: radius * 0.34,
        rStreamOrbit: radius * 0.52,
        rGimbal: radius * 0.44,
        coreY: radius * 0.86,
        vortexH: radius * 1.18,
        rDroplet: radius * 0.062
    });

    const texCaustics = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texStream = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBasalt = makeMat('mat_water_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.05, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_water_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_water_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, aoMode: 'cool'
    });
    const matOrbCore = makeMat('mat_water_orb_core', 'emissive_core', {
        color: pal.waterDeep, map: texCaustics, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOrbHalo = makeMat('mat_water_orb_halo', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.0,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.58,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_water_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matStreamMask = makeMat('mat_water_stream_mask', 'emissive_core', {
        color: '#FFFFFF', map: texStream, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_water_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matSwirlFlip = makeMat('mat_water_swirl_flip', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matPlinthSeal = makeCanvasDecal('mat_water_plinth_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const inner = i % 2 === 0 ? r * 0.36 : r * 0.52;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerMaterialEffect(matOrbCore, { scrollUV: [0.18, -0.24], pulseHz: roleProfile.materialEffects.pulseHz, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matStreamMask, { scrollUV: [0.55, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.15], pulseHz: 1.7, pulseAmpRange: [0.72, 1.32] });
    registerMaterialEffect(matSwirlFlip, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_water_basalt) matByName.mat_water_basalt.color.set(p.basalt);
        if (matByName.mat_water_brass) matByName.mat_water_brass.color.set(p.brass);
        if (matByName.mat_water_crystal) matByName.mat_water_crystal.color.set(p.crystal);
        if (matByName.mat_water_orb_core) matByName.mat_water_orb_core.color.set(p.waterDeep);
        if (matByName.mat_water_orb_halo) matByName.mat_water_orb_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_water_orb_core', 0.78, 1.55],
            ['mat_water_orb_halo', 0.58, 1.25],
            ['mat_water_rune_mask', 0.72, 1.50],
            ['mat_water_stream_mask', 0.68, 1.45],
            ['mat_water_vortex_mask', 0.65, 1.40],
            ['mat_water_swirl_flip', 0.70, 1.48],
            ['mat_water_plinth_seal', 0.28, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // ---- Primary Grounding: Dark Basalt Tidal Plinth & Brass Collar ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.04, 0],
        [L.rPlinth * 1.06, L.plinthH * 0.28],
        [L.rPlinth * 0.96, L.plinthH * 0.68],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinth = markNamedPart(makeMesh('water_orb_plinth', plinthGeo, matBasalt));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const sealDiam = L.rPlinth * 0.88 * 2 * 0.88;
    mountSurfaceDecal('water_orb_plinth_seal', plinth, matPlinthSeal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const collarGeo = makeLatheProfile([
        [L.rPlinth * 0.85, L.plinthH * 0.70],
        [L.rPlinth * 0.98, L.plinthH * 0.70],
        [L.rPlinth * 1.00, L.plinthH * 0.92],
        [L.rPlinth * 0.92, L.plinthH * 1.08],
        [L.rPlinth * 0.84, L.plinthH * 1.02],
        [L.rPlinth * 0.85, L.plinthH * 0.70]
    ], 24);
    const collar = markNamedPart(makeMesh('water_plinth_collar', collarGeo, matBrass));
    animGroup.add(collar);
    collarGeo.dispose();

    const finShape = [
        [0, 0],
        [L.rPlinth * 0.22, 0],
        [L.rPlinth * 0.16, L.plinthH * 1.45],
        [L.rPlinth * 0.02, L.plinthH * 1.85],
        [-L.rPlinth * 0.06, L.plinthH * 0.85]
    ];
    const finGeo = makeBeveledExtrude(finShape, L.S * 0.048, L.S * 0.008, { bevelSegments: 2 });
    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`water_plinth_fin_${f + 1}`, finGeo, matBasalt);
        fin.position.set(Math.cos(fa) * L.rPlinth * 0.84, 0, Math.sin(fa) * L.rPlinth * 0.84);
        fin.rotation.y = -fa;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- Outer Counter-Rotating Hydro Rune Ring & Orbiting Shards / Droplets ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.025 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRuneGeo = makeShockwaveRingGeo(L.rRingInner * 0.88, L.rRingOuter, 0.055 * L.S, {
        radialSeg: 28, ringSeg: 3, waveCount: 6, waveAmp: 0.018 * L.S, arcDeg: 360
    });
    const outerRuneMesh = makeMesh('water_ground_rune_ring', outerRuneGeo, matRuneMask, false);
    outerRuneMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneMesh);
    outerRuneGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.S, 0)));
    const dropletGeo = makeLatheProfile([
        [0, -L.rDroplet * 1.1],
        [L.rDroplet * 0.72, -L.rDroplet * 0.85],
        [L.rDroplet, -L.rDroplet * 0.20],
        [L.rDroplet * 0.64, L.rDroplet * 0.55],
        [L.rDroplet * 0.18, L.rDroplet * 1.25],
        [0, L.rDroplet * 1.55]
    ], 12);

    for (let i = 0; i < dropletCount; i++) {
        const ang = (i / dropletCount) * Math.PI * 2;
        const rShard = L.rRingOuter * 0.88;
        const yShard = (0.18 + (i % 2) * 0.16) * L.S;
        const shard = makeMesh(`water_rune_shard_${i + 1}`, shardGeo, matBasalt);
        shard.position.set(Math.cos(ang) * rShard, yShard, Math.sin(ang) * rShard);
        shard.rotation.set(0.22 + (rand() - 0.5) * 0.12, ang, 0.16);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const dAng = ang + Math.PI / dropletCount;
        const rDrop = L.rStreamOrbit * (1.12 + (i % 2) * 0.14);
        const yDrop = (L.coreY - L.plinthH) + (i % 2 === 0 ? 0.22 : -0.18) * L.S;
        const drop = makeMesh(`water_orbit_droplet_${i + 1}`, dropletGeo, matCrystal);
        drop.position.set(Math.cos(dAng) * rDrop, yDrop, Math.sin(dAng) * rDrop);
        drop.rotation.set(0.28, -dAng, -0.35);
        drop.userData.allowFloat = true;
        ringOuterPivot.add(drop);
    }
    shardGeo.dispose();
    dropletGeo.dispose();

    // ---- Inner Counter-Rotating Orbital Streams, Gimbal Arcs & Tidal Crown ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    for (let s = 0; s < 3; s++) {
        const baseA = (s / 3) * Math.PI * 2;
        const tiltSign = s % 2 === 0 ? 1 : -1;
        const streamPts = [];
        const streamRadii = [];
        const segs = 12;
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const theta = baseA + u * (Math.PI * 0.68);
            const rCur = L.rStreamOrbit * (0.94 + 0.12 * Math.sin(u * Math.PI));
            const yCur = Math.sin(u * Math.PI * 1.4 - 0.5) * 0.26 * L.S * tiltSign;
            streamPts.push([Math.cos(theta) * rCur, yCur, Math.sin(theta) * rCur]);
            streamRadii.push((0.014 + 0.044 * Math.sin(u * Math.PI)) * L.S);
        }
        const streamGeo = makeTaperedTube(streamPts, streamRadii, 18, 6, {
            profile: 'ribbon', aspect: 0.42, vfxFadeEnds: true, normalHint: [0, 1, 0]
        });
        const streamMesh = makeMesh(`water_hydro_stream_${s + 1}`, streamGeo, matStreamMask, false);
        streamMesh.userData.allowFloat = true;
        ringInnerPivot.add(streamMesh);
        streamGeo.dispose();
    }

    const gimbalTilts = [
        [0.42, 0.18, 0.32],
        [-0.38, 1.45, -0.44]
    ];
    const rivetGeo = new THREE.SphereGeometry(0.022 * L.S, 8, 6);
    for (let g = 0; g < 2; g++) {
        const gimbalOff = makeOffsetGroup(ringInnerPivot, `water_gimbal_offset_${g + 1}`, { rot: gimbalTilts[g] });
        const arcPts = [];
        const arcSteps = 14;
        for (let k = 0; k <= arcSteps; k++) {
            const a = -Math.PI * 0.36 + (k / arcSteps) * Math.PI * 0.72;
            arcPts.push([Math.cos(a) * L.rGimbal, 0, Math.sin(a) * L.rGimbal]);
        }
        const arcGeo = makeTaperedTube(arcPts, 0.016 * L.S, 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const arcMesh = makeMesh(`water_gimbal_arc_${g + 1}`, arcGeo, matBrass);
        arcMesh.userData.allowFloat = true;
        gimbalOff.add(arcMesh);
        arcGeo.dispose();

        for (const [rIdx, aR] of [-Math.PI * 0.34, Math.PI * 0.34].entries()) {
            const riv = makeMesh(`water_gimbal_rivet_${g + 1}_${rIdx + 1}`, rivetGeo, matCrystal);
            riv.position.set(Math.cos(aR) * L.rGimbal, 0, Math.sin(aR) * L.rGimbal);
            riv.userData.allowFloat = true;
            gimbalOff.add(riv);
        }
    }
    rivetGeo.dispose();

    if (hasTidalCrown) {
        const vortexGeo = makeErodedVortexGeo(0.20 * L.S, 0.56 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.78
        });
        const vortexMesh = markNamedPart(makeMesh('water_tidal_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.coreY + L.plinthH + 0.03 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let w = 0; w < 3; w++) {
            const waveGeo = makeShockwaveRingGeo(L.rRingInner * 0.76, L.rRingInner * 1.14, 0.14 * L.S, {
                radialSeg: 14, ringSeg: 3, waveCount: 4, waveAmp: 0.03 * L.S, arcDeg: 100, startDeg: w * 120
            });
            const waveMesh = makeMesh(`water_crown_wave_${w + 1}`, waveGeo, matSwirlFlip, false);
            waveMesh.position.set(0, -0.34 * L.S, 0);
            waveMesh.userData.allowFloat = true;
            ringInnerPivot.add(waveMesh);
            waveGeo.dispose();
        }
    }

    // ---- Levitating Bobbing Assembly & Energy Core (Single Volumetric Dual-Shell) ----
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * L.S, 0.08 * L.S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeSmoothBlob(L.rOrb, { wSeg: 24, hSeg: 18, amp: 0.032, freq: 3.2, seed: 17 });
    const shellPair = makeVolumetricShellPair('water_orb_shell', orbGeo, matOrbCore, matOrbHalo, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.38, 0)));
    const heartMesh = markNamedPart(makeMesh('water_orb_crystal_heart', heartGeo, matCrystal));
    heartMesh.userData.allowFloat = true;
    corePivot.add(heartMesh);
    heartGeo.dispose();

    const pearlGeo = makeSmoothBlob(L.rOrb * 0.11, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, seed: 31 });
    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + 0.4;
        const pearl = makeMesh(`water_orb_pearl_${p + 1}`, pearlGeo, matCrystal, false);
        pearl.position.set(
            Math.cos(pa) * L.rOrb * 0.48,
            (p === 0 ? 0.18 : p === 1 ? -0.14 : 0.04) * L.rOrb,
            Math.sin(pa) * L.rOrb * 0.48
        );
        pearl.userData.allowFloat = true;
        corePivot.add(pearl);
    }
    pearlGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.055 * L.S, 0.015 * L.S],
        [0.036 * L.S, 0.055 * L.S],
        [0.012 * L.S, 0.125 * L.S],
        [0, 0.155 * L.S]
    ], 12);
    for (const [fIdx, sgn] of [1, -1].entries()) {
        const finial = makeMesh(`water_orb_polar_finial_${fIdx + 1}`, finialGeo, matBrass);
        finial.position.set(0, sgn * (L.rOrb * 1.08), 0);
        if (sgn < 0) finial.rotation.x = Math.PI;
        finial.userData.allowFloat = true;
        corePivot.add(finial);
    }
    finialGeo.dispose();

    // ---- Sockets & Analytical Colliders ----
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_water_orb_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plinth, { name: 'col_water_orb_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
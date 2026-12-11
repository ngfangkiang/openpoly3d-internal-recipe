// Asset: swirling_purple_realm_tear | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vertical swirling purple dimensional realm tear with counter-rotating rune rings,
// eroded flipbook vortex, sector-split ribbons, obsidian reality shards, and branched void lightning.

export const meta = {
    id: 'swirling_purple_realm_tear',
    name: 'Swirling Purple Realm Tear',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_vfx', 'rotary_vortex', 'night_beacon'],
    sceneTags: ['vfx', 'portal', 'rift', 'tear', 'void', 'purple', 'arcane', 'magic', 'vortex', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_amethyst', options: ['void_amethyst', 'astral_indigo', 'abyssal_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasLightningArcs: { type: 'boolean', group: 'structure', default: true },
        hasOuterSwirl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Void Amethyst Tear', values: { colorway: 'void_amethyst', accentColor: '', radius: 1.0, shardCount: 6, hasLightningArcs: true, hasOuterSwirl: true, nightMode: false } },
        compact_min: { label: 'Compact Astral Rift', values: { colorway: 'astral_indigo', accentColor: '', radius: 0.75, shardCount: 4, hasLightningArcs: false, hasOuterSwirl: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Maelstrom', values: { colorway: 'abyssal_magenta', accentColor: '', radius: 1.35, shardCount: 8, hasLightningArcs: true, hasOuterSwirl: true, nightMode: false } },
        night_or_state: { label: 'Night Void Surge', values: { colorway: 'void_amethyst', accentColor: '#C86BFF', radius: 1.05, shardCount: 6, hasLightningArcs: true, hasOuterSwirl: true, nightMode: true } },
        alt_silhouette: { label: 'Cracking Indigo Rift', values: { colorway: 'astral_indigo', accentColor: '#7C4DFF', radius: 1.20, shardCount: 8, hasLightningArcs: true, hasOuterSwirl: false, nightMode: false } }
    },
    relatedAssets: ['obsidian_rift_obelisk', 'arcane_ward_beacon', 'void_crystal_cluster', 'ethereal_summoning_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSlashArcGeo, makeLightningBoltGeo,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'astral_indigo', 'abyssal_magenta'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasLightningArcs = options.hasLightningArcs !== undefined ? Boolean(options.hasLightningArcs) : true;
    const hasOuterSwirl = options.hasOuterSwirl !== undefined ? Boolean(options.hasOuterSwirl) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasLightningArcs, hasOuterSwirl, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        void_amethyst: {
            ramp: ['#FFFFFF', '#E6B3FF', '#8A2BE2', '#1B0638'],
            glow: '#B55CFF',
            core: '#F4D9FF',
            stone: '#2B2238',
            crystal: '#9D4EDD'
        },
        astral_indigo: {
            ramp: ['#FFFFFF', '#B8C4FF', '#5C3DF5', '#100833'],
            glow: '#7C4DFF',
            core: '#DCE4FF',
            stone: '#22263D',
            crystal: '#6C63FF'
        },
        abyssal_magenta: {
            ramp: ['#FFF0FA', '#FF8CE0', '#B01E9E', '#2A042E'],
            glow: '#FF3BC4',
            core: '#FFD6F5',
            stone: '#381F33',
            crystal: '#E040FB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rInner: radius * 0.54,
        rOuter: radius * 0.96,
        vortexH: radius * 1.72,
        coreY: radius * 1.08,
        tearH: radius * 1.36,
        tearRx: radius * 0.34,
        tearRz: radius * 0.22
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_tear_backing', 'stone_mineral', { color: '#14101E', roughness: 0.90, metalness: 0.06, microKind: 'stone' });
    const matStone = makeMat('mat_tear_obsidian', 'stone_mineral', { color: pal.stone, roughness: 0.78, metalness: 0.14, microKind: 'stone' });
    const matTearFrame = makeMat('mat_tear_frame', 'metal_hardware', { color: '#1E162B', roughness: 0.34, metalness: 0.52 });
    const matCrystal = makeMat('mat_tear_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_tear_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_tear_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSwirlFlip = makeMat('mat_tear_swirl_flip', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_tear_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matLightningMask = makeMat('mat_tear_lightning_mask', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_tear_core_solid', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_tear_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.6;
    const fxFlipFps = roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 18;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: fxPulseHz, pulseAmpRange: [0.76, 1.30] });
    registerMaterialEffect(matSwirlFlip, { flipbookGrid: [4, 4], flipbookFps: fxFlipFps, pulseHz: 1.5, pulseAmpRange: [0.78, 1.32] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0, -1.65], pulseHz: 1.9, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matLightningMask, { pulseHz: 3.2, pulseAmpRange: [0.60, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tear_obsidian) matByName.mat_tear_obsidian.color.set(p.stone);
        if (matByName.mat_tear_crystal) matByName.mat_tear_crystal.color.set(p.crystal);
        if (matByName.mat_tear_core_solid) matByName.mat_tear_core_solid.color.set(p.core);
        if (matByName.mat_tear_halo_blend) matByName.mat_tear_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_tear_crystal', 0.65, 1.35],
            ['mat_tear_rune_mask', 0.80, 1.55],
            ['mat_tear_glyph_mask', 0.75, 1.50],
            ['mat_tear_swirl_flip', 0.78, 1.55],
            ['mat_tear_ribbon_mask', 0.82, 1.60],
            ['mat_tear_lightning_mask', 0.95, 1.85],
            ['mat_tear_core_solid', 0.92, 1.75],
            ['mat_tear_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.05, 0], [L.rOuter * 1.02, 0.014],
        [L.rInner * 0.48, 0.016], [0, 0.010]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_ground_crater_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11 * L.R, 0)));
    for (let w = 0; w < 4; w++) {
        const wang = (w / 4) * Math.PI * 2 + 0.42;
        const wedge = makeMesh(`vfx_crater_wedge_${w + 1}`, wedgeGeo, matStone);
        wedge.scale.set(1.35, 0.42, 0.85);
        wedge.position.set(Math.cos(wang) * L.rOuter * 0.88, 0.022, Math.sin(wang) * L.rOuter * 0.88);
        wedge.rotation.set((rand() - 0.5) * 0.14, -wang + 0.3, (rand() - 0.5) * 0.14);
        animGroup.add(wedge);
    }
    wedgeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.64, L.rOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * L.R, 0)));
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.R, 0));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2 + 0.18;
        const rad = L.rOuter * (0.78 + (i % 2) * 0.14);
        const sy = (0.34 + (i % 3) * 0.34) * L.R;
        const sx = Math.cos(ang) * rad;
        const sz = Math.sin(ang) * rad;

        const shard = makeMesh(`vfx_rift_shard_${i + 1}`, shardGeo, matStone);
        shard.scale.set(0.72, 1.55 + (i % 2) * 0.35, 0.62);
        shard.position.set(sx, sy, sz);
        shard.rotation.set(0.24 * (i % 2 === 0 ? 1 : -1), -ang, 0.22);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const crys = makeMesh(`vfx_shard_crystal_${i + 1}`, crystalGeo, matCrystal, false);
        crys.scale.set(0.65, 1.45, 0.65);
        crys.position.set(sx * 0.94, sy + 0.08 * L.R, sz * 0.94);
        crys.rotation.set(0.24 * (i % 2 === 0 ? 1 : -1), -ang, 0.22);
        crys.userData.allowFloat = true;
        ringOuterPivot.add(crys);
    }
    shardGeo.dispose();
    crystalGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.12, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.82, L.rInner * 1.12, 0.14 * L.R, { arcDeg: 108, startDeg: a * 120, waveCount: 3 });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasOuterSwirl) {
        const vortexGeo = makeErodedVortexGeo(0.26 * L.R, 0.82 * L.R, L.vortexH, { radialSeg: 22, heightSeg: 9, twistTurns: 1.45, waistPinch: 0.58 });
        const vortexMesh = markNamedPart(makeMesh('vfx_swirl_vortex_funnel', vortexGeo, matSwirlFlip, false));
        vortexMesh.position.set(0, 0.04, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const baseAng = (r / 3) * Math.PI * 2;
            const pts = [];
            const radii = [];
            for (let s = 0; s <= 10; s++) {
                const t = s / 10;
                const theta = baseAng + t * Math.PI * 1.45;
                const rr = (0.34 + Math.sin(t * Math.PI) * 0.42 + t * 0.12) * L.R;
                const yy = (0.10 + t * L.vortexH * 0.94);
                pts.push([Math.cos(theta) * rr, yy, Math.sin(theta) * rr]);
                radii.push((0.025 + Math.sin(t * Math.PI) * 0.055) * L.R);
            }
            const ribGeo = makeTaperedTube(pts, radii, 18, 6, { profile: 'ribbon', aspect: 2.2, vfxFadeEnds: true, normalHint: [0, 1, 0] });
            const ribMesh = makeMesh(`vfx_swirl_ribbon_${r + 1}`, ribGeo, matRibbonMask, false);
            ribMesh.userData.allowFloat = true;
            ringInnerPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let s = 0; s < 2; s++) {
        const slashGeo = makeSlashArcGeo(0.42 * L.R, 0.68 * L.R, { arcDeg: 148, radialSeg: 16, ringSeg: 3, archY: 0.09 * L.R, vfxFadeEnds: true });
        const slashMesh = makeMesh(`vfx_tear_swirl_arc_${s + 1}`, slashGeo, matRibbonMask, false);
        slashMesh.rotation.set(Math.PI * 0.5, 0, s * Math.PI);
        slashMesh.userData.allowFloat = true;
        rotorPivot.add(slashMesh);
        slashGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const tearProfile = [
        [0, -L.tearH * 0.50],
        [L.tearRx * 0.28, -L.tearH * 0.36],
        [L.tearRx * 0.78, -L.tearH * 0.16],
        [L.tearRx * 1.00, 0],
        [L.tearRx * 0.82, L.tearH * 0.18],
        [L.tearRx * 0.32, L.tearH * 0.38],
        [0, L.tearH * 0.50]
    ];
    const tearGeo = makeLatheProfile(tearProfile, 16, [1.0, 1.0, L.tearRz / L.tearRx]);
    const shellPair = makeVolumetricShellPair('vfx_realm_tear_core', tearGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    tearGeo.dispose();

    for (const [sideIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const framePts = [
            [0, -L.tearH * 0.54, 0],
            [sgn * L.tearRx * 0.58, -L.tearH * 0.30, sgn * 0.04 * L.R],
            [sgn * L.tearRx * 1.12, -L.tearH * 0.04, -sgn * 0.03 * L.R],
            [sgn * L.tearRx * 0.92, L.tearH * 0.24, sgn * 0.05 * L.R],
            [0, L.tearH * 0.54, 0]
        ];
        const frameGeo = makeTaperedTube(framePts, [0.012 * L.R, 0.046 * L.R, 0.058 * L.R, 0.042 * L.R, 0.012 * L.R], 14, 6, { profile: 'd_trim' });
        const frameMesh = markNamedPart(makeMesh(`vfx_tear_frame_${tag}`, frameGeo, matTearFrame));
        frameMesh.userData.allowFloat = true;
        floatPivot.add(frameMesh);
        frameGeo.dispose();
        void sideIdx;
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.45;
        const mote = makeMesh(`vfx_rift_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.44 * L.R, (m % 2 === 0 ? 0.26 : -0.26) * L.R, Math.sin(ma) * 0.44 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasLightningArcs) {
        const boltPairs = [
            [[-0.34 * L.R, -0.32 * L.R, 0.08 * L.R], [0.46 * L.R, 0.28 * L.R, -0.10 * L.R]],
            [[0.36 * L.R, -0.22 * L.R, -0.08 * L.R], [-0.48 * L.R, 0.36 * L.R, 0.14 * L.R]],
            [[0.04 * L.R, -0.58 * L.R, 0.16 * L.R], [-0.08 * L.R, 0.58 * L.R, -0.16 * L.R]]
        ];
        for (let b = 0; b < boltPairs.length; b++) {
            const boltGeo = makeLightningBoltGeo(boltPairs[b][0], boltPairs[b][1], {
                segments: 9, jaggedness: 0.11 * L.R, radius: 0.018 * L.R, branches: 2, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_void_lightning_${b + 1}`, boltGeo, matLightningMask, false);
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
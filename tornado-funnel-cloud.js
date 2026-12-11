// Asset: tornado_funnel_cloud | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Safe MASK + Single-Shell Volumetric Hybrid

export const meta = {
    id: 'tornado_funnel_cloud',
    name: 'Tornado Funnel Cloud',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'rotary_vortex', 'storm_hazard', 'night_beacon'],
    sceneTags: ['weather', 'tornado', 'funnel', 'cloud', 'storm', 'vortex', 'cyclone', 'vfx'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_slate', options: ['storm_slate', 'dust_devil', 'arcane_tempest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasLightning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Supercell Twister', values: { colorway: 'storm_slate', accentColor: '', scale: 1.0, debrisCount: 6, hasLightning: true, nightMode: false } },
        compact_min: { label: 'Desert Dust Devil', values: { colorway: 'dust_devil', accentColor: '', scale: 0.75, debrisCount: 4, hasLightning: false, nightMode: false } },
        grand_max: { label: 'EF5 Colossus', values: { colorway: 'storm_slate', accentColor: '', scale: 1.35, debrisCount: 8, hasLightning: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Tempest', values: { colorway: 'arcane_tempest', accentColor: '#00E5FF', scale: 1.05, debrisCount: 6, hasLightning: true, nightMode: true } },
        alt_silhouette: { label: 'Canyon Sand Spout', values: { colorway: 'dust_devil', accentColor: '#FF9E2C', scale: 1.15, debrisCount: 8, hasLightning: false, nightMode: false } }
    },
    relatedAssets: ['supercell_thundercloud', 'waterspout_vortex', 'lightning_strike_column', 'rain_squall_sheet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeErodedVortexGeo, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_slate', 'dust_devil', 'arcane_tempest'], 'storm_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scale = clamp(options.scale, 0.75, 1.35, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasLightning = options.hasLightning !== undefined ? Boolean(options.hasLightning) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale, debrisCount, hasLightning, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_slate: {
            cloudTop: '#8FA0B5',
            cloudBelly: '#4A5568',
            scour: '#232830',
            stone: '#5B626E',
            wood: '#8A5D36',
            vortexRamp: ['#E6F1FA', '#9CB2C9', '#5A6B82', '#26303D'],
            glow: '#6BE6FF'
        },
        dust_devil: {
            cloudTop: '#DFC196',
            cloudBelly: '#A3764B',
            scour: '#3D2B1D',
            stone: '#7E644C',
            wood: '#6E4726',
            vortexRamp: ['#FFF0D6', '#E0B47B', '#A86F3E', '#4F2F18'],
            glow: '#FF9E2C'
        },
        arcane_tempest: {
            cloudTop: '#7B74A8',
            cloudBelly: '#38305E',
            scour: '#19162B',
            stone: '#484566',
            wood: '#5E4458',
            vortexRamp: ['#FFFFFF', '#99F6FF', '#4D6BFF', '#1E1147'],
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scale;
    const L = strictLayout({
        S,
        rScour: 0.56 * S,
        rBot: 0.14 * S,
        rMid: 0.28 * S,
        rTop: 0.64 * S,
        rAnvil: 0.88 * S,
        funnelH: 1.72 * S,
        anvilY: 1.76 * S,
        midY: 0.92 * S,
        debrisCount,
        hasLightning
    });

    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.vortexRamp });
    const texGustFlipbook = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.vortexRamp });

    const matScour = makeMat('mat_tornado_scour', 'stone_mineral', {
        color: pal.scour, roughness: 0.92, metalness: 0.02, aoAxis: 'radial_y', aoBottom: 0.68, aoTop: 1.0
    });
    const matCloudTop = makeMat('mat_tornado_cloud_top', 'primary_surface', {
        color: pal.cloudTop, roughness: 0.88, metalness: 0.0, aoAxis: 'y', aoBottom: 0.58, aoTop: 1.06
    });
    const matCloudBelly = makeMat('mat_tornado_cloud_belly', 'secondary_trim', {
        color: pal.cloudBelly, roughness: 0.86, metalness: 0.02, aoAxis: 'y', aoBottom: 0.50, aoTop: 0.98
    });
    const matDebrisStone = makeMat('mat_tornado_debris_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.05
    });
    const matDebrisWood = makeMat('mat_tornado_debris_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matVortexMask = makeMat('mat_tornado_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.38, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGustFlipbook = makeMat('mat_tornado_gust_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texGustFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.36, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.50 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.50, nightUseAccent: true
    });
    const matLightning = makeMat('mat_tornado_lightning', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_tornado_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCoreHalo = makeMat('mat_tornado_core_halo', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.45, -1.6], pulseHz: 1.4, pulseAmpRange: [0.8, 1.25], flipbookFps: 16 };
    registerMaterialEffect(matVortexMask, { scrollUV: [0.45, -1.65], pulseHz: fxPreset.pulseHz, pulseAmpRange: [0.82, 1.18] });
    registerMaterialEffect(matGustFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 16, pulseHz: 1.5, pulseAmpRange: [0.80, 1.22] });
    registerMaterialEffect(matLightning, { pulseHz: 3.4, pulseAmpRange: [0.45, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tornado_scour) matByName.mat_tornado_scour.color.set(p.scour);
        if (matByName.mat_tornado_cloud_top) matByName.mat_tornado_cloud_top.color.set(p.cloudTop);
        if (matByName.mat_tornado_cloud_belly) matByName.mat_tornado_cloud_belly.color.set(p.cloudBelly);
        if (matByName.mat_tornado_debris_stone) matByName.mat_tornado_debris_stone.color.set(p.stone);
        if (matByName.mat_tornado_debris_wood) matByName.mat_tornado_debris_wood.color.set(p.wood);
        for (const [mName, dInt, nInt] of [
            ['mat_tornado_vortex_mask', 0.12, 0.45],
            ['mat_tornado_gust_flipbook', 0.14, 0.50],
            ['mat_tornado_lightning', 0.95, 1.85],
            ['mat_tornado_core_solid', 0.85, 1.75],
            ['mat_tornado_core_halo', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Ground scour dark-backing disc (ensures daylight/snow readability & firm floor anchor)
    const scourGeo = makeLatheProfile([
        [0, 0],
        [L.rScour, 0],
        [L.rScour * 0.96, 0.018 * S],
        [L.rScour * 0.52, 0.026 * S],
        [0, 0.014 * S]
    ], 24);
    const scourBase = markNamedPart(makeMesh('vfx_ground_scour_base', scourGeo, matScour));
    animGroup.add(scourBase);
    scourGeo.dispose();

    // Outer rotary pivot: ground dust skirt, flipbook shockwave gust arcs, and orbiting debris
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const gustGeo = makeShockwaveRingGeo(L.rBot * 1.45, L.rScour * 0.96, 0.24 * S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.04 * S
        });
        const gustArc = makeMesh(`vfx_dust_gust_arc_${a + 1}`, gustGeo, matGustFlipbook, false);
        gustArc.position.set(0, 0.03 * S, 0);
        gustArc.userData.allowFloat = true;
        ringOuterPivot.add(gustArc);
        gustGeo.dispose();
    }

    for (let p = 0; p < 4; p++) {
        const pAng = (p / 4) * Math.PI * 2 + 0.35;
        const rPuff = (0.15 + (p % 2) * 0.03) * S;
        const puffGeo = makeSmoothBlob(rPuff, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 31 + p * 7 });
        const puff = makeMesh(`vfx_base_dust_puff_${p + 1}`, puffGeo, matCloudBelly);
        puff.position.set(Math.cos(pAng) * L.rScour * 0.54, rPuff * 0.56, Math.sin(pAng) * L.rScour * 0.54);
        puff.rotation.set(0, -pAng, (rand() - 0.5) * 0.12);
        ringOuterPivot.add(puff);
        puffGeo.dispose();
    }

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.068 * S, 0)));
    const plankGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2);
    for (let i = 0; i < L.debrisCount; i++) {
        const t = (i + 0.5) / L.debrisCount;
        const ang = i * 2.15 + 0.4;
        const rOrbit = (L.rBot * 1.65 + t * (L.rTop * 0.88 - L.rBot * 0.75)) + 0.09 * S;
        const yOrbit = 0.22 * S + t * (L.funnelH * 0.76);
        const isPlank = i % 2 === 1;
        const deb = makeMesh(`vfx_orbit_debris_${i + 1}`, isPlank ? plankGeo : rockGeo, isPlank ? matDebrisWood : matDebrisStone);
        deb.position.set(Math.cos(ang) * rOrbit, yOrbit, Math.sin(ang) * rOrbit);
        deb.rotation.set(0.32 + (i % 3) * 0.28, -ang + 0.4, 0.24 * (isPlank ? 1 : -1));
        deb.userData.allowFloat = true;
        ringOuterPivot.add(deb);
    }
    rockGeo.dispose();
    plankGeo.dispose();

    // Inner counter-rotating vortex pivot: sculpted solid funnel spine, eroded vortex shell, and wind ribbons
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.02 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -54, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rBot * 0.85, 0],
        [L.rBot * 0.68, L.funnelH * 0.14],
        [L.rBot * 0.92, L.funnelH * 0.34],
        [L.rMid * 0.82, L.funnelH * 0.58],
        [L.rTop * 0.58, L.funnelH * 0.82],
        [L.rTop * 0.86, L.funnelH * 0.98],
        [0, L.funnelH * 1.02]
    ], 18);
    const spineMesh = markNamedPart(makeMesh('vfx_funnel_core_spine', spineGeo, matCloudBelly));
    ringInnerPivot.add(spineMesh);
    spineGeo.dispose();

    const vortexGeo = makeErodedVortexGeo(L.rBot * 1.08, L.rTop * 1.02, L.funnelH, {
        radialSeg: 22, heightSeg: 10, twistTurns: 1.65, waistPinch: 0.32
    });
    const vortexSheath = markNamedPart(makeMesh('vfx_eroded_vortex_sheath', vortexGeo, matVortexMask, false));
    vortexSheath.position.set(0, 0.02 * S, 0);
    vortexSheath.userData.allowFloat = true;
    ringInnerPivot.add(vortexSheath);
    vortexGeo.dispose();

    for (let r = 0; r < 3; r++) {
        const pts = [];
        const baseAng = (r / 3) * Math.PI * 2;
        const steps = 12;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const ang = baseAng + u * Math.PI * 2.4;
            const rTrack = (L.rBot * 1.25 + Math.pow(u, 1.35) * (L.rTop * 0.95 - L.rBot * 0.85)) + 0.06 * S;
            pts.push([Math.cos(ang) * rTrack, 0.08 * S + u * (L.funnelH * 0.90), Math.sin(ang) * rTrack]);
        }
        const ribGeo = makeTaperedTube(pts, [0.012 * S, 0.048 * S, 0.056 * S, 0.014 * S], 18, 5, {
            profile: 'ribbon', aspect: 0.35, vfxFadeEnds: true
        });
        const ribMesh = makeMesh(`vfx_wind_ribbon_${r + 1}`, ribGeo, matVortexMask, false);
        ribMesh.userData.allowFloat = true;
        ringInnerPivot.add(ribMesh);
        ribGeo.dispose();
    }

    // Floating supercell anvil cloud crown & internal storm-eye core
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.anvilY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 7, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
    }));

    const cloudLobes = [
        { name: 'vfx_anvil_dome_center', pos: [0, 0.24 * S, 0], r: 0.44 * S, sx: 1.35, sy: 0.72, sz: 1.28, mat: matCloudTop, seed: 101 },
        { name: 'vfx_anvil_lobe_fwd', pos: [0.14 * S, 0.16 * S, 0.42 * S], r: 0.34 * S, sx: 1.25, sy: 0.74, sz: 1.15, mat: matCloudTop, seed: 113 },
        { name: 'vfx_anvil_lobe_aft', pos: [-0.18 * S, 0.18 * S, -0.40 * S], r: 0.36 * S, sx: 1.28, sy: 0.76, sz: 1.20, mat: matCloudTop, seed: 127 },
        { name: 'vfx_anvil_lobe_left', pos: [0.46 * S, 0.14 * S, -0.06 * S], r: 0.33 * S, sx: 1.18, sy: 0.70, sz: 1.25, mat: matCloudTop, seed: 139 },
        { name: 'vfx_anvil_lobe_right', pos: [-0.48 * S, 0.12 * S, 0.12 * S], r: 0.35 * S, sx: 1.22, sy: 0.68, sz: 1.16, mat: matCloudTop, seed: 151 },
        { name: 'vfx_wall_cloud_skirt_l', pos: [0.22 * S, -0.04 * S, 0.18 * S], r: 0.32 * S, sx: 1.35, sy: 0.56, sz: 1.25, mat: matCloudBelly, seed: 163 },
        { name: 'vfx_wall_cloud_skirt_r', pos: [-0.24 * S, -0.05 * S, -0.16 * S], r: 0.34 * S, sx: 1.38, sy: 0.54, sz: 1.28, mat: matCloudBelly, seed: 179 }
    ];
    for (const c of cloudLobes) {
        const bGeo = makeSmoothBlob(c.r, { wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.1, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed });
        const lobe = markNamedPart(makeMesh(c.name, bGeo, c.mat));
        lobe.position.set(c.pos[0], c.pos[1], c.pos[2]);
        lobe.userData.allowFloat = true;
        floatPivot.add(lobe);
        bGeo.dispose();
    }

    // Single volumetric dual-shell storm-eye energy core (glTF zero-sort-flicker cap: max 1 BLEND halo)
    const eyeGeo = makeFaceted(new THREE.IcosahedronGeometry(0.18 * S, 1));
    const eyePair = makeVolumetricShellPair('vfx_storm_eye_core', eyeGeo, matCoreSolid, matCoreHalo, { coreScale: 0.70 });
    eyePair.group.position.set(0, -0.10 * S, 0);
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(eyePair.group);
    eyeGeo.dispose();

    // Optional branched 3D lightning arcs cascading from the wall cloud around the funnel
    if (L.hasLightning) {
        const boltSpecs = [
            { a: [0.36 * S, -0.04 * S, 0.24 * S], b: [0.22 * S, -0.96 * S, 0.16 * S], seed: 211 },
            { a: [-0.34 * S, -0.06 * S, 0.22 * S], b: [-0.18 * S, -1.08 * S, 0.14 * S], seed: 227 },
            { a: [0.06 * S, -0.05 * S, -0.38 * S], b: [0.04 * S, -0.92 * S, -0.22 * S], seed: 241 }
        ];
        for (let b = 0; b < boltSpecs.length; b++) {
            const spec = boltSpecs[b];
            const boltGeo = makeLightningBoltGeo(spec.a, spec.b, {
                segments: 9, jaggedness: 0.14 * S, radius: 0.018 * S, branches: 2, seed: spec.seed
            });
            const boltMesh = makeMesh(`vfx_storm_lightning_${b + 1}`, boltGeo, matLightning, false);
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.midY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_tornado_funnel', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addCollider({ name: 'col_anvil_canopy', type: 'sphere', parentNode: floatPivot, center: [0, 0.14 * S, 0], radius: L.rAnvil * 0.82, layer: 'prop' });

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
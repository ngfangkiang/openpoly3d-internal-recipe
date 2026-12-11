// Asset: elemental_water_sphere | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric Elemental Water Sphere VFX with glTF-safe MASK wave ribbons, single-shell volumetric core,
// orbiting sculpted teardrops, abyssal basalt contrast bezel, and counter-rotating rotary_mechanism rig.

export const meta = {
    id: 'elemental_water_sphere',
    name: 'Elemental Water Sphere',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_orb', 'elemental_spell', 'night_beacon'],
    sceneTags: ['vfx', 'water', 'elemental', 'sphere', 'orb', 'magic', 'aqua', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_aqua', options: ['abyssal_aqua', 'glacial_frost', 'bioluminescent_tide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 1.05, step: 0.10 },
        dropletCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasTidalRings: { type: 'boolean', group: 'structure', default: true },
        hasAbyssalCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Water Sphere',
            values: { colorway: 'abyssal_aqua', accentColor: '', radius: 0.75, dropletCount: 6, hasTidalRings: true, hasAbyssalCrown: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Frost Orb',
            values: { colorway: 'glacial_frost', accentColor: '', radius: 0.55, dropletCount: 4, hasTidalRings: false, hasAbyssalCrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Maelstrom Sphere',
            values: { colorway: 'bioluminescent_tide', accentColor: '', radius: 1.05, dropletCount: 8, hasTidalRings: true, hasAbyssalCrown: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Night Surge',
            values: { colorway: 'bioluminescent_tide', accentColor: '#00E5FF', radius: 0.85, dropletCount: 6, hasTidalRings: true, hasAbyssalCrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Glacial Tidal Halo',
            values: { colorway: 'glacial_frost', accentColor: '#48D1FF', radius: 0.95, dropletCount: 8, hasTidalRings: true, hasAbyssalCrown: false, nightMode: false }
        }
    },
    relatedAssets: ['elemental_fire_sphere', 'elemental_wind_vortex', 'abyssal_tide_staff', 'arcane_water_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSlashArcGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_aqua', 'glacial_frost', 'bioluminescent_tide'], 'abyssal_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.55, 1.05, 0.75);
    const dropletCount = clampInt(options.dropletCount, 4, 8, 6);
    const hasTidalRings = options.hasTidalRings !== undefined ? Boolean(options.hasTidalRings) : true;
    const hasAbyssalCrown = options.hasAbyssalCrown !== undefined ? Boolean(options.hasAbyssalCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, dropletCount, hasTidalRings, hasAbyssalCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        abyssal_aqua: {
            ramp: ['#FFFFFF', '#99F6FF', '#0E86D4', '#08254F'],
            core: '#149CE0',
            droplet: '#38C6F4',
            glow: '#00D8FF',
            stone: '#1D2938',
            metal: '#C8A458'
        },
        glacial_frost: {
            ramp: ['#FFFFFF', '#DCF6FF', '#5BB8F0', '#163B66'],
            core: '#5AC8FA',
            droplet: '#9BE3FF',
            glow: '#7CE8FF',
            stone: '#253344',
            metal: '#B4CADB'
        },
        bioluminescent_tide: {
            ramp: ['#FFFFFF', '#9EFFEB', '#00BFA6', '#062C38'],
            core: '#00A896',
            droplet: '#2CE6C8',
            glow: '#00F5D4',
            stone: '#16242E',
            metal: '#64C8BA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rCore: radius * 0.52,
        rBezel: radius * 0.64,
        rStream: radius * 0.74,
        rTidalInner: radius * 0.76,
        rTidalOuter: radius * 1.04,
        rOrbit: radius * 0.94,
        rDroplet: radius * 0.085,
        rShard: radius * 0.095,
        vortexH: radius * 0.44,
        rPolarRing: radius * 0.30
    });

    const texCaustics = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matWaterCore = makeMat('mat_water_core', 'emissive_core', {
        color: pal.core, map: texCaustics, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWaterHalo = makeMat('mat_water_halo', 'glass_clear', {
        color: pal.droplet, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const matWaterRibbon = makeMat('mat_water_ribbon', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matWaterSwirl = makeMat('mat_water_swirl', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.52 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.52, nightUseAccent: true
    });
    const matDroplet = makeMat('mat_water_droplet', 'primary_surface', {
        color: pal.droplet, roughness: 0.12, metalness: 0.10,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matStone = makeMat('mat_abyssal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06,
        microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_sea_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });

    const fxScroll = roleProfile.materialEffects.scrollUV || [0.45, -0.95];
    const fxPulse = roleProfile.materialEffects.pulseHz || 1.4;
    registerMaterialEffect(matWaterCore, { scrollUV: [0.18, -0.32], pulseHz: fxPulse * 0.75, pulseAmpRange: [0.82, 1.22] });
    registerMaterialEffect(matWaterRibbon, { scrollUV: [fxScroll[0], fxScroll[1]], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matWaterSwirl, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 18, pulseHz: fxPulse * 1.1, pulseAmpRange: [0.78, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_water_core) matByName.mat_water_core.color.set(p.core);
        if (matByName.mat_water_halo) matByName.mat_water_halo.color.set(p.droplet);
        if (matByName.mat_water_droplet) matByName.mat_water_droplet.color.set(p.droplet);
        if (matByName.mat_abyssal_stone) matByName.mat_abyssal_stone.color.set(p.stone);
        if (matByName.mat_sea_brass) matByName.mat_sea_brass.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_water_core', 0.72, 1.55],
            ['mat_water_halo', 0.42, 1.10],
            ['mat_water_ribbon', 0.68, 1.48],
            ['mat_water_swirl', 0.74, 1.52],
            ['mat_water_droplet', 0.18, 0.65]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeSmoothBlob(L.rCore, {
        wSeg: lodSeg(22, 12), hSeg: lodSeg(16, 10),
        amp: 0.055, freq: 2.6, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 17
    });
    const shellPair = makeVolumetricShellPair('water_core_orb', coreGeo, matWaterCore, matWaterHalo, { coreScale: 0.76 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    const polarVortexGeo = makeErodedVortexGeo(L.rCore * 0.24, L.rCore * 0.62, L.vortexH, {
        radialSeg: lodSeg(18, 10), heightSeg: 6, twistTurns: 1.15
    });
    for (const [idx, sgn] of [1, -1].entries()) {
        const pv = markNamedPart(makeMesh(idx === 0 ? 'polar_vortex_top' : 'polar_vortex_bot', polarVortexGeo, matWaterSwirl, false));
        pv.position.set(0, sgn * L.rCore * 0.56, 0);
        if (sgn < 0) pv.rotation.z = Math.PI;
        pv.userData.allowFloat = true;
        corePivot.add(pv);
    }
    polarVortexGeo.dispose();

    for (let b = 0; b < 2; b++) {
        const startA = b * Math.PI + 0.32;
        const pts = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = startA + t * (Math.PI * 0.68);
            pts.push([Math.cos(ang) * L.rBezel, Math.sin(t * Math.PI) * L.rScale * 0.08 - L.rScale * 0.04, Math.sin(ang) * L.rBezel]);
        }
        const bezelGeo = makeTaperedTube(pts, [L.rScale * 0.022, L.rScale * 0.042, L.rScale * 0.022], lodSeg(16, 10), 8, {
            profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
        });
        const bezelMesh = markNamedPart(makeMesh(`abyssal_bezel_arc_${b + 1}`, bezelGeo, matStone));
        bezelMesh.userData.allowFloat = true;
        floatPivot.add(bezelMesh);
        bezelGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTiltOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.24, 0, -0.16] });

    for (let s = 0; s < 3; s++) {
        const baseAng = (s / 3) * Math.PI * 2;
        const streamPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const a = baseAng + t * 2.05;
            const yWave = Math.sin(t * Math.PI * 2) * L.rScale * 0.16;
            const rWave = L.rStream * (0.94 + 0.12 * Math.sin(t * Math.PI));
            streamPts.push([Math.cos(a) * rWave, yWave, Math.sin(a) * rWave]);
        }
        const streamGeo = makeTaperedTube(streamPts, [L.rScale * 0.014, L.rScale * 0.068, L.rScale * 0.016], lodSeg(18, 10), 8, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0], vfxFadeEnds: true
        });
        const streamMesh = makeMesh(`wave_stream_${s + 1}`, streamGeo, matWaterRibbon, false);
        streamMesh.userData.allowFloat = true;
        innerTiltOffset.add(streamMesh);
        streamGeo.dispose();
    }

    if (hasTidalRings) {
        for (let c = 0; c < 3; c++) {
            const crestGeo = makeShockwaveRingGeo(L.rTidalInner, L.rTidalOuter, L.rScale * 0.16, {
                radialSeg: lodSeg(18, 10), ringSeg: 4, waveCount: 3, waveAmp: 0.14, arcDeg: 102, startDeg: c * 120
            });
            const crestMesh = makeMesh(`tidal_crest_${c + 1}`, crestGeo, matWaterRibbon, false);
            crestMesh.position.set(0, -L.rScale * 0.06, 0);
            crestMesh.userData.allowFloat = true;
            innerTiltOffset.add(crestMesh);
            crestGeo.dispose();
        }
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dropGeo = makeLatheProfile([
        [0, -L.rDroplet * 1.15],
        [L.rDroplet * 0.62, -L.rDroplet * 0.98],
        [L.rDroplet * 0.98, -L.rDroplet * 0.35],
        [L.rDroplet * 0.86, L.rDroplet * 0.32],
        [L.rDroplet * 0.44, L.rDroplet * 0.98],
        [L.rDroplet * 0.14, L.rDroplet * 1.52],
        [0, L.rDroplet * 1.72]
    ], lodSeg(14, 8));
    for (let d = 0; d < dropletCount; d++) {
        const ang = (d / dropletCount) * Math.PI * 2;
        const elevY = (d % 2 === 0 ? 1 : -1) * L.rScale * (0.24 + (d % 3) * 0.08);
        const rOrb = L.rOrbit * (d % 2 === 0 ? 1.0 : 0.88);
        const drop = makeMesh(`water_droplet_${d + 1}`, dropGeo, matDroplet);
        drop.position.set(Math.cos(ang) * rOrb, elevY, Math.sin(ang) * rOrb);
        drop.rotation.set(0.32 * (d % 2 === 0 ? 1 : -1), -ang, 0.22);
        drop.userData.allowFloat = true;
        ringOuterPivot.add(drop);
    }
    dropGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const sh = makeMesh(`abyssal_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.rOrbit * 0.82, (i % 2 === 0 ? 0.36 : -0.34) * L.rScale, Math.sin(ang) * L.rOrbit * 0.82);
        sh.rotation.set(0.38, ang, 0.26);
        sh.scale.set(0.75, 1.45, 0.75);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    if (hasTidalRings) {
        const jetTiltOffset = makeOffsetGroup(ringOuterPivot, 'orbital_jet_offset', { rot: [-0.42, 0.35, 0.28] });
        const slashGeo = makeSlashArcGeo(L.rOrbit * 0.84, L.rOrbit * 1.08, {
            arcDeg: 140, radialSeg: lodSeg(18, 10), ringSeg: 3, archY: L.rScale * 0.12
        });
        for (let j = 0; j < 2; j++) {
            const jet = makeMesh(`orbital_water_jet_${j + 1}`, slashGeo, matWaterRibbon, false);
            jet.rotation.y = j * Math.PI;
            jet.userData.allowFloat = true;
            jetTiltOffset.add(jet);
        }
        slashGeo.dispose();
    }

    if (hasAbyssalCrown) {
        const polarRingGeo = makeLatheProfile([
            [0, -L.rScale * 0.025],
            [L.rPolarRing * 0.72, -L.rScale * 0.025],
            [L.rPolarRing, -L.rScale * 0.015],
            [L.rPolarRing, L.rScale * 0.015],
            [L.rPolarRing * 0.72, L.rScale * 0.025],
            [0, L.rScale * 0.025]
        ], lodSeg(18, 10));
        for (const [idx, sgn] of [1, -1].entries()) {
            const pr = markNamedPart(makeMesh(idx === 0 ? 'polar_ring_top' : 'polar_ring_bot', polarRingGeo, matMetal));
            pr.position.set(0, sgn * L.rScale * 0.82, 0);
            pr.userData.allowFloat = true;
            floatPivot.add(pr);
        }
        polarRingGeo.dispose();

        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rScale * 0.072, 0)));
        for (let p = 0; p < 4; p++) {
            const ang = (p / 4) * Math.PI * 2;
            const prism = makeMesh(`crown_prism_${p + 1}`, prismGeo, matMetal);
            prism.position.set(Math.cos(ang) * L.rScale * 0.44, L.rScale * 0.76, Math.sin(ang) * L.rScale * 0.44);
            prism.rotation.set(0.18, ang, 0.12);
            prism.scale.set(0.65, 1.55, 0.65);
            prism.userData.allowFloat = true;
            ringOuterPivot.add(prism);
        }
        prismGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'], provides: 'vfx_status' });
    addAutoCollider(animGroup, { name: 'col_water_sphere', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
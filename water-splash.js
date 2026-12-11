// Asset: water_splash | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'water_splash',
    name: 'Stylized Water Splash',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'impact_burst', 'water_splash'],
    sceneTags: ['vfx', 'water', 'splash', 'liquid', 'ripple', 'impact', 'ocean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_azure', options: ['ocean_azure', 'tropical_teal', 'biolum_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        dropletCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasCrownColumn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ocean Impact Splash', values: { colorway: 'ocean_azure', accentColor: '', radius: 1.0, dropletCount: 8, hasCrownColumn: true, nightMode: false } },
        compact_min: { label: 'Compact Ripple Burst', values: { colorway: 'tropical_teal', accentColor: '', radius: 0.75, dropletCount: 4, hasCrownColumn: false, nightMode: false } },
        grand_max: { label: 'Grand Geyser Splash', values: { colorway: 'ocean_azure', accentColor: '', radius: 1.35, dropletCount: 12, hasCrownColumn: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'biolum_indigo', accentColor: '#00E5FF', radius: 1.05, dropletCount: 10, hasCrownColumn: true, nightMode: true } },
        alt_silhouette: { label: 'Lagoon Spray Ring', values: { colorway: 'tropical_teal', accentColor: '#7CF7E8', radius: 1.20, dropletCount: 10, hasCrownColumn: false, nightMode: false } }
    },
    relatedAssets: ['ocean_wave_crest', 'rain_storm_cloud', 'bubble_shield_orb', 'geyser_water_jet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeTaperedTube,
        makeSmoothBlob, makeLatheProfile, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_azure', 'tropical_teal', 'biolum_indigo'], 'ocean_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const dropletCount = clampInt(options.dropletCount, 4, 12, 8);
    const hasCrownColumn = options.hasCrownColumn !== undefined ? Boolean(options.hasCrownColumn) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, dropletCount, hasCrownColumn, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ocean_azure: {
            ramp: ['#FFFFFF', '#B8F2FF', '#1CA3EC', '#0B3D6B'],
            water: '#29A8E8', foam: '#EEF8FF', pool: '#12273B', glow: '#38D9FF'
        },
        tropical_teal: {
            ramp: ['#FFFFFF', '#C4FFF4', '#18C6B4', '#084C54'],
            water: '#1DC9B7', foam: '#F0FFFC', pool: '#103138', glow: '#5CF6E6'
        },
        biolum_indigo: {
            ramp: ['#FFFFFF', '#99F6FF', '#2C6BFF', '#141748'],
            water: '#2E6AF0', foam: '#DDEEFF', pool: '#101533', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.50,
        rOuter: radius * 0.96,
        columnH: radius * 1.18,
        coreY: radius * (hasCrownColumn ? 0.56 : 0.34),
        rCore: radius * 0.21,
        rDrop: radius * 0.068,
        rFoam: radius * 0.13
    });

    const texRipple = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texCrown = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texColumn = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_splash_backing', 'stone_mineral', {
        color: pal.pool, roughness: 0.88, metalness: 0.04
    });
    const matWater = makeMat('mat_water_body', 'primary_surface', {
        color: pal.water, roughness: 0.14, metalness: 0.12, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matFoam = makeMat('mat_foam_crest', 'secondary_trim', {
        color: pal.foam, roughness: 0.44, metalness: 0.02
    });
    const matRippleMask = makeMat('mat_ripple_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRipple, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCrownMask = makeMat('mat_crown_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCrown, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matColumnMask = makeMat('mat_column_mask', 'emissive_core', {
        color: '#FFFFFF', map: texColumn, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_splash_core_solid', 'emissive_core', {
        color: pal.foam, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_splash_halo_blend', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerMaterialEffect(matRippleMask, {
        flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 1.4, pulseAmpRange: [0.80, 1.25]
    });
    registerMaterialEffect(matCrownMask, {
        scrollUV: [0.25, -0.95], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matColumnMask, {
        scrollUV: [0.18, -1.55], pulseHz: 1.8, pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_splash_backing) matByName.mat_splash_backing.color.set(p.pool);
        if (matByName.mat_water_body) matByName.mat_water_body.color.set(p.water);
        if (matByName.mat_foam_crest) matByName.mat_foam_crest.color.set(p.foam);
        if (matByName.mat_splash_core_solid) matByName.mat_splash_core_solid.color.set(p.foam);
        if (matByName.mat_splash_halo_blend) matByName.mat_splash_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_water_body', 0.06, 0.38],
            ['mat_ripple_mask', 0.45, 1.35],
            ['mat_crown_mask', 0.42, 1.30],
            ['mat_column_mask', 0.48, 1.40],
            ['mat_splash_core_solid', 0.55, 1.55],
            ['mat_splash_halo_blend', 0.38, 1.20]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.04, 0], [L.rOuter * 1.02, 0.014],
        [L.rInner * 0.85, 0.018], [0, 0.012]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.022, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rippleDiscGeo = new THREE.RingGeometry(L.rInner * 0.45, L.rOuter, 28);
    rippleDiscGeo.rotateX(-Math.PI * 0.5);
    const rippleDisc = makeMesh('vfx_caustic_ripple_disc', rippleDiscGeo, matRippleMask, false);
    rippleDisc.userData.allowFloat = true;
    ringOuterPivot.add(rippleDisc);
    rippleDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rOuter * 0.94, 0.24 * L.rBase, {
            radialSeg: 16, ringSeg: 4, arcDeg: 108, startDeg: a * 120 + 8, waveCount: 4, waveAmp: 0.08 * L.rBase
        });
        const arcMesh = makeMesh(`vfx_outer_wave_arc_${a + 1}`, arcGeo, matCrownMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + 0.42;
        const dist = L.rInner * (0.86 + (f % 2) * 0.22);
        const blobGeo = makeSmoothBlob(L.rFoam * (0.85 + (f % 2) * 0.28), {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 101 + f * 17
        });
        const foam = makeMesh(`vfx_foam_collar_${f + 1}`, blobGeo, matFoam);
        foam.position.set(Math.cos(ang) * dist, 0.032 * L.rBase, Math.sin(ang) * dist);
        foam.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        ringOuterPivot.add(foam);
        blobGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.06, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.95 }
    }));

    for (let t = 0; t < 4; t++) {
        const ang = (t / 4) * Math.PI * 2 + 0.18;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const hScale = t % 2 === 0 ? 1.0 : 0.82;
        const pts = [
            [c * L.rInner * 0.34, 0.0, s * L.rInner * 0.34],
            [c * L.rInner * 0.72, 0.36 * L.rBase * hScale, s * L.rInner * 0.72],
            [c * L.rOuter * 0.82, 0.64 * L.rBase * hScale, s * L.rOuter * 0.82],
            [c * L.rOuter * 0.96, 0.50 * L.rBase * hScale, s * L.rOuter * 0.96]
        ];
        const tendrilGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            pts, [0.11 * L.rBase, 0.085 * L.rBase, 0.055 * L.rBase, 0.022 * L.rBase], 12, 8
        ));
        const tendril = makeMesh(`vfx_splash_tendril_${t + 1}`, tendrilGeo, matWater);
        tendril.userData.allowFloat = true;
        ringInnerPivot.add(tendril);
        tendrilGeo.dispose();
    }

    const dropGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rDrop], [L.rDrop * 0.85, -L.rDrop * 0.55], [L.rDrop, 0],
        [L.rDrop * 0.62, L.rDrop * 0.75], [L.rDrop * 0.18, L.rDrop * 1.45], [0, L.rDrop * 1.75]
    ], 12));
    for (let i = 0; i < dropletCount; i++) {
        const ang = (i / dropletCount) * Math.PI * 2 + (i % 2) * 0.16;
        const tier = i % 3;
        const rOrb = L.rBase * (0.58 + tier * 0.18);
        const yOrb = L.rBase * (0.48 + tier * 0.28 + (hasCrownColumn ? 0.14 : 0));
        const drop = makeMesh(`vfx_droplet_${i + 1}`, dropGeo, i % 3 === 0 ? matFoam : matWater);
        drop.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        drop.rotation.set(0.38 + (rand() - 0.5) * 0.16, -ang + Math.PI * 0.5, 0.28);
        drop.userData.allowFloat = true;
        ringOuterPivot.add(drop);
    }
    dropGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.05 }
    }));

    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.2, scaleY: 1.22, seed: 42 });
    const shellPair = makeVolumetricShellPair('vfx_splash_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const bubbleGeo = makeSmoothBlob(L.rDrop * 0.85, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, seed: 77 });
    for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * Math.PI * 2 + 0.5;
        const bubble = makeMesh(`vfx_foam_bubble_${b + 1}`, bubbleGeo, matFoam, false);
        bubble.position.set(Math.cos(ba) * L.rCore * 1.65, (b - 1) * 0.10 * L.rBase, Math.sin(ba) * L.rCore * 1.65);
        bubble.userData.allowFloat = true;
        floatPivot.add(bubble);
    }
    bubbleGeo.dispose();

    if (hasCrownColumn) {
        const columnGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.62 * L.rBase, L.columnH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 0.95, waistPinch: 0.78
        });
        const columnMesh = markNamedPart(makeMesh('vfx_water_column', columnGeo, matColumnMask, false));
        columnMesh.position.set(0, 0.04, 0);
        columnMesh.userData.allowFloat = true;
        ringInnerPivot.add(columnMesh);
        columnGeo.dispose();

        for (let p = 0; p < 3; p++) {
            const pa = (p / 3) * Math.PI * 2 + 0.65;
            const pc = Math.cos(pa);
            const ps = Math.sin(pa);
            const plumePts = [
                [pc * 0.16 * L.rBase, 0.16 * L.rBase, ps * 0.16 * L.rBase],
                [pc * 0.34 * L.rBase, 0.68 * L.rBase, ps * 0.34 * L.rBase],
                [pc * 0.58 * L.rBase, 1.06 * L.rBase, ps * 0.58 * L.rBase],
                [pc * 0.70 * L.rBase, 0.94 * L.rBase, ps * 0.70 * L.rBase]
            ];
            const plumeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                plumePts, [0.09 * L.rBase, 0.072 * L.rBase, 0.048 * L.rBase, 0.02 * L.rBase], 12, 8
            ));
            const plume = makeMesh(`vfx_crown_plume_${p + 1}`, plumeGeo, matWater);
            plume.userData.allowFloat = true;
            ringInnerPivot.add(plume);
            plumeGeo.dispose();
        }

        const crestGeo = makeSmoothBlob(L.rCore * 0.92, {
            wSeg: 12, hSeg: 8, amp: 0.18, freq: 2.8, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.25, seed: 99
        });
        const crestCap = makeMesh('vfx_crest_cap', crestGeo, matFoam);
        crestCap.position.set(0, L.columnH * 0.52, 0);
        crestCap.userData.allowFloat = true;
        floatPivot.add(crestCap);
        crestGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_water_splash', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: rain_sheet | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (weather_sky) | Rig: rotary_mechanism | Zero-Flicker MASK + Volumetric Hybrid

export const meta = {
    id: 'rain_sheet',
    name: 'Stylized Rain Sheet',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'rain_curtain', 'puddle_ripples', 'night_storm'],
    sceneTags: ['vfx', 'weather', 'rain', 'storm', 'cloud', 'sky', 'water', 'curtain'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monsoon_slate', options: ['monsoon_slate', 'sunshower_cyan', 'acid_tempest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        sheetLayers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasStormCloud: { type: 'boolean', group: 'structure', default: true },
        windSlant: { type: 'number', group: 'proportion', default: 12, min: 0, max: 24, step: 6 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Monsoon Rain Curtain', values: { colorway: 'monsoon_slate', accentColor: '', scale: 1.0, sheetLayers: 3, hasStormCloud: true, windSlant: 12, nightMode: false } },
        compact_min: { label: 'Light Sunshower Sheet', values: { colorway: 'sunshower_cyan', accentColor: '', scale: 0.75, sheetLayers: 2, hasStormCloud: false, windSlant: 0, nightMode: false } },
        grand_max: { label: 'Grand Typhoon Squall', values: { colorway: 'monsoon_slate', accentColor: '#7CE8FF', scale: 1.35, sheetLayers: 4, hasStormCloud: true, windSlant: 18, nightMode: false } },
        night_or_state: { label: 'Night Tempest Surge', values: { colorway: 'acid_tempest', accentColor: '#00E5FF', scale: 1.05, sheetLayers: 3, hasStormCloud: true, windSlant: 12, nightMode: true } },
        alt_silhouette: { label: 'Gale Crosswind Rain', values: { colorway: 'sunshower_cyan', accentColor: '#FFE066', scale: 1.15, sheetLayers: 4, hasStormCloud: false, windSlant: 24, nightMode: false } }
    },
    relatedAssets: ['storm_anvil_cloud', 'puddle_ripple_decal', 'lightning_strike_column', 'wind_gust_ribbon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob,
        makeShockwaveRingGeo, makeLightningBoltGeo, makeVolumetricShellPair,
        makeVfxAlphaGradient, makeVfxFlipbookTexture,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monsoon_slate', 'sunshower_cyan', 'acid_tempest'], 'monsoon_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const sheetLayers = clampInt(options.sheetLayers, 2, 4, 3);
    const hasStormCloud = options.hasStormCloud !== undefined ? Boolean(options.hasStormCloud) : true;
    const windSlant = clamp(options.windSlant, 0, 24, 12);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, sheetLayers, hasStormCloud, windSlant, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        monsoon_slate: {
            rainRamp: ['#FFFFFF', '#BCEBFF', '#4B9CD3', '#1E3A5F'],
            rippleRamp: ['#FFFFFF', '#A8E6FF', '#3F86B8', '#152A45'],
            boltRamp: ['#FFFFFF', '#D8F8FF', '#45C4FF', '#1E3C7A'],
            cloudTop: '#6C7A8C',
            cloudBelly: '#384352',
            puddle: '#192433',
            puddleRim: '#2B3A4D',
            dropColor: '#B8ECFF',
            glow: '#5FD4FF',
            boltGlow: '#9EEFFF'
        },
        sunshower_cyan: {
            rainRamp: ['#FFFFFF', '#D9FAFF', '#68C8F2', '#266B99'],
            rippleRamp: ['#FFFFFF', '#CCF6FF', '#58B6E8', '#1E5278'],
            boltRamp: ['#FFFFFF', '#FFF4B8', '#FFBE42', '#7A4910'],
            cloudTop: '#DCE7F2',
            cloudBelly: '#8FA3B8',
            puddle: '#1E3447',
            puddleRim: '#37536B',
            dropColor: '#D6F7FF',
            glow: '#7CE4FF',
            boltGlow: '#FFE066'
        },
        acid_tempest: {
            rainRamp: ['#FFFFFF', '#B8FFEA', '#2EC49E', '#114A47'],
            rippleRamp: ['#FFFFFF', '#9EFFE0', '#25A888', '#0D3836'],
            boltRamp: ['#FFFFFF', '#C4FFF9', '#00E5FF', '#0C3F5E'],
            cloudTop: '#4A5E5E',
            cloudBelly: '#263336',
            puddle: '#122426',
            puddleRim: '#233B3D',
            dropColor: '#A8FFE6',
            glow: '#38F2C0',
            boltGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.monsoon_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const boltHex = resolveHex(accentColor, pal.boltGlow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        sheetW: 1.56 * S,
        sheetH: 1.72 * S,
        sheetDepthSpan: 0.44 * S,
        sheetCenterY: 0.96 * S,
        cloudY: 1.92 * S,
        rPuddle: 0.96 * S,
        rSplashInner: 0.42 * S,
        rSplashOuter: 0.86 * S,
        rDrop: 0.026 * S,
        rCloudMain: 0.46 * S,
        windSlantRad: (windSlant * Math.PI) / 180
    });

    const texRainCurtain = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'repeat', steps: 4, seed: 19, colorRamp: pal.rainRamp
    });
    const texSplashMist = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, seed: 37, colorRamp: pal.rippleRamp
    });
    const texRippleFlip = makeVfxFlipbookTexture('shockwave_pulse', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, seed: 53, colorRamp: pal.rippleRamp
    });
    const texBolt = makeVfxAlphaGradient('vertical_fade', {
        size: 128, wrap: 'clamp', steps: 4, seed: 71, colorRamp: pal.boltRamp
    });

    const matPuddle = makeMat('mat_rain_puddle', 'stone_mineral', {
        color: pal.puddle, roughness: 0.14, metalness: 0.14,
        aoAxis: 'radial_y', aoBottom: 0.72, aoTop: 1.0
    });
    const matPuddleRim = makeMat('mat_rain_puddle_rim', 'stone_mineral', {
        color: pal.puddleRim, roughness: 0.86, metalness: 0.04,
        aoAxis: 'radial_y', aoBottom: 0.70, aoTop: 1.0
    });
    const matCloudTop = makeMat('mat_cloud_top', 'primary_surface', {
        color: pal.cloudTop, roughness: 0.90, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.56, aoTop: 1.05
    });
    const matCloudBelly = makeMat('mat_cloud_belly', 'secondary_trim', {
        color: pal.cloudBelly, roughness: 0.92, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.48, aoTop: 0.96
    });
    const matDropGloss = makeMat('mat_rain_drop', 'glass_clear', {
        color: pal.dropColor, roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matRainMask = makeMat('mat_rain_sheet_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRainCurtain, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matSplashMask = makeMat('mat_rain_splash_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSplashMist, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matRippleFlip = makeMat('mat_rain_ripple_flip', 'emissive_core', {
        color: '#FFFFFF', map: texRippleFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matBoltSolid = makeMat('mat_storm_bolt', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, roughness: 0.12, metalness: 0.0,
        emissive: boltHex, emissiveIntensity: nightMode ? 1.95 : 1.05,
        dayEmissive: boltHex, dayEmissiveIntensity: 1.05,
        nightEmissive: boltHex, nightEmissiveIntensity: 1.95, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_storm_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.04,
        emissive: boltHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: boltHex, dayEmissiveIntensity: 0.85,
        nightEmissive: boltHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_storm_halo_blend', 'emissive_core', {
        color: boltHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: boltHex, emissiveIntensity: nightMode ? 1.25 : 0.50,
        dayEmissive: boltHex, dayEmissiveIntensity: 0.50,
        nightEmissive: boltHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matRainMask, {
        scrollUV: [0, -2.6],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.82, 1.18]
    });
    registerMaterialEffect(matSplashMask, {
        scrollUV: [0.35, -1.4],
        pulseHz: 1.9,
        pulseAmpRange: [0.75, 1.28]
    });
    registerMaterialEffect(matRippleFlip, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 14
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monsoon_slate;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.boltGlow);
        if (matByName.mat_rain_puddle) matByName.mat_rain_puddle.color.set(p.puddle);
        if (matByName.mat_rain_puddle_rim) matByName.mat_rain_puddle_rim.color.set(p.puddleRim);
        if (matByName.mat_cloud_top) matByName.mat_cloud_top.color.set(p.cloudTop);
        if (matByName.mat_cloud_belly) matByName.mat_cloud_belly.color.set(p.cloudBelly);
        if (matByName.mat_rain_drop) {
            matByName.mat_rain_drop.color.set(p.dropColor);
            setDayEmissive(matByName.mat_rain_drop, g, 0.12);
            setNightEmissive(matByName.mat_rain_drop, g, 0.42);
        }
        for (const [mName, hex, dInt, nInt] of [
            ['mat_rain_sheet_mask', g, 0.45, 1.15],
            ['mat_rain_splash_mask', g, 0.55, 1.25],
            ['mat_rain_ripple_flip', g, 0.60, 1.30],
            ['mat_storm_bolt', b, 1.05, 1.95],
            ['mat_storm_core_solid', b, 0.85, 1.75],
            ['mat_storm_halo_blend', b, 0.50, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], hex, dInt);
                setNightEmissive(matByName[mName], hex, nInt);
            }
        }
    });

    // Ground dark-backing wet puddle + subtle matte bank rim (ensures daylight/snow readability)
    const rimGeo = makeLatheProfile([
        [0, 0],
        [L.rPuddle * 1.06, 0],
        [L.rPuddle * 1.08, 0.012 * S],
        [L.rPuddle * 0.94, 0.016 * S],
        [L.rPuddle * 0.86, 0.008 * S],
        [0, 0.008 * S]
    ], 28);
    const puddleRim = markNamedPart(makeMesh('rain_puddle_rim', rimGeo, matPuddleRim));
    animGroup.add(puddleRim);
    rimGeo.dispose();

    const puddleGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rPuddle * 0.90, 0.004 * S],
        [L.rPuddle * 0.92, 0.018 * S],
        [L.rPuddle * 0.84, 0.022 * S],
        [0, 0.022 * S]
    ], 28);
    const puddleBacking = markNamedPart(makeMesh('rain_puddle_backing', puddleGeo, matPuddle));
    animGroup.add(puddleBacking);
    puddleGeo.dispose();

    // Outer ground ripple & splash crown spinner
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rippleDiscGeo = new THREE.RingGeometry(L.rSplashInner * 0.32, L.rSplashOuter * 0.96, 28);
    rippleDiscGeo.rotateX(-Math.PI * 0.5);
    const rippleDisc = markNamedPart(makeMesh('rain_puddle_ripple_disc', rippleDiscGeo, matRippleFlip, false));
    rippleDisc.userData.allowFloat = true;
    ringOuterPivot.add(rippleDisc);
    rippleDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rSplashOuter * 0.70, L.rSplashOuter * 1.02, 0.14 * S, {
            arcDeg: 102, startDeg: a * 120 + 10, waveCount: 4, waveAmp: 0.045 * S
        });
        const arcMesh = makeMesh(`rain_splash_arc_${a + 1}`, arcGeo, matSplashMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // Counter-rotating inner splash mist + sculpted bouncing droplets
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.048 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    for (let i = 0; i < 2; i++) {
        const mistGeo = makeShockwaveRingGeo(L.rSplashInner * 0.55, L.rSplashInner * 1.12, 0.18 * S, {
            arcDeg: 125, startDeg: i * 180 + 25, waveCount: 3, waveAmp: 0.05 * S
        });
        const mistMesh = makeMesh(`rain_inner_mist_arc_${i + 1}`, mistGeo, matSplashMask, false);
        mistMesh.userData.allowFloat = true;
        ringInnerPivot.add(mistMesh);
        mistGeo.dispose();
    }

    const dropGeo = makeLatheProfile([
        [0, -L.rDrop * 1.1],
        [L.rDrop * 0.72, -L.rDrop * 0.85],
        [L.rDrop * 0.95, -L.rDrop * 0.25],
        [L.rDrop * 0.66, L.rDrop * 0.65],
        [L.rDrop * 0.24, L.rDrop * 1.75],
        [0, L.rDrop * 2.45]
    ], 10);

    const splashDropCount = sheetLayers + 2;
    for (let d = 0; d < splashDropCount; d++) {
        const ang = (d / splashDropCount) * Math.PI * 2 + 0.28;
        const rad = L.rSplashInner * (0.72 + (d % 3) * 0.34);
        const sp = makeMesh(`rain_splash_drop_${d + 1}`, dropGeo, matDropGloss, false);
        sp.position.set(Math.cos(ang) * rad, (0.08 + (d % 2) * 0.09) * S, Math.sin(ang) * rad);
        sp.scale.setScalar(0.85 + (d % 3) * 0.18);
        sp.rotation.set(Math.sin(ang) * 0.35, 0, -Math.cos(ang) * 0.35);
        sp.userData.allowFloat = true;
        ringInnerPivot.add(sp);
    }

    // Wind-slanted layered 3D rain curtain sheets + 3D volumetric raindrops
    const rainCurtainPivot = markNamedPart(mountPivotAtLocal('rain_curtain_pivot', animGroup, [0, L.sheetCenterY, 0], {
        role: 'vfx_sway', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 18] },
        idleMotion: { swayAmpDeg: 4, swayHz: 0.55 }
    }));
    const rainCurtainOffset = makeOffsetGroup(rainCurtainPivot, 'rain_curtain_offset', { rot: [0, 0, -L.windSlantRad] });

    for (let layer = 0; layer < sheetLayers; layer++) {
        const u = sheetLayers === 1 ? 0 : (layer / (sheetLayers - 1)) - 0.5;
        const layerW = L.sheetW * (1.0 - Math.abs(u) * 0.18);
        const layerH = L.sheetH * (0.94 + (layer % 2) * 0.08);
        const curv = (layer % 2 === 0 ? 0.55 : -0.48) / S;
        const sheetGeo = makeSubdividedSheet(layerW, layerH, 0.008 * S, {
            segX: 10,
            segY: 8,
            topWidthRatio: 0.88,
            bottomWidthRatio: 1.06,
            wrapCurvX: curv,
            pleatAmp: 0.032 * S,
            pleatCount: 3 + (layer % 2),
            centered: true
        });
        const sheetMesh = markNamedPart(makeMesh(`rain_sheet_layer_${layer + 1}`, sheetGeo, matRainMask, false));
        sheetMesh.position.set(
            (layer % 2 === 0 ? 0.05 : -0.05) * S,
            (layer % 2 === 0 ? 0.03 : -0.03) * S,
            u * L.sheetDepthSpan
        );
        sheetMesh.rotation.y = u * 0.24;
        sheetMesh.userData.allowFloat = true;
        rainCurtainOffset.add(sheetMesh);
        sheetGeo.dispose();
    }

    const aerialDropCount = 6 + sheetLayers * 2;
    for (let k = 0; k < aerialDropCount; k++) {
        const frac = (k + 0.5) / aerialDropCount;
        const dx = (frac - 0.5) * L.sheetW * 0.92 + (rand() - 0.5) * 0.10 * S;
        const dy = ((k % 4) / 3 - 0.5) * L.sheetH * 0.78 + (rand() - 0.5) * 0.08 * S;
        const dz = (((k * 7) % 5) / 4 - 0.5) * L.sheetDepthSpan * 1.15;
        const dropMesh = makeMesh(`rain_teardrop_${k + 1}`, dropGeo, matDropGloss, false);
        dropMesh.position.set(dx, dy, dz);
        dropMesh.scale.set(0.85, 1.35 + (k % 3) * 0.25, 0.85);
        dropMesh.userData.allowFloat = true;
        rainCurtainOffset.add(dropMesh);
    }
    dropGeo.dispose();

    // Upper bobbing storm cloud canopy + lightning OR airy sunshower mist crown
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.cloudY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.65 }
    }));

    if (hasStormCloud) {
        const cloudLobes = [
            { name: 'storm_cloud_anvil_core', pos: [0.02 * S, 0.10 * S, 0.0], r: L.rCloudMain, sx: 1.55, sy: 0.72, sz: 0.95, mat: matCloudTop, seed: 11 },
            { name: 'storm_cloud_crown_l', pos: [0.46 * S, 0.16 * S, 0.06 * S], r: L.rCloudMain * 0.78, sx: 1.25, sy: 0.82, sz: 0.92, mat: matCloudTop, seed: 23 },
            { name: 'storm_cloud_crown_r', pos: [-0.48 * S, 0.08 * S, -0.05 * S], r: L.rCloudMain * 0.72, sx: 1.30, sy: 0.74, sz: 0.88, mat: matCloudTop, seed: 31 },
            { name: 'storm_cloud_peak_top', pos: [0.16 * S, 0.30 * S, -0.04 * S], r: L.rCloudMain * 0.64, sx: 1.15, sy: 0.86, sz: 0.85, mat: matCloudTop, seed: 47 },
            { name: 'storm_cloud_belly_l', pos: [0.34 * S, -0.06 * S, 0.10 * S], r: L.rCloudMain * 0.62, sx: 1.45, sy: 0.56, sz: 0.92, mat: matCloudBelly, seed: 59 },
            { name: 'storm_cloud_belly_r', pos: [-0.30 * S, -0.08 * S, -0.08 * S], r: L.rCloudMain * 0.60, sx: 1.48, sy: 0.54, sz: 0.90, mat: matCloudBelly, seed: 67 }
        ];
        for (const lobe of cloudLobes) {
            const cGeo = makeSmoothBlob(lobe.r, {
                wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.3,
                scaleX: lobe.sx, scaleY: lobe.sy, scaleZ: lobe.sz, seed: lobe.seed
            });
            const cMesh = markNamedPart(makeMesh(lobe.name, cGeo, lobe.mat));
            cMesh.position.set(lobe.pos[0], lobe.pos[1], lobe.pos[2]);
            cMesh.userData.allowFloat = true;
            floatPivot.add(cMesh);
            cGeo.dispose();
        }

        const coreGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.4, scaleY: 0.75, scaleZ: 0.9, seed: 83 });
        const stormCorePair = makeVolumetricShellPair('storm_lightning_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.68 });
        stormCorePair.group.position.set(0.06 * S, -0.04 * S, 0.04 * S);
        stormCorePair.coreMesh.userData.allowFloat = true;
        stormCorePair.haloMesh.userData.allowFloat = true;
        floatPivot.add(stormCorePair.group);
        coreGeo.dispose();

        const boltSpecs = [
            { name: 'storm_lightning_bolt_1', a: [0.12 * S, -0.08 * S, 0.06 * S], b: [0.34 * S, -0.96 * S, 0.14 * S], seed: 101 },
            { name: 'storm_lightning_bolt_2', a: [-0.22 * S, -0.10 * S, -0.04 * S], b: [-0.42 * S, -0.84 * S, -0.10 * S], seed: 211 }
        ];
        for (const bSpec of boltSpecs) {
            const boltGeo = makeLightningBoltGeo(bSpec.a, bSpec.b, {
                segments: 8, jaggedness: 0.11 * S, radius: 0.022 * S, branches: 2, seed: bSpec.seed
            });
            const boltMesh = markNamedPart(makeMesh(bSpec.name, boltGeo, matBoltSolid, false));
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    } else {
        const wispOffsets = [
            [0.0, 0.0, 0.0, 1.35],
            [0.42 * S, -0.05 * S, 0.08 * S, 0.95],
            [-0.40 * S, -0.04 * S, -0.07 * S, 0.90]
        ];
        for (let w = 0; w < wispOffsets.length; w++) {
            const [wx, wy, wz, sc] = wispOffsets[w];
            const wGeo = makeSmoothBlob(0.18 * S * sc, {
                wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.2, scaleX: 1.65, scaleY: 0.42, scaleZ: 0.78, seed: 91 + w * 13
            });
            const wMesh = makeMesh(`rain_upper_mist_${w + 1}`, wGeo, matCloudTop, false);
            wMesh.position.set(wx, wy, wz);
            wMesh.userData.allowFloat = true;
            floatPivot.add(wMesh);
            wGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.sheetCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rain_sheet_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
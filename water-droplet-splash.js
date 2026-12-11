// Asset: water_droplet_splash | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker MASK + Single-Shell BLEND

export const meta = {
    id: 'water_droplet_splash',
    name: 'Water Droplet Splash',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'impact_splash', 'rotary_ripple', 'night_bioluminescence'],
    sceneTags: ['vfx', 'water', 'splash', 'droplet', 'ripple', 'hydro', 'impact'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crystal_aqua', options: ['crystal_aqua', 'tropical_teal', 'biolum_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        dropletCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasCrownJet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crystal Aqua Splash', values: { colorway: 'crystal_aqua', accentColor: '', radius: 1.0, dropletCount: 8, hasCrownJet: true, nightMode: false } },
        compact_min: { label: 'Compact Ripple Drop', values: { colorway: 'tropical_teal', accentColor: '', radius: 0.75, dropletCount: 4, hasCrownJet: false, nightMode: false } },
        grand_max: { label: 'Grand Biolum Surge', values: { colorway: 'biolum_indigo', accentColor: '', radius: 1.35, dropletCount: 12, hasCrownJet: true, nightMode: false } },
        night_or_state: { label: 'Night Bioluminescence', values: { colorway: 'biolum_indigo', accentColor: '#00E5FF', radius: 1.05, dropletCount: 8, hasCrownJet: true, nightMode: true } },
        alt_silhouette: { label: 'Tropical Spray Ring', values: { colorway: 'tropical_teal', accentColor: '#38F2D6', radius: 1.20, dropletCount: 10, hasCrownJet: false, nightMode: false } }
    },
    relatedAssets: ['water_ripple_ring', 'rain_cloud_burst', 'healing_water_orb', 'ocean_wave_crest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crystal_aqua', 'tropical_teal', 'biolum_indigo'], 'crystal_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const dropletCount = clampInt(options.dropletCount, 4, 12, 8);
    const hasCrownJet = options.hasCrownJet !== undefined ? Boolean(options.hasCrownJet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, dropletCount, hasCrownJet, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crystal_aqua: {
            ramp: ['#FFFFFF', '#B8F3FF', '#28A8F5', '#0B3E78'],
            water: '#2E9CE6',
            foam: '#EBF9FF',
            backing: '#132436',
            glow: '#4CE8FF'
        },
        tropical_teal: {
            ramp: ['#FFFFFF', '#B6FFEE', '#14C9B8', '#084B59'],
            water: '#18B5A8',
            foam: '#E6FFF9',
            backing: '#102A30',
            glow: '#38F2D6'
        },
        biolum_indigo: {
            ramp: ['#FFFFFF', '#99F6FF', '#2D6BFF', '#140E4A'],
            water: '#2B5AD6',
            foam: '#DFF4FF',
            backing: '#121833',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crystal_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.96,
        rMid: radius * 0.62,
        rInner: radius * 0.34,
        rJet: radius * 0.16,
        jetH: radius * 0.78,
        crownH: radius * 0.56,
        heroDropY: hasCrownJet ? radius * 1.12 : radius * 0.64,
        rHeroDrop: radius * 0.15,
        dropletCount,
        hasCrownJet
    });

    const texRipple = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texSpray = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texMist = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_splash_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04
    });
    const matWater = makeMat('mat_water_body', 'primary_surface', {
        color: pal.water, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matFoam = makeMat('mat_foam_cap', 'secondary_trim', {
        color: pal.foam, roughness: 0.46, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.84, aoTop: 1.0
    });
    const matRippleMask = makeMat('mat_vfx_ripple_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRipple, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSprayMask = makeMat('mat_vfx_spray_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSpray, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMistMask = makeMat('mat_vfx_mist_mask', 'emissive_core', {
        color: '#FFFFFF', map: texMist, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#F2FCFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.4;
    registerMaterialEffect(matSprayMask, { scrollUV: [0.28, -0.95], pulseHz: fxPulseHz, pulseAmpRange: [0.78, 1.25] });
    registerMaterialEffect(matMistMask, { scrollUV: [0, -1.35], pulseHz: fxPulseHz * 1.15, pulseAmpRange: [0.72, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crystal_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_splash_backing) matByName.mat_splash_backing.color.set(p.backing);
        if (matByName.mat_water_body) {
            matByName.mat_water_body.color.set(p.water);
            setDayEmissive(matByName.mat_water_body, g, 0.0);
            setNightEmissive(matByName.mat_water_body, g, 0.45);
        }
        if (matByName.mat_foam_cap) matByName.mat_foam_cap.color.set(p.foam);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_ripple_mask', 0.55, 1.50],
            ['mat_vfx_spray_mask', 0.48, 1.45],
            ['mat_vfx_mist_mask', 0.42, 1.40],
            ['mat_vfx_core_solid', 0.65, 1.75],
            ['mat_vfx_halo_blend', 0.38, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.03, 0],
        [L.rOuter * 1.01, 0.014],
        [L.rMid * 0.75, 0.016],
        [0, 0.012]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0, 0.010],
        [L.rMid * 0.96, 0.010],
        [L.rMid * 0.94, 0.032],
        [L.rMid * 0.78, 0.056],
        [L.rMid * 0.62, 0.036],
        [L.rInner * 0.95, 0.048],
        [L.rInner * 0.55, 0.032],
        [0, 0.038]
    ], 28);
    const poolMesh = markNamedPart(makeMesh('water_pool_meniscus', poolGeo, matWater));
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const spinOuterRpm = roleProfile.idleMotion ? Math.max(12, roleProfile.idleMotion.spinRpm) : 16;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinOuterRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRippleGeo = new THREE.RingGeometry(L.rMid * 0.88, L.rOuter, 32);
    outerRippleGeo.rotateX(-Math.PI * 0.5);
    const outerRipple = makeMesh('vfx_outer_ripple_disc', outerRippleGeo, matRippleMask, false);
    outerRipple.position.set(0, 0.008, 0);
    outerRipple.userData.allowFloat = true;
    ringOuterPivot.add(outerRipple);
    outerRippleGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rMid * 0.86, L.rOuter * 0.95, 0.14 * L.R, {
            arcDeg: 102, startDeg: a * 120, waveCount: 4, waveAmp: 0.032 * L.R
        });
        const arcMesh = makeMesh(`vfx_ripple_arc_${a + 1}`, arcGeo, matSprayMask, false);
        arcMesh.position.set(0, 0.012, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const foamBeadCount = 6;
    for (let f = 0; f < foamBeadCount; f++) {
        const ang = (f / foamBeadCount) * Math.PI * 2 + 0.25;
        const rPos = L.rMid * (0.76 + (f % 2) * 0.08);
        const beadGeo = makeSmoothBlob(0.052 * L.R, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2,
            scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: f + 11
        });
        const bead = makeMesh(`water_foam_bead_${f + 1}`, beadGeo, matFoam);
        bead.position.set(Math.cos(ang) * rPos, 0.034 * L.R, Math.sin(ang) * rPos);
        bead.rotation.set((rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.12);
        ringOuterPivot.add(bead);
        beadGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.036, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -spinOuterRpm * 1.4, spinAxis: 'y', bobAmpMeters: 0.028, bobHz: 0.95 }
    }));

    const teardropGeo = makeLatheProfile([
        [0, -0.075 * L.R],
        [0.034 * L.R, -0.068 * L.R],
        [0.054 * L.R, -0.036 * L.R],
        [0.048 * L.R, 0.008 * L.R],
        [0.026 * L.R, 0.054 * L.R],
        [0.009 * L.R, 0.092 * L.R],
        [0, 0.106 * L.R]
    ], 14);

    for (let i = 0; i < L.dropletCount; i++) {
        const ang = (i / L.dropletCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const isTall = i % 2 === 0;
        const hPeak = L.crownH * (isTall ? 0.96 : 0.72);
        const rBase = L.rInner * (isTall ? 0.96 : 1.08);
        const rMidSpan = L.rMid * (isTall ? 0.76 : 0.86);
        const rTip = L.rMid * (isTall ? 1.02 : 1.12);

        const pts = [
            [cosA * rBase, -0.012, sinA * rBase],
            [cosA * (rBase * 0.45 + rMidSpan * 0.55), hPeak * 0.52, sinA * (rBase * 0.45 + rMidSpan * 0.55)],
            [cosA * rMidSpan, hPeak * 0.88, sinA * rMidSpan],
            [cosA * rTip, hPeak, sinA * rTip]
        ];
        const radii = [0.068 * L.R, 0.052 * L.R, 0.032 * L.R, 0.012 * L.R];
        const tendrilGeo = makeTaperedTube(pts, radii, 10, 8, { capEnds: true });
        const tendril = makeMesh(`water_crown_tendril_${i + 1}`, tendrilGeo, matWater);
        ringInnerPivot.add(tendril);
        tendrilGeo.dispose();

        const dropMat = i % 3 === 0 ? matFoam : matWater;
        const drop = makeMesh(`water_air_droplet_${i + 1}`, teardropGeo, dropMat);
        const rDropPos = rTip + (isTall ? 0.14 : 0.10) * L.R;
        const yDropPos = hPeak + (isTall ? 0.18 : 0.11) * L.R;
        drop.position.set(cosA * rDropPos, yDropPos, sinA * rDropPos);
        const dScale = isTall ? 1.05 : 0.78;
        drop.scale.set(dScale, dScale * 1.15, dScale);
        drop.rotation.set(sinA * 0.62, -ang, -cosA * 0.62);
        drop.userData.allowFloat = true;
        ringInnerPivot.add(drop);
    }
    teardropGeo.dispose();

    if (L.hasCrownJet) {
        const jetGeo = makeLatheProfile([
            [0, -0.012],
            [L.rJet * 1.65, -0.012],
            [L.rJet * 1.18, L.jetH * 0.14],
            [L.rJet * 0.78, L.jetH * 0.36],
            [L.rJet * 0.64, L.jetH * 0.62],
            [L.rJet * 0.86, L.jetH * 0.82],
            [L.rJet * 0.56, L.jetH * 0.94],
            [0, L.jetH]
        ], 20);
        const jetMesh = markNamedPart(makeMesh('water_rebound_jet', jetGeo, matWater));
        ringInnerPivot.add(jetMesh);
        jetGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0.010],
            [L.rJet * 1.88, 0.010],
            [L.rJet * 1.72, 0.058 * L.R],
            [L.rJet * 1.32, 0.088 * L.R],
            [L.rJet * 0.95, 0.052 * L.R],
            [0, 0.044 * L.R]
        ], 20);
        const collarMesh = markNamedPart(makeMesh('water_jet_collar', collarGeo, matFoam));
        ringInnerPivot.add(collarMesh);
        collarGeo.dispose();

        const mistGeo = makeErodedVortexGeo(0.24 * L.R, 0.68 * L.R, L.jetH * 0.86, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.76
        });
        const mistMesh = markNamedPart(makeMesh('vfx_spray_funnel', mistGeo, matMistMask, false));
        mistMesh.position.set(0, 0.04 * L.R, 0);
        mistMesh.userData.allowFloat = true;
        ringInnerPivot.add(mistMesh);
        mistGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.heroDropY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.05 }
    }));

    const heroDropGeo = makeLatheProfile([
        [0, -L.rHeroDrop * 1.15],
        [L.rHeroDrop * 0.68, -L.rHeroDrop * 1.02],
        [L.rHeroDrop * 1.04, -L.rHeroDrop * 0.48],
        [L.rHeroDrop * 0.96, L.rHeroDrop * 0.14],
        [L.rHeroDrop * 0.54, L.rHeroDrop * 0.82],
        [L.rHeroDrop * 0.18, L.rHeroDrop * 1.36],
        [0, L.rHeroDrop * 1.54]
    ], 18);
    const heroPair = makeVolumetricShellPair('vfx_hero_droplet', heroDropGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    heroPair.coreMesh.userData.allowFloat = true;
    heroPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(heroPair.group);
    heroDropGeo.dispose();

    const pearlGeo = makeSmoothBlob(0.042 * L.R, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.0, seed: 7 });
    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + 0.5;
        const pearl = makeMesh(`water_apex_pearl_${p + 1}`, pearlGeo, p === 0 ? matCoreSolid : matFoam, false);
        pearl.position.set(
            Math.cos(pa) * L.rHeroDrop * 1.85,
            (p % 2 === 0 ? 0.12 : -0.10) * L.R,
            Math.sin(pa) * L.rHeroDrop * 1.85
        );
        pearl.userData.allowFloat = true;
        floatPivot.add(pearl);
    }
    pearlGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.heroDropY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_splash_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
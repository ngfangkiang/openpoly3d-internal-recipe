// Asset: volumetric_supercell_lightning_vortex | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker Cel-MASK + Single-Shell Volumetric Hybrid

export const meta = {
    id: 'volumetric_supercell_lightning_vortex',
    name: 'Volumetric Supercell Lightning Vortex',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['weather_vfx', 'rotary_vortex', 'lightning_hazard', 'night_beacon'],
    sceneTags: ['vfx', 'weather', 'storm', 'supercell', 'lightning', 'vortex', 'tornado', 'cloud'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mesocyclone_cyan', options: ['mesocyclone_cyan', 'tempest_violet', 'solar_squall'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vortexScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        boltCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasAnvilCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mesocyclone Supercell',
            values: { colorway: 'mesocyclone_cyan', accentColor: '', vortexScale: 1.0, boltCount: 4, hasAnvilCrown: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Funnel Squall',
            values: { colorway: 'tempest_violet', accentColor: '', vortexScale: 0.75, boltCount: 2, hasAnvilCrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand F5 Supercell',
            values: { colorway: 'mesocyclone_cyan', accentColor: '#00E5FF', vortexScale: 1.35, boltCount: 6, hasAnvilCrown: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Tempest Surge',
            values: { colorway: 'tempest_violet', accentColor: '#B388FF', vortexScale: 1.05, boltCount: 5, hasAnvilCrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Dust Twister',
            values: { colorway: 'solar_squall', accentColor: '#FF9E2C', vortexScale: 1.2, boltCount: 3, hasAnvilCrown: false, nightMode: false }
        }
    },
    relatedAssets: [
        'cumulonimbus_rain_squall',
        'aurora_borealis_ribbon',
        'arcane_lightning_pillar',
        'sandstorm_dust_devil'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeVfxAlphaGradient, makeVfxFlipbookTexture,
        makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mesocyclone_cyan', 'tempest_violet', 'solar_squall'], 'mesocyclone_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vortexScale = clamp(options.vortexScale, 0.75, 1.35, 1.0);
    const boltCount = clampInt(options.boltCount, 2, 6, 4);
    const hasAnvilCrown = options.hasAnvilCrown !== undefined ? Boolean(options.hasAnvilCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, vortexScale, boltCount, hasAnvilCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        mesocyclone_cyan: {
            ramp: ['#FFFFFF', '#A8F6FF', '#1C8CFF', '#182442'],
            glow: '#00E5FF',
            cloudTop: '#6C7D94',
            cloudWall: '#354154',
            debris: '#3C434F',
            metal: '#8D9BAE'
        },
        tempest_violet: {
            ramp: ['#FFFFFF', '#E2C4FF', '#8A3FFC', '#241242'],
            glow: '#B388FF',
            cloudTop: '#6D6885',
            cloudWall: '#35304A',
            debris: '#3D384A',
            metal: '#9B95B2'
        },
        solar_squall: {
            ramp: ['#FFFFFF', '#FFE89E', '#FF8A1F', '#4A1E0A'],
            glow: '#FF9E2C',
            cloudTop: '#8C7A6B',
            cloudWall: '#4A3E35',
            debris: '#52453B',
            metal: '#B59B78'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.mesocyclone_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: vortexScale,
        rGround: 0.94 * vortexScale,
        rFunnelBot: 0.24 * vortexScale,
        rFunnelTop: 0.76 * vortexScale,
        vortexH: 1.78 * vortexScale,
        coreY: 0.94 * vortexScale,
        anvilY: 1.82 * vortexScale,
        rAnvil: 1.06 * vortexScale,
        rCore: 0.20 * vortexScale,
        debrisCount: boltCount + 2
    });

    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArcFlipbook = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_storm_backing', 'stone_mineral', {
        color: '#181E28', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDebris = makeMat('mat_storm_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.88, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matStormMetal = makeMat('mat_storm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.82
    });
    const matCloudTop = makeMat('mat_supercell_cloud_top', 'primary_surface', {
        color: pal.cloudTop, roughness: 0.86, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.52, aoTop: 1.06
    });
    const matCloudWall = makeMat('mat_supercell_cloud_wall', 'secondary_trim', {
        color: pal.cloudWall, roughness: 0.88, metalness: 0.03,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.44, aoTop: 0.96
    });
    const matVortexMask = makeMat('mat_vortex_funnel_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_wind_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matArcFlipbook = makeMat('mat_electric_arc_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matLightning = makeMat('mat_lightning_bolt', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_eye_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_eye_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.65, -1.6], pulseHz: 1.8, pulseAmpRange: [0.75, 1.3], flipbookFps: 18 };
    registerMaterialEffect(matVortexMask, { scrollUV: [0.65, -1.6], pulseHz: fxPreset.pulseHz, pulseAmpRange: fxPreset.pulseAmpRange });
    registerMaterialEffect(matRibbonMask, { scrollUV: [1.05, 0], pulseHz: 1.9, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matArcFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 18, pulseHz: 2.2, pulseAmpRange: [0.80, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mesocyclone_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_storm_debris) matByName.mat_storm_debris.color.set(p.debris);
        if (matByName.mat_storm_metal) matByName.mat_storm_metal.color.set(p.metal);
        if (matByName.mat_supercell_cloud_top) matByName.mat_supercell_cloud_top.color.set(p.cloudTop);
        if (matByName.mat_supercell_cloud_wall) matByName.mat_supercell_cloud_wall.color.set(p.cloudWall);
        for (const [mName, dInt, nInt] of [
            ['mat_vortex_funnel_mask', 0.65, 1.35],
            ['mat_wind_ribbon_mask', 0.72, 1.45],
            ['mat_electric_arc_flipbook', 0.90, 1.70],
            ['mat_lightning_bolt', 1.05, 1.85],
            ['mat_eye_core_solid', 0.95, 1.80],
            ['mat_eye_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Grounded dark storm-scorch backing disc for crisp daylight/snow contrast
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rGround * 1.04, 0],
        [L.rGround * 1.02, 0.018 * L.S],
        [L.rGround * 0.78, 0.024 * L.S],
        [L.rFunnelBot * 1.15, 0.014 * L.S],
        [0, 0.012 * L.S]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('storm_scorch_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    // Ground scorch rock ridges embedded into the backing disc
    const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * L.S, 0)));
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.4;
        const ridge = makeMesh(`scorch_ridge_${r + 1}`, ridgeGeo, matDebris);
        ridge.scale.set(1.4, 0.42, 0.85);
        ridge.position.set(Math.cos(ang) * L.rGround * 0.82, 0.028 * L.S, Math.sin(ang) * L.rGround * 0.82);
        ridge.rotation.set(0.08, -ang + 0.3, 0.05);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    // Outer counter-rotating mesocyclone pivot (ground shockwaves, orbiting debris, upper anvil crown)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.02 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const groundArcGeo = makeShockwaveRingGeo(L.rGround * 0.56, L.rGround * 0.98, 0.16 * L.S, {
            arcDeg: 108, startDeg: a * 120, waveCount: 3, waveAmp: 0.04 * L.S
        });
        const groundArc = makeMesh(`ground_shockwave_arc_${a + 1}`, groundArcGeo, matRibbonMask, false);
        groundArc.position.set(0, 0.02 * L.S, 0);
        groundArc.userData.allowFloat = true;
        ringOuterPivot.add(groundArc);
        groundArcGeo.dispose();
    }

    // Orbiting uprooted basalt boulders & metallic storm debris
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * L.S, 0)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.S, 0)));
    for (let d = 0; d < L.debrisCount; d++) {
        const t = (d + 0.5) / L.debrisCount;
        const ang = t * Math.PI * 2.6 + (rand() - 0.5) * 0.25;
        const rOrbit = L.rFunnelBot * 1.45 + t * (L.rGround * 0.56);
        const yOrbit = (0.18 + t * 1.24) * L.S;
        const isMetal = d % 3 === 1;
        const deb = makeMesh(`orbit_debris_${d + 1}`, isMetal ? shardGeo : boulderGeo, isMetal ? matStormMetal : matDebris);
        deb.scale.set(isMetal ? 1.55 : 1.0, isMetal ? 0.45 : 0.78, isMetal ? 0.85 : 1.12);
        deb.position.set(Math.cos(ang) * rOrbit, yOrbit, Math.sin(ang) * rOrbit);
        deb.rotation.set((rand() - 0.5) * 0.7, ang + 0.6, (rand() - 0.5) * 0.7);
        deb.userData.allowFloat = true;
        ringOuterPivot.add(deb);
    }
    boulderGeo.dispose();
    shardGeo.dispose();

    // Sculpted volumetric supercell anvil cloud crown
    if (hasAnvilCrown) {
        const wallCloudGeo = makeSmoothBlob(L.rFunnelTop * 0.76, {
            wSeg: 16, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.08, scaleY: 0.42, scaleZ: 1.04, seed: 31
        });
        const wallCloud = markNamedPart(makeMesh('supercell_wall_cloud', wallCloudGeo, matCloudWall));
        wallCloud.position.set(0, L.anvilY - 0.20 * L.S, 0);
        wallCloud.userData.allowFloat = true;
        ringOuterPivot.add(wallCloud);
        wallCloudGeo.dispose();

        for (let c = 0; c < 6; c++) {
            const ang = (c / 6) * Math.PI * 2 + (c % 2) * 0.18;
            const rCloud = (0.34 + (c % 3) * 0.05) * L.S;
            const dist = L.rAnvil * (0.58 + (c % 2) * 0.14);
            const lobeGeo = makeSmoothBlob(rCloud, {
                wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.4, scaleX: 1.28, scaleY: 0.54, scaleZ: 1.12, seed: 47 + c * 13
            });
            const lobe = makeMesh(`anvil_cloud_lobe_${c + 1}`, lobeGeo, c % 2 === 0 ? matCloudTop : matCloudWall);
            lobe.position.set(Math.cos(ang) * dist, L.anvilY + (c % 2 === 0 ? 0.06 : -0.04) * L.S, Math.sin(ang) * dist);
            lobe.rotation.set(0.06 * (c % 2 ? 1 : -1), ang, 0.05);
            lobe.userData.allowFloat = true;
            ringOuterPivot.add(lobe);
            lobeGeo.dispose();
        }

        const domeGeo = makeSmoothBlob(0.46 * L.S, {
            wSeg: 16, hSeg: 12, amp: 0.13, freq: 2.1, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.14, seed: 89
        });
        const overshootingTop = markNamedPart(makeMesh('anvil_overshooting_dome', domeGeo, matCloudTop));
        overshootingTop.position.set(0.06 * L.S, L.anvilY + 0.24 * L.S, -0.04 * L.S);
        overshootingTop.userData.allowFloat = true;
        ringOuterPivot.add(overshootingTop);
        domeGeo.dispose();
    }

    // Fast-spinning inner vortex pivot (eroded funnel, electric arc bands, 3D branched lightning)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.05 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.15 }
    }));

    const funnelGeo = makeErodedVortexGeo(L.rFunnelBot, L.rFunnelTop, L.vortexH, {
        radialSeg: 24, heightSeg: 10, twistTurns: 1.65, waistPinch: 0.36
    });
    const funnelMesh = markNamedPart(makeMesh('supercell_vortex_funnel', funnelGeo, matVortexMask, false));
    funnelMesh.position.set(0, 0, 0);
    funnelMesh.userData.allowFloat = true;
    ringInnerPivot.add(funnelMesh);
    funnelGeo.dispose();

    // Sector-split mid-altitude electric arc flipbook ribbons (zero Z-sort popping)
    for (let s = 0; s < 3; s++) {
        const tierFrac = 0.32 + s * 0.24;
        const rBand = (L.rFunnelBot + (L.rFunnelTop - L.rFunnelBot) * tierFrac) * 1.12;
        const bandGeo = makeShockwaveRingGeo(rBand * 0.84, rBand * 1.14, 0.22 * L.S, {
            arcDeg: 112, startDeg: s * 120 + 25, waveCount: 4, waveAmp: 0.035 * L.S
        });
        const bandMesh = makeMesh(`electric_arc_band_${s + 1}`, bandGeo, matArcFlipbook, false);
        bandMesh.position.set(0, L.vortexH * tierFrac, 0);
        bandMesh.userData.allowFloat = true;
        ringInnerPivot.add(bandMesh);
        bandGeo.dispose();
    }

    // 3D branched supercell lightning bolts arcing from upper collar to ground scorch ring
    for (let b = 0; b < boltCount; b++) {
        const angTop = (b / boltCount) * Math.PI * 2 + 0.2;
        const angBot = angTop + 0.55;
        const rTop = L.rFunnelTop * (hasAnvilCrown ? 1.05 : 0.88);
        const rBot = L.rGround * (0.58 + (b % 2) * 0.24);
        const pTop = [Math.cos(angTop) * rTop, L.vortexH * 0.94, Math.sin(angTop) * rTop];
        const pBot = [Math.cos(angBot) * rBot, 0.04 * L.S, Math.sin(angBot) * rBot];
        const boltGeo = makeLightningBoltGeo(pTop, pBot, {
            segments: 10, jaggedness: 0.22 * L.S, radius: 0.026 * L.S, branches: 2, seed: 101 + b * 23
        });
        const boltMesh = makeMesh(`supercell_lightning_bolt_${b + 1}`, boltGeo, matLightning, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    // Bobbing central storm eye plasma core (single BLEND halo shell via makeVolumetricShellPair)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.25 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const eyePair = makeVolumetricShellPair('supercell_plasma_eye', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(eyePair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`plasma_charge_mote_${m + 1}`, moteGeo, matLightning, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.S, (m % 2 === 0 ? 0.16 : -0.16) * L.S, Math.sin(ma) * 0.34 * L.S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_supercell_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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
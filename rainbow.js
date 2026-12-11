// Asset: rainbow | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Vinyl Chibi Weather Diorama

export const meta = {
    id: 'rainbow',
    name: 'Stylized Sky Rainbow',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'sky_arch', 'rotary_prism', 'night_beacon'],
    sceneTags: ['weather', 'sky', 'rainbow', 'cloud', 'sun', 'vfx', 'fantasy', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_prism', options: ['classic_prism', 'pastel_dream', 'aurora_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        bandCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 7, step: 1 },
        hasSunPrism: { type: 'boolean', group: 'structure', default: true },
        hasRaindrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Prism Rainbow',
            values: { colorway: 'classic_prism', accentColor: '', spanScale: 1.0, bandCount: 7, hasSunPrism: true, hasRaindrops: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Pastel Arch',
            values: { colorway: 'pastel_dream', accentColor: '', spanScale: 0.75, bandCount: 5, hasSunPrism: false, hasRaindrops: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sky Rainbow',
            values: { colorway: 'classic_prism', accentColor: '', spanScale: 1.35, bandCount: 7, hasSunPrism: true, hasRaindrops: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Twilight Glow',
            values: { colorway: 'aurora_twilight', accentColor: '#00E5FF', spanScale: 1.05, bandCount: 7, hasSunPrism: true, hasRaindrops: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunburst Pastel Arch',
            values: { colorway: 'pastel_dream', accentColor: '#FF9E2C', spanScale: 1.15, bandCount: 5, hasSunPrism: true, hasRaindrops: false, nightMode: false }
        }
    },
    relatedAssets: ['fluffy_cumulus_cloud', 'golden_sunburst_beacon', 'storm_lightning_cloud', 'aurora_sky_ribbon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_prism', 'pastel_dream', 'aurora_twilight'], 'classic_prism');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanScale = clamp(options.spanScale, 0.75, 1.35, 1.0);
    const bandCount = clampInt(options.bandCount, 5, 7, 7);
    const hasSunPrism = options.hasSunPrism !== undefined ? Boolean(options.hasSunPrism) : true;
    const hasRaindrops = options.hasRaindrops !== undefined ? Boolean(options.hasRaindrops) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, spanScale, bandCount, hasSunPrism, hasRaindrops, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'vfx_signifier',
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_prism: {
            bands: ['#E84855', '#FF8C42', '#FFD166', '#4CC970', '#38B6FF', '#4D6CFA', '#9B5DE5'],
            cloud: '#F6F4EE',
            cloudShadow: '#2C354A',
            brass: '#E0AC48',
            drop: '#7FD8FF',
            glow: '#FFD166',
            ramp: ['#FFFFFF', '#FFF2A6', '#7FD8FF', '#4D6CFA']
        },
        pastel_dream: {
            bands: ['#FF8FA3', '#FFB58A', '#FFE394', '#8CE0B0', '#8AD8FF', '#A0B4FF', '#CFA6FF'],
            cloud: '#FFF8F2',
            cloudShadow: '#3A354D',
            brass: '#E6BC68',
            drop: '#A8E4FF',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFE394', '#FF8FA3', '#7A58C8']
        },
        aurora_twilight: {
            bands: ['#FF4D8D', '#FF7B54', '#FFD966', '#2EE59D', '#00E5FF', '#4A7CFF', '#9D4EDD'],
            cloud: '#DCE6F5',
            cloudShadow: '#1A2236',
            brass: '#C9D6E8',
            drop: '#5CE6FF',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#2EE59D', '#2A1459']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_prism;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = spanScale;
    const L = strictLayout({
        S,
        bandCount,
        hasSunPrism,
        hasRaindrops,
        archBaseY: 0.22 * S,
        rInner: 0.66 * S,
        bandStep: 0.072 * S,
        bandTubeR: 0.031 * S,
        bandAspect: 2.35,
        cloudSpanX: 0.88 * S,
        cloudBaseH: 0.016 * S,
        rCloudMain: 0.27 * S,
        sunY: 0.66 * S,
        rSunCore: 0.14 * S,
        rOrbit: 0.92 * S,
        rStar: 0.068 * S
    });

    const outerArchR = L.rInner + (L.bandCount - 1) * L.bandStep;

    const texShimmer = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 128,
        wrap: 'repeat',
        steps: 4,
        colorRamp: pal.ramp
    });
    const texHalo = makeVfxAlphaGradient('rune_ring', {
        size: 128,
        steps: 4,
        colorRamp: pal.ramp
    });

    const matShadow = makeMat('mat_cloud_shadow', 'stone_mineral', {
        color: pal.cloudShadow,
        roughness: 0.90,
        metalness: 0.02
    });
    const matCloud = makeMat('mat_cloud_vinyl', 'primary_surface', {
        color: pal.cloud,
        roughness: 0.78,
        metalness: 0.0,
        aoMode: 'warm',
        aoBottom: 0.74,
        aoTop: 1.04
    });
    const matBrass = makeMat('mat_sun_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDrop = makeMat('mat_raindrop_glass', 'glass_clear', {
        color: pal.drop,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matShimmerMask = makeMat('mat_prism_shimmer_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texShimmer,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.18,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHaloMask = makeMat('mat_sun_halo_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texHalo,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.18,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.60,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_prism_core_solid', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.80 : 0.85,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_prism_halo_blend', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.0,
        transparent: true,
        opacity: 0.34,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const bandIndices = bandCount === 5 ? [0, 1, 2, 4, 6] : (bandCount === 6 ? [0, 1, 2, 3, 4, 6] : [0, 1, 2, 3, 4, 5, 6]);
    const bandMats = bandIndices.map((palIdx, i) => {
        const hex = pal.bands[palIdx];
        return makeMat(`mat_rainbow_band_${i + 1}`, 'secondary_trim', {
            color: hex,
            roughness: 0.34,
            metalness: 0.04,
            clearcoat: 0.35,
            clearcoatRoughness: 0.24,
            aoMode: 'warm',
            aoBottom: 0.82,
            aoTop: 1.03,
            emissive: hex,
            emissiveIntensity: nightMode ? 0.22 : 0.04,
            dayEmissive: hex,
            dayEmissiveIntensity: 0.04,
            nightEmissive: hex,
            nightEmissiveIntensity: 0.22
        });
    });

    const fxPreset = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects : { scrollUV: [0.28, 0], pulseHz: 1.3, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matShimmerMask, {
        scrollUV: [fxPreset.scrollUV ? Math.abs(fxPreset.scrollUV[0]) || 0.28 : 0.28, 0],
        pulseHz: fxPreset.pulseHz || 1.3,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matHaloMask, {
        scrollUV: [0.20, 0],
        pulseHz: 1.1,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_prism;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_vinyl) matByName.mat_cloud_vinyl.color.set(p.cloud);
        if (matByName.mat_cloud_shadow) matByName.mat_cloud_shadow.color.set(p.cloudShadow);
        if (matByName.mat_sun_brass) matByName.mat_sun_brass.color.set(p.brass);
        if (matByName.mat_raindrop_glass) matByName.mat_raindrop_glass.color.set(p.drop);
        bandIndices.forEach((palIdx, i) => {
            const bm = matByName[`mat_rainbow_band_${i + 1}`];
            if (bm) {
                const bh = p.bands[palIdx];
                bm.color.set(bh);
                setDayEmissive(bm, bh, 0.04);
                setNightEmissive(bm, bh, 0.22);
            }
        });
        for (const [mName, dInt, nInt] of [
            ['mat_prism_shimmer_mask', 0.65, 1.55],
            ['mat_sun_halo_mask', 0.60, 1.50],
            ['mat_prism_core_solid', 0.85, 1.80],
            ['mat_prism_halo_blend', 0.55, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    function buildArchPoints(rArch, steps) {
        const pts = [];
        const startAng = Math.PI + 0.08;
        const endAng = -0.08;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = startAng + (endAng - startAng) * t;
            pts.push([Math.cos(ang) * rArch, L.archBaseY + Math.sin(ang) * rArch, 0]);
        }
        return pts;
    }

    function makeStarPoints(pointsCount, rOuter, rInnerStar) {
        const pts = [];
        const total = pointsCount * 2;
        for (let i = 0; i < total; i++) {
            const a = (i / total) * Math.PI * 2 + Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOuter : rInnerStar;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    }

    const archGroup = makeGroup('rainbow_arch_group');
    animGroup.add(archGroup);
    const tubeSegs = lodSeg(28, 16);
    const radSegs = lodSeg(10, 6);

    for (let i = 0; i < L.bandCount; i++) {
        const rBand = L.rInner + i * L.bandStep;
        const archPts = buildArchPoints(rBand, 18);
        const bandGeo = makeTaperedTube(archPts, L.bandTubeR, tubeSegs, radSegs, {
            profile: 'rect',
            aspect: L.bandAspect,
            squareness: 0.45,
            normalHint: [0, 0, 1],
            capEnds: true
        });
        const bandMesh = makeMesh(`rainbow_band_${i + 1}`, bandGeo, bandMats[i]);
        if (i === 0 || i === L.bandCount - 1) markNamedPart(bandMesh);
        archGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const leftCloudGroup = makeGroup('cloud_bank_l');
    const rightCloudGroup = makeGroup('cloud_bank_r');
    animGroup.add(leftCloudGroup);
    animGroup.add(rightCloudGroup);

    const shadowGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.42 * S, L.cloudBaseH],
        [0.24 * S, L.cloudBaseH * 1.15],
        [0, L.cloudBaseH * 1.1]
    ], lodSeg(20, 12), [1.18, 1.0, 0.84]);

    const shadowL = markNamedPart(makeMesh('cloud_shadow_pad_l', shadowGeo, matShadow));
    shadowL.position.set(-L.cloudSpanX, 0, 0);
    leftCloudGroup.add(shadowL);

    const shadowR = markNamedPart(makeMesh('cloud_shadow_pad_r', shadowGeo, matShadow));
    shadowR.position.set(L.cloudSpanX, 0, 0);
    shadowR.scale.set(0.94, 1.0, 0.94);
    rightCloudGroup.add(shadowR);
    shadowGeo.dispose();

    const leftPuffs = [
        { pos: [-L.cloudSpanX, 0.24 * S, 0.0], r: L.rCloudMain * 1.06, sc: [1.18, 0.88, 0.96], seed: 11 },
        { pos: [-L.cloudSpanX - 0.24 * S, 0.19 * S, 0.05 * S], r: L.rCloudMain * 0.78, sc: [1.06, 0.84, 0.92], seed: 23 },
        { pos: [-L.cloudSpanX + 0.22 * S, 0.20 * S, -0.04 * S], r: L.rCloudMain * 0.82, sc: [1.08, 0.86, 0.94], seed: 37 },
        { pos: [-L.cloudSpanX - 0.06 * S, 0.37 * S, -0.03 * S], r: L.rCloudMain * 0.72, sc: [1.04, 0.92, 0.90], seed: 51 },
        { pos: [-L.cloudSpanX + 0.08 * S, 0.16 * S, 0.18 * S], r: L.rCloudMain * 0.56, sc: [1.05, 0.82, 0.88], seed: 67 }
    ];
    leftPuffs.forEach((pf, idx) => {
        const pGeo = makeSmoothBlob(pf.r, {
            wSeg: lodSeg(16, 10),
            hSeg: lodSeg(12, 8),
            amp: 0.05,
            freq: 2.2,
            scaleX: pf.sc[0],
            scaleY: pf.sc[1],
            scaleZ: pf.sc[2],
            seed: pf.seed
        });
        const pm = makeMesh(`cloud_puff_l_${idx + 1}`, pGeo, matCloud);
        pm.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        pm.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        if (idx === 0) markNamedPart(pm);
        leftCloudGroup.add(pm);
        pGeo.dispose();
    });

    const rightPuffs = [
        { pos: [L.cloudSpanX, 0.22 * S, 0.0], r: L.rCloudMain * 0.98, sc: [1.16, 0.86, 0.95], seed: 83 },
        { pos: [L.cloudSpanX + 0.22 * S, 0.18 * S, -0.04 * S], r: L.rCloudMain * 0.74, sc: [1.08, 0.84, 0.92], seed: 97 },
        { pos: [L.cloudSpanX - 0.20 * S, 0.19 * S, 0.05 * S], r: L.rCloudMain * 0.76, sc: [1.06, 0.85, 0.90], seed: 109 },
        { pos: [L.cloudSpanX + 0.04 * S, 0.34 * S, 0.03 * S], r: L.rCloudMain * 0.64, sc: [1.02, 0.90, 0.88], seed: 127 }
    ];
    rightPuffs.forEach((pf, idx) => {
        const pGeo = makeSmoothBlob(pf.r, {
            wSeg: lodSeg(16, 10),
            hSeg: lodSeg(12, 8),
            amp: 0.05,
            freq: 2.2,
            scaleX: pf.sc[0],
            scaleY: pf.sc[1],
            scaleZ: pf.sc[2],
            seed: pf.seed
        });
        const pm = makeMesh(`cloud_puff_r_${idx + 1}`, pGeo, matCloud);
        pm.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        pm.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        if (idx === 0) markNamedPart(pm);
        rightCloudGroup.add(pm);
        pGeo.dispose();
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.archBaseY + L.rInner * 0.58, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let s = 0; s < 2; s++) {
        const arcGeo = makeShockwaveRingGeo(L.rOrbit * 0.92, L.rOrbit * 1.06, 0.08 * S, {
            arcDeg: 112,
            startDeg: s * 180 + 24,
            waveCount: 3
        });
        const arcMesh = makeMesh(`prism_shimmer_arc_${s + 1}`, arcGeo, matShimmerMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const starPts = makeStarPoints(5, L.rStar, L.rStar * 0.44);
    const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.006 * S, { bevelSegments: 2 });
    const prismStarOffsets = [
        [L.rOrbit * 0.98, 0.12 * S, 0.10 * S, 0.20],
        [-L.rOrbit * 0.98, 0.18 * S, -0.08 * S, -0.25],
        [0.08 * S, 0.24 * S, L.rOrbit * 0.92, 0.15],
        [-0.08 * S, 0.10 * S, -L.rOrbit * 0.92, -0.18]
    ];
    prismStarOffsets.forEach((st, idx) => {
        const sm = makeMesh(`orbit_star_charm_${idx + 1}`, starGeo, matBrass);
        sm.position.set(st[0], st[1], st[2]);
        sm.rotation.set(st[3], idx * 1.1, st[3] * 0.6);
        sm.userData.allowFloat = true;
        ringOuterPivot.add(sm);
    });
    starGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.sunY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07 * S, 0.07 * S] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.85 }
    }));

    const rCore = hasSunPrism ? L.rSunCore : L.rSunCore * 0.72;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rCore, 1)));
    const coreShell = makeVolumetricShellPair('prism_center_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    markNamedPart(coreShell.coreMesh);
    floatPivot.add(coreShell.group);
    coreGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.sunY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    if (hasSunPrism) {
        const rayPts = [
            [-0.026 * S, 0],
            [0.026 * S, 0],
            [0.008 * S, 0.13 * S],
            [0, 0.16 * S],
            [-0.008 * S, 0.13 * S]
        ];
        const rayGeo = makeBeveledExtrude(rayPts, 0.018 * S, 0.004 * S, { bevelSegments: 2 });
        const rayCount = 8;
        for (let r = 0; r < rayCount; r++) {
            const ang = (r / rayCount) * Math.PI * 2;
            const rayMesh = makeMesh(`sun_prism_ray_${r + 1}`, rayGeo, matBrass);
            const rDist = L.rSunCore * 1.18;
            rayMesh.position.set(Math.cos(ang) * rDist, Math.sin(ang) * rDist, 0);
            rayMesh.rotation.set(0, 0, ang - Math.PI * 0.5);
            rayMesh.userData.allowFloat = true;
            if (r === 0) markNamedPart(rayMesh);
            ringInnerPivot.add(rayMesh);
        }
        rayGeo.dispose();

        const haloDiscGeo = new THREE.RingGeometry(L.rSunCore * 1.05, L.rSunCore * 1.85, lodSeg(24, 14));
        const haloDisc = markNamedPart(makeMesh('sun_prism_halo_ring', haloDiscGeo, matHaloMask, false));
        haloDisc.userData.allowFloat = true;
        ringInnerPivot.add(haloDisc);
        haloDiscGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
        for (let m = 0; m < 2; m++) {
            const sgn = m === 0 ? 1 : -1;
            const mote = makeMesh(`prism_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
            mote.position.set(sgn * L.rSunCore * 1.95, sgn * 0.06 * S, sgn * 0.10 * S);
            mote.userData.allowFloat = true;
            floatPivot.add(mote);
        }
        moteGeo.dispose();
    }

    if (hasRaindrops) {
        const dropGeo = makeLatheProfile([
            [0, -0.055 * S],
            [0.032 * S, -0.042 * S],
            [0.036 * S, -0.015 * S],
            [0.022 * S, 0.022 * S],
            [0.008 * S, 0.052 * S],
            [0, 0.068 * S]
        ], lodSeg(12, 8));
        const dropSpecs = [
            [-L.cloudSpanX - 0.14 * S, 0.52 * S, 0.14 * S],
            [-L.cloudSpanX + 0.12 * S, 0.62 * S, -0.14 * S],
            [L.cloudSpanX + 0.14 * S, 0.48 * S, -0.12 * S],
            [L.cloudSpanX - 0.10 * S, 0.58 * S, 0.15 * S],
            [-0.36 * S, L.archBaseY + outerArchR * 0.96, 0.16 * S],
            [0.36 * S, L.archBaseY + outerArchR * 0.96, -0.16 * S]
        ];
        dropSpecs.forEach((dp, idx) => {
            const dm = makeMesh(`sky_raindrop_${idx + 1}`, dropGeo, matDrop, false);
            dm.position.set(dp[0], dp[1], dp[2]);
            dm.rotation.set(0, 0, (idx % 2 === 0 ? 1 : -1) * 0.08);
            dm.userData.allowFloat = true;
            if (idx === 0) markNamedPart(dm);
            animGroup.add(dm);
        });
        dropGeo.dispose();

        const crestStarPts = makeStarPoints(4, L.rStar * 0.78, L.rStar * 0.30);
        const crestStarGeo = makeBeveledExtrude(crestStarPts, 0.016 * S, 0.004 * S, { bevelSegments: 2 });
        const crestPositions = [
            [-0.28 * S, L.archBaseY + outerArchR + 0.12 * S, -0.08 * S],
            [0.24 * S, L.archBaseY + outerArchR + 0.15 * S, 0.08 * S]
        ];
        crestPositions.forEach((cp, idx) => {
            const cs = makeMesh(`arch_sparkle_star_${idx + 1}`, crestStarGeo, matBrass);
            cs.position.set(cp[0], cp[1], cp[2]);
            cs.rotation.set(0.12, idx === 0 ? 0.35 : -0.35, 0.22);
            cs.userData.allowFloat = true;
            animGroup.add(cs);
        });
        crestStarGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.sunY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(leftCloudGroup, { name: 'col_cloud_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rightCloudGroup, { name: 'col_cloud_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(archGroup, { name: 'col_rainbow_arch', type: 'box', parentNode: animGroup, layer: 'prop' });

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
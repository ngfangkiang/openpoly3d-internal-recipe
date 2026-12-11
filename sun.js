// Asset: sun | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'sun',
    name: 'Stylized Radiant Sun',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sky_vfx', 'rotary_corona', 'solar_beacon'],
    sceneTags: ['sun', 'sky', 'weather', 'solar', 'vfx', 'celestial', 'daylight'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_noon', options: ['golden_noon', 'crimson_sunset', 'blue_supergiant'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        rayCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasSolarFlares: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Radiant Noon Sun', values: { colorway: 'golden_noon', accentColor: '', radius: 1.0, rayCount: 12, hasSolarFlares: true, hasHaloRing: true, nightMode: false } },
        compact_min: { label: 'Compact Sky Sun', values: { colorway: 'golden_noon', accentColor: '', radius: 0.75, rayCount: 8, hasSolarFlares: false, hasHaloRing: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Corona', values: { colorway: 'crimson_sunset', accentColor: '', radius: 1.35, rayCount: 16, hasSolarFlares: true, hasHaloRing: true, nightMode: false } },
        night_or_state: { label: 'Blue Supergiant Star', values: { colorway: 'blue_supergiant', accentColor: '#00E5FF', radius: 1.05, rayCount: 12, hasSolarFlares: true, hasHaloRing: false, nightMode: true } },
        alt_silhouette: { label: 'Sunset Halo Crown', values: { colorway: 'crimson_sunset', accentColor: '#FF9E2C', radius: 1.2, rayCount: 16, hasSolarFlares: false, hasHaloRing: true, nightMode: false } }
    },
    relatedAssets: ['crescent_moon', 'fluffy_cumulus_cloud', 'storm_thundercloud', 'rainbow_sky_arc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeSlashArcGeo, makeTaperedTube,
        makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_noon', 'crimson_sunset', 'blue_supergiant'], 'golden_noon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const rayCount = clampInt(options.rayCount, 8, 16, 12);
    const hasSolarFlares = options.hasSolarFlares !== undefined ? Boolean(options.hasSolarFlares) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, rayCount, hasSolarFlares, hasHaloRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_noon: {
            ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#B83A00'],
            glow: '#FF9E2C',
            ray: '#FFD046',
            bezel: '#5C3A1E',
            spot: '#3D2518'
        },
        crimson_sunset: {
            ramp: ['#FFF5E0', '#FFB347', '#FF4D2E', '#6B0F1A'],
            glow: '#FF5A36',
            ray: '#FF8533',
            bezel: '#4A2428',
            spot: '#2E161B'
        },
        blue_supergiant: {
            ramp: ['#FFFFFF', '#B3F6FF', '#2EA8FF', '#12296B'],
            glow: '#00E5FF',
            ray: '#66D4FF',
            bezel: '#25354D',
            spot: '#182233'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_noon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rCore: radius * 0.56,
        rBezel: radius * 0.535,
        rRayBase: radius * 0.085,
        rayLenLong: radius * 0.44,
        rayLenShort: radius * 0.28,
        rHaloInner: radius * 0.76,
        rHaloOuter: radius * 1.04,
        rMote: radius * 0.052,
        rSpot: radius * 0.078,
        finLen: radius * 0.30,
        finH: radius * 0.14
    });

    const texGranule = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texCorona = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlareFlipbook = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matCoreSolid = makeMat('mat_sun_core', 'emissive_core', {
        color: '#FFFFFF', map: texGranule, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_sun_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRayBody = makeMat('mat_sun_ray', 'primary_surface', {
        color: pal.ray, roughness: 0.44, metalness: 0.08, aoMode: 'warm',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matSolarBezel = makeMat('mat_sun_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, aoMode: 'warm'
    });
    const matSunspot = makeMat('mat_sun_spot', 'stone_mineral', {
        color: pal.spot, roughness: 0.88, metalness: 0.04, aoMode: 'warm'
    });
    const matCoronaMask = makeMat('mat_sun_corona_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCorona, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlareMask = makeMat('mat_sun_flare_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlareFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerMaterialEffect(matCoreSolid, { scrollUV: [0.08, 0.04], pulseHz: 0.8, pulseAmpRange: [0.85, 1.18] });
    registerMaterialEffect(matCoronaMask, { scrollUV: [0.32, 0], pulseHz: 1.25, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matFlareMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.5,
        pulseAmpRange: [0.80, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_noon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sun_ray) matByName.mat_sun_ray.color.set(p.ray);
        if (matByName.mat_sun_bezel) matByName.mat_sun_bezel.color.set(p.bezel);
        if (matByName.mat_sun_spot) matByName.mat_sun_spot.color.set(p.spot);
        for (const [mName, dInt, nInt] of [
            ['mat_sun_core', 0.95, 1.75],
            ['mat_sun_halo', 0.65, 1.35],
            ['mat_sun_ray', 0.15, 0.35],
            ['mat_sun_corona_mask', 0.80, 1.55],
            ['mat_sun_flare_mask', 0.85, 1.65]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.7 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 2));
    const corePair = makeVolumetricShellPair('sun_solar_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.78 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const bezelPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rBezel, 0, Math.sin(a) * L.rBezel]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.036 * L.R, 32, 10, {
        closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const bezelMesh = markNamedPart(makeMesh('sun_bezel_equator', bezelGeo, matSolarBezel));
    bezelMesh.userData.allowFloat = true;
    floatPivot.add(bezelMesh);
    bezelGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.16 * L.R, 0], [0.17 * L.R, 0.03 * L.R], [0.09 * L.R, 0.08 * L.R], [0.04 * L.R, 0.14 * L.R], [0, 0.16 * L.R]
    ], 16);
    for (const [suffix, sgn] of [['top', 1], ['bot', -1]]) {
        const cap = markNamedPart(makeMesh(`sun_polar_cap_${suffix}`, capGeo, matSolarBezel));
        cap.position.set(0, sgn * (L.rCore * 0.72), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        floatPivot.add(cap);
    }
    capGeo.dispose();

    const spotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rSpot, 0)));
    const spotCoords = [
        [0.42, 0.36], [2.15, -0.28], [3.65, 0.44], [5.20, -0.34]
    ];
    for (let s = 0; s < spotCoords.length; s++) {
        const [az, el] = spotCoords[s];
        const rSurface = L.rCore * 0.76;
        const sp = makeMesh(`sun_sunspot_${s + 1}`, spotGeo, matSunspot);
        sp.position.set(
            Math.cos(el) * Math.cos(az) * rSurface,
            Math.sin(el) * rSurface,
            Math.cos(el) * Math.sin(az) * rSurface
        );
        sp.scale.set(1.25, 0.55, 1.10);
        sp.lookAt(0, 0, 0);
        sp.userData.allowFloat = true;
        floatPivot.add(sp);
    }
    spotGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rayLongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rRayBase * 0.85, 0.03 * L.R],
        [L.rRayBase, L.rayLenLong * 0.22],
        [L.rRayBase * 0.54, L.rayLenLong * 0.58],
        [L.rRayBase * 0.16, L.rayLenLong * 0.88],
        [0, L.rayLenLong]
    ], 10));
    const rayShortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rRayBase * 0.72, 0.025 * L.R],
        [L.rRayBase * 0.82, L.rayLenShort * 0.25],
        [L.rRayBase * 0.42, L.rayLenShort * 0.62],
        [0, L.rayLenShort]
    ], 10));

    for (let i = 0; i < rayCount; i++) {
        const ang = (i / rayCount) * Math.PI * 2;
        const isLong = i % 2 === 0;
        const dist = L.rCore * 0.86;
        const ray = makeMesh(`sun_ray_${i + 1}`, isLong ? rayLongGeo : rayShortGeo, matRayBody);
        ray.position.set(Math.cos(ang) * dist, Math.sin(ang) * dist, 0);
        ray.rotation.z = ang - Math.PI * 0.5;
        ray.userData.allowFloat = true;
        ringOuterPivot.add(ray);
    }
    rayLongGeo.dispose();
    rayShortGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -L.finH * 0.5],
        [L.finLen * 0.55, -L.finH * 0.32],
        [L.finLen, 0],
        [L.finLen * 0.55, L.finH * 0.32],
        [0, L.finH * 0.5]
    ], 0.06 * L.R, 0.015 * L.R, { cornerRadius: 0.012 * L.R, bevelSegments: 2 }));

    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`sun_equator_fin_${f + 1}`, finGeo, matRayBody);
        fin.position.set(Math.cos(fa) * L.rBezel * 0.96, 0, Math.sin(fa) * L.rBezel * 0.96);
        fin.rotation.y = -fa;
        fin.userData.allowFloat = true;
        ringInnerPivot.add(fin);
    }
    finGeo.dispose();

    if (hasHaloRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rHaloInner, L.rHaloOuter, 0.14 * L.R, {
                arcDeg: 105, startDeg: a * 120, waveCount: 3, radialSeg: 18, ringSeg: 3
            });
            const arcMesh = makeMesh(`sun_halo_arc_${a + 1}`, arcGeo, matCoronaMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0)));
        for (let m = 0; m < 6; m++) {
            const ma = (m / 6) * Math.PI * 2 + 0.25;
            const mote = makeMesh(`sun_solar_mote_${m + 1}`, moteGeo, matCoreSolid, false);
            mote.position.set(
                Math.cos(ma) * L.rHaloOuter * 0.96,
                (m % 2 === 0 ? 0.18 : -0.18) * L.R,
                Math.sin(ma) * L.rHaloOuter * 0.96
            );
            mote.rotation.set(0.3, ma, 0.2);
            mote.userData.allowFloat = true;
            ringInnerPivot.add(mote);
        }
        moteGeo.dispose();
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasSolarFlares) {
        const flareLoopGeo = makeTaperedTube([
            [0, -0.22 * L.R, L.rCore * 0.72],
            [0.06 * L.R, -0.14 * L.R, L.rCore * 1.18],
            [0.08 * L.R, 0, L.rCore * 1.38],
            [0.06 * L.R, 0.14 * L.R, L.rCore * 1.18],
            [0, 0.22 * L.R, L.rCore * 0.72]
        ], [0.055 * L.R, 0.042 * L.R, 0.028 * L.R, 0.042 * L.R, 0.055 * L.R], 16, 8, {
            profile: 'round', capEnds: true
        });
        const wispGeo = makeSlashArcGeo(L.rCore * 0.98, L.rCore * 1.44, {
            arcDeg: 112, radialSeg: 14, ringSeg: 3, archY: 0.12 * L.R, vfxFadeEnds: true
        });

        for (let k = 0; k < 4; k++) {
            const ka = (k / 4) * Math.PI * 2;
            const loopMesh = makeMesh(`sun_flare_loop_${k + 1}`, flareLoopGeo, matRayBody, false);
            loopMesh.rotation.set(ka, k % 2 === 0 ? 0.35 : -0.35, 0);
            loopMesh.userData.allowFloat = true;
            rotorPivot.add(loopMesh);

            const wispMesh = makeMesh(`sun_flare_wisp_${k + 1}`, wispGeo, matFlareMask, false);
            wispMesh.rotation.set(0.55 * (k % 2 === 0 ? 1 : -1), ka + 0.4, 0.3);
            wispMesh.userData.allowFloat = true;
            rotorPivot.add(wispMesh);
        }
        flareLoopGeo.dispose();
        wispGeo.dispose();
    }

    addSocket('vfx_origin', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_sun_bounds', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: stylized_sky_cloud | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (weather_sky) | Rig: handheld_showcase | Pivot: center (locked)
// Sculpted vinyl-chibi cumulus cloud with tiered puffs, rain/storm VFX, and glTF-safe MASK/core glow.

export const meta = {
    id: 'stylized_sky_cloud',
    name: 'Stylized Sky Cloud',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'floating_cloud', 'night_storm_glow'],
    sceneTags: ['cloud', 'weather', 'sky', 'vfx', 'cumulus', 'storm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cumulus_day', options: ['cumulus_day', 'sunset_peach', 'thunder_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cloudSpan: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.5, step: 0.2 },
        puffTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        weatherFeature: { type: 'select', group: 'structure', default: 'rain_drops', options: ['clear_wisps', 'rain_drops', 'storm_bolt'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cumulus Rain Cloud', values: { colorway: 'cumulus_day', accentColor: '', cloudSpan: 2.0, puffTiers: 2, weatherFeature: 'rain_drops', nightMode: false } },
        compact_min: { label: 'Breezy Sky Puff', values: { colorway: 'cumulus_day', accentColor: '', cloudSpan: 1.4, puffTiers: 1, weatherFeature: 'clear_wisps', nightMode: false } },
        grand_max: { label: 'Sunset Cumulonimbus', values: { colorway: 'sunset_peach', accentColor: '', cloudSpan: 2.5, puffTiers: 3, weatherFeature: 'rain_drops', nightMode: false } },
        night_or_state: { label: 'Midnight Thunderhead', values: { colorway: 'thunder_slate', accentColor: '#00E5FF', cloudSpan: 2.2, puffTiers: 2, weatherFeature: 'storm_bolt', nightMode: true } },
        alt_silhouette: { label: 'Towering Storm Anvil', values: { colorway: 'thunder_slate', accentColor: '#FF9E2C', cloudSpan: 2.0, puffTiers: 3, weatherFeature: 'storm_bolt', nightMode: false } }
    },
    relatedAssets: ['stylized_sunburst_halo', 'stylized_rainbow_arch', 'stylized_lightning_strike', 'stylized_wind_gust_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeLatheProfile, makeLightningBoltGeo, makeShockwaveRingGeo,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cumulus_day', 'sunset_peach', 'thunder_slate'], 'cumulus_day');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cloudSpan = clamp(options.cloudSpan, 1.4, 2.5, 2.0);
    const puffTiers = clampInt(options.puffTiers, 1, 3, 2);
    const weatherFeature = pick(options.weatherFeature, ['clear_wisps', 'rain_drops', 'storm_bolt'], 'rain_drops');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cloudSpan, puffTiers, weatherFeature, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cumulus_day: {
            crown: '#F5FAFF',
            base: '#C6D8EC',
            under: '#9FB6D4',
            drop: '#6EC8FA',
            glow: '#FFF1B8',
            ramp: ['#FFFFFF', '#D6F3FF', '#6EC8FA', '#316AA8'],
            aoMode: 'cool'
        },
        sunset_peach: {
            crown: '#FFF3E4',
            base: '#F2B89B',
            under: '#C47D82',
            drop: '#FFD08A',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFE6A8', '#FF9E2C', '#9E3C4C'],
            aoMode: 'warm'
        },
        thunder_slate: {
            crown: '#7F8C9E',
            base: '#4C5668',
            under: '#313947',
            drop: '#7BD8F8',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#A8F5FF', '#00A2FF', '#1F2A4D'],
            aoMode: 'cool'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cumulus_day;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = cloudSpan / 2.0;

    const L = strictLayout({
        S,
        spanX: cloudSpan,
        halfSpanX: cloudSpan * 0.5,
        depthZ: 1.18 * S,
        baseY: -0.14 * S,
        bodyY: 0.14 * S,
        crownY: 0.42 * S,
        coreY: -0.22 * S,
        dropTopY: -0.34 * S,
        boltDropY: -0.92 * S,
        rMainPuff: 0.44 * S,
        rSidePuff: 0.34 * S,
        rBasePuff: 0.30 * S,
        rCrownPuff: 0.28 * S,
        rWispPuff: 0.14 * S,
        rDrop: 0.055 * S
    });

    const texVeil = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const texSpark = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });

    const matCrown = makeMat('mat_cloud_crown', 'primary_surface', {
        color: pal.crown, roughness: 0.90, metalness: 0.0,
        aoAxis: 'y', aoBottom: 0.68, aoTop: 1.0, aoMode: pal.aoMode
    });
    const matBase = makeMat('mat_cloud_base', 'secondary_trim', {
        color: pal.base, roughness: 0.92, metalness: 0.0,
        aoAxis: 'y', aoBottom: 0.58, aoTop: 0.96, aoMode: pal.aoMode
    });
    const matUnder = makeMat('mat_cloud_under', 'secondary_trim', {
        color: pal.under, roughness: 0.88, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.52, aoTop: 0.92, aoMode: pal.aoMode
    });
    const matDrop = makeMat('mat_cloud_drop', 'glass_clear', {
        color: pal.drop, roughness: 0.10, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_cloud_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHalo = makeMat('mat_cloud_halo', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0,
        transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matVeilMask = makeMat('mat_cloud_veil_mask', 'emissive_core', {
        color: '#FFFFFF', map: weatherFeature === 'storm_bolt' ? texSpark : texVeil,
        alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matVeilMask, {
        scrollUV: [0, weatherFeature === 'storm_bolt' ? -1.8 : -1.1],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cumulus_day;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_crown) matByName.mat_cloud_crown.color.set(p.crown);
        if (matByName.mat_cloud_base) matByName.mat_cloud_base.color.set(p.base);
        if (matByName.mat_cloud_under) matByName.mat_cloud_under.color.set(p.under);
        if (matByName.mat_cloud_drop) matByName.mat_cloud_drop.color.set(p.drop);
        for (const [mName, dInt, nInt] of [
            ['mat_cloud_core', 0.72, 1.75],
            ['mat_cloud_halo', 0.45, 1.25],
            ['mat_cloud_veil_mask', 0.48, 1.35]
        ]) {
            if (matByName[mName]) {
                if (mName === 'mat_cloud_halo') matByName[mName].color.set(g);
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055 * S, bobHz: 0.55 }
    }));

    const basePuffs = [
        ['cloud_base_center', [0.0, L.baseY, 0.0], L.rBasePuff * 1.18, [1.55, 0.58, 1.18], 11],
        ['cloud_base_left', [L.halfSpanX * 0.58, L.baseY + 0.02 * S, 0.04 * S], L.rBasePuff * 0.98, [1.22, 0.62, 1.05], 23],
        ['cloud_base_right', [-L.halfSpanX * 0.62, L.baseY + 0.01 * S, -0.04 * S], L.rBasePuff * 1.02, [1.26, 0.60, 1.08], 37],
        ['cloud_base_front', [0.12 * S, L.baseY - 0.01 * S, L.depthZ * 0.28], L.rBasePuff * 0.88, [1.28, 0.56, 0.95], 53],
        ['cloud_base_back', [-0.10 * S, L.baseY - 0.01 * S, -L.depthZ * 0.28], L.rBasePuff * 0.90, [1.30, 0.58, 0.98], 71]
    ];
    for (const [name, pos, rad, scl, seedVal] of basePuffs) {
        const geo = makeSmoothBlob(rad, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.1, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: seedVal });
        const m = makeMesh(name, geo, matBase);
        m.position.set(pos[0], pos[1], pos[2]);
        floatPivot.add(m);
        geo.dispose();
    }

    const underPuffs = [
        ['cloud_under_l', [0.28 * S, L.baseY - 0.09 * S, 0.08 * S], L.rBasePuff * 0.72, [1.32, 0.46, 1.02], 83],
        ['cloud_under_r', [-0.30 * S, L.baseY - 0.08 * S, -0.06 * S], L.rBasePuff * 0.74, [1.28, 0.48, 1.04], 97]
    ];
    for (const [name, pos, rad, scl, seedVal] of underPuffs) {
        const geo = makeSmoothBlob(rad, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.4, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: seedVal });
        const m = makeMesh(name, geo, matUnder);
        m.position.set(pos[0], pos[1], pos[2]);
        floatPivot.add(m);
        geo.dispose();
    }

    const bodyPuffs = [
        ['cloud_body_hero', [0.14 * S, L.bodyY + 0.08 * S, 0.02 * S], L.rMainPuff, [1.10, 0.96, 1.04], 101],
        ['cloud_body_west', [-0.42 * S, L.bodyY + 0.02 * S, 0.04 * S], L.rSidePuff * 1.08, [1.08, 0.90, 1.02], 113],
        ['cloud_body_east', [0.58 * S, L.bodyY - 0.02 * S, -0.04 * S], L.rSidePuff * 0.96, [1.05, 0.86, 0.98], 127],
        ['cloud_body_front', [-0.08 * S, L.bodyY - 0.04 * S, 0.28 * S], L.rSidePuff * 0.92, [1.14, 0.82, 0.92], 139],
        ['cloud_body_back', [0.06 * S, L.bodyY - 0.03 * S, -0.28 * S], L.rSidePuff * 0.94, [1.16, 0.84, 0.94], 149]
    ];
    for (const [idx, [name, pos, rad, scl, seedVal]] of bodyPuffs.entries()) {
        const geo = makeSmoothBlob(rad, { wSeg: 16, hSeg: 12, amp: 0.075, freq: 2.2, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: seedVal });
        const m = makeMesh(name, geo, matCrown);
        m.position.set(pos[0], pos[1], pos[2]);
        if (idx === 0) markNamedPart(m);
        floatPivot.add(m);
        geo.dispose();
    }

    const crownConfigs = [
        [
            ['cloud_crown_t1_a', [0.22 * S, L.crownY, -0.04 * S], L.rCrownPuff * 1.06, [1.04, 0.94, 1.02], 163],
            ['cloud_crown_t1_b', [-0.26 * S, L.crownY - 0.06 * S, 0.08 * S], L.rCrownPuff * 0.90, [1.02, 0.88, 0.98], 179]
        ],
        [
            ['cloud_crown_t2_a', [0.04 * S, L.crownY + 0.20 * S, 0.02 * S], L.rCrownPuff * 0.92, [1.06, 0.98, 1.00], 191],
            ['cloud_crown_t2_b', [-0.52 * S, L.bodyY + 0.16 * S, -0.10 * S], L.rCrownPuff * 0.82, [1.00, 0.90, 0.96], 211]
        ],
        [
            ['cloud_crown_t3_a', [0.24 * S, L.crownY + 0.34 * S, -0.06 * S], L.rCrownPuff * 0.78, [1.02, 0.96, 1.00], 227],
            ['cloud_crown_t3_b', [0.64 * S, L.bodyY + 0.14 * S, 0.12 * S], L.rCrownPuff * 0.72, [0.98, 0.86, 0.96], 241]
        ]
    ];
    for (let t = 0; t < puffTiers; t++) {
        for (const [name, pos, rad, scl, seedVal] of crownConfigs[t]) {
            const geo = makeSmoothBlob(rad, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.3, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: seedVal });
            const m = makeMesh(name, geo, matCrown);
            m.position.set(pos[0], pos[1], pos[2]);
            floatPivot.add(m);
            geo.dispose();
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 1.1 }
    }));

    const weatherPivot = markNamedPart(mountPivotAtLocal('weather_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: weatherFeature === 'storm_bolt' ? 12 : 6, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.9 }
    }));

    if (weatherFeature === 'clear_wisps') {
        const wispSpecs = [
            ['cloud_wisp_1', [L.halfSpanX * 0.96, L.baseY + 0.06 * S, 0.18 * S], 1.15, 251],
            ['cloud_wisp_2', [-L.halfSpanX * 0.94, L.baseY + 0.14 * S, -0.16 * S], 0.95, 263],
            ['cloud_wisp_3', [0.34 * S, L.crownY + 0.18 * S * puffTiers, -0.34 * S], 0.82, 277]
        ];
        for (const [wName, wPos, wScale, wSeed] of wispSpecs) {
            const wGeo = makeSmoothBlob(L.rWispPuff * wScale, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.38, scaleY: 0.68, scaleZ: 1.0, seed: wSeed });
            const wMesh = makeMesh(wName, wGeo, matCrown);
            wMesh.position.set(wPos[0], wPos[1], wPos[2]);
            wMesh.userData.allowFloat = true;
            weatherPivot.add(wMesh);
            wGeo.dispose();
        }

        const sunOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.14 * S, 1));
        const sunPair = makeVolumetricShellPair('cloud_sun_mote', sunOrbGeo, matCore, matHalo, { coreScale: 0.72 });
        sunPair.group.position.set(L.halfSpanX * 0.42, L.crownY + 0.24 * S, -0.22 * S);
        sunPair.coreMesh.userData.allowFloat = true;
        sunPair.haloMesh.userData.allowFloat = true;
        corePivot.add(sunPair.group);
        sunOrbGeo.dispose();
    } else if (weatherFeature === 'rain_drops') {
        const dropPts = [
            [0, -0.095 * S],
            [0.036 * S, -0.082 * S],
            [L.rDrop, -0.036 * S],
            [0.044 * S, 0.020 * S],
            [0.018 * S, 0.072 * S],
            [0, 0.105 * S]
        ];
        const dropGeo = makeLatheProfile(dropPts, 12);
        const dropLayout = [
            [-0.48 * S, L.dropTopY - 0.14 * S, 0.16 * S, 1.0],
            [-0.16 * S, L.dropTopY - 0.34 * S, -0.14 * S, 0.92],
            [0.14 * S, L.dropTopY - 0.18 * S, 0.22 * S, 1.08],
            [0.44 * S, L.dropTopY - 0.30 * S, -0.06 * S, 0.95],
            [-0.28 * S, L.dropTopY - 0.48 * S, 0.08 * S, 0.86],
            [0.24 * S, L.dropTopY - 0.46 * S, -0.20 * S, 0.90]
        ];
        for (const [di, [dx, dy, dz, dScale]] of dropLayout.entries()) {
            const drop = makeMesh(`cloud_raindrop_${di + 1}`, dropGeo, matDrop);
            drop.position.set(dx, dy, dz);
            drop.scale.setScalar(dScale);
            drop.userData.allowFloat = true;
            weatherPivot.add(drop);
        }
        dropGeo.dispose();

        for (let a = 0; a < 2; a++) {
            const arcGeo = makeShockwaveRingGeo(0.32 * S, 0.56 * S, 0.16 * S, { arcDeg: 118, startDeg: a * 180 + 25, waveCount: 2 });
            const arcMesh = makeMesh(`cloud_mist_arc_${a + 1}`, arcGeo, matVeilMask, false);
            arcMesh.position.set(0, L.dropTopY - 0.06 * S, 0);
            arcMesh.userData.allowFloat = true;
            weatherPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const wispGeo = makeSmoothBlob(L.rWispPuff, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.0, seed: 293 });
        for (const [wi, wx, wz] of [[1, L.halfSpanX * 0.92, 0.14 * S], [2, -L.halfSpanX * 0.90, -0.14 * S]]) {
            const w = makeMesh(`cloud_rain_wisp_${wi}`, wispGeo, matBase);
            w.position.set(wx, L.baseY + 0.08 * S, wz);
            w.userData.allowFloat = true;
            weatherPivot.add(w);
        }
        wispGeo.dispose();
    } else {
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 1));
        const stormCore = makeVolumetricShellPair('cloud_storm_core', coreGeo, matCore, matHalo, { coreScale: 0.72 });
        stormCore.coreMesh.userData.allowFloat = true;
        stormCore.haloMesh.userData.allowFloat = true;
        corePivot.add(stormCore.group);
        coreGeo.dispose();

        const boltMainGeo = makeLightningBoltGeo([0.04 * S, L.baseY - 0.04 * S, 0.02 * S], [-0.14 * S, L.boltDropY, 0.08 * S], {
            segments: 7, jaggedness: 0.16 * S, radius: 0.036 * S, branches: 2, seed: 307
        });
        const boltMain = markNamedPart(makeMesh('cloud_lightning_main', boltMainGeo, matCore, false));
        boltMain.userData.allowFloat = true;
        weatherPivot.add(boltMain);
        boltMainGeo.dispose();

        const boltSideGeo = makeLightningBoltGeo([-0.24 * S, L.baseY - 0.02 * S, -0.06 * S], [-0.42 * S, L.boltDropY * 0.76, -0.16 * S], {
            segments: 5, jaggedness: 0.12 * S, radius: 0.024 * S, branches: 1, seed: 317
        });
        const boltSide = makeMesh('cloud_lightning_branch', boltSideGeo, matCore, false);
        boltSide.userData.allowFloat = true;
        weatherPivot.add(boltSide);
        boltSideGeo.dispose();

        for (let a = 0; a < 2; a++) {
            const arcGeo = makeShockwaveRingGeo(0.28 * S, 0.54 * S, 0.14 * S, { arcDeg: 112, startDeg: a * 180 + 15, waveCount: 3 });
            const arcMesh = makeMesh(`cloud_storm_arc_${a + 1}`, arcGeo, matVeilMask, false);
            arcMesh.position.set(0, L.baseY - 0.14 * S, 0);
            arcMesh.userData.allowFloat = true;
            weatherPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
        for (const [si, sx, sy, sz] of [[1, 0.38 * S, L.dropTopY - 0.22 * S, 0.16 * S], [2, -0.44 * S, L.dropTopY - 0.28 * S, 0.12 * S]]) {
            const sp = makeMesh(`cloud_storm_shard_${si}`, sparkGeo, matDrop);
            sp.position.set(sx, sy, sz);
            sp.rotation.set(0.3, si * 1.1, 0.2);
            sp.userData.allowFloat = true;
            weatherPivot.add(sp);
        }
        sparkGeo.dispose();
    }

    addSocket('vfx_origin', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(floatPivot, { name: 'col_cloud_body', type: 'box', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
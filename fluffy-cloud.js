// Asset: fluffy_cloud | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cumulus cloud with layered billows, curl tails, vapor skirt, and toggleable weather accents.
// Rig: handheld_showcase (float_pivot bobber + core_pivot energy heart + accent_orbit_pivot) | Pivot: center | Locked

export const meta = {
    id: 'fluffy_cloud',
    name: 'Fluffy Cloud',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'sky_cloud', 'bobbing_float', 'night_glow'],
    sceneTags: ['cloud', 'fluffy', 'weather', 'sky', 'vfx', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'daylight_cumulus', options: ['daylight_cumulus', 'sunset_peach', 'storm_nimbus', 'aurora_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cloudSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        puffDensity: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        weatherAccent: { type: 'select', group: 'structure', default: 'sunburst_motes', options: ['none', 'sunburst_motes', 'rain_drops', 'storm_bolt'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sunlit Cumulus', values: { colorway: 'daylight_cumulus', accentColor: '', cloudSpan: 1.15, puffDensity: 3, weatherAccent: 'sunburst_motes', nightMode: false } },
        compact_min: { label: 'Mini Wisp Puff', values: { colorway: 'daylight_cumulus', accentColor: '', cloudSpan: 0.85, puffDensity: 1, weatherAccent: 'none', nightMode: false } },
        grand_max: { label: 'Grand Thunderhead', values: { colorway: 'storm_nimbus', accentColor: '#00E5FF', cloudSpan: 1.45, puffDensity: 3, weatherAccent: 'storm_bolt', nightMode: false } },
        night_or_state: { label: 'Moonlit Shower', values: { colorway: 'aurora_mint', accentColor: '#00E5FF', cloudSpan: 1.15, puffDensity: 2, weatherAccent: 'rain_drops', nightMode: true } },
        alt_silhouette: { label: 'Sunset Peach Drift', values: { colorway: 'sunset_peach', accentColor: '#FF9E2C', cloudSpan: 1.30, puffDensity: 2, weatherAccent: 'sunburst_motes', nightMode: false } }
    },
    relatedAssets: ['stylized_rainbow_arch', 'stylized_sun_emblem', 'stylized_storm_tornado', 'stylized_rain_puddle_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['daylight_cumulus', 'sunset_peach', 'storm_nimbus', 'aurora_mint'], 'daylight_cumulus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cloudSpan = clamp(options.cloudSpan, 0.85, 1.45, 1.15);
    const puffDensity = clampInt(options.puffDensity, 1, 3, 3);
    const weatherAccent = pick(options.weatherAccent, ['none', 'sunburst_motes', 'rain_drops', 'storm_bolt'], 'sunburst_motes');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cloudSpan, puffDensity, weatherAccent, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        daylight_cumulus: {
            main: '#F5F9FF',
            cream: '#FFFDF7',
            shadow: '#B7CBE3',
            metal: '#E6B84C',
            rain: '#5AC8FA',
            glow: '#FFCA4B',
            ramp: ['#FFFFFF', '#FFF5C2', '#8FD3F4', '#4A6FA5']
        },
        sunset_peach: {
            main: '#FFE5D9',
            cream: '#FFF6E8',
            shadow: '#C98A9E',
            metal: '#F2A24B',
            rain: '#FF8A80',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFE0A3', '#FF8E6E', '#7A3E65']
        },
        storm_nimbus: {
            main: '#7D899C',
            cream: '#A9B6C9',
            shadow: '#3D4657',
            metal: '#7AC4E8',
            rain: '#38BDF8',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#1D2948']
        },
        aurora_mint: {
            main: '#E4FBF5',
            cream: '#F5FFFC',
            shadow: '#6D98B3',
            metal: '#7CE8C8',
            rain: '#4BE3D8',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#A8FFEE', '#2DD4BF', '#1E3A5F']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.daylight_cumulus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = cloudSpan;
    const L = strictLayout({
        S,
        puffDensity,
        bellyY: -0.18 * S,
        coreY: -0.02 * S,
        topY: 0.72 * S,
        rUnder: 0.56 * S,
        rHero: 0.44 * S,
        rLobe: 0.34 * S,
        rSub: 0.25 * S,
        rWisp: 0.11 * S,
        orbitR: 0.96 * S,
        dropBaseY: -0.44 * S
    });

    const texVapor = makeVfxAlphaGradient('soft_smoke_puff', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBolt = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matCloudMain = makeMat('mat_cloud_main', 'primary_surface', {
        color: pal.main, roughness: 0.88, metalness: 0.0,
        aoMode: colorway === 'sunset_peach' ? 'warm' : 'cool',
        aoAxis: 'y', aoBottom: 0.68, aoTop: 1.04
    });
    const matCloudCream = makeMat('mat_cloud_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.84, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.76, aoTop: 1.05
    });
    const matCloudShadow = makeMat('mat_cloud_shadow', 'secondary_trim', {
        color: pal.shadow, roughness: 0.90, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.60, aoTop: 0.96
    });
    const matAccentMetal = makeMat('mat_cloud_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRainDrop = makeMat('mat_cloud_rain', 'glass_clear', {
        color: pal.rain, roughness: 0.10, metalness: 0.14,
        clearcoat: 0.9, clearcoatRoughness: 0.08
    });
    const matVaporMask = makeMat('mat_cloud_vapor_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVapor, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.42, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.88 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.88, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_cloud_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_cloud_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0,
        transparent: true, opacity: 0.26,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matBoltGlow = makeMat('mat_cloud_bolt_glow', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, alphaTest: 0.35,
        roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerMaterialEffect(matVaporMask, { scrollUV: [0.16, 0], pulseHz: 0.75, pulseAmpRange: [0.82, 1.15] });
    registerMaterialEffect(matBoltGlow, { scrollUV: [0, -1.6], pulseHz: 2.2, pulseAmpRange: [0.72, 1.38] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.daylight_cumulus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_main) matByName.mat_cloud_main.color.set(p.main);
        if (matByName.mat_cloud_cream) matByName.mat_cloud_cream.color.set(p.cream);
        if (matByName.mat_cloud_shadow) matByName.mat_cloud_shadow.color.set(p.shadow);
        if (matByName.mat_cloud_gold) matByName.mat_cloud_gold.color.set(p.metal);
        if (matByName.mat_cloud_rain) matByName.mat_cloud_rain.color.set(p.rain);
        for (const [mName, dInt, nInt] of [
            ['mat_cloud_vapor_mask', 0.18, 0.88],
            ['mat_cloud_core_solid', 0.35, 1.45],
            ['mat_cloud_halo_blend', 0.25, 1.15],
            ['mat_cloud_bolt_glow', 0.95, 1.75]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: {
            spinRpm: 0,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion?.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion?.bobHz || 0.65
        }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.1 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.18 * S, 1));
    const coreShell = makeVolumetricShellPair('cloud_core_heart', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    corePivot.add(coreShell.group);
    coreGeo.dispose();

    const addPuff = (name, r, pos, scaleXYZ, mat, seedOffset, ampVal = 0.075) => {
        const g = makeSmoothBlob(r, {
            wSeg: 14, hSeg: 10, amp: ampVal, freq: 2.1,
            scaleX: scaleXYZ[0], scaleY: scaleXYZ[1], scaleZ: scaleXYZ[2],
            seed: seedOffset
        });
        const m = makeMesh(name, g, mat);
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
        floatPivot.add(m);
        g.dispose();
        return m;
    };

    markNamedPart(addPuff('cloud_underbelly_slab', L.rUnder, [0, L.bellyY, 0], [1.58, 0.44, 1.02], matCloudMain, 101, 0.055));
    markNamedPart(addPuff('cloud_under_shadow_cushion', L.rUnder * 0.88, [0.02 * S, L.bellyY - 0.08 * S, -0.02 * S], [1.46, 0.30, 0.92], matCloudShadow, 102, 0.05));

    markNamedPart(addPuff('cloud_crown_hero', L.rHero, [0.10 * S, 0.24 * S, 0.04 * S], [1.14, 1.02, 1.06], matCloudCream, 103, 0.07));
    markNamedPart(addPuff('cloud_peak_top', L.rLobe * 0.92, [-0.20 * S, 0.36 * S, -0.06 * S], [1.06, 0.96, 1.02], matCloudCream, 104, 0.075));
    markNamedPart(addPuff('cloud_lobe_l', L.rLobe * 1.06, [0.58 * S, 0.02 * S, -0.03 * S], [1.12, 0.88, 0.98], matCloudMain, 105, 0.07));
    markNamedPart(addPuff('cloud_lobe_r', L.rLobe * 1.02, [-0.56 * S, 0.04 * S, 0.04 * S], [1.08, 0.86, 0.96], matCloudMain, 106, 0.07));
    markNamedPart(addPuff('cloud_lobe_front', L.rLobe * 0.92, [-0.14 * S, -0.02 * S, 0.32 * S], [1.16, 0.82, 0.90], matCloudMain, 107, 0.065));
    markNamedPart(addPuff('cloud_lobe_back', L.rLobe * 0.94, [0.18 * S, 0.06 * S, -0.32 * S], [1.14, 0.86, 0.92], matCloudMain, 108, 0.065));
    addPuff('cloud_lobe_rear_r', L.rSub * 1.12, [-0.38 * S, 0.00 * S, -0.26 * S], [1.06, 0.82, 0.94], matCloudMain, 109, 0.065);
    addPuff('cloud_crest_front_l', L.rSub * 1.08, [0.34 * S, 0.16 * S, 0.24 * S], [1.04, 0.88, 0.96], matCloudCream, 110, 0.07);
    addPuff('cloud_base_cushion_l', L.rSub * 1.04, [0.44 * S, L.bellyY - 0.02 * S, 0.18 * S], [1.18, 0.56, 0.92], matCloudShadow, 111, 0.055);
    addPuff('cloud_base_cushion_r', L.rSub * 1.04, [-0.46 * S, L.bellyY - 0.02 * S, -0.14 * S], [1.16, 0.56, 0.92], matCloudShadow, 112, 0.055);

    const curlPtsL = [
        [0.64 * S, -0.08 * S, -0.10 * S],
        [0.86 * S, -0.04 * S, -0.16 * S],
        [0.98 * S, 0.08 * S, -0.08 * S],
        [0.92 * S, 0.18 * S, 0.02 * S]
    ];
    const curlGeoL = makeTaperedTube(curlPtsL, [0.15 * S, 0.11 * S, 0.075 * S, 0.035 * S], 14, 8, { capEnds: true });
    const curlL = markNamedPart(makeMesh('cloud_swirl_curl_l', curlGeoL, matCloudCream));
    floatPivot.add(curlL);
    curlGeoL.dispose();

    const curlPtsR = [
        [-0.62 * S, -0.06 * S, 0.12 * S],
        [-0.84 * S, -0.02 * S, 0.18 * S],
        [-0.94 * S, 0.10 * S, 0.08 * S],
        [-0.86 * S, 0.18 * S, -0.02 * S]
    ];
    const curlGeoR = makeTaperedTube(curlPtsR, [0.14 * S, 0.105 * S, 0.07 * S, 0.032 * S], 14, 8, { capEnds: true });
    const curlR = markNamedPart(makeMesh('cloud_swirl_curl_r', curlGeoR, matCloudCream));
    floatPivot.add(curlR);
    curlGeoR.dispose();

    if (puffDensity >= 2) {
        addPuff('cloud_rim_puff_fl', L.rSub * 0.92, [0.22 * S, -0.08 * S, 0.42 * S], [1.10, 0.72, 0.86], matCloudMain, 121, 0.065);
        addPuff('cloud_rim_puff_br', L.rSub * 0.94, [-0.10 * S, 0.18 * S, -0.34 * S], [1.08, 0.88, 0.92], matCloudCream, 122, 0.07);
        addPuff('cloud_rim_puff_fr', L.rSub * 0.86, [-0.44 * S, 0.14 * S, 0.22 * S], [1.02, 0.84, 0.94], matCloudCream, 123, 0.07);
        addPuff('cloud_rim_puff_bl', L.rSub * 0.88, [0.46 * S, 0.16 * S, -0.24 * S], [1.06, 0.86, 0.92], matCloudMain, 124, 0.07);
    }

    if (puffDensity >= 3) {
        addPuff('cloud_tuft_crown_r', L.rSub * 0.74, [-0.36 * S, 0.30 * S, 0.08 * S], [1.04, 0.92, 0.96], matCloudCream, 131, 0.075);
        addPuff('cloud_tuft_crown_l', L.rSub * 0.76, [0.38 * S, 0.32 * S, -0.04 * S], [1.06, 0.90, 0.96], matCloudCream, 132, 0.075);
        addPuff('cloud_tuft_back_mid', L.rSub * 0.78, [0.02 * S, -0.06 * S, -0.44 * S], [1.14, 0.72, 0.84], matCloudShadow, 133, 0.06);
        addPuff('cloud_tuft_front_low', L.rSub * 0.74, [-0.28 * S, -0.14 * S, 0.38 * S], [1.12, 0.64, 0.84], matCloudShadow, 134, 0.06);

        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(0.76 * S, 1.04 * S, 0.14 * S, {
                arcDeg: 98, startDeg: a * 120 + 18, waveCount: 3, waveAmp: 0.03 * S
            });
            const arcMesh = makeMesh(`cloud_vapor_arc_${a + 1}`, arcGeo, matVaporMask, false);
            arcMesh.position.set(0, L.bellyY + 0.04 * S, 0);
            arcMesh.userData.allowFloat = true;
            floatPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    const accentOrbitPivot = markNamedPart(mountPivotAtLocal('accent_orbit_pivot', floatPivot, [0, 0.02 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 11, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.9 }
    }));

    const wispCount = puffDensity >= 3 ? 4 : 2;
    const wispGeo = makeSmoothBlob(L.rWisp, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.32, scaleY: 0.78, scaleZ: 1.05, seed: 201 });
    for (let w = 0; w < wispCount; w++) {
        const ang = (w / wispCount) * Math.PI * 2 + 0.45;
        const rad = L.orbitR * (w % 2 === 0 ? 1.04 : 0.92);
        const wisp = makeMesh(`cloud_wisp_orb_${w + 1}`, wispGeo, w % 2 === 0 ? matCloudCream : matCloudMain);
        wisp.position.set(Math.cos(ang) * rad, (w % 2 === 0 ? 0.18 : -0.10) * S, Math.sin(ang) * rad * 0.76);
        wisp.scale.setScalar(w < 2 ? 1.0 : 0.76);
        wisp.userData.allowFloat = true;
        accentOrbitPivot.add(wisp);
    }
    wispGeo.dispose();

    if (weatherAccent === 'sunburst_motes') {
        const sunMedallionGeo = makeLatheProfile([
            [0, -0.06 * S], [0.16 * S, -0.05 * S], [0.22 * S, 0], [0.16 * S, 0.05 * S], [0, 0.06 * S]
        ], 18);
        sunMedallionGeo.rotateX(Math.PI * 0.5);
        const sunMedallion = markNamedPart(makeMesh('cloud_sun_emblem', bakeConvexEdgeHighlight(sunMedallionGeo), matAccentMetal));
        sunMedallion.position.set(-0.46 * S, 0.38 * S, -0.22 * S);
        sunMedallion.rotation.set(-0.12, -0.35, 0.15);
        floatPivot.add(sunMedallion);
        sunMedallionGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
        for (let m = 0; m < 5; m++) {
            const ma = (m / 5) * Math.PI * 2 + 0.2;
            const mote = makeMesh(`cloud_sun_mote_${m + 1}`, moteGeo, m % 2 === 0 ? matAccentMetal : matCoreSolid, false);
            mote.position.set(Math.cos(ma) * 0.88 * S, (0.28 + (m % 2) * 0.18) * S, Math.sin(ma) * 0.68 * S);
            mote.rotation.set(0.35, ma, 0.22);
            mote.userData.allowFloat = true;
            accentOrbitPivot.add(mote);
        }
        moteGeo.dispose();
    } else if (weatherAccent === 'rain_drops') {
        const dropGeo = makeLatheProfile([
            [0, -0.11 * S],
            [0.052 * S, -0.08 * S],
            [0.064 * S, -0.02 * S],
            [0.044 * S, 0.04 * S],
            [0.016 * S, 0.10 * S],
            [0, 0.13 * S]
        ], 12);
        const dropCoords = [
            [-0.42 * S, L.dropBaseY - 0.04 * S, 0.14 * S],
            [-0.14 * S, L.dropBaseY - 0.22 * S, 0.24 * S],
            [0.18 * S, L.dropBaseY - 0.08 * S, 0.16 * S],
            [0.44 * S, L.dropBaseY - 0.18 * S, -0.06 * S],
            [-0.24 * S, L.dropBaseY - 0.14 * S, -0.18 * S],
            [0.08 * S, L.dropBaseY - 0.28 * S, -0.14 * S]
        ];
        for (let d = 0; d < dropCoords.length; d++) {
            const [dx, dy, dz] = dropCoords[d];
            const drop = makeMesh(`cloud_rain_drop_${d + 1}`, dropGeo, matRainDrop);
            drop.position.set(dx, dy, dz);
            drop.rotation.z = -0.10;
            drop.userData.allowFloat = true;
            floatPivot.add(drop);
        }
        dropGeo.dispose();
    } else if (weatherAccent === 'storm_bolt') {
        const boltGeo1 = makeLightningBoltGeo(
            [-0.12 * S, L.bellyY - 0.02 * S, 0.06 * S],
            [-0.26 * S, L.bellyY - 0.72 * S, 0.12 * S],
            { segments: 7, jaggedness: 0.13 * S, radius: 0.036 * S, branches: 2, seed: 301 }
        );
        const bolt1 = markNamedPart(makeMesh('cloud_storm_bolt_1', boltGeo1, matBoltGlow, false));
        bolt1.userData.allowFloat = true;
        floatPivot.add(bolt1);
        boltGeo1.dispose();

        const boltGeo2 = makeLightningBoltGeo(
            [0.24 * S, L.bellyY - 0.04 * S, -0.08 * S],
            [0.34 * S, L.bellyY - 0.56 * S, -0.04 * S],
            { segments: 6, jaggedness: 0.11 * S, radius: 0.028 * S, branches: 1, seed: 309 }
        );
        const bolt2 = makeMesh('cloud_storm_bolt_2', boltGeo2, matBoltGlow, false);
        bolt2.userData.allowFloat = true;
        floatPivot.add(bolt2);
        boltGeo2.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
        for (let sp = 0; sp < 3; sp++) {
            const sa = sp * 2.1 + 0.5;
            const spark = makeMesh(`cloud_storm_spark_${sp + 1}`, sparkGeo, matCoreSolid, false);
            spark.position.set(Math.cos(sa) * 0.42 * S, L.bellyY - (0.28 + sp * 0.12) * S, Math.sin(sa) * 0.28 * S);
            spark.userData.allowFloat = true;
            floatPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('top_stack', floatPivot, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(floatPivot, { name: 'col_cloud_body', type: 'box', parentNode: floatPivot, layer: 'prop' });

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
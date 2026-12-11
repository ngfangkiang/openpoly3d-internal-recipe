// Asset: poof_smoke_cloud | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Stylized multi-lobed cartoon poof smoke cloud with swirling MASK wisps, curls, and comic sparks.
// glTF 2.0 zero-sort-flicker hybrid: opaque sculpted puffs + MASK cutout ribbons + single BLEND core halo.

export const meta = {
    id: 'poof_smoke_cloud',
    name: 'Poof Smoke Cloud',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['impact_vfx', 'rotary_vfx', 'night_beacon'],
    sceneTags: ['vfx', 'smoke', 'poof', 'cloud', 'cartoon', 'burst', 'ninja'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cartoon_cream', options: ['cartoon_cream', 'ninja_slate', 'magic_lavender', 'dust_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        puffDensity: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        sparkCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasBurstRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cartoon Cream Poof', values: { colorway: 'cartoon_cream', accentColor: '', radius: 1.0, puffDensity: 8, sparkCount: 6, hasBurstRing: true, nightMode: false } },
        compact_min: { label: 'Compact Dust Puff', values: { colorway: 'dust_sand', accentColor: '', radius: 0.75, puffDensity: 6, sparkCount: 4, hasBurstRing: false, nightMode: false } },
        grand_max: { label: 'Grand Ninja Smoke Bomb', values: { colorway: 'ninja_slate', accentColor: '', radius: 1.35, puffDensity: 10, sparkCount: 8, hasBurstRing: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Poof', values: { colorway: 'magic_lavender', accentColor: '#00E5FF', radius: 1.05, puffDensity: 8, sparkCount: 6, hasBurstRing: true, nightMode: true } },
        alt_silhouette: { label: 'Dense Slate Cloud', values: { colorway: 'ninja_slate', accentColor: '#FF9E2C', radius: 1.20, puffDensity: 10, sparkCount: 4, hasBurstRing: false, nightMode: false } }
    },
    relatedAssets: ['cartoon_explosion_burst', 'magic_sparkle_aura', 'dash_dust_trail', 'smoke_bomb_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeTaperedTube, makeBeveledExtrude,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeSlashArcGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cartoon_cream', 'ninja_slate', 'magic_lavender', 'dust_sand'], 'cartoon_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const puffDensity = clampInt(options.puffDensity, 6, 10, 8);
    const sparkCount = clampInt(options.sparkCount, 4, 8, 6);
    const hasBurstRing = options.hasBurstRing !== undefined ? Boolean(options.hasBurstRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, puffDensity, sparkCount, hasBurstRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cartoon_cream: {
            cloud: '#F7F2E8',
            curl: '#D7D0C4',
            shadow: '#645E6E',
            spark: '#F2B84B',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF4D6', '#D8CFC2', '#645E6E']
        },
        ninja_slate: {
            cloud: '#B9C4D0',
            curl: '#768394',
            shadow: '#363E4A',
            spark: '#E8EEF5',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#CFE8FF', '#6F849C', '#2A313D']
        },
        magic_lavender: {
            cloud: '#EBDDF8',
            curl: '#B495D8',
            shadow: '#543A78',
            spark: '#FF70A6',
            glow: '#FF3B6B',
            ramp: ['#FFFFFF', '#F7C6FF', '#A765E8', '#3B1B63']
        },
        dust_sand: {
            cloud: '#E8D5B5',
            curl: '#C2A378',
            shadow: '#6E553A',
            spark: '#F2C15A',
            glow: '#FF9E2C',
            ramp: ['#FFF8EB', '#F0D3A0', '#B38956', '#543C24']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cartoon_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rCore: radius * 0.44,
        rBelly: radius * 0.36,
        rLobeBase: radius * 0.28,
        rRingInner: radius * 0.56,
        rRingOuter: radius * 0.94,
        rSparkOrbit: radius * 0.86,
        rOrb: radius * 0.24,
        rStar: radius * 0.095,
        puffDensity,
        sparkCount,
        hasBurstRing
    });

    const texWisp = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSlash = makeVfxAlphaGradient('slash_crescent', { size: 128, wrap: 'clamp', steps: 4, colorRamp: pal.ramp });

    const matCloudMain = makeMat('mat_poof_cloud_main', 'primary_surface', {
        color: pal.cloud, roughness: 0.80, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.76, aoTop: 1.04
    });
    const matCloudCurl = makeMat('mat_poof_cloud_curl', 'secondary_trim', {
        color: pal.curl, roughness: 0.64, metalness: 0.02,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.02
    });
    const matCloudShadow = makeMat('mat_poof_cloud_shadow', 'stone_mineral', {
        color: pal.shadow, roughness: 0.90, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.68, aoTop: 0.96
    });
    const matSparkAccent = makeMat('mat_poof_spark_accent', 'metal_hardware', {
        color: pal.spark, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.84,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matWispMask = makeMat('mat_poof_wisp_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matBurstMask = makeMat('mat_poof_burst_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSlash, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_poof_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_poof_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.4, -0.3], pulseHz: 1.4, pulseAmpRange: [0.78, 1.24] };
    registerMaterialEffect(matWispMask, {
        scrollUV: [0.42, -0.28],
        pulseHz: fxPreset.pulseHz || 1.4,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.78, 1.24]
    });
    registerMaterialEffect(matBurstMask, {
        scrollUV: [0.65, 0],
        pulseHz: (fxPreset.pulseHz || 1.4) * 1.15,
        pulseAmpRange: [0.74, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cartoon_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_poof_cloud_main) matByName.mat_poof_cloud_main.color.set(p.cloud);
        if (matByName.mat_poof_cloud_curl) matByName.mat_poof_cloud_curl.color.set(p.curl);
        if (matByName.mat_poof_cloud_shadow) matByName.mat_poof_cloud_shadow.color.set(p.shadow);
        if (matByName.mat_poof_spark_accent) matByName.mat_poof_spark_accent.color.set(p.spark);
        if (matByName.mat_poof_halo_blend) matByName.mat_poof_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_poof_spark_accent', 0.18, 0.85],
            ['mat_poof_wisp_mask', 0.35, 1.25],
            ['mat_poof_burst_mask', 0.45, 1.40],
            ['mat_poof_core_solid', 0.60, 1.55],
            ['mat_poof_halo_blend', 0.38, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const idle = roleProfile.idleMotion || { spinRpm: 16, bobAmpMeters: 0.05, bobHz: 0.9 };

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: idle.bobAmpMeters || 0.05, bobHz: idle.bobHz || 0.9 }
    }));

    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.2, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.04, seed: 11 });
    const coreMesh = markNamedPart(makeMesh('poof_core_main', coreGeo, matCloudMain));
    coreMesh.userData.allowFloat = true;
    floatPivot.add(coreMesh);
    coreGeo.dispose();

    const bellyGeo = makeSmoothBlob(L.rBelly, { wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.0, scaleX: 1.22, scaleY: 0.68, scaleZ: 1.18, seed: 23 });
    const bellyMesh = markNamedPart(makeMesh('poof_belly_shadow', bellyGeo, matCloudShadow));
    bellyMesh.position.set(0, -L.R * 0.24, 0);
    bellyMesh.userData.allowFloat = true;
    floatPivot.add(bellyMesh);
    bellyGeo.dispose();

    const lobeLayouts = [
        [0.34, 0.18, 0.22, 1.12, 1.04, 1.06],
        [-0.36, 0.14, 0.20, 1.06, 0.98, 1.04],
        [0.06, 0.36, 0.14, 1.02, 1.10, 0.96],
        [-0.22, 0.30, -0.26, 0.98, 1.02, 1.04],
        [0.32, 0.06, -0.28, 1.08, 0.96, 1.02],
        [-0.08, -0.14, 0.34, 1.04, 0.88, 1.02],
        [0.18, -0.16, -0.34, 0.96, 0.86, 1.00],
        [-0.38, -0.06, -0.14, 0.94, 0.92, 0.98],
        [0.24, 0.32, -0.08, 0.86, 0.92, 0.88],
        [-0.14, 0.12, -0.38, 0.90, 0.88, 0.94]
    ];

    for (let i = 0; i < L.puffDensity; i++) {
        const [lx, ly, lz, sx, sy, sz] = lobeLayouts[i];
        const rLobe = L.rLobeBase * (0.86 + (i % 3) * 0.12);
        const lobeGeo = makeSmoothBlob(rLobe, {
            wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.3 + (i % 3) * 0.25,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17
        });
        const useShade = (i % 4 === 3);
        const lobeMesh = makeMesh(`poof_lobe_${i + 1}`, lobeGeo, useShade ? matCloudCurl : matCloudMain);
        lobeMesh.position.set(lx * L.R, ly * L.R, lz * L.R);
        lobeMesh.rotation.set((rand() - 0.5) * 0.24, (rand() - 0.5) * 0.36, (rand() - 0.5) * 0.22);
        lobeMesh.userData.allowFloat = true;
        floatPivot.add(lobeMesh);
        lobeGeo.dispose();
    }

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1));
    const energyCore = makeVolumetricShellPair('poof_energy_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    energyCore.group.position.set(0.05 * L.R, 0.14 * L.R, 0.18 * L.R);
    energyCore.coreMesh.userData.allowFloat = true;
    energyCore.haloMesh.userData.allowFloat = true;
    floatPivot.add(energyCore.group);
    orbGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -(idle.spinRpm || 16), spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + 0.35;
        const dirY = c % 2 === 0 ? 1 : -1;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [
            [ca * L.rRingInner * 0.72, dirY * 0.04 * L.R, sa * L.rRingInner * 0.72],
            [Math.cos(ang + 0.35) * L.rRingInner * 1.08, dirY * 0.18 * L.R, Math.sin(ang + 0.35) * L.rRingInner * 1.08],
            [Math.cos(ang + 0.75) * L.rRingInner * 1.24, dirY * 0.28 * L.R, Math.sin(ang + 0.75) * L.rRingInner * 1.24],
            [Math.cos(ang + 1.12) * L.rRingInner * 1.06, dirY * 0.18 * L.R, Math.sin(ang + 1.12) * L.rRingInner * 1.06]
        ];
        const curlGeo = makeTaperedTube(pts, [0.095 * L.R, 0.072 * L.R, 0.046 * L.R, 0.018 * L.R], 12, 8, {
            profile: 'round', capEnds: true
        });
        const curlMesh = makeMesh(`poof_curl_${c + 1}`, curlGeo, matCloudCurl);
        curlMesh.userData.allowFloat = true;
        ringInnerPivot.add(curlMesh);
        curlGeo.dispose();
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: (idle.spinRpm || 16) * 0.85, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const wispGeo = makeShockwaveRingGeo(L.rRingInner * 0.94, L.rRingOuter * 0.98, 0.22 * L.R, {
            radialSeg: 14, ringSeg: 4, arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.08 * L.R
        });
        const wispMesh = makeMesh(`poof_wisp_arc_${a + 1}`, wispGeo, matWispMask, false);
        wispMesh.position.set(0, -0.10 * L.R + (a % 2) * 0.06 * L.R, 0);
        wispMesh.userData.allowFloat = true;
        ringOuterPivot.add(wispMesh);
        wispGeo.dispose();
    }

    const starPts = [];
    for (let p = 0; p < 8; p++) {
        const th = (p / 8) * Math.PI * 2;
        const rad = p % 2 === 0 ? L.rStar : L.rStar * 0.36;
        starPts.push([Math.cos(th) * rad, Math.sin(th) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * L.R, 0.009 * L.R, {
        axis: 'z', bevelSegments: 2, creaseDeg: 38
    }));

    for (let s = 0; s < L.sparkCount; s++) {
        const sa = (s / L.sparkCount) * Math.PI * 2 + 0.22;
        const elev = ((s % 3) - 1) * 0.24 * L.R;
        const orbitR = L.rSparkOrbit * (0.86 + (s % 2) * 0.14);
        const spark = makeMesh(`poof_spark_${s + 1}`, starGeo, matSparkAccent);
        spark.position.set(Math.cos(sa) * orbitR, elev, Math.sin(sa) * orbitR);
        spark.rotation.set(0.28 * (s % 2 ? 1 : -1), -sa + Math.PI * 0.5, 0.22);
        spark.userData.allowFloat = true;
        ringOuterPivot.add(spark);
    }
    starGeo.dispose();

    if (L.hasBurstRing) {
        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.55;
            const slashGeo = makeSlashArcGeo(L.rRingInner * 1.10, L.rRingOuter * 1.12, {
                arcDeg: 95, radialSeg: 12, ringSeg: 4, archY: 0.09 * L.R
            });
            const slashMesh = makeMesh(`poof_burst_arc_${b + 1}`, slashGeo, matBurstMask, false);
            slashMesh.rotation.set(0.18 * (b % 2 === 0 ? 1 : -1), ba, 0.12);
            slashMesh.position.set(0, 0.04 * L.R, 0);
            slashMesh.userData.allowFloat = true;
            ringOuterPivot.add(slashMesh);
            slashGeo.dispose();
        }

        const miniPuffGeo = makeSmoothBlob(0.125 * L.R, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.1, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.02, seed: 97
        });
        for (let m = 0; m < 6; m++) {
            const ma = (m / 6) * Math.PI * 2 + 0.15;
            const mRad = L.rRingOuter * (0.86 + (m % 2) * 0.12);
            const mY = ((m % 3) - 1) * 0.16 * L.R;
            const mini = makeMesh(`poof_mini_puff_${m + 1}`, miniPuffGeo, m % 2 === 0 ? matCloudMain : matCloudCurl);
            mini.position.set(Math.cos(ma) * mRad, mY, Math.sin(ma) * mRad);
            mini.rotation.set(0.2 * m, ma, -0.15);
            mini.userData.allowFloat = true;
            ringOuterPivot.add(mini);
        }
        miniPuffGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_poof_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
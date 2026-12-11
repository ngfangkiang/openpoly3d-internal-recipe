// Asset: smoke_puff | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'smoke_puff',
    name: 'Stylized Smoke Puff',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'impact_puff', 'rotary_plume'],
    sceneTags: ['vfx', 'smoke', 'puff', 'cloud', 'poof', 'impact', 'stylized'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ash_cloud', options: ['ash_cloud', 'ember_soot', 'toxic_plume', 'ninja_poof'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        lobeCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasShockRing: { type: 'boolean', group: 'structure', default: true },
        hasEmberSparks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Billowing Ash Puff', values: { colorway: 'ash_cloud', accentColor: '', radius: 1.0, lobeCount: 8, hasShockRing: true, hasEmberSparks: true, nightMode: false } },
        compact_min: { label: 'Quick Ninja Poof', values: { colorway: 'ninja_poof', accentColor: '', radius: 0.7, lobeCount: 6, hasShockRing: false, hasEmberSparks: true, nightMode: false } },
        grand_max: { label: 'Grand Ember Plume', values: { colorway: 'ember_soot', accentColor: '', radius: 1.3, lobeCount: 10, hasShockRing: true, hasEmberSparks: true, nightMode: false } },
        night_or_state: { label: 'Night Magma Burst', values: { colorway: 'ember_soot', accentColor: '#FF9E2C', radius: 1.15, lobeCount: 8, hasShockRing: true, hasEmberSparks: true, nightMode: true } },
        alt_silhouette: { label: 'Alchemical Toxic Cloud', values: { colorway: 'toxic_plume', accentColor: '#4ADE80', radius: 1.0, lobeCount: 10, hasShockRing: true, hasEmberSparks: false, nightMode: false } }
    },
    relatedAssets: ['cartoon_explosion_burst', 'arcane_impact_ring', 'campfire_smoke_plume', 'stylized_dust_cloud'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeTaperedTube, makeVfxAlphaGradient, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ash_cloud', 'ember_soot', 'toxic_plume', 'ninja_poof'], 'ash_cloud');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.7, 1.3, 1.0);
    const lobeCount = clampInt(options.lobeCount, 6, 10, 8);
    const hasShockRing = options.hasShockRing !== undefined ? Boolean(options.hasShockRing) : true;
    const hasEmberSparks = options.hasEmberSparks !== undefined ? Boolean(options.hasEmberSparks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, lobeCount, hasShockRing, hasEmberSparks, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ash_cloud: {
            light: '#F3EFE8', mid: '#C8D0DC', shadow: '#5B6472', glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#E6EDF5', '#9AA5B4', '#4B5563']
        },
        ember_soot: {
            light: '#5A616E', mid: '#3A404A', shadow: '#1E2229', glow: '#FF6B00',
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#590012']
        },
        toxic_plume: {
            light: '#E3FAE8', mid: '#8CD9A8', shadow: '#36694E', glow: '#4ADE80',
            ramp: ['#F0FFF4', '#86EFAC', '#22C55E', '#14532D']
        },
        ninja_poof: {
            light: '#FAF7FF', mid: '#D4CEE8', shadow: '#5E5678', glow: '#00E5FF',
            ramp: ['#FFFFFF', '#E0F2FE', '#60A5FA', '#312E81']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ash_cloud;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rCore: radius * 0.42,
        rCrown: radius * 0.34,
        rLobe: radius * 0.30,
        rBasePuff: radius * 0.26,
        rOrbit: radius * 0.46,
        rRingInner: radius * 0.64,
        rRingOuter: radius * 1.02,
        rHeart: radius * 0.24,
        rSpark: radius * 0.068,
        vortexH: radius * 0.92,
        outerPivotY: -radius * 0.22,
        floatPivotY: radius * 0.12
    });

    const texSmokeMask = makeVfxAlphaGradient('soft_smoke_puff', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texWispMask = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matSmokeLight = makeMat('mat_smoke_light', 'primary_surface', {
        color: pal.light, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.68, aoTop: 1.06
    });
    const matSmokeMid = makeMat('mat_smoke_mid', 'secondary_trim', {
        color: pal.mid, roughness: 0.84, metalness: 0.0,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.60, aoTop: 1.02
    });
    const matSmokeShadow = makeMat('mat_smoke_shadow', 'stone_mineral', {
        color: pal.shadow, roughness: 0.90, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.56, aoTop: 0.98
    });
    const matWispMask = makeMat('mat_smoke_wisp_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSmokeMask, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.52, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_smoke_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWispMask, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.48, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matSparkSolid = makeMat('mat_smoke_spark_solid', 'emissive_core', {
        color: '#FFFDF7', roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_smoke_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matWispMask, {
        scrollUV: [0.35, -0.45],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.3,
        pulseAmpRange: [0.80, 1.22]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0.22, -1.15],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ash_cloud;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoke_light) matByName.mat_smoke_light.color.set(p.light);
        if (matByName.mat_smoke_mid) matByName.mat_smoke_mid.color.set(p.mid);
        if (matByName.mat_smoke_shadow) matByName.mat_smoke_shadow.color.set(p.shadow);
        for (const [mName, dInt, nInt] of [
            ['mat_smoke_wisp_mask', 0.32, 1.15],
            ['mat_smoke_vortex_mask', 0.38, 1.25],
            ['mat_smoke_spark_solid', 0.90, 1.75],
            ['mat_smoke_halo_blend', 0.55, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.9 }
    }));

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatPivotY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.05 }
    }));

    const wSeg = lodSeg(14, 10);
    const hSeg = lodSeg(10, 8);

    const corePuffGeo = makeSmoothBlob(L.rCore, { wSeg, hSeg, amp: 0.14, freq: 2.3, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.05, seed: 11 });
    const corePuff = markNamedPart(makeMesh('smoke_core_puff', corePuffGeo, matSmokeLight));
    corePuff.position.set(0, 0.02 * L.R, 0);
    corePuff.userData.allowFloat = true;
    floatPivot.add(corePuff);
    corePuffGeo.dispose();

    const crownGeo = makeSmoothBlob(L.rCrown, { wSeg, hSeg, amp: 0.16, freq: 2.6, scaleX: 1.04, scaleY: 0.98, scaleZ: 1.02, seed: 23 });
    const crownPuff = markNamedPart(makeMesh('smoke_crown_puff', crownGeo, matSmokeLight));
    crownPuff.position.set(-0.08 * L.R, 0.34 * L.R, 0.06 * L.R);
    crownPuff.rotation.set(0.12, 0.4, -0.18);
    crownPuff.userData.allowFloat = true;
    floatPivot.add(crownPuff);
    crownGeo.dispose();

    const crestGeo = makeSmoothBlob(L.rCrown * 0.74, { wSeg, hSeg, amp: 0.15, freq: 2.8, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.06, seed: 37 });
    const crestPuff = makeMesh('smoke_crest_puff', crestGeo, matSmokeMid);
    crestPuff.position.set(0.24 * L.R, 0.28 * L.R, -0.12 * L.R);
    crestPuff.rotation.set(-0.16, 0.7, 0.22);
    crestPuff.userData.allowFloat = true;
    floatPivot.add(crestPuff);
    crestGeo.dispose();

    for (let i = 0; i < lobeCount; i++) {
        const ang = (i / lobeCount) * Math.PI * 2 + 0.18;
        const alt = i % 2 === 0;
        const rLocal = L.rLobe * (alt ? 1.06 : 0.86);
        const orbitR = L.rOrbit * (alt ? 1.04 : 0.88);
        const lobeGeo = makeSmoothBlob(rLocal, {
            wSeg, hSeg, amp: 0.15, freq: 2.5,
            scaleX: 1.08, scaleY: alt ? 0.94 : 0.88, scaleZ: 1.04,
            seed: 51 + i * 17
        });
        const lobeMat = alt ? matSmokeLight : matSmokeMid;
        const lobe = makeMesh(`smoke_lobe_${i + 1}`, lobeGeo, lobeMat);
        lobe.position.set(
            Math.cos(ang) * orbitR,
            (alt ? 0.06 : -0.09) * L.R + (rand() - 0.5) * 0.05 * L.R,
            Math.sin(ang) * orbitR
        );
        lobe.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
        lobe.userData.allowFloat = true;
        ringInnerPivot.add(lobe);
        lobeGeo.dispose();
    }

    for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * Math.PI * 2 + 0.55;
        const baseGeo = makeSmoothBlob(L.rBasePuff, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.13, freq: 2.2,
            scaleX: 1.18, scaleY: 0.72, scaleZ: 1.14, seed: 103 + b * 19
        });
        const basePuff = makeMesh(`smoke_base_puff_${b + 1}`, baseGeo, matSmokeShadow);
        basePuff.position.set(Math.cos(ba) * 0.28 * L.R, -0.04 * L.R, Math.sin(ba) * 0.28 * L.R);
        basePuff.userData.allowFloat = true;
        ringOuterPivot.add(basePuff);
        baseGeo.dispose();
    }

    for (let p = 0; p < 2; p++) {
        const pa = p === 0 ? 0.85 : 3.9;
        const puffletGeo = makeSmoothBlob(L.rBasePuff * (p === 0 ? 0.62 : 0.50), {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.16, freq: 2.9,
            scaleX: 1.06, scaleY: 0.94, scaleZ: 1.02, seed: 151 + p * 29
        });
        const pufflet = makeMesh(`smoke_pufflet_${p + 1}`, puffletGeo, p === 0 ? matSmokeLight : matSmokeMid);
        pufflet.position.set(Math.cos(pa) * 0.58 * L.R, (0.48 + p * 0.12) * L.R, Math.sin(pa) * 0.58 * L.R);
        pufflet.userData.allowFloat = true;
        floatPivot.add(pufflet);
        puffletGeo.dispose();
    }

    const heartGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rHeart, 1));
    const heartPair = makeVolumetricShellPair('vfx_smoke_heart', heartGeo, matSparkSolid, matHaloBlend, { coreScale: 0.72 });
    heartPair.group.position.set(0, -0.06 * L.R, 0);
    heartPair.coreMesh.userData.allowFloat = true;
    heartPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(heartPair.group);
    heartGeo.dispose();

    if (hasShockRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner, L.rRingOuter, 0.18 * L.R, {
                radialSeg: lodSeg(14, 10), ringSeg: 4, arcDeg: 102, startDeg: a * 120 + 10, waveCount: 3, waveAmp: 0.16
            });
            const arcMesh = makeMesh(`smoke_shock_arc_${a + 1}`, arcGeo, matWispMask, false);
            arcMesh.position.set(0, -0.06 * L.R, 0);
            arcMesh.userData.allowFloat = true;
            ringOuterPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const vortexGeo = makeErodedVortexGeo(0.24 * L.R, 0.66 * L.R, L.vortexH, {
            radialSeg: lodSeg(18, 12), heightSeg: 7, twistTurns: 1.15, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('smoke_updraft_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.34 * L.R, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let w = 0; w < 2; w++) {
            const sgn = w === 0 ? 1 : -1;
            const curlPts = [
                [sgn * 0.56 * L.R, -0.14 * L.R, sgn * 0.18 * L.R],
                [sgn * 0.76 * L.R, 0.08 * L.R, -sgn * 0.14 * L.R],
                [sgn * 0.52 * L.R, 0.36 * L.R, -sgn * 0.42 * L.R],
                [sgn * 0.18 * L.R, 0.52 * L.R, -sgn * 0.28 * L.R]
            ];
            const curlGeo = makeTaperedTube(curlPts, [0.055 * L.R, 0.072 * L.R, 0.048 * L.R, 0.014 * L.R], lodSeg(14, 10), 8, {
                profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0], vfxFadeEnds: true
            });
            const curlMesh = makeMesh(`smoke_curl_ribbon_${w + 1}`, curlGeo, matSmokeLight, false);
            curlMesh.userData.allowFloat = true;
            ringInnerPivot.add(curlMesh);
            curlGeo.dispose();
        }
    }

    if (hasEmberSparks) {
        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0)));
        for (let s = 0; s < 4; s++) {
            const sa = (s / 4) * Math.PI * 2 + 0.45;
            const spark = makeMesh(`smoke_spark_${s + 1}`, sparkGeo, s % 2 === 0 ? matSparkSolid : matSmokeShadow, false);
            spark.position.set(
                Math.cos(sa) * 0.74 * L.R,
                (s % 2 === 0 ? 0.24 : -0.16) * L.R,
                Math.sin(sa) * 0.74 * L.R
            );
            spark.rotation.set(0.35 * s, sa, 0.28);
            spark.scale.set(1.0, 1.45, 1.0);
            spark.userData.allowFloat = true;
            floatPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_smoke_puff_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
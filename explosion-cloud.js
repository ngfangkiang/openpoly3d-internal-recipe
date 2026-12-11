// Asset: explosion_cloud | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF Zero-Sort-Flicker MASK + Single-Halo Volumetric Hybrid

export const meta = {
    id: 'explosion_cloud',
    name: 'Stylized Explosion Cloud',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'explosion_burst', 'night_beacon'],
    sceneTags: ['vfx', 'explosion', 'cloud', 'blast', 'fireball', 'smoke', 'combat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiery_blast', options: ['fiery_blast', 'plasma_nova', 'toxic_detonation'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasShockwave: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fiery Blast Plume', values: { colorway: 'fiery_blast', accentColor: '', radius: 1.0, debrisCount: 6, hasShockwave: true, nightMode: false } },
        compact_min: { label: 'Compact Smoke Burst', values: { colorway: 'fiery_blast', accentColor: '', radius: 0.75, debrisCount: 4, hasShockwave: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Nova', values: { colorway: 'plasma_nova', accentColor: '', radius: 1.35, debrisCount: 8, hasShockwave: true, nightMode: false } },
        night_or_state: { label: 'Night Ember Detonation', values: { colorway: 'fiery_blast', accentColor: '#FF9E2C', radius: 1.05, debrisCount: 6, hasShockwave: true, nightMode: true } },
        alt_silhouette: { label: 'Toxic Cloud Detonation', values: { colorway: 'toxic_detonation', accentColor: '#39FF14', radius: 1.15, debrisCount: 8, hasShockwave: false, nightMode: false } }
    },
    relatedAssets: ['impact_shockwave_ring', 'fireball_projectile', 'smoke_grenade_prop', 'crater_debris_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fiery_blast', 'plasma_nova', 'toxic_detonation'], 'fiery_blast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasShockwave = options.hasShockwave !== undefined ? Boolean(options.hasShockwave) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, debrisCount, hasShockwave, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        fiery_blast: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#7A0019'],
            glow: '#FF8C1A',
            smokeDark: '#3E3942',
            smokeMid: '#6E5A58',
            smokeWarm: '#C46838',
            crater: '#1D1E24',
            debris: '#38343B'
        },
        plasma_nova: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#240B5C'],
            glow: '#00E5FF',
            smokeDark: '#2C3147',
            smokeMid: '#4A5478',
            smokeWarm: '#5678B8',
            crater: '#171A26',
            debris: '#33394D'
        },
        toxic_detonation: {
            ramp: ['#F4FFCC', '#B8FF3B', '#28B838', '#0D3B18'],
            glow: '#66FF33',
            smokeDark: '#2E3B32',
            smokeMid: '#4C664A',
            smokeWarm: '#6D994B',
            crater: '#1A211C',
            debris: '#333D35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fiery_blast;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rCrater: radius * 0.96,
        rShockInner: radius * 0.68,
        rShockOuter: radius * 1.12,
        rMidShockInner: radius * 0.44,
        rMidShockOuter: radius * 0.78,
        plumeH: radius * 1.18,
        coreY: radius * 0.88,
        crownY: radius * 1.18,
        baseCloudY: radius * 0.34
    });

    const texScorch = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texShock = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matCrater = makeMat('mat_exp_crater', 'stone_mineral', {
        color: pal.crater, roughness: 0.90, metalness: 0.04, aoMode: 'warm'
    });
    const matDebris = makeMat('mat_exp_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.84, metalness: 0.08, aoMode: 'warm'
    });
    const matSmokeDark = makeMat('mat_exp_smoke_dark', 'primary_surface', {
        color: pal.smokeDark, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matSmokeMid = makeMat('mat_exp_smoke_mid', 'primary_surface', {
        color: pal.smokeMid, roughness: 0.82, metalness: 0.02, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.08
    });
    const matSmokeWarm = makeMat('mat_exp_smoke_warm', 'secondary_trim', {
        color: pal.smokeWarm, roughness: 0.74, metalness: 0.03, aoMode: 'warm', aoBottom: 0.82, aoTop: 1.10
    });

    const matScorchMask = makeMat('mat_exp_scorch_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScorch, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_exp_flame_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlameRibbon = makeMat('mat_exp_flame_ribbon', 'emissive_core', {
        color: '#FFFFFF', map: texFlameRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_exp_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShock, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_exp_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.0, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_exp_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects : { scrollUV: [0, -1.4], pulseHz: 2.0, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matFlameMask, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        scrollUV: fxPreset.scrollUV || [0, -1.4],
        pulseHz: fxPreset.pulseHz || 2.0,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.35]
    });
    registerMaterialEffect(matFlameRibbon, { scrollUV: [0, -1.8], pulseHz: 2.2, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matShockMask, { scrollUV: [0.45, -0.55], pulseHz: 1.8, pulseAmpRange: [0.70, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiery_blast;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exp_crater) matByName.mat_exp_crater.color.set(p.crater);
        if (matByName.mat_exp_debris) matByName.mat_exp_debris.color.set(p.debris);
        if (matByName.mat_exp_smoke_dark) matByName.mat_exp_smoke_dark.color.set(p.smokeDark);
        if (matByName.mat_exp_smoke_mid) matByName.mat_exp_smoke_mid.color.set(p.smokeMid);
        if (matByName.mat_exp_smoke_warm) matByName.mat_exp_smoke_warm.color.set(p.smokeWarm);
        if (matByName.mat_exp_halo_blend) matByName.mat_exp_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_exp_scorch_mask', 0.70, 1.45],
            ['mat_exp_flame_mask', 0.85, 1.65],
            ['mat_exp_flame_ribbon', 0.82, 1.60],
            ['mat_exp_shock_mask', 0.76, 1.50],
            ['mat_exp_core_solid', 1.0, 1.85],
            ['mat_exp_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const craterGeo = makeLatheProfile([
        [0, 0],
        [L.rCrater * 1.05, 0],
        [L.rCrater * 1.02, 0.018],
        [L.rCrater * 0.72, 0.036],
        [L.rCrater * 0.45, 0.016],
        [0, 0.012]
    ], 24);
    const craterMesh = markNamedPart(makeMesh('vfx_scorch_crater', craterGeo, matCrater));
    animGroup.add(craterMesh);
    craterGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const scorchDiscGeo = new THREE.RingGeometry(L.rCrater * 0.24, L.rCrater * 0.94, 28);
    scorchDiscGeo.rotateX(-Math.PI * 0.5);
    const scorchDisc = markNamedPart(makeMesh('vfx_scorch_ember_disc', scorchDiscGeo, matScorchMask, false));
    scorchDisc.position.set(0, 0.016, 0);
    scorchDisc.userData.allowFloat = true;
    ringOuterPivot.add(scorchDisc);
    scorchDiscGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.10, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 1.1 }
    }));

    const plumeGeo = makeErodedVortexGeo(0.24 * L.R, 0.62 * L.R, L.plumeH, {
        radialSeg: 20, heightSeg: 8, twistTurns: 0.95, waistPinch: 0.76
    });
    const plumeMesh = markNamedPart(makeMesh('vfx_blast_plume', plumeGeo, matFlameMask, false));
    plumeMesh.userData.allowFloat = true;
    ringInnerPivot.add(plumeMesh);
    plumeGeo.dispose();

    for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + 0.35;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        const pts = [
            [cA * 0.18 * L.R, 0.26 * L.R, sA * 0.18 * L.R],
            [cA * 0.52 * L.R, 0.62 * L.R, sA * 0.52 * L.R],
            [cA * 0.84 * L.R, 1.06 * L.R, sA * 0.84 * L.R],
            [cA * 1.02 * L.R, 1.38 * L.R, sA * 1.02 * L.R]
        ];
        const tongueGeo = makeTaperedTube(pts, [0.11 * L.R, 0.14 * L.R, 0.08 * L.R, 0.018 * L.R], 10, 6, {
            profile: 'ribbon', aspect: 1.45, vfxFadeEnds: true
        });
        const tongueMesh = makeMesh(`vfx_flame_tongue_${f + 1}`, tongueGeo, matFlameRibbon, false);
        tongueMesh.userData.allowFloat = true;
        ringInnerPivot.add(tongueMesh);
        tongueGeo.dispose();
    }

    if (hasShockwave) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rShockInner, L.rShockOuter, 0.16 * L.R, {
                arcDeg: 108, startDeg: a * 120, waveCount: 3, waveAmp: 0.06
            });
            const arcMesh = markNamedPart(makeMesh(`vfx_shock_arc_${a + 1}`, arcGeo, matShockMask, false));
            arcMesh.position.set(0, 0.05 * L.R, 0);
            arcMesh.userData.allowFloat = true;
            ringOuterPivot.add(arcMesh);
            arcGeo.dispose();
        }
        for (let b = 0; b < 2; b++) {
            const collarGeo = makeShockwaveRingGeo(L.rMidShockInner, L.rMidShockOuter, 0.12 * L.R, {
                arcDeg: 135, startDeg: b * 180 + 25, waveCount: 2, waveAmp: 0.05
            });
            const collarMesh = makeMesh(`vfx_mid_shock_arc_${b + 1}`, collarGeo, matShockMask, false);
            collarMesh.position.set(0, 0.56 * L.R, 0);
            collarMesh.userData.allowFloat = true;
            ringInnerPivot.add(collarMesh);
            collarGeo.dispose();
        }
    }

    const rShard = 0.095 * L.R;
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rShard, 0)));
    for (let i = 0; i < debrisCount; i++) {
        const ang = (i / debrisCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const dist = (0.78 + (i % 3) * 0.16) * L.R;
        const yOff = (0.28 + (i % 2) * 0.42 + rand() * 0.18) * L.R;
        const sh = makeMesh(`vfx_debris_shard_${i + 1}`, shardGeo, matDebris);
        sh.position.set(Math.cos(ang) * dist, yOff, Math.sin(ang) * dist);
        sh.rotation.set(rand() * 1.4, ang, rand() * 1.2);
        const sFactor = 0.72 + (i % 3) * 0.26;
        sh.scale.set(sFactor, sFactor * 0.78, sFactor * 1.12);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));

    const rCore = 0.34 * L.R;
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_blast_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const crownSpec = [
        { pos: [0.06, 0.56, -0.04], r: 0.44, sx: 1.14, sy: 0.92, sz: 1.08, mat: matSmokeDark, seed: 11 },
        { pos: [0.46, 0.32, 0.24], r: 0.36, sx: 1.08, sy: 0.96, sz: 1.04, mat: matSmokeWarm, seed: 23 },
        { pos: [-0.44, 0.36, 0.22], r: 0.38, sx: 1.06, sy: 0.94, sz: 1.10, mat: matSmokeMid, seed: 37 },
        { pos: [-0.26, 0.28, -0.44], r: 0.37, sx: 1.12, sy: 0.92, sz: 1.05, mat: matSmokeDark, seed: 51 },
        { pos: [0.34, 0.24, -0.38], r: 0.34, sx: 1.05, sy: 0.95, sz: 1.08, mat: matSmokeWarm, seed: 67 },
        { pos: [0.02, 0.22, 0.46], r: 0.33, sx: 1.10, sy: 0.90, sz: 1.02, mat: matSmokeMid, seed: 83 }
    ];
    for (const [idx, cf] of crownSpec.entries()) {
        const puffGeo = makeSmoothBlob(cf.r * L.R, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.5,
            scaleX: cf.sx, scaleY: cf.sy, scaleZ: cf.sz, seed: cf.seed
        });
        const puff = markNamedPart(makeMesh(`vfx_cloud_crown_${idx + 1}`, puffGeo, cf.mat));
        puff.position.set(cf.pos[0] * L.R, cf.pos[1] * L.R, cf.pos[2] * L.R);
        puff.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        puff.userData.allowFloat = true;
        floatPivot.add(puff);
        puffGeo.dispose();
    }

    const baseCloudSpec = [
        { pos: [0.44, -0.52, 0.28], r: 0.28, mat: matSmokeMid, seed: 101 },
        { pos: [-0.46, -0.50, 0.24], r: 0.29, mat: matSmokeDark, seed: 117 },
        { pos: [-0.24, -0.54, -0.44], r: 0.27, mat: matSmokeWarm, seed: 131 },
        { pos: [0.32, -0.52, -0.38], r: 0.26, mat: matSmokeMid, seed: 149 }
    ];
    for (const [idx, bf] of baseCloudSpec.entries()) {
        const bGeo = makeSmoothBlob(bf.r * L.R, {
            wSeg: 12, hSeg: 9, amp: 0.13, freq: 2.7,
            scaleX: 1.18, scaleY: 0.76, scaleZ: 1.14, seed: bf.seed
        });
        const bPuff = makeMesh(`vfx_cloud_base_${idx + 1}`, bGeo, bf.mat);
        bPuff.position.set(bf.pos[0] * L.R, bf.pos[1] * L.R, bf.pos[2] * L.R);
        bPuff.userData.allowFloat = true;
        floatPivot.add(bPuff);
        bGeo.dispose();
    }

    const rSpark = 0.055 * L.R;
    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(rSpark, 0));
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2 + 0.55;
        const spark = makeMesh(`vfx_ember_spark_${s + 1}`, sparkGeo, matCoreSolid, false);
        spark.position.set(
            Math.cos(sa) * 0.64 * L.R,
            (s % 2 === 0 ? 0.52 : -0.18) * L.R,
            Math.sin(sa) * 0.64 * L.R
        );
        spark.userData.allowFloat = true;
        floatPivot.add(spark);
    }
    sparkGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_explosion_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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
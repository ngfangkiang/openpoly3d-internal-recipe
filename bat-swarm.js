// Asset: bat_swarm | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: #8 vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Volumetric Hybrid

export const meta = {
    id: 'bat_swarm',
    name: 'Bat Swarm',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_swarm', 'night_beacon'],
    sceneTags: ['vfx', 'bat', 'swarm', 'vortex', 'gothic', 'shadow', 'vampire', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vampire_crimson', options: ['vampire_crimson', 'shadow_violet', 'spectral_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        batCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasShadowVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Swarm Vortex', values: { colorway: 'vampire_crimson', accentColor: '', radius: 1.0, batCount: 8, hasShadowVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Shadow Flock', values: { colorway: 'shadow_violet', accentColor: '', radius: 0.75, batCount: 6, hasShadowVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Vampire Maelstrom', values: { colorway: 'vampire_crimson', accentColor: '', radius: 1.35, batCount: 12, hasShadowVortex: true, nightMode: false } },
        night_or_state: { label: 'Spectral Night Surge', values: { colorway: 'spectral_emerald', accentColor: '#38F29C', radius: 1.05, batCount: 10, hasShadowVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Violet Twilight Ring', values: { colorway: 'shadow_violet', accentColor: '#C05CFF', radius: 1.20, batCount: 10, hasShadowVortex: false, nightMode: false } }
    },
    relatedAssets: ['gothic_blood_altar', 'vampire_cape_wings', 'shadow_bolt_volley', 'cursed_dungeon_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vampire_crimson', 'shadow_violet', 'spectral_emerald'], 'vampire_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const batCount = clampInt(options.batCount, 6, 12, 8);
    const hasShadowVortex = options.hasShadowVortex !== undefined ? Boolean(options.hasShadowVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, batCount, hasShadowVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        vampire_crimson: {
            ramp: ['#FFE8EE', '#FF4D6D', '#8C1028', '#1D060D'],
            glow: '#FF3B6B',
            fur: '#2A2230',
            wing: '#4A1F2E',
            stone: '#332B36'
        },
        shadow_violet: {
            ramp: ['#F3E8FF', '#B76EFF', '#5A1FA8', '#140826'],
            glow: '#B86BFF',
            fur: '#232033',
            wing: '#3B2854',
            stone: '#2E2B3D'
        },
        spectral_emerald: {
            ramp: ['#E6FFF6', '#4DFFBE', '#0E8F63', '#07241B'],
            glow: '#38F29C',
            fur: '#1E2A2B',
            wing: '#1F473E',
            stone: '#283635'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vampire_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rInner: radius * 0.52,
        rOuter: radius * 0.96,
        vortexH: radius * 1.56,
        coreY: radius * 0.86,
        apexY: radius * 1.58,
        batScale: radius * 0.92,
        batCount,
        hasShadowVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texWisp = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#171620', roughness: 0.90, metalness: 0.04, aoMode: 'cool'
    });
    const matIron = makeMat('mat_vfx_iron', 'metal_hardware', {
        color: '#3A3B48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.08, aoMode: 'cool'
    });
    const matBatFur = makeMat('mat_bat_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.74, metalness: 0.02, aoMode: 'cool'
    });
    const matBatWing = makeMat('mat_bat_wing', 'cloth_accent', {
        color: pal.wing, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'leather', aoMode: 'cool'
    });
    const matBatEye = makeMat('mat_bat_eye', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_vfx_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFF5F8', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.6], pulseHz: 1.6, pulseAmpRange: [0.72, 1.35] };
    registerMaterialEffect(matArcMask, { scrollUV: [0.45, 0], pulseHz: fxPreset.pulseHz, pulseAmpRange: fxPreset.pulseAmpRange });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.65], pulseHz: fxPreset.pulseHz * 1.15, pulseAmpRange: [0.70, 1.38] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vampire_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_fur) matByName.mat_bat_fur.color.set(p.fur);
        if (matByName.mat_bat_wing) matByName.mat_bat_wing.color.set(p.wing);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_bat_eye', 1.05, 1.85],
            ['mat_vfx_rune_mask', 0.75, 1.55],
            ['mat_vfx_arc_mask', 0.68, 1.45],
            ['mat_vfx_vortex_mask', 0.65, 1.40],
            ['mat_vfx_core_solid', 0.90, 1.75],
            ['mat_vfx_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Ground Plinth, Gothic Iron Bezel & Obsidian Fangs
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.04, 0], [L.rOuter * 1.01, 0.016],
        [L.rInner * 0.42, 0.016], [0, 0.012]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rOuter * 0.99, 0.022 * L.S, 8, 28);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('vfx_gothic_bezel', bezelGeo, matIron));
    bezelMesh.position.set(0, 0.018 * L.S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.068 * L.S, 0], [0.056 * L.S, 0.07 * L.S], [0.022 * L.S, 0.17 * L.S], [0, 0.22 * L.S]
    ], 6)));
    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fang = makeMesh(`vfx_obsidian_fang_${f + 1}`, fangGeo, matStone);
        fang.position.set(Math.cos(fa) * L.rOuter * 0.94, 0.006, Math.sin(fa) * L.rOuter * 0.94);
        fang.rotation.set(0.14 * Math.sin(fa), -fa, -0.14 * Math.cos(fa));
        animGroup.add(fang);
    }
    fangGeo.dispose();

    // 2. Counter-Rotating Rotary Pivots & Zero-Flicker MASK Rune / Arcs
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const runeDiscGeo = new THREE.RingGeometry(L.rInner * 0.64, L.rOuter * 0.94, 28);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('vfx_ground_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rOuter * 0.98, 0.14 * L.S, {
            arcDeg: 104, startDeg: a * 120, waveCount: 3, radialSeg: 14
        });
        const arcMesh = makeMesh(`vfx_shadow_arc_${a + 1}`, arcGeo, matArcMask, false);
        arcMesh.position.set(0, 0.12 * L.S, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.22 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -34, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));

    // 3. Sculpted Vinyl-Chibi Bat Shared Geometries (Zero Raw Primitives)
    const bS = L.batScale;
    const batTorsoGeo = makeLatheProfile([
        [0, -0.072 * bS], [0.036 * bS, -0.056 * bS], [0.058 * bS, -0.010 * bS],
        [0.062 * bS, 0.032 * bS], [0.046 * bS, 0.064 * bS], [0, 0.078 * bS]
    ], 10, [1.0, 1.0, 1.18]);
    batTorsoGeo.rotateX(Math.PI * 0.42);

    const batWingPts = [
        [0.0, 0.024 * bS],
        [0.075 * bS, 0.074 * bS],
        [0.165 * bS, 0.095 * bS],
        [0.245 * bS, 0.058 * bS],
        [0.215 * bS, -0.015 * bS],
        [0.162 * bS, -0.052 * bS],
        [0.128 * bS, -0.016 * bS],
        [0.088 * bS, -0.058 * bS],
        [0.048 * bS, -0.022 * bS],
        [0.0, -0.046 * bS]
    ];
    const batWingGeoL = makeBeveledExtrude(batWingPts, 0.010 * bS, 0.003 * bS, {
        axis: 'y', cornerRadius: 0.006 * bS, bevelSegments: 2
    });
    const batWingPtsR = batWingPts.map(([x, z]) => [-x, z]).reverse();
    const batWingGeoR = makeBeveledExtrude(batWingPtsR, 0.010 * bS, 0.003 * bS, {
        axis: 'y', cornerRadius: 0.006 * bS, bevelSegments: 2
    });

    const batEarPts = [
        [-0.016 * bS, 0.0],
        [0.018 * bS, 0.0],
        [0.006 * bS, 0.056 * bS]
    ];
    const batEarGeo = makeBeveledExtrude(batEarPts, 0.010 * bS, 0.003 * bS, {
        axis: 'z', cornerRadius: 0.003 * bS, bevelSegments: 1
    });

    const batEyeGeo = new THREE.IcosahedronGeometry(0.012 * bS, 0);

    const spawnStylizedBat = (tag, parentNode, pos, yaw, bank, pitch, flapDeg, scaleMul) => {
        const g = makeGroup(`swarm_bat_${tag}`);
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(pitch, yaw, bank);
        if (scaleMul !== 1) g.scale.setScalar(scaleMul);

        const torso = makeMesh(`bat_${tag}_torso`, batTorsoGeo, matBatFur);
        torso.userData.allowFloat = true;
        g.add(torso);

        const flapRad = THREE.MathUtils.degToRad(flapDeg);
        const wingL = makeMesh(`bat_${tag}_wing_l`, batWingGeoL, matBatWing);
        wingL.position.set(0.038 * bS, 0.010 * bS, 0.0);
        wingL.rotation.set(0.08, -0.10, flapRad);
        wingL.userData.allowFloat = true;
        g.add(wingL);

        const wingR = makeMesh(`bat_${tag}_wing_r`, batWingGeoR, matBatWing);
        wingR.position.set(-0.038 * bS, 0.010 * bS, 0.0);
        wingR.rotation.set(0.08, 0.10, -flapRad);
        wingR.userData.allowFloat = true;
        g.add(wingR);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const ear = makeMesh(`bat_${tag}_ear_${sideTag}`, batEarGeo, matBatFur);
            ear.position.set(sgn * 0.026 * bS, 0.032 * bS, 0.034 * bS);
            ear.rotation.set(0.24, sgn * 0.22, -sgn * 0.26);
            ear.userData.allowFloat = true;
            g.add(ear);

            const eye = makeMesh(`bat_${tag}_eye_${sideTag}`, batEyeGeo, matBatEye, false);
            eye.position.set(sgn * 0.021 * bS, 0.014 * bS, 0.064 * bS);
            eye.userData.allowFloat = true;
            g.add(eye);
        }

        parentNode.add(g);
        return g;
    };

    const lowerCount = Math.floor(L.batCount * 0.5);
    for (let i = 0; i < L.batCount; i++) {
        const isLower = i < lowerCount;
        const idxInTier = isLower ? i : (i - lowerCount);
        const tierTotal = isLower ? lowerCount : (L.batCount - lowerCount);
        const ang = (idxInTier / tierTotal) * Math.PI * 2 + (isLower ? 0.15 : 0.65);
        const rOrbit = (isLower ? (0.76 + (i % 2) * 0.14) : (0.48 + (i % 2) * 0.18)) * L.S;
        const yLocal = isLower
            ? (0.34 + (idxInTier / Math.max(1, tierTotal)) * 0.42) * L.S
            : (0.58 + (idxInTier / Math.max(1, tierTotal)) * 0.62) * L.S;
        const pos = [Math.cos(ang) * rOrbit, yLocal, Math.sin(ang) * rOrbit];
        const yaw = isLower ? (-ang) : (-ang + Math.PI);
        const bank = (isLower ? 0.34 : -0.38) + (rand() - 0.5) * 0.14;
        const pitch = -0.18 + (rand() - 0.5) * 0.14;
        const flapDeg = (i % 3 === 0 ? 34 : i % 3 === 1 ? -14 : 18) + (rand() - 0.5) * 10;
        const scaleMul = 0.86 + (i % 3) * 0.10;
        spawnStylizedBat(`${i + 1}`, isLower ? ringOuterPivot : ringInnerPivot, pos, yaw, bank, pitch, flapDeg, scaleMul);
    }

    // 4. Floating Blood-Moon Core, Shards & Crown Alpha Bat
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 0.85 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.19 * L.S, 1));
    const shellPair = makeVolumetricShellPair('vfx_swarm_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.S, 0)));
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2 + 0.4;
        const shard = makeMesh(`vfx_shadow_shard_${s + 1}`, shardGeo, matStone);
        shard.position.set(Math.cos(sa) * 0.36 * L.S, (s % 2 === 0 ? 0.15 : -0.15) * L.S, Math.sin(sa) * 0.36 * L.S);
        shard.rotation.set(0.32, sa, 0.24);
        shard.userData.allowFloat = true;
        floatPivot.add(shard);
    }
    shardGeo.dispose();

    spawnStylizedBat('alpha', floatPivot, [0.06 * L.S, L.apexY - L.coreY, 0.04 * L.S], 0.35, -0.16, -0.12, 28, 1.24);

    batTorsoGeo.dispose();
    batWingGeoL.dispose();
    batWingGeoR.dispose();
    batEarGeo.dispose();
    batEyeGeo.dispose();

    // 5. Optional Swirling Shadow Vortex & Sector-Split Flight Ribbons
    if (L.hasShadowVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.S, 0.74 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_shadow_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const startAng = (r / 3) * Math.PI * 2;
            const pts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const a = startAng + t * Math.PI * 0.78;
                const rTrail = (0.38 + t * 0.44) * L.S;
                pts.push([Math.cos(a) * rTrail, (0.14 + t * 1.18) * L.S, Math.sin(a) * rTrail]);
            }
            const trailGeo = makeTaperedTube(pts, [0.008 * L.S, 0.046 * L.S, 0.008 * L.S], 16, 5, {
                profile: 'ribbon', aspect: 0.35, vfxFadeEnds: true
            });
            const trailMesh = makeMesh(`vfx_flight_trail_${r + 1}`, trailGeo, matArcMask, false);
            trailMesh.userData.allowFloat = true;
            ringInnerPivot.add(trailMesh);
            trailGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bat_swarm', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
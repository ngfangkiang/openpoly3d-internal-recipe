// Asset: will_o_wisp | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted haunted marshland Will-o'-the-Wisp spirit with volumetric teardrop core,
// optional wrought-iron lantern cage, counter-rotating marsh runes, and orbiting wisps.

export const meta = {
    id: 'will_o_wisp',
    name: "Will-o'-the-Wisp",
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'floating_spirit'],
    sceneTags: ['vfx', 'wisp', 'spirit', 'ghost', 'flame', 'swamp', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bog_cyan', options: ['bog_cyan', 'ghost_emerald', 'soul_violet', 'ember_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        wispCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasLanternCage: { type: 'boolean', group: 'structure', default: true },
        hasFlamePlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spectral Bog Wisp',
            values: { colorway: 'bog_cyan', accentColor: '', radius: 1.0, wispCount: 5, hasLanternCage: true, hasFlamePlume: true, nightMode: false }
        },
        compact_min: {
            label: 'Wild Marsh Spark',
            values: { colorway: 'ghost_emerald', accentColor: '', radius: 0.75, wispCount: 3, hasLanternCage: false, hasFlamePlume: false, nightMode: false }
        },
        grand_max: {
            label: 'Sovereign Soul Lantern',
            values: { colorway: 'soul_violet', accentColor: '', radius: 1.35, wispCount: 7, hasLanternCage: true, hasFlamePlume: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Marsh Beacon',
            values: { colorway: 'bog_cyan', accentColor: '#00E5FF', radius: 1.05, wispCount: 5, hasLanternCage: true, hasFlamePlume: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unbound Foxfire Spirit',
            values: { colorway: 'ember_amber', accentColor: '#FF9E2C', radius: 1.20, wispCount: 7, hasLanternCage: false, hasFlamePlume: true, nightMode: false }
        }
    },
    relatedAssets: ['swamp_marsh_lantern_post', 'arcane_bog_totem', 'ghostly_moth_swarm', 'cursed_moor_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bog_cyan', 'ghost_emerald', 'soul_violet', 'ember_amber'], 'bog_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const wispCount = clampInt(options.wispCount, 3, 7, 5);
    const hasLanternCage = options.hasLanternCage !== undefined ? Boolean(options.hasLanternCage) : true;
    const hasFlamePlume = options.hasFlamePlume !== undefined ? Boolean(options.hasFlamePlume) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, wispCount, hasLanternCage, hasFlamePlume, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bog_cyan: {
            ramp: ['#FFFFFF', '#A8FFF6', '#00B8D4', '#0B2438'],
            glow: '#00E5FF',
            stone: '#2B363F',
            moss: '#335943',
            iron: '#353E47',
            trim: '#9CB8C9'
        },
        ghost_emerald: {
            ramp: ['#FFFFFF', '#B8FF9E', '#10C96F', '#0B2E1E'],
            glow: '#2EF28A',
            stone: '#2D3B34',
            moss: '#3A6B45',
            iron: '#333E37',
            trim: '#9EC9A8'
        },
        soul_violet: {
            ramp: ['#FFFFFF', '#E2B8FF', '#8A3FFC', '#220C3D'],
            glow: '#B56BFF',
            stone: '#352C42',
            moss: '#42395C',
            iron: '#3B3347',
            trim: '#B8A2D4'
        },
        ember_amber: {
            ramp: ['#FFFFFF', '#FFF0A6', '#FF8C1A', '#4A1806'],
            glow: '#FF9E2C',
            stone: '#423730',
            moss: '#4F5936',
            iron: '#453A32',
            trim: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bog_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rRuneInner: radius * 0.48,
        rRuneOuter: radius * 0.88,
        rBacking: radius * 0.92,
        backingH: 0.016,
        coreY: radius * 0.92,
        rCore: radius * 0.24,
        coreH: radius * 0.62,
        rCage: radius * 0.34,
        cageH: radius * 0.72,
        rEye: radius * 0.036,
        rMote: radius * 0.052,
        plumeH: radius * 0.88,
        wispCount,
        hasLanternCage,
        hasFlamePlume
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texWisp = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_wisp_backing', 'stone_mineral', {
        color: '#171E24', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_wisp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microKind: 'stone'
    });
    const matMoss = makeMat('mat_wisp_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_wisp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_wisp_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_wisp_eye', 'glass_clear', {
        color: '#0D131A', roughness: 0.10, metalness: 0.18
    });
    const matRuneMask = makeMat('mat_wisp_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_wisp_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPlumeMask = makeMat('mat_wisp_plume_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_wisp_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_wisp_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matRibbonMask, {
        scrollUV: [0.45, -0.35],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matPlumeMask, {
        scrollUV: [0, -1.4],
        pulseHz: 1.8,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bog_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wisp_stone) matByName.mat_wisp_stone.color.set(p.stone);
        if (matByName.mat_wisp_moss) matByName.mat_wisp_moss.color.set(p.moss);
        if (matByName.mat_wisp_iron) matByName.mat_wisp_iron.color.set(p.iron);
        if (matByName.mat_wisp_trim) matByName.mat_wisp_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_wisp_rune_mask', 0.80, 1.55],
            ['mat_wisp_ribbon_mask', 0.72, 1.45],
            ['mat_wisp_plume_mask', 0.76, 1.50],
            ['mat_wisp_core_solid', 0.98, 1.85],
            ['mat_wisp_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-readable dark marsh-stone backing disc + asymmetric mossy cairn rocks
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.97, L.backingH],
        [L.rRuneInner * 0.52, L.backingH + 0.004],
        [0, L.backingH]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('wisp_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const rockConfigs = [
        { ang: 0.45, dist: 0.82, r: 0.11, sy: 0.62, mat: matStone },
        { ang: 1.95, dist: 0.85, r: 0.085, sy: 0.55, mat: matMoss },
        { ang: 3.55, dist: 0.80, r: 0.125, sy: 0.70, mat: matStone },
        { ang: 5.10, dist: 0.84, r: 0.095, sy: 0.58, mat: matMoss }
    ];
    for (let i = 0; i < rockConfigs.length; i++) {
        const rc = rockConfigs[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rc.r * L.S, 1)));
        rockGeo.scale(1.15, rc.sy, 0.92);
        const rock = makeMesh(`wisp_marsh_rock_${i + 1}`, rockGeo, rc.mat);
        rock.position.set(
            Math.cos(rc.ang) * L.rBacking * rc.dist,
            rc.r * L.S * rc.sy * 0.55,
            Math.sin(rc.ang) * L.rBacking * rc.dist
        );
        rock.rotation.set((rand() - 0.5) * 0.18, rc.ang + 0.4, (rand() - 0.5) * 0.18);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // 2. Outer counter-rotating ground rune ring + orbiting talisman shards & baby wisps
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const runeDiscGeo = new THREE.RingGeometry(L.rRuneInner * 0.64, L.rRuneOuter, 28);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('wisp_ground_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.S, 0)));
    shardGeo.scale(0.68, 1.65, 0.52);

    const moteGeo = makeLatheProfile([
        [0, -L.rMote * 1.1],
        [L.rMote * 0.65, -L.rMote * 0.72],
        [L.rMote, -L.rMote * 0.15],
        [L.rMote * 0.78, L.rMote * 0.55],
        [L.rMote * 0.28, L.rMote * 1.35],
        [0, L.rMote * 1.95]
    ], 12);

    for (let i = 0; i < L.wispCount; i++) {
        const ang = (i / L.wispCount) * Math.PI * 2;
        const rShard = L.rRuneOuter * (0.82 + (i % 2) * 0.08);
        const yShard = (0.34 + (i % 3) * 0.19) * L.S;

        const shard = makeMesh(`wisp_talisman_shard_${i + 1}`, shardGeo, matStone);
        shard.position.set(Math.cos(ang) * rShard, yShard, Math.sin(ang) * rShard);
        shard.rotation.set(0.22 * (i % 2 === 0 ? 1 : -1), -ang + Math.PI * 0.5, 0.16);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const mAng = ang + Math.PI / L.wispCount;
        const rOrbit = L.rRuneInner * (0.98 + (i % 2) * 0.24);
        const yMote = L.coreY + ((i % 3) - 1) * 0.22 * L.S;
        const mote = makeMesh(`wisp_orbit_ember_${i + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(mAng) * rOrbit, yMote, Math.sin(mAng) * rOrbit);
        mote.rotation.set(0.18, mAng, -0.14);
        mote.userData.allowFloat = true;
        ringOuterPivot.add(mote);
    }
    shardGeo.dispose();
    moteGeo.dispose();

    // 3. Inner counter-rotating spectral swirl ribbons + optional rising ghost-flame plume
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY * 0.42, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRuneInner * 0.74, L.rRuneInner * 1.12, 0.16 * L.S, {
            arcDeg: 108, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`wisp_swirl_arc_${a + 1}`, arcGeo, matRibbonMask, false);
        arcMesh.position.set(0, (a - 1) * 0.08 * L.S, 0);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasFlamePlume) {
        const plumeGeo = makeErodedVortexGeo(L.rCore * 1.38, L.rCore * 0.34, L.plumeH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.14
        });
        const plumeMesh = markNamedPart(makeMesh('wisp_flame_plume', plumeGeo, matPlumeMask, false));
        plumeMesh.position.set(0, L.coreY * 0.56, 0);
        plumeMesh.userData.allowFloat = true;
        ringInnerPivot.add(plumeMesh);
        plumeGeo.dispose();
    }

    // 4. Floating Will-o'-the-Wisp spirit core (volumetric teardrop + chibi spirit eyes + optional iron lantern cage)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreTeardropGeo = makeLatheProfile([
        [0, -L.coreH * 0.42],
        [L.rCore * 0.62, -L.coreH * 0.36],
        [L.rCore * 0.98, -L.coreH * 0.14],
        [L.rCore * 1.00, L.coreH * 0.05],
        [L.rCore * 0.72, L.coreH * 0.28],
        [L.rCore * 0.30, L.coreH * 0.46],
        [0, L.coreH * 0.58]
    ], 20);
    const corePair = makeVolumetricShellPair('wisp_spirit_core', coreTeardropGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreTeardropGeo.dispose();

    // Chibi spirit face: glossy obsidian eyes + crisp white catchlights on +Z face
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    eyeGeo.scale(0.85, 1.25, 0.65);
    const catchGeo = new THREE.SphereGeometry(L.rEye * 0.34, 8, 6);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeX = sgn * L.rCore * 0.32;
        const eyeY = -L.coreH * 0.04;
        const eyeZ = L.rCore * 0.72;
        const eyeMesh = makeMesh(`wisp_eye_${sideTag}`, eyeGeo, matEye, false);
        eyeMesh.position.set(eyeX, eyeY, eyeZ);
        eyeMesh.rotation.y = sgn * 0.26;
        eyeMesh.userData.allowFloat = true;
        floatPivot.add(eyeMesh);

        const catchMesh = makeMesh(`wisp_eye_catch_${sideTag}`, catchGeo, matCoreSolid, false);
        catchMesh.position.set(eyeX + sgn * L.rEye * 0.22, eyeY + L.rEye * 0.36, eyeZ + L.rEye * 0.56);
        catchMesh.userData.allowFloat = true;
        floatPivot.add(catchMesh);
    }
    eyeGeo.dispose();
    catchGeo.dispose();

    if (L.hasLanternCage) {
        const cageTopY = L.cageH * 0.48;
        const cageBotY = -L.cageH * 0.44;
        const ribR = 0.022 * L.S;

        // 3 sculpted curved wrought-iron lantern ribs (angled to leave front +Z face unobstructed)
        for (let r = 0; r < 3; r++) {
            const ribAng = Math.PI / 3 + r * ((Math.PI * 2) / 3);
            const cA = Math.cos(ribAng);
            const sA = Math.sin(ribAng);
            const ribPts = [
                [cA * L.rCage * 0.28, cageBotY, sA * L.rCage * 0.28],
                [cA * L.rCage * 0.95, cageBotY * 0.48, sA * L.rCage * 0.95],
                [cA * L.rCage * 1.06, 0.02 * L.S, sA * L.rCage * 1.06],
                [cA * L.rCage * 0.82, cageTopY * 0.62, sA * L.rCage * 0.82],
                [cA * L.rCage * 0.30, cageTopY, sA * L.rCage * 0.30]
            ];
            const ribGeo = makeTaperedTube(ribPts, [ribR * 0.85, ribR * 1.15, ribR * 1.05, ribR * 0.95, ribR * 0.80], 14, 7);
            const ribMesh = makeMesh(`wisp_cage_rib_${r + 1}`, ribGeo, matIron);
            ribMesh.userData.allowFloat = true;
            floatPivot.add(ribMesh);
            ribGeo.dispose();
        }

        const crownGeo = makeLatheProfile([
            [0, cageTopY - 0.03 * L.S],
            [L.rCage * 0.42, cageTopY - 0.02 * L.S],
            [L.rCage * 0.48, cageTopY + 0.03 * L.S],
            [L.rCage * 0.26, cageTopY + 0.09 * L.S],
            [L.rCage * 0.14, cageTopY + 0.16 * L.S],
            [0, cageTopY + 0.19 * L.S]
        ], 16);
        const crownMesh = markNamedPart(makeMesh('wisp_cage_crown', crownGeo, matIron));
        crownMesh.userData.allowFloat = true;
        floatPivot.add(crownMesh);
        crownGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.068 * L.S, 0.016 * L.S, 8, 16);
        const loopMesh = makeMesh('wisp_cage_ring_loop', loopGeo, matTrim);
        loopMesh.position.set(0, cageTopY + 0.23 * L.S, 0);
        loopMesh.userData.allowFloat = true;
        floatPivot.add(loopMesh);
        loopGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, cageBotY - 0.16 * L.S],
            [L.rCage * 0.16, cageBotY - 0.08 * L.S],
            [L.rCage * 0.38, cageBotY - 0.01 * L.S],
            [L.rCage * 0.34, cageBotY + 0.04 * L.S],
            [0, cageBotY + 0.05 * L.S]
        ], 16);
        const finialMesh = markNamedPart(makeMesh('wisp_cage_finial', finialGeo, matTrim));
        finialMesh.userData.allowFloat = true;
        floatPivot.add(finialMesh);
        finialGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wisp_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
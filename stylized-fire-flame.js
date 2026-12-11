// Asset: stylized_fire_flame | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Safe MASK Cutout + Single-Shell Volumetric Core

export const meta = {
    id: 'stylized_fire_flame',
    name: 'Stylized Fire Flame',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_flame', 'night_beacon'],
    sceneTags: ['vfx', 'fire', 'flame', 'ember', 'blaze', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_ember', options: ['solar_ember', 'blue_plasma', 'eldritch_soul'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.65, max: 1.35, step: 0.15 },
        emberCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasVortexPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Solar Blaze Hero', values: { colorway: 'solar_ember', accentColor: '', radius: 0.95, emberCount: 6, hasVortexPlume: true, nightMode: false } },
        compact_min: { label: 'Compact Hearth Flame', values: { colorway: 'solar_ember', accentColor: '', radius: 0.65, emberCount: 4, hasVortexPlume: false, nightMode: false } },
        grand_max: { label: 'Inferno Maelstrom', values: { colorway: 'solar_ember', accentColor: '#FF5500', radius: 1.35, emberCount: 10, hasVortexPlume: true, nightMode: false } },
        night_or_state: { label: 'Night Soulfire Surge', values: { colorway: 'eldritch_soul', accentColor: '#00E5FF', radius: 1.10, emberCount: 8, hasVortexPlume: true, nightMode: true } },
        alt_silhouette: { label: 'Blue Plasma Flare', values: { colorway: 'blue_plasma', accentColor: '#38B6FF', radius: 0.80, emberCount: 8, hasVortexPlume: false, nightMode: false } }
    },
    relatedAssets: ['molten_lava_geyser', 'ember_torch_brazier', 'arcane_flame_shield', 'volcanic_smoke_plume'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_ember', 'blue_plasma', 'eldritch_soul'], 'solar_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.35, 0.95);
    const emberCount = clampInt(options.emberCount, 4, 10, 6);
    const hasVortexPlume = options.hasVortexPlume !== undefined ? Boolean(options.hasVortexPlume) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, emberCount, hasVortexPlume, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        solar_ember: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#7A0019'],
            glow: '#FF7A1A',
            coal: '#FF4500',
            stone: '#2B2423',
            ash: '#1A1617'
        },
        blue_plasma: {
            ramp: ['#FFFFFF', '#B8F2FF', '#1E90FF', '#0E1A5C'],
            glow: '#38B6FF',
            coal: '#1E88FF',
            stone: '#232B38',
            ash: '#141922'
        },
        eldritch_soul: {
            ramp: ['#F2FFF8', '#7CFFCB', '#00B87C', '#0A2E2A'],
            glow: '#00E5A0',
            coal: '#00C88C',
            stone: '#222E2C',
            ash: '#131C1B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_ember;
    const glowHex = resolveHex(accentColor, pal.glow);
    const rampStops = Array.isArray(pal.ramp) ? pal.ramp : roleProfile.colorRamp4;

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.44,
        rOuter: radius * 0.88,
        hearthH: radius * 0.036,
        flameH: radius * 1.72,
        coreY: radius * 0.54,
        rCore: radius * 0.24
    });

    const texFlameFlipbook = makeVfxFlipbookTexture('stylized_flame', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: rampStops
    });
    const texFlameScroll = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: rampStops
    });
    const texDissolve = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: rampStops
    });
    const texScorchRing = makeVfxAlphaGradient('rune_ring', {
        size: 128, steps: 4, colorRamp: rampStops
    });

    const matAshBacking = makeMat('mat_hearth_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.91, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matCharStone = makeMat('mat_hearth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matCoalGlow = makeMat('mat_coal_ember', 'emissive_core', {
        color: '#3B1E1A', roughness: 0.62, metalness: 0.04,
        emissive: pal.coal, emissiveIntensity: nightMode ? 1.45 : 0.85,
        dayEmissive: pal.coal, dayEmissiveIntensity: 0.85,
        nightEmissive: pal.coal, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlameFlipbook = makeMat('mat_flame_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_flame_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameScroll, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_flame_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDissolve, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matScorchDisc = makeMat('mat_flame_scorch_disc', 'emissive_core', {
        color: '#FFFFFF', map: texScorchRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_flame_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_flame_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.4], pulseHz: 1.8, pulseAmpRange: [0.75, 1.32], flipbookFps: 18 };
    registerMaterialEffect(matFlameFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.32]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0.22, -1.45],
        pulseHz: fxPreset.pulseHz || 1.9,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.35]
    });
    registerMaterialEffect(matRibbonMask, {
        scrollUV: [0.38, -1.15],
        pulseHz: 1.6,
        pulseAmpRange: [0.78, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
        if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
        if (matByName.mat_coal_ember) {
            setDayEmissive(matByName.mat_coal_ember, p.coal, 0.85);
            setNightEmissive(matByName.mat_coal_ember, p.coal, 1.45);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_flame_flipbook', 0.90, 1.65],
            ['mat_flame_vortex_mask', 0.80, 1.55],
            ['mat_flame_ribbon_mask', 0.78, 1.50],
            ['mat_flame_scorch_disc', 0.68, 1.35],
            ['mat_flame_core_solid', 1.05, 1.85],
            ['mat_flame_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const hearthGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.02, 0],
        [L.rOuter * 0.98, L.hearthH * 0.55],
        [L.rInner * 1.25, L.hearthH],
        [0, L.hearthH * 0.85]
    ], 24);
    const hearthBase = markNamedPart(makeMesh('vfx_charred_hearth_base', hearthGeo, matAshBacking));
    animGroup.add(hearthBase);
    hearthGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115 * L.rBase, 0)));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const rRing = L.rOuter * (0.76 + (i % 2) * 0.09);
        const rock = makeMesh(`vfx_hearth_rock_${i + 1}`, rockGeo, matCharStone);
        rock.scale.set(1.15 + (i % 3) * 0.14, 0.62 + (i % 2) * 0.16, 0.95 + ((i + 1) % 2) * 0.18);
        rock.position.set(Math.cos(ang) * rRing, L.hearthH * 0.65, Math.sin(ang) * rRing);
        rock.rotation.set((rand() - 0.5) * 0.28, ang + 0.4, (rand() - 0.5) * 0.24);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * L.rBase, 0)));
    for (let c = 0; c < 3; c++) {
        const ca = (c / 3) * Math.PI * 2 + 0.45;
        const coal = makeMesh(`vfx_coal_chunk_${c + 1}`, coalGeo, matCoalGlow);
        coal.scale.set(1.15, 0.58, 0.95);
        coal.position.set(Math.cos(ca) * L.rInner * 0.42, L.hearthH * 0.95, Math.sin(ca) * L.rInner * 0.42);
        coal.rotation.set(0.18, ca, -0.14);
        animGroup.add(coal);
    }
    coalGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.hearthH + 0.008, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const scorchGeo = new THREE.RingGeometry(L.rInner * 0.65, L.rOuter * 0.88, 28);
    scorchGeo.rotateX(-Math.PI * 0.5);
    const scorchDisc = makeMesh('vfx_scorch_ring_disc', scorchGeo, matScorchDisc, false);
    scorchDisc.userData.allowFloat = true;
    ringOuterPivot.add(scorchDisc);
    scorchGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.hearthH + 0.04 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.1 }
    }));
    for (let a = 0; a < 3; a++) {
        const crownGeo = makeShockwaveRingGeo(L.rInner * 0.72, L.rInner * 1.18, 0.24 * L.rBase, {
            arcDeg: 104, startDeg: a * 120, waveCount: 4, waveAmp: 0.14 * L.rBase
        });
        const crownM = makeMesh(`vfx_flame_crown_arc_${a + 1}`, crownGeo, matFlameFlipbook, false);
        crownM.userData.allowFloat = true;
        ringInnerPivot.add(crownM);
        crownGeo.dispose();
    }

    for (let t = 0; t < 4; t++) {
        const ta = (t / 4) * Math.PI * 2 + 0.22;
        const cosA = Math.cos(ta);
        const sinA = Math.sin(ta);
        const sideX = -sinA;
        const sideZ = cosA;
        const tongueH = L.flameH * (0.78 + (t % 2) * 0.20);
        const rStart = L.rInner * 0.52;
        const rMid = L.rInner * (0.74 + (t % 2) * 0.10);
        const swirl = (t % 2 === 0 ? 1 : -1) * 0.16 * L.rBase;
        const pts = [
            [cosA * rStart, 0.02 * L.rBase, sinA * rStart],
            [cosA * rMid + sideX * swirl * 0.5, tongueH * 0.34, sinA * rMid + sideZ * swirl * 0.5],
            [cosA * (rMid * 0.62) + sideX * swirl, tongueH * 0.68, sinA * (rMid * 0.62) + sideZ * swirl],
            [cosA * (rStart * 0.28) - sideX * swirl * 0.4, tongueH, sinA * (rStart * 0.28) - sideZ * swirl * 0.4]
        ];
        const tongueGeo = makeTaperedTube(pts, [0.16 * L.rBase, 0.19 * L.rBase, 0.10 * L.rBase, 0.015 * L.rBase], 12, 8, {
            profile: 'blade_lock', aspect: 0.62, vfxFadeEnds: true
        });
        const tongueMesh = makeMesh(`vfx_flame_tongue_${t + 1}`, tongueGeo, matFlameFlipbook, false);
        tongueMesh.userData.allowFloat = true;
        ringInnerPivot.add(tongueMesh);
        tongueGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.35 }
    }));

    const coreGeo = makeLatheProfile([
        [0, -L.rCore * 1.15],
        [L.rCore * 0.68, -L.rCore * 0.92],
        [L.rCore * 1.02, -L.rCore * 0.24],
        [L.rCore * 0.88, L.rCore * 0.52],
        [L.rCore * 0.42, L.rCore * 1.45],
        [L.rCore * 0.12, L.rCore * 2.15],
        [0, L.rCore * 2.48]
    ], 16);
    const corePair = makeVolumetricShellPair('vfx_flame_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rBase, 0)));
    for (let e = 0; e < emberCount; e++) {
        const ea = (e / emberCount) * Math.PI * 2 + 0.3;
        const rOrbit = L.rInner * (0.85 + (e % 3) * 0.34);
        const yOrbit = (0.28 + (e / emberCount) * 1.18) * L.rBase;
        const ember = makeMesh(`vfx_ember_spark_${e + 1}`, emberGeo, e % 3 === 0 ? matCoreSolid : matCharStone, false);
        ember.scale.set(0.85, 1.35, 0.85);
        ember.position.set(Math.cos(ea) * rOrbit, yOrbit, Math.sin(ea) * rOrbit);
        ember.rotation.set(0.32 * e, ea, 0.24);
        ember.userData.allowFloat = true;
        ringOuterPivot.add(ember);
    }
    emberGeo.dispose();

    if (hasVortexPlume) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.62 * L.rBase, L.flameH * 0.92, {
            radialSeg: 20, heightSeg: 10, twistTurns: 1.15, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_flame_vortex_plume', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.06 * L.rBase, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const baseAng = (r / 3) * Math.PI * 2;
            const ribPts = [];
            for (let s = 0; s <= 5; s++) {
                const u = s / 5;
                const ang = baseAng + u * 1.65;
                const rad = L.rInner * (0.95 + Math.sin(u * Math.PI) * 0.45 - u * 0.35);
                ribPts.push([Math.cos(ang) * rad, (0.14 + u * 1.42) * L.rBase, Math.sin(ang) * rad]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.04 * L.rBase, 0.08 * L.rBase, 0.055 * L.rBase, 0.015 * L.rBase], 12, 6, {
                profile: 'ribbon', aspect: 0.45, vfxFadeEnds: true
            });
            const ribMesh = makeMesh(`vfx_flame_wisp_ribbon_${r + 1}`, ribGeo, matRibbonMask, false);
            ribMesh.userData.allowFloat = true;
            ringOuterPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_fire_flame_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
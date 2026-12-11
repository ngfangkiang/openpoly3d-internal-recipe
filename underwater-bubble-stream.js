// Asset: underwater_bubble_stream | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Shell BLEND

export const meta = {
    id: 'underwater_bubble_stream',
    name: 'Underwater Bubble Stream',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_vfx', 'rotary_stream', 'underwater_vent'],
    sceneTags: ['vfx', 'underwater', 'bubble', 'stream', 'ocean', 'aquatic', 'water', 'vent'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tropical_aqua', options: ['tropical_aqua', 'abyssal_biolum', 'thermal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        streamHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.4, step: 0.3 },
        bubbleDensity: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasCurrentRibbons: { type: 'boolean', group: 'structure', default: true },
        hasVentBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tropical Reef Stream',
            values: { colorway: 'tropical_aqua', accentColor: '', streamHeight: 1.8, bubbleDensity: 12, hasCurrentRibbons: true, hasVentBase: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Vent Plume',
            values: { colorway: 'tropical_aqua', accentColor: '', streamHeight: 1.2, bubbleDensity: 8, hasCurrentRibbons: false, hasVentBase: true, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abyssal Geyser',
            values: { colorway: 'abyssal_biolum', accentColor: '', streamHeight: 2.4, bubbleDensity: 16, hasCurrentRibbons: true, hasVentBase: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Surge',
            values: { colorway: 'abyssal_biolum', accentColor: '#00E5FF', streamHeight: 1.8, bubbleDensity: 12, hasCurrentRibbons: true, hasVentBase: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Thermal Free Column',
            values: { colorway: 'thermal_jade', accentColor: '#4DFFB8', streamHeight: 2.1, bubbleDensity: 16, hasCurrentRibbons: false, hasVentBase: false, nightMode: false }
        }
    },
    relatedAssets: ['coral_reef_cluster', 'bioluminescent_jellyfish', 'sunken_treasure_chest', 'arcane_water_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tropical_aqua', 'abyssal_biolum', 'thermal_jade'], 'tropical_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const streamHeight = clamp(options.streamHeight, 1.2, 2.4, 1.8);
    const bubbleDensity = clampInt(options.bubbleDensity, 8, 16, 12);
    const hasCurrentRibbons = options.hasCurrentRibbons !== undefined ? Boolean(options.hasCurrentRibbons) : true;
    const hasVentBase = options.hasVentBase !== undefined ? Boolean(options.hasVentBase) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, streamHeight, bubbleDensity, hasCurrentRibbons, hasVentBase, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tropical_aqua: {
            ramp: ['#FFFFFF', '#B8F7FF', '#2EC4E6', '#0A4B78'],
            pearl: '#C8F4FF',
            glow: '#2EE6FF',
            rock: '#435361',
            coral: '#E87368',
            backing: '#142330'
        },
        abyssal_biolum: {
            ramp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#160E4A'],
            pearl: '#B2E4FF',
            glow: '#00E5FF',
            rock: '#2E3444',
            coral: '#8D5CE6',
            backing: '#101524'
        },
        thermal_jade: {
            ramp: ['#FFFFFF', '#C4FFE8', '#29C79B', '#0B4A42'],
            pearl: '#CCFCEB',
            glow: '#4DFFB8',
            rock: '#3D4C4A',
            coral: '#E39A4B',
            backing: '#132422'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tropical_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const scaleH = streamHeight / 1.8;
    const L = strictLayout({
        streamH: streamHeight,
        scaleH,
        rBase: 0.62 * (0.85 + 0.15 * scaleH),
        rRingOuter: 0.56 * (0.85 + 0.15 * scaleH),
        rRingInner: 0.30 * (0.85 + 0.15 * scaleH),
        rStreamTop: 0.48 * (0.85 + 0.15 * scaleH),
        rBubbleHero: 0.15 * (0.88 + 0.12 * scaleH),
        coreY: streamHeight * 0.54,
        surfaceY: streamHeight * 0.92,
        ventH: 0.24 * (0.88 + 0.12 * scaleH),
        bubbleCount: bubbleDensity
    });

    const texCaustic = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texDissolve = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRuneRipple = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04
    });
    const matVentRock = makeMat('mat_vent_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matCoral = makeMat('mat_coral_accent', 'organic_skin', {
        color: pal.coral, roughness: 0.54, metalness: 0.02, microTexture: true, microKind: 'cork'
    });
    const matBubblePearl = makeMat('mat_bubble_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.08, metalness: 0.24, clearcoat: 1.0, clearcoatRoughness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.48 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matBubbleSpec = makeMat('mat_bubble_spec', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.40,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });
    const matBubbleCore = makeMat('mat_bubble_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matBubbleHalo = makeMat('mat_bubble_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matCausticMask = makeMat('mat_caustic_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRuneRipple, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCaustic, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDissolve, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const basePulseHz = roleProfile?.materialEffects?.pulseHz || 1.4;
    registerMaterialEffect(matCausticMask, { scrollUV: [0.22, 0], pulseHz: basePulseHz, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0.16, -1.35], pulseHz: basePulseHz * 1.15, pulseAmpRange: [0.72, 1.30] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0, -1.65], pulseHz: basePulseHz * 1.25, pulseAmpRange: [0.70, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tropical_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_backing) matByName.mat_vfx_backing.color.set(p.backing);
        if (matByName.mat_vent_rock) matByName.mat_vent_rock.color.set(p.rock);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_bubble_pearl) matByName.mat_bubble_pearl.color.set(p.pearl);
        if (matByName.mat_bubble_halo) matByName.mat_bubble_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_bubble_pearl', 0.18, 0.48],
            ['mat_bubble_core', 0.85, 1.70],
            ['mat_bubble_halo', 0.60, 1.30],
            ['mat_caustic_mask', 0.72, 1.55],
            ['mat_vortex_mask', 0.65, 1.45],
            ['mat_ribbon_mask', 0.68, 1.50]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.012],
        [L.rBase * 0.90, 0.018],
        [L.rRingInner * 0.45, 0.016],
        [0, 0.012]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    if (hasVentBase) {
        const ventRimGeo = makeLatheProfile([
            [0, 0],
            [L.rBase * 0.76, 0],
            [L.rBase * 0.70, L.ventH * 0.42],
            [L.rBase * 0.50, L.ventH * 0.86],
            [L.rBase * 0.42, L.ventH],
            [L.rBase * 0.28, L.ventH * 0.92],
            [L.rBase * 0.22, L.ventH * 0.34],
            [0, L.ventH * 0.26]
        ], 18);
        const ventRim = markNamedPart(makeMesh('vfx_seabed_vent', bakeConvexEdgeHighlight(makeFaceted(ventRimGeo)), matVentRock));
        animGroup.add(ventRim);

        const ventPoolGeo = makeLatheProfile([
            [0, L.ventH * 0.24],
            [L.rBase * 0.24, L.ventH * 0.24],
            [L.rBase * 0.26, L.ventH * 0.38],
            [L.rBase * 0.16, L.ventH * 0.44],
            [0, L.ventH * 0.46]
        ], 16);
        const ventPool = makeMesh('vfx_vent_fissure_core', ventPoolGeo, matBubbleCore, false);
        animGroup.add(ventPool);
        ventPoolGeo.dispose();

        const rockConfigs = [
            { ang: 0.35, dist: 0.56, r: 0.15, sx: 1.25, sy: 0.82, sz: 1.05 },
            { ang: 1.65, dist: 0.52, r: 0.13, sx: 1.05, sy: 0.95, sz: 1.20 },
            { ang: 2.85, dist: 0.60, r: 0.16, sx: 1.30, sy: 0.74, sz: 0.96 },
            { ang: 4.10, dist: 0.54, r: 0.12, sx: 0.95, sy: 0.88, sz: 1.15 },
            { ang: 5.35, dist: 0.58, r: 0.14, sx: 1.18, sy: 0.78, sz: 1.08 }
        ];
        for (let i = 0; i < rockConfigs.length; i++) {
            const rc = rockConfigs[i];
            const rBlob = makeSmoothBlob(rc.r * (0.85 + 0.15 * L.scaleH), {
                wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.1,
                scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz, seed: 31 + i * 17
            });
            const rMesh = makeMesh(`vfx_vent_rock_${i + 1}`, bakeConvexEdgeHighlight(makeFaceted(rBlob)), matVentRock);
            rMesh.position.set(
                Math.cos(rc.ang) * L.rBase * rc.dist,
                rc.r * rc.sy * 0.42,
                Math.sin(rc.ang) * L.rBase * rc.dist
            );
            rMesh.rotation.set((rand() - 0.5) * 0.12, rc.ang + 0.4, (rand() - 0.5) * 0.12);
            animGroup.add(rMesh);
        }

        const coralConfigs = [
            { ang: 0.95, dist: 0.46, h: 0.26, lean: 0.09 },
            { ang: 3.65, dist: 0.44, h: 0.21, lean: -0.08 }
        ];
        for (let c = 0; c < coralConfigs.length; c++) {
            const cc = coralConfigs[c];
            const cx = Math.cos(cc.ang) * L.rBase * cc.dist;
            const cz = Math.sin(cc.ang) * L.rBase * cc.dist;
            const hC = cc.h * (0.88 + 0.12 * L.scaleH);
            const pts = [
                [cx, 0.01, cz],
                [cx + cc.lean * 0.4, hC * 0.45, cz + cc.lean * 0.3],
                [cx + cc.lean, hC, cz - cc.lean * 0.4]
            ];
            const cGeo = makeTaperedTube(pts, [0.048, 0.036, 0.022], 10, 8, { capEnds: true });
            const cMesh = makeMesh(`vfx_vent_coral_${c + 1}`, cGeo, matCoral);
            animGroup.add(cMesh);
            cGeo.dispose();
        }
    }

    const bubblePts = [];
    const profileSteps = 8;
    for (let s = 0; s <= profileSteps; s++) {
        const theta = -Math.PI * 0.5 + (s / profileSteps) * Math.PI;
        const rProfile = s === 0 || s === profileSteps ? 0 : Math.cos(theta);
        const yProfile = Math.sin(theta) * (theta > 0 ? 0.90 : 0.84);
        bubblePts.push([rProfile, yProfile]);
    }
    const unitBubbleGeo = makeLatheProfile(bubblePts, 14);
    const unitSpecGeo = makeLatheProfile([
        [0, -0.35], [0.95, -0.15], [1.0, 0.10], [0.65, 0.35], [0, 0.42]
    ], 8);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const causticDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.65, L.rRingOuter, 28);
    causticDiscGeo.rotateX(-Math.PI * 0.5);
    const causticDisc = makeMesh('vfx_caustic_ring', causticDiscGeo, matCausticMask, false);
    causticDisc.userData.allowFloat = true;
    ringOuterPivot.add(causticDisc);
    causticDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rStreamTop * 0.72, L.rStreamTop * 1.06, 0.08, {
            radialSeg: 14, ringSeg: 2, arcDeg: 100, startDeg: a * 120 + 15, waveCount: 3, waveAmp: 0.022
        });
        const arcMesh = makeMesh(`vfx_surface_arc_${a + 1}`, arcGeo, matCausticMask, false);
        arcMesh.position.set(0, L.surfaceY - 0.024, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.10, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.90 }
    }));

    const outerCount = Math.ceil(L.bubbleCount * 0.5);
    const innerCount = L.bubbleCount - outerCount;

    for (let i = 0; i < outerCount; i++) {
        const t = (i + 0.35) / outerCount;
        const yPos = 0.14 + t * (L.streamH - 0.24);
        const spiralAng = t * Math.PI * 3.4 + (i % 2) * 0.55;
        const radialSpread = L.rRingInner * 0.52 + t * (L.rStreamTop * 0.58) + (i % 3 === 0 ? 0.04 : -0.02);
        const rBub = (0.045 + 0.068 * Math.sin(t * Math.PI * 0.85 + 0.3) + (i % 3 === 0 ? 0.022 : 0)) * (0.90 + 0.10 * L.scaleH);

        const bMesh = makeMesh(`vfx_bubble_outer_${i + 1}`, unitBubbleGeo, matBubblePearl);
        bMesh.position.set(Math.cos(spiralAng) * radialSpread, yPos, Math.sin(spiralAng) * radialSpread);
        bMesh.scale.set(rBub, rBub * (0.94 + (i % 2) * 0.10), rBub);
        bMesh.rotation.set((rand() - 0.5) * 0.18, spiralAng, (rand() - 0.5) * 0.18);
        bMesh.userData.allowFloat = true;
        ringOuterPivot.add(bMesh);
    }

    for (let j = 0; j < innerCount; j++) {
        const t = (j + 0.5) / Math.max(1, innerCount);
        const yPos = 0.08 + t * (L.streamH - 0.28);
        const spiralAng = -t * Math.PI * 3.8 + 1.1;
        const radialSpread = L.rRingInner * 0.28 + t * (L.rStreamTop * 0.38);
        const rBub = (0.036 + 0.056 * (0.4 + 0.6 * t)) * (0.90 + 0.10 * L.scaleH);

        const bMesh = makeMesh(`vfx_bubble_inner_${j + 1}`, unitBubbleGeo, matBubblePearl);
        bMesh.position.set(Math.cos(spiralAng) * radialSpread, yPos, Math.sin(spiralAng) * radialSpread);
        bMesh.scale.set(rBub, rBub * 0.96, rBub);
        bMesh.rotation.set((rand() - 0.5) * 0.16, spiralAng, (rand() - 0.5) * 0.16);
        bMesh.userData.allowFloat = true;
        ringInnerPivot.add(bMesh);
    }

    if (hasCurrentRibbons) {
        const vortexGeo = makeErodedVortexGeo(L.rRingInner * 0.68, L.rStreamTop * 0.94, L.streamH * 0.84, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.78
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_current_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const baseAng = (r / 3) * Math.PI * 2;
            const ribPts = [];
            const ribRadii = [];
            const segs = 12;
            for (let k = 0; k <= segs; k++) {
                const u = k / segs;
                const ang = baseAng + u * Math.PI * 1.45;
                const rad = L.rRingInner * 0.72 + u * (L.rStreamTop * 0.56);
                const yy = 0.04 + u * (L.streamH * 0.80);
                ribPts.push([Math.cos(ang) * rad, yy, Math.sin(ang) * rad]);
                ribRadii.push(0.012 + 0.028 * Math.sin(u * Math.PI));
            }
            const ribGeo = makeTaperedTube(ribPts, ribRadii, 16, 4, {
                profile: 'ribbon', aspect: 2.2, openEnded: true, vfxFadeEnds: true
            });
            const ribMesh = makeMesh(`vfx_current_ribbon_${r + 1}`, ribGeo, matRibbonMask, false);
            ribMesh.userData.allowFloat = true;
            ringInnerPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const heroBubGeo = unitBubbleGeo.clone();
    heroBubGeo.scale(L.rBubbleHero, L.rBubbleHero, L.rBubbleHero);
    const heroShell = makeVolumetricShellPair('vfx_hero_bubble', heroBubGeo, matBubbleCore, matBubbleHalo, { coreScale: 0.76 });
    heroShell.coreMesh.userData.allowFloat = true;
    heroShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(heroShell.group);
    heroBubGeo.dispose();

    const specDot = makeMesh('vfx_hero_bubble_glint', unitSpecGeo, matBubbleSpec, false);
    specDot.position.set(L.rBubbleHero * 0.42, L.rBubbleHero * 0.48, L.rBubbleHero * 0.56);
    specDot.scale.setScalar(L.rBubbleHero * 0.24);
    specDot.rotation.set(-0.55, 0.45, -0.25);
    specDot.userData.allowFloat = true;
    floatPivot.add(specDot);

    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const rMicro = L.rBubbleHero * (0.24 + (m % 2) * 0.09);
        const micro = makeMesh(`vfx_micro_bubble_${m + 1}`, unitBubbleGeo, matBubblePearl);
        micro.position.set(
            Math.cos(ma) * L.rBubbleHero * 1.65,
            (m % 2 === 0 ? 0.14 : -0.14) * L.scaleH,
            Math.sin(ma) * L.rBubbleHero * 1.65
        );
        micro.scale.set(rMicro, rMicro * 0.94, rMicro);
        micro.userData.allowFloat = true;
        floatPivot.add(micro);
    }

    unitBubbleGeo.dispose();
    unitSpecGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bubble_stream_bounds', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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
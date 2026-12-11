// Asset: arcane_jump_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground arcane jump-pad rune with carved stone/brass plinth, 512px launch seal decal,
// counter-rotating MASK glyph rings, floating obelisk shards, tiered 3D jump chevrons, and volumetric core.

export const meta = {
    id: 'arcane_jump_rune',
    name: 'Arcane Jump Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'jump_pad', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'magic', 'jump', 'arcane', 'fantasy', 'launch_pad'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_gold', 'astral_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.40, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasUpdraftFunnel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcane Jump Pad',
            values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.05, shardCount: 6, ringTiers: 3, hasUpdraftFunnel: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Launch Seal',
            values: { colorway: 'solar_gold', accentColor: '', radius: 0.80, shardCount: 4, ringTiers: 1, hasUpdraftFunnel: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Astral Geyser',
            values: { colorway: 'astral_violet', accentColor: '', radius: 1.40, shardCount: 8, ringTiers: 3, hasUpdraftFunnel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Overcharge',
            values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.10, shardCount: 6, ringTiers: 2, hasUpdraftFunnel: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Leap Ring',
            values: { colorway: 'solar_gold', accentColor: '#FF9E2C', radius: 1.25, shardCount: 8, ringTiers: 2, hasUpdraftFunnel: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_shield_dome', 'mana_well_crystal', 'floating_waypoint_beacon', 'rune_teleport_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_gold', 'astral_violet'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.40, 1.05);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 3);
    const hasUpdraftFunnel = options.hasUpdraftFunnel !== undefined ? Boolean(options.hasUpdraftFunnel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, ringTiers, hasUpdraftFunnel, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#18104E'],
            glow: '#00E5FF',
            stone: '#363F50',
            backing: '#171C26',
            brass: '#D4A24C'
        },
        solar_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#4B4339',
            backing: '#211C18',
            brass: '#E0B25A'
        },
        astral_violet: {
            ramp: ['#FFFFFF', '#F3B8FF', '#9B4DFF', '#260B4A'],
            glow: '#D15CFF',
            stone: '#3A3248',
            backing: '#191424',
            brass: '#C9A86A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rPlinth: radius * 1.04,
        rOuter: radius * 0.96,
        rInner: radius * 0.58,
        rCore: radius * 0.20,
        plinthH: 0.028,
        bezelH: 0.046,
        vortexH: radius * 1.48,
        coreY: radius * 0.56,
        shardCount,
        ringTiers,
        hasUpdraftFunnel
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texUpdraft = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_rune_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texUpdraft, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matDecalSeal = makeCanvasDecal('mat_jump_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(14, 18, 28, 0.88)';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = i % 2 === 0 ? rMax * 0.78 : rMax * 0.82;
            const r1 = rMax * 0.92;
            ctx.strokeStyle = i % 2 === 0 ? '#FFFFFF' : pal.brass;
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let k = -1; k <= 1; k++) {
            const oy = cy + k * 46;
            const span = 78 - Math.abs(k) * 14;
            ctx.beginPath();
            ctx.moveTo(cx - span, oy + 26);
            ctx.lineTo(cx, oy - 24);
            ctx.lineTo(cx + span, oy + 26);
            ctx.stroke();
        }
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.42,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.20 : 0.58,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: fxPulseHz, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.65], pulseHz: fxPulseHz * 1.15, pulseAmpRange: [0.72, 1.38] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_backing) matByName.mat_rune_backing.color.set(p.backing);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.82, 1.60],
            ['mat_vfx_glyph_mask', 0.74, 1.50],
            ['mat_vfx_vortex_mask', 0.68, 1.45],
            ['mat_vfx_core_solid', 0.92, 1.75],
            ['mat_vfx_halo_blend', 0.60, 1.30],
            ['mat_jump_seal_decal', 0.58, 1.20]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.68],
        [L.rPlinth * 0.95, L.plinthH],
        [0, L.plinthH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rPlinth * 0.92, 0.008],
        [L.rPlinth * 1.05, 0.008],
        [L.rPlinth * 1.06, L.bezelH * 0.72],
        [L.rPlinth * 1.01, L.bezelH],
        [L.rPlinth * 0.94, L.bezelH],
        [L.rPlinth * 0.92, 0.008]
    ], 32);
    const bezel = markNamedPart(makeMesh('vfx_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const claspGeo = makeBeveledExtrude([
        [-0.065 * L.R, 0],
        [0.065 * L.R, 0],
        [0.048 * L.R, 0.062],
        [-0.048 * L.R, 0.062]
    ], 0.14 * L.R, 0.008, { bevelSegments: 2 });
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const clasp = makeMesh(`vfx_anchor_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ang) * L.rPlinth * 0.99, 0.004, Math.sin(ang) * L.rPlinth * 0.99);
        clasp.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    mountSurfaceDecal('decal_jump_seal', backing, matDecalSeal, [L.rPlinth * 1.68, L.rPlinth * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const spinBaseRpm = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 16;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.bezelH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBaseRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.74, L.rOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.R],
        [0.055 * L.R, -0.07 * L.R],
        [0.088 * L.R, 0.04 * L.R],
        [0.064 * L.R, 0.16 * L.R],
        [0, 0.22 * L.R]
    ], 6)));
    const crystalTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.058 * L.R, 0));
    const stoneCollarGeo = makeLatheProfile([
        [0.058 * L.R, -0.018 * L.R],
        [0.098 * L.R, -0.018 * L.R],
        [0.098 * L.R, 0.018 * L.R],
        [0.058 * L.R, 0.018 * L.R],
        [0.058 * L.R, -0.018 * L.R]
    ], 6);

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrb = L.rOuter * 0.89;
        const yLev = (0.24 + (i % 2) * 0.16) * L.R;
        const sx = Math.cos(ang) * rOrb;
        const sz = Math.sin(ang) * rOrb;

        const stone = makeMesh(`vfx_rune_stone_${i + 1}`, obeliskGeo, matStone);
        stone.position.set(sx, yLev, sz);
        stone.rotation.set(0.22 * Math.sin(ang), -ang, -0.22 * Math.cos(ang));
        stone.userData.allowFloat = true;
        ringOuterPivot.add(stone);

        const collar = makeMesh(`vfx_stone_collar_${i + 1}`, stoneCollarGeo, matBrass);
        collar.position.set(sx, yLev + 0.02 * L.R, sz);
        collar.rotation.copy(stone.rotation);
        collar.userData.allowFloat = true;
        ringOuterPivot.add(collar);

        const tip = makeMesh(`vfx_rune_crystal_${i + 1}`, crystalTipGeo, matCoreSolid, false);
        tip.position.set(sx * 0.94, yLev + 0.25 * L.R, sz * 0.94);
        tip.rotation.set(0.15, ang, 0.15);
        tip.userData.allowFloat = true;
        ringOuterPivot.add(tip);
    }
    obeliskGeo.dispose();
    crystalTipGeo.dispose();
    stoneCollarGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -spinBaseRpm * 1.5, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.95 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.12, 0.13 * L.R, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (L.hasUpdraftFunnel) {
        const vortexGeo = makeErodedVortexGeo(0.28 * L.R, 0.74 * L.R, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.14
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_updraft_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const baseA = (r / 3) * Math.PI * 2;
            const pts = [];
            for (let s = 0; s <= 10; s++) {
                const t = s / 10;
                const a = baseA + t * Math.PI * 1.15;
                const rad = L.rInner * (0.62 + t * 0.56);
                pts.push([Math.cos(a) * rad, 0.04 + t * (L.vortexH * 0.88), Math.sin(a) * rad]);
            }
            const ribGeo = makeTaperedTube(pts, [0.015 * L.R, 0.042 * L.R, 0.010 * L.R], 14, 6, {
                profile: 'ribbon', aspect: 2.2, vfxFadeEnds: true
            });
            const ribM = makeMesh(`vfx_updraft_ribbon_${r + 1}`, ribGeo, matGlyphMask, false);
            ribM.userData.allowFloat = true;
            ringInnerPivot.add(ribM);
            ribGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: spinBaseRpm * 1.15, spinAxis: 'y', bobAmpMeters: 0.065, bobHz: 1.05 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_launch_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const cW = 0.18 * L.R;
    const cH = 0.16 * L.R;
    const cT = 0.046 * L.R;
    const chevOuterGeo = makeBeveledExtrude([
        [0, cH * 0.55],
        [cW * 0.5, -cH * 0.25],
        [cW * 0.5, -cH * 0.25 - cT],
        [0, cH * 0.55 - cT * 1.35],
        [-cW * 0.5, -cH * 0.25 - cT],
        [-cW * 0.5, -cH * 0.25]
    ], 0.026 * L.R, 0.004, { bevelSegments: 2 });

    for (let tier = 0; tier < L.ringTiers; tier++) {
        const yOff = (-0.22 + tier * 0.34) * L.R;
        const rTier = (0.44 + tier * 0.11) * L.R;
        const count = 3;
        for (let k = 0; k < count; k++) {
            const ang = (k / count) * Math.PI * 2 + tier * (Math.PI / 3);
            const chev = makeMesh(`vfx_jump_chevron_${tier + 1}_${k + 1}`, chevOuterGeo, tier === 0 ? matBrass : matCoreSolid, false);
            chev.position.set(Math.cos(ang) * rTier, yOff, Math.sin(ang) * rTier);
            chev.rotation.y = -ang + Math.PI * 0.5;
            chev.userData.allowFloat = true;
            floatPivot.add(chev);
        }
    }
    chevOuterGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.18 : -0.14) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_rune_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_jump_volume',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.vortexH * 0.5, 0],
        radius: L.rInner * 1.05,
        height: L.vortexH,
        axis: 'y',
        layer: 'prop'
    });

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
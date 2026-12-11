// Asset: arena_spawn_circle | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored competitive arena spawn circle with dark-backed plinth, directional chevron,
// perimeter anchor pylons, counter-rotating MASK rune rings, and volumetric spawn beacon.

export const meta = {
    id: 'arena_spawn_circle',
    name: 'Arena Spawn Circle',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'spawn_pad', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'arena', 'spawn', 'circle', 'rune', 'signifier', 'portal', 'pvp'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'champion_cyan', options: ['champion_cyan', 'valor_gold', 'crimson_duel', 'emerald_arena'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.50, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSpawnBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Champion Spawn Ring', values: { colorway: 'champion_cyan', accentColor: '', radius: 1.15, pylonCount: 4, ringTiers: 2, hasSpawnBeacon: true, nightMode: false } },
        compact_min: { label: 'Compact Duel Pad', values: { colorway: 'valor_gold', accentColor: '', radius: 0.85, pylonCount: 3, ringTiers: 1, hasSpawnBeacon: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Arena', values: { colorway: 'crimson_duel', accentColor: '', radius: 1.50, pylonCount: 6, ringTiers: 3, hasSpawnBeacon: true, nightMode: false } },
        night_or_state: { label: 'Night Spawn Surge', values: { colorway: 'champion_cyan', accentColor: '#00E5FF', radius: 1.20, pylonCount: 4, ringTiers: 2, hasSpawnBeacon: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Rune Relay', values: { colorway: 'emerald_arena', accentColor: '#3BF59A', radius: 1.30, pylonCount: 5, ringTiers: 3, hasSpawnBeacon: false, nightMode: false } }
    },
    relatedAssets: ['arena_victory_pedestal', 'arena_barrier_pylon', 'arena_heal_beacon', 'arena_trap_sigil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['champion_cyan', 'valor_gold', 'crimson_duel', 'emerald_arena'], 'champion_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.50, 1.15);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const hasSpawnBeacon = options.hasSpawnBeacon !== undefined ? Boolean(options.hasSpawnBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, ringTiers, hasSpawnBeacon, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        champion_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#141B4D'], glow: '#00E5FF', stone: '#363F4E', metal: '#9AA8B8', brass: '#D4A24C' },
        valor_gold: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', stone: '#474038', metal: '#B4BAC2', brass: '#E0AE4F' },
        crimson_duel: { ramp: ['#FFF0E6', '#FF785A', '#C91D34', '#2D0910'], glow: '#FF3B6B', stone: '#3A2E36', metal: '#8F96A3', brass: '#C78A42' },
        emerald_arena: { ramp: ['#F2FFF8', '#8CFFD1', '#14B86E', '#0B3322'], glow: '#2EE898', stone: '#31423C', metal: '#9EB0AA', brass: '#CFA452' }
    };
    const pal = PALETTES[colorway] || PALETTES.champion_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBase = radius;
    const L = strictLayout({
        rBase,
        rBacking: rBase * 1.06,
        rBezelOuter: rBase * 1.02,
        rBezelInner: rBase * 0.86,
        rRuneOuter: rBase * 0.84,
        rRuneInner: rBase * 0.46,
        rPylonRing: rBase * 0.94,
        plinthH: 0.038 * rBase,
        bezelH: 0.064 * rBase,
        pylonH: 0.34 * rBase,
        vortexH: 1.38 * rBase,
        coreY: hasSpawnBeacon ? 0.78 * rBase : 0.46 * rBase,
        rOrb: 0.16 * rBase,
        rMote: 0.042 * rBase,
        pylonCount,
        ringTiers,
        hasSpawnBeacon: hasSpawnBeacon ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_arena_backing', 'stone_mineral', {
        color: '#181E28', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microKind: 'stone'
    });
    const matMetal = makeMat('mat_arena_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_arena_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.82
    });
    const matRuneMask = makeMat('mat_spawn_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_spawn_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_spawn_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_spawn_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_spawn_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const floorSealDecal = makeCanvasDecal('mat_spawn_floor_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141923';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = i % 2 === 0 ? rMax * 0.58 : rMax * 0.66;
            const r1 = rMax * 0.88;
            ctx.strokeStyle = i % 4 === 0 ? glowHex : pal.brass;
            ctx.lineWidth = i % 4 === 0 ? w * 0.016 : w * 0.008;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const px = cx + Math.cos(a) * rMax * 0.54;
            const py = cy + Math.sin(a) * rMax * 0.54;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy + rMax * 0.34);
        ctx.lineTo(cx - rMax * 0.14, cy + rMax * 0.12);
        ctx.lineTo(cx, cy + rMax * 0.18);
        ctx.lineTo(cx + rMax * 0.14, cy + rMax * 0.12);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, clipCircle: true, alphaTest: 0.35, roughness: 0.42, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const fxSpec = roleProfile.materialEffects || { scrollUV: [0, -1.2], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: fxSpec.pulseHz || 1.4, pulseAmpRange: fxSpec.pulseAmpRange || [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: fxSpec.scrollUV || [0, -1.25], pulseHz: 1.85, pulseAmpRange: [0.70, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.champion_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_metal) matByName.mat_arena_metal.color.set(p.metal);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_spawn_rune_mask', 0.85, 1.65],
            ['mat_spawn_glyph_mask', 0.78, 1.55],
            ['mat_spawn_vortex_mask', 0.72, 1.50],
            ['mat_spawn_core_solid', 0.92, 1.75],
            ['mat_spawn_halo_blend', 0.62, 1.30],
            ['mat_spawn_floor_seal', 0.32, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.99, L.plinthH * 0.65],
        [L.rBezelOuter * 0.98, L.plinthH],
        [0, L.plinthH]
    ], 32);
    const backing = markNamedPart(makeMesh('arena_daylight_plinth', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBezelInner, L.plinthH * 0.5],
        [L.rBezelOuter, L.plinthH * 0.5],
        [L.rBezelOuter * 1.01, L.bezelH * 0.72],
        [L.rBezelOuter * 0.98, L.bezelH],
        [L.rBezelInner * 1.02, L.bezelH],
        [L.rBezelInner, L.plinthH * 0.82],
        [L.rBezelInner, L.plinthH * 0.5]
    ], 32);
    const bezel = markNamedPart(makeMesh('arena_outer_bezel', bezelGeo, matMetal));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const innerTrimGeo = makeLatheProfile([
        [L.rRuneInner * 0.78, L.plinthH * 0.6],
        [L.rRuneInner * 0.92, L.plinthH * 0.6],
        [L.rRuneInner * 0.90, L.plinthH + 0.014 * L.rBase],
        [L.rRuneInner * 0.80, L.plinthH + 0.014 * L.rBase],
        [L.rRuneInner * 0.78, L.plinthH * 0.6]
    ], 24);
    const innerTrim = markNamedPart(makeMesh('arena_inner_collar', innerTrimGeo, matBrass));
    animGroup.add(innerTrim);
    innerTrimGeo.dispose();

    const sealDiam = L.rBezelInner * 1.78;
    mountSurfaceDecal('arena_floor_seal_decal', backing, floorSealDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    const chevronPts = [
        [0, 0.16 * L.rBase],
        [0.14 * L.rBase, -0.06 * L.rBase],
        [0.06 * L.rBase, -0.06 * L.rBase],
        [0, 0.04 * L.rBase],
        [-0.06 * L.rBase, -0.06 * L.rBase],
        [-0.14 * L.rBase, -0.06 * L.rBase]
    ];
    const chevronGeo = makeBeveledExtrude(chevronPts, 0.032 * L.rBase, 0.008 * L.rBase, { axis: 'y', bevelSegments: 2 });
    const chevronMesh = markNamedPart(makeMesh('arena_forward_chevron', chevronGeo, matBrass));
    chevronMesh.position.set(0, L.bezelH + 0.008 * L.rBase, L.rPylonRing * 1.02);
    animGroup.add(chevronMesh);
    chevronGeo.dispose();

    const pylonBaseGeo = makeRoundedBox(0.16 * L.rBase, L.pylonH * 0.62, 0.16 * L.rBase, 0.025 * L.rBase, { segments: 2, taper: 0.78 });
    const pylonCollarGeo = makeRoundedBox(0.18 * L.rBase, 0.042 * L.rBase, 0.18 * L.rBase, 0.012 * L.rBase, 2);
    const pylonCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * L.rBase, 0)));
    const rivetGeo = makeLatheProfile([[0, 0], [0.026 * L.rBase, 0], [0.022 * L.rBase, 0.016 * L.rBase], [0, 0.020 * L.rBase]], 8);

    const pylonTips = [];
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2 + Math.PI / pylonCount;
        const px = Math.cos(ang) * L.rPylonRing;
        const pz = Math.sin(ang) * L.rPylonRing;

        const pBase = makeMesh(`arena_pylon_base_${i + 1}`, pylonBaseGeo, matStone);
        pBase.position.set(px, L.plinthH + L.pylonH * 0.28, pz);
        pBase.rotation.y = -ang;
        animGroup.add(pBase);

        const pCollar = makeMesh(`arena_pylon_collar_${i + 1}`, pylonCollarGeo, matBrass);
        pCollar.position.set(px, L.plinthH + L.pylonH * 0.56, pz);
        pCollar.rotation.y = -ang;
        animGroup.add(pCollar);

        const pCrystal = makeMesh(`arena_pylon_crystal_${i + 1}`, pylonCrystalGeo, matCoreSolid, false);
        pCrystal.position.set(px, L.plinthH + L.pylonH * 0.78, pz);
        pCrystal.scale.set(0.85, 1.55, 0.85);
        pCrystal.rotation.y = -ang;
        animGroup.add(pCrystal);

        makeStrutBetween(
            `arena_pylon_brace_${i + 1}`,
            [Math.cos(ang) * (L.rPylonRing - 0.14 * L.rBase), L.plinthH + 0.012 * L.rBase, Math.sin(ang) * (L.rPylonRing - 0.14 * L.rBase)],
            [px, L.plinthH + L.pylonH * 0.42, pz],
            [0.022 * L.rBase, 0.016 * L.rBase],
            matMetal,
            { embed: 0.02 * L.rBase, radialSeg: 8, parent: animGroup }
        );

        const rivet = makeMesh(`arena_bezel_rivet_${i + 1}`, rivetGeo, matBrass);
        const rAng = ang + Math.PI / pylonCount;
        rivet.position.set(Math.cos(rAng) * L.rPylonRing, L.bezelH - 0.004 * L.rBase, Math.sin(rAng) * L.rPylonRing);
        animGroup.add(rivet);

        pylonTips.push([px, L.plinthH + L.pylonH * 0.86, pz]);
    }
    pylonBaseGeo.dispose();
    pylonCollarGeo.dispose();
    pylonCrystalGeo.dispose();
    rivetGeo.dispose();

    const idleHint = roleProfile.idleMotion || { spinRpm: 14, bobAmpMeters: 0.05, bobHz: 0.85 };
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.022 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: Math.max(10, Math.round(idleHint.spinRpm || 12)), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRuneGeo = new THREE.RingGeometry(L.rRuneInner * 0.85, L.rRuneOuter, 32);
    outerRuneGeo.rotateX(-Math.PI * 0.5);
    const outerRuneDisc = makeMesh('vfx_spawn_rune_disc', outerRuneGeo, matRuneMask, false);
    outerRuneDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneDisc);
    outerRuneGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * L.rBase, 0)));
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_stone_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.rRuneOuter * 0.88, (0.24 + (i % 2) * 0.14) * L.rBase, Math.sin(ang) * L.rRuneOuter * 0.88);
        sh.rotation.set(0.28, ang, 0.22);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.plinthH + 0.14 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));
    for (let t = 0; t < ringTiers; t++) {
        const tierR = L.rRuneInner * (0.98 + t * 0.26);
        const tierY = t * 0.26 * L.rBase;
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(tierR * 0.86, tierR * 1.06, 0.11 * L.rBase, {
                arcDeg: 98, startDeg: a * 120 + t * 38, waveCount: 3, radialSeg: 16
            });
            const arcM = makeMesh(`vfx_glyph_tier_${t + 1}_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcM.position.y = tierY;
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
    coreGeo.scale(0.85, 1.35, 0.85);
    const shellPair = makeVolumetricShellPair('vfx_spawn_beacon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rOrb * 1.48, 0.016 * L.rBase, 8, 24);
    const coreRing = makeMesh('vfx_core_gimbal_ring', coreRingGeo, matBrass, false);
    coreRing.rotation.set(Math.PI * 0.35, 0.4, 0);
    coreRing.userData.allowFloat = true;
    floatPivot.add(coreRing);
    coreRingGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_beacon_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.30 * L.rBase, (m % 2 === 0 ? 0.14 : -0.14) * L.rBase, Math.sin(ma) * 0.30 * L.rBase);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasSpawnBeacon) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.68 * L.rBase, L.vortexH, { radialSeg: 20, heightSeg: 8, twistTurns: 1.3 });
        const vortexMesh = markNamedPart(makeMesh('vfx_spawn_vortex_column', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.04 * L.rBase, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const arcCount = Math.min(3, pylonTips.length);
        for (let b = 0; b < arcCount; b++) {
            const boltGeo = makeLightningBoltGeo(pylonTips[b], [0, L.coreY, 0], {
                segments: 7, jaggedness: 0.055 * L.rBase, radius: 0.014 * L.rBase, branches: 1, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_pylon_conduit_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(backing, { name: 'col_spawn_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_spawn_core', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
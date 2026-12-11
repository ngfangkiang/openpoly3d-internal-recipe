// Asset: levitating_crystal_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Grounded octagonal basalt focus plinth + tri-radial brass prongs + counter-rotating MASK rune rings + levitating faceted crystal orb with multi-tier astrolabe gimbals & arcane arcs.
export const meta = {
    id: 'levitating_crystal_orb',
    name: 'Levitating Crystal Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'arcane_focus'],
    sceneTags: ['vfx', 'crystal', 'orb', 'levitating', 'arcane', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_sapphire', options: ['astral_sapphire', 'amethyst_void', 'emerald_aether', 'solar_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasArcaneArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Astral Focus Orb',
            values: { colorway: 'astral_sapphire', accentColor: '', radius: 1.0, ringTiers: 2, shardCount: 6, hasArcaneArcs: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Aether Core',
            values: { colorway: 'emerald_aether', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasArcaneArcs: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Void Astrolabe',
            values: { colorway: 'amethyst_void', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasArcaneArcs: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Astral Surge',
            values: { colorway: 'astral_sapphire', accentColor: '#00E5FF', radius: 1.05, ringTiers: 2, shardCount: 6, hasArcaneArcs: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Crown Orrery',
            values: { colorway: 'solar_citrine', accentColor: '#FF9E2C', radius: 1.15, ringTiers: 3, shardCount: 4, hasArcaneArcs: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_spellbook_pedestal', 'crystal_mana_pylon', 'floating_rune_obelisk', 'ethereal_summoning_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_sapphire', 'amethyst_void', 'emerald_aether', 'solar_citrine'], 'astral_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasArcaneArcs = options.hasArcaneArcs !== undefined ? Boolean(options.hasArcaneArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasArcaneArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        astral_sapphire: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#18104A'], glow: '#00E5FF', crystal: '#359EFF', stone: '#363E4D', brass: '#D4A24C' },
        amethyst_void: { ramp: ['#FFF0FF', '#E29EFF', '#8B2BE2', '#230B3D'], glow: '#D946EF', crystal: '#9D4EDD', stone: '#383244', brass: '#C99B58' },
        emerald_aether: { ramp: ['#F2FFF7', '#8CFFD1', '#10B981', '#0B3328'], glow: '#2EE59D', crystal: '#22C58B', stone: '#32423D', brass: '#D6A854' },
        solar_citrine: { ramp: ['#FFFFFF', '#FFF2A6', '#F59E0B', '#5C2C06'], glow: '#FF9E2C', crystal: '#F59E0B', stone: '#453D34', brass: '#E0AE52' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_sapphire;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.92,
        rInner: radius * 0.56,
        rPlinthBot: radius * 0.50,
        rPlinthMid: radius * 0.41,
        rPlinthTop: radius * 0.32,
        plinthStep1H: radius * 0.13,
        plinthTopY: radius * 0.25,
        orbY: radius * 1.06,
        rOrb: radius * 0.28,
        rRing1: radius * 0.41,
        rRing2: radius * 0.51,
        rRing3: radius * 0.62,
        ringTiers,
        shardCount,
        hasArcaneArcs
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_orb_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, aoMode: 'cool'
    });
    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_orb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_orb_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_orb_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_orb_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_orb_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_orb_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_orb_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        vfxVertexFade: true, roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlinthDecal = makeCanvasDecal('mat_orb_plinth_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.29, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, alphaTest: 0.25,
        roughness: 0.28, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.35, 0], pulseHz: fxPreset.pulseHz || 1.4, pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30] });
    registerMaterialEffect(matArcMask, { scrollUV: [0, -1.6], pulseHz: 2.2, pulseAmpRange: [0.70, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_sapphire;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_brass) matByName.mat_orb_brass.color.set(p.brass);
        if (matByName.mat_orb_crystal) matByName.mat_orb_crystal.color.set(p.crystal);
        for (const [mName, dInt, nInt] of [
            ['mat_orb_crystal', 0.22, 0.55],
            ['mat_orb_core_solid', 0.95, 1.80],
            ['mat_orb_halo_blend', 0.65, 1.30],
            ['mat_orb_rune_mask', 0.80, 1.55],
            ['mat_orb_glyph_mask', 0.75, 1.50],
            ['mat_orb_arc_mask', 0.85, 1.65],
            ['mat_orb_plinth_decal', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Disc + Stepped Octagonal Basalt Focus Plinth
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.04, 0], [L.rOuter * 1.04, 0.014], [L.rOuter * 0.98, 0.018], [0, 0.018]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const plinthLowerGeo = makeLatheProfile([
        [0, 0.012], [L.rPlinthBot, 0.012], [L.rPlinthBot * 0.96, L.plinthStep1H * 0.72],
        [L.rPlinthMid * 1.04, L.plinthStep1H], [0, L.plinthStep1H]
    ], 8);
    const plinthLower = markNamedPart(makeMesh('pedestal_step_lower', plinthLowerGeo, matStone));
    animGroup.add(plinthLower);
    plinthLowerGeo.dispose();

    const plinthUpperGeo = makeLatheProfile([
        [0, L.plinthStep1H - 0.012], [L.rPlinthMid * 0.94, L.plinthStep1H - 0.012],
        [L.rPlinthTop * 1.06, L.plinthTopY - 0.022], [L.rPlinthTop, L.plinthTopY], [0, L.plinthTopY]
    ], 8);
    const plinthUpper = markNamedPart(makeMesh('pedestal_step_upper', plinthUpperGeo, matStone));
    animGroup.add(plinthUpper);
    plinthUpperGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rPlinthTop * 0.88, L.plinthTopY - 0.032], [L.rPlinthTop * 1.10, L.plinthTopY - 0.024],
        [L.rPlinthTop * 1.10, L.plinthTopY - 0.004], [L.rPlinthTop * 0.88, L.plinthTopY - 0.004]
    ], 16);
    const plinthCollar = markNamedPart(makeMesh('pedestal_brass_collar', collarGeo, matBrass));
    animGroup.add(plinthCollar);
    collarGeo.dispose();

    const decalDia = L.rPlinthTop * 1.60;
    mountSurfaceDecal('plinth_rune_seal_decal', plinthUpper, matPlinthDecal, [decalDia, decalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Tri-Radial Curved Brass & Basalt Focus Prongs
    const prongTips = [];
    const bezelGeo = makeLatheProfile([
        [0, -0.025 * L.R], [0.042 * L.R, -0.025 * L.R], [0.052 * L.R, 0.012 * L.R],
        [0.034 * L.R, 0.036 * L.R], [0, 0.036 * L.R]
    ], 10);
    const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * L.R, 0)));
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        const pts = [
            [cA * L.rPlinthTop * 0.72, L.plinthStep1H * 0.85, sA * L.rPlinthTop * 0.72],
            [cA * L.rPlinthBot * 0.98, L.plinthTopY + 0.14 * L.R, sA * L.rPlinthBot * 0.98],
            [cA * L.rPlinthBot * 0.92, L.plinthTopY + 0.34 * L.R, sA * L.rPlinthBot * 0.92],
            [cA * L.rPlinthMid * 0.92, L.plinthTopY + 0.48 * L.R, sA * L.rPlinthMid * 0.92]
        ];
        const prongGeo = makeTaperedTube(pts, [0.052 * L.R, 0.044 * L.R, 0.034 * L.R, 0.024 * L.R], 10, 8, { profile: 'd_trim' });
        const prong = makeMesh(`pedestal_prong_${i + 1}`, prongGeo, matStone);
        animGroup.add(prong);
        prongGeo.dispose();

        const tip = pts[pts.length - 1];
        prongTips.push(tip);
        const bezel = makeMesh(`prong_bezel_${i + 1}`, bezelGeo, matBrass);
        bezel.position.set(tip[0], tip[1], tip[2]);
        bezel.rotation.set(0, -ang, 0);
        animGroup.add(bezel);

        const gem = makeMesh(`prong_crystal_${i + 1}`, tipGemGeo, matCrystal);
        gem.position.set(tip[0], tip[1] + 0.042 * L.R, tip[2]);
        gem.rotation.set(0.2, ang, 0.15);
        animGroup.add(gem);
    }
    bezelGeo.dispose();
    tipGemGeo.dispose();

    // 3. Outer Counter-Rotating Ground Rune Ring & Orbiting Faceted Crystal Shards
    const idleSpin = (roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: idleSpin, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rPlinthBot * 1.06, L.rOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.R, 0)));
    shardGeo.scale(0.68, 1.55, 0.68);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const sh = makeMesh(`orbit_crystal_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matCrystal : matStone);
        const rDist = L.rOuter * (i % 2 === 0 ? 0.88 : 0.80);
        const yOff = (0.30 + (i % 2) * 0.24) * L.R;
        sh.position.set(Math.cos(ang) * rDist, yOff, Math.sin(ang) * rDist);
        sh.rotation.set((rand() - 0.5) * 0.22, ang, (rand() - 0.5) * 0.22);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 4. Mid-Level Counter-Rotating Sector-Split Glyph Arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.orbY - 0.36 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -idleSpin * 1.45, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.04, 0.11 * L.R, { arcDeg: 100, startDeg: a * 120, waveCount: 3 });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // 5. Optional Branched 3D Arcane Energy Arcs (Prong Tips -> Orb Lower Hemisphere)
    if (L.hasArcaneArcs) {
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const pA = [prongTips[i][0], prongTips[i][1] + 0.055 * L.R, prongTips[i][2]];
            const pB = [Math.cos(ang) * L.rOrb * 0.58, L.orbY - L.rOrb * 0.52, Math.sin(ang) * L.rOrb * 0.58];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 10, jaggedness: 0.048 * L.R, radius: 0.013 * L.R, branches: 1, seed: seed + i * 29, vfxFadeEnds: true
            });
            const bolt = makeMesh(`vfx_arcane_arc_${i + 1}`, boltGeo, matArcMask, false);
            bolt.userData.allowFloat = true;
            animGroup.add(bolt);
            boltGeo.dispose();
        }
    }

    // 6. Levitating Crystal Orb & Multi-Tier Astrolabe Gimbal Assembly
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)));
    const orbShellPair = makeVolumetricShellPair('orb_crystal_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    orbShellPair.coreMesh.userData.allowFloat = true;
    orbShellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(orbShellPair.group);
    orbGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * L.R, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`orb_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rOrb * 1.32, (m % 2 === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * L.rOrb * 1.32);
        mote.rotation.set(0.3, ma, 0.25);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.R, 0)));
    // Gimbal Tier 1 (Always present)
    const gimbalInnerPivot = markNamedPart(mountPivotAtLocal('gimbal_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gimbalInnerOffset = makeOffsetGroup(gimbalInnerPivot, 'gimbal_inner_offset', { rot: [0.38, 0, 0.14] });
    const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.020 * L.R, 10, 32);
    ring1Geo.rotateX(Math.PI * 0.5);
    const ring1 = makeMesh('gimbal_ring_inner', ring1Geo, matBrass);
    ring1.userData.allowFloat = true;
    gimbalInnerOffset.add(ring1);
    ring1Geo.dispose();
    for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2;
        const clasp = makeMesh(`gimbal_inner_clasp_${c + 1}`, claspGeo, matCrystal);
        clasp.position.set(Math.cos(ca) * L.rRing1, 0, Math.sin(ca) * L.rRing1);
        clasp.userData.allowFloat = true;
        gimbalInnerOffset.add(clasp);
    }

    // Gimbal Tier 2
    if (L.ringTiers >= 2) {
        const gimbalMidPivot = markNamedPart(mountPivotAtLocal('gimbal_mid_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gimbalMidOffset = makeOffsetGroup(gimbalMidPivot, 'gimbal_mid_offset', { rot: [-0.52, 0.45, -0.42] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.018 * L.R, 10, 36);
        ring2Geo.rotateX(Math.PI * 0.5);
        const ring2 = makeMesh('gimbal_ring_mid', ring2Geo, matBrass);
        ring2.userData.allowFloat = true;
        gimbalMidOffset.add(ring2);
        ring2Geo.dispose();
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
            const boss = makeMesh(`gimbal_mid_boss_${c + 1}`, claspGeo, matBrass);
            boss.position.set(Math.cos(ca) * L.rRing2, 0, Math.sin(ca) * L.rRing2);
            boss.userData.allowFloat = true;
            gimbalMidOffset.add(boss);
        }
    }

    // Gimbal Tier 3 + Crown Spire Crystal
    if (L.ringTiers >= 3) {
        const gimbalOuterPivot = markNamedPart(mountPivotAtLocal('gimbal_outer_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gimbalOuterOffset = makeOffsetGroup(gimbalOuterPivot, 'gimbal_outer_offset', { rot: [0.88, -0.30, 0.34] });
        const ring3Geo = new THREE.TorusGeometry(L.rRing3, 0.016 * L.R, 10, 40);
        ring3Geo.rotateX(Math.PI * 0.5);
        const ring3 = makeMesh('gimbal_ring_outer', ring3Geo, matBrass);
        ring3.userData.allowFloat = true;
        gimbalOuterOffset.add(ring3);
        ring3Geo.dispose();
        for (let c = 0; c < 6; c++) {
            const ca = (c / 6) * Math.PI * 2;
            const pip = makeMesh(`gimbal_outer_pip_${c + 1}`, claspGeo, matCrystal);
            pip.position.set(Math.cos(ca) * L.rRing3, 0, Math.sin(ca) * L.rRing3);
            pip.scale.setScalar(0.82);
            pip.userData.allowFloat = true;
            gimbalOuterOffset.add(pip);
        }
        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.R, 0)));
        crownGeo.scale(0.62, 1.85, 0.62);
        const crownSpire = makeMesh('orb_crown_spire', crownGeo, matCrystal);
        crownSpire.position.set(0, L.rRing3 + 0.12 * L.R, 0);
        crownSpire.userData.allowFloat = true;
        floatPivot.add(crownSpire);
        crownGeo.dispose();
    }
    claspGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.orbY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('arcane_orb_slot', floatPivot, [0, L.rOrb + 0.18 * L.R, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([backing, plinthLower, plinthUpper], {
        name: 'col_orb_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addCollider({
        name: 'col_orb_sphere', type: 'sphere', parentNode: floatPivot,
        center: [0, 0, 0], radius: L.rRing1 * 1.15, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: summoning_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground summoning circle with dark daylight-contrast plinth, 512px canvas seal decal,
// counter-rotating MASK glyph tiers, floating runestone monoliths, and dual-shell core.

export const meta = {
    id: 'summoning_rune',
    name: 'Arcane Summoning Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summoning_portal', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'summoning', 'magic', 'arcane', 'circle', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_violet', options: ['arcane_violet', 'astral_cyan', 'solar_amber', 'crimson_ritual'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSummonVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcane Summoning Circle',
            values: { colorway: 'arcane_violet', accentColor: '', radius: 1.05, ringTiers: 2, shardCount: 6, hasSummonVortex: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Astral Sigil',
            values: { colorway: 'astral_cyan', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasSummonVortex: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Crimson Ritual',
            values: { colorway: 'crimson_ritual', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasSummonVortex: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Summoning Surge',
            values: { colorway: 'arcane_violet', accentColor: '#C466FF', radius: 1.05, ringTiers: 3, shardCount: 6, hasSummonVortex: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Astrolabe Ring',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', radius: 1.20, ringTiers: 2, shardCount: 8, hasSummonVortex: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_portal_arch', 'rune_obelisk_pylon', 'wizard_spellbook_pedestal', 'mana_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_violet', 'astral_cyan', 'solar_amber', 'crimson_ritual'], 'arcane_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.05);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasSummonVortex = options.hasSummonVortex !== undefined ? Boolean(options.hasSummonVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasSummonVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_violet: {
            ramp: ['#FFFFFF', '#E6B8FF', '#8A3FFC', '#240B4C'],
            glow: '#B55CFF',
            stone: '#343044',
            backing: '#151320',
            brass: '#C9A255'
        },
        astral_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#121B4A'],
            glow: '#00E5FF',
            stone: '#303C4D',
            backing: '#131A24',
            brass: '#B8C4D0'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#474036',
            backing: '#1D1812',
            brass: '#D4A24C'
        },
        crimson_ritual: {
            ramp: ['#FFF0E6', '#FF6B4A', '#B81D24', '#2B080D'],
            glow: '#FF3B6B',
            stone: '#3D2C33',
            backing: '#1B1115',
            brass: '#B07B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        scaleR: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.56,
        rBacking: radius * 1.05,
        backingH: 0.024,
        bezelH: 0.036,
        rCore: radius * 0.20,
        coreY: radius * (0.58 + ringTiers * 0.14),
        rVortexBot: radius * 0.30,
        rVortexTop: radius * 0.78,
        vortexH: radius * (1.08 + ringTiers * 0.18),
        stoneH: radius * 0.34,
        rStone: radius * 0.078,
        rMote: radius * 0.048
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_rune_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });

    const matSealDecal = makeCanvasDecal('mat_rune_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.48, 0, Math.PI * 2);
        ctx.stroke();

        // Hexagram summoning star (two inverted equilateral triangles)
        ctx.lineWidth = 5;
        for (let t = 0; t < 2; t++) {
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const ang = (k / 3) * Math.PI * 2 + (t === 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
                const px = cx + Math.cos(ang) * rMax * 0.82;
                const py = cy + Math.sin(ang) * rMax * 0.82;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Radial glyph ticks between outer concentric rings
        ctx.fillStyle = pal.ramp[0];
        ctx.strokeStyle = pal.ramp[1];
        ctx.lineWidth = 3;
        const tickCount = 12;
        for (let i = 0; i < tickCount; i++) {
            const a = (i / tickCount) * Math.PI * 2;
            const x0 = cx + Math.cos(a) * rMax * 0.85;
            const y0 = cy + Math.sin(a) * rMax * 0.85;
            const x1 = cx + Math.cos(a) * rMax * 0.98;
            const y1 = cy + Math.sin(a) * rMax * 0.98;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();

            const gx = cx + Math.cos(a + Math.PI / tickCount) * rMax * 0.92;
            const gy = cy + Math.sin(a + Math.PI / tickCount) * rMax * 0.92;
            ctx.beginPath();
            ctx.arc(gx, gy, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center focal sigil diamond
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.24,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.34, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, -1.35],
        pulseHz: 1.75,
        pulseAmpRange: [0.70, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_backing) matByName.mat_rune_backing.color.set(p.backing);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_rune_seal_decal', 0.72, 1.50],
            ['mat_vfx_rune_mask', 0.82, 1.65],
            ['mat_vfx_glyph_mask', 0.75, 1.55],
            ['mat_vfx_vortex_mask', 0.68, 1.48],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.62, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-Contrast Obsidian Plinth + 512px Canvas Seal Decal + Brass Ritual Bezel
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.55],
        [L.rBacking * 0.96, L.backingH],
        [0, L.backingH]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const sealSize = L.rOuter * 1.74;
    mountSurfaceDecal('vfx_summon_seal_decal', backingMesh, matSealDecal, [sealSize, sealSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Chunky brass perimeter bezel ring seated cleanly around outer rim
    const bezelGeo = makeLatheProfile([
        [L.rOuter * 0.96, L.backingH * 0.45],
        [L.rBacking * 1.01, L.backingH * 0.45],
        [L.rBacking * 1.02, L.bezelH * 0.72],
        [L.rOuter * 0.99, L.bezelH],
        [L.rOuter * 0.95, L.bezelH * 0.92],
        [L.rOuter * 0.95, L.backingH * 0.45]
    ], 32);
    const bezelMesh = markNamedPart(makeMesh('vfx_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const claspGeo = makeRoundedBox(0.085 * L.scaleR, 0.044, 0.11 * L.scaleR, 0.012, 2, 2.3);
    for (let c = 0; c < shardCount; c++) {
        const ang = (c / shardCount) * Math.PI * 2;
        const clasp = makeMesh(`vfx_bezel_clasp_${c + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ang) * L.rBacking * 0.97, L.bezelH * 0.62, Math.sin(ang) * L.rBacking * 0.97);
        clasp.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 2. Outer Counter-Rotating Ring + Floating Sculpted Runestone Monoliths
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.046, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.74, L.rOuter * 0.95, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const monolithGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.stoneH * 0.52],
        [L.rStone * 0.55, -L.stoneH * 0.24],
        [L.rStone, L.stoneH * 0.14],
        [L.rStone * 0.72, L.stoneH * 0.42],
        [0, L.stoneH * 0.54]
    ], 6)));
    const tipGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rStone * 0.58, 0));
    const stoneCollarGeo = makeLatheProfile([
        [0, -0.016 * L.scaleR],
        [L.rStone * 1.16, -0.016 * L.scaleR],
        [L.rStone * 1.18, 0.016 * L.scaleR],
        [0, 0.016 * L.scaleR]
    ], 6);

    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.85;
        const yHover = (0.24 + (i % 2) * 0.14) * L.scaleR;
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.14;

        const stone = makeMesh(`vfx_runestone_${i + 1}`, monolithGeo, matStone);
        stone.position.set(Math.cos(ang) * rOrbit, yHover, Math.sin(ang) * rOrbit);
        stone.rotation.set(tiltX, -ang, tiltZ);
        stone.userData.allowFloat = true;
        ringOuterPivot.add(stone);

        const collar = makeMesh(`vfx_runestone_collar_${i + 1}`, stoneCollarGeo, matBrass);
        collar.position.set(0, L.stoneH * 0.12, 0);
        collar.userData.allowFloat = true;
        stone.add(collar);

        const tipGem = makeMesh(`vfx_runestone_gem_${i + 1}`, tipGemGeo, matCoreSolid, false);
        tipGem.position.set(0, L.stoneH * 0.54, 0);
        tipGem.scale.set(0.75, 1.35, 0.75);
        tipGem.userData.allowFloat = true;
        stone.add(tipGem);
    }
    monolithGeo.dispose();
    tipGemGeo.dispose();
    stoneCollarGeo.dispose();

    // 3. Inner Counter-Rotating Tiered Glyph Rings + Optional Summoning Vortex & Arcane Arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.15, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    for (let tier = 0; tier < ringTiers; tier++) {
        const tierFrac = tier / Math.max(1, ringTiers - 1);
        const rTierIn = L.rInner * (0.86 - tier * 0.10);
        const rTierOut = rTierIn + 0.15 * L.scaleR;
        const tierY = tier * 0.24 * L.scaleR;
        const arcH = (0.11 + tierFrac * 0.03) * L.scaleR;
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(rTierIn, rTierOut, arcH, {
                arcDeg: 102,
                startDeg: a * 120 + tier * 42,
                waveCount: 3,
                waveAmp: 0.025 * L.scaleR
            });
            const arcMesh = makeMesh(`vfx_glyph_tier${tier + 1}_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.position.y = tierY;
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    if (hasSummonVortex) {
        const vortexGeo = makeErodedVortexGeo(L.rVortexBot, L.rVortexTop, L.vortexH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.35,
            waistPinch: 0.24
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_summon_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        // 3 branched arcane tether arcs rising from inner ring toward the summoning core
        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.4;
            const pA = [Math.cos(ba) * L.rInner * 0.92, 0.06 * L.scaleR, Math.sin(ba) * L.rInner * 0.92];
            const pB = [Math.cos(ba + 0.45) * L.rCore * 1.15, L.coreY - 0.15, Math.sin(ba + 0.45) * L.rCore * 1.15];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 7,
                jaggedness: 0.065 * L.scaleR,
                radius: 0.014 * L.scaleR,
                branches: 1,
                seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_arcane_tether_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 4. Bobbing Summoning Core (float_pivot -> core_pivot) with Dual-Shell Core & Astrolabe Gimbals
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreShellPair = makeVolumetricShellPair('vfx_summon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShellPair.coreMesh.userData.allowFloat = true;
    coreShellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShellPair.group);
    coreGeo.dispose();

    // Sculpted brass astrolabe gimbal rings framing the summoning crystal
    const ringPtsA = [];
    const rGimbalA = L.rCore * 1.48;
    for (let s = 0; s < 20; s++) {
        const a = (s / 20) * Math.PI * 2;
        ringPtsA.push([Math.cos(a) * rGimbalA, Math.sin(a) * rGimbalA * 0.42, Math.sin(a) * rGimbalA * 0.91]);
    }
    const gimbalAGeo = makeTaperedTube(ringPtsA, 0.016 * L.scaleR, 24, 6, { closed: true, profile: 'rect', aspect: 0.55 });
    const gimbalA = markNamedPart(makeMesh('vfx_astrolabe_gimbal_a', gimbalAGeo, matBrass));
    gimbalA.userData.allowFloat = true;
    floatPivot.add(gimbalA);
    gimbalAGeo.dispose();

    const ringPtsB = [];
    const rGimbalB = L.rCore * 1.72;
    for (let s = 0; s < 20; s++) {
        const a = (s / 20) * Math.PI * 2;
        ringPtsB.push([Math.cos(a) * rGimbalB * 0.88, Math.cos(a) * rGimbalB * 0.48, Math.sin(a) * rGimbalB]);
    }
    const gimbalBGeo = makeTaperedTube(ringPtsB, 0.014 * L.scaleR, 24, 6, { closed: true, profile: 'rect', aspect: 0.55 });
    const gimbalB = markNamedPart(makeMesh('vfx_astrolabe_gimbal_b', gimbalBGeo, matBrass));
    gimbalB.userData.allowFloat = true;
    floatPivot.add(gimbalB);
    gimbalBGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rCore * 2.15,
            (m % 2 === 0 ? 0.14 : -0.14) * L.scaleR,
            Math.sin(ma) * L.rCore * 2.15
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_summon_rune_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
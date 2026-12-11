// Asset: dragon_communion_magic_seal | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dragon_communion_magic_seal',
    name: 'Dragon Communion Magic Seal',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'magic', 'dragon', 'seal', 'communion', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_communion', options: ['crimson_communion', 'ancient_lightning', 'frost_wyrm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.8, max: 1.35, step: 0.15 },
        fangPillars: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFlameVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Dragon Communion', values: { colorway: 'crimson_communion', accentColor: '', radius: 1.05, fangPillars: 6, hasFlameVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Blood Sigil', values: { colorway: 'crimson_communion', accentColor: '', radius: 0.8, fangPillars: 4, hasFlameVortex: false, nightMode: false } },
        grand_max: { label: 'Ancient Dragon Tempest', values: { colorway: 'ancient_lightning', accentColor: '', radius: 1.35, fangPillars: 8, hasFlameVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Communion Surge', values: { colorway: 'crimson_communion', accentColor: '#FF3B4E', radius: 1.1, fangPillars: 6, hasFlameVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Boreal Wyrm Ring', values: { colorway: 'frost_wyrm', accentColor: '#00E5FF', radius: 1.2, fangPillars: 8, hasFlameVortex: false, nightMode: false } }
    },
    relatedAssets: ['draconic_altar_brazier', 'wyrm_fang_catalyst', 'elder_dragon_wings', 'molten_dragon_breath_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_communion', 'ancient_lightning', 'frost_wyrm'], 'crimson_communion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.35, 1.05);
    const fangPillars = clampInt(options.fangPillars, 4, 8, 6);
    const hasFlameVortex = options.hasFlameVortex !== undefined ? Boolean(options.hasFlameVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, fangPillars, hasFlameVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_communion: {
            ramp: ['#FFF5E6', '#FFB84D', '#D92638', '#3B050C'],
            glow: '#FF3B4E', stone: '#2D262B', plinth: '#181418', brass: '#D4A24C', horn: '#E6D5B8'
        },
        ancient_lightning: {
            ramp: ['#FFFFFF', '#FFF3B0', '#F5A623', '#522D04'],
            glow: '#FFAE2C', stone: '#3A352E', plinth: '#1A1815', brass: '#E0B45C', horn: '#EAE0CE'
        },
        frost_wyrm: {
            ramp: ['#FFFFFF', '#B5F8FF', '#1E88E5', '#0D1B4C'],
            glow: '#00E5FF', stone: '#2C3646', plinth: '#141A24', brass: '#B8C4D0', horn: '#DCE6F2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_communion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.54,
        rOuter: radius * 0.96,
        rBezel: radius * 1.05,
        plinthH: 0.032 * radius,
        vortexH: radius * 1.46,
        coreY: radius * 0.78,
        pillarCount: fangPillars,
        hasVortex: hasFlameVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matPlinth = makeMat('mat_seal_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_seal_obsidian', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matHorn = makeMat('mat_seal_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_seal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });

    const matSigilDecal = makeCanvasDecal('mat_seal_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = '#120E12';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 8; i++) {
            const a0 = (i / 8) * Math.PI * 2;
            const a1 = ((i + 3) / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rMax * 0.78, cy + Math.sin(a0) * rMax * 0.78);
            ctx.lineTo(cx + Math.cos(a1) * rMax * 0.78, cy + Math.sin(a1) * rMax * 0.78);
            ctx.stroke();
        }

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.strokeStyle = i % 2 === 0 ? '#FFF3D6' : glowHex;
            ctx.lineWidth = w * 0.011;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.82, cy + Math.sin(a) * rMax * 0.82);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.91, cy + Math.sin(a) * rMax * 0.91);
            ctx.stroke();
        }

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rMax * 0.42);
        ctx.quadraticCurveTo(cx + rMax * 0.24, cy - rMax * 0.14, cx + rMax * 0.18, cy + rMax * 0.28);
        ctx.lineTo(cx, cy + rMax * 0.44);
        ctx.lineTo(cx - rMax * 0.18, cy + rMax * 0.28);
        ctx.quadraticCurveTo(cx - rMax * 0.24, cy - rMax * 0.14, cx, cy - rMax * 0.42);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#120E12';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rMax * 0.055, rMax * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFF5E6';
        ctx.lineWidth = w * 0.016;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * rMax * 0.16, cy - rMax * 0.16);
            ctx.quadraticCurveTo(cx + sgn * rMax * 0.42, cy - rMax * 0.36, cx + sgn * rMax * 0.32, cy - rMax * 0.62);
            ctx.stroke();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matRuneMask = makeMat('mat_seal_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_seal_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_seal_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_seal_core_solid', 'emissive_core', {
        color: '#FFF8F0', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_seal_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.38, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: [0.75, 1.32]
    });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        scrollUV: [0, -1.1],
        pulseHz: 2.0,
        pulseAmpRange: [0.72, 1.38]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_communion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seal_plinth) matByName.mat_seal_plinth.color.set(p.plinth);
        if (matByName.mat_seal_obsidian) matByName.mat_seal_obsidian.color.set(p.stone);
        if (matByName.mat_seal_brass) matByName.mat_seal_brass.color.set(p.brass);
        if (matByName.mat_seal_horn) matByName.mat_seal_horn.color.set(p.horn);
        for (const [mName, dInt, nInt] of [
            ['mat_seal_sigil_decal', 0.48, 1.15],
            ['mat_seal_rune_mask', 0.85, 1.65],
            ['mat_seal_glyph_mask', 0.78, 1.55],
            ['mat_seal_vortex_mask', 0.72, 1.50],
            ['mat_seal_core_solid', 0.98, 1.85],
            ['mat_seal_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBezel * 1.03, 0],
        [L.rBezel * 1.01, L.plinthH * 0.58],
        [L.rOuter * 0.98, L.plinthH],
        [0, L.plinthH]
    ], 32);
    const plinthMesh = markNamedPart(makeMesh('seal_obsidian_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    mountSurfaceDecal('seal_sigil_decal', plinthMesh, matSigilDecal, [L.rOuter * 1.78, L.rOuter * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const bezelGeo = makeLatheProfile([
        [L.rOuter * 0.93, L.plinthH * 0.55],
        [L.rBezel * 1.02, L.plinthH * 0.55],
        [L.rBezel * 1.04, L.plinthH * 1.35],
        [L.rOuter * 0.96, L.plinthH * 1.52],
        [L.rOuter * 0.93, L.plinthH * 1.25],
        [L.rOuter * 0.93, L.plinthH * 0.55]
    ], 32);
    const bezelMesh = markNamedPart(makeMesh('seal_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const claspGeo = makeRoundedBox(0.11 * L.rBase, 0.065 * L.rBase, 0.14 * L.rBase, 0.018 * L.rBase, { segments: 2, smoothness: 2.3 });
    for (let c = 0; c < L.pillarCount; c++) {
        const ca = (c / L.pillarCount) * Math.PI * 2;
        const clasp = makeMesh(`seal_bezel_clasp_${c + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ca) * L.rOuter * 0.98, L.plinthH * 0.92, Math.sin(ca) * L.rOuter * 0.98);
        clasp.rotation.y = -ca + Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.028 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRuneGeo = new THREE.RingGeometry(L.rInner * 0.76, L.rOuter * 0.94, 32);
    outerRuneGeo.rotateX(-Math.PI * 0.5);
    const outerRuneDisc = makeMesh('seal_outer_rune_disc', outerRuneGeo, matRuneMask, false);
    outerRuneDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneDisc);
    outerRuneGeo.dispose();

    const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * L.rBase, 0)));
    shardBaseGeo.scale(0.76, 1.85, 0.68);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.065 * L.rBase, 0], [0.082 * L.rBase, 0.025 * L.rBase], [0.062 * L.rBase, 0.055 * L.rBase], [0, 0.055 * L.rBase]
    ], 12);
    const fangGeo = makeTaperedTube([
        [0, 0, 0],
        [0, 0.14 * L.rBase, -0.03 * L.rBase],
        [0, 0.28 * L.rBase, -0.11 * L.rBase],
        [0, 0.38 * L.rBase, -0.22 * L.rBase]
    ], [0.048 * L.rBase, 0.036 * L.rBase, 0.020 * L.rBase, 0.004 * L.rBase], 10, 8, { capEnds: true });

    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.86;
        const yLev = (0.20 + (i % 2) * 0.14) * L.rBase;
        const px = Math.cos(ang) * rOrbit;
        const pz = Math.sin(ang) * rOrbit;
        const tiltX = (rand() - 0.5) * 0.08;
        const tiltZ = (rand() - 0.5) * 0.08;

        const shard = makeMesh(`seal_obsidian_pillar_${i + 1}`, shardBaseGeo, matObsidian);
        shard.position.set(px, yLev, pz);
        shard.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const collar = makeMesh(`seal_pillar_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(px, yLev + 0.13 * L.rBase, pz);
        collar.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        collar.userData.allowFloat = true;
        ringOuterPivot.add(collar);

        const fang = makeMesh(`seal_dragon_fang_${i + 1}`, fangGeo, matHorn);
        fang.position.set(px, yLev + 0.16 * L.rBase, pz);
        fang.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        fang.userData.allowFloat = true;
        ringOuterPivot.add(fang);
    }
    shardBaseGeo.dispose();
    collarGeo.dispose();
    fangGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.20 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.84, L.rInner * 1.12, 0.14 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`seal_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const clawPts = [
        [0, 0], [0.06 * L.rBase, 0.02 * L.rBase], [0.11 * L.rBase, 0.14 * L.rBase],
        [0.05 * L.rBase, 0.26 * L.rBase], [-0.03 * L.rBase, 0.19 * L.rBase], [-0.02 * L.rBase, 0.05 * L.rBase]
    ];
    const clawGeo = makeBeveledExtrude(clawPts, 0.028 * L.rBase, 0.006 * L.rBase, { bevelSegments: 2 });
    for (let k = 0; k < 3; k++) {
        const ka = (k / 3) * Math.PI * 2 + Math.PI / 6;
        const claw = makeMesh(`seal_bronze_talon_${k + 1}`, clawGeo, matBrass);
        claw.position.set(Math.cos(ka) * L.rInner * 0.94, 0.02 * L.rBase, Math.sin(ka) * L.rInner * 0.94);
        claw.rotation.y = -ka;
        claw.userData.allowFloat = true;
        ringInnerPivot.add(claw);
    }
    clawGeo.dispose();

    if (L.hasVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.70 * L.rBase, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.3
        });
        const vortexMesh = markNamedPart(makeMesh('seal_flame_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02 * L.rBase, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + Math.PI / 6;
            const pStart = [Math.cos(ba) * L.rInner * 0.92, 0.16 * L.rBase, Math.sin(ba) * L.rInner * 0.92];
            const pEnd = [Math.cos(ba + 0.55) * 0.18 * L.rBase, L.coreY - 0.18 * L.rBase, Math.sin(ba + 0.55) * 0.18 * L.rBase];
            const boltGeo = makeLightningBoltGeo(pStart, pEnd, { segments: 7, jaggedness: 0.09 * L.rBase, radius: 0.015 * L.rBase, branches: 2, seed: 41 + b * 17 });
            const boltMesh = makeMesh(`seal_arcane_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const heartGeo = makeFaceted(new THREE.IcosahedronGeometry(0.23 * L.rBase, 1));
    heartGeo.scale(0.84, 1.24, 0.84);
    const heartPair = makeVolumetricShellPair('seal_dragon_heart', heartGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    heartPair.coreMesh.userData.allowFloat = true;
    heartPair.haloMesh.userData.allowFloat = true;
    corePivot.add(heartPair.group);
    heartGeo.dispose();

    const crownCollarGeo = makeLatheProfile([
        [0.14 * L.rBase, -0.22 * L.rBase],
        [0.24 * L.rBase, -0.18 * L.rBase],
        [0.26 * L.rBase, -0.11 * L.rBase],
        [0.18 * L.rBase, -0.11 * L.rBase],
        [0.14 * L.rBase, -0.22 * L.rBase]
    ], 16);
    const crownCollar = makeMesh('seal_heart_cradle', crownCollarGeo, matBrass);
    crownCollar.userData.allowFloat = true;
    corePivot.add(crownCollar);
    crownCollarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.16 * L.rBase, -0.15 * L.rBase, 0],
            [sgn * 0.34 * L.rBase, -0.02 * L.rBase, -0.03 * L.rBase],
            [sgn * 0.38 * L.rBase, 0.22 * L.rBase, 0.02 * L.rBase],
            [sgn * 0.22 * L.rBase, 0.42 * L.rBase, 0.08 * L.rBase]
        ];
        const crestHornGeo = makeTaperedTube(hornPts, [0.045 * L.rBase, 0.036 * L.rBase, 0.022 * L.rBase, 0.005 * L.rBase], 12, 8, { capEnds: true });
        const crestHorn = makeMesh(sgn > 0 ? 'seal_crest_horn_l' : 'seal_crest_horn_r', crestHornGeo, matHorn);
        crestHorn.userData.allowFloat = true;
        corePivot.add(crestHorn);
        crestHornGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`seal_ember_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.42 * L.rBase, (m % 2 === 0 ? 0.16 : -0.12) * L.rBase, Math.sin(ma) * 0.42 * L.rBase);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_seal_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
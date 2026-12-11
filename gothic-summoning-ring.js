// Asset: gothic_summoning_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Features: Daylight dark-stone backing, 512px gothic rose-seal decal, gothic spires w/ flipbook braziers, counter-rotating MASK rune rings, optional vortex + lightning.

export const meta = {
    id: 'gothic_summoning_ring',
    name: 'Gothic Summoning Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'gothic', 'summoning', 'rune', 'magic', 'ritual', 'dark_fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_blood', options: ['crimson_blood', 'eldritch_violet', 'spectral_cyan', 'cathedral_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.45, step: 0.15 },
        spireCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVortexPortal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Ritual Ring', values: { colorway: 'crimson_blood', accentColor: '', radius: 1.10, spireCount: 6, hasVortexPortal: true, nightMode: false } },
        compact_min: { label: 'Compact Eldritch Seal', values: { colorway: 'eldritch_violet', accentColor: '', radius: 0.80, spireCount: 4, hasVortexPortal: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Gate', values: { colorway: 'crimson_blood', accentColor: '', radius: 1.45, spireCount: 8, hasVortexPortal: true, nightMode: false } },
        night_or_state: { label: 'Midnight Spectral Surge', values: { colorway: 'spectral_cyan', accentColor: '#00E5FF', radius: 1.15, spireCount: 6, hasVortexPortal: true, nightMode: true } },
        alt_silhouette: { label: 'Cathedral Gold Ward', values: { colorway: 'cathedral_gold', accentColor: '#FF9E2C', radius: 1.25, spireCount: 8, hasVortexPortal: false, nightMode: false } }
    },
    relatedAssets: ['gothic_ritual_altar', 'gothic_iron_brazier', 'arcane_soul_lantern', 'obsidian_rune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_blood', 'eldritch_violet', 'spectral_cyan', 'cathedral_gold'], 'crimson_blood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.45, 1.10);
    const spireCount = clampInt(options.spireCount, 4, 8, 6);
    const hasVortexPortal = options.hasVortexPortal !== undefined ? Boolean(options.hasVortexPortal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, spireCount, hasVortexPortal, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_blood: {
            ramp: ['#FFF2EB', '#FF6E54', '#C41634', '#2A0610'],
            glow: '#FF3B6B',
            stone: '#2E303A',
            iron: '#242730',
            brass: '#C99746',
            shard: '#3D2C38'
        },
        eldritch_violet: {
            ramp: ['#F7EEFF', '#C48CFF', '#6F2CE8', '#1A0838'],
            glow: '#B25CFF',
            stone: '#2B2938',
            iron: '#232230',
            brass: '#B89B5E',
            shard: '#392E4D'
        },
        spectral_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088E8', '#0D1E3D'],
            glow: '#00E5FF',
            stone: '#2A3440',
            iron: '#202833',
            brass: '#B6A372',
            shard: '#2D4152'
        },
        cathedral_gold: {
            ramp: ['#FFFFFF', '#FFF0A8', '#F2A336', '#593308'],
            glow: '#FF9E2C',
            stone: '#3D3A36',
            iron: '#2B2927',
            brass: '#D8A84C',
            shard: '#4E4438'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_blood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBacking: radius * 1.08,
        backingH: 0.024,
        rOuter: radius * 0.96,
        rInner: radius * 0.58,
        rSpireRing: radius * 0.99,
        curbH: 0.072 * radius,
        spireH: 0.44 * radius,
        vortexH: 1.38 * radius,
        coreY: 0.74 * radius,
        rCore: 0.21 * radius,
        spireCount,
        hasVortexPortal: hasVortexPortal ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_gothic_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matShard = makeMat('mat_ritual_shard', 'primary_surface', {
        color: pal.shard, roughness: 0.44, metalness: 0.08
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matFlameFlip = makeMat('mat_brazier_flame', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_gothic_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.47;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#14161E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 4;
        for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 4; i++) {
                const a = (i / 4) * Math.PI * 2 + k * (Math.PI / 4);
                const px = cx + Math.cos(a) * rad * 0.78;
                const py = cy + Math.sin(a) * rad * 0.78;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.strokeStyle = pal.ramp[1];
        ctx.lineWidth = 3;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.46;
            const py = cy + Math.sin(a) * rad * 0.46;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.14, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 3;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.83, cy + Math.sin(a) * rad * 0.83);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.91, cy + Math.sin(a) * rad * 0.91);
            ctx.stroke();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.5, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: 2.0, pulseAmpRange: [0.72, 1.38] });
    registerMaterialEffect(matFlameFlip, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 2.2, pulseAmpRange: [0.80, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_blood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_ritual_shard) matByName.mat_ritual_shard.color.set(p.shard);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.50],
            ['mat_brazier_flame', 0.90, 1.70],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.62, 1.35],
            ['mat_gothic_sigil_decal', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Primary Ground Plinth & Daylight Dark-Backing Disc
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.985, L.backingH * 0.55],
        [L.rBacking * 0.94, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matStone));
    animGroup.add(backing);
    backingGeo.dispose();

    const sealSize = L.rInner * 1.84;
    mountSurfaceDecal('vfx_gothic_seal_decal', backing, matSigilDecal, [sealSize, sealSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Gothic Segmented Stone Curb & Wrought-Iron Lancet Fence
    const curbCount = 8;
    const curbArcW = (Math.PI * 2 * L.rOuter) / curbCount * 0.74;
    const curbGeo = makeRoundedBox(curbArcW, L.curbH, 0.11 * L.S, 0.018 * L.S, { segments: 2, smoothness: 2.2, taper: 0.90 });
    const brassStudGeo = makeLatheProfile([[0, 0], [0.018 * L.S, 0], [0.018 * L.S, 0.012 * L.S], [0.010 * L.S, 0.020 * L.S], [0, 0.022 * L.S]], 8);
    for (let c = 0; c < curbCount; c++) {
        const ang = (c / curbCount) * Math.PI * 2 + Math.PI / curbCount;
        const curb = makeMesh(`gothic_curb_block_${c + 1}`, curbGeo, matStone);
        curb.position.set(Math.cos(ang) * L.rOuter, L.backingH + L.curbH * 0.5 - 0.012, Math.sin(ang) * L.rOuter);
        curb.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(curb);

        const stud = makeMesh(`gothic_curb_stud_${c + 1}`, brassStudGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rOuter, L.backingH + L.curbH - 0.016, Math.sin(ang) * L.rOuter);
        animGroup.add(stud);
    }
    curbGeo.dispose();
    brassStudGeo.dispose();

    // 3. Gothic Ritual Spires & Flipbook Braziers (driven by spireCount)
    const spirePedGeo = makeRoundedBox(0.14 * L.S, L.spireH * 0.56, 0.14 * L.S, 0.02 * L.S, { segments: 2, smoothness: 2.3, taper: 0.76 });
    const lancetPts = [
        [-0.048 * L.S, 0],
        [0.048 * L.S, 0],
        [0.044 * L.S, 0.12 * L.S],
        [0.022 * L.S, 0.21 * L.S],
        [0, 0.26 * L.S],
        [-0.022 * L.S, 0.21 * L.S],
        [-0.044 * L.S, 0.12 * L.S]
    ];
    const lancetGeo = makeBeveledExtrude(lancetPts, 0.036 * L.S, 0.008 * L.S, { axis: 'z', bevelSegments: 2 });
    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * L.S, 0], [0.074 * L.S, 0.018 * L.S], [0.064 * L.S, 0.036 * L.S], [0, 0.036 * L.S]
    ], 12);
    const brazierGeo = makeLatheProfile([
        [0, 0], [0.036 * L.S, 0], [0.076 * L.S, 0.055 * L.S], [0.086 * L.S, 0.078 * L.S], [0.062 * L.S, 0.078 * L.S], [0.030 * L.S, 0.032 * L.S], [0, 0.032 * L.S]
    ], 12);
    const brazierFlameGeo = makeErodedVortexGeo(0.042 * L.S, 0.014 * L.S, 0.17 * L.S, { radialSeg: 10, heightSeg: 5, twistTurns: 0.65 });

    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2;
        const sx = Math.cos(ang) * L.rSpireRing;
        const sz = Math.sin(ang) * L.rSpireRing;

        const ped = makeMesh(`gothic_spire_pedestal_${i + 1}`, spirePedGeo, matStone);
        ped.position.set(sx, L.backingH + L.spireH * 0.28 - 0.014, sz);
        ped.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(ped);

        const finial = makeMesh(`gothic_spire_finial_${i + 1}`, lancetGeo, matIron);
        finial.position.set(sx, L.backingH + L.spireH * 0.46, sz);
        finial.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(finial);

        const collar = makeMesh(`gothic_spire_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(sx, L.backingH + L.spireH * 0.52, sz);
        animGroup.add(collar);

        const brazier = makeMesh(`gothic_spire_brazier_${i + 1}`, brazierGeo, matIron);
        brazier.position.set(sx, L.backingH + L.spireH * 0.58, sz);
        animGroup.add(brazier);

        const flame = makeMesh(`gothic_brazier_flame_${i + 1}`, brazierFlameGeo, matFlameFlip, false);
        flame.position.set(sx, L.backingH + L.spireH * 0.62, sz);
        animGroup.add(flame);
    }
    spirePedGeo.dispose();
    lancetGeo.dispose();
    collarGeo.dispose();
    brazierGeo.dispose();
    brazierFlameGeo.dispose();

    // 4. Counter-Rotating Outer Rune Ring & Floating Obsidian Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.014, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.80, L.rOuter * 0.94, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.S, 0)));
    shardGeo.scale(0.68, 1.55, 0.68);
    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2 + Math.PI / spireCount;
        const sh = makeMesh(`vfx_obsidian_shard_${i + 1}`, shardGeo, matShard);
        sh.position.set(Math.cos(ang) * L.rOuter * 0.82, 0.24 * L.S + (i % 2) * 0.14 * L.S, Math.sin(ang) * L.rOuter * 0.82);
        sh.rotation.set(0.18, ang, 0.14);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 5. Counter-Rotating Inner Glyph Arcs, Wrought-Iron Hoop & Optional Vortex Portal
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.20 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.76, L.rInner * 1.06, 0.13 * L.S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 4
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    const hoopPts = [];
    for (let h = 0; h < 20; h++) {
        const a = (h / 20) * Math.PI * 2;
        hoopPts.push([Math.cos(a) * L.rInner * 0.92, 0.04 * L.S, Math.sin(a) * L.rInner * 0.92]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.016 * L.S, { tubularSeg: 24, radialSeg: 8, closed: true });
    const ironHoop = markNamedPart(makeMesh('gothic_inner_iron_hoop', hoopGeo, matIron));
    ironHoop.userData.allowFloat = true;
    ringInnerPivot.add(ironHoop);
    hoopGeo.dispose();

    if (hasVortexPortal) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.S, 0.72 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.30
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_gothic_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.14 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.4;
            const pA = [Math.cos(ba) * L.rInner * 0.88, 0.02 * L.S, Math.sin(ba) * L.rInner * 0.88];
            const pB = [Math.cos(ba + 0.5) * L.rCore * 0.9, L.coreY - 0.16 * L.S, Math.sin(ba + 0.5) * L.rCore * 0.9];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.08 * L.S, radius: 0.011 * L.S, branches: 1, seed: 31 + b * 17 });
            const boltMesh = makeMesh(`vfx_arcane_lightning_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 6. Floating Gothic Reliquary Core (Single Volumetric Shell Pair + Iron Gimbal Cage)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    coreGeo.scale(0.84, 1.28, 0.84);
    const shellPair = makeVolumetricShellPair('vfx_summoning_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const cagePts = [];
    for (let g = 0; g < 16; g++) {
        const a = (g / 16) * Math.PI * 2;
        cagePts.push([Math.cos(a) * L.rCore * 1.48, Math.sin(a) * L.rCore * 1.48, 0]);
    }
    const cageGeo = makeTaperedTube(cagePts, 0.014 * L.S, { tubularSeg: 18, radialSeg: 6, closed: true });
    for (let r = 0; r < 2; r++) {
        const cage = makeMesh(`gothic_core_gimbal_${r + 1}`, cageGeo, r === 0 ? matIron : matBrass);
        cage.rotation.set(r === 0 ? 0.35 : -0.35, r * Math.PI * 0.5, 0.22);
        cage.userData.allowFloat = true;
        floatPivot.add(cage);
    }
    cageGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.38 * L.S, (m % 2 === 0 ? 0.15 : -0.15) * L.S, Math.sin(ma) * 0.38 * L.S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_summoning_ring_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
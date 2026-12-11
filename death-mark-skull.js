// Asset: death_mark_skull | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi floating death mark skull with counter-rotating curse rune ring & crossed blades.

export const meta = {
    id: 'death_mark_skull',
    name: 'Death Mark Skull',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['status_signifier', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'signifier', 'skull', 'death_mark', 'curse', 'debuff', 'target', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_curse', options: ['crimson_curse', 'necro_emerald', 'abyssal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasCrossedBlades: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Death Mark', values: { colorway: 'crimson_curse', accentColor: '', radius: 1.0, shardCount: 6, hasCrossedBlades: true, nightMode: false } },
        compact_min: { label: 'Compact Hex Seal', values: { colorway: 'necro_emerald', accentColor: '', radius: 0.75, shardCount: 4, hasCrossedBlades: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Doom', values: { colorway: 'abyssal_violet', accentColor: '', radius: 1.35, shardCount: 8, hasCrossedBlades: true, nightMode: false } },
        night_or_state: { label: 'Night Execution Mark', values: { colorway: 'crimson_curse', accentColor: '#FF3B6B', radius: 1.05, shardCount: 6, hasCrossedBlades: true, nightMode: true } },
        alt_silhouette: { label: 'Necro Crown Sigil', values: { colorway: 'necro_emerald', accentColor: '#39FF88', radius: 1.20, shardCount: 8, hasCrossedBlades: false, nightMode: false } }
    },
    relatedAssets: ['cursed_executioner_scythe', 'soul_lantern_beacon', 'obsidian_gravestone_marker', 'phantom_bounty_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeDiamondBlade,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_curse', 'necro_emerald', 'abyssal_violet'], 'crimson_curse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasCrossedBlades = options.hasCrossedBlades !== undefined ? Boolean(options.hasCrossedBlades) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasCrossedBlades, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_curse: {
            ramp: ['#FFF2EB', '#FF785A', '#D61F3C', '#2E0510'],
            glow: '#FF3B6B',
            bone: '#EFE6D8',
            obsidian: '#2B2530',
            iron: '#3E444F',
            blade: '#8C97A6'
        },
        necro_emerald: {
            ramp: ['#F0FFF6', '#7CFFB2', '#17B86A', '#072E1E'],
            glow: '#2EFF8B',
            bone: '#E6EEE2',
            obsidian: '#212E2A',
            iron: '#384644',
            blade: '#86A39B'
        },
        abyssal_violet: {
            ramp: ['#F7EEFF', '#D18CFF', '#7B2FF7', '#1B0738'],
            glow: '#B85CFF',
            bone: '#E8E3F2',
            obsidian: '#261E36',
            iron: '#3E3950',
            blade: '#928AA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_curse;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.55,
        rOuter: radius * 0.94,
        rSkull: radius * 0.27,
        skullY: radius * 0.94,
        vortexH: radius * 1.12,
        shardCount,
        hasCrossedBlades
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_mark_backing', 'stone_mineral', {
        color: '#15171F', roughness: 0.90, metalness: 0.04
    });
    const matObsidian = makeMat('mat_mark_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.84, metalness: 0.08
    });
    const matBone = makeMat('mat_skull_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
    });
    const matSocketDark = makeMat('mat_skull_socket', 'stone_mineral', {
        color: '#14121A', roughness: 0.92, metalness: 0.02
    });
    const matIron = makeMat('mat_mark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.85
    });
    const matBlade = makeMat('mat_mark_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRuneMask = makeMat('mat_mark_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_mark_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_mark_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_mark_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_mark_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_mark_brand_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#181420';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.52, cy + r * 0.52);
        ctx.moveTo(cx + r * 0.52, cy - r * 0.52);
        ctx.lineTo(cx - r * 0.52, cy + r * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.1,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, -1.45],
        pulseHz: 2.0,
        pulseAmpRange: [0.70, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_curse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_mark_obsidian) matByName.mat_mark_obsidian.color.set(p.obsidian);
        if (matByName.mat_mark_iron) matByName.mat_mark_iron.color.set(p.iron);
        if (matByName.mat_mark_blade) matByName.mat_mark_blade.color.set(p.blade);
        for (const [mName, dInt, nInt] of [
            ['mat_mark_rune_mask', 0.85, 1.65],
            ['mat_mark_glyph_mask', 0.78, 1.55],
            ['mat_mark_vortex_mask', 0.68, 1.45],
            ['mat_mark_core_solid', 0.95, 1.85],
            ['mat_mark_halo_blend', 0.60, 1.30],
            ['mat_mark_brand_decal', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight / Snow Contrast Backing & Forged Bezel
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.05, 0],
        [L.rOuter * 1.05, 0.014],
        [L.rOuter * 0.96, 0.018],
        [L.rInner * 0.45, 0.014],
        [0, 0.010]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rOuter * 1.01, 0.024 * L.rBase, 8, 28);
    bezelGeo.rotateX(-Math.PI * 0.5);
    const bezel = markNamedPart(makeMesh('vfx_iron_bezel', bezelGeo, matIron));
    bezel.position.set(0, 0.016, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    // 2. Outer Counter-Rotating Ground Curse Sigil & Obsidian Fang Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.68, L.rOuter * 0.98, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeLatheProfile([
            [0, -0.11 * L.rBase],
            [0.068 * L.rBase, -0.02 * L.rBase],
            [0.048 * L.rBase, 0.09 * L.rBase],
            [0, 0.16 * L.rBase]
        ], 5)
    ));
    const shardCapGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.rBase, 0));
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.88;
        const yElev = 0.20 * L.rBase + (i % 2) * 0.15 * L.rBase;
        const shard = makeMesh(`vfx_curse_shard_${i + 1}`, shardGeo, matObsidian);
        shard.position.set(Math.cos(ang) * rOrbit, yElev, Math.sin(ang) * rOrbit);
        shard.rotation.set(0.18 + (rand() - 0.5) * 0.08, -ang, 0.14 + (rand() - 0.5) * 0.08);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const cap = makeMesh(`vfx_shard_rune_${i + 1}`, shardCapGeo, matCoreSolid, false);
        cap.position.set(0, 0.145 * L.rBase, 0);
        cap.userData.allowFloat = true;
        shard.add(cap);
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    // 3. Inner Counter-Rotating Sector-Split Glyph Arcs & Rising Curse Vortex
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.9 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.80, L.rInner * 1.06, 0.11 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.60 * L.rBase, L.vortexH, {
        radialSeg: 20, heightSeg: 8, twistTurns: 1.15
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_curse_vortex', vortexGeo, matVortexMask, false));
    vortexMesh.position.set(0, 0.03 * L.rBase, 0);
    vortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(vortexMesh);
    vortexGeo.dispose();

    // 4. Floating Sculpted Vinyl-Chibi Death Mark Skull
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.skullY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.0 }
    }));

    const rS = L.rSkull;

    const craniumGeo = makeSmoothBlob(rS, {
        wSeg: 18, hSeg: 14, amp: 0.03, freq: 2.2, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.06, seed: 41
    });
    const cranium = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
    cranium.position.set(0, 0.06 * rS, 0);
    cranium.userData.allowFloat = true;
    floatPivot.add(cranium);
    craniumGeo.dispose();

    const browGeo = makeRoundedBox(1.48 * rS, 0.34 * rS, 0.62 * rS, 0.12 * rS, { segments: 2, smoothness: 2.3 });
    const brow = markNamedPart(makeMesh('skull_brow', browGeo, matBone));
    brow.position.set(0, 0.25 * rS, 0.68 * rS);
    brow.rotation.set(0.14, 0, 0);
    brow.userData.allowFloat = true;
    floatPivot.add(brow);
    browGeo.dispose();

    const cheekGeo = makeRoundedBox(0.56 * rS, 0.42 * rS, 0.54 * rS, 0.14 * rS, { segments: 2, smoothness: 2.3 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`skull_cheek_${tag}`, cheekGeo, matBone);
        cheek.position.set(sgn * 0.64 * rS, -0.24 * rS, 0.58 * rS);
        cheek.rotation.set(0.08, sgn * 0.34, -sgn * 0.16);
        cheek.userData.allowFloat = true;
        floatPivot.add(cheek);
    }
    cheekGeo.dispose();

    const jawGeo = makeRoundedBox(1.12 * rS, 0.46 * rS, 0.72 * rS, 0.14 * rS, {
        segments: 2, smoothness: 2.2, taper: 0.86
    });
    const jaw = markNamedPart(makeMesh('skull_jaw_upper', jawGeo, matBone));
    jaw.position.set(0, -0.62 * rS, 0.44 * rS);
    jaw.userData.allowFloat = true;
    floatPivot.add(jaw);
    jawGeo.dispose();

    const toothGeo = makeRoundedBox(0.20 * rS, 0.34 * rS, 0.22 * rS, 0.05 * rS, { segments: 2, smoothness: 2.2 });
    const toothXs = [-0.34, -0.115, 0.115, 0.34];
    for (let t = 0; t < toothXs.length; t++) {
        const tooth = makeMesh(`skull_tooth_${t + 1}`, toothGeo, matBone);
        tooth.position.set(toothXs[t] * rS, -0.90 * rS, 0.68 * rS);
        tooth.rotation.set(0.06, 0, (t < 2 ? -1 : 1) * 0.04);
        tooth.userData.allowFloat = true;
        floatPivot.add(tooth);
    }
    toothGeo.dispose();

    const socketGeo = makeSmoothBlob(0.32 * rS, {
        wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.06, scaleY: 0.90, scaleZ: 0.54, seed: 12
    });
    const eyeGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.135 * rS, 0));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sock = makeMesh(`skull_socket_${tag}`, socketGeo, matSocketDark);
        sock.position.set(sgn * 0.41 * rS, -0.02 * rS, 0.80 * rS);
        sock.rotation.set(0.05, sgn * 0.22, -sgn * 0.14);
        sock.userData.allowFloat = true;
        floatPivot.add(sock);

        const eye = makeMesh(`skull_eye_glow_${tag}`, eyeGlowGeo, matCoreSolid, false);
        eye.position.set(sgn * 0.41 * rS, -0.02 * rS, 0.94 * rS);
        eye.rotation.set(0, sgn * 0.20, Math.PI * 0.25);
        eye.userData.allowFloat = true;
        floatPivot.add(eye);
    }
    socketGeo.dispose();
    eyeGlowGeo.dispose();

    const nasalGeo = makeBeveledExtrude([
        [0, 0.14 * rS],
        [0.11 * rS, -0.09 * rS],
        [0, -0.03 * rS],
        [-0.11 * rS, -0.09 * rS]
    ], 0.16 * rS, 0.02 * rS, { cornerRadius: 0.015 * rS, bevelSegments: 2 });
    const nasal = makeMesh('skull_nasal', nasalGeo, matSocketDark);
    nasal.position.set(0, -0.32 * rS, 0.86 * rS);
    nasal.userData.allowFloat = true;
    floatPivot.add(nasal);
    nasalGeo.dispose();

    // Asymmetric forehead curse crack
    const crackGeo = makeRoundedBox(0.048 * rS, 0.42 * rS, 0.12 * rS, 0.014 * rS, { segments: 1 });
    const crack = makeMesh('skull_brow_crack', crackGeo, matObsidian);
    crack.position.set(0.24 * rS, 0.56 * rS, 0.74 * rS);
    crack.rotation.set(-0.34, 0.20, -0.30);
    crack.userData.allowFloat = true;
    floatPivot.add(crack);
    crackGeo.dispose();

    // Back-of-skull dark iron clasp & death-brand seal (polishes back_34 view)
    const backPlateGeo = makeLatheProfile([
        [0, 0],
        [0.56 * rS, 0],
        [0.56 * rS, 0.12 * rS],
        [0.44 * rS, 0.18 * rS],
        [0, 0.18 * rS]
    ], 16);
    backPlateGeo.rotateX(-Math.PI * 0.5);
    const backPlate = markNamedPart(makeMesh('skull_back_plate', backPlateGeo, matIron));
    backPlate.position.set(0, 0.05 * rS, -0.84 * rS);
    backPlate.userData.allowFloat = true;
    floatPivot.add(backPlate);
    backPlateGeo.dispose();

    const backDecal = mountSurfaceDecal('skull_back_brand', backPlate, matBrandDecal, [0.72 * rS, 0.72 * rS], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, parent: floatPivot
    });
    if (backDecal) backDecal.userData.allowFloat = true;

    // Sculpted temple iron horns framing the crown
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornGeo = makeTaperedTube([
            [sgn * 0.82 * rS, 0.22 * rS, 0.14 * rS],
            [sgn * 1.06 * rS, 0.48 * rS, -0.10 * rS],
            [sgn * 1.14 * rS, 0.82 * rS, -0.36 * rS]
        ], [0.14 * rS, 0.095 * rS, 0.025 * rS], 10, 8);
        const horn = makeMesh(`skull_temple_horn_${tag}`, hornGeo, matIron);
        horn.userData.allowFloat = true;
        floatPivot.add(horn);
        hornGeo.dispose();
    }

    // Single BLEND Volumetric Soul Aura wrapping inner glowing core (zero glTF sort popping)
    const auraGeo = makeSmoothBlob(1.24 * rS, { wSeg: 14, hSeg: 12, amp: 0.03, scaleX: 1.06, scaleY: 1.10, scaleZ: 1.06, seed: 7 });
    const auraPair = makeVolumetricShellPair('vfx_skull_aura', auraGeo, matCoreSolid, matHaloBlend, { coreScale: 0.46 });
    auraPair.group.position.set(0, 0.02 * rS, 0.04 * rS);
    auraPair.coreMesh.userData.allowFloat = true;
    auraPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(auraPair.group);
    auraGeo.dispose();

    // 4 Orbiting Soul Ember Motes
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_soul_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.44 * L.rBase,
            (m % 2 === 0 ? 0.20 : -0.18) * L.rBase,
            Math.sin(ma) * 0.44 * L.rBase
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Structure Knob: Crossed Executioner Blades & Jagged Iron Halo
    if (L.hasCrossedBlades) {
        const hubGeo = makeRoundedBox(0.56 * rS, 0.56 * rS, 0.28 * rS, 0.08 * rS, { segments: 2, smoothness: 2.2 });
        const hub = markNamedPart(makeMesh('death_blade_hub', hubGeo, matIron));
        hub.position.set(0, 0.04 * rS, -0.94 * rS);
        hub.userData.allowFloat = true;
        floatPivot.add(hub);
        hubGeo.dispose();

        const bladeGeo = makeDiamondBlade(2.15 * rS, 0.20 * rS, 0.30 * rS, 0.065 * rS, 0.72);
        const guardGeo = makeRoundedBox(0.66 * rS, 0.14 * rS, 0.16 * rS, 0.04 * rS, { segments: 2 });
        const gripGeo = makeLatheProfile([
            [0, 0],
            [0.075 * rS, 0],
            [0.085 * rS, 0.24 * rS],
            [0.070 * rS, 0.56 * rS],
            [0, 0.56 * rS]
        ], 10);
        const pommelGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * rS, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bladeGrp = makeGroup(`death_blade_grp_${tag}`);
            bladeGrp.position.set(0, 0.04 * rS, -1.04 * rS - (sgn > 0 ? 0.03 * rS : 0));
            bladeGrp.rotation.set(0, 0, sgn * 0.74);
            floatPivot.add(bladeGrp);

            const blade = makeMesh(`death_blade_${tag}`, bladeGeo, matBlade);
            blade.position.set(0, -0.18 * rS, 0);
            blade.userData.allowFloat = true;
            bladeGrp.add(blade);

            const guard = makeMesh(`death_guard_${tag}`, guardGeo, matIron);
            guard.position.set(0, -0.78 * rS, 0);
            guard.userData.allowFloat = true;
            bladeGrp.add(guard);

            const grip = makeMesh(`death_grip_${tag}`, gripGeo, matObsidian);
            grip.position.set(0, -1.32 * rS, 0);
            grip.userData.allowFloat = true;
            bladeGrp.add(grip);

            const pommel = makeMesh(`death_pommel_${tag}`, pommelGeo, matCoreSolid, false);
            pommel.position.set(0, -1.38 * rS, 0);
            pommel.userData.allowFloat = true;
            bladeGrp.add(pommel);
        }
        bladeGeo.dispose();
        guardGeo.dispose();
        gripGeo.dispose();
        pommelGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.skullY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
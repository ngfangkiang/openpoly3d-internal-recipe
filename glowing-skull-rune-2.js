// Asset: glowing_skull_rune | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi carved obsidian skull rune relic with glowing arcane channels, forged metal clasps, and orbiting rune halo.

export const meta = {
    id: 'glowing_skull_rune',
    name: 'Glowing Skull Rune',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_rune', 'buff_relic'],
    sceneTags: ['skull', 'rune', 'glowing', 'relic', 'loot', 'pickup', 'dungeon', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasRunicCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Necrotic Skull Rune', values: { rarity: 'epic', accentColor: '', slabHeight: 0.36, hasRunicCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Frost Rune', values: { rarity: 'rare', accentColor: '', slabHeight: 0.28, hasRunicCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sovereign Relic', values: { rarity: 'legendary', accentColor: '', slabHeight: 0.44, hasRunicCage: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Awakened Night Rune', values: { rarity: 'epic', accentColor: '#00E5FF', slabHeight: 0.38, hasRunicCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Crimson Stone', values: { rarity: 'legendary', accentColor: '#FF3B6B', slabHeight: 0.32, hasRunicCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_obsidian_grimoire', 'soul_phylactery_flask', 'necromancer_bone_staff', 'arcane_altar_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabHeight = clamp(options.slabHeight, 0.28, 0.44, 0.36);
    const hasRunicCage = options.hasRunicCage !== undefined ? Boolean(options.hasRunicCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, slabHeight, hasRunicCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { stone: '#3F4A59', bone: '#EAE3D4', metal: '#8C99A8', glow: '#00E5FF', gem: '#4DEEFF' },
        epic: { stone: '#363B48', bone: '#EBE1CE', metal: '#C99B49', glow: '#39F2A6', gem: '#6BFFCA' },
        legendary: { stone: '#2D2A36', bone: '#F2E6D0', metal: '#E2B44B', glow: '#FF3B6B', gem: '#FF7597' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const gemHex = resolveHex(accentColor, pal.gem);

    const baseH = 0.040 * S;
    const collarH = 0.022 * S;
    const slabW = 0.236 * S;
    const slabH = slabHeight * S;
    const slabD = 0.088 * S;
    const slabBotY = baseH + collarH - 0.012 * S;
    const slabCenterY = slabBotY + slabH * 0.50;
    const slabTopY = slabBotY + slabH;
    const skullCenterY = slabBotY + slabH * 0.56;
    const skullFrontZ = slabD * 0.50 + 0.008 * S;
    const crownCoreY = slabTopY + 0.056 * S;
    const rMaxBody = Math.hypot(slabW * 0.50 + 0.024 * S, slabD * 0.50 + 0.052 * S);
    const rRing = rMaxBody + 0.036 * S;

    const L = strictLayout({
        S,
        baseH,
        collarH,
        baseW: slabW * 1.18,
        baseD: slabD * 1.62,
        collarW: slabW * 0.96,
        collarD: slabD * 1.24,
        slabW,
        slabH,
        slabD,
        slabBotY,
        slabCenterY,
        slabTopY,
        skullCenterY,
        skullFrontZ,
        rSkull: 0.072 * S,
        rOrbit: 0.021 * S,
        rEyeGlow: 0.013 * S,
        rBoss: 0.068 * S,
        rRivet: 0.009 * S,
        crownCoreY,
        rCrownGem: 0.030 * S,
        rRing,
        ringTube: 0.0065 * S
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matBone = makeMat('mat_skull_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal', aoAxis: 'radial_y'
    });
    const matSocketDark = makeMat('mat_skull_recess', 'secondary_trim', {
        color: '#191D26', roughness: 0.90, metalness: 0.02, aoMode: 'cool'
    });
    const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_crown_gem', 'glass_clear', {
        color: gemHex, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_front_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.024;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.26);
        ctx.lineTo(w * 0.86, h * 0.26);
        ctx.moveTo(w * 0.24, h * 0.78);
        ctx.lineTo(w * 0.76, h * 0.78);
        ctx.stroke();
        const glyphs = [0.22, 0.36, 0.50, 0.64, 0.78];
        for (let i = 0; i < glyphs.length; i++) {
            const gx = w * glyphs[i];
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.36);
            ctx.lineTo(gx, h * 0.68);
            if (i % 2 === 0) {
                ctx.moveTo(gx - w * 0.04, h * 0.44);
                ctx.lineTo(gx + w * 0.04, h * 0.54);
            } else {
                ctx.moveTo(gx + w * 0.04, h * 0.42);
                ctx.lineTo(gx - w * 0.04, h * 0.58);
            }
            ctx.stroke();
        }
    }, {
        width: 512, height: 256, tint: glowHex, fallbackColor: glowHex,
        roughness: 0.18, metalness: 0.05, alphaTest: 0.35, transparent: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_back_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.42;
        const rInner = w * 0.28;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter;
            const py = cy + Math.sin(a) * rOuter;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rInner * 0.65);
        ctx.lineTo(cx + rInner * 0.48, cy);
        ctx.lineTo(cx, cy + rInner * 0.65);
        ctx.lineTo(cx - rInner * 0.48, cy);
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 512, tint: glowHex, fallbackColor: glowHex,
        roughness: 0.18, metalness: 0.05, alphaTest: 0.35, transparent: true,
        clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        const gm = rHex(applied.accentColor, p.gem);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.45);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
        if (matByName.mat_crown_gem) {
            matByName.mat_crown_gem.color.set(gm);
            setDayEmissive(matByName.mat_crown_gem, g, 0.25);
            setNightEmissive(matByName.mat_crown_gem, g, 0.95);
        }
        if (matByName.mat_front_rune_decal) {
            matByName.mat_front_rune_decal.color.set(g);
            setDayEmissive(matByName.mat_front_rune_decal, g, 0.38);
            setNightEmissive(matByName.mat_front_rune_decal, g, 1.40);
        }
        if (matByName.mat_back_seal_decal) {
            matByName.mat_back_seal_decal.color.set(g);
            setDayEmissive(matByName.mat_back_seal_decal, g, 0.35);
            setNightEmissive(matByName.mat_back_seal_decal, g, 1.35);
        }
    });

    // --- 1. Stepped Stone Plinth Base ---
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, 2.35, 0.92));
    const plinthMesh = markNamedPart(makeMesh('rune_plinth_base', plinthGeo, matStone));
    plinthMesh.position.set(0, L.baseH * 0.50, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH + 0.010 * S, L.collarD, 0.008 * S, 2, 2.3, 0.94));
    const collarMesh = makeMesh('rune_plinth_collar', collarGeo, matStone);
    collarMesh.position.set(0, L.baseH + L.collarH * 0.50 - 0.005 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // --- 2. Primary Tapered Gothic Rune Stone Slab ---
    const hwBot = L.slabW * 0.44;
    const hwMid = L.slabW * 0.52;
    const hwTop = L.slabW * 0.38;
    const slabPts = [
        [-hwBot, 0],
        [hwBot, 0],
        [hwMid, L.slabH * 0.42],
        [hwTop, L.slabH * 0.80],
        [0, L.slabH],
        [-hwTop, L.slabH * 0.80],
        [-hwMid, L.slabH * 0.42]
    ];
    const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabD, 0.013 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    }));
    const slabMesh = markNamedPart(makeMesh('rune_stone_slab', slabGeo, matStone));
    slabMesh.position.set(0, L.slabBotY, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    // --- 3. Rear Stone Boss & Spine Detail (Back-3/4 Polish) ---
    const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.92, 0.014 * S], [L.rBoss * 0.68, 0.020 * S], [0, 0.020 * S]
    ], 14));
    const backBossMesh = markNamedPart(makeMesh('rune_back_boss', backBossGeo, matStone));
    backBossMesh.rotation.x = -Math.PI * 0.5;
    backBossMesh.position.set(0, L.slabCenterY + 0.012 * S, -L.slabD * 0.50 + 0.008 * S);
    animGroup.add(backBossMesh);
    backBossGeo.dispose();

    // --- 4. Sculpted 3D Relief Skull Emblem (+Z Front Face) ---
    const craniumGeo = makeSmoothBlob(L.rSkull, {
        wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.98, scaleZ: 0.58, seed: 11
    });
    const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
    craniumMesh.position.set(0, L.skullCenterY + 0.014 * S, L.skullFrontZ - 0.006 * S);
    animGroup.add(craniumMesh);
    craniumGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.62, 0.024 * S, 0.036 * S, 0.009 * S, 2, 2.4));
    const browMesh = makeMesh('skull_brow_ridge', browGeo, matBone);
    browMesh.position.set(0, L.skullCenterY + 0.026 * S, L.skullFrontZ + 0.020 * S);
    browMesh.rotation.x = 0.14;
    animGroup.add(browMesh);
    browGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.036 * S, 0.010 * S, 2, 2.35));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`skull_cheek_${tag}`, cheekGeo, matBone);
        cheek.position.set(sgn * 0.046 * S, L.skullCenterY - 0.014 * S, L.skullFrontZ + 0.014 * S);
        cheek.rotation.set(0.08, sgn * 0.24, -sgn * 0.14);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const maxillaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.042 * S, 0.042 * S, 0.011 * S, 2, 2.3, 0.88));
    const maxillaMesh = markNamedPart(makeMesh('skull_maxilla', maxillaGeo, matBone));
    maxillaMesh.position.set(0, L.skullCenterY - 0.044 * S, L.skullFrontZ + 0.012 * S);
    animGroup.add(maxillaMesh);
    maxillaGeo.dispose();

    const toothGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const toothOffsets = [-0.021, -0.007, 0.007, 0.021];
    const toothHeights = [0.92, 1.06, 1.04, 0.90];
    for (let i = 0; i < toothOffsets.length; i++) {
        const tooth = makeMesh(`skull_tooth_${i + 1}`, toothGeo, matBone);
        tooth.position.set(toothOffsets[i] * S, L.skullCenterY - 0.068 * S, L.skullFrontZ + 0.024 * S);
        tooth.scale.set(1, toothHeights[i], 1);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const orbitGeo = makeLatheProfile([
        [0, 0], [L.rOrbit * 0.72, 0.003 * S], [L.rOrbit, 0.014 * S],
        [L.rOrbit * 0.86, 0.018 * S], [0, 0.006 * S]
    ], 12);
    const eyeGlowGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEyeGlow, 1));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const orbit = makeMesh(`skull_orbit_${tag}`, orbitGeo, matSocketDark);
        orbit.rotation.set(Math.PI * 0.5, 0, 0);
        orbit.position.set(sgn * 0.028 * S, L.skullCenterY + 0.004 * S, L.skullFrontZ + 0.022 * S);
        animGroup.add(orbit);

        const eyeGlow = markNamedPart(makeMesh(`skull_eye_glow_${tag}`, eyeGlowGeo, matRuneGlow, false));
        eyeGlow.position.set(sgn * 0.028 * S, L.skullCenterY + 0.004 * S, L.skullFrontZ + 0.036 * S);
        eyeGlow.scale.set(1.0, 1.18, 0.72);
        animGroup.add(eyeGlow);
    }
    orbitGeo.dispose();
    eyeGlowGeo.dispose();

    const nasalPts = [
        [0, 0.018 * S], [0.011 * S, -0.008 * S], [0.004 * S, -0.014 * S],
        [0, -0.009 * S], [-0.004 * S, -0.014 * S], [-0.011 * S, -0.008 * S]
    ];
    const nasalGeo = makeBeveledExtrude(nasalPts, 0.014 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matSocketDark);
    nasalMesh.position.set(0, L.skullCenterY - 0.020 * S, L.skullFrontZ + 0.029 * S);
    animGroup.add(nasalMesh);
    nasalGeo.dispose();

    const nasalSparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0));
    const nasalSpark = makeMesh('skull_nasal_glow', nasalSparkGeo, matRuneGlow, false);
    nasalSpark.position.set(0, L.skullCenterY - 0.020 * S, L.skullFrontZ + 0.036 * S);
    animGroup.add(nasalSpark);
    nasalSparkGeo.dispose();

    const foreheadRuneGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    const foreheadRune = markNamedPart(makeMesh('skull_forehead_sigil', foreheadRuneGeo, matRuneGlow, false));
    foreheadRune.position.set(0, L.skullCenterY + 0.050 * S, L.skullFrontZ + 0.028 * S);
    foreheadRune.scale.set(0.75, 1.35, 0.45);
    animGroup.add(foreheadRune);
    foreheadRuneGeo.dispose();

    const veinGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const vein = makeMesh(`skull_temple_vein_${tag}`, veinGeo, matRuneGlow, false);
        vein.position.set(sgn * 0.036 * S, L.skullCenterY + 0.048 * S, L.skullFrontZ + 0.019 * S);
        vein.rotation.set(0, sgn * 0.36, -sgn * 0.34);
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // --- 5. Glowing Side Rune Channels (3/4 & Side Readability) ---
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const chanPts = [
            [sgn * (hwBot + 0.001 * S), L.slabBotY + 0.024 * S, 0],
            [sgn * (hwMid + 0.002 * S), L.slabBotY + L.slabH * 0.42, 0],
            [sgn * (hwTop + 0.001 * S), L.slabBotY + L.slabH * 0.78, 0]
        ];
        const chanGeo = makeTaperedTube(chanPts, [0.0055 * S, 0.007 * S, 0.005 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`rune_side_channel_${tag}`, chanGeo, matRuneGlow, false));
        chanGeo.dispose();
    }

    // --- 6. Surface Decals (Front Rune Band & Back Arcane Seal) ---
    mountSurfaceDecal('decal_front_runes', slabMesh, matFrontDecal, [L.slabW * 0.62, L.slabH * 0.16], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.slabH * 0.32], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_back_seal', slabMesh, matBackDecal, [L.rBoss * 1.68, L.rBoss * 1.68], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], conformToSurface: 'auto', parent: animGroup
    });

    // --- 7. Floating Crown Energy Core (`core_pivot`) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCoreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrownGem, 0)));
    const gemMesh = markNamedPart(makeMesh('crown_rune_crystal', gemGeo, matGem, false));
    gemMesh.scale.set(0.76, 1.32, 0.76);
    gemMesh.userData.allowFloat = true;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const heartGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCrownGem * 0.48, 0));
    const heartMesh = makeMesh('crown_core_heart', heartGeo, matRuneGlow, false);
    heartMesh.scale.set(0.76, 1.32, 0.76);
    heartMesh.userData.allowFloat = true;
    corePivot.add(heartMesh);
    heartGeo.dispose();

    // --- 8. Structure Knob: Forged Runic Cage & Orbiting Halo (`hasRunicCage`) ---
    if (hasRunicCage) {
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, L.slabD + 0.022 * S, 0.007 * S, 2, 2.3));

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const claspPts = [
                [sgn * (L.collarW * 0.48), L.baseH * 0.55, 0],
                [sgn * (hwBot + 0.010 * S), L.slabBotY + 0.032 * S, 0],
                [sgn * (hwMid + 0.006 * S), L.slabBotY + L.slabH * 0.34, 0]
            ];
            const claspGeo = makeTaperedTube(claspPts, [0.013 * S, 0.011 * S, 0.008 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`cage_base_clasp_${tag}`, claspGeo, matMetal));
            claspGeo.dispose();

            const shoulder = markNamedPart(makeMesh(`cage_shoulder_bracket_${tag}`, shoulderGeo, matMetal));
            shoulder.position.set(sgn * (hwTop + 0.002 * S), L.slabBotY + L.slabH * 0.78, 0);
            shoulder.rotation.z = sgn * 0.38;
            animGroup.add(shoulder);

            const rivF = makeMesh(`cage_rivet_f_${tag}`, rivetGeo, matMetal);
            rivF.position.set(sgn * (hwTop + 0.004 * S), L.slabBotY + L.slabH * 0.78, L.slabD * 0.50 + 0.012 * S);
            animGroup.add(rivF);

            const rivB = makeMesh(`cage_rivet_b_${tag}`, rivetGeo, matMetal);
            rivB.position.set(sgn * (hwTop + 0.004 * S), L.slabBotY + L.slabH * 0.78, -L.slabD * 0.50 - 0.012 * S);
            animGroup.add(rivB);

            const hornPts = [
                [sgn * (hwTop * 0.72), L.slabBotY + L.slabH * 0.84, 0],
                [sgn * (0.068 * S), L.slabTopY + 0.024 * S, 0],
                [sgn * (0.056 * S), L.crownCoreY + 0.034 * S, 0]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.012 * S, 0.009 * S, 0.0045 * S], 10, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`cage_crown_prong_${tag}`, hornGeo, matMetal));
            hornGeo.dispose();
        }
        shoulderGeo.dispose();

        const spineBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.slabH * 0.72, 0.018 * S, 0.005 * S, 1, 2.3));
        const spineBar = makeMesh('cage_rear_spine_bar', spineBarGeo, matMetal);
        spineBar.position.set(0, L.slabCenterY - 0.018 * S, -L.slabD * 0.50 - 0.003 * S);
        animGroup.add(spineBar);
        spineBarGeo.dispose();

        for (const [idx, yFrac] of [[1, 0.22], [2, 0.84]]) {
            const stud = makeMesh(`cage_rear_stud_${idx}`, rivetGeo, matMetal);
            stud.position.set(0, L.slabBotY + L.slabH * yFrac, -L.slabD * 0.50 - 0.012 * S);
            animGroup.add(stud);
        }
        rivetGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.slabCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.20, 0, -0.16] });

        const haloGeo = new THREE.TorusGeometry(L.rRing, L.ringTube, 8, 32);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('orbit_halo_ring', haloGeo, matMetal, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const shard = makeMesh(`orbit_shard_${i + 1}`, shardGeo, matRuneGlow, false);
            shard.position.set(Math.cos(ang) * (L.rRing + 0.006 * S), 0, Math.sin(ang) * (L.rRing + 0.006 * S));
            shard.scale.set(0.75, 1.45, 0.75);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.slabCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skull_rune_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
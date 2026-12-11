// Asset: isometric_key_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright vinyl-chibi isometric relic key with faceted energy core, warded bit teeth,
// dual-sided engraved neck medallions, and optional hanging leather key fob.

export const meta = {
    id: 'isometric_key_prop',
    name: 'Isometric Relic Key Prop',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_key', 'quest_item'],
    sceneTags: ['key', 'isometric', 'prop', 'loot', 'pickup', 'dungeon', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialTier: { type: 'select', group: 'style', default: 'brass_relic', options: ['brass_relic', 'iron_dungeon', 'obsidian_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.03 },
        toothCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasKeyFob: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Relic Key',
            values: { materialTier: 'brass_relic', accentColor: '', shaftLength: 0.28, toothCount: 3, hasKeyFob: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Iron Cell Key',
            values: { materialTier: 'iron_dungeon', accentColor: '', shaftLength: 0.22, toothCount: 2, hasKeyFob: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Master Key',
            values: { materialTier: 'brass_relic', accentColor: '#FF9E2C', shaftLength: 0.34, toothCount: 4, hasKeyFob: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Arcane Key',
            values: { materialTier: 'obsidian_arcane', accentColor: '#00E5FF', shaftLength: 0.31, toothCount: 3, hasKeyFob: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Vault Key',
            values: { materialTier: 'obsidian_arcane', accentColor: '#FF3B6B', shaftLength: 0.25, toothCount: 4, hasKeyFob: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'dungeon_iron_padlock', 'isometric_stone_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialTier = pick(options.materialTier, ['brass_relic', 'iron_dungeon', 'obsidian_arcane'], 'brass_relic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.22, 0.34, 0.28);
    const toothCount = clampInt(options.toothCount, 2, 4, 3);
    const hasKeyFob = options.hasKeyFob !== undefined ? Boolean(options.hasKeyFob) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ materialTier, accentColor, shaftLength, toothCount, hasKeyFob, nightMode, scale: S });

    const rarityMap = { iron_dungeon: 'rare', brass_relic: 'epic', obsidian_arcane: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[materialTier] || 'epic'
    });

    const PALETTES = {
        brass_relic: {
            primary: '#D4A24C',
            trim: '#E8C476',
            leather: '#6E4726',
            inlay: '#3A414A',
            gem: '#00E5FF',
            seal: '#C93B4B'
        },
        iron_dungeon: {
            primary: '#7A828E',
            trim: '#B8C4D0',
            leather: '#5A3A22',
            inlay: '#2E333B',
            gem: '#FF9E2C',
            seal: '#8C3B3B'
        },
        obsidian_arcane: {
            primary: '#3A414A',
            trim: '#D4A24C',
            leather: '#4B3246',
            inlay: '#232830',
            gem: '#A371F7',
            seal: '#2F6FD6'
        }
    };
    const pal = PALETTES[materialTier] || PALETTES.brass_relic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const shaftH = shaftLength * S;
    const footH = 0.036 * S;
    const neckH = 0.056 * S;
    const rBowOuter = 0.102 * S;
    const rBowInner = 0.058 * S;
    const shaftTopY = footH + shaftH;
    const neckCenterY = shaftTopY + neckH * 0.42;
    const bowCenterY = shaftTopY + neckH * 0.72 + rBowOuter * 0.88;

    const L = strictLayout({
        S,
        footH,
        shaftH,
        neckH,
        shaftTopY,
        neckCenterY,
        bowCenterY,
        rFoot: 0.036 * S,
        rShaft: 0.022 * S,
        rGrip: 0.029 * S,
        rBowOuter,
        rBowInner,
        bowDepth: 0.036 * S,
        rCore: 0.030 * S,
        rBezel: 0.026 * S,
        bitLenX: 0.106 * S,
        bitH: Math.min(shaftH * 0.48, 0.132 * S),
        bitThickZ: 0.024 * S,
        bitBaseY: footH * 0.55,
        gripBotY: footH + shaftH * 0.52,
        gripTopY: footH + shaftH * 0.86,
        toothCount,
        hasKeyFob
    });

    const matPrimary = makeMat('mat_key_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_key_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_key_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matInlay = makeMat('mat_key_inlay', 'stone_mineral', {
        color: pal.inlay,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matSealWax = makeMat('mat_key_seal_wax', 'cloth_accent', {
        color: pal.seal,
        roughness: 0.52,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const decalNeckCrest = makeCanvasDecal('mat_key_neck_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2A303A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C476';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C476';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.09, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.06, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.06, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.22);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.24 });

    const decalFobSeal = makeCanvasDecal('mat_key_fob_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy + h * 0.02, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialTier] || PALETTES.brass_relic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_primary) matByName.mat_key_primary.color.set(p.primary);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_inlay) matByName.mat_key_inlay.color.set(p.inlay);
        if (matByName.mat_key_seal_wax) matByName.mat_key_seal_wax.color.set(p.seal);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.32);
            setNightEmissive(matByName.mat_key_gem, g, 1.35);
        }
    });

    // 1. Grounded Flared Key Tip Foot (flat base at y = 0)
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.06, L.footH * 0.28],
        [L.rFoot * 0.88, L.footH * 0.62],
        [L.rShaft * 1.18, L.footH * 0.84],
        [L.rShaft * 1.05, L.footH + 0.008 * S],
        [0, L.footH + 0.008 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_tip_foot', footGeo, matTrim)));
    footGeo.dispose();

    // 2. Main Turned Key Shaft
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH * 0.72],
        [L.rShaft * 1.02, L.footH * 0.72],
        [L.rShaft * 1.02, L.gripBotY],
        [L.rShaft * 0.96, L.gripBotY + 0.01 * S],
        [L.rShaft * 0.96, L.gripTopY],
        [L.rShaft * 1.12, L.shaftTopY - 0.014 * S],
        [L.rShaft * 1.24, L.shaftTopY + 0.012 * S],
        [0, L.shaftTopY + 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_shaft', shaftGeo, matPrimary)));
    shaftGeo.dispose();

    // 3. Sculpted Leather Grip Sleeve & Brass Clamping Collars
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 0.96, L.gripBotY],
        [L.rGrip, L.gripBotY + (L.gripTopY - L.gripBotY) * 0.25],
        [L.rGrip * 0.94, L.gripBotY + (L.gripTopY - L.gripBotY) * 0.50],
        [L.rGrip, L.gripBotY + (L.gripTopY - L.gripBotY) * 0.75],
        [L.rGrip * 0.96, L.gripTopY],
        [0, L.gripTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('key_grip_sleeve', gripGeo, matLeather)));
    gripGeo.dispose();

    const collarBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY - 0.014 * S],
        [L.rGrip * 1.14, L.gripBotY - 0.012 * S],
        [L.rGrip * 1.18, L.gripBotY - 0.002 * S],
        [L.rGrip * 1.12, L.gripBotY + 0.008 * S],
        [0, L.gripBotY + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('key_grip_collar_bot', collarBotGeo, matTrim));
    collarBotGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripTopY - 0.008 * S],
        [L.rGrip * 1.14, L.gripTopY - 0.006 * S],
        [L.rGrip * 1.20, L.gripTopY + 0.004 * S],
        [L.rGrip * 1.10, L.gripTopY + 0.014 * S],
        [0, L.gripTopY + 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('key_grip_collar_top', collarTopGeo, matTrim));
    collarTopGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`key_collar_stud_${i + 1}`, studGeo, matPrimary);
        stud.position.set(Math.cos(a) * L.rGrip * 1.15, L.gripTopY + 0.003 * S, Math.sin(a) * L.rGrip * 1.15);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Bow-to-Shaft Sculpted Neck Block & Dual-Sided Engraved Medallions
    const neckBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.neckH, 0.048 * S, 0.012 * S, 2, 2.4));
    const neckBlock = markNamedPart(makeMesh('key_neck_block', neckBlockGeo, matPrimary));
    neckBlock.position.set(0, L.neckCenterY, 0);
    animGroup.add(neckBlock);
    neckBlockGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBezel, 0],
        [L.rBezel * 1.04, 0.006 * S],
        [L.rBezel * 0.90, 0.010 * S],
        [0, 0.010 * S]
    ], 16));
    for (const [tag, sgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bezel = makeMesh(`key_neck_bezel_${tag}`, bezelGeo, matTrim);
        bezel.rotation.x = sgn * Math.PI * 0.5;
        bezel.position.set(0, L.neckCenterY, sgn * 0.021 * S);
        animGroup.add(bezel);
        mountSurfaceDecal(`key_neck_emblem_${tag}`, bezel, decalNeckCrest, [L.rBezel * 1.62, L.rBezel * 1.62], {
            face,
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    bezelGeo.dispose();

    // 5. Ornate Octagonal-Diamond Bow Frame (with Central Aperture)
    const bowOuterPts = [];
    const bowInnerPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rxOut = L.rBowOuter * (i % 2 === 0 ? 1.04 : 0.96);
        const ryOut = L.rBowOuter * 1.06;
        bowOuterPts.push([Math.cos(a) * rxOut, Math.sin(a) * ryOut]);
        bowInnerPts.push([Math.cos(a) * L.rBowInner, Math.sin(a) * L.rBowInner * 1.04]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowOuterPts, L.bowDepth, 0.008 * S, {
        axis: 'z',
        cornerRadius: 0.014 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        holes: [bowInnerPts]
    }));
    const bowMesh = markNamedPart(makeMesh('key_bow_frame', bowGeo, matPrimary));
    bowMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowMesh);
    bowGeo.dispose();

    // Crown Finial & Side Volutes
    const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.3));
    const crownBase = makeMesh('key_bow_crown_base', crownBaseGeo, matTrim);
    crownBase.position.set(0, L.bowCenterY + L.rBowOuter * 1.04, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const crownOrbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.016 * S, 0.004 * S],
        [0.022 * S, 0.018 * S],
        [0.014 * S, 0.034 * S],
        [0, 0.042 * S]
    ], 14));
    const crownOrb = makeMesh('key_bow_crown_orb', crownOrbGeo, matTrim);
    crownOrb.position.set(0, L.bowCenterY + L.rBowOuter * 1.12, 0);
    animGroup.add(crownOrb);
    crownOrbGeo.dispose();

    const voluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const volute = makeMesh(`key_bow_volute_${side}`, voluteGeo, matTrim);
        volute.position.set(sgn * (L.rBowOuter * 0.98), L.bowCenterY, 0);
        animGroup.add(volute);
    }
    voluteGeo.dispose();

    // 4 Sculpted Inner Prongs Framing the Energy Core
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const pOuter = [c * (L.rBowInner + 0.012 * S), L.bowCenterY + s * (L.rBowInner + 0.012 * S), 0];
        const pInner = [c * (L.rCore + 0.014 * S), L.bowCenterY + s * (L.rCore + 0.014 * S), 0];
        makeStrutBetween(`key_bow_prong_${i + 1}`, pOuter, pInner, [0.0075 * S, 0.005 * S], matTrim, {
            embedA: 0.008 * S,
            embedB: 0.0,
            radialSeg: 8,
            parent: animGroup
        });
    }

    // 6. Articulated Energy Core Pivot (core_pivot) inside Bow Aperture
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCoreGeo.scale(0.84, 1.18, 0.62);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    const coreMesh = markNamedPart(makeMesh('key_core_crystal', coreGeo, matGem, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const coreBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.78, -0.006 * S],
        [L.rCore * 0.96, -0.004 * S],
        [L.rCore * 0.96, 0.004 * S],
        [L.rCore * 0.78, 0.006 * S],
        [L.rCore * 0.78, -0.006 * S]
    ], 12));
    const coreBand = makeMesh('key_core_equator_band', coreBandGeo, matTrim);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    // 7. Warded Key Bit Assembly (+X Side, Embedded into Shaft, Ground-Aligned)
    const bitSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bitH, L.bitThickZ, 0.006 * S, 2, 2.4));
    const bitSpine = markNamedPart(makeMesh('key_bit_spine', bitSpineGeo, matPrimary));
    bitSpine.position.set(L.rShaft + 0.008 * S, L.bitBaseY + L.bitH * 0.5, 0);
    animGroup.add(bitSpine);
    bitSpineGeo.dispose();

    const bitPlateW = L.bitLenX * 0.54;
    const bitPlateH = L.bitH * 0.82;
    const bitPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(bitPlateW, bitPlateH, L.bitThickZ * 0.78, 0.005 * S, 2, 2.3));
    const bitPlate = markNamedPart(makeMesh('key_bit_ward_plate', bitPlateGeo, matInlay));
    bitPlate.position.set(L.rShaft + 0.018 * S + bitPlateW * 0.44, L.bitBaseY + L.bitH * 0.5, 0);
    animGroup.add(bitPlate);
    bitPlateGeo.dispose();

    // Dynamic Warded Teeth (2..4 teeth driven by toothCount structure knob)
    const toothSpanY = L.bitH - 0.018 * S;
    const toothStepY = toothSpanY / Math.max(1, L.toothCount);
    const toothH = Math.min(0.022 * S, toothStepY * 0.62);
    for (let i = 0; i < L.toothCount; i++) {
        const isOuter = i === 0 || i === L.toothCount - 1;
        const tLen = L.bitLenX * (isOuter ? 0.84 : (i % 2 === 1 ? 0.66 : 0.76));
        const tY = L.bitBaseY + 0.009 * S + toothStepY * (i + 0.5);
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(tLen, toothH, L.bitThickZ * 0.92, 0.005 * S, 2, 2.4));
        const tooth = markNamedPart(makeMesh(`key_bit_tooth_${i + 1}`, tGeo, isOuter ? matTrim : matPrimary));
        tooth.position.set(L.rShaft + 0.014 * S + tLen * 0.5, tY, 0);
        animGroup.add(tooth);
        tGeo.dispose();
    }

    // Dual-Sided Bit Reinforcement Rivets (front_34 & back_34 detail)
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        for (let r = 0; r < 2; r++) {
            const ry = L.bitBaseY + L.bitH * (r === 0 ? 0.26 : 0.74);
            const riv = makeMesh(`key_bit_rivet_${sideTag}_${r + 1}`, rivetGeo, matTrim);
            riv.position.set(L.rShaft + 0.016 * S, ry, zSgn * (L.bitThickZ * 0.48));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. Optional Hanging Leather Key Fob & Wax Seal (hasKeyFob structure knob)
    if (L.hasKeyFob) {
        const ringCenterX = -(L.rBowOuter * 1.04);
        const ringCenterY = L.bowCenterY - 0.032 * S;
        const rJump = 0.018 * S;
        const jumpPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            jumpPts.push([
                ringCenterX + Math.cos(a) * rJump,
                ringCenterY + Math.sin(a) * rJump,
                0
            ]);
        }
        const jumpGeo = makeTaperedTube(jumpPts, 0.0042 * S, 16, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('key_fob_jump_ring', jumpGeo, matTrim)));
        jumpGeo.dispose();

        const strapH = 0.044 * S;
        const strapGeo = makeRoundedBox(0.016 * S, strapH, 0.010 * S, 0.004 * S, 1, 2.4);
        const strap = makeMesh('key_fob_strap', strapGeo, matLeather);
        strap.position.set(ringCenterX - 0.006 * S, ringCenterY - rJump - strapH * 0.36, 0);
        strap.rotation.z = -0.06;
        animGroup.add(strap);
        strapGeo.dispose();

        const fobW = 0.056 * S;
        const fobH = 0.078 * S;
        const fobD = 0.014 * S;
        const fobY = Math.max(0.09 * S, ringCenterY - rJump - strapH * 0.72 - fobH * 0.44);
        const fobX = ringCenterX - 0.010 * S;
        const fobGeo = bakeConvexEdgeHighlight(makeRoundedBox(fobW, fobH, fobD, 0.005 * S, 2, 2.4));
        const fobMesh = markNamedPart(makeMesh('key_fob_tag', fobGeo, matLeather));
        fobMesh.position.set(fobX, fobY, 0);
        animGroup.add(fobMesh);
        fobGeo.dispose();

        const fobRivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const fr = makeMesh(`key_fob_rivet_${tag}`, fobRivetGeo, matTrim);
            fr.position.set(fobX, fobY + fobH * 0.34, zSgn * (fobD * 0.48));
            animGroup.add(fr);
        }
        fobRivetGeo.dispose();

        const sealBackingGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.019 * S, 0.004 * S],
            [0.016 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 14);
        for (const [tag, zSgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
            const sealDisc = makeMesh(`key_fob_wax_disc_${tag}`, sealBackingGeo, matSealWax);
            sealDisc.rotation.x = zSgn * Math.PI * 0.5;
            sealDisc.position.set(fobX, fobY - fobH * 0.08, zSgn * (fobD * 0.42));
            animGroup.add(sealDisc);
            mountSurfaceDecal(`key_fob_seal_emblem_${tag}`, sealDisc, decalFobSeal, [0.028 * S, 0.028 * S], {
                face,
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: animGroup
            });
        }
        sealBackingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shaftTopY * 0.68, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
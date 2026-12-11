// Asset: giant_iron_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Stylized dungeon boss key with Gothic quatrefoil bow, warded teeth, leather grip & optional hanging rune tag.

export const meta = {
    id: 'giant_iron_key',
    name: 'Giant Iron Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'key_item', 'dungeon_unlock'],
    sceneTags: ['key', 'iron', 'dungeon', 'boss_key', 'loot', 'pickup', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_vault', 'cursed_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        bitTeethCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRuneTagAndChain: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dungeon Boss Key',
            values: { finish: 'forged_iron', accentColor: '', shaftLength: 1.0, bitTeethCount: 3, hasRuneTagAndChain: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cellar Ward Key',
            values: { finish: 'forged_iron', accentColor: '', shaftLength: 0.80, bitTeethCount: 2, hasRuneTagAndChain: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Vault Master Key',
            values: { finish: 'gilded_vault', accentColor: '', shaftLength: 1.20, bitTeethCount: 4, hasRuneTagAndChain: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Crypt Key',
            values: { finish: 'cursed_obsidian', accentColor: '#00E5FF', shaftLength: 1.05, bitTeethCount: 3, hasRuneTagAndChain: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Skeleton Key',
            values: { finish: 'gilded_vault', accentColor: '#FF9E2C', shaftLength: 1.15, bitTeethCount: 2, hasRuneTagAndChain: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'iron_dungeon_padlock', 'golden_elixir_flask', 'dungeon_stone_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface, makeSkinnedTube,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'gilded_vault', 'cursed_obsidian'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.80, 1.25, 1.0);
    const bitTeethCount = clampInt(options.bitTeethCount, 2, 4, 3);
    const hasRuneTagAndChain = options.hasRuneTagAndChain !== undefined ? Boolean(options.hasRuneTagAndChain) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bitTeethCount, hasRuneTagAndChain, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', gilded_vault: 'legendary', cursed_obsidian: 'epic' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        forged_iron: { iron: '#3E4652', steel: '#8E9BAA', brass: '#D4A24C', leather: '#5A3A22', vellum: '#D8C39E', core: '#FF9E2C' },
        gilded_vault: { iron: '#5B4938', steel: '#D8BC7A', brass: '#E6B84C', leather: '#6E2B32', vellum: '#EFE0BE', core: '#00E5FF' },
        cursed_obsidian: { iron: '#282C36', steel: '#636E82', brass: '#A98A54', leather: '#3B2838', vellum: '#BFAEA0', core: '#FF3B6B' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const coreHex = resolveHex(accentColor, pal.core);

    const footH = 0.044 * S;
    const shaftH = 0.34 * shaftLength * S;
    const shaftTopY = footH + shaftH;
    const bolsterH = 0.068 * S;
    const rBowOuter = 0.125 * S;
    const rBowInner = 0.076 * S;
    const bowCenterY = shaftTopY + bolsterH + rBowOuter * 0.84;
    const totalH = bowCenterY + rBowOuter + 0.056 * S;

    const L = strictLayout({
        S,
        shaftLength,
        bitTeethCount,
        footH,
        rFoot: 0.046 * S,
        rShaft: 0.025 * S,
        shaftH,
        shaftTopY,
        gripBotY: footH + shaftH * 0.44,
        gripTopY: footH + shaftH * 0.82,
        bitBotY: footH + 0.018 * S,
        bitTopY: footH + Math.min(shaftH * 0.38, 0.145 * S),
        bitLen: (0.112 + bitTeethCount * 0.014) * S,
        bitThick: 0.020 * S,
        bolsterH,
        bolsterW: 0.088 * S,
        bolsterD: 0.058 * S,
        rBowOuter,
        rBowInner,
        bowThick: 0.032 * S,
        bowCenterY,
        rHub: 0.046 * S,
        rCore: 0.024 * S,
        rRivet: 0.0075 * S,
        totalH
    });

    const matIron = makeMat('mat_key_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_key_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_key_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matVellum = makeMat('mat_key_vellum', 'wood_natural', {
        color: pal.vellum, roughness: 0.86, metalness: 0.0,
        microKind: 'cork', aoMode: 'warm'
    });
    const matCore = makeMat('mat_key_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_key_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#252A33';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.32, clipCircle: true, transparent: true });

    const matTagDecal = makeCanvasDecal('mat_key_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);
        ctx.fillStyle = '#3E2718';
        ctx.font = `bold ${Math.round(w * 0.18)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT', w * 0.5, h * 0.34, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.28)}px Georgia, serif`;
        ctx.fillText('IX', w * 0.5, h * 0.64, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_key_steel) matByName.mat_key_steel.color.set(p.steel);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_vellum) matByName.mat_key_vellum.color.set(p.vellum);
        if (matByName.mat_key_core) {
            matByName.mat_key_core.color.set(g);
            setDayEmissive(matByName.mat_key_core, g, 0.28);
            setNightEmissive(matByName.mat_key_core, g, 1.45);
        }
    });

    // 1. Forged Tip Foot & Base Collar (solid flat y = 0 stance)
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.34], [L.rFoot * 0.86, L.footH * 0.55],
        [L.rShaft * 1.38, L.footH * 0.72], [L.rShaft * 1.15, L.footH], [0, L.footH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('key_tip_foot', footGeo, matIron)));
    footGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH * 0.42], [L.rFoot * 0.94, L.footH * 0.42], [L.rFoot * 0.98, L.footH * 0.60],
        [L.rFoot * 0.84, L.footH * 0.76], [0, L.footH * 0.76]
    ], 12));
    animGroup.add(makeMesh('key_base_collar', baseCollarGeo, matBrass));
    baseCollarGeo.dispose();

    // 2. Main Fluted Forged Shaft & Turned Collars
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rShaft * 1.05, L.footH - 0.008 * S],
        [L.rShaft * 0.96, L.bitTopY],
        [L.rShaft * 1.24, L.bitTopY + 0.014 * S],
        [L.rShaft * 1.24, L.bitTopY + 0.030 * S],
        [L.rShaft * 0.92, L.gripBotY],
        [L.rShaft * 0.92, L.gripTopY],
        [L.rShaft * 1.18, L.shaftTopY - 0.020 * S],
        [L.rShaft * 1.32, L.shaftTopY + 0.012 * S],
        [0, L.shaftTopY + 0.012 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('key_main_shaft', shaftGeo, matIron)));
    shaftGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bitTopY + 0.008 * S], [L.rShaft * 1.36, L.bitTopY + 0.012 * S],
        [L.rShaft * 1.36, L.bitTopY + 0.034 * S], [0, L.bitTopY + 0.038 * S]
    ], 12));
    animGroup.add(makeMesh('key_shaft_mid_band', midBandGeo, matBrass));
    midBandGeo.dispose();

    // 3. Leather Grip Wrap & Brass Keeper Rings
    const gripCoreGeo = makeLatheProfile([
        [0, L.gripBotY], [L.rShaft * 1.06, L.gripBotY],
        [L.rShaft * 1.12, (L.gripBotY + L.gripTopY) * 0.5],
        [L.rShaft * 1.06, L.gripTopY], [0, L.gripTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('key_leather_grip', gripCoreGeo, matLeather)));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rShaft * (1.06 + 0.06 * Math.sin(t * Math.PI)),
        L.gripBotY + 0.008 * S,
        L.gripTopY - 0.008 * S,
        { turns: 4.5, samples: 34, thickness: 0.0055 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('key_grip_spiral_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    for (const [tag, yRing] of [['bot', L.gripBotY], ['top', L.gripTopY]]) {
        const keeperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yRing - 0.008 * S], [L.rShaft * 1.28, yRing - 0.006 * S],
            [L.rShaft * 1.28, yRing + 0.008 * S], [0, yRing + 0.010 * S]
        ], 12));
        animGroup.add(makeMesh(`key_grip_keeper_${tag}`, keeperGeo, matBrass));
        keeperGeo.dispose();
    }

    // 4. Warded Key Bit & Teeth (+X) + Counterweight Lug (-X)
    const bitH = L.bitTopY - L.bitBotY;
    const bitSpinePts = [
        [L.rShaft * 0.55, L.bitBotY],
        [L.rShaft + L.bitLen * 0.96, L.bitBotY],
        [L.rShaft + L.bitLen, L.bitBotY + bitH * 0.14],
        [L.rShaft + L.bitLen, L.bitTopY - bitH * 0.14],
        [L.rShaft + L.bitLen * 0.92, L.bitTopY],
        [L.rShaft * 0.55, L.bitTopY]
    ];
    const bitSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitSpinePts, L.bitThick, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    animGroup.add(markNamedPart(makeMesh('key_bit_blade', bitSpineGeo, matIron)));
    bitSpineGeo.dispose();

    const bitBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bitLen * 0.92, 0.018 * S, L.bitThick + 0.008 * S, 0.004 * S, 2, 2.3));
    const bitBridgeTop = makeMesh('key_bit_rail_top', bitBridgeGeo, matSteel);
    bitBridgeTop.position.set(L.rShaft + L.bitLen * 0.46, L.bitTopY - 0.008 * S, 0);
    animGroup.add(bitBridgeTop);
    const bitBridgeBot = makeMesh('key_bit_rail_bot', bitBridgeGeo, matSteel);
    bitBridgeBot.position.set(L.rShaft + L.bitLen * 0.46, L.bitBotY + 0.008 * S, 0);
    animGroup.add(bitBridgeBot);
    bitBridgeGeo.dispose();

    const toothStepX = (L.bitLen * 0.80) / bitTeethCount;
    for (let i = 0; i < bitTeethCount; i++) {
        const tx = L.rShaft + 0.016 * S + (i + 0.5) * toothStepX;
        const toothW = toothStepX * 0.56;
        const toothH = bitH * (i % 2 === 0 ? 0.52 : 0.36);
        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(toothW, toothH, L.bitThick + 0.010 * S, 0.0035 * S, 2, 2.3));
        const tooth = makeMesh(`key_bit_tooth_${i + 1}`, toothGeo, matSteel);
        tooth.position.set(tx, L.bitBotY + bitH * 0.50, 0);
        animGroup.add(tooth);
        toothGeo.dispose();
    }

    const wardCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, bitH * 0.88, L.bitThick + 0.012 * S, 0.004 * S, 2, 2.2));
    const wardCross = makeMesh('key_bit_end_ward', wardCrossGeo, matBrass);
    wardCross.position.set(L.rShaft + L.bitLen * 0.94, L.bitBotY + bitH * 0.50, 0);
    animGroup.add(wardCross);
    wardCrossGeo.dispose();

    const lugPts = [
        [-L.rShaft * 0.55, L.bitBotY + bitH * 0.20],
        [-L.rShaft - 0.030 * S, L.bitBotY + bitH * 0.32],
        [-L.rShaft - 0.030 * S, L.bitBotY + bitH * 0.68],
        [-L.rShaft * 0.55, L.bitBotY + bitH * 0.80]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, L.bitThick * 0.95, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    animGroup.add(makeMesh('key_counterweight_lug', lugGeo, matSteel));
    lugGeo.dispose();

    // 5. Neck Bolster & Front/Back Vault Crest Medallions
    const bolsterY = L.shaftTopY + L.bolsterH * 0.50;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.012 * S, 2, 2.35));
    const bolsterMesh = markNamedPart(makeMesh('key_neck_bolster', bolsterGeo, matIron));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bossPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW * 0.78, L.bolsterH * 0.78, 0.014 * S, 0.004 * S, 2, 2.2));
    for (const [tag, sgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const boss = makeMesh(`key_bolster_plate_${tag}`, bossPlateGeo, matBrass);
        boss.position.set(0, bolsterY, sgn * (L.bolsterD * 0.5 + 0.003 * S));
        animGroup.add(boss);
        mountSurfaceDecal(`key_crest_decal_${tag}`, boss, matCrestDecal, [L.bolsterH * 0.64, L.bolsterH * 0.64], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    bossPlateGeo.dispose();

    // 6. Ornate Gothic Quatrefoil Bow Frame
    const bowOuterPts = [];
    const bowHolePts = [];
    const segs = 28;
    for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const lobe = 1.0 + 0.14 * Math.cos(4 * a);
        const rO = L.rBowOuter * lobe;
        const rI = L.rBowInner * (1.0 + 0.08 * Math.cos(4 * a));
        bowOuterPts.push([Math.cos(a) * rO, L.bowCenterY + Math.sin(a) * rO]);
        bowHolePts.push([Math.cos(a) * rI, L.bowCenterY + Math.sin(a) * rI]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowOuterPts, L.bowThick, 0.006 * S, {
        axis: 'z', bevelSegments: 2, holes: [bowHolePts]
    }));
    animGroup.add(markNamedPart(makeMesh('key_gothic_bow', bowGeo, matIron)));
    bowGeo.dispose();

    const bowRimPts = [];
    for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const lobe = 1.0 + 0.14 * Math.cos(4 * a);
        const rMid = (L.rBowOuter * lobe + L.rBowInner * (1.0 + 0.08 * Math.cos(4 * a))) * 0.5;
        bowRimPts.push([Math.cos(a) * rMid, L.bowCenterY + Math.sin(a) * rMid, 0]);
    }
    const bowInlayGeo = makeTaperedTube(bowRimPts, 0.0065 * S, 24, 6, { closed: true });
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const inlay = makeMesh(`key_bow_brass_inlay_${tag}`, bowInlayGeo, matBrass);
        inlay.position.set(0, 0, sgn * (L.bowThick * 0.5 + 0.002 * S));
        animGroup.add(inlay);
    }
    bowInlayGeo.dispose();

    // 4 Structural Bow Spokes connecting outer rim to central hub
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const pA = [Math.cos(a) * L.rHub * 0.85, L.bowCenterY + Math.sin(a) * L.rHub * 0.85, 0];
        const pB = [Math.cos(a) * L.rBowInner * 1.12, L.bowCenterY + Math.sin(a) * L.rBowInner * 1.12, 0];
        animGroup.add(makeStrutBetween(`key_bow_spoke_${i + 1}`, pA, pB, [0.011 * S, 0.014 * S], matSteel, { embed: 0.010 * S, radialSeg: 8 }));
    }

    // Crown Finial Spire (+Y) & Twin Side Volute Bosses (±X)
    const finialBaseY = L.bowCenterY + L.rBowOuter * 1.08;
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, finialBaseY], [0.026 * S, finialBaseY], [0.020 * S, finialBaseY + 0.016 * S],
        [0.028 * S, finialBaseY + 0.032 * S], [0.012 * S, finialBaseY + 0.056 * S], [0, finialBaseY + 0.064 * S]
    ], 10));
    animGroup.add(markNamedPart(makeMesh('key_crown_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    const sideBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.014 * S, 0.028 * S], [0, 0.032 * S]
    ], 10));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const sBoss = makeMesh(`key_bow_side_boss_${tag}`, sideBossGeo, matBrass);
        sBoss.position.set(sgn * (L.rBowOuter * 1.10), L.bowCenterY, 0);
        sBoss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(sBoss);
    }
    sideBossGeo.dispose();

    // 7. Central Medallion Hub & core_pivot Energy Crystal
    const hubBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHub * 0.58, -L.bowThick * 0.62], [L.rHub, -L.bowThick * 0.58],
        [L.rHub * 1.06, 0], [L.rHub, L.bowThick * 0.58],
        [L.rHub * 0.58, L.bowThick * 0.62], [L.rHub * 0.58, -L.bowThick * 0.62]
    ], 12));
    const hubBezel = markNamedPart(makeMesh('key_bow_hub_bezel', hubBezelGeo, matBrass));
    hubBezel.position.set(0, L.bowCenterY, 0);
    hubBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(hubBezel);
    hubBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const coreMesh = markNamedPart(makeMesh('key_rune_core_gem', coreGeo, matCore, false));
    coreMesh.scale.set(1.0, 1.18, 0.95);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Chunky Forged Rivets on Bit Blade & Neck Bolster (Front & Back)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sgnZ of [1, -1]) {
        for (let i = 0; i < 2; i++) {
            const rBit = makeMesh(`key_bit_rivet_${sgnZ > 0 ? 'f' : 'b'}_${i + 1}`, rivetGeo, matBrass);
            rBit.position.set(L.rShaft + L.bitLen * (0.26 + i * 0.44), L.bitTopY - 0.008 * S, sgnZ * (L.bitThick * 0.5 + 0.005 * S));
            animGroup.add(rBit);
        }
        for (const sgnX of [1, -1]) {
            const rCol = makeMesh(`key_bolster_rivet_${sgnZ > 0 ? 'f' : 'b'}_${sgnX > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            rCol.position.set(sgnX * L.bolsterW * 0.36, bolsterY + L.bolsterH * 0.32, sgnZ * (L.bolsterD * 0.5 + 0.002 * S));
            animGroup.add(rCol);
        }
    }
    rivetGeo.dispose();

    // 8. Optional Asymmetric Hanging Rune Tag, Iron Chain & Skinned Tassel (-X side)
    if (hasRuneTagAndChain) {
        const anchorX = -(L.rBowOuter * 0.88);
        const anchorY = L.bowCenterY - L.rBowOuter * 0.62;

        const ringPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            ringPts.push([anchorX - 0.012 * S + Math.cos(a) * 0.022 * S, anchorY - 0.010 * S + Math.sin(a) * 0.022 * S, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.005 * S, 14, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('key_chain_split_ring', ringGeo, matBrass)));
        ringGeo.dispose();

        const linkPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            linkPts.push([0, Math.sin(a) * 0.022 * S, Math.cos(a) * 0.012 * S]);
        }
        const linkGeo = makeTaperedTube(linkPts, 0.0045 * S, 12, 6, { closed: true });
        const link1 = makeMesh('key_chain_link_1', linkGeo, matSteel);
        link1.position.set(anchorX - 0.016 * S, anchorY - 0.044 * S, 0);
        animGroup.add(link1);
        linkGeo.dispose();

        const tagW = 0.064 * S;
        const tagH = 0.088 * S;
        const tagD = 0.012 * S;
        const tagCenterY = anchorY - 0.106 * S;
        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 2, 2.3));
        const tagMesh = markNamedPart(makeMesh('key_vault_rune_tag', tagGeo, matVellum));
        tagMesh.position.set(anchorX - 0.016 * S, tagCenterY, 0);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.004 * S, -tagD * 0.65], [0.012 * S, -tagD * 0.65],
            [0.012 * S, tagD * 0.65], [0.004 * S, tagD * 0.65], [0.004 * S, -tagD * 0.65]
        ], 10));
        const grommet = makeMesh('key_tag_grommet', grommetGeo, matBrass);
        grommet.position.set(anchorX - 0.016 * S, tagCenterY + tagH * 0.36, 0);
        grommet.rotation.x = Math.PI * 0.5;
        animGroup.add(grommet);
        grommetGeo.dispose();

        mountSurfaceDecal('key_tag_decal_front', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.80], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('key_tag_decal_back', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.80], {
            face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [anchorX - 0.016 * S, tagCenterY - tagH * 0.46, 0], {
            role: 'tassel_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const tasselLen = Math.min(0.11 * S, Math.max(0.065 * S, (tagCenterY - tagH * 0.46) - 0.06 * S));
        makeSkinnedTube('key_tag_tassel', [
            [0, 0, 0],
            [-0.004 * S, -tasselLen * 0.36, 0.004 * S],
            [-0.008 * S, -tasselLen * 0.72, -0.003 * S],
            [-0.012 * S, -tasselLen, 0.002 * S]
        ], [0.008 * S, 0.011 * S, 0.013 * S, 0.005 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 1.5, tubularSeg: 10, radialSeg: 6
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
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
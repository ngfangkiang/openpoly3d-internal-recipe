// Asset: frostbite_battleaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'frostbite_battleaxe',
    name: 'Frostbite Battleaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'battleaxe', 'axe', 'frost', 'ice', 'nordic', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.56, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'double_bit', options: ['double_bit', 'bearded_pick', 'glacial_cleaver'] },
        hasFrostTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Sovereign Axe',
            values: { rarity: 'legendary', accentColor: '', bladeSpan: 0.46, headStyle: 'double_bit', hasFrostTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Rime Raider Pickaxe',
            values: { rarity: 'rare', accentColor: '', bladeSpan: 0.36, headStyle: 'bearded_pick', hasFrostTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Permafrost Titan Greataxe',
            values: { rarity: 'legendary', accentColor: '', bladeSpan: 0.56, headStyle: 'double_bit', hasFrostTassel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aurora Runefrost Axe',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeSpan: 0.48, headStyle: 'double_bit', hasFrostTassel: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Winterborn Cleaver Poll',
            values: { rarity: 'epic', accentColor: '#7CE8FF', bladeSpan: 0.52, headStyle: 'glacial_cleaver', hasFrostTassel: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['frost_rune_kite_shield', 'nordic_frost_warrior', 'glacial_warhammer', 'icebound_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeDiamondBlade, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeSpan = clamp(options.bladeSpan, 0.36, 0.56, 0.46);
    const headStyle = pick(options.headStyle, ['double_bit', 'bearded_pick', 'glacial_cleaver'], 'double_bit');
    const hasFrostTassel = options.hasFrostTassel !== undefined ? Boolean(options.hasFrostTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeSpan, headStyle, hasFrostTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2D4E4', trim: '#8B9CB0', core: '#2E3744', wood: '#6F5440', grip: '#453328', tassel: '#386FA4', ice: '#A6E6FF', glow: '#38C8FF' },
        epic: { blade: '#B6CCE0', trim: '#7E8EC2', core: '#242B3A', wood: '#5A4842', grip: '#352A38', tassel: '#5C5EA8', ice: '#90E0FF', glow: '#5CE1FF' },
        legendary: { blade: '#D6E6F2', trim: '#C9A86A', core: '#26303D', wood: '#684B36', grip: '#4B3224', tassel: '#2C6CA6', ice: '#B8F0FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rShaftBase: 0.024 * S,
        rShaftTop: 0.032 * S,
        headY: 0.55 * S,
        cheekThickX: 0.088 * S,
        cheekH: 0.205 * S,
        cheekD: 0.132 * S,
        bladeReachZ: bladeSpan * 0.5 * S,
        bladeThickX: 0.056 * S,
        coreY: 0.55 * S + 0.155 * S,
        finialTipY: 0.55 * S + 0.285 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIce = makeMat('mat_axe_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ice) {
            matByName.mat_axe_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_axe_ice, g, 0.10);
            setNightEmissive(matByName.mat_axe_ice, g, 0.42);
        }
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.38);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    // Layer 4: Ergonomic wrapped lower grip strictly anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1: Sculpted frost-ash haft + lower bolster + upper offhand wrap + langets
    const shaftY0 = gripRes.topY - 0.025 * S;
    const shaftY1 = L.headY + 0.105 * S;
    const shaftH = shaftY1 - shaftY0;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 0.96, 0],
        [L.rShaftBase * 1.05, shaftH * 0.12],
        [L.rShaftBase * 0.98, shaftH * 0.38],
        [L.rShaftTop * 0.92, shaftH * 0.72],
        [L.rShaftTop * 1.08, shaftH * 0.92],
        [L.rShaftTop * 0.96, shaftH],
        [0, shaftH]
    ], 12, [0.92, 1.0, 1.14]);
    const shaftMesh = markNamedPart(makeMesh('weapon_haft_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftY0, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.018 * S], [0.044 * S, -0.018 * S],
        [0.056 * S, 0.008 * S], [0.036 * S, 0.024 * S],
        [-0.036 * S, 0.024 * S], [-0.056 * S, 0.008 * S]
    ], 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('weapon_lower_bolster', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, gripRes.topY + 0.016 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaftBase * 1.14, 0.19 * S, 0.32 * S, {
        turns: 4.5, samples: 44, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('weapon_offhand_wrap', offhandWrapGeo, matGrip));
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.08, 0],
        [L.rShaftTop * 1.34, 0.026 * S],
        [L.rShaftTop * 1.24, 0.056 * S],
        [L.rShaftTop * 1.46, 0.082 * S],
        [0, 0.082 * S]
    ], 12, [1.0, 1.0, 1.22]);
    const neckCollar = markNamedPart(makeMesh('weapon_neck_collar', neckCollarGeo, matTrim));
    neckCollar.position.set(0, L.headY - 0.165 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.18 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`weapon_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaftTop * 0.94), L.headY - 0.16 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // Layer 2 & 3: Axe head assembly
    const headGroup = markNamedPart(makeGroup('weapon_axe_head'));
    headGroup.position.set(0, L.headY, 0);
    animGroup.add(headGroup);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThickX, L.cheekH, L.cheekD, 0.016 * S, 2, 2.45));
    const cheekMesh = markNamedPart(makeMesh('axe_cheek_core', cheekGeo, matCore));
    headGroup.add(cheekMesh);
    cheekGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThickX + 0.016 * S, 0.036 * S, L.cheekD + 0.018 * S, 0.010 * S, 2, 2.45));
    for (const [idx, cy] of [L.cheekH * 0.48, -L.cheekH * 0.48].entries()) {
        const band = makeMesh(`axe_collar_${idx === 0 ? 'top' : 'bot'}`, collarBandGeo, matTrim);
        band.position.set(0, cy, 0);
        headGroup.add(band);
    }
    collarBandGeo.dispose();

    // Circular frost-rune medallions on both +X and -X cheeks
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [0.050 * S, 0],
        [0.052 * S, 0.010 * S],
        [0.044 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const runeDecalMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const rOuter = w * 0.33;
            const rInner = w * 0.14;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * rOuter, h * 0.5 + Math.sin(ang) * rOuter);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * rInner, h * 0.5 + Math.sin(ang) * rInner);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang + 0.35) * (rOuter * 0.72), h * 0.5 + Math.sin(ang + 0.35) * (rOuter * 0.72));
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * rInner, h * 0.5 + Math.sin(ang) * rInner);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang - 0.35) * (rOuter * 0.72), h * 0.5 + Math.sin(ang - 0.35) * (rOuter * 0.72));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.ice;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    for (const sx of [-1, 1]) {
        const med = makeMesh(`axe_medallion_${sx > 0 ? 'l' : 'r'}`, medallionGeo, matTrim);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        med.position.set(sx * (L.cheekThickX * 0.5 - 0.004 * S), 0, 0);
        headGroup.add(med);
        mountSurfaceDecal(`axe_rune_decal_${sx > 0 ? 'l' : 'r'}`, med, runeDecalMat, [0.078 * S, 0.078 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: headGroup
        });
    }
    medallionGeo.dispose();

    // Rivets on head collars and langets
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rTop = makeMesh(`axe_rivet_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            rTop.position.set(sx * (L.cheekThickX * 0.5 + 0.008 * S), L.cheekH * 0.48, sz * (L.cheekD * 0.34));
            headGroup.add(rTop);
            const rBot = makeMesh(`axe_rivet_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            rBot.position.set(sx * (L.cheekThickX * 0.5 + 0.008 * S), -L.cheekH * 0.48, sz * (L.cheekD * 0.34));
            headGroup.add(rBot);
        }
    }
    rivetGeo.dispose();

    // Primary +Z Frostbite Crescent Blade (chunky vinyl_chibi proportions)
    const reachF = headStyle === 'glacial_cleaver' ? L.bladeReachZ * 1.14 : L.bladeReachZ;
    const beardDrop = headStyle === 'glacial_cleaver' ? -0.225 * S : -0.188 * S;
    const frontBladePts = [
        [0.032 * S, 0.078 * S],
        [reachF * 0.46, 0.112 * S],
        [reachF * 0.86, 0.178 * S],
        [reachF * 1.00, 0.125 * S],
        [reachF * 1.05, 0.000 * S],
        [reachF * 0.98, -0.118 * S],
        [reachF * 0.80, beardDrop],
        [reachF * 0.44, beardDrop * 0.72],
        [0.032 * S, -0.082 * S]
    ];
    const frontBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBladePts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const frontBlade = markNamedPart(makeMesh('axe_blade_front', frontBladeGeo, matBlade));
    headGroup.add(frontBlade);
    frontBladeGeo.dispose();

    // Recessed frost-steel cheek fullers on +X/-X faces of primary blade (proud of blade face, zero Z-fighting)
    for (const sx of [-1, 1]) {
        const fullerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.016 * S, 0.128 * S, reachF * 0.36, 0.014 * S, 0.006 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const fuller = makeMesh(`axe_blade_front_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.007 * S), -0.006 * S, reachF * 0.52);
        headGroup.add(fuller);
        fullerGeo.dispose();
    }

    // Translucent glacial ice shards embedded along front blade shoulders
    const iceShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.115 * S, 5)));
    const frontIceTop = makeMesh('axe_blade_front_ice_top', iceShardGeo, matIce);
    frontIceTop.position.set(0, 0.132 * S, reachF * 0.64);
    frontIceTop.rotation.x = 0.68;
    headGroup.add(frontIceTop);

    const frontIceBot = makeMesh('axe_blade_front_ice_bot', iceShardGeo, matIce);
    frontIceBot.position.set(0, beardDrop * 0.76, reachF * 0.54);
    frontIceBot.rotation.x = Math.PI - 0.62;
    frontIceBot.scale.set(0.86, 0.82, 0.86);
    headGroup.add(frontIceBot);

    // Rear -Z Head Assembly (driven by headStyle structure knob)
    if (headStyle === 'double_bit') {
        const reachB = L.bladeReachZ * 0.94;
        const backBladePts = [
            [0.032 * S, 0.074 * S],
            [reachB * 0.45, 0.105 * S],
            [reachB * 0.85, 0.165 * S],
            [reachB * 1.00, 0.110 * S],
            [reachB * 1.04, 0.000 * S],
            [reachB * 0.96, -0.108 * S],
            [reachB * 0.78, -0.170 * S],
            [reachB * 0.42, -0.115 * S],
            [0.032 * S, -0.076 * S]
        ];
        const backBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backBladePts, L.bladeThickX * 0.96, 0.012 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.16);
        const backBlade = markNamedPart(makeMesh('axe_blade_back', backBladeGeo, matBlade));
        backBlade.rotation.y = Math.PI;
        headGroup.add(backBlade);
        backBladeGeo.dispose();

        for (const sx of [-1, 1]) {
            const bFullerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
                0.016 * S, 0.118 * S, reachB * 0.34, 0.014 * S, 0.006 * S, 0.004 * S,
                { upAxis: sx > 0 ? '+x' : '-x' }
            ), 0.12);
            const bFuller = makeMesh(`axe_blade_back_fuller_${sx > 0 ? 'l' : 'r'}`, bFullerGeo, matCore);
            bFuller.position.set(sx * (L.bladeThickX * 0.48 + 0.007 * S), -0.004 * S, -reachB * 0.50);
            headGroup.add(bFuller);
            bFullerGeo.dispose();
        }

        const backIceTop = makeMesh('axe_blade_back_ice_top', iceShardGeo, matIce);
        backIceTop.position.set(0, 0.122 * S, -reachB * 0.60);
        backIceTop.rotation.x = -0.68;
        backIceTop.scale.set(0.90, 0.88, 0.90);
        headGroup.add(backIceTop);
    } else if (headStyle === 'bearded_pick') {
        const pickCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.056 * S, 0.012 * S, 2, 2.45));
        const pickCollar = makeMesh('axe_rear_pick_collar', pickCollarGeo, matTrim);
        pickCollar.position.set(0, 0.012 * S, -(L.cheekD * 0.5 + 0.016 * S));
        headGroup.add(pickCollar);
        pickCollarGeo.dispose();

        const pickPts = [
            [0.032 * S, 0.044 * S],
            [L.bladeReachZ * 0.52, 0.036 * S],
            [L.bladeReachZ * 0.96, -0.022 * S],
            [L.bladeReachZ * 0.72, -0.052 * S],
            [0.032 * S, -0.038 * S]
        ];
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, 0.044 * S, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const pickMesh = markNamedPart(makeMesh('axe_rear_pick_blade', pickGeo, matBlade));
        pickMesh.rotation.y = Math.PI;
        pickMesh.position.set(0, 0.012 * S, 0);
        headGroup.add(pickMesh);
        pickGeo.dispose();

        const pickIce = makeMesh('axe_rear_pick_ice', iceShardGeo, matIce);
        pickIce.position.set(0, 0.058 * S, -L.bladeReachZ * 0.44);
        pickIce.rotation.x = -0.95;
        pickIce.scale.set(0.82, 0.78, 0.82);
        headGroup.add(pickIce);
    } else {
        // glacial_cleaver: heavy frost-hammer poll + reinforced studs + extra beard flange
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.125 * S, 0.108 * S, 0.016 * S, 2, 2.45));
        const pollMesh = markNamedPart(makeMesh('axe_rear_hammer_poll', pollGeo, matCore));
        pollMesh.position.set(0, 0.004 * S, -(L.cheekD * 0.5 + 0.040 * S));
        headGroup.add(pollMesh);
        pollGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.034 * S, 4)));
        for (const sy of [-0.034 * S, 0.034 * S]) {
            for (const sx of [-0.024 * S, 0.024 * S]) {
                const stud = makeMesh(`axe_poll_stud_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, studGeo, matTrim);
                stud.rotation.x = -Math.PI * 0.5;
                stud.position.set(sx, sy + 0.004 * S, -(L.cheekD * 0.5 + 0.098 * S));
                headGroup.add(stud);
            }
        }
        studGeo.dispose();

        const beardHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.064 * S, 0.010 * S, 2, 2.4));
        const beardHook = makeMesh('axe_front_beard_brace', beardHookGeo, matTrim);
        beardHook.position.set(0, -0.125 * S, reachF * 0.28);
        headGroup.add(beardHook);
        beardHookGeo.dispose();
    }

    // Crown Cradle Prongs + Top Glacial Spear Finial
    const hornPts = [
        [0.018 * S, 0.0],
        [0.068 * S, 0.024 * S],
        [0.074 * S, 0.095 * S],
        [0.044 * S, 0.145 * S],
        [0.026 * S, 0.112 * S],
        [0.040 * S, 0.056 * S],
        [0.010 * S, 0.024 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.032 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const hornF = makeMesh('axe_crown_horn_f', hornGeo, matTrim);
    hornF.position.set(0, L.cheekH * 0.48, 0);
    headGroup.add(hornF);

    const hornB = makeMesh('axe_crown_horn_b', hornGeo, matTrim);
    hornB.position.set(0, L.cheekH * 0.48, 0);
    hornB.rotation.y = Math.PI;
    headGroup.add(hornB);
    hornGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.115 * S, 0.036 * S, 0.048 * S, 0.032 * S, 0.45), 0.15);
    const finialTop = markNamedPart(makeMesh('axe_crown_finial', finialGeo, matBlade));
    finialTop.position.set(0, L.cheekH * 0.48 + 0.092 * S, 0);
    headGroup.add(finialTop);
    finialGeo.dispose();

    // Asymmetric hero glacial crystal cluster on +X/+Z upper shoulder
    const asymIce1 = makeMesh('axe_asymmetric_ice_1', iceShardGeo, matIce);
    asymIce1.position.set(0.046 * S, L.cheekH * 0.42, 0.054 * S);
    asymIce1.rotation.set(0.42, 0.25, -0.58);
    asymIce1.scale.set(0.95, 0.92, 0.95);
    headGroup.add(asymIce1);

    const asymIce2 = makeMesh('axe_asymmetric_ice_2', iceShardGeo, matIce);
    asymIce2.position.set(0.054 * S, L.cheekH * 0.30, 0.072 * S);
    asymIce2.rotation.set(0.75, 0.15, -0.82);
    asymIce2.scale.set(0.70, 0.65, 0.70);
    headGroup.add(asymIce2);
    iceShardGeo.dispose();

    // Layer 5: Floating Glacial Heart Core under core_pivot (visible from all 4 views)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.14);
    const coreGem = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(0.85, 1.25, 0.85);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.046 * S, 0.006 * S, 6, 16);
    const coreRing = makeMesh('weapon_core_ring', coreRingGeo, matIce, false);
    coreRing.rotation.x = Math.PI * 0.36;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // Optional Skinned Frost Pommel Tassel (structure knob)
    if (hasFrostTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.012 * S],
            [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, 0.255 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.finialTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_weapon_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
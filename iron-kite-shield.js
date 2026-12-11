// Asset: iron_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// 5-layer forged iron kite shield with recessed heraldry field, umbo core_pivot, and full -Z grip/strap anatomy.

export const meta = {
    id: 'iron_kite_shield',
    name: 'Iron Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heraldry_customizable', 'energy_core'],
    sceneTags: ['shield', 'kite_shield', 'iron', 'medieval', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasReinforcedTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Kite Shield', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.56, hasReinforcedTrim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Heater Shield', values: { rarity: 'common', accentColor: '', shieldHeight: 0.78, shieldWidth: 0.48, hasReinforcedTrim: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tower Kite Aegis', values: { rarity: 'epic', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.66, hasReinforcedTrim: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runebound Nightguard', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.98, shieldWidth: 0.58, hasReinforcedTrim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Cavalry Kite', values: { rarity: 'common', accentColor: '#FF9E2C', shieldHeight: 0.86, shieldWidth: 0.64, hasReinforcedTrim: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_arming_sword', 'iron_great_helm', 'paladin_tower_shield', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.78, 1.12, 0.94);
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.68, 0.56);
    const hasReinforcedTrim = options.hasReinforcedTrim !== undefined ? Boolean(options.hasReinforcedTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasReinforcedTrim, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4B535E', field: '#364352', trim: '#98A4B3', wood: '#7D5432', leather: '#52341E', heraldry: '#D6DDE6', glow: '#FF9E2C' },
        rare: { iron: '#434C58', field: '#254D8F', trim: '#D4A24C', wood: '#8C5F38', leather: '#5A3A22', heraldry: '#F4E5C2', glow: '#F2A93B' },
        epic: { iron: '#353C48', field: '#8B2635', trim: '#E0B25A', wood: '#6E4726', leather: '#462A19', heraldry: '#FFF1D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hS = shieldHeight * S;
    const wS = shieldWidth * S;
    const bodyThickZ = 0.036 * S;
    const zBodyBack = 0.056 * S;
    const zBodyCenter = zBodyBack + bodyThickZ * 0.5;
    const zBodyFront = zBodyBack + bodyThickZ;

    const L = strictLayout({
        S,
        shieldH: hS,
        shieldW: wS,
        halfW: wS * 0.5,
        yTop: hS * 0.42,
        yShoulder: hS * 0.25,
        yMid: -hS * 0.04,
        yLower: -hS * 0.34,
        yBot: -hS * 0.58,
        bodyThickZ,
        rimThickZ: bodyThickZ + 0.016 * S,
        zBodyBack,
        zBodyCenter,
        zBodyFront,
        zRimCenter: zBodyCenter + 0.008 * S,
        yBoss: hS * 0.13,
        rBoss: Math.min(wS * 0.17, 0.102 * S),
        zBossBase: zBodyFront + 0.006 * S,
        zBossCore: zBodyFront + 0.062 * S,
        zBossTip: zBodyFront + 0.092 * S,
        gripLen: 0.20 * S,
        rGrip: 0.021 * S,
        rRivet: 0.0125 * S,
        rGem: 0.034 * S,
        hasReinforcedTrim
    });

    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matField = makeMat('mat_shield_field', 'primary_surface', {
        color: pal.field, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.30);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const buildKiteContour = (scaleW, scaleH, yShift = 0) => {
        const hw = L.halfW * scaleW;
        const yt = L.yTop * scaleH + yShift;
        const ys = L.yShoulder * scaleH + yShift;
        const ym = L.yMid * scaleH + yShift;
        const yl = L.yLower * scaleH + yShift;
        const yb = L.yBot * scaleH + yShift;
        return [
            [0, yt],
            [hw * 0.56, yt - 0.025 * L.shieldH * scaleH],
            [hw * 0.96, ys + 0.055 * L.shieldH * scaleH],
            [hw, ys],
            [hw * 0.92, ym],
            [hw * 0.62, yl],
            [hw * 0.24, yb + 0.095 * L.shieldH * scaleH],
            [0, yb],
            [-hw * 0.24, yb + 0.095 * L.shieldH * scaleH],
            [-hw * 0.62, yl],
            [-hw * 0.92, ym],
            [-hw, ys],
            [-hw * 0.96, ys + 0.055 * L.shieldH * scaleH],
            [-hw * 0.56, yt - 0.025 * L.shieldH * scaleH]
        ];
    };

    const bodyPts = buildKiteContour(1.0, 1.0);
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyThickZ, 0.009 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    }), 0.12);
    const bodyMesh = markNamedPart(makeMesh('shield_body_plate', bodyGeo, matField));
    bodyMesh.position.set(0, 0, L.zBodyCenter);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const rimOuterPts = buildKiteContour(1.045, 1.03);
    const rimHolePts = buildKiteContour(0.84, 0.86, 0.008 * L.shieldH);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimThickZ, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [rimHolePts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matIron));
    rimMesh.position.set(0, 0, L.zRimCenter);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    rivetGeo.scale(1, 1, 0.58);
    const rimRivetPts = buildKiteContour(0.955, 0.952, 0.004 * L.shieldH);
    const zRimFrontFace = L.zRimCenter + L.rimThickZ * 0.5 + 0.005 * S;
    for (let i = 0; i < rimRivetPts.length; i++) {
        const [rx, ry] = rimRivetPts[i];
        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(rx, ry, zRimFrontFace);
        animGroup.add(riv);
    }

    const bossFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.16, 0],
        [L.rBoss * 1.16, 0.014 * S],
        [L.rBoss * 0.92, 0.022 * S],
        [L.rBoss * 0.72, 0.044 * S],
        [L.rBoss * 0.36, 0.060 * S],
        [0, 0.064 * S]
    ], 16), 0.15);
    const bossFlange = markNamedPart(makeMesh('shield_boss_flange', bossFlangeGeo, matIron));
    bossFlange.rotation.x = Math.PI * 0.5;
    bossFlange.position.set(0, L.yBoss, L.zBodyFront - 0.006 * S);
    animGroup.add(bossFlange);
    bossFlangeGeo.dispose();

    const bossBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.64, 0],
        [L.rBoss * 0.68, 0.012 * S],
        [L.rBoss * 0.54, 0.024 * S],
        [L.rBoss * 0.42, 0.024 * S],
        [0, 0.016 * S]
    ], 16), 0.14);
    const bossBezel = markNamedPart(makeMesh('shield_boss_bezel', bossBezelGeo, matTrim));
    bossBezel.rotation.x = Math.PI * 0.5;
    bossBezel.position.set(0, L.yBoss, L.zBodyFront + 0.036 * S);
    animGroup.add(bossBezel);
    bossBezelGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const br = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matTrim);
        br.position.set(Math.cos(ang) * L.rBoss * 0.98, L.yBoss + Math.sin(ang) * L.rBoss * 0.98, L.zBodyFront + 0.012 * S);
        animGroup.add(br);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yBoss, L.zBossCore], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.0, 1.15, 0.58);
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (L.hasReinforcedTrim) {
        const crownBarH = Math.max(0.08 * S, L.yTop - L.yBoss - L.rBoss * 0.85);
        const crownBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, crownBarH, 0.024 * S, 0.008 * S, 2, 2.4));
        const crownBar = markNamedPart(makeMesh('shield_crown_ridge', crownBarGeo, matTrim));
        crownBar.position.set(0, L.yBoss + L.rBoss * 0.72 + crownBarH * 0.5, L.zBodyFront + 0.010 * S);
        animGroup.add(crownBar);
        crownBarGeo.dispose();

        for (const sx of [-1, 1]) {
            const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.042 * S],
                [sx * 0.115 * S, 0.012 * S],
                [sx * 0.125 * S, -0.075 * S],
                [sx * 0.068 * S, -0.095 * S],
                [sx * 0.056 * S, -0.020 * S],
                [0, -0.008 * S]
            ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
            const shoulderGuard = markNamedPart(makeMesh(`shield_corner_guard_${sx > 0 ? 'l' : 'r'}`, shoulderGeo, matTrim));
            shoulderGuard.position.set(sx * (L.halfW * 0.82), L.yShoulder + 0.052 * L.shieldH, L.zRimCenter + L.rimThickZ * 0.36);
            animGroup.add(shoulderGuard);
            shoulderGeo.dispose();

            const cornerRiv = makeMesh(`shield_corner_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            cornerRiv.position.set(sx * (L.halfW * 0.94), L.yShoulder + 0.036 * L.shieldH, L.zRimCenter + L.rimThickZ * 0.5 + 0.016 * S);
            animGroup.add(cornerRiv);
        }

        const chapeW = L.halfW * 0.36;
        const chapeH = 0.135 * L.shieldH;
        const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-chapeW, chapeH],
            [0, chapeH * 0.62],
            [chapeW, chapeH],
            [chapeW * 0.45, chapeH * 0.25],
            [0, -0.028 * S],
            [-chapeW * 0.45, chapeH * 0.25]
        ], L.rimThickZ + 0.010 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
        chapeMesh.position.set(0, L.yBot - 0.004 * S, L.zRimCenter + 0.002 * S);
        animGroup.add(chapeMesh);
        chapeGeo.dispose();
    }

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.field,
            primaryColor: pal.heraldry,
            accentColor: pal.trim,
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, alphaTest: 0.25 });
    const decalSize = Math.min(L.shieldW * 0.46, L.shieldH * 0.28);
    mountSurfaceDecal('shield_heraldry_decal', bodyMesh, heraldryMat, [decalSize, decalSize * 1.08], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, -0.17 * L.shieldH],
        parent: animGroup
    });

    const woodBackPts = buildKiteContour(0.84, 0.85, 0.006 * L.shieldH);
    const woodBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(woodBackPts, 0.018 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.08);
    const woodBack = markNamedPart(makeMesh('shield_rear_wood_backing', woodBackGeo, matWood));
    woodBack.position.set(0, 0, L.zBodyBack - 0.004 * S);
    animGroup.add(woodBack);
    woodBackGeo.dispose();

    const battenYs = [L.yShoulder - 0.02 * L.shieldH, L.yMid - 0.02 * L.shieldH, L.yLower + 0.06 * L.shieldH];
    const battenWs = [L.shieldW * 0.72, L.shieldW * 0.64, L.shieldW * 0.40];
    for (let i = 0; i < battenYs.length; i++) {
        const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenWs[i], 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.3));
        const batten = makeMesh(`shield_rear_batten_${i}`, bGeo, matWood);
        batten.position.set(0, battenYs[i], L.zBodyBack - 0.015 * S);
        animGroup.add(batten);
        bGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenWs[i] * 0.88, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.4));
        const ironBar = makeMesh(`shield_rear_iron_bar_${i}`, barGeo, matIron);
        ironBar.position.set(0, battenYs[i], L.zBodyBack - 0.023 * S);
        animGroup.add(ironBar);
        barGeo.dispose();
    }

    const cushionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.24 * S, 0.030 * S, 0.012 * S, 2, 2.5));
    const cushion = markNamedPart(makeMesh('shield_forearm_cushion', cushionGeo, matLeather));
    cushion.position.set(-L.halfW * 0.22, -0.02 * L.shieldH, L.zBodyBack - 0.024 * S);
    animGroup.add(cushion);
    cushionGeo.dispose();

    const gripCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.24, -L.gripLen * 0.5],
        [L.rGrip * 1.18, -L.gripLen * 0.38],
        [L.rGrip * 0.94, -L.gripLen * 0.22],
        [L.rGrip * 1.04, 0],
        [L.rGrip * 0.94, L.gripLen * 0.22],
        [L.rGrip * 1.18, L.gripLen * 0.38],
        [L.rGrip * 1.24, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 14), 0.12);
    const gripCore = markNamedPart(makeMesh('shield_grip_handle', gripCoreGeo, matIron));
    gripCore.position.set(0, 0, 0);
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.36, L.gripLen * 0.36, {
        turns: 4.5, thickness: 0.005 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_leather_wrap', gripWrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripLen * 0.44);
        const yMount = sy * (L.gripLen * 0.62);
        const brkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, yEnd, 0],
            [0, yEnd + sy * 0.015 * S, L.zBodyBack * 0.52],
            [0, yMount, L.zBodyBack + 0.012 * S]
        ], [0.014 * S, 0.013 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.55 }), 0.12);
        const bracket = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matIron);
        animGroup.add(bracket);
        brkGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.4));
        const plate = makeMesh(`shield_grip_anchor_${sy > 0 ? 'top' : 'bot'}`, plateGeo, matTrim);
        plate.position.set(0, yMount, L.zBodyBack - 0.014 * S);
        animGroup.add(plate);
        plateGeo.dispose();
    }

    const strapYs = [0.065 * L.shieldH, -0.105 * L.shieldH];
    for (let i = 0; i < strapYs.length; i++) {
        const sy = strapYs[i];
        const xLeft = -L.halfW * 0.48;
        const xRight = -L.halfW * 0.02;
        const xMid = (xLeft + xRight) * 0.5;
        const zBase = L.zBodyBack - 0.006 * S;
        const zLoop = -0.055 * S;
        const strapGeo = makeTaperedTube([
            [xLeft, sy, zBase + 0.012 * S],
            [xLeft - 0.012 * S, sy, zLoop * 0.55],
            [xMid, sy, zLoop],
            [xRight + 0.012 * S, sy, zLoop * 0.55],
            [xRight, sy, zBase + 0.012 * S]
        ], 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        const strap = markNamedPart(makeMesh(`shield_arm_strap_${i === 0 ? 'top' : 'bot'}`, strapGeo, matLeather));
        animGroup.add(strap);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4));
        const buckle = makeMesh(`shield_strap_buckle_${i === 0 ? 'top' : 'bot'}`, buckleGeo, matTrim);
        buckle.position.set(xMid, sy, zLoop - 0.002 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    const diagTop = makeStrutBetween(
        'shield_rear_brace_top',
        [-L.halfW * 0.36, L.yShoulder - 0.02 * L.shieldH, L.zBodyBack - 0.016 * S],
        [L.halfW * 0.36, L.yMid - 0.02 * L.shieldH, L.zBodyBack - 0.016 * S],
        0.008 * S, matIron, { embed: 0.010 * S, parent: animGroup }
    );
    const diagBot = makeStrutBetween(
        'shield_rear_brace_bot',
        [L.halfW * 0.32, L.yMid - 0.02 * L.shieldH, L.zBodyBack - 0.016 * S],
        [-L.halfW * 0.18, L.yLower + 0.06 * L.shieldH, L.zBodyBack - 0.016 * S],
        0.008 * S, matIron, { embed: 0.010 * S, parent: animGroup }
    );
    void diagTop;
    void diagBot;
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.yBoss, L.zBossTip], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
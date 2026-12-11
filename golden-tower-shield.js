// Asset: golden_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi paladin tower shield with grip-center [0,0,0], +Z gilded heraldic face,
//            central spinning energy core_pivot, sculpted -Z forearm harness, and optional crown/tassel.

export const meta = {
    id: 'golden_tower_shield',
    name: 'Golden Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_guard', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.06, min: 0.88, max: 1.22, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.76, step: 0.04 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.06, shieldWidth: 0.64, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Buckler-Tower', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.88, shieldWidth: 0.52, hasCrownCrest: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Citadel Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.22, shieldWidth: 0.76, hasCrownCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Ward Aegis', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.12, shieldWidth: 0.64, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Siege Pavise', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.96, shieldWidth: 0.72, hasCrownCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_knight_chibi', 'golden_aegis_wings', 'paladin_war_hammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.22, 1.06);
    const shieldWidth = clamp(options.shieldWidth, 0.52, 0.76, 0.64);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasCrownCrest, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#B8C4D0', field: '#2F6FD6', core: '#2E3440', leather: '#5A3A22', cloth: '#2B5EA8', glow: '#2F81F7' },
        epic: { gold: '#C9A86A', field: '#4C3372', core: '#242834', leather: '#422B3A', cloth: '#7A42B8', glow: '#A371F7' },
        legendary: { gold: '#D8A84E', field: '#224C98', core: '#2E333C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FFB038' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: shieldHeight * S,
        W: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        zBack: 0.068 * S,
        coreThick: 0.046 * S,
        zCoreMid: 0.091 * S,
        zCoreFront: 0.114 * S,
        fieldThick: 0.018 * S,
        zFieldMid: 0.119 * S,
        zFieldFront: 0.128 * S,
        rimThick: 0.036 * S,
        zRimMid: 0.124 * S,
        zRimFront: 0.142 * S,
        gripLen: 0.19 * S,
        rGrip: 0.021 * S,
        rBoss: 0.112 * S,
        rPlaque: 0.068 * S,
        rGem: 0.052 * S,
        rRivet: 0.012 * S,
        coreY: 0.02 * S,
        plaqueY: 0.28 * S,
        hasCrownCrest
    });

    const matGold = makeMat('mat_shd_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_shd_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matField = makeMat('mat_shd_field', 'primary_surface', {
        color: pal.field, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.22
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_gold) matByName.mat_shd_gold.color.set(p.gold);
        if (matByName.mat_shd_field) matByName.mat_shd_field.color.set(p.field);
        if (matByName.mat_shd_core) matByName.mat_shd_core.color.set(p.core);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.35);
            setNightEmissive(matByName.mat_shd_gem, g, 1.45);
        }
    });

    const hw = L.halfW;
    const hh = L.halfH;
    const corePts = [
        [0, -hh],
        [hw * 0.56, -hh * 0.66],
        [hw * 0.84, -hh * 0.18],
        [hw * 0.96, hh * 0.44],
        [hw * 0.86, hh * 0.84],
        [hw * 0.42, hh * 0.98],
        [0, hh * 1.03],
        [-hw * 0.42, hh * 0.98],
        [-hw * 0.86, hh * 0.84],
        [-hw * 0.96, hh * 0.44],
        [-hw * 0.84, -hh * 0.18],
        [-hw * 0.56, -hh * 0.66]
    ];
    const coreGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(corePts, L.coreThick, 0.012 * S, { axis: 'z', cornerRadius: 0.036 * S, bevelSegments: 2 }),
        0.12
    );
    const coreMesh = markNamedPart(makeMesh('shield_core_body', coreGeo, matCore));
    coreMesh.position.set(0, 0, L.zCoreMid);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const fieldPts = corePts.map(([x, y]) => [x * 0.84, y * 0.86]);
    const fieldGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(fieldPts, L.fieldThick, 0.006 * S, { axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2 }),
        0.10
    );
    const fieldMesh = markNamedPart(makeMesh('shield_field_plate', fieldGeo, matField));
    fieldMesh.position.set(0, 0, L.zFieldMid);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    const rimTopPts = [
        [-hw * 0.92, hh * 0.72], [-hw * 0.46, hh * 0.90], [0, hh * 0.94],
        [hw * 0.46, hh * 0.90], [hw * 0.92, hh * 0.72], [hw * 0.95, hh * 0.88],
        [hw * 0.46, hh * 1.04], [0, hh * 1.09], [-hw * 0.46, hh * 1.04], [-hw * 0.95, hh * 0.88]
    ];
    const rimTopGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(rimTopPts, L.rimThick, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        0.16
    );
    const rimTop = markNamedPart(makeMesh('shield_rim_top', rimTopGeo, matGold));
    rimTop.position.set(0, 0, L.zRimMid);
    animGroup.add(rimTop);
    rimTopGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideRimPts = [
            [sx * hw * 0.82, hh * 0.78],
            [sx * hw * 1.02, hh * 0.46],
            [sx * hw * 0.90, -hh * 0.22],
            [sx * hw * 0.58, -hh * 0.72],
            [sx * hw * 0.46, -hh * 0.62],
            [sx * hw * 0.74, -hh * 0.16],
            [sx * hw * 0.84, hh * 0.42],
            [sx * hw * 0.72, hh * 0.72]
        ];
        if (sx < 0) sideRimPts.reverse();
        const sideGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(sideRimPts, L.rimThick, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }),
            0.16
        );
        const sideRim = markNamedPart(makeMesh(`shield_rim_${sideTag}`, sideGeo, matGold));
        sideRim.position.set(0, 0, L.zRimMid);
        animGroup.add(sideRim);
        sideGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.052 * S, 0.018 * S, 2, 2.4));
        const cap = markNamedPart(makeMesh(`shield_shoulder_cap_${sideTag}`, capGeo, matGold));
        cap.position.set(sx * hw * 0.86, hh * 0.76, L.zRimMid + 0.006 * S);
        cap.rotation.z = -sx * 0.28;
        animGroup.add(cap);
        capGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.4));
        const wing = makeMesh(`shield_flank_wing_${sideTag}_${idx}`, wingGeo, matSteel);
        wing.position.set(sx * hw * 0.88, hh * 0.44, L.zRimMid + 0.010 * S);
        wing.rotation.z = sx * 0.16;
        animGroup.add(wing);
        wingGeo.dispose();
    }

    const botRimPts = [
        [0, -hh * 1.06],
        [hw * 0.54, -hh * 0.66],
        [hw * 0.44, -hh * 0.56],
        [0, -hh * 0.86],
        [-hw * 0.44, -hh * 0.56],
        [-hw * 0.54, -hh * 0.66]
    ];
    const botRimGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(botRimPts, L.rimThick, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        0.16
    );
    const botRim = markNamedPart(makeMesh('shield_rim_bot', botRimGeo, matGold));
    botRim.position.set(0, 0, L.zRimMid);
    animGroup.add(botRim);
    botRimGeo.dispose();

    const barVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.H * 0.88, 0.026 * S, 0.010 * S, 2, 2.45));
    const barV = markNamedPart(makeMesh('shield_cross_bar_v', barVGeo, matGold));
    barV.position.set(0, 0.01 * S, L.zFieldFront + 0.010 * S);
    animGroup.add(barV);
    barVGeo.dispose();

    const barHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.78, 0.060 * S, 0.032 * S, 0.010 * S, 2, 2.45));
    const barH = markNamedPart(makeMesh('shield_cross_bar_h', barHGeo, matGold));
    barH.position.set(0, L.coreY, L.zFieldFront + 0.012 * S);
    animGroup.add(barH);
    barHGeo.dispose();

    const bossRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss * 1.04, 0.014 * S],
        [L.rBoss * 0.88, 0.030 * S],
        [L.rBoss * 0.68, 0.034 * S],
        [L.rBoss * 0.56, 0.020 * S],
        [0, 0.020 * S]
    ], 16), 0.15);
    const bossRing = markNamedPart(makeMesh('shield_boss_ring', bossRingGeo, matGold));
    bossRing.rotation.x = Math.PI * 0.5;
    bossRing.position.set(0, L.coreY, L.zFieldFront + 0.008 * S);
    animGroup.add(bossRing);
    bossRingGeo.dispose();

    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.62, 0],
        [L.rBoss * 0.62, 0.018 * S],
        [L.rBoss * 0.48, 0.026 * S],
        [0, 0.026 * S]
    ], 12), 0.14);
    const bossCollar = makeMesh('shield_boss_collar', bossCollarGeo, matCore);
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, L.coreY, L.zFieldFront + 0.022 * S);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.032 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`core_prong_${i}`, prongGeo, matGold);
        prong.position.set(
            Math.cos(ang) * L.rBoss * 0.64,
            L.coreY + Math.sin(ang) * L.rBoss * 0.64,
            L.zFieldFront + 0.036 * S
        );
        prong.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.zFieldFront + 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.15, 0.62);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlaque, 0],
        [L.rPlaque, 0.012 * S],
        [L.rPlaque * 0.90, 0.016 * S],
        [0, 0.016 * S]
    ], 16), 0.14);
    const plaqueMesh = markNamedPart(makeMesh('shield_heraldic_plaque', plaqueGeo, matGold));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, L.plaqueY, L.zFieldFront + 0.016 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shd_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.36);
            ctx2d.lineTo(w * 0.055, -w * 0.12);
            ctx2d.lineTo(-w * 0.055, -w * 0.12);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('shield_heraldic_decal', plaqueMesh, crestMat, [L.rPlaque * 1.66, L.rPlaque * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.010 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
    ], 10), 0.12);
    const oathSeal = markNamedPart(makeMesh('shield_oath_seal', sealGeo, matCloth));
    oathSeal.rotation.x = Math.PI * 0.5;
    oathSeal.position.set(hw * 0.64, hh * 0.58, L.zRimFront + 0.002 * S);
    animGroup.add(oathSeal);
    sealGeo.dispose();

    const sealRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, 0.008 * S, 0.003 * S, 2, 2.3));
    const oathRibbon = makeMesh('shield_oath_ribbon', sealRibGeo, matCloth);
    oathRibbon.position.set(hw * 0.66, hh * 0.49, L.zRimFront + 0.006 * S);
    oathRibbon.rotation.z = 0.14;
    animGroup.add(oathRibbon);
    sealRibGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-hw * 0.44, hh * 0.94], [hw * 0.44, hh * 0.94],
        [-hw * 0.88, hh * 0.42], [hw * 0.88, hh * 0.42],
        [-hw * 0.78, -hh * 0.18], [hw * 0.78, -hh * 0.18],
        [-hw * 0.44, -hh * 0.64], [hw * 0.44, -hh * 0.64]
    ];
    for (const [i, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(rx, ry, L.zRimFront + 0.002 * S);
        animGroup.add(riv);
    }

    const rearRibVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.H * 0.78, 0.022 * S, 0.008 * S, 2, 2.4));
    const rearRibV = markNamedPart(makeMesh('shield_rear_rib_v', rearRibVGeo, matCore));
    rearRibV.position.set(0, 0, L.zBack - 0.006 * S);
    animGroup.add(rearRibV);
    rearRibVGeo.dispose();

    for (const [tag, ry] of [['ht', 0.22 * S], ['hb', -0.22 * S]]) {
        const ribHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.64, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.4));
        const ribH = makeMesh(`shield_rear_rib_${tag}`, ribHGeo, matCore);
        ribH.position.set(0, ry, L.zBack - 0.005 * S);
        animGroup.add(ribH);
        ribHGeo.dispose();
    }

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.026 * S, 0.012 * S, 2, 2.5));
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matLeather));
    armPad.position.set(-0.08 * S, 0, L.zBack - 0.014 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.35, -L.gripLen * 0.5],
        [L.rGrip * 1.40, -L.gripLen * 0.40],
        [L.rGrip * 0.92, -L.gripLen * 0.34],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.92, L.gripLen * 0.34],
        [L.rGrip * 1.40, L.gripLen * 0.40],
        [L.rGrip * 1.35, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 12), 0.12);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripGeo, matGold));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.34, L.gripLen * 0.34, {
        turns: 4.5, thickness: 0.0045 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, L.zBack + 0.022 * S, 0.007 * S, 2, 2.4));
    for (const [tag, sy] of [['t', 1], ['b', -1]]) {
        const brk = makeMesh(`shield_grip_bracket_${tag}`, brkGeo, matCore);
        brk.position.set(0, sy * (L.gripLen * 0.46), L.zBack * 0.5 + 0.004 * S);
        animGroup.add(brk);
    }
    brkGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [tag, sy] of [['top', 0.19 * S], ['bot', -0.19 * S]]) {
        const strapGeo = makeTaperedTube([
            [-0.17 * S, sy, L.zBack + 0.012 * S],
            [-0.11 * S, sy, L.zBack - 0.048 * S],
            [-0.01 * S, sy, L.zBack - 0.062 * S],
            [0.09 * S, sy, L.zBack - 0.048 * S],
            [0.15 * S, sy, L.zBack + 0.012 * S]
        ], 0.022 * S, 12, 8, { profile: 'strap', aspect: 0.24, normalHint: [0, 0, -1] });
        animGroup.add(markNamedPart(makeMesh(`shield_strap_${tag}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_buckle_${tag}`, buckleGeo, matGold);
        bkl.position.set(-0.08 * S, sy, L.zBack - 0.056 * S);
        animGroup.add(bkl);

        for (const sx of [-1, 1]) {
            const rRiv = makeMesh(`rear_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGold);
            rRiv.position.set(sx * 0.16 * S, sy, L.zBack - 0.012 * S);
            animGroup.add(rRiv);
        }
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    if (L.hasCrownCrest) {
        const crownPts = [
            [-hw * 0.46, hh * 0.94],
            [-hw * 0.34, hh * 1.18],
            [-hw * 0.16, hh * 1.08],
            [0, hh * 1.26],
            [hw * 0.16, hh * 1.08],
            [hw * 0.34, hh * 1.18],
            [hw * 0.46, hh * 0.94],
            [0, hh * 0.96]
        ];
        const crownGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(crownPts, 0.030 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }),
            0.16
        );
        const crown = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matGold));
        crown.position.set(0, 0, L.zRimMid + 0.004 * S);
        animGroup.add(crown);
        crownGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.036 * S, 0.024 * S],
            [0.024 * S, 0.055 * S],
            [0.032 * S, 0.092 * S],
            [0, 0.118 * S]
        ], 8), 0.15);
        const finial = markNamedPart(makeMesh('shield_bottom_finial', finialGeo, matGold));
        finial.rotation.x = Math.PI;
        finial.position.set(0, -hh * 0.96, L.zRimMid);
        animGroup.add(finial);
        finialGeo.dispose();

        if (roleProfile.enableTasselOrPlume) {
            const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
            const tRing = makeMesh('shield_tassel_ring', ringGeo, matGold);
            tRing.position.set(0, -hh * 1.06 - 0.012 * S, L.zRimMid);
            animGroup.add(tRing);
            ringGeo.dispose();

            const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -hh * 1.06 - 0.018 * S, L.zRimMid], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-40, 40], z: [-40, 40] }
            }));
            const tassel = makeSkinnedTube('shield_banner_tassel', [
                [0, 0, 0], [0.006 * S, -0.072 * S, -0.008 * S], [0.010 * S, -0.145 * S, -0.014 * S]
            ], [0.024 * S, 0.034 * S, 0.012 * S], matCloth, {
                boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
            });
            for (const b of tassel.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.zFieldFront + 0.088 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
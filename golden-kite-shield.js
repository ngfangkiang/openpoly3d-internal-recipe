// Asset: golden_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
export const meta = {
    id: 'golden_kite_shield',
    name: 'Golden Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'heraldic_crest'],
    sceneTags: ['shield', 'kite_shield', 'paladin', 'knight', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.14, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.96, shieldWidth: 0.56, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Heater Shield', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.78, shieldWidth: 0.44, hasCrownCrest: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Tower Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.14, shieldWidth: 0.68, hasCrownCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aegis Nightwatch', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.02, shieldWidth: 0.56, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Templar Bulwark', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.90, shieldWidth: 0.66, hasCrownCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_paladin', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.78, 1.14, 0.96);
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.68, 0.56);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasCrownCrest, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { field: '#2F6FD6', gold: '#C4D0DC', steel: '#525964', wood: '#8A5B36', leather: '#5A3A22', ribbon: '#2F6FD6', glow: '#00E5FF' },
        epic: { field: '#4C336E', gold: '#D4A24C', steel: '#3A414A', wood: '#6E4726', leather: '#4B2E1E', ribbon: '#A371F7', glow: '#A371F7' },
        legendary: { field: '#254E9B', gold: '#E2B34B', steel: '#3A414A', wood: '#8C5C34', leather: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = shieldWidth * S;
    const H = shieldHeight * S;
    const L = strictLayout({
        S, W, H,
        centerY: -0.05 * H,
        zBack: 0.088 * S,
        backD: 0.024 * S,
        zFace: 0.106 * S,
        faceD: 0.018 * S,
        zRim: 0.107 * S,
        rimD: 0.046 * S,
        bossY: -0.05 * H + 0.085 * H,
        rBossOuter: Math.min(W, H) * 0.185,
        rCore: Math.min(W, H) * 0.082,
        gripLen: 0.185 * S,
        rGrip: 0.021 * S,
        rRivet: 0.011 * S,
        rSeal: 0.024 * S,
        armPadX: -Math.min(W * 0.24, 0.135 * S),
        hasCrownCrest
    });

    const matGold = makeMat('mat_shield_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matField = makeMat('mat_shield_field', 'primary_surface', {
        color: pal.field, roughness: 0.44, metalness: 0.08, aoMode: 'warm'
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_shield_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_gold) matByName.mat_shield_gold.color.set(p.gold);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_ribbon) matByName.mat_shield_ribbon.color.set(p.ribbon);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.38);
            setNightEmissive(matByName.mat_shield_gem, g, 1.55);
        }
    });

    const makeKitePts = (w, h) => [
        [0, 0.50 * h],
        [-0.27 * w, 0.465 * h],
        [-0.47 * w, 0.375 * h],
        [-0.50 * w, 0.21 * h],
        [-0.435 * w, -0.02 * h],
        [-0.305 * w, -0.245 * h],
        [-0.145 * w, -0.415 * h],
        [0, -0.50 * h],
        [0.145 * w, -0.415 * h],
        [0.305 * w, -0.245 * h],
        [0.435 * w, -0.02 * h],
        [0.50 * w, 0.21 * h],
        [0.47 * w, 0.375 * h],
        [0.27 * w, 0.465 * h]
    ];

    const backGeo = makeBeveledExtrude(makeKitePts(L.W * 0.94, L.H * 0.94), L.backD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    });
    const backMesh = markNamedPart(makeMesh('shield_back_wood', backGeo, matWood));
    backMesh.position.set(0, L.centerY, L.zBack);
    animGroup.add(backMesh);
    backGeo.dispose();

    const faceGeo = makeBeveledExtrude(makeKitePts(L.W * 0.86, L.H * 0.86), L.faceD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    });
    const faceMesh = markNamedPart(makeMesh('shield_face_field', faceGeo, matField));
    faceMesh.position.set(0, L.centerY, L.zFace);
    animGroup.add(faceMesh);
    faceGeo.dispose();

    const rimHolePts = makeKitePts(L.W * 0.82, L.H * 0.82).slice().reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeKitePts(L.W, L.H), L.rimD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [rimHolePts]
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_gold_rim', rimGeo, matGold));
    rimMesh.position.set(0, L.centerY, L.zRim);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const zFaceFront = L.zFace + L.faceD * 0.5;
    const zRimFront = L.zRim + L.rimD * 0.5;
    const zBackRear = L.zBack - L.backD * 0.5;

    const topRibLen = (L.centerY + 0.43 * L.H) - (L.bossY + L.rBossOuter * 0.85);
    const ribTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, Math.max(0.06 * S, topRibLen), 0.018 * S, 0.006 * S, 2, 2.5));
    const ribTop = makeMesh('shield_rib_top', ribTopGeo, matGold);
    ribTop.position.set(0, L.bossY + L.rBossOuter * 0.85 + Math.max(0.06 * S, topRibLen) * 0.5, zFaceFront + 0.006 * S);
    animGroup.add(ribTop);
    ribTopGeo.dispose();

    const sideRibLen = Math.max(0.05 * S, (L.W * 0.41) - L.rBossOuter * 0.85);
    const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRibLen, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const ribSide = makeMesh(`shield_rib_${sx > 0 ? 'l' : 'r'}`, ribSideGeo, matGold);
        ribSide.position.set(sx * (L.rBossOuter * 0.85 + sideRibLen * 0.5), L.bossY, zFaceFront + 0.006 * S);
        animGroup.add(ribSide);
    }
    ribSideGeo.dispose();

    const bossProfile = [
        [0, 0],
        [L.rBossOuter, 0],
        [L.rBossOuter * 0.98, 0.012 * S],
        [L.rBossOuter * 0.84, 0.022 * S],
        [L.rBossOuter * 0.68, 0.026 * S],
        [L.rBossOuter * 0.58, 0.018 * S],
        [0, 0.016 * S]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 16), 0.14);
    const bossMesh = markNamedPart(makeMesh('shield_boss_bezel', bossGeo, matGold));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, zFaceFront - 0.004 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBossOuter * 0.62, 0], [L.rBossOuter * 0.58, 0.014 * S], [L.rBossOuter * 0.44, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    const collarMesh = makeMesh('shield_boss_collar', collarGeo, matSteel);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.bossY, zFaceFront + 0.012 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`shield_core_prong_${i}`, prongGeo, matGold);
        prong.position.set(
            Math.cos(ang) * L.rBossOuter * 0.56,
            L.bossY + Math.sin(ang) * L.rBossOuter * 0.56,
            zFaceFront + 0.026 * S
        );
        prong.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, zFaceFront + 0.034 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.0, 0.62);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.field, primaryColor: pal.gold, accentColor: glowHex, transparentBg: true
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.18);
        ctx2d.lineTo(w * 0.84, h * 0.18);
        ctx2d.lineTo(w * 0.50, h * 0.88);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.36 });
    mountSurfaceDecal('shield_heraldry_decal', faceMesh, heraldryMat, [L.W * 0.34, L.H * 0.24], {
        face: '+z', offsetUV: [0, -0.21 * L.H], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetAnchors = [
        [0, 0.455 * L.H],
        [-0.25 * L.W, 0.42 * L.H], [0.25 * L.W, 0.42 * L.H],
        [-0.44 * L.W, 0.31 * L.H], [0.44 * L.W, 0.31 * L.H],
        [-0.43 * L.W, 0.08 * L.H], [0.43 * L.W, 0.08 * L.H],
        [-0.31 * L.W, -0.17 * L.H], [0.31 * L.W, -0.17 * L.H],
        [0, -0.445 * L.H]
    ];
    for (let i = 0; i < rivetAnchors.length; i++) {
        const [rx, ry] = rivetAnchors[i];
        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matSteel);
        riv.scale.set(1.0, 1.0, 0.62);
        riv.position.set(rx, L.centerY + ry, zRimFront + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (L.hasCrownCrest) {
        const cw = L.W * 0.36;
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-cw, 0], [-cw * 0.82, 0.068 * S], [-cw * 0.36, 0.042 * S],
            [0, 0.095 * S], [cw * 0.36, 0.042 * S], [cw * 0.82, 0.068 * S], [cw, 0]
        ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const crownMesh = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matGold));
        crownMesh.position.set(0, L.centerY + 0.48 * L.H, L.zRim + 0.004 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.013 * S, 0.008 * S], [0.017 * S, 0.022 * S], [0.009 * S, 0.038 * S], [0, 0.044 * S]
        ], 10), 0.12);
        for (const [tag, fx, fy] of [['c', 0, 0.092 * S], ['l', -cw * 0.82, 0.064 * S], ['r', cw * 0.82, 0.064 * S]]) {
            const fin = makeMesh(`shield_crown_finial_${tag}`, finialGeo, matGold);
            fin.position.set(fx, L.centerY + 0.48 * L.H + fy, L.zRim + 0.004 * S);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.055 * S], [0.052 * S, -0.018 * S], [0.068 * S, 0.048 * S], [0.016 * S, 0.058 * S], [-0.012 * S, 0.012 * S]
        ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const wg = makeMesh(`shield_corner_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matGold);
            wg.position.set(sx * (L.W * 0.465), L.centerY + 0.365 * L.H, L.zRim + 0.003 * S);
            if (sx < 0) wg.rotation.y = Math.PI;
            animGroup.add(wg);
        }
        wingGeo.dispose();

        const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.088 * S, 0.095 * S], [0, -0.052 * S], [0.088 * S, 0.095 * S], [0.058 * S, 0.125 * S], [0, 0.065 * S], [-0.058 * S, 0.125 * S]
        ], 0.054 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matGold));
        chapeMesh.position.set(0, L.centerY - 0.50 * L.H, L.zRim + 0.002 * S);
        animGroup.add(chapeMesh);
        chapeGeo.dispose();

        const sealPos = [L.W * 0.36, L.centerY + 0.25 * L.H, zRimFront + 0.006 * S];
        const sealGeo = makeLatheProfile([
            [0, 0], [L.rSeal, 0], [L.rSeal * 0.92, 0.010 * S], [L.rSeal * 0.68, 0.014 * S], [0, 0.012 * S]
        ], 12);
        const sealMesh = markNamedPart(makeMesh('shield_oath_seal', sealGeo, matRibbon));
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(sealPos[0], sealPos[1], sealPos[2] - 0.004 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [sealPos[0], sealPos[1] - 0.012 * S, sealPos[2] + 0.006 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));
        const ribbon = makeSkinnedTube('shield_oath_ribbon', [
            [0, 0, 0], [0.006 * S, -0.068 * S, 0.010 * S], [0.012 * S, -0.140 * S, 0.014 * S]
        ], [0.018 * S, 0.022 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
        }
    }

    const barTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.72, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const barTop = makeMesh('shield_back_bar_top', barTopGeo, matSteel);
    barTop.position.set(0, L.centerY + 0.23 * L.H, zBackRear - 0.004 * S);
    animGroup.add(barTop);
    barTopGeo.dispose();

    const barBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.56, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const barBot = makeMesh('shield_back_bar_bot', barBotGeo, matSteel);
    barBot.position.set(0, L.centerY - 0.14 * L.H, zBackRear - 0.004 * S);
    animGroup.add(barBot);
    barBotGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -gripHalf], [L.rGrip * 1.15, -gripHalf], [L.rGrip * 0.92, -gripHalf * 0.55],
        [L.rGrip * 1.06, 0], [L.rGrip * 0.92, gripHalf * 0.55], [L.rGrip * 1.15, gripHalf], [0, gripHalf]
    ], 12);
    const gripCore = markNamedPart(makeMesh('shield_grip_core', gripCoreGeo, matWood));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.03, -gripHalf * 0.82, gripHalf * 0.82, {
        turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', gripWrapGeo, matLeather);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.32, 0], [L.rGrip * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (const [tag, cy] of [['top', gripHalf - 0.004 * S], ['bot', -gripHalf - 0.014 * S]]) {
        const cap = makeMesh(`shield_grip_cap_${tag}`, capGeo, matGold);
        cap.position.set(0, cy, 0);
        animGroup.add(cap);
    }
    capGeo.dispose();

    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
        makeStrutBetween(`shield_grip_bracket_${tag}`, [0, sy * (gripHalf + 0.004 * S), 0], [0, sy * (gripHalf + 0.032 * S), L.zBack], [0.013 * S, 0.015 * S], matSteel, {
            embedA: 0.010 * S, embedB: 0.016 * S, radialSeg: 8, parent: animGroup
        });
    }

    const padGeo = makeRoundedBox(0.115 * S, 0.21 * S, 0.034 * S, 0.014 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matLeather));
    armPad.position.set(L.armPadX, -0.01 * S, zBackRear - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const strapPts = [
        [L.armPadX - 0.068 * S, -0.01 * S, L.zBack - 0.004 * S],
        [L.armPadX - 0.072 * S, -0.01 * S, zBackRear - 0.056 * S],
        [L.armPadX, -0.01 * S, zBackRear - 0.094 * S],
        [L.armPadX + 0.072 * S, -0.01 * S, zBackRear - 0.056 * S],
        [L.armPadX + 0.068 * S, -0.01 * S, L.zBack - 0.004 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 18, 8, {
        profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh('shield_enarme_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const buckleMesh = makeMesh('shield_enarme_buckle', buckleGeo, matGold);
    buckleMesh.position.set(L.armPadX - 0.062 * S, -0.01 * S, zBackRear - 0.064 * S);
    buckleMesh.rotation.y = 0.42;
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12);
    const slingRing = makeMesh('shield_sling_ring', ringGeo, matGold);
    slingRing.position.set(0, L.centerY + 0.23 * L.H, zBackRear - 0.020 * S);
    slingRing.rotation.x = Math.PI * 0.35;
    animGroup.add(slingRing);
    ringGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, zFaceFront + 0.068 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
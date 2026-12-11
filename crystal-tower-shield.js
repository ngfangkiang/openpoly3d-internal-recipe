// Asset: crystal_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Faceted crystal tower shield with gilded bastion frame, rotating core_pivot gem, sculpted rear straps & grip at [0,0,0]

export const meta = {
    id: 'crystal_tower_shield',
    name: 'Crystal Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_defense', 'energy_core'],
    sceneTags: ['shield', 'tower_shield', 'crystal', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.02, max: 1.44, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.78, step: 0.04 },
        hasCrystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Prism Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.24, shieldWidth: 0.64, hasCrystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Crystal Ward', values: { rarity: 'rare', accentColor: '', shieldHeight: 1.02, shieldWidth: 0.52, hasCrystalSpurs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Citadel Spire Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.44, shieldWidth: 0.78, hasCrystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Aegis', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.26, shieldWidth: 0.66, hasCrystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Bastion Wall', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.16, shieldWidth: 0.74, hasCrystalSpurs: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'crystal_paladin_knight', 'arcane_crystal_staff', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 1.02, 1.44, 1.24);
    const shieldWidth = clamp(options.shieldWidth, 0.52, 0.78, 0.64);
    const hasCrystalSpurs = options.hasCrystalSpurs !== undefined ? Boolean(options.hasCrystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasCrystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#4CA8E0', frame: '#B8C4D0', core: '#323A46', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#38D9FF' },
        epic: { crystal: '#7C5CE6', frame: '#C2B4D8', core: '#2A2638', leather: '#4A2E38', cloth: '#9B51E0', glow: '#C471FF' },
        legendary: { crystal: '#38B6E8', frame: '#D4A24C', core: '#2E3440', leather: '#5A3A22', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        centerY: -0.055 * S,
        backZ: 0.068 * S,
        coreThick: 0.036 * S,
        crystalThick: 0.044 * S,
        frameThick: 0.056 * S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        rRivet: 0.015 * S,
        rCore: 0.062 * S,
        rRing: 0.026 * S,
        hasCrystalSpurs: hasCrystalSpurs ? 1 : 0
    });

    const matCrystal = makeMat('mat_shield_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.72, clearcoatRoughness: 0.10, hdrClearcoat: 0.90,
        aoMode: 'cool', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_shield_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_crystal) matByName.mat_shield_crystal.color.set(p.crystal);
        if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
        if (matByName.mat_shield_core) matByName.mat_shield_core.color.set(p.core);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.38);
            setNightEmissive(matByName.mat_shield_gem, g, 1.50);
        }
    });

    const outerPts = [
        [0, L.halfH],
        [L.halfW * 0.72, L.halfH * 0.88],
        [L.halfW, L.halfH * 0.56],
        [L.halfW * 0.94, -L.halfH * 0.24],
        [L.halfW * 0.68, -L.halfH * 0.74],
        [0, -L.halfH],
        [-L.halfW * 0.68, -L.halfH * 0.74],
        [-L.halfW * 0.94, -L.halfH * 0.24],
        [-L.halfW, L.halfH * 0.56],
        [-L.halfW * 0.72, L.halfH * 0.88]
    ];
    const innerHolePts = outerPts.map(([x, y]) => [x * 0.76, y * 0.80]);
    const crystalPts = outerPts.map(([x, y]) => [x * 0.82, y * 0.85]);

    const corePlateZ = L.backZ + L.coreThick * 0.5;
    const crystalZ = L.backZ + L.coreThick + L.crystalThick * 0.42;
    const frameZ = L.backZ + L.coreThick + L.frameThick * 0.48;
    const frontFaceZ = frameZ + L.frameThick * 0.5;

    const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.coreThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const backPlate = markNamedPart(makeMesh('shield_back_chassis', backPlateGeo, matCore));
    backPlate.position.set(0, L.centerY, corePlateZ);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(crystalPts, L.crystalThick, 0.016 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    })), 0.16);
    const crystalSlab = markNamedPart(makeMesh('shield_crystal_face', crystalGeo, matCrystal));
    crystalSlab.position.set(0, L.centerY, crystalZ);
    animGroup.add(crystalSlab);
    crystalGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.frameThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [innerHolePts]
    }), 0.14);
    const outerFrame = markNamedPart(makeMesh('shield_bastion_frame', frameGeo, matFrame));
    outerFrame.position.set(0, L.centerY, frameZ);
    animGroup.add(outerFrame);
    frameGeo.dispose();

    const crownW = L.halfW * 0.62;
    const crownH = 0.14 * S;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-crownW, -0.02 * S], [crownW, -0.02 * S],
        [crownW * 0.78, crownH * 0.52], [0, crownH], [-crownW * 0.78, crownH * 0.52]
    ], L.frameThick * 1.16, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const crownCrest = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matFrame));
    crownCrest.position.set(0, L.centerY + L.halfH - 0.04 * S, frameZ + 0.008 * S);
    animGroup.add(crownCrest);
    crownGeo.dispose();

    const bastionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.36, 0.06 * S], [L.halfW * 0.36, 0.06 * S],
        [L.halfW * 0.22, -0.08 * S], [0, -0.17 * S], [-L.halfW * 0.22, -0.08 * S]
    ], L.frameThick * 1.12, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const lowerBastion = markNamedPart(makeMesh('shield_lower_bastion', bastionGeo, matFrame));
    lowerBastion.position.set(0, L.centerY - L.halfH + 0.03 * S, frameZ + 0.008 * S);
    animGroup.add(lowerBastion);
    bastionGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.26 * S, L.frameThick * 1.14, 0.016 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`shield_shoulder_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.position.set(sx * (L.halfW * 0.96), L.centerY + L.halfH * 0.44, frameZ + 0.006 * S);
        flange.rotation.z = -sx * 0.14;
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const centerBayW = L.w * 0.38;
    const centerBayH = L.h * 0.34;
    const centerBayD = 0.042 * S;
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(centerBayW, centerBayH, centerBayD, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }), 0.12);
    const centerBay = markNamedPart(makeMesh('shield_center_bay', bayGeo, matFrame));
    centerBay.position.set(0, L.centerY + 0.09 * S, crystalZ + L.crystalThick * 0.5 + centerBayD * 0.36);
    animGroup.add(centerBay);
    bayGeo.dispose();

    const coreZ = crystalZ + L.crystalThick * 0.5 + centerBayD * 0.95;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY + 0.09 * S, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    coreGemGeo.scale(0.84, 1.32, 0.58);
    corePivot.add(makeMesh('shield_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const coreHaloGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 6, 16);
    corePivot.add(makeMesh('shield_core_collar', coreHaloGeo, matFrame));
    coreHaloGeo.dispose();

    const medalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.32, L.w * 0.32, 0.026 * S, 0.016 * S, 2, 2.5));
    const medalPlate = markNamedPart(makeMesh('shield_heraldry_plaque', medalGeo, matCore));
    medalPlate.position.set(0, L.centerY - L.halfH * 0.44, crystalZ + L.crystalThick * 0.5 + 0.008 * S);
    animGroup.add(medalPlate);
    medalGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28 });
    mountSurfaceDecal('shield_heraldry_decal', medalPlate, heraldryMat, [L.w * 0.25, L.w * 0.25], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-L.halfW * 0.68, L.halfH * 0.80], [L.halfW * 0.68, L.halfH * 0.80],
        [-L.halfW * 0.88, L.halfH * 0.22], [L.halfW * 0.88, L.halfH * 0.22],
        [-L.halfW * 0.84, -L.halfH * 0.26], [L.halfW * 0.84, -L.halfH * 0.26],
        [-L.halfW * 0.56, -L.halfH * 0.68], [L.halfW * 0.56, -L.halfH * 0.68]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rivet_${idx + 1}`, rivetGeo, matCore);
        riv.position.set(rx, L.centerY + ry, frontFaceZ + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasCrystalSpurs) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.036 * S, 0.018 * S], [0.044 * S, 0.075 * S], [0.022 * S, 0.165 * S], [0, 0.215 * S]
        ], 6)), 0.18);
        const spurs = [
            { name: 'crystal_spur_crown', pos: [0, L.centerY + L.halfH + 0.055 * S, frameZ + 0.010 * S], rot: [0.08, 0, 0], sc: [1.15, 1.25, 0.88] },
            { name: 'crystal_spur_ul', pos: [L.halfW * 0.88, L.centerY + L.halfH * 0.66, frameZ + 0.008 * S], rot: [0.10, 0, -0.78], sc: [1.05, 1.12, 0.82] },
            { name: 'crystal_spur_ur', pos: [-L.halfW * 0.88, L.centerY + L.halfH * 0.66, frameZ + 0.008 * S], rot: [0.10, 0, 0.78], sc: [0.92, 0.98, 0.80] },
            { name: 'crystal_spur_ll', pos: [L.halfW * 0.72, L.centerY - L.halfH * 0.54, frameZ + 0.006 * S], rot: [0.12, 0, -2.18], sc: [0.85, 0.92, 0.76] },
            { name: 'crystal_spur_lr', pos: [-L.halfW * 0.72, L.centerY - L.halfH * 0.54, frameZ + 0.006 * S], rot: [0.12, 0, 2.18], sc: [0.85, 0.92, 0.76] },
            { name: 'crystal_spur_asym', pos: [L.halfW * 0.96, L.centerY + L.halfH * 0.52, frameZ + 0.016 * S], rot: [0.18, 0.14, -1.16], sc: [0.72, 0.82, 0.72] }
        ];
        for (const sp of spurs) {
            const m = markNamedPart(makeMesh(sp.name, shardGeo, sp.name === 'crystal_spur_crown' ? matGem : matCrystal));
            m.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            m.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            m.scale.set(sp.sc[0], sp.sc[1], sp.sc[2]);
            animGroup.add(m);
        }
        shardGeo.dispose();
    }

    const rearRibVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.h * 0.76, 0.024 * S, 0.008 * S, 2, 2.4));
    const rearRibV = markNamedPart(makeMesh('shield_rear_rib_v', rearRibVGeo, matFrame));
    rearRibV.position.set(0, L.centerY, L.backZ - 0.004 * S);
    animGroup.add(rearRibV);
    rearRibVGeo.dispose();

    const rearRibHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.68, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    for (const [tag, ry] of [['top', L.centerY + L.halfH * 0.44], ['bot', L.centerY - L.halfH * 0.44]]) {
        const rib = markNamedPart(makeMesh(`shield_rear_rib_${tag}`, rearRibHGeo, matFrame));
        rib.position.set(0, ry, L.backZ - 0.003 * S);
        animGroup.add(rib);
    }
    rearRibHGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.46, 0.34 * S, 0.032 * S, 0.014 * S, 2, 2.3));
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    armPad.position.set(-0.075 * S, L.centerY + 0.03 * S, L.backZ - 0.014 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.15, -L.gripLen * 0.46],
        [L.rGrip, -L.gripLen * 0.25],
        [L.rGrip * 1.10, 0],
        [L.rGrip, L.gripLen * 0.25],
        [L.rGrip * 1.15, L.gripLen * 0.46],
        [0, L.gripLen * 0.5]
    ], 12);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripCoreGeo, matCore));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.06, -L.gripLen * 0.40, L.gripLen * 0.40, {
        turns: 5, width: 0.022 * S, thickness: 0.006 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('shield_grip_wrap', gripWrapGeo, matLeather));
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, L.backZ + 0.032 * S, 0.008 * S, 2, 2.4));
    for (const [tag, by] of [['top', L.gripLen * 0.44], ['bot', -L.gripLen * 0.44]]) {
        const brk = markNamedPart(makeMesh(`shield_grip_bracket_${tag}`, bracketGeo, matFrame));
        brk.position.set(0, by, (L.backZ + 0.012 * S) * 0.5);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    for (const [tag, sy] of [['upper', L.centerY + 0.11 * S], ['lower', L.centerY - 0.06 * S]]) {
        const strapGeo = makeTaperedTube([
            [-0.18 * S, sy, L.backZ + 0.006 * S],
            [-0.19 * S, sy, -0.028 * S],
            [-0.115 * S, sy, -0.056 * S],
            [-0.045 * S, sy, -0.022 * S],
            [-0.055 * S, sy, L.backZ + 0.006 * S]
        ], 0.022 * S, 14, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`shield_forearm_strap_${tag}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const bkl = markNamedPart(makeMesh(`shield_strap_buckle_${tag}`, buckleGeo, matFrame));
        bkl.position.set(-0.115 * S, sy, -0.058 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 6, 12);
    const bottomRing = makeMesh('shield_bastion_ring', ringGeo, matFrame);
    bottomRing.position.set(0, L.centerY - L.halfH - 0.125 * S, frameZ + 0.008 * S);
    animGroup.add(bottomRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.centerY - L.halfH - 0.135 * S, frameZ + 0.008 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_heraldic_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.072 * S, -0.010 * S],
        [0.012 * S, -0.148 * S, -0.016 * S]
    ], [0.026 * S, 0.036 * S, 0.012 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.centerY + 0.09 * S, coreZ + 0.055 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
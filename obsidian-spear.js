// Asset: obsidian_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian hero spear with faceted blade, forged brass collar, magma core, and skinned war-tassel.

export const meta = {
    id: 'obsidian_spear',
    name: 'Obsidian Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.22, min: 0.98, max: 1.46, step: 0.08 },
        headLength: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.62, step: 0.06 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Spear', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.22, headLength: 0.50, hasSideWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Short Spear', values: { rarity: 'rare', accentColor: '', shaftLength: 0.98, headLength: 0.38, hasSideWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Volcanic War Pike', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.46, headLength: 0.62, hasSideWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Night Lance', values: { rarity: 'epic', accentColor: '#FF5500', shaftLength: 1.26, headLength: 0.54, hasSideWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Void Stalker Glaive', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.14, headLength: 0.56, hasSideWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_war_shield', 'volcanic_knight_helm', 'magma_forged_dagger', 'obsidian_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeDiamondBlade, makeBeveledExtrude,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.98, 1.46, 1.22);
    const headLength = clamp(options.headLength, 0.38, 0.62, 0.50);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headLength, hasSideWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#22242E', metal: '#8E99A8', core: '#323844', shaft: '#5E402B', wrap: '#3C2A1E', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#1E172B', metal: '#7D63A6', core: '#282136', shaft: '#4A3138', wrap: '#301F2A', cloth: '#8B5CF6', glow: '#C084FC' },
        legendary: { obsidian: '#1A171F', metal: '#D4A24C', core: '#2B2F38', shaft: '#5C3822', wrap: '#462918', cloth: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const headLen = headLength * S;
    const shaftBotY = -shaftLen * 0.48;
    const shaftTopY = shaftLen * 0.52;
    const collarY = shaftTopY + 0.036 * S;
    const bladeBaseY = collarY + 0.056 * S;

    const L = strictLayout({
        S,
        shaftLen,
        headLen,
        shaftBotY,
        shaftTopY,
        offhandY: -0.34 * S,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        rButt: 0.038 * S,
        rRivet: 0.011 * S,
        collarY,
        collarW: 0.165 * S,
        collarH: 0.115 * S,
        collarThickX: 0.072 * S,
        bladeBaseY,
        bladeWBase: 0.128 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S,
        buttSpikeLen: 0.16 * S,
        wingSpanZ: 0.215 * S,
        tipY: bladeBaseY + headLen
    });

    const matObsidian = makeMat('mat_obsidian_blade', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.46, surfaceFinish: 'glossy'
    });
    const matBrass = makeMat('mat_forged_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_charred_wood', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matWrap = makeMat('mat_leather_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_war_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_magma_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obsidian_blade) matByName.mat_obsidian_blade.color.set(p.obsidian);
        if (matByName.mat_forged_brass) matByName.mat_forged_brass.color.set(p.metal);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.core);
        if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.shaft);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.wrap);
        if (matByName.mat_war_cloth) matByName.mat_war_cloth.color.set(p.cloth);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(g);
            setDayEmissive(matByName.mat_magma_core, g, 0.38);
            setNightEmissive(matByName.mat_magma_core, g, 1.50);
        }
    });

    const shaftProfile = [
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 1.04, L.shaftBotY + 0.08 * S],
        [L.rGrip, L.offhandY - 0.10 * S],
        [L.rGrip * 1.05, L.offhandY],
        [L.rGrip, L.offhandY + 0.10 * S],
        [L.rShaft * 0.95, -0.16 * S],
        [L.rGrip * 1.06, -0.09 * S],
        [L.rGrip * 1.10, 0],
        [L.rGrip * 1.06, 0.09 * S],
        [L.rShaft * 0.98, 0.18 * S],
        [L.rShaft * 1.12, L.shaftTopY - 0.08 * S],
        [L.rShaft * 1.28, L.shaftTopY + 0.015 * S],
        [0, L.shaftTopY + 0.015 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 14, null, 28);
    animGroup.add(markNamedPart(makeMesh('spear_shaft_main', shaftGeo, matWood)));
    shaftGeo.dispose();

    const wrapPrimaryGeo = wrapRibbonOnSurface(L.rGrip * 1.06, -0.115 * S, 0.115 * S, {
        turns: 6, samples: 48, thickness: 0.008 * S, width: 0.028 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_primary', wrapPrimaryGeo, matWrap)));
    wrapPrimaryGeo.dispose();

    const wrapOffhandGeo = wrapRibbonOnSurface(L.rGrip * 1.02, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 5, samples: 40, thickness: 0.007 * S, width: 0.025 * S, embed: 0.003 * S, startDeg: 45, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_offhand', wrapOffhandGeo, matWrap)));
    wrapOffhandGeo.dispose();

    const ferruleYs = [
        ['spear_ferrule_grip_top', 0.125 * S, L.rGrip * 1.22, 0.028 * S],
        ['spear_ferrule_grip_bot', -0.125 * S, L.rGrip * 1.22, 0.028 * S],
        ['spear_ferrule_offhand_top', L.offhandY + 0.105 * S, L.rGrip * 1.18, 0.024 * S],
        ['spear_ferrule_offhand_bot', L.offhandY - 0.105 * S, L.rGrip * 1.18, 0.024 * S],
        ['spear_ferrule_mid', L.shaftTopY * 0.56, L.rShaft * 1.32, 0.036 * S]
    ];
    for (const [fName, fy, fRad, fH] of ferruleYs) {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -fH * 0.5],
            [fRad * 0.92, -fH * 0.5],
            [fRad, -fH * 0.25],
            [fRad * 1.08, 0],
            [fRad, fH * 0.25],
            [fRad * 0.92, fH * 0.5],
            [0, fH * 0.5]
        ], 12, null, 30), 0.12);
        const fMesh = makeMesh(fName, fGeo, matBrass);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S],
        [L.rButt * 0.72, -0.055 * S],
        [L.rButt * 1.12, -0.012 * S],
        [L.rButt * 1.04, 0.032 * S],
        [L.rShaft * 1.18, 0.068 * S],
        [0, 0.068 * S]
    ], 8, null, 25), 0.14);
    const buttCollar = markNamedPart(makeMesh('spear_butt_collar', buttCollarGeo, matBrass));
    buttCollar.position.set(0, L.shaftBotY + 0.010 * S, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.buttSpikeLen, L.rButt * 1.55, L.rButt * 1.90, L.rButt * 1.25, 0.36
    ), 0.16);
    const buttSpike = markNamedPart(makeMesh('spear_butt_spike', buttSpikeGeo, matObsidian));
    buttSpike.rotation.z = Math.PI;
    buttSpike.position.set(0, L.shaftBotY - 0.030 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bRiv = makeMesh(`spear_butt_rivet_${i + 1}`, rivetGeo, matIron);
        bRiv.position.set(Math.cos(ang) * L.rButt * 1.06, L.shaftBotY + 0.008 * S, Math.sin(ang) * L.rButt * 1.06);
        animGroup.add(bRiv);
    }

    const socketCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.collarThickX * 0.88, L.collarH * 1.18, L.collarW * 0.72, 0.015 * S, 2, 2.5
    ), 0.10);
    const socketCore = markNamedPart(makeMesh('spear_socket_core', socketCoreGeo, matIron));
    socketCore.position.set(0, L.collarY + 0.012 * S, 0);
    animGroup.add(socketCore);
    socketCoreGeo.dispose();

    const cw = L.collarW * 0.5;
    const ch = L.collarH * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cw * 0.52, -ch],
        [cw * 0.52, -ch],
        [cw, -ch * 0.18],
        [cw * 0.90, ch * 0.58],
        [cw * 0.44, ch * 1.08],
        [0, ch * 0.86],
        [-cw * 0.44, ch * 1.08],
        [-cw * 0.90, ch * 0.58],
        [-cw, -ch * 0.18]
    ], L.collarThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const collarMesh = markNamedPart(makeMesh('spear_collar_bolster', collarGeo, matBrass));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.022 * S, L.collarH * 0.76, L.collarW * 0.56, 0.008 * S, 2, 2.4
    ), 0.12);
    const clampMeshes = {};
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cMesh = makeMesh(`spear_collar_clamp_${tag}`, clampGeo, matIron);
        cMesh.position.set(sx * (L.collarThickX * 0.46), L.collarY + 0.008 * S, 0);
        animGroup.add(cMesh);
        clampMeshes[tag] = cMesh;
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`spear_collar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.collarThickX * 0.56), L.collarY + 0.008 * S, sz * (L.collarW * 0.20));
            animGroup.add(riv);
        }
    }
    clampGeo.dispose();

    const glyphMat = makeCanvasDecal('mat_collar_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.30, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('spear_collar_glyph_l', clampMeshes.l, glyphMat, [0.056 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('spear_collar_glyph_r', clampMeshes.r, glyphMat, [0.056 * S, 0.062 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.026 * S],
        [0.024 * S, -0.022 * S],
        [0.036 * S, 0.010 * S],
        [0.016 * S, 0.034 * S],
        [-0.018 * S, 0.024 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const asymClasp = markNamedPart(makeMesh('spear_asymmetric_clasp', claspGeo, matBrass));
    asymClasp.position.set(0, L.collarY - 0.032 * S, cw * 0.72);
    animGroup.add(asymClasp);
    claspGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.044 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.14);
    gemGeo.scale(0.85, 1.38, 0.85);
    corePivot.add(makeMesh('spear_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.3), 0.10);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`spear_core_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matBrass);
        prong.position.set(0, L.collarY + 0.046 * S, sz * 0.038 * S);
        prong.rotation.x = sz * -0.18;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.headLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34
    ), 0.18);
    const bladeMesh = markNamedPart(makeMesh('spear_blade_main', bladeGeo, matObsidian));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.headLen * 0.72, L.bladeWBase * 0.42, L.bladeWShoulder * 0.34, L.bladeThickX * 1.18, 0.30
    ), 0.12);
    const spineMesh = makeMesh('spear_blade_spine', spineGeo, matIron);
    spineMesh.position.set(0, L.bladeBaseY - 0.010 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const veinGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
            L.headLen * 0.56, L.bladeWBase * 0.16, L.bladeWShoulder * 0.12, 0.014 * S, 0.25
        ), 0.10);
        for (const sx of [-1, 1]) {
            const vein = makeMesh(`spear_blade_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
            vein.position.set(sx * (L.bladeThickX * 0.54), L.bladeBaseY + 0.028 * S, 0);
            animGroup.add(vein);
        }
        veinGeo.dispose();
    }

    const knapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.044 * S, 0.022 * S],
        [0.032 * S, 0.072 * S],
        [0.050 * S, 0.105 * S],
        [0.012 * S, 0.165 * S],
        [-0.016 * S, 0.140 * S],
        [-0.018 * S, 0.012 * S]
    ], L.bladeThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    for (const sz of [-1, 1]) {
        const knap = makeMesh(`spear_blade_knap_${sz > 0 ? 'f' : 'b'}`, knapGeo, matObsidian);
        knap.position.set(0, L.bladeBaseY + 0.036 * S, sz * (L.bladeWBase * 0.42));
        if (sz < 0) knap.rotation.y = Math.PI;
        animGroup.add(knap);
    }
    knapGeo.dispose();

    if (hasSideWings) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.018 * S],
            [L.wingSpanZ * 0.46, 0.010 * S],
            [L.wingSpanZ * 0.84, 0.088 * S],
            [L.wingSpanZ * 0.72, 0.132 * S],
            [L.wingSpanZ * 0.34, 0.072 * S],
            [0, 0.048 * S]
        ], L.bladeThickX * 0.78, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const wingClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.collarThickX * 0.76, 0.052 * S, 0.056 * S, 0.010 * S, 2, 2.4
        ), 0.12);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const wing = markNamedPart(makeMesh(`spear_wing_${tag}`, wingGeo, matObsidian));
            wing.position.set(0, L.collarY + 0.014 * S, sz * (cw * 0.76));
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);

            const wClamp = makeMesh(`spear_wing_clamp_${tag}`, wingClampGeo, matBrass);
            wClamp.position.set(0, L.collarY + 0.022 * S, sz * (cw * 0.88));
            animGroup.add(wClamp);

            for (const sx of [-1, 1]) {
                const wRiv = makeMesh(`spear_wing_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
                wRiv.position.set(sx * (L.collarThickX * 0.38), L.collarY + 0.022 * S, sz * (cw * 0.94));
                animGroup.add(wRiv);
            }
        }
        wingGeo.dispose();
        wingClampGeo.dispose();
    }
    rivetGeo.dispose();

    const tasselRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const tasselRing = makeMesh('spear_tassel_ring', tasselRingGeo, matBrass);
    tasselRing.position.set(0, L.collarY - 0.068 * S, 0.028 * S);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [0.018 * S, -0.014 * S],
        [0.022 * S, 0],
        [0.014 * S, 0.018 * S],
        [0, 0.020 * S]
    ], 10, null, 28), 0.10);
    const tasselKnot = makeMesh('spear_tassel_knot', knotGeo, matCloth);
    tasselKnot.position.set(0, L.collarY - 0.088 * S, 0.036 * S);
    animGroup.add(tasselKnot);
    knotGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.collarY - 0.092 * S, 0.036 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('spear_tassel_ribbon', [
        [0, 0, 0],
        [0.006 * S, -0.072 * S, 0.016 * S],
        [0.012 * S, -0.150 * S, 0.026 * S]
    ], [0.018 * S, 0.028 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_obsidian_spear', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
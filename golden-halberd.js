// Asset: golden_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi royal golden halberd with crescent axe blade, rear armor-piercing fluke, diamond spear spire, core_pivot gem, and skinned collar tassel.

export const meta = {
    id: 'golden_halberd',
    name: 'Golden Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed', 'polearm', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'polearm', 'paladin', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        axeHeadScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasRoyalTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Sun Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.48, axeHeadScale: 1.0, hasRoyalTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Guard Poleaxe', values: { rarity: 'rare', accentColor: '', shaftLength: 1.24, axeHeadScale: 0.82, hasRoyalTassel: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Sovereign Grand Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.72, axeHeadScale: 1.24, hasRoyalTassel: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Starlight Sentinel', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.56, axeHeadScale: 1.06, hasRoyalTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy War Halberd', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.40, axeHeadScale: 1.18, hasRoyalTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'gilded_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.24, 1.72, 1.48);
    const axeHeadScale = clamp(options.axeHeadScale, 0.82, 1.24, 1.0);
    const hasRoyalTassel = options.hasRoyalTassel !== undefined ? Boolean(options.hasRoyalTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, axeHeadScale, hasRoyalTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4A86B', blade: '#C8D4E0', core: '#2E3440', wood: '#6A492D', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#D8A24A', blade: '#B8C6DA', core: '#252936', wood: '#52342A', grip: '#3A2838', tassel: '#9C4CE0', glow: '#A371F7' },
        legendary: { gold: '#D8A648', blade: '#DCE4EC', core: '#2C313A', wood: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headS = S * axeHeadScale;
    const shaftLen = shaftLength * S;
    const yBot = -shaftLen * 0.44;
    const yHeadBase = yBot + shaftLen;
    const socketH = 0.22 * headS;
    const headCenterY = yHeadBase + socketH * 0.54;

    const L = strictLayout({
        S,
        headS,
        shaftLen,
        yBot,
        yHeadBase,
        headCenterY,
        rShaft: 0.022 * S,
        rGrip: 0.027 * S,
        gripLen: 0.25 * S,
        offhandY: -0.34 * S,
        offhandLen: 0.21 * S,
        socketW: 0.076 * headS,
        socketH,
        socketD: 0.098 * headS,
        axeThickX: 0.036 * headS,
        axeTrimThickX: 0.052 * headS,
        flukeThickX: 0.038 * headS,
        spearLen: 0.36 * headS,
        spearWBase: 0.092 * headS,
        spearWShoulder: 0.112 * headS,
        spearThickX: 0.042 * headS,
        tasselLen: Math.min(0.142 * S, 0.154)
    });

    const matGold = makeMat('mat_hlb_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBlade = makeMat('mat_hlb_blade', 'metal_hardware', { color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_hlb_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_hlb_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_hlb_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_hlb_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_hlb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hlb_gold) matByName.mat_hlb_gold.color.set(p.gold);
        if (matByName.mat_hlb_blade) matByName.mat_hlb_blade.color.set(p.blade);
        if (matByName.mat_hlb_core) matByName.mat_hlb_core.color.set(p.core);
        if (matByName.mat_hlb_wood) matByName.mat_hlb_wood.color.set(p.wood);
        if (matByName.mat_hlb_grip) matByName.mat_hlb_grip.color.set(p.grip);
        if (matByName.mat_hlb_tassel) matByName.mat_hlb_tassel.color.set(p.tassel);
        if (matByName.mat_hlb_gem) {
            matByName.mat_hlb_gem.color.set(g);
            setDayEmissive(matByName.mat_hlb_gem, g, 0.36);
            setNightEmissive(matByName.mat_hlb_gem, g, 1.45);
        }
    });

    // 1. Polearm Shaft & Butt Counterweight
    const shaftGeo = makeLatheProfile([
        [0, L.yBot],
        [L.rShaft * 1.06, L.yBot],
        [L.rShaft * 0.96, L.yBot + L.shaftLen * 0.18],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 0.98, L.yHeadBase - 0.18 * S],
        [L.rShaft * 1.14, L.yHeadBase + 0.02 * S],
        [0, L.yHeadBase + 0.02 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('halberd_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yBot - 0.088 * S],
        [0.010 * S, L.yBot - 0.072 * S],
        [0.036 * S, L.yBot - 0.026 * S],
        [0.044 * S, L.yBot - 0.004 * S],
        [0.034 * S, L.yBot + 0.032 * S],
        [0.028 * S, L.yBot + 0.056 * S],
        [0, L.yBot + 0.056 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('halberd_butt_cap', buttCollarGeo, matGold)));
    buttCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.yBot - 0.185 * S],
        [0.020 * S, L.yBot - 0.105 * S],
        [0.028 * S, L.yBot - 0.076 * S],
        [0, L.yBot - 0.076 * S]
    ], 6)), 0.14);
    animGroup.add(markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matBlade)));
    buttSpikeGeo.dispose();

    // 2. Primary Ergonomic Grip at [0, 0, 0] + Secondary Offhand Grip
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'halberd_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const offSleeveGeo = makeLatheProfile([
        [0, L.offhandY - L.offhandLen * 0.5],
        [L.rGrip * 0.94, L.offhandY - L.offhandLen * 0.5],
        [L.rGrip * 1.0, L.offhandY],
        [L.rGrip * 0.94, L.offhandY + L.offhandLen * 0.5],
        [0, L.offhandY + L.offhandLen * 0.5]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('halberd_offhand_grip', offSleeveGeo, matGrip)));
    offSleeveGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.01, L.offhandY - L.offhandLen * 0.44, L.offhandY + L.offhandLen * 0.44, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('halberd_offhand_wrap', offWrapGeo, matCore));
    offWrapGeo.dispose();

    for (const [idx, yBand] of [
        L.offhandY - L.offhandLen * 0.52,
        L.offhandY + L.offhandLen * 0.52,
        L.yHeadBase - 0.24 * S
    ].entries()) {
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yBand - 0.018 * S],
            [L.rShaft * 1.38, yBand - 0.018 * S],
            [L.rShaft * 1.54, yBand],
            [L.rShaft * 1.38, yBand + 0.018 * S],
            [0, yBand + 0.018 * S]
        ], 12), 0.12);
        animGroup.add(makeMesh(`halberd_shaft_band_${idx + 1}`, bandGeo, matGold));
        bandGeo.dispose();
    }

    // 3. Sculpted Lotus Collar & Royal Socket Head
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yHeadBase - 0.072 * headS],
        [0.032 * headS, L.yHeadBase - 0.068 * headS],
        [0.044 * headS, L.yHeadBase - 0.036 * headS],
        [0.036 * headS, L.yHeadBase - 0.012 * headS],
        [0.064 * headS, L.yHeadBase + 0.022 * headS],
        [0.056 * headS, L.yHeadBase + 0.042 * headS],
        [0, L.yHeadBase + 0.042 * headS]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('halberd_neck_collar', collarGeo, matGold)));
    collarGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.014 * headS, 2, 2.45), 0.12);
    const socketMesh = markNamedPart(makeMesh('halberd_head_socket', socketGeo, matCore));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [idx, yCap] of [L.headCenterY - L.socketH * 0.42, L.headCenterY + L.socketH * 0.42].entries()) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 1.20, 0.034 * headS, L.socketD * 1.14, 0.010 * headS, 2, 2.4), 0.14);
        const cap = makeMesh(`halberd_socket_crown_${idx === 0 ? 'bot' : 'top'}`, capGeo, matGold);
        cap.position.set(0, yCap, 0);
        animGroup.add(cap);
        capGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_hlb_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.gold;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang - 0.14) * w * 0.24, h * 0.5 + Math.sin(ang - 0.14) * h * 0.24);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * h * 0.38);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang + 0.14) * w * 0.24, h * 0.5 + Math.sin(ang + 0.14) * h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35 });

    mountSurfaceDecal('halberd_crest_l', socketMesh, crestMat, [0.068 * headS, 0.098 * headS], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('halberd_crest_r', socketMesh, crestMat, [0.068 * headS, 0.098 * headS], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Chunky Crescent Axe Blade (+Z) + Gilded Cheek Filigree
    const axePts = [
        [0.025 * headS, 0.092 * headS],
        [0.115 * headS, 0.125 * headS],
        [0.215 * headS, 0.210 * headS],
        [0.278 * headS, 0.228 * headS],
        [0.326 * headS, 0.115 * headS],
        [0.338 * headS, -0.015 * headS],
        [0.308 * headS, -0.142 * headS],
        [0.238 * headS, -0.238 * headS],
        [0.168 * headS, -0.205 * headS],
        [0.118 * headS, -0.118 * headS],
        [0.025 * headS, -0.090 * headS]
    ];
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, L.axeThickX, 0.013 * headS, {
        axis: 'x', cornerRadius: 0.012 * headS, bevelSegments: 2
    }), 0.16);
    const axeMesh = markNamedPart(makeMesh('halberd_axe_blade', axeGeo, matBlade));
    axeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(axeMesh);
    axeGeo.dispose();

    const axeTrimPts = [
        [0.022 * headS, 0.105 * headS],
        [0.132 * headS, 0.140 * headS],
        [0.208 * headS, 0.172 * headS],
        [0.188 * headS, 0.088 * headS],
        [0.198 * headS, 0.0],
        [0.184 * headS, -0.092 * headS],
        [0.195 * headS, -0.172 * headS],
        [0.122 * headS, -0.132 * headS],
        [0.022 * headS, -0.102 * headS]
    ];
    const axeTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeTrimPts, L.axeTrimThickX, 0.010 * headS, {
        axis: 'x', cornerRadius: 0.010 * headS, bevelSegments: 2
    }), 0.15);
    const axeTrimMesh = markNamedPart(makeMesh('halberd_axe_gold_guard', axeTrimGeo, matGold));
    axeTrimMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(axeTrimMesh);
    axeTrimGeo.dispose();

    // 5. Rear Armor-Piercing Fluke (-Z) + Bolster
    const flukePts = [
        [-0.022 * headS, 0.068 * headS],
        [-0.105 * headS, 0.072 * headS],
        [-0.195 * headS, 0.032 * headS],
        [-0.242 * headS, -0.048 * headS],
        [-0.175 * headS, -0.026 * headS],
        [-0.102 * headS, -0.048 * headS],
        [-0.022 * headS, -0.062 * headS]
    ];
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThickX, 0.011 * headS, {
        axis: 'x', cornerRadius: 0.009 * headS, bevelSegments: 2
    }), 0.15);
    const flukeMesh = markNamedPart(makeMesh('halberd_rear_fluke', flukeGeo, matBlade));
    flukeMesh.position.set(0, L.headCenterY + 0.012 * headS, 0);
    animGroup.add(flukeMesh);
    flukeGeo.dispose();

    const flukeBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.axeTrimThickX * 1.04, 0.128 * headS, 0.068 * headS, 0.012 * headS, 2, 2.4), 0.14);
    const flukeBolster = markNamedPart(makeMesh('halberd_fluke_bolster', flukeBolsterGeo, matGold));
    flukeBolster.position.set(0, L.headCenterY + 0.008 * headS, -0.062 * headS);
    animGroup.add(flukeBolster);
    flukeBolsterGeo.dispose();

    // 6. Chunky Rivets & Core Pivot Energy Gem
    const rivetGeo = new THREE.SphereGeometry(0.011 * headS, 8, 6);
    const rivetCoords = [
        [0.095 * headS, 0.088 * headS],
        [0.145 * headS, 0.0],
        [0.095 * headS, -0.088 * headS],
        [-0.072 * headS, 0.032 * headS],
        [-0.072 * headS, -0.024 * headS]
    ];
    for (const [rIdx, [rz, ry]] of rivetCoords.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`halberd_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.axeTrimThickX * 0.52), L.headCenterY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const coreBezelGeo = new THREE.TorusGeometry(0.036 * headS, 0.010 * headS, 8, 16);
    const coreBezel = markNamedPart(makeMesh('halberd_core_bezel', coreBezelGeo, matGold));
    coreBezel.position.set(0, L.headCenterY, 0.132 * headS);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0.132 * headS], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * headS, 0)), 0.12);
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Vertical Diamond Spear Spire (+Y) & Cross-Wings
    const spearBaseY = L.headCenterY + L.socketH * 0.48;
    const wingPts = [
        [-0.095 * headS, 0.012 * headS],
        [-0.045 * headS, -0.018 * headS],
        [0, -0.024 * headS],
        [0.045 * headS, -0.018 * headS],
        [0.095 * headS, 0.012 * headS],
        [0.072 * headS, 0.042 * headS],
        [0, 0.028 * headS],
        [-0.072 * headS, 0.042 * headS]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.062 * headS, 0.009 * headS, {
        axis: 'x', cornerRadius: 0.008 * headS, bevelSegments: 2
    }), 0.14);
    const spearWings = markNamedPart(makeMesh('halberd_spear_wings', wingGeo, matGold));
    spearWings.position.set(0, spearBaseY + 0.014 * headS, 0);
    animGroup.add(spearWings);
    wingGeo.dispose();

    const spearRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: headS, length: L.spearLen, widthBase: L.spearWBase, widthShoulder: L.spearWShoulder,
        thickX: L.spearThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'halberd_spear_spire'
    });
    spearRes.group.position.set(0, spearBaseY + 0.022 * headS, 0);
    animGroup.add(markNamedPart(spearRes.group));

    // 8. Optional Skinned Royal Collar Tassel (Structure Knob)
    if (hasRoyalTassel) {
        const sashGeo = makeLatheProfile([
            [0, L.yHeadBase - 0.108 * S],
            [0.036 * S, L.yHeadBase - 0.108 * S],
            [0.044 * S, L.yHeadBase - 0.088 * S],
            [0.036 * S, L.yHeadBase - 0.068 * S],
            [0, L.yHeadBase - 0.068 * S]
        ], 12);
        animGroup.add(markNamedPart(makeMesh('halberd_collar_sash', sashGeo, matTassel)));
        sashGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('halberd_tassel_ring', ringGeo, matGold);
        tasselRing.position.set(0, L.yHeadBase - 0.095 * S, 0.042 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yHeadBase - 0.104 * S, 0.046 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_royal_tassel', [
            [0, 0, 0],
            [0.006 * S, -L.tasselLen * 0.48, 0.014 * S],
            [0.012 * S, -L.tasselLen, 0.022 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Sockets & Analytical Colliders
    const tipY = spearBaseY + 0.022 * headS + spearRes.tipY;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_halberd_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([socketMesh, axeMesh, flukeMesh], { name: 'col_halberd_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
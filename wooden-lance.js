// Asset: wooden_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi medieval wooden jousting lance with fluted hardwood shaft, conical vamplate, crystal lantern collar & skinned pennant.

export const meta = {
    id: 'wooden_lance',
    name: 'Wooden Jousting Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'jousting_polearm', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'wooden', 'jousting', 'knight', 'medieval', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.52, step: 0.08 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.115, max: 0.205, step: 0.015 },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tourney Oak Lance', values: { rarity: 'rare', accentColor: '', shaftLength: 1.24, vamplateRadius: 0.155, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Practice Lance', values: { rarity: 'common', accentColor: '', shaftLength: 0.96, vamplateRadius: 0.115, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Champion Lance', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.52, vamplateRadius: 0.205, hasPennant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlit Jousting Lance', values: { rarity: 'legendary', accentColor: '#00E5FF', shaftLength: 1.32, vamplateRadius: 0.165, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Buckler Lance', values: { rarity: 'common', accentColor: '#FF9E2C', shaftLength: 1.12, vamplateRadius: 0.190, hasPennant: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jousting_warhorse_mount', 'aegis_kite_shield', 'tournament_knight_helm', 'golden_vinyl_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeDiamondBlade, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.96, 1.52, 1.24);
    const vamplateRadius = clamp(options.vamplateRadius, 0.115, 0.205, 0.155);
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, vamplateRadius, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#9C6B3F', woodDark: '#6B4425', iron: '#444C58', steel: '#AEB9C6', brass: '#B88D48', grip: '#543622', pennant: '#3B8C5A', glow: '#FF9E2C' },
        rare: { wood: '#8F5E34', woodDark: '#59361C', iron: '#3A414A', steel: '#C2CEDB', brass: '#D4A24C', grip: '#4A2F1D', pennant: '#2F6FD6', glow: '#38B6FF' },
        legendary: { wood: '#7D4E2A', woodDark: '#482814', iron: '#2F3440', steel: '#DCE4EE', brass: '#E2B356', grip: '#5A2C24', pennant: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        buttLen: 0.24 * S,
        rButt: 0.056 * S,
        vamplateH: 0.20 * S,
        rVamplate: vamplateRadius * S,
        cageH: 0.115 * S,
        rCage: 0.058 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.068 * S,
        rShaftTip: 0.023 * S,
        tipFerruleH: 0.11 * S,
        tipBladeH: 0.22 * S,
        pennantLen: 0.15 * S
    });

    const matWood = makeMat('mat_lance_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_lance_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_lance_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_lance_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_lance_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matPennant = makeMat('mat_lance_pennant', 'cloth_accent', { color: pal.pennant, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_wood) matByName.mat_lance_wood.color.set(p.wood);
        if (matByName.mat_lance_wood_dark) matByName.mat_lance_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lance_iron) matByName.mat_lance_iron.color.set(p.iron);
        if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
        if (matByName.mat_lance_brass) matByName.mat_lance_brass.color.set(p.brass);
        if (matByName.mat_lance_grip) matByName.mat_lance_grip.color.set(p.grip);
        if (matByName.mat_lance_pennant) matByName.mat_lance_pennant.color.set(p.pennant);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.30);
            setNightEmissive(matByName.mat_lance_gem, g, 1.45);
        }
    });

    const segMed = lodSeg(16, 10);
    const segSm = lodSeg(12, 8);

    // 1. Ergonomic leather-wrapped grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Heavy wooden counterweight butt-stock (-Y)
    const buttTopY = gripRes.pommelBottomY + 0.018 * S;
    const buttBotY = buttTopY - L.buttLen;
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY],
        [L.rButt * 0.62, buttBotY],
        [L.rButt * 0.96, buttBotY + L.buttLen * 0.18],
        [L.rButt, buttBotY + L.buttLen * 0.42],
        [L.rButt * 0.86, buttBotY + L.buttLen * 0.72],
        [L.rGrip * 1.18, buttTopY],
        [0, buttTopY]
    ], segMed), 0.08);
    animGroup.add(markNamedPart(makeMesh('lance_butt_stock', buttGeo, matWood)));
    buttGeo.dispose();

    const buttBandY = buttBotY + L.buttLen * 0.36;
    const buttBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBandY - 0.022 * S],
        [L.rButt * 1.07, buttBandY - 0.022 * S],
        [L.rButt * 1.10, buttBandY],
        [L.rButt * 1.07, buttBandY + 0.022 * S],
        [0, buttBandY + 0.022 * S]
    ], segMed), 0.12);
    animGroup.add(markNamedPart(makeMesh('lance_butt_band', buttBandGeo, matIron)));
    buttBandGeo.dispose();

    const buttFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY - 0.048 * S],
        [L.rButt * 0.34, buttBotY - 0.036 * S],
        [L.rButt * 0.68, buttBotY - 0.010 * S],
        [L.rButt * 0.72, buttBotY + 0.012 * S],
        [0, buttBotY + 0.012 * S]
    ], segSm), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_butt_finial', buttFinialGeo, matBrass)));
    buttFinialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`butt_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rButt * 1.07, buttBandY, Math.sin(ang) * L.rButt * 1.07);
        animGroup.add(riv);
    }

    // 3. Conical Vamplate Handguard (+Y above grip)
    const vampBotY = gripRes.topY - 0.014 * S;
    const vampTopY = vampBotY + L.vamplateH;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vampBotY - 0.012 * S],
        [L.rGrip * 1.48, vampBotY - 0.012 * S],
        [L.rGrip * 1.62, vampBotY + 0.026 * S],
        [L.rGrip * 1.42, vampBotY + 0.042 * S],
        [0, vampBotY + 0.042 * S]
    ], segSm), 0.12);
    animGroup.add(markNamedPart(makeMesh('vamplate_neck_collar', neckGeo, matIron)));
    neckGeo.dispose();

    const vampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vampBotY + 0.016 * S],
        [L.rVamplate * 0.94, vampBotY + 0.010 * S],
        [L.rVamplate, vampBotY + 0.026 * S],
        [L.rVamplate * 0.88, vampBotY + L.vamplateH * 0.34],
        [L.rVamplate * 0.62, vampBotY + L.vamplateH * 0.68],
        [L.rCage * 1.08, vampTopY],
        [0, vampTopY]
    ], segMed), 0.14);
    const vampMesh = markNamedPart(makeMesh('lance_vamplate', vampGeo, matWoodDark));
    animGroup.add(vampMesh);
    vampGeo.dispose();

    const vampRimGeo = new THREE.TorusGeometry(L.rVamplate * 0.97, 0.014 * S, 8, segMed);
    const vampRim = markNamedPart(makeMesh('vamplate_rim', vampRimGeo, matBrass));
    vampRim.rotation.x = Math.PI * 0.5;
    vampRim.position.set(0, vampBotY + 0.022 * S, 0);
    animGroup.add(vampRim);
    vampRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * L.rVamplate * 0.92, vampBotY + 0.024 * S, Math.sin(ang) * L.rVamplate * 0.92];
        const pB = [Math.cos(ang) * L.rCage * 1.02, vampTopY - 0.008 * S, Math.sin(ang) * L.rCage * 1.02];
        makeStrutBetween(`vamplate_rib_${i}`, pA, pB, [0.012 * S, 0.009 * S], matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
    }
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`vamplate_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(ang) * L.rVamplate * 0.84, vampBotY + L.vamplateH * 0.24, Math.sin(ang) * L.rVamplate * 0.84);
        animGroup.add(riv);
    }

    // Heraldic crest plate + 256px decal on +Z vamplate front face
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.096 * S, 0.028 * S, 0.010 * S, 2, 2.5));
    const crestPlate = markNamedPart(makeMesh('vamplate_crest_plate', crestPlateGeo, matBrass));
    crestPlate.position.set(0, vampBotY + L.vamplateH * 0.52, L.rVamplate * 0.72);
    crestPlate.rotation.x = -0.38;
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.pennant;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.22);
        ctx2d.lineTo(w * 0.84, h * 0.22);
        ctx2d.lineTo(w * 0.50, h * 0.82);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.66);
        ctx2d.lineTo(w * 0.36, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('vamplate_crest_decal', crestPlate, crestMat, [0.068 * S, 0.074 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Open 4-Strut Brass Lantern Collar + Rotating Energy Core
    const cageBotY = vampTopY - 0.010 * S;
    const cageTopY = cageBotY + L.cageH;
    const cageRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCage * 1.18, 0],
        [L.rCage * 1.24, 0.015 * S],
        [L.rCage * 1.18, 0.030 * S],
        [0, 0.030 * S]
    ], segMed), 0.14);
    const cageBot = markNamedPart(makeMesh('core_cage_bot', cageRingGeo, matBrass));
    cageBot.position.set(0, cageBotY, 0);
    animGroup.add(cageBot);
    const cageTop = markNamedPart(makeMesh('core_cage_top', cageRingGeo, matBrass));
    cageTop.position.set(0, cageTopY - 0.016 * S, 0);
    animGroup.add(cageTop);
    cageRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rx = Math.cos(ang) * L.rCage * 1.06;
        const rz = Math.sin(ang) * L.rCage * 1.06;
        makeStrutBetween(`core_cage_strut_${i}`, [rx, cageBotY + 0.015 * S, rz], [rx, cageTopY + 0.004 * S, rz], 0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cageBotY + L.cageH * 0.54, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: roleProfile.enableEnergyCore ? 18 : 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('lance_core_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Tapered Hardwood Lance Shaft + Spiral Tournament Ribbon + Iron Bands
    const shaftBotY = cageTopY + 0.002 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const evalShaftR = (t) => L.rShaftBase * (1 - t) + L.rShaftTip * t;

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftBotY],
        [L.rShaftBase * 1.04, shaftBotY],
        [L.rShaftBase * 1.06, shaftBotY + L.shaftLen * 0.06],
        [evalShaftR(0.25) * 1.03, shaftBotY + L.shaftLen * 0.25],
        [evalShaftR(0.55), shaftBotY + L.shaftLen * 0.55],
        [evalShaftR(0.82), shaftBotY + L.shaftLen * 0.82],
        [L.rShaftTip * 1.04, shaftTopY],
        [0, shaftTopY]
    ], segMed), 0.08);
    animGroup.add(markNamedPart(makeMesh('lance_wood_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface((_y, t) => evalShaftR(0.08 + t * 0.78), shaftBotY + L.shaftLen * 0.08, shaftBotY + L.shaftLen * 0.86, {
        turns: 3.5, samples: 44, thickness: 0.008 * S, width: 0.034 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('lance_spiral_wrap', spiralGeo, matWoodDark)));
    spiralGeo.dispose();

    const bandFracs = [0.05, 0.42, 0.78];
    bandFracs.forEach((f, idx) => {
        const by = shaftBotY + L.shaftLen * f;
        const rB = evalShaftR(f) * 1.12;
        const bandH = (idx === 0 ? 0.044 : 0.034) * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, by - bandH * 0.5],
            [rB, by - bandH * 0.5],
            [rB * 1.04, by],
            [rB, by + bandH * 0.5],
            [0, by + bandH * 0.5]
        ], segSm), 0.14);
        animGroup.add(markNamedPart(makeMesh(`shaft_band_${idx}`, bandGeo, idx === 1 ? matBrass : matIron)));
        bandGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`band_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * rB * 1.01, by, 0);
            animGroup.add(riv);
        }
    });

    // Asymmetric side lance-rest hook (arret) on -X lower shaft
    const hookY = shaftBotY + L.shaftLen * 0.16;
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.034 * S, 0.010 * S, 2, 2.5));
    const hookMesh = markNamedPart(makeMesh('lance_rest_hook', hookGeo, matIron));
    hookMesh.position.set(-(evalShaftR(0.16) + 0.010 * S), hookY, 0);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // 6. Socketed Iron Tip Ferrule + Crossed Faceted Jousting Spearhead
    const ferruleBotY = shaftTopY - 0.022 * S;
    const ferruleTopY = ferruleBotY + L.tipFerruleH;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, ferruleBotY],
        [L.rShaftTip * 1.24, ferruleBotY],
        [L.rShaftTip * 1.32, ferruleBotY + L.tipFerruleH * 0.25],
        [L.rShaftTip * 1.12, ferruleBotY + L.tipFerruleH * 0.72],
        [L.rShaftTip * 1.28, ferruleTopY - 0.012 * S],
        [L.rShaftTip * 0.96, ferruleTopY],
        [0, ferruleTopY]
    ], segSm), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_tip_ferrule', ferruleGeo, matIron)));
    ferruleGeo.dispose();

    const tipBaseY = ferruleTopY - 0.016 * S;
    const tipMainGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.tipBladeH, 0.044 * S, 0.064 * S, 0.030 * S, 0.72), 0.16);
    const tipMain = markNamedPart(makeMesh('lance_tip_blade_main', tipMainGeo, matSteel));
    tipMain.position.set(0, tipBaseY, 0);
    animGroup.add(tipMain);
    tipMainGeo.dispose();

    const tipCrossGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.tipBladeH * 0.92, 0.036 * S, 0.052 * S, 0.024 * S, 0.70), 0.15);
    const tipCross = markNamedPart(makeMesh('lance_tip_blade_cross', tipCrossGeo, matBrass));
    tipCross.position.set(0, tipBaseY + 0.004 * S, 0);
    tipCross.rotation.y = Math.PI * 0.5;
    animGroup.add(tipCross);
    tipCrossGeo.dispose();

    // 7. Optional Skinned Heraldic Pennant Banner (<= 0.16m)
    if (hasPennant) {
        const penY = shaftBotY + L.shaftLen * 0.84;
        const rPen = evalShaftR(0.84);
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.044 * S, 0.008 * S, 2, 2.5));
        const bracket = markNamedPart(makeMesh('pennant_bracket', bracketGeo, matBrass));
        bracket.position.set(0, penY, rPen + 0.010 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        for (const dy of [-0.022 * S, 0.022 * S]) {
            const ring = makeMesh(`pennant_ring_${dy > 0 ? 'top' : 'bot'}`, ringGeo, matBrass);
            ring.rotation.y = Math.PI * 0.5;
            ring.position.set(0, penY + dy, rPen + 0.028 * S);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, penY, rPen + 0.028 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-35, 35] }
        }));
        const pennant = makeSkinnedTube('lance_pennant', [
            [0, 0, 0],
            [0.008 * S, -0.026 * S, L.pennantLen * 0.48],
            [0.014 * S, -0.056 * S, L.pennantLen]
        ], [0.028 * S, 0.022 * S, 0.008 * S], matPennant, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0]
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-30, 30] } });
        }
    }

    rivetGeo.dispose();

    // 8. Standard Handheld Weapon Sockets & Analytical Collider
    const tipTopY = tipBaseY + L.tipBladeH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, buttBotY + L.buttLen * 0.52, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
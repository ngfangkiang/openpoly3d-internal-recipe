// Asset: steel_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi royal steel jousting lance with flared vamplate, fluted steel cone, diamond spearhead & optional skinned heraldic pennant.
export const meta = {
    id: 'steel_lance',
    name: 'Steel Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'polearm', 'knight', 'paladin', 'steel', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.02, min: 0.78, max: 1.24, step: 0.06 },
        vamplateWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Steel Lance', values: { rarity: 'rare', accentColor: '', lanceLength: 1.02, vamplateWidth: 0.34, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Cavalry Spear', values: { rarity: 'common', accentColor: '', lanceLength: 0.78, vamplateWidth: 0.24, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tournament Grand Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.24, vamplateWidth: 0.44, hasPennant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Joust Lance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.08, vamplateWidth: 0.34, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Breaker', values: { rarity: 'common', accentColor: '#FF9E2C', lanceLength: 0.90, vamplateWidth: 0.42, hasPennant: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knight_heater_shield', 'tournament_warhorse', 'paladin_helm', 'jousting_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.78, 1.24, 1.02);
    const vamplateWidth = clamp(options.vamplateWidth, 0.24, 0.44, 0.34);
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, vamplateWidth, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#BCC6D2', trim: '#7A8594', core: '#363D47', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        rare: { steel: '#C8D4E0', trim: '#D4A24C', core: '#2E3540', grip: '#4E3320', cloth: '#2F6FD6', glow: '#38B6FF' },
        epic: { steel: '#BAC4D8', trim: '#6D5894', core: '#252936', grip: '#3A2838', cloth: '#7C4DFF', glow: '#A371F7' },
        legendary: { steel: '#DCE4EE', trim: '#D9A74A', core: '#2C313A', grip: '#5A3A22', cloth: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const buttLen = 0.28 * S;
    const vamplateH = 0.26 * S;
    const coneLen = lanceLength * 0.72 * S;
    const tipLen = lanceLength * 0.28 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.025 * S,
        buttLen,
        rButt: 0.044 * S,
        rVamplate: vamplateWidth * 0.5 * S,
        vamplateH,
        rConeBase: 0.072 * S,
        rConeTop: 0.028 * S,
        coneLen,
        tipLen,
        hasPennant
    });

    const matSteel = makeMat('mat_lance_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_lance_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_lance_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_lance_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_core) matByName.mat_lance_core.color.set(p.core);
        if (matByName.mat_lance_grip) matByName.mat_lance_grip.color.set(p.grip);
        if (matByName.mat_lance_cloth) matByName.mat_lance_cloth.color.set(p.cloth);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.32);
            setNightEmissive(matByName.mat_lance_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'lance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const buttStartY = gripRes.pommelBottomY + 0.024 * S;
    const buttEndY = gripRes.pommelBottomY - L.buttLen;
    const buttShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttEndY],
        [0.014 * S, buttEndY + 0.018 * S],
        [L.rButt * 1.12, buttEndY + 0.068 * S],
        [L.rButt * 1.24, buttEndY + 0.115 * S],
        [L.rButt * 0.78, buttEndY + 0.165 * S],
        [L.rGrip * 1.14, buttStartY - 0.02 * S],
        [L.rGrip * 1.05, buttStartY],
        [0, buttStartY]
    ], lodSeg(12, 8)), 0.12);
    const buttShaft = markNamedPart(makeMesh('lance_counterweight', buttShaftGeo, matSteel));
    animGroup.add(buttShaft);
    buttShaftGeo.dispose();

    const buttBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttEndY + 0.102 * S],
        [L.rButt * 1.32, buttEndY + 0.106 * S],
        [L.rButt * 1.32, buttEndY + 0.130 * S],
        [0, buttEndY + 0.134 * S]
    ], lodSeg(16, 10)), 0.10);
    animGroup.add(makeMesh('lance_butt_collar', buttBandGeo, matTrim));
    buttBandGeo.dispose();

    const buttFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, -0.055 * S],
        [L.rButt * 1.38, -0.024 * S],
        [L.rButt * 1.44, 0.030 * S],
        [0.012 * S, 0.052 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`lance_butt_fin_${i}`, buttFinGeo, matCore);
        fin.position.set(0, buttEndY + 0.088 * S, 0);
        fin.rotation.y = (i * Math.PI) * 0.5;
        animGroup.add(fin);
    }
    buttFinGeo.dispose();

    const vamplateBotY = gripRes.topY + 0.006 * S;
    const vamplateTopY = vamplateBotY + L.vamplateH;

    const innerTangGeo = makeLatheProfile([
        [0, gripRes.topY - 0.025 * S],
        [L.rGrip * 1.42, gripRes.topY - 0.020 * S],
        [L.rGrip * 1.50, vamplateBotY + 0.055 * S],
        [L.rConeBase * 0.92, vamplateTopY + 0.030 * S],
        [0, vamplateTopY + 0.030 * S]
    ], lodSeg(12, 8));
    animGroup.add(makeMesh('vamplate_inner_core', innerTangGeo, matCore));
    innerTangGeo.dispose();

    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateBotY + 0.026 * S],
        [L.rGrip * 1.18, vamplateBotY + 0.026 * S],
        [L.rVamplate * 0.86, vamplateBotY + 0.012 * S],
        [L.rVamplate, vamplateBotY],
        [L.rVamplate * 1.03, vamplateBotY + 0.022 * S],
        [L.rVamplate * 0.82, vamplateBotY + L.vamplateH * 0.34],
        [L.rVamplate * 0.60, vamplateBotY + L.vamplateH * 0.68],
        [L.rConeBase * 1.16, vamplateTopY],
        [0, vamplateTopY]
    ], lodSeg(16, 12)), 0.14);
    const vamplateMesh = markNamedPart(makeMesh('lance_vamplate', vamplateGeo, matSteel));
    animGroup.add(vamplateMesh);
    vamplateGeo.dispose();

    const rimTorusGeo = new THREE.TorusGeometry(L.rVamplate * 0.99, 0.012 * S, 8, lodSeg(24, 14));
    const rimMesh = makeMesh('vamplate_rear_rim', rimTorusGeo, matTrim);
    rimMesh.position.set(0, vamplateBotY + 0.012 * S, 0);
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimTorusGeo.dispose();

    const frontCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateTopY - 0.022 * S],
        [L.rConeBase * 1.28, vamplateTopY - 0.018 * S],
        [L.rConeBase * 1.32, vamplateTopY + 0.026 * S],
        [L.rConeBase * 1.14, vamplateTopY + 0.048 * S],
        [0, vamplateTopY + 0.048 * S]
    ], lodSeg(12, 8)), 0.12);
    const frontCollar = markNamedPart(makeMesh('vamplate_front_collar', frontCollarGeo, matTrim));
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rVamplate * 0.96, 0.018 * S],
        [L.rVamplate * 1.06, 0.026 * S],
        [L.rVamplate * 0.86, L.vamplateH * 0.36],
        [L.rVamplate * 0.65, L.vamplateH * 0.70],
        [L.rConeBase * 1.24, L.vamplateH - 0.008 * S],
        [L.rConeBase * 1.04, L.vamplateH - 0.008 * S],
        [L.rVamplate * 0.74, L.vamplateH * 0.34]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`vamplate_rib_${i}`, ribGeo, matCore);
        rib.position.set(0, vamplateBotY, 0);
        rib.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const riv = makeMesh(`vamplate_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * L.rVamplate * 0.94, vamplateBotY + 0.042 * S, Math.sin(ang) * L.rVamplate * 0.94);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.092 * S, 0.084 * S, 0.008 * S, 2, 2.4), 0.12);
    const escutcheon = markNamedPart(makeMesh('vamplate_escutcheon', escutcheonGeo, matCore));
    escutcheon.position.set(L.rConeBase * 1.24, vamplateTopY + 0.010 * S, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.80, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.85);
        ctx2d.lineTo(w * 0.20, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.64, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.36, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('lance_crest_decal', escutcheon, crestMat, [0.068 * S, 0.074 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.032 * S, 0.010 * S, 2, 2.5), 0.12);
    const bezel = makeMesh('lance_core_bezel', bezelGeo, matCore);
    bezel.position.set(0, vamplateTopY + 0.012 * S, L.rConeBase * 1.22);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, vamplateTopY + 0.012 * S, L.rConeBase * 1.38], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('lance_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const coneBotY = vamplateTopY + 0.020 * S;
    const coneTopY = coneBotY + L.coneLen;
    const rBand1 = L.rConeBase * 0.74 + L.rConeTop * 0.26;
    const rBand2 = L.rConeBase * 0.36 + L.rConeTop * 0.64;

    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, coneBotY],
        [L.rConeBase, coneBotY],
        [rBand1, coneBotY + L.coneLen * 0.34],
        [rBand2, coneBotY + L.coneLen * 0.68],
        [L.rConeTop, coneTopY],
        [0, coneTopY]
    ], lodSeg(12, 8)), 0.14);
    const coneMesh = markNamedPart(makeMesh('lance_main_cone', coneGeo, matSteel));
    animGroup.add(coneMesh);
    coneGeo.dispose();

    for (const [idx, frac, rAt] of [[0, 0.34, rBand1], [1, 0.68, rBand2]]) {
        const yB = coneBotY + L.coneLen * frac;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yB - 0.022 * S],
            [rAt + 0.010 * S, yB - 0.016 * S],
            [rAt + 0.012 * S, yB + 0.016 * S],
            [0, yB + 0.022 * S]
        ], lodSeg(12, 8)), 0.12);
        animGroup.add(makeMesh(`lance_band_${idx}`, bandGeo, matTrim));
        bandGeo.dispose();
    }

    const fluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rConeBase * 0.86, 0.032 * S],
        [L.rConeBase * 1.07, 0.048 * S],
        [L.rConeTop * 1.18, L.coneLen - 0.024 * S],
        [L.rConeTop * 0.85, L.coneLen - 0.016 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    for (let i = 0; i < 4; i++) {
        const flute = makeMesh(`lance_flute_${i}`, fluteGeo, matCore);
        flute.position.set(0, coneBotY, 0);
        flute.rotation.y = (i * Math.PI) * 0.5;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const tipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, coneTopY - 0.024 * S],
        [L.rConeTop * 1.38, coneTopY - 0.018 * S],
        [L.rConeTop * 1.46, coneTopY + 0.022 * S],
        [L.rConeTop * 1.18, coneTopY + 0.042 * S],
        [0, coneTopY + 0.042 * S]
    ], lodSeg(12, 8)), 0.12);
    const tipCollar = markNamedPart(makeMesh('lance_tip_collar', tipCollarGeo, matTrim));
    animGroup.add(tipCollar);
    tipCollarGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.tipLen, L.rConeTop * 2.55, L.rConeTop * 3.05, L.rConeTop * 1.65, 0.32
    ), 0.16);
    const tipBlade = markNamedPart(makeMesh('lance_tip_blade', bladeGeo, matSteel));
    tipBlade.position.set(0, coneTopY + 0.016 * S, 0);
    animGroup.add(tipBlade);
    bladeGeo.dispose();

    if (L.hasPennant) {
        const pennantY = coneBotY + L.coneLen * 0.68;
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.10);
        const lug = makeMesh('pennant_lug', lugGeo, matCore);
        lug.position.set(0, pennantY, -(rBand2 + 0.016 * S));
        animGroup.add(lug);
        lugGeo.dispose();

        const pRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
        for (const [idx, dy] of [[0, -0.014 * S], [1, 0.014 * S]]) {
            const pRing = makeMesh(`pennant_ring_${idx}`, pRingGeo, matTrim);
            pRing.position.set(0, pennantY + dy, -(rBand2 + 0.034 * S));
            pRing.rotation.y = Math.PI * 0.5;
            animGroup.add(pRing);
        }
        pRingGeo.dispose();

        const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, pennantY, -(rBand2 + 0.034 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-45, 45] }
        }));
        const pennant = makeSkinnedTube('lance_pennant', [
            [0, 0, 0],
            [0.014 * S, -0.038 * S, -0.105 * S],
            [-0.012 * S, -0.088 * S, -0.215 * S],
            [0.010 * S, -0.145 * S, -0.310 * S]
        ], [0.056 * S, 0.068 * S, 0.046 * S, 0.012 * S], matCloth, {
            boneCount: 3, bonePrefix: 'pennant', parent: pennantPivot, profile: 'ribbon', aspect: 0.16, normalHint: [1, 0, 0]
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-40, 40] } });
        }

        const buttRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const buttRing = makeMesh('lance_pommel_ring', buttRingGeo, matTrim);
        buttRing.position.set(0, buttEndY - 0.010 * S, 0);
        animGroup.add(buttRing);
        buttRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, buttEndY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('lance_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.138 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipTopY = coneTopY + 0.016 * S + L.tipLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.145 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: iron_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Chunky Iron Rapier: Spiral Grip, Swept/Cup Hilt, Pas d'Ane, Faceted Diamond Blade & Skinned Tassel

export const meta = {
    id: 'iron_rapier',
    name: 'Iron Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'fencing_thrust', 'swept_hilt'],
    sceneTags: ['weapon', 'sword', 'rapier', 'iron', 'duelist', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hiltStyle: { type: 'select', group: 'structure', default: 'swept_cage', options: ['swept_cage', 'cup_hilt', 'duelist_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Swept-Hilt', values: { rarity: 'rare', accentColor: '', bladeLength: 0.86, guardWidth: 0.28, hiltStyle: 'swept_cage', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Cup Foil', values: { rarity: 'common', accentColor: '', bladeLength: 0.68, guardWidth: 0.22, hiltStyle: 'cup_hilt', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Estoc Rapier', values: { rarity: 'epic', accentColor: '', bladeLength: 1.04, guardWidth: 0.36, hiltStyle: 'swept_cage', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Duelist Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.30, hiltStyle: 'duelist_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cavalier Bell-Cup', values: { rarity: 'rare', accentColor: '#FF9E2C', bladeLength: 0.80, guardWidth: 0.34, hiltStyle: 'cup_hilt', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['parrying_main_gauche', 'iron_buckler_shield', 'duelist_plumed_hat', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.36, 0.28);
    const hiltStyle = pick(options.hiltStyle, ['swept_cage', 'cup_hilt', 'duelist_tassel'], 'swept_cage');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hiltStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C4', darkIron: '#404752', trim: '#8F9AA6', grip: '#4E3423', tassel: '#5A6778', glow: '#FF9E2C' },
        rare: { blade: '#C2CDD9', darkIron: '#363D47', trim: '#C89B4B', grip: '#4A3020', tassel: '#9E2A3B', glow: '#38BDF8' },
        epic: { blade: '#D4DFEC', darkIron: '#2B303B', trim: '#D8A94E', grip: '#3A2434', tassel: '#B8334A', glow: '#A371F7' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardThickX: 0.046 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.070 * S,
        bladeWShoulder: 0.052 * S,
        bladeThickX: 0.036 * S,
        rCup: 0.088 * S,
        rPommel: 0.036 * S
    });

    const matBlade = makeMat('mat_rapier_blade', 'metal_hardware', { color: pal.blade, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle' });
    const matDarkIron = makeMat('mat_rapier_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle' });
    const matTrim = makeMat('mat_rapier_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_rapier_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_rapier_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_rapier_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rapier_blade) matByName.mat_rapier_blade.color.set(p.blade);
        if (matByName.mat_rapier_iron) matByName.mat_rapier_iron.color.set(p.darkIron);
        if (matByName.mat_rapier_trim) matByName.mat_rapier_trim.color.set(p.trim);
        if (matByName.mat_rapier_grip) matByName.mat_rapier_grip.color.set(p.grip);
        if (matByName.mat_rapier_tassel) matByName.mat_rapier_tassel.color.set(p.tassel);
        if (matByName.mat_rapier_gem) {
            matByName.mat_rapier_gem.color.set(g);
            setDayEmissive(matByName.mat_rapier_gem, g, 0.30);
            setNightEmissive(matByName.mat_rapier_gem, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDarkIron, gem: matTrim }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'rapier_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelNeckY = gripRes.pommelBottomY + 0.024 * S;
    const pommelFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.044 * S], [0.010 * S, -0.036 * S], [0.022 * S, -0.022 * S],
        [L.rPommel, -0.002 * S], [L.rPommel * 0.92, 0.018 * S], [0.020 * S, 0.030 * S], [0, 0.032 * S]
    ], 12), 0.14);
    const pommelFinial = markNamedPart(makeMesh('rapier_pommel_finial', pommelFinialGeo, matDarkIron));
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelFinial);
    pommelFinialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`pommel_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * L.rPommel * 0.94, gripRes.pommelBottomY - 0.010 * S, Math.sin(ang) * L.rPommel * 0.94);
        animGroup.add(riv);
    }

    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const quillonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.022 * S], [-hw * 0.65, -0.018 * S], [-hw * 0.25, 0.012 * S],
        [0, 0.026 * S], [hw * 0.25, 0.014 * S], [hw * 0.65, 0.026 * S],
        [hw, 0.036 * S], [hw, 0.004 * S], [hw * 0.65, -0.008 * S],
        [hw * 0.25, -0.020 * S], [0, -0.028 * S], [-hw * 0.25, -0.022 * S],
        [-hw * 0.65, -0.044 * S], [-hw, -0.050 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crossguard = markNamedPart(makeMesh('rapier_crossguard', quillonGeo, matDarkIron));
    crossguard.position.set(0, guardY, 0);
    animGroup.add(crossguard);
    quillonGeo.dispose();

    const tipBulbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [0.014 * S, -0.016 * S], [0.021 * S, 0],
        [0.015 * S, 0.015 * S], [0, 0.020 * S]
    ], 10), 0.12);
    for (const sz of [-1, 1]) {
        const tipBulb = makeMesh(`quillon_tip_${sz > 0 ? 'f' : 'b'}`, tipBulbGeo, matTrim);
        tipBulb.rotation.x = Math.PI * 0.5;
        tipBulb.position.set(0, guardY + (sz > 0 ? 0.020 * S : -0.036 * S), sz * (hw + 0.006 * S));
        animGroup.add(tipBulb);
        for (const sx of [-1, 1]) {
            const qRiv = makeMesh(`quillon_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            qRiv.position.set(sx * (L.guardThickX * 0.50), guardY + (sz > 0 ? 0.004 * S : -0.018 * S), sz * hw * 0.52);
            animGroup.add(qRiv);
        }
    }
    tipBulbGeo.dispose();

    const bowPts = [
        [0, guardY + 0.014 * S, hw * 0.72],
        [0, guardY - 0.028 * S, hw * 0.86],
        [0, -0.008 * S, hw * 0.82],
        [0, pommelNeckY - 0.006 * S, hw * 0.56],
        [0, pommelNeckY - 0.018 * S, 0.012 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.012 * S, 0.010 * S], 18, 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
    }), 0.12);
    const knuckleBow = markNamedPart(makeMesh('rapier_knuckle_bow', bowGeo, matDarkIron));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const bowBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const bowBoss = makeMesh('knuckle_bow_boss', bowBossGeo, matTrim);
    bowBoss.position.set(0, -0.008 * S, hw * 0.82);
    animGroup.add(bowBoss);
    bowBossGeo.dispose();

    const ricassoH = 0.095 * S;
    const ricassoY = guardY + 0.056 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, ricassoH, L.bladeWBase * 1.18, 0.010 * S, 2, 2.4));
    const ricasso = markNamedPart(makeMesh('rapier_ricasso', ricassoGeo, matDarkIron));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    for (const sz of [-1, 1]) {
        const ringPts = [
            [0, guardY + 0.006 * S, sz * 0.026 * S],
            [0, guardY + 0.038 * S, sz * 0.068 * S],
            [0, guardY + 0.082 * S, sz * 0.062 * S],
            [0, ricassoY + ricassoH * 0.36, sz * 0.024 * S]
        ];
        const pasGeo = makeTaperedTube(ringPts, [0.009 * S, 0.010 * S, 0.0095 * S, 0.0085 * S], 14, 8, { profile: 'round' });
        animGroup.add(makeMesh(`pas_dane_${sz > 0 ? 'f' : 'b'}`, pasGeo, matDarkIron));
        pasGeo.dispose();
    }

    const collarY = ricassoY + ricassoH * 0.5 + 0.014 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.036 * S, -0.022 * S], [0.044 * S, -0.004 * S],
        [0.038 * S, 0.018 * S], [0.028 * S, 0.028 * S], [0, 0.030 * S]
    ], 12, [0.85, 1, 1.35]), 0.14);
    const bladeCollar = markNamedPart(makeMesh('rapier_blade_collar', collarGeo, matTrim));
    bladeCollar.position.set(0, collarY, 0);
    animGroup.add(bladeCollar);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rapier_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.36, clipCircle: true });

    if (hiltStyle === 'cup_hilt') {
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.030 * S, -0.006 * S], [L.rCup * 0.62, 0.012 * S],
            [L.rCup * 0.92, 0.048 * S], [L.rCup, 0.088 * S], [L.rCup * 1.05, 0.098 * S],
            [L.rCup * 0.96, 0.104 * S], [L.rCup * 0.88, 0.090 * S], [L.rCup * 0.78, 0.046 * S],
            [0.028 * S, 0.010 * S], [0, 0.008 * S]
        ], 20, [0.92, 1, 1.08]), 0.14);
        const cupGuard = markNamedPart(makeMesh('rapier_cup_guard', cupGeo, matDarkIron));
        cupGuard.position.set(0, guardY + 0.072 * S, 0);
        cupGuard.rotation.x = Math.PI;
        animGroup.add(cupGuard);
        cupGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const flutePts = [
                [c * 0.032 * S, guardY + 0.068 * S, s * 0.036 * S],
                [c * L.rCup * 0.66, guardY + 0.042 * S, s * L.rCup * 0.76],
                [c * L.rCup * 0.88, guardY - 0.016 * S, s * L.rCup * 1.02]
            ];
            const fluteGeo = makeTaperedTube(flutePts, [0.007 * S, 0.009 * S, 0.008 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`cup_flute_${i}`, fluteGeo, matTrim));
            fluteGeo.dispose();
        }

        const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.056 * S, 0.008 * S, 2, 2.5));
        const cupMedallion = makeMesh('cup_crest_medallion', medallionGeo, matTrim);
        cupMedallion.position.set(L.rCup * 0.78, guardY + 0.018 * S, 0);
        animGroup.add(cupMedallion);
        medallionGeo.dispose();
        mountSurfaceDecal('rapier_cup_crest', cupMedallion, crestMat, [0.044 * S, 0.044 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    } else {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const outerBarPts = [
                [sx * 0.018 * S, collarY - 0.004 * S, 0.034 * S],
                [sx * 0.064 * S, guardY + 0.036 * S, hw * 0.42],
                [sx * 0.054 * S, guardY - 0.022 * S, hw * 0.74],
                [0, -0.008 * S, hw * 0.82]
            ];
            const outerGeo = makeTaperedTube(outerBarPts, [0.0085 * S, 0.010 * S, 0.0095 * S, 0.0085 * S], 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`swept_cage_outer_${tag}`, outerGeo, matDarkIron));
            outerGeo.dispose();

            const innerBarPts = [
                [sx * 0.018 * S, guardY + 0.010 * S, -hw * 0.44],
                [sx * 0.058 * S, guardY + 0.024 * S, 0.006 * S],
                [sx * 0.048 * S, guardY + 0.018 * S, hw * 0.56],
                [0, guardY + 0.014 * S, hw * 0.72]
            ];
            const innerGeo = makeTaperedTube(innerBarPts, [0.008 * S, 0.0105 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`swept_cage_inner_${tag}`, innerGeo, matDarkIron));
            innerGeo.dispose();

            const crossBarPts = [
                [sx * 0.018 * S, guardY - 0.004 * S, 0.018 * S],
                [sx * 0.054 * S, guardY + 0.030 * S, hw * 0.26],
                [sx * 0.056 * S, guardY + 0.004 * S, hw * 0.52]
            ];
            const crossGeo = makeTaperedTube(crossBarPts, [0.007 * S, 0.0085 * S, 0.0075 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`swept_cage_brace_${tag}`, crossGeo, matTrim));
            crossGeo.dispose();
        }

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.060 * S, 0.060 * S, 0.009 * S, 2, 2.5));
        const escutcheon = markNamedPart(makeMesh('rapier_escutcheon_plate', plateGeo, matTrim));
        escutcheon.position.set(L.guardThickX * 0.44, ricassoY, 0);
        animGroup.add(escutcheon);
        plateGeo.dispose();
        mountSurfaceDecal('rapier_escutcheon_crest', escutcheon, crestMat, [0.046 * S, 0.046 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.18, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const coreBezel = makeMesh('rapier_core_bezel', bezelGeo, matTrim);
    corePivot.add(coreBezel);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('rapier_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeStartY = collarY + 0.018 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.26), 0.16);
    const bladeMesh = markNamedPart(makeMesh('rapier_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerLen = L.bladeLen * 0.42;
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.012 * S, fullerLen, 0.022 * S, 0.0045 * S, 0.004 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matDarkIron);
        fuller.position.set(sx * (L.bladeThickX * 0.34), bladeStartY + fullerLen * 0.5 + 0.018 * S, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();

        const runeGeo = makeRoundedBox(0.008 * S, 0.036 * S, 0.011 * S, 0.002 * S, 2, 2.4);
        const rune = makeMesh(`blade_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
        rune.position.set(sx * (L.bladeThickX * 0.42), bladeStartY + 0.068 * S, 0);
        animGroup.add(rune);
        runeGeo.dispose();
    }

    if (hiltStyle !== 'cup_hilt' || roleProfile.enableTasselOrPlume) {
        const showTassel = hiltStyle !== 'cup_hilt';
        if (showTassel) {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
            const pommelRing = makeMesh('rapier_pommel_ring', ringGeo, matTrim);
            pommelRing.position.set(0, gripRes.pommelBottomY - 0.056 * S, 0);
            animGroup.add(pommelRing);
            ringGeo.dispose();

            const tasselLen = hiltStyle === 'duelist_tassel' ? 0.148 * S : 0.118 * S;
            const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.060 * S, 0], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
            }));
            const tassel = makeSkinnedTube('rapier_tassel', [
                [0, 0, 0], [0.007 * S, -tasselLen * 0.48, -0.010 * S], [0.014 * S, -tasselLen, -0.018 * S]
            ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
                boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
            });
            for (const b of tassel.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_rapier_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
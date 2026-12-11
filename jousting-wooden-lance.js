// Asset: jousting_wooden_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z front)
// 5-Layer Vinyl-Chibi Tournament Lance: Graper & Butt -> Vamplate & Heraldry -> Fluted Spiral Shaft -> Coronel/War Tip & Skinned Pennant

export const meta = {
    id: 'jousting_wooden_lance',
    name: 'Jousting Wooden Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'jousting', 'medieval', 'knight', 'paladin', 'tournament', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        houseTheme: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'azure_lion', 'emerald_stag', 'obsidian_gold'] },
        lanceLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.1 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.125, max: 0.195, step: 0.01 },
        tipStyle: { type: 'select', group: 'structure', default: 'coronel', options: ['coronel', 'steel_point'] },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Tournament Lance',
            values: { houseTheme: 'royal_crimson', lanceLength: 1.45, vamplateRadius: 0.155, tipStyle: 'coronel', hasPennant: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Practice Lance',
            values: { houseTheme: 'emerald_stag', lanceLength: 1.15, vamplateRadius: 0.125, tipStyle: 'coronel', hasPennant: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Champion Warlance',
            values: { houseTheme: 'obsidian_gold', lanceLength: 1.75, vamplateRadius: 0.195, tipStyle: 'steel_point', hasPennant: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Jousting Lance',
            values: { houseTheme: 'azure_lion', lanceLength: 1.55, vamplateRadius: 0.165, tipStyle: 'coronel', hasPennant: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Warbreaker Lance',
            values: { houseTheme: 'obsidian_gold', lanceLength: 1.35, vamplateRadius: 0.185, tipStyle: 'steel_point', hasPennant: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tournament_warhorse_mount', 'knight_jousting_helm', 'heraldic_kite_shield', 'tournament_tilt_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        drawCivilizationMotif, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const houseTheme = pick(options.houseTheme, ['royal_crimson', 'azure_lion', 'emerald_stag', 'obsidian_gold'], 'royal_crimson');
    const lanceLength = clamp(options.lanceLength, 1.15, 1.75, 1.45);
    const vamplateRadius = clamp(options.vamplateRadius, 0.125, 0.195, 0.155);
    const tipStyle = pick(options.tipStyle, ['coronel', 'steel_point'], 'coronel');
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ houseTheme, lanceLength, vamplateRadius, tipStyle, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: houseTheme === 'obsidian_gold' ? 'legendary' : 'epic'
    });

    const THEMES = {
        royal_crimson: { wood: '#9C6B3F', woodDark: '#6E4726', paint: '#C93B4B', cloth: '#B82E3E', steel: '#C4D0DC', brass: '#D4A24C', iron: '#3A414A', grip: '#5A3A22', glow: '#FF9E2C' },
        azure_lion: { wood: '#A6784B', woodDark: '#724D2B', paint: '#2F6FD6', cloth: '#255CB8', steel: '#D0DCE8', brass: '#E0B55A', iron: '#343C48', grip: '#4A3222', glow: '#00E5FF' },
        emerald_stag: { wood: '#96663B', woodDark: '#634022', paint: '#3B8C5A', cloth: '#2E7248', steel: '#BCC8D4', brass: '#C99B44', iron: '#383E46', grip: '#523620', glow: '#64FF96' },
        obsidian_gold: { wood: '#754E2E', woodDark: '#4D311B', paint: '#2E333B', cloth: '#3A2838', steel: '#AEB9C6', brass: '#E2B14C', iron: '#282D35', grip: '#3A2618', glow: '#FF9E2C' }
    };
    const pal = THEMES[houseTheme] || THEMES.royal_crimson;

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        buttLen: 0.28 * S,
        rButtMax: 0.056 * S,
        rGraper: 0.054 * S,
        rVamplate: vamplateRadius * S,
        vamplateH: 0.22 * S,
        shaftLen: lanceLength * S,
        rShaftBase: 0.064 * S,
        rShaftTip: 0.022 * S,
        tipLen: (tipStyle === 'steel_point' ? 0.26 : 0.16) * S
    });

    const matWood = makeMat('mat_lance_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_lance_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matPaint = makeMat('mat_lance_paint', 'primary_surface', { color: pal.paint, roughness: 0.44, metalness: 0.06, aoMode: 'warm' });
    const matSteel = makeMat('mat_lance_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_lance_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_lance_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_lance_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: pal.glow,
        roughness: 0.10,
        metalness: 0.14,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = THEMES[applied.houseTheme] || THEMES.royal_crimson;
        if (matByName.mat_lance_wood) matByName.mat_lance_wood.color.set(p.wood);
        if (matByName.mat_lance_wood_dark) matByName.mat_lance_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lance_paint) matByName.mat_lance_paint.color.set(p.paint);
        if (matByName.mat_lance_cloth) matByName.mat_lance_cloth.color.set(p.cloth);
        if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
        if (matByName.mat_lance_brass) matByName.mat_lance_brass.color.set(p.brass);
        if (matByName.mat_lance_iron) matByName.mat_lance_iron.color.set(p.iron);
        if (matByName.mat_lance_grip) matByName.mat_lance_grip.color.set(p.grip);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_lance_gem, p.glow, 0.30);
            setNightEmissive(matByName.mat_lance_gem, p.glow, 1.45);
        }
    });

    const evalShaftRadius = (yVal, shaftStartY, shaftEndY) => {
        const t = Math.max(0, Math.min(1, (yVal - shaftStartY) / Math.max(0.001, shaftEndY - shaftStartY)));
        return L.rShaftBase * (1 - t) + L.rShaftTip * t + Math.sin(t * Math.PI) * 0.006 * S;
    };

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S,
        length: L.gripLen,
        radius: L.rGrip,
        wrapStyle: 'leather_spiral',
        name: 'lance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const buttTopY = gripRes.pommelBottomY + 0.025 * S;
    const buttBotY = buttTopY - L.buttLen;
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY],
        [L.rButtMax * 0.68, buttBotY],
        [L.rButtMax, buttBotY + 0.045 * S],
        [L.rButtMax * 0.94, buttBotY + 0.14 * S],
        [L.rGrip * 1.38, buttTopY - 0.03 * S],
        [L.rGrip * 1.15, buttTopY],
        [0, buttTopY]
    ], 16), 0.10);
    animGroup.add(markNamedPart(makeMesh('lance_counterweight_butt', buttGeo, matWoodDark)));
    buttGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY - 0.032 * S],
        [L.rButtMax * 0.42, buttBotY - 0.026 * S],
        [L.rButtMax * 0.78, buttBotY - 0.005 * S],
        [L.rButtMax * 1.07, buttBotY + 0.042 * S],
        [L.rButtMax * 1.04, buttBotY + 0.068 * S],
        [L.rButtMax * 0.92, buttBotY + 0.072 * S],
        [0, buttBotY + 0.072 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_butt_iron_cap', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY + 0.065 * S],
        [L.rButtMax * 1.08, buttBotY + 0.065 * S],
        [L.rButtMax * 1.12, buttBotY + 0.080 * S],
        [L.rButtMax * 1.08, buttBotY + 0.095 * S],
        [0, buttBotY + 0.095 * S]
    ], 16), 0.12);
    animGroup.add(makeMesh('lance_butt_brass_band', buttRingGeo, matBrass));
    buttRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const stud = makeMesh(`butt_stud_${i + 1}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rButtMax * 1.04, buttBotY + 0.044 * S, Math.sin(ang) * L.rButtMax * 1.04);
        animGroup.add(stud);
    }

    const graperY = gripRes.pommelBottomY + 0.005 * S;
    const graperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, graperY - 0.024 * S],
        [L.rGraper * 0.78, graperY - 0.024 * S],
        [L.rGraper, graperY - 0.012 * S],
        [L.rGraper, graperY + 0.012 * S],
        [L.rGraper * 0.78, graperY + 0.024 * S],
        [0, graperY + 0.024 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_graper_ring', graperGeo, matIron)));
    graperGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.022 * S, 0.005 * S, 2, 2.4), 0.12);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`graper_lug_${i + 1}`, lugGeo, matBrass);
        lug.position.set(Math.cos(ang) * (L.rGraper - 0.002 * S), graperY, Math.sin(ang) * (L.rGraper - 0.002 * S));
        lug.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const vamplateBaseY = gripRes.topY - 0.018 * S;
    const vamplateTopY = vamplateBaseY + L.vamplateH;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateBaseY + 0.036 * S],
        [L.rGrip * 1.15, vamplateBaseY + 0.036 * S],
        [L.rVamplate * 0.86, vamplateBaseY + 0.008 * S],
        [L.rVamplate, vamplateBaseY],
        [L.rVamplate * 1.03, vamplateBaseY + 0.016 * S],
        [L.rVamplate * 0.90, vamplateBaseY + 0.044 * S],
        [L.rVamplate * 0.62, vamplateBaseY + L.vamplateH * 0.56],
        [L.rShaftBase * 1.14, vamplateTopY - 0.014 * S],
        [L.rShaftBase * 1.06, vamplateTopY],
        [0, vamplateTopY]
    ], 20), 0.15);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_guard', vamplateGeo, matSteel)));
    vamplateGeo.dispose();

    const vamplateRimGeo = new THREE.TorusGeometry(L.rVamplate * 1.01, 0.013 * S, 8, 24);
    const vamplateRim = markNamedPart(makeMesh('lance_vamplate_rim', vamplateRimGeo, matBrass));
    vamplateRim.rotation.x = Math.PI * 0.5;
    vamplateRim.position.set(0, vamplateBaseY + 0.012 * S, 0);
    animGroup.add(vamplateRim);
    vamplateRimGeo.dispose();

    const vamplateCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateTopY - 0.020 * S],
        [L.rShaftBase * 1.24, vamplateTopY - 0.020 * S],
        [L.rShaftBase * 1.28, vamplateTopY],
        [L.rShaftBase * 1.20, vamplateTopY + 0.022 * S],
        [0, vamplateTopY + 0.022 * S]
    ], 18), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_collar', vamplateCollarGeo, matBrass)));
    vamplateCollarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [c * L.rVamplate * 0.94, vamplateBaseY + 0.022 * S, s * L.rVamplate * 0.94],
            [c * L.rVamplate * 0.62, vamplateBaseY + L.vamplateH * 0.54, s * L.rVamplate * 0.62],
            [c * L.rShaftBase * 1.12, vamplateTopY - 0.008 * S, s * L.rShaftBase * 1.12]
        ], [0.012 * S, 0.010 * S, 0.009 * S], 8, 6, { profile: 'd_trim' }), 0.12);
        animGroup.add(makeMesh(`vamplate_rib_${i + 1}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`vamplate_rivet_${i + 1}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * L.rVamplate * 0.93, vamplateBaseY + 0.030 * S, Math.sin(ang) * L.rVamplate * 0.93);
        animGroup.add(riv);
    }

    const crestY = vamplateBaseY + L.vamplateH * 0.52;
    const crestZ = L.rVamplate * 0.62;
    const crestBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.056 * S, 0.010 * S, 2, 2.4), 0.10);
    const crestBracket = makeMesh('vamplate_crest_bracket', crestBracketGeo, matIron);
    crestBracket.position.set(0, crestY, crestZ - 0.016 * S);
    animGroup.add(crestBracket);
    crestBracketGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.038 * S, 0.044 * S], [0.038 * S, 0.044 * S],
        [0.040 * S, -0.006 * S], [0, -0.048 * S], [-0.040 * S, -0.006 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const crestPlaque = markNamedPart(makeMesh('vamplate_crest_plaque', plaqueGeo, matBrass));
    crestPlaque.position.set(0, crestY, crestZ + 0.010 * S);
    animGroup.add(crestPlaque);
    plaqueGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_lance_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.paint,
            primaryColor: pal.brass,
            accentColor: pal.glow,
            transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('lance_crest_emblem', crestPlaque, crestDecalMat, [0.058 * S, 0.066 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, 0.004 * S],
        parent: animGroup
    });

    const coreY = vamplateTopY + 0.002 * S;
    const coreZ = L.rShaftBase * 1.24;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4), 0.14);
    const coreBezel = makeMesh('lance_core_bezel', bezelGeo, matIron);
    coreBezel.position.set(0, coreY, coreZ - 0.006 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.010 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('lance_crest_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const shaftStartY = vamplateTopY - 0.028 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftPairs = [[0, shaftStartY]];
    const shaftSteps = 10;
    for (let i = 0; i <= shaftSteps; i++) {
        const t = i / shaftSteps;
        const yVal = shaftStartY + t * L.shaftLen;
        shaftPairs.push([evalShaftRadius(yVal, shaftStartY, shaftEndY), yVal]);
    }
    shaftPairs.push([0, shaftEndY]);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPairs, 16), 0.08);
    animGroup.add(markNamedPart(makeMesh('lance_wooden_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const fluteEndY = shaftStartY + L.shaftLen * 0.46;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 4; k++) {
            const u = k / 4;
            const yVal = shaftStartY + 0.045 * S + u * (fluteEndY - shaftStartY - 0.045 * S);
            const rS = evalShaftRadius(yVal, shaftStartY, shaftEndY);
            pts.push([c * (rS - 0.002 * S), yVal, s * (rS - 0.002 * S)]);
            rads.push((0.011 - u * 0.004) * S);
        }
        const fluteGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rads, 10, 6, { profile: 'd_trim' }), 0.08);
        animGroup.add(makeMesh(`shaft_flute_rib_${i + 1}`, fluteGeo, matWoodDark));
        fluteGeo.dispose();
    }

    const stripeStartY = shaftStartY + L.shaftLen * 0.14;
    const stripeEndY = shaftEndY - 0.12 * S;
    const spiralGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
        (yVal) => evalShaftRadius(yVal, shaftStartY, shaftEndY),
        stripeStartY,
        stripeEndY,
        { turns: 3.5, samples: 40, thickness: 0.006 * S, width: 0.052 * S, embed: 0.0015 * S, profile: 'strap' }
    ), 0.10);
    animGroup.add(markNamedPart(makeMesh('lance_heraldic_spiral', spiralGeo, matPaint)));
    spiralGeo.dispose();

    const collarFracs = [0.46, 0.78];
    for (let idx = 0; idx < collarFracs.length; idx++) {
        const cy = shaftStartY + L.shaftLen * collarFracs[idx];
        const rCol = evalShaftRadius(cy, shaftStartY, shaftEndY) + 0.007 * S;
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, cy - 0.022 * S],
            [rCol * 0.96, cy - 0.022 * S],
            [rCol * 1.06, cy - 0.012 * S],
            [rCol * 1.06, cy + 0.012 * S],
            [rCol * 0.96, cy + 0.022 * S],
            [0, cy + 0.022 * S]
        ], 16), 0.14);
        animGroup.add(markNamedPart(makeMesh(`lance_shaft_collar_${idx + 1}`, colGeo, idx === 0 ? matIron : matBrass)));
        colGeo.dispose();

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx / 4) * Math.PI * 2;
            const riv = makeMesh(`collar_${idx + 1}_rivet_${rIdx + 1}`, rivetGeo, idx === 0 ? matBrass : matIron);
            riv.position.set(Math.cos(ang) * rCol * 1.04, cy, Math.sin(ang) * rCol * 1.04);
            animGroup.add(riv);
        }
    }

    const ferruleStartY = shaftEndY - 0.065 * S;
    const ferruleTopY = shaftEndY + 0.040 * S;
    const rFerBase = evalShaftRadius(ferruleStartY, shaftStartY, shaftEndY) + 0.007 * S;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, ferruleStartY],
        [rFerBase, ferruleStartY],
        [rFerBase * 1.08, ferruleStartY + 0.018 * S],
        [L.rShaftTip * 1.24, ferruleTopY - 0.012 * S],
        [L.rShaftTip * 1.38, ferruleTopY],
        [0, ferruleTopY]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_tip_ferrule', ferruleGeo, matSteel)));
    ferruleGeo.dispose();

    let tipApexY = ferruleTopY + L.tipLen;
    if (tipStyle === 'coronel') {
        const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ferruleTopY - 0.010 * S],
            [L.rShaftTip * 1.48, ferruleTopY],
            [L.rShaftTip * 1.95, ferruleTopY + 0.048 * S],
            [L.rShaftTip * 1.55, ferruleTopY + 0.072 * S],
            [0, ferruleTopY + 0.065 * S]
        ], 16), 0.15);
        animGroup.add(markNamedPart(makeMesh('lance_coronel_crown', crownBaseGeo, matSteel)));
        crownBaseGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        const boss = makeMesh('lance_coronel_boss', bossGeo, matBrass);
        boss.position.set(0, ferruleTopY + 0.068 * S, 0);
        animGroup.add(boss);
        bossGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [c * L.rShaftTip * 0.95, ferruleTopY + 0.036 * S, s * L.rShaftTip * 0.95],
                [c * L.rShaftTip * 1.75, ferruleTopY + 0.095 * S, s * L.rShaftTip * 1.75],
                [c * L.rShaftTip * 1.95, ferruleTopY + L.tipLen, s * L.rShaftTip * 1.95]
            ], [0.015 * S, 0.013 * S, 0.009 * S], 8, 8, { profile: 'round' }), 0.16);
            animGroup.add(markNamedPart(makeMesh(`lance_coronel_prong_${i + 1}`, prongGeo, matSteel)));
            prongGeo.dispose();
        }
    } else {
        const bladeA = bakeConvexEdgeHighlight(makeDiamondBlade(L.tipLen, L.rShaftTip * 2.5, L.rShaftTip * 2.8, L.rShaftTip * 1.15, 0.72), 0.16);
        const tipMeshA = markNamedPart(makeMesh('lance_war_spearhead', bladeA, matSteel));
        tipMeshA.position.set(0, ferruleTopY - 0.012 * S, 0);
        animGroup.add(tipMeshA);
        bladeA.dispose();

        const bladeB = bakeConvexEdgeHighlight(makeDiamondBlade(L.tipLen * 0.88, L.rShaftTip * 2.1, L.rShaftTip * 2.3, L.rShaftTip * 0.95, 0.70), 0.15);
        const tipMeshB = makeMesh('lance_war_flange', bladeB, matIron);
        tipMeshB.position.set(0, ferruleTopY - 0.012 * S, 0);
        tipMeshB.rotation.y = Math.PI * 0.5;
        animGroup.add(tipMeshB);
        bladeB.dispose();
        tipApexY = ferruleTopY - 0.012 * S + L.tipLen;
    }

    if (hasPennant) {
        const pennantY = shaftStartY + L.shaftLen * 0.78;
        const rPenShaft = evalShaftRadius(pennantY, shaftStartY, shaftEndY) + 0.008 * S;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.068 * S, 0.004 * S, 2, 2.4), 0.12);
        const penBar = markNamedPart(makeMesh('lance_pennant_bracket', barGeo, matBrass));
        penBar.position.set(0, pennantY, -(rPenShaft + 0.024 * S));
        animGroup.add(penBar);
        barGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12);
        for (const dz of [-0.010 * S, -0.038 * S]) {
            const ring = makeMesh(`pennant_ring_${dz < -0.02 * S ? 'outer' : 'inner'}`, ringGeo, matBrass);
            ring.position.set(0, pennantY - 0.012 * S, -(rPenShaft + 0.008 * S) + dz);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, pennantY - 0.016 * S, -(rPenShaft + 0.032 * S)], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-45, 45], z: [-30, 30] }
        }));

        const penRib = makeSkinnedTube('lance_heraldic_pennant', [
            [0, 0, 0],
            [0.008 * S, -0.10 * S, -0.055 * S],
            [-0.006 * S, -0.21 * S, -0.105 * S],
            [0.010 * S, -0.32 * S, -0.145 * S]
        ], [0.052 * S, 0.044 * S, 0.028 * S, 0.007 * S], matCloth, {
            boneCount: 3,
            bonePrefix: 'pennant',
            parent: pennantPivot,
            profile: 'ribbon',
            aspect: 0.16,
            normalHint: [1, 0, 0]
        });
        for (const b of penRib.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-28, 28], y: [-40, 40], z: [-28, 28] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.115 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipApexY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
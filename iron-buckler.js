// Asset: iron_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z front)
// Blueprint: Domed iron dish + rolled steel rim + wood backing + ergonomic grip & leather straps + modular boss & crest decal.

export const meta = {
    id: 'iron_buckler',
    name: 'Iron Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'iron', 'medieval', 'knight', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'steel_guard', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.26, min: 0.21, max: 0.32, step: 0.02 },
        bossStyle: { type: 'select', group: 'structure', default: 'spiked', options: ['domed', 'spiked', 'rune_core'] },
        hasRimFlanges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Buckler', values: { finish: 'forged_iron', accentColor: '', bucklerRadius: 0.26, bossStyle: 'spiked', hasRimFlanges: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Duelist Buckler', values: { finish: 'steel_guard', accentColor: '', bucklerRadius: 0.21, bossStyle: 'domed', hasRimFlanges: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Bastion Targe', values: { finish: 'royal_gilded', accentColor: '#FF9E2C', bucklerRadius: 0.32, bossStyle: 'spiked', hasRimFlanges: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Aegis', values: { finish: 'forged_iron', accentColor: '#00E5FF', bucklerRadius: 0.28, bossStyle: 'rune_core', hasRimFlanges: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Crest Buckler', values: { finish: 'royal_gilded', accentColor: '#FF3B6B', bucklerRadius: 0.24, bossStyle: 'rune_core', hasRimFlanges: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steel_arming_sword', 'iron_round_shield', 'forged_mace', 'knight_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'steel_guard', 'royal_gilded'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.21, 0.32, 0.26);
    const bossStyle = pick(options.bossStyle, ['domed', 'spiked', 'rune_core'], 'spiked');
    const hasRimFlanges = options.hasRimFlanges !== undefined ? Boolean(options.hasRimFlanges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bucklerRadius, bossStyle, hasRimFlanges, nightMode, scale: S });

    const rarityMap = { forged_iron: 'uncommon', steel_guard: 'rare', royal_gilded: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        forged_iron: { dish: '#434B56', rim: '#9AA6B6', brass: '#D4A24C', core: '#2C313A', wood: '#7B502D', leather: '#5A3A22', glow: '#FF9E2C' },
        steel_guard: { dish: '#647284', rim: '#C6D2E0', brass: '#B8C4D0', core: '#323A46', wood: '#6E4726', leather: '#4A3120', glow: '#00E5FF' },
        royal_gilded: { dish: '#3B4454', rim: '#D4A24C', brass: '#E6B85C', core: '#262C38', wood: '#6B4226', leather: '#6A2E2A', glow: '#F2A93B' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBuckler = bucklerRadius * S;
    const rBoss = rBuckler * 0.34;
    const L = strictLayout({
        S,
        rBuckler,
        rBoss,
        rGrip: 0.019 * S,
        gripLen: 0.145 * S,
        zDishBack: 0.054 * S,
        zDishFront: 0.092 * S,
        zRimBack: 0.034 * S,
        zRimFront: 0.078 * S,
        zBossBase: 0.090 * S,
        zBossTop: 0.156 * S,
        tipZ: bossStyle === 'spiked' ? 0.228 * S : (bossStyle === 'rune_core' ? 0.178 * S : 0.172 * S)
    });

    const matDish = makeMat('mat_buckler_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_buckler_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBrass = makeMat('mat_buckler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_buckler_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_buckler_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_dish) matByName.mat_buckler_dish.color.set(p.dish);
        if (matByName.mat_buckler_rim) matByName.mat_buckler_rim.color.set(p.rim);
        if (matByName.mat_buckler_brass) matByName.mat_buckler_brass.color.set(p.brass);
        if (matByName.mat_buckler_wood) matByName.mat_buckler_wood.color.set(p.wood);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.28);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.55);
        }
    });

    const dishProfile = [
        [0, L.zDishBack],
        [L.rBuckler * 0.30, L.zDishBack - 0.002 * S],
        [L.rBuckler * 0.65, L.zDishBack - 0.008 * S],
        [L.rBuckler * 0.90, L.zDishBack - 0.012 * S],
        [L.rBuckler * 0.94, L.zDishBack + 0.002 * S],
        [L.rBuckler * 0.94, L.zDishFront - 0.022 * S],
        [L.rBuckler * 0.88, L.zDishFront - 0.018 * S],
        [L.rBuckler * 0.60, L.zDishFront - 0.008 * S],
        [L.rBuckler * 0.30, L.zDishFront - 0.002 * S],
        [0, L.zDishFront]
    ];
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 28, null, 38), 0.12);
    const dishMesh = markNamedPart(makeMesh('buckler_dish', dishGeo, matDish));
    dishMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const rimProfile = [
        [L.rBuckler * 0.84, L.zRimBack + 0.006 * S],
        [L.rBuckler * 0.94, L.zRimBack],
        [L.rBuckler * 1.02, L.zRimBack + 0.008 * S],
        [L.rBuckler * 1.035, (L.zRimBack + L.zRimFront) * 0.5],
        [L.rBuckler * 1.02, L.zRimFront - 0.008 * S],
        [L.rBuckler * 0.94, L.zRimFront],
        [L.rBuckler * 0.84, L.zRimFront - 0.006 * S],
        [L.rBuckler * 0.84, L.zRimBack + 0.006 * S]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 28, null, 34), 0.15);
    const rimMesh = markNamedPart(makeMesh('buckler_outer_rim', rimGeo, matRim));
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const woodProfile = [
        [L.rBuckler * 0.28, L.zDishBack - 0.008 * S],
        [L.rBuckler * 0.84, L.zDishBack - 0.016 * S],
        [L.rBuckler * 0.85, L.zDishBack + 0.004 * S],
        [L.rBuckler * 0.28, L.zDishBack + 0.006 * S],
        [L.rBuckler * 0.28, L.zDishBack - 0.008 * S]
    ];
    const woodGeo = makeLatheProfile(woodProfile, 24, null, 35);
    const woodMesh = markNamedPart(makeMesh('buckler_wood_backing', woodGeo, matWood));
    woodMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(woodMesh);
    woodGeo.dispose();

    const collarPts = [];
    const collarR = L.rBoss * 1.18;
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        collarPts.push([Math.cos(a) * collarR, Math.sin(a) * collarR]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.020 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const collarMesh = markNamedPart(makeMesh('buckler_boss_collar', collarGeo, matCore));
    collarMesh.position.set(0, 0, L.zBossBase + 0.006 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rRimPin = L.rBuckler * 0.93;
        const riv = makeMesh(`buckler_rim_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * rRimPin, Math.sin(a) * rRimPin, L.zRimFront - 0.001 * S);
        animGroup.add(riv);
    }
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const rBolt = L.rBoss * 1.02;
        const bolt = makeMesh(`buckler_collar_bolt_${i}`, rivetGeo, matBrass);
        bolt.position.set(Math.cos(a) * rBolt, Math.sin(a) * rBolt, L.zBossBase + 0.017 * S);
        animGroup.add(bolt);
    }

    if (hasRimFlanges) {
        const flangeLen = L.rBuckler * 0.56;
        const flangeW = 0.036 * S;
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-flangeW * 0.5, -flangeLen * 0.5], [flangeW * 0.5, -flangeLen * 0.5],
            [flangeW * 0.36, flangeLen * 0.5], [-flangeW * 0.36, flangeLen * 0.5]
        ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.056 * S, 0.008 * S, 2, 2.4), 0.14);

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
            const rMid = L.rBuckler * 0.62;
            const flange = makeMesh(`buckler_flange_${i}`, flangeGeo, matRim);
            flange.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, L.zDishFront - 0.007 * S);
            flange.rotation.z = a - Math.PI * 0.5;
            animGroup.add(flange);

            const cleat = makeMesh(`buckler_rim_cleat_${i}`, cleatGeo, matCore);
            cleat.position.set(Math.cos(a) * (L.rBuckler * 0.96), Math.sin(a) * (L.rBuckler * 0.96), (L.zRimBack + L.zRimFront) * 0.5);
            cleat.rotation.z = a - Math.PI * 0.5;
            animGroup.add(cleat);
        }
        flangeGeo.dispose();
        cleatGeo.dispose();
    }

    const corePivotZ = bossStyle === 'rune_core' ? L.zBossBase + 0.052 * S : (bossStyle === 'spiked' ? L.zBossTop - 0.004 * S : L.zBossTop + 0.002 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, corePivotZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: bossStyle === 'rune_core' ? 18 : 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (bossStyle === 'rune_core') {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBoss * 0.64, L.zBossBase + 0.008 * S],
            [L.rBoss * 0.96, L.zBossBase + 0.008 * S],
            [L.rBoss * 0.92, L.zBossBase + 0.044 * S],
            [L.rBoss * 0.72, L.zBossBase + 0.054 * S],
            [L.rBoss * 0.56, L.zBossBase + 0.042 * S],
            [L.rBoss * 0.56, L.zBossBase + 0.016 * S],
            [0, L.zBossBase + 0.016 * S],
            [0, L.zBossBase + 0.008 * S]
        ], 24, null, 34), 0.14);
        const bezelMesh = markNamedPart(makeMesh('buckler_rune_bezel', bezelGeo, matBrass));
        bezelMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.52, 0)));
        const gemMesh = makeMesh('buckler_rune_crystal', gemGeo, matGem, false);
        gemMesh.scale.set(1, 1, 0.76);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.044 * S, 0.005 * S, 2, 2.4), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const prong = makeMesh(`buckler_gem_prong_${i}`, prongGeo, matRim);
            prong.position.set(Math.cos(a) * (L.rBoss * 0.74), Math.sin(a) * (L.rBoss * 0.74), L.zBossBase + 0.046 * S);
            prong.rotation.z = a;
            animGroup.add(prong);
        }
        prongGeo.dispose();
    } else {
        const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.zBossBase + 0.006 * S],
            [L.rBoss * 0.96, L.zBossBase + 0.006 * S],
            [L.rBoss * 0.94, L.zBossBase + 0.022 * S],
            [L.rBoss * 0.80, L.zBossBase + 0.044 * S],
            [L.rBoss * 0.54, L.zBossTop - 0.008 * S],
            [L.rBoss * 0.24, L.zBossTop],
            [0, L.zBossTop + 0.004 * S]
        ], 24, null, 36), 0.15);
        const domeMesh = markNamedPart(makeMesh('buckler_boss_dome', domeGeo, matRim));
        domeMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(domeMesh);
        domeGeo.dispose();

        if (bossStyle === 'spiked') {
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, L.zBossTop - 0.012 * S],
                [L.rBoss * 0.36, L.zBossTop - 0.012 * S],
                [L.rBoss * 0.24, L.zBossTop + 0.024 * S],
                [L.rBoss * 0.08, L.zBossTop + 0.064 * S],
                [0, L.tipZ]
            ], 4, null, 25)), 0.16);
            const spikeMesh = markNamedPart(makeMesh('buckler_parry_spike', spikeGeo, matDish));
            spikeMesh.rotation.x = Math.PI * 0.5;
            spikeMesh.rotation.z = Math.PI * 0.25;
            animGroup.add(spikeMesh);
            spikeGeo.dispose();

            const emberRingGeo = new THREE.TorusGeometry(L.rBoss * 0.34, 0.006 * S, 8, 16);
            corePivot.add(makeMesh('buckler_spike_ember_ring', emberRingGeo, matGem, false));
            emberRingGeo.dispose();
        } else {
            const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
            const studMesh = makeMesh('buckler_boss_stud', studGeo, matGem, false);
            studMesh.scale.set(1, 1, 0.68);
            corePivot.add(studMesh);
            studGeo.dispose();
        }
    }

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.074 * S, 0.018 * S, 0.010 * S, 2, 2.4), 0.12);
    const crestPlate = markNamedPart(makeMesh('buckler_crest_plate', crestGeo, matCore));
    crestPlate.position.set(0, L.rBuckler * 0.62, L.zDishFront - 0.004 * S);
    animGroup.add(crestPlate);
    crestGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_buckler_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.core, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.26 });
    mountSurfaceDecal('buckler_crest_decal', crestPlate, crestDecalMat, [0.056 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.52],
        [L.rGrip * 1.32, -L.gripLen * 0.50],
        [L.rGrip * 1.15, -L.gripLen * 0.38],
        [L.rGrip * 0.96, -L.gripLen * 0.24],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.24],
        [L.rGrip * 1.15, L.gripLen * 0.38],
        [L.rGrip * 1.32, L.gripLen * 0.50],
        [0, L.gripLen * 0.52]
    ], 16, null, 35);
    const gripCore = markNamedPart(makeMesh('buckler_grip_core', gripCoreGeo, matCore));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.0 + 0.08 * Math.cos((y / (L.gripLen * 0.4)) * Math.PI * 0.5)),
        -L.gripLen * 0.36, L.gripLen * 0.36,
        { turns: 4.5, samples: 40, thickness: 0.005 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('buckler_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4), 0.12);
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        makeStrutBetween(
            `buckler_grip_bracket_${tag}`,
            [0, sy * L.gripLen * 0.46, 0],
            [0, sy * (L.gripLen * 0.66), L.zDishBack + 0.008 * S],
            [0.013 * S, 0.016 * S],
            matCore,
            { embedA: 0.008 * S, embedB: 0.010 * S, radialSeg: 10, parent: animGroup }
        );
        const plate = makeMesh(`buckler_rear_plate_${tag}`, rearPlateGeo, matRim);
        plate.position.set(0, sy * (L.gripLen * 0.68), L.zDishBack - 0.006 * S);
        animGroup.add(plate);
    }
    rearPlateGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBuckler * 1.48, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4), 0.12);
    const rearBrace = markNamedPart(makeMesh('buckler_rear_brace', braceGeo, matCore));
    rearBrace.position.set(0, 0, L.zDishBack - 0.008 * S);
    animGroup.add(rearBrace);
    braceGeo.dispose();

    const padGeo = makeRoundedBox(0.115 * S, 0.125 * S, 0.022 * S, 0.010 * S, 2, 2.2);
    const knucklePad = markNamedPart(makeMesh('buckler_knuckle_pad', padGeo, matLeather));
    knucklePad.position.set(0, 0, L.zDishBack - 0.012 * S);
    animGroup.add(knucklePad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const strapPts = [
            [sx * L.rBuckler * 0.46, 0.068 * S, L.zDishBack - 0.002 * S],
            [sx * L.rBuckler * 0.48, 0.042 * S, 0.014 * S],
            [sx * L.rBuckler * 0.42, 0, -0.020 * S],
            [sx * L.rBuckler * 0.48, -0.042 * S, 0.014 * S],
            [sx * L.rBuckler * 0.46, -0.068 * S, L.zDishBack - 0.002 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [sx, 0, 0] });
        animGroup.add(markNamedPart(makeMesh(`buckler_strap_${side}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckle = makeMesh(`buckler_buckle_${side}`, buckleGeo, matBrass);
        buckle.position.set(sx * L.rBuckler * 0.43, 0, -0.022 * S);
        animGroup.add(buckle);

        const rearRiv = makeMesh(`buckler_brace_rivet_${side}`, rivetGeo, matBrass);
        rearRiv.position.set(sx * L.rBuckler * 0.62, 0, L.zDishBack - 0.015 * S);
        animGroup.add(rearRiv);
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
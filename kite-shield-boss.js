// Asset: kite_shield_boss | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval kite shield with sculpted metal boss (umbo), heraldic face, and full -Z leather arm rigging.
// Grip-center pivot locked at [0, 0, 0] with shield face oriented along +Z.

export const meta = {
    id: 'kite_shield_boss',
    name: 'Kite Shield Boss',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_guard', 'energy_core'],
    sceneTags: ['shield', 'kite_shield', 'boss', 'medieval', 'paladin', 'knight', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.76, max: 1.12, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.66, step: 0.04 },
        bossStyle: { type: 'select', group: 'structure', default: 'crested_gem', options: ['domed_iron', 'spiked_umbo', 'crested_gem'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Paladin Crested Kite',
            values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.54, bossStyle: 'crested_gem', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Norman Footman Kite',
            values: { rarity: 'rare', accentColor: '', shieldHeight: 0.76, shieldWidth: 0.44, bossStyle: 'domed_iron', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Sovereign Kite',
            values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.66, bossStyle: 'crested_gem', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arcane Bastion Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.98, shieldWidth: 0.56, bossStyle: 'crested_gem', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Spiked Vanguard Kite',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.88, shieldWidth: 0.60, bossStyle: 'spiked_umbo', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_war_hammer', 'knight_heater_buckler', 'crusader_lance_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeCogPoints, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.76, 1.12, 0.94);
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.66, 0.54);
    const bossStyle = pick(options.bossStyle, ['domed_iron', 'spiked_umbo', 'crested_gem'], 'crested_gem');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, bossStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { field: '#2F6FD6', rim: '#B8C4D0', boss: '#9BA8B8', core: '#3A414A', wood: '#8E623A', leather: '#523420', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { field: '#5B3E8C', rim: '#A8B4C4', boss: '#C49A48', core: '#2C313A', wood: '#7A502E', leather: '#442C24', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { field: '#B83344', rim: '#D4A24C', boss: '#DCE4EC', core: '#343B44', wood: '#9C6B3F', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScaled = shieldHeight * S;
    const wScaled = shieldWidth * S;
    const zBody = 0.082 * S;
    const rimDepth = 0.056 * S;
    const bodyDepth = 0.042 * S;
    const zBack = zBody - bodyDepth * 0.5;
    const zFrontBody = zBody + bodyDepth * 0.5;
    const yTop = hScaled * 0.39;
    const yBot = -hScaled * 0.61;
    const yBoss = hScaled * 0.07;
    const rFlange = Math.min(wScaled * 0.255, 0.145 * S);
    const rBoss = rFlange * 0.68;
    const bossProtrude = bossStyle === 'spiked_umbo' ? 0.145 * S : (bossStyle === 'crested_gem' ? 0.118 * S : 0.092 * S);

    const L = strictLayout({
        S,
        shieldH: hScaled,
        shieldW: wScaled,
        halfW: wScaled * 0.5,
        zBody,
        rimDepth,
        bodyDepth,
        zBack,
        zFrontBody,
        zFrontPlate: zFrontBody + 0.010 * S,
        yTop,
        yBot,
        yBoss,
        rFlange,
        rBoss,
        rRivet: 0.011 * S,
        rGrip: 0.021 * S,
        gripLen: 0.175 * S,
        bossProtrude,
        zBossTip: zFrontBody + 0.014 * S + bossProtrude
    });

    const matField = makeMat('mat_shield_field', 'primary_surface', {
        color: pal.field, roughness: 0.44, metalness: 0.06, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBoss = makeMat('mat_shield_boss', 'metal_hardware', {
        color: pal.boss, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_shield_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_shield_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_boss) matByName.mat_shield_boss.color.set(p.boss);
        if (matByName.mat_shield_tassel) matByName.mat_shield_tassel.color.set(p.tassel);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const makeKitePoints = (scaleX, scaleY) => {
        const hw = L.halfW * scaleX;
        const h = L.shieldH * scaleY;
        const yOff = (L.yTop + L.yBot) * 0.5 * (1 - scaleY);
        return [
            [0, yOff + h * 0.39],
            [-hw * 0.52, yOff + h * 0.375],
            [-hw * 0.88, yOff + h * 0.305],
            [-hw, yOff + h * 0.185],
            [-hw * 0.94, yOff + h * 0.02],
            [-hw * 0.72, yOff - h * 0.21],
            [-hw * 0.42, yOff - h * 0.43],
            [0, yOff - h * 0.61],
            [hw * 0.42, yOff - h * 0.43],
            [hw * 0.72, yOff - h * 0.21],
            [hw * 0.94, yOff + h * 0.02],
            [hw, yOff + h * 0.185],
            [hw * 0.88, yOff + h * 0.305],
            [hw * 0.52, yOff + h * 0.375]
        ];
    };

    const rimPts = makeKitePoints(1.0, 1.0);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.rimDepth, 0.013 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.zBody);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const corePts = makeKitePoints(0.87, 0.89);
    const coreGeo = makeBeveledExtrude(corePts, L.bodyDepth, 0.008 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const coreMesh = markNamedPart(makeMesh('shield_wood_core', coreGeo, matWood));
    coreMesh.position.set(0, 0, L.zBody);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const fieldPts = makeKitePoints(0.82, 0.84);
    const fieldGeo = makeBeveledExtrude(fieldPts, 0.018 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const fieldMesh = markNamedPart(makeMesh('shield_front_plate', fieldGeo, matField));
    fieldMesh.position.set(0, 0, L.zFrontBody + 0.004 * S);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.field, primaryColor: pal.rim, accentColor: glowHex, transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('shield_heraldry_decal', fieldMesh, crestMat, [L.shieldW * 0.40, L.shieldH * 0.25], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -L.shieldH * 0.17], conformToSurface: 'auto', parent: animGroup
    });

    const battenTopH = Math.max(0.08 * S, L.yTop - (L.yBoss + L.rFlange * 0.65));
    const battenTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, battenTopH, 0.016 * S, 0.005 * S, 2, 2.4));
    const battenTop = makeMesh('shield_batten_top', battenTopGeo, matCore);
    battenTop.position.set(0, L.yBoss + L.rFlange * 0.65 + battenTopH * 0.5 - 0.012 * S, L.zFrontPlate + 0.006 * S);
    animGroup.add(battenTop);
    battenTopGeo.dispose();

    const wingLen = Math.max(0.06 * S, L.halfW * 0.90 - L.rFlange * 0.72);
    const battenSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingLen, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bSide = makeMesh(`shield_batten_${sx > 0 ? 'l' : 'r'}`, battenSideGeo, matCore);
        bSide.position.set(sx * (L.rFlange * 0.72 + wingLen * 0.5 - 0.010 * S), L.yBoss, L.zFrontPlate + 0.006 * S);
        animGroup.add(bSide);
    }
    battenSideGeo.dispose();

    const crownW = L.shieldW * 0.34;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-crownW * 0.5, -0.022 * S], [crownW * 0.5, -0.022 * S],
        [crownW * 0.42, 0.026 * S], [crownW * 0.16, 0.012 * S],
        [0, 0.052 * S], [-crownW * 0.16, 0.012 * S], [-crownW * 0.42, 0.026 * S]
    ], L.rimDepth * 1.18, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownMesh = markNamedPart(makeMesh('shield_crown_finial', crownGeo, matRim));
    crownMesh.position.set(0, L.yTop + 0.008 * S, L.zBody + 0.003 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.095 * S], [0, 0.045 * S], [0.088 * S, 0.095 * S],
        [0.052 * S, -0.005 * S], [0, -0.048 * S], [-0.052 * S, -0.005 * S]
    ], L.rimDepth * 1.16, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const chapeMesh = markNamedPart(makeMesh('shield_tip_chape', chapeGeo, matRim));
    chapeMesh.position.set(0, L.yBot + 0.022 * S, L.zBody + 0.003 * S);
    animGroup.add(chapeMesh);
    chapeGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.014 * S],
        [L.rFlange * 0.88, 0.024 * S], [L.rBoss * 1.06, 0.026 * S], [0, 0.026 * S]
    ], 16), 0.12);
    const flangeMesh = markNamedPart(makeMesh('boss_flange_ring', flangeGeo, matCore));
    flangeMesh.rotation.x = Math.PI * 0.5;
    flangeMesh.position.set(0, L.yBoss, L.zFrontPlate + 0.002 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const domeH = bossStyle === 'spiked_umbo' ? 0.068 * S : (bossStyle === 'crested_gem' ? 0.072 * S : 0.080 * S);
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.02, 0], [L.rBoss * 0.98, domeH * 0.26],
        [L.rBoss * 0.82, domeH * 0.62], [L.rBoss * 0.48, domeH * 0.88],
        [L.rBoss * 0.22, domeH], [0, domeH]
    ], 18), 0.16);
    const domeMesh = markNamedPart(makeMesh('boss_dome_main', domeGeo, matBoss));
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(0, L.yBoss, L.zFrontPlate + 0.022 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rBolt = L.rFlange * 0.84;
        const bolt = makeMesh(`boss_flange_bolt_${i}`, rivetGeo, matRim);
        bolt.position.set(Math.cos(ang) * rBolt, L.yBoss + Math.sin(ang) * rBolt, L.zFrontPlate + 0.023 * S);
        animGroup.add(bolt);
    }

    const rimRivets = [
        [-0.44, 0.35], [0.44, 0.35], [-0.88, 0.25], [0.88, 0.25],
        [-0.90, 0.03], [0.90, 0.03], [-0.66, -0.20], [0.66, -0.20],
        [-0.38, -0.40], [0.38, -0.40]
    ];
    for (const [idx, [fx, fy]] of rimRivets.entries()) {
        const rMesh = makeMesh(`shield_rim_rivet_${idx}`, rivetGeo, matBoss);
        rMesh.position.set(fx * L.halfW, fy * L.shieldH, L.zBody + L.rimDepth * 0.5 + 0.002 * S);
        animGroup.add(rMesh);
    }
    rivetGeo.dispose();

    const zBossApex = L.zFrontPlate + 0.022 * S + domeH;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yBoss, zBossApex + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (bossStyle === 'crested_gem') {
        const bezelPts = makeCogPoints(8, L.rBoss * 0.72, L.rBoss * 0.50, 0.45);
        const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.022 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const bezelMesh = markNamedPart(makeMesh('boss_sunburst_bezel', bezelGeo, matRim));
        bezelMesh.position.set(0, L.yBoss, zBossApex - 0.012 * S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const prongGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.028 * S, 0.004 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const prong = makeMesh(`boss_gem_prong_${i}`, prongGeo, matRim);
            prong.position.set(Math.cos(a) * L.rBoss * 0.44, L.yBoss + Math.sin(a) * L.rBoss * 0.44, zBossApex + 0.004 * S);
            prong.rotation.z = a - Math.PI * 0.5;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.15);
        corePivot.add(makeMesh('boss_core_gem', gemGeo, matGem, false));
        gemGeo.dispose();
    } else if (bossStyle === 'spiked_umbo') {
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rBoss * 0.54, 0], [L.rBoss * 0.46, 0.022 * S], [0, 0.022 * S]
        ], 12);
        const collarMesh = makeMesh('boss_spike_collar', collarGeo, matRim);
        collarMesh.rotation.x = Math.PI * 0.5;
        collarMesh.position.set(0, L.yBoss, zBossApex - 0.008 * S);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rBoss * 0.34, 0], [L.rBoss * 0.18, 0.044 * S], [0.004 * S, 0.076 * S], [0, 0.078 * S]
        ], 4)), 0.16);
        const spikeMesh = markNamedPart(makeMesh('boss_umbo_spike', spikeGeo, matBoss));
        spikeMesh.rotation.x = Math.PI * 0.5;
        spikeMesh.position.set(0, L.yBoss, zBossApex + 0.004 * S);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        const runeRingGeo = new THREE.TorusGeometry(L.rBoss * 0.42, 0.008 * S, 6, 16);
        corePivot.add(makeMesh('boss_spike_rune_ring', runeRingGeo, matGem, false));
        runeRingGeo.dispose();
    } else {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rBoss * 1.82, 0.022 * S, 0.004 * S, 2, 2.4));
        for (const [idx, rotZ] of [0, Math.PI * 0.5].entries()) {
            const rib = makeMesh(`boss_iron_rib_${idx}`, ribGeo, matRim);
            rib.position.set(0, L.yBoss, L.zFrontPlate + 0.026 * S + domeH * 0.46);
            rib.rotation.z = rotZ;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.12);
        corePivot.add(makeMesh('boss_center_stud', studGeo, matGem, false));
        studGeo.dispose();
    }

    const rearBarGeo = makeRoundedBox(L.shieldW * 0.66, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (const [idx, ry] of [L.shieldH * 0.22, -L.shieldH * 0.24].entries()) {
        const bar = makeMesh(`shield_rear_bar_${idx}`, rearBarGeo, matCore);
        bar.scale.x = idx === 0 ? 1.0 : 0.72;
        bar.position.set(0, ry, L.zBack - 0.004 * S);
        animGroup.add(bar);
    }
    rearBarGeo.dispose();

    const cushionGeo = makeRoundedBox(L.shieldW * 0.34, L.shieldH * 0.34, 0.028 * S, 0.010 * S, 2, 2.4);
    const cushionMesh = markNamedPart(makeMesh('shield_arm_cushion', cushionGeo, matLeather));
    cushionMesh.position.set(0, -L.shieldH * 0.12, L.zBack - 0.008 * S);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5], [L.rGrip * 1.18, -L.gripLen * 0.5],
        [L.rGrip * 0.96, -L.gripLen * 0.34], [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.34], [L.rGrip * 1.18, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('shield_grip_handle', gripGeo, matLeather));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.36, L.gripLen * 0.36, {
        turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.001 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('shield_grip_wrap', wrapGeo, matRim);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const bracketGeo = makeTaperedTube([
            [0, sy * L.gripLen * 0.46, 0],
            [0, sy * (L.gripLen * 0.52), L.zBack * 0.52],
            [0, sy * (L.gripLen * 0.58), L.zBack + 0.018 * S]
        ], [0.015 * S, 0.014 * S, 0.016 * S], 10, 6, { profile: 'strap', aspect: 0.55 });
        animGroup.add(makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matCore));
        bracketGeo.dispose();
    }

    const yStrap = -L.shieldH * 0.19;
    const strapHalfX = L.shieldW * 0.19;
    const forearmStrapGeo = makeTaperedTube([
        [-strapHalfX, yStrap, L.zBack + 0.014 * S],
        [-strapHalfX * 0.85, yStrap, -0.032 * S],
        [0, yStrap, -0.056 * S],
        [strapHalfX * 0.85, yStrap, -0.032 * S],
        [strapHalfX, yStrap, L.zBack + 0.014 * S]
    ], 0.018 * S, 16, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
    const forearmStrap = markNamedPart(makeMesh('shield_forearm_strap', forearmStrapGeo, matLeather));
    animGroup.add(forearmStrap);
    forearmStrapGeo.dispose();

    const buckleGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const buckleMesh = makeMesh('shield_strap_buckle', buckleGeo, matRim);
    buckleMesh.position.set(strapHalfX * 0.78, yStrap, -0.030 * S);
    buckleMesh.rotation.y = 0.55;
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const guigeGeo = makeTaperedTube([
        [-L.halfW * 0.52, L.shieldH * 0.22, L.zBack + 0.012 * S],
        [-L.halfW * 0.36, L.shieldH * 0.14, L.zBack - 0.036 * S],
        [-L.halfW * 0.18, L.shieldH * 0.22, L.zBack + 0.012 * S]
    ], 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1] });
    animGroup.add(makeMesh('shield_guige_loop', guigeGeo, matLeather));
    guigeGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const tipRing = makeMesh('shield_tip_ring', ringGeo, matRim);
    tipRing.position.set(0, L.yBot - 0.024 * S, L.zBody);
    animGroup.add(tipRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBot - 0.034 * S, L.zBody], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_tip_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.008 * S], [0.010 * S, -0.135 * S, -0.014 * S]
    ], [0.014 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.yBoss, L.zBossTip], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
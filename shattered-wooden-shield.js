// Asset: shattered_wooden_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi battle-damaged wooden roundshield with fractured planks, bent iron rim, rear straps & optional embedded arrow.
export const meta = {
    id: 'shattered_wooden_shield',
    name: 'Shattered Wooden Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'battle_damaged', 'defensive_block'],
    sceneTags: ['shield', 'wooden', 'shattered', 'broken', 'battle_damaged', 'medieval', 'viking', 'dwarf', 'veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'charred_pine', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasEmbeddedArrow: { type: 'boolean', group: 'structure', default: true },
        hasIronReinforcement: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shattered Oak Buckler', values: { woodFinish: 'weathered_oak', accentColor: '', shieldRadius: 0.36, hasEmbeddedArrow: true, hasIronReinforcement: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Splintered Targe', values: { woodFinish: 'nordic_ash', accentColor: '', shieldRadius: 0.28, hasEmbeddedArrow: false, hasIronReinforcement: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy War Roundshield', values: { woodFinish: 'weathered_oak', accentColor: '#C93B4B', shieldRadius: 0.44, hasEmbeddedArrow: true, hasIronReinforcement: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Cleft Shield', values: { woodFinish: 'charred_pine', accentColor: '#FF9E2C', shieldRadius: 0.38, hasEmbeddedArrow: true, hasIronReinforcement: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron-Patched Survivor', values: { woodFinish: 'nordic_ash', accentColor: '#2F6FD6', shieldRadius: 0.36, hasEmbeddedArrow: false, hasIronReinforcement: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['notched_iron_battleaxe', 'weathered_wooden_tower_shield', 'battlefield_broken_spear', 'ironbound_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['weathered_oak', 'charred_pine', 'nordic_ash'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.44, 0.36);
    const hasEmbeddedArrow = options.hasEmbeddedArrow !== undefined ? Boolean(options.hasEmbeddedArrow) : true;
    const hasIronReinforcement = options.hasIronReinforcement !== undefined ? Boolean(options.hasIronReinforcement) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldRadius, hasEmbeddedArrow, hasIronReinforcement, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'uncommon' });

    const PALETTES = {
        weathered_oak: { wood: '#9C6B3F', woodInner: '#C9A270', batten: '#6E4726', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', paint: '#C93B4B', fletch: '#EAE2D2', ember: '#FF9E2C' },
        charred_pine: { wood: '#5C4433', woodInner: '#8F6A4A', batten: '#3D2B1F', iron: '#2F353D', brass: '#C48D3C', leather: '#462C1B', paint: '#D95338', fletch: '#C8BFB0', ember: '#FF6B1A' },
        nordic_ash: { wood: '#A88964', woodInner: '#D4BA96', batten: '#755A3E', iron: '#48525E', brass: '#D8AD58', leather: '#523826', paint: '#2F6FD6', fletch: '#F2ECE0', ember: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.weathered_oak;
    const accentHex = resolveHex(accentColor, pal.paint);
    const emberHex = resolveHex(accentColor, pal.ember);

    const R = shieldRadius * S;
    const L = strictLayout({
        S,
        rShield: R,
        plankW: (2 * R) / 5,
        boardThick: 0.044 * S,
        boardMidZ: 0.068 * S,
        boardFrontZ: 0.090 * S,
        boardBackZ: 0.046 * S,
        rBoss: R * 0.27,
        rBossFlange: R * 0.34,
        bossDepth: 0.072 * S,
        rRim: 0.022 * S,
        rRivet: 0.012 * S,
        gripLen: 0.21 * S,
        rGrip: 0.020 * S,
        battenY: R * 0.42,
        battenH: 0.062 * S,
        battenD: 0.026 * S,
        battenZ: 0.042 * S
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodInner = makeMat('mat_shield_wood_inner', 'wood_natural', { color: pal.woodInner, roughness: 0.86, metalness: 0.02, microKind: 'wood' });
    const matBatten = makeMat('mat_shield_batten', 'wood_natural', { color: pal.batten, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFletch = makeMat('mat_shield_fletch', 'cloth_accent', { color: pal.fletch, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_shield_ember', 'emissive_core', {
        color: emberHex, roughness: 0.10, metalness: 0.14,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.weathered_oak;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_wood_inner) matByName.mat_shield_wood_inner.color.set(p.woodInner);
        if (matByName.mat_shield_batten) matByName.mat_shield_batten.color.set(p.batten);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_fletch) matByName.mat_shield_fletch.color.set(p.fletch);
        if (matByName.mat_shield_ember) {
            matByName.mat_shield_ember.color.set(eHex);
            setDayEmissive(matByName.mat_shield_ember, eHex, 0.24);
            setNightEmissive(matByName.mat_shield_ember, eHex, 1.50);
        }
    });

    const yCirc = (x) => Math.sqrt(Math.max(0.0004, L.rShield * L.rShield - x * x));
    const boardGroup = markNamedPart(makeGroup('shield_board_group'));
    animGroup.add(boardGroup);

    const gap = 0.003 * S;
    const pw = L.plankW;

    // Plank 0: Far-left intact arc with battle notch
    const p0x0 = -L.rShield + 0.004 * S;
    const p0x1 = -L.rShield + pw - gap;
    const p0Geo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [p0x0, -yCirc(p0x0) * 0.92],
        [p0x1, -yCirc(p0x1)],
        [p0x1, yCirc(p0x1)],
        [p0x0, yCirc(p0x0) * 0.92],
        [p0x0 - 0.002 * S, 0.14 * L.rShield],
        [p0x0 + 0.022 * S, 0.08 * L.rShield],
        [p0x0 - 0.002 * S, 0.01 * L.rShield]
    ], L.boardThick, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const plank0 = markNamedPart(makeMesh('shield_plank_0', p0Geo, matWood));
    plank0.position.set(0, 0, L.boardMidZ);
    plank0.rotation.y = (rand() - 0.5) * 0.03;
    boardGroup.add(plank0);
    p0Geo.dispose();

    // Plank 1: Mid-left wide plank (centered in local X for clean decal mounting)
    const p1Center = -L.rShield + pw * 1.5;
    const p1Half = pw * 0.5 - gap;
    const p1TopL = yCirc(p1Center - p1Half);
    const p1TopR = yCirc(p1Center + p1Half);
    const p1BotL = -yCirc(p1Center - p1Half);
    const p1BotR = -yCirc(p1Center + p1Half);
    const p1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-p1Half, p1BotL],
        [p1Half, p1BotR],
        [p1Half, p1TopR],
        [p1Half * 0.25, p1TopR - 0.028 * S],
        [-p1Half * 0.15, p1TopL - 0.052 * S],
        [-p1Half, p1TopL]
    ], L.boardThick, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const plank1 = markNamedPart(makeMesh('shield_plank_1', p1Geo, matWood));
    plank1.position.set(p1Center, 0, L.boardMidZ);
    boardGroup.add(plank1);
    p1Geo.dispose();

    // Plank 2: Center plank behind boss with diagonal cleft into upper-right fracture
    const p2Half = pw * 0.5 - gap;
    const p2TopL = yCirc(-p2Half);
    const p2Bot = -yCirc(p2Half);
    const p2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-p2Half, p2Bot],
        [p2Half, p2Bot],
        [p2Half, L.rShield * 0.44],
        [p2Half * 0.18, L.rShield * 0.58],
        [p2Half * 0.55, L.rShield * 0.72],
        [-p2Half * 0.12, p2TopL * 0.94],
        [-p2Half, p2TopL]
    ], L.boardThick, 0.008 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const plank2 = markNamedPart(makeMesh('shield_plank_2', p2Geo, matWood));
    plank2.position.set(0, 0, L.boardMidZ);
    boardGroup.add(plank2);
    p2Geo.dispose();

    // Plank 3: Mid-right shattered plank (upper third sheared off into jagged splinters)
    const p3x0 = pw * 0.5 + gap;
    const p3x1 = pw * 1.5 - gap;
    const p3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [p3x0, -yCirc(p3x0)],
        [p3x1, -yCirc(p3x1)],
        [p3x1, L.rShield * 0.16],
        [p3x0 + pw * 0.68, L.rShield * 0.28],
        [p3x0 + pw * 0.46, L.rShield * 0.14],
        [p3x0 + pw * 0.22, L.rShield * 0.36],
        [p3x0, L.rShield * 0.24]
    ], L.boardThick, 0.007 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const plank3 = markNamedPart(makeMesh('shield_plank_3', p3Geo, matWood));
    plank3.position.set(0, 0, L.boardMidZ);
    plank3.rotation.y = 0.035;
    boardGroup.add(plank3);
    p3Geo.dispose();

    // Plank 4: Far-right broken lower shard, tilted slightly but bolted to rear lower batten
    const p4x0 = pw * 1.5 + gap;
    const p4x1 = L.rShield - 0.004 * S;
    const p4Geo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [p4x0, -yCirc(p4x0)],
        [p4x1, -yCirc(p4x1) * 0.90],
        [p4x1, -L.rShield * 0.10],
        [p4x0 + pw * 0.48, L.rShield * 0.06],
        [p4x0, -L.rShield * 0.02]
    ], L.boardThick, 0.007 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const plank4 = markNamedPart(makeMesh('shield_plank_4', p4Geo, matWood));
    plank4.position.set(0.005 * S, -0.008 * S, L.boardMidZ - 0.002 * S);
    plank4.rotation.z = -0.045;
    boardGroup.add(plank4);
    p4Geo.dispose();

    // Exposed pale inner-wood splinters embedded along the sheared fracture line
    const splinterSpecs = [
        { pos: [p2Half * 0.52, L.rShield * 0.46, L.boardMidZ], len: 0.075 * S, w: 0.024 * S, rotZ: -0.42 },
        { pos: [p3x0 + pw * 0.22, L.rShield * 0.28, L.boardMidZ + 0.003 * S], len: 0.088 * S, w: 0.028 * S, rotZ: -0.22 },
        { pos: [p3x0 + pw * 0.65, L.rShield * 0.19, L.boardMidZ - 0.002 * S], len: 0.072 * S, w: 0.024 * S, rotZ: -0.58 },
        { pos: [p4x0 + pw * 0.36, L.rShield * 0.01, L.boardMidZ], len: 0.068 * S, w: 0.022 * S, rotZ: -0.78 },
        { pos: [p1Center - p1Half * 0.12, p1TopL - 0.042 * S, L.boardMidZ], len: 0.056 * S, w: 0.022 * S, rotZ: 0.18 }
    ];
    splinterSpecs.forEach((sp, idx) => {
        const sGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-sp.w * 0.5, -0.022 * S],
            [sp.w * 0.5, -0.022 * S],
            [sp.w * 0.22, sp.len * 0.55],
            [0, sp.len],
            [-sp.w * 0.32, sp.len * 0.48]
        ], L.boardThick * 0.72, 0.004 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.10);
        const sMesh = makeMesh(`shield_splinter_${idx}`, sGeo, matWoodInner);
        sMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        sMesh.rotation.z = sp.rotZ;
        boardGroup.add(sMesh);
        sGeo.dispose();
    });

    // Broken & peeled-back iron rim arcs wrapping intact perimeter
    const buildRimArc = (name, startDeg, endDeg, segs, peelStart, peelEnd) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = ((startDeg + (endDeg - startDeg) * t) * Math.PI) / 180;
            let rad = L.rShield + 0.006 * S;
            let zOff = L.boardMidZ;
            if (peelStart && i === 0) { rad += 0.032 * S; zOff += 0.028 * S; }
            if (peelEnd && i === segs) { rad += 0.036 * S; zOff += 0.026 * S; }
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad, zOff]);
        }
        const arcGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.rRim, segs * 2, 8, {
            profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
        }), 0.12);
        const arcMesh = markNamedPart(makeMesh(name, arcGeo, matIron));
        animGroup.add(arcMesh);
        arcGeo.dispose();
    };
    buildRimArc('shield_rim_arc_upper', 88, 222, 14, true, false);
    buildRimArc('shield_rim_arc_lower', 218, 344, 14, false, true);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rimRivetAngles = [104, 136, 168, 200, 236, 268, 300, 328];
    rimRivetAngles.forEach((deg, idx) => {
        const a = (deg * Math.PI) / 180;
        const rPos = L.rShield - 0.012 * S;
        const riv = makeMesh(`shield_rim_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * rPos, Math.sin(a) * rPos, L.boardFrontZ + 0.002 * S);
        animGroup.add(riv);
    });

    // Central iron boss (umbo) + flanged collar + rivets + diagonal battle cleave ridge
    const bossFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBossFlange, 0], [L.rBossFlange, 0.012 * S],
        [L.rBoss * 1.04, 0.018 * S], [0, 0.018 * S]
    ], 18), 0.14);
    const bossFlange = markNamedPart(makeMesh('shield_boss_flange', bossFlangeGeo, matIron));
    bossFlange.rotation.x = Math.PI * 0.5;
    bossFlange.position.set(0, 0, L.boardFrontZ - 0.004 * S);
    animGroup.add(bossFlange);
    bossFlangeGeo.dispose();

    const bossDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.96, L.bossDepth * 0.34],
        [L.rBoss * 0.76, L.bossDepth * 0.72], [L.rBoss * 0.38, L.bossDepth * 0.95], [0, L.bossDepth]
    ], 18), 0.16);
    const bossDome = markNamedPart(makeMesh('shield_boss_dome', bossDomeGeo, matIron));
    bossDome.rotation.x = Math.PI * 0.5;
    bossDome.position.set(0, 0, L.boardFrontZ + 0.008 * S);
    animGroup.add(bossDome);
    bossDomeGeo.dispose();

    const bossScarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoss * 1.15, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const bossScar = makeMesh('shield_boss_cleave_ridge', bossScarGeo, matBrass);
    bossScar.position.set(L.rBoss * 0.18, L.rBoss * 0.16, L.boardFrontZ + L.bossDepth * 0.72);
    bossScar.rotation.set(0.18, 0.25, 0.68);
    animGroup.add(bossScar);
    bossScarGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.26;
        const rb = L.rBossFlange * 0.86;
        const briv = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matBrass);
        briv.position.set(Math.cos(a) * rb, Math.sin(a) * rb, L.boardFrontZ + 0.010 * S);
        animGroup.add(briv);
    }

    // Localized glowing ember/rune fracture shard under core_pivot (<= 10% accent rule)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [p2Half * 0.55, L.rShield * 0.36, L.boardMidZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const shardMesh = makeMesh('shield_fracture_ember', shardGeo, matEmber, false);
    shardMesh.scale.set(0.65, 1.35, 0.65);
    shardMesh.rotation.z = -0.35;
    corePivot.add(shardMesh);
    shardGeo.dispose();

    // Painted weathered heraldry decal on intact front-left plank (unobstructed)
    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = accentHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.12, h * 0.08);
        ctx2d.lineTo(w * 0.88, h * 0.08);
        ctx2d.lineTo(w * 0.88, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.94);
        ctx2d.lineTo(w * 0.12, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.fletch;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.62);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.woodInner;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.20);
        ctx2d.lineTo(w * 0.82, h * 0.58);
        ctx2d.moveTo(w * 0.30, h * 0.74);
        ctx2d.lineTo(w * 0.78, h * 0.66);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.08, alphaTest: 0.25 });
    mountSurfaceDecal('shield_heraldry_decal', plank1, heraldryMat, [pw * 0.78, pw * 0.92], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-0.008 * S, -L.rShield * 0.34], conformToSurface: 'auto', parent: animGroup
    });

    // Structure Knob 1: Heavy riveted iron cross-straps & fracture repair plate
    if (hasIronReinforcement) {
        const strapGeoL = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 0.64, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.4));
        const strapL = markNamedPart(makeMesh('shield_iron_strap_l', strapGeoL, matIron));
        strapL.position.set(-L.rShield * 0.62, 0, L.boardFrontZ + 0.004 * S);
        animGroup.add(strapL);
        strapGeoL.dispose();

        const strapGeoBot = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rShield * 0.62, 0.016 * S, 0.006 * S, 2, 2.4));
        const strapBot = markNamedPart(makeMesh('shield_iron_strap_bot', strapGeoBot, matIron));
        strapBot.position.set(0, -L.rShield * 0.62, L.boardFrontZ + 0.004 * S);
        animGroup.add(strapBot);
        strapGeoBot.dispose();

        const patchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.085 * S, -0.036 * S], [0.085 * S, -0.036 * S],
            [0.095 * S, 0.024 * S], [-0.075 * S, 0.038 * S]
        ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const patchPlate = markNamedPart(makeMesh('shield_iron_patch_plate', patchGeo, matIron));
        patchPlate.position.set(L.rShield * 0.34, -L.rShield * 0.28, L.boardFrontZ + 0.005 * S);
        patchPlate.rotation.z = -0.34;
        animGroup.add(patchPlate);
        patchGeo.dispose();

        const patchRivets = [
            [-L.rShield * 0.78, 0], [-L.rShield * 0.48, 0],
            [0, -L.rShield * 0.78], [0, -L.rShield * 0.48],
            [L.rShield * 0.26, -L.rShield * 0.25], [L.rShield * 0.42, -L.rShield * 0.31]
        ];
        patchRivets.forEach(([rx, ry], idx) => {
            const pr = makeMesh(`shield_strap_rivet_${idx}`, rivetGeo, matBrass);
            pr.position.set(rx, ry, L.boardFrontZ + 0.012 * S);
            animGroup.add(pr);
        });
    }

    // Structure Knob 2: Embedded battle arrow stuck into upper-left plank
    if (hasEmbeddedArrow) {
        const arrowGroup = markNamedPart(makeGroup('shield_embedded_arrow'));
        arrowGroup.position.set(p1Center + 0.006 * S, L.rShield * 0.34, L.boardFrontZ - 0.018 * S);
        arrowGroup.rotation.set(-0.32, 0.26, 0.18);
        animGroup.add(arrowGroup);

        const shaftLen = 0.28 * S;
        const shaftGeo = makeTaperedTube([[0, 0, 0], [0, 0, shaftLen]], [0.009 * S, 0.0075 * S], 8, 8, { capEnds: true });
        arrowGroup.add(makeMesh('arrow_shaft', shaftGeo, matWoodInner));
        shaftGeo.dispose();

        const collarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 10);
        const collar = makeMesh('arrow_entry_collar', collarGeo, matIron);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, 0, 0.012 * S);
        arrowGroup.add(collar);
        collarGeo.dispose();

        const nockGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.013 * S, 0.018 * S], [0, 0.022 * S]], 10);
        const nock = makeMesh('arrow_nock', nockGeo, matLeather);
        nock.rotation.x = Math.PI * 0.5;
        nock.position.set(0, 0, shaftLen - 0.010 * S);
        arrowGroup.add(nock);
        nockGeo.dispose();

        const vaneGeo = makeBeveledExtrude([
            [0, 0], [0.072 * S, 0], [0.062 * S, 0.026 * S], [0.012 * S, 0.020 * S]
        ], 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
        for (let f = 0; f < 3; f++) {
            const vane = makeMesh(`arrow_fletch_${f}`, vaneGeo, matFletch);
            vane.position.set(0, 0, shaftLen - 0.088 * S);
            vane.rotation.z = (f / 3) * Math.PI * 2;
            arrowGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    // Rear (-Z) Construction: Wooden bracing battens, grip bar at [0,0,0], forearm cushion & leather strap
    const rearGroup = markNamedPart(makeGroup('shield_rear_harness'));
    animGroup.add(rearGroup);

    const topBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.12, L.battenH, L.battenD, 0.008 * S, 2, 2.4));
    const topBatten = markNamedPart(makeMesh('rear_batten_top', topBattenGeo, matBatten));
    topBatten.position.set(-L.rShield * 0.24, L.battenY, L.battenZ);
    rearGroup.add(topBatten);
    topBattenGeo.dispose();

    const botBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.66, L.battenH, L.battenD, 0.008 * S, 2, 2.4));
    const botBatten = markNamedPart(makeMesh('rear_batten_bot', botBattenGeo, matBatten));
    botBatten.position.set(0.01 * S, -L.battenY, L.battenZ);
    rearGroup.add(botBatten);
    botBattenGeo.dispose();

    const rearBoltPts = [
        [-L.rShield * 0.66, L.battenY], [0, L.battenY],
        [-L.rShield * 0.66, -L.battenY], [0, -L.battenY], [L.rShield * 0.68, -L.battenY]
    ];
    rearBoltPts.forEach(([bx, by], idx) => {
        const bolt = makeMesh(`rear_batten_bolt_${idx}`, rivetGeo, matIron);
        bolt.position.set(bx, by, L.battenZ - L.battenD * 0.5);
        rearGroup.add(bolt);
    });

    // Ergonomic sculpted grip bar strictly centered at [0, 0, 0]
    const halfG = L.gripLen * 0.5;
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfG], [L.rGrip * 1.15, -halfG], [L.rGrip * 0.92, -halfG * 0.72],
        [L.rGrip * 1.08, 0], [L.rGrip * 0.92, halfG * 0.72],
        [L.rGrip * 1.15, halfG], [0, halfG]
    ], 14), 0.10);
    const gripBar = markNamedPart(makeMesh('rear_grip_bar', gripGeo, matBatten));
    gripBar.position.set(0, 0, 0);
    rearGroup.add(gripBar);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -halfG * 0.76, halfG * 0.76, {
        turns: 4.5, width: 0.018 * S, thickness: 0.004 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('rear_grip_leather_wrap', wrapGeo, matLeather);
    rearGroup.add(gripWrap);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const bracketGeo = makeTaperedTube([
            [0, sy * (halfG - 0.012 * S), 0],
            [0, sy * (halfG + 0.022 * S), 0.018 * S],
            [0, sy * L.battenY, L.battenZ + 0.004 * S]
        ], [0.015 * S, 0.014 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.55, capEnds: true });
        rearGroup.add(makeMesh(`rear_grip_standoff_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron));
        bracketGeo.dispose();
    }

    // Rear padded leather forearm cushion & buckled forearm strap
    const padX = -L.rShield * 0.36;
    const padGeo = makeRoundedBox(0.11 * S, 0.17 * S, 0.026 * S, 0.010 * S, 2, 2.3);
    const armPad = markNamedPart(makeMesh('rear_forearm_pad', padGeo, matLeather));
    armPad.position.set(padX, 0, L.boardBackZ - 0.008 * S);
    rearGroup.add(armPad);
    padGeo.dispose();

    const strapGeo = makeTaperedTube([
        [padX, L.battenY * 0.92, L.battenZ],
        [padX, 0.085 * S, -0.036 * S],
        [padX, 0, -0.056 * S],
        [padX, -0.085 * S, -0.036 * S],
        [padX, -L.battenY * 0.92, L.battenZ]
    ], 0.020 * S, 18, 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, -1], capEnds: true });
    const armStrap = markNamedPart(makeMesh('rear_forearm_strap', strapGeo, matLeather));
    rearGroup.add(armStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    const buckle = makeMesh('rear_strap_buckle', buckleGeo, matBrass);
    buckle.position.set(padX, 0.042 * S, -0.048 * S);
    buckle.rotation.x = 0.28;
    rearGroup.add(buckle);
    buckleGeo.dispose();

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.boardFrontZ + L.bossDepth + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: battle_fury_cleaver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky two-handed asymmetric battle cleaver with dark forged spine, molten fury core, and modular war-spikes/tassel.

export const meta = {
    id: 'battle_fury_cleaver',
    name: 'Battle Fury Cleaver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'cleaver', 'axe', 'berserker', 'orc', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        cleaverWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        furyMod: { type: 'select', group: 'structure', default: 'full_berserk', options: ['standard', 'spiked_spine', 'full_berserk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Fury Cleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.78, cleaverWidth: 0.36, furyMod: 'full_berserk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Chopper', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, cleaverWidth: 0.28, furyMod: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan War Cleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, cleaverWidth: 0.46, furyMod: 'full_berserk', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Embercore Berserker', values: { rarity: 'epic', accentColor: '#FF4500', bladeLength: 0.84, cleaverWidth: 0.38, furyMod: 'full_berserk', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Executioner', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.72, cleaverWidth: 0.44, furyMod: 'spiked_spine', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['berserker_war_helm', 'iron_spike_buckler', 'molten_war_totem', 'forged_battle_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.96, 0.78);
    const cleaverWidth = clamp(options.cleaverWidth, 0.28, 0.46, 0.36);
    const furyMod = pick(options.furyMod, ['standard', 'spiked_spine', 'full_berserk'], 'full_berserk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, cleaverWidth, furyMod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', edge: '#DCE6F0', spine: '#383F49', brass: '#8D99A6', grip: '#4D3322', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#AEB8C8', edge: '#D4DEEE', spine: '#2D2738', brass: '#7E659E', grip: '#3A2634', tassel: '#A371F7', glow: '#FF3B6B' },
        legendary: { blade: '#C6D0DA', edge: '#E6EEF5', spine: '#343A42', brass: '#D4A24C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpikes = furyMod === 'spiked_spine' || furyMod === 'full_berserk';
    const hasTassel = furyMod === 'full_berserk';

    const L = strictLayout({
        S,
        gripLen: 0.34 * S,
        rGrip: 0.026 * S,
        guardThickX: 0.074 * S,
        collarW: 0.132 * S,
        collarH: 0.115 * S,
        collarThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        cleaverW: cleaverWidth * S,
        bladeThickX: 0.038 * S,
        spineThickX: 0.058 * S,
        rBolt: 0.011 * S,
        rGem: 0.036 * S
    });

    const matBlade = makeMat('mat_cleaver_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_cleaver_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSpine = makeMat('mat_cleaver_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cleaver_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_cleaver_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_cleaver_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_cleaver_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cleaver_blade) matByName.mat_cleaver_blade.color.set(p.blade);
        if (matByName.mat_cleaver_edge) matByName.mat_cleaver_edge.color.set(p.edge);
        if (matByName.mat_cleaver_spine) matByName.mat_cleaver_spine.color.set(p.spine);
        if (matByName.mat_cleaver_brass) matByName.mat_cleaver_brass.color.set(p.brass);
        if (matByName.mat_cleaver_grip) matByName.mat_cleaver_grip.color.set(p.grip);
        if (matByName.mat_cleaver_tassel) matByName.mat_cleaver_tassel.color.set(p.tassel);
        if (matByName.mat_cleaver_core) {
            matByName.mat_cleaver_core.color.set(g);
            setDayEmissive(matByName.mat_cleaver_core, g, 0.38);
            setNightEmissive(matByName.mat_cleaver_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bandGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.24, -0.012 * S], [L.rGrip * 1.32, 0],
        [L.rGrip * 1.24, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const [i, by] of [-0.072 * S, 0.072 * S].entries()) {
        const band = makeMesh(`grip_iron_band_${i + 1}`, bandGeo, matSpine);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0.014 * S], [0.028 * S, 0.008 * S], [0.044 * S, -0.026 * S],
        [0.012 * S, -0.018 * S], [-0.018 * S, -0.014 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`pommel_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matSpine);
        fang.position.set(0, gripRes.pommelBottomY + 0.024 * S, sz * 0.022 * S);
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    if (!hasTassel) {
        const spikeGeo = makeLatheProfile([
            [0, -0.058 * S], [0.018 * S, -0.022 * S], [0.026 * S, 0], [0, 0.012 * S]
        ], 8);
        const pomSpike = makeMesh('pommel_breaker_spike', spikeGeo, matBrass);
        pomSpike.position.set(0, gripRes.pommelBottomY + 0.004 * S, 0);
        animGroup.add(pomSpike);
        spikeGeo.dispose();
    }

    const guardY = gripRes.topY + 0.022 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.cleaverW * 0.34, 0.022 * S],
        [-L.cleaverW * 0.24, -0.034 * S],
        [0, -0.042 * S],
        [L.cleaverW * 0.26, -0.036 * S],
        [L.cleaverW * 0.42, -0.012 * S],
        [L.cleaverW * 0.38, 0.034 * S],
        [L.cleaverW * 0.16, 0.046 * S],
        [-L.cleaverW * 0.12, 0.052 * S],
        [-L.cleaverW * 0.38, 0.058 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_bolster_guard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarY = guardY + 0.068 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarW, 0.012 * S, 2, 2.5), 0.12);
    const collarMesh = markNamedPart(makeMesh('weapon_tang_collar', collarGeo, matSpine));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX + 0.014 * S, 0.028 * S, L.collarW + 0.014 * S, 0.008 * S, 2, 2.5), 0.12);
    const strapMesh = makeMesh('weapon_collar_strap', strapGeo, matBrass);
    strapMesh.position.set(0, collarY - 0.032 * S, 0);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const crestMat = makeCanvasDecal('mat_fury_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.56);
        ctx2d.lineTo(w * 0.62, h * 0.56);
        ctx2d.lineTo(w * 0.72, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.86);
        ctx2d.lineTo(w * 0.38, h * 0.56);
        ctx2d.lineTo(w * 0.20, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('weapon_collar_crest_l', collarMesh, crestMat, [0.072 * S, 0.072 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('weapon_collar_crest_r', collarMesh, crestMat, [0.072 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, L.cleaverW * 0.04], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('weapon_fury_core', gemGeo, matCore, false));
    gemGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4), 0.10);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`core_cage_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matSpine);
        prong.position.set(0, guardY + 0.008 * S, L.cleaverW * 0.04 + sz * 0.042 * S);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const bladeBaseY = collarY + 0.026 * S;
    const bLen = L.bladeLen;
    const cW = L.cleaverW;

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cW * 0.32, -0.024 * S],
        [cW * 0.04, -0.024 * S],
        [cW * 0.08, bLen * 0.24],
        [cW * 0.04, bLen * 0.68],
        [-cW * 0.04, bLen * 0.90],
        [-cW * 0.26, bLen * 0.88],
        [-cW * 0.34, bLen * 0.56],
        [-cW * 0.30, bLen * 0.22]
    ], L.spineThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_cleaver_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cW * 0.18, -0.018 * S],
        [cW * 0.22, 0.010 * S],
        [cW * 0.44, bLen * 0.12],
        [cW * 0.64, bLen * 0.38],
        [cW * 0.62, bLen * 0.56],
        [cW * 0.48, bLen * 0.61],
        [cW * 0.60, bLen * 0.68],
        [cW * 0.58, bLen * 0.82],
        [cW * 0.26, bLen],
        [-cW * 0.16, bLen * 0.87]
    ], L.bladeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_cleaver_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [cW * 0.16, 0.022 * S],
        [cW * 0.28, 0.008 * S],
        [cW * 0.49, bLen * 0.12],
        [cW * 0.69, bLen * 0.38],
        [cW * 0.67, bLen * 0.56],
        [cW * 0.53, bLen * 0.61],
        [cW * 0.65, bLen * 0.68],
        [cW * 0.62, bLen * 0.82],
        [cW * 0.30, bLen + 0.014 * S],
        [cW * 0.18, bLen * 0.94],
        [cW * 0.46, bLen * 0.78],
        [cW * 0.48, bLen * 0.38]
    ], L.bladeThickX * 0.54, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('weapon_blade_edge_bevel', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const fullerH = bLen * 0.42;
    const fullerD = cW * 0.24;
    const fullerW = 0.022 * S;
    const runeGeo = makeRoundedBox(0.008 * S, fullerH * 0.66, fullerD * 0.34, 0.003 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const fullerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            fullerW, fullerH, fullerD, 0.016 * S, 0.007 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.10);
        const fuller = makeMesh(`weapon_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matSpine);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), bladeBaseY + bLen * 0.44, cW * 0.18);
        animGroup.add(fuller);
        fullerGeo.dispose();

        const rune = makeMesh(`weapon_fury_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matCore, false);
        rune.position.set(sx * (L.bladeThickX * 0.5 + 0.009 * S), bladeBaseY + bLen * 0.44, cW * 0.18);
        animGroup.add(rune);
    }
    runeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.014 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [bi, byFrac] of [0.16, 0.44, 0.72].entries()) {
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`spine_bolt_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.spineThickX * 0.50), bladeBaseY + bLen * byFrac, -cW * 0.14);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 16);
    eyeletGeo.rotateY(Math.PI * 0.5);
    const eyeletMesh = markNamedPart(makeMesh('weapon_cleaver_eyelet', eyeletGeo, matBrass));
    eyeletMesh.position.set(0, bladeBaseY + bLen * 0.78, cW * 0.24);
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const hangRingGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 6, 14);
    const hangRing = makeMesh('weapon_hang_ring', hangRingGeo, matSpine);
    hangRing.position.set(0, bladeBaseY + bLen * 0.74, cW * 0.24);
    hangRing.rotation.set(0.28, 0.45, 0);
    animGroup.add(hangRing);
    hangRingGeo.dispose();

    if (hasSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.026 * S], [-0.072 * S, 0.008 * S], [0.016 * S, 0.026 * S]
        ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (const [si, syFrac] of [0.26, 0.48, 0.68].entries()) {
            const sp = makeMesh(`spine_war_spike_${si + 1}`, spikeGeo, matBrass);
            sp.position.set(0, bladeBaseY + bLen * syFrac, -cW * 0.30);
            animGroup.add(sp);
        }
        spikeGeo.dispose();

        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.036 * S, 0.032 * S],
            [-0.115 * S, 0.056 * S],
            [-0.142 * S, -0.044 * S],
            [-0.088 * S, -0.004 * S],
            [-0.022 * S, -0.038 * S],
            [0.036 * S, -0.032 * S]
        ], 0.034 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const hook = markNamedPart(makeMesh('spine_breaker_hook', hookGeo, matSpine));
        hook.position.set(0, bladeBaseY + bLen * 0.84, -cW * 0.26);
        animGroup.add(hook);
        hookGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_war_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.115 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen, cW * 0.28], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cleaver_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
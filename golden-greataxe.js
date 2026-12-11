// Asset: golden_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi royal golden greataxe with dual leather-wrapped grips, faceted steel cutting edges, radiant core_pivot gem, and skinned pommel tassel.
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Tip: +Y | Cutting Edges: +Z/-Z

export const meta = {
    id: 'golden_greataxe',
    name: 'Golden Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.16, min: 0.94, max: 1.36, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'double_crescent', options: ['double_crescent', 'bearded_warpick'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Sovereign Greataxe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.16, bladeSpan: 0.48, headStyle: 'double_crescent', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard War-Pick Axe', values: { rarity: 'rare', accentColor: '', haftLength: 0.94, bladeSpan: 0.36, headStyle: 'bearded_warpick', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Suncleaver', values: { rarity: 'legendary', accentColor: '', haftLength: 1.36, bladeSpan: 0.62, headStyle: 'double_crescent', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Eclipse Greataxe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.22, bladeSpan: 0.50, headStyle: 'double_crescent', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dwarven Halberd-Axe', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 1.10, bladeSpan: 0.54, headStyle: 'bearded_warpick', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.94, 1.36, 1.16);
    const bladeSpan = clamp(options.bladeSpan, 0.36, 0.62, 0.48);
    const headStyle = pick(options.headStyle, ['double_crescent', 'bearded_warpick'], 'double_crescent');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpan, headStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#C8A458', edge: '#D6E2EE', core: '#2E3440', wood: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#D8A24A', edge: '#C8D4E6', core: '#252936', wood: '#5A3A28', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { gold: '#E0B04B', edge: '#E6EEF6', core: '#2C313A', wood: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLenS = haftLength * S;
    const bladeSpanS = bladeSpan * S;
    const haftBotY = -0.42 * haftLenS;
    const haftTopY = 0.46 * haftLenS;
    const headCenterY = haftTopY - 0.08 * S;
    const crownBaseY = haftTopY + 0.045 * S;
    const crownLen = 0.165 * S;

    const L = strictLayout({
        S,
        haftLen: haftLenS,
        haftBotY,
        haftTopY,
        rHaft: 0.023 * S,
        rGrip: 0.027 * S,
        mainGripY0: -0.105 * S,
        mainGripY1: 0.105 * S,
        offhandGripY: -0.255 * S,
        offhandGripY0: -0.345 * S,
        offhandGripY1: -0.165 * S,
        pommelBottomY: haftBotY - 0.072 * S,
        headCenterY,
        bladeReach: bladeSpanS * 0.54,
        bladeHeight: bladeSpanS * 0.72,
        bladeThickX: 0.046 * S,
        edgeThickX: 0.026 * S,
        socketW: 0.074 * S,
        socketH: 0.21 * S,
        socketD: 0.125 * S,
        crownBaseY,
        crownLen,
        crownTipY: crownBaseY + crownLen,
        isDoubleHead: headStyle === 'double_crescent'
    });

    const matGold = makeMat('mat_axe_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_gold) matByName.mat_axe_gold.color.set(p.gold);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.35);
            setNightEmissive(matByName.mat_axe_gem, g, 1.45);
        }
    });

    const haftGeo = makeLatheProfile([
        [0, L.haftBotY],
        [L.rHaft * 1.12, L.haftBotY + 0.01 * S],
        [L.rGrip, L.offhandGripY0],
        [L.rGrip * 1.04, L.offhandGripY],
        [L.rHaft * 0.94, L.offhandGripY1 + 0.03 * S],
        [L.rGrip, L.mainGripY0],
        [L.rGrip * 1.06, 0],
        [L.rGrip, L.mainGripY1],
        [L.rHaft * 0.96, L.mainGripY1 + 0.06 * S],
        [L.rHaft * 1.24, L.headCenterY - 0.14 * S],
        [L.rHaft * 1.35, L.haftTopY],
        [0, L.haftTopY + 0.015 * S]
    ], 14);
    const haftMesh = markNamedPart(makeMesh('axe_haft_wood', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.06, L.mainGripY0, L.mainGripY1, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('axe_grip_wrap_main', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, L.offhandGripY0, L.offhandGripY1, {
        turns: 3.5, samples: 36, thickness: 0.005 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('axe_grip_wrap_offhand', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.25, -0.014 * S], [L.rGrip * 1.42, 0],
        [L.rGrip * 1.25, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    for (const [tag, ry] of [
        ['main_top', L.mainGripY1 + 0.012 * S],
        ['main_bot', L.mainGripY0 - 0.012 * S],
        ['off_top', L.offhandGripY1 + 0.012 * S],
        ['off_bot', L.offhandGripY0 - 0.012 * S]
    ]) {
        const ring = makeMesh(`axe_grip_ring_${tag}`, ringGeo, matGold);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pommelBottomY],
        [0.024 * S, L.pommelBottomY + 0.014 * S],
        [0.048 * S, L.pommelBottomY + 0.036 * S],
        [0.042 * S, L.haftBotY - 0.008 * S],
        [0.034 * S, L.haftBotY + 0.018 * S],
        [0, L.haftBotY + 0.022 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('axe_pommel_cap', pommelGeo, matGold)));
    pommelGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const pommelGem = makeMesh('axe_pommel_gem', pommelGemGeo, matGem, false);
    pommelGem.position.set(0, L.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelGem);
    pommelGemGeo.dispose();

    const pRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pRing = makeMesh('axe_pommel_ring', pRingGeo, matGold);
    pRing.position.set(0, L.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pRing);
    pRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.013 * S, -0.142 * S, -0.016 * S]
    ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const bolsterBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headCenterY - 0.195 * S],
        [0.032 * S, L.headCenterY - 0.19 * S],
        [0.048 * S, L.headCenterY - 0.135 * S],
        [0.056 * S, L.headCenterY - 0.095 * S],
        [0, L.headCenterY - 0.09 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('axe_neck_bolster_bot', bolsterBotGeo, matGold)));
    bolsterBotGeo.dispose();

    const bolsterTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headCenterY + 0.088 * S],
        [0.054 * S, L.headCenterY + 0.092 * S],
        [0.046 * S, L.crownBaseY],
        [0.030 * S, L.crownBaseY + 0.022 * S],
        [0, L.crownBaseY + 0.026 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('axe_neck_bolster_top', bolsterTopGeo, matGold)));
    bolsterTopGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.014 * S, 2, 2.45), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matCore));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.155 * S, 0.058 * S, 0.006 * S, 2, 2.4), 0.12);
    const langetL = makeMesh('axe_langet_l', langetGeo, matGold);
    langetL.position.set(L.rHaft * 1.18, L.headCenterY - 0.185 * S, 0);
    animGroup.add(langetL);
    const langetR = makeMesh('axe_langet_r', langetGeo, matGold);
    langetR.position.set(-L.rHaft * 1.18, L.headCenterY - 0.185 * S, 0);
    animGroup.add(langetR);
    langetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a - 0.18) * w * 0.18, h * 0.5 + Math.sin(a - 0.18) * h * 0.18);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.18) * w * 0.18, h * 0.5 + Math.sin(a + 0.18) * h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('axe_crest_decal_l', langetL, crestMat, [0.044 * S, 0.044 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_crest_decal_r', langetR, crestMat, [0.044 * S, 0.044 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGold);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.socketW * 0.50), L.headCenterY, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    coreGemGeo.scale(1.12, 1.0, 0.86);
    corePivot.add(makeMesh('axe_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.crownLen, 0.056 * S, 0.072 * S, 0.036 * S, 0.42), 0.16);
    const crownMesh = markNamedPart(makeMesh('axe_crown_finial', crownGeo, matEdge));
    crownMesh.position.set(0, L.crownBaseY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const buildCrescentBladeSide = (tag, zSign) => {
        const rOut = L.bladeReach;
        const hHalf = L.bladeHeight * 0.5;
        const bodyPts = [
            [0.036 * S, -0.068 * S],
            [rOut * 0.48, -hHalf * 0.58],
            [rOut * 0.84, -hHalf * 0.94],
            [rOut * 0.94, -hHalf * 0.42],
            [rOut * 0.94, hHalf * 0.36],
            [rOut * 0.80, hHalf * 0.88],
            [rOut * 0.46, hHalf * 0.54],
            [0.036 * S, 0.068 * S]
        ];
        const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bladeThickX, 0.011 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.15);
        const bodyMesh = markNamedPart(makeMesh(`axe_blade_${tag}_body`, bodyGeo, matGold));
        bodyMesh.position.set(0, L.headCenterY, 0);
        if (zSign < 0) bodyMesh.rotation.y = Math.PI;
        animGroup.add(bodyMesh);
        bodyGeo.dispose();

        const edgePts = [
            [rOut * 0.72, -hHalf * 0.86],
            [rOut * 0.95, -hHalf * 1.02],
            [rOut * 1.08, -hHalf * 0.48],
            [rOut * 1.11, 0.0],
            [rOut * 1.06, hHalf * 0.46],
            [rOut * 0.90, hHalf * 0.96],
            [rOut * 0.68, hHalf * 0.80],
            [rOut * 0.84, 0.0]
        ];
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.edgeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = markNamedPart(makeMesh(`axe_blade_${tag}_edge`, edgeGeo, matEdge));
        edgeMesh.position.set(0, L.headCenterY, 0);
        if (zSign < 0) edgeMesh.rotation.y = Math.PI;
        animGroup.add(edgeMesh);
        edgeGeo.dispose();

        const fullerPts = [
            [0.052 * S, -0.044 * S],
            [rOut * 0.58, -hHalf * 0.44],
            [rOut * 0.68, 0.0],
            [rOut * 0.58, hHalf * 0.42],
            [0.052 * S, 0.044 * S]
        ];
        const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fullerPts, 0.010 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const rivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const fuller = makeMesh(`axe_fuller_${tag}_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
            fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.005 * S), L.headCenterY, 0);
            if (zSign < 0) fuller.rotation.y = Math.PI;
            animGroup.add(fuller);

            for (const [rTag, ry] of [['top', 0.042 * S], ['bot', -0.042 * S]]) {
                const riv = makeMesh(`axe_rivet_${tag}_${rTag}_${sx > 0 ? 'l' : 'r'}`, rivGeo, matGold);
                riv.position.set(sx * (L.bladeThickX * 0.5 + 0.009 * S), L.headCenterY + ry, zSign * (rOut * 0.34));
                animGroup.add(riv);
            }
        }
        fullerGeo.dispose();
        rivGeo.dispose();
    };

    buildCrescentBladeSide('front', 1);

    if (L.isDoubleHead) {
        buildCrescentBladeSide('rear', -1);
    } else {
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.92, 0.125 * S, 0.095 * S, 0.014 * S, 2, 2.45), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_warpick_poll', pollGeo, matGold));
        pollMesh.position.set(0, L.headCenterY, -0.075 * S);
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const pickReach = L.bladeReach * 0.88;
        const pickPts = [
            [0.068 * S, -0.042 * S],
            [pickReach * 0.62, -0.036 * S],
            [pickReach, -0.068 * S],
            [pickReach * 0.72, 0.018 * S],
            [0.068 * S, 0.046 * S]
        ];
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, L.edgeThickX * 1.15, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.18);
        const pickMesh = markNamedPart(makeMesh('axe_warpick_beak', pickGeo, matEdge));
        pickMesh.position.set(0, L.headCenterY, 0);
        pickMesh.rotation.y = Math.PI;
        animGroup.add(pickMesh);
        pickGeo.dispose();

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.075 * S, 0.005 * S, 2, 2.4), 0.12);
        const rivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const brace = makeMesh(`axe_warpick_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matCore);
            brace.position.set(sx * (L.socketW * 0.48), L.headCenterY, -0.075 * S);
            animGroup.add(brace);
            const riv = makeMesh(`axe_warpick_rivet_${sx > 0 ? 'l' : 'r'}`, rivGeo, matGold);
            riv.position.set(sx * (L.socketW * 0.56), L.headCenterY, -0.075 * S);
            animGroup.add(riv);
        }
        braceGeo.dispose();
        rivGeo.dispose();
    }

    if (roleProfile.enableEnergyCore) {
        const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.032 * S, 0.018 * S, 0.003 * S, 2, 2.4), 0.10);
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`axe_socket_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
            rune.position.set(sx * (L.socketW * 0.50), L.headCenterY + 0.072 * S, 0);
            animGroup.add(rune);
        }
        runeGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandGripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(haftMesh, { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_axe_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY, L.isDoubleHead ? 0 : 0.03 * S],
        halfExtents: [L.socketW * 0.65, L.bladeHeight * 0.52, L.bladeReach * 1.05],
        layer: 'equipment'
    });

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
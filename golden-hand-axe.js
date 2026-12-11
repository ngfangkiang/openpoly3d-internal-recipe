// Asset: golden_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'golden_hand_axe',
    name: 'Golden Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed_axe', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'hand_axe', 'hatchet', 'golden', 'paladin', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        backPollStyle: { type: 'select', group: 'structure', default: 'spike', options: ['hammer', 'spike', 'double_bit'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Vanguard Hatchet', values: { rarity: 'legendary', accentColor: '', haftLength: 0.56, bladeSpan: 0.28, backPollStyle: 'spike', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Camp Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.46, bladeSpan: 0.22, backPollStyle: 'hammer', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Double-Bit', values: { rarity: 'legendary', accentColor: '', haftLength: 0.68, bladeSpan: 0.36, backPollStyle: 'double_bit', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforge Night Axe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.58, bladeSpan: 0.30, backPollStyle: 'spike', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded War Poll', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 0.52, bladeSpan: 0.32, backPollStyle: 'hammer', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'dwarven_forge_anvil', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.46, 0.68, 0.56);
    const bladeSpan = clamp(options.bladeSpan, 0.22, 0.36, 0.28);
    const backPollStyle = pick(options.backPollStyle, ['hammer', 'spike', 'double_bit'], 'spike');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpan, backPollStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8A85A', edge: '#E2E9F0', core: '#343B46', wood: '#7E5432', grip: '#4A3122', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#D8A24A', edge: '#F0E0B8', core: '#2A2838', wood: '#5E3D2A', grip: '#3A2634', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { gold: '#E2AF42', edge: '#FAF0C4', core: '#2E333D', wood: '#8A5830', grip: '#5A3820', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        rHaft: 0.022 * S,
        haftTopY: (haftLength - 0.14) * S,
        headY: (haftLength - 0.17) * S,
        eyeW: 0.068 * S,
        eyeH: 0.118 * S,
        eyeD: 0.092 * S,
        bladeReach: bladeSpan * 0.72 * S,
        bladeH: bladeSpan * 0.92 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.022 * S,
        pollReach: bladeSpan * 0.44 * S,
        rRivet: 0.009 * S
    });

    const matGold = makeMat('mat_axe_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_gold) matByName.mat_axe_gold.color.set(p.gold);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.35);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    // Layer 4: Ergonomic wrapped grip & pommel strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Curved ergonomic wooden haft bridging grip to axe head
    const haftStartY = gripRes.topY - 0.018 * S;
    const haftSpan = L.haftTopY - haftStartY;
    const haftGeo = makeTaperedTube([
        [0, haftStartY, 0],
        [0, haftStartY + haftSpan * 0.32, -0.014 * S],
        [0, haftStartY + haftSpan * 0.68, 0.008 * S],
        [0, L.haftTopY + 0.012 * S, 0]
    ], [L.rHaft * 0.96, L.rHaft * 0.92, L.rHaft * 1.08, L.rHaft * 1.18], 14, 12, {
        profile: 'round', aspect: 1.24, normalHint: [0, 0, 1], capEnds: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_wood_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    // Mid-haft gilded reinforcement ferrule
    const bandY = haftStartY + haftSpan * 0.44;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rHaft * 1.26, -0.022 * S], [L.rHaft * 1.38, -0.012 * S],
        [L.rHaft * 1.38, 0.012 * S], [L.rHaft * 1.26, 0.022 * S], [0, 0.022 * S]
    ], 14, [1.0, 1.0, 1.22]), 0.14);
    const bandMesh = markNamedPart(makeMesh('axe_haft_ferrule', bandGeo, matGold));
    bandMesh.position.set(0, bandY, -0.008 * S);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // Layer 1 & 3: Heavy neck guard collar & dark metallic inner eye socket
    const neckGuardY = L.headY - L.eyeH * 0.56;
    const neckGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.eyeD * 0.64, -0.018 * S], [L.eyeD * 0.72, -0.024 * S],
        [L.eyeD * 0.86, 0.008 * S], [L.eyeD * 0.56, 0.028 * S],
        [-L.eyeD * 0.56, 0.026 * S], [-L.eyeD * 0.74, 0.004 * S]
    ], L.eyeW * 1.18, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const neckGuard = markNamedPart(makeMesh('axe_neck_guard', neckGuardGeo, matGold));
    neckGuard.position.set(0, neckGuardY, 0);
    animGroup.add(neckGuard);
    neckGuardGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.eyeH, L.eyeD, 0.012 * S, 2, 2.55), 0.12);
    const eyeCore = markNamedPart(makeMesh('axe_eye_core', eyeGeo, matCore));
    eyeCore.position.set(0, L.headY, 0);
    animGroup.add(eyeCore);
    eyeGeo.dispose();

    // Side reinforcement langets gripping the upper haft
    const langetH = 0.135 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetH, 0.036 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matGold);
        langet.position.set(sx * (L.rHaft * 1.06), neckGuardY - langetH * 0.42, 0.002 * S);
        animGroup.add(langet);
        for (const [idx, ry] of [0.22, -0.26].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${idx}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.rHaft * 1.06 + 0.007 * S), neckGuardY - langetH * 0.42 + ry * langetH, 0.002 * S);
            animGroup.add(riv);
        }
        // Top & bottom eye cheek rivets
        for (const [rIdx, rOff] of [[0.034 * S, 0.028 * S], [-0.034 * S, 0.028 * S], [0.034 * S, -0.028 * S], [-0.034 * S, -0.028 * S]].entries()) {
            const cRiv = makeMesh(`axe_cheek_rivet_${tag}_${rIdx}`, rivetGeo, matGold);
            cRiv.position.set(sx * (L.eyeW * 0.50), L.headY + rOff[0], rOff[1]);
            animGroup.add(cRiv);
        }
    }
    langetGeo.dispose();

    // Layer 2: Chunky bearded golden primary blade (+Z) + bright cutting edge
    const bR = L.bladeReach;
    const bH = L.bladeH;
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.eyeD * 0.22, -L.eyeH * 0.34],
        [bR * 0.42, -bH * 0.28],
        [bR * 0.78, -bH * 0.54],
        [bR * 0.94, -bH * 0.36],
        [bR * 0.98, 0.02 * S],
        [bR * 0.90, bH * 0.42],
        [bR * 0.68, bH * 0.50],
        [bR * 0.38, bH * 0.28],
        [L.eyeD * 0.22, L.eyeH * 0.36]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeBody = markNamedPart(makeMesh('axe_blade_body', bladeBodyGeo, matGold));
    bladeBody.position.set(0, L.headY, 0);
    animGroup.add(bladeBody);
    bladeBodyGeo.dispose();

    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bR * 0.72, -bH * 0.52],
        [bR * 0.96, -bH * 0.58],
        [bR * 1.12, -bH * 0.32],
        [bR * 1.16, 0.02 * S],
        [bR * 1.06, bH * 0.44],
        [bR * 0.80, bH * 0.52],
        [bR * 0.66, bH * 0.44],
        [bR * 0.88, bH * 0.30],
        [bR * 0.94, 0.02 * S],
        [bR * 0.86, -bH * 0.32]
    ], L.edgeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.20);
    const bladeEdge = markNamedPart(makeMesh('axe_blade_edge', bladeEdgeGeo, matEdge));
    bladeEdge.position.set(0, L.headY, 0);
    animGroup.add(bladeEdge);
    bladeEdgeGeo.dispose();

    // Recessed cheek fuller panels & glowing rune inlays on ±X blade faces
    const fullerW = 0.012 * S;
    const fullerH = bH * 0.38;
    const fullerD = bR * 0.42;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fGeo = makeRecessedPanel(fullerW, fullerH, fullerD, 0.008 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: true
        });
        const fuller = makeMesh(`axe_blade_fuller_${tag}`, fGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.50 + 0.002 * S), L.headY, bR * 0.50);
        animGroup.add(fuller);
        fGeo.dispose();

        if (roleProfile.enableEnergyCore || rarity !== 'rare') {
            const runeGeo = makeRoundedBox(0.005 * S, fullerH * 0.58, fullerD * 0.46, 0.002 * S, 1, 2.2);
            const rune = makeMesh(`axe_blade_rune_${tag}`, runeGeo, matGem, false);
            rune.position.set(sx * (L.bladeThickX * 0.50 + 0.004 * S), L.headY, bR * 0.50);
            animGroup.add(rune);
            runeGeo.dispose();
        }
    }

    // Layer 3B: Structural backPollStyle variation ('spike' | 'hammer' | 'double_bit')
    if (backPollStyle === 'spike') {
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.84, L.eyeH * 0.52, 0.032 * S, 0.008 * S, 2, 2.5), 0.14);
        const spikeCollar = markNamedPart(makeMesh('axe_back_collar', spikeCollarGeo, matGold));
        spikeCollar.position.set(0, L.headY + 0.004 * S, -L.eyeD * 0.54);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const pR = L.pollReach;
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.eyeD * 0.44, -0.022 * S],
            [-L.eyeD * 0.44 - pR * 0.48, -0.016 * S],
            [-L.eyeD * 0.44 - pR * 1.12, -0.036 * S],
            [-L.eyeD * 0.44 - pR * 0.62, 0.022 * S],
            [-L.eyeD * 0.44, 0.034 * S]
        ], L.bladeThickX * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.18);
        const spikeMesh = markNamedPart(makeMesh('axe_back_spike', spikeGeo, matEdge));
        spikeMesh.position.set(0, L.headY + 0.006 * S, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();
    } else if (backPollStyle === 'hammer') {
        const pollD = L.pollReach * 0.72;
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.94, L.eyeH * 0.66, pollD, 0.010 * S, 2, 2.5), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_hammer_poll', pollGeo, matGold));
        pollMesh.position.set(0, L.headY, -(L.eyeD * 0.46 + pollD * 0.42));
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const faceGeo = makeRecessedPanel(L.eyeW * 0.84, L.eyeH * 0.56, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, {
            upAxis: '-z', omitBack: true
        });
        const faceMesh = makeMesh('axe_hammer_face', faceGeo, matCore);
        faceMesh.position.set(0, L.headY, -(L.eyeD * 0.46 + pollD * 0.92));
        animGroup.add(faceMesh);
        faceGeo.dispose();

        for (const [sIdx, sOff] of [[1, 1], [1, -1], [-1, 1], [-1, -1]].entries()) {
            const stud = makeMesh(`axe_hammer_stud_${sIdx}`, rivetGeo, matEdge);
            stud.position.set(sOff[0] * L.eyeW * 0.24, L.headY + sOff[1] * L.eyeH * 0.16, -(L.eyeD * 0.46 + pollD * 0.95));
            animGroup.add(stud);
        }
    } else {
        const rB = bR * 0.78;
        const rH = bH * 0.80;
        const rearBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.eyeD * 0.22, -L.eyeH * 0.30],
            [-rB * 0.45, -rH * 0.26],
            [-rB * 0.82, -rH * 0.48],
            [-rB * 0.96, 0.01 * S],
            [-rB * 0.82, rH * 0.48],
            [-rB * 0.45, rH * 0.26],
            [-L.eyeD * 0.22, L.eyeH * 0.30]
        ], L.bladeThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
        const rearBody = markNamedPart(makeMesh('axe_rear_blade', rearBodyGeo, matGold));
        rearBody.position.set(0, L.headY, 0);
        animGroup.add(rearBody);
        rearBodyGeo.dispose();

        const rearEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-rB * 0.74, -rH * 0.46],
            [-rB * 0.98, -rH * 0.50],
            [-rB * 1.12, 0.01 * S],
            [-rB * 0.98, rH * 0.50],
            [-rB * 0.74, rH * 0.46],
            [-rB * 0.88, 0.01 * S]
        ], L.edgeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.20);
        const rearEdge = markNamedPart(makeMesh('axe_rear_edge', rearEdgeGeo, matEdge));
        rearEdge.position.set(0, L.headY, 0);
        animGroup.add(rearEdge);
        rearEdgeGeo.dispose();
    }
    rivetGeo.dispose();

    // Layer 5A: 256px Circular Solar Crest Decals on flat ±X eye cheeks
    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.30 : w * 0.13;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.34 });

    const decalD = Math.min(L.eyeH, L.eyeD) * 0.62;
    mountSurfaceDecal('axe_cheek_crest_l', eyeCore, crestMat, [decalD, decalD], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('axe_cheek_crest_r', eyeCore, crestMat, [decalD, decalD], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 5B: Top Crown Finial Cradle + Spinning `core_pivot` Solar Crystal
    const crownBaseY = L.headY + L.eyeH * 0.50;
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.eyeW * 0.44, 0], [L.eyeW * 0.48, 0.014 * S],
        [L.eyeW * 0.34, 0.028 * S], [0, 0.028 * S]
    ], 14, [1.0, 1.0, 1.18]), 0.14);
    const crownCollar = markNamedPart(makeMesh('axe_crown_collar', crownCollarGeo, matGold));
    crownCollar.position.set(0, crownBaseY - 0.006 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, 0], [0.010 * S, 0], [0.014 * S, 0.044 * S], [0.004 * S, 0.072 * S], [-0.008 * S, 0.056 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`axe_crown_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matGold);
        prong.position.set(0, crownBaseY + 0.014 * S, sz * 0.028 * S);
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const coreY = crownBaseY + 0.058 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    gemGeo.scale(0.85, 1.35, 0.85);
    const coreGem = makeMesh('axe_core_crystal', gemGeo, matGem, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    gemGeo.dispose();

    // Layer 5C: Pommel Ring & Skinned Cloth Tassel
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matGold);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + bH * 0.28, bR * 1.14], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_axe_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headY, (bR * 1.16 - L.pollReach) * 0.28],
        halfExtents: [L.eyeW * 0.62, bH * 0.56, (bR * 1.16 + L.pollReach) * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: stone_hatchet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi hand-knapped stone hatchet with sculpted hardwood haft, rawhide lashing, rune core & skinned charm.

export const meta = {
    id: 'stone_hatchet',
    name: 'Stone Hatchet',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'harvesting_tool', 'energy_core'],
    sceneTags: ['weapon', 'hatchet', 'axe', 'stone', 'tool', 'survival', 'primitive', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        stoneStyle: { type: 'select', group: 'style', default: 'flint_slate', options: ['flint_slate', 'obsidian_ember', 'mossy_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasLashingCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Flint Survival Hatchet', values: { stoneStyle: 'flint_slate', accentColor: '', handleLength: 0.56, bladeWidth: 0.24, hasLashingCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Hatchet', values: { stoneStyle: 'flint_slate', accentColor: '', handleLength: 0.44, bladeWidth: 0.18, hasLashingCharm: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Chieftain War Hatchet', values: { stoneStyle: 'mossy_granite', accentColor: '', handleLength: 0.72, bladeWidth: 0.30, hasLashingCharm: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rune Hatchet', values: { stoneStyle: 'obsidian_ember', accentColor: '#FF9E2C', handleLength: 0.60, bladeWidth: 0.26, hasLashingCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cleaver Axe', values: { stoneStyle: 'mossy_granite', accentColor: '#56A846', handleLength: 0.50, bladeWidth: 0.28, hasLashingCharm: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_pickaxe', 'wooden_campfire', 'primitive_spear', 'rawhide_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLoftSurface, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const stoneStyle = pick(options.stoneStyle, ['flint_slate', 'obsidian_ember', 'mossy_granite'], 'flint_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.44, 0.72, 0.56);
    const bladeWidth = clamp(options.bladeWidth, 0.18, 0.30, 0.24);
    const hasLashingCharm = options.hasLashingCharm !== undefined ? Boolean(options.hasLashingCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ stoneStyle, accentColor, handleLength, bladeWidth, hasLashingCharm, nightMode, scale: S });

    const rarityMap = { flint_slate: 'rare', mossy_granite: 'epic', obsidian_ember: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[stoneStyle]
    });

    const PALETTES = {
        flint_slate: {
            stone: '#6F7784', stoneEdge: '#9CA6B4', wood: '#9C6B3F', bark: '#654022',
            leather: '#5A3A22', bone: '#EFE5D1', glow: '#FF9E2C'
        },
        obsidian_ember: {
            stone: '#343944', stoneEdge: '#586072', wood: '#6E4726', bark: '#462C18',
            leather: '#482B1E', bone: '#E6D6BC', glow: '#FF6B2C'
        },
        mossy_granite: {
            stone: '#77827B', stoneEdge: '#A3B0A6', wood: '#8D6239', bark: '#583B21',
            leather: '#614127', bone: '#F2EAD9', glow: '#56A846'
        }
    };
    const pal = PALETTES[stoneStyle] || PALETTES.flint_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headYVal = (handleLength - 0.19) * S;
    const L = strictLayout({
        S,
        gripBotY: -0.155 * S,
        gripTopY: 0.105 * S,
        headY: headYVal,
        haftTopY: headYVal + 0.132 * S,
        rGrip: 0.025 * S,
        rNeck: 0.032 * S,
        rPommel: 0.034 * S,
        bladeW: bladeWidth * S,
        bladeFwdZ: bladeWidth * 0.68 * S,
        bladeBackZ: -bladeWidth * 0.34 * S,
        headH: 0.175 * S,
        headThickX: 0.064 * S,
        hasLashingCharm
    });

    const matStone = makeMat('mat_hatchet_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneEdge = makeMat('mat_hatchet_stone_edge', 'stone_mineral', {
        color: pal.stoneEdge, roughness: 0.62, metalness: 0.06, microKind: 'stone'
    });
    const matWood = makeMat('mat_hatchet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matBark = makeMat('mat_hatchet_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matLeather = makeMat('mat_hatchet_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBone = makeMat('mat_hatchet_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_hatchet_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneStyle] || PALETTES.flint_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hatchet_stone) matByName.mat_hatchet_stone.color.set(p.stone);
        if (matByName.mat_hatchet_stone_edge) matByName.mat_hatchet_stone_edge.color.set(p.stoneEdge);
        if (matByName.mat_hatchet_wood) matByName.mat_hatchet_wood.color.set(p.wood);
        if (matByName.mat_hatchet_bark) matByName.mat_hatchet_bark.color.set(p.bark);
        if (matByName.mat_hatchet_leather) matByName.mat_hatchet_leather.color.set(p.leather);
        if (matByName.mat_hatchet_bone) matByName.mat_hatchet_bone.color.set(p.bone);
        if (matByName.mat_hatchet_core) {
            matByName.mat_hatchet_core.color.set(g);
            setDayEmissive(matByName.mat_hatchet_core, g, 0.28);
            setNightEmissive(matByName.mat_hatchet_core, g, 1.45);
        }
    });

    // 1. Sculpted Hardwood Haft & Ergonomic Wrapped Grip
    const haftPath = [
        [0, L.gripBotY, -0.012 * S],
        [0, -0.105 * S, 0],
        [0, 0, 0],
        [0, L.gripTopY, 0],
        [0, L.headY - 0.055 * S, 0.008 * S],
        [0, L.headY + 0.045 * S, 0.003 * S],
        [0, L.haftTopY, -0.004 * S]
    ];
    const haftStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rPommel * 0.92, scaleY: L.rPommel * 1.12 },
        { t: 0.14, profile: 'circle', scaleX: L.rGrip * 0.96, scaleY: L.rGrip * 1.12 },
        { t: 0.34, profile: 'circle', scaleX: L.rGrip * 0.94, scaleY: L.rGrip * 1.08 },
        { t: 0.56, profile: 'circle', scaleX: L.rGrip * 1.04, scaleY: L.rGrip * 1.18 },
        { t: 0.80, profile: 'circle', scaleX: L.rNeck * 1.05, scaleY: L.rNeck * 1.24 },
        { t: 0.94, profile: 'circle', scaleX: L.rNeck * 1.16, scaleY: L.rNeck * 1.32 },
        { t: 1.0, profile: 'circle', scaleX: L.rNeck * 0.90, scaleY: L.rNeck * 1.06 }
    ];
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('hatchet_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rGrip * (1.06 + 0.06 * Math.sin(t * Math.PI)),
        -0.102 * S, 0.098 * S,
        { turns: 5.5, samples: 68, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.003 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('hatchet_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const collarProfile = [
        [0, -0.015 * S], [L.rGrip * 1.24, -0.015 * S],
        [L.rGrip * 1.36, -0.004 * S], [L.rGrip * 1.36, 0.006 * S],
        [L.rGrip * 1.22, 0.015 * S], [0, 0.015 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 14, [1.0, 1.0, 1.14]);
    const gripGuardBot = makeMesh('grip_collar_bot', collarGeo, matBark);
    gripGuardBot.position.set(0, -0.108 * S, -0.002 * S);
    animGroup.add(gripGuardBot);
    const gripGuardTop = makeMesh('grip_collar_top', collarGeo, matBark);
    gripGuardTop.position.set(0, 0.104 * S, 0.001 * S);
    animGroup.add(gripGuardTop);
    collarGeo.dispose();

    const pommelCapGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rPommel * 0.72, -0.024 * S],
        [L.rPommel * 1.18, -0.008 * S], [L.rPommel * 1.12, 0.012 * S],
        [L.rPommel * 0.82, 0.022 * S], [0, 0.022 * S]
    ], 14, [1.0, 1.0, 1.16]);
    const pommelCap = markNamedPart(makeMesh('hatchet_pommel_cap', pommelCapGeo, matBark));
    pommelCap.position.set(0, L.gripBotY - 0.006 * S, -0.012 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.75, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
    const knotMesh = makeMesh('haft_wood_knot', knotGeo, matBark);
    knotMesh.position.set(L.rGrip * 0.86, L.headY * 0.56, 0.006 * S);
    knotMesh.rotation.z = -0.18;
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // 2. Knapped Stone Head, Chipped Cutting Bevel & Hammer Poll
    const fwdZ = L.bladeFwdZ;
    const backZ = L.bladeBackZ;
    const hh = L.headH * 0.5;
    const stonePts = [
        [backZ, -hh * 0.44],
        [backZ * 0.35, -hh * 0.56],
        [fwdZ * 0.38, -hh * 0.88],
        [fwdZ * 0.84, -hh * 0.96],
        [fwdZ * 0.96, -hh * 0.45],
        [fwdZ * 0.98, hh * 0.25],
        [fwdZ * 0.80, hh * 0.92],
        [fwdZ * 0.30, hh * 0.78],
        [backZ * 0.38, hh * 0.54],
        [backZ, hh * 0.42]
    ];
    const stoneHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.headThickX, 0.013 * S, {
        axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2
    }), 0.16);
    const stoneHeadMesh = markNamedPart(makeMesh('hatchet_stone_head', stoneHeadGeo, matStone));
    stoneHeadMesh.position.set(0, L.headY, 0);
    animGroup.add(stoneHeadMesh);
    stoneHeadGeo.dispose();

    const edgePts = [
        [fwdZ * 0.62, -hh * 0.92],
        [fwdZ * 0.94, -hh * 0.98],
        [fwdZ * 1.12, -hh * 0.48],
        [fwdZ * 1.14, hh * 0.28],
        [fwdZ * 0.92, hh * 0.95],
        [fwdZ * 0.58, hh * 0.84],
        [fwdZ * 0.72, 0]
    ];
    const stoneEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.headThickX * 0.44, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.18);
    const stoneEdgeMesh = markNamedPart(makeMesh('hatchet_cutting_edge', stoneEdgeGeo, matStoneEdge));
    stoneEdgeMesh.position.set(0, L.headY, 0);
    animGroup.add(stoneEdgeMesh);
    stoneEdgeGeo.dispose();

    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.92, hh * 0.96, 0.044 * S, 0.012 * S, 2, 2.4), 0.14);
    const pollMesh = markNamedPart(makeMesh('hatchet_hammer_poll', pollGeo, matStoneEdge));
    pollMesh.position.set(0, L.headY, backZ - 0.010 * S);
    animGroup.add(pollMesh);
    pollGeo.dispose();

    const chipCoords = [
        [1, fwdZ * 0.44, hh * 0.34, 0.022], [-1, fwdZ * 0.48, -hh * 0.28, 0.024],
        [1, fwdZ * 0.68, -hh * 0.38, 0.020], [-1, fwdZ * 0.66, hh * 0.36, 0.021],
        [1, backZ * 0.52, -hh * 0.10, 0.018], [-1, backZ * 0.48, hh * 0.14, 0.019]
    ];
    for (const [idx, [sx, cz, cy, rad]] of chipCoords.entries()) {
        const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * S, {
            wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 0.34, scaleY: 0.92, scaleZ: 1.15, seed: 31 + idx * 7
        })), 0.14);
        const chip = makeMesh(`stone_flake_${idx + 1}`, chipGeo, idx % 2 === 0 ? matStoneEdge : matStone);
        chip.position.set(sx * (L.headThickX * 0.47), L.headY + cy, cz);
        chip.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.14);
        animGroup.add(chip);
        chipGeo.dispose();
    }

    // 3. Split-Haft Cheek Splints, Top Locking Wedge & Rawhide Cross-Lashing
    const splintGeo = makeRoundedBox(0.018 * S, 0.148 * S, 0.068 * S, 0.006 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const splint = makeMesh(`haft_cheek_splint_${sx > 0 ? 'l' : 'r'}`, splintGeo, matBark);
        splint.position.set(sx * (L.headThickX * 0.52), L.headY + 0.008 * S, 0.002 * S);
        animGroup.add(splint);
    }
    splintGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNeck * 1.38, 0.046 * S, L.rNeck * 1.56, 0.008 * S, 2, 2.4, 0.82), 0.10);
    const topWedge = markNamedPart(makeMesh('haft_locking_wedge', wedgeGeo, matBark));
    topWedge.position.set(0, L.haftTopY + 0.010 * S, -0.004 * S);
    animGroup.add(topWedge);
    wedgeGeo.dispose();

    const neckBindGeo = wrapRibbonOnSurface(
        () => L.rNeck * 1.36,
        L.headY - 0.095 * S, L.headY - 0.042 * S,
        { turns: 3.5, samples: 44, thickness: 0.0065 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'strap' }
    );
    const neckBind = markNamedPart(makeMesh('hatchet_neck_lashing', neckBindGeo, matLeather));
    animGroup.add(neckBind);
    neckBindGeo.dispose();

    const xOut = L.headThickX * 0.62;
    const strapPairs = [
        { tag: 'fwd_a', pts: [[xOut, L.headY - 0.056 * S, -0.022 * S], [xOut * 1.08, L.headY, 0.020 * S], [0, L.headY + hh * 0.66, 0.048 * S], [-xOut * 1.08, L.headY, 0.020 * S], [-xOut, L.headY - 0.056 * S, -0.022 * S]] },
        { tag: 'fwd_b', pts: [[xOut, L.headY + 0.068 * S, -0.020 * S], [xOut * 1.06, L.headY + 0.006 * S, 0.030 * S], [0, L.headY - hh * 0.62, 0.046 * S], [-xOut * 1.06, L.headY + 0.006 * S, 0.030 * S], [-xOut, L.headY + 0.068 * S, -0.020 * S]] },
        { tag: 'rear_a', pts: [[xOut, L.headY - 0.054 * S, 0.018 * S], [xOut * 1.06, L.headY, -0.030 * S], [0, L.headY + hh * 0.56, backZ * 0.56], [-xOut * 1.06, L.headY, -0.030 * S], [-xOut, L.headY - 0.054 * S, 0.018 * S]] },
        { tag: 'rear_b', pts: [[xOut, L.headY + 0.062 * S, 0.018 * S], [xOut * 1.06, L.headY - 0.006 * S, -0.028 * S], [0, L.headY - hh * 0.54, backZ * 0.54], [-xOut * 1.06, L.headY - 0.006 * S, -0.028 * S], [-xOut, L.headY + 0.062 * S, 0.018 * S]] }
    ];
    for (const sp of strapPairs) {
        const sGeo = makeTaperedTube(sp.pts, 0.0095 * S, 16, 8, { profile: 'strap', aspect: 0.48, capEnds: true });
        animGroup.add(makeMesh(`lashing_strap_${sp.tag}`, sGeo, matLeather));
        sGeo.dispose();
    }

    const pinGeo = makeLatheProfile([
        [0, -0.018 * S], [0.009 * S, -0.016 * S], [0.011 * S, 0], [0.009 * S, 0.016 * S], [0, 0.018 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`lashing_bone_toggle_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBone);
        pin.position.set(sx * (xOut + 0.004 * S), L.headY + 0.006 * S, 0.004 * S);
        pin.rotation.x = sx * 0.35;
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 4. Tribal Rune Decal & Hearth-Stone Energy Core
    const runeMat = makeCanvasDecal('mat_hatchet_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.26);
        ctx2d.lineTo(w * 0.52, h * 0.50);
        ctx2d.lineTo(w * 0.22, h * 0.74);
        ctx2d.moveTo(w * 0.48, h * 0.22);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.48, h * 0.78);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.50, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.45, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const decalSize = [L.bladeW * 0.36, L.headH * 0.46];
    mountSurfaceDecal('stone_rune_decal_l', stoneHeadMesh, runeMat, decalSize, {
        face: '+x', offsetUV: [0.026 * S, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('stone_rune_decal_r', stoneHeadMesh, runeMat, decalSize, {
        face: '-x', offsetUV: [-0.026 * S, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + hh * 0.62, 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
    corePivot.add(makeMesh('hatchet_rune_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Optional Structure Knob: Skinned Rawhide Pommel Lanyard & Bone Fang Charm
    if (L.hasLashingCharm) {
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.005 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('pommel_lanyard_ring', ringGeo, matBone));
        lanyardRing.position.set(0, L.gripBotY - 0.036 * S, -0.012 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.gripBotY - 0.046 * S, -0.012 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const cord = makeSkinnedTube('pommel_lanyard_cord', [
            [0, 0, 0], [0.006 * S, -0.048 * S, -0.008 * S], [0.010 * S, -0.098 * S, -0.014 * S]
        ], [0.0085 * S, 0.0075 * S, 0.0065 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.45
        });
        for (const b of cord.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const charmBead = makeMesh('lanyard_bone_bead', beadGeo, matBone);
        charmBead.position.set(0, -0.004 * S, 0);
        cord.tipBone.add(charmBead);

        const fangGeo = makeLatheProfile([
            [0, -0.042 * S], [0.004 * S, -0.028 * S], [0.0095 * S, -0.010 * S],
            [0.0105 * S, 0.002 * S], [0, 0.004 * S]
        ], 10);
        const charmFang = markNamedPart(makeMesh('lanyard_fang_charm', fangGeo, matBone));
        charmFang.position.set(0, -0.012 * S, 0);
        charmFang.rotation.z = 0.14;
        cord.tipBone.add(charmFang);
        fangGeo.dispose();

        for (const sx of [-1, 1]) {
            const neckBead = makeMesh(`neck_totem_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matBone);
            neckBead.position.set(sx * (L.rNeck * 1.46), L.headY - 0.068 * S, 0.014 * S);
            animGroup.add(neckBead);
        }
        beadGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + hh * 0.12, fwdZ * 1.12], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(haftMesh, { name: 'col_hatchet_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_hatchet_head', type: 'box', parentNode: animGroup,
        center: [0, L.headY, (fwdZ * 1.12 + backZ) * 0.5],
        halfExtents: [L.headThickX * 0.65, hh * 0.98, (fwdZ * 1.12 - backZ) * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
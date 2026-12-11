// Asset: iron_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky dwarven-forged iron battle axe with double-bit / pollaxe toggle,
// spiral leather choke-grip, ember rune core_pivot, and skinned pommel tassel.

export const meta = {
    id: 'iron_battle_axe',
    name: 'Iron Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'iron', 'dwarf', 'blacksmith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.28, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        isDoubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Double-Bit Axe', values: { rarity: 'epic', accentColor: '', haftLength: 1.08, bladeSpan: 0.42, isDoubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bearded Raider Handaxe', values: { rarity: 'common', accentColor: '', haftLength: 0.86, bladeSpan: 0.34, isDoubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Executioner Greataxe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.28, bladeSpan: 0.54, isDoubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Runic Axe', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 1.12, bladeSpan: 0.46, isDoubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbreaker Pollaxe', values: { rarity: 'rare', accentColor: '#00E5FF', haftLength: 1.18, bladeSpan: 0.42, isDoubleBit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_war_hammer', 'dwarf_veteran_warrior', 'round_viking_shield', 'blacksmith_anvil_forge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.86, 1.28, 1.08);
    const bladeSpan = clamp(options.bladeSpan, 0.32, 0.54, 0.42);
    const isDoubleBit = options.isDoubleBit !== undefined ? Boolean(options.isDoubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpan, isDoubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#545C66', edge: '#B4C0CC', brass: '#8E8372', core: '#323740', wood: '#7E5532', grip: '#4D3321', tassel: '#6B4834', glow: '#E07A2F' },
        rare: { iron: '#4B5563', edge: '#C4D2E0', brass: '#9AA8B8', core: '#2A303A', wood: '#6E482A', grip: '#3F2A1E', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { iron: '#434B56', edge: '#CDD8E4', brass: '#D4A24C', core: '#262B34', wood: '#7A4F2C', grip: '#4B2F1D', tassel: '#B83842', glow: '#FF6B00' },
        legendary: { iron: '#3A414C', edge: '#DCE6F0', brass: '#E2B254', core: '#22262E', wood: '#5E3B20', grip: '#3C2218', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        isDoubleBit,
        gripLen: 0.26 * S,
        rGrip: 0.024 * S,
        rHaftBot: 0.022 * S,
        rHaftTop: 0.030 * S,
        headCenterY: (haftLength - 0.36) * S,
        headH: 0.23 * S,
        socketW: 0.074 * S,
        socketD: 0.104 * S,
        bladeReach: bladeSpan * 0.56 * S,
        bladeHeight: bladeSpan * 0.72 * S,
        bladeThickX: 0.044 * S,
        spikeH: 0.155 * S,
        rRivet: 0.0085 * S
    });

    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_axe_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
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
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.30);
            setNightEmissive(matByName.mat_axe_gem, g, 1.55);
        }
    });

    // 1. Primary sculpted grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted hardwood upper haft with ergonomic swell & choke wrap
    const haftBotY = gripRes.topY - 0.018 * S;
    const haftTopY = L.headCenterY + L.headH * 0.44;
    const haftSpan = haftTopY - haftBotY;
    const chokeCenterY = gripRes.topY + haftSpan * 0.36;
    const chokeHalfH = 0.072 * S;

    const haftProfile = [
        [0, haftBotY],
        [L.rHaftBot, haftBotY],
        [L.rHaftBot * 0.96, haftBotY + haftSpan * 0.16],
        [L.rHaftBot * 1.12, chokeCenterY],
        [L.rHaftBot * 1.02, haftBotY + haftSpan * 0.62],
        [L.rHaftTop * 0.96, L.headCenterY - L.headH * 0.56],
        [L.rHaftTop * 1.08, L.headCenterY - L.headH * 0.34],
        [L.rHaftTop * 1.04, haftTopY],
        [0, haftTopY]
    ];
    const haftGeo = makeLatheProfile(haftProfile, 12, [0.88, 1.0, 1.14], 42);
    const haftMesh = markNamedPart(makeMesh('axe_haft_shaft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const chokeWrapGeo = wrapRibbonOnSurface(L.rHaftBot * 1.15, chokeCenterY - chokeHalfH, chokeCenterY + chokeHalfH, {
        turns: 4.5, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const chokeWrap = markNamedPart(makeMesh('axe_choke_wrap', chokeWrapGeo, matGrip));
    animGroup.add(chokeWrap);
    chokeWrapGeo.dispose();

    for (const [idx, yBand] of [chokeCenterY - chokeHalfH - 0.006 * S, chokeCenterY + chokeHalfH + 0.006 * S].entries()) {
        const bandGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rHaftBot * 1.28, -0.012 * S], [L.rHaftBot * 1.36, 0],
            [L.rHaftBot * 1.28, 0.012 * S], [0, 0.012 * S]
        ], 12, [0.90, 1.0, 1.15], 38);
        const band = makeMesh(`axe_choke_ferrule_${idx}`, bandGeo, matBrass);
        band.position.set(0, yBand, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Central forged socket, upper/lower collars & side langets
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.headH * 0.76, L.socketD, 0.014 * S, 2, 2.45), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matCore));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [tag, dy, rOuter] of [['bot', -L.headH * 0.44, 0.044 * S], ['top', L.headH * 0.44, 0.042 * S]]) {
        const colGeo = makeLatheProfile([
            [0, -0.022 * S], [rOuter * 0.88, -0.022 * S], [rOuter, -0.008 * S],
            [rOuter, 0.008 * S], [rOuter * 0.86, 0.022 * S], [0, 0.022 * S]
        ], 12, [0.92, 1.0, 1.18], 36);
        const collar = markNamedPart(makeMesh(`axe_collar_${tag}`, colGeo, matBrass));
        collar.position.set(0, L.headCenterY + dy, 0);
        animGroup.add(collar);
        colGeo.dispose();
    }

    const langetLen = 0.22 * S;
    const langetY = L.headCenterY - L.headH * 0.46 - langetLen * 0.42;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.032 * S, 0.005 * S, 2, 2.4), 0.12);
        const langet = makeMesh(`axe_langet_${tag}`, lGeo, matIron);
        langet.position.set(sx * (L.rHaftTop * 0.86), langetY, 0);
        animGroup.add(langet);
        lGeo.dispose();

        for (const [ri, ry] of [langetY + langetLen * 0.28, langetY - langetLen * 0.28].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rHaftTop * 0.86 + 0.006 * S), ry, 0);
            animGroup.add(riv);
        }
    }

    // 4. Swept bearded iron blades + bright honed steel edges + riveted cheek armor
    const buildAxeBladeWing = (dirZ, sideTag) => {
        const s = dirZ;
        const r = L.bladeReach;
        const h = L.bladeHeight;
        const rawBlade = [
            [s * 0.018 * S, -0.056 * S],
            [s * r * 0.46, -0.082 * S],
            [s * r * 0.78, -h * 0.52],
            [s * r * 0.96, -h * 0.28],
            [s * r * 1.00, 0],
            [s * r * 0.96, h * 0.26],
            [s * r * 0.78, h * 0.46],
            [s * r * 0.46, 0.072 * S],
            [s * 0.018 * S, 0.054 * S]
        ];
        const bladePts = s > 0 ? rawBlade : rawBlade.slice().reverse();
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.010 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const bladeMesh = markNamedPart(makeMesh(`axe_blade_${sideTag}`, bladeGeo, matIron));
        bladeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(bladeMesh);
        bladeGeo.dispose();

        const rawEdge = [
            [s * r * 0.70, -h * 0.46],
            [s * r * 0.84, -h * 0.56],
            [s * r * 1.04, -h * 0.29],
            [s * r * 1.08, 0],
            [s * r * 1.04, h * 0.28],
            [s * r * 0.84, h * 0.50],
            [s * r * 0.70, h * 0.40],
            [s * r * 0.84, 0]
        ];
        const edgePts = s > 0 ? rawEdge : rawEdge.slice().reverse();
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.50, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = markNamedPart(makeMesh(`axe_edge_${sideTag}`, edgeGeo, matEdge));
        edgeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(edgeMesh);
        edgeGeo.dispose();

        const rawCheek = [
            [s * 0.024 * S, -0.048 * S],
            [s * r * 0.54, -0.068 * S],
            [s * r * 0.62, 0],
            [s * r * 0.54, 0.064 * S],
            [s * 0.024 * S, 0.046 * S]
        ];
        const cheekPts = s > 0 ? rawCheek : rawCheek.slice().reverse();
        const cheekThick = L.bladeThickX + 0.014 * S;
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, cheekThick, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const cheekMesh = markNamedPart(makeMesh(`axe_cheek_plate_${sideTag}`, cheekGeo, matCore));
        cheekMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const [ri, rz, ry] of [[0, s * r * 0.44, 0.036 * S], [1, s * r * 0.44, -0.038 * S]]) {
                const riv = makeMesh(`axe_cheek_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matBrass);
                riv.position.set(sx * (cheekThick * 0.50 + 0.003 * S), L.headCenterY + ry, rz);
                animGroup.add(riv);
            }
        }
        return cheekMesh;
    };

    const frontCheekMesh = buildAxeBladeWing(1, 'front');

    if (L.isDoubleBit) {
        buildAxeBladeWing(-1, 'rear');
    } else {
        const pollDepth = L.bladeReach * 0.52;
        const pollPts = [
            [-0.018 * S, 0.050 * S],
            [-pollDepth, 0.062 * S],
            [-pollDepth, -0.062 * S],
            [-0.018 * S, -0.050 * S]
        ];
        const pollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pollPts, L.socketW * 0.82, 0.009 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_hammer_poll', pollGeo, matIron));
        pollMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.70, 0.106 * S, 0.026 * S, 0.008 * S, 2, 2.4), 0.14);
        const pollFace = makeMesh('axe_poll_face', faceGeo, matBrass);
        pollFace.position.set(0, L.headCenterY, -pollDepth - 0.006 * S);
        animGroup.add(pollFace);
        faceGeo.dispose();

        const backSpikeLen = L.bladeReach * 0.40;
        const backSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.016 * S, backSpikeLen * 0.55], [0, backSpikeLen]
        ], 4, null, 20)), 0.16);
        const backSpike = markNamedPart(makeMesh('axe_back_spike', backSpikeGeo, matEdge));
        backSpike.position.set(0, L.headCenterY, -pollDepth - 0.010 * S);
        backSpike.rotation.x = -Math.PI * 0.5;
        animGroup.add(backSpike);
        backSpikeGeo.dispose();

        makeStrutBetween('axe_poll_brace_top', [0, L.headCenterY + L.headH * 0.38, -0.018 * S], [0, L.headCenterY + 0.044 * S, -pollDepth * 0.72], 0.011 * S, matCore, { embed: 0.012 * S, parent: animGroup });
        makeStrutBetween('axe_poll_brace_bot', [0, L.headCenterY - L.headH * 0.38, -0.018 * S], [0, L.headCenterY - 0.044 * S, -pollDepth * 0.72], 0.011 * S, matCore, { embed: 0.012 * S, parent: animGroup });
    }

    // 5. Crown finial spike (+Y tip)
    const spikeBaseY = L.headCenterY + L.headH * 0.40;
    const spikePts = [
        [-0.032 * S, 0], [0.032 * S, 0], [0.020 * S, L.spikeH * 0.46],
        [0, L.spikeH], [-0.020 * S, L.spikeH * 0.46]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.036 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const spikeMesh = markNamedPart(makeMesh('axe_top_spike', spikeGeo, matEdge));
    spikeMesh.position.set(0, spikeBaseY, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    // 6. Forge-rune crest decals on both +X and -X front cheek plates
    const runeDecalMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.12);
        ctx2d.lineTo(w * 0.84, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.88);
        ctx2d.lineTo(w * 0.16, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.moveTo(w * 0.34, h * 0.40);
        ctx2d.lineTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.66, h * 0.40);
        ctx2d.moveTo(w * 0.36, h * 0.62);
        ctx2d.lineTo(w * 0.64, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('axe_rune_decal_l', frontCheekMesh, runeDecalMat, [0.064 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_rune_decal_r', frontCheekMesh, runeDecalMat, [0.064 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Central ember energy core_pivot + brass bezels + asymmetric forge ring
    const bezelGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 8, 14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.socketW * 0.50 + 0.002 * S), L.headCenterY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.14);
    gemGeo.scale(1.22, 0.94, 0.84);
    corePivot.add(makeMesh('axe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const asymRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const asymLug = makeMesh('axe_talisman_lug', rivetGeo, matIron);
    asymLug.position.set(0.018 * S, L.headCenterY - L.headH * 0.44, 0.046 * S);
    animGroup.add(asymLug);
    const asymRing = makeMesh('axe_talisman_ring', asymRingGeo, matBrass);
    asymRing.position.set(0.022 * S, L.headCenterY - L.headH * 0.44 - 0.018 * S, 0.052 * S);
    asymRing.rotation.set(0.18, 0.42, 0.14);
    animGroup.add(asymRing);
    asymRingGeo.dispose();
    rivetGeo.dispose();

    // 8. Pommel ring + skinned cloth tassel chain (<= 0.15 m)
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Standard weapon sockets & analytical colliders
    const axeTopY = spikeBaseY + L.spikeH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, chokeCenterY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, axeTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([socketMesh, frontCheekMesh, spikeMesh], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
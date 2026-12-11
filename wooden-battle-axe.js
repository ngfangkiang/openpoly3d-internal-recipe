// Asset: wooden_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi carved hardwood battle axe with forged collar, bearded edge, rune core, and optional double-bit & tassel.

export const meta = {
    id: 'wooden_battle_axe',
    name: 'Wooden Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'wooden', 'dwarf', 'viking', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'ironwood_brass', 'elder_rune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.08, step: 0.06 },
        doubleBit: { type: 'boolean', group: 'structure', default: false },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Cleaver', values: { woodFinish: 'oak_iron', accentColor: '', haftLength: 0.92, doubleBit: false, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Timber Hatchet', values: { woodFinish: 'oak_iron', accentColor: '', haftLength: 0.78, doubleBit: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ironwood Labrys', values: { woodFinish: 'ironwood_brass', accentColor: '', haftLength: 1.08, doubleBit: true, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rune Axe', values: { woodFinish: 'elder_rune', accentColor: '#FF9E2C', haftLength: 0.96, doubleBit: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Bit Ravager', values: { woodFinish: 'ironwood_brass', accentColor: '#3B8C5A', haftLength: 0.86, doubleBit: true, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_round_shield', 'dwarf_blacksmith_hero', 'carved_timber_club', 'oak_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_iron', 'ironwood_brass', 'elder_rune'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.78, 1.08, 0.92);
    const doubleBit = Boolean(options.doubleBit);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, haftLength, doubleBit, hasPommelTassel, nightMode, scale: S });

    const rarityMap = { oak_iron: 'rare', ironwood_brass: 'epic', elder_rune: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[woodFinish] || 'rare'
    });

    const PALETTES = {
        oak_iron: {
            haft: '#9C6B3F', headWood: '#82542D', edgeWood: '#C99B66',
            iron: '#424952', brass: '#D4A24C', leather: '#5A3A22',
            tassel: '#B84A39', glow: '#FF9E2C'
        },
        ironwood_brass: {
            haft: '#6E4726', headWood: '#52341C', edgeWood: '#A87C4F',
            iron: '#343A42', brass: '#E0AE52', leather: '#472C1A',
            tassel: '#3B8C5A', glow: '#FFB84D'
        },
        elder_rune: {
            haft: '#785233', headWood: '#4B3224', edgeWood: '#B58E63',
            iron: '#383E4A', brass: '#CFA049', leather: '#4A2F24',
            tassel: '#C93B4B', glow: '#FF7B1C'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const headCenterY = (haftLength - 0.16) * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        rShaftBot: 0.024 * S,
        rShaftMid: 0.022 * S,
        rShaftTop: 0.032 * S,
        headCenterY,
        socketW: 0.092 * S,
        socketH: 0.165 * S,
        socketD: 0.118 * S,
        bladeReach: 0.265 * S,
        bladeThickX: 0.056 * S,
        edgeThickX: 0.030 * S,
        bladeTopV: 0.145 * S,
        bladeBotV: -0.178 * S,
        rRivet: 0.011 * S,
        crownY: headCenterY + 0.125 * S
    });

    const matHaft = makeMat('mat_axe_haft', 'wood_natural', {
        color: pal.haft, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matHeadWood = makeMat('mat_axe_head_wood', 'wood_natural', {
        color: pal.headWood, roughness: 0.68, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matEdgeWood = makeMat('mat_axe_edge_wood', 'primary_surface', {
        color: pal.edgeWood, roughness: 0.44, metalness: 0.14, microKind: 'wood'
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRuneCore = makeMat('mat_axe_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_haft) matByName.mat_axe_haft.color.set(p.haft);
        if (matByName.mat_axe_head_wood) matByName.mat_axe_head_wood.color.set(p.headWood);
        if (matByName.mat_axe_edge_wood) matByName.mat_axe_edge_wood.color.set(p.edgeWood);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_rune_core) {
            matByName.mat_axe_rune_core.color.set(g);
            setDayEmissive(matByName.mat_axe_rune_core, g, 0.28);
            setNightEmissive(matByName.mat_axe_rune_core, g, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matRuneCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.014 * S;
    const shaftEndY = L.headCenterY + L.socketH * 0.56;
    const shaftSpan = shaftEndY - shaftStartY;
    const haftGeo = makeLatheProfile([
        [0, shaftStartY],
        [L.rShaftBot * 1.10, shaftStartY + 0.008 * S],
        [L.rShaftBot, shaftStartY + shaftSpan * 0.14],
        [L.rShaftMid, shaftStartY + shaftSpan * 0.44],
        [L.rShaftMid * 1.14, shaftStartY + shaftSpan * 0.70],
        [L.rShaftTop, shaftStartY + shaftSpan * 0.88],
        [L.rShaftTop * 1.06, shaftEndY - 0.012 * S],
        [0, shaftEndY]
    ], 16, [0.88, 1.0, 1.14]);
    const haftMesh = markNamedPart(makeMesh('axe_haft_shaft', haftGeo, matHaft));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
        [0, gripRes.topY - 0.012 * S],
        [L.rGrip * 1.38, gripRes.topY - 0.008 * S],
        [L.rGrip * 1.44, gripRes.topY + 0.014 * S],
        [L.rGrip * 1.24, gripRes.topY + 0.032 * S],
        [0, gripRes.topY + 0.034 * S]
    ], 14, [0.92, 1.0, 1.12]);
    animGroup.add(markNamedPart(makeMesh('haft_lower_collar', lowerCollarGeo, matBrass)));
    lowerCollarGeo.dispose();

    const midBandY = shaftStartY + shaftSpan * 0.45;
    const midBandGeo = makeLatheProfile([
        [0, midBandY - 0.022 * S],
        [L.rShaftMid * 1.34, midBandY - 0.018 * S],
        [L.rShaftMid * 1.40, midBandY],
        [L.rShaftMid * 1.34, midBandY + 0.018 * S],
        [0, midBandY + 0.022 * S]
    ], 14, [0.92, 1.0, 1.14]);
    animGroup.add(markNamedPart(makeMesh('haft_mid_band', midBandGeo, matIron)));
    midBandGeo.dispose();

    const lashY0 = L.headCenterY - L.socketH * 0.5 - 0.115 * S;
    const lashY1 = L.headCenterY - L.socketH * 0.5 + 0.012 * S;
    const lashGeo = wrapRibbonOnSurface((_y, t) => (L.rShaftMid + (L.rShaftTop - L.rShaftMid) * t) * 1.06, lashY0, lashY1, {
        turns: 4.5, samples: 40, thickness: 0.009 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('haft_neck_lashing', lashGeo, matLeather)));
    lashGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.016 * S, 2, 2.45), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_socket_collar', socketGeo, matIron));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.socketW + 0.016 * S, 0.028 * S, L.socketD + 0.016 * S, 0.008 * S, 2, 2.4
        ), 0.12);
        const strap = markNamedPart(makeMesh(idx === 0 ? 'socket_strap_bot' : 'socket_strap_top', strapGeo, matBrass));
        strap.position.set(0, L.headCenterY + sy * (L.socketH * 0.34), 0);
        animGroup.add(strap);
        strapGeo.dispose();
    }

    for (const [idx, sz] of [-1, 1].entries()) {
        const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.145 * S, 0.018 * S, 0.006 * S, 2, 2.35), 0.12);
        const langet = markNamedPart(makeMesh(idx === 0 ? 'haft_langet_b' : 'haft_langet_f', langetGeo, matIron));
        langet.position.set(0, L.headCenterY - L.socketH * 0.5 - 0.055 * S, sz * (L.rShaftTop * 1.14));
        animGroup.add(langet);
        langetGeo.dispose();
    }

    const headGroup = markNamedPart(new THREE.Group());
    headGroup.name = 'axe_head_assembly';
    animGroup.add(headGroup);

    const buildAxeBit = (dirZ, tag) => {
        const mainPts = [
            [dirZ * 0.020 * S, 0.068 * S],
            [dirZ * (L.bladeReach * 0.44), 0.088 * S],
            [dirZ * (L.bladeReach * 0.80), L.bladeTopV * 0.90],
            [dirZ * (L.bladeReach * 0.87), 0.020 * S],
            [dirZ * (L.bladeReach * 0.82), L.bladeBotV * 0.86],
            [dirZ * (L.bladeReach * 0.46), L.bladeBotV * 0.68],
            [dirZ * (L.bladeReach * 0.24), -0.062 * S],
            [dirZ * 0.020 * S, -0.066 * S]
        ];
        if (dirZ < 0) mainPts.reverse();

        const mainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainPts, L.bladeThickX, 0.013 * S, {
            axis: 'x', cornerRadius: 0.013 * S, bevelSegments: 2
        }), 0.14);
        const mainMesh = markNamedPart(makeMesh(`axe_blade_main_${tag}`, mainGeo, matHeadWood));
        mainMesh.position.set(0, L.headCenterY, 0);
        mainMesh.rotation.z = (rand() - 0.5) * 0.012;
        headGroup.add(mainMesh);
        mainGeo.dispose();

        const edgePts = [
            [dirZ * (L.bladeReach * 0.62), L.bladeTopV * 0.78],
            [dirZ * (L.bladeReach * 0.92), L.bladeTopV],
            [dirZ * (L.bladeReach * 1.02), 0.015 * S],
            [dirZ * (L.bladeReach * 0.94), L.bladeBotV],
            [dirZ * (L.bladeReach * 0.64), L.bladeBotV * 0.78],
            [dirZ * (L.bladeReach * 0.74), 0.005 * S]
        ];
        if (dirZ < 0) edgePts.reverse();

        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.edgeThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = markNamedPart(makeMesh(`axe_blade_edge_${tag}`, edgeGeo, matEdgeWood));
        edgeMesh.position.set(0, L.headCenterY, 0);
        headGroup.add(edgeMesh);
        edgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                0.018 * S, 0.112 * S, L.bladeReach * 0.42, 0.007 * S, 2, 2.35
            ), 0.12);
            const cheek = makeMesh(`axe_cheek_plate_${tag}_${sideTag}`, cheekGeo, matHaft);
            cheek.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), L.headCenterY - 0.006 * S, dirZ * (L.bladeReach * 0.48));
            headGroup.add(cheek);
            cheekGeo.dispose();
        }

        for (const [bIdx, vy] of [0.056 * S, -0.056 * S].entries()) {
            const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.bladeThickX + 0.022 * S, 0.022 * S, L.bladeReach * 0.44, 0.006 * S, 2, 2.4
            ), 0.14);
            const brace = makeMesh(`blade_brace_${tag}_${bIdx === 0 ? 'top' : 'bot'}`, braceGeo, matIron);
            brace.position.set(0, L.headCenterY + vy, dirZ * (L.bladeReach * 0.28));
            brace.rotation.x = dirZ * (bIdx === 0 ? -0.16 : 0.22);
            headGroup.add(brace);
            braceGeo.dispose();
        }
    };

    buildAxeBit(1, 'f');

    if (doubleBit) {
        buildAxeBit(-1, 'b');
    } else {
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.socketW * 0.78, 0.118 * S, 0.088 * S, 0.014 * S, 2, 2.45
        ), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_rear_poll', pollGeo, matHeadWood));
        pollMesh.position.set(0, L.headCenterY, -(L.socketD * 0.5 + 0.032 * S));
        headGroup.add(pollMesh);
        pollGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.socketW * 0.88, 0.128 * S, 0.032 * S, 0.010 * S, 2, 2.4
        ), 0.16);
        const capMesh = markNamedPart(makeMesh('axe_rear_cap', capGeo, matIron));
        capMesh.position.set(0, L.headCenterY, -(L.socketD * 0.5 + 0.072 * S));
        headGroup.add(capMesh);
        capGeo.dispose();

        const spikePts = [
            [-0.012 * S, 0.032 * S], [-0.072 * S, 0.008 * S], [-0.072 * S, -0.008 * S], [-0.012 * S, -0.032 * S]
        ].reverse();
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.032 * S, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_rear_spike', spikeGeo, matBrass));
        spikeMesh.position.set(0, L.headCenterY, -(L.socketD * 0.5 + 0.082 * S));
        headGroup.add(spikeMesh);
        spikeGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [L.socketW * 0.5 + 0.006 * S, L.headCenterY + L.socketH * 0.34, L.socketD * 0.28],
        [-L.socketW * 0.5 - 0.006 * S, L.headCenterY + L.socketH * 0.34, L.socketD * 0.28],
        [L.socketW * 0.5 + 0.006 * S, L.headCenterY - L.socketH * 0.34, L.socketD * 0.28],
        [-L.socketW * 0.5 - 0.006 * S, L.headCenterY - L.socketH * 0.34, L.socketD * 0.28],
        [L.socketW * 0.5 + 0.006 * S, L.headCenterY + L.socketH * 0.34, -L.socketD * 0.28],
        [-L.socketW * 0.5 - 0.006 * S, L.headCenterY + L.socketH * 0.34, -L.socketD * 0.28],
        [L.socketW * 0.5 + 0.006 * S, L.headCenterY - L.socketH * 0.34, -L.socketD * 0.28],
        [-L.socketW * 0.5 - 0.006 * S, L.headCenterY - L.socketH * 0.34, -L.socketD * 0.28]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const riv = makeMesh(`axe_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        headGroup.add(riv);
    }
    rivetGeo.dispose();

    const crownBaseGeo = makeLatheProfile([
        [0, L.headCenterY + L.socketH * 0.44],
        [0.044 * S, L.headCenterY + L.socketH * 0.46],
        [0.036 * S, L.headCenterY + L.socketH * 0.58],
        [0.026 * S, L.headCenterY + L.socketH * 0.62],
        [0, L.headCenterY + L.socketH * 0.64]
    ], 14);
    headGroup.add(markNamedPart(makeMesh('axe_crown_base', crownBaseGeo, matBrass)));
    crownBaseGeo.dispose();

    for (const [idx, sz] of [-1, 1].entries()) {
        const prongPts = [
            [0.018 * S, 0], [0.036 * S, 0.022 * S], [0.030 * S, 0.072 * S],
            [0.012 * S, 0.088 * S], [0.014 * S, 0.030 * S]
        ];
        const pts = sz > 0 ? prongPts : prongPts.map(([u, v]) => [-u, v]).reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.026 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.14);
        const prong = makeMesh(idx === 0 ? 'crown_prong_b' : 'crown_prong_f', prongGeo, matIron);
        prong.position.set(0, L.headCenterY + L.socketH * 0.50, 0);
        headGroup.add(prong);
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
    corePivot.add(makeMesh('axe_rune_core', gemGeo, matRuneCore, false));
    gemGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_axe_rune_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.72, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.62);
        ctx2d.moveTo(w * 0.5, h * 0.36);
        ctx2d.lineTo(w * 0.28, h * 0.54);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.28,
        clipCircle: true, transparent: true, alphaTest: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('axe_collar_emblem_l', socketMesh, emblemMat, [0.064 * S, 0.064 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('axe_collar_emblem_r', socketMesh, emblemMat, [0.064 * S, 0.064 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownY + 0.048 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, haftMesh], { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
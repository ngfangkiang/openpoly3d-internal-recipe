// Asset: wooden_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi wooden hand axe with S-curved lofted haft, forged iron eye & faceted steel bevel, interchangeable poll, and skinned leather lanyard.

export const meta = {
    id: 'wooden_hand_axe',
    name: 'Wooden Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'chopping_tool', 'compact_hatchet'],
    sceneTags: ['weapon', 'axe', 'hatchet', 'wooden', 'woodcutter', 'dwarf', 'craft', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'ash_pale', 'charred_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.80, step: 0.06 },
        pollStyle: { type: 'select', group: 'structure', default: 'hammer', options: ['hammer', 'spike', 'reinforced'] },
        hasLanyardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodsman Hatchet', values: { woodFinish: 'warm_oak', accentColor: '', handleLength: 0.64, pollStyle: 'hammer', hasLanyardTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Camp Carving Axe', values: { woodFinish: 'ash_pale', accentColor: '', handleLength: 0.50, pollStyle: 'hammer', hasLanyardTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bearded Felling Axe', values: { woodFinish: 'warm_oak', accentColor: '', handleLength: 0.80, pollStyle: 'reinforced', hasLanyardTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth-Ember Hatchet', values: { woodFinish: 'charred_ebony', accentColor: '#FF9E2C', handleLength: 0.68, pollStyle: 'spike', hasLanyardTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron-Spike Tomahawk', values: { woodFinish: 'charred_ebony', accentColor: '#00E5FF', handleLength: 0.62, pollStyle: 'spike', hasLanyardTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_war_hammer', 'camp_chopping_stump', 'leather_tool_belt', 'ranger_hunting_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLoftSurface, makeBeveledExtrude,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'ash_pale', 'charred_ebony'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.50, 0.80, 0.64);
    const pollStyle = pick(options.pollStyle, ['hammer', 'spike', 'reinforced'], 'hammer');
    const hasLanyardTassel = options.hasLanyardTassel !== undefined ? Boolean(options.hasLanyardTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, handleLength, pollStyle, hasLanyardTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#5A3A22', iron: '#3A414A', edge: '#C4D0DC', brass: '#D4A24C', tassel: '#7A4628', glow: '#FF9E2C' },
        ash_pale: { wood: '#C8A474', woodDark: '#8A6740', leather: '#6C472B', iron: '#444C56', edge: '#D0DCE6', brass: '#C89B54', tassel: '#8E5A36', glow: '#F2B84B' },
        charred_ebony: { wood: '#4E3B31', woodDark: '#2E221D', leather: '#3B2820', iron: '#2D333B', edge: '#B8C4D0', brass: '#B98842', tassel: '#523426', glow: '#FF6B00' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLen = handleLength * S;
    const L = strictLayout({
        S,
        haftLen,
        botY: -haftLen * 0.36,
        topY: haftLen * 0.64,
        rGripX: 0.023 * S,
        rGripZ: 0.026 * S,
        gripHalfH: 0.098 * S,
        headY: haftLen * 0.64 - 0.068 * S,
        headZ: 0.014 * S,
        eyeH: 0.116 * S,
        eyeThickX: 0.070 * S,
        eyeDepthZ: 0.084 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.022 * S,
        collarY: haftLen * 0.64 - 0.146 * S,
        rRivet: 0.0085 * S,
        pollStyle,
        hasLanyardTassel
    });

    const evalHaftZ = (y) => {
        if (Math.abs(y) <= L.gripHalfH) return 0;
        if (y < -L.gripHalfH) {
            const u = Math.min(1, (-L.gripHalfH - y) / Math.max(0.01, -L.gripHalfH - L.botY));
            return -0.024 * S * u * u;
        }
        const u = Math.min(1, (y - L.gripHalfH) / Math.max(0.01, L.topY - L.gripHalfH));
        return L.headZ * Math.sin(u * Math.PI * 0.65);
    };

    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_axe_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_wood_dark) matByName.mat_axe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.leather);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.25);
            setNightEmissive(matByName.mat_axe_ember, g, 1.45);
        }
    });

    const haftSamples = [0, 0.08, 0.20, 0.36, 0.52, 0.70, 0.86, 1.0];
    const haftPath = haftSamples.map((t) => {
        const y = L.botY + t * L.haftLen;
        return [0, y, evalHaftZ(y)];
    });
    const haftScales = [
        [1.18, 1.46],
        [1.06, 1.24],
        [0.98, 1.04],
        [1.00, 1.00],
        [1.02, 1.06],
        [1.12, 1.26],
        [1.22, 1.44],
        [1.18, 1.38]
    ];
    const haftStations = haftSamples.map((t, i) => ({
        t,
        profile: 'circle',
        scaleX: L.rGripX * haftScales[i][0],
        scaleY: L.rGripZ * haftScales[i][1]
    }));
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 18, radialSeg: 14, closed: false,
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGripZ + 0.0015 * S, -L.gripHalfH, L.gripHalfH, {
        turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.022 * S, embed: 0.0035 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('axe_leather_grip_wrap', wrapGeo, matGrip));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.011 * S], [L.rGripZ + 0.006 * S, -0.011 * S], [L.rGripZ + 0.009 * S, -0.006 * S],
        [L.rGripZ + 0.009 * S, 0.006 * S], [L.rGripZ + 0.006 * S, 0.011 * S], [0, 0.011 * S]
    ], 14);
    for (const [tag, fy] of [['top', L.gripHalfH + 0.005 * S], ['bot', -L.gripHalfH - 0.005 * S]]) {
        const ferrule = makeMesh(`axe_grip_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(0, fy, evalHaftZ(fy));
        animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    const pommelZ = evalHaftZ(L.botY);
    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGripX * 2.55, 0.036 * S, L.rGripZ * 3.15, 0.011 * S, 2, 2.4));
    const pommelCap = markNamedPart(makeMesh('axe_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, L.botY - 0.008 * S, pommelZ - 0.004 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelStudGeo = new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`axe_pommel_stud_${sx > 0 ? 'l' : 'r'}`, pommelStudGeo, matIron);
        stud.position.set(sx * (L.rGripX * 1.24), L.botY - 0.006 * S, pommelZ - 0.004 * S);
        animGroup.add(stud);
    }
    pommelStudGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeDepthZ, 0.014 * S, 2, 2.45), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_eye_housing', eyeGeo, matIron));
    eyeMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const plugGeo = makeRoundedBox(L.rGripX * 2.15, 0.026 * S, L.rGripZ * 2.55, 0.007 * S, 2, 2.3);
    const plugMesh = makeMesh('axe_top_wood_plug', plugGeo, matWoodDark);
    plugMesh.position.set(0, L.topY + 0.002 * S, evalHaftZ(L.topY));
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.006 * S], [0.026 * S, -0.006 * S], [0.022 * S, 0.012 * S], [-0.022 * S, 0.012 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const wedgeMesh = makeMesh('axe_iron_wedge', wedgeGeo, matEdge);
    wedgeMesh.position.set(0, L.topY + 0.011 * S, evalHaftZ(L.topY));
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.048 * S],
        [0.042 * S, -0.056 * S],
        [0.068 * S, -0.092 * S],
        [0.148 * S, -0.114 * S],
        [0.168 * S, -0.040 * S],
        [0.172 * S, 0.026 * S],
        [0.156 * S, 0.106 * S],
        [0.072 * S, 0.074 * S],
        [-0.020 * S, 0.050 * S]
    ], L.bladeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('axe_blade_body', bladeGeo, matIron));
    bladeMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.132 * S, -0.106 * S],
        [0.184 * S, -0.120 * S],
        [0.208 * S, -0.042 * S],
        [0.212 * S, 0.028 * S],
        [0.192 * S, 0.114 * S],
        [0.142 * S, 0.098 * S],
        [0.154 * S, 0.022 * S],
        [0.150 * S, -0.038 * S]
    ], L.edgeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('axe_cutting_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.014 * S, 0.068 * S, 0.064 * S, 0.011 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`axe_cheek_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matBrass);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), L.headY + 0.002 * S, L.headZ + 0.092 * S);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    if (pollStyle === 'hammer') {
        const pollBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.80, 0.068 * S, 0.056 * S, 0.012 * S, 2, 2.45), 0.12);
        const pollBlock = markNamedPart(makeMesh('axe_hammer_poll', pollBlockGeo, matIron));
        pollBlock.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.018 * S);
        animGroup.add(pollBlock);
        pollBlockGeo.dispose();

        const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.88, 0.076 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.14);
        const pollFace = makeMesh('axe_hammer_face', pollFaceGeo, matEdge);
        pollFace.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.044 * S);
        animGroup.add(pollFace);
        pollFaceGeo.dispose();
    } else if (pollStyle === 'spike') {
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.78, 0.062 * S, 0.032 * S, 0.009 * S, 2, 2.4));
        const spikeCollar = makeMesh('axe_spike_collar', spikeCollarGeo, matBrass);
        spikeCollar.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.006 * S);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, -0.026 * S],
            [-0.145 * S, -0.018 * S],
            [-0.148 * S, -0.004 * S],
            [-0.028 * S, 0.026 * S]
        ], L.bladeThickX * 0.68, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_back_spike', spikeGeo, matEdge));
        spikeMesh.position.set(0, L.headY + 0.004 * S, L.headZ);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();
    } else {
        const pollHeavyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.92, 0.092 * S, 0.062 * S, 0.013 * S, 2, 2.45), 0.13);
        const pollHeavy = markNamedPart(makeMesh('axe_reinforced_poll', pollHeavyGeo, matIron));
        pollHeavy.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.020 * S);
        animGroup.add(pollHeavy);
        pollHeavyGeo.dispose();

        const pollBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.98, 0.036 * S, 0.044 * S, 0.009 * S, 2, 2.4));
        const pollBand = makeMesh('axe_reinforced_band', pollBandGeo, matBrass);
        pollBand.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.018 * S);
        animGroup.add(pollBand);
        pollBandGeo.dispose();

        const pollPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.80, 0.078 * S, 0.020 * S, 0.007 * S, 2, 2.5), 0.15);
        const pollPlate = makeMesh('axe_reinforced_plate', pollPlateGeo, matEdge);
        pollPlate.position.set(0, L.headY, L.headZ - L.eyeDepthZ * 0.5 - 0.050 * S);
        animGroup.add(pollPlate);
        pollPlateGeo.dispose();
    }

    const collarZ = evalHaftZ(L.collarY);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.92, 0.044 * S, L.eyeDepthZ * 0.98, 0.012 * S, 2, 2.45));
    const collarMesh = markNamedPart(makeMesh('axe_overstrike_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.collarY, collarZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.105 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(0, L.collarY - 0.048 * S, collarZ + sz * (L.rGripZ * 1.30));
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const neckLashGeo = wrapRibbonOnSurface(L.rGripZ * 1.24, L.collarY - 0.088 * S, L.collarY - 0.024 * S, {
        turns: 3.0, samples: 28, thickness: 0.006 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'strap'
    });
    const neckLash = makeMesh('axe_neck_lashing', neckLashGeo, matGrip);
    neckLash.position.set(0, 0, collarZ * 0.85);
    animGroup.add(neckLash);
    neckLashGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const rEye = makeMesh(`axe_eye_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rEye.position.set(sx * (L.eyeThickX * 0.49), L.headY + 0.036 * S, L.headZ - 0.016 * S);
        animGroup.add(rEye);

        const rCol = makeMesh(`axe_collar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matEdge);
        rCol.position.set(sx * (L.eyeThickX * 0.45), L.collarY, collarZ + 0.014 * S);
        animGroup.add(rCol);
    }
    for (const sz of [-1, 1]) {
        const rLan = makeMesh(`axe_langet_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rLan.position.set(0, L.collarY - 0.082 * S, collarZ + sz * (L.rGripZ * 1.36));
        animGroup.add(rLan);
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_maker_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.72, h * 0.68);
        ctx2d.lineTo(w * 0.5, h * 0.58);
        ctx2d.lineTo(w * 0.28, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('axe_maker_crest', eyeMesh, crestMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelZ = collarZ + L.eyeDepthZ * 0.49;
    const bezelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.004 * S], [0.017 * S, 0.009 * S], [0, 0.009 * S]
    ], 10);
    const bezelMesh = makeMesh('axe_rune_bezel', bezelGeo, matIron);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.collarY, bezelZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY, bezelZ + 0.007 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('axe_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    if (hasLanyardTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, L.botY - 0.028 * S, pommelZ - 0.006 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.botY - 0.036 * S, pommelZ - 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_leather_lanyard', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.010 * S, -0.132 * S, -0.016 * S]
        ], [0.012 * S, 0.016 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + 0.020 * S, L.headZ + 0.212 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
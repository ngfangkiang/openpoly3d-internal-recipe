// Asset: obsidian_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted volcanic glass hand axe with forged socket, knapped blade facets, ember core, and optional back spike/tassel.

export const meta = {
    id: 'obsidian_hand_axe',
    name: 'Obsidian Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'chopping_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'hand_axe', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasBackSpike: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Raider', values: { rarity: 'epic', accentColor: '', bladeWidth: 0.24, hasBackSpike: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Hatchet', values: { rarity: 'rare', accentColor: '', bladeWidth: 0.18, hasBackSpike: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Magma Cleaver', values: { rarity: 'legendary', accentColor: '', bladeWidth: 0.32, hasBackSpike: true, hasPommelTassel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember Forge Night', values: { rarity: 'epic', accentColor: '#FF5E1A', bladeWidth: 0.26, hasBackSpike: true, hasPommelTassel: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Bearded Ceremonial', values: { rarity: 'legendary', accentColor: '#A371F7', bladeWidth: 0.28, hasBackSpike: false, hasPommelTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_war_shield', 'volcanic_forge_anvil', 'ember_rune_dagger', 'obsidian_mining_pick'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeWidth = clamp(options.bladeWidth, 0.18, 0.32, 0.24);
    const hasBackSpike = options.hasBackSpike !== undefined ? Boolean(options.hasBackSpike) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeWidth, hasBackSpike, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#1E222E', iron: '#434A56', bronze: '#9DA6B4', wood: '#6E4A2E', leather: '#4A3122', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#1D1828', iron: '#3A3E4A', bronze: '#C89446', wood: '#6A4426', leather: '#4C2E1E', tassel: '#B8323E', glow: '#FF6B1A' },
        legendary: { obsidian: '#181422', iron: '#303440', bronze: '#DDA84B', wood: '#5A3820', leather: '#3E2418', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rHaft: 0.024 * S,
        headY: 0.365 * S,
        crownTopY: 0.495 * S,
        socketThickX: 0.068 * S,
        socketH: 0.152 * S,
        socketD: 0.118 * S,
        bladeW: bladeWidth * S,
        bladeThickX: 0.038 * S,
        edgeThickX: 0.020 * S,
        collarLowY: 0.165 * S,
        collarHighY: 0.268 * S,
        hasBackSpike,
        hasPommelTassel
    });

    const matObsidian = makeMat('mat_axe_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.15, metalness: 0.22, hdrMetalness: 0.36,
        clearcoat: 0.48, clearcoatRoughness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_axe_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_obsidian) matByName.mat_axe_obsidian.color.set(p.obsidian);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_bronze) matByName.mat_axe_bronze.color.set(p.bronze);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.38);
            setNightEmissive(matByName.mat_axe_ember, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBronze, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftPts = [
        [0, gripRes.topY - 0.015 * S, 0],
        [0, 0.195 * S, -0.010 * S],
        [0, 0.285 * S, -0.014 * S],
        [0, L.headY, -0.004 * S],
        [0, L.crownTopY - 0.022 * S, 0]
    ];
    const haftGeo = makeTaperedTube(haftPts, [
        L.rHaft * 0.96, L.rHaft * 0.92, L.rHaft * 1.06, L.rHaft * 1.26, L.rHaft * 1.12
    ], 18, 12, { profile: 'round', aspect: 1.28, normalHint: [0, 0, 1], capEnds: true });
    animGroup.add(markNamedPart(makeMesh('axe_upper_haft', haftGeo, matWood)));
    haftGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rHaft * 1.12, 0], [L.rHaft * 1.18, 0.014 * S],
        [L.rHaft * 0.88, 0.028 * S], [0, 0.032 * S]
    ], 12, [1.0, 1.0, 1.24]);
    const finial = markNamedPart(makeMesh('axe_haft_finial', finialGeo, matWood));
    finial.position.set(0, L.crownTopY - 0.026 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.044 * S, 0.003 * S, 2, 2.5));
    const wedge = makeMesh('axe_eye_wedge', wedgeGeo, matIron);
    wedge.position.set(0, L.crownTopY + 0.002 * S, 0);
    animGroup.add(wedge);
    wedgeGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rHaft * 1.16, -0.014 * S], [L.rHaft * 1.26, -0.006 * S],
        [L.rHaft * 1.26, 0.006 * S], [L.rHaft * 1.16, 0.014 * S], [0, 0.014 * S]
    ], 14, [1.04, 1.0, 1.32]);
    const collarLow = makeMesh('axe_collar_low', collarGeo, matBronze);
    collarLow.position.set(0, L.collarLowY, -0.008 * S);
    animGroup.add(collarLow);
    const collarHigh = makeMesh('axe_collar_high', collarGeo, matBronze);
    collarHigh.position.set(0, L.collarHighY, -0.013 * S);
    animGroup.add(collarHigh);
    collarGeo.dispose();

    const lashingGeo = wrapRibbonOnSurface(
        () => L.rHaft * 1.12,
        L.collarLowY + 0.010 * S,
        L.collarHighY - 0.010 * S,
        { turns: 3.5, samples: 44, thickness: 0.005 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const lashing = makeMesh('axe_lashing_wrap', lashingGeo, matLeather);
    lashing.position.set(0, 0, -0.011 * S);
    animGroup.add(lashing);
    lashingGeo.dispose();

    const socketPts = [
        [-0.056 * S, -0.068 * S], [0.052 * S, -0.076 * S], [0.078 * S, -0.046 * S],
        [0.082 * S, 0.048 * S], [0.050 * S, 0.078 * S], [-0.054 * S, 0.070 * S],
        [-0.066 * S, 0.036 * S], [-0.066 * S, -0.036 * S]
    ];
    const socketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(socketPts, L.socketThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const sz of [-1, 1]) {
        const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.016 * S, 0.005 * S, 2, 2.4));
        const langet = makeMesh(`axe_langet_${sz > 0 ? 'front' : 'back'}`, langetGeo, matBronze);
        langet.position.set(0, L.headY - 0.092 * S, sz * (L.rHaft * 1.32) - 0.006 * S);
        animGroup.add(langet);
        langetGeo.dispose();
    }

    const cheekPlates = [];
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.096 * S, 0.096 * S, 0.007 * S, 2, 2.4));
        const plate = makeMesh(`axe_cheek_plate_${side}`, plateGeo, matBronze);
        plate.position.set(sx * (L.socketThickX * 0.50 + 0.003 * S), L.headY, 0.006 * S);
        animGroup.add(plate);
        cheekPlates.push({ mesh: plate, sx, side });
        plateGeo.dispose();

        const recessGeo = makeRecessedPanel(0.014 * S, 0.072 * S, 0.052 * S, 0.010 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const recess = makeMesh(`axe_cheek_recess_${side}`, recessGeo, matIron);
        recess.position.set(sx * (L.socketThickX * 0.48 + 0.002 * S), L.headY - 0.010 * S, 0.058 * S);
        animGroup.add(recess);
        recessGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    const rivetOffsets = [
        [0.034, 0.044], [0.034, -0.044], [-0.032, 0.040], [-0.032, -0.040]
    ];
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        for (const [idx, [rz, ry]] of rivetOffsets.entries()) {
            const riv = makeMesh(`axe_rivet_${side}_${idx}`, rivetGeo, matBronze);
            riv.position.set(sx * (L.socketThickX * 0.50 + 0.010 * S), L.headY + ry * S, rz * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const bw = L.bladeW;
    const bladePts = [
        [0.038 * S, -0.062 * S],
        [bw * 0.52, -0.088 * S],
        [bw * 0.86, -0.142 * S],
        [bw * 0.98, -0.082 * S],
        [bw, 0.012 * S],
        [bw * 0.90, 0.098 * S],
        [bw * 0.62, 0.118 * S],
        [0.042 * S, 0.068 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: false
    }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('axe_obsidian_blade', bladeGeo, matObsidian));
    bladeMesh.position.set(0, L.headY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts = [
        [bw * 0.72, -0.128 * S],
        [bw * 0.88, -0.156 * S],
        [bw * 1.05, -0.088 * S],
        [bw * 1.09, 0.015 * S],
        [bw * 0.96, 0.110 * S],
        [bw * 0.70, 0.122 * S],
        [bw * 0.82, 0.010 * S]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(edgePts, L.edgeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1, smoothBevel: false
    })), 0.22);
    const edgeMesh = markNamedPart(makeMesh('axe_obsidian_edge', edgeGeo, matObsidian));
    edgeMesh.position.set(0, L.headY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const flakeSpecs = [
        { name: 'axe_obsidian_flake_top_l', pos: [L.bladeThickX * 0.46, L.headY + 0.042 * S, bw * 0.54], rot: [0.18, 0.14, -0.12], dims: [0.014, 0.056, 0.068] },
        { name: 'axe_obsidian_flake_bot_l', pos: [L.bladeThickX * 0.46, L.headY - 0.052 * S, bw * 0.62], rot: [-0.22, -0.10, 0.15], dims: [0.014, 0.064, 0.058] },
        { name: 'axe_obsidian_flake_top_r', pos: [-L.bladeThickX * 0.46, L.headY + 0.036 * S, bw * 0.56], rot: [0.15, -0.16, 0.10], dims: [0.014, 0.058, 0.064] },
        { name: 'axe_obsidian_flake_bot_r', pos: [-L.bladeThickX * 0.46, L.headY - 0.048 * S, bw * 0.60], rot: [-0.18, 0.12, -0.14], dims: [0.014, 0.060, 0.056] }
    ];
    for (const fl of flakeSpecs) {
        const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
            fl.dims[0] * S, fl.dims[1] * S, fl.dims[2] * S, 0.004 * S, 1, 2.0
        )), 0.20);
        const flake = makeMesh(fl.name, fGeo, matObsidian);
        flake.position.set(fl.pos[0], fl.pos[1], fl.pos[2]);
        flake.rotation.set(fl.rot[0], fl.rot[1], fl.rot[2]);
        animGroup.add(flake);
        fGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const veinGeo = makeTaperedTube([
            [sx * (L.bladeThickX * 0.48), L.headY + 0.042 * S, 0.072 * S],
            [sx * (L.bladeThickX * 0.50), L.headY + 0.002 * S, bw * 0.46],
            [sx * (L.bladeThickX * 0.46), L.headY - 0.062 * S, bw * 0.56]
        ], [0.0045 * S, 0.0065 * S, 0.0035 * S], 10, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`axe_ember_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matEmber, false));
        veinGeo.dispose();
    }

    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX * 0.86, 0.098 * S, 0.048 * S, 0.010 * S, 2, 2.4));
    const poll = markNamedPart(makeMesh('axe_back_poll', pollGeo, matIron));
    poll.position.set(0, L.headY + 0.004 * S, -0.076 * S);
    animGroup.add(poll);
    pollGeo.dispose();

    if (hasBackSpike) {
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX * 0.68, 0.074 * S, 0.028 * S, 0.007 * S, 2, 2.4));
        const spikeCollar = makeMesh('axe_back_spike_collar', spikeCollarGeo, matBronze);
        spikeCollar.position.set(0, L.headY + 0.008 * S, -0.098 * S);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const spikePts = [
            [-0.088 * S, 0.036 * S],
            [-0.145 * S, 0.032 * S],
            [-0.205 * S, -0.008 * S],
            [-0.155 * S, -0.018 * S],
            [-0.088 * S, -0.024 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spikePts, 0.028 * S, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1, smoothBevel: false
        })), 0.20);
        const spike = markNamedPart(makeMesh('axe_back_spike', spikeGeo, matObsidian));
        spike.position.set(0, L.headY + 0.008 * S, 0);
        animGroup.add(spike);
        spikeGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        const stud = makeMesh('axe_back_ember_stud', studGeo, matEmber, false);
        stud.position.set(0, L.headY + 0.008 * S, -0.106 * S);
        animGroup.add(stud);
        studGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.056 * S, 0.022 * S, 0.004 * S, 2, 2.4));
        const prong = makeMesh(`axe_crown_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matBronze);
        prong.position.set(sx * 0.026 * S, L.headY + 0.086 * S, 0.036 * S);
        prong.rotation.z = -sx * 0.24;
        animGroup.add(prong);
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.094 * S, 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
    corePivot.add(makeMesh('axe_core_crystal', crystalGeo, matEmber, false));
    crystalGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_axe_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.obsidian;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });

    for (const cp of cheekPlates) {
        mountSurfaceDecal(`axe_cheek_emblem_${cp.side}`, cp.mesh, emblemMat, [0.062 * S, 0.062 * S], {
            face: cp.sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBronze);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + 0.095 * S, L.bladeW * 0.94], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([socketMesh, bladeMesh, edgeMesh, poll], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
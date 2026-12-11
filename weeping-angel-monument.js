// Asset: weeping_angel_monument | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Victorian Gothic weeping angel memorial monument on a stepped recessed plinth with
// layered carved stone wings, bronze halo, engraved 512px epitaph plaque, and toggleable wrought-iron fence & lantern.

export const meta = {
    id: 'weeping_angel_monument',
    name: 'Weeping Angel Monument',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_lantern', 'memorial_shrine'],
    sceneTags: ['monument', 'statue', 'angel', 'victorian', 'gothic', 'graveyard', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_marble', options: ['weathered_marble', 'mossy_granite', 'obsidian_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLanternAndFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Weathered Marble Shrine',
            values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 1.0, wingSpanRatio: 1.0, hasLanternAndFence: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quiet Mossy Memorial',
            values: { colorway: 'mossy_granite', accentColor: '', pedestalHeight: 0.85, wingSpanRatio: 0.9, hasLanternAndFence: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cathedral Seraph Monument',
            values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 1.2, wingSpanRatio: 1.2, hasLanternAndFence: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Vigil Monument',
            values: { colorway: 'obsidian_gilt', accentColor: '#7FE3FF', pedestalHeight: 1.05, wingSpanRatio: 1.05, hasLanternAndFence: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unfenced Archangel Plinth',
            values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', pedestalHeight: 1.1, wingSpanRatio: 1.15, hasLanternAndFence: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'victorian_iron_graveyard_gate',
        'gothic_stone_mausoleum',
        'wrought_iron_street_lantern',
        'weathered_gargoyle_perch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFeatherGeo,
        makeVinylHead, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_marble', 'mossy_granite', 'obsidian_gilt'], 'weathered_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.2, 1.0);
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.85, 1.2, 1.0);
    const hasLanternAndFence = options.hasLanternAndFence !== undefined ? Boolean(options.hasLanternAndFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, wingSpanRatio, hasLanternAndFence, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_marble: {
            stone: '#C9CDD3',
            stoneTrim: '#8E95A0',
            statue: '#E2E4E8',
            iron: '#2E333B',
            brass: '#C49A48',
            moss: '#4D7344',
            glow: '#FFAE42'
        },
        mossy_granite: {
            stone: '#7A838C',
            stoneTrim: '#545C66',
            statue: '#A5AEB6',
            iron: '#282E34',
            brass: '#A8894B',
            moss: '#3E6B38',
            glow: '#FF9E2C'
        },
        obsidian_gilt: {
            stone: '#383E4A',
            stoneTrim: '#232832',
            statue: '#5B6270',
            iron: '#1F232B',
            brass: '#D8A94B',
            moss: '#33594A',
            glow: '#7FE3FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.30 * S,
        plinthD: 3.30 * S,
        baseH: 0.24 * S,
        stepW: 2.52 * S,
        stepD: 2.52 * S,
        stepH: 0.24 * S,
        pedW: 1.56 * S,
        pedD: 1.56 * S,
        pedH: 1.46 * S * pedestalHeight,
        corniceH: 0.20 * S,
        statuePadW: 1.32 * S,
        statuePadH: 0.14 * S,
        robeH: 1.24 * S,
        torsoH: 0.58 * S,
        headH: 0.44 * S,
        wingSpan: 1.42 * S * wingSpanRatio,
        wingPeakH: 1.12 * S * wingSpanRatio,
        fenceH: 0.86 * S,
        lanternPostH: 2.45 * S
    });

    const matStone = makeMat('mat_mon_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneTrim = makeMat('mat_mon_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.84,
        metalness: 0.03,
        aoMode: 'cool',
        weathering: 'subtle'
    });
    const matStatue = makeMat('mat_mon_statue', 'stone_mineral', {
        color: pal.statue,
        roughness: 0.78,
        metalness: 0.02,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_mon_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mon_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_mon_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.01,
        microKind: 'bark',
        aoBottom: 0.52
    });
    const matGlass = makeMat('mat_mon_glass', 'glass_clear', {
        color: '#DCEEF8',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_mon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mon_stone) matByName.mat_mon_stone.color.set(p.stone);
        if (matByName.mat_mon_stone_trim) matByName.mat_mon_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_mon_statue) matByName.mat_mon_statue.color.set(p.statue);
        if (matByName.mat_mon_iron) matByName.mat_mon_iron.color.set(p.iron);
        if (matByName.mat_mon_brass) matByName.mat_mon_brass.color.set(p.brass);
        if (matByName.mat_mon_moss) matByName.mat_mon_moss.color.set(p.moss);
        if (matByName.mat_mon_glow) {
            matByName.mat_mon_glow.color.set(g);
            setDayEmissive(matByName.mat_mon_glow, g, 0.25);
            setNightEmissive(matByName.mat_mon_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Gothic Plinth & Memorial Pedestal ----
    const plinthBase = markNamedPart(makeMesh(
        'monument_base_slab',
        makeRoundedBox(L.plinthW, L.baseH, L.plinthD, 0.07 * S, 2, 2.45),
        matStoneTrim
    ));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const stepTierY = L.baseH - 0.015 * S;
    const stepTier = markNamedPart(makeMesh(
        'monument_step_tier',
        makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, 2.45),
        matStone
    ));
    stepTier.position.set(0, stepTierY + L.stepH * 0.5, 0);
    animGroup.add(stepTier);

    const frontStep1 = makeMesh(
        'monument_front_step_low',
        makeRoundedBox(1.36 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.45),
        matStone
    );
    frontStep1.position.set(0, 0.07 * S, L.plinthD * 0.5 + 0.14 * S);
    const frontStep2 = makeMesh(
        'monument_front_step_high',
        makeRoundedBox(1.22 * S, 0.18 * S, 0.36 * S, 0.03 * S, 2, 2.45),
        matStoneTrim
    );
    frontStep2.position.set(0, L.baseH + 0.06 * S, L.stepD * 0.5 + 0.12 * S);
    animGroup.add(frontStep1, frontStep2);

    const pedBaseY = stepTierY + L.stepH - 0.02 * S;
    const pedBaseMolding = makeMesh(
        'monument_pedestal_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.24 * S, 0.18 * S, L.pedD + 0.24 * S, 0.04 * S, 2, 2.5, 0.92)),
        matStoneTrim
    );
    pedBaseMolding.position.set(0, pedBaseY + 0.09 * S, 0);
    animGroup.add(pedBaseMolding);

    const pedBody = markNamedPart(makeMesh(
        'monument_pedestal_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.06 * S, 2, 2.5, 0.92)),
        matStone
    ));
    pedBody.position.set(0, pedBaseY + 0.14 * S + L.pedH * 0.5, 0);
    animGroup.add(pedBody);

    const pedTopY = pedBaseY + 0.14 * S + L.pedH;
    const pedCornice = markNamedPart(makeMesh(
        'monument_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.28 * S, L.corniceH, L.pedD + 0.28 * S, 0.05 * S, 2, 2.5, 1.06)),
        matStoneTrim
    ));
    pedCornice.position.set(0, pedTopY + L.corniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedCornice);

    const statuePadY = pedTopY + L.corniceH - 0.03 * S;
    const statuePad = markNamedPart(makeMesh(
        'monument_statue_plinth_pad',
        makeRoundedBox(L.statuePadW, L.statuePadH, L.statuePadW, 0.04 * S, 2, 2.5, 0.94),
        matStone
    ));
    statuePad.position.set(0, statuePadY + L.statuePadH * 0.5, 0);
    animGroup.add(statuePad);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pedH - 0.08 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.90));
    const pilCapGeo = makeRoundedBox(0.29 * S, 0.12 * S, 0.29 * S, 0.03 * S, 1, 2.5, 0.85);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`monument_pilaster_${tag}`, pilasterGeo, matStoneTrim);
            pil.position.set(sx * (L.pedW * 0.48), pedBaseY + 0.14 * S + L.pedH * 0.49, sz * (L.pedD * 0.48));
            const cap = makeMesh(`monument_pilaster_cap_${tag}`, pilCapGeo, matStone);
            cap.position.set(sx * (L.pedW * 0.47), pedTopY - 0.05 * S, sz * (L.pedD * 0.47));
            animGroup.add(pil, cap);
        }
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const panelMidY = pedBaseY + 0.14 * S + L.pedH * 0.52;
    const pedHalfAtMid = L.pedW * 0.5 * (1 - 0.08 * 0.52);
    const panelH = Math.min(L.pedH * 0.66, 1.04 * S);
    const panelGeo = makeRecessedPanel(0.86 * S, panelH, 0.14 * S, 0.09 * S, 0.07 * S, 0.018 * S);
    let frontPanelMesh = null;
    for (const [pi, px, pz, ry] of [
        ['front', 0, pedHalfAtMid + 0.035 * S, 0],
        ['back', 0, -(pedHalfAtMid + 0.035 * S), Math.PI],
        ['left', pedHalfAtMid + 0.035 * S, 0, Math.PI * 0.5],
        ['right', -(pedHalfAtMid + 0.035 * S), 0, -Math.PI * 0.5]
    ]) {
        const panel = makeMesh(`monument_panel_${pi}`, panelGeo, matStoneTrim);
        panel.position.set(px, panelMidY, pz);
        panel.rotation.y = ry;
        animGroup.add(panel);
        if (pi === 'front') frontPanelMesh = panel;
    }
    panelGeo.dispose();

    const matEpitaph = makeCanvasDecal('mat_mon_epitaph', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F38';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#8F96A3';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(w * 0.5 - 6, 62, 12, 76);
        ctx2d.fillRect(w * 0.5 - 28, 86, 56, 10);
        ctx2d.fillStyle = '#EAE6DC';
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.fillText('IN MEMORIAM', w * 0.5, 206, w - 96);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 30px Georgia, serif';
        ctx2d.fillText('MDCCCLXXXVIII', w * 0.5, 266, w - 108);
        ctx2d.fillStyle = '#B8BDC7';
        ctx2d.font = 'italic 24px Georgia, serif';
        ctx2d.fillText('REQUIESCAT IN PACE', w * 0.5, 336, w - 100);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(96, 378);
        ctx2d.lineTo(w - 96, 378);
        ctx2d.stroke();
    }, { width: 512, height: 448, roughness: 0.42, metalness: 0.24 });

    if (frontPanelMesh) {
        mountSurfaceDecal('monument_epitaph_plaque', frontPanelMesh, matEpitaph, [0.64 * S, panelH * 0.72], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.07 * S,
            surfaceOffset: 0.008 * S,
            parent: animGroup
        });
    }

    // ---- 2. Sculpted Weeping Angel Statue ----
    const statueBaseY = statuePadY + L.statuePadH - 0.02 * S;
    const angelGroup = makeGroup('weeping_angel_statue');
    angelGroup.position.set(0, statueBaseY, 0);
    animGroup.add(angelGroup);

    const robePts = [
        [0, 0],
        [0.44 * S, 0.02 * S],
        [0.46 * S, 0.08 * S],
        [0.40 * S, 0.28 * S],
        [0.33 * S, 0.62 * S],
        [0.26 * S, 0.96 * S],
        [0.21 * S, L.robeH],
        [0, L.robeH]
    ];
    const robeMesh = markNamedPart(makeMesh(
        'angel_robe_skirt',
        makeLatheProfile(robePts, 18, [1.0, 1.0, 0.94], 35),
        matStatue
    ));
    angelGroup.add(robeMesh);

    const hemRoll = makeMesh(
        'angel_robe_hem_roll',
        new THREE.TorusGeometry(0.42 * S, 0.055 * S, 8, 20),
        matStatue
    );
    hemRoll.rotation.x = Math.PI * 0.5;
    hemRoll.position.set(0, 0.045 * S, 0);
    angelGroup.add(hemRoll);

    for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2 + 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foldPts = [
            [c * 0.20 * S, L.robeH * 0.94, s * 0.19 * S],
            [c * 0.30 * S, L.robeH * 0.56, s * 0.28 * S],
            [c * 0.42 * S, L.robeH * 0.12, s * 0.39 * S]
        ];
        const fold = makeMesh(
            `angel_robe_pleat_${fi + 1}`,
            makeTaperedTube(foldPts, [0.032 * S, 0.048 * S, 0.062 * S], 10, 7),
            matStatue
        );
        angelGroup.add(fold);
    }

    const waistY = L.robeH - 0.04 * S;
    const upperBody = makeGroup('angel_upper_body');
    upperBody.position.set(0, waistY, 0);
    upperBody.rotation.x = 0.11;
    angelGroup.add(upperBody);

    const waistCord = makeMesh(
        'angel_waist_cincture',
        new THREE.TorusGeometry(0.21 * S, 0.032 * S, 8, 18),
        matBrass
    );
    waistCord.rotation.x = Math.PI * 0.5;
    waistCord.position.set(0, 0.04 * S, 0);
    upperBody.add(waistCord);

    const torsoGeo = makeRoundedBox(0.46 * S, L.torsoH, 0.32 * S, 0.11 * S, 2, 2.35, 1.14);
    const torsoMesh = markNamedPart(makeMesh('angel_torso', torsoGeo, matStatue));
    torsoMesh.position.set(0, L.torsoH * 0.5, 0);
    upperBody.add(torsoMesh);

    const sashPts = [
        [0.20 * S, L.torsoH * 0.94, 0.04 * S],
        [0.08 * S, L.torsoH * 0.56, 0.16 * S],
        [-0.18 * S, 0.06 * S, 0.11 * S],
        [-0.22 * S, 0.04 * S, -0.06 * S],
        [0.04 * S, L.torsoH * 0.52, -0.17 * S],
        [0.20 * S, L.torsoH * 0.94, -0.04 * S]
    ];
    const sashMesh = makeMesh(
        'angel_draped_sash',
        makeTaperedTube(sashPts, [0.044 * S, 0.052 * S, 0.050 * S, 0.044 * S, 0.050 * S, 0.044 * S], 16, 7, { profile: 'strap', aspect: 0.55 }),
        matStone
    );
    upperBody.add(sashMesh);

    const neckY = L.torsoH - 0.02 * S;
    const neckMesh = makeMesh(
        'angel_neck',
        makeLatheProfile([[0, 0], [0.085 * S, 0.02 * S], [0.075 * S, 0.14 * S], [0, 0.15 * S]], 10),
        matStatue
    );
    neckMesh.position.set(0, neckY, 0.01 * S);
    upperBody.add(neckMesh);

    const headGroup = makeGroup('angel_head_group');
    headGroup.position.set(0, neckY + 0.12 * S, 0.03 * S);
    headGroup.rotation.x = 0.34;
    upperBody.add(headGroup);

    const headMesh = markNamedPart(makeMesh('angel_head', makeVinylHead(L.headH, 14), matStatue));
    headMesh.position.set(0, L.headH * 0.44, 0);
    headGroup.add(headMesh);

    const hairCrown = makeMesh(
        'angel_hair_crown',
        makeSmoothBlob(L.headH * 0.50, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.08, seed: 11 }),
        matStatue
    );
    hairCrown.position.set(0, L.headH * 0.56, -0.04 * S);
    headGroup.add(hairCrown);

    for (const [li, lx, lz] of [[1, 0, -0.18 * S], [2, 0.14 * S, -0.14 * S], [3, -0.14 * S, -0.14 * S]]) {
        const lockPts = [
            [lx * 0.85, L.headH * 0.62, lz * 0.85],
            [lx * 1.15, L.headH * 0.24, lz - 0.05 * S],
            [lx * 1.25, -0.14 * S, lz - 0.02 * S]
        ];
        const lock = makeMesh(`angel_hair_lock_${li}`, makeTaperedTube(lockPts, [0.068 * S, 0.058 * S, 0.036 * S], 10, 7), matStatue);
        headGroup.add(lock);
    }

    const rHalo = 0.31 * S;
    const haloMesh = markNamedPart(makeMesh('angel_bronze_halo', new THREE.TorusGeometry(rHalo, 0.024 * S, 8, 24), matBrass));
    haloMesh.position.set(0, L.headH * 0.68, -0.22 * S);
    haloMesh.rotation.x = -0.24;
    headGroup.add(haloMesh);
    makeStrutBetween('angel_halo_pin', [0, L.headH * 0.56, -0.10 * S], [0, L.headH * 0.58, -0.22 * S], 0.016 * S, matBrass, { parent: headGroup, embed: 0.02 * S });

    // Iconic weeping pose: arms raised with cupped hands covering the bowed face
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const shoulderPos = [sgn * 0.23 * S, L.torsoH * 0.84, 0.02 * S];
        const elbowPos = [sgn * 0.30 * S, L.torsoH * 0.58, 0.24 * S];
        const wristPos = [sgn * 0.14 * S, neckY + 0.24 * S, 0.23 * S];
        const armTube = markNamedPart(makeMesh(
            `angel_arm_${side}`,
            makeTaperedTube([shoulderPos, elbowPos, wristPos], [0.088 * S, 0.072 * S, 0.056 * S], 14, 9),
            matStatue
        ));
        upperBody.add(armTube);

        const sleeveDrape = makeMesh(
            `angel_sleeve_drape_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.26 * S, L.torsoH * 0.72, 0.14 * S],
                    [sgn * 0.31 * S, L.torsoH * 0.42, 0.22 * S],
                    [sgn * 0.25 * S, L.torsoH * 0.20, 0.17 * S]
                ],
                [0.068 * S, 0.082 * S, 0.042 * S],
                10, 7
            ),
            matStatue
        );
        upperBody.add(sleeveDrape);

        const handMesh = markNamedPart(makeMesh(
            `angel_weeping_hand_${side}`,
            makeRoundedBox(0.11 * S, 0.15 * S, 0.055 * S, 0.022 * S, 2, 2.3),
            matStatue
        ));
        handMesh.position.set(sgn * 0.085 * S, neckY + 0.30 * S, 0.21 * S);
        handMesh.rotation.set(0.28, -sgn * 0.42, sgn * 0.18);
        upperBody.add(handMesh);
    }

    // ---- 3. Monumental Layered Stone Angel Wings ----
    const evalWingArch = (sgn, t) => {
        const x = sgn * (0.14 * S + Math.sin(t * Math.PI * 0.72) * L.wingSpan * 0.78 + t * L.wingSpan * 0.22);
        const y = L.torsoH * 0.74 + Math.sin(t * Math.PI * 0.85) * L.wingPeakH - t * t * 0.62 * S;
        const z = -0.15 * S - Math.sin(t * Math.PI * 0.65) * 0.36 * S - t * 0.14 * S;
        return [x, y, z];
    };

    const upZ = new THREE.Vector3(0, 0, 1);
    const tmpDir = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const rollQuat = new THREE.Quaternion();

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const archPts = [];
        for (let k = 0; k <= 7; k++) archPts.push(evalWingArch(sgn, k / 7));

        const wingArch = markNamedPart(makeMesh(
            `angel_wing_arch_${side}`,
            makeTaperedTube(archPts, [0.11 * S, 0.125 * S, 0.115 * S, 0.10 * S, 0.085 * S, 0.072 * S, 0.058 * S, 0.040 * S], 16, 8),
            matStatue
        ));
        upperBody.add(wingArch);

        // Tier 1: 6 Long Primary Feathers fanning gracefully downward & outward
        for (let i = 0; i < 6; i++) {
            const u = 0.30 + (i / 5) * 0.68;
            const rootPt = evalWingArch(sgn, u);
            const fLen = (1.18 - i * 0.085) * S * wingSpanRatio;
            const fW = (0.21 - i * 0.012) * S;
            const fGeo = makeFeatherGeo(fLen, fW, 0.044 * S, { segL: 5, ringPts: 6, droop: 0.14, side, style: 'avian_organic' });
            const fMesh = makeMesh(`angel_wing_primary_${side}_${i + 1}`, fGeo, matStatue);
            fMesh.position.set(rootPt[0], rootPt[1], rootPt[2] - 0.018 * S);
            tmpDir.set(sgn * (0.22 + i * 0.10), -0.92 + i * 0.05, -0.22 - i * 0.04).normalize();
            tmpQuat.setFromUnitVectors(upZ, tmpDir);
            rollQuat.setFromAxisAngle(upZ, sgn * (0.26 + i * 0.04));
            fMesh.quaternion.copy(tmpQuat).multiply(rollQuat);
            upperBody.add(fMesh);
        }

        // Tier 2: 5 Secondary Mid Feathers shingled slightly proud of primaries
        for (let i = 0; i < 5; i++) {
            const u = 0.12 + (i / 4) * 0.58;
            const rootPt = evalWingArch(sgn, u);
            const fLen = (0.76 - i * 0.04) * S * wingSpanRatio;
            const fW = 0.20 * S;
            const fGeo = makeFeatherGeo(fLen, fW, 0.040 * S, { segL: 5, ringPts: 6, droop: 0.10, side, style: 'avian_organic' });
            const fMesh = makeMesh(`angel_wing_secondary_${side}_${i + 1}`, fGeo, matStone);
            fMesh.position.set(rootPt[0], rootPt[1] - 0.02 * S, rootPt[2] - 0.056 * S);
            tmpDir.set(sgn * (0.14 + i * 0.09), -0.95 + i * 0.04, -0.18 - i * 0.03).normalize();
            tmpQuat.setFromUnitVectors(upZ, tmpDir);
            rollQuat.setFromAxisAngle(upZ, sgn * (0.20 + i * 0.03));
            fMesh.quaternion.copy(tmpQuat).multiply(rollQuat);
            upperBody.add(fMesh);
        }

        // Tier 3: 4 Upper Covert Feathers crowning the wing shoulder
        for (let i = 0; i < 4; i++) {
            const u = 0.08 + (i / 3) * 0.44;
            const rootPt = evalWingArch(sgn, u);
            const fLen = (0.44 - i * 0.03) * S * wingSpanRatio;
            const fW = 0.18 * S;
            const fGeo = makeFeatherGeo(fLen, fW, 0.036 * S, { segL: 4, ringPts: 6, droop: 0.08, side, style: 'avian_organic' });
            const fMesh = makeMesh(`angel_wing_covert_${side}_${i + 1}`, fGeo, matStatue);
            fMesh.position.set(rootPt[0], rootPt[1] + 0.01 * S, rootPt[2] - 0.092 * S);
            tmpDir.set(sgn * (0.26 + i * 0.08), -0.88 + i * 0.06, -0.26).normalize();
            tmpQuat.setFromUnitVectors(upZ, tmpDir);
            rollQuat.setFromAxisAngle(upZ, sgn * 0.16);
            fMesh.quaternion.copy(tmpQuat).multiply(rollQuat);
            upperBody.add(fMesh);
        }
    }

    // ---- 4. Hero Asymmetry: Stone Funeral Urn, Votive Candles & Moss/Ivy ----
    const urnGroup = makeGroup('monument_stone_urn');
    const urnPts = [
        [0, 0],
        [0.18 * S, 0.02 * S],
        [0.12 * S, 0.12 * S],
        [0.09 * S, 0.22 * S],
        [0.24 * S, 0.42 * S],
        [0.22 * S, 0.56 * S],
        [0.16 * S, 0.64 * S],
        [0.23 * S, 0.72 * S],
        [0.19 * S, 0.74 * S],
        [0, 0.70 * S]
    ];
    const urnMesh = markNamedPart(makeMesh('monument_funeral_urn', makeLatheProfile(urnPts, 14, null, 35), matStone));
    const urnMoss = makeMesh('monument_urn_moss', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.1, seed: 23 }), matMoss);
    urnMoss.position.set(0, 0.72 * S, 0);
    urnGroup.add(urnMesh, urnMoss);
    placeOnPlinth(urnGroup, plinthBase, { xRatio: -0.78, zRatio: 0.74, margin: 0.18 * S, embed: 0.02 * S });
    animGroup.add(urnGroup);

    const candleWaxGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.050 * S, 0.20 * S], [0, 0.20 * S]], 8);
    const flameGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.03 * S], [0.016 * S, 0.075 * S], [0, 0.10 * S]], 8);
    for (const [ci, cx, cz, cScale] of [[1, 0.54 * S, L.stepD * 0.44, 1.0], [2, 0.68 * S, L.stepD * 0.36, 0.76]]) {
        const wax = makeMesh(`monument_votive_candle_${ci}`, candleWaxGeo, matStatue);
        wax.scale.set(1, cScale, 1);
        wax.position.set(cx, stepTierY + L.stepH - 0.01 * S, cz);
        const flame = makeMesh(`monument_votive_flame_${ci}`, flameGeo, matGlow, false);
        flame.position.set(cx, stepTierY + L.stepH + 0.19 * S * cScale, cz);
        animGroup.add(wax, flame);
    }
    candleWaxGeo.dispose();
    flameGeo.dispose();

    const mossGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 37 });
    for (const [mi, mx, my, mz, rotY] of [
        [1, -L.pedW * 0.44, stepTierY + L.stepH + 0.04 * S, -L.pedD * 0.40, 0.4],
        [2, L.pedW * 0.42, stepTierY + L.stepH + 0.04 * S, -L.pedD * 0.44, -0.8],
        [3, -L.pedW * 0.40, pedTopY + L.corniceH + 0.02 * S, -L.pedD * 0.38, 1.1]
    ]) {
        const mClump = makeMesh(`monument_moss_clump_${mi}`, mossGeo, matMoss);
        mClump.position.set(mx, my, mz);
        mClump.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
        animGroup.add(mClump);
    }
    mossGeo.dispose();

    const ivyGeo = wrapRibbonOnSurface(
        (y, t) => L.pedW * 0.56 * (1 - 0.08 * t) + 0.04 * S,
        pedBaseY + 0.18 * S,
        pedTopY - 0.08 * S,
        { turns: 0.42, samples: 16, thickness: 0.042 * S, width: 0.085 * S, embed: 0.015 * S, startDeg: 130 }
    );
    animGroup.add(makeMesh('monument_climbing_ivy', ivyGeo, matMoss));
    ivyGeo.dispose();

    // ---- 5. Toggleable Wrought-Iron Fence & Gothic Shepherd's Lantern ----
    if (hasLanternAndFence) {
        const fx = L.plinthW * 0.5 - 0.16 * S;
        const fz = L.plinthD * 0.5 - 0.16 * S;
        const fenceBaseY = L.baseH - 0.02 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.fenceH, 0.085 * S, 0.016 * S, 1, 2.5));
        const finialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.03 * S], [0.028 * S, 0.09 * S], [0.044 * S, 0.15 * S], [0, 0.24 * S]], 8);

        const fencePosts = [
            ['fl', fx, fz],
            ['fr', -fx, fz],
            ['ml', fx, 0],
            ['mr', -fx, 0],
            ['bl', fx, -fz],
            ['br', -fx, -fz],
            ['bm', 0, -fz]
        ];
        for (const [tag, px, pz] of fencePosts) {
            const post = makeMesh(`fence_post_${tag}`, postGeo, matIron);
            post.position.set(px, fenceBaseY + L.fenceH * 0.5, pz);
            const finial = makeMesh(`fence_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, fenceBaseY + L.fenceH - 0.01 * S, pz);
            animGroup.add(post, finial);
        }
        postGeo.dispose();
        finialGeo.dispose();

        const spans = [
            ['left', [fx, -fz], [fx, fz]],
            ['right', [-fx, -fz], [-fx, fz]],
            ['back', [-fx, -fz], [fx, -fz]]
        ];
        for (const [sName, p0, p1] of spans) {
            const topRailY = fenceBaseY + L.fenceH * 0.84;
            const botRailY = fenceBaseY + L.fenceH * 0.22;
            makeStrutBetween(`fence_rail_top_${sName}`, [p0[0], topRailY, p0[1]], [p1[0], topRailY, p1[1]], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`fence_rail_bot_${sName}`, [p0[0], botRailY, p0[1]], [p1[0], botRailY, p1[1]], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

            for (let k = 1; k <= 5; k++) {
                if (k === 3) continue;
                const t = k / 6;
                const px = p0[0] + (p1[0] - p0[0]) * t;
                const pz = p0[1] + (p1[1] - p0[1]) * t;
                makeStrutBetween(`fence_picket_${sName}_${k}`, [px, botRailY, pz], [px, topRailY + 0.08 * S, pz], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }

        // Asymmetric Tall Gothic Shepherd's Crook Lantern Post on Front-Left Corner
        const lpX = fx;
        const lpZ = fz - 0.28 * S;
        const lanternBase = makeMesh(
            'gothic_lantern_post_base',
            makeLatheProfile([[0, 0], [0.15 * S, 0.02 * S], [0.12 * S, 0.22 * S], [0.06 * S, 0.36 * S], [0, 0.38 * S]], 10),
            matIron
        );
        lanternBase.position.set(lpX, fenceBaseY, lpZ);
        animGroup.add(lanternBase);

        const crookPts = [
            [lpX, fenceBaseY + 0.30 * S, lpZ],
            [lpX, fenceBaseY + L.lanternPostH * 0.72, lpZ],
            [lpX - 0.06 * S, fenceBaseY + L.lanternPostH, lpZ + 0.06 * S],
            [lpX - 0.34 * S, fenceBaseY + L.lanternPostH + 0.06 * S, lpZ + 0.16 * S],
            [lpX - 0.44 * S, fenceBaseY + L.lanternPostH - 0.14 * S, lpZ + 0.20 * S]
        ];
        const crookMesh = markNamedPart(makeMesh(
            'gothic_lantern_crook',
            makeTaperedTube(crookPts, [0.048 * S, 0.040 * S, 0.034 * S, 0.028 * S, 0.024 * S], 16, 8),
            matIron
        ));
        animGroup.add(crookMesh);

        const hangX = lpX - 0.44 * S;
        const hangTopY = fenceBaseY + L.lanternPostH - 0.14 * S;
        const hangZ = lpZ + 0.20 * S;
        const lanternY = hangTopY - 0.34 * S;
        makeStrutBetween('gothic_lantern_chain', [hangX, hangTopY, hangZ], [hangX, lanternY + 0.20 * S, hangZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = markNamedPart(makeMesh(
            'gothic_lantern_cap',
            makeLatheProfile([[0, 0], [0.19 * S, 0.02 * S], [0.11 * S, 0.12 * S], [0.03 * S, 0.20 * S], [0, 0.22 * S]], 6, null, 20),
            matIron
        ));
        lanternCap.position.set(hangX, lanternY + 0.06 * S, hangZ);

        const lanternBot = makeMesh(
            'gothic_lantern_base',
            makeLatheProfile([[0, -0.06 * S], [0.06 * S, -0.02 * S], [0.15 * S, 0.02 * S], [0, 0.03 * S]], 6, null, 20),
            matIron
        );
        lanternBot.position.set(hangX, lanternY - 0.16 * S, hangZ);

        const lanternGlass = makeMesh(
            'gothic_lantern_glass',
            makeLatheProfile([[0, 0], [0.12 * S, 0.01 * S], [0.145 * S, 0.22 * S], [0, 0.23 * S]], 6),
            matGlass,
            false
        );
        lanternGlass.position.set(hangX, lanternY - 0.15 * S, hangZ);

        const lanternFlame = makeMesh(
            'gothic_lantern_flame',
            makeLatheProfile([[0, 0], [0.048 * S, 0.04 * S], [0.030 * S, 0.11 * S], [0, 0.15 * S]], 8),
            matGlow,
            false
        );
        lanternFlame.position.set(hangX, lanternY - 0.11 * S, hangZ);

        animGroup.add(lanternCap, lanternBot, lanternGlass, lanternFlame);
    }

    const statueTopY = statueBaseY + L.robeH + L.torsoH + L.headH + 0.35 * S;
    addSocket('front_entry', animGroup, [0, L.baseH, L.plinthD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, statueTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, stepTier, pedBody, pedCornice], {
        name: 'col_monument_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider(angelGroup, {
        name: 'col_monument_statue',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
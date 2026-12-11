// Asset: modular_tower_roof_flat | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Flat Tower Roof) | Rig: static_diorama
// Massing: 2m Mating Base Slab -> Recessed Flagstone Deck -> 4-Side Battlements + Hatch & Beacon

export const meta = {
    id: 'modular_tower_roof_flat',
    name: 'Modular Tower Roof Flat',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_roof_deck', 'tiling_roof'],
    sceneTags: ['tower', 'roof', 'flat', 'battlement', 'modular', 'castle', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_citadel', options: ['granite_citadel', 'sandstone_bastion', 'obsidian_watch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.65, max: 1.25, step: 0.15 },
        crenellationStyle: { type: 'select', group: 'structure', default: 'castellated', options: ['castellated', 'solid_parapet', 'machicolated'] },
        hasAccessHatch: { type: 'boolean', group: 'structure', default: true },
        hasCornerBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Citadel Flat Battlement',
            values: { colorway: 'granite_citadel', accentColor: '', parapetHeight: 0.95, crenellationStyle: 'castellated', hasAccessHatch: true, hasCornerBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Parapet',
            values: { colorway: 'granite_citadel', accentColor: '', parapetHeight: 0.65, crenellationStyle: 'solid_parapet', hasAccessHatch: false, hasCornerBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Machicolated Bastion Roof',
            values: { colorway: 'sandstone_bastion', accentColor: '', parapetHeight: 1.25, crenellationStyle: 'machicolated', hasAccessHatch: true, hasCornerBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Watch Night',
            values: { colorway: 'obsidian_watch', accentColor: '#FF9E2C', parapetHeight: 0.95, crenellationStyle: 'machicolated', hasAccessHatch: true, hasCornerBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Beacon Deck',
            values: { colorway: 'sandstone_bastion', accentColor: '#00E5FF', parapetHeight: 1.10, crenellationStyle: 'castellated', hasAccessHatch: false, hasCornerBeacon: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_tower_wall_segment', 'modular_tower_corner_pillar', 'modular_tower_roof_spire', 'modular_castle_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_citadel', 'sandstone_bastion', 'obsidian_watch'], 'granite_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const parapetHeight = clamp(options.parapetHeight, 0.65, 1.25, 0.95);
    const crenellationStyle = pick(options.crenellationStyle, ['castellated', 'solid_parapet', 'machicolated'], 'castellated');
    const hasAccessHatch = options.hasAccessHatch !== undefined ? Boolean(options.hasAccessHatch) : true;
    const hasCornerBeacon = options.hasCornerBeacon !== undefined ? Boolean(options.hasCornerBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, parapetHeight, crenellationStyle, hasAccessHatch, hasCornerBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_citadel: { stone: '#767E8A', trim: '#565E6B', deck: '#68707C', wood: '#8B5E3C', iron: '#383F48', brass: '#D4A24C', ember: '#FF9E2C' },
        sandstone_bastion: { stone: '#C9AD82', trim: '#9A805B', deck: '#B69A72', wood: '#6E4726', iron: '#3A3E46', brass: '#D8AA52', ember: '#FF9E2C' },
        obsidian_watch: { stone: '#454C59', trim: '#2E343F', deck: '#3B424E', wood: '#5A3A22', iron: '#2A2F38', brass: '#C49444', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_citadel;
    const emberHex = resolveHex(accentColor, pal.ember);

    const isCrenellated = crenellationStyle === 'castellated' || crenellationStyle === 'machicolated';
    const isMachicolated = crenellationStyle === 'machicolated';

    const L = strictLayout({
        tileSpan: 2.0,
        slabH: 0.18,
        corniceH: 0.12,
        deckH: 0.10,
        deckRimY: 0.40,
        deckFloorY: 0.36,
        parapetSpan: 1.92,
        parapetT: 0.17,
        parapetBaseH: isCrenellated ? parapetHeight * 0.64 : parapetHeight * 0.88,
        merlonH: isCrenellated ? parapetHeight * 0.34 : 0.0,
        copingH: 0.055,
        pierW: 0.24,
        pierH: parapetHeight + 0.06,
        totalH: 0.40 + parapetHeight + 0.16,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matStone = makeMat('mat_roof_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_roof_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.totalH]
    });
    const matDeck = makeMat('mat_roof_deck', 'stone_mineral', {
        color: pal.deck,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_roof_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_roof_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.deck,
            primaryColor: pal.trim,
            accentColor: pal.brass,
            transparentBg: true
        });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        size: 256,
        roughness: 0.86,
        metalness: 0.04,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_citadel;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_roof_stone) matByName.mat_roof_stone.color.set(p.stone);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_deck) matByName.mat_roof_deck.color.set(p.deck);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_ember) {
            matByName.mat_roof_ember.color.set(eHex);
            setDayEmissive(matByName.mat_roof_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_roof_ember, eHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Slab & Cornice
    const baseSlabGeo = makeRoundedBox(L.tileSpan, L.slabH, L.tileSpan, 0.012, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['x', 'z']
    });
    const baseSlab = markNamedPart(makeMesh('roof_base_slab', baseSlabGeo, matStone));
    baseSlab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(baseSlab);
    baseSlabGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.992, L.corniceH, 1.992, 0.014, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['x', 'z']
    }));
    const corniceBand = markNamedPart(makeMesh('roof_cornice_band', corniceGeo, matTrim));
    corniceBand.position.set(0, L.slabH + L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);
    corniceGeo.dispose();

    const deckRecessGeo = makeRecessedPanel(1.976, L.deckH, 1.976, 0.16, 0.04, 0.008, { upAxis: '+y' });
    const deckRecess = markNamedPart(makeMesh('roof_deck_recess', deckRecessGeo, matDeck));
    deckRecess.position.set(0, L.slabH + L.corniceH + L.deckH * 0.5, 0);
    animGroup.add(deckRecess);
    deckRecessGeo.dispose();

    // Flagstone Paver Grid (top-down anti-tiling relief)
    const paverPositions = [
        [-0.50, -0.50], [0.00, -0.50], [0.50, -0.50],
        [-0.50, 0.00], [0.00, 0.00], [0.50, 0.00],
        [-0.50, 0.50], [0.00, 0.50], [0.50, 0.50]
    ];
    let centerPaverMesh = null;
    for (let i = 0; i < paverPositions.length; i++) {
        const [px, pz] = paverPositions[i];
        const isCenter = i === 4;
        const pW = isCenter ? 0.52 : 0.44 + (rand() - 0.5) * 0.025;
        const pD = isCenter ? 0.52 : 0.44 + (rand() - 0.5) * 0.025;
        const pH = isCenter ? 0.026 : 0.022 + (rand() - 0.5) * 0.005;
        const pGeo = makeRoundedBox(pW, pH, pD, 0.007, 1, L.smooth);
        const paver = makeMesh(`roof_flagstone_${i + 1}`, pGeo, isCenter ? matStone : matDeck);
        paver.position.set(px, L.deckFloorY + pH * 0.5 - 0.006, pz);
        if (!isCenter) {
            paver.rotation.set((rand() - 0.5) * 0.014, (rand() - 0.5) * 0.025, (rand() - 0.5) * 0.014);
        } else {
            centerPaverMesh = paver;
        }
        animGroup.add(paver);
        pGeo.dispose();
    }

    if (centerPaverMesh) {
        mountSurfaceDecal('roof_compass_medallion', centerPaverMesh, matCrestDecal, [0.42, 0.42], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    // Iron Deck Floor Drain Grate
    const grateFrameGeo = makeRecessedPanel(0.22, 0.026, 0.22, 0.03, 0.014, 0.004, { upAxis: '+y' });
    const grateFrame = markNamedPart(makeMesh('deck_drain_grate', grateFrameGeo, matIron));
    grateFrame.position.set(0.46, L.deckFloorY + 0.009, -0.46);
    animGroup.add(grateFrame);
    grateFrameGeo.dispose();

    const barGeo = makeRoundedBox(0.15, 0.012, 0.016, 0.003, 1, 2.4);
    for (let b = 0; b < 3; b++) {
        const bar = makeMesh(`deck_drain_bar_${b + 1}`, barGeo, matIron);
        bar.position.set(0.46, L.deckFloorY + 0.015, -0.50 + b * 0.04);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 2. 4-Side Parapet Walls & Corner Turret Piers (strictly inside |x|,|z| <= 0.996m)
    const wallOffset = L.parapetSpan * 0.5 - L.parapetT * 0.5;
    const nsWallLen = L.parapetSpan;
    const ewWallLen = L.parapetSpan - 2 * L.parapetT;

    const nsWallGeo = makeRoundedBox(nsWallLen, L.parapetBaseH, L.parapetT, 0.012, 1, L.smooth);
    const ewWallGeo = makeRoundedBox(L.parapetT, L.parapetBaseH, ewWallLen, 0.012, 1, L.smooth);

    const parapetN = markNamedPart(makeMesh('parapet_wall_n', nsWallGeo, matStone));
    parapetN.position.set(0, L.deckRimY + L.parapetBaseH * 0.5, -wallOffset);
    const parapetS = markNamedPart(makeMesh('parapet_wall_s', nsWallGeo, matStone));
    parapetS.position.set(0, L.deckRimY + L.parapetBaseH * 0.5, wallOffset);
    const parapetE = markNamedPart(makeMesh('parapet_wall_e', ewWallGeo, matStone));
    parapetE.position.set(wallOffset, L.deckRimY + L.parapetBaseH * 0.5, 0);
    const parapetW = markNamedPart(makeMesh('parapet_wall_w', ewWallGeo, matStone));
    parapetW.position.set(-wallOffset, L.deckRimY + L.parapetBaseH * 0.5, 0);
    animGroup.add(parapetN, parapetS, parapetE, parapetW);
    nsWallGeo.dispose();
    ewWallGeo.dispose();

    // 4 Corner Piers + Stepped Chamfered Capstones
    const pierCenter = 0.874; // 0.874 + 0.120 = 0.994m <= 0.998m
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.014, 1, L.smooth));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.024, L.copingH, L.pierW - 0.024, 0.012, 1, L.smooth));
    const cornerCoords = [
        [-pierCenter, -pierCenter, 'nw'],
        [pierCenter, -pierCenter, 'ne'],
        [-pierCenter, pierCenter, 'sw'],
        [pierCenter, pierCenter, 'se']
    ];
    for (const [cx, cz, tag] of cornerCoords) {
        const pier = markNamedPart(makeMesh(`parapet_corner_${tag}`, pierGeo, matTrim));
        pier.position.set(cx, L.deckRimY + L.pierH * 0.5, cz);
        const cap = makeMesh(`corner_cap_${tag}`, pierCapGeo, matStone);
        cap.position.set(cx, L.deckRimY + L.pierH + L.copingH * 0.5, cz);
        animGroup.add(pier, cap);
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    // Crenellations / Solid Coping / Machicolation Corbels
    const parapetTopY = L.deckRimY + L.parapetBaseH;
    if (isCrenellated) {
        const merlonW = 0.38;
        const merlonD = L.parapetT + 0.018;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, merlonD, 0.012, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.024, L.copingH, merlonD + 0.020, 0.010, 1, L.smooth));
        const merlonOffsets = [-0.36, 0.36];

        for (const side of ['n', 's', 'e', 'w']) {
            const isNS = side === 'n' || side === 's';
            const sgn = (side === 's' || side === 'e') ? 1 : -1;
            for (let m = 0; m < merlonOffsets.length; m++) {
                const off = merlonOffsets[m];
                const merlon = makeMesh(`merlon_${side}_${m + 1}`, merlonGeo, matStone);
                const cap = makeMesh(`merlon_cap_${side}_${m + 1}`, merlonCapGeo, matTrim);
                if (isNS) {
                    merlon.position.set(off, parapetTopY + L.merlonH * 0.5, sgn * wallOffset);
                    cap.position.set(off, parapetTopY + L.merlonH + L.copingH * 0.5, sgn * wallOffset);
                } else {
                    merlon.rotation.y = Math.PI * 0.5;
                    cap.rotation.y = Math.PI * 0.5;
                    merlon.position.set(sgn * wallOffset, parapetTopY + L.merlonH * 0.5, off);
                    cap.position.set(sgn * wallOffset, parapetTopY + L.merlonH + L.copingH * 0.5, off);
                }
                animGroup.add(merlon, cap);
            }
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const copingSpan = 1.48;
        const copingD = L.parapetT + 0.028;
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingSpan, L.copingH, copingD, 0.012, 1, L.smooth));
        for (const [tag, x, z, rotY] of [
            ['n', 0, -wallOffset, 0],
            ['s', 0, wallOffset, 0],
            ['e', wallOffset, 0, Math.PI * 0.5],
            ['w', -wallOffset, 0, Math.PI * 0.5]
        ]) {
            const rail = markNamedPart(makeMesh(`parapet_coping_${tag}`, copingGeo, matTrim));
            rail.position.set(x, parapetTopY + L.copingH * 0.5, z);
            rail.rotation.y = rotY;
            animGroup.add(rail);
        }
        copingGeo.dispose();
    }

    if (isMachicolated) {
        const corbelProfile = [
            [-0.02, 0.0],
            [0.025, 0.0],
            [0.032, 0.12],
            [0.032, 0.20],
            [-0.02, 0.20]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelProfile, 0.11, 0.008, { axis: 'x', cornerRadius: 0.006 }));
        const corbelSlots = [-0.54, -0.18, 0.18, 0.54];
        const corbelY = L.slabH + L.corniceH + 0.02;

        for (const side of ['n', 's', 'e', 'w']) {
            for (let c = 0; c < corbelSlots.length; c++) {
                const s = corbelSlots[c];
                const corbel = makeMesh(`machicolation_corbel_${side}_${c + 1}`, corbelGeo, matTrim);
                if (side === 's') {
                    corbel.position.set(s, corbelY, 0.962);
                } else if (side === 'n') {
                    corbel.rotation.y = Math.PI;
                    corbel.position.set(s, corbelY, -0.962);
                } else if (side === 'e') {
                    corbel.rotation.y = Math.PI * 0.5;
                    corbel.position.set(0.962, corbelY, s);
                } else {
                    corbel.rotation.y = -Math.PI * 0.5;
                    corbel.position.set(-0.962, corbelY, s);
                }
                animGroup.add(corbel);
            }
        }
        corbelGeo.dispose();
    }

    // Exterior Stone Drainage Scuppers (inset strictly inside +-0.996m)
    const spoutGeo = makeRoundedBox(0.11, 0.08, 0.06, 0.008, 1, L.smooth);
    for (const [tag, x, z, rotY] of [['w', -0.965, 0, Math.PI * 0.5], ['e', 0.965, 0, -Math.PI * 0.5]]) {
        const spout = markNamedPart(makeMesh(`roof_drain_spout_${tag}`, spoutGeo, matTrim));
        spout.position.set(x, L.deckRimY + 0.08, z);
        spout.rotation.y = rotY;
        animGroup.add(spout);
    }
    spoutGeo.dispose();

    // 3. Secondary Asymmetric Feature A: Raised Timber & Iron Roof Access Hatch
    if (hasAccessHatch) {
        const hx = -0.34;
        const hz = -0.26;
        const hatchCurbGeo = makeRecessedPanel(0.68, 0.11, 0.62, 0.075, 0.045, 0.010, { upAxis: '+y' });
        const hatchCurb = markNamedPart(makeMesh('hatch_stone_curb', hatchCurbGeo, matTrim));
        hatchCurb.position.set(hx, L.deckFloorY + 0.055 - 0.008, hz);
        animGroup.add(hatchCurb);
        hatchCurbGeo.dispose();

        const hatchDoorGeo = makeRoundedBox(0.56, 0.052, 0.50, 0.010, 2, L.smooth);
        const hatchDoor = markNamedPart(makeMesh('hatch_timber_door', hatchDoorGeo, matWood));
        hatchDoor.position.set(hx, L.deckFloorY + 0.115, hz);
        animGroup.add(hatchDoor);
        hatchDoorGeo.dispose();

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.016, 0.055, 0.004, 1, 2.5));
        for (const [idx, dz] of [[1, -0.14], [2, 0.14]]) {
            const strap = makeMesh(`hatch_iron_strap_${idx}`, strapGeo, matIron);
            strap.position.set(hx, L.deckFloorY + 0.145, hz + dz);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const rRing = 0.044;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);
        const hatchRing = markNamedPart(makeMesh('hatch_pull_ring', ringGeo, matBrass));
        hatchRing.rotation.x = Math.PI * 0.5;
        hatchRing.position.set(hx + 0.16, L.deckFloorY + 0.150, hz);
        animGroup.add(hatchRing);
        ringGeo.dispose();
    }

    // 4. Secondary Asymmetric Feature B: Corner Watch Beacon / Brazier
    if (hasCornerBeacon) {
        const bx = pierCenter;
        const bz = pierCenter;
        const bBaseY = L.deckRimY + L.pierH + L.copingH;

        const postGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.068, 0.0],
            [0.058, 0.04],
            [0.032, 0.08],
            [0.028, 0.30],
            [0.082, 0.36],
            [0.095, 0.44],
            [0.072, 0.45],
            [0.0, 0.40]
        ], 10);
        const beaconPost = markNamedPart(makeMesh('corner_beacon_stand', postGeo, matIron));
        beaconPost.position.set(bx, bBaseY - 0.010, bz);
        animGroup.add(beaconPost);
        postGeo.dispose();

        const rEmber = 0.068;
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(rEmber, 1));
        const beaconEmber = markNamedPart(makeMesh('corner_beacon_ember', emberGeo, matEmber, false));
        beaconEmber.position.set(bx, bBaseY + 0.48, bz);
        animGroup.add(beaconEmber);
        emberGeo.dispose();

        const ribGeo = makeRoundedBox(0.016, 0.22, 0.016, 0.004, 1, 2.4);
        for (let r = 0; r < 4; r++) {
            const ang = (r * Math.PI) * 0.5 + Math.PI * 0.25;
            const rib = makeMesh(`beacon_cage_rib_${r + 1}`, ribGeo, matBrass);
            rib.position.set(bx + Math.cos(ang) * 0.082, bBaseY + 0.52, bz + Math.sin(ang) * 0.082);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const capGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.115, 0.0],
            [0.105, 0.025],
            [0.032, 0.11],
            [0.0, 0.135]
        ], 10);
        const beaconCap = markNamedPart(makeMesh('corner_beacon_hood', capGeo, matIron));
        beaconCap.position.set(bx, bBaseY + 0.61, bz);
        animGroup.add(beaconCap);
        capGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders (Walkable Deck + 4 Parapet Walls)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.deckFloorY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.deckFloorY + 0.02, 0.99], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([baseSlab, corniceBand, deckRecess], { name: 'col_roof_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const colWallH = L.parapetBaseH + L.merlonH + L.copingH;
    const colWallY = L.deckRimY + colWallH * 0.5;
    addCollider({ name: 'col_parapet_n', type: 'box', parentNode: animGroup, center: [0, colWallY, -wallOffset], halfExtents: [0.99, colWallH * 0.5, L.parapetT * 0.55], layer: 'architecture' });
    addCollider({ name: 'col_parapet_s', type: 'box', parentNode: animGroup, center: [0, colWallY, wallOffset], halfExtents: [0.99, colWallH * 0.5, L.parapetT * 0.55], layer: 'architecture' });
    addCollider({ name: 'col_parapet_e', type: 'box', parentNode: animGroup, center: [wallOffset, colWallY, 0], halfExtents: [L.parapetT * 0.55, colWallH * 0.5, 0.82], layer: 'architecture' });
    addCollider({ name: 'col_parapet_w', type: 'box', parentNode: animGroup, center: [-wallOffset, colWallY, 0], halfExtents: [L.parapetT * 0.55, colWallH * 0.5, 0.82], layer: 'architecture' });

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
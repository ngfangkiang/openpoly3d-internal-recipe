// Asset: modular_stone_dungeon_corridor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Vaulted Dungeon Corridor

export const meta = {
    id: 'modular_stone_dungeon_corridor',
    name: 'Modular Stone Dungeon Corridor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_corridor', 'torchlit_passage'],
    sceneTags: ['dungeon', 'corridor', 'stone', 'modular', 'vault', 'arch', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'mossy_catacomb', 'sandstone_tomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasVaultedRoof: { type: 'boolean', group: 'structure', default: true },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vaulted Crypt Corridor',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, hasVaultedRoof: true, hasTorchSconces: true, hasIronGrate: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Passage',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, hasVaultedRoof: false, hasTorchSconces: false, hasIronGrate: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Vault',
            values: { colorway: 'sandstone_tomb', accentColor: '', wallHeight: 3.4, hasVaultedRoof: true, hasTorchSconces: true, hasIronGrate: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, hasVaultedRoof: true, hasTorchSconces: true, hasIronGrate: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open-Rib Mossy Catacomb',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, hasVaultedRoof: false, hasTorchSconces: true, hasIronGrate: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'mossy_catacomb', 'sandstone_tomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasVaultedRoof = options.hasVaultedRoof !== undefined ? Boolean(options.hasVaultedRoof) : true;
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasVaultedRoof, hasTorchSconces, hasIronGrate, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6B7482', trim: '#4C5361', floor: '#5B6370', wood: '#634127',
            iron: '#323842', brass: '#C99B49', flame: '#FF9E2C', crestBg: '#39404C'
        },
        mossy_catacomb: {
            stone: '#5E6E64', trim: '#424F47', floor: '#505E55', wood: '#523B29',
            iron: '#2E343B', brass: '#B89448', flame: '#3FB950', crestBg: '#2F3D34'
        },
        sandstone_tomb: {
            stone: '#C4A87E', trim: '#8F7655', floor: '#AE936C', wood: '#6E4726',
            iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#6B553B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        corridorD: 1.96,
        halfD: 0.98,
        floorH: 0.14,
        wallH: wallHeight,
        wallThick: 0.30,
        backWallZ: -0.83,
        backInnerZ: -0.68,
        frontColZ: 0.83,
        dadoH: 0.44,
        corniceH: 0.20,
        ribH: 0.56,
        ribBaseY: wallHeight - 0.20 - 0.56,
        pillarX: 0.84,
        pillarW: 0.24,
        alcoveW: 0.86,
        alcoveH: 1.24,
        alcoveD: 0.16,
        alcoveRecess: 0.10,
        alcoveY: 0.14 + 0.44 + 0.72,
        alcoveZ: -0.68 + 0.08 - 0.025,
        alcoveBackZ: -0.68 + 0.16 - 0.025 - 0.10,
        grateW: 0.76,
        grateD: 0.56,
        grateZ: 0.08,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_corridor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corridor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matFloor = makeMat('mat_corridor_floor', 'stone_mineral', {
        color: pal.floor, roughness: 0.82, metalness: 0.03, aoYRange: [0, L.floorH + 0.06]
    });
    const matWood = makeMat('mat_corridor_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_corridor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_corridor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_corridor_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_corridor_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: flameHex,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.48, metalness: 0.22, clipCircle: true,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.08,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_corridor_stone) matByName.mat_corridor_stone.color.set(p.stone);
        if (matByName.mat_corridor_trim) matByName.mat_corridor_trim.color.set(p.trim);
        if (matByName.mat_corridor_floor) matByName.mat_corridor_floor.color.set(p.floor);
        if (matByName.mat_corridor_wood) matByName.mat_corridor_wood.color.set(p.wood);
        if (matByName.mat_corridor_brass) matByName.mat_corridor_brass.color.set(p.brass);
        if (matByName.mat_corridor_flame) {
            matByName.mat_corridor_flame.color.set(f);
            setDayEmissive(matByName.mat_corridor_flame, f, 0.35);
            setNightEmissive(matByName.mat_corridor_flame, f, 1.6);
        }
        if (matByName.mat_corridor_crest_decal) {
            setDayEmissive(matByName.mat_corridor_crest_decal, f, 0.08);
            setNightEmissive(matByName.mat_corridor_crest_decal, f, 0.65);
        }
    });

    const floorSlab = markNamedPart(makeMesh(
        'corridor_floor_slab',
        makeRoundedBox(L.tileW, L.floorH, L.corridorD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFloor
    ));
    floorSlab.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorSlab);

    const flagstoneSpecs = [
        [-0.64, -0.44, 0.54, 0.38], [0.02, -0.46, 0.58, 0.36], [0.66, -0.44, 0.52, 0.38],
        [-0.68, 0.08, 0.48, 0.44], [0.68, 0.08, 0.48, 0.44],
        [-0.62, 0.56, 0.56, 0.36], [0.00, 0.58, 0.54, 0.34], [0.62, 0.56, 0.56, 0.36]
    ];
    for (let i = 0; i < flagstoneSpecs.length; i++) {
        const [fx, fz, fw, fd] = flagstoneSpecs[i];
        const fh = 0.024 + (rand() - 0.5) * 0.005;
        const tile = makeMesh(
            `flagstone_${i + 1}`,
            makeRoundedBox(fw, fh, fd, 0.008, 1, 2.4),
            i % 3 === 0 ? matTrim : matFloor
        );
        tile.position.set(fx, L.floorH + fh * 0.5 - 0.008, fz);
        tile.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
        animGroup.add(tile);
    }

    const wallShaftH = L.wallH - L.floorH - L.corniceH;
    const backWallMain = markNamedPart(makeMesh(
        'back_wall_main',
        makeRoundedBox(L.tileW, wallShaftH, L.wallThick, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    backWallMain.position.set(0, L.floorH + wallShaftH * 0.5, L.backWallZ);
    animGroup.add(backWallMain);

    const backWallDado = markNamedPart(makeMesh(
        'back_wall_dado',
        makeRoundedBox(L.tileW - 0.012, L.dadoH, L.wallThick + 0.052, 0.014, 1, L.smooth),
        matTrim
    ));
    backWallDado.position.set(0, L.floorH + L.dadoH * 0.5, L.backWallZ);
    animGroup.add(backWallDado);

    const backWallCornice = markNamedPart(makeMesh(
        'back_wall_cornice',
        makeRoundedBox(L.tileW, L.corniceH, L.wallThick + 0.068, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    backWallCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.backWallZ);
    animGroup.add(backWallCornice);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, wallShaftH - 0.012, 0.064, 0.012, 1, L.smooth));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, wallShaftH * 0.72, 0.088, 0.014, { segments: 1, smoothness: L.smooth, taper: 0.78 }));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.022, 0.006, 1, 2.8));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`back_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pillarX, L.floorH + wallShaftH * 0.5, L.backInnerZ + 0.020);
        animGroup.add(pil);

        const but = makeMesh(`back_buttress_${tag}`, buttressGeo, matTrim);
        but.position.set(sgn * L.pillarX, L.floorH + wallShaftH * 0.36, -L.halfD - 0.022);
        animGroup.add(but);

        const plate = makeMesh(`back_tie_plate_${tag}`, tiePlateGeo, matIron);
        plate.position.set(sgn * 0.44, L.floorH + wallShaftH * 0.62, -L.halfD - 0.004);
        plate.rotation.z = Math.PI * 0.25;
        animGroup.add(plate);
    }
    pilasterGeo.dispose();
    buttressGeo.dispose();
    tiePlateGeo.dispose();

    const ashlarSpecs = [
        [-0.56, L.floorH + 0.88, -L.halfD - 0.004, 0.28, 0.14],
        [0.14, L.floorH + 1.32, -L.halfD - 0.004, 0.32, 0.15],
        [-0.22, L.floorH + 1.88, -L.halfD - 0.004, 0.26, 0.13],
        [0.54, L.floorH + 0.96, L.backInnerZ + 0.004, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`back_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.006, 1, 2.5), matTrim);
        stone.position.set(ax, ay, az);
        animGroup.add(stone);
    }

    const alcovePanel = markNamedPart(makeMesh(
        'alcove_recess',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, L.alcoveRecess, 0.012),
        matTrim
    ));
    alcovePanel.position.set(0, L.alcoveY, L.alcoveZ);
    animGroup.add(alcovePanel);

    const keystonePts = [[-0.11, 0.13], [0.11, 0.13], [0.075, -0.12], [-0.075, -0.12]];
    const alcoveKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const alcoveKeystone = markNamedPart(makeMesh('alcove_keystone', alcoveKeyGeo, matTrim));
    alcoveKeystone.position.set(0, L.alcoveY + L.alcoveH * 0.5 + 0.02, L.alcoveZ + L.alcoveD * 0.5 - 0.02);
    animGroup.add(alcoveKeystone);
    alcoveKeyGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh(
        'alcove_crest_plaque',
        makeRoundedBox(0.40, 0.40, 0.032, 0.010, 1, 2.6),
        matBrass
    ));
    plaqueMesh.position.set(0, L.alcoveY + 0.16, L.alcoveBackZ + 0.012);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('alcove_crest_decal', plaqueMesh, matCrestDecal, [0.32, 0.32], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const frontPillarH = L.ribBaseY - L.floorH;
    const frontPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, frontPillarH, L.pillarW, 0.016, 2, L.smooth));
    const frontPlinthGeo = makeRoundedBox(L.pillarW + 0.05, 0.30, L.pillarW + 0.05, 0.014, 1, L.smooth);
    const frontCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.06, 0.16, L.pillarW + 0.06, 0.014, { segments: 1, smoothness: L.smooth, taper: 1.12 }));
    const frontCurbGeo = makeRoundedBox(0.24, 0.14, 0.18, 0.012, 1, L.smooth);

    const colPillarL = [];
    const colPillarR = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillar = markNamedPart(makeMesh(`front_pillar_${tag}`, frontPillarGeo, matStone));
        pillar.position.set(sgn * L.pillarX, L.floorH + frontPillarH * 0.5, L.frontColZ);
        animGroup.add(pillar);

        const plinth = makeMesh(`front_plinth_${tag}`, frontPlinthGeo, matTrim);
        plinth.position.set(sgn * L.pillarX, L.floorH + 0.15, L.frontColZ);
        animGroup.add(plinth);

        const cap = makeMesh(`front_capital_${tag}`, frontCapGeo, matTrim);
        cap.position.set(sgn * L.pillarX, L.ribBaseY - 0.08, L.frontColZ);
        animGroup.add(cap);

        const curb = makeMesh(`front_curb_${tag}`, frontCurbGeo, matTrim);
        curb.position.set(sgn * 0.62, L.floorH + 0.07, L.frontColZ);
        animGroup.add(curb);

        if (sgn > 0) colPillarL.push(pillar, plinth, cap);
        else colPillarR.push(pillar, plinth, cap);
    }
    frontPillarGeo.dispose();
    frontPlinthGeo.dispose();
    frontCapGeo.dispose();
    frontCurbGeo.dispose();

    const frontArchPts = [
        [-1.0, 0], [-0.74, 0], [-0.56, 0.22], [-0.28, 0.36], [0, 0.40],
        [0.28, 0.36], [0.56, 0.22], [0.74, 0], [1.0, 0],
        [1.0, L.ribH], [-1.0, L.ribH]
    ];
    const frontArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontArchPts, L.wallThick - 0.02, 0.010, {
        axis: 'z', cornerRadius: 0.008, bevelSegments: 2
    }));
    const frontArch = markNamedPart(makeMesh('front_arch_lintel', frontArchGeo, matStone));
    frontArch.position.set(0, L.ribBaseY, L.frontColZ);
    animGroup.add(frontArch);
    frontArchGeo.dispose();

    const frontKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.15], [0.12, 0.15], [0.08, -0.14], [-0.08, -0.14]],
        L.wallThick + 0.05, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const frontKeystone = markNamedPart(makeMesh('front_arch_keystone', frontKeyGeo, matTrim));
    frontKeystone.position.set(0, L.ribBaseY + 0.44, L.frontColZ);
    animGroup.add(frontKeystone);
    frontKeyGeo.dispose();

    const frontCornice = markNamedPart(makeMesh(
        'front_cornice',
        makeRoundedBox(L.tileW, L.corniceH, L.wallThick + 0.068, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    frontCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.frontColZ);
    animGroup.add(frontCornice);

    const vaultRibPts = [
        [-0.84, 0], [-0.64, 0], [-0.48, 0.22], [-0.24, 0.38], [0, 0.42],
        [0.24, 0.38], [0.48, 0.22], [0.64, 0], [0.84, 0],
        [0.84, L.ribH], [-0.84, L.ribH]
    ];
    const vaultRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaultRibPts, 0.20, 0.012, {
        axis: 'x', cornerRadius: 0.010, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`vault_rib_${tag}`, vaultRibGeo, matTrim));
        rib.position.set(sgn * L.pillarX, L.ribBaseY, 0);
        animGroup.add(rib);
    }
    vaultRibGeo.dispose();

    const roofColliderNodes = [];
    if (hasVaultedRoof) {
        const roofDeck = markNamedPart(makeMesh(
            'vault_deck_main',
            makeRoundedBox(L.tileW, L.corniceH - 0.02, L.corridorD - L.wallThick * 1.4, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        ));
        roofDeck.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(roofDeck);
        roofColliderNodes.push(roofDeck);

        const spineBeam = markNamedPart(makeMesh(
            'vault_spine_beam',
            makeRoundedBox(L.tileW, 0.14, 0.22, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        ));
        spineBeam.position.set(0, L.wallH - L.corniceH - 0.05, 0);
        animGroup.add(spineBeam);
        roofColliderNodes.push(spineBeam);

        const copingGeo = makeRoundedBox(L.tileW - 0.016, 0.07, 0.16, 0.012, 1, L.smooth);
        const copingBack = makeMesh('vault_coping_back', copingGeo, matTrim);
        copingBack.position.set(0, L.wallH + 0.025, L.backWallZ);
        const copingFront = makeMesh('vault_coping_front', copingGeo, matTrim);
        copingFront.position.set(0, L.wallH + 0.025, L.frontColZ);
        animGroup.add(copingBack, copingFront);
        copingGeo.dispose();
    }

    if (hasTorchSconces) {
        const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.026, 0.008, 1, 2.6));
        const cupGeo = new THREE.CylinderGeometry(0.056, 0.036, 0.075, 8);
        const handleGeo = new THREE.CylinderGeometry(0.022, 0.016, 0.26, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        const rBrassRing = 0.044;
        const ringGeo = new THREE.TorusGeometry(rBrassRing, 0.008, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.58;
            const sy = L.floorH + 1.48;
            const sz = L.backInnerZ;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, wallPlateGeo, matIron));
            plate.position.set(sx, sy, sz + 0.008);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_bracket_${tag}`,
                [sx, sy - 0.05, sz + 0.01],
                [sx, sy + 0.04, sz + 0.15],
                [0.014, 0.012],
                matIron,
                { embed: 0.012, parent: animGroup }
            );

            const handle = makeMesh(`sconce_handle_${tag}`, handleGeo, matWood);
            handle.position.set(sx, sy + 0.02, sz + 0.15);
            handle.rotation.x = 0.18;
            animGroup.add(handle);

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matIron);
            cup.position.set(sx, sy + 0.14, sz + 0.17);
            animGroup.add(cup);

            const brassRing = makeMesh(`sconce_ring_${tag}`, ringGeo, matBrass);
            brassRing.position.set(sx, sy + 0.16, sz + 0.17);
            brassRing.rotation.x = Math.PI * 0.5;
            animGroup.add(brassRing);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sy + 0.23, sz + 0.17);
            flame.scale.set(0.9, 1.35, 0.9);
            animGroup.add(flame);
        }
        wallPlateGeo.dispose();
        cupGeo.dispose();
        handleGeo.dispose();
        flameGeo.dispose();
        ringGeo.dispose();
    }

    if (hasIronGrate) {
        const grateCurb = markNamedPart(makeMesh(
            'floor_grate_curb',
            makeRecessedPanel(L.grateW, L.grateD, 0.036, 0.06, 0.024, 0.006, { upAxis: '+y' }),
            matTrim
        ));
        grateCurb.position.set(0, L.floorH + 0.010, L.grateZ);
        animGroup.add(grateCurb);

        const gratePit = makeMesh(
            'floor_grate_pit',
            makeRoundedBox(L.grateW - 0.10, 0.014, L.grateD - 0.10, 0.002, 1, 2.2),
            matIron
        );
        gratePit.position.set(0, L.floorH + 0.005, L.grateZ);
        animGroup.add(gratePit);

        const xBarGeo = makeRoundedBox(L.grateW - 0.10, 0.012, 0.018, 0.003, 1, 2.4);
        for (const [bi, bz] of [-0.14, 0.0, 0.14].entries()) {
            const bar = makeMesh(`floor_grate_xbar_${bi + 1}`, xBarGeo, matIron);
            bar.position.set(0, L.floorH + 0.015, L.grateZ + bz);
            animGroup.add(bar);
        }
        xBarGeo.dispose();

        const zBarGeo = makeRoundedBox(0.018, 0.012, L.grateD - 0.10, 0.003, 1, 2.4);
        for (const [bi, bx] of [-0.20, 0.0, 0.20].entries()) {
            const bar = makeMesh(`floor_grate_zbar_${bi + 1}`, zBarGeo, matIron);
            bar.position.set(bx, L.floorH + 0.024, L.grateZ);
            animGroup.add(bar);
        }
        zBarGeo.dispose();

        const alcBarGeo = new THREE.CylinderGeometry(0.011, 0.011, L.alcoveH - 0.14, 6);
        for (const [bi, bx] of [-0.22, 0.0, 0.22].entries()) {
            const bar = makeMesh(`alcove_iron_bar_${bi + 1}`, alcBarGeo, matIron);
            bar.position.set(bx, L.alcoveY, L.alcoveZ + L.alcoveD * 0.5 - 0.026);
            animGroup.add(bar);
        }
        alcBarGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.floorH, L.halfD], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY - 0.28, L.alcoveBackZ + 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(floorSlab, { name: 'col_corridor_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([backWallMain, backWallDado, backWallCornice], { name: 'col_corridor_back_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colPillarL, { name: 'col_corridor_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colPillarR, { name: 'col_corridor_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofColliderNodes.length > 0) {
        addAutoCollider(roofColliderNodes, { name: 'col_corridor_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
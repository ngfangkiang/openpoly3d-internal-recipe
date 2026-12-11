// Asset: modular_sandstone_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular straight sandstone wall with 3-tier facade, relief alcove & selectable top trims.
// Seamless flat X-mating faces, shared aoYRange continuity, and 4-view masonry detail.

export const meta = {
    id: 'modular_sandstone_wall_straight',
    name: 'Modular Sandstone Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['sandstone', 'wall', 'modular', 'desert', 'ancient', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_ochre', options: ['sun_ochre', 'red_canyon', 'alabaster_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'cavetto_cornice', 'flat_coping'] },
        hasAlcoveSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sun Ochre Battlement', values: { colorway: 'sun_ochre', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasAlcoveSconce: true, nightMode: false } },
        compact_min: { label: 'Low Bare Coping Wall', values: { colorway: 'sun_ochre', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasAlcoveSconce: false, nightMode: false } },
        grand_max: { label: 'Grand Oasis Temple Wall', values: { colorway: 'alabaster_oasis', accentColor: '', wallHeight: 3.4, topTrimStyle: 'cavetto_cornice', hasAlcoveSconce: true, nightMode: false } },
        night_or_state: { label: 'Lit Dusk Sanctuary', values: { colorway: 'sun_ochre', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cavetto_cornice', hasAlcoveSconce: true, nightMode: true } },
        alt_silhouette: { label: 'Red Canyon Bastion', values: { colorway: 'red_canyon', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'crenellated', hasAlcoveSconce: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_sandstone_wall_corner',
        'modular_sandstone_arch_gate',
        'modular_sandstone_pillar_column',
        'modular_sandstone_battlement_parapet'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_ochre', 'red_canyon', 'alabaster_oasis'], 'sun_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'cavetto_cornice', 'flat_coping'], 'crenellated');
    const hasAlcoveSconce = options.hasAlcoveSconce !== undefined ? Boolean(options.hasAlcoveSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasAlcoveSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sun_ochre: {
            stone: '#D6B17A',
            trim: '#B28852',
            carved: '#E6CA9A',
            bronze: '#C8943E',
            iron: '#3E3A36',
            ember: '#FF9E2C',
            motifBg: '#C89F68',
            motifInk: '#6E4C28'
        },
        red_canyon: {
            stone: '#C27C5A',
            trim: '#96573C',
            carved: '#D99B7B',
            bronze: '#C98A42',
            iron: '#3A3230',
            ember: '#00E5FF',
            motifBg: '#B06A4B',
            motifInk: '#592E1C'
        },
        alabaster_oasis: {
            stone: '#DFD2B8',
            trim: '#B9A688',
            carved: '#F0E6D2',
            bronze: '#D4A24C',
            iron: '#45484F',
            ember: '#FF9E2C',
            motifBg: '#CFC0A2',
            motifInk: '#6B5C45'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_ochre;
    const emberHex = resolveHex(accentColor, pal.ember);

    const topCapH = topTrimStyle === 'crenellated' ? 0.34 : (topTrimStyle === 'cavetto_cornice' ? 0.24 : 0.14);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.54,
        dadoCapH: 0.07,
        beltH: 0.10,
        topCapH,
        bodyTopY: wallHeight - topCapH,
        pilasterX: 0.78,
        pilasterW: 0.22,
        alcoveW: 0.80,
        alcoveH: 1.14,
        alcoveCenterY: Math.min(wallHeight - topCapH - 0.78, 1.48),
        trimInsetW: 1.992,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_sandstone_main', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sandstone_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.03,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matCarved = makeMat('mat_sandstone_carved', 'stone_mineral', {
        color: pal.carved,
        roughness: 0.82,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matBronze = makeMat('mat_bronze_hardware', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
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

    const matReliefDecal = makeCanvasDecal('mat_relief_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg,
            primaryColor: pal.motifInk,
            accentColor: pal.bronze,
            transparentBg: false
        });
    }, { size: 512, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_ochre;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_sandstone_main) matByName.mat_sandstone_main.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_sandstone_carved) matByName.mat_sandstone_carved.color.set(p.carved);
        if (matByName.mat_bronze_hardware) matByName.mat_bronze_hardware.color.set(p.bronze);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_ember_core, eHex, 0.35);
            setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
        }
    });

    // Primary 2.000m flush-mating sandstone wall core (flat X ends for zero V-groove seams)
    const wallCore = markNamedPart(makeMesh(
        'wall_core',
        makeRoundedBox(L.wallW, L.bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, L.bodyTopY * 0.5, 0);
    animGroup.add(wallCore);

    // 3-Tier Dado Plinth & Chamfered Cap (strictly inset |x| <= 0.996m)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.trimInsetW, L.dadoH, L.wallD + 0.06, 0.014, 1, L.smooth),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const wallDadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimInsetW - 0.004, L.dadoCapH, L.wallD + 0.04, 0.012, 1, L.smooth)),
        matCarved
    ));
    wallDadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(wallDadoCap);

    // Upper horizontal stringcourse belt below top trim
    const beltY = L.bodyTopY - L.beltH * 0.5 - 0.04;
    const wallBelt = markNamedPart(makeMesh(
        'wall_belt_course',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimInsetW, L.beltH, L.wallD + 0.05, 0.012, 1, L.smooth)),
        matTrim
    ));
    wallBelt.position.set(0, beltY, 0);
    animGroup.add(wallBelt);

    // Twin inboard sandstone pilasters with stepped plinths & carved capitals
    const pilShaftH = L.bodyTopY - L.dadoH - 0.16;
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilShaftH, L.wallD + 0.075, 0.014, 1, L.smooth));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.05, L.dadoH + 0.08, L.wallD + 0.095, 0.014, 1, L.smooth);
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.07, 0.16, L.wallD + 0.105, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const shaft = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilShaftGeo, matTrim));
        shaft.position.set(px, L.dadoH + pilShaftH * 0.5, 0);
        const base = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matTrim);
        base.position.set(px, (L.dadoH + 0.08) * 0.5, 0);
        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matCarved);
        cap.position.set(px, L.bodyTopY - 0.08, 0);
        animGroup.add(shaft, base, cap);
    }
    pilShaftGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    // Anti-tiling seed-driven protruding ashlar stones on front (+Z) and back (-Z)
    const ashlarSpecs = [
        [-0.50, 0.86, 1, 0.24, 0.13],
        [0.48, 1.12, 1, 0.22, 0.12],
        [-0.46, 2.08, 1, 0.26, 0.14],
        [0.46, 1.92, 1, 0.24, 0.13],
        [-0.50, 0.98, -1, 0.26, 0.14],
        [0.48, 1.42, -1, 0.24, 0.13],
        [-0.48, 1.88, -1, 0.22, 0.12],
        [0.50, 2.12, -1, 0.25, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zDir, aw, ah] = ashlarSpecs[i];
        if (ay > L.bodyTopY - 0.26) continue;
        const stone = makeMesh(
            `wall_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4),
            i % 2 === 0 ? matCarved : matTrim
        );
        stone.position.set(ax, ay, zDir * (L.wallD * 0.5 + 0.006));
        stone.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(stone);
    }

    // Front (+Z) focal centerpiece: recessed alcove + hieroglyph relief + bronze sconce OR carved blind panel
    if (hasAlcoveSconce) {
        const alcoveFrame = markNamedPart(makeMesh(
            'wall_alcove_frame',
            makeRecessedPanel(L.alcoveW, L.alcoveH, 0.13, 0.085, 0.08, 0.012, { face: '+z' }),
            matTrim
        ));
        alcoveFrame.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.04);
        animGroup.add(alcoveFrame);

        const alcoveLintel = makeMesh(
            'wall_alcove_lintel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.14, 0.11, 0.14, 0.012, 1, L.smooth)),
            matCarved
        );
        alcoveLintel.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.04, L.wallD * 0.5 + 0.045);
        animGroup.add(alcoveLintel);

        const reliefTablet = markNamedPart(makeMesh(
            'wall_relief_tablet',
            makeRoundedBox(L.alcoveW - 0.22, L.alcoveH - 0.26, 0.032, 0.008, 1, 2.4),
            matCarved
        ));
        reliefTablet.position.set(0, L.alcoveCenterY + 0.04, L.wallD * 0.5 + 0.032);
        animGroup.add(reliefTablet);

        mountSurfaceDecal('wall_relief_motif_decal', reliefTablet, matReliefDecal, [L.alcoveW - 0.28, L.alcoveH - 0.34], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Sculpted bronze brazier sconce mounted at lower niche sill
        const sconceY = L.alcoveCenterY - L.alcoveH * 0.5 + 0.16;
        const sconceBack = makeMesh('sconce_backplate', makeRoundedBox(0.14, 0.20, 0.036, 0.008, 1, 2.5), matBronze);
        sconceBack.position.set(0, sconceY, L.wallD * 0.5 + 0.095);
        animGroup.add(sconceBack);

        const sconceArm = makeMesh('sconce_arm', makeRoundedBox(0.05, 0.045, 0.18, 0.008, 1, 2.5), matIron);
        sconceArm.position.set(0, sconceY - 0.02, L.wallD * 0.5 + 0.18);
        animGroup.add(sconceArm);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.035, 0.0],
            [0.055, 0.02],
            [0.095, 0.075],
            [0.105, 0.105],
            [0.088, 0.108],
            [0.068, 0.07],
            [0, 0.065]
        ], 14);
        const sconceBowl = markNamedPart(makeMesh('sconce_brazier_bowl', bowlGeo, matBronze));
        sconceBowl.position.set(0, sconceY - 0.015, L.wallD * 0.5 + 0.25);
        animGroup.add(sconceBowl);
        bowlGeo.dispose();

        const emberCrystal = markNamedPart(makeMesh(
            'sconce_ember_crystal',
            makeFaceted(new THREE.OctahedronGeometry(0.068, 0)),
            matEmber,
            false
        ));
        emberCrystal.scale.set(0.95, 1.35, 0.95);
        emberCrystal.position.set(0, sconceY + 0.115, L.wallD * 0.5 + 0.25);
        animGroup.add(emberCrystal);

        const studGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.03, 8);
        studGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const stud = makeMesh(`alcove_bronze_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBronze);
            stud.position.set(sgn * (L.alcoveW * 0.5 + 0.01), L.alcoveCenterY + L.alcoveH * 0.5 + 0.04, L.wallD * 0.5 + 0.115);
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else {
        const blindPanel = markNamedPart(makeMesh(
            'wall_blind_panel',
            makeRecessedPanel(L.alcoveW + 0.06, L.alcoveH - 0.12, 0.09, 0.09, 0.045, 0.012, { face: '+z' }),
            matTrim
        ));
        blindPanel.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.025);
        animGroup.add(blindPanel);

        const blindCap = makeMesh(
            'wall_blind_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.16, 0.09, 0.11, 0.012, 1, L.smooth)),
            matCarved
        );
        blindCap.position.set(0, L.alcoveCenterY + (L.alcoveH - 0.12) * 0.5 + 0.035, L.wallD * 0.5 + 0.03);
        animGroup.add(blindCap);

        const blindBoss = makeMesh(
            'wall_blind_boss',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.04, 0.012, 1, 2.5)),
            matBronze
        );
        blindBoss.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.04);
        blindBoss.rotation.z = Math.PI * 0.25;
        animGroup.add(blindBoss);
    }

    // Back (-Z) architectural polish: recessed blind panel, bronze structural tie plates & drainage scupper
    const backPanel = markNamedPart(makeMesh(
        'wall_back_recess',
        makeRecessedPanel(0.92, 0.96, 0.10, 0.09, 0.05, 0.012, { face: '-z' }),
        matTrim
    ));
    backPanel.position.set(0, L.alcoveCenterY, -(L.wallD * 0.5 + 0.03));
    animGroup.add(backPanel);

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.036, 0.008, 1, 2.6));
    const tieBoltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.05, 6);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`wall_tie_plate_${tag}`, tiePlateGeo, matBronze);
        plate.position.set(sgn * 0.56, L.alcoveCenterY + 0.28, -(L.wallD * 0.5 + 0.01));
        plate.rotation.z = Math.PI * 0.25;
        const bolt = makeMesh(`wall_tie_bolt_${tag}`, tieBoltGeo, matIron);
        bolt.position.set(sgn * 0.56, L.alcoveCenterY + 0.28, -(L.wallD * 0.5 + 0.02));
        animGroup.add(plate, bolt);
    }
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    const scupper = markNamedPart(makeMesh(
        'wall_drain_scupper',
        makeRoundedBox(0.14, 0.085, 0.18, 0.010, 1, 2.5),
        matCarved
    ));
    scupper.position.set(0, beltY, -(L.wallD * 0.5 + 0.06));
    animGroup.add(scupper);

    // Top Trim Styles (strictly respecting 2.000m grid lock: flush structural tie + inset proud trim)
    if (topTrimStyle === 'crenellated') {
        const parapetBaseH = 0.10;
        const parapetBase = markNamedPart(makeMesh(
            'wall_parapet_base',
            makeRoundedBox(L.wallW, parapetBaseH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        ));
        parapetBase.position.set(0, L.bodyTopY + parapetBaseH * 0.5, 0);
        animGroup.add(parapetBase);

        const merlonH = L.topCapH - parapetBaseH - 0.06;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, merlonH, L.wallD + 0.04, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.065, L.wallD + 0.075, 0.012, 1, L.smooth));
        for (const [mi, mx] of [-0.66, 0, 0.66].entries()) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.bodyTopY + parapetBaseH + merlonH * 0.5, 0);
            const cap = makeMesh(`wall_merlon_cap_${mi + 1}`, merlonCapGeo, matCarved);
            cap.position.set(mx, L.wallH - 0.0325, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'cavetto_cornice') {
        const corniceCore = markNamedPart(makeMesh(
            'wall_cornice_core',
            makeRoundedBox(L.wallW, L.topCapH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        ));
        corniceCore.position.set(0, L.bodyTopY + L.topCapH * 0.5, 0);
        animGroup.add(corniceCore);

        const cavettoPts = [
            [-L.wallD * 0.5 - 0.02, 0],
            [L.wallD * 0.5 + 0.02, 0],
            [L.wallD * 0.5 + 0.045, L.topCapH * 0.45],
            [L.wallD * 0.5 + 0.10, L.topCapH * 0.85],
            [L.wallD * 0.5 + 0.10, L.topCapH],
            [-L.wallD * 0.5 - 0.10, L.topCapH],
            [-L.wallD * 0.5 - 0.10, L.topCapH * 0.85],
            [-L.wallD * 0.5 - 0.045, L.topCapH * 0.45]
        ];
        const cavettoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cavettoPts, L.trimInsetW, 0.010, { axis: 'x', cornerRadius: 0.012 }));
        const cavettoMesh = markNamedPart(makeMesh('wall_cavetto_cornice', cavettoGeo, matCarved));
        cavettoMesh.position.set(0, L.bodyTopY, 0);
        animGroup.add(cavettoMesh);
        cavettoGeo.dispose();

        const dentilGeo = makeRoundedBox(0.11, 0.07, 0.055, 0.008, 1, 2.5);
        for (let di = 0; di < 5; di++) {
            const dx = -0.72 + di * 0.36;
            const dentilF = makeMesh(`wall_dentil_f_${di + 1}`, dentilGeo, matTrim);
            dentilF.position.set(dx, L.bodyTopY + 0.04, L.wallD * 0.5 + 0.035);
            animGroup.add(dentilF);
        }
        dentilGeo.dispose();
    } else {
        const copingBeam = markNamedPart(makeMesh(
            'wall_coping_beam',
            makeRoundedBox(L.wallW, L.topCapH * 0.65, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        ));
        copingBeam.position.set(0, L.bodyTopY + L.topCapH * 0.325, 0);
        animGroup.add(copingBeam);

        const stoneW = 0.62;
        const copingStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoneW, L.topCapH * 0.55, L.wallD + 0.07, 0.012, 1, L.smooth));
        for (const [ci, cx] of [-0.65, 0, 0.65].entries()) {
            const cStone = makeMesh(`wall_coping_stone_${ci + 1}`, copingStoneGeo, matCarved);
            cStone.position.set(cx, L.wallH - L.topCapH * 0.275, 0);
            animGroup.add(cStone);
        }
        copingStoneGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
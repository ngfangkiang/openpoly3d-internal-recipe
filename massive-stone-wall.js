// Asset: massive_stone_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m fortified stone curtain wall with battered plinth, recessed embrasure, crenellations/machicolations & iron braziers.

export const meta = {
    id: 'massive_stone_wall',
    name: 'Massive Stone Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_cover'],
    sceneTags: ['dungeon', 'fortress', 'castle', 'stone', 'wall', 'modular', 'medieval', 'battlement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'citadel_sandstone', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        wallThickness: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.80, step: 0.04 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'machicolated', 'flat_coping'] },
        hasButtresses: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortress Curtain Wall',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.4, wallThickness: 0.64, topTrimStyle: 'crenellated', hasButtresses: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Curtain',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.8, wallThickness: 0.52, topTrimStyle: 'flat_coping', hasButtresses: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Citadel Bastion',
            values: { colorway: 'citadel_sandstone', accentColor: '', wallHeight: 4.2, wallThickness: 0.80, topTrimStyle: 'machicolated', hasButtresses: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Rampart',
            values: { colorway: 'fortress_granite', accentColor: '#FF9E2C', wallHeight: 3.6, wallThickness: 0.68, topTrimStyle: 'crenellated', hasButtresses: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Machicolated Wall',
            values: { colorway: 'mossy_bastion', accentColor: '#3FB950', wallHeight: 3.2, wallThickness: 0.60, topTrimStyle: 'machicolated', hasButtresses: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'fortress_corner_bastion', 'iron_portcullis_gate', 'rampart_stone_staircase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'citadel_sandstone', 'mossy_bastion'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 4.2, 3.4);
    const wallThickness = clamp(options.wallThickness, 0.52, 0.80, 0.64);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'flat_coping'], 'crenellated');
    const hasButtresses = options.hasButtresses !== undefined ? Boolean(options.hasButtresses) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallThickness, topTrimStyle, hasButtresses, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fortress_granite: {
            stone: '#737B87',
            trim: '#545B66',
            dark: '#414752',
            wood: '#6E4A2E',
            iron: '#343A44',
            brass: '#C89B4B',
            flame: '#FF9E2C',
            heraldBg: '#3A424E',
            heraldPrimary: '#D4A24C'
        },
        citadel_sandstone: {
            stone: '#C6AC84',
            trim: '#967D5A',
            dark: '#756044',
            wood: '#7A4F2B',
            iron: '#3A3E46',
            brass: '#D6A64E',
            flame: '#FF9E2C',
            heraldBg: '#7A2E36',
            heraldPrimary: '#E8C574'
        },
        mossy_bastion: {
            stone: '#647267',
            trim: '#49564C',
            dark: '#38433B',
            wood: '#563D2A',
            iron: '#2F353C',
            brass: '#B8934A',
            flame: '#3FB950',
            heraldBg: '#2E4A3A',
            heraldPrimary: '#9ED47A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: wallThickness,
        plinthFootH: 0.24,
        dadoH: 0.62,
        beltY: wallHeight * 0.56,
        beltH: 0.13,
        corniceH: 0.22,
        parapetH: topTrimStyle === 'flat_coping' ? 0.20 : 0.62,
        bodyTopY: wallHeight - (topTrimStyle === 'flat_coping' ? 0.20 : 0.62),
        walkwayY: wallHeight - (topTrimStyle === 'flat_coping' ? 0.20 : 0.62) + 0.04,
        embW: 0.58,
        embH: Math.min(1.18, wallHeight * 0.34),
        embY: wallHeight * 0.44,
        buttressX: 0.72,
        buttressW: 0.34,
        buttressProj: 0.22
    });

    const matStone = makeMat('mat_stone_main', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_stone_dark', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.91,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.heraldPrimary,
            accentColor: pal.stone,
            transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stone_main) matByName.mat_stone_main.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.dark);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.wood);
        if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_flame) {
            matByName.mat_flame.color.set(f);
            setDayEmissive(matByName.mat_flame, f, 0.30);
            setNightEmissive(matByName.mat_flame, f, 1.65);
        }
    });

    // Primary massing: 2.000m seamless mating courses with flat X ends
    const coreH = L.bodyTopY - L.corniceH;
    const coreMesh = markNamedPart(makeMesh(
        'wall_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreMesh.position.set(0, coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const plinthFoot = markNamedPart(makeMesh(
        'wall_plinth_foot',
        makeRoundedBox(L.wallW, L.plinthFootH, L.wallD + 0.16, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkStone
    ));
    plinthFoot.position.set(0, L.plinthFootH * 0.5, 0);
    animGroup.add(plinthFoot);

    const dadoHNet = L.dadoH - L.plinthFootH;
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_course',
        makeRoundedBox(L.wallW, dadoHNet, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.plinthFootH + dadoHNet * 0.5, 0);
    animGroup.add(dadoMesh);

    const beltMesh = markNamedPart(makeMesh(
        'wall_belt_course',
        makeRoundedBox(L.wallW, L.beltH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    beltMesh.position.set(0, L.beltY, 0);
    animGroup.add(beltMesh);

    const corniceD = topTrimStyle === 'machicolated' ? L.wallD + 0.24 : L.wallD + 0.14;
    const corniceZShift = topTrimStyle === 'machicolated' ? 0.04 : 0.0;
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, corniceD, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.bodyTopY - L.corniceH * 0.5, corniceZShift);
    animGroup.add(corniceMesh);

    // Top parapet & battlement structure (all decorative blocks strictly within |x| <= 0.96m)
    if (topTrimStyle === 'flat_coping') {
        const copingW = 0.62;
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.parapetH, L.wallD + 0.10, 0.018, 1, smooth));
        for (let i = 0; i < 3; i++) {
            const cx = (i - 1) * 0.65;
            const slab = markNamedPart(makeMesh(`wall_coping_slab_${i + 1}`, copingGeo, matTrim));
            slab.position.set(cx, L.bodyTopY + L.parapetH * 0.5 - 0.01, 0);
            animGroup.add(slab);
        }
        copingGeo.dispose();
    } else {
        const breastH = L.parapetH * 0.42;
        const parapetD = 0.24;
        const parapetZ = L.wallD * 0.5 - parapetD * 0.5 + (topTrimStyle === 'machicolated' ? 0.10 : 0.03);
        const breastwall = markNamedPart(makeMesh(
            'wall_parapet_breast',
            makeRoundedBox(L.wallW, breastH, parapetD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        breastwall.position.set(0, L.bodyTopY + breastH * 0.5 - 0.01, parapetZ);
        animGroup.add(breastwall);

        const merlonH = L.parapetH - breastH;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, merlonH, parapetD + 0.02, 0.016, 1, smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.075, parapetD + 0.06, 0.014, 1, smooth));
        for (const [mi, mx] of [[1, -0.58], [2, 0.58]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, L.bodyTopY + breastH + merlonH * 0.5 - 0.02, parapetZ);
            animGroup.add(merlon);

            const mCap = makeMesh(`wall_merlon_cap_${mi}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.bodyTopY + breastH + merlonH + 0.015, parapetZ);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const embrasureSillTop = makeMesh(
            'wall_crenel_sill',
            makeRoundedBox(0.56, 0.055, parapetD + 0.04, 0.010, 1, smooth),
            matTrim
        );
        embrasureSillTop.position.set(0, L.bodyTopY + breastH + 0.01, parapetZ);
        animGroup.add(embrasureSillTop);

        if (topTrimStyle === 'machicolated') {
            const corbelPts = [[-0.08, 0.16], [0.12, 0.16], [0.12, 0.04], [0.02, -0.04], [-0.08, -0.18]];
            const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.13, 0.010, { axis: 'x', cornerRadius: 0.010 }));
            for (const [ci, cx] of [[1, -0.78], [2, -0.26], [3, 0.26], [4, 0.78]]) {
                const corbel = markNamedPart(makeMesh(`wall_corbel_${ci}`, corbelGeo, matDarkStone));
                corbel.position.set(cx, L.bodyTopY - L.corniceH - 0.13, L.wallD * 0.5 + 0.04);
                animGroup.add(corbel);
            }
            corbelGeo.dispose();
        }
    }

    // Rear parapet safety curb & timber wall-walk planks (rich top-down & back_34 detail)
    const backCurb = markNamedPart(makeMesh(
        'wall_walkway_curb_back',
        makeRoundedBox(L.wallW, 0.14, 0.12, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    backCurb.position.set(0, L.bodyTopY + 0.06, -L.wallD * 0.5 + 0.04);
    animGroup.add(backCurb);

    const plankGeo = makeRoundedBox(1.86, 0.036, 0.11, 0.006, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const pz = -L.wallD * 0.5 + 0.16 + i * 0.125;
        if (pz < L.wallD * 0.5 - 0.24) {
            const plank = makeMesh(`wall_walk_plank_${i + 1}`, plankGeo, matTimber);
            plank.position.set(0, L.bodyTopY + 0.014, pz);
            animGroup.add(plank);
        }
    }
    plankGeo.dispose();

    // Central front recessed arrow-slit embrasure (back plane strictly >= wallD/2 + 0.012m)
    const embDepth = 0.14;
    const embRecess = 0.09;
    const embZ = L.wallD * 0.5 + 0.012 + embRecess - embDepth * 0.5;
    const embFrame = markNamedPart(makeMesh(
        'wall_embrasure_frame',
        makeRecessedPanel(L.embW, L.embH, embDepth, 0.11, embRecess, 0.012),
        matTrim
    ));
    embFrame.position.set(0, L.embY, embZ);
    animGroup.add(embFrame);

    const embSill = makeMesh(
        'wall_embrasure_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.embW + 0.10, 0.09, 0.16, 0.012, 1, smooth)),
        matDarkStone
    );
    embSill.position.set(0, L.embY - L.embH * 0.5 - 0.03, L.wallD * 0.5 + 0.05);
    animGroup.add(embSill);

    const keystonePts = [[-0.11, 0.11], [0.11, 0.11], [0.075, -0.10], [-0.075, -0.10]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.16, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('wall_embrasure_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.embY + L.embH * 0.5 + 0.02, L.wallD * 0.5 + 0.05);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.013, 0.013, L.embH - 0.18, 6);
    for (const [bi, bx] of [[1, -0.11], [2, 0], [3, 0.11]]) {
        const bar = makeMesh(`wall_grate_bar_${bi}`, barGeo, matIron);
        bar.position.set(bx, L.embY, L.wallD * 0.5 + 0.055);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const grateCross = makeMesh('wall_grate_cross', makeRoundedBox(L.embW - 0.18, 0.032, 0.032, 0.005, 1, 2.6), matIron);
    grateCross.position.set(0, L.embY, L.wallD * 0.5 + 0.055);
    animGroup.add(grateCross);

    // Heraldic stone shield plaque & canvas decal above embrasure
    const plaqueY = Math.min(L.bodyTopY - L.corniceH - 0.24, L.embY + L.embH * 0.5 + 0.34);
    const plaque = markNamedPart(makeMesh(
        'wall_heraldic_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.38, 0.06, 0.012, 1, smooth)),
        matTrim
    ));
    plaque.position.set(0, plaqueY, L.wallD * 0.5 + 0.022);
    animGroup.add(plaque);
    mountSurfaceDecal('wall_heraldic_decal', plaque, matHeraldryDecal, [0.30, 0.30], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear recessed service alcove (back_34 architectural depth)
    const backAlcoveDepth = 0.14;
    const backAlcoveRecess = 0.09;
    const backAlcoveZ = -(L.wallD * 0.5 + 0.012 + backAlcoveRecess - backAlcoveDepth * 0.5);
    const backAlcove = markNamedPart(makeMesh(
        'wall_back_alcove',
        makeRecessedPanel(0.76, 1.06, backAlcoveDepth, 0.11, backAlcoveRecess, 0.012, { face: '-z' }),
        matTrim
    ));
    backAlcove.position.set(0, L.dadoH + 0.62, backAlcoveZ);
    animGroup.add(backAlcove);

    const backLintel = makeMesh(
        'wall_back_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88, 0.12, 0.14, 0.012, 1, smooth)),
        matDarkStone
    );
    backLintel.position.set(0, L.dadoH + 1.18, -L.wallD * 0.5 - 0.04);
    animGroup.add(backLintel);

    const backRingGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = makeMesh(`wall_back_ring_${tag}`, backRingGeo, matIron);
        ring.position.set(sgn * 0.62, L.dadoH + 0.72, -L.wallD * 0.5 - 0.028);
        animGroup.add(ring);
    }
    backRingGeo.dispose();

    // Forged iron structural tie-rod anchor plates (front & back)
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.032, 0.006, 1, 2.6));
    const tiePinGeo = makeRoundedBox(0.04, 0.24, 0.042, 0.005, 1, 2.6);
    const tieCoords = [
        [-0.44, L.beltY + 0.42, L.wallD * 0.5 + 0.012],
        [0.44, L.beltY + 0.42, L.wallD * 0.5 + 0.012],
        [-0.56, L.beltY + 0.34, -L.wallD * 0.5 - 0.012],
        [0.56, L.beltY + 0.34, -L.wallD * 0.5 - 0.012]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty, tz] = tieCoords[i];
        const plate = makeMesh(`wall_tie_plate_${i + 1}`, tiePlateGeo, matIron);
        plate.position.set(tx, ty, tz);
        plate.rotation.z = Math.PI * 0.25;
        const pin = makeMesh(`wall_tie_pin_${i + 1}`, tiePinGeo, matBrass);
        pin.position.set(tx, ty, tz);
        animGroup.add(plate, pin);
    }
    tiePlateGeo.dispose();
    tiePinGeo.dispose();

    // Twin battered stone buttresses + iron wall braziers (structure toggle)
    if (hasButtresses) {
        const butLowerH = L.bodyTopY * 0.58;
        const butUpperH = L.bodyTopY - L.corniceH - butLowerH - 0.10;
        const butLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, butLowerH, L.buttressProj, 0.016, { segments: 1, smoothness: smooth, taper: 0.88 }));
        const butCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.04, 0.09, L.buttressProj + 0.04, 0.012, 1, smooth));
        const butUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW - 0.06, butUpperH, L.buttressProj * 0.62, 0.014, 1, smooth));
        const bowlGeo = makeFaceted(new THREE.CylinderGeometry(0.085, 0.048, 0.11, 6));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.buttressX;

            const bLow = markNamedPart(makeMesh(`wall_buttress_low_${tag}`, butLowerGeo, matTrim));
            bLow.position.set(bx, butLowerH * 0.5, L.wallD * 0.5 + L.buttressProj * 0.5 - 0.03);
            animGroup.add(bLow);

            const bCap = makeMesh(`wall_buttress_cap_${tag}`, butCapGeo, matDarkStone);
            bCap.position.set(bx, butLowerH + 0.03, L.wallD * 0.5 + L.buttressProj * 0.5 - 0.02);
            animGroup.add(bCap);

            const bUp = makeMesh(`wall_buttress_up_${tag}`, butUpperGeo, matStone);
            bUp.position.set(bx, butLowerH + 0.06 + butUpperH * 0.5, L.wallD * 0.5 + L.buttressProj * 0.31 - 0.02);
            animGroup.add(bUp);

            const armY = Math.min(L.bodyTopY - 0.65, butLowerH + 0.42);
            const sconceArm = makeMesh(`wall_sconce_arm_${tag}`, makeRoundedBox(0.05, 0.14, 0.14, 0.008, 1, 2.6), matIron);
            sconceArm.position.set(bx, armY, L.wallD * 0.5 + L.buttressProj * 0.62 + 0.04);
            animGroup.add(sconceArm);

            const bowl = markNamedPart(makeMesh(`wall_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, armY + 0.08, L.wallD * 0.5 + L.buttressProj * 0.62 + 0.09);
            animGroup.add(bowl);

            const flame = makeMesh(`wall_brazier_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(bx, armY + 0.18, L.wallD * 0.5 + L.buttressProj * 0.62 + 0.09);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        butLowerGeo.dispose();
        butCapGeo.dispose();
        butUpperGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    // Deterministic chiseled ashlar relief blocks (strictly inboard of |x| <= 0.86m)
    const ashlarSpecs = [
        [-0.46, 0.94, 1, 0.28, 0.14],
        [0.48, 1.18, 1, 0.26, 0.13],
        [-0.36, L.beltY - 0.26, 1, 0.30, 0.14],
        [0.40, L.bodyTopY - 0.56, 1, 0.28, 0.14],
        [-0.72, 1.12, -1, 0.26, 0.14],
        [0.72, 1.56, -1, 0.28, 0.14],
        [-0.68, L.bodyTopY - 0.62, -1, 0.26, 0.13],
        [0.64, 0.92, -1, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const relief = 0.012 + rand() * 0.012;
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, relief * 2.0, 0.006, 1, smooth),
            i % 2 === 0 ? matTrim : matDarkStone
        );
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + relief * 0.45));
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // Sockets & collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.beltY, L.wallD * 0.5 + 0.035], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.walkwayY, -L.wallD * 0.10], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });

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
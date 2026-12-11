// Asset: desert_house | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Battered adobe desert dwelling with recessed mashrabiya windows, protruding cedar vigas, and configurable roof superstructure.
// Rig: static_diorama | Archetype: nature_structure | Scale: 1:1 meters

export const meta = {
    id: 'desert_house',
    name: 'Arid Desert Adobe House',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'desert', 'adobe', 'arid', 'sandstone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_terracotta', options: ['ochre_terracotta', 'sandstone_teal', 'sunset_saffron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'dome_terrace', options: ['flat_parapet', 'dome_terrace', 'windcatcher'] },
        hasAwningAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ochre Dome House',
            values: { colorway: 'ochre_terracotta', accentColor: '', footprintWidth: 4.4, roofStyle: 'dome_terrace', hasAwningAndProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Adobe Hut',
            values: { colorway: 'ochre_terracotta', accentColor: '', footprintWidth: 3.8, roofStyle: 'flat_parapet', hasAwningAndProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Windcatcher Villa',
            values: { colorway: 'sandstone_teal', accentColor: '', footprintWidth: 5.0, roofStyle: 'windcatcher', hasAwningAndProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Oasis Home',
            values: { colorway: 'sunset_saffron', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'windcatcher', hasAwningAndProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pergola Terrace House',
            values: { colorway: 'sandstone_teal', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'flat_parapet', hasAwningAndProps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_market_stall', 'desert_oasis_well', 'desert_palm_cluster', 'desert_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_terracotta', 'sandstone_teal', 'sunset_saffron'], 'ochre_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['flat_parapet', 'dome_terrace', 'windcatcher'], 'dome_terracotta' ? 'dome_terrace' : 'dome_terrace');
    const hasAwningAndProps = options.hasAwningAndProps !== undefined ? Boolean(options.hasAwningAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasAwningAndProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_terracotta: { adobe: '#E4C08E', sandstone: '#C8A476', timber: '#6E4726', cloth: '#C94B3B', terracotta: '#B85A3A', glow: '#FF9E2C' },
        sandstone_teal: { adobe: '#EAD5B0', sandstone: '#C4AF8A', timber: '#5C3D24', cloth: '#2B7D7B', terracotta: '#C66A42', glow: '#FFAE38' },
        sunset_saffron: { adobe: '#DFB07D', sandstone: '#B8895E', timber: '#59351E', cloth: '#D97B29', terracotta: '#A94732', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaperVal = clamp(roleProfile.wallTaper, 0.88, 0.92, 0.90);
    const smoothVal = clamp(roleProfile.smoothness, 2.30, 2.55, 2.42);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.2) * S,
        plinthH: 0.26 * S,
        plinthD: 4.8 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.3 * S,
        wallTaper: wallTaperVal,
        parapetH: 0.42 * S,
        parapetThick: 0.22 * S,
        doorX: -0.36 * S,
        doorW: 1.06 * S,
        doorH: 1.76 * S,
        doorD: 0.28 * S,
        rDome: 0.92 * S,
        domeH: 0.86 * S,
        rViga: 0.068 * S
    });

    const matAdobe = makeMat('mat_desert_adobe', 'primary_surface', {
        color: pal.adobe, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSandstone = makeMat('mat_desert_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_desert_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_desert_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matTerracotta = makeMat('mat_desert_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.44, metalness: 0.04
    });
    const matCactus = makeMat('mat_desert_cactus', 'organic_skin', {
        color: '#4E8C4A', roughness: 0.62, metalness: 0.02
    });
    const matBrass = makeMat('mat_desert_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_desert_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desert_adobe) matByName.mat_desert_adobe.color.set(p.adobe);
        if (matByName.mat_desert_sandstone) matByName.mat_desert_sandstone.color.set(p.sandstone);
        if (matByName.mat_desert_timber) matByName.mat_desert_timber.color.set(p.timber);
        if (matByName.mat_desert_cloth) matByName.mat_desert_cloth.color.set(p.cloth);
        if (matByName.mat_desert_terracotta) matByName.mat_desert_terracotta.color.set(p.terracotta);
        if (matByName.mat_desert_glow) {
            matByName.mat_desert_glow.color.set(g);
            setDayEmissive(matByName.mat_desert_glow, g, 0.20);
            setNightEmissive(matByName.mat_desert_glow, g, 1.50);
        }
    });

    const wallBaseY = L.plinthH - 0.03 * S;
    const wallTopY = wallBaseY + L.wallH;
    const taperAt = (y) => 1 - (1 - L.wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // 1. Plinth & Entry Step
    const plinth = markNamedPart(makeMesh('desert_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, smoothVal), matSandstone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepW = 1.44 * S, stepH = 0.09 * S, stepD = 0.62 * S;
    const stepZ = Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - stepD * 0.5 - 0.06 * S);
    const entryStep = makeMesh('desert_entry_step', makeRoundedBox(stepW, stepH, stepD, 0.025 * S, 2, 2.5), matSandstone);
    entryStep.position.set(L.doorX, L.plinthH + stepH * 0.5 - 0.015 * S, stepZ);
    animGroup.add(entryStep);

    // 2. Main Battered Adobe Body, Stone Dado & Corner Buttresses
    const wallMesh = markNamedPart(makeMesh('desert_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, smoothVal, L.wallTaper), matAdobe));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.52 * S;
    const stoneDado = makeMesh('desert_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.06 * S, 2, 2.5, 0.96), matSandstone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH * 0.82, 0.46 * S, 0.08 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`desert_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matAdobe);
            butt.position.set(sx * (L.wallW * 0.46), wallBaseY + L.wallH * 0.41, sz * (L.wallD * 0.46));
            animGroup.add(butt);
        }
    }
    buttGeo.dispose();

    // 3. Roof Terrace Deck, Stepped Parapet Walls & Protruding Cedar Vigas
    const topW = L.wallW * L.wallTaper;
    const topD = L.wallD * L.wallTaper;
    const roofDeck = markNamedPart(makeMesh('desert_roof_deck', makeRoundedBox(topW - 0.08 * S, 0.16 * S, topD - 0.08 * S, 0.04 * S, 2, 2.5), matSandstone));
    roofDeck.position.set(0, wallTopY - 0.04 * S, 0);
    animGroup.add(roofDeck);

    const parY = wallTopY + L.parapetH * 0.5 - 0.05 * S;
    const parFrontGeo = makeRoundedBox(topW + 0.04 * S, L.parapetH, L.parapetThick, 0.05 * S, 2, smoothVal);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const pf = makeMesh(`desert_parapet_${tag}`, parFrontGeo, matAdobe);
        pf.position.set(0, parY, sz * (topD * 0.5 - L.parapetThick * 0.45));
        animGroup.add(pf);
    }
    parFrontGeo.dispose();

    const parSideGeo = makeRoundedBox(L.parapetThick, L.parapetH - 0.02 * S, topD - L.parapetThick * 1.95, 0.05 * S, 2, smoothVal);
    for (const [tag, sx] of [['left', 1], ['right', -1]]) {
        const ps = makeMesh(`desert_parapet_${tag}`, parSideGeo, matAdobe);
        ps.position.set(sx * (topW * 0.5 - L.parapetThick * 0.45), parY - 0.01 * S, 0);
        animGroup.add(ps);
    }
    parSideGeo.dispose();

    const vigaY = wallTopY - 0.22 * S;
    const vigaWallZ = L.wallD * 0.5 * taperAt(vigaY);
    const vigaCount = 4;
    const vigaGeo = makeLatheProfile([[0, 0], [L.rViga, 0.01 * S], [L.rViga * 0.94, 0.52 * S], [0, 0.54 * S]], 8);
    vigaGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < vigaCount; i++) {
        const vx = -topW * 0.36 + (i / (vigaCount - 1)) * (topW * 0.72);
        const vf = makeMesh(`desert_viga_f_${i + 1}`, vigaGeo, matTimber);
        vf.position.set(vx, vigaY, vigaWallZ - 0.24 * S);
        const vb = makeMesh(`desert_viga_b_${i + 1}`, vigaGeo, matTimber);
        vb.position.set(vx, vigaY, -(vigaWallZ + 0.30 * S));
        animGroup.add(vf, vb);
    }
    vigaGeo.dispose();

    const roofRug = makeMesh('desert_rooftop_rug', makeRoundedBox(1.15 * S, 0.03 * S, 0.85 * S, 0.012 * S, 1, 2.5), matCloth);
    roofRug.position.set(topW * 0.20, wallTopY + 0.055 * S, 0.18 * S);
    roofRug.rotation.y = 0.08;
    animGroup.add(roofRug);

    // 4. Configurable Roof Superstructure (roofStyle)
    let roofSocketY = wallTopY + L.parapetH;
    let roofSocketX = 0;
    let roofSocketZ = 0;
    if (roofStyle === 'dome_terrace') {
        const domeX = -topW * 0.16, domeZ = -topD * 0.08;
        const drumH = 0.34 * S;
        const drum = markNamedPart(makeMesh('desert_dome_drum', makeRoundedBox(L.rDome * 2.08, drumH, L.rDome * 2.08, 0.16 * S, 2, 2.4, 0.94), matAdobe));
        drum.position.set(domeX, wallTopY + drumH * 0.5 - 0.02 * S, domeZ);
        animGroup.add(drum);

        const domePts = [[0, 0]];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = t * Math.PI * 0.5;
            const r = Math.cos(ang) * L.rDome * (1 + 0.05 * Math.sin(t * Math.PI));
            const y = Math.sin(ang) * L.domeH;
            domePts.push([Math.max(0.002 * S, r), y]);
        }
        domePts.push([0, L.domeH + 0.03 * S]);
        const domeMesh = markNamedPart(makeMesh('desert_adobe_dome', makeLatheProfile(domePts, 18), matTerracotta));
        domeMesh.position.set(domeX, wallTopY + drumH - 0.05 * S, domeZ);
        animGroup.add(domeMesh);

        const finialPts = [[0, 0], [0.09 * S, 0.02 * S], [0.04 * S, 0.12 * S], [0.08 * S, 0.22 * S], [0.02 * S, 0.34 * S], [0, 0.38 * S]];
        const finial = makeMesh('desert_dome_finial', makeLatheProfile(finialPts, 10), matBrass);
        finial.position.set(domeX, wallTopY + drumH + L.domeH - 0.06 * S, domeZ);
        animGroup.add(finial);

        const chimPot = makeMesh('desert_chimney_pot', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.42 * S], [0.22 * S, 0.50 * S], [0.14 * S, 0.52 * S], [0, 0.52 * S]], 10), matTerracotta);
        chimPot.position.set(topW * 0.28, wallTopY + 0.02 * S, -topD * 0.26);
        animGroup.add(chimPot);

        roofSocketX = domeX;
        roofSocketZ = domeZ;
        roofSocketY = wallTopY + drumH + L.domeH + 0.32 * S;
    } else if (roofStyle === 'windcatcher') {
        const wcX = -topW * 0.18, wcZ = -topD * 0.10;
        const wcW = 1.24 * S, wcH = 1.48 * S, wcD = 1.08 * S;
        const wcShaft = markNamedPart(makeMesh('desert_windcatcher_tower', makeRoundedBox(wcW, wcH, wcD, 0.07 * S, 2, smoothVal, 0.90), matAdobe));
        wcShaft.position.set(wcX, wallTopY + wcH * 0.5 - 0.04 * S, wcZ);
        animGroup.add(wcShaft);

        const wcCap = makeMesh('desert_windcatcher_cap', bakeConvexEdgeHighlight(makeRoundedBox(wcW * 0.98, 0.18 * S, wcD * 0.98, 0.04 * S, 2, 2.4)), matTerracotta);
        wcCap.position.set(wcX, wallTopY + wcH - 0.02 * S, wcZ);
        animGroup.add(wcCap);

        const ventGeo = makeRecessedPanel(0.76 * S, 0.62 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.015 * S);
        const ventY = wallTopY + wcH * 0.62;
        for (const [vTag, vz, ry] of [['f', wcD * 0.47, 0], ['b', -wcD * 0.47, Math.PI]]) {
            const vent = makeMesh(`desert_wc_vent_${vTag}`, ventGeo, matTimber);
            vent.position.set(wcX, ventY, wcZ + vz);
            vent.rotation.y = ry;
            animGroup.add(vent);
        }
        ventGeo.dispose();

        const wcFinial = makeMesh('desert_wc_finial', makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.03 * S, 0.14 * S], [0.07 * S, 0.24 * S], [0, 0.34 * S]], 10), matBrass);
        wcFinial.position.set(wcX, wallTopY + wcH + 0.05 * S, wcZ);
        animGroup.add(wcFinial);

        roofSocketX = wcX;
        roofSocketZ = wcZ;
        roofSocketY = wallTopY + wcH + 0.38 * S;
    } else {
        const merlonGeo = makeRoundedBox(0.34 * S, 0.24 * S, 0.34 * S, 0.05 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`desert_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matAdobe);
                m.position.set(sx * (topW * 0.5 - 0.14 * S), wallTopY + L.parapetH + 0.04 * S, sz * (topD * 0.5 - 0.14 * S));
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        const pX0 = -topW * 0.34, pX1 = topW * 0.04, pZ0 = -topD * 0.30, pZ1 = topD * 0.22;
        const pTopY = wallTopY + 1.12 * S;
        for (const [pi, px, pz] of [[1, pX0, pZ0], [2, pX1, pZ0], [3, pX0, pZ1], [4, pX1, pZ1]]) {
            makeStrutBetween(`desert_pergola_post_${pi}`, [px, wallTopY + 0.02 * S, pz], [px, pTopY, pz], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        for (let bi = 0; bi < 4; bi++) {
            const bz = pZ0 + (bi / 3) * (pZ1 - pZ0);
            makeStrutBetween(`desert_pergola_beam_${bi + 1}`, [pX0 - 0.12 * S, pTopY + 0.04 * S, bz], [pX1 + 0.12 * S, pTopY + 0.04 * S, bz], 0.045 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        roofSocketX = (pX0 + pX1) * 0.5;
        roofSocketZ = (pZ0 + pZ1) * 0.5;
        roofSocketY = pTopY + 0.10 * S;
    }

    // 5. Recessed Front Doorway, Sandstone Lintel, Brass Knocker & Civilization Motif Plaque
    const doorFrame = markNamedPart(makeMesh('desert_front_door', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.11 * S, 0.18 * S, 0.024 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(doorFrame);

    const doorLintel = makeMesh('desert_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26 * S, 0.34 * S, 0.30 * S, 0.04 * S, 2, 2.5)), matSandstone);
    doorLintel.position.set(L.doorX, wallBaseY + L.doorH + 0.14 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorLintel);

    const knocker = makeMesh('desert_door_knocker', makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.065 * S, 0.04 * S], [0, 0.05 * S]], 10), matBrass);
    knocker.rotation.x = Math.PI * 0.5;
    knocker.position.set(L.doorX + 0.24 * S, wallBaseY + L.doorH * 0.48, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(knocker);

    const plaqueMat = makeCanvasDecal('mat_desert_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.sandstone, primaryColor: pal.terracotta, accentColor: '#E6B84C' });
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('desert_lintel_plaque', doorLintel, plaqueMat, [0.84 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Recessed Mashrabiya Windows (Front-Right, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.86 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.66 * S, 0.035 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.92 * S, 0.10 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    const winMullionGeo = makeRoundedBox(0.05 * S, 0.66 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const wTaper = taperAt(winY);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.24, L.wallD * 0.5 * wTaper + 0.05 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * wTaper + 0.05 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * wTaper + 0.05 * S, 0.12 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * wTaper + 0.05 * S), -0.18 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`desert_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`desert_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`desert_win_mullion_${wi}`, winMullionGeo, matTimber);
        wm.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        const ws = makeMesh(`desert_win_sill_${wi}`, winSillGeo, matSandstone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); winMullionGeo.dispose();

    // 7. Optional Front Awning, Hanging Lantern, Wooden Roof Ladder, Terracotta Jars & Desert Cactus
    if (hasAwningAndProps) {
        const awnW = 1.66 * S;
        const awnDepth = 0.88 * S;
        const awnBackZ = L.wallD * 0.5 * taperAt(wallBaseY + 2.18 * S) - 0.02 * S;
        const awnFrontZ = Math.min(awnBackZ + awnDepth, L.plinthD * 0.5 - 0.14 * S);
        const awnMidZ = (awnBackZ + awnFrontZ) * 0.5;
        const awnCloth = markNamedPart(makeMesh('desert_cloth_awning', makeSubdividedSheet(awnW, awnFrontZ - awnBackZ + 0.08 * S, 0.045 * S, {
            segX: 8, segY: 4, pleatAmp: 0.022 * S, pleatCount: 5, centered: true
        }), matCloth));
        awnCloth.position.set(L.doorX, wallBaseY + 2.12 * S, awnMidZ);
        awnCloth.rotation.x = -Math.PI * 0.5 + 0.24;
        animGroup.add(awnCloth);

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const poleX = L.doorX + sx * (awnW * 0.44);
            makeStrutBetween(`desert_awning_pole_${side}`, [poleX, L.plinthH - 0.02 * S, awnFrontZ - 0.04 * S], [poleX, wallBaseY + 2.00 * S, awnFrontZ - 0.04 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        makeStrutBetween('desert_awning_crossbar', [L.doorX - awnW * 0.46, wallBaseY + 2.00 * S, awnFrontZ - 0.04 * S], [L.doorX + awnW * 0.46, wallBaseY + 2.00 * S, awnFrontZ - 0.04 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        // Hanging Brass Courtyard Lantern
        const lantX = L.doorX + L.doorW * 0.5 + 0.34 * S;
        const lantY = wallBaseY + 1.88 * S;
        const lantWallZ = L.wallD * 0.5 * taperAt(lantY);
        const lantZ = lantWallZ + 0.28 * S;
        makeStrutBetween('desert_lantern_bracket', [lantX, lantY + 0.22 * S, lantWallZ - 0.04 * S], [lantX, lantY + 0.22 * S, lantZ + 0.04 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('desert_lantern_chain', [lantX, lantY + 0.22 * S, lantZ], [lantX, lantY + 0.08 * S, lantZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lantCore = makeMesh('desert_lantern_glow', makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.095 * S, 0.14 * S], [0.06 * S, 0.22 * S], [0, 0.24 * S]], 8), matGlow, false);
        lantCore.position.set(lantX, lantY - 0.16 * S, lantZ);
        const lantCap = makeMesh('desert_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.05 * S, 0.10 * S], [0, 0.12 * S]], 8), matBrass);
        lantCap.position.set(lantX, lantY + 0.04 * S, lantZ);
        animGroup.add(lantCore, lantCap);

        // Wooden Rooftop Access Ladder on Right (-X) Wall
        const ladBotX = -Math.min(L.wallW * 0.5 + 0.44 * S, L.plinthW * 0.5 - 0.14 * S);
        const ladTopX = -(topW * 0.5 + 0.04 * S);
        const ladBotY = L.plinthH - 0.02 * S;
        const ladTopY = wallTopY + L.parapetH + 0.14 * S;
        const ladCenterZ = 0.62 * S;
        for (const [rTag, dz] of [['f', 0.20 * S], ['b', -0.20 * S]]) {
            makeStrutBetween(`desert_ladder_rail_${rTag}`, [ladBotX, ladBotY, ladCenterZ + dz], [ladTopX, ladTopY, ladCenterZ + dz], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 1; r <= 6; r++) {
            const t = r / 7;
            const rx = ladBotX + (ladTopX - ladBotX) * t;
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            makeStrutBetween(`desert_ladder_rung_${r}`, [rx, ry, ladCenterZ - 0.20 * S], [rx, ry, ladCenterZ + 0.20 * S], 0.022 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        // Terracotta Water Amphorae on Front-Right Plinth
        const jarPts = [[0, 0], [0.14 * S, 0], [0.22 * S, 0.18 * S], [0.21 * S, 0.36 * S], [0.10 * S, 0.50 * S], [0.13 * S, 0.58 * S], [0.09 * S, 0.60 * S], [0, 0.60 * S]];
        const jarGeo = makeLatheProfile(jarPts, 12);
        const jarX1 = Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.30 * S);
        const jarZ1 = Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.30 * S);
        const jar1 = markNamedPart(makeMesh('desert_amphora_large', jarGeo, matTerracotta));
        jar1.position.set(jarX1, L.plinthH - 0.015 * S, jarZ1);
        const jar2 = makeMesh('desert_amphora_small', jarGeo, matTerracotta);
        jar2.scale.set(0.76, 0.72, 0.76);
        jar2.position.set(jarX1 - 0.38 * S, L.plinthH - 0.015 * S, jarZ1 + 0.10 * S);
        animGroup.add(jar1, jar2);
        jarGeo.dispose();

        // Potted Stylized Desert Cactus on Front-Left Plinth
        const cacX = -Math.min(L.wallW * 0.42, L.plinthW * 0.5 - 0.34 * S);
        const cacZ = Math.min(L.wallD * 0.5 + 0.32 * S, L.plinthD * 0.5 - 0.34 * S);
        const pot = makeMesh('desert_cactus_pot', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.24 * S, 0.28 * S], [0.26 * S, 0.34 * S], [0, 0.34 * S]], 12), matTerracotta);
        pot.position.set(cacX, L.plinthH - 0.015 * S, cacZ);
        animGroup.add(pot);

        const cacBaseY = L.plinthH + 0.28 * S;
        const cacStem = markNamedPart(makeMesh('desert_cactus_stem', makeTaperedTube([
            [cacX, cacBaseY, cacZ], [cacX, cacBaseY + 0.45 * S, cacZ], [cacX, cacBaseY + 0.88 * S, cacZ]
        ], [0.12 * S, 0.13 * S, 0.10 * S], 8, 10, { capEnds: true }), matCactus));
        const cacArmL = makeMesh('desert_cactus_arm_l', makeTaperedTube([
            [cacX + 0.04 * S, cacBaseY + 0.36 * S, cacZ], [cacX + 0.24 * S, cacBaseY + 0.42 * S, cacZ], [cacX + 0.25 * S, cacBaseY + 0.72 * S, cacZ]
        ], [0.075 * S, 0.072 * S, 0.062 * S], 8, 8, { capEnds: true }), matCactus);
        const cacArmR = makeMesh('desert_cactus_arm_r', makeTaperedTube([
            [cacX - 0.04 * S, cacBaseY + 0.48 * S, cacZ], [cacX - 0.22 * S, cacBaseY + 0.54 * S, cacZ], [cacX - 0.23 * S, cacBaseY + 0.78 * S, cacZ]
        ], [0.068 * S, 0.065 * S, 0.056 * S], 8, 8, { capEnds: true }), matCactus);
        const cacFlower = makeMesh('desert_cactus_blossom', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.14 }), matCloth);
        cacFlower.position.set(cacX, cacBaseY + 0.90 * S, cacZ);
        animGroup.add(cacStem, cacArmL, cacArmR, cacFlower);
    }

    // 8. Standard Architectural Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [roofSocketX, roofSocketY, roofSocketZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.24, wallBaseY + 2.18 * S, L.wallD * 0.5 * taperAt(wallBaseY + 2.18 * S) + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_desert_house_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
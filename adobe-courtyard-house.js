// Asset: adobe_courtyard_house | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Courtyard villa diorama with tapered adobe walls, cedar viga beams, central fountain, optional upper loft & shade pergola.

export const meta = {
    id: 'adobe_courtyard_house',
    name: 'Adobe Courtyard House',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'adobe', 'courtyard', 'desert', 'pueblo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_sun', options: ['terracotta_sun', 'sandstone_ochre', 'desert_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        courtyardWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasUpperLoft: { type: 'boolean', group: 'structure', default: true },
        hasCourtyardPergola: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Sun Villa',
            values: { colorway: 'terracotta_sun', accentColor: '', courtyardWidth: 4.8, hasUpperLoft: true, hasCourtyardPergola: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Casita',
            values: { colorway: 'sandstone_ochre', accentColor: '', courtyardWidth: 4.2, hasUpperLoft: false, hasCourtyardPergola: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Oasis Hacienda',
            values: { colorway: 'desert_indigo', accentColor: '', courtyardWidth: 5.4, hasUpperLoft: true, hasCourtyardPergola: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Courtyard',
            values: { colorway: 'terracotta_sun', accentColor: '#FF9E2C', courtyardWidth: 4.8, hasUpperLoft: true, hasCourtyardPergola: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shaded Single-Story Patio',
            values: { colorway: 'sandstone_ochre', accentColor: '#2CC5D2', courtyardWidth: 5.1, hasUpperLoft: false, hasCourtyardPergola: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_market_stall', 'sandstone_well_oasis', 'adobe_watchtower', 'terracotta_pottery_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_sun', 'sandstone_ochre', 'desert_indigo'], 'terracotta_sun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const courtyardWidth = clamp(options.courtyardWidth, 4.2, 5.4, 4.8);
    const hasUpperLoft = options.hasUpperLoft !== undefined ? Boolean(options.hasUpperLoft) : true;
    const hasCourtyardPergola = options.hasCourtyardPergola !== undefined ? Boolean(options.hasCourtyardPergola) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, courtyardWidth, hasUpperLoft, hasCourtyardPergola, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_sun: {
            plaster: '#E6B98A', sandstone: '#C99B6D', cedar: '#6E4627',
            terracotta: '#C45B3B', awning: '#D64E3B', water: '#39B6C4', glow: '#FF9E2C'
        },
        sandstone_ochre: {
            plaster: '#EFE0BE', sandstone: '#C8B088', cedar: '#7A512D',
            terracotta: '#B8643B', awning: '#E09A34', water: '#42C2B8', glow: '#FFB845'
        },
        desert_indigo: {
            plaster: '#E8D5BA', sandstone: '#B79C7C', cedar: '#593A22',
            terracotta: '#B5533E', awning: '#2F6296', water: '#38B8D6', glow: '#FFAA3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_sun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (courtyardWidth + 0.90) * S;
    const plinthH = 0.26 * S;
    const plinthD = 5.40 * S;
    const baseY = plinthH - 0.02 * S;
    const mainW = courtyardWidth * S;
    const mainH = 2.45 * S;
    const mainD = 2.15 * S;
    const mainZ = -plinthD * 0.5 + 0.36 * S + mainD * 0.5;
    const mainFrontZ = mainZ + mainD * 0.5;
    const mainRoofY = baseY + mainH;
    const frontWallZ = plinthD * 0.5 - 0.48 * S;
    const courtWallH = 1.48 * S;
    const courtWallT = 0.28 * S;
    const gateHalfW = 0.68 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD, baseY,
        mainW, mainH, mainD, mainZ, mainFrontZ, mainRoofY,
        wallTaper: Math.max(0.88, Math.min(0.93, roleProfile.wallTaper || 0.92)),
        parapetH: 0.34 * S, parapetT: 0.20 * S,
        loftW: mainW * 0.44, loftH: 1.65 * S, loftD: mainD * 0.78,
        loftX: mainW * 0.20, loftZ: mainZ - 0.04 * S,
        frontWallZ, courtWallH, courtWallT, gateHalfW,
        courtMidZ: (mainFrontZ + frontWallZ) * 0.5,
        patioTopY: plinthH + 0.04 * S,
        rViga: 0.075 * S, rFountain: 0.58 * S, rPot: 0.19 * S, rCactus: 0.16 * S, rLantern: 0.12 * S
    });

    const matPlaster = makeMat('mat_adobe_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matSandstone = makeMat('mat_adobe_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matCedar = makeMat('mat_adobe_cedar', 'wood_natural', {
        color: pal.cedar, roughness: 0.74, metalness: 0.02
    });
    const matTerracotta = makeMat('mat_adobe_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.62, metalness: 0.03
    });
    const matAwning = makeMat('mat_adobe_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCactus = makeMat('mat_adobe_cactus', 'primary_surface', {
        color: '#4E8F46', roughness: 0.70, metalness: 0.02
    });
    const matIron = makeMat('mat_adobe_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_adobe_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_adobe_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_sun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_adobe_plaster) matByName.mat_adobe_plaster.color.set(p.plaster);
        if (matByName.mat_adobe_sandstone) matByName.mat_adobe_sandstone.color.set(p.sandstone);
        if (matByName.mat_adobe_cedar) matByName.mat_adobe_cedar.color.set(p.cedar);
        if (matByName.mat_adobe_terracotta) matByName.mat_adobe_terracotta.color.set(p.terracotta);
        if (matByName.mat_adobe_awning) matByName.mat_adobe_awning.color.set(p.awning);
        if (matByName.mat_adobe_water) matByName.mat_adobe_water.color.set(p.water);
        if (matByName.mat_adobe_window_glow) {
            matByName.mat_adobe_window_glow.color.set(g);
            setDayEmissive(matByName.mat_adobe_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_adobe_window_glow, g, 1.50);
        }
    });

    // 1. Plinth & Courtyard Patio Floor
    const plinth = markNamedPart(makeMesh('courtyard_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matSandstone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const patioW = L.mainW - L.courtWallT * 2 - 0.16 * S;
    const patioD = (L.frontWallZ - L.mainFrontZ) - 0.20 * S;
    const patioFloor = makeMesh('courtyard_patio_floor', makeRoundedBox(patioW, 0.06 * S, patioD, 0.02 * S, 2, 2.5), matTerracotta);
    patioFloor.position.set(0, L.patioTopY - 0.03 * S, L.courtMidZ);
    animGroup.add(patioFloor);

    // 2. Main Tapered Adobe Residence Block & Stone Dado
    const mainBlock = markNamedPart(makeMesh('adobe_main_block', makeRoundedBox(L.mainW, L.mainH, L.mainD, 0.11 * S, 2, 2.45, L.wallTaper), matPlaster));
    mainBlock.position.set(0, L.baseY + L.mainH * 0.5, L.mainZ);
    animGroup.add(mainBlock);

    const mainDado = makeMesh('adobe_main_dado', makeRoundedBox(L.mainW + 0.10 * S, 0.34 * S, L.mainD + 0.10 * S, 0.06 * S, 2, 2.5), matSandstone);
    mainDado.position.set(0, L.baseY + 0.17 * S, L.mainZ);
    animGroup.add(mainDado);

    // Rear corner buttresses (for back_34 silhouette richness)
    const buttressGeo = makeRoundedBox(0.36 * S, 1.32 * S, 0.36 * S, 0.07 * S, 2, 2.4, 0.78);
    for (const sgn of [-1, 1]) {
        const b = makeMesh(`adobe_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matPlaster);
        b.position.set(sgn * (L.mainW * 0.46), L.baseY + 0.66 * S, L.mainZ - L.mainD * 0.48);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // Main Roof Parapets (4 non-overlapping walls)
    const topMainW = L.mainW * L.wallTaper;
    const topMainD = L.mainD * L.wallTaper;
    const pY = L.mainRoofY + L.parapetH * 0.5 - 0.04 * S;
    const pFbGeo = makeRoundedBox(topMainW - 0.06 * S, L.parapetH, L.parapetT, 0.05 * S, 2, 2.45);
    const pBack = makeMesh('parapet_main_back', pFbGeo, matPlaster);
    pBack.position.set(0, pY, L.mainZ - topMainD * 0.5 + L.parapetT * 0.5 + 0.03 * S);
    const pFront = makeMesh('parapet_main_front', pFbGeo, matPlaster);
    pFront.position.set(0, pY, L.mainZ + topMainD * 0.5 - L.parapetT * 0.5 - 0.03 * S);
    pFbGeo.dispose();

    const pSideSpan = Math.max(0.4 * S, topMainD - L.parapetT * 2 - 0.10 * S);
    const pSideGeo = makeRoundedBox(L.parapetT, L.parapetH, pSideSpan, 0.05 * S, 2, 2.45);
    const pLeft = makeMesh('parapet_main_l', pSideGeo, matPlaster);
    pLeft.position.set(topMainW * 0.5 - L.parapetT * 0.5 - 0.03 * S, pY, L.mainZ);
    const pRight = makeMesh('parapet_main_r', pSideGeo, matPlaster);
    pRight.position.set(-(topMainW * 0.5 - L.parapetT * 0.5 - 0.03 * S), pY, L.mainZ);
    pSideGeo.dispose();
    animGroup.add(pBack, pFront, pLeft, pRight);

    // Roof Terrace Decorative Mud Slab (top_down polish)
    const roofDeck = makeMesh('adobe_roof_deck', makeRoundedBox(topMainW - L.parapetT * 2 - 0.12 * S, 0.05 * S, pSideSpan - 0.06 * S, 0.02 * S, 1, 2.5), matSandstone);
    roofDeck.position.set(0, L.mainRoofY + 0.015 * S, L.mainZ);
    animGroup.add(roofDeck);

    // Projecting Cedar Viga Roof Beams (Front & Rear)
    const vigaY = L.mainRoofY - 0.24 * S;
    const vigaSpanZ = topMainD + 0.52 * S;
    const vigaCount = 4;
    for (let i = 0; i < vigaCount; i++) {
        const vx = -topMainW * 0.36 + (i / (vigaCount - 1)) * topMainW * 0.72;
        makeStrutBetween(
            `viga_main_${i + 1}`,
            [vx, vigaY, L.mainZ - vigaSpanZ * 0.5],
            [vx, vigaY, L.mainZ + vigaSpanZ * 0.5],
            L.rViga, matCedar, { parent: animGroup, embed: 0, radialSeg: 8 }
        );
    }

    // Rear Roof Drainage Canales (wooden spouts)
    for (const sgn of [-1, 1]) {
        const cx = sgn * (topMainW * 0.24);
        const canale = makeMesh(`roof_canale_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.52 * S, 0.02 * S, 1, 2.5)), matCedar);
        canale.position.set(cx, L.mainRoofY + 0.06 * S, L.mainZ - topMainD * 0.5 - 0.14 * S);
        animGroup.add(canale);
    }

    // 3. Main Residence Front Doorway & Recessed Windows
    const doorW = 1.02 * S, doorH = 1.66 * S;
    const doorX = -0.32 * S;
    const doorY = L.baseY + doorH * 0.5;
    const taperAtDoor = 1 - (1 - L.wallTaper) * ((doorY - L.baseY) / L.mainH);
    const mainFrontAtDoor = L.mainZ + L.mainD * 0.5 * taperAtDoor;

    const doorFrame = markNamedPart(makeMesh('main_door_frame', makeRecessedPanel(doorW, doorH, 0.26 * S, 0.11 * S, 0.18 * S, 0.025 * S), matCedar));
    doorFrame.position.set(doorX, doorY, mainFrontAtDoor + 0.06 * S);
    const doorLintel = makeMesh('main_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.36 * S, 0.16 * S, 0.32 * S, 0.03 * S, 1, 2.5)), matCedar);
    doorLintel.position.set(doorX, L.baseY + doorH + 0.06 * S, mainFrontAtDoor + 0.05 * S);
    const doorHandle = makeMesh('main_door_ring', makeRoundedBox(0.08 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
    doorHandle.position.set(doorX + 0.24 * S, doorY - 0.08 * S, mainFrontAtDoor + 0.05 * S);
    animGroup.add(doorFrame, doorLintel, doorHandle);

    const winY = L.baseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.baseY) / L.mainH);
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.54 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winLintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.13 * S, 0.26 * S, 0.025 * S, 1, 2.5));
    const winPlacements = [
        [1, L.mainW * 0.26, L.mainZ + L.mainD * 0.5 * taperAtWin + 0.04 * S, 0],
        [2, -L.mainW * 0.18, L.mainZ - L.mainD * 0.5 * taperAtWin - 0.04 * S, Math.PI],
        [3, L.mainW * 0.5 * taperAtWin + 0.04 * S, L.mainZ, Math.PI * 0.5],
        [4, -(L.mainW * 0.5 * taperAtWin + 0.04 * S), L.mainZ, -Math.PI * 0.5]
    ];
    for (const [wi, wx, wz, ry] of winPlacements) {
        const wf = makeMesh(`adobe_win_frame_${wi}`, winFrameGeo, matCedar);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`adobe_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.03 * S, winY, wz + Math.cos(ry) * 0.03 * S);
        wg.rotation.y = ry;
        const wl = makeMesh(`adobe_win_lintel_${wi}`, winLintelGeo, matCedar);
        wl.position.set(wx, winY + 0.44 * S, wz);
        wl.rotation.y = ry;
        animGroup.add(wf, wg, wl);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winLintelGeo.dispose();

    // 4. Courtyard Perimeter Walls & Front Gateway Arch
    const sideWallLen = (L.frontWallZ - L.mainFrontZ) + 0.08 * S;
    const sideWallMidZ = (L.mainFrontZ - 0.08 * S + L.frontWallZ - L.courtWallT * 0.5) * 0.5;
    const sideWallGeo = makeRoundedBox(L.courtWallT, L.courtWallH, sideWallLen, 0.06 * S, 2, 2.45, 0.94);
    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`courtyard_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matPlaster);
        sw.position.set(sgn * (L.mainW * 0.5 - L.courtWallT * 0.5 - 0.04 * S), L.baseY + L.courtWallH * 0.5, sideWallMidZ);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const frontSegW = Math.max(0.45 * S, (L.mainW * 0.5 - 0.04 * S) - L.gateHalfW - 0.16 * S);
    const frontSegGeo = makeRoundedBox(frontSegW, L.courtWallH, L.courtWallT, 0.06 * S, 2, 2.45, 0.94);
    const pierH = L.courtWallH + 0.42 * S;
    const pierGeo = makeRoundedBox(0.36 * S, pierH, L.courtWallT + 0.10 * S, 0.06 * S, 2, 2.45, 0.92);
    for (const sgn of [-1, 1]) {
        const fw = makeMesh(`courtyard_front_${sgn > 0 ? 'l' : 'r'}`, frontSegGeo, matPlaster);
        fw.position.set(sgn * (L.gateHalfW + 0.16 * S + frontSegW * 0.5), L.baseY + L.courtWallH * 0.5, L.frontWallZ);
        const pier = makeMesh(`courtyard_gate_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matPlaster);
        pier.position.set(sgn * (L.gateHalfW + 0.14 * S), L.baseY + pierH * 0.5, L.frontWallZ);
        animGroup.add(fw, pier);
    }
    frontSegGeo.dispose();
    pierGeo.dispose();

    const gateLintel = markNamedPart(makeMesh('courtyard_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.gateHalfW * 2 + 0.72 * S, 0.36 * S, L.courtWallT + 0.14 * S, 0.05 * S, 2, 2.5)), matCedar));
    gateLintel.position.set(0, L.baseY + pierH + 0.14 * S, L.frontWallZ);
    const gateCap = makeMesh('courtyard_gate_cap', makeRoundedBox(L.gateHalfW * 2 + 0.86 * S, 0.14 * S, L.courtWallT + 0.22 * S, 0.04 * S, 2, 2.45), matTerracotta);
    gateCap.position.set(0, L.baseY + pierH + 0.38 * S, L.frontWallZ);
    const entryStep = makeMesh('courtyard_entry_step', makeRoundedBox(L.gateHalfW * 2 + 0.16 * S, 0.10 * S, 0.34 * S, 0.03 * S, 2, 2.5), matSandstone);
    entryStep.position.set(0, L.plinthH + 0.03 * S, Math.min(L.plinthD * 0.5 - 0.22 * S, L.frontWallZ + 0.26 * S));
    animGroup.add(gateLintel, gateCap, entryStep);

    // 512px Civilization Motif Plaque on Gate Lintel
    const motifMat = makeCanvasDecal('mat_adobe_sunburst_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.terracotta, primaryColor: '#F4D078', accentColor: pal.cedar
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('gate_sunburst_plaque', gateLintel, motifMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Central Courtyard Fountain (Watertight Lathe Profiles)
    const fBaseGeo = makeLatheProfile([
        [0, 0], [L.rFountain, 0], [L.rFountain * 0.96, 0.16 * S], [L.rFountain * 0.84, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const fBase = markNamedPart(makeMesh('courtyard_fountain_base', fBaseGeo, matSandstone));
    fBase.position.set(0, L.patioTopY - 0.01 * S, L.courtMidZ);

    const fRimGeo = makeLatheProfile([
        [0, 0.16 * S], [L.rFountain * 0.94, 0.16 * S], [L.rFountain * 0.98, 0.34 * S],
        [L.rFountain * 0.86, 0.36 * S], [L.rFountain * 0.78, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const fRim = makeMesh('courtyard_fountain_rim', fRimGeo, matTerracotta);
    fRim.position.set(0, L.patioTopY - 0.01 * S, L.courtMidZ);

    const fWaterGeo = makeLatheProfile([
        [0, 0.26 * S], [L.rFountain * 0.77, 0.26 * S], [L.rFountain * 0.77, 0.31 * S], [0, 0.31 * S]
    ], 14);
    const fWater = makeMesh('courtyard_fountain_water', fWaterGeo, matWater, false);
    fWater.position.set(0, L.patioTopY - 0.01 * S, L.courtMidZ);

    const fSpoutGeo = makeLatheProfile([
        [0, 0.22 * S], [0.16 * S, 0.22 * S], [0.11 * S, 0.48 * S],
        [0.18 * S, 0.56 * S], [0.09 * S, 0.64 * S], [0, 0.68 * S]
    ], 12);
    const fSpout = makeMesh('courtyard_fountain_spout', fSpoutGeo, matTerracotta);
    fSpout.position.set(0, L.patioTopY - 0.01 * S, L.courtMidZ);
    animGroup.add(fBase, fRim, fWater, fSpout);

    // 6. Courtyard Terracotta Amphorae & Potted Cactus
    const potGeo = makeLatheProfile([
        [0, 0], [L.rPot * 0.62, 0], [L.rPot, 0.22 * S], [L.rPot * 0.82, 0.42 * S],
        [L.rPot * 0.48, 0.52 * S], [L.rPot * 0.60, 0.58 * S], [0, 0.58 * S]
    ], 12);
    const pot1 = makeMesh('courtyard_amphora_1', potGeo, matTerracotta);
    pot1.position.set(L.mainW * 0.34, L.patioTopY - 0.01 * S, L.mainFrontZ + 0.34 * S);
    const pot2 = makeMesh('courtyard_amphora_2', potGeo, matTerracotta);
    pot2.position.set(L.mainW * 0.26, L.patioTopY - 0.01 * S, L.mainFrontZ + 0.54 * S);
    pot2.scale.set(0.78, 0.76, 0.78);
    potGeo.dispose();
    animGroup.add(pot1, pot2);

    const cactusX = L.mainW * 0.34;
    const cactusZ = L.frontWallZ - 0.44 * S;
    const planterGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.28 * S, 0.30 * S], [0.24 * S, 0.32 * S], [0, 0.32 * S]
    ], 12);
    const planter = makeMesh('courtyard_cactus_pot', planterGeo, matTerracotta);
    planter.position.set(cactusX, L.patioTopY - 0.01 * S, cactusZ);
    const cMain = makeMesh('courtyard_cactus_main', makeSmoothBlob(L.rCactus, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 2.35, scaleZ: 0.92 }), matCactus);
    cMain.position.set(cactusX, L.patioTopY + 0.52 * S, cactusZ);
    const cArmL = makeMesh('courtyard_cactus_arm_l', makeSmoothBlob(L.rCactus * 0.68, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 }), matCactus);
    cArmL.position.set(cactusX + 0.16 * S, L.patioTopY + 0.62 * S, cactusZ);
    cArmL.rotation.z = -0.45;
    const cArmR = makeMesh('courtyard_cactus_arm_r', makeSmoothBlob(L.rCactus * 0.62, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.40, scaleZ: 0.85 }), matCactus);
    cArmR.position.set(cactusX - 0.15 * S, L.patioTopY + 0.50 * S, cactusZ + 0.04 * S);
    cArmR.rotation.z = 0.48;
    animGroup.add(planter, cMain, cArmL, cArmR);

    // 7. Structural Knob A: Asymmetric Upper Story Adobe Loft + Pueblo Ladder
    let upperRoofTopY = L.mainRoofY + L.parapetH;
    let upperLoftMesh = null;
    if (hasUpperLoft) {
        const loftBaseY = L.mainRoofY - 0.04 * S;
        const loftTopY = loftBaseY + L.loftH;
        upperLoftMesh = markNamedPart(makeMesh('adobe_upper_loft', makeRoundedBox(L.loftW, L.loftH, L.loftD, 0.09 * S, 2, 2.45, 0.91), matPlaster));
        upperLoftMesh.position.set(L.loftX, loftBaseY + L.loftH * 0.5, L.loftZ);
        animGroup.add(upperLoftMesh);

        const topLoftW = L.loftW * 0.91;
        const topLoftD = L.loftD * 0.91;
        const lpH = 0.28 * S, lpT = 0.16 * S;
        const lpY = loftTopY + lpH * 0.5 - 0.03 * S;
        upperRoofTopY = loftTopY + lpH;

        const lpFbGeo = makeRoundedBox(topLoftW - 0.04 * S, lpH, lpT, 0.04 * S, 2, 2.45);
        const lpBack = makeMesh('parapet_loft_back', lpFbGeo, matPlaster);
        lpBack.position.set(L.loftX, lpY, L.loftZ - topLoftD * 0.5 + lpT * 0.5 + 0.02 * S);
        const lpFront = makeMesh('parapet_loft_front', lpFbGeo, matPlaster);
        lpFront.position.set(L.loftX, lpY, L.loftZ + topLoftD * 0.5 - lpT * 0.5 - 0.02 * S);
        lpFbGeo.dispose();

        const lpSideSpan = Math.max(0.3 * S, topLoftD - lpT * 2 - 0.08 * S);
        const lpSideGeo = makeRoundedBox(lpT, lpH, lpSideSpan, 0.04 * S, 2, 2.45);
        const lpL = makeMesh('parapet_loft_l', lpSideGeo, matPlaster);
        lpL.position.set(L.loftX + topLoftW * 0.5 - lpT * 0.5 - 0.02 * S, lpY, L.loftZ);
        const lpR = makeMesh('parapet_loft_r', lpSideGeo, matPlaster);
        lpR.position.set(L.loftX - topLoftW * 0.5 + lpT * 0.5 + 0.02 * S, lpY, L.loftZ);
        lpSideGeo.dispose();
        animGroup.add(lpBack, lpFront, lpL, lpR);

        // Upper Loft Viga Beams
        for (let vi = 0; vi < 3; vi++) {
            const lvx = L.loftX - topLoftW * 0.30 + (vi / 2) * topLoftW * 0.60;
            makeStrutBetween(
                `viga_loft_${vi + 1}`,
                [lvx, loftTopY - 0.20 * S, L.loftZ - topLoftD * 0.5 - 0.22 * S],
                [lvx, loftTopY - 0.20 * S, L.loftZ + topLoftD * 0.5 + 0.22 * S],
                L.rViga * 0.84, matCedar, { parent: animGroup, embed: 0, radialSeg: 8 }
            );
        }

        // Upper Loft Recessed Front Window
        const lwY = loftBaseY + L.loftH * 0.54;
        const lwTaper = 1 - 0.09 * ((lwY - loftBaseY) / L.loftH);
        const lwZ = L.loftZ + L.loftD * 0.5 * lwTaper + 0.03 * S;
        const lwFrame = makeMesh('loft_win_frame', makeRecessedPanel(0.62 * S, 0.64 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S), matCedar);
        lwFrame.position.set(L.loftX, lwY, lwZ);
        const lwGlass = makeMesh('loft_win_glass', makeRoundedBox(0.42 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        lwGlass.position.set(L.loftX, lwY, lwZ + 0.02 * S);
        const lwLintel = makeMesh('loft_win_lintel', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.11 * S, 0.24 * S, 0.02 * S, 1, 2.5)), matCedar);
        lwLintel.position.set(L.loftX, lwY + 0.36 * S, lwZ);
        animGroup.add(lwFrame, lwGlass, lwLintel);

        // Pueblo Wooden Ladder leaning from Main Roof Terrace up to Upper Loft Roof
        const ladBotX = L.loftX - L.loftW * 0.5 - 0.42 * S;
        const ladTopX = L.loftX - topLoftW * 0.5 - 0.02 * S;
        const ladBotY = L.mainRoofY;
        const ladTopY = loftTopY + lpH + 0.38 * S;
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(
                `pueblo_ladder_rail_${dz > 0 ? 'f' : 'b'}`,
                [ladBotX, ladBotY, L.loftZ + dz],
                [ladTopX, ladTopY, L.loftZ + dz],
                0.034 * S, matCedar, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
        for (let ri = 0; ri < 6; ri++) {
            const t = (ri + 0.7) / 6.8;
            const rx = ladBotX + (ladTopX - ladBotX) * t;
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            makeStrutBetween(
                `pueblo_ladder_rung_${ri + 1}`,
                [rx, ry, L.loftZ - 0.18 * S],
                [rx, ry, L.loftZ + 0.18 * S],
                0.024 * S, matCedar, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }

    // 8. Structural Knob B: Asymmetric Shaded Courtyard Pergola + Hanging Lantern
    if (hasCourtyardPergola) {
        const wallInnerX = -(L.mainW * 0.5 - L.courtWallT - 0.04 * S);
        const postX = wallInnerX + 1.04 * S;
        const pTopY = L.baseY + L.courtWallH + 0.18 * S;
        const pZ1 = L.mainFrontZ + 0.42 * S;
        const pZ2 = L.frontWallZ - 0.46 * S;

        for (const [pi, pz] of [[1, pZ1], [2, pZ2]]) {
            makeStrutBetween(
                `pergola_post_${pi}`,
                [postX, L.patioTopY - 0.02 * S, pz],
                [postX, pTopY, pz],
                0.062 * S, matCedar, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
        makeStrutBetween(
            'pergola_header_beam',
            [postX, pTopY - 0.04 * S, pZ1 - 0.12 * S],
            [postX, pTopY - 0.04 * S, pZ2 + 0.12 * S],
            0.056 * S, matCedar, { parent: animGroup, embed: 0, radialSeg: 8 }
        );
        for (let ri = 0; ri < 3; ri++) {
            const rz = pZ1 + (ri / 2) * (pZ2 - pZ1);
            makeStrutBetween(
                `pergola_rafter_${ri + 1}`,
                [wallInnerX - 0.06 * S, L.baseY + L.courtWallH - 0.04 * S, rz],
                [postX + 0.10 * S, pTopY + 0.02 * S, rz],
                0.044 * S, matCedar, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }

        const awningW = (postX - wallInnerX) + 0.24 * S;
        const awningD = (pZ2 - pZ1) + 0.24 * S;
        const awningGeo = makeSubdividedSheet(awningW, awningD, 0.04 * S, {
            segX: 8, segY: 8, pleatAmp: 0.03 * S, pleatCount: 4, curveZ: 0.04 * S, centered: true
        });
        const awning = markNamedPart(makeMesh('courtyard_pergola_awning', awningGeo, matAwning));
        awning.position.set((wallInnerX + postX) * 0.5 + 0.02 * S, pTopY + 0.06 * S, (pZ1 + pZ2) * 0.5);
        awning.rotation.set(Math.PI * 0.5, 0, 0);
        awning.rotateY(-0.14);
        animGroup.add(awning);

        // Hanging Wrought-Iron Courtyard Lantern on Front Pergola Post
        const lantX = postX + 0.28 * S;
        const lantY = pTopY - 0.36 * S;
        makeStrutBetween('lantern_arm', [postX, pTopY - 0.12 * S, pZ2], [lantX + 0.04 * S, pTopY - 0.12 * S, pZ2], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween('lantern_chain', [lantX, pTopY - 0.12 * S, pZ2], [lantX, lantY + L.rLantern * 1.1, pZ2], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        const lantCap = makeMesh('courtyard_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.55, 0.11 * S], [0, 0.14 * S]
        ], 8), matIron);
        lantCap.position.set(lantX, lantY + L.rLantern * 0.72, pZ2);
        const lantCore = makeMesh('courtyard_lantern_core', makeRoundedBox(L.rLantern * 1.35, L.rLantern * 1.75, L.rLantern * 1.35, 0.025 * S, 1, 2.5), matGlow, false);
        lantCore.position.set(lantX, lantY, pZ2);
        const lantBase = makeMesh('courtyard_lantern_base', makeRoundedBox(L.rLantern * 1.55, 0.05 * S, L.rLantern * 1.55, 0.015 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, lantY - L.rLantern * 0.92, pZ2);
        animGroup.add(lantCap, lantCore, lantBase);

        // Shaded Terracotta Storage Jar under Pergola
        const bigJarGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.27 * S, 0.28 * S], [0.22 * S, 0.54 * S],
            [0.14 * S, 0.64 * S], [0.18 * S, 0.70 * S], [0, 0.70 * S]
        ], 12);
        const bigJar = makeMesh('pergola_storage_jar', bigJarGeo, matTerracotta);
        bigJar.position.set(wallInnerX + 0.36 * S, L.patioTopY - 0.01 * S, (pZ1 + pZ2) * 0.5);
        animGroup.add(bigJar);
    }

    // 9. Sockets (Building Bounded-Autonomy Protocol) & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.frontWallZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [hasUpperLoft ? L.loftX : 0, upperRoofTopY + 0.02 * S, hasUpperLoft ? L.loftZ : L.mainZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.gateHalfW + 0.48 * S, L.baseY + L.courtWallH * 0.65, L.frontWallZ + L.courtWallT * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('interior_socket', animGroup, [0, L.patioTopY + 0.68 * S, L.courtMidZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_courtyard_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainBlock, { name: 'col_adobe_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (upperLoftMesh) {
        addAutoCollider(upperLoftMesh, { name: 'col_adobe_upper_loft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
// Asset: mud_brick_village_house | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl-chibi sunbaked adobe village dwelling with battered walls, projecting vigas,
// rooftop terrace pavilion, outdoor clay horno oven, and woven market awning.

export const meta = {
    id: 'mud_brick_village_house',
    name: 'Mud Brick Village House',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'village', 'desert', 'mud_brick', 'adobe', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_ochre', options: ['sunbaked_ochre', 'terracotta_clay', 'sandstone_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasUpperTerrace: { type: 'boolean', group: 'structure', default: true },
        hasMarketAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunbaked Village Home', values: { colorway: 'sunbaked_ochre', accentColor: '', footprintWidth: 4.2, hasUpperTerrace: true, hasMarketAwning: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Humble Adobe Hut', values: { colorway: 'sunbaked_ochre', accentColor: '', footprintWidth: 3.6, hasUpperTerrace: false, hasMarketAwning: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Clay Courtyard', values: { colorway: 'terracotta_clay', accentColor: '', footprintWidth: 4.8, hasUpperTerrace: true, hasMarketAwning: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Desert Dusk Lanterns', values: { colorway: 'sandstone_cream', accentColor: '#FF9E2C', footprintWidth: 4.2, hasUpperTerrace: true, hasMarketAwning: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Market Dwelling', values: { colorway: 'terracotta_clay', accentColor: '#00E5FF', footprintWidth: 4.5, hasUpperTerrace: false, hasMarketAwning: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_water_well', 'terracotta_pottery_stall', 'arid_date_palm', 'mud_brick_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_ochre', 'terracotta_clay', 'sandstone_cream'], 'sunbaked_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasUpperTerrace = options.hasUpperTerrace !== undefined ? Boolean(options.hasUpperTerrace) : true;
    const hasMarketAwning = options.hasMarketAwning !== undefined ? Boolean(options.hasMarketAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasUpperTerrace, hasMarketAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_ochre: {
            adobe: '#DFB684', trim: '#C79662', sand: '#D2AF7E', timber: '#7A502E',
            awning: '#C94B38', terracotta: '#B85A3A', cactus: '#5A9A4E', glow: '#FF9E2C'
        },
        terracotta_clay: {
            adobe: '#CF8A63', trim: '#B36C49', sand: '#C8A176', timber: '#684225',
            awning: '#2F6F8C', terracotta: '#A6462B', cactus: '#4F8F4A', glow: '#FFAE3B'
        },
        sandstone_cream: {
            adobe: '#E9D6B5', trim: '#CDB28B', sand: '#DAC29B', timber: '#7D5836',
            awning: '#B83D4A', terracotta: '#C0623E', cactus: '#5B9A52', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.88;
    const L = strictLayout({
        S,
        wallTaper,
        hasUpperTerrace,
        hasMarketAwning,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        wallW: footprintWidth * S,
        wallH: 2.55 * S,
        wallD: 3.35 * S,
        parapetH: 0.44 * S,
        parapetT: 0.24 * S,
        doorX: -0.45 * S,
        doorW: 1.08 * S,
        doorH: 1.68 * S,
        loftW: footprintWidth * 0.44 * S,
        loftH: 1.42 * S,
        loftD: 1.68 * S,
        ovenR: 0.46 * S,
        ovenH: 0.82 * S
    });

    const matAdobe = makeMat('mat_adobe_wall', 'primary_surface', {
        color: pal.adobe, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mud_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matPlinth = makeMat('mat_plinth_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matTimber = makeMat('mat_palm_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matAwning = makeMat('mat_cloth_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matTerracotta = makeMat('mat_terracotta_clay', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.44, metalness: 0.04
    });
    const matBronze = makeMat('mat_bronze_hw', 'metal_hardware', {
        color: '#8C6839', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCactus = makeMat('mat_cactus_green', 'primary_surface', {
        color: pal.cactus, roughness: 0.54, metalness: 0.02
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_adobe_wall) matByName.mat_adobe_wall.color.set(p.adobe);
        if (matByName.mat_mud_trim) matByName.mat_mud_trim.color.set(p.trim);
        if (matByName.mat_plinth_sand) matByName.mat_plinth_sand.color.set(p.sand);
        if (matByName.mat_palm_timber) matByName.mat_palm_timber.color.set(p.timber);
        if (matByName.mat_cloth_awning) matByName.mat_cloth_awning.color.set(p.awning);
        if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.terracotta);
        if (matByName.mat_cactus_green) matByName.mat_cactus_green.color.set(p.cactus);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const roofDeckY = wallBaseY + L.wallH;
    const evalWallScale = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // 1. Rounded desert earth plinth & stepped mud-brick threshold
    const plinth = markNamedPart(makeMesh('mud_house_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepPad = makeMesh('mud_house_entry_step', makeRoundedBox(L.doorW + 0.44 * S, 0.14 * S, 0.62 * S, 0.04 * S, 2, 2.4), matTrim);
    stepPad.position.set(L.doorX, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(stepPad);

    // 2. Main battered mud-brick house volume + chunky corner buttresses
    const mainBody = markNamedPart(makeMesh('mud_house_main_body', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.35, L.wallTaper), matAdobe));
    mainBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBody);

    const plinthSkirt = makeMesh('mud_house_mud_skirt', makeRoundedBox(L.wallW + 0.12 * S, 0.42 * S, L.wallD + 0.12 * S, 0.08 * S, 2, 2.35, 0.94), matTrim);
    plinthSkirt.position.set(0, wallBaseY + 0.21 * S, 0);
    animGroup.add(plinthSkirt);

    const buttressH = L.wallH * 0.72;
    const buttressGeo = makeRoundedBox(0.42 * S, buttressH, 0.42 * S, 0.09 * S, 2, 2.3, 0.74);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`adobe_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.wallW * 0.46), wallBaseY + buttressH * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Flat mud-brick roof deck, stepped parapet coping & wooden rain spouts (canales)
    const topW = L.wallW * L.wallTaper;
    const topD = L.wallD * L.wallTaper;
    const parapetY = roofDeckY + L.parapetH * 0.5 - 0.04 * S;

    const parapetFBGeo = makeRoundedBox(topW + 0.04 * S, L.parapetH, L.parapetT, 0.06 * S, 2, 2.35);
    for (const sz of [-1, 1]) {
        const pfb = makeMesh(`roof_parapet_${sz > 0 ? 'front' : 'back'}`, parapetFBGeo, matTrim);
        pfb.position.set(0, parapetY, sz * (topD * 0.5 - L.parapetT * 0.5));
        animGroup.add(pfb);
    }
    parapetFBGeo.dispose();

    const parapetLRGeo = makeRoundedBox(L.parapetT - 0.02 * S, L.parapetH - 0.02 * S, topD - L.parapetT * 2 + 0.04 * S, 0.05 * S, 2, 2.35);
    for (const sx of [-1, 1]) {
        const plr = makeMesh(`roof_parapet_${sx > 0 ? 'left' : 'right'}`, parapetLRGeo, matTrim);
        plr.position.set(sx * (topW * 0.5 - L.parapetT * 0.5), parapetY - 0.01 * S, 0);
        animGroup.add(plr);
    }
    parapetLRGeo.dispose();

    // Projecting palm-wood roof vigas (front & back eaves)
    const vigaY = roofDeckY - 0.24 * S;
    const vigaWallHalfD = L.wallD * 0.5 * evalWallScale(vigaY);
    const vigaGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.58 * S, 0.055 * S, 2, 2.2);
    const vigaCount = 5;
    for (let i = 0; i < vigaCount; i++) {
        const vx = -topW * 0.36 + (i / (vigaCount - 1)) * (topW * 0.72);
        for (const sz of [-1, 1]) {
            const viga = makeMesh(`roof_viga_${sz > 0 ? 'f' : 'b'}_${i + 1}`, vigaGeo, matTimber);
            viga.position.set(vx, vigaY, sz * (vigaWallHalfD + 0.12 * S));
            viga.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.06);
            animGroup.add(viga);
        }
    }
    vigaGeo.dispose();

    // Wooden rain drainage spouts (canales) on left & back roof edges
    const canaleGeo = makeRecessedPanel(0.18 * S, 0.14 * S, 0.52 * S, 0.03 * S, 0.06 * S, 0.012 * S, { upAxis: '+y' });
    const canaleL = makeMesh('roof_canale_left', canaleGeo, matTimber);
    canaleL.position.set(-(topW * 0.5 + 0.14 * S), roofDeckY + 0.04 * S, 0.45 * S);
    canaleL.rotation.set(0, -Math.PI * 0.5, 0.06);
    const canaleB = makeMesh('roof_canale_back', canaleGeo, matTimber);
    canaleB.position.set(-0.55 * S, roofDeckY + 0.04 * S, -(topD * 0.5 + 0.14 * S));
    canaleB.rotation.set(0.06, Math.PI, 0);
    animGroup.add(canaleL, canaleB);
    canaleGeo.dispose();

    // 4. Recessed wooden front doorway, plank panel, bronze hardware & 512px desert motif lintel
    const doorMidY = wallBaseY + L.doorH * 0.5 + 0.06 * S;
    const doorWallZ = L.wallD * 0.5 * evalWallScale(doorMidY);
    const doorFrame = markNamedPart(makeMesh('mud_house_front_door', makeRecessedPanel(L.doorW, L.doorH, 0.24 * S, 0.11 * S, 0.13 * S, 0.025 * S), matTimber));
    doorFrame.position.set(L.doorX, doorMidY, doorWallZ + 0.06 * S);
    doorFrame.rotation.x = -slopeZ;
    animGroup.add(doorFrame);

    const doorLintel = makeMesh('mud_house_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.18 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matTimber);
    doorLintel.position.set(L.doorX, doorMidY + L.doorH * 0.5 + 0.04 * S, doorWallZ + 0.06 * S);
    animGroup.add(doorLintel);

    const strapGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const [si, sy] of [[1, doorMidY + 0.36 * S], [2, doorMidY - 0.36 * S]]) {
        const strap = makeMesh(`door_strap_${si}`, strapGeo, matBronze);
        strap.position.set(L.doorX - L.doorW * 0.22, sy, doorWallZ + 0.08 * S);
        strap.rotation.x = -slopeZ;
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh('door_pull_ring', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.065 * S, 0.025 * S], [0.045 * S, 0.05 * S], [0, 0.05 * S]
    ], 12), matBronze);
    doorRing.position.set(L.doorX + L.doorW * 0.22, doorMidY - 0.06 * S, doorWallZ + 0.08 * S);
    doorRing.rotation.x = Math.PI * 0.5 - slopeZ;
    animGroup.add(doorRing);

    const motifMat = makeCanvasDecal('mat_adobe_lintel_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: '#F2C97D', accentColor: pal.terracotta
        });
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('mud_house_lintel_plaque', doorLintel, motifMat, [0.76 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Recessed adobe windows with glowing panes & wooden lattice mullions on all 4 walls
    const winW = 0.72 * S;
    const winH = 0.78 * S;
    const winY = wallBaseY + 1.54 * S;
    const scaleAtWin = evalWallScale(winY);
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.20 * S, 0.09 * S, 0.10 * S, 0.02 * S);
    const winGlowGeo = makeRoundedBox(winW - 0.20 * S, winH - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(winW + 0.14 * S, 0.10 * S, 0.26 * S, 0.025 * S, 1, 2.4);
    const mullionGeo = makeRoundedBox(0.045 * S, winH - 0.16 * S, 0.045 * S, 0.01 * S, 1, 2.4);

    const winSpecs = [
        [1, 0.98 * S, L.wallD * 0.5 * scaleAtWin + 0.05 * S, 0, -slopeZ],
        [2, 0.35 * S, -(L.wallD * 0.5 * scaleAtWin + 0.05 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * scaleAtWin + 0.05 * S, -0.20 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * scaleAtWin + 0.05 * S), 0.15 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`mud_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`mud_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + nx * 0.025 * S, winY, wz + nz * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const wm = makeMesh(`mud_win_mullion_${wi}`, mullionGeo, matTimber);
        wm.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);

        const ws = makeMesh(`mud_win_sill_${wi}`, winSillGeo, matTrim);
        ws.position.set(wx + nx * 0.04 * S, winY - winH * 0.5 - 0.02 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winSillGeo.dispose(); mullionGeo.dispose();

    // 6. Hanging bronze desert lantern beside doorway
    const lanternX = L.doorX - L.doorW * 0.68;
    const lanternY = wallBaseY + 1.82 * S;
    const lanternWallZ = L.wallD * 0.5 * evalWallScale(lanternY);
    const lanternOutZ = lanternWallZ + 0.34 * S;
    makeStrutBetween('lantern_bracket_arm', [lanternX, lanternY, lanternWallZ - 0.02 * S], [lanternX, lanternY, lanternOutZ], 0.024 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternY, lanternOutZ], [lanternX, lanternY - 0.22 * S, lanternOutZ], 0.012 * S, matBronze, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.08 * S, 0.07 * S], [0.02 * S, 0.12 * S], [0, 0.12 * S]
    ], 6), matBronze);
    lanternCap.position.set(lanternX, lanternY - 0.30 * S, lanternOutZ);
    const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.14 * S, 0.19 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false));
    lanternCore.position.set(lanternX, lanternY - 0.39 * S, lanternOutZ);
    const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.17 * S, 0.045 * S, 0.17 * S, 0.015 * S, 1, 2.4), matBronze);
    lanternBase.position.set(lanternX, lanternY - 0.50 * S, lanternOutZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 7. Hero Asymmetry #1: Outdoor clay bread oven (horno) on back-left plinth corner
    const ovenX = -Math.min(L.wallW * 0.5 + L.ovenR + 0.10 * S, L.plinthW * 0.5 - L.ovenR - 0.12 * S);
    const ovenZ = -(L.wallD * 0.22);
    const ovenDome = markNamedPart(makeMesh('mud_clay_oven_dome', makeLatheProfile([
        [0, 0], [L.ovenR * 1.04, 0], [L.ovenR, 0.18 * S], [L.ovenR * 0.90, 0.44 * S],
        [L.ovenR * 0.64, 0.68 * S], [L.ovenR * 0.28, L.ovenH * 0.96], [0, L.ovenH]
    ], 14), matAdobe));
    ovenDome.position.set(ovenX, L.plinthH - 0.02 * S, ovenZ);
    const ovenMouth = makeMesh('mud_clay_oven_mouth', makeRecessedPanel(0.32 * S, 0.30 * S, 0.18 * S, 0.06 * S, 0.08 * S, 0.02 * S), matTrim);
    ovenMouth.position.set(ovenX, L.plinthH + 0.18 * S, ovenZ + L.ovenR * 0.86);
    const ovenEmber = makeMesh('mud_clay_oven_ember', makeRoundedBox(0.18 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.3), matGlow, false);
    ovenEmber.position.set(ovenX, L.plinthH + 0.16 * S, ovenZ + L.ovenR * 0.89);
    const ovenFlue = makeMesh('mud_clay_oven_flue', makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.08 * S, 0.22 * S], [0.10 * S, 0.25 * S], [0, 0.25 * S]
    ], 10), matTerracotta);
    ovenFlue.position.set(ovenX, L.plinthH + L.ovenH - 0.08 * S, ovenZ);
    animGroup.add(ovenDome, ovenMouth, ovenEmber, ovenFlue);

    // 8. Desert succulent / prickly pear clusters clamped inside plinth footprint
    const padGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
    const cactusSpots = [
        [1, -(L.plinthW * 0.5 - 0.42 * S), L.plinthD * 0.5 - 0.42 * S, 1.0],
        [2, L.plinthW * 0.5 - 0.42 * S, -(L.plinthD * 0.5 - 0.42 * S), 0.92]
    ];
    for (const [ci, cx, cz, cs] of cactusSpots) {
        const bush = makeMesh(`desert_succulent_${ci}`, padGeo, matCactus);
        bush.position.set(cx, L.plinthH + 0.15 * S * cs, cz);
        bush.scale.setScalar(cs);
        animGroup.add(bush);
    }
    padGeo.dispose();

    // 9. Structure Knob #1: Upper Rooftop Terrace Loft, Shade Pergola & Exterior Timber Ladder
    let upperLoftMesh = null;
    if (L.hasUpperTerrace) {
        const loftX = topW * 0.22;
        const loftZ = -topD * 0.12;
        const loftBaseY = roofDeckY - 0.03 * S;

        upperLoftMesh = markNamedPart(makeMesh('mud_upper_terrace_loft', makeRoundedBox(L.loftW, L.loftH, L.loftD, 0.11 * S, 2, 2.35, 0.90), matAdobe));
        upperLoftMesh.position.set(loftX, loftBaseY + L.loftH * 0.5, loftZ);
        animGroup.add(upperLoftMesh);

        const loftCap = makeMesh('mud_upper_loft_parapet', makeRoundedBox(L.loftW * 0.92 + 0.06 * S, 0.22 * S, L.loftD * 0.92 + 0.06 * S, 0.05 * S, 2, 2.35), matTrim);
        loftCap.position.set(loftX, loftBaseY + L.loftH + 0.06 * S, loftZ);
        animGroup.add(loftCap);

        const loftWinZ = loftZ + L.loftD * 0.5 * 0.94 + 0.04 * S;
        const loftWin = makeMesh('mud_upper_loft_window', makeRecessedPanel(0.56 * S, 0.58 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.016 * S), matTimber);
        loftWin.position.set(loftX, loftBaseY + L.loftH * 0.52, loftWinZ);
        const loftGlow = makeMesh('mud_upper_loft_glow', makeRoundedBox(0.38 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
        loftGlow.position.set(loftX, loftBaseY + L.loftH * 0.52, loftWinZ + 0.02 * S);
        animGroup.add(loftWin, loftGlow);

        // Rooftop timber pergola + woven shade cloth on opposite terrace side
        const pergX = -topW * 0.24;
        const pergZ = -0.05 * S;
        const pergW = topW * 0.38;
        const pergD = topD * 0.52;
        const pergH = 1.08 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = pergX + sx * (pergW * 0.46);
                const pz = pergZ + sz * (pergD * 0.46);
                makeStrutBetween(`pergola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [px, roofDeckY - 0.02 * S, pz], [px, roofDeckY + pergH, pz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            }
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`pergola_beam_${sz > 0 ? 'f' : 'b'}`, [pergX - pergW * 0.52, roofDeckY + pergH, pergZ + sz * pergD * 0.46], [pergX + pergW * 0.52, roofDeckY + pergH, pergZ + sz * pergD * 0.46], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        const pergCloth = markNamedPart(makeMesh('rooftop_shade_cloth', makeSubdividedSheet(pergW + 0.14 * S, pergD + 0.10 * S, 0.03 * S, {
            segX: 8, segY: 6, pleatAmp: 0.035 * S, pleatCount: 3, centered: true
        }), matAwning));
        pergCloth.position.set(pergX, roofDeckY + pergH + 0.04 * S, pergZ);
        pergCloth.rotation.x = Math.PI * 0.5;
        animGroup.add(pergCloth);

        const roofRug = makeMesh('rooftop_woven_rug', makeRoundedBox(pergW * 0.84, 0.03 * S, pergD * 0.78, 0.01 * S, 1, 2.4), matTerracotta);
        roofRug.position.set(pergX, roofDeckY + 0.015 * S, pergZ);
        animGroup.add(roofRug);

        // Exterior wooden ladder on +X wall (strictly inside plinth bounds)
        const ladBotX = Math.min(L.wallW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.16 * S);
        const ladTopX = topW * 0.5 + 0.02 * S;
        const ladZ = 0.72 * S;
        const ladHalfW = 0.22 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(`terrace_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladBotX, L.plinthH - 0.02 * S, ladZ + sz * ladHalfW], [ladTopX, roofDeckY + L.parapetH + 0.18 * S, ladZ + sz * ladHalfW], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 1; r <= 6; r++) {
            const t = r / 7;
            const rx = ladBotX + (ladTopX - ladBotX) * t;
            const ry = L.plinthH + (roofDeckY + L.parapetH - L.plinthH) * t;
            makeStrutBetween(`terrace_ladder_rung_${r}`, [rx, ry, ladZ - ladHalfW], [rx, ry, ladZ + ladHalfW], 0.022 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 10. Structure Knob #2: Front Woven Market Awning + Terracotta Amphorae
    if (L.hasMarketAwning) {
        const awnW = L.doorW + 0.92 * S;
        const awnD = 0.92 * S;
        const awnTopY = wallBaseY + 2.08 * S;
        const awnFrontY = wallBaseY + 1.78 * S;
        const awnBackZ = L.wallD * 0.5 * evalWallScale(awnTopY) - 0.02 * S;
        const awnFrontZ = Math.min(awnBackZ + awnD, L.plinthD * 0.5 - 0.18 * S);

        const awningMesh = markNamedPart(makeMesh('mud_market_awning', makeSubdividedSheet(awnW, awnFrontZ - awnBackZ + 0.10 * S, 0.035 * S, {
            segX: 10, segY: 6, pleatAmp: 0.032 * S, pleatCount: 4, centered: true
        }), matAwning));
        awningMesh.position.set(L.doorX, (awnTopY + awnFrontY) * 0.5, (awnBackZ + awnFrontZ) * 0.5);
        awningMesh.rotation.x = Math.PI * 0.5 + Math.atan2(awnTopY - awnFrontY, awnFrontZ - awnBackZ);
        animGroup.add(awningMesh);

        for (const sx of [-1, 1]) {
            const px = L.doorX + sx * (awnW * 0.45);
            makeStrutBetween(`awning_post_${sx > 0 ? 'l' : 'r'}`, [px, L.plinthH - 0.02 * S, awnFrontZ - 0.04 * S], [px, awnFrontY + 0.02 * S, awnFrontZ - 0.04 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`awning_rafter_${sx > 0 ? 'l' : 'r'}`, [px, awnTopY, awnBackZ], [px, awnFrontY, awnFrontZ - 0.04 * S], 0.03 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        const jarGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.21 * S, 0.16 * S], [0.22 * S, 0.32 * S],
            [0.12 * S, 0.46 * S], [0.15 * S, 0.54 * S], [0.11 * S, 0.56 * S], [0, 0.56 * S]
        ], 12);
        const jar1X = Math.min(L.doorX + L.doorW * 0.5 + 0.48 * S, L.plinthW * 0.5 - 0.34 * S);
        const jarZ = Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.34 * S);
        const jar1 = markNamedPart(makeMesh('terracotta_amphora_1', jarGeo, matTerracotta));
        jar1.position.set(jar1X, L.plinthH - 0.01 * S, jarZ);
        const jar2 = makeMesh('terracotta_amphora_2', jarGeo, matTerracotta);
        jar2.position.set(jar1X + 0.36 * S, L.plinthH - 0.01 * S, jarZ - 0.10 * S);
        jar2.scale.setScalar(0.76);
        animGroup.add(jar1, jar2);
        jarGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    const roofSocketY = L.hasUpperTerrace ? (roofDeckY + L.loftH + 0.18 * S) : (roofDeckY + 0.04 * S);
    const roofSocketX = L.hasUpperTerrace ? (topW * 0.22) : 0;
    const roofSocketZ = L.hasUpperTerrace ? (-topD * 0.12) : 0;

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [roofSocketX, roofSocketY, roofSocketZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.98 * S, wallBaseY + 1.02 * S, L.wallD * 0.5 * evalWallScale(wallBaseY + 1.02 * S) + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, mainBody], { name: 'col_mud_house_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (upperLoftMesh) {
        addAutoCollider(upperLoftMesh, { name: 'col_mud_house_loft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
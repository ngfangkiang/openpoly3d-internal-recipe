// Asset: village_grain_storehouse | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi miniature medieval village granary with tapered half-timber walls, flared gable roof,
// loading loft dormer, optional side timber grain silo, and pulley hoist with stacked burlap grain sacks.

export const meta = {
    id: 'village_grain_storehouse',
    name: 'Village Grain Storehouse',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'storehouse', 'granary', 'village', 'medieval', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_oak', options: ['harvest_oak', 'slate_granary', 'terracotta_mill'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasHoistAndSacks: { type: 'boolean', group: 'structure', default: true },
        hasSideSilo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Oak Granary',
            values: { colorway: 'harvest_oak', accentColor: '', footprintWidth: 4.4, hasHoistAndSacks: true, hasSideSilo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Village Barn',
            values: { colorway: 'harvest_oak', accentColor: '', footprintWidth: 3.8, hasHoistAndSacks: false, hasSideSilo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Estate Storehouse',
            values: { colorway: 'terracotta_mill', accentColor: '', footprintWidth: 5.0, hasHoistAndSacks: true, hasSideSilo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Watch Granary',
            values: { colorway: 'slate_granary', accentColor: '#FF9E2C', footprintWidth: 4.4, hasHoistAndSacks: true, hasSideSilo: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Silo Mill',
            values: { colorway: 'terracotta_mill', accentColor: '#FFBE42', footprintWidth: 4.7, hasHoistAndSacks: false, hasSideSilo: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['village_windmill_tower', 'medieval_grain_cart', 'village_blacksmith_forge', 'farm_wooden_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_oak', 'slate_granary', 'terracotta_mill'], 'harvest_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasHoistAndSacks = options.hasHoistAndSacks !== undefined ? Boolean(options.hasHoistAndSacks) : true;
    const hasSideSilo = options.hasSideSilo !== undefined ? Boolean(options.hasSideSilo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasHoistAndSacks, hasSideSilo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harvest_oak: { plaster: '#F1E6D2', timber: '#7A4E2A', timberDark: '#5A371C', stone: '#7C848E', roof: '#8B4A2B', burlap: '#C9A875', glow: '#FF9E2C' },
        slate_granary: { plaster: '#E8E4DA', timber: '#5E4028', timberDark: '#422B1A', stone: '#6E7782', roof: '#3E5368', burlap: '#C4A87E', glow: '#FFAD3B' },
        terracotta_mill: { plaster: '#F5E9D6', timber: '#6E4224', timberDark: '#4D2C16', stone: '#847E78', roof: '#A64632', burlap: '#D4B17A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper || 0.94;
    const rSilo = 0.68 * S;
    const siloOffsetX = (footprintWidth * 0.5 + 0.64) * S;
    const plinthExtraRight = hasSideSilo ? 1.55 * S : 0;
    const plinthW = (footprintWidth + 1.15) * S + plinthExtraRight;
    const plinthCenterX = plinthExtraRight * 0.5;

    const L = strictLayout({
        S,
        wallTaper,
        hasHoistAndSacks,
        hasSideSilo,
        plinthW,
        plinthCenterX,
        plinthH: 0.26 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.45 * S,
        roofW: (footprintWidth + 0.90) * S,
        roofD: 4.35 * S,
        pitchH: 1.95 * S,
        roofThick: 0.17 * S,
        roofSag: 0.10 * S,
        rSilo,
        siloOffsetX,
        siloH: 3.10 * S,
        siloRoofH: 1.05 * S
    });

    const matPlaster = makeMat('mat_granary_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_granary_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matTimberDark = makeMat('mat_granary_timber_dark', 'secondary_trim', { color: pal.timberDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_granary_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_granary_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matBurlap = makeMat('mat_granary_burlap', 'cloth_accent', { color: pal.burlap, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_granary_iron', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_granary_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_granary_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_granary_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_granary_plaster) matByName.mat_granary_plaster.color.set(p.plaster);
        if (matByName.mat_granary_timber) matByName.mat_granary_timber.color.set(p.timber);
        if (matByName.mat_granary_timber_dark) matByName.mat_granary_timber_dark.color.set(p.timberDark);
        if (matByName.mat_granary_stone) matByName.mat_granary_stone.color.set(p.stone);
        if (matByName.mat_granary_roof) matByName.mat_granary_roof.color.set(p.roof);
        if (matByName.mat_granary_burlap) matByName.mat_granary_burlap.color.set(p.burlap);
        if (matByName.mat_granary_glow) {
            matByName.mat_granary_glow.color.set(g);
            setDayEmissive(matByName.mat_granary_glow, g, 0.20);
            setNightEmissive(matByName.mat_granary_glow, g, 1.45);
        }
    });

    // Primary: Miniature stone plinth & raised granary staddle foundation
    const plinth = markNamedPart(makeMesh('storehouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(L.plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const stoneDado = markNamedPart(makeMesh('storehouse_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.64 * S, L.wallD + 0.14 * S, 0.06 * S, 2, 2.45), matStone));
    stoneDado.position.set(0, wallBaseY + 0.32 * S, 0);
    animGroup.add(stoneDado);

    const wallMesh = markNamedPart(makeMesh('storehouse_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    // Secondary: Heavy timber corner posts, mid-belt, corner quoins & back structural braces
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beltY = wallBaseY + L.wallH * 0.54;
    const beltTaper = 1 - (1 - L.wallTaper) * 0.54;
    const timberBelt = makeMesh('storehouse_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.16 * S, 0.18 * S, L.wallD * beltTaper + 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    timberBelt.position.set(0, beltY, 0);
    animGroup.add(timberBelt);

    // Back-3/4 detail: rear stone buttresses & diagonal timber X-bracing
    const buttressGeo = makeRoundedBox(0.32 * S, 1.35 * S, 0.34 * S, 0.04 * S, 2, 2.45, 0.78);
    for (const sgn of [-1, 1]) {
        const bx = sgn * L.wallW * 0.30;
        const buttress = makeMesh(`rear_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        buttress.position.set(bx, wallBaseY + 0.675 * S, -(L.wallD * 0.5 + 0.10 * S));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rearWallZ = -(L.wallD * 0.5 * beltTaper + 0.02 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_timber_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.wallW * 0.42, beltY, rearWallZ],
            [sgn * L.wallW * 0.18, wallBaseY + L.wallH - 0.16 * S, rearWallZ + 0.04 * S],
            0.055 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Back wooden service ladder leaning cleanly into rear wall & plinth
    const ladX = -L.wallW * 0.14;
    const ladBotZ = -(L.wallD * 0.5 + 0.44 * S);
    const ladTopZ = -(L.wallD * 0.5 * L.wallTaper + 0.03 * S);
    const ladTopY = wallBaseY + L.wallH - 0.12 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * 0.22 * S, L.plinthH - 0.02 * S, ladBotZ],
            [ladX + sgn * 0.22 * S, ladTopY, ladTopZ],
            0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let r = 1; r <= 5; r++) {
        const t = r / 6;
        const ry = (L.plinthH - 0.02 * S) + (ladTopY - (L.plinthH - 0.02 * S)) * t;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladX - 0.22 * S, ry, rz], [ladX + 0.22 * S, ry, rz], 0.024 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
    }

    // Primary Roof: Flared gable roof (ridge along X, eaves facing +Z/-Z) + matched gables
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('storehouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('storehouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimberDark));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`storehouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front Loading Loft Dormer (protruding cleanly from +Z roof slope)
    const dormerY = roofBaseY + 0.72 * S;
    const dormerZ = L.wallD * 0.40;
    const dormerBody = markNamedPart(makeMesh('loft_dormer_body', makeRoundedBox(1.38 * S, 1.18 * S, 1.10 * S, 0.05 * S, 2, 2.45), matPlaster));
    dormerBody.position.set(0, dormerY, dormerZ);
    animGroup.add(dormerBody);

    const dormerRoof = makeMesh('loft_dormer_roof', makeFlaredRoof(1.76 * S, 0.62 * S, 1.48 * S, 0.12 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(0, dormerY + 0.54 * S, dormerZ + 0.10 * S);
    animGroup.add(dormerRoof);

    const loftShutter = markNamedPart(makeMesh('loft_shutter_bay', makeRecessedPanel(0.86 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.018 * S), matTimber));
    loftShutter.position.set(0, dormerY - 0.04 * S, dormerZ + 0.54 * S);
    animGroup.add(loftShutter);

    const loftGlow = makeMesh('loft_window_glow', makeRoundedBox(0.64 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    loftGlow.position.set(0, dormerY - 0.04 * S, dormerZ + 0.56 * S);
    animGroup.add(loftGlow);

    // Front Double Barn Doors, Porch Awning & Raised Timber Loading Deck
    const doorX = -0.25 * S;
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('storehouse_front_door', makeRecessedPanel(1.32 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.89 * S, doorZ);
    animGroup.add(doorFrame);

    const doorSeam = makeMesh('door_center_mullion', makeRoundedBox(0.08 * S, 1.54 * S, 0.06 * S, 0.012 * S, 1, 2.6), matTimberDark);
    doorSeam.position.set(doorX, wallBaseY + 0.89 * S, doorZ + 0.06 * S);
    animGroup.add(doorSeam);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        for (const hy of [0.46 * S, 1.28 * S]) {
            const hinge = makeMesh(`door_hinge_${sgn > 0 ? 'l' : 'r'}_${hy > S ? 'top' : 'bot'}`, hingeGeo, matIron);
            hinge.position.set(doorX + sgn * 0.36 * S, wallBaseY + hy, doorZ + 0.07 * S);
            animGroup.add(hinge);
        }
    }
    hingeGeo.dispose();

    const porchAwning = makeMesh('storehouse_porch_awning', makeRoundedBox(1.80 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(doorX, wallBaseY + 1.94 * S, L.wallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.72 * S, wallBaseY + 1.42 * S, L.wallD * 0.5],
            [doorX + sgn * 0.72 * S, wallBaseY + 1.85 * S, L.wallD * 0.5 + 0.62 * S],
            0.048 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Loading deck & non-overlapping wooden steps (clamped inside plinth)
    const deckH = 0.22 * S;
    const deckD = 0.62 * S;
    const loadingDeck = markNamedPart(makeMesh('loading_deck', makeRoundedBox(2.25 * S, deckH, deckD, 0.03 * S, 2, 2.5), matTimber));
    loadingDeck.position.set(doorX + 0.12 * S, L.plinthH + deckH * 0.5 - 0.01 * S, L.wallD * 0.5 + deckD * 0.5 - 0.02 * S);
    animGroup.add(loadingDeck);

    const stepSlab = makeMesh('loading_deck_step', makeRoundedBox(1.24 * S, 0.11 * S, 0.26 * S, 0.02 * S, 1, 2.5), matTimberDark);
    stepSlab.position.set(doorX, L.plinthH + 0.055 * S - 0.008 * S, L.wallD * 0.5 + deckD + 0.11 * S);
    animGroup.add(stepSlab);

    // 512px Civilization Motif Guild Crest Decal above Front Barn Doors
    const granaryCrestMat = makeCanvasDecal('mat_granary_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.roof });
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.54);
        ctx2d.strokeStyle = '#FFF3C4';
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.lineWidth = Math.max(4, w * 0.016);
        ctx2d.beginPath();
        ctx2d.moveTo(0, h * 0.20);
        ctx2d.lineTo(0, -h * 0.22);
        ctx2d.stroke();
        for (let k = -2; k <= 2; k++) {
            const gy = k * h * 0.075 - h * 0.02;
            for (const sgn of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(sgn * w * 0.065, gy, w * 0.045, h * 0.022, sgn * -0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('granary_lintel_crest', doorFrame, granaryCrestMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Shuttered Ventilation Windows on Front, Back & Left Walls
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const windowSpecs = [
        [1, L.wallW * 0.29, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.wallW * 0.18, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasSideSilo) {
        windowSpecs.push([4, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`storehouse_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`storehouse_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`storehouse_win_sill_${wi}`, sillGeo, matTimberDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // Hero Asymmetric Accent 1: Side Timber-Stave Grain Silo Tower + Grain Chute
    let siloGroup = null;
    if (hasSideSilo) {
        const sx = L.siloOffsetX;
        const sz = -0.25 * S;
        const siloBaseH = 0.42 * S;
        const siloBaseGeo = makeLatheProfile([
            [0, 0], [L.rSilo + 0.08 * S, 0], [L.rSilo + 0.08 * S, siloBaseH * 0.85],
            [L.rSilo + 0.04 * S, siloBaseH], [0, siloBaseH]
        ], 16);
        const siloBase = makeMesh('grain_silo_stone_base', siloBaseGeo, matStone);
        siloBase.position.set(sx, wallBaseY, sz);
        animGroup.add(siloBase);

        const siloDrumGeo = makeLatheProfile([
            [0, 0], [L.rSilo, 0], [L.rSilo * 1.01, L.siloH * 0.45],
            [L.rSilo * 0.96, L.siloH], [0, L.siloH]
        ], 16);
        const siloDrum = markNamedPart(makeMesh('grain_silo_drum', siloDrumGeo, matTimber));
        siloDrum.position.set(sx, wallBaseY + siloBaseH - 0.03 * S, sz);
        animGroup.add(siloDrum);
        siloGroup = siloDrum;

        const hoopGeo = makeLatheProfile([
            [0, 0], [L.rSilo + 0.035 * S, 0], [L.rSilo + 0.035 * S, 0.09 * S], [0, 0.09 * S]
        ], 16);
        for (const [hi, frac] of [0.20, 0.52, 0.84].entries()) {
            const hoop = makeMesh(`silo_iron_hoop_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(sx, wallBaseY + siloBaseH + L.siloH * frac, sz);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const siloRoofY = wallBaseY + siloBaseH + L.siloH - 0.08 * S;
        const siloRoofGeo = makeLatheProfile([
            [0, 0], [L.rSilo + 0.24 * S, 0], [L.rSilo + 0.22 * S, 0.09 * S],
            [L.rSilo * 0.58, L.siloRoofH * 0.52], [0.06 * S, L.siloRoofH], [0, L.siloRoofH]
        ], 16);
        const siloRoof = markNamedPart(makeMesh('grain_silo_roof', siloRoofGeo, matRoof));
        siloRoof.position.set(sx, siloRoofY, sz);
        animGroup.add(siloRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.04 * S], [0.05 * S, 0.14 * S], [0.08 * S, 0.22 * S], [0, 0.34 * S]
        ], 10);
        const siloFinial = makeMesh('grain_silo_finial', finialGeo, matBrass);
        siloFinial.position.set(sx, siloRoofY + L.siloRoofH - 0.03 * S, sz);
        animGroup.add(siloFinial);

        // Angled timber grain chute connecting upper storehouse loft to side silo
        makeStrutBetween(
            'silo_grain_chute',
            [L.wallW * 0.44, wallBaseY + L.wallH * 0.86, sz],
            [sx - L.rSilo * 0.65, wallBaseY + siloBaseH + L.siloH * 0.84, sz],
            0.14 * S, matTimberDark, { parent: animGroup, embed: 0.08 * S, radialSeg: 8 }
        );
    }

    // Hero Asymmetric Accent 2: Loft Pulley Hoist, Suspended & Stacked Grain Sacks, Barrel & Lantern Post
    if (hasHoistAndSacks) {
        const hoistY = dormerY + 0.46 * S;
        const hoistStartZ = dormerZ + 0.20 * S;
        const hoistEndZ = dormerZ + 1.24 * S;
        const hoistBeam = markNamedPart(makeMesh('hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, hoistEndZ - hoistStartZ, 0.025 * S, 1, 2.5)), matTimberDark));
        hoistBeam.position.set(0, hoistY, (hoistStartZ + hoistEndZ) * 0.5);
        animGroup.add(hoistBeam);

        const rPulley = 0.14 * S;
        const pulleyGeo = makeLatheProfile([
            [0, -0.04 * S], [rPulley, -0.04 * S], [rPulley, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const pulleyWheel = makeMesh('hoist_pulley_wheel', pulleyGeo, matIron);
        pulleyWheel.position.set(0, hoistY - 0.15 * S, hoistEndZ - 0.14 * S);
        pulleyWheel.rotation.z = Math.PI * 0.5;
        animGroup.add(pulleyWheel);

        const sackHangY = hoistY - 0.96 * S;
        makeStrutBetween('hoist_rope', [0, hoistY - 0.15 * S, hoistEndZ - 0.14 * S], [0, sackHangY + 0.18 * S, hoistEndZ - 0.14 * S], 0.018 * S, matBurlap, { parent: animGroup, embed: 0.02 * S });

        const hangSackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.92, seed: 11 });
        const hangSack = markNamedPart(makeMesh('hoist_suspended_sack', hangSackGeo, matBurlap));
        hangSack.position.set(0, sackHangY, hoistEndZ - 0.14 * S);
        animGroup.add(hangSack);

        // Stacked plump burlap grain sacks on the loading deck
        const deckTopY = L.plinthH + deckH - 0.01 * S;
        const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.12, scaleY: 0.78, scaleZ: 0.95, seed: 23 });
        for (const [si, sxPos, syPos, szPos, rotY] of [
            [1, 0.64 * S, deckTopY + 0.14 * S, L.wallD * 0.5 + 0.26 * S, 0.25],
            [2, 0.98 * S, deckTopY + 0.14 * S, L.wallD * 0.5 + 0.30 * S, -0.35],
            [3, 0.80 * S, deckTopY + 0.36 * S, L.wallD * 0.5 + 0.28 * S, 0.12]
        ]) {
            const sack = makeMesh(`grain_sack_${si}`, sackGeo, matBurlap);
            sack.position.set(sxPos, syPos, szPos);
            sack.rotation.y = rotY;
            animGroup.add(sack);
        }
        sackGeo.dispose();

        // Coopered oak grain barrel seated cleanly on plinth right-front
        const rBarrel = 0.24 * S;
        const barrelH = 0.58 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, barrelH * 0.5], [rBarrel * 0.86, barrelH], [0, barrelH]
        ], 12);
        const barrelX = Math.min(L.wallW * 0.44, L.plinthCenterX + L.plinthW * 0.5 - rBarrel - 0.16 * S);
        const barrelZ = L.wallD * 0.5 + 0.36 * S;
        const barrel = markNamedPart(makeMesh('grain_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH - 0.015 * S, barrelZ);
        animGroup.add(barrel);

        // Front-left warm iron lantern post (strictly clamped inside plinth)
        const postX = Math.max(-(L.wallW * 0.46), L.plinthCenterX - L.plinthW * 0.5 + 0.30 * S);
        const postZ = Math.min(L.wallD * 0.5 + 0.46 * S, L.plinthD * 0.5 - 0.26 * S);
        const lanternPostH = 1.65 * S;
        makeStrutBetween('lantern_post_shaft', [postX, L.plinthH - 0.02 * S, postZ], [postX, L.plinthH + lanternPostH, postZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_post_arm', [postX, L.plinthH + lanternPostH - 0.06 * S, postZ], [postX + 0.32 * S, L.plinthH + lanternPostH - 0.06 * S, postZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternCap = makeMesh('lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanternCap.position.set(postX + 0.30 * S, L.plinthH + lanternPostH - 0.12 * S, postZ);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanternCore.position.set(postX + 0.30 * S, L.plinthH + lanternPostH - 0.26 * S, postZ);
        const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanternBase.position.set(postX + 0.30 * S, L.plinthH + lanternPostH - 0.38 * S, postZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);
    }

    // Plump Vinyl Shrubs tucked cleanly inside plinth corners
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.12, seed: 37 });
    const plinthLeftEdge = L.plinthCenterX - L.plinthW * 0.5 + 0.42 * S;
    const plinthRightEdge = L.plinthCenterX + L.plinthW * 0.5 - 0.42 * S;
    const bushSpots = [
        [1, Math.max(plinthLeftEdge, -L.wallW * 0.48), L.wallD * 0.5 + 0.24 * S],
        [2, Math.max(plinthLeftEdge, -L.wallW * 0.46), -(L.wallD * 0.5 + 0.24 * S)],
        [3, Math.min(plinthRightEdge, L.wallW * 0.48), -(L.wallD * 0.5 + 0.24 * S)]
    ];
    for (const [bi, bx, bz] of bushSpots) {
        const bush = makeMesh(`storehouse_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Standard Building Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH + deckH, L.wallD * 0.5 + deckD + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.29, wallBaseY + 1.05 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_storehouse_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (siloGroup) {
        addAutoCollider(siloGroup, { name: 'col_grain_silo', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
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
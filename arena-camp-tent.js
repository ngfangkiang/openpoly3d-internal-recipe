// Asset: arena_camp_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arena camp pavilion tent with flared ridge canopy, recessed entry, heraldic crest, skinned pennant, optional side awning & weapon rack + ember brazier.

export const meta = {
    id: 'arena_camp_tent',
    name: 'Arena Camp Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['arena', 'camp', 'tent', 'pavilion', 'medieval', 'tournament', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_azure', 'emerald_champ'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.6, step: 0.2 },
        hasWeaponRackAndBrazier: { type: 'boolean', group: 'structure', default: true },
        hasSideAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Champion Pavilion',
            values: { colorway: 'crimson_gold', accentColor: '', tentWidth: 3.8, hasWeaponRackAndBrazier: true, hasSideAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Tent',
            values: { colorway: 'royal_azure', accentColor: '', tentWidth: 3.2, hasWeaponRackAndBrazier: false, hasSideAwning: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tournament Pavilion',
            values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', tentWidth: 4.6, hasWeaponRackAndBrazier: true, hasSideAwning: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Vigil Camp',
            values: { colorway: 'emerald_champ', accentColor: '#FF9E2C', tentWidth: 3.8, hasWeaponRackAndBrazier: true, hasSideAwning: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Azure Shade Pavilion',
            values: { colorway: 'royal_azure', accentColor: '#FFBE42', tentWidth: 4.2, hasWeaponRackAndBrazier: false, hasSideAwning: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_weapon_rack', 'tournament_banner_stand', 'gladiator_training_dummy', 'camp_ember_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_azure', 'emerald_champ'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.2, 4.6, 3.8);
    const hasWeaponRackAndBrazier = options.hasWeaponRackAndBrazier !== undefined ? Boolean(options.hasWeaponRackAndBrazier) : true;
    const hasSideAwning = options.hasSideAwning !== undefined ? Boolean(options.hasSideAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasWeaponRackAndBrazier, hasSideAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { canvas: '#EFE3CD', stripe: '#B8343E', trim: '#D4A24C', wood: '#7A4F2B', leather: '#5A3A22', glow: '#FF9E2C' },
        royal_azure: { canvas: '#EDE7DB', stripe: '#2B5EB5', trim: '#D9AE56', wood: '#6E4726', leather: '#4D3320', glow: '#FFBE42' },
        emerald_champ: { canvas: '#EAE5D4', stripe: '#2E734E', trim: '#CFA049', wood: '#6B4527', leather: '#523620', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const extraSideW = (hasSideAwning ? 1.05 : 0) + (hasWeaponRackAndBrazier ? 0.95 : 0);
    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.55 + extraSideW) * S,
        plinthH: 0.22 * S,
        plinthD: 4.55 * S,
        plinthOffsetX: ((hasSideAwning ? 0.42 : 0) - (hasWeaponRackAndBrazier ? 0.38 : 0)) * S,
        deckW: (tentWidth + 0.16) * S,
        deckH: 0.10 * S,
        deckD: 3.16 * S,
        wallW: tentWidth * S,
        wallH: 1.92 * S,
        wallD: 2.95 * S,
        roofW: (tentWidth + 0.72) * S,
        roofD: 3.72 * S,
        pitchH: 1.48 * S,
        roofThick: 0.13 * S,
        roofSag: clamp(roleProfile.roofSag, 0.08, 0.15, 0.11) * S,
        wallTaper: 0.92,
        rPole: 0.068 * S,
        rFinial: 0.095 * S,
        rBrazier: 0.28 * S,
        rShield: 0.27 * S
    });

    const matSand = makeMat('mat_arena_sand', 'stone_mineral', { color: '#D6B682', roughness: 0.90, metalness: 0.01 });
    const matStone = makeMat('mat_arena_curb', 'stone_mineral', { color: '#7A818B', roughness: 0.88, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matStripe = makeMat('mat_tent_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', { color: pal.leather, roughness: 0.56, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matInterior = makeMat('mat_tent_interior', 'secondary_trim', { color: '#261C18', roughness: 0.92, metalness: 0.0 });
    const matGlow = makeMat('mat_camp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_stripe) matByName.mat_tent_stripe.color.set(p.stripe);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.trim);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
        if (matByName.mat_camp_glow) {
            matByName.mat_camp_glow.color.set(g);
            setDayEmissive(matByName.mat_camp_glow, g, 0.28);
            setNightEmissive(matByName.mat_camp_glow, g, 1.55);
        }
    });

    const plinthMinX = L.plinthOffsetX - L.plinthW * 0.5;
    const plinthMaxX = L.plinthOffsetX + L.plinthW * 0.5;
    const plinthMinZ = -L.plinthD * 0.5;
    const plinthMaxZ = L.plinthD * 0.5;

    const plinthCurb = markNamedPart(makeMesh('arena_plinth_curb', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthCurb.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0);
    animGroup.add(plinthCurb);

    const sandPad = makeMesh('arena_sand_pad', makeRoundedBox(L.plinthW - 0.18 * S, 0.06 * S, L.plinthD - 0.18 * S, 0.025 * S, 2, 2.5), matSand);
    sandPad.position.set(L.plinthOffsetX, L.plinthH + 0.015 * S, 0);
    animGroup.add(sandPad);

    const groundY = L.plinthH + 0.042 * S;
    const floorDeck = markNamedPart(makeMesh('tent_wood_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.45)), matWood));
    floorDeck.position.set(0, groundY + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(floorDeck);

    const wallBaseY = groundY + L.deckH - 0.025 * S;
    const tentWalls = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matCanvas));
    tentWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentWalls);

    const skirtBand = makeMesh('tent_base_skirt', makeRoundedBox(L.wallW + 0.07 * S, 0.28 * S, L.wallD + 0.07 * S, 0.04 * S, 2, 2.5), matStripe);
    skirtBand.position.set(0, wallBaseY + 0.14 * S, 0);
    animGroup.add(skirtBand);

    const eaveValance = markNamedPart(makeMesh('tent_eave_valance', makeRoundedBox(L.wallW * L.wallTaper + 0.22 * S, 0.24 * S, L.wallD * L.wallTaper + 0.22 * S, 0.04 * S, 2, 2.4), matStripe));
    eaveValance.position.set(0, wallBaseY + L.wallH - 0.04 * S, 0);
    animGroup.add(eaveValance);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2, L.wallH + 0.14 * S, L.rPole * 2, 0.025 * S, 1, 2.6));
    const bracketGeo = makeRoundedBox(L.rPole * 2.35, 0.14 * S, L.rPole * 2.35, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.485);
            const pz = sz * (L.wallD * 0.485);
            const post = makeMesh(`tent_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const brk = makeMesh(`tent_post_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            brk.position.set(px, wallBaseY + 0.20 * S, pz);
            animGroup.add(post, brk);
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofCanopy = markNamedPart(makeMesh('tent_flared_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
    roofCanopy.position.set(0, roofBaseY, 0);
    animGroup.add(roofCanopy);

    const stripeCount = 3;
    for (let si = 0; si < stripeCount; si++) {
        const sx = (si - 1) * (L.roofW * 0.30);
        const stripeStrip = makeMesh(`tent_roof_stripe_${si + 1}`, makeFlaredRoof(L.roofW * 0.145, L.pitchH + 0.014 * S, L.roofD - 0.04 * S, L.roofThick + 0.018 * S, L.roofSag, { ridgeAxis: 'x' }), matStripe);
        stripeStrip.position.set(sx, roofBaseY + 0.008 * S, 0);
        animGroup.add(stripeStrip);
    }

    const gHalfD = L.wallD * 0.455;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gMesh.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matWood));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.85, 0], [L.rFinial * 0.65, 0.07 * S],
        [L.rFinial * 1.05, 0.16 * S], [L.rFinial * 0.55, 0.25 * S],
        [L.rFinial * 0.28, 0.36 * S], [0, 0.46 * S]
    ], 12);
    for (const [fi, fx] of [[-1, -L.roofW * 0.48], [0, 0], [1, L.roofW * 0.48]]) {
        const fin = makeMesh(`tent_ridge_finial_${fi + 2}`, finialGeo, matBrass);
        fin.position.set(fx, roofBaseY + L.pitchH + 0.13 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const mastBotY = roofBaseY + L.pitchH + 0.12 * S;
    const mastTopY = mastBotY + 1.18 * S;
    const centerMast = markNamedPart(makeStrutBetween('tent_banner_mast', [0, mastBotY, 0], [0, mastTopY, 0], [0.036 * S, 0.024 * S], matWood, { parent: animGroup, embed: 0.06 * S }));
    const mastTip = makeMesh('tent_mast_tip', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.35 }), matBrass);
    mastTip.position.set(0, mastTopY + 0.02 * S, 0);
    animGroup.add(mastTip);

    const pennantGeo = makeSubdividedSheet(0.86 * S, 0.34 * S, 0.022 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    pennantGeo.rotateZ(-Math.PI * 0.5);
    pennantGeo.translate(0.02 * S, mastTopY - 0.22 * S, 0);
    const flagRig = bindAutoSkinByAxis('flag_arena_pennant', pennantGeo, matStripe, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
    });
    markNamedPart(flagRig.mesh);

    const doorH = 1.56 * S;
    const doorW = 1.18 * S;
    const doorD = 0.28 * S;
    const doorFrame = markNamedPart(makeMesh('tent_entry_arch', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, 0.20 * S, 0.02 * S), matWood));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const entryInterior = makeMesh('tent_entry_shadow', makeRoundedBox(doorW - 0.24 * S, doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matInterior, false);
    entryInterior.position.set(0, wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(entryInterior);

    const entryStep = makeMesh('tent_entry_step', makeRoundedBox(doorW + 0.28 * S, 0.09 * S, 0.42 * S, 0.025 * S, 2, 2.5), matWood);
    entryStep.position.set(0, groundY + 0.03 * S, L.wallD * 0.5 + 0.26 * S);
    animGroup.add(entryStep);

    for (const sgn of [-1, 1]) {
        const flapPts = [
            [sgn * (doorW * 0.46), wallBaseY + doorH - 0.04 * S, L.wallD * 0.5 + 0.14 * S],
            [sgn * (doorW * 0.58), wallBaseY + doorH * 0.54, L.wallD * 0.5 + 0.20 * S],
            [sgn * (doorW * 0.52), wallBaseY + 0.12 * S, L.wallD * 0.5 + 0.15 * S]
        ];
        const flapMesh = makeMesh(`tent_entry_flap_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(flapPts, [0.11 * S, 0.13 * S, 0.09 * S], 10, 8), matStripe);
        const tieStrap = makeMesh(`tent_flap_tie_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.5), matLeather);
        tieStrap.position.set(sgn * (doorW * 0.57), wallBaseY + doorH * 0.54, L.wallD * 0.5 + 0.20 * S);
        animGroup.add(flapMesh, tieStrap);
    }

    const plaqueMesh = markNamedPart(makeMesh('tent_heraldic_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matWood));
    plaqueMesh.position.set(0, wallBaseY + doorH + 0.18 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(plaqueMesh);

    const heraldryMat = makeCanvasDecal('mat_arena_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stripe, primaryColor: '#E8BC52', accentColor: pal.canvas
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('tent_crest_decal', plaqueMesh, heraldryMat, [0.46 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const lantArmZ = L.wallD * 0.5 + 0.38 * S;
    makeStrutBetween('entry_lantern_arm', [doorW * 0.54, wallBaseY + doorH + 0.04 * S, L.wallD * 0.5 + 0.06 * S], [doorW * 0.54, wallBaseY + doorH + 0.04 * S, lantArmZ + 0.12 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('entry_lantern_chain', [doorW * 0.54, wallBaseY + doorH + 0.04 * S, lantArmZ + 0.06 * S], [doorW * 0.54, wallBaseY + doorH - 0.16 * S, lantArmZ + 0.06 * S], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCore = markNamedPart(makeMesh('entry_lantern_glass', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(doorW * 0.54, wallBaseY + doorH - 0.27 * S, lantArmZ + 0.06 * S);
    const lanternCap = makeMesh('entry_lantern_cap', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matBrass);
    lanternCap.position.set(doorW * 0.54, wallBaseY + doorH - 0.14 * S, lantArmZ + 0.06 * S);
    const lanternBot = makeMesh('entry_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBot.position.set(doorW * 0.54, wallBaseY + doorH - 0.39 * S, lantArmZ + 0.06 * S);
    animGroup.add(lanternCore, lanternCap, lanternBot);

    const rearFlap = makeMesh('tent_rear_vent_flap', makeRoundedBox(0.96 * S, 0.58 * S, 0.08 * S, 0.02 * S, 2, 2.4), matStripe);
    rearFlap.position.set(0, wallBaseY + 1.18 * S, -(L.wallD * 0.5 + 0.12 * S));
    rearFlap.rotation.x = 0.38;
    animGroup.add(rearFlap);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_vent_prop_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.36 * S, wallBaseY + 0.86 * S, -(L.wallD * 0.5 - 0.02 * S)], [sgn * 0.36 * S, wallBaseY + 1.02 * S, -(L.wallD * 0.5 + 0.22 * S)], 0.018 * S, matWood, { parent: animGroup, embed: 0.025 * S });
    }

    const crateX = clamp(-L.wallW * 0.30, plinthMinX + 0.36 * S, plinthMaxX - 0.36 * S, -L.wallW * 0.30);
    const crateZ = clamp(-(L.wallD * 0.5 + 0.34 * S), plinthMinZ + 0.32 * S, plinthMaxZ - 0.32 * S, -(L.wallD * 0.5 + 0.34 * S));
    const supplyCrate = markNamedPart(makeMesh('camp_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matWood));
    supplyCrate.position.set(crateX, groundY + 0.21 * S, crateZ);
    supplyCrate.rotation.y = (rand() - 0.5) * 0.12;
    const crateBand = makeMesh('camp_crate_strap', makeRoundedBox(0.59 * S, 0.08 * S, 0.49 * S, 0.015 * S, 1, 2.5), matIron);
    crateBand.position.set(crateX, groundY + 0.21 * S, crateZ);
    crateBand.rotation.y = supplyCrate.rotation.y;
    animGroup.add(supplyCrate, crateBand);

    const barrelX = clamp(L.wallW * 0.26, plinthMinX + 0.28 * S, plinthMaxX - 0.28 * S, L.wallW * 0.26);
    const barrelZ = clamp(-(L.wallD * 0.5 + 0.32 * S), plinthMinZ + 0.28 * S, plinthMaxZ - 0.28 * S, -(L.wallD * 0.5 + 0.32 * S));
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.22 * S, 0.15 * S], [0.23 * S, 0.30 * S],
        [0.22 * S, 0.45 * S], [0.18 * S, 0.56 * S], [0, 0.56 * S]
    ], 12);
    const barrel = makeMesh('camp_supply_barrel', barrelGeo, matWood);
    barrel.position.set(barrelX, groundY - 0.01 * S, barrelZ);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const stakeGeo = makeRoundedBox(0.055 * S, 0.26 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    const guyAnchors = [
        [-L.roofW * 0.46, L.roofD * 0.44, -L.wallW * 0.5 - 0.46 * S, L.wallD * 0.5 + 0.46 * S],
        [L.roofW * 0.46, L.roofD * 0.44, L.wallW * 0.5 + 0.46 * S, L.wallD * 0.5 + 0.46 * S],
        [-L.roofW * 0.46, -L.roofD * 0.44, -L.wallW * 0.5 - 0.46 * S, -(L.wallD * 0.5 + 0.46 * S)],
        [L.roofW * 0.46, -L.roofD * 0.44, L.wallW * 0.5 + 0.46 * S, -(L.wallD * 0.5 + 0.46 * S)]
    ];
    for (let gi = 0; gi < guyAnchors.length; gi++) {
        const [ex, ez, rawSx, rawSz] = guyAnchors[gi];
        const sx = clamp(rawSx, plinthMinX + 0.14 * S, plinthMaxX - 0.14 * S, rawSx);
        const sz = clamp(rawSz, plinthMinZ + 0.14 * S, plinthMaxZ - 0.14 * S, rawSz);
        const stake = makeMesh(`tent_stake_${gi + 1}`, stakeGeo, matWood);
        stake.position.set(sx, groundY + 0.08 * S, sz);
        stake.rotation.z = sx > 0 ? -0.26 : 0.26;
        animGroup.add(stake);
        makeStrutBetween(`tent_guy_rope_${gi + 1}`, [ex, roofBaseY + 0.04 * S, ez], [sx, groundY + 0.14 * S, sz], 0.011 * S, matLeather, { parent: animGroup, embed: 0.015 * S });
    }
    stakeGeo.dispose();

    const awningNodes = [];
    if (hasSideAwning) {
        const awnInnerX = L.wallW * 0.5 - 0.04 * S;
        const awnOuterX = clamp(L.wallW * 0.5 + 1.02 * S, plinthMinX + 0.22 * S, plinthMaxX - 0.18 * S, L.wallW * 0.5 + 0.95 * S);
        const awnW = awnOuterX - awnInnerX;
        const awnCenterX = (awnInnerX + awnOuterX) * 0.5;
        const awnD = 2.05 * S;
        const awnRoof = markNamedPart(makeMesh('side_awning_canopy', makeRoundedBox(awnW + 0.18 * S, 0.09 * S, awnD, 0.025 * S, 2, 2.4), matStripe));
        awnRoof.position.set(awnCenterX, wallBaseY + 1.72 * S, 0.05 * S);
        awnRoof.rotation.z = -0.22;
        animGroup.add(awnRoof);
        awningNodes.push(awnRoof);

        for (const sz of [-0.82 * S, 0.92 * S]) {
            const pole = makeStrutBetween(`awning_pole_${sz > 0 ? 'f' : 'b'}`, [awnOuterX - 0.06 * S, groundY - 0.02 * S, sz], [awnOuterX - 0.06 * S, wallBaseY + 1.62 * S, sz], 0.042 * S, matWood, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`awning_brace_${sz > 0 ? 'f' : 'b'}`, [awnOuterX - 0.06 * S, wallBaseY + 1.24 * S, sz], [awnOuterX - 0.42 * S, wallBaseY + 1.66 * S, sz], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            awningNodes.push(pole);
        }

        const bench = makeMesh('camp_side_bench', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.08 * S, 1.22 * S, 0.02 * S, 2, 2.5)), matWood);
        bench.position.set(awnCenterX + 0.04 * S, groundY + 0.36 * S, 0.05 * S);
        animGroup.add(bench);
        for (const bz of [-0.42 * S, 0.52 * S]) {
            const leg = makeMesh(`bench_leg_${bz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.34 * S, 0.36 * S, 0.09 * S, 0.015 * S, 1, 2.5), matWood);
            leg.position.set(awnCenterX + 0.04 * S, groundY + 0.17 * S, bz);
            animGroup.add(leg);
        }
    }

    const rackNodes = [];
    if (hasWeaponRackAndBrazier) {
        const rackX = clamp(-(L.wallW * 0.5 + 0.58 * S), plinthMinX + 0.34 * S, plinthMaxX - 0.34 * S, -(L.wallW * 0.5 + 0.58 * S));
        const rackZ = -0.35 * S;
        for (const rz of [-0.44 * S, 0.44 * S]) {
            const up = makeStrutBetween(`weapon_rack_post_${rz > 0 ? 'f' : 'b'}`, [rackX, groundY - 0.02 * S, rackZ + rz], [rackX, groundY + 1.02 * S, rackZ + rz], 0.038 * S, matWood, { parent: animGroup, embed: 0.025 * S });
            const foot = makeMesh(`weapon_rack_foot_${rz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.42 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5), matWood);
            foot.position.set(rackX, groundY + 0.025 * S, rackZ + rz);
            animGroup.add(foot);
            rackNodes.push(up, foot);
        }
        const barTop = makeStrutBetween('weapon_rack_bar_top', [rackX, groundY + 0.86 * S, rackZ - 0.46 * S], [rackX, groundY + 0.86 * S, rackZ + 0.46 * S], 0.030 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        const barLow = makeStrutBetween('weapon_rack_bar_low', [rackX, groundY + 0.28 * S, rackZ - 0.46 * S], [rackX, groundY + 0.28 * S, rackZ + 0.46 * S], 0.030 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        markNamedPart(barTop);

        const swordBlade = makeMesh('arena_rack_sword_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.78 * S, 0.09 * S, 0.01 * S, 1, 2.6)), matSteel);
        swordBlade.position.set(rackX - 0.08 * S, groundY + 0.62 * S, rackZ - 0.18 * S);
        swordBlade.rotation.z = 0.14;
        const swordGuard = makeMesh('arena_rack_sword_guard', makeRoundedBox(0.06 * S, 0.05 * S, 0.26 * S, 0.015 * S, 1, 2.5), matBrass);
        swordGuard.position.set(rackX - 0.13 * S, groundY + 0.99 * S, rackZ - 0.18 * S);
        swordGuard.rotation.z = 0.14;
        const swordGrip = makeMesh('arena_rack_sword_grip', makeRoundedBox(0.045 * S, 0.20 * S, 0.055 * S, 0.012 * S, 1, 2.5), matLeather);
        swordGrip.position.set(rackX - 0.15 * S, groundY + 1.10 * S, rackZ - 0.18 * S);
        swordGrip.rotation.z = 0.14;
        animGroup.add(swordBlade, swordGuard, swordGrip);

        const shieldGeo = makeLatheProfile([
            [0, 0], [L.rShield, 0.01 * S], [L.rShield, 0.045 * S],
            [L.rShield * 0.86, 0.065 * S], [0, 0.085 * S]
        ], 16);
        shieldGeo.rotateZ(Math.PI * 0.5);
        const shieldMesh = markNamedPart(makeMesh('arena_rack_shield', shieldGeo, matBrass));
        shieldMesh.position.set(rackX - 0.12 * S, groundY + 0.54 * S, rackZ + 0.22 * S);
        shieldMesh.rotation.z = 0.20;
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const shieldDecalMat = makeCanvasDecal('mat_arena_shield_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.stripe, primaryColor: '#F2C964', accentColor: pal.canvas
            });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });
        mountSurfaceDecal('arena_shield_emblem', shieldMesh, shieldDecalMat, [L.rShield * 1.62, L.rShield * 1.62], {
            face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const brazX = clamp(-(L.wallW * 0.5 + 0.56 * S), plinthMinX + L.rBrazier + 0.14 * S, plinthMaxX - L.rBrazier - 0.14 * S, -(L.wallW * 0.5 + 0.56 * S));
        const brazZ = clamp(L.wallD * 0.5 - 0.32 * S, plinthMinZ + L.rBrazier + 0.14 * S, plinthMaxZ - L.rBrazier - 0.14 * S, L.wallD * 0.5 - 0.32 * S);
        const brazY = groundY + 0.52 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.45, 0.02 * S], [L.rBrazier * 0.88, 0.12 * S],
            [L.rBrazier, 0.26 * S], [L.rBrazier * 0.84, 0.26 * S], [L.rBrazier * 0.52, 0.11 * S], [0, 0.09 * S]
        ], 14);
        const brazierBowl = markNamedPart(makeMesh('camp_ember_brazier', bowlGeo, matIron));
        brazierBowl.position.set(brazX, brazY, brazZ);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        for (let li = 0; li < 3; li++) {
            const ang = (li / 3) * Math.PI * 2 + 0.35;
            makeStrutBetween(`brazier_leg_${li + 1}`,
                [brazX + Math.cos(ang) * L.rBrazier * 0.62, brazY + 0.06 * S, brazZ + Math.sin(ang) * L.rBrazier * 0.62],
                [brazX + Math.cos(ang) * L.rBrazier * 0.92, groundY - 0.02 * S, brazZ + Math.sin(ang) * L.rBrazier * 0.92],
                0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        }

        const emberCore = makeMesh('camp_brazier_embers', makeSmoothBlob(L.rBrazier * 0.58, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matGlow, false);
        emberCore.position.set(brazX, brazY + 0.18 * S, brazZ);
        animGroup.add(emberCore);
        rackNodes.push(brazierBowl, barLow);
    }

    addSocket('front_entry', animGroup, [0, groundY, L.wallD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, mastTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + doorH + 0.18 * S, L.wallD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['weapon_melee', 'shield'] });

    addAutoCollider([plinthCurb, tentWalls, roofCanopy], { name: 'col_arena_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (awningNodes.length) {
        addAutoCollider(awningNodes, { name: 'col_arena_side_awning', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (rackNodes.length) {
        addAutoCollider(rackNodes, { name: 'col_arena_rack_brazier', type: 'box', parentNode: animGroup, layer: 'prop' });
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
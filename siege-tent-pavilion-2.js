// Asset: siege_tent_pavilion | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Medieval command pavilion with flared striped canvas canopy, recessed vestibule, guy-ropes, skinned pennants, and camp war gear.

export const meta = {
    id: 'siege_tent_pavilion',
    name: 'Siege Tent Pavilion',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['tent', 'pavilion', 'siege', 'medieval', 'camp', 'command', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_azure', 'iron_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.8, step: 0.2 },
        pavilionStyle: { type: 'select', group: 'structure', default: 'command_awning', options: ['command_awning', 'war_banner', 'field_compact'] },
        hasWarGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Commander Pavilion',
            values: { colorway: 'crimson_gold', accentColor: '', tentWidth: 4.0, pavilionStyle: 'command_awning', hasWarGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Outpost Tent',
            values: { colorway: 'iron_emerald', accentColor: '', tentWidth: 3.4, pavilionStyle: 'field_compact', hasWarGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Pavilion',
            values: { colorway: 'royal_azure', accentColor: '', tentWidth: 4.8, pavilionStyle: 'command_awning', hasWarGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night War Council',
            values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', tentWidth: 4.2, pavilionStyle: 'war_banner', hasWarGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Banner Guard Pavilion',
            values: { colorway: 'royal_azure', accentColor: '#FF9E2C', tentWidth: 4.4, pavilionStyle: 'war_banner', hasWarGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_trebuchet', 'siege_battering_ram', 'war_camp_weapon_rack', 'medieval_supply_wagon'],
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

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_azure', 'iron_emerald'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.4, 4.8, 4.0);
    const pavilionStyle = pick(options.pavilionStyle, ['command_awning', 'war_banner', 'field_compact'], 'command_awning');
    const hasWarGear = options.hasWarGear !== undefined ? Boolean(options.hasWarGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, pavilionStyle, hasWarGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { canvas: '#F3E8D2', primary: '#B8333D', timber: '#6E4726', darkTimber: '#4D3019', brass: '#D4A24C', earth: '#7C6D5A', glow: '#FF9E2C' },
        royal_azure: { canvas: '#F0ECE2', primary: '#2B5EA8', timber: '#6B492A', darkTimber: '#48301B', brass: '#DEB156', earth: '#767063', glow: '#FFB74D' },
        iron_emerald: { canvas: '#EAE4D3', primary: '#2F6E49', timber: '#5C3D22', darkTimber: '#3E2816', brass: '#C89B48', earth: '#6D6B5E', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22 * S;
    const deckH = 0.08 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const wallH = 2.15 * S;
    const roofBaseY = deckTopY + wallH - 0.06 * S;
    const pitchH = 1.65 * S;

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 2.1) * S,
        plinthH,
        plinthD: 5.5 * S,
        deckW: (tentWidth + 0.52) * S,
        deckH,
        deckD: 3.72 * S,
        deckTopY,
        tentW: tentWidth * S,
        wallH,
        tentD: 3.15 * S,
        wallTaper: 0.92,
        roofW: (tentWidth + 0.86) * S,
        roofD: 3.96 * S,
        pitchH,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        roofBaseY,
        ridgeY: roofBaseY + pitchH
    });

    const matEarth = makeMat('mat_pav_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matCanvas = makeMat('mat_pav_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_pav_primary', 'primary_surface', { color: pal.primary, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_pav_darkwood', 'secondary_trim', { color: pal.darkTimber, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matRope = makeMat('mat_pav_rope', 'secondary_trim', { color: '#C5A77B', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matInterior = makeMat('mat_pav_interior', 'secondary_trim', { color: '#261D17', roughness: 0.92, metalness: 0.01 });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matParchment = makeMat('mat_pav_parchment', 'cloth_accent', { color: '#EFE1BE', roughness: 0.78, metalness: 0.02 });
    const matGrass = makeMat('mat_pav_grass', 'primary_surface', { color: '#589A46', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_canvas) matByName.mat_pav_canvas.color.set(p.canvas);
        if (matByName.mat_pav_primary) matByName.mat_pav_primary.color.set(p.primary);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_darkwood) matByName.mat_pav_darkwood.color.set(p.darkTimber);
        if (matByName.mat_pav_brass) matByName.mat_pav_brass.color.set(p.brass);
        if (matByName.mat_pav_earth) matByName.mat_pav_earth.color.set(p.earth);
        if (matByName.mat_pav_glow) {
            matByName.mat_pav_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_glow, g, 0.24);
            setNightEmissive(matByName.mat_pav_glow, g, 1.55);
        }
    });

    const clampPlinthX = (x, halfW) => Math.max(-(L.plinthW * 0.5 - halfW - 0.10 * S), Math.min(L.plinthW * 0.5 - halfW - 0.10 * S, x));
    const clampPlinthZ = (z, halfD) => Math.max(-(L.plinthD * 0.5 - halfD - 0.10 * S), Math.min(L.plinthD * 0.5 - halfD - 0.10 * S, z));

    // 1. Plinth & Timber Floor Deck
    const plinth = markNamedPart(makeMesh('pavilion_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('pavilion_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45), matTimber));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, -0.18 * S);
    animGroup.add(deck);

    const tentCenterZ = -0.18 * S;
    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15 });
    for (const [ti, tx, tz] of [
        [1, L.plinthW * 0.40, -L.plinthD * 0.36],
        [2, -L.plinthW * 0.40, -L.plinthD * 0.35],
        [3, L.plinthW * 0.41, L.plinthD * 0.34],
        [4, -L.plinthW * 0.41, L.plinthD * 0.36]
    ]) {
        const tuft = makeMesh(`camp_turf_${ti}`, tuftGeo, matGrass);
        tuft.position.set(clampPlinthX(tx, 0.32 * S), L.plinthH + 0.08 * S, clampPlinthZ(tz, 0.28 * S));
        tuft.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 2. Main Tapered Canvas Pavilion Body + Heraldic Striped Panels
    const tentWalls = markNamedPart(makeMesh('pavilion_walls', makeRoundedBox(L.tentW, L.wallH, L.tentD, 0.12 * S, 2, 2.35, L.wallTaper), matCanvas));
    tentWalls.position.set(0, L.deckTopY + L.wallH * 0.5 - 0.02 * S, tentCenterZ);
    animGroup.add(tentWalls);

    const wallSlopeZ = Math.atan2(L.tentD * 0.5 * (1 - L.wallTaper), L.wallH);
    const wallSlopeX = Math.atan2(L.tentW * 0.5 * (1 - L.wallTaper), L.wallH);
    const midTaper = 1 - (1 - L.wallTaper) * 0.5;
    const stripeW = 0.46 * S;
    const stripeGeo = makeRoundedBox(stripeW, L.wallH - 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    const sideStripeOffsets = [-0.88 * S, 0, 0.88 * S];
    for (const [si, sz] of sideStripeOffsets.entries()) {
        for (const sgn of [-1, 1]) {
            const st = makeMesh(`side_stripe_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, stripeGeo, matPrimary);
            st.position.set(sgn * (L.tentW * 0.5 * midTaper + 0.015 * S), L.deckTopY + L.wallH * 0.5, tentCenterZ + sz);
            st.rotation.set(0, sgn * Math.PI * 0.5, 0);
            st.rotateX(-wallSlopeX);
            animGroup.add(st);
        }
    }
    const backStripeOffsets = [-L.tentW * 0.30, 0, L.tentW * 0.30];
    for (const [bi, bx] of backStripeOffsets.entries()) {
        const stB = makeMesh(`back_stripe_${bi + 1}`, stripeGeo, matPrimary);
        stB.position.set(bx, L.deckTopY + L.wallH * 0.5, tentCenterZ - L.tentD * 0.5 * midTaper - 0.015 * S);
        stB.rotation.set(0, Math.PI, 0);
        stB.rotateX(-wallSlopeZ);
        animGroup.add(stB);
    }
    stripeGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerPost = makeMesh(`tent_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
            cornerPost.position.set(sx * (L.tentW * 0.47), L.deckTopY + L.wallH * 0.5, tentCenterZ + sz * (L.tentD * 0.47));
            animGroup.add(cornerPost);
        }
    }
    postGeo.dispose();

    // 3. Flared Canvas Roof, Eaves Valance, Gables & Ridge Beam
    const valance = markNamedPart(makeMesh('pavilion_valance', makeRoundedBox(L.tentW + 0.24 * S, 0.26 * S, L.tentD + 0.24 * S, 0.05 * S, 2, 2.4), matPrimary));
    valance.position.set(0, L.roofBaseY - 0.04 * S, tentCenterZ);
    animGroup.add(valance);

    const eaveTrim = makeMesh('pavilion_eave_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.tentW + 0.29 * S, 0.065 * S, L.tentD + 0.29 * S, 0.02 * S, 1, 2.5)), matBrass);
    eaveTrim.position.set(0, L.roofBaseY - 0.15 * S, tentCenterZ);
    animGroup.add(eaveTrim);

    const roofMesh = markNamedPart(makeMesh('pavilion_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
    roofMesh.position.set(0, L.roofBaseY, tentCenterZ);
    animGroup.add(roofMesh);

    const roofBandGeo = makeFlaredRoof(0.62 * S, L.pitchH + 0.025 * S, L.roofD + 0.03 * S, L.roofThick + 0.02 * S, L.roofSag, { ridgeAxis: 'x' });
    for (const [ri, rx] of [-L.tentW * 0.28, 0, L.tentW * 0.28].entries()) {
        const band = makeMesh(`roof_stripe_${ri + 1}`, roofBandGeo, matPrimary);
        band.position.set(rx, L.roofBaseY + 0.015 * S, tentCenterZ);
        animGroup.add(band);
    }
    roofBandGeo.dispose();

    const gHalfD = L.tentD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`pavilion_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPrimary);
        gMesh.position.set(sgn * (L.tentW * 0.43), L.roofBaseY, tentCenterZ);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('pavilion_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.45)), matDarkWood));
    ridgeBeam.position.set(0, L.ridgeY + 0.05 * S, tentCenterZ);
    animGroup.add(ridgeBeam);

    // 4. Twin King-Post Finials & Skinned Fluttering Pennants
    const rFinialPole = 0.045 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFinialPole * 1.45, 0], [rFinialPole * 1.35, 0.10 * S],
        [rFinialPole, 0.16 * S], [rFinialPole * 0.82, 0.92 * S],
        [rFinialPole * 1.65, 1.00 * S], [rFinialPole * 1.85, 1.12 * S],
        [rFinialPole * 1.15, 1.24 * S], [0, 1.34 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.tentW * 0.34);
        const fBaseY = L.ridgeY + 0.04 * S;
        const fPost = markNamedPart(makeMesh(`ridge_finial_${sideTag}`, finialGeo, matBrass));
        fPost.position.set(fx, fBaseY, tentCenterZ);
        animGroup.add(fPost);

        const flagGeo = makeSubdividedSheet(0.88 * S, 0.36 * S, 0.018 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis(`ridge_pennant_${sideTag}`, flagGeo, matPrimary, {
            boneCount: 3, bonePrefix: `flag_${sideTag}`, axis: 'x', parent: animGroup, pinRoot: true
        });
        flagRig.group.position.set(fx + 0.03 * S, fBaseY + 0.88 * S, tentCenterZ);
    }
    finialGeo.dispose();

    // 5. Recessed Front Entrance Vestibule, Parted Curtains & Heraldic Crest
    const frontWallZ = tentCenterZ + L.tentD * 0.5 * midTaper;
    const doorFrame = markNamedPart(makeMesh('pavilion_entrance', makeRecessedPanel(1.38 * S, 1.76 * S, 0.28 * S, 0.13 * S, 0.20 * S, 0.025 * S), matTimber));
    doorFrame.position.set(0, L.deckTopY + 0.88 * S, frontWallZ + 0.06 * S);
    animGroup.add(doorFrame);

    const doorBackdrop = makeMesh('pavilion_entrance_depth', makeRoundedBox(1.10 * S, 1.50 * S, 0.04 * S, 0.01 * S, 1, 2.5), matInterior, false);
    doorBackdrop.position.set(0, L.deckTopY + 0.88 * S, frontWallZ - 0.03 * S);
    animGroup.add(doorBackdrop);

    const rTieRing = 0.055 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curtainGeo = makeTaperedTube([
            [sgn * 0.18 * S, L.deckTopY + 1.68 * S, frontWallZ + 0.15 * S],
            [sgn * 0.52 * S, L.deckTopY + 1.12 * S, frontWallZ + 0.19 * S],
            [sgn * 0.62 * S, L.deckTopY + 0.64 * S, frontWallZ + 0.18 * S],
            [sgn * 0.58 * S, L.deckTopY + 0.06 * S, frontWallZ + 0.16 * S]
        ], [0.09 * S, 0.13 * S, 0.08 * S, 0.12 * S], 10, 10, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 0, 1] });
        const curtain = makeMesh(`entrance_curtain_${tag}`, curtainGeo, matPrimary);
        animGroup.add(curtain);

        const tieRing = makeMesh(`curtain_tie_${tag}`, makeRoundedBox(rTieRing * 2.6, 0.06 * S, rTieRing * 2.2, 0.02 * S, 1, 2.5), matBrass);
        tieRing.position.set(sgn * 0.61 * S, L.deckTopY + 0.66 * S, frontWallZ + 0.19 * S);
        animGroup.add(tieRing);
    }

    const crestPlate = markNamedPart(makeMesh('pavilion_crest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.60 * S, 0.07 * S, 0.025 * S, 2, 2.5)), matDarkWood));
    crestPlate.position.set(0, L.roofBaseY + 0.24 * S, frontWallZ + 0.22 * S);
    crestPlate.rotation.x = -0.18;
    animGroup.add(crestPlate);

    const heraldryMat = makeCanvasDecal('mat_pav_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.primary, primaryColor: '#F3D27A', accentColor: pal.canvas });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('pavilion_front_crest_decal', crestPlate, heraldryMat, [0.44 * S, 0.48 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Rear detail: ventilation hood + rear heraldic badge (back_34 polish)
    const backWallZ = tentCenterZ - L.tentD * 0.5 * midTaper;
    const rearHood = makeMesh('rear_vent_hood', makeRoundedBox(1.06 * S, 0.42 * S, 0.24 * S, 0.04 * S, 2, 2.45), matTimber);
    rearHood.position.set(0, L.deckTopY + 1.56 * S, backWallZ - 0.06 * S);
    rearHood.rotation.x = 0.22;
    animGroup.add(rearHood);
    const rearBadge = makeMesh('rear_heraldic_plate', makeRoundedBox(0.50 * S, 0.52 * S, 0.06 * S, 0.02 * S, 1, 2.5), matDarkWood);
    rearBadge.position.set(0, L.deckTopY + 0.96 * S, backWallZ - 0.04 * S);
    animGroup.add(rearBadge);
    mountSurfaceDecal('pavilion_rear_crest_decal', rearBadge, heraldryMat, [0.40 * S, 0.42 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Guy Ropes & Ground Stakes (Clamped strictly inside plinth)
    const rStake = 0.045 * S;
    const stakeGeo = makeLatheProfile([
        [0, 0], [rStake * 0.55, 0.04 * S], [rStake, 0.28 * S], [rStake * 1.15, 0.34 * S], [0, 0.38 * S]
    ], 8);
    const guyAnchors = [
        [L.tentW * 0.52, tentCenterZ + L.tentD * 0.44, L.tentW * 0.52 + 0.62 * S, tentCenterZ + L.tentD * 0.44 + 0.36 * S],
        [-L.tentW * 0.52, tentCenterZ + L.tentD * 0.44, -(L.tentW * 0.52 + 0.62 * S), tentCenterZ + L.tentD * 0.44 + 0.36 * S],
        [L.tentW * 0.52, tentCenterZ - L.tentD * 0.44, L.tentW * 0.52 + 0.62 * S, tentCenterZ - L.tentD * 0.44 - 0.36 * S],
        [-L.tentW * 0.52, tentCenterZ - L.tentD * 0.44, -(L.tentW * 0.52 + 0.62 * S), tentCenterZ - L.tentD * 0.44 - 0.36 * S],
        [L.tentW * 0.52, tentCenterZ, L.tentW * 0.52 + 0.68 * S, tentCenterZ],
        [-L.tentW * 0.52, tentCenterZ, -(L.tentW * 0.52 + 0.68 * S), tentCenterZ],
        [L.tentW * 0.26, tentCenterZ - L.tentD * 0.52, L.tentW * 0.26, tentCenterZ - L.tentD * 0.52 - 0.66 * S],
        [-L.tentW * 0.26, tentCenterZ - L.tentD * 0.52, -L.tentW * 0.26, tentCenterZ - L.tentD * 0.52 - 0.66 * S]
    ];
    for (const [gi, [ax, az, rawSx, rawSz]] of guyAnchors.entries()) {
        const sx = clampPlinthX(rawSx, 0.14 * S);
        const sz = clampPlinthZ(rawSz, 0.14 * S);
        const stake = makeMesh(`tent_stake_${gi + 1}`, stakeGeo, matDarkWood);
        stake.position.set(sx, L.plinthH - 0.04 * S, sz);
        stake.rotation.z = Math.sign(sx) * -0.22;
        stake.rotation.x = Math.sign(sz - tentCenterZ) * 0.18;
        animGroup.add(stake);
        makeStrutBetween(`guy_rope_${gi + 1}`, [ax, L.roofBaseY - 0.02 * S, az], [sx, L.plinthH + 0.22 * S, sz], 0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }
    stakeGeo.dispose();

    // 7. Structure Knob 1: pavilionStyle ('command_awning' | 'war_banner' | 'field_compact')
    const tableCenterZ = clampPlinthZ(frontWallZ + 1.02 * S, 0.48 * S);
    if (pavilionStyle === 'command_awning') {
        const awningZ = clampPlinthZ(frontWallZ + 0.92 * S, 0.68 * S);
        const awningTopY = L.roofBaseY - 0.12 * S;
        const awningCanopy = markNamedPart(makeMesh('command_awning_canopy', makeRoundedBox(2.26 * S, 0.11 * S, 1.54 * S, 0.03 * S, 2, 2.4), matPrimary));
        awningCanopy.position.set(0, awningTopY, awningZ);
        awningCanopy.rotation.x = 0.14;
        animGroup.add(awningCanopy);

        const awningValance = makeMesh('command_awning_trim', makeRoundedBox(2.30 * S, 0.16 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        awningValance.position.set(0, awningTopY - 0.16 * S, awningZ + 0.74 * S);
        animGroup.add(awningValance);

        const poleZ = clampPlinthZ(awningZ + 0.68 * S, 0.12 * S);
        const rAwningPole = 0.052 * S;
        const awningPoleGeo = makeLatheProfile([
            [0, 0], [rAwningPole * 1.15, 0], [rAwningPole, awningTopY - L.plinthH - 0.02 * S],
            [rAwningPole * 1.5, awningTopY - L.plinthH + 0.06 * S], [0, awningTopY - L.plinthH + 0.24 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const px = clampPlinthX(sgn * 1.02 * S, 0.12 * S);
            const pole = makeMesh(`awning_pole_${sgn > 0 ? 'l' : 'r'}`, awningPoleGeo, matTimber);
            pole.position.set(px, L.plinthH - 0.02 * S, poleZ);
            animGroup.add(pole);
            makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [px, awningTopY - 0.42 * S, poleZ], [px, awningTopY - 0.08 * S, poleZ - 0.42 * S], 0.028 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        }
        awningPoleGeo.dispose();

        // Tactical War Map Table under the awning
        const tableTopY = L.plinthH + 0.72 * S;
        const tableTop = markNamedPart(makeMesh('war_map_table', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.09 * S, 0.74 * S, 0.025 * S, 2, 2.45)), matTimber));
        tableTop.position.set(0, tableTopY, tableCenterZ);
        animGroup.add(tableTop);

        const legGeo = makeRoundedBox(0.09 * S, 0.70 * S, 0.09 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const leg = makeMesh(`map_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matDarkWood);
                leg.position.set(sx * 0.50 * S, L.plinthH + 0.35 * S, tableCenterZ + sz * 0.26 * S);
                animGroup.add(leg);
            }
        }
        legGeo.dispose();

        const mapSheet = makeMesh('war_map_sheet', makeRoundedBox(0.84 * S, 0.022 * S, 0.52 * S, 0.008 * S, 1, 2.6), matParchment);
        mapSheet.position.set(-0.04 * S, tableTopY + 0.056 * S, tableCenterZ);
        mapSheet.rotation.y = 0.06;
        animGroup.add(mapSheet);

        const scrollGeo = makeLatheProfile([[0, -0.18 * S], [0.036 * S, -0.18 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]], 10);
        const scroll1 = makeMesh('war_map_scroll', scrollGeo, matParchment);
        scroll1.position.set(0.46 * S, tableTopY + 0.078 * S, tableCenterZ + 0.04 * S);
        scroll1.rotation.set(Math.PI * 0.5, 0, 0.22);
        animGroup.add(scroll1);
        scrollGeo.dispose();

        addSocket('tabletop_center', animGroup, [0, tableTopY + 0.06 * S, tableCenterZ], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    } else if (pavilionStyle === 'war_banner') {
        const stdZ = clampPlinthZ(frontWallZ + 0.78 * S, 0.24 * S);
        const stdH = 3.25 * S;
        const rStdPole = 0.055 * S;
        const stdPoleGeo = makeLatheProfile([
            [0, 0], [rStdPole * 1.4, 0], [rStdPole, 0.12 * S], [rStdPole * 0.9, stdH - 0.26 * S],
            [rStdPole * 1.6, stdH - 0.18 * S], [0, stdH]
        ], 10);
        const barGeo = makeRoundedBox(0.86 * S, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5);
        const bannerGeo = makeRoundedBox(0.72 * S, 1.32 * S, 0.045 * S, 0.015 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = clampPlinthX(sgn * 1.24 * S, 0.45 * S);
            const sPole = markNamedPart(makeMesh(`war_standard_pole_${tag}`, stdPoleGeo, matDarkWood));
            sPole.position.set(sx, L.plinthH - 0.02 * S, stdZ);
            animGroup.add(sPole);

            const sBar = makeMesh(`war_standard_bar_${tag}`, barGeo, matBrass);
            sBar.position.set(sx, L.plinthH + stdH - 0.54 * S, stdZ + 0.04 * S);
            animGroup.add(sBar);

            const sBanner = markNamedPart(makeMesh(`war_standard_banner_${tag}`, bannerGeo, matPrimary));
            sBanner.position.set(sx, L.plinthH + stdH - 1.24 * S, stdZ + 0.06 * S);
            animGroup.add(sBanner);
            mountSurfaceDecal(`war_standard_decal_${tag}`, sBanner, heraldryMat, [0.54 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
        }
        stdPoleGeo.dispose(); barGeo.dispose(); bannerGeo.dispose();
    }

    // 8. Structure Knob 2: hasWarGear (Asymmetric Brazier, Camp Lantern, Weapon Rack, Supply Barrel)
    if (hasWarGear) {
        // Left-front (+X): Iron Siege Brazier + Camp Lantern Post
        const brazierX = clampPlinthX(L.tentW * 0.42 + 0.42 * S, 0.36 * S);
        const brazierZ = clampPlinthZ(frontWallZ + 0.88 * S, 0.36 * S);
        const rBrazier = 0.28 * S;
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.55, 0], [rBrazier * 0.62, 0.08 * S],
            [rBrazier * 0.35, 0.44 * S], [rBrazier * 0.95, 0.56 * S],
            [rBrazier * 1.08, 0.72 * S], [rBrazier * 0.86, 0.74 * S],
            [rBrazier * 0.72, 0.62 * S], [0, 0.60 * S]
        ], 14);
        const brazier = markNamedPart(makeMesh('siege_brazier', brazierBowlGeo, matIron));
        brazier.position.set(brazierX, L.plinthH - 0.02 * S, brazierZ);
        animGroup.add(brazier);
        brazierBowlGeo.dispose();

        const emberCoal = makeMesh('siege_brazier_embers', makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 }), matGlow, false);
        emberCoal.position.set(brazierX, L.plinthH + 0.68 * S, brazierZ);
        animGroup.add(emberCoal);

        // Camp Lantern Gibbet Post next to entrance left
        const postX = clampPlinthX(L.tentW * 0.36 + 0.22 * S, 0.22 * S);
        const postZ = clampPlinthZ(frontWallZ + 0.30 * S, 0.22 * S);
        const lPostH = 2.08 * S;
        const lPost = markNamedPart(makeMesh('camp_lantern_post', makeRoundedBox(0.11 * S, lPostH, 0.11 * S, 0.02 * S, 1, 2.5), matDarkWood));
        lPost.position.set(postX, L.plinthH + lPostH * 0.5 - 0.02 * S, postZ);
        animGroup.add(lPost);

        const armEndZ = postZ + 0.42 * S;
        const armY = L.plinthH + lPostH - 0.12 * S;
        makeStrutBetween('lantern_gibbet_arm', [postX, armY, postZ], [postX, armY, armEndZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_gibbet_chain', [postX, armY, armEndZ - 0.04 * S], [postX, armY - 0.24 * S, armEndZ - 0.04 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('camp_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanternCap.position.set(postX, armY - 0.26 * S, armEndZ - 0.04 * S);
        const lanternCore = makeMesh('camp_lantern_glow', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(postX, armY - 0.40 * S, armEndZ - 0.04 * S);
        const lanternBase = makeMesh('camp_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        lanternBase.position.set(postX, armY - 0.52 * S, armEndZ - 0.04 * S);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        // Right-front (-X): Weapon & Shield Rack
        const rackX = clampPlinthX(-(L.tentW * 0.40 + 0.46 * S), 0.48 * S);
        const rackZ = clampPlinthZ(frontWallZ + 0.64 * S, 0.34 * S);
        const rackFrame = markNamedPart(makeMesh('siege_weapon_rack', makeRoundedBox(0.86 * S, 0.10 * S, 0.34 * S, 0.02 * S, 1, 2.5), matTimber));
        rackFrame.position.set(rackX, L.plinthH + 0.04 * S, rackZ);
        animGroup.add(rackFrame);

        for (const sgn of [-1, 1]) {
            const rPost = makeMesh(`rack_upright_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 1.06 * S, 0.08 * S, 0.02 * S, 1, 2.5), matDarkWood);
            rPost.position.set(rackX + sgn * 0.36 * S, L.plinthH + 0.54 * S, rackZ);
            animGroup.add(rPost);
        }
        const rackBar = makeMesh('rack_crossbar', makeRoundedBox(0.84 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.5), matTimber);
        rackBar.position.set(rackX, L.plinthH + 0.92 * S, rackZ);
        animGroup.add(rackBar);

        const rShield = 0.26 * S;
        const shieldGeo = makeLatheProfile([
            [0, -0.02 * S], [rShield, -0.02 * S], [rShield, 0.03 * S], [rShield * 0.32, 0.05 * S], [0, 0.09 * S]
        ], 16);
        shieldGeo.rotateX(Math.PI * 0.5);
        const shieldMatDecal = makeCanvasDecal('mat_pav_shield_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.primary, primaryColor: '#F2CC6B', accentColor: pal.canvas });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

        for (const [shi, dx] of [-0.18 * S, 0.18 * S].entries()) {
            const shield = makeMesh(`rack_shield_${shi + 1}`, shieldGeo, matIron);
            shield.position.set(rackX + dx, L.plinthH + 0.56 * S, rackZ + 0.08 * S);
            shield.rotation.x = -0.14;
            animGroup.add(shield);
            mountSurfaceDecal(`rack_shield_decal_${shi + 1}`, shield, shieldMatDecal, [rShield * 1.55, rShield * 1.55], {
                face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
            });
        }
        shieldGeo.dispose();

        // Rear-left (+X, -Z): Siege Supply Barrel & Banded Crate
        const barrelX = clampPlinthX(L.tentW * 0.44 + 0.36 * S, 0.30 * S);
        const barrelZ = clampPlinthZ(tentCenterZ - L.tentD * 0.36, 0.30 * S);
        const rBarrel = 0.24 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.34 * S], [rBarrel * 0.84, 0.68 * S], [0, 0.68 * S]
        ], 14);
        const barrel = markNamedPart(makeMesh('siege_supply_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const crate = makeMesh('siege_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.03 * S, 2, 2.5)), matDarkWood);
        crate.position.set(clampPlinthX(barrelX - 0.12 * S, 0.32 * S), L.plinthH + 0.22 * S, clampPlinthZ(barrelZ - 0.62 * S, 0.32 * S));
        crate.rotation.y = 0.24;
        animGroup.add(crate);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, frontWallZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.18 * S, tentCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.tentW * 0.5 * midTaper - 0.05 * S, L.deckTopY + 1.22 * S, tentCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['shield', 'weapon_melee'] });

    addAutoCollider([plinth, deck, tentWalls], { name: 'col_pavilion_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_pavilion_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
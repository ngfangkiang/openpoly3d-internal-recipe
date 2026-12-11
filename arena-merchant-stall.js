// Asset: arena_merchant_stall | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Miniature vinyl_chibi arena vendor stall with striped tournament canopy, recessed heraldic counter,
// displayed gladiator wares, back-3/4 storage crate & cross-bracing, and optional weapon rack + chained sign.

export const meta = {
    id: 'arena_merchant_stall',
    name: 'Arena Merchant Stall',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['arena', 'merchant', 'stall', 'market', 'colosseum', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_arena', options: ['crimson_arena', 'imperial_gold', 'azure_champion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        awningStyle: { type: 'select', group: 'structure', default: 'peaked', options: ['peaked', 'slanted'] },
        hasWeaponRackAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Arena Stall',
            values: { colorway: 'crimson_arena', accentColor: '', stallWidth: 4.0, awningStyle: 'peaked', hasWeaponRackAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slanted Booth',
            values: { colorway: 'crimson_arena', accentColor: '', stallWidth: 3.4, awningStyle: 'slanted', hasWeaponRackAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Pavilion',
            values: { colorway: 'imperial_gold', accentColor: '', stallWidth: 4.6, awningStyle: 'peaked', hasWeaponRackAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Night Bazaar',
            values: { colorway: 'azure_champion', accentColor: '#FF9E2C', stallWidth: 4.0, awningStyle: 'slanted', hasWeaponRackAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Tent',
            values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', stallWidth: 4.3, awningStyle: 'peaked', hasWeaponRackAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_gladiator_dummy', 'arena_banner_stand', 'arena_weapon_chest', 'arena_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeDiamondBlade, makeVaultedChestBox,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_arena', 'imperial_gold', 'azure_champion'], 'crimson_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 3.4, 4.6, 4.0);
    const awningStyle = pick(options.awningStyle, ['peaked', 'slanted'], 'peaked');
    const hasWeaponRackAndSign = options.hasWeaponRackAndSign !== undefined ? Boolean(options.hasWeaponRackAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, awningStyle, hasWeaponRackAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_arena: { canopyA: '#B8333E', canopyB: '#F4E9D6', stone: '#D7CAB5', stoneTrim: '#8A8379', timber: '#8A5A34', timberDark: '#5B3A20', bronze: '#D4A24C', glow: '#FF9E2C' },
        imperial_gold: { canopyA: '#C78A28', canopyB: '#F7EEDB', stone: '#DCD0BC', stoneTrim: '#8E8476', timber: '#7E502D', timberDark: '#53331C', bronze: '#DFB154', glow: '#FFB838' },
        azure_champion: { canopyA: '#2E5FA8', canopyB: '#F1E9DC', stone: '#D2C8B8', stoneTrim: '#7D8088', timber: '#855835', timberDark: '#563822', bronze: '#CCA04E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_arena;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper || 0.94;
    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.15) * S,
        plinthH: 0.22 * S,
        plinthD: 3.65 * S,
        deckH: 0.09 * S,
        bayW: stallWidth * S,
        bayD: 2.35 * S,
        postX: (stallWidth * 0.5 - 0.18) * S,
        frontPostZ: 0.92 * S,
        backPostZ: -1.06 * S,
        postH: 2.32 * S,
        postW: 0.18 * S,
        counterW: (stallWidth - 0.58) * S,
        counterH: 0.96 * S,
        counterD: 0.72 * S,
        counterZ: 0.88 * S,
        backWallH: 1.48 * S,
        backWallD: 0.24 * S,
        roofW: (stallWidth + 0.76) * S,
        roofD: 3.15 * S,
        pitchH: 1.28 * S,
        roofThick: 0.12 * S,
        roofSag: 0.09 * S,
        hasWeaponRackAndSign: hasWeaponRackAndSign ? 1 : 0
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matStoneTrim = makeMat('mat_stall_stone_trim', 'stone_mineral', { color: pal.stoneTrim, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matTimber = makeMat('mat_stall_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matTimberDark = makeMat('mat_stall_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matCanopyA = makeMat('mat_stall_canopy_a', 'cloth_accent', { color: pal.canopyA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopyB = makeMat('mat_stall_canopy_b', 'primary_surface', { color: pal.canopyB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBronze = makeMat('mat_stall_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matSteel = makeMat('mat_stall_steel', 'metal_hardware', { color: '#BCC6D1', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matPottery = makeMat('mat_stall_pottery', 'primary_surface', { color: '#C4653E', roughness: 0.46, metalness: 0.04 });
    const matPotionRed = makeMat('mat_stall_potion_red', 'glass_clear', { color: '#D9384A', roughness: 0.14, metalness: 0.12 });
    const matPotionBlue = makeMat('mat_stall_potion_blue', 'glass_clear', { color: '#2A9FD6', roughness: 0.14, metalness: 0.12 });
    const matGlow = makeMat('mat_stall_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_arena;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_canopy_a) matByName.mat_stall_canopy_a.color.set(p.canopyA);
        if (matByName.mat_stall_canopy_b) matByName.mat_stall_canopy_b.color.set(p.canopyB);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_stone_trim) matByName.mat_stall_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_stall_timber) matByName.mat_stall_timber.color.set(p.timber);
        if (matByName.mat_stall_timber_dark) matByName.mat_stall_timber_dark.color.set(p.timberDark);
        if (matByName.mat_stall_bronze) matByName.mat_stall_bronze.color.set(p.bronze);
        if (matByName.mat_stall_lantern_glow) {
            matByName.mat_stall_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_stall_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_stall_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Travertine Arena Plinth
    const plinthBase = markNamedPart(makeMesh('stall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneTrim));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckW = L.plinthW - 0.30 * S;
    const deckD = L.plinthD - 0.30 * S;
    const plinthDeck = markNamedPart(makeMesh('stall_plinth_deck', makeRoundedBox(deckW, L.deckH, deckD, 0.04 * S, 2, 2.45), matStone));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthDeck);

    const floorY = L.plinthH + L.deckH - 0.015 * S;

    const frontStep = makeMesh('stall_front_step', makeRoundedBox(1.55 * S, 0.08 * S, 0.32 * S, 0.025 * S, 2, 2.45), matStone);
    frontStep.position.set(0, L.plinthH + 0.025 * S, L.plinthD * 0.5 - 0.22 * S);
    animGroup.add(frontStep);

    // 2. Front Merchant Counter + Recessed Heraldic Apron
    const counterBody = markNamedPart(makeMesh('stall_counter_body', makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.045 * S, 2, 2.45, wallTaper), matTimber));
    counterBody.position.set(0, floorY + L.counterH * 0.5 - 0.015 * S, L.counterZ);
    animGroup.add(counterBody);

    const counterTopH = 0.11 * S;
    const counterTopY = floorY + L.counterH - 0.015 * S + counterTopH * 0.5 - 0.015 * S;
    const counterTop = markNamedPart(makeMesh('stall_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.18 * S, counterTopH, L.counterD + 0.18 * S, 0.032 * S, 2, 2.45)), matTimberDark));
    counterTop.position.set(0, counterTopY, L.counterZ);
    animGroup.add(counterTop);
    const counterSurfaceY = counterTopY + counterTopH * 0.5;

    const counterRecess = makeMesh('stall_counter_front_panel', makeRecessedPanel(L.counterW * 0.62, L.counterH * 0.68, 0.14 * S, 0.07 * S, 0.07 * S, 0.015 * S), matTimberDark);
    counterRecess.position.set(0, floorY + L.counterH * 0.48, L.counterZ + L.counterD * 0.5 + 0.015 * S);
    animGroup.add(counterRecess);

    const crestMat = makeCanvasDecal('mat_stall_arena_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.canopyA, primaryColor: '#F3D27A', accentColor: pal.timberDark });
        ctx2d.strokeStyle = '#F3D27A';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.72);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.moveTo(w * 0.72, h * 0.72);
        ctx2d.lineTo(w * 0.28, h * 0.28);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('stall_counter_emblem', counterRecess, crestMat, [0.48 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Bronze corner studs along counter fascia
    const studGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.04 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [0.22 * S, 0.72 * S]) {
            const stud = makeMesh(`counter_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0.5 * S ? 't' : 'b'}`, studGeo, matBronze);
            stud.position.set(sx * (L.counterW * 0.41), floorY + sy, L.counterZ + L.counterD * 0.5 + 0.012 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 3. Back Display Half-Wall, Rear Cross-Bracing & Inner Shelves (Back-3/4 Polish)
    const backWallW = L.bayW - 0.34 * S;
    const backWall = markNamedPart(makeMesh('stall_back_wall', makeRoundedBox(backWallW, L.backWallH, L.backWallD, 0.04 * S, 2, 2.45, 0.96), matStone));
    backWall.position.set(0, floorY + L.backWallH * 0.5 - 0.015 * S, L.backPostZ);
    animGroup.add(backWall);

    const backWallCap = makeMesh('stall_back_wall_cap', bakeConvexEdgeHighlight(makeRoundedBox(backWallW + 0.10 * S, 0.10 * S, L.backWallD + 0.10 * S, 0.025 * S, 2, 2.45)), matTimberDark);
    backWallCap.position.set(0, floorY + L.backWallH - 0.015 * S + 0.035 * S, L.backPostZ);
    animGroup.add(backWallCap);

    const backRecess = makeMesh('stall_back_recess', makeRecessedPanel(backWallW * 0.68, L.backWallH * 0.62, 0.12 * S, 0.07 * S, 0.06 * S, 0.015 * S, { face: '-z' }), matStoneTrim);
    backRecess.position.set(0, floorY + L.backWallH * 0.48, L.backPostZ - L.backWallD * 0.5 - 0.012 * S);
    animGroup.add(backRecess);

    // Rear timber X-bracing between back posts above back wall
    const rearBraceY0 = floorY + L.backWallH + 0.02 * S;
    const rearBraceY1 = floorY + L.postH - 0.16 * S;
    makeStrutBetween('stall_rear_xbrace_a', [-L.postX + 0.04 * S, rearBraceY0, L.backPostZ], [L.postX - 0.04 * S, rearBraceY1, L.backPostZ], 0.042 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('stall_rear_xbrace_b', [L.postX - 0.04 * S, rearBraceY0, L.backPostZ], [-L.postX + 0.04 * S, rearBraceY1, L.backPostZ], 0.042 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });

    // Inner display shelf mounted on +Z face of back wall
    const shelfY = floorY + 1.06 * S;
    const backShelf = makeMesh('stall_inner_shelf', makeRoundedBox(backWallW * 0.72, 0.07 * S, 0.34 * S, 0.02 * S, 2, 2.5), matTimber);
    backShelf.position.set(0, shelfY, L.backPostZ + L.backWallD * 0.5 + 0.15 * S);
    animGroup.add(backShelf);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * backWallW * 0.26, shelfY - 0.24 * S, L.backPostZ + L.backWallD * 0.5], [sx * backWallW * 0.26, shelfY - 0.02 * S, L.backPostZ + L.backWallD * 0.5 + 0.26 * S], 0.026 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Four Carved Corner Posts, Plinth Collars & Overhead Timber Frame
    const postBaseGeo = makeRoundedBox(L.postW + 0.10 * S, 0.22 * S, L.postW + 0.10 * S, 0.03 * S, 2, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.032 * S, 2, 2.55, 0.94));
    const posts = [];
    for (const [px, sxTag] of [[-L.postX, 'r'], [L.postX, 'l']]) {
        for (const [pz, szTag] of [[L.frontPostZ, 'f'], [L.backPostZ, 'b']]) {
            const pBase = makeMesh(`stall_post_base_${sxTag}_${szTag}`, postBaseGeo, matStoneTrim);
            pBase.position.set(px, floorY + 0.095 * S, pz);
            const post = makeMesh(`stall_post_${sxTag}_${szTag}`, postGeo, matTimber);
            post.position.set(px, floorY + L.postH * 0.5 - 0.015 * S, pz);
            animGroup.add(pBase, post);
            posts.push(post);
        }
    }
    postBaseGeo.dispose();
    postGeo.dispose();

    const topBeamY = floorY + L.postH - 0.08 * S;
    const beamFront = makeMesh('stall_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.24 * S, 0.15 * S, 0.17 * S, 0.028 * S, 2, 2.5)), matTimberDark);
    beamFront.position.set(0, topBeamY, L.frontPostZ);
    const beamBack = makeMesh('stall_beam_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.24 * S, 0.15 * S, 0.17 * S, 0.028 * S, 2, 2.5)), matTimberDark);
    beamBack.position.set(0, topBeamY, L.backPostZ);
    animGroup.add(beamFront, beamBack);

    const sideBeamLen = (L.frontPostZ - L.backPostZ) + 0.36 * S;
    const sideBeamZ = (L.frontPostZ + L.backPostZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const sBeam = makeMesh(`stall_beam_side_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, sideBeamLen, 0.025 * S, 2, 2.5)), matTimberDark);
        sBeam.position.set(sgn * L.postX, topBeamY + 0.022 * S, sideBeamZ);
        animGroup.add(sBeam);
        // Diagonal knee braces on front posts
        makeStrutBetween(`front_knee_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.postX, topBeamY - 0.42 * S, L.frontPostZ], [sgn * (L.postX - 0.42 * S), topBeamY, L.frontPostZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }

    // 5. Striped Tournament Canopy / Awning (Peaked vs Slanted)
    const canopyGroup = makeGroup('stall_canopy_group');
    animGroup.add(canopyGroup);
    const canopyCenterZ = (L.frontPostZ + L.backPostZ) * 0.5 + 0.14 * S;
    let roofTopY = topBeamY + L.pitchH + 0.22 * S;

    if (awningStyle === 'peaked') {
        const roofBaseY = topBeamY + 0.04 * S;
        const mainRoof = markNamedPart(makeMesh('stall_peaked_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanopyA));
        mainRoof.position.set(0, roofBaseY, canopyCenterZ);
        canopyGroup.add(mainRoof);

        // Cream contrast stripes hugging the flared canopy slopes
        const stripeXList = [-L.roofW * 0.32, 0, L.roofW * 0.32];
        const stripeW = L.roofW * 0.145;
        for (const [si, sx] of stripeXList.entries()) {
            const stripeMesh = makeMesh(`stall_canopy_stripe_${si + 1}`, makeFlaredRoof(stripeW, L.pitchH, L.roofD + 0.02 * S, L.roofThick + 0.026 * S, L.roofSag, { ridgeAxis: 'x' }), matCanopyB);
            stripeMesh.position.set(sx, roofBaseY + 0.012 * S, canopyCenterZ);
            canopyGroup.add(stripeMesh);
        }

        // Gable triangular end panels matching flared roof curve
        const gHalfD = (L.frontPostZ - L.backPostZ) * 0.52;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.10 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`stall_canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanopyB);
            gMesh.position.set(sgn * (L.postX - 0.04 * S), roofBaseY, canopyCenterZ);
            canopyGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Ridge pole & twin bronze finials
        const ridgeY = roofBaseY + L.pitchH + 0.08 * S;
        const ridgePole = makeMesh('stall_ridge_pole', makeRoundedBox(L.roofW + 0.24 * S, 0.13 * S, 0.14 * S, 0.035 * S, 2, 2.5), matTimberDark);
        ridgePole.position.set(0, ridgeY, canopyCenterZ);
        canopyGroup.add(ridgePole);

        const finialGeo = makeLatheProfile([[0, 0], [0.06 * S, 0.02 * S], [0.085 * S, 0.09 * S], [0.045 * S, 0.17 * S], [0.015 * S, 0.24 * S], [0, 0.26 * S]], 12);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`stall_roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBronze);
            fin.position.set(sgn * (L.roofW * 0.48), ridgeY + 0.04 * S, canopyCenterZ);
            canopyGroup.add(fin);
        }
        finialGeo.dispose();
        roofTopY = ridgeY + 0.30 * S;
    } else {
        // Slanted mono-pitch striped awning
        const tiltRad = 0.24;
        const awningPivotY = topBeamY + 0.34 * S;
        const stripeCount = 7;
        const panelW = (L.roofW - 0.06 * S) / stripeCount;
        const panelGeo = makeRoundedBox(panelW - 0.012 * S, 0.10 * S, L.roofD, 0.025 * S, 2, 2.45);
        for (let i = 0; i < stripeCount; i++) {
            const px = -L.roofW * 0.5 + 0.03 * S + panelW * (i + 0.5);
            const matStripe = i % 2 === 0 ? matCanopyA : matCanopyB;
            const panel = makeMesh(`stall_slanted_panel_${i + 1}`, panelGeo, matStripe);
            panel.position.set(px, awningPivotY, canopyCenterZ);
            panel.rotation.x = tiltRad;
            canopyGroup.add(panel);
        }
        panelGeo.dispose();

        // Rear support risers for slanted awning
        for (const sgn of [-1, 1]) {
            const riser = makeMesh(`stall_slanted_riser_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.58 * S, 0.14 * S, 0.025 * S, 2, 2.5), matTimberDark);
            riser.position.set(sgn * L.postX, topBeamY + 0.28 * S, L.backPostZ);
            canopyGroup.add(riser);
        }
        const rearHeader = makeMesh('stall_slanted_rear_header', makeRoundedBox(L.roofW + 0.12 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5), matBronze);
        rearHeader.position.set(0, topBeamY + 0.62 * S, L.backPostZ);
        canopyGroup.add(rearHeader);
        roofTopY = topBeamY + 0.72 * S;
    }

    // Scalloped front awning valance (shared visual signature)
    const valPts = [];
    const valHalfW = L.roofW * 0.46;
    const scallopCount = 6;
    valPts.push([-valHalfW, 0.14 * S], [valHalfW, 0.14 * S]);
    for (let k = scallopCount; k >= 0; k--) {
        const vx = -valHalfW + (k / scallopCount) * valHalfW * 2;
        valPts.push([vx, 0.02 * S]);
        if (k > 0) {
            const midX = vx - (valHalfW * 2) / (scallopCount * 2);
            valPts.push([midX, -0.09 * S]);
        }
    }
    const valanceGeo = makeBeveledExtrude(valPts, 0.045 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const frontValance = markNamedPart(makeMesh('stall_front_valance', valanceGeo, matCanopyA));
    frontValance.position.set(0, topBeamY - 0.12 * S, canopyCenterZ + L.roofD * 0.46);
    canopyGroup.add(frontValance);
    valanceGeo.dispose();

    // 6. Countertop Merchandise: Strongbox, Potions & Display Buckler
    const coinChest = markNamedPart(makeMesh('stall_coin_chest', makeVaultedChestBox(0.46 * S, 0.50 * S, 0.28 * S, 0.30 * S, 0.34 * S, 0.09 * S), matTimberDark));
    coinChest.position.set(L.counterW * 0.28, counterSurfaceY + 0.13 * S, L.counterZ - 0.04 * S);
    coinChest.rotation.y = -0.22;
    animGroup.add(coinChest);

    const chestBand = makeMesh('stall_coin_chest_clasp', makeRoundedBox(0.10 * S, 0.12 * S, 0.04 * S, 0.015 * S, 1, 2.5), matBronze);
    chestBand.position.set(L.counterW * 0.28 - 0.03 * S, counterSurfaceY + 0.17 * S, L.counterZ + 0.11 * S);
    chestBand.rotation.y = -0.22;
    animGroup.add(chestBand);

    // Watertight potion flasks on counter left
    const flaskGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0.01 * S], [0.095 * S, 0.08 * S], [0.068 * S, 0.15 * S],
        [0.032 * S, 0.19 * S], [0.038 * S, 0.23 * S], [0.046 * S, 0.245 * S], [0, 0.25 * S]
    ], 12);
    const corkGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.005 * S], [0.034 * S, 0.05 * S], [0, 0.055 * S]], 8);
    const potionPositions = [
        [-L.counterW * 0.33, L.counterZ + 0.06 * S, matPotionRed],
        [-L.counterW * 0.22, L.counterZ - 0.08 * S, matPotionBlue],
        [-L.counterW * 0.15, L.counterZ + 0.10 * S, matPotionRed]
    ];
    for (const [pi, [px, pz, pMat]] of potionPositions.entries()) {
        const bottle = makeMesh(`stall_potion_${pi + 1}`, flaskGeo, pMat);
        bottle.position.set(px, counterSurfaceY - 0.008 * S, pz);
        const cork = makeMesh(`stall_potion_cork_${pi + 1}`, corkGeo, matTimber);
        cork.position.set(px, counterSurfaceY + 0.235 * S, pz);
        animGroup.add(bottle, cork);
    }
    flaskGeo.dispose();
    corkGeo.dispose();

    // Display Buckler Shield on wooden easel at counter center-left
    const bucklerX = 0.06 * S;
    const bucklerStand = makeMesh('stall_buckler_stand', makeRoundedBox(0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5), matTimberDark);
    bucklerStand.position.set(bucklerX, counterSurfaceY + 0.04 * S, L.counterZ - 0.02 * S);
    animGroup.add(bucklerStand);

    const bucklerGeo = makeLatheProfile([
        [0, -0.025 * S], [0.21 * S, -0.025 * S], [0.225 * S, 0], [0.21 * S, 0.032 * S], [0.065 * S, 0.055 * S], [0, 0.075 * S]
    ], 18);
    const bucklerMesh = markNamedPart(makeMesh('stall_display_buckler', bucklerGeo, matBronze));
    bucklerMesh.position.set(bucklerX, counterSurfaceY + 0.24 * S, L.counterZ + 0.02 * S);
    bucklerMesh.rotation.set(Math.PI * 0.5 - 0.24, 0.12, 0);
    animGroup.add(bucklerMesh);
    bucklerGeo.dispose();

    const bucklerDecalMat = makeCanvasDecal('mat_stall_buckler_motif', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.canopyA;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F3D27A';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F3D27A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('stall_buckler_decal', bucklerMesh, bucklerDecalMat, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 7. Back Shelf Amphorae & Rear Plinth Supply Crate (Strictly Clamped Inside Plinth)
    const amphoraGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.015 * S], [0.16 * S, 0.14 * S], [0.18 * S, 0.30 * S],
        [0.12 * S, 0.42 * S], [0.065 * S, 0.50 * S], [0.095 * S, 0.56 * S], [0, 0.565 * S]
    ], 14);
    for (const [ai, ax, az, sc] of [
        [1, L.postX - 0.46 * S, L.backPostZ + 0.48 * S, 1.0],
        [2, L.postX - 0.84 * S, L.backPostZ + 0.54 * S, 0.78]
    ]) {
        const amp = makeMesh(`stall_amphora_${ai}`, amphoraGeo, matPottery);
        amp.position.set(ax, floorY - 0.012 * S, az);
        amp.scale.set(sc, sc, sc);
        amp.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(amp);
    }
    amphoraGeo.dispose();

    // Small pottery jars on inner back shelf
    const jarGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0.01 * S], [0.10 * S, 0.10 * S], [0.072 * S, 0.18 * S], [0.085 * S, 0.22 * S], [0, 0.225 * S]
    ], 10);
    for (const [ji, jx] of [-0.55 * S, 0, 0.52 * S].entries()) {
        const jar = makeMesh(`stall_shelf_jar_${ji + 1}`, jarGeo, ji === 1 ? matBronze : matPottery);
        jar.position.set(jx, shelfY + 0.03 * S, L.backPostZ + L.backWallD * 0.5 + 0.15 * S);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    // Rear-left wooden supply crate seated solidly on plinth deck (adds Back-3/4 depth)
    const crateX = -L.postX + 0.48 * S;
    const crateZ = L.backPostZ + 0.46 * S;
    const supplyCrate = makeMesh('stall_supply_crate', makeRecessedPanel(0.62 * S, 0.52 * S, 0.56 * S, 0.07 * S, 0.05 * S, 0.02 * S), matTimber);
    supplyCrate.position.set(crateX, floorY + 0.25 * S, crateZ);
    supplyCrate.rotation.y = 0.18;
    animGroup.add(supplyCrate);

    // 8. Hanging Arena Lantern (Front-Right Beam, Localized Emissive Core)
    const lanX = L.postX - 0.36 * S;
    const lanZ = L.frontPostZ + 0.24 * S;
    makeStrutBetween('stall_lantern_chain', [lanX, topBeamY - 0.04 * S, lanZ], [lanX, topBeamY - 0.34 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCap = makeMesh('stall_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0.01 * S], [0.08 * S, 0.08 * S], [0, 0.10 * S]], 10), matBronze);
    lanCap.position.set(lanX, topBeamY - 0.42 * S, lanZ);
    const lanCore = markNamedPart(makeMesh('stall_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.04 * S, 2, 2.4), matGlow, false));
    lanCore.position.set(lanX, topBeamY - 0.52 * S, lanZ);
    const lanBase = makeMesh('stall_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.018 * S, 1, 2.5), matBronze);
    lanBase.position.set(lanX, topBeamY - 0.63 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBase);

    // 9. Optional Hero Asymmetric Attachments: Side Weapon Rack, Chained Signboard & Corner Brazier
    if (hasWeaponRackAndSign) {
        // Left-side weapon rack clamped strictly inside plinth deck
        const rackX = Math.max(-(deckW * 0.5 - 0.26 * S), -(L.postX + 0.26 * S));
        const rackZ = 0.04 * S;
        const rackBase = makeMesh('stall_weapon_rack_base', makeRoundedBox(0.38 * S, 0.08 * S, 0.96 * S, 0.022 * S, 2, 2.5), matTimberDark);
        rackBase.position.set(rackX, floorY + 0.03 * S, rackZ);
        animGroup.add(rackBase);

        for (const sz of [-0.38 * S, 0.38 * S]) {
            const upright = makeMesh(`weapon_rack_post_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.08 * S, 1.06 * S, 0.08 * S, 0.018 * S, 1, 2.5), matTimber);
            upright.position.set(rackX, floorY + 0.56 * S, rackZ + sz);
            animGroup.add(upright);
        }
        makeStrutBetween('weapon_rack_bar_top', [rackX, floorY + 0.94 * S, rackZ - 0.40 * S], [rackX, floorY + 0.94 * S, rackZ + 0.40 * S], 0.032 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('weapon_rack_bar_mid', [rackX, floorY + 0.50 * S, rackZ - 0.40 * S], [rackX, floorY + 0.50 * S, rackZ + 0.40 * S], 0.028 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });

        // Twin Arena Gladius Swords seated in the rack
        const bladeGeo = makeDiamondBlade(0.68 * S, 0.085 * S, 0.072 * S, 0.022 * S, 0.24);
        const guardGeo = makeRoundedBox(0.05 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.5);
        const gripGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.036 * S, 0.012 * S, 1, 2.5);
        for (const [gi, gz] of [-0.18 * S, 0.16 * S].entries()) {
            const swGroup = makeGroup(`arena_gladius_${gi + 1}`);
            swGroup.position.set(rackX + 0.02 * S, floorY + 0.10 * S, rackZ + gz);
            swGroup.rotation.z = -0.08 + gi * 0.05;
            const blade = makeMesh(`gladius_blade_${gi + 1}`, bladeGeo, matSteel);
            blade.position.set(0, 0.24 * S, 0);
            const guard = makeMesh(`gladius_guard_${gi + 1}`, guardGeo, matBronze);
            guard.position.set(0, 0.22 * S, 0);
            const grip = makeMesh(`gladius_grip_${gi + 1}`, gripGeo, matTimberDark);
            grip.position.set(0, 0.12 * S, 0);
            swGroup.add(blade, guard, grip);
            animGroup.add(swGroup);
        }
        bladeGeo.dispose();
        guardGeo.dispose();
        gripGeo.dispose();

        // Hanging Iron-Chained Merchant Signboard on right-front post (clamped inside plinth footprint)
        const signArmEndX = Math.min(L.plinthW * 0.5 - 0.14 * S, L.postX + 0.68 * S);
        const signCenterX = (L.postX + signArmEndX) * 0.5 + 0.08 * S;
        const signArmY = topBeamY - 0.18 * S;
        makeStrutBetween('stall_sign_bracket', [L.postX, signArmY, L.frontPostZ], [signArmEndX, signArmY, L.frontPostZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('stall_sign_brace', [L.postX, signArmY - 0.32 * S, L.frontPostZ], [signCenterX, signArmY, L.frontPostZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signBoard = markNamedPart(makeMesh('stall_hanging_sign', makeRoundedBox(0.56 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimberDark));
        signBoard.position.set(signCenterX, signArmY - 0.40 * S, L.frontPostZ);
        animGroup.add(signBoard);

        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`stall_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signCenterX + dx, signArmY, L.frontPostZ], [signCenterX + dx, signArmY - 0.20 * S, L.frontPostZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_stall_sign_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2F2218';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = w * 0.04;
            ctx2d.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
            ctx2d.fillStyle = '#F5DF98';
            ctx2d.font = `bold ${Math.round(h * 0.28)}px serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ARENA', w * 0.5, h * 0.38, w * 0.78);
            ctx2d.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
            ctx2d.fillStyle = pal.canopyA;
            ctx2d.fillText('ARMORY', w * 0.5, h * 0.68, w * 0.78);
        }, { width: 512, height: 384, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('stall_sign_front_decal', signBoard, signDecalMat, [0.46 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('stall_sign_back_decal', signBoard, signDecalMat, [0.46 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

        // Front-Left Corner Bronze Brazier (Clamped strictly inside plinth)
        const brazX = Math.max(-(deckW * 0.5 - 0.24 * S), -(L.postX + 0.14 * S));
        const brazZ = Math.min(deckD * 0.5 - 0.24 * S, L.frontPostZ + 0.34 * S);
        const brazPed = makeMesh('stall_brazier_pedestal', makeLatheProfile([
            [0, 0], [0.18 * S, 0.015 * S], [0.14 * S, 0.10 * S], [0.09 * S, 0.38 * S],
            [0.21 * S, 0.52 * S], [0.23 * S, 0.64 * S], [0.17 * S, 0.64 * S], [0, 0.54 * S]
        ], 12), matBronze);
        brazPed.position.set(brazX, floorY - 0.012 * S, brazZ);
        const brazEmber = makeMesh('stall_brazier_embers', makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.05 * S, 2, 2.3), matGlow, false);
        brazEmber.position.set(brazX, floorY + 0.60 * S, brazZ);
        animGroup.add(brazPed, brazEmber);
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, L.plinthD * 0.5 + 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, canopyCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterSurfaceY + 0.01 * S, L.counterZ], [0, 0, 0], { accepts: ['weapon_melee', 'shield', 'pickup', 'prop_small'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_stall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([counterBody, counterTop, backWall, ...posts], { name: 'col_stall_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyGroup, { name: 'col_stall_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
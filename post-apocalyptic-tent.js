// Asset: post_apocalyptic_tent | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'post_apocalyptic_tent',
    name: 'Post-Apocalyptic Survivor Tent',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tent', 'shelter', 'camp', 'post_apocalyptic', 'wasteland', 'survivor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_olive', options: ['rust_olive', 'desert_sand', 'toxic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        hasScrapArmorAndAntenna: { type: 'boolean', group: 'structure', default: true },
        hasCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Wasteland Outpost Tent',
            values: { colorway: 'rust_olive', accentColor: '', tentWidth: 3.6, hasScrapArmorAndAntenna: true, hasCampGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Bivouac',
            values: { colorway: 'desert_sand', accentColor: '', tentWidth: 3.0, hasScrapArmorAndAntenna: false, hasCampGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Command Tent',
            values: { colorway: 'rust_olive', accentColor: '', tentWidth: 4.4, hasScrapArmorAndAntenna: true, hasCampGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Camp',
            values: { colorway: 'toxic_slate', accentColor: '#FF9E2C', tentWidth: 3.8, hasScrapArmorAndAntenna: true, hasCampGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nomad Supply Shelter',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', tentWidth: 4.0, hasScrapArmorAndAntenna: false, hasCampGear: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'post_apocalyptic_watchtower',
        'post_apocalyptic_scrap_barricade',
        'post_apocalyptic_barrel_stove',
        'post_apocalyptic_water_purifier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_olive', 'desert_sand', 'toxic_slate'], 'rust_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.0, 4.4, 3.6);
    const hasScrapArmorAndAntenna = options.hasScrapArmorAndAntenna !== undefined ? Boolean(options.hasScrapArmorAndAntenna) : true;
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, tentWidth, hasScrapArmorAndAntenna, hasCampGear, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_olive: {
            canvas: '#5B6849', patch: '#8A6D4B', sandbag: '#9C8A6E',
            earth: '#6C5D4E', scrap: '#7D4B34', wood: '#6E4A2E',
            iron: '#3E434B', brass: '#C99848', barrel: '#9E3E32', glow: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#B59668', patch: '#7E5A3C', sandbag: '#C4AF8B',
            earth: '#8A7154', scrap: '#8C5236', wood: '#7A5434',
            iron: '#45484E', brass: '#D4A24C', barrel: '#3D6A7E', glow: '#FFB84A'
        },
        toxic_slate: {
            canvas: '#4D5A5E', patch: '#6B624C', sandbag: '#7E7A70',
            earth: '#565856', scrap: '#6B483B', wood: '#584130',
            iron: '#353B42', brass: '#B89448', barrel: '#4A7A4E', glow: '#FF8C2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.35) * S,
        plinthH: 0.22 * S,
        plinthD: 4.55 * S,
        tentW: tentWidth * S,
        tentD: 2.75 * S,
        wallH: 1.05 * S,
        canopyW: (tentWidth + 0.56) * S,
        canopyD: 3.35 * S,
        pitchH: 1.48 * S,
        canopyThick: 0.11 * S,
        roofSag: (roleProfile.roofSag || 0.11) * S,
        awningD: 0.92 * S,
        rPipe: 0.042 * S,
        rRope: 0.015 * S,
        rStake: 0.032 * S,
        rDrum: 0.27 * S,
        rLantern: 0.11 * S,
        rDish: 0.24 * S
    });

    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPatch = makeMat('mat_tent_patch', 'cloth_accent', {
        color: pal.patch, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matSandbag = makeMat('mat_tent_sandbag', 'secondary_trim', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matScrap = makeMat('mat_tent_scrap', 'metal_hardware', {
        color: pal.scrap, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBarrel = makeMat('mat_tent_barrel', 'secondary_trim', {
        color: pal.barrel, roughness: 0.50, metalness: 0.34, hdrMetalness: 0.62, weathering: 'subtle'
    });
    const matInteriorDark = makeMat('mat_tent_interior', 'secondary_trim', {
        color: '#2B241E', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tent_beacon', 'emissive_core', {
        color: '#FF4E3B', roughness: 0.16, metalness: 0.08,
        emissive: '#FF4E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF4E3B', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF4E3B', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_patch) matByName.mat_tent_patch.color.set(p.patch);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_scrap) matByName.mat_tent_scrap.color.set(p.scrap);
        if (matByName.mat_tent_iron) matByName.mat_tent_iron.color.set(p.iron);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_barrel) matByName.mat_tent_barrel.color.set(p.barrel);
        if (matByName.mat_tent_lantern_glow) {
            matByName.mat_tent_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_tent_lantern_glow, g, 1.65);
        }
    });

    // 1. Grounded Wasteland Diorama Plinth & Stepped Groundsheet
    const plinth = markNamedPart(makeMesh(
        'tent_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH - 0.015 * S;
    const tentCenterZ = -0.18 * S;
    const groundsheet = makeMesh(
        'tent_groundsheet',
        makeRoundedBox(L.tentW + 0.16 * S, 0.06 * S, L.tentD + 0.24 * S, 0.02 * S, 2, 2.4),
        matInteriorDark
    );
    groundsheet.position.set(0, floorY + 0.03 * S, tentCenterZ);
    animGroup.add(groundsheet);

    // 2. Primary Tapered Canvas Lower Body & Recessed Front Vestibule
    const wallBaseY = floorY + 0.03 * S;
    const tentBody = markNamedPart(makeMesh(
        'tent_lower_body',
        makeRoundedBox(L.tentW, L.wallH, L.tentD, 0.06 * S, 2, 2.45, 0.92),
        matCanvas
    ));
    tentBody.position.set(0, wallBaseY + L.wallH * 0.5, tentCenterZ);
    animGroup.add(tentBody);

    const frontWallZ = tentCenterZ + L.tentD * 0.5;
    const rearWallZ = tentCenterZ - L.tentD * 0.5;

    // Deep recessed front vestibule portal (proud of tapered lower body)
    const entryW = Math.min(1.48 * S, L.tentW * 0.48);
    const entryH = 1.24 * S;
    const entryFrame = markNamedPart(makeMesh(
        'tent_entry_frame',
        makeRecessedPanel(entryW, entryH, 0.30 * S, 0.11 * S, 0.22 * S, 0.02 * S),
        matWood
    ));
    entryFrame.position.set(0, wallBaseY + entryH * 0.5 - 0.02 * S, frontWallZ + 0.04 * S);
    animGroup.add(entryFrame);

    // Cozy recessed interior backing & rolled sleeping bedroll visible inside entry
    const entryBack = makeMesh(
        'tent_entry_backing',
        makeRoundedBox(entryW - 0.24 * S, entryH - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matInteriorDark
    );
    entryBack.position.set(0, wallBaseY + entryH * 0.5 - 0.02 * S, frontWallZ - 0.04 * S);
    animGroup.add(entryBack);

    const bedrollGeo = makeLatheProfile([
        [0, -0.34 * S], [0.13 * S, -0.34 * S], [0.14 * S, -0.26 * S],
        [0.135 * S, 0.26 * S], [0.13 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    const bedroll = makeMesh('tent_interior_bedroll', bedrollGeo, matPatch);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(-0.08 * S, wallBaseY + 0.15 * S, frontWallZ + 0.05 * S);
    animGroup.add(bedroll);

    // Rolled canvas entrance flaps tied back on left & right of portal
    const flapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.125 * S, 0.12 * S],
        [0.115 * S, entryH - 0.12 * S], [0.10 * S, entryH], [0, entryH]
    ], 10);
    const strapGeo = makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.018 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const flap = makeMesh(`tent_flap_roll_${tag}`, flapGeo, matPatch);
        flap.position.set(sx * (entryW * 0.5 + 0.06 * S), wallBaseY - 0.01 * S, frontWallZ + 0.15 * S);
        flap.rotation.z = -sx * 0.07;
        animGroup.add(flap);

        const strap = makeMesh(`tent_flap_strap_${tag}`, strapGeo, matBrass);
        strap.position.set(sx * (entryW * 0.5 + 0.05 * S), wallBaseY + entryH * 0.48, frontWallZ + 0.15 * S);
        animGroup.add(strap);
    }
    flapGeo.dispose();
    strapGeo.dispose();

    // 3. Flared Canvas Roof Canopy, Watertight Gables & Salvaged Ridge Beam
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh(
        'tent_flared_canopy',
        makeFlaredRoof(L.canopyW, L.pitchH, L.canopyD, L.canopyThick, L.roofSag, { ridgeAxis: 'x' }),
        matCanvas
    ));
    roofMesh.position.set(0, roofBaseY, tentCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh(
        'tent_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.26 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.5)),
        matIron
    ));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, tentCenterZ);
    animGroup.add(ridgeBeam);

    // Ridge pole end-caps & tarp lashings
    const lashGeo = makeRoundedBox(0.10 * S, 0.20 * S, 0.22 * S, 0.025 * S, 1, 2.5);
    for (const lx of [-L.canopyW * 0.36, 0, L.canopyW * 0.36]) {
        const lash = makeMesh(`tent_ridge_lashing_${lx < 0 ? 'r' : lx > 0 ? 'l' : 'c'}`, lashGeo, matBrass);
        lash.position.set(lx, roofBaseY + L.pitchH + 0.05 * S, tentCenterZ);
        animGroup.add(lash);
    }
    lashGeo.dispose();

    // Watertight left & right gable walls matching evalFlaredRoofY(..., 'x') + 0.03*S embed
    const gHalfD = L.tentD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.45, gz, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sx * (L.tentW * 0.44), roofBaseY, tentCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Contrasting stitched tarp patch on roof front-right and rear-left (top_down & back_34 visual interest)
    const patchSlopeAng = Math.atan2(L.pitchH, L.canopyD * 0.5);
    const roofPatchF = makeMesh(
        'tent_roof_patch_front',
        makeRoundedBox(0.95 * S, 0.05 * S, 0.72 * S, 0.015 * S, 2, 2.4),
        matPatch
    );
    const patchFZ = tentCenterZ + L.canopyD * 0.22;
    const patchFY = roofBaseY + evalFlaredRoofY(-L.tentW * 0.22, L.canopyD * 0.22, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') + 0.06 * S;
    roofPatchF.position.set(-L.tentW * 0.22, patchFY, patchFZ);
    roofPatchF.rotation.set(patchSlopeAng * 0.88, 0.04, 0);
    animGroup.add(roofPatchF);

    const roofPatchB = makeMesh(
        'tent_roof_patch_back',
        makeRoundedBox(1.12 * S, 0.05 * S, 0.76 * S, 0.015 * S, 2, 2.4),
        matPatch
    );
    const patchBZ = tentCenterZ - L.canopyD * 0.22;
    const patchBY = roofBaseY + evalFlaredRoofY(L.tentW * 0.18, -L.canopyD * 0.22, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') + 0.06 * S;
    roofPatchB.position.set(L.tentW * 0.18, patchBY, patchBZ);
    roofPatchB.rotation.set(-patchSlopeAng * 0.88, -0.05, 0);
    animGroup.add(roofPatchB);

    // Rear shuttered ventilation window (back_34 detail)
    const rearWin = makeMesh(
        'tent_rear_vent_frame',
        makeRecessedPanel(0.86 * S, 0.52 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S),
        matWood
    );
    rearWin.position.set(0, wallBaseY + 0.62 * S, rearWallZ - 0.02 * S);
    rearWin.rotation.y = Math.PI;
    animGroup.add(rearWin);

    const rearWinGlow = makeMesh(
        'tent_rear_vent_glow',
        makeRoundedBox(0.68 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    rearWinGlow.position.set(0, wallBaseY + 0.62 * S, rearWallZ - 0.01 * S);
    animGroup.add(rearWinGlow);

    // 4. Front Salvaged Pipe Porch Awning & Hanging Storm Lantern
    const awningZ = frontWallZ + L.awningD * 0.5 + 0.10 * S;
    const awningY = wallBaseY + entryH + 0.12 * S;
    const porchAwning = markNamedPart(makeMesh(
        'tent_porch_awning',
        makeRoundedBox(entryW + 0.62 * S, 0.09 * S, L.awningD, 0.025 * S, 2, 2.4),
        matPatch
    ));
    porchAwning.position.set(0, awningY, awningZ);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    const poleHalfX = entryW * 0.5 + 0.20 * S;
    const poleFrontZ = Math.min(L.plinthD * 0.5 - 0.18 * S, frontWallZ + L.awningD + 0.02 * S);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `porch_pipe_${tag}`,
            [sx * poleHalfX, floorY, poleFrontZ],
            [sx * poleHalfX, awningY - 0.08 * S, poleFrontZ - 0.04 * S],
            L.rPipe, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `porch_brace_${tag}`,
            [sx * poleHalfX, awningY - 0.42 * S, frontWallZ],
            [sx * poleHalfX, awningY - 0.10 * S, poleFrontZ - 0.05 * S],
            L.rPipe * 0.72, matIron, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Hanging storm lantern bridged by chain to porch awning
    const lanternZ = frontWallZ + 0.52 * S;
    const lanternTopY = awningY - 0.10 * S;
    const lanternY = lanternTopY - 0.28 * S;
    makeStrutBetween('lantern_chain', [0, lanternTopY + 0.04 * S, lanternZ], [0, lanternY + 0.12 * S, lanternZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 1.15, 0.04 * S],
        [L.rLantern * 0.42, 0.12 * S], [0, 0.14 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('tent_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternY + 0.05 * S, lanternZ);
    animGroup.add(lanternCap);

    const lanternGlassGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rLantern * 0.78, -0.09 * S], [L.rLantern * 0.92, 0],
        [L.rLantern * 0.78, 0.09 * S], [0, 0.09 * S]
    ], 10);
    const lanternGlass = markNamedPart(makeMesh('tent_lantern_glass', lanternGlassGeo, matGlow, false));
    lanternGlass.position.set(0, lanternY - 0.02 * S, lanternZ);
    animGroup.add(lanternGlass);

    const lanternBase = makeMesh('tent_lantern_base', makeRoundedBox(L.rLantern * 1.7, 0.05 * S, L.rLantern * 1.7, 0.015 * S, 1, 2.4), matBrass);
    lanternBase.position.set(0, lanternY - 0.12 * S, lanternZ);
    animGroup.add(lanternBase);

    // 5. Four Corner Guy-Ropes & Grounded Iron Tent Stakes (clamped inside plinth)
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake, 0], [L.rStake * 1.05, 0.22 * S],
        [L.rStake * 1.45, 0.26 * S], [L.rStake * 1.25, 0.30 * S], [0, 0.30 * S]
    ], 8);
    const stakeClampX = L.plinthW * 0.5 - 0.16 * S;
    const stakeClampZ = L.plinthD * 0.5 - 0.16 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const stX = clamp(sx * (L.canopyW * 0.5 + 0.22 * S), -stakeClampX, stakeClampX, sx * stakeClampX);
            const stZ = clamp(tentCenterZ + sz * (L.canopyD * 0.5 + 0.24 * S), -stakeClampZ, stakeClampZ, sz * stakeClampZ);
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matIron);
            stake.position.set(stX, floorY - 0.02 * S, stZ);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);

            const eaveX = sx * (L.canopyW * 0.48);
            const eaveZ = tentCenterZ + sz * (L.canopyD * 0.47);
            makeStrutBetween(
                `tent_guy_rope_${tag}`,
                [eaveX, roofBaseY + 0.06 * S, eaveZ],
                [stX, floorY + 0.18 * S, stZ],
                L.rRope, matSandbag, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 6. Chunky Perimeter Sandbag Fortifications (Left, Right & Rear — clamped inside plinth)
    const bagW = 0.62 * S, bagH = 0.22 * S, bagD = 0.32 * S;
    const bagGeo = makeRoundedBox(bagW, bagH, bagD, 0.075 * S, 2, 2.35);
    const bagSideX = Math.min(L.plinthW * 0.5 - bagD * 0.5 - 0.08 * S, L.tentW * 0.5 + 0.16 * S);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (let row = 0; row < 2; row++) {
            const count = row === 0 ? 3 : 2;
            for (let i = 0; i < count; i++) {
                const offsetZ = (i - (count - 1) * 0.5) * (bagW * 0.94);
                const bag = makeMesh(`tent_sandbag_${tag}_${row}_${i}`, bagGeo, matSandbag);
                bag.position.set(sx * bagSideX, floorY + bagH * 0.5 + row * (bagH * 0.86), tentCenterZ + offsetZ);
                bag.rotation.set((rand() - 0.5) * 0.05, Math.PI * 0.5 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
                animGroup.add(bag);
            }
        }
    }
    // Rear sandbag course
    const bagRearZ = Math.max(-(L.plinthD * 0.5 - bagD * 0.5 - 0.08 * S), rearWallZ - 0.18 * S);
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * (bagW * 0.98);
        const bag = makeMesh(`tent_sandbag_rear_${i}`, bagGeo, matSandbag);
        bag.position.set(bx, floorY + bagH * 0.5, bagRearZ);
        bag.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // 7. Grounded Wasteland Rocks on Plinth Corners
    const rockGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.12, seed: 17 });
    for (const [ri, rx, rz, rs] of [
        [1, -L.plinthW * 0.40, L.plinthD * 0.38, 1.0],
        [2, L.plinthW * 0.41, -L.plinthD * 0.36, 0.85],
        [3, -L.plinthW * 0.38, -L.plinthD * 0.38, 0.92]
    ]) {
        const rock = makeMesh(`tent_plinth_rock_${ri}`, rockGeo, matEarth);
        rock.scale.setScalar(rs);
        rock.position.set(rx, floorY + 0.08 * S * rs, rz);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 8. 512px Wasteland Shelter Stencil Sign Decal mounted on Front Entry Header
    const shelterSignMat = makeCanvasDecal('mat_tent_shelter_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#33363A';
        ctx2d.fillRect(0, 0, w, h);
        // Hazard yellow-black border stripes
        ctx2d.fillStyle = '#E0A628';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2B2E33';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#E0A628';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-07', w * 0.5, h * 0.40, w - 88);
        ctx2d.fillStyle = '#E8DFCC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('SAFE SHELTER', w * 0.5, h * 0.72, w - 88);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.16 });

    const signPlate = markNamedPart(makeMesh(
        'tent_front_sign_plate',
        makeRoundedBox(0.92 * S, 0.44 * S, 0.06 * S, 0.015 * S, 2, 2.4),
        matScrap
    ));
    signPlate.position.set(0, awningY + 0.16 * S, awningZ + 0.06 * S);
    signPlate.rotation.x = 0.08;
    animGroup.add(signPlate);
    mountSurfaceDecal('tent_front_sign_decal', signPlate, shelterSignMat, [0.84 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 9. Optional Structure Knob 1: Salvaged Scrap Armor, Stove Pipe Chimney & Comms Antenna
    if (hasScrapArmorAndAntenna) {
        // Corrugated scrap metal shield bolted to left roof slope
        const armorX = L.tentW * 0.24;
        const armorZ = tentCenterZ + L.canopyD * 0.24;
        const armorY = roofBaseY + evalFlaredRoofY(armorX, L.canopyD * 0.24, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') + 0.07 * S;
        const scrapPlate = markNamedPart(makeMesh(
            'tent_roof_scrap_armor',
            bakeConvexEdgeHighlight(makeRoundedBox(1.08 * S, 0.06 * S, 0.84 * S, 0.018 * S, 2, 2.4)),
            matScrap
        ));
        scrapPlate.position.set(armorX, armorY, armorZ);
        scrapPlate.rotation.set(patchSlopeAng * 0.88, -0.05, 0);
        animGroup.add(scrapPlate);

        const ribGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.78 * S, 0.012 * S, 1, 2.4);
        for (let r = -2; r <= 2; r++) {
            const rib = makeMesh(`tent_scrap_rib_${r + 2}`, ribGeo, matIron);
            rib.position.set(armorX + r * 0.20 * S, armorY + 0.035 * S, armorZ + 0.02 * S);
            rib.rotation.set(patchSlopeAng * 0.88, -0.05, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // Salvaged Stove Pipe Chimney on rear-left roof slope (back_34 silhouette accent)
        const chimX = -L.tentW * 0.28;
        const chimZ = tentCenterZ - L.canopyD * 0.16;
        const chimBaseY = roofBaseY + evalFlaredRoofY(chimX, -L.canopyD * 0.16, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') - 0.10 * S;
        const chimTopY = roofBaseY + L.pitchH + 0.62 * S;
        makeStrutBetween('tent_stovepipe', [chimX, chimBaseY, chimZ], [chimX, chimTopY, chimZ], 0.085 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const chimCapGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.16 * S, 0.03 * S], [0.05 * S, 0.12 * S], [0, 0.14 * S]
        ], 10);
        const chimCap = markNamedPart(makeMesh('tent_stovepipe_cap', chimCapGeo, matScrap));
        chimCap.position.set(chimX, chimTopY + 0.06 * S, chimZ);
        animGroup.add(chimCap);
        makeStrutBetween('tent_stovepipe_collar', [chimX, chimTopY - 0.04 * S, chimZ], [chimX, chimTopY + 0.08 * S, chimZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        // Salvaged Radio Comms Antenna Mast on right-rear corner (clamped inside plinth)
        const antX = Math.min(L.plinthW * 0.5 - 0.24 * S, L.tentW * 0.5 + 0.34 * S);
        const antZ = Math.max(-(L.plinthD * 0.5 - 0.24 * S), rearWallZ + 0.12 * S);
        const antBase = makeMesh('tent_antenna_base', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.03 * S, 2, 2.4), matScrap);
        antBase.position.set(antX, floorY + 0.11 * S, antZ);
        animGroup.add(antBase);

        const antTopY = roofBaseY + L.pitchH + 1.15 * S;
        makeStrutBetween('tent_antenna_mast', [antX, floorY + 0.16 * S, antZ], [antX, antTopY, antZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('tent_antenna_brace', [L.canopyW * 0.46, roofBaseY + L.pitchH + 0.04 * S, tentCenterZ], [antX, roofBaseY + L.pitchH + 0.08 * S, antZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('tent_antenna_dipole_1', [antX - 0.34 * S, antTopY - 0.26 * S, antZ], [antX + 0.34 * S, antTopY - 0.26 * S, antZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tent_antenna_dipole_2', [antX, antTopY - 0.44 * S, antZ - 0.26 * S], [antX, antTopY - 0.44 * S, antZ + 0.26 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.01 * S], [L.rDish * 0.72, 0.05 * S],
            [L.rDish, 0.12 * S], [L.rDish * 0.94, 0.14 * S], [0, 0.04 * S]
        ], 12);
        const radarDish = markNamedPart(makeMesh('tent_antenna_dish', dishGeo, matScrap));
        radarDish.position.set(antX + 0.06 * S, antTopY - 0.68 * S, antZ + 0.08 * S);
        radarDish.rotation.set(0.95, 0.42, 0);
        animGroup.add(radarDish);

        const beacon = markNamedPart(makeMesh('tent_antenna_beacon', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBeacon, false));
        beacon.position.set(antX, antTopY + 0.04 * S, antZ);
        animGroup.add(beacon);
    }

    // 10. Optional Structure Knob 2: Wasteland Camp Supply Gear (Oil Drum, Crate, Jerrycan & Rear Salvage)
    if (hasCampGear) {
        const drumX = Math.max(-(L.plinthW * 0.5 - L.rDrum - 0.10 * S), -(L.tentW * 0.44));
        const drumZ = Math.min(L.plinthD * 0.5 - L.rDrum - 0.10 * S, frontWallZ + 0.56 * S);
        const drumH = 0.76 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum * 1.05, 0.04 * S], [L.rDrum, 0.08 * S],
            [L.rDrum, drumH * 0.34], [L.rDrum * 1.07, drumH * 0.38], [L.rDrum, drumH * 0.42],
            [L.rDrum, drumH * 0.64], [L.rDrum * 1.07, drumH * 0.68], [L.rDrum, drumH * 0.72],
            [L.rDrum, drumH - 0.06 * S], [L.rDrum * 1.05, drumH - 0.02 * S], [L.rDrum * 0.92, drumH], [0, drumH]
        ], 14);
        const oilDrum = markNamedPart(makeMesh('tent_oil_drum', drumGeo, matBarrel));
        oilDrum.position.set(drumX, floorY, drumZ);
        animGroup.add(oilDrum);

        // Wooden supply crate beside front-right porch (clamped inside plinth)
        const crateW = 0.66 * S, crateH = 0.48 * S, crateD = 0.54 * S;
        const crateX = Math.min(L.plinthW * 0.5 - crateW * 0.5 - 0.10 * S, L.tentW * 0.40);
        const crateZ = Math.min(L.plinthD * 0.5 - crateD * 0.5 - 0.10 * S, frontWallZ + 0.58 * S);
        const crate = markNamedPart(makeMesh(
            'tent_supply_crate',
            makeRecessedPanel(crateW, crateH, crateD, 0.07 * S, 0.05 * S, 0.015 * S, { upAxis: '+y' }),
            matWood
        ));
        crate.position.set(crateX, floorY + crateH * 0.5, crateZ);
        crate.rotation.y = -0.18;
        animGroup.add(crate);

        // Salvaged fuel jerrycan sitting cleanly on top of supply crate
        const jerrycan = makeMesh(
            'tent_jerrycan',
            makeRoundedBox(0.24 * S, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.4),
            matScrap
        );
        jerrycan.position.set(crateX - 0.08 * S, floorY + crateH + 0.15 * S, crateZ + 0.02 * S);
        jerrycan.rotation.y = 0.24;
        animGroup.add(jerrycan);

        const jerryCap = makeMesh('tent_jerrycan_cap', makeRoundedBox(0.07 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.4), matBrass);
        jerryCap.position.set(crateX - 0.02 * S, floorY + crateH + 0.33 * S, crateZ + 0.02 * S);
        animGroup.add(jerryCap);

        // Rear wooden crate & coiled tarp roll for back_34 storytelling
        const rearCrateX = -L.tentW * 0.32;
        const rearCrateZ = Math.max(-(L.plinthD * 0.5 - 0.32 * S), rearWallZ - 0.52 * S);
        const rearCrate = makeMesh('tent_rear_crate', makeRoundedBox(0.56 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.4), matWood);
        rearCrate.position.set(rearCrateX, floorY + 0.21 * S, rearCrateZ);
        rearCrate.rotation.y = 0.22;
        animGroup.add(rearCrate);
    }

    // 11. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, frontWallZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, tentCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.tentW * 0.48, wallBaseY + 0.72 * S, tentCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
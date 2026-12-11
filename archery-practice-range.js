// Asset: archery_practice_range | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'archery_practice_range',
    name: 'Archery Practice Range',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'target_practice'],
    sceneTags: ['archery', 'range', 'medieval', 'training', 'targets', 'pavilion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'ranger_emerald', 'sun_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rangeWidth: { type: 'number', group: 'proportion', default: 4.9, min: 4.2, max: 5.6, step: 0.35 },
        targetCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWeaponRackAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Tournament Range',
            values: { colorway: 'royal_crimson', accentColor: '', rangeWidth: 4.9, targetCount: 3, hasWeaponRackAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Dual-Lane',
            values: { colorway: 'ranger_emerald', accentColor: '', rangeWidth: 4.2, targetCount: 2, hasWeaponRackAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pavilion Range',
            values: { colorway: 'sun_gold', accentColor: '', rangeWidth: 5.6, targetCount: 3, hasWeaponRackAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Range',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', rangeWidth: 4.9, targetCount: 2, hasWeaponRackAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Field Trio',
            values: { colorway: 'ranger_emerald', accentColor: '#FFBE42', rangeWidth: 5.25, targetCount: 3, hasWeaponRackAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_longbow', 'quiver_of_arrows', 'golden_vinyl_ranger', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'ranger_emerald', 'sun_gold'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rangeWidth = clamp(options.rangeWidth, 4.2, 5.6, 4.9);
    const targetCount = clampInt(options.targetCount, 2, 3, 3);
    const hasWeaponRackAndBanner = options.hasWeaponRackAndBanner !== undefined ? Boolean(options.hasWeaponRackAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rangeWidth, targetCount, hasWeaponRackAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { roof: '#8E323C', cloth: '#C93B4B', timber: '#8C5E35', darkWood: '#5A3A22', stone: '#757E8A', glow: '#FF9E2C' },
        ranger_emerald: { roof: '#2E6648', cloth: '#3B8C5A', timber: '#7E542F', darkWood: '#4E321B', stone: '#6D7673', glow: '#FFBE42' },
        sun_gold: { roof: '#3D526B', cloth: '#D4942A', timber: '#94653A', darkWood: '#5D3B20', stone: '#7C828C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        targetCount,
        hasWeaponRackAndBanner,
        plinthW: (rangeWidth + 1.0) * S,
        plinthH: 0.24 * S,
        plinthD: 5.2 * S,
        turfH: 0.05 * S,
        backstopW: (rangeWidth + 0.1) * S,
        backstopH: 2.35 * S,
        backstopD: 0.34 * S,
        backstopZ: -1.78 * S,
        roofW: (rangeWidth + 0.72) * S,
        roofD: 1.72 * S,
        roofPitchH: 0.86 * S,
        roofThick: 0.13 * S,
        roofSag: (roleProfile.roofSag || 0.08) * S,
        targetZ: -1.08 * S,
        rTarget: 0.44 * S,
        targetThick: 0.24 * S,
        targetCenterY: 1.18 * S,
        counterZ: 1.56 * S,
        counterW: (rangeWidth - 0.55) * S,
        counterH: 0.94 * S,
        rPost: 0.095 * S,
        rPole: 0.055 * S,
        rQuiver: 0.11 * S
    });

    const matStone = makeMat('mat_range_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matGrass = makeMat('mat_range_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matDirt = makeMat('mat_range_dirt', 'stone_mineral', { color: '#C29F6E', roughness: 0.90, metalness: 0.01 });
    const matStraw = makeMat('mat_range_straw', 'primary_surface', { color: '#DFB974', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matTimber = makeMat('mat_range_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_range_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_range_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_range_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_range_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_range_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_range_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFletch = makeMat('mat_range_fletch', 'cloth_accent', { color: '#FFF6E5', roughness: 0.64, metalness: 0.02 });
    const matGlow = makeMat('mat_range_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const bullseyeMat = makeCanvasDecal('mat_target_bullseye', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        const rings = [
            [1.00, '#F5EFE2'],
            [0.82, '#2B303A'],
            [0.64, '#2F6FD6'],
            [0.44, '#C93B4B'],
            [0.22, '#F2B830']
        ];
        for (const [f, col] of rings) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * f, 0, Math.PI * 2);
            ctx2d.fillStyle = col;
            ctx2d.fill();
            ctx2d.lineWidth = 4;
            ctx2d.strokeStyle = 'rgba(40,30,20,0.35)';
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.06, 0, Math.PI * 2);
        ctx2d.fillStyle = '#B82834';
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, clipCircle: true });

    const heraldryMat = makeCanvasDecal('mat_range_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_range_roof) matByName.mat_range_roof.color.set(p.roof);
        if (matByName.mat_range_cloth) matByName.mat_range_cloth.color.set(p.cloth);
        if (matByName.mat_range_timber) matByName.mat_range_timber.color.set(p.timber);
        if (matByName.mat_range_dark_wood) matByName.mat_range_dark_wood.color.set(p.darkWood);
        if (matByName.mat_range_stone) matByName.mat_range_stone.color.set(p.stone);
        if (matByName.mat_range_lantern_glow) {
            matByName.mat_range_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_range_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_range_lantern_glow, g, 1.55);
        }
    });

    // --- 1. Grounded Plinth, Turf Pad & Firing Lanes ---
    const plinth = markNamedPart(makeMesh('range_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const groundY = L.plinthH + L.turfH;
    const turfPad = markNamedPart(makeMesh('range_turf_pad', makeRoundedBox(L.plinthW - 0.24 * S, L.turfH + 0.02 * S, L.plinthD - 0.24 * S, 0.05 * S, 2, 2.5), matGrass));
    turfPad.position.set(0, L.plinthH + (L.turfH - 0.01 * S) * 0.5, 0);
    animGroup.add(turfPad);

    const laneStrip = makeMesh('range_dirt_lane', makeRoundedBox(L.counterW - 0.16 * S, 0.026 * S, L.plinthD - 1.15 * S, 0.012 * S, 1, 2.5), matDirt);
    laneStrip.position.set(0, groundY + 0.008 * S, 0.18 * S);
    animGroup.add(laneStrip);

    const stepGeo = makeRoundedBox(0.56 * S, 0.06 * S, 0.36 * S, 0.02 * S, 1, 2.4);
    for (let si = 0; si < 3; si++) {
        const sx = (si - 1) * 0.88 * S;
        const slab = makeMesh(`range_entry_slab_${si + 1}`, stepGeo, matStone);
        slab.position.set(sx, groundY + 0.015 * S, L.plinthD * 0.5 - 0.42 * S);
        slab.rotation.y = (rand() - 0.5) * 0.07;
        animGroup.add(slab);
    }
    stepGeo.dispose();

    // --- 2. Backstop Palisade Wall & Flared Target Shelter ---
    const backstopGroup = makeGroup('range_backstop_assembly');
    animGroup.add(backstopGroup);

    const dadoH = 0.56 * S;
    const backDado = markNamedPart(makeMesh('backstop_stone_dado', makeRoundedBox(L.backstopW + 0.14 * S, dadoH, L.backstopD + 0.18 * S, 0.05 * S, 2, 2.45, 0.94), matStone));
    backDado.position.set(0, groundY + dadoH * 0.5 - 0.02 * S, L.backstopZ);
    backstopGroup.add(backDado);

    const palisadeCore = markNamedPart(makeMesh('backstop_timber_wall', makeRoundedBox(L.backstopW, L.backstopH, L.backstopD, 0.04 * S, 2, 2.45, 0.96), matTimber));
    palisadeCore.position.set(0, groundY + L.backstopH * 0.5 - 0.02 * S, L.backstopZ);
    backstopGroup.add(palisadeCore);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backstopW + 0.08 * S, 0.15 * S, L.backstopD + 0.10 * S, 0.025 * S, 1, 2.5));
    for (const [ri, ry] of [[1, groundY + 0.82 * S], [2, groundY + 1.88 * S]]) {
        const rail = makeMesh(`backstop_cross_beam_${ri}`, railGeo, matDarkWood);
        rail.position.set(0, ry, L.backstopZ);
        backstopGroup.add(rail);
    }
    railGeo.dispose();

    const roofBaseY = groundY + L.backstopH - 0.10 * S;
    const shelterZ = L.backstopZ + 0.44 * S;
    const shelterRoof = markNamedPart(makeMesh('target_shelter_roof', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    shelterRoof.position.set(0, roofBaseY, shelterZ);
    backstopGroup.add(shelterRoof);

    const ridgeBeam = makeMesh('target_shelter_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, roofBaseY + L.roofPitchH + 0.04 * S, shelterZ);
    backstopGroup.add(ridgeBeam);

    const gHalfD = L.roofD * 0.43;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.backstopW * 0.46, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shelter_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (L.backstopW * 0.46), roofBaseY, shelterZ);
        backstopGroup.add(g);
    }
    gableGeo.dispose();

    const galleryPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.backstopH + 0.08 * S, L.rPost * 2, 0.025 * S, 1, 2.5));
    const frontPostZ = shelterZ + L.roofD * 0.36;
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.backstopW * 0.46);
        const fp = makeMesh(`shelter_front_post_${sgn > 0 ? 'l' : 'r'}`, galleryPostGeo, matDarkWood);
        fp.position.set(px, groundY + L.backstopH * 0.5 - 0.02 * S, frontPostZ);
        backstopGroup.add(fp);

        const bp = makeMesh(`shelter_rear_post_${sgn > 0 ? 'l' : 'r'}`, galleryPostGeo, matDarkWood);
        bp.position.set(px, groundY + L.backstopH * 0.5 - 0.02 * S, L.backstopZ - 0.06 * S);
        backstopGroup.add(bp);

        makeStrutBetween(`shelter_knee_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, groundY + L.backstopH - 0.62 * S, frontPostZ],
            [px - sgn * 0.42 * S, roofBaseY + 0.04 * S, frontPostZ],
            0.042 * S, matDarkWood, { parent: backstopGroup, embed: 0.03 * S });
    }
    galleryPostGeo.dispose();

    const headerBeam = makeMesh('shelter_front_header', bakeConvexEdgeHighlight(makeRoundedBox(L.backstopW + 0.04 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.5)), matDarkWood);
    headerBeam.position.set(0, roofBaseY + 0.02 * S, frontPostZ);
    backstopGroup.add(headerBeam);

    // Back-3/4 architectural detail: rear timber buttresses + stone piers + iron straps
    const pierGeo = makeRoundedBox(0.32 * S, 0.72 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.90);
    const strapGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const buttressXs = [-L.backstopW * 0.34, 0, L.backstopW * 0.34];
    for (let bi = 0; bi < buttressXs.length; bi++) {
        const bx = buttressXs[bi];
        const pierZ = L.backstopZ - 0.34 * S;
        const pier = makeMesh(`backstop_rear_pier_${bi + 1}`, pierGeo, matStone);
        pier.position.set(bx, groundY + 0.34 * S, pierZ);
        backstopGroup.add(pier);

        makeStrutBetween(`backstop_buttress_${bi + 1}`,
            [bx, groundY + 0.58 * S, pierZ - 0.06 * S],
            [bx, groundY + 1.92 * S, L.backstopZ - L.backstopD * 0.45],
            0.062 * S, matDarkWood, { parent: backstopGroup, embed: 0.04 * S });

        const strap = makeMesh(`backstop_iron_strap_${bi + 1}`, strapGeo, matIron);
        strap.position.set(bx, groundY + 1.88 * S, L.backstopZ - L.backstopD * 0.5 - 0.03 * S);
        backstopGroup.add(strap);
    }
    pierGeo.dispose();
    strapGeo.dispose();

    // Hanging gallery lantern under shelter eaves
    const eaveLanternX = -L.backstopW * 0.24;
    const eaveLanternY = roofBaseY - 0.36 * S;
    makeStrutBetween('eave_lantern_chain',
        [eaveLanternX, roofBaseY + 0.02 * S, frontPostZ],
        [eaveLanternX, eaveLanternY + 0.14 * S, frontPostZ],
        0.014 * S, matIron, { parent: backstopGroup, embed: 0.02 * S });
    const eaveLanternCap = makeMesh('eave_lantern_cap', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    eaveLanternCap.position.set(eaveLanternX, eaveLanternY + 0.14 * S, frontPostZ);
    const eaveLanternCore = makeMesh('eave_lantern_core', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.025 * S, 1, 2.5), matGlow, false);
    eaveLanternCore.position.set(eaveLanternX, eaveLanternY, frontPostZ);
    const eaveLanternBase = makeMesh('eave_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    eaveLanternBase.position.set(eaveLanternX, eaveLanternY - 0.13 * S, frontPostZ);
    backstopGroup.add(eaveLanternCap, eaveLanternCore, eaveLanternBase);

    // --- 3. Target Butts, A-Frame Stands, Straw Bales & Stuck Arrows ---
    const targetHalfT = L.targetThick * 0.5;
    const targetDiscGeo = makeLatheProfile([
        [0, -targetHalfT],
        [L.rTarget * 0.90, -targetHalfT],
        [L.rTarget, -targetHalfT * 0.65],
        [L.rTarget, targetHalfT * 0.65],
        [L.rTarget * 0.90, targetHalfT],
        [0, targetHalfT]
    ], 24);
    const targetBandGeo = makeLatheProfile([
        [L.rTarget * 0.98, -0.045 * S],
        [L.rTarget * 1.035, -0.045 * S],
        [L.rTarget * 1.035, 0.045 * S],
        [L.rTarget * 0.98, 0.045 * S]
    ], 24);
    const fletchGeo = makeRoundedBox(0.065 * S, 0.014 * S, 0.11 * S, 0.004 * S, 1, 2.5);

    const laneSpan = L.backstopW * (targetCount === 3 ? 0.68 : 0.48);
    for (let ti = 0; ti < targetCount; ti++) {
        const u = targetCount === 1 ? 0 : (ti / (targetCount - 1)) * 2 - 1;
        const tx = u * (laneSpan * 0.5);
        const tz = L.targetZ;
        const ty = groundY + L.targetCenterY;
        const idx = ti + 1;

        const legSpreadX = 0.42 * S;
        makeStrutBetween(`target_stand_leg_l_${idx}`,
            [tx - legSpreadX, groundY - 0.02 * S, tz + 0.12 * S],
            [tx - 0.06 * S, ty + L.rTarget + 0.16 * S, tz - 0.06 * S],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`target_stand_leg_r_${idx}`,
            [tx + legSpreadX, groundY - 0.02 * S, tz + 0.12 * S],
            [tx + 0.06 * S, ty + L.rTarget + 0.16 * S, tz - 0.06 * S],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`target_stand_kick_${idx}`,
            [tx, groundY - 0.02 * S, tz - 0.56 * S],
            [tx, ty + L.rTarget + 0.12 * S, tz - 0.08 * S],
            0.034 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`target_stand_shelf_${idx}`,
            [tx - legSpreadX * 0.85, ty - L.rTarget * 0.82, tz + 0.08 * S],
            [tx + legSpreadX * 0.85, ty - L.rTarget * 0.82, tz + 0.08 * S],
            0.032 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });

        const targetDisc = markNamedPart(makeMesh(`archery_target_butt_${idx}`, targetDiscGeo, matStraw));
        targetDisc.position.set(tx, ty, tz);
        targetDisc.rotation.set(Math.PI * 0.5 - 0.12, 0, 0);
        animGroup.add(targetDisc);

        const targetBand = makeMesh(`archery_target_band_${idx}`, targetBandGeo, matLeather);
        targetBand.position.set(tx, ty, tz);
        targetBand.rotation.set(Math.PI * 0.5 - 0.12, 0, 0);
        animGroup.add(targetBand);

        const faceDia = L.rTarget * 1.72;
        mountSurfaceDecal(`target_bullseye_decal_${idx}`, targetDisc, bullseyeMat, [faceDia, faceDia], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Stuck practice arrows in each target
        const arrowSpecs = ti === 1
            ? [[0.02 * S, 0.03 * S, 0.06, -0.04], [-0.14 * S, 0.12 * S, -0.10, 0.08]]
            : [[(ti === 0 ? 0.11 : -0.09) * S, -0.07 * S, 0.08, 0.05]];
        for (let ai = 0; ai < arrowSpecs.length; ai++) {
            const [ax, ay, rx, ry] = arrowSpecs[ai];
            const tipPos = [tx + ax, ty + ay, tz + targetHalfT * 0.72];
            const tailPos = [
                tx + ax + Math.sin(ry) * 0.56 * S,
                ty + ay + Math.sin(rx) * 0.56 * S + 0.04 * S,
                tz + targetHalfT * 0.72 + 0.54 * S
            ];
            makeStrutBetween(`stuck_arrow_shaft_${idx}_${ai + 1}`, tipPos, tailPos, 0.012 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
            const fletch = makeMesh(`stuck_arrow_fletch_${idx}_${ai + 1}`, fletchGeo, ai === 0 ? matCloth : matFletch);
            fletch.position.set(tailPos[0], tailPos[1], tailPos[2] - 0.04 * S);
            fletch.rotation.set(rx, ry, 0.5);
            animGroup.add(fletch);
        }
    }
    targetDiscGeo.dispose();
    targetBandGeo.dispose();
    fletchGeo.dispose();

    // Grounded straw bales tucked along the backstop base
    const baleGeo = makeRoundedBox(0.84 * S, 0.44 * S, 0.48 * S, 0.06 * S, 2, 2.35);
    const baleBandGeo = makeRoundedBox(0.06 * S, 0.46 * S, 0.50 * S, 0.015 * S, 1, 2.5);
    const baleCoords = [
        [-L.backstopW * 0.34, groundY + 0.20 * S, L.backstopZ + 0.42 * S, 0.05],
        [L.backstopW * 0.34, groundY + 0.20 * S, L.backstopZ + 0.42 * S, -0.06],
        [L.backstopW * 0.30, groundY + 0.62 * S, L.backstopZ + 0.40 * S, 0.08]
    ];
    for (let bi = 0; bi < baleCoords.length; bi++) {
        const [bx, by, bz, bry] = baleCoords[bi];
        const bale = makeMesh(`range_straw_bale_${bi + 1}`, baleGeo, matStraw);
        bale.position.set(bx, by, bz);
        bale.rotation.y = bry;
        animGroup.add(bale);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`bale_rope_${bi + 1}_${sgn > 0 ? 'l' : 'r'}`, baleBandGeo, matLeather);
            strap.position.set(bx + Math.cos(bry) * sgn * 0.22 * S, by, bz - Math.sin(bry) * sgn * 0.22 * S);
            strap.rotation.y = bry;
            animGroup.add(strap);
        }
    }
    baleGeo.dispose();
    baleBandGeo.dispose();

    // --- 4. Shooting Line Counter, Heraldic Scoreboard & Asymmetric Left Awning ---
    const counterGroup = makeGroup('shooting_line_assembly');
    animGroup.add(counterGroup);

    const counterTop = markNamedPart(makeMesh('shooting_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, 0.10 * S, 0.48 * S, 0.025 * S, 2, 2.5)), matTimber));
    counterTop.position.set(0, groundY + L.counterH, L.counterZ);
    counterGroup.add(counterTop);

    const counterApron = makeMesh('shooting_counter_apron', makeRoundedBox(L.counterW - 0.16 * S, 0.36 * S, 0.32 * S, 0.02 * S, 1, 2.5), matDarkWood);
    counterApron.position.set(0, groundY + L.counterH - 0.22 * S, L.counterZ);
    counterGroup.add(counterApron);

    const shortPostGeo = makeRoundedBox(0.14 * S, L.counterH + 0.02 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const tallPostH = 2.28 * S;
    const tallPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, tallPostH, 0.16 * S, 0.025 * S, 1, 2.5));

    // Left awning posts replace short corner posts on the left side (zero co-located post overlap!)
    const awningLeftX = -L.counterW * 0.46;
    const awningRightX = -L.counterW * 0.04;
    for (const [pi, px] of [[1, awningLeftX], [2, awningRightX]]) {
        const tp = makeMesh(`awning_support_post_${pi}`, tallPostGeo, matDarkWood);
        tp.position.set(px, groundY + tallPostH * 0.5 - 0.02 * S, L.counterZ);
        counterGroup.add(tp);
    }
    const rightCounterPost = makeMesh('shooting_counter_post_r', shortPostGeo, matDarkWood);
    rightCounterPost.position.set(L.counterW * 0.46, groundY + L.counterH * 0.5 - 0.02 * S, L.counterZ);
    counterGroup.add(rightCounterPost);
    shortPostGeo.dispose();
    tallPostGeo.dispose();

    // Asymmetric cloth shade awning over left shooting bay
    const awningW = (awningRightX - awningLeftX) + 0.46 * S;
    const awningCX = (awningLeftX + awningRightX) * 0.5;
    const awningCanopy = markNamedPart(makeMesh('archer_shade_awning', makeRoundedBox(awningW, 0.08 * S, 1.18 * S, 0.025 * S, 2, 2.4), matCloth));
    awningCanopy.position.set(awningCX, groundY + tallPostH - 0.02 * S, L.counterZ + 0.06 * S);
    awningCanopy.rotation.x = 0.24;
    counterGroup.add(awningCanopy);

    const awningValance = makeMesh('archer_awning_valance', makeRoundedBox(awningW + 0.02 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBrass);
    awningValance.position.set(awningCX, groundY + tallPostH - 0.24 * S, L.counterZ + 0.62 * S);
    counterGroup.add(awningValance);

    for (const px of [awningLeftX, awningRightX]) {
        makeStrutBetween(`awning_rafter_${px < awningCX ? 'l' : 'r'}`,
            [px, groundY + tallPostH - 0.44 * S, L.counterZ],
            [px, groundY + tallPostH - 0.14 * S, L.counterZ + 0.54 * S],
            0.032 * S, matTimber, { parent: counterGroup, embed: 0.02 * S });
    }

    // Recessed heraldic scoreboard plaque on front face of shooting counter
    const plaque = markNamedPart(makeMesh('range_score_plaque', makeRecessedPanel(0.76 * S, 0.52 * S, 0.10 * S, 0.06 * S, 0.05 * S, 0.015 * S), matTimber));
    plaque.position.set(L.counterW * 0.22, groundY + L.counterH - 0.34 * S, L.counterZ + 0.20 * S);
    counterGroup.add(plaque);

    mountSurfaceDecal('range_heraldry_crest', plaque, heraldryMat, [0.54 * S, 0.36 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: counterGroup
    });

    // --- 5. Optional Asymmetric Weapon Rack, Banner Pole & Lantern Post ---
    if (hasWeaponRackAndBanner) {
        // Right-side Bow & Quiver Rack (strictly clamped inside plinth)
        const rackX = Math.min(L.plinthW * 0.5 - 0.56 * S, L.counterW * 0.5 + 0.08 * S);
        const rackZ = 0.44 * S;
        const rackBase = markNamedPart(makeMesh('bow_rack_base', makeRoundedBox(0.62 * S, 0.09 * S, 0.96 * S, 0.02 * S, 1, 2.5), matDarkWood));
        rackBase.position.set(rackX, groundY + 0.035 * S, rackZ);
        animGroup.add(rackBase);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`bow_rack_upright_${sgn > 0 ? 'f' : 'b'}`,
                [rackX + 0.14 * S, groundY + 0.06 * S, rackZ + sgn * 0.36 * S],
                [rackX + 0.14 * S, groundY + 1.18 * S, rackZ + sgn * 0.36 * S],
                0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('bow_rack_crossbar_hi',
            [rackX + 0.14 * S, groundY + 1.04 * S, rackZ - 0.38 * S],
            [rackX + 0.14 * S, groundY + 1.04 * S, rackZ + 0.38 * S],
            0.028 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bow_rack_crossbar_lo',
            [rackX + 0.14 * S, groundY + 0.42 * S, rackZ - 0.38 * S],
            [rackX + 0.14 * S, groundY + 0.42 * S, rackZ + 0.38 * S],
            0.028 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        // Two recurve bows resting on the rack
        const bowPts = [
            [0, -0.52 * S, 0.08 * S],
            [0, -0.26 * S, -0.05 * S],
            [0, 0, 0.02 * S],
            [0, 0.26 * S, -0.05 * S],
            [0, 0.52 * S, 0.08 * S]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.012 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.012 * S], 16, 8);
        for (const [bi, bz] of [[1, rackZ - 0.16 * S], [2, rackZ + 0.14 * S]]) {
            const bow = makeMesh(`rack_recurve_bow_${bi}`, bowGeo, matTimber);
            bow.position.set(rackX + 0.05 * S, groundY + 0.68 * S, bz);
            bow.rotation.y = Math.PI * 0.5;
            animGroup.add(bow);
            makeStrutBetween(`rack_bow_string_${bi}`,
                [rackX + 0.13 * S, groundY + 0.17 * S, bz],
                [rackX + 0.13 * S, groundY + 1.19 * S, bz],
                0.005 * S, matFletch, { parent: animGroup, embed: 0.005 * S });
        }
        bowGeo.dispose();

        // Standing leather quiver filled with arrows
        const qx = rackX - 0.12 * S, qz = rackZ + 0.22 * S;
        const quiverGeo = makeLatheProfile([
            [0, 0],
            [L.rQuiver * 0.85, 0],
            [L.rQuiver, 0.52 * S],
            [L.rQuiver * 1.08, 0.56 * S],
            [L.rQuiver * 0.88, 0.56 * S],
            [0, 0.50 * S]
        ], 14);
        const quiver = markNamedPart(makeMesh('standing_arrow_quiver', quiverGeo, matLeather));
        quiver.position.set(qx, groundY + 0.07 * S, qz);
        animGroup.add(quiver);
        quiverGeo.dispose();

        for (let qa = 0; qa < 4; qa++) {
            const ang = (qa / 4) * Math.PI * 2 + 0.35;
            makeStrutBetween(`quiver_arrow_${qa + 1}`,
                [qx + Math.cos(ang) * 0.03 * S, groundY + 0.42 * S, qz + Math.sin(ang) * 0.03 * S],
                [qx + Math.cos(ang) * 0.07 * S, groundY + 0.96 * S, qz + Math.sin(ang) * 0.07 * S],
                0.011 * S, matDarkWood, { parent: animGroup, embed: 0.01 * S });
        }

        // Left-side Heraldic Banner / Windsock Pole with Skinned Pennant
        const poleX = Math.max(-L.plinthW * 0.5 + 0.48 * S, -L.backstopW * 0.5 - 0.12 * S);
        const poleZ = 0.05 * S;
        const poleH = 3.25 * S;
        const poleBase = makeMesh('banner_pole_plinth', makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.04 * S, 2, 2.4), matStone);
        poleBase.position.set(poleX, groundY + 0.09 * S, poleZ);
        animGroup.add(poleBase);

        const poleGeo = makeLatheProfile([
            [0, 0],
            [L.rPole * 1.15, 0],
            [L.rPole * 0.92, poleH * 0.85],
            [L.rPole * 0.72, poleH],
            [L.rPole * 1.35, poleH + 0.08 * S],
            [0, poleH + 0.22 * S]
        ], 12);
        const bannerPole = markNamedPart(makeMesh('range_banner_pole', poleGeo, matDarkWood));
        bannerPole.position.set(poleX, groundY + 0.18 * S, poleZ);
        animGroup.add(bannerPole);
        poleGeo.dispose();

        const finialOrb = makeMesh('banner_pole_finial', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        finialOrb.position.set(poleX, groundY + poleH + 0.34 * S, poleZ);
        animGroup.add(finialOrb);

        const crossBarY = groundY + poleH - 0.14 * S;
        makeStrutBetween('banner_cross_arm',
            [poleX, crossBarY, poleZ - 0.02 * S],
            [poleX, crossBarY, poleZ + 0.68 * S],
            0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerMount = makeGroup('range_banner_mount');
        bannerMount.position.set(poleX, crossBarY - 0.02 * S, poleZ + 0.36 * S);
        bannerMount.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerMount);

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.024 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
            curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        bindAutoSkinByAxis('range_banner_cloth', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: bannerMount
        });

        // Right-front Lantern Post (clamped strictly inside plinth)
        const lampX = Math.min(L.plinthW * 0.5 - 0.44 * S, L.counterW * 0.5 + 0.18 * S);
        const lampZ = L.counterZ + 0.22 * S;
        const lampH = 2.15 * S;
        const lampPost = markNamedPart(makeMesh('range_lantern_post', makeRoundedBox(0.13 * S, lampH, 0.13 * S, 0.02 * S, 1, 2.5), matDarkWood));
        lampPost.position.set(lampX, groundY + lampH * 0.5 - 0.02 * S, lampZ);
        animGroup.add(lampPost);

        const armEndX = lampX - 0.36 * S;
        const armY = groundY + lampH - 0.10 * S;
        makeStrutBetween('lantern_post_arm', [lampX, armY, lampZ], [armEndX, armY, lampZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_post_brace', [lampX, armY - 0.30 * S, lampZ], [armEndX + 0.08 * S, armY, lampZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_post_chain', [armEndX + 0.04 * S, armY, lampZ], [armEndX + 0.04 * S, armY - 0.22 * S, lampZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const postLanternCap = makeMesh('post_lantern_cap', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        postLanternCap.position.set(armEndX + 0.04 * S, armY - 0.24 * S, lampZ);
        const postLanternCore = makeMesh('post_lantern_core', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.025 * S, 1, 2.5), matGlow, false);
        postLanternCore.position.set(armEndX + 0.04 * S, armY - 0.38 * S, lampZ);
        const postLanternBase = makeMesh('post_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        postLanternBase.position.set(armEndX + 0.04 * S, armY - 0.51 * S, lampZ);
        animGroup.add(postLanternCap, postLanternCore, postLanternBase);
    }

    // --- 6. Stylized Vinyl Shrubs & Corner Stones (clamped inside plinth) ---
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05 });
    const scatterItems = [
        [-L.plinthW * 0.40, L.plinthD * 0.38, true],
        [L.plinthW * 0.40, -L.plinthD * 0.38, true],
        [-L.plinthW * 0.40, -L.plinthD * 0.36, true],
        [L.plinthW * 0.38, L.plinthD * 0.38, false]
    ];
    for (let si = 0; si < scatterItems.length; si++) {
        const [sx, sz, isBush] = scatterItems[si];
        const m = makeMesh(`range_corner_${isBush ? 'bush' : 'rock'}_${si + 1}`, isBush ? bushGeo : rockGeo, isBush ? matGrass : matStone);
        m.position.set(sx, groundY + (isBush ? 0.14 * S : 0.07 * S), sz);
        m.rotation.y = rand() * Math.PI;
        animGroup.add(m);
    }
    bushGeo.dispose();
    rockGeo.dispose();

    // --- 7. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, groundY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.roofPitchH + 0.14 * S, shelterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, groundY + L.counterH + 0.06 * S, L.counterZ], [0, 0, 0], { accepts: ['weapon_ranged', 'ammo_quiver'] });

    addAutoCollider([plinth, turfPad], { name: 'col_range_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(backstopGroup, { name: 'col_range_backstop', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(counterGroup, { name: 'col_range_counter', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
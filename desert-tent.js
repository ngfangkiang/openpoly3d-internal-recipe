// Asset: desert_tent | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (vinyl_chibi diorama) | Rig: static_diorama
// Sculpted nomad pavilion tent with flared ridge canopy, awning, guy-ropes, lantern & skinned pennant

export const meta = {
    id: 'desert_tent',
    name: 'Desert Nomad Tent',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tent', 'desert', 'nomad', 'camp', 'shelter', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saffron_sand', options: ['saffron_sand', 'oasis_indigo', 'crimson_caravan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentSpan: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.4, step: 0.3 },
        hasSideCampProps: { type: 'boolean', group: 'structure', default: true },
        hasBannerFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Saffron Nomad Camp',
            values: { colorway: 'saffron_sand', accentColor: '', tentSpan: 3.8, hasSideCampProps: true, hasBannerFlag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Bivouac',
            values: { colorway: 'saffron_sand', accentColor: '', tentSpan: 3.2, hasSideCampProps: false, hasBannerFlag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Caravan Pavilion',
            values: { colorway: 'crimson_caravan', accentColor: '', tentSpan: 4.4, hasSideCampProps: true, hasBannerFlag: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Oasis Lantern Night',
            values: { colorway: 'oasis_indigo', accentColor: '#FF9E2C', tentSpan: 3.8, hasSideCampProps: true, hasBannerFlag: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bannered Outpost Tent',
            values: { colorway: 'crimson_caravan', accentColor: '#FFB84D', tentSpan: 4.1, hasSideCampProps: false, hasBannerFlag: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_oasis_well', 'nomad_supply_wagon', 'sandstone_obelisk_ruin', 'caravan_campfire_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saffron_sand', 'oasis_indigo', 'crimson_caravan'], 'saffron_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentSpan = clamp(options.tentSpan, 3.2, 4.4, 3.8);
    const hasSideCampProps = options.hasSideCampProps !== undefined ? Boolean(options.hasSideCampProps) : true;
    const hasBannerFlag = options.hasBannerFlag !== undefined ? Boolean(options.hasBannerFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentSpan, hasSideCampProps, hasBannerFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        saffron_sand: {
            sand: '#DFC08A', canvas: '#F2E5CE', clothAccent: '#C95B2B', clothStripe: '#E2A43B',
            wood: '#7A4F2A', clay: '#B65E3C', brass: '#D4A24C', inner: '#3E2A1E', glow: '#FF9E2C'
        },
        oasis_indigo: {
            sand: '#DEC392', canvas: '#EFE8D8', clothAccent: '#2C5C8F', clothStripe: '#3A8E8C',
            wood: '#6E4726', clay: '#A86244', brass: '#D8AC52', inner: '#252B3B', glow: '#FFB84D'
        },
        crimson_caravan: {
            sand: '#DCBA82', canvas: '#F4E7D4', clothAccent: '#A62D38', clothStripe: '#D99432',
            wood: '#633C20', clay: '#9E4B35', brass: '#DFB054', inner: '#3A1F22', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saffron_sand;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentSpan + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        tentW: tentSpan * S,
        wallH: 1.58 * S,
        tentD: 2.95 * S,
        wallTaper: 0.86,
        roofW: (tentSpan + 0.72) * S,
        roofD: 3.68 * S,
        pitchH: 1.52 * S,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        doorW: 1.18 * S,
        doorH: 1.38 * S,
        awningD: 1.02 * S,
        awningW: 1.68 * S,
        hasSideCampProps,
        hasBannerFlag
    });

    const matSand = makeMat('mat_tent_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matClothAccent = makeMat('mat_tent_cloth_accent', 'cloth_accent', { color: pal.clothAccent, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matClothStripe = makeMat('mat_tent_cloth_stripe', 'cloth_accent', { color: pal.clothStripe, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matClay = makeMat('mat_tent_clay', 'secondary_trim', { color: pal.clay, roughness: 0.62, metalness: 0.04 });
    const matInner = makeMat('mat_tent_inner', 'secondary_trim', { color: pal.inner, roughness: 0.88, metalness: 0.02 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#BFA173', roughness: 0.86, metalness: 0.01 });
    const matCactus = makeMat('mat_tent_cactus', 'primary_surface', { color: '#4E8F4B', roughness: 0.70, metalness: 0.02 });
    const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saffron_sand;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_sand) matByName.mat_tent_sand.color.set(p.sand);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_cloth_accent) matByName.mat_tent_cloth_accent.color.set(p.clothAccent);
        if (matByName.mat_tent_cloth_stripe) matByName.mat_tent_cloth_stripe.color.set(p.clothStripe);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_clay) matByName.mat_tent_clay.color.set(p.clay);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_inner) matByName.mat_tent_inner.color.set(p.inner);
        if (matByName.mat_tent_lantern_glow) {
            matByName.mat_tent_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_tent_lantern_glow, g, 1.55);
        }
    });

    // 1. Plinth & Woven Ground Rug
    const plinth = markNamedPart(makeMesh('tent_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rugH = 0.045 * S;
    const rug = markNamedPart(makeMesh('tent_woven_rug', makeRoundedBox(L.doorW + 0.42 * S, rugH, 1.35 * S, 0.018 * S, 2, 2.4), matClothAccent));
    rug.position.set(0, L.plinthH + rugH * 0.5 - 0.008 * S, L.tentD * 0.5 + 0.34 * S);
    animGroup.add(rug);

    const rugTrim = makeMesh('tent_rug_inner_band', makeRoundedBox(L.doorW + 0.18 * S, rugH + 0.012 * S, 1.12 * S, 0.012 * S, 1, 2.5), matClothStripe);
    rugTrim.position.set(0, L.plinthH + rugH * 0.5 - 0.004 * S, L.tentD * 0.5 + 0.34 * S);
    animGroup.add(rugTrim);

    // 2. Primary Battered Tent Body & Lower Skirt
    const wallBaseY = L.plinthH - 0.02 * S;
    const tentBody = markNamedPart(makeMesh('tent_body_walls', makeRoundedBox(L.tentW, L.wallH, L.tentD, 0.12 * S, 2, 2.4, L.wallTaper), matCanvas));
    tentBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentBody);

    const skirtBand = makeMesh('tent_lower_skirt', makeRoundedBox(L.tentW + 0.09 * S, 0.34 * S, L.tentD + 0.09 * S, 0.06 * S, 2, 2.45, 0.96), matClothAccent);
    skirtBand.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(skirtBand);

    const midStripeBand = makeMesh('tent_waist_stripe', makeRoundedBox(L.tentW * 0.96 + 0.07 * S, 0.14 * S, L.tentD * 0.96 + 0.07 * S, 0.03 * S, 2, 2.5), matClothStripe);
    midStripeBand.position.set(0, wallBaseY + 0.39 * S, 0);
    animGroup.add(midStripeBand);

    // Corner cedar poles embedded into tapered corners
    const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.wallH + 0.16 * S, 0.14 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matWood);
            pole.position.set(sx * (L.tentW * 0.455), wallBaseY + L.wallH * 0.5, sz * (L.tentD * 0.455));
            pole.rotation.z = sx * 0.085;
            pole.rotation.x = -sz * 0.075;
            animGroup.add(pole);
        }
    }
    poleGeo.dispose();

    // 3. Flared Saddle-Ridge Tent Canopy, Gables & Decorative Stripes
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    // Gable canvas infills using matching ridgeAxis 'x'
    const gHalfD = L.tentD * 0.44;
    const gablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.43, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matClothAccent);
        gable.position.set(sgn * (L.tentW * 0.415), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Sculpted canvas accent bands draping across roof slope
    const bandXs = [-L.roofW * 0.30, 0, L.roofW * 0.30];
    for (const [bi, bx] of bandXs.entries()) {
        const pts = [];
        for (let k = 0; k <= 8; k++) {
            const bz = -L.roofD * 0.48 + (k / 8) * L.roofD * 0.96;
            const by = roofBaseY + evalFlaredRoofY(bx, bz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.55;
            pts.push([bx, by, bz]);
        }
        const bandGeo = makeTaperedTube(pts, 0.085 * S, 16, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
        const bandMesh = makeMesh(`tent_roof_stripe_${bi + 1}`, bandGeo, bi === 1 ? matClothStripe : matClothAccent);
        animGroup.add(bandMesh);
    }

    // Front & back scalloped eave valance trims
    for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
        const eaveZ = sz * (L.roofD * 0.485);
        const eaveY = roofBaseY + evalFlaredRoofY(0, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.03 * S;
        const valance = makeMesh(`tent_eave_valance_${tag}`, makeRoundedBox(L.roofW + 0.04 * S, 0.16 * S, 0.10 * S, 0.03 * S, 2, 2.4), matClothAccent);
        valance.position.set(0, eaveY, eaveZ);
        animGroup.add(valance);
    }

    // Chunky wooden ridge pole + turned brass finials
    const ridgeY = roofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.18 * S, 0.20 * S, 0.045 * S, 2, 2.5)), matWood));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.11 * S, 0.06 * S], [0.065 * S, 0.13 * S],
        [0.10 * S, 0.20 * S], [0.045 * S, 0.29 * S], [0, 0.36 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`tent_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.08 * S), ridgeY, 0);
        fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // 4. Deep Recessed Front Entrance, Tie-Back Curtains & Shade Awning
    const doorBaseZ = L.tentD * 0.5 + 0.04 * S;
    const entryAlcove = markNamedPart(makeMesh('tent_entry_alcove', makeRecessedPanel(L.doorW, L.doorH, 0.26 * S, 0.10 * S, 0.18 * S, 0.025 * S), matWood));
    entryAlcove.position.set(0, wallBaseY + L.doorH * 0.5, doorBaseZ);
    animGroup.add(entryAlcove);

    const innerBack = makeMesh('tent_interior_backdrop', makeRoundedBox(L.doorW - 0.22 * S, L.doorH - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5), matInner);
    innerBack.position.set(0, wallBaseY + L.doorH * 0.5, doorBaseZ - 0.02 * S);
    animGroup.add(innerBack);

    const innerHearthGlow = makeMesh('tent_inner_hearth_glow', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.65 }), matGlow, false);
    innerHearthGlow.position.set(0, wallBaseY + 0.34 * S, doorBaseZ + 0.03 * S);
    animGroup.add(innerHearthGlow);

    // Sculpted tie-back curtains flanking entrance
    for (const sgn of [-1, 1]) {
        const curtPts = [
            [sgn * (L.doorW * 0.44), wallBaseY + L.doorH - 0.06 * S, doorBaseZ + 0.12 * S],
            [sgn * (L.doorW * 0.54), wallBaseY + L.doorH * 0.52, doorBaseZ + 0.14 * S],
            [sgn * (L.doorW * 0.48), wallBaseY + 0.08 * S, doorBaseZ + 0.11 * S]
        ];
        const curt = makeMesh(`tent_curtain_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(curtPts, [0.11 * S, 0.075 * S, 0.125 * S], 12, 8), matClothAccent);
        animGroup.add(curt);

        const ring = makeMesh(`tent_curtain_tie_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.16 * S, 0.02 * S, 1, 2.5), matBrass);
        ring.position.set(sgn * (L.doorW * 0.54), wallBaseY + L.doorH * 0.52, doorBaseZ + 0.14 * S);
        animGroup.add(ring);
    }

    // Extended front shade awning + twin cedar support poles
    const awningZ = L.tentD * 0.5 + L.awningD * 0.48;
    const awningY = wallBaseY + L.doorH + 0.14 * S;
    const awning = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(L.awningW, 0.10 * S, L.awningD, 0.035 * S, 2, 2.4), matClothStripe));
    awning.position.set(0, awningY, awningZ);
    awning.rotation.x = 0.22;
    animGroup.add(awning);

    const awningFrontY = awningY - Math.sin(0.22) * (L.awningD * 0.45);
    const awningFrontZ = awningZ + Math.cos(0.22) * (L.awningD * 0.45);
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.awningW * 0.43);
        makeStrutBetween(`awning_pole_${sgn > 0 ? 'l' : 'r'}`, [px, L.plinthH - 0.03 * S, awningFrontZ + 0.04 * S], [px, awningFrontY + 0.02 * S, awningFrontZ - 0.02 * S], [0.052 * S, 0.044 * S], matWood, { parent: animGroup, embed: 0.03 * S });
        const poleCap = makeMesh(`awning_pole_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.03 * S, 1, 2.5), matBrass);
        poleCap.position.set(px, awningFrontY + 0.04 * S, awningFrontZ - 0.02 * S);
        animGroup.add(poleCap);
    }

    // 512px Civilization Motif Decal mounted on front entrance lintel
    const motifMat = makeCanvasDecal('mat_tent_desert_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.wood, primaryColor: pal.brass, accentColor: pal.clothAccent });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('tent_entry_motif_plaque', entryAlcove, motifMat, [0.44 * S, 0.22 * S], {
        face: '+z', offsetUV: [0, L.doorH * 0.5 - 0.12 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Guy Ropes & Clamped Ground Stakes (strictly inside plinth bounds)
    const maxStakeX = L.plinthW * 0.5 - 0.18 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.18 * S;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.08 * S, 0.022 * S, 1, 2.5, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const eaveX = sx * (L.roofW * 0.46);
            const eaveZ = sz * (L.roofD * 0.46);
            const eaveY = roofBaseY + evalFlaredRoofY(eaveX, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            const stakeX = sx * Math.min(L.roofW * 0.5 + 0.26 * S, maxStakeX);
            const stakeZ = sz * Math.min(L.roofD * 0.5 + 0.28 * S, maxStakeZ);
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matWood);
            stake.position.set(stakeX, L.plinthH + 0.09 * S, stakeZ);
            stake.rotation.z = -sx * 0.26;
            stake.rotation.x = sz * 0.22;
            animGroup.add(stake);

            makeStrutBetween(
                `guy_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [eaveX, eaveY, eaveZ],
                [stakeX, L.plinthH + 0.16 * S, stakeZ],
                0.016 * S,
                matRope,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 6. Back-3/4 Architectural Details: Rear Ventilation Louver & Stowed Travel Pack
    const backWallZ = -(L.tentD * 0.5 * 0.92);
    const backVent = markNamedPart(makeMesh('tent_back_vent', makeRecessedPanel(0.96 * S, 0.54 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S), matWood));
    backVent.position.set(0, wallBaseY + 0.96 * S, backWallZ - 0.06 * S);
    backVent.rotation.y = Math.PI;
    animGroup.add(backVent);

    const ventFlap = makeMesh('tent_back_vent_flap', makeRoundedBox(1.06 * S, 0.08 * S, 0.44 * S, 0.025 * S, 2, 2.4), matClothAccent);
    ventFlap.position.set(0, wallBaseY + 1.24 * S, backWallZ - 0.26 * S);
    ventFlap.rotation.x = -0.38;
    animGroup.add(ventFlap);

    const rearChestZ = -(L.tentD * 0.5 + 0.34 * S);
    const rearChest = makeMesh('tent_rear_chest', makeRoundedBox(0.86 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.45), matWood);
    rearChest.position.set(-0.55 * S, L.plinthH + 0.20 * S, rearChestZ);
    rearChest.rotation.y = 0.06;
    animGroup.add(rearChest);

    const rearChestStrap = makeMesh('tent_rear_chest_clasp', makeRoundedBox(0.14 * S, 0.45 * S, 0.50 * S, 0.02 * S, 1, 2.5), matBrass);
    rearChestStrap.position.set(-0.55 * S, L.plinthH + 0.20 * S, rearChestZ);
    rearChestStrap.rotation.y = 0.06;
    animGroup.add(rearChestStrap);

    const rearBedroll = makeMesh('tent_rear_bedroll', makeTaperedTube([[-0.05 * S, L.plinthH + 0.15 * S, rearChestZ], [0.78 * S, L.plinthH + 0.15 * S, rearChestZ - 0.04 * S]], 0.14 * S, 8, 10), matClothStripe);
    animGroup.add(rearBedroll);

    // 7. Structure Knob 1: Asymmetric Side Camp Props & Hanging Brass Lantern
    if (L.hasSideCampProps) {
        const lanX = Math.min(L.tentW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.32 * S);
        const lanZ = L.tentD * 0.5 + 0.28 * S;
        const postTopY = L.plinthH + 1.88 * S;

        makeStrutBetween('lantern_crook_post', [lanX, L.plinthH - 0.03 * S, lanZ], [lanX, postTopY, lanZ], [0.055 * S, 0.042 * S], matWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_crook_arm', [lanX, postTopY - 0.04 * S, lanZ], [lanX - 0.34 * S, postTopY + 0.04 * S, lanZ + 0.08 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.025 * S });

        const lanTipX = lanX - 0.32 * S;
        const lanTipZ = lanZ + 0.075 * S;
        const lanBodyY = postTopY - 0.36 * S;
        makeStrutBetween('lantern_chain', [lanTipX, postTopY + 0.04 * S, lanTipZ], [lanTipX, lanBodyY + 0.16 * S, lanTipZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.07 * S, 0.11 * S], [0, 0.15 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('camp_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanTipX, lanBodyY + 0.11 * S, lanTipZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBase = makeMesh('camp_lantern_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanTipX, lanBodyY - 0.14 * S, lanTipZ);
        animGroup.add(lanBase);

        const lanCore = markNamedPart(makeMesh('camp_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanTipX, lanBodyY, lanTipZ);
        animGroup.add(lanCore);

        // Opposite side (-X): Terracotta amphorae, spice crate & desert boulder/cactus
        const propX = -Math.min(L.tentW * 0.5 + 0.34 * S, L.plinthW * 0.5 - 0.36 * S);
        const potGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.21 * S, 0.18 * S], [0.20 * S, 0.34 * S],
            [0.095 * S, 0.45 * S], [0.13 * S, 0.54 * S], [0.08 * S, 0.54 * S], [0, 0.48 * S]
        ], 12);
        const pot1 = markNamedPart(makeMesh('camp_amphora_large', potGeo, matClay));
        pot1.position.set(propX, L.plinthH - 0.015 * S, L.tentD * 0.5 + 0.18 * S);
        pot1.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(pot1);

        const pot2 = makeMesh('camp_amphora_small', potGeo, matClay);
        pot2.position.set(propX + 0.32 * S, L.plinthH - 0.015 * S, L.tentD * 0.5 + 0.42 * S);
        pot2.scale.set(0.76, 0.78, 0.76);
        pot2.rotation.x = 0.05;
        animGroup.add(pot2);
        potGeo.dispose();

        const rock = makeMesh('camp_desert_boulder', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1 }), matSand);
        rock.position.set(propX - 0.02 * S, L.plinthH + 0.12 * S, -0.35 * S);
        animGroup.add(rock);

        const cactusPad = makeMesh('camp_desert_cactus', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.65, scaleY: 1.55, scaleZ: 0.95 }), matCactus);
        cactusPad.position.set(propX + 0.08 * S, L.plinthH + 0.28 * S, -0.58 * S);
        cactusPad.rotation.z = -0.14;
        animGroup.add(cactusPad);
    }

    // 8. Structure Knob 2: Central Roof Mast & Skinned Waving Nomad Pennant
    const mastTopY = ridgeY + 1.18 * S;
    if (L.hasBannerFlag) {
        makeStrutBetween('tent_flag_mast', [0, ridgeY - 0.06 * S, 0], [0, mastTopY, 0], [0.044 * S, 0.032 * S], matWood, { parent: animGroup, embed: 0.04 * S });
        const mastOrb = makeMesh('tent_mast_orb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matBrass);
        mastOrb.position.set(0, mastTopY + 0.06 * S, 0);
        animGroup.add(mastOrb);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [0.02 * S, mastTopY - 0.24 * S, 0], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(0.86 * S, 0.36 * S, 0.018 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.35, centered: false
        });
        flagGeo.translate(0.43 * S, 0.18 * S, 0);
        const flagRig = bindAutoSkinByAxis('tent_flag_cloth', flagGeo, matClothAccent, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
        for (const bone of flagRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-14, 14] } });
        }
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.tentD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.hasBannerFlag ? mastTopY + 0.14 * S : ridgeY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + L.doorH + 0.06 * S, doorBaseZ + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tentBody, { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAngle = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_tent_roof_front', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tent_roof_back', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
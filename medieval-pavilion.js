// Asset: medieval_pavilion | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Royal Medieval Courtyard & Tournament Pavilion (vinyl_chibi diorama, static_diorama)

export const meta = {
    id: 'medieval_pavilion',
    name: 'Medieval Pavilion',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'banner_sway'],
    sceneTags: ['building', 'pavilion', 'medieval', 'tent', 'tournament', 'courtyard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'azure_tourney', 'emerald_court'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_tent', options: ['tiered_tent', 'flared_hip'] },
        hasRoyalFurnishings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Tent', values: { colorway: 'royal_crimson', accentColor: '', pavilionWidth: 4.4, roofStyle: 'tiered_tent', hasRoyalFurnishings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Outpost', values: { colorway: 'azure_tourney', accentColor: '', pavilionWidth: 3.8, roofStyle: 'tiered_tent', hasRoyalFurnishings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tourney Pavilion', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', pavilionWidth: 5.0, roofStyle: 'tiered_tent', hasRoyalFurnishings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Timber', values: { colorway: 'emerald_court', accentColor: '#FFBE42', pavilionWidth: 4.4, roofStyle: 'flared_hip', hasRoyalFurnishings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Timber Gazebo', values: { colorway: 'azure_tourney', accentColor: '', pavilionWidth: 4.7, roofStyle: 'flared_hip', hasRoyalFurnishings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_tournament_list', 'medieval_heraldic_banner', 'medieval_feast_table', 'medieval_stone_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'azure_tourney', 'emerald_court'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionWidth = clamp(options.pavilionWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['tiered_tent', 'flared_hip'], 'tiered_tent');
    const hasRoyalFurnishings = options.hasRoyalFurnishings !== undefined ? Boolean(options.hasRoyalFurnishings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionWidth, roofStyle, hasRoyalFurnishings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { canopy: '#B83240', canopyAlt: '#F2E7D3', roofTile: '#3D526B', timber: '#6E4726', stone: '#7C8490', glow: '#FF9E2C' },
        azure_tourney: { canopy: '#2B62B8', canopyAlt: '#F4ECDC', roofTile: '#364A63', timber: '#684426', stone: '#7A838E', glow: '#FFB338' },
        emerald_court: { canopy: '#2E7852', canopyAlt: '#EFE6D2', roofTile: '#2F5C46', timber: '#5E3D22', stone: '#707B76', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.24 * S;
    const daisHVal = 0.18 * S;
    const daisTopYVal = plinthHVal + daisHVal - 0.02 * S;
    const pillarHVal = 2.45 * S;
    const eaveYVal = daisTopYVal + pillarHVal;
    const spanWVal = pavilionWidth * S;
    const spanDVal = (pavilionWidth * 0.88) * S;
    const pitchHVal = roofStyle === 'tiered_tent' ? 2.15 * S : 1.68 * S;
    const finialTopYVal = roofStyle === 'tiered_tent'
        ? eaveYVal + pitchHVal + 0.92 * S
        : eaveYVal + pitchHVal + 0.56 * S;

    const L = strictLayout({
        S,
        plinthW: spanWVal + 1.25 * S,
        plinthH: plinthHVal,
        plinthD: spanDVal + 1.35 * S,
        daisW: spanWVal + 0.36 * S,
        daisH: daisHVal,
        daisD: spanDVal + 0.36 * S,
        daisTopY: daisTopYVal,
        spanW: spanWVal,
        spanD: spanDVal,
        postX: spanWVal * 0.44,
        postZ: spanDVal * 0.44,
        pillarH: pillarHVal,
        eaveY: eaveYVal,
        roofW: spanWVal + 0.92 * S,
        roofD: spanDVal + 0.92 * S,
        pitchH: pitchHVal,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        finialTopY: finialTopYVal,
        flagBaseY: finialTopYVal - 0.14 * S
    });

    const matStone = makeMat('mat_pav_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matCanopy = makeMat('mat_pav_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopyAlt = makeMat('mat_pav_canopy_alt', 'secondary_trim', { color: pal.canopyAlt, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoofTile = makeMat('mat_pav_roof_tile', 'primary_surface', { color: pal.roofTile, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_pav_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_pav_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_canopy) matByName.mat_pav_canopy.color.set(p.canopy);
        if (matByName.mat_pav_canopy_alt) matByName.mat_pav_canopy_alt.color.set(p.canopyAlt);
        if (matByName.mat_pav_roof_tile) matByName.mat_pav_roof_tile.color.set(p.roofTile);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_lantern_glow) {
            matByName.mat_pav_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_pav_lantern_glow, g, 1.50);
        }
    });

    // 1. Stepped Stone Plinth, Dais, Entry Steps & Royal Runner Carpet
    const plinth = markNamedPart(makeMesh('pavilion_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.38), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais = markNamedPart(makeMesh('pavilion_dais_upper', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.05 * S, 2, 2.45), matStone));
    dais.position.set(0, L.plinthH - 0.02 * S + L.daisH * 0.5, 0);
    animGroup.add(dais);

    const stepW = Math.min(1.72 * S, L.daisW * 0.48);
    const stepFrontZ = Math.min(L.daisD * 0.5 + 0.16 * S, L.plinthD * 0.5 - 0.22 * S);
    const step1 = makeMesh('pavilion_entry_step', makeRoundedBox(stepW, L.daisH * 0.56, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthH - 0.015 * S + L.daisH * 0.28, stepFrontZ);
    animGroup.add(step1);

    const carpet = markNamedPart(makeMesh('pavilion_royal_carpet', makeRoundedBox(1.18 * S, 0.026 * S, L.daisD - 0.34 * S, 0.01 * S, 1, 2.6), matCanopy));
    carpet.position.set(0, L.daisTopY + 0.014 * S, 0.06 * S);
    animGroup.add(carpet);
    for (const sx of [-1, 1]) {
        const trim = makeMesh(`carpet_gold_trim_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.032 * S, L.daisD - 0.38 * S, 0.008 * S, 1, 2.6), matBrass);
        trim.position.set(sx * 0.52 * S, L.daisTopY + 0.016 * S, 0.06 * S);
        animGroup.add(trim);
    }

    // 2. Corner Pillars, Stone Plinth Blocks, Eave Ring Beams & Knee Braces
    const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.38 * S, 0.04 * S, 2, 2.5, 0.92));
    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pillarH - 0.20 * S, 0.24 * S, 0.04 * S, 2, 2.55, 0.94));
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.45));
    const brassRingGeo = makeLatheProfile([[0.12 * S, -0.04 * S], [0.18 * S, -0.03 * S], [0.19 * S, 0], [0.18 * S, 0.03 * S], [0.12 * S, 0.04 * S]], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;

            const pb = makeMesh(`pillar_base_${tag}`, pillarBaseGeo, matStone);
            pb.position.set(px, L.daisTopY + 0.13 * S, pz);
            const ps = markNamedPart(makeMesh(`pavilion_pillar_${tag}`, pillarShaftGeo, matTimber));
            ps.position.set(px, L.daisTopY + 0.16 * S + (L.pillarH - 0.20 * S) * 0.5, pz);
            const pc = makeMesh(`pillar_cap_${tag}`, pillarCapGeo, matTimber);
            pc.position.set(px, L.eaveY - 0.08 * S, pz);
            const tieRing = makeMesh(`pillar_tie_ring_${tag}`, brassRingGeo, matBrass);
            tieRing.position.set(px, L.daisTopY + L.pillarH * 0.44, pz);
            animGroup.add(pb, ps, pc, tieRing);

            // Tied-back heraldic fabric drapes framing each corner pillar
            const drapeGeo = makeSubdividedSheet(0.46 * S, L.pillarH * 0.78, 0.024 * S, {
                segX: 6, segY: 8, topWidthRatio: 1.15, bottomWidthRatio: 0.92,
                curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
            });
            const drape = makeMesh(`pavilion_drape_${tag}`, drapeGeo, matCanopy);
            drape.position.set(px - sx * 0.14 * S, L.eaveY - 0.14 * S, pz - sz * 0.14 * S);
            drape.rotation.y = Math.atan2(sx, sz) + Math.PI * 0.75;
            animGroup.add(drape);

            // Twin timber knee braces per pillar
            makeStrutBetween(`brace_x_${tag}`, [px, L.eaveY - 0.62 * S, pz], [px - sx * 0.56 * S, L.eaveY - 0.06 * S, pz], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`brace_z_${tag}`, [px, L.eaveY - 0.62 * S, pz], [px, L.eaveY - 0.06 * S, pz - sz * 0.56 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
    }
    pillarBaseGeo.dispose(); pillarShaftGeo.dispose(); pillarCapGeo.dispose(); brassRingGeo.dispose();

    // Eave perimeter ring beams
    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.36 * S, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, L.postZ * 2 - 0.18 * S, 0.03 * S, 2, 2.5));
    const frontBeam = markNamedPart(makeMesh('pavilion_beam_front', beamXGeo, matTimber));
    frontBeam.position.set(0, L.eaveY, L.postZ);
    const backBeam = makeMesh('pavilion_beam_back', beamXGeo, matTimber);
    backBeam.position.set(0, L.eaveY, -L.postZ);
    const leftBeam = makeMesh('pavilion_beam_left', beamZGeo, matTimber);
    leftBeam.position.set(L.postX, L.eaveY - 0.01 * S, 0);
    const rightBeam = makeMesh('pavilion_beam_right', beamZGeo, matTimber);
    rightBeam.position.set(-L.postX, L.eaveY - 0.01 * S, 0);
    animGroup.add(frontBeam, backBeam, leftBeam, rightBeam);
    beamXGeo.dispose(); beamZGeo.dispose();

    // 3. Balustrades on Back, Left, and Right Sides (Physically Bridged with Balusters)
    const railH = 0.72 * S;
    const balusterGeo = makeRoundedBox(0.08 * S, railH - 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    const sideRailGeo = makeRoundedBox(0.14 * S, 0.10 * S, L.postZ * 2 - 0.22 * S, 0.02 * S, 2, 2.5);
    const backRailGeo = makeRoundedBox(L.postX * 2 - 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, 2.5);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(`balustrade_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTimber);
        rail.position.set(sx * L.postX, L.daisTopY + railH, 0);
        animGroup.add(rail);
        for (let i = -2; i <= 2; i++) {
            const b = makeMesh(`baluster_${sx > 0 ? 'l' : 'r'}_${i + 2}`, balusterGeo, matStone);
            b.position.set(sx * L.postX, L.daisTopY + (railH - 0.08 * S) * 0.5, i * (L.postZ * 0.34));
            animGroup.add(b);
        }
    }
    const backRail = makeMesh('balustrade_rail_b', backRailGeo, matTimber);
    backRail.position.set(0, L.daisTopY + railH, -L.postZ);
    animGroup.add(backRail);
    for (let i = -2; i <= 2; i++) {
        const b = makeMesh(`baluster_b_${i + 2}`, balusterGeo, matStone);
        b.position.set(i * (L.postX * 0.34), L.daisTopY + (railH - 0.08 * S) * 0.5, -L.postZ);
        animGroup.add(b);
    }
    balusterGeo.dispose(); sideRailGeo.dispose(); backRailGeo.dispose();

    // 4. Roof Canopy Assembly (Structure Knob: 'tiered_tent' vs 'flared_hip')
    const roofGroupNodes = [];
    if (roofStyle === 'tiered_tent') {
        const rTentBase = Math.hypot(L.postX, L.postZ) + 0.52 * S;
        const tentPts = [
            [0, 0.02 * S],
            [rTentBase * 0.96, 0.02 * S],
            [rTentBase, 0.12 * S],
            [rTentBase * 0.78, L.pitchH * 0.32],
            [rTentBase * 0.50, L.pitchH * 0.64],
            [rTentBase * 0.26, L.pitchH * 0.92],
            [rTentBase * 0.22, L.pitchH],
            [0, L.pitchH]
        ];
        const tentGeo = makeLatheProfile(tentPts, 8, [1.0, 1.0, L.spanD / L.spanW]);
        const tentRoof = markNamedPart(makeMesh('pavilion_tent_canopy', tentGeo, matCanopy));
        tentRoof.position.set(0, L.eaveY + 0.04 * S, 0);
        tentRoof.rotation.y = Math.PI / 8;
        animGroup.add(tentRoof);
        roofGroupNodes.push(tentRoof);

        // Cream contrast rib stripes radiating down the 8 tent corners
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + Math.PI / 8;
            const zScale = L.spanD / L.spanW;
            const ribPts = [
                [Math.cos(ang) * rTentBase * 0.24, L.eaveY + L.pitchH + 0.03 * S, Math.sin(ang) * rTentBase * 0.24 * zScale],
                [Math.cos(ang) * rTentBase * 0.52, L.eaveY + L.pitchH * 0.66, Math.sin(ang) * rTentBase * 0.52 * zScale],
                [Math.cos(ang) * rTentBase * 0.80, L.eaveY + L.pitchH * 0.34, Math.sin(ang) * rTentBase * 0.80 * zScale],
                [Math.cos(ang) * (rTentBase + 0.02 * S), L.eaveY + 0.14 * S, Math.sin(ang) * (rTentBase + 0.02 * S) * zScale]
            ];
            const rib = makeMesh(`tent_rib_${k}`, makeTaperedTube(ribPts, [0.05 * S, 0.06 * S, 0.065 * S, 0.07 * S], 10, 6, { profile: 'd_trim' }), matCanopyAlt);
            animGroup.add(rib);
        }

        // Upper cupola lantern drum & cap
        const rCupola = rTentBase * 0.24;
        const cupolaDrum = makeMesh('pavilion_cupola_drum', makeLatheProfile([[0, 0], [rCupola, 0], [rCupola * 1.04, 0.26 * S], [0, 0.26 * S]], 8), matCanopyAlt);
        cupolaDrum.position.set(0, L.eaveY + L.pitchH - 0.02 * S, 0);
        cupolaDrum.rotation.y = Math.PI / 8;
        const cupolaCap = markNamedPart(makeMesh('pavilion_cupola_cap', makeLatheProfile([[0, 0], [rCupola * 1.28, 0], [rCupola * 1.32, 0.06 * S], [rCupola * 0.65, 0.32 * S], [0.08 * S, 0.56 * S], [0, 0.58 * S]], 8), matCanopy));
        cupolaCap.position.set(0, L.eaveY + L.pitchH + 0.22 * S, 0);
        cupolaCap.rotation.y = Math.PI / 8;
        animGroup.add(cupolaDrum, cupolaCap);
        roofGroupNodes.push(cupolaCap);

        // Brass finial spire
        const finialBaseY = L.eaveY + L.pitchH + 0.74 * S;
        const finial = markNamedPart(makeMesh('pavilion_brass_finial', makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.12 * S], [0.07 * S, 0.20 * S], [0.04 * S, 0.34 * S], [0, 0.38 * S]], 12), matBrass));
        finial.position.set(0, finialBaseY, 0);
        animGroup.add(finial);
    } else {
        const roofBaseY = L.eaveY + 0.02 * S;
        const flaredRoof = markNamedPart(makeMesh('pavilion_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoofTile));
        flaredRoof.position.set(0, roofBaseY, 0);
        animGroup.add(flaredRoof);
        roofGroupNodes.push(flaredRoof);

        const ridgeBeam = makeMesh('pavilion_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = L.postZ + 0.04 * S;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`pavilion_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanopyAlt);
            g.position.set(sgn * L.postX, roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const finial = markNamedPart(makeMesh('pavilion_brass_finial', makeLatheProfile([[0, 0], [0.10 * S, 0.02 * S], [0.13 * S, 0.14 * S], [0.05 * S, 0.36 * S], [0, 0.42 * S]], 12), matBrass));
        finial.position.set(0, roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(finial);
    }

    // Scalloped heraldic valance trim along front & back eaves
    const valGeo = makeRoundedBox(L.postX * 2 + 0.20 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const val = makeMesh(`eave_valance_${sz > 0 ? 'f' : 'b'}`, valGeo, matCanopyAlt);
        val.position.set(0, L.eaveY - 0.14 * S, sz * (L.postZ + 0.14 * S));
        animGroup.add(val);
    }
    valGeo.dispose();

    // 5. Skinned Roof Pennant Flag (Zeroed flag_pivot + bindAutoSkinByAxis)
    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [0, L.flagBaseY, 0], {
        role: 'flag_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-15, 15] },
        idleMotion: { swayAmpDeg: 10, swayHz: 0.85 }
    });
    const flagGeo = makeSubdividedSheet(0.86 * S, 0.30 * S, 0.018 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.65,
        pleatAmp: 0.022 * S, pleatCount: 2, centered: true
    });
    flagGeo.translate(0.43 * S, 0, 0);
    const flagRig = bindAutoSkinByAxis('pavilion_pennant_flag', flagGeo, matCanopy, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
    });
    if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;

    // 6. Heraldic Entry Shield Plaque + 512px Civilization Motif Decal
    const shieldPlaque = markNamedPart(makeMesh('pavilion_entry_shield', makeRoundedBox(0.56 * S, 0.62 * S, 0.09 * S, 0.03 * S, 2, 2.4, 0.86), matBrass));
    shieldPlaque.position.set(0, L.eaveY - 0.02 * S, L.postZ + 0.18 * S);
    animGroup.add(shieldPlaque);

    const heraldryMat = makeCanvasDecal('mat_pavilion_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.canopy, primaryColor: '#E8BC52', accentColor: pal.canopyAlt });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('pavilion_crest_decal', shieldPlaque, heraldryMat, [0.42 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Twin hanging front-eave lanterns bridged with iron chains
    const lantCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.05 * S, 0.11 * S], [0, 0.12 * S]], 8);
    const lantGlowGeo = makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    const lantBaseGeo = makeRoundedBox(0.19 * S, 0.05 * S, 0.19 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.postX * 0.56);
        const lz = L.postZ + 0.02 * S;
        const lantY = L.eaveY - 0.44 * S;
        makeStrutBetween(`lantern_chain_${sx > 0 ? 'l' : 'r'}`, [lx, L.eaveY - 0.08 * S, lz], [lx, lantY + 0.16 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const cap = makeMesh(`eave_lantern_cap_${sx > 0 ? 'l' : 'r'}`, lantCapGeo, matIron);
        cap.position.set(lx, lantY + 0.10 * S, lz);
        const glow = makeMesh(`eave_lantern_glow_${sx > 0 ? 'l' : 'r'}`, lantGlowGeo, matGlow, false);
        glow.position.set(lx, lantY, lz);
        const base = makeMesh(`eave_lantern_base_${sx > 0 ? 'l' : 'r'}`, lantBaseGeo, matIron);
        base.position.set(lx, lantY - 0.12 * S, lz);
        animGroup.add(cap, glow, base);
    }
    lantCapGeo.dispose(); lantGlowGeo.dispose(); lantBaseGeo.dispose();

    // 7. Royal Interior Furnishings & Hero Asymmetric Exterior Accents (Structure Knob)
    if (hasRoyalFurnishings) {
        // Central royal feast/map table + golden chalice on the dais
        const tblTop = markNamedPart(makeMesh('pavilion_royal_table', makeRoundedBox(1.32 * S, 0.10 * S, 0.76 * S, 0.03 * S, 2, 2.5), matTimber));
        tblTop.position.set(0, L.daisTopY + 0.72 * S, -0.22 * S);
        const tblRunner = makeMesh('pavilion_table_runner', makeRoundedBox(0.46 * S, 0.12 * S, 0.80 * S, 0.02 * S, 1, 2.6), matCanopyAlt);
        tblRunner.position.set(0, L.daisTopY + 0.725 * S, -0.22 * S);
        animGroup.add(tblTop, tblRunner);
        for (const sx of [-1, 1]) {
            const leg = makeMesh(`table_leg_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.70 * S, 0.56 * S, 0.02 * S, 2, 2.5), matTimber);
            leg.position.set(sx * 0.46 * S, L.daisTopY + 0.35 * S, -0.22 * S);
            animGroup.add(leg);
        }
        const goblet = makeMesh('pavilion_royal_goblet', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.03 * S, 0.06 * S], [0.025 * S, 0.14 * S], [0.09 * S, 0.22 * S], [0.08 * S, 0.28 * S], [0, 0.26 * S]], 12), matBrass);
        goblet.position.set(0.18 * S, L.daisTopY + 0.77 * S, -0.22 * S);
        animGroup.add(goblet);

        // Hero Asymmetry 1 (Front-Left, strictly clamped inside plinth): Stone Brazier Pedestal
        const brazX = Math.min(L.postX + 0.34 * S, L.plinthW * 0.5 - 0.36 * S);
        const brazZ = Math.min(L.postZ + 0.34 * S, L.plinthD * 0.5 - 0.36 * S);
        const brazStand = markNamedPart(makeMesh('pavilion_brazier_stand', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.20 * S, 0.18 * S], [0.13 * S, 0.68 * S], [0.26 * S, 0.84 * S], [0.22 * S, 0.90 * S], [0, 0.84 * S]], 10), matIron));
        brazierPos(brazStand, brazX, L.plinthH - 0.02 * S, brazZ);
        const brazEmber = makeMesh('pavilion_brazier_ember', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 }), matGlow, false);
        brazEmber.position.set(brazX, L.plinthH + 0.86 * S, brazZ);
        animGroup.add(brazStand, brazEmber);

        // Hero Asymmetry 2 (Front-Right, strictly clamped inside plinth): Stone Planter & Cloud-Puff Shrub
        const plantX = -Math.min(L.postX + 0.28 * S, L.plinthW * 0.5 - 0.42 * S);
        const plantZ = Math.min(L.postZ + 0.32 * S, L.plinthD * 0.5 - 0.38 * S);
        const planter = makeMesh('pavilion_stone_planter', makeRoundedBox(0.62 * S, 0.36 * S, 0.48 * S, 0.04 * S, 2, 2.5, 1.08), matStone);
        planter.position.set(plantX, L.plinthH - 0.02 * S + 0.18 * S, plantZ);
        const bush = makeMesh('pavilion_planter_bush', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.88, scaleZ: 1.05 }), matGrass);
        bush.position.set(plantX, L.plinthH + 0.42 * S, plantZ);
        animGroup.add(planter, bush);

        // Hero Asymmetry 3 (Back-Right, strictly clamped inside plinth): Standing Tournament Banner Pole
        const banX = -Math.min(L.postX + 0.36 * S, L.plinthW * 0.5 - 0.32 * S);
        const banZ = -Math.min(L.postZ + 0.28 * S, L.plinthD * 0.5 - 0.32 * S);
        const banBase = makeMesh('banner_stand_base', makeRoundedBox(0.34 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
        banBase.position.set(banX, L.plinthH - 0.02 * S + 0.08 * S, banZ);
        makeStrutBetween('banner_stand_pole', [banX, L.plinthH + 0.10 * S, banZ], [banX, L.plinthH + 2.55 * S, banZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_stand_crossbar', [banX - 0.34 * S, L.plinthH + 2.38 * S, banZ + 0.04 * S], [banX + 0.34 * S, L.plinthH + 2.38 * S, banZ + 0.04 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const standBanner = markNamedPart(makeMesh('pavilion_side_banner', makeSubdividedSheet(0.56 * S, 1.18 * S, 0.02 * S, { segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78, pleatAmp: 0.016 * S, pleatCount: 2, centered: false }), matCanopy));
        standBanner.position.set(banX, L.plinthH + 2.38 * S, banZ + 0.05 * S);
        animGroup.add(banBase, standBanner);
    }

    function brazierPos(mesh, x, y, z) {
        mesh.position.set(x, y, z);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.daisD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.daisTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, dais], { name: 'col_pavilion_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroupNodes, { name: 'col_pavilion_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: viking_longhouse | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered Nordic timber longhouse on stepped stone plinth with sweeping flared roof,
// dragon-prow or turf-sod ridge options, recessed porch, painted shield line, stone hearth & clan banner.

export const meta = {
    id: 'viking_longhouse',
    name: 'Viking Longhouse',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'longhouse', 'viking', 'nordic', 'mead_hall', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_pine', options: ['fjord_pine', 'raven_slate', 'frost_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        roofStyle: { type: 'select', group: 'structure', default: 'dragon_prow', options: ['dragon_prow', 'turf_sod'] },
        hasShieldRackAndHearth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fjord Mead Hall',
            values: { colorway: 'fjord_pine', accentColor: '', footprintWidth: 5.8, roofStyle: 'dragon_prow', hasShieldRackAndHearth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Turf Homestead',
            values: { colorway: 'fjord_pine', accentColor: '', footprintWidth: 4.8, roofStyle: 'turf_sod', hasShieldRackAndHearth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jarls Great Hall',
            values: { colorway: 'raven_slate', accentColor: '', footprintWidth: 6.8, roofStyle: 'dragon_prow', hasShieldRackAndHearth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearthlit Winter Hall',
            values: { colorway: 'frost_birch', accentColor: '#FF9E2C', footprintWidth: 6.3, roofStyle: 'dragon_prow', hasShieldRackAndHearth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sod-Roof Shield Lodge',
            values: { colorway: 'raven_slate', accentColor: '#FF9E2C', footprintWidth: 5.3, roofStyle: 'turf_sod', hasShieldRackAndHearth: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_runestone_shrine', 'nordic_watchtower', 'viking_longship_dock', 'nordic_blacksmith_forge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_pine', 'raven_slate', 'frost_birch'], 'fjord_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.8, 5.8);
    const roofStyle = pick(options.roofStyle, ['dragon_prow', 'turf_sod'], 'dragon_prow');
    const hasShieldRackAndHearth = options.hasShieldRackAndHearth !== undefined ? Boolean(options.hasShieldRackAndHearth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasShieldRackAndHearth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_pine: {
            timber: '#8E5E36', timberDark: '#4F321B', stone: '#737C88', earth: '#5B5042',
            roof: '#4A3C34', turf: '#4C7A3D', cloth: '#B8343E', shieldAlt: '#2C5C8F', glow: '#FF9E2C'
        },
        raven_slate: {
            timber: '#6B4930', timberDark: '#362417', stone: '#5F6773', earth: '#4A4640',
            roof: '#354152', turf: '#3D6840', cloth: '#2D5A88', shieldAlt: '#C98A32', glow: '#FF9624'
        },
        frost_birch: {
            timber: '#A8825B', timberDark: '#593E28', stone: '#848E99', earth: '#7C858C',
            roof: '#5B6775', turf: '#DCE6EE', cloth: '#2F7D6A', shieldAlt: '#B63D44', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.92);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        earthH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.25 * S,
        wallD: 3.35 * S,
        wallTaper,
        roofW: (footprintWidth + 1.05) * S,
        roofD: 4.30 * S,
        pitchH: 2.05 * S,
        roofThick: 0.17 * S,
        roofSag: 0.14 * S,
        porchW: 1.78 * S,
        porchD: 0.92 * S,
        porchPitchH: 0.72 * S,
        rShield: 0.34 * S,
        rBrazier: 0.22 * S
    });

    const matTimber = makeMat('mat_viking_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matTimberDark = makeMat('mat_viking_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle' });
    const matStone = makeMat('mat_viking_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matEarth = makeMat('mat_viking_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.01 });
    const matRoof = makeMat('mat_viking_roof', 'primary_surface', {
        color: roofStyle === 'turf_sod' ? pal.turf : pal.roof,
        roughness: roofStyle === 'turf_sod' ? 0.86 : 0.62,
        metalness: 0.04,
        microKind: roofStyle === 'turf_sod' ? 'bark' : 'roof_tiles'
    });
    const matTurf = makeMat('mat_viking_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02 });
    const matCloth = makeMat('mat_viking_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_viking_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_viking_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viking_timber) matByName.mat_viking_timber.color.set(p.timber);
        if (matByName.mat_viking_timber_dark) matByName.mat_viking_timber_dark.color.set(p.timberDark);
        if (matByName.mat_viking_stone) matByName.mat_viking_stone.color.set(p.stone);
        if (matByName.mat_viking_earth) matByName.mat_viking_earth.color.set(p.earth);
        if (matByName.mat_viking_turf) matByName.mat_viking_turf.color.set(p.turf);
        if (matByName.mat_viking_cloth) matByName.mat_viking_cloth.color.set(p.cloth);
        if (matByName.mat_viking_roof) {
            matByName.mat_viking_roof.color.set(applied.roofStyle === 'turf_sod' ? p.turf : p.roof);
        }
        if (matByName.mat_viking_hearth_glow) {
            matByName.mat_viking_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_viking_hearth_glow, g, 0.22);
            setNightEmissive(matByName.mat_viking_hearth_glow, g, 1.48);
        }
    });

    // 1. Stepped Miniature Diorama Plinth
    const plinth = markNamedPart(makeMesh('longhouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const earthCap = makeMesh('longhouse_earth_cap', makeRoundedBox(L.plinthW - 0.18 * S, L.earthH, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.45), matEarth);
    earthCap.position.set(0, L.plinthH + L.earthH * 0.5 - 0.015 * S, 0);
    animGroup.add(earthCap);

    const deckY = L.plinthH + L.earthH - 0.015 * S;
    const wallBaseY = deckY - 0.02 * S;

    // 2. Tapered Timber Hall & Stone Foundation Dado
    const stoneDado = markNamedPart(makeMesh('longhouse_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.52 * S, L.wallD + 0.14 * S, 0.06 * S, 2, 2.5, 0.96), matStone));
    stoneDado.position.set(0, wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const wallMesh = markNamedPart(makeMesh('longhouse_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matTimber));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    // Horizontal log-belt trim & stave corner pilasters (all 4 sides detailed)
    const beltTrim = makeMesh('longhouse_wall_belt', makeRoundedBox(L.wallW + 0.08 * S, 0.14 * S, L.wallD + 0.08 * S, 0.03 * S, 2, 2.5), matTimberDark);
    beltTrim.position.set(0, wallBaseY + L.wallH * 0.92, 0);
    animGroup.add(beltTrim);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH * 0.96, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerPost = makeMesh(`stave_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            cornerPost.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(cornerPost);
        }
    }
    const bayCount = Math.max(2, Math.round(footprintWidth / 1.8));
    for (let i = 1; i < bayCount; i++) {
        const bx = -L.wallW * 0.44 + (i / bayCount) * (L.wallW * 0.88);
        if (Math.abs(bx) < L.porchW * 0.55) continue;
        for (const sz of [-1, 1]) {
            const bPost = makeMesh(`stave_buttress_${i}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTimberDark);
            bPost.position.set(bx, wallBaseY + L.wallH * 0.48, sz * (L.wallD * 0.5 + 0.02 * S));
            bPost.rotation.x = sz * -0.09;
            animGroup.add(bPost);
        }
    }
    postGeo.dispose();
    buttressGeo.dispose();

    // 3. Sweeping Flared Roof (ridgeAxis: 'x') + Matched Gable Walls
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('longhouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('longhouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimberDark));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable walls matching evalFlaredRoofY with 'x' ridgeAxis (+0.03 * S embed)
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * (gHalfD * 2);
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gWall = makeMesh(`longhouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        gWall.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gWall);
    }
    gableGeo.dispose();

    // Crossed gable bargeboard finials / dragon prows OR turf sod roof details
    if (roofStyle === 'dragon_prow') {
        const dragonHeadPts = [
            [0, -0.14 * S], [0.22 * S, -0.06 * S], [0.46 * S, 0.16 * S], [0.68 * S, 0.44 * S],
            [0.86 * S, 0.56 * S], [0.94 * S, 0.48 * S], [0.76 * S, 0.34 * S], [0.84 * S, 0.24 * S],
            [0.64 * S, 0.16 * S], [0.44 * S, 0.0], [0.34 * S, 0.22 * S], [0.22 * S, 0.12 * S], [0, 0.08 * S]
        ];
        const dragonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dragonHeadPts, 0.14 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        for (const sgn of [-1, 1]) {
            const prow = markNamedPart(makeMesh(`dragon_prow_${sgn > 0 ? 'l' : 'r'}`, dragonGeo, matTimberDark));
            prow.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.04 * S, 0);
            if (sgn < 0) prow.rotation.y = Math.PI;
            animGroup.add(prow);

            const brassEye = makeMesh(`dragon_eye_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
            brassEye.position.set(sgn * (L.roofW * 0.5 + 0.66 * S), roofBaseY + L.pitchH + 0.44 * S, 0);
            animGroup.add(brassEye);
        }
        dragonGeo.dispose();

        // Central roof smoke louver (lyre cupola) with warm hearth glow
        const louverBase = markNamedPart(makeMesh('roof_smoke_louver', makeRoundedBox(1.16 * S, 0.42 * S, 0.72 * S, 0.04 * S, 2, 2.45), matTimberDark));
        louverBase.position.set(0, roofBaseY + L.pitchH + 0.12 * S, 0);
        const louverGlow = makeMesh('roof_louver_glow', makeRoundedBox(0.92 * S, 0.18 * S, 0.76 * S, 0.02 * S, 1, 2.5), matGlow, false);
        louverGlow.position.set(0, roofBaseY + L.pitchH + 0.18 * S, 0);
        const louverCap = makeMesh('roof_louver_cap', makeFlaredRoof(1.42 * S, 0.34 * S, 0.98 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
        louverCap.position.set(0, roofBaseY + L.pitchH + 0.28 * S, 0);
        animGroup.add(louverBase, louverGlow, louverCap);
    } else {
        // Turf-sod roof cushions & crossed timber antler finials
        const sodGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.48, scaleZ: 1.15 });
        const sodCount = 4;
        for (let i = 0; i < sodCount; i++) {
            const sx = -L.roofW * 0.34 + (i / (sodCount - 1)) * (L.roofW * 0.68);
            const sod = makeMesh(`roof_sod_tuft_${i + 1}`, sodGeo, matTurf);
            sod.position.set(sx, roofBaseY + L.pitchH + 0.12 * S, (rand() - 0.5) * 0.16 * S);
            sod.rotation.y = (rand() - 0.5) * 0.35;
            animGroup.add(sod);
        }
        sodGeo.dispose();
        for (const sgn of [-1, 1]) {
            const xEnd = sgn * (L.roofW * 0.5);
            makeStrutBetween(`turf_finial_f_${sgn > 0 ? 'l' : 'r'}`, [xEnd, roofBaseY + L.pitchH - 0.22 * S, 0.32 * S], [xEnd + sgn * 0.12 * S, roofBaseY + L.pitchH + 0.44 * S, -0.26 * S], 0.065 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`turf_finial_b_${sgn > 0 ? 'l' : 'r'}`, [xEnd, roofBaseY + L.pitchH - 0.22 * S, -0.32 * S], [xEnd + sgn * 0.12 * S, roofBaseY + L.pitchH + 0.44 * S, 0.26 * S], 0.065 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
        }
    }

    // 4. Deep Recessed Front Porch & Carved Entrance (+Z)
    const porchZ = L.wallD * 0.5 + L.porchD * 0.5;
    const doorFrame = markNamedPart(makeMesh('longhouse_front_door', makeRecessedPanel(1.24 * S, 1.80 * S, 0.28 * S, 0.12 * S, 0.20 * S, 0.02 * S), matTimberDark));
    doorFrame.position.set(0, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    // Forged iron strap hinges & brass ring pulls inside recessed door
    for (const dy of [0.54 * S, 1.24 * S]) {
        const strap = makeMesh(`door_strap_${dy > 0.8 * S ? 'top' : 'bot'}`, makeRoundedBox(0.92 * S, 0.065 * S, 0.035 * S, 0.01 * S, 1, 2.5), matIron);
        strap.position.set(0, wallBaseY + dy, L.wallD * 0.5 + 0.04 * S);
        animGroup.add(strap);
    }
    const ringGeo = makeTaperedTube([[0, 0.07 * S, 0], [0.07 * S, 0, 0], [0, -0.07 * S, 0], [-0.07 * S, 0, 0]], 0.016 * S, 12, 6, { closed: true });
    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`door_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        pull.position.set(sgn * 0.16 * S, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.07 * S);
        animGroup.add(pull);
    }
    ringGeo.dispose();

    // Projecting gabled porch canopy (ridgeAxis: 'z' perpendicular to main hall)
    const porchBaseY = wallBaseY + 1.88 * S;
    const porchRoof = markNamedPart(makeMesh('longhouse_porch_roof', makeFlaredRoof(L.porchW + 0.42 * S, L.porchPitchH, L.porchD + 0.44 * S, 0.12 * S, 0.06 * S, { ridgeAxis: 'z' }), matRoof));
    porchRoof.position.set(0, porchBaseY, porchZ);
    animGroup.add(porchRoof);

    const pHalfW = L.porchW * 0.48;
    const porchGablePts = [[-pHalfW, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
        const gx = -pHalfW + (k / 6) * (pHalfW * 2);
        const gy = evalFlaredRoofY(gx, L.porchD * 0.45, L.porchW + 0.42 * S, L.porchPitchH, L.porchD + 0.44 * S, 0.06 * S, 'z') + 0.02 * S;
        porchGablePts.push([gx, gy]);
    }
    porchGablePts.push([pHalfW, -0.02 * S]);
    const porchGable = makeMesh('longhouse_porch_gable', makeBeveledExtrude(porchGablePts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S }), matTimber);
    porchGable.position.set(0, porchBaseY, L.wallD * 0.5 + L.porchD - 0.04 * S);
    animGroup.add(porchGable);

    const porchColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 1.92 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.porchW * 0.44);
        const pz = L.wallD * 0.5 + L.porchD - 0.06 * S;
        const col = makeMesh(`porch_col_${sgn > 0 ? 'l' : 'r'}`, porchColGeo, matTimberDark);
        col.position.set(px, wallBaseY + 0.96 * S, pz);
        animGroup.add(col);
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.46 * S, pz], [px - sgn * 0.34 * S, wallBaseY + 1.86 * S, pz], 0.042 * S, matTimberDark, { parent: animGroup, embed: 0.025 * S });
    }
    porchColGeo.dispose();

    // Stepping stones clamped strictly inside plinth front edge
    const maxStepZ = L.plinthD * 0.5 - 0.24 * S;
    for (const [si, sx, sz, sw, sd] of [
        [1, 0, Math.min(L.wallD * 0.5 + 0.36 * S, maxStepZ), 1.32 * S, 0.42 * S],
        [2, 0.04 * S, Math.min(L.wallD * 0.5 + 0.84 * S, maxStepZ), 1.04 * S, 0.36 * S]
    ]) {
        const step = makeMesh(`porch_step_${si}`, makeRoundedBox(sw, 0.09 * S, sd, 0.03 * S, 1, 2.4), matStone);
        step.position.set(sx, deckY + 0.03 * S, sz);
        animGroup.add(step);
    }

    // 512px Norse Knotwork Crest Plaque on porch gable
    const crestMat = makeCanvasDecal('mat_viking_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timberDark, primaryColor: '#E5B44C', accentColor: pal.cloth
        });
        ctx2d.strokeStyle = '#E5B44C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('porch_gable_crest', porchGable, crestMat, [0.44 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Recessed Glowing Windows (Front, Back, and Both Gables)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.34 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpreadX = Math.max(1.48 * S, L.wallW * 0.29);

    const winSpecs = [
        [1, winSpreadX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -winSpreadX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, -winSpreadX * 0.85, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, winSpreadX * 0.85, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`longhouse_win_frame_${wi}`, winFrameGeo, matTimberDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`longhouse_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`longhouse_win_sill_${wi}`, winSillGeo, matTimberDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // 6. Permanent Asymmetric Diorama Storytelling (Firewood Stack + Nordic Boulders & Moss Tufts)
    const logGeo = makeLatheProfile([[0, -0.34 * S], [0.068 * S, -0.34 * S], [0.072 * S, 0], [0.068 * S, 0.34 * S], [0, 0.34 * S]], 8);
    const woodX = Math.max(-(L.plinthW * 0.5 - 0.52 * S), -L.wallW * 0.34);
    const woodZ = Math.min(L.plinthD * 0.5 - 0.30 * S, L.wallD * 0.5 + 0.34 * S);
    for (const [li, dx, dy] of [[1, -0.14 * S, 0.07 * S], [2, 0, 0.07 * S], [3, 0.14 * S, 0.07 * S], [4, -0.07 * S, 0.19 * S], [5, 0.07 * S, 0.19 * S]]) {
        const logM = makeMesh(`firewood_log_${li}`, logGeo, matTimber);
        logM.position.set(woodX + dx, deckY + dy, woodZ);
        logM.rotation.set(0, 0.06 * (li % 2 ? 1 : -1), Math.PI * 0.5);
        animGroup.add(logM);
    }
    logGeo.dispose();

    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1 });
    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15 });
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.40 * S;
    for (const [ri, rx, rz, isBush] of [
        [1, -maxPropX * 0.92, maxPropZ * 0.88, false],
        [2, maxPropX * 0.90, -maxPropZ * 0.86, true],
        [3, -maxPropX * 0.88, -maxPropZ * 0.84, true]
    ]) {
        const m = makeMesh(isBush ? `nordic_shrub_${ri}` : `nordic_boulder_${ri}`, isBush ? bushGeo : rockGeo, isBush ? matTurf : matStone);
        m.position.set(rx, deckY + 0.14 * S, rz);
        m.rotation.y = rand() * Math.PI;
        animGroup.add(m);
    }
    rockGeo.dispose();
    bushGeo.dispose();

    // 7. Structure Knob Branch: Shield Rack, Asymmetric Stone Hearth Chimney, Iron Brazier & Clan Banner
    let exhaustPos = [0, roofBaseY + L.pitchH + 0.52 * S, 0];
    if (hasShieldRackAndHearth) {
        // Asymmetric Stone Hearth Chimney on back-right roof slope
        const chimX = L.wallW * 0.28;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('longhouse_hearth_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.055 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('longhouse_chimney_cap', makeRoundedBox(0.92 * S, 0.18 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimEmber = makeMesh('longhouse_chimney_ember', makeRoundedBox(0.52 * S, 0.08 * S, 0.52 * S, 0.02 * S, 1, 2.4), matGlow, false);
        chimEmber.position.set(chimX, wallBaseY + chimH + 0.12 * S, chimZ);
        animGroup.add(chimney, chimCap, chimEmber);
        exhaustPos = [chimX, wallBaseY + chimH + 0.18 * S, chimZ];

        // Painted Round Viking Shields mounted along front & back eaves beams
        const shieldProfile = [[0, -0.04 * S], [L.rShield, -0.03 * S], [L.rShield, 0.03 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]];
        const shieldGeo = makeLatheProfile(shieldProfile, 16);
        const bossGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.08 * S, 0.055 * S], [0, 0.075 * S]], 12);
        const shieldDecalMat = makeCanvasDecal('mat_viking_shield_decal', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.48;
            ctx2d.fillStyle = pal.cloth;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.shieldAlt;
            for (let q = 0; q < 4; q++) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rOuter * 0.88, q * Math.PI * 0.5, q * Math.PI * 0.5 + Math.PI * 0.25);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.strokeStyle = '#E5B44C';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * 0.91, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.12 });

        const shieldY = wallBaseY + 0.86 * S;
        const shieldOffsets = [-L.wallW * 0.34, L.wallW * 0.34];
        for (const [si, sx] of shieldOffsets.entries()) {
            for (const sz of [1, -1]) {
                const sh = markNamedPart(makeMesh(`viking_shield_${si + 1}_${sz > 0 ? 'f' : 'b'}`, shieldGeo, matTimber));
                sh.position.set(sx, shieldY, sz * (L.wallD * 0.5 + 0.09 * S));
                sh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(sh);

                const boss = makeMesh(`viking_shield_boss_${si + 1}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matIron);
                boss.position.set(sx, shieldY, sz * (L.wallD * 0.5 + 0.125 * S));
                boss.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(boss);

                mountSurfaceDecal(`viking_shield_face_${si + 1}_${sz > 0 ? 'f' : 'b'}`, sh, shieldDecalMat, [L.rShield * 1.76, L.rShield * 1.76], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
                });
            }
        }
        shieldGeo.dispose();
        bossGeo.dispose();

        // Asymmetric Stone Brazier clamped strictly inside plinth front-right
        const brazX = Math.min(L.plinthW * 0.5 - L.rBrazier - 0.18 * S, L.porchW * 0.5 + 0.62 * S);
        const brazZ = Math.min(L.plinthD * 0.5 - L.rBrazier - 0.18 * S, L.wallD * 0.5 + 0.58 * S);
        const brazPed = markNamedPart(makeMesh('nordic_brazier_pedestal', makeRoundedBox(0.38 * S, 0.52 * S, 0.38 * S, 0.04 * S, 2, 2.5, 0.85), matStone));
        brazPed.position.set(brazX, deckY + 0.25 * S, brazZ);
        const brazBowl = makeMesh('nordic_brazier_bowl', makeLatheProfile([[0, 0], [0.14 * S, 0], [L.rBrazier, 0.18 * S], [0.19 * S, 0.22 * S], [0, 0.14 * S]], 12), matIron);
        brazBowl.position.set(brazX, deckY + 0.48 * S, brazZ);
        const brazEmber = makeMesh('nordic_brazier_ember', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleY: 0.68 }), matGlow, false);
        brazEmber.position.set(brazX, deckY + 0.66 * S, brazZ);
        animGroup.add(brazPed, brazBowl, brazEmber);

        // Asymmetric Viking Clan Banner on Front-Left Timber Post (clamped inside plinth)
        const flagX = Math.max(-(L.plinthW * 0.5 - 0.32 * S), -(L.wallW * 0.48 + 0.26 * S));
        const flagZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.34 * S);
        const flagH = 2.65 * S;
        const flagPost = markNamedPart(makeMesh('clan_banner_post', makeRoundedBox(0.12 * S, flagH, 0.12 * S, 0.025 * S, 1, 2.5), matTimberDark));
        flagPost.position.set(flagX, deckY + flagH * 0.5 - 0.02 * S, flagZ);
        const flagFinial = makeMesh('clan_banner_finial', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.4 }), matBrass);
        flagFinial.position.set(flagX, deckY + flagH + 0.04 * S, flagZ);
        animGroup.add(flagPost, flagFinial);

        makeStrutBetween('clan_banner_arm', [flagX, deckY + flagH - 0.22 * S, flagZ], [flagX + 0.66 * S, deckY + flagH - 0.22 * S, flagZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const bannerCloth = markNamedPart(makeMesh('clan_banner_cloth', makeSubdividedSheet(0.52 * S, 1.08 * S, 0.022 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.07 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        }), matCloth));
        bannerCloth.position.set(flagX + 0.36 * S, deckY + flagH - 0.28 * S, flagZ);
        animGroup.add(bannerCloth);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`banner_ring_${dx > 0 ? 'l' : 'r'}`, [flagX + 0.36 * S + dx, deckY + flagH - 0.22 * S, flagZ], [flagX + 0.36 * S + dx, deckY + flagH - 0.31 * S, flagZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckY, Math.min(L.plinthD * 0.5 - 0.12 * S, L.wallD * 0.5 + L.porchD + 0.18 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (roofStyle === 'dragon_prow' ? 0.58 * S : 0.22 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.22, wallBaseY + 1.12 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, exhaustPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_longhouse_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_longhouse_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(porchRoof, { name: 'col_longhouse_porch', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
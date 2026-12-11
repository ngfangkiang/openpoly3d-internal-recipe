// Asset: ice_carved_aurora_geothermal_outpost | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Vinyl-chibi glacier-carved geothermal research outpost with flared snow roof, aurora cupola & condenser rig.
// Static diorama with localized aurora/thermal night glow, recessed airlock, 512px insignia & plinth-clamped props.

export const meta = {
    id: 'ice_carved_aurora_geothermal_outpost',
    name: 'Ice-Carved Aurora Geothermal Outpost',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'geothermal_vent'],
    sceneTags: ['building', 'outpost', 'arctic', 'ice', 'aurora', 'geothermal', 'research', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_aurora', options: ['glacier_aurora', 'polar_amber', 'twilight_cryo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasAuroraSpireAndCondenser: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Aurora Outpost',
            values: { colorway: 'glacier_aurora', accentColor: '', footprintWidth: 4.6, hasAuroraSpireAndCondenser: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ice Shelter',
            values: { colorway: 'glacier_aurora', accentColor: '', footprintWidth: 4.0, hasAuroraSpireAndCondenser: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Polar Station',
            values: { colorway: 'polar_amber', accentColor: '', footprintWidth: 5.2, hasAuroraSpireAndCondenser: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Borealis Night',
            values: { colorway: 'twilight_cryo', accentColor: '#2EE6C5', footprintWidth: 4.6, hasAuroraSpireAndCondenser: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Bare Tundra Lodge',
            values: { colorway: 'polar_amber', accentColor: '#FF9E2C', footprintWidth: 4.9, hasAuroraSpireAndCondenser: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_ice_sled', 'aurora_beacon_lantern', 'frost_expedition_ranger', 'geothermal_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_aurora', 'polar_amber', 'twilight_cryo'], 'glacier_aurora');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasAuroraSpireAndCondenser = options.hasAuroraSpireAndCondenser !== undefined ? Boolean(options.hasAuroraSpireAndCondenser) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasAuroraSpireAndCondenser, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_aurora: {
            ice: '#CFEBF7', snow: '#EEF6FC', trim: '#344B63', brass: '#D4A24C',
            steel: '#3A4452', crystal: '#7FD8F5', cloth: '#D95D39', glow: '#2EE6C5'
        },
        polar_amber: {
            ice: '#DCECF5', snow: '#F2F7FB', trim: '#3F4B59', brass: '#DC9F44',
            steel: '#353C46', crystal: '#92D2F2', cloth: '#C94B38', glow: '#FF9E2C'
        },
        twilight_cryo: {
            ice: '#B8D4EC', snow: '#E4EEF8', trim: '#283652', brass: '#C79B52',
            steel: '#2E3647', crystal: '#6BC2F5', cloth: '#4C7BD9', glow: '#5CEEFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_aurora;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWVal = footprintWidth * S;
    const wallHVal = 2.65 * S;
    const wallDVal = 3.55 * S;
    const plinthHVal = 0.28 * S;
    const ledgeHVal = 0.16 * S;
    const wallBaseYVal = plinthHVal + ledgeHVal - 0.03 * S;
    const roofBaseYVal = wallBaseYVal + wallHVal - 0.07 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.85) * S,
        plinthH: plinthHVal,
        plinthD: 5.10 * S,
        ledgeW: (footprintWidth + 0.42) * S,
        ledgeH: ledgeHVal,
        ledgeD: (3.55 + 0.42) * S,
        wallW: wallWVal,
        wallH: wallHVal,
        wallD: wallDVal,
        wallTaper: 0.92,
        wallBaseY: wallBaseYVal,
        roofW: (footprintWidth + 0.90) * S,
        roofD: 4.38 * S,
        pitchH: 1.72 * S,
        roofThick: 0.18 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.09) * S,
        roofBaseY: roofBaseYVal,
        doorX: -0.34 * S,
        hasAuroraSpireAndCondenser: hasAuroraSpireAndCondenser ? 1 : 0
    });

    const matSnow = makeMat('mat_outpost_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.89, metalness: 0.01, microKind: 'stone', weathering: 'none'
    });
    const matIce = makeMat('mat_outpost_ice', 'stone_mineral', {
        color: pal.ice, roughness: 0.44, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_outpost_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_outpost_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_outpost_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_outpost_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_outpost_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_outpost_aurora_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_aurora;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_outpost_ice) matByName.mat_outpost_ice.color.set(p.ice);
        if (matByName.mat_outpost_snow) matByName.mat_outpost_snow.color.set(p.snow);
        if (matByName.mat_outpost_trim) matByName.mat_outpost_trim.color.set(p.trim);
        if (matByName.mat_outpost_brass) matByName.mat_outpost_brass.color.set(p.brass);
        if (matByName.mat_outpost_steel) matByName.mat_outpost_steel.color.set(p.steel);
        if (matByName.mat_outpost_cloth) matByName.mat_outpost_cloth.color.set(p.cloth);
        if (matByName.mat_outpost_crystal) matByName.mat_outpost_crystal.color.set(p.crystal);
        if (matByName.mat_outpost_aurora_glow) {
            matByName.mat_outpost_aurora_glow.color.set(g);
            setDayEmissive(matByName.mat_outpost_aurora_glow, g, 0.28);
            setNightEmissive(matByName.mat_outpost_aurora_glow, g, 1.55);
        }
    });

    // 1. Stepped glacier plinth & ice foundation ledge (non-coplanar stepped tiers)
    const plinth = markNamedPart(makeMesh('outpost_snow_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matSnow));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const iceLedge = markNamedPart(makeMesh('outpost_ice_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.06 * S, 2, 2.45)), matIce));
    iceLedge.position.set(0, L.plinthH + L.ledgeH * 0.5 - 0.02 * S, 0);
    animGroup.add(iceLedge);

    // 2. Ice-carved tapered main hall, dado band & corner glacier buttresses
    const hullMesh = markNamedPart(makeMesh('outpost_ice_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.4, L.wallTaper), matIce));
    hullMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hullMesh);

    const dadoBand = makeMesh('outpost_thermal_dado', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5)), matTrim);
    dadoBand.position.set(0, L.wallBaseY + 0.22 * S, 0);
    animGroup.add(dadoBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.06 * S, 0.36 * S, 0.05 * S, 2, 2.45, 0.86));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.42 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.wallW * 0.47);
            const bz = sz * (L.wallD * 0.47);
            const pier = makeMesh(`ice_buttress_${tag}`, buttressGeo, matIce);
            pier.position.set(bx, L.wallBaseY + L.wallH * 0.5, bz);
            const clampBand = makeMesh(`buttress_clamp_${tag}`, clampGeo, matSteel);
            clampBand.position.set(bx, L.wallBaseY + L.wallH * 0.68, bz);
            animGroup.add(pier, clampBand);
        }
    }
    buttressGeo.dispose();
    clampGeo.dispose();

    // 3. Flared roof (ridgeAxis: 'x'), stepped snow cap, gables & transverse structural ribs
    const roofMesh = markNamedPart(makeMesh('outpost_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matTrim));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const snowRoofMesh = makeMesh('outpost_roof_snow_cap', makeFlaredRoof(L.roofW - 0.14 * S, L.pitchH - 0.03 * S, L.roofD - 0.14 * S, 0.10 * S, L.roofSag * 0.9, { ridgeAxis: 'x' }), matSnow);
    snowRoofMesh.position.set(0, L.roofBaseY + 0.10 * S, 0);
    animGroup.add(snowRoofMesh);

    const ridgeBeam = makeMesh('outpost_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.20 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matSteel);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.10 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.025 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`outpost_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matIce);
        gMesh.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // Roof transverse brass-trimmed structural arch ribs for top-down silhouette richness
    const ribPts = [];
    for (let k = 0; k <= 8; k++) {
        const rz = -L.roofD * 0.44 + (k / 8) * (L.roofD * 0.88);
        const ry = evalFlaredRoofY(0, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.17 * S;
        ribPts.push([0, ry, rz]);
    }
    const roofRibGeo = makeTaperedTube(ribPts, 0.065 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    for (const [ri, rx] of [-L.roofW * 0.30, L.roofW * 0.30].entries()) {
        const rib = makeMesh(`roof_ice_rib_${ri + 1}`, roofRibGeo, matBrass);
        rib.position.set(rx, L.roofBaseY, 0);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    // 4. Central Aurora Observatory Cupola Dome on roof ridge
    const cupolaY = L.roofBaseY + L.pitchH + 0.02 * S;
    const rCupola = 0.66 * S;
    const cupolaBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rCupola * 1.06, 0], [rCupola * 1.06, 0.12 * S],
        [rCupola * 0.94, 0.18 * S], [rCupola * 0.90, 0.36 * S], [0, 0.36 * S]
    ], 10));
    const cupolaBase = markNamedPart(makeMesh('aurora_cupola_base', cupolaBaseGeo, matSteel));
    cupolaBase.position.set(0, cupolaY - 0.10 * S, 0);
    animGroup.add(cupolaBase);

    const auroraCoreGeo = makeLatheProfile([
        [0, 0], [rCupola * 0.72, 0], [rCupola * 0.76, 0.16 * S],
        [rCupola * 0.58, 0.28 * S], [0, 0.32 * S]
    ], 12);
    const auroraCore = makeMesh('aurora_cupola_core', auroraCoreGeo, matGlow, false);
    auroraCore.position.set(0, cupolaY + 0.22 * S, 0);
    animGroup.add(auroraCore);

    const domeGeo = makeLatheProfile([
        [0, 0], [rCupola * 0.86, 0], [rCupola * 0.86, 0.12 * S],
        [rCupola * 0.78, 0.32 * S], [rCupola * 0.56, 0.48 * S],
        [rCupola * 0.28, 0.58 * S], [0, 0.62 * S]
    ], 14);
    const domeGlass = markNamedPart(makeMesh('aurora_cupola_dome', domeGeo, matCrystal, false));
    domeGlass.position.set(0, cupolaY + 0.22 * S, 0);
    animGroup.add(domeGlass);

    const domeFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.04 * S, 0.22 * S], [0, 0.24 * S]
    ], 8));
    const domeFinial = makeMesh('aurora_cupola_finial', domeFinialGeo, matBrass);
    domeFinial.position.set(0, cupolaY + 0.80 * S, 0);
    animGroup.add(domeFinial);

    // 5. Recessed Front Airlock Vestibule (+Z), blast seal, snow porch & steps
    const doorW = 1.24 * S;
    const doorH = 1.78 * S;
    const doorD = 0.30 * S;
    const airlockFrame = markNamedPart(makeMesh('outpost_airlock_frame', makeRecessedPanel(doorW, doorH, doorD, 0.13 * S, 0.20 * S, 0.025 * S), matSteel));
    airlockFrame.position.set(L.doorX, L.wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(airlockFrame);

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.06 * S], [0.24 * S, 0.09 * S], [0, 0.09 * S]
    ], 12));
    const blastSeal = makeMesh('airlock_blast_seal', sealGeo, matBrass);
    blastSeal.rotation.x = Math.PI * 0.5;
    blastSeal.position.set(L.doorX, L.wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(blastSeal);

    const airlockStripGeo = makeRoundedBox(0.055 * S, 0.62 * S, 0.04 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`airlock_status_${sgn > 0 ? 'l' : 'r'}`, airlockStripGeo, matGlow, false);
        strip.position.set(L.doorX + sgn * 0.52 * S, L.wallBaseY + 1.02 * S, L.wallD * 0.5 + 0.21 * S);
        animGroup.add(strip);
    }
    airlockStripGeo.dispose();

    // Angled snow-shedding porch awning + twin steel support struts
    const porchRoof = makeMesh('outpost_porch_canopy', makeRoundedBox(1.64 * S, 0.14 * S, 0.78 * S, 0.04 * S, 2, 2.4), matTrim);
    porchRoof.position.set(L.doorX, L.wallBaseY + 1.96 * S, L.wallD * 0.5 + 0.36 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);
    const porchSnow = makeMesh('outpost_porch_snow', makeRoundedBox(1.52 * S, 0.08 * S, 0.68 * S, 0.03 * S, 2, 2.3), matSnow);
    porchSnow.position.set(L.doorX, L.wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.35 * S);
    porchSnow.rotation.x = 0.24;
    animGroup.add(porchSnow);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_strut_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.64 * S, L.wallBaseY + 1.44 * S, L.wallD * 0.5 + 0.02 * S],
            [L.doorX + sgn * 0.64 * S, L.wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.62 * S],
            0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Stepped non-overlapping entry stairs strictly clamped inside plinth
    const step1 = makeMesh('outpost_entry_step_1', makeRoundedBox(1.38 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.4), matSteel);
    step1.position.set(L.doorX, L.plinthH + 0.06 * S, L.ledgeD * 0.5 + 0.20 * S);
    animGroup.add(step1);

    // Wall-mounted arctic entry lantern bridged with solid bracket
    const lanternX = L.doorX - 0.78 * S;
    const lanternY = L.wallBaseY + 1.42 * S;
    const lanternZ = L.wallD * 0.5 + 0.28 * S;
    makeStrutBetween('entry_lantern_arm', [lanternX, lanternY + 0.16 * S, L.wallD * 0.5 - 0.02 * S], [lanternX, lanternY + 0.16 * S, lanternZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    const lanternCap = makeMesh('entry_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.09 * S, 0.08 * S], [0, 0.12 * S]], 8), matBrass);
    lanternCap.position.set(lanternX, lanternY + 0.08 * S, lanternZ);
    const lanternCore = makeMesh('entry_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanternX, lanternY - 0.02 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore);

    // 512px Polar Outpost Insignia Decal on front airlock lintel
    const badgeMat = makeCanvasDecal('mat_outpost_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: glowHex });
        ctx2d.fillStyle = '#EEF6FC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AURORA-07', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('outpost_lintel_badge', airlockFrame, badgeMat, [0.46 * S, 0.46 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 6. Taper-matched armored thermal portholes on all 4 facades
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.80 * S, 0.20 * S, 0.10 * S, 0.11 * S, 0.02 * S);
    const winPaneGeo = makeRoundedBox(0.60 * S, 0.56 * S, 0.04 * S, 0.015 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.10 * S, 0.24 * S, 0.025 * S, 1, 2.4);
    const winY = L.wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.12 * S, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -0.95 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.52 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0.15 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`outpost_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wp = makeMesh(`outpost_win_pane_${wi}`, winPaneGeo, matGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wp.rotation.set(0, ry, 0);
        wp.rotateX(tilt);
        const ws = makeMesh(`outpost_win_sill_${wi}`, winSillGeo, matSnow);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wp, ws);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();
    winSillGeo.dispose();

    // 7. Back-3/4 Polish: Rear geothermal heat-exchanger radiator bank & recessed service hatch
    const rearWallZ = -(L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (0.90 * S / L.wallH)) + 0.04 * S);
    const radFrame = markNamedPart(makeMesh('rear_geothermal_radiator', makeRecessedPanel(1.24 * S, 1.12 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, { face: '-z' }), matSteel));
    radFrame.position.set(0.68 * S, L.wallBaseY + 1.12 * S, rearWallZ - 0.06 * S);
    animGroup.add(radFrame);
    const finGeo = makeRoundedBox(0.08 * S, 0.86 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let fi = -2; fi <= 2; fi++) {
        const fin = makeMesh(`rear_rad_fin_${fi + 3}`, finGeo, matBrass);
        fin.position.set(0.68 * S + fi * 0.20 * S, L.wallBaseY + 1.12 * S, rearWallZ - 0.12 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();
    for (const dx of [-0.36 * S, 0.36 * S]) {
        makeStrutBetween(
            `rear_rad_pipe_${dx > 0 ? 'l' : 'r'}`,
            [0.68 * S + dx, L.wallBaseY + 0.58 * S, rearWallZ - 0.12 * S],
            [0.68 * S + dx, L.plinthH + 0.04 * S, rearWallZ - 0.12 * S],
            0.055 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 8. Grounded Plinth Props (Thermal supply crate + snowdrifts, strictly inside plinth)
    const crateX = Math.min(L.plinthW * 0.5 - 0.48 * S, 1.32 * S);
    const crateZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.ledgeD * 0.5 + 0.22 * S);
    const crateMesh = markNamedPart(makeMesh('geothermal_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.44 * S, 0.48 * S, 0.04 * S, 2, 2.5)), matCloth));
    crateMesh.position.set(crateX, L.plinthH + 0.20 * S, crateZ);
    crateMesh.rotation.y = -0.22;
    const crateLid = makeMesh('geothermal_crate_lid', makeRoundedBox(0.66 * S, 0.08 * S, 0.52 * S, 0.025 * S, 1, 2.5), matSteel);
    crateLid.position.set(crateX, L.plinthH + 0.42 * S, crateZ);
    crateLid.rotation.y = -0.22;
    animGroup.add(crateMesh, crateLid);

    const driftGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.52, scaleZ: 1.15 });
    for (const [di, dx, dz, ry] of [
        [1, -(L.plinthW * 0.5 - 0.62 * S), L.plinthD * 0.5 - 0.55 * S, 0.4],
        [2, L.plinthW * 0.5 - 0.58 * S, -(L.plinthD * 0.5 - 0.58 * S), -0.6]
    ]) {
        const drift = makeMesh(`snow_drift_${di}`, driftGeo, matSnow);
        drift.position.set(dx, L.plinthH + 0.10 * S, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    // 9. Hero Asymmetric Geothermal Condenser Tank, Steam Stack & Aurora Telemetry Spire
    if (hasAuroraSpireAndCondenser) {
        const rTank = 0.44 * S;
        const tankX = Math.min(L.plinthW * 0.5 - rTank - 0.14 * S, L.wallW * 0.5 + 0.52 * S);
        const tankZ = -0.58 * S;

        const cradle = makeMesh('condenser_cradle', bakeConvexEdgeHighlight(makeRoundedBox(rTank * 2.1, 0.22 * S, rTank * 2.1, 0.04 * S, 2, 2.4)), matSteel);
        cradle.position.set(tankX, L.plinthH + 0.09 * S, tankZ);
        animGroup.add(cradle);

        const tankGeo = makeLatheProfile([
            [0, 0], [rTank * 0.88, 0], [rTank, 0.16 * S], [rTank, 1.56 * S],
            [rTank * 0.84, 1.82 * S], [rTank * 0.36, 1.98 * S], [0, 2.02 * S]
        ], 14);
        const tankMesh = markNamedPart(makeMesh('geothermal_condenser_tank', tankGeo, matTrim));
        tankMesh.position.set(tankX, L.plinthH + 0.18 * S, tankZ);
        animGroup.add(tankMesh);

        const bandGeo = makeLatheProfile([
            [rTank * 0.98, 0], [rTank * 1.08, 0], [rTank * 1.08, 0.12 * S], [rTank * 0.98, 0.12 * S]
        ], 14);
        for (const [bi, by] of [0.58 * S, 1.32 * S].entries()) {
            const band = makeMesh(`condenser_band_${bi + 1}`, bandGeo, matBrass);
            band.position.set(tankX, L.plinthH + by, tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Geothermal chimney stack rising beside roof eave
        const stackX = tankX - 0.16 * S;
        const stackZ = tankZ - 0.52 * S;
        const stackH = L.wallH + L.pitchH * 0.78;
        const stackGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, stackH * 0.72],
            [0.24 * S, stackH * 0.78], [0.16 * S, stackH], [0, stackH]
        ], 10);
        const stackMesh = markNamedPart(makeMesh('geothermal_vent_stack', stackGeo, matSteel));
        stackMesh.position.set(stackX, L.plinthH + 0.12 * S, stackZ);
        animGroup.add(stackMesh);

        const stackGlow = makeMesh('geothermal_stack_ring', makeLatheProfile([
            [0, 0], [0.25 * S, 0], [0.25 * S, 0.14 * S], [0, 0.14 * S]
        ], 10), matGlow, false);
        stackGlow.position.set(stackX, L.plinthH + 0.12 * S + stackH * 0.74, stackZ);
        animGroup.add(stackGlow);

        // Curved brass geothermal manifold pipes bridging tank -> hull & stack
        const pipeCurve1 = [
            [tankX, L.plinthH + 1.98 * S, tankZ],
            [tankX, L.plinthH + 2.38 * S, tankZ],
            [L.wallW * 0.48, L.plinthH + 2.38 * S, tankZ],
            [L.wallW * 0.42, L.plinthH + 2.18 * S, tankZ]
        ];
        const pipe1 = makeMesh('geothermal_pipe_upper', makeTaperedTube(pipeCurve1, 0.08 * S, 12, 8), matBrass);
        animGroup.add(pipe1);
        makeStrutBetween('geothermal_pipe_bridge', [tankX, L.plinthH + 1.15 * S, tankZ], [L.wallW * 0.45, L.plinthH + 1.15 * S, tankZ], 0.07 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('stack_wall_brace', [stackX, L.plinthH + 2.15 * S, stackZ], [L.wallW * 0.46, L.plinthH + 2.15 * S, stackZ + 0.18 * S], 0.04 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        // Left-side (-X) Aurora Telemetry Spire + Faceted Glacial Crystal Cluster (clamped inside plinth)
        const mastX = Math.max(-(L.plinthW * 0.5 - 0.42 * S), -(L.wallW * 0.5 + 0.48 * S));
        const mastZ = -0.35 * S;
        const mastH = L.wallH + L.pitchH + 0.72 * S;
        const mastBase = makeMesh('aurora_mast_plinth', makeRoundedBox(0.46 * S, 0.24 * S, 0.46 * S, 0.04 * S, 2, 2.4), matSteel);
        mastBase.position.set(mastX, L.plinthH + 0.10 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('aurora_telemetry_spire', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.08 * S, mastH * 0.6], [0.045 * S, mastH], [0, mastH]
        ], 8), matSteel));
        mastPole.position.set(mastX, L.plinthH + 0.18 * S, mastZ);
        const mastRing = makeMesh('aurora_spire_coil', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.26 * S, 0.08 * S], [0.22 * S, 0.16 * S], [0, 0.16 * S]
        ], 10), matBrass);
        mastRing.position.set(mastX, L.plinthH + mastH * 0.78, mastZ);
        const mastTip = makeMesh('aurora_spire_beacon', makeLatheProfile([
            [0, 0], [0.09 * S, 0.06 * S], [0.09 * S, 0.20 * S], [0, 0.30 * S]
        ], 8), matGlow, false);
        mastTip.position.set(mastX, L.plinthH + 0.14 * S + mastH, mastZ);
        animGroup.add(mastBase, mastPole, mastRing, mastTip);
        makeStrutBetween('aurora_mast_brace', [mastX, L.plinthH + 2.20 * S, mastZ], [-(L.wallW * 0.46), L.plinthH + 2.20 * S, mastZ], 0.036 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        // Faceted Glacial Ice Crystal Cluster on left-front plinth corner
        const cryBaseX = Math.max(-(L.plinthW * 0.5 - 0.48 * S), -(L.wallW * 0.5 + 0.42 * S));
        const cryBaseZ = Math.min(L.plinthD * 0.5 - 0.58 * S, 0.95 * S);
        const crySpecs = [
            [0, 0, 0.88 * S, 0.18 * S, 0.08, -0.14],
            [0.20 * S, 0.16 * S, 0.58 * S, 0.14 * S, 0.22, 0.18],
            [-0.16 * S, 0.18 * S, 0.48 * S, 0.12 * S, -0.20, 0.24]
        ];
        for (const [ci, [ox, oz, ch, rCry, rx, rz]] of crySpecs.entries()) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rCry * 0.85, 0], [rCry, ch * 0.62], [0, ch]
            ], 6)));
            const crystal = makeMesh(`glacier_crystal_${ci + 1}`, cGeo, matCrystal, false);
            crystal.position.set(cryBaseX + ox, L.plinthH - 0.04 * S, cryBaseZ + oz);
            crystal.rotation.set(rx + (rand() - 0.5) * 0.06, ci * 1.1, rz);
            animGroup.add(crystal);
        }
    }

    // Standard Building Bounded-Autonomy Sockets (canonical SocketTag values)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.ledgeD * 0.5 + 0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, cupolaY + 1.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [L.wallW * 0.5 + 0.02 * S, L.wallBaseY + 0.88 * S, -0.58 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_outpost_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
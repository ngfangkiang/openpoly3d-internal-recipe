// Asset: rts_ship_dock | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS naval shipyard dock with U-shaped wet slipway, tapered boathouse, asymmetric control tower, articulated gantry crane, radar & skinned faction pennant.
export const meta = {
    id: 'rts_ship_dock',
    name: 'RTS Ship Dock',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'naval_dock'],
    sceneTags: ['rts', 'dock', 'shipyard', 'harbor', 'building', 'naval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_navy', options: ['allied_navy', 'crimson_armada', 'vanguard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dockWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        hasRadarAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Naval Dock', values: { colorway: 'allied_navy', accentColor: '', dockWidth: 5.2, hasGantryCrane: true, hasRadarAndBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Pier', values: { colorway: 'vanguard_olive', accentColor: '', dockWidth: 4.4, hasGantryCrane: false, hasRadarAndBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armada Drydock', values: { colorway: 'crimson_armada', accentColor: '', dockWidth: 6.0, hasGantryCrane: true, hasRadarAndBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'allied_navy', accentColor: '#00E5FF', dockWidth: 5.6, hasGantryCrane: true, hasRadarAndBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forward Supply Slip', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', dockWidth: 4.8, hasGantryCrane: true, hasRadarAndBeacon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_patrol_gunboat', 'rts_coastal_turret', 'rts_supply_depot', 'rts_naval_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeCurvedPatch,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_navy', 'crimson_armada', 'vanguard_olive'], 'allied_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dockWidth = clamp(options.dockWidth, 4.4, 6.0, 5.2);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const hasRadarAndBeacon = options.hasRadarAndBeacon !== undefined ? Boolean(options.hasRadarAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dockWidth, hasGantryCrane, hasRadarAndBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_navy: { hull: '#DCE4EE', roof: '#2E588A', flag: '#2F6FD6', trim: '#465466', glow: '#00E5FF', water: '#247BA0' },
        crimson_armada: { hull: '#E8DDD2', roof: '#8E2D38', flag: '#C93B4B', trim: '#4A3D42', glow: '#FF9E2C', water: '#1F6D8C' },
        vanguard_olive: { hull: '#E3DEC8', roof: '#3B6E4C', flag: '#3B8C5A', trim: '#475248', glow: '#FFBE42', water: '#2A7A8C' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = (dockWidth + 0.8) * S;
    const baseD = 5.8 * S;
    const waterH = 0.16 * S;
    const quayH = 0.50 * S;
    const quayD = 2.70 * S;
    const quayZ = -baseD * 0.5 + quayD * 0.5 + 0.14 * S;
    const quayFrontZ = quayZ + quayD * 0.5;
    const pierW = 1.08 * S;
    const pierH = quayH - 0.04 * S;
    const pierD = baseD - quayD - 0.34 * S;
    const pierZ = quayFrontZ + pierD * 0.5 - 0.06 * S;
    const pierX = (baseW - 0.24 * S) * 0.5 - pierW * 0.5;
    const houseW = (dockWidth - 0.4) * S;
    const houseH = 2.15 * S;
    const houseD = 2.10 * S;
    const houseZ = quayZ - 0.08 * S;
    const roofW = houseW + 0.62 * S;
    const roofD = houseD + 0.68 * S;
    const pitchH = 1.28 * S;

    const L = strictLayout({
        S,
        baseW, baseD, waterH,
        quayW: baseW - 0.18 * S, quayH, quayD, quayZ, quayFrontZ,
        pierW, pierH, pierD, pierZ, pierX,
        slipW: Math.max(1.8 * S, (pierX - pierW * 0.5) * 2),
        slipCenterZ: quayFrontZ + pierD * 0.46,
        houseW, houseH, houseD, houseZ,
        roofW, roofD, pitchH, roofThick: 0.15 * S, roofSag: 0.07 * S,
        towerW: 1.24 * S, towerH: 3.35 * S, towerD: 1.24 * S,
        towerX: houseW * 0.34, towerZ: houseZ - 0.16 * S,
        hasGantryCrane, hasRadarAndBeacon
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', { color: '#7A838F', roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matHull = makeMat('mat_dock_hull', 'primary_surface', { color: pal.hull, roughness: 0.60, metalness: 0.08, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_dock_roof', 'secondary_trim', { color: pal.roof, roughness: 0.54, metalness: 0.12, microKind: 'roof_tiles' });
    const matTrim = makeMat('mat_dock_trim', 'secondary_trim', { color: pal.trim, roughness: 0.52, metalness: 0.18 });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', { color: '#8F6038', roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_dock_dark_wood', 'wood_natural', { color: '#5E3D22', roughness: 0.76, metalness: 0.02 });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', { color: '#454E59', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matFlag = makeMat('mat_dock_flag', 'cloth_accent', { color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWater = makeMat('mat_dock_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.14 });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_roof) matByName.mat_dock_roof.color.set(p.roof);
        if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
        if (matByName.mat_dock_flag) matByName.mat_dock_flag.color.set(p.flag);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.24);
            setNightEmissive(matByName.mat_dock_glow, g, 1.48);
        }
    });

    // 1. Harbor Water Diorama Base & Rear Concrete Quay
    const waterSlab = markNamedPart(makeMesh('dock_water_basin', makeRoundedBox(L.baseW, L.waterH, L.baseD, 0.06 * S, 2, 2.4), matWater));
    waterSlab.position.set(0, L.waterH * 0.5, 0);
    animGroup.add(waterSlab);

    const quaySlab = markNamedPart(makeMesh('dock_rear_quay', makeRoundedBox(L.quayW, L.quayH, L.quayD, 0.07 * S, 2, 2.45), matConcrete));
    quaySlab.position.set(0, L.quayH * 0.5 + 0.02 * S, L.quayZ);
    animGroup.add(quaySlab);

    const quayTopY = L.quayH + 0.02 * S;
    const quayCurb = makeMesh('dock_quay_curb', bakeConvexEdgeHighlight(makeRoundedBox(L.quayW - 0.10 * S, 0.08 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matTrim);
    quayCurb.position.set(0, quayTopY + 0.03 * S, L.quayFrontZ - 0.14 * S);
    animGroup.add(quayCurb);

    // 2. Twin U-Shaped Pier Fingers, Timber Decking, Pilings, Fenders & Mooring Bollards
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, 2.45);
    const plankGeo = makeRoundedBox(L.pierW - 0.14 * S, 0.055 * S, 0.34 * S, 0.014 * S, 1, 2.5);
    const pilingGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, L.pierH + 0.24 * S], [0.075 * S, L.pierH + 0.29 * S], [0, L.pierH + 0.29 * S]], 10);
    const fenderGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.38 * S, 0.04 * S, 2, 2.3);
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.075 * S, 0.06 * S],
        [0.068 * S, 0.22 * S], [0.105 * S, 0.25 * S], [0.105 * S, 0.29 * S], [0, 0.29 * S]
    ], 12);

    const pierTopY = L.pierH + 0.02 * S;
    const plankCount = 7;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;
        const pier = markNamedPart(makeMesh(`dock_pier_${side}`, pierGeo, matConcrete));
        pier.position.set(px, L.pierH * 0.5 + 0.02 * S, L.pierZ);
        animGroup.add(pier);

        for (let i = 0; i < plankCount; i++) {
            const u = (i + 0.5) / plankCount;
            const pz = L.quayFrontZ + 0.06 * S + u * (L.pierD - 0.22 * S);
            const plank = makeMesh(`pier_plank_${side}_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matDarkWood);
            plank.position.set(px, pierTopY + 0.02 * S, pz);
            plank.rotation.y = (rand() - 0.5) * 0.03;
            animGroup.add(plank);
        }

        const outerX = px + sgn * (L.pierW * 0.5 - 0.03 * S);
        const innerX = px - sgn * (L.pierW * 0.5 + 0.02 * S);
        for (let k = 0; k < 3; k++) {
            const zP = L.quayFrontZ + 0.45 * S + k * ((L.pierD - 0.72 * S) * 0.5);
            const pil = makeMesh(`pier_piling_${side}_${k + 1}`, pilingGeo, matDarkWood);
            pil.position.set(outerX, 0.04 * S, zP);
            animGroup.add(pil);

            const fend = makeMesh(`dock_fender_${side}_${k + 1}`, fenderGeo, matRubber);
            fend.position.set(innerX, L.waterH + 0.14 * S, zP);
            animGroup.add(fend);
        }

        for (let b = 0; b < 2; b++) {
            const bZ = L.quayFrontZ + 0.65 * S + b * (L.pierD - 1.35 * S);
            const bX = px - sgn * (L.pierW * 0.30);
            const bollard = makeMesh(`dock_bollard_${side}_${b + 1}`, bollardGeo, matBrass);
            bollard.position.set(bX, pierTopY + 0.035 * S, bZ);
            animGroup.add(bollard);
        }
    }
    pierGeo.dispose(); plankGeo.dispose(); pilingGeo.dispose(); fenderGeo.dispose(); bollardGeo.dispose();

    // 3. Main Tapered Boathouse / Drydock Workshop (Rear Quay)
    const houseBaseY = quayTopY - 0.02 * S;
    const houseWalls = markNamedPart(makeMesh('boathouse_walls', makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.06 * S, 2, 2.45, 0.93), matHull));
    houseWalls.position.set(0, houseBaseY + L.houseH * 0.5, L.houseZ);
    animGroup.add(houseWalls);

    const houseDado = makeMesh('boathouse_dado', makeRoundedBox(L.houseW + 0.08 * S, 0.46 * S, L.houseD + 0.08 * S, 0.045 * S, 2, 2.5), matTrim);
    houseDado.position.set(0, houseBaseY + 0.23 * S, L.houseZ);
    animGroup.add(houseDado);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.houseH + 0.02 * S, 0.18 * S, 0.025 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`boathouse_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
            rib.position.set(sx * (L.houseW * 0.475), houseBaseY + L.houseH * 0.5, L.houseZ + sz * (L.houseD * 0.475));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const roofBaseY = houseBaseY + L.houseH - 0.05 * S;
    const houseRoof = markNamedPart(makeMesh('boathouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    houseRoof.position.set(0, roofBaseY, L.houseZ);
    animGroup.add(houseRoof);

    const ridgeBeam = makeMesh('boathouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matSteel);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.houseZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.houseD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.houseW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`boathouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matHull);
        g.position.set(sgn * (L.houseW * 0.44), roofBaseY, L.houseZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Slipway Launch Bay Door (Recessed, Proud of Tapered Wall)
    const bayH = 1.48 * S;
    const bayW = 1.66 * S;
    const bayD = 0.28 * S;
    const bayFrame = markNamedPart(makeMesh('slipway_bay_door', makeRecessedPanel(bayW, bayH, bayD, 0.12 * S, 0.19 * S, 0.02 * S), matSteel));
    bayFrame.position.set(-0.22 * S, houseBaseY + bayH * 0.5 + 0.02 * S, L.houseZ + L.houseD * 0.5 + 0.08 * S);
    animGroup.add(bayFrame);

    const bayAwning = makeMesh('slipway_bay_awning', makeRoundedBox(bayW + 0.34 * S, 0.11 * S, 0.56 * S, 0.025 * S, 2, 2.45), matRoof);
    bayAwning.position.set(-0.22 * S, houseBaseY + bayH + 0.16 * S, L.houseZ + L.houseD * 0.5 + 0.28 * S);
    bayAwning.rotation.x = 0.22;
    animGroup.add(bayAwning);

    for (const sgn of [-1, 1]) {
        const lampX = -0.22 * S + sgn * (bayW * 0.5 + 0.14 * S);
        const lampHousing = makeMesh(`bay_lamp_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.5), matSteel);
        lampHousing.position.set(lampX, houseBaseY + bayH - 0.10 * S, L.houseZ + L.houseD * 0.5 + 0.06 * S);
        const lampLens = makeMesh(`bay_lamp_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lampLens.position.set(lampX, houseBaseY + bayH - 0.10 * S, L.houseZ + L.houseD * 0.5 + 0.13 * S);
        animGroup.add(lampHousing, lampLens);
    }

    // 512px Maritime Compass Crest + Dock Stencil Decal on Bay Lintel
    const compassMat = makeCanvasDecal('mat_dock_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    const crestPlaque = makeMesh('dock_crest_plaque', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.05 * S], [0.22 * S, 0.07 * S], [0, 0.07 * S]], 20), matBrass);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(-0.22 * S, houseBaseY + bayH + 0.34 * S, L.houseZ + L.houseD * 0.5 + 0.02 * S);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('dock_compass_crest', crestPlaque, compassMat, [0.40 * S, 0.40 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    const signMat = makeCanvasDecal('mat_dock_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DOCK 01', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('dock_bay_sign', bayAwning, signMat, [1.18 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Back & Side Architectural Details (Back-3/4 & Top-Down Polish)
    const backDoor = makeMesh('boathouse_back_door', makeRecessedPanel(0.92 * S, 1.38 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S), matSteel);
    backDoor.position.set(-0.65 * S, houseBaseY + 0.70 * S, L.houseZ - L.houseD * 0.5 - 0.06 * S);
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    const pipeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 1.65 * S], [0.13 * S, 1.68 * S], [0.13 * S, 1.78 * S], [0, 1.78 * S]], 12);
    for (const [pi, px] of [[1, -1.35 * S], [2, -1.02 * S]]) {
        const pipe = makeMesh(`boathouse_exhaust_${pi}`, pipeGeo, matSteel);
        pipe.position.set(px, houseBaseY + 0.36 * S, L.houseZ - L.houseD * 0.5 - 0.14 * S);
        animGroup.add(pipe);
        makeStrutBetween(`exhaust_brace_${pi}`, [px, houseBaseY + 1.35 * S, L.houseZ - L.houseD * 0.5 - 0.14 * S], [px, houseBaseY + 1.35 * S, L.houseZ - L.houseD * 0.5 + 0.04 * S], 0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    }
    pipeGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.72 * S, 0.56 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.54 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winY = houseBaseY + 1.36 * S;
    const taperWin = 1 - 0.07 * ((winY - houseBaseY) / L.houseH);
    for (const [wi, wx, wz, ry] of [
        [1, -(L.houseW * 0.5 * taperWin + 0.05 * S), L.houseZ + 0.12 * S, -Math.PI * 0.5],
        [2, 0.35 * S, L.houseZ - (L.houseD * 0.5 * taperWin + 0.05 * S), Math.PI]
    ]) {
        const wf = makeMesh(`boathouse_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`boathouse_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    // 5. Hero Asymmetric Harbor Control Tower (+X Side)
    const towerMesh = markNamedPart(makeMesh('control_tower_shaft', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, 0.92), matHull));
    towerMesh.position.set(L.towerX, houseBaseY + L.towerH * 0.5, L.towerZ);
    animGroup.add(towerMesh);

    const towerTopY = houseBaseY + L.towerH;
    const towerDeck = makeMesh('control_tower_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.26 * S, 0.16 * S, L.towerD + 0.26 * S, 0.04 * S, 2, 2.5)), matTrim);
    towerDeck.position.set(L.towerX, towerTopY - 0.58 * S, L.towerZ);
    animGroup.add(towerDeck);

    const towerRoof = markNamedPart(makeMesh('control_tower_roof', makeRoundedBox(L.towerW + 0.30 * S, 0.22 * S, L.towerD + 0.30 * S, 0.05 * S, 2, 2.45, 0.84), matRoof));
    towerRoof.position.set(L.towerX, towerTopY + 0.06 * S, L.towerZ);
    animGroup.add(towerRoof);

    const obsGlassGeo = makeRoundedBox(L.towerW * 0.72, 0.34 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [oi, ox, oz, ory] of [
        ['f', 0, L.towerD * 0.47, 0],
        ['b', 0, -L.towerD * 0.47, Math.PI],
        ['l', L.towerW * 0.47, 0, Math.PI * 0.5]
    ]) {
        const og = makeMesh(`tower_obs_glass_${oi}`, obsGlassGeo, matGlow, false);
        og.position.set(L.towerX + ox, towerTopY - 0.28 * S, L.towerZ + oz);
        og.rotation.y = ory;
        animGroup.add(og);
    }
    obsGlassGeo.dispose();

    // Steel Access Ladder on Tower Outer +X Wall
    const ladX = L.towerX + L.towerW * 0.5 + 0.07 * S;
    for (const dz of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`tower_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, quayTopY, L.towerZ + dz], [ladX, towerTopY - 0.56 * S, L.towerZ + dz], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 6; r++) {
        const ry = quayTopY + 0.36 * S + r * 0.40 * S;
        makeStrutBetween(`tower_ladder_rung_${r + 1}`, [ladX, ry, L.towerZ - 0.16 * S], [ladX, ry, L.towerZ + 0.16 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    // 6. Skinned Faction Pennant Flag (Autonomous Soft-Body Extension)
    const poleX = L.pierX + 0.22 * S;
    const poleZ = L.quayFrontZ + 0.26 * S;
    const poleH = 2.65 * S;
    const flagPole = markNamedPart(makeMesh('dock_flag_pole', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.042 * S, poleH], [0.07 * S, poleH + 0.06 * S], [0, poleH + 0.12 * S]], 10), matSteel));
    flagPole.position.set(poleX, pierTopY, poleZ);
    animGroup.add(flagPole);

    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX, pierTopY + poleH - 0.34 * S, poleZ], {
        role: 'flag_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    });
    const flagGeo = makeSubdividedSheet(0.88 * S, 0.44 * S, 0.012 * S, { segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, centered: false });
    flagGeo.rotateZ(-Math.PI * 0.5);
    flagGeo.translate(0.44 * S, 0, 0);
    const flagRig = bindAutoSkinByAxis('dock_faction_flag', flagGeo, matFlag, { boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot });
    flagRig.mesh.receiveShadow = false;

    // 7. Cargo Crates & Rear Fuel Drums (Clamped Inside Footprints)
    const crateGeo = makeRoundedBox(0.54 * S, 0.48 * S, 0.54 * S, 0.03 * S, 2, 2.5);
    const crate1 = makeMesh('pier_cargo_crate_1', crateGeo, matTimber);
    crate1.position.set(L.pierX + 0.08 * S, pierTopY + 0.26 * S, L.pierZ - 0.18 * S);
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('pier_cargo_crate_2', crateGeo, matDarkWood);
    crate2.position.set(L.pierX - 0.04 * S, pierTopY + 0.26 * S, L.pierZ + 0.44 * S);
    crate2.rotation.y = -0.18;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    const drumGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.46 * S], [0.175 * S, 0.48 * S], [0.16 * S, 0.50 * S], [0, 0.50 * S]], 12);
    for (const [di, dx] of [[1, 1.38 * S], [2, 1.74 * S]]) {
        const drum = makeMesh(`rear_fuel_drum_${di}`, drumGeo, di === 1 ? matRoof : matSteel);
        drum.position.set(dx, quayTopY - 0.01 * S, L.houseZ - L.houseD * 0.5 - 0.16 * S);
        animGroup.add(drum);
    }
    drumGeo.dispose();

    // 8. Structure Knob 1: Articulated Shipyard Gantry Crane (-X Pier)
    if (L.hasGantryCrane) {
        const craneX = -L.pierX;
        const craneZ = L.pierZ - 0.12 * S;
        const pedH = 0.62 * S;
        const ped = markNamedPart(makeMesh('crane_pedestal', makeLatheProfile([[0, 0], [0.42 * S, 0], [0.36 * S, pedH], [0.30 * S, pedH + 0.08 * S], [0, pedH + 0.08 * S]], 8), matTrim));
        ped.position.set(craneX, pierTopY, craneZ);
        animGroup.add(ped);

        const craneYaw = mountPivotAtLocal('crane_yaw_pivot', animGroup, [craneX, pierTopY + pedH + 0.08 * S, craneZ], {
            role: 'crane_slew', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        });
        const cranePose = makeOffsetGroup(craneYaw, 'crane_yaw_offset', { rot: [0, 0.24, 0] });

        const cab = markNamedPart(makeMesh('crane_operator_cab', makeRoundedBox(0.76 * S, 0.72 * S, 0.88 * S, 0.05 * S, 2, 2.45), matRoof));
        cab.position.set(0, 0.38 * S, 0);
        const cabGlass = makeMesh('crane_cab_glass', makeRoundedBox(0.56 * S, 0.30 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        cabGlass.position.set(0.36 * S, 0.48 * S, 0);
        cabGlass.rotation.y = Math.PI * 0.5;
        const counterWeight = makeMesh('crane_counterweight', makeRoundedBox(0.46 * S, 0.42 * S, 0.68 * S, 0.04 * S, 2, 2.5), matSteel);
        counterWeight.position.set(-0.46 * S, 0.30 * S, 0);
        cranePose.add(cab, cabGlass, counterWeight);

        const boomTipX = 2.05 * S;
        const boomTipY = 2.15 * S;
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`crane_boom_chord_${dz > 0 ? 'f' : 'b'}`, [0.16 * S, 0.62 * S, dz], [boomTipX, boomTipY, dz * 0.45], 0.055 * S, matBrass, { parent: cranePose, embed: 0.04 * S });
        }
        makeStrutBetween('crane_boom_tie', [-0.26 * S, 0.68 * S, 0], [boomTipX * 0.82, boomTipY * 0.86, 0], 0.032 * S, matSteel, { parent: cranePose, embed: 0.03 * S });
        makeStrutBetween('crane_hoist_cable', [boomTipX, boomTipY - 0.04 * S, 0], [boomTipX, 0.76 * S, 0], 0.018 * S, matSteel, { parent: cranePose, embed: 0.02 * S });

        const pulley = makeMesh('crane_pulley_block', makeRoundedBox(0.20 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matBrass);
        pulley.position.set(boomTipX, 0.72 * S, 0);
        const hook = makeMesh('crane_cargo_hook', makeBeveledExtrude([[0, 0], [0.06 * S, 0], [0.08 * S, -0.14 * S], [0.02 * S, -0.22 * S], [-0.08 * S, -0.18 * S], [-0.04 * S, -0.12 * S], [0, -0.14 * S]], 0.06 * S, 0.01 * S), matSteel);
        hook.position.set(boomTipX, 0.62 * S, 0);
        cranePose.add(pulley, hook);
    }

    // 9. Structure Knob 2: Harbor Radar Mast & Slipway Entrance Beacon
    if (L.hasRadarAndBeacon) {
        const radarPivot = mountPivotAtLocal('radar_rotor_pivot', animGroup, [L.towerX, towerTopY + 0.16 * S, L.towerZ], {
            role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const radarMast = makeMesh('radar_mast', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.07 * S, 0.56 * S], [0, 0.56 * S]], 10), matSteel);
        const radarDish = markNamedPart(makeMesh('radar_dish', makeCurvedPatch(0.92 * S, 0.44 * S, 0.055 * S, 0.55, 0.28, { oval: 0.72 }), matHull));
        radarDish.position.set(0, 0.64 * S, 0.14 * S);
        const radarFeed = makeMesh('radar_feed_horn', makeRoundedBox(0.10 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
        radarFeed.position.set(0, 0.64 * S, 0.26 * S);
        radarPivot.add(radarMast, radarDish, radarFeed);

        const beaconX = L.pierX;
        const beaconZ = L.quayFrontZ + L.pierD - 0.36 * S;
        const beaconPost = markNamedPart(makeMesh('harbor_beacon_post', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.15 * S, 1.18 * S], [0.22 * S, 1.24 * S], [0, 1.24 * S]], 12), matTrim));
        beaconPost.position.set(beaconX, pierTopY, beaconZ);
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeLatheProfile([[0, 0], [0.14 * S, 0.04 * S], [0.14 * S, 0.30 * S], [0, 0.34 * S]], 12), matGlow, false));
        beaconCore.position.set(beaconX, pierTopY + 1.22 * S, beaconZ);
        const beaconCap = makeMesh('harbor_beacon_cap', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.18 * S, 0.14 * S], [0, 0.24 * S]], 12), matRoof);
        beaconCap.position.set(beaconX, pierTopY + 1.52 * S, beaconZ);
        animGroup.add(beaconPost, beaconCore, beaconCap);
    }

    // 10. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.waterH, L.slipCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.houseZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.22 * S, houseBaseY + bayH + 0.34 * S, L.houseZ + L.houseD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('vfx_exhaust', animGroup, [-1.35 * S, houseBaseY + 2.16 * S, L.houseZ - L.houseD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([waterSlab, quaySlab], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([houseWalls, houseRoof], { name: 'col_boathouse', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerMesh, towerRoof], { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
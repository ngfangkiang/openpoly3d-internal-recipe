// Asset: rts_naval_dockyard | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Naval Dockyard — Armored Drydock Slipway, Tapered Shipyard Hall, Control Tower & Gantry Crane
export const meta = {
    id: 'rts_naval_dockyard',
    name: 'RTS Naval Dockyard',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotating_radar', 'articulated_crane'],
    sceneTags: ['rts', 'naval', 'dockyard', 'shipyard', 'military', 'base', 'building', 'harbor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_navy', options: ['allied_navy', 'crimson_armada', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dockWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        hasDefenseRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Naval Dockyard', values: { colorway: 'allied_navy', accentColor: '', dockWidth: 5.2, hasGantryCrane: true, hasDefenseRadar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Boat Slip', values: { colorway: 'allied_navy', accentColor: '', dockWidth: 4.4, hasGantryCrane: false, hasDefenseRadar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armada Fleet Drydock', values: { colorway: 'crimson_armada', accentColor: '', dockWidth: 6.0, hasGantryCrane: true, hasDefenseRadar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Shipyard', values: { colorway: 'allied_navy', accentColor: '#00E5FF', dockWidth: 5.2, hasGantryCrane: true, hasDefenseRadar: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Heavy Quay', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', dockWidth: 5.6, hasGantryCrane: false, hasDefenseRadar: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_command_post', 'rts_coastal_defense_turret', 'rts_patrol_gunboat', 'rts_fuel_refinery_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_navy', 'crimson_armada', 'hazard_industrial'], 'allied_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dockWidth = clamp(options.dockWidth, 4.4, 6.0, 5.2);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const hasDefenseRadar = options.hasDefenseRadar !== undefined ? Boolean(options.hasDefenseRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dockWidth, hasGantryCrane, hasDefenseRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_navy: { wall: '#C7D3DF', roof: '#2E568A', trim: '#E5A93B', concrete: '#7D8691', steel: '#46505C', water: '#1E7EA0', glow: '#00E5FF' },
        crimson_armada: { wall: '#C8C5BE', roof: '#8E2E39', trim: '#D99B38', concrete: '#6F737A', steel: '#3B4049', water: '#1A6B88', glow: '#FF9E2C' },
        hazard_industrial: { wall: '#D8D4C8', roof: '#46545E', trim: '#E8A825', concrete: '#787E84', steel: '#3E454D', water: '#227D8C', glow: '#FFBE3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: dockWidth * S,
        plinthD: 5.4 * S,
        baseH: 0.22 * S,
        deckY: 0.68 * S,
        pierW: 1.12 * S,
        slipRearZ: 0.12 * S,
        hallW: (dockWidth - 1.55) * S,
        hallH: 2.18 * S,
        hallD: 2.45 * S,
        hallX: 0.42 * S,
        hallZ: -1.24 * S,
        roofW: (dockWidth - 1.12) * S,
        roofD: 2.86 * S,
        pitchH: 0.92 * S,
        roofThick: 0.14 * S,
        roofSag: 0.06 * S,
        towerW: 1.24 * S,
        towerD: 1.32 * S,
        towerBaseH: 2.58 * S,
        towerCabH: 0.96 * S,
        towerX: -(dockWidth * 0.5 - 0.86) * S,
        towerZ: -1.48 * S,
        craneX: (dockWidth * 0.5 - 0.56) * S,
        craneZ: 1.32 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const slipHalfW = L.plinthW * 0.5 - L.pierW - 0.04 * S;

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWall = makeMat('mat_dock_hull_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.58, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_dock_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.48, metalness: 0.20, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_dock_hazard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.18
    });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBumper = makeMat('mat_dock_bumper', 'wood_natural', {
        color: '#4B3A2C', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matWater = makeMat('mat_dock_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull_wall) matByName.mat_dock_hull_wall.color.set(p.wall);
        if (matByName.mat_dock_roof) matByName.mat_dock_roof.color.set(p.roof);
        if (matByName.mat_dock_hazard_trim) matByName.mat_dock_hazard_trim.color.set(p.trim);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_steel) matByName.mat_dock_steel.color.set(p.steel);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.26);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    // ---- 1. Sea-Wall Foundation, Twin Piers & Recessed Drydock Basin ----
    const foundation = markNamedPart(makeMesh(
        'dock_foundation',
        makeRoundedBox(L.plinthW, L.baseH, L.plinthD, 0.06 * S, 2, 2.45),
        matConcrete
    ));
    foundation.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundation);

    const pierH = L.deckY - (L.baseH - 0.02 * S);
    const pierD = L.plinthD - 0.08 * S;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierH, pierD, 0.05 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.plinthW * 0.5 - L.pierW * 0.5 - 0.03 * S);
        const pier = markNamedPart(makeMesh(`dock_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, L.baseH - 0.02 * S + pierH * 0.5, 0);
        animGroup.add(pier);

        const curb = makeMesh(`dock_pier_curb_${tag}`, makeRoundedBox(0.12 * S, 0.07 * S, pierD - 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        curb.position.set(px - sgn * (L.pierW * 0.5 - 0.08 * S), L.deckY + 0.02 * S, 0);
        animGroup.add(curb);
    }
    pierGeo.dispose();

    const rearQuayD = (L.plinthD * 0.5 + L.slipRearZ) - 0.04 * S;
    const rearQuayW = Math.max(0.8 * S, slipHalfW * 2 + 0.06 * S);
    const rearQuay = markNamedPart(makeMesh(
        'dock_rear_quay',
        makeRoundedBox(rearQuayW, pierH - 0.015 * S, rearQuayD, 0.04 * S, 2, 2.45),
        matConcrete
    ));
    rearQuay.position.set(0, L.baseH - 0.02 * S + (pierH - 0.015 * S) * 0.5, -L.plinthD * 0.5 + 0.04 * S + rearQuayD * 0.5);
    animGroup.add(rearQuay);

    const basinD = L.plinthD * 0.5 - L.slipRearZ - 0.08 * S;
    const basinCenterZ = L.slipRearZ + basinD * 0.5;
    const waterMesh = markNamedPart(makeMesh(
        'dock_water_surface',
        makeRoundedBox(slipHalfW * 2 - 0.02 * S, 0.18 * S, basinD, 0.03 * S, 2, 2.4),
        matWater,
        false
    ));
    waterMesh.position.set(0, L.baseH + 0.14 * S, basinCenterZ);
    animGroup.add(waterMesh);

    const railLen = basinD - 0.24 * S;
    const railGeo = makeRoundedBox(0.14 * S, 0.10 * S, railLen, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`slipway_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * Math.min(0.68 * S, slipHalfW * 0.52), L.baseH + 0.24 * S, basinCenterZ - 0.06 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const cradleW = Math.min(1.56 * S, slipHalfW * 1.18);
    const cradleGeo = makeRoundedBox(cradleW, 0.12 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    for (let ci = 0; ci < 3; ci++) {
        const cz = L.slipRearZ + 0.42 * S + ci * 0.72 * S;
        if (cz < L.plinthD * 0.5 - 0.30 * S) {
            const cradle = makeMesh(`keel_cradle_${ci + 1}`, cradleGeo, matBumper);
            cradle.position.set(0, L.baseH + 0.29 * S, cz);
            animGroup.add(cradle);
        }
    }
    cradleGeo.dispose();

    // Pier rubber fenders & chunky mooring bollards (strictly clamped inside piers)
    const fenderGeo = makeRoundedBox(0.12 * S, 0.34 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    const rBollard = 0.075 * S;
    const bollardGeo = makeLatheProfile([
        [0, 0], [rBollard * 1.45, 0], [rBollard * 1.38, 0.05 * S],
        [rBollard * 0.92, 0.07 * S], [rBollard * 0.86, 0.22 * S],
        [rBollard * 1.24, 0.24 * S], [rBollard * 1.18, 0.29 * S], [0, 0.30 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const innerWallX = sgn * (L.plinthW * 0.5 - L.pierW - 0.03 * S);
        const bollardX = sgn * (L.plinthW * 0.5 - L.pierW + 0.24 * S);
        for (const [fi, fz] of [[1, 0.68 * S], [2, 1.92 * S]]) {
            const fender = makeMesh(`pier_fender_${tag}_${fi}`, fenderGeo, matBumper);
            fender.position.set(innerWallX - sgn * 0.04 * S, L.deckY - 0.22 * S, fz);
            animGroup.add(fender);

            const bollard = makeMesh(`mooring_bollard_${tag}_${fi}`, bollardGeo, matSteel);
            bollard.position.set(bollardX, L.deckY - 0.02 * S, fz);
            animGroup.add(bollard);
        }
    }
    fenderGeo.dispose();
    bollardGeo.dispose();

    // ---- 2. Main Shipyard Assembly Hall ----
    const wallBaseY = L.deckY - 0.03 * S;
    const hallMesh = markNamedPart(makeMesh(
        'dock_main_hall',
        makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matWall
    ));
    hallMesh.position.set(L.hallX, wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallMesh);

    const hallDado = makeMesh(
        'dock_hall_dado',
        makeRoundedBox(L.hallW + 0.08 * S, 0.48 * S, L.hallD + 0.08 * S, 0.04 * S, 2, 2.5),
        matConcrete
    );
    hallDado.position.set(L.hallX, wallBaseY + 0.24 * S, L.hallZ);
    animGroup.add(hallDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH + 0.04 * S, 0.26 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`hall_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matSteel);
            bt.position.set(L.hallX + sx * (L.hallW * 0.48), wallBaseY + L.hallH * 0.5, L.hallZ + sz * (L.hallD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    const roofBaseY = wallBaseY + L.hallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh(
        'dock_hall_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(L.hallX, roofBaseY, L.hallZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'dock_roof_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.28 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.hallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`dock_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(L.hallX + sgn * (L.hallW * 0.44), roofBaseY, L.hallZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Rooftop ventilation monitors for top-down & back_34 interest
    const ventGeo = makeRoundedBox(0.56 * S, 0.28 * S, 0.56 * S, 0.04 * S, 2, 2.5);
    const ventCapGeo = makeRoundedBox(0.68 * S, 0.08 * S, 0.68 * S, 0.025 * S, 1, 2.5);
    for (const [vi, vx] of [[1, -0.68 * S], [2, 0.68 * S]]) {
        const vy = roofBaseY + L.pitchH - 0.14 * S;
        const vz = L.hallZ - 0.36 * S;
        const vBody = makeMesh(`roof_vent_${vi}`, ventGeo, matSteel);
        vBody.position.set(L.hallX + vx, vy, vz);
        const vCap = makeMesh(`roof_vent_cap_${vi}`, ventCapGeo, matTrim);
        vCap.position.set(L.hallX + vx, vy + 0.16 * S, vz);
        animGroup.add(vBody, vCap);
    }
    ventGeo.dispose();
    ventCapGeo.dispose();

    // Recessed front shipyard launch bay facing +Z slipway
    const bayW = Math.min(2.15 * S, L.hallW * 0.62);
    const bayH = 1.62 * S;
    const bayZ = L.hallZ + L.hallD * 0.5 + 0.06 * S;
    const bayFrame = markNamedPart(makeMesh(
        'dock_launch_bay',
        makeRecessedPanel(bayW, bayH, 0.30 * S, 0.16 * S, 0.22 * S, 0.025 * S),
        matSteel
    ));
    bayFrame.position.set(L.hallX, wallBaseY + bayH * 0.5, bayZ);
    animGroup.add(bayFrame);

    const shutterRibGeo = makeRoundedBox(bayW - 0.38 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const rib = makeMesh(`bay_shutter_rib_${si + 1}`, shutterRibGeo, matTrim);
        rib.position.set(L.hallX, wallBaseY + 0.34 * S + si * 0.44 * S, bayZ - 0.04 * S);
        animGroup.add(rib);
    }
    shutterRibGeo.dispose();

    const bayHeader = markNamedPart(makeMesh(
        'dock_bay_header',
        bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.24 * S, 0.44 * S, 0.26 * S, 0.03 * S, 2, 2.5)),
        matRoof
    ));
    bayHeader.position.set(L.hallX, wallBaseY + bayH + 0.16 * S, bayZ + 0.02 * S);
    animGroup.add(bayHeader);

    const statusStripGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`bay_status_light_${sgn > 0 ? 'l' : 'r'}`, statusStripGeo, matGlow, false);
        strip.position.set(L.hallX + sgn * (bayW * 0.36), wallBaseY + bayH + 0.16 * S, bayZ + 0.15 * S);
        animGroup.add(strip);
    }
    statusStripGeo.dispose();

    // 512px Naval Insignia Fascia Decal
    const insigniaMat = makeCanvasDecal('mat_dock_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2A3A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.save();
        ctx2d.translate(18, 36);
        drawCivilizationMotif(ctx2d, 176, 176, 'maritime_compass', { bgColor: '#1E2A3A', primaryColor: pal.trim, accentColor: pal.glow, transparentBg: true });
        ctx2d.restore();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NAVAL DOCK', 206, 98, w - 230);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('BAY 04', 206, 166, w - 230);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('dock_bay_emblem', bayHeader, insigniaMat, [0.92 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Side hall industrial windows & rear service hatch (back_34 detail)
    const sideWinFrameGeo = makeRecessedPanel(0.18 * S, 0.62 * S, 0.92 * S, 0.07 * S, 0.10 * S, 0.015 * S, { upAxis: '+x' });
    const sideWinGlassGeo = makeRoundedBox(0.04 * S, 0.44 * S, 0.74 * S, 0.01 * S, 1, 2.5);
    const sideWinY = wallBaseY + 1.32 * S;
    const hallTaperAtWin = 1 - (1 - L.wallTaper) * ((sideWinY - wallBaseY) / L.hallH);
    const sideWinX = L.hallX + L.hallW * 0.5 * hallTaperAtWin + 0.04 * S;
    const sideFrame = makeMesh('hall_side_win_frame', sideWinFrameGeo, matSteel);
    sideFrame.position.set(sideWinX, sideWinY, L.hallZ + 0.12 * S);
    const sideGlass = makeMesh('hall_side_win_glass', sideWinGlassGeo, matGlow, false);
    sideGlass.position.set(sideWinX + 0.01 * S, sideWinY, L.hallZ + 0.12 * S);
    animGroup.add(sideFrame, sideGlass);
    sideWinFrameGeo.dispose();
    sideWinGlassGeo.dispose();

    const rearHatchZ = L.hallZ - L.hallD * 0.5 - 0.04 * S;
    const rearHatch = makeMesh('dock_rear_service_hatch', makeRecessedPanel(0.88 * S, 1.34 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matSteel);
    rearHatch.position.set(L.hallX + 0.36 * S, wallBaseY + 0.67 * S, rearHatchZ);
    animGroup.add(rearHatch);

    const exhaustStack = makeMesh(
        'dock_exhaust_stack',
        makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.18 * S],
            [0.16 * S, 0.22 * S], [0.14 * S, 1.25 * S],
            [0.18 * S, 1.30 * S], [0.18 * S, 1.38 * S], [0, 1.38 * S]
        ], 12),
        matSteel
    );
    exhaustStack.position.set(L.hallX + L.hallW * 0.34, roofBaseY + 0.28 * S, L.hallZ - L.hallD * 0.34);
    animGroup.add(exhaustStack);

    // ---- 3. Hero Asymmetric Harbor Control Tower (-X Rear Corner) ----
    const towerBase = markNamedPart(makeMesh(
        'control_tower_base',
        makeRoundedBox(L.towerW, L.towerBaseH, L.towerD, 0.06 * S, 2, 2.45, 0.90),
        matWall
    ));
    towerBase.position.set(L.towerX, wallBaseY + L.towerBaseH * 0.5, L.towerZ);
    animGroup.add(towerBase);

    const towerCollarY = wallBaseY + L.towerBaseH - 0.04 * S;
    const towerCollar = makeMesh(
        'control_tower_collar',
        makeRoundedBox(L.towerW + 0.16 * S, 0.18 * S, L.towerD + 0.16 * S, 0.04 * S, 2, 2.5),
        matSteel
    );
    towerCollar.position.set(L.towerX, towerCollarY, L.towerZ);
    animGroup.add(towerCollar);

    const towerCab = markNamedPart(makeMesh(
        'control_tower_cab',
        makeRoundedBox(L.towerW + 0.08 * S, L.towerCabH, L.towerD + 0.08 * S, 0.05 * S, 2, 2.45, 1.06),
        matRoof
    ));
    towerCab.position.set(L.towerX, towerCollarY + L.towerCabH * 0.5 + 0.04 * S, L.towerZ);
    animGroup.add(towerCab);

    const towerRoofY = towerCollarY + L.towerCabH + 0.08 * S;
    const towerRoof = makeMesh(
        'control_tower_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.26 * S, 0.16 * S, L.towerD + 0.26 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    towerRoof.position.set(L.towerX, towerRoofY, L.towerZ);
    animGroup.add(towerRoof);

    // Bridge observation windows (+Z front, -X outer, +X inner)
    const cabCenterY = towerCollarY + L.towerCabH * 0.5 + 0.06 * S;
    const bWinFrontFrame = makeMesh('tower_win_frame_f', makeRecessedPanel(L.towerW * 0.78, 0.44 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S), matSteel);
    bWinFrontFrame.position.set(L.towerX, cabCenterY, L.towerZ + (L.towerD + 0.08 * S) * 0.5 + 0.02 * S);
    const bWinFrontGlass = makeMesh('tower_win_glass_f', makeRoundedBox(L.towerW * 0.62, 0.28 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    bWinFrontGlass.position.set(L.towerX, cabCenterY, L.towerZ + (L.towerD + 0.08 * S) * 0.5 + 0.04 * S);
    animGroup.add(bWinFrontFrame, bWinFrontGlass);

    const bWinSideFrameGeo = makeRecessedPanel(0.16 * S, 0.44 * S, L.towerD * 0.72, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '-x' });
    const bWinSideGlassGeo = makeRoundedBox(0.04 * S, 0.28 * S, L.towerD * 0.56, 0.01 * S, 1, 2.5);
    const bWinOuterFrame = makeMesh('tower_win_frame_r', bWinSideFrameGeo, matSteel);
    bWinOuterFrame.position.set(L.towerX - (L.towerW + 0.08 * S) * 0.5 - 0.02 * S, cabCenterY, L.towerZ);
    const bWinOuterGlass = makeMesh('tower_win_glass_r', bWinSideGlassGeo, matGlow, false);
    bWinOuterGlass.position.set(L.towerX - (L.towerW + 0.08 * S) * 0.5 - 0.04 * S, cabCenterY, L.towerZ);
    animGroup.add(bWinOuterFrame, bWinOuterGlass);
    bWinSideFrameGeo.dispose();
    bWinSideGlassGeo.dispose();

    // Circular naval emblem on control tower front face
    const towerCrestMat = makeCanvasDecal('mat_tower_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.roof, primaryColor: '#F5E4B8', accentColor: pal.trim });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('tower_front_crest', towerBase, towerCrestMat, [0.54 * S, 0.54 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.32 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // ---- 4. Optional Structure Knob A: Articulated Harbor Gantry Jib Crane (+X Pier) ----
    if (hasGantryCrane) {
        const cranePedestal = markNamedPart(makeMesh(
            'crane_pedestal',
            makeLatheProfile([
                [0, 0], [0.38 * S, 0], [0.36 * S, 0.14 * S],
                [0.28 * S, 0.44 * S], [0.32 * S, 0.48 * S], [0, 0.48 * S]
            ], 12),
            matSteel
        ));
        cranePedestal.position.set(L.craneX, L.deckY - 0.02 * S, L.craneZ);
        animGroup.add(cranePedestal);

        const craneYawPivot = mountPivotAtLocal('crane_yaw_pivot', animGroup, [L.craneX, L.deckY + 0.46 * S, L.craneZ], {
            role: 'crane_slew',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-75, 75] }
        });

        const craneTurntable = makeMesh('crane_turntable', makeRoundedBox(0.64 * S, 0.16 * S, 0.72 * S, 0.03 * S, 2, 2.5), matSteel);
        craneTurntable.position.set(0, 0.08 * S, 0);
        const craneCab = markNamedPart(makeMesh('crane_cab', makeRoundedBox(0.56 * S, 0.62 * S, 0.68 * S, 0.05 * S, 2, 2.45), matTrim));
        craneCab.position.set(0, 0.46 * S, -0.02 * S);
        const craneGlass = makeMesh('crane_cab_glass', makeRoundedBox(0.42 * S, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        craneGlass.position.set(-0.28 * S, 0.54 * S, 0.08 * S);
        craneGlass.rotation.y = Math.PI * 0.5;
        const craneCounterweight = makeMesh('crane_counterweight', makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.04 * S, 2, 2.5), matConcrete);
        craneCounterweight.position.set(0.38 * S, 0.36 * S, -0.02 * S);
        craneYawPivot.add(craneTurntable, craneCab, craneGlass, craneCounterweight);

        // Angled jib boom reaching out over the drydock slipway (-X direction)
        const boomTipX = -1.78 * S;
        const boomTipY = 2.08 * S;
        makeStrutBetween('crane_boom_chord_f', [-0.14 * S, 0.56 * S, 0.16 * S], [boomTipX, boomTipY, 0.09 * S], 0.052 * S, matTrim, { parent: craneYawPivot, embed: 0.04 * S });
        makeStrutBetween('crane_boom_chord_b', [-0.14 * S, 0.56 * S, -0.16 * S], [boomTipX, boomTipY, -0.09 * S], 0.052 * S, matTrim, { parent: craneYawPivot, embed: 0.04 * S });
        makeStrutBetween('crane_boom_stay_top', [0.18 * S, 0.78 * S, 0], [boomTipX, boomTipY, 0], 0.028 * S, matSteel, { parent: craneYawPivot, embed: 0.03 * S });
        makeStrutBetween('crane_boom_brace_mid', [-0.94 * S, 1.32 * S, 0.12 * S], [-0.94 * S, 1.32 * S, -0.12 * S], 0.032 * S, matSteel, { parent: craneYawPivot, embed: 0.02 * S });

        const cranePulley = makeMesh('crane_pulley_head', makeRoundedBox(0.24 * S, 0.24 * S, 0.28 * S, 0.04 * S, 1, 2.5), matSteel);
        cranePulley.position.set(boomTipX, boomTipY, 0);
        craneYawPivot.add(cranePulley);

        const hookY = 1.04 * S;
        makeStrutBetween('crane_hoist_cable', [boomTipX, boomTipY - 0.08 * S, 0], [boomTipX, hookY + 0.10 * S, 0], 0.016 * S, matSteel, { parent: craneYawPivot, embed: 0.02 * S });
        const hookBlock = makeMesh('crane_hook_block', makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matTrim);
        hookBlock.position.set(boomTipX, hookY, 0);
        craneYawPivot.add(hookBlock);
    }

    // ---- 5. Optional Structure Knob B: Rooftop Naval Radar, Harbor Floodlights & Fuel Silos ----
    if (hasDefenseRadar) {
        const radarBase = makeMesh(
            'radar_pedestal',
            makeLatheProfile([[0, 0], [0.26 * S, 0], [0.22 * S, 0.22 * S], [0.16 * S, 0.26 * S], [0, 0.26 * S]], 12),
            matSteel
        );
        radarBase.position.set(L.towerX, towerRoofY + 0.06 * S, L.towerZ);
        animGroup.add(radarBase);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [L.towerX, towerRoofY + 0.30 * S, L.towerZ], {
            role: 'radar_scanner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarStem = makeMesh('radar_stem', makeRoundedBox(0.16 * S, 0.32 * S, 0.16 * S, 0.03 * S, 1, 2.5), matSteel);
        radarStem.position.set(0, 0.16 * S, 0);
        const radarBar = markNamedPart(makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.18 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matWall));
        radarBar.position.set(0, 0.36 * S, 0.04 * S);
        const radarBeacon = makeMesh('radar_beacon_light', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.04 * S, 2, 2.4), matGlow, false);
        radarBeacon.position.set(0, 0.52 * S, 0);
        radarPivot.add(radarStem, radarBar, radarBeacon);

        // Twin harbor floodlight posts at front corners of the piers
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.plinthW * 0.5 - L.pierW * 0.5 - 0.04 * S);
            const postZ = L.plinthD * 0.5 - 0.36 * S;
            makeStrutBetween(`harbor_lamp_post_${tag}`, [postX, L.deckY - 0.02 * S, postZ], [postX, L.deckY + 1.48 * S, postZ], 0.045 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
            const lampHead = makeMesh(`harbor_lamp_head_${tag}`, makeRoundedBox(0.26 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.5), matSteel);
            lampHead.position.set(postX - sgn * 0.08 * S, L.deckY + 1.52 * S, postZ);
            const lampLens = makeMesh(`harbor_lamp_lens_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
            lampLens.position.set(postX - sgn * 0.18 * S, L.deckY + 1.50 * S, postZ);
            lampLens.rotation.y = Math.PI * 0.5;
            animGroup.add(lampHead, lampLens);
        }

        // Twin fuel/coolant silos on rear-right quay behind the control tower
        const rTank = 0.28 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [rTank * 1.08, 0], [rTank * 1.08, 0.08 * S],
            [rTank, 0.10 * S], [rTank, 0.92 * S], [rTank * 0.86, 1.04 * S], [0, 1.06 * S]
        ], 14);
        for (const [ti, tzOff] of [[1, 0.34 * S], [2, -0.34 * S]]) {
            const tx = L.hallX + L.hallW * 0.5 + 0.38 * S;
            if (Math.abs(tx) + rTank <= L.plinthW * 0.5 - 0.06 * S) {
                const tank = makeMesh(`dock_fuel_silo_${ti}`, tankGeo, matTrim);
                tank.position.set(tx, L.deckY - 0.02 * S, L.hallZ + tzOff);
                animGroup.add(tank);
                makeStrutBetween(`fuel_pipe_${ti}`, [tx - rTank * 0.85, L.deckY + 0.72 * S, L.hallZ + tzOff], [L.hallX + L.hallW * 0.48, L.deckY + 0.72 * S, L.hallZ + tzOff], 0.036 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
            }
        }
        tankGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.baseH + 0.24 * S, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.18 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.hallX + L.hallW * 0.34, roofBaseY + 1.68 * S, L.hallZ - L.hallD * 0.34], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-(L.plinthW * 0.5 - L.pierW * 0.5), L.deckY, L.plinthD * 0.5 - 0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([foundation, rearQuay], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hallMesh, roofMesh], { name: 'col_dock_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerBase, towerCab, towerRoof], { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
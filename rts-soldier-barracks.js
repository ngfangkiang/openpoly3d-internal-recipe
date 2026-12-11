// Asset: rts_soldier_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rts_soldier_barracks',
    name: 'RTS Soldier Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'faction_banner'],
    sceneTags: ['rts', 'barracks', 'military', 'base', 'building', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'cobalt_alliance', 'crimson_vanguard', 'desert_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.35 },
        hasCommsTower: { type: 'boolean', group: 'structure', default: true },
        hasFortifications: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Command Barracks', values: { colorway: 'olive_command', accentColor: '', footprintWidth: 4.6, hasCommsTower: true, hasFortifications: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost Tent', values: { colorway: 'desert_storm', accentColor: '', footprintWidth: 4.0, hasCommsTower: false, hasFortifications: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alliance Heavy Garrison', values: { colorway: 'cobalt_alliance', accentColor: '', footprintWidth: 5.4, hasCommsTower: true, hasFortifications: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Garrison', values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.6, hasCommsTower: true, hasFortifications: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortified Bunkhouse', values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', footprintWidth: 5.0, hasCommsTower: false, hasFortifications: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_watch_turret', 'rts_supply_depot', 'rts_infantry_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeSubdividedSheet, bindAutoSkinByAxis, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'cobalt_alliance', 'crimson_vanguard', 'desert_storm'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const hasCommsTower = options.hasCommsTower !== undefined ? Boolean(options.hasCommsTower) : true;
    const hasFortifications = options.hasFortifications !== undefined ? Boolean(options.hasFortifications) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsTower, hasFortifications, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_command: { armor: '#556B45', concrete: '#8B9098', faction: '#3B8C5A', roof: '#424B54', steel: '#636D78', sandbag: '#C4AF86', glow: '#FF9E2C' },
        cobalt_alliance: { armor: '#52657A', concrete: '#969CA4', faction: '#2F6FD6', roof: '#344150', steel: '#7A8694', sandbag: '#C8B998', glow: '#00E5FF' },
        crimson_vanguard: { armor: '#5A4A4C', concrete: '#84868C', faction: '#C93B4B', roof: '#383B42', steel: '#626770', sandbag: '#B8A688', glow: '#FF9E2C' },
        desert_storm: { armor: '#B59B72', concrete: '#A89B86', faction: '#D4A24C', roof: '#6A5B47', steel: '#5A554E', sandbag: '#D4C29A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        wallW: footprintWidth * S,
        wallH: 2.32 * S,
        wallD: 3.25 * S,
        wallZ: -0.14 * S,
        wallTaper: 0.94,
        roofW: (footprintWidth + 0.62) * S,
        roofD: 3.92 * S,
        pitchH: 1.18 * S,
        roofThick: 0.18 * S,
        roofSag: 0.04 * S,
        doorX: -0.32 * S,
        doorW: 1.42 * S,
        doorH: 1.78 * S,
        doorD: 0.30 * S,
        towerW: 1.16 * S,
        towerH: 3.55 * S,
        towerD: 1.16 * S,
        hasCommsTower: hasCommsTower ? 1 : 0,
        hasFortifications: hasFortifications ? 1 : 0
    });

    const matConcrete = makeMat('mat_barracks_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_barracks_asphalt', 'stone_mineral', {
        color: '#343A42', roughness: 0.90, metalness: 0.02
    });
    const matArmor = makeMat('mat_barracks_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.54, metalness: 0.20, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_barracks_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.44, metalness: 0.08, microKind: 'cloth'
    });
    const matFlag = makeMat('mat_barracks_flag', 'cloth_accent', {
        color: pal.faction, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matSteel = makeMat('mat_barracks_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_barracks_iron', 'metal_hardware', {
        color: '#2F353D', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSandbag = makeMat('mat_barracks_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_barracks_crate', 'wood_natural', {
        color: '#8C6239', roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_barracks_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_armor) matByName.mat_barracks_armor.color.set(p.armor);
        if (matByName.mat_barracks_concrete) matByName.mat_barracks_concrete.color.set(p.concrete);
        if (matByName.mat_barracks_faction) matByName.mat_barracks_faction.color.set(p.faction);
        if (matByName.mat_barracks_flag) matByName.mat_barracks_flag.color.set(p.faction);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_steel) matByName.mat_barracks_steel.color.set(p.steel);
        if (matByName.mat_barracks_sandbag) matByName.mat_barracks_sandbag.color.set(p.sandbag);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.28);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.50);
        }
    });

    // 1. Plinth & Front Rally Apron
    const plinth = markNamedPart(makeMesh(
        'barracks_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rallyPad = markNamedPart(makeMesh(
        'barracks_rally_pad',
        makeRoundedBox(1.86 * S, 0.05 * S, 0.82 * S, 0.018 * S, 2, 2.5),
        matAsphalt
    ));
    rallyPad.position.set(L.doorX, L.plinthH + 0.015 * S, L.wallZ + L.wallD * 0.5 + 0.44 * S);
    animGroup.add(rallyPad);

    const rallyDecalMat = makeCanvasDecal('mat_rally_chevrons', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B23A';
        ctx2d.fillRect(16, 18, w - 32, 22);
        ctx2d.fillRect(16, h - 40, w - 32, 22);
        ctx2d.fillStyle = '#252A30';
        for (let i = -2; i < 10; i++) {
            const x0 = i * 64;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 18); ctx2d.lineTo(x0 + 28, 18);
            ctx2d.lineTo(x0 + 12, 40); ctx2d.lineTo(x0 - 16, 40);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 40); ctx2d.lineTo(x0 + 28, h - 40);
            ctx2d.lineTo(x0 + 12, h - 18); ctx2d.lineTo(x0 - 16, h - 18);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#E8ECF0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.42); ctx2d.lineTo(w * 0.50, h * 0.64); ctx2d.lineTo(w * 0.66, h * 0.42);
        ctx2d.stroke();
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('barracks_rally_decal', rallyPad, rallyDecalMat, [1.62 * S, 0.68 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Main Armored Bunker Walls, Dado & Corner Buttresses
    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh(
        'barracks_main_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper),
        matArmor
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallZ);
    animGroup.add(wallMesh);

    const concreteDado = makeMesh(
        'barracks_concrete_dado',
        makeRoundedBox(L.wallW + 0.12 * S, 0.62 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5, 0.96),
        matConcrete
    );
    concreteDado.position.set(0, wallBaseY + 0.31 * S, L.wallZ);
    animGroup.add(concreteDado);

    const factionBand = makeMesh(
        'barracks_faction_stripe',
        makeRoundedBox(L.wallW * 0.97 + 0.06 * S, 0.22 * S, L.wallD * 0.97 + 0.06 * S, 0.03 * S, 1, 2.5),
        matFaction
    );
    factionBand.position.set(0, wallBaseY + L.wallH - 0.34 * S, L.wallZ);
    animGroup.add(factionBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.06 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.wallZ + sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    buttressGeo.dispose();

    // 3. Flared Armored Roof, Gables, Structural Ribs & Rooftop Vents
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh(
        'barracks_armored_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, L.wallZ);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh(
        'barracks_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.20 * S, 0.34 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.wallZ);
    animGroup.add(ridgeCap);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.wallZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ribHalfD = L.roofD * 0.48;
    const ribPts = [[-ribHalfD, -0.04 * S]];
    for (let k = 0; k <= 8; k++) {
        const rz = -ribHalfD + (k / 8) * ribHalfD * 2;
        const ry = evalFlaredRoofY(0, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.14 * S;
        ribPts.push([rz, ry]);
    }
    ribPts.push([ribHalfD, -0.04 * S]);
    const ribGeo = makeBeveledExtrude(ribPts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const [ri, rxFrac] of [-0.36, -0.12, 0.12, 0.36].entries()) {
        const rib = makeMesh(`roof_armor_rib_${ri + 1}`, ribGeo, matSteel);
        rib.position.set(rxFrac * L.wallW, roofBaseY, L.wallZ);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const ventGeo = makeRecessedPanel(0.56 * S, 0.34 * S, 0.56 * S, 0.07 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' });
    for (const [vi, vx] of [-0.95 * S, -0.15 * S].entries()) {
        const ventY = roofBaseY + evalFlaredRoofY(vx, -0.58 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.10 * S;
        const vent = makeMesh(`roof_vent_unit_${vi + 1}`, ventGeo, matSteel);
        vent.position.set(vx, ventY, L.wallZ - 0.58 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 4. Front Deployment Bay, Blast Door, Canopy & Military Insignia
    const bayZ = L.wallZ + L.wallD * 0.5 + 0.12 * S;
    const frontBay = markNamedPart(makeMesh(
        'barracks_deployment_bay',
        makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.14 * S, 0.20 * S, 0.025 * S),
        matConcrete
    ));
    frontBay.position.set(L.doorX, wallBaseY + L.doorH * 0.5, bayZ);
    animGroup.add(frontBay);

    const blastDoor = markNamedPart(makeMesh(
        'barracks_blast_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.30 * S, L.doorH - 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5)),
        matSteel
    ));
    blastDoor.position.set(L.doorX, wallBaseY + L.doorH * 0.5, bayZ - 0.02 * S);
    animGroup.add(blastDoor);

    const doorSeam = makeMesh(
        'barracks_door_seam',
        makeRoundedBox(0.08 * S, L.doorH - 0.32 * S, 0.05 * S, 0.012 * S, 1, 2.5),
        matDarkIron
    );
    doorSeam.position.set(L.doorX, wallBaseY + L.doorH * 0.5, bayZ + 0.03 * S);
    animGroup.add(doorSeam);

    const canopyHood = makeMesh(
        'barracks_bay_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.18 * S, 0.68 * S, 0.035 * S, 2, 2.4)),
        matRoof
    );
    canopyHood.position.set(L.doorX, wallBaseY + L.doorH + 0.08 * S, bayZ + 0.24 * S);
    canopyHood.rotation.x = 0.16;
    animGroup.add(canopyHood);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * (L.doorW * 0.48), wallBaseY + L.doorH - 0.32 * S, bayZ],
            [L.doorX + sgn * (L.doorW * 0.48), wallBaseY + L.doorH + 0.02 * S, bayZ + 0.48 * S],
            0.042 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const statusBar = markNamedPart(makeMesh(
        'barracks_status_lightbar',
        makeRoundedBox(0.92 * S, 0.10 * S, 0.10 * S, 0.025 * S, 1, 2.5),
        matGlow, false
    ));
    statusBar.position.set(L.doorX, wallBaseY + L.doorH + 0.14 * S, bayZ + 0.56 * S);
    animGroup.add(statusBar);

    const insigniaMat = makeCanvasDecal('mat_barracks_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B23A';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#E5B23A';
        for (let c = 0; c < 2; c++) {
            const cy = 128 + c * 64;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, cy);
            ctx2d.lineTo(w * 0.78, cy + 54);
            ctx2d.lineTo(w * 0.78, cy + 88);
            ctx2d.lineTo(w * 0.5, cy + 34);
            ctx2d.lineTo(w * 0.22, cy + 88);
            ctx2d.lineTo(w * 0.22, cy + 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BARRACKS', w * 0.5, h - 92, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('barracks_insignia_plaque', blastDoor, insigniaMat, [0.58 * S, 0.58 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Armored Slit Windows (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.96 * S, 0.52 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winVisorGeo = makeRoundedBox(1.06 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.18 * S, L.wallZ + L.wallD * 0.5 * taperWin + 0.04 * S, 0, -slopeZ],
        [2, 0.65 * S, L.wallZ - (L.wallD * 0.5 * taperWin + 0.04 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperWin + 0.04 * S, L.wallZ + 0.42 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperWin + 0.04 * S), L.wallZ + 0.10 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matDarkIron);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wv = makeMesh(`barracks_win_visor_${wi}`, winVisorGeo, matSteel);
        wv.position.set(wx + Math.sin(ry) * 0.08 * S, winY + 0.28 * S, wz + Math.cos(ry) * 0.08 * S);
        wv.rotation.set(0, ry, 0);
        wv.rotateX(0.18);
        animGroup.add(wf, wg, wv);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winVisorGeo.dispose();

    // 6. Hero Asymmetric Comms Watchtower, Radar Dish & Skinned Faction Flag
    let towerMesh = null;
    if (hasCommsTower) {
        const twX = L.wallW * 0.36;
        const twZ = L.wallZ - L.wallD * 0.22;
        towerMesh = markNamedPart(makeMesh(
            'comms_watchtower_shaft',
            makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, 0.92),
            matConcrete
        ));
        towerMesh.position.set(twX, wallBaseY + L.towerH * 0.5, twZ);
        animGroup.add(towerMesh);

        const deckY = wallBaseY + L.towerH;
        const parapet = makeMesh(
            'comms_tower_parapet',
            makeRoundedBox(L.towerW + 0.18 * S, 0.24 * S, L.towerD + 0.18 * S, 0.04 * S, 2, 2.5),
            matArmor
        );
        parapet.position.set(twX, deckY + 0.10 * S, twZ);
        animGroup.add(parapet);

        const merlonGeo = makeRoundedBox(0.32 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.5);
        for (const [mi, mx, mz, ry] of [
            [1, 0, L.towerD * 0.5 + 0.02 * S, 0],
            [2, 0, -(L.towerD * 0.5 + 0.02 * S), Math.PI],
            [3, L.towerW * 0.5 + 0.02 * S, 0, Math.PI * 0.5],
            [4, -(L.towerW * 0.5 + 0.02 * S), 0, -Math.PI * 0.5]
        ]) {
            const m = makeMesh(`tower_merlon_${mi}`, merlonGeo, matSteel);
            m.position.set(twX + mx, deckY + 0.30 * S, twZ + mz);
            m.rotation.y = ry;
            animGroup.add(m);
        }
        merlonGeo.dispose();

        const twWin = makeMesh('tower_obs_slit', makeRecessedPanel(0.72 * S, 0.36 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S), matDarkIron);
        twWin.position.set(twX, deckY - 0.56 * S, twZ + L.towerD * 0.48 + 0.03 * S);
        const twGlass = makeMesh('tower_obs_glass', makeRoundedBox(0.56 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
        twGlass.position.set(twX, deckY - 0.56 * S, twZ + L.towerD * 0.48 + 0.06 * S);
        animGroup.add(twWin, twGlass);

        // Radar dish on tower deck
        const mastX = twX - 0.22 * S;
        const mastZ = twZ - 0.18 * S;
        makeStrutBetween('comms_radar_mast', [mastX, deckY + 0.16 * S, mastZ], [mastX, deckY + 0.94 * S, mastZ], [0.055 * S, 0.035 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        const dishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.01 * S], [0.24 * S, 0.05 * S], [0.36 * S, 0.13 * S],
            [0.34 * S, 0.16 * S], [0.20 * S, 0.09 * S], [0.05 * S, 0.05 * S], [0, 0.04 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('comms_radar_dish', dishGeo, matSteel));
        dish.position.set(mastX, deckY + 0.94 * S, mastZ + 0.08 * S);
        dish.rotation.set(Math.PI * 0.36, 0.35, 0);
        animGroup.add(dish);
        const beacon = makeMesh('comms_beacon_tip', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
        beacon.position.set(mastX, deckY + 1.06 * S, mastZ + 0.18 * S);
        animGroup.add(beacon);

        // Faction Flagpole & Skinned Swaying Banner
        const poleX = twX + 0.30 * S;
        const poleZ = twZ + 0.24 * S;
        const poleTopY = deckY + 1.65 * S;
        makeStrutBetween('faction_flagpole', [poleX, deckY + 0.14 * S, poleZ], [poleX, poleTopY, poleZ], [0.036 * S, 0.024 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        const finialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.04 * S], [0.045 * S, 0.09 * S], [0, 0.12 * S]], 10);
        const finial = makeMesh('flagpole_finial', finialGeo, matFaction);
        finial.position.set(poleX, poleTopY - 0.01 * S, poleZ);
        animGroup.add(finial);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX + 0.02 * S, poleTopY - 0.32 * S, poleZ], {
            role: 'flag_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagW = 0.88 * S;
        const flagH = 0.48 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.014 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94, pleatAmp: 0.025 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('faction_banner_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        flagRig.mesh.receiveShadow = false;
    }

    // 7. Fortifications: Front Sandbag Bunkers, Side Supply Crates & Rear Generator
    if (hasFortifications) {
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.85 });
        const sandbagCoords = [
            [-1.52 * S, L.plinthH + 0.12 * S, L.wallZ + L.wallD * 0.5 + 0.52 * S, 0.22],
            [-1.18 * S, L.plinthH + 0.12 * S, L.wallZ + L.wallD * 0.5 + 0.64 * S, -0.10],
            [-1.36 * S, L.plinthH + 0.32 * S, L.wallZ + L.wallD * 0.5 + 0.58 * S, 0.08],
            [1.12 * S, L.plinthH + 0.12 * S, L.wallZ + L.wallD * 0.5 + 0.62 * S, 0.14],
            [1.46 * S, L.plinthH + 0.12 * S, L.wallZ + L.wallD * 0.5 + 0.50 * S, -0.26],
            [1.28 * S, L.plinthH + 0.32 * S, L.wallZ + L.wallD * 0.5 + 0.56 * S, -0.06]
        ];
        for (const [bi, [bx, by, bz, bry]] of sandbagCoords.entries()) {
            const bag = makeMesh(`front_sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.y = bry;
            animGroup.add(bag);
        }
        bagGeo.dispose();

        // Side Supply Crates (strictly inside plinth X margin)
        const crateX = -(L.wallW * 0.5 + 0.34 * S);
        const crate1 = markNamedPart(makeMesh('supply_crate_large', makeRoundedBox(0.50 * S, 0.46 * S, 0.50 * S, 0.03 * S, 2, 2.5), matWood));
        crate1.position.set(crateX, L.plinthH + 0.22 * S, L.wallZ + 0.34 * S);
        crate1.rotation.y = 0.08;
        const crate2 = makeMesh('supply_crate_small', makeRoundedBox(0.42 * S, 0.38 * S, 0.42 * S, 0.025 * S, 2, 2.5), matWood);
        crate2.position.set(crateX + 0.02 * S, L.plinthH + 0.18 * S, L.wallZ - 0.26 * S);
        crate2.rotation.y = -0.12;
        const ammoBox = makeMesh('ammo_case_top', makeRoundedBox(0.32 * S, 0.20 * S, 0.22 * S, 0.02 * S, 1, 2.5), matArmor);
        ammoBox.position.set(crateX, L.plinthH + 0.54 * S, L.wallZ + 0.34 * S);
        ammoBox.rotation.y = 0.28;
        animGroup.add(crate1, crate2, ammoBox);

        // Rear Armored Power Generator + Exhaust Stacks (back_34 detail)
        const genX = -0.68 * S;
        const genZ = L.wallZ - L.wallD * 0.5 - 0.28 * S;
        const genBox = markNamedPart(makeMesh(
            'rear_generator_unit',
            makeRecessedPanel(1.18 * S, 0.94 * S, 0.54 * S, 0.09 * S, 0.08 * S, 0.025 * S, { upAxis: '-z' }),
            matSteel
        ));
        genBox.position.set(genX, wallBaseY + 0.48 * S, genZ);
        animGroup.add(genBox);

        for (const [ei, exOff] of [-0.30 * S, 0.30 * S].entries()) {
            makeStrutBetween(
                `gen_exhaust_pipe_${ei + 1}`,
                [genX + exOff, wallBaseY + 0.90 * S, genZ + 0.06 * S],
                [genX + exOff, wallBaseY + 1.72 * S, genZ + 0.06 * S],
                0.055 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const hazardMat = makeCanvasDecal('mat_gen_hazard', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E5B23A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E2228';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#1E2228';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('POWER', w * 0.5, h * 0.38, w - 40);
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.68, w - 40);
        }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });
        mountSurfaceDecal('gen_hazard_plaque', genBox, hazardMat, [0.44 * S, 0.34 * S], {
            face: '-z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.04 * S, L.wallZ + L.wallD * 0.5 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.wallZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [1.18 * S, wallBaseY + 0.78 * S, L.wallZ + L.wallD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'weapon_ranged']
    });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_barracks_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerMesh) {
        addAutoCollider(towerMesh, { name: 'col_barracks_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
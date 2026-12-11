// Asset: prison_corner_turret | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular prison corner bastion with armored guard cab, parapet/bunker/cage trim, and rotary searchlight sentry turret.
// Rig: static_diorama + autonomous turret_yaw_pivot -> barrel_pitch_pivot | Sockets: snap_left, snap_right, roof_mount, turret_muzzle

export const meta = {
    id: 'prison_corner_turret',
    name: 'Prison Corner Turret',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'rotary_turret', 'security_searchlight', 'night_beacon'],
    sceneTags: ['prison', 'turret', 'watchtower', 'corner', 'modular', 'security', 'industrial', 'concrete'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_gray', options: ['penitentiary_gray', 'alcatraz_rust', 'black_site_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_parapet', options: ['barbed_parapet', 'armored_bunker', 'razor_cage'] },
        hasSearchlight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Penitentiary Corner Turret', values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 3.2, topTrimStyle: 'barbed_parapet', hasSearchlight: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bastion', values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 2.8, topTrimStyle: 'barbed_parapet', hasSearchlight: false, nightMode: false } },
        grand_max: { label: 'Black-Site Armored Bunker', values: { colorway: 'black_site_slate', accentColor: '', wallHeight: 3.6, topTrimStyle: 'armored_bunker', hasSearchlight: true, nightMode: false } },
        night_or_state: { label: 'Lockdown Alert Night', values: { colorway: 'black_site_slate', accentColor: '#FF453A', wallHeight: 3.2, topTrimStyle: 'razor_cage', hasSearchlight: true, nightMode: true } },
        alt_silhouette: { label: 'Alcatraz Bunker Bastion', values: { colorway: 'alcatraz_rust', accentColor: '#FF9E2C', wallHeight: 3.4, topTrimStyle: 'armored_bunker', hasSearchlight: false, nightMode: false } }
    },
    relatedAssets: ['prison_barbed_wall_2m', 'prison_cell_gate_2m', 'prison_yard_floodlight', 'prison_guard_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_gray', 'alcatraz_rust', 'black_site_slate'], 'penitentiary_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const topTrimStyle = pick(options.topTrimStyle, ['barbed_parapet', 'armored_bunker', 'razor_cage'], 'barbed_parapet');
    const hasSearchlight = options.hasSearchlight !== undefined ? Boolean(options.hasSearchlight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSearchlight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        penitentiary_gray: { concrete: '#868D96', concreteDark: '#5E656E', armor: '#4A5460', steel: '#363C45', hazard: '#E5A823', beacon: '#FF3B30', lamp: '#FFF4DC' },
        alcatraz_rust: { concrete: '#968C80', concreteDark: '#6E645A', armor: '#6E4C3E', steel: '#423936', hazard: '#D98C2B', beacon: '#FF9E2C', lamp: '#FFEBC2' },
        black_site_slate: { concrete: '#5E6672', concreteDark: '#3E4550', armor: '#323A46', steel: '#252B34', hazard: '#E8B828', beacon: '#FF453A', lamp: '#DFF4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_gray;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.46,
        copingH: 0.16,
        wingW: 0.42,
        bastionW: 1.24,
        bastionD: 1.24,
        bastionH: wallHeight + 0.34,
        corbelH: 0.22,
        deckW: 1.56,
        deckH: 0.12,
        cabW: 1.18,
        cabH: 0.94,
        roofW: 1.34,
        roofH: 0.14,
        deckY: wallHeight + 0.34,
        cabBaseY: wallHeight + 0.44,
        roofTopY: wallHeight + 0.44 + 0.94 + 0.12,
        turretY: wallHeight + 0.44 + 0.94 + 0.13,
        totalH: wallHeight + 2.18,
        rSlew: 0.34,
        rLamp: 0.145,
        rBarrel: 0.036,
        rBeacon: 0.055,
        rCoil: 0.105
    });

    const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matConcrete = makeMat('mat_pct_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH], weathering: weather
    });
    const matConcreteDark = makeMat('mat_pct_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH], weathering: weather
    });
    const matArmor = makeMat('mat_pct_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_pct_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_pct_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_pct_glass', 'glass_clear', {
        color: '#2A3F4E', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matBeacon = makeMat('mat_pct_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLamp = makeMat('mat_pct_lamp', 'emissive_core', {
        color: pal.lamp, roughness: 0.10, metalness: 0.08,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.80 : 0.22,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.22, nightEmissive: pal.lamp, nightEmissiveIntensity: 1.80
    });
    const matCabGlow = makeMat('mat_pct_cab_glow', 'emissive_core', {
        color: '#FFB84D', roughness: 0.18, metalness: 0.04,
        emissive: '#FFB84D', emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: '#FFB84D', dayEmissiveIntensity: 0.08, nightEmissive: '#FFB84D', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_gray;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_pct_concrete) matByName.mat_pct_concrete.color.set(p.concrete);
        if (matByName.mat_pct_concrete_dark) matByName.mat_pct_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_pct_armor) matByName.mat_pct_armor.color.set(p.armor);
        if (matByName.mat_pct_steel) matByName.mat_pct_steel.color.set(p.steel);
        if (matByName.mat_pct_hazard) matByName.mat_pct_hazard.color.set(p.hazard);
        if (matByName.mat_pct_beacon) {
            matByName.mat_pct_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_pct_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_pct_beacon, bHex, 1.65);
        }
        if (matByName.mat_pct_lamp) {
            matByName.mat_pct_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_pct_lamp, p.lamp, 0.22);
            setNightEmissive(matByName.mat_pct_lamp, p.lamp, 1.80);
        }
    });

    // 1. Modular 2.000m Mating Wall Wings (exact x = +-1.000 flat faces) & Rear Corner Buttress
    const wingGeo = makeRoundedBox(L.wingW, L.wallH - L.copingH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const wingDadoGeo = makeRoundedBox(L.wingW - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const wingCopingGeo = makeRoundedBox(L.wingW, L.copingH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const wx = sgn * (L.wallW * 0.5 - L.wingW * 0.5);
        const wing = markNamedPart(makeMesh(`wall_wing_${tag}`, wingGeo, matConcrete));
        wing.position.set(wx, (L.wallH - L.copingH) * 0.5, 0);
        const dado = makeMesh(`wing_dado_${tag}`, wingDadoGeo, matConcreteDark);
        dado.position.set(sgn * (L.wallW * 0.5 - 0.004 - (L.wingW - 0.008) * 0.5), L.dadoH * 0.5, 0);
        const coping = makeMesh(`wing_coping_${tag}`, wingCopingGeo, matConcreteDark);
        coping.position.set(wx, L.wallH - L.copingH * 0.5, 0);
        animGroup.add(wing, dado, coping);
    }
    wingGeo.dispose(); wingDadoGeo.dispose(); wingCopingGeo.dispose();

    const rearWing = markNamedPart(makeMesh('rear_corner_wing', makeRoundedBox(L.wallD, L.wallH - L.copingH, 0.42, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matConcrete));
    rearWing.position.set(0, (L.wallH - L.copingH) * 0.5, -0.77);
    const rearDado = makeMesh('rear_wing_dado', makeRoundedBox(L.wallD + 0.044, L.dadoH, 0.40, 0.012, 1, 2.5), matConcreteDark);
    rearDado.position.set(0, L.dadoH * 0.5, -0.76);
    const rearCoping = makeMesh('rear_wing_coping', makeRoundedBox(L.wallD + 0.056, L.copingH, 0.42, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matConcreteDark);
    rearCoping.position.set(0, L.wallH - L.copingH * 0.5, -0.77);
    animGroup.add(rearWing, rearDado, rearCoping);

    // 2. Central Reinforced Corner Bastion Shaft
    const octR = 0.70;
    const octC = 0.46;
    const octPts = [[-octC, -octR], [octC, -octR], [octR, -octC], [octR, octC], [octC, octR], [-octC, octR], [-octR, octC], [-octR, -octC]];
    const plinthGeo = makeBeveledExtrude(octPts, 0.50, 0.02, { axis: 'y', cornerRadius: 0.02 });
    const bastionPlinth = markNamedPart(makeMesh('bastion_plinth', plinthGeo, matConcreteDark));
    bastionPlinth.position.set(0, 0.25, 0);
    animGroup.add(bastionPlinth);
    plinthGeo.dispose();

    const bastionShaft = markNamedPart(makeMesh('bastion_shaft', makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.14, 2, 2.35, 0.94), matConcrete));
    bastionShaft.position.set(0, L.bastionH * 0.5, 0);
    animGroup.add(bastionShaft);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.bastionH - 0.42, 0.11, 0.02, 1, 2.5));
    let ribIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`bastion_rib_${ribIdx++}`, ribGeo, matSteel);
            rib.position.set(sx * 0.54, 0.46 + (L.bastionH - 0.42) * 0.5, sz * 0.54);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Front Armored Access Hatch (proud of tapered shaft wall) + 512px Sector Decal
    const hatchH = 0.78;
    const hatchY = L.dadoH + 0.58;
    const zWallAtHatch = L.bastionD * 0.5 * (1 - 0.06 * ((hatchY - hatchH * 0.5) / L.bastionH));
    const hatchZ = zWallAtHatch + 0.045;
    const hatchMesh = markNamedPart(makeMesh('bastion_access_hatch', makeRecessedPanel(0.56, hatchH, 0.14, 0.055, 0.065, 0.012), matArmor));
    hatchMesh.position.set(0, hatchY, hatchZ);
    animGroup.add(hatchMesh);

    const hatchHandle = makeMesh('hatch_lock_bar', makeRoundedBox(0.05, 0.22, 0.04, 0.01, 1, 2.5), matSteel);
    hatchHandle.position.set(0.16, hatchY, hatchZ + 0.04);
    animGroup.add(hatchHandle);

    const sectorDecalMat = makeCanvasDecal('mat_pct_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, 64);
        ctx.fillRect(0, h - 64, w, 64);
        ctx.fillStyle = '#1C2026';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 68, 0); ctx.lineTo(i * 68 + 34, 0); ctx.lineTo(i * 68 + 10, 64); ctx.lineTo(i * 68 - 24, 64);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i * 68, h - 64); ctx.lineTo(i * 68 + 34, h - 64); ctx.lineTo(i * 68 + 10, h); ctx.lineTo(i * 68 - 24, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 84, w - 40, h - 168);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-04', w * 0.5, h * 0.48, w - 72);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.66, w - 72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('turret_sector_decal', hatchMesh, sectorDecalMat, [0.40, 0.56], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005, parent: animGroup
    });

    // Rear Back-3/4 Detail: Steel Access Ladder, Conduit Pipe & Junction Box
    const ladderZ = -L.bastionD * 0.5 - 0.07;
    const ladderTopY = L.deckY - 0.06;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`ladder_rail_${tag}`, [sgn * 0.20, 0.14, ladderZ], [sgn * 0.20, ladderTopY, ladderZ + 0.02], 0.022, matSteel, { parent: animGroup, embed: 0.02 });
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const ry = 0.48 + r * ((ladderTopY - 0.68) / (rungCount - 1));
        makeStrutBetween(`ladder_rung_${r + 1}`, [-0.20, ry, ladderZ], [0.20, ry, ladderZ], 0.015, matSteel, { parent: animGroup, embed: 0.018 });
    }

    const jBox = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.28, 0.36, 0.14, 0.02, 1, 2.5), matArmor));
    jBox.position.set(0.36, 1.48, -L.bastionD * 0.5 - 0.03);
    animGroup.add(jBox);

    const conduitPts = [
        [0.36, 0.30, -L.bastionD * 0.5 - 0.02],
        [0.36, 1.34, -L.bastionD * 0.5 - 0.04],
        [0.44, 1.68, -L.bastionD * 0.5 - 0.04],
        [0.44, L.deckY - 0.10, -L.bastionD * 0.5 + 0.02]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.024, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('rear_power_conduit', conduitGeo, matSteel));
    conduitGeo.dispose();

    // 3. Corbelled Gallery Deck & Armored Guard Cab
    const corbel = markNamedPart(makeMesh('bastion_corbel', makeRoundedBox(1.48, L.corbelH, 1.48, 0.06, 2, 2.4, 1.08), matConcreteDark));
    corbel.position.set(0, L.deckY - L.corbelH * 0.45, 0);
    const deck = markNamedPart(makeMesh('turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.03, 2, 2.5)), matSteel));
    deck.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(corbel, deck);

    const cabMesh = markNamedPart(makeMesh('turret_cab', makeRoundedBox(L.cabW, L.cabH, L.cabW, 0.08, 2, 2.4, 0.95), matArmor));
    cabMesh.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabMesh);

    const cabHazardBand = makeMesh('cab_hazard_band', makeRoundedBox(L.cabW + 0.024, 0.075, L.cabW + 0.024, 0.03, 1, 2.5), matHazard);
    cabHazardBand.position.set(0, L.cabBaseY + 0.14, 0);
    animGroup.add(cabHazardBand);

    // 4 Armored Observation Slit Windows
    const slitFrameGeo = makeRecessedPanel(0.68, 0.26, 0.10, 0.045, 0.055, 0.01);
    const slitGlassGeo = makeRoundedBox(0.56, 0.15, 0.022, 0.005, 1, 2.6);
    const slitGlowGeo = makeRoundedBox(0.52, 0.11, 0.016, 0.004, 1, 2.6);
    const slitY = L.cabBaseY + L.cabH * 0.62;
    const slitDist = L.cabW * 0.5 * 0.97 + 0.02;
    for (const [si, sx, sz, ry] of [
        [1, 0, slitDist, 0],
        [2, 0, -slitDist, Math.PI],
        [3, slitDist, 0, Math.PI * 0.5],
        [4, -slitDist, 0, -Math.PI * 0.5]
    ]) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const sf = makeMesh(`obs_slit_frame_${si}`, slitFrameGeo, matSteel);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ry;
        const sg = makeMesh(`obs_slit_glass_${si}`, slitGlassGeo, matGlass, false);
        sg.position.set(sx + nx * 0.016, slitY, sz + nz * 0.016);
        sg.rotation.y = ry;
        const sl = makeMesh(`obs_slit_glow_${si}`, slitGlowGeo, matCabGlow, false);
        sl.position.set(sx - nx * 0.008, slitY, sz - nz * 0.008);
        sl.rotation.y = ry;
        animGroup.add(sf, sg, sl);
    }
    slitFrameGeo.dispose(); slitGlassGeo.dispose(); slitGlowGeo.dispose();

    const roofSlab = markNamedPart(makeMesh('turret_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofW, 0.04, 2, 2.5)), matConcreteDark));
    roofSlab.position.set(0, L.cabBaseY + L.cabH + L.roofH * 0.42, 0);
    const roofVent = makeMesh('turret_roof_vent', makeRecessedPanel(0.32, 0.06, 0.24, 0.035, 0.03, 0.008, { face: '+y' }), matSteel);
    roofVent.position.set(-0.42, L.roofTopY + 0.02, -0.38);
    animGroup.add(roofSlab, roofVent);

    // Asymmetric Warning Beacon on front-left cab corner (strictly below turretY for 360° sweep clearance)
    const beaconX = 0.62, beaconZ = 0.62, beaconY = L.cabBaseY + L.cabH - 0.18;
    makeStrutBetween('beacon_arm', [0.54, beaconY, 0.54], [beaconX + 0.06, beaconY, beaconZ + 0.06], 0.022, matSteel, { parent: animGroup, embed: 0.02 });
    const beaconBase = makeMesh('beacon_base', makeRoundedBox(0.11, 0.06, 0.11, 0.016, 1, 2.5), matSteel);
    beaconBase.position.set(beaconX + 0.05, beaconY + 0.04, beaconZ + 0.05);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.065], [L.rBeacon * 0.65, 0.11], [0, 0.125]], 12);
    const beaconDome = markNamedPart(makeMesh('security_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(beaconX + 0.05, beaconY + 0.065, beaconZ + 0.05);
    animGroup.add(beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    // 4. Structure Variant: topTrimStyle (barbed_parapet | armored_bunker | razor_cage)
    if (topTrimStyle === 'barbed_parapet') {
        const paraY = L.deckY + L.deckH + 0.22;
        const paraWallGeo = makeRoundedBox(1.34, 0.44, 0.12, 0.02, 1, 2.5);
        for (const [pi, px, pz, ry] of [
            [1, 0, 0.72, 0], [2, 0, -0.72, 0], [3, 0.72, 0, Math.PI * 0.5], [4, -0.72, 0, Math.PI * 0.5]
        ]) {
            const pw = makeMesh(`parapet_wall_${pi}`, paraWallGeo, matConcrete);
            pw.position.set(px, paraY, pz);
            pw.rotation.y = ry;
            animGroup.add(pw);
        }
        paraWallGeo.dispose();

        // Outward angled barbed-wire brackets + helical concertina coils (strictly |x| <= 0.94)
        for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(`wire_outrigger_${ci}`, [sx * 0.70, paraY + 0.16, sz * 0.70], [sx * 0.86, paraY + 0.42, sz * 0.86], 0.018, matSteel, { parent: animGroup, embed: 0.025 });
        }
        for (const [ei, axis, sign] of [[1, 'x', 1], [2, 'x', -1], [3, 'z', 1], [4, 'z', -1]]) {
            const pts = [];
            const steps = 28;
            for (let k = 0; k <= steps; k++) {
                const u = (k / steps) * 2 - 1;
                const ang = k * 1.45;
                const offset = u * 0.76;
                const radX = Math.cos(ang) * L.rCoil;
                const radY = Math.sin(ang) * L.rCoil;
                if (axis === 'x') pts.push([offset, paraY + 0.36 + radY, sign * 0.80 + radX * 0.65]);
                else pts.push([sign * 0.80 + radX * 0.65, paraY + 0.36 + radY, offset]);
            }
            const coilGeo = makeTaperedTube(pts, 0.014, 24, 6, { capEnds: true });
            animGroup.add(makeMesh(`concertina_coil_${ei}`, coilGeo, matSteel));
            coilGeo.dispose();
        }
    } else if (topTrimStyle === 'armored_bunker') {
        const shieldY = L.cabBaseY + 0.34;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.56, 0.09, 0.02, 2, 2.5));
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.08, 0.22, 0.016, 1, 2.5));
        for (const [bi, bx, bz, ry] of [
            [1, 0, 0.72, 0], [2, 0, -0.72, Math.PI], [3, 0.72, 0, Math.PI * 0.5], [4, -0.72, 0, -Math.PI * 0.5]
        ]) {
            const sh = markNamedPart(makeMesh(`bunker_shield_${bi}`, shieldGeo, matArmor));
            sh.position.set(bx, shieldY, bz);
            sh.rotation.set(0, ry, 0);
            sh.rotateX(-0.26);
            const br = makeMesh(`bunker_brow_${bi}`, browGeo, matSteel);
            br.position.set(bx * 0.92, slitY + 0.18, bz * 0.92);
            br.rotation.set(0, ry, 0);
            br.rotateX(0.22);
            animGroup.add(sh, br);
        }
        shieldGeo.dispose(); browGeo.dispose();
        for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const gusset = makeMesh(`bunker_corner_gusset_${ri}`, makeRoundedBox(0.16, 0.64, 0.16, 0.02, 1, 2.5), matSteel);
            gusset.position.set(sx * 0.66, shieldY + 0.08, sz * 0.66);
            animGroup.add(gusset);
        }
    } else {
        // razor_cage: full perimeter security cage around upper gallery
        const postBotY = L.deckY + L.deckH - 0.02;
        const postTopY = L.roofTopY + 0.04;
        for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(`cage_post_${ci}`, [sx * 0.74, postBotY, sz * 0.74], [sx * 0.74, postTopY, sz * 0.74], 0.028, matSteel, { parent: animGroup, embed: 0.02 });
            makeStrutBetween(`cage_horn_${ci}`, [sx * 0.74, postTopY - 0.04, sz * 0.74], [sx * 0.91, postTopY + 0.24, sz * 0.91], 0.020, matHazard, { parent: animGroup, embed: 0.02 });
        }
        for (const [ti, ryVal] of [[1, postBotY + 0.36], [2, postBotY + 0.76]]) {
            makeStrutBetween(`cage_rail_f_${ti}`, [-0.74, ryVal, 0.74], [0.74, ryVal, 0.74], 0.018, matSteel, { parent: animGroup, embed: 0.015 });
            makeStrutBetween(`cage_rail_b_${ti}`, [-0.74, ryVal, -0.74], [0.74, ryVal, -0.74], 0.018, matSteel, { parent: animGroup, embed: 0.015 });
            makeStrutBetween(`cage_rail_r_${ti}`, [0.74, ryVal + 0.024, -0.74], [0.74, ryVal + 0.024, 0.74], 0.018, matSteel, { parent: animGroup, embed: 0.015 });
            makeStrutBetween(`cage_rail_l_${ti}`, [-0.74, ryVal + 0.024, -0.74], [-0.74, ryVal + 0.024, 0.74], 0.018, matSteel, { parent: animGroup, embed: 0.015 });
        }
    }

    // 5. Articulated Rotary Searchlight & Sentry Turret (hasSearchlight)
    let barrelPitch = null;
    if (hasSearchlight) {
        const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
            role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
        }));

        const slewGeo = makeLatheProfile([[0, -0.02], [L.rSlew + 0.04, -0.02], [L.rSlew + 0.04, 0.06], [L.rSlew, 0.11], [0, 0.11]], 16);
        const slewMesh = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSteel));
        turretYaw.add(slewMesh);
        slewGeo.dispose();

        const cradleBase = makeMesh('turret_cradle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.10, 0.48, 0.02, 2, 2.5)), matArmor);
        cradleBase.position.set(0, 0.14, -0.04);
        turretYaw.add(cradleBase);

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.28, 0.34, 0.02, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
            cheek.position.set(sgn * 0.24, 0.26, -0.02);
            turretYaw.add(cheek);
        }
        cheekGeo.dispose();

        // Asymmetric comms whip antenna mounted on rear of turretYaw so it rotates cleanly with turret
        const antBase = makeMesh('turret_antenna_base', makeRoundedBox(0.08, 0.09, 0.08, 0.015, 1, 2.5), matSteel);
        antBase.position.set(-0.20, 0.22, -0.22);
        const antRod = makeStrutBetween('turret_antenna_whip', [-0.20, 0.25, -0.22], [-0.24, 0.72, -0.26], [0.012, 0.005], matSteel, { parent: turretYaw, embed: 0.02 });
        turretYaw.add(antBase, antRod);

        barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.30, 0.02], {
            role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 16] }
        }));

        // Heavy Searchlight Drum (centered at x = -0.05)
        const lampDrumGeo = makeLatheProfile([
            [0, -0.18], [L.rLamp * 0.78, -0.18], [L.rLamp, -0.10], [L.rLamp * 1.06, 0.14], [L.rLamp * 1.02, 0.18], [0, 0.18]
        ], 16);
        lampDrumGeo.rotateX(Math.PI * 0.5);
        const lampDrum = markNamedPart(makeMesh('searchlight_drum', lampDrumGeo, matArmor));
        lampDrum.position.set(-0.05, 0, 0.02);
        barrelPitch.add(lampDrum);
        lampDrumGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.84, 0.025], [0, 0.032]], 16);
        lensGeo.rotateX(Math.PI * 0.5);
        const lampLens = markNamedPart(makeMesh('searchlight_lens', lensGeo, matLamp, false));
        lampLens.position.set(-0.05, 0, 0.19);
        barrelPitch.add(lampLens);
        lensGeo.dispose();

        const lampHood = makeMesh('searchlight_visor', makeRoundedBox(L.rLamp * 1.85, 0.04, 0.16, 0.01, 1, 2.5), matSteel);
        lampHood.position.set(-0.05, L.rLamp + 0.01, 0.16);
        barrelPitch.add(lampHood);

        // Co-axial Sentry Barrel Pod (x = +0.15)
        const podHousing = makeMesh('sentry_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.34, 0.02, 1, 2.5)), matSteel);
        podHousing.position.set(0.15, -0.02, 0.02);
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.25, 0.14], [L.rBarrel, 0.16],
            [L.rBarrel, 0.42], [L.rBarrel * 1.35, 0.43], [L.rBarrel * 1.35, 0.48], [0, 0.48]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('sentry_barrel', barrelGeo, matSteel));
        barrelMesh.position.set(0.15, -0.01, 0.12);
        const clampMesh = makeMesh('sentry_hazard_clamp', makeRoundedBox(0.16, 0.06, 0.07, 0.01, 1, 2.5), matHazard);
        clampMesh.position.set(0.15, -0.02, 0.14);
        barrelPitch.add(podHousing, barrelMesh, clampMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', barrelPitch, [0.15, -0.01, 0.61], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // 6. Standard Modular & Structure Sockets + Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.turretY + (hasSearchlight ? 0.52 : 0.02), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_bastion_wall', type: 'box', parentNode: animGroup,
        center: [0, L.bastionH * 0.5, -0.14], halfExtents: [1.0, L.bastionH * 0.5, 0.84], layer: 'architecture'
    });
    addCollider({
        name: 'col_turret_cab', type: 'box', parentNode: animGroup,
        center: [0, L.cabBaseY + (L.cabH + (hasSearchlight ? 0.62 : 0.16)) * 0.5, 0],
        halfExtents: [0.80, (L.cabH + (hasSearchlight ? 0.62 : 0.16)) * 0.5, 0.80], layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
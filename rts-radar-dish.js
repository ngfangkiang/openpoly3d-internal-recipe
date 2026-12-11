// Asset: rts_radar_dish | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS Radar Dish with 360-degree rotary yaw, elevation pitch trunnion, and coupled hydraulic actuator.
export const meta = {
    id: 'rts_radar_dish',
    name: 'RTS Tactical Radar Dish',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'rts_structure', 'night_beacons'],
    sceneTags: ['rts', 'radar', 'dish', 'tower', 'military', 'scifi', 'scanner', 'base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'vanguard_olive', 'desert_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        towerHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.9, step: 0.25 },
        hasSideCommsRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Cobalt Array', values: { colorway: 'allied_cobalt', accentColor: '', dishRadius: 1.25, towerHeight: 2.3, hasSideCommsRelay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Dish', values: { colorway: 'vanguard_olive', accentColor: '', dishRadius: 0.95, towerHeight: 1.8, hasSideCommsRelay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Deep-Scan Tower', values: { colorway: 'desert_tactical', accentColor: '', dishRadius: 1.55, towerHeight: 2.9, hasSideCommsRelay: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Sweep', values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', dishRadius: 1.25, towerHeight: 2.55, hasSideCommsRelay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low-Profile Array', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', dishRadius: 1.4, towerHeight: 2.05, hasSideCommsRelay: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_turret_bunker', 'rts_barracks_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'vanguard_olive', 'desert_tactical'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.95, 1.55, 1.25);
    const towerHeight = clamp(options.towerHeight, 1.8, 2.9, 2.3);
    const hasSideCommsRelay = options.hasSideCommsRelay !== undefined ? Boolean(options.hasSideCommsRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, towerHeight, hasSideCommsRelay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: { armor: '#4A6B9C', dish: '#DCE4EE', trim: '#D4A24C', darkMetal: '#343C47', concrete: '#727A84', glow: '#00E5FF' },
        vanguard_olive: { armor: '#556B4E', dish: '#D8DDD2', trim: '#C88A3B', darkMetal: '#303632', concrete: '#6E736D', glow: '#FF9E2C' },
        desert_tactical: { armor: '#B89B72', dish: '#EAE1D0', trim: '#C94B3B', darkMetal: '#3D3A36', concrete: '#8A8072', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishRadius * S;
    const plinthH = 0.26 * S;
    const padH = 0.22 * S;
    const shaftBotY = plinthH + padH - 0.02 * S;
    const shaftH = towerHeight * S;
    const shaftTopY = shaftBotY + shaftH;
    const deckH = 0.20 * S;
    const slewH = 0.16 * S;
    const yawPivotY = shaftTopY - 0.02 * S + deckH + slewH;
    const trunnionH = rDish * 1.02 + 0.22 * S;
    const dishDepth = rDish * 0.34;
    const focalZ = rDish * 0.68;

    const L = strictLayout({
        S,
        plinthW: 3.4 * S, plinthH, plinthD: 3.4 * S,
        padW: 2.64 * S, padH, padD: 2.64 * S,
        shaftW: 1.92 * S, shaftD: 1.92 * S, shaftH, shaftBotY, shaftTopY,
        rDeck: 1.12 * S, deckH, rSlew: 0.72 * S, slewH,
        yawPivotY, trunnionH,
        rDish, dishDepth, focalZ,
        dishTiltRad: 0.48,
        yokeHalfX: 0.46 * S,
        hasSideCommsRelay
    });

    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.35, microKind: 'panel_lines'
    });
    const matDishFace = makeMat('mat_radar_dish_face', 'primary_surface', {
        color: pal.dish, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.62, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.16, aoAxis: 'radial_y'
    });
    const matDarkMetal = makeMat('mat_radar_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', {
        color: '#C2CCD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_dish_face) matByName.mat_radar_dish_face.color.set(p.dish);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_dark_metal) matByName.mat_radar_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.28);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    const matHatchDecal = makeCanvasDecal('mat_radar_hatch_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(36 + i * 74, h - 72, 42, 34);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.68, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RADAR-04', w * 0.5, h * 0.78, w * 0.78);
    }, { width: 512, height: 512, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const matAzimuthDial = makeCanvasDecal('mat_radar_azimuth_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EE';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

    const plinth = markNamedPart(makeMesh('radar_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundationPad = markNamedPart(makeMesh('radar_foundation_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.06 * S, 2, 2.5, 0.94)), matDarkMetal));
    foundationPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.01 * S, 0);
    animGroup.add(foundationPad);

    const shaft = markNamedPart(makeMesh('radar_bunker_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, 2.5, 0.88)), matArmor));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.shaftH * 0.88, 0.32 * S, 0.04 * S, 2, 2.5, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`radar_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matDarkMetal);
            buttress.position.set(sx * (L.shaftW * 0.46), L.shaftBotY + L.shaftH * 0.44, sz * (L.shaftD * 0.46));
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    const hatchH = Math.min(1.12 * S, L.shaftH * 0.62);
    const hatchY = L.shaftBotY + hatchH * 0.5 + 0.04 * S;
    const hatchMesh = markNamedPart(makeMesh('radar_front_hatch', makeRecessedPanel(0.86 * S, hatchH, 0.22 * S, 0.09 * S, 0.10 * S, 0.018 * S), matDarkMetal));
    hatchMesh.position.set(0, hatchY, L.shaftD * 0.5 + 0.04 * S);
    animGroup.add(hatchMesh);

    mountSurfaceDecal('radar_hatch_screen', hatchMesh, matHatchDecal, [0.58 * S, hatchH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const hatchVisor = makeMesh('radar_hatch_visor', makeRoundedBox(1.02 * S, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.5), matTrim);
    hatchVisor.position.set(0, hatchY + hatchH * 0.5 + 0.06 * S, L.shaftD * 0.5 + 0.14 * S);
    hatchVisor.rotation.x = 0.22;
    animGroup.add(hatchVisor);

    const stepLower = makeMesh('radar_entry_step_1', makeRoundedBox(1.18 * S, 0.12 * S, 0.34 * S, 0.025 * S, 1, 2.5), matConcrete);
    stepLower.position.set(0, L.plinthH + 0.05 * S, L.padD * 0.5 + 0.12 * S);
    const stepUpper = makeMesh('radar_entry_step_2', makeRoundedBox(1.02 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTrim);
    stepUpper.position.set(0, L.plinthH + L.padH - 0.02 * S, L.shaftD * 0.5 + 0.16 * S);
    animGroup.add(stepLower, stepUpper);

    const sideGrilleGeo = makeRecessedPanel(0.18 * S, 0.64 * S, 0.78 * S, 0.07 * S, 0.08 * S, 0.014 * S, { face: '+x' });
    const sideGrilleL = makeMesh('radar_side_grille_l', sideGrilleGeo, matDarkMetal);
    sideGrilleL.position.set(L.shaftW * 0.48 + 0.02 * S, L.shaftBotY + L.shaftH * 0.52, 0);
    animGroup.add(sideGrilleL);
    sideGrilleGeo.dispose();

    const sideGrilleRGeo = makeRecessedPanel(0.18 * S, 0.64 * S, 0.78 * S, 0.07 * S, 0.08 * S, 0.014 * S, { face: '-x' });
    const sideGrilleR = makeMesh('radar_side_grille_r', sideGrilleRGeo, matDarkMetal);
    sideGrilleR.position.set(-(L.shaftW * 0.48 + 0.02 * S), L.shaftBotY + L.shaftH * 0.52, 0);
    animGroup.add(sideGrilleR);
    sideGrilleRGeo.dispose();

    const rearVent = makeMesh('radar_rear_louver', makeRecessedPanel(0.84 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.08 * S, 0.016 * S, { face: '-z' }), matDarkMetal);
    rearVent.position.set(-0.22 * S, L.shaftBotY + L.shaftH * 0.56, -(L.shaftD * 0.48 + 0.02 * S));
    animGroup.add(rearVent);

    const rearPortGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.04 * S], [0.12 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const rearPort = makeMesh('radar_rear_power_port', rearPortGeo, matChrome);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(-0.22 * S, L.shaftBotY + 0.34 * S, -(L.shaftD * 0.48));
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    const ladderX = 0.44 * S;
    const ladderZ = -(L.shaftD * 0.50 + 0.09 * S);
    for (const dx of [-0.14 * S]) {
        makeStrutBetween(`radar_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, L.shaftBotY + 0.04 * S, ladderZ], [ladderX + dx, L.shaftTopY - 0.06 * S, ladderZ + 0.08 * S], 0.022 * S, matChrome, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = 5;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = L.shaftBotY + 0.18 * S + u * (L.shaftH - 0.36 * S);
        const rz = ladderZ + u * 0.08 * S;
        makeStrutBetween(`radar_ladder_rung_${r + 1}`, [ladderX - 0.14 * S, ry, rz], [ladderX + 0.14 * S, ry, rz], 0.016 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
    }

    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.014 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`radar_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.02 * S, sz * (L.plinthD * 0.43));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 0.94, 0], [L.rDeck, 0.05 * S], [L.rDeck, L.deckH - 0.04 * S], [L.rDeck * 0.90, L.deckH], [0, L.deckH]
    ], 16);
    const upperDeck = markNamedPart(makeMesh('radar_upper_deck', deckGeo, matDarkMetal));
    upperDeck.position.set(0, L.shaftTopY - 0.02 * S, 0);
    animGroup.add(upperDeck);
    deckGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.06 * S, 0], [L.rSlew + 0.06 * S, 0.04 * S], [L.rSlew, 0.05 * S], [L.rSlew, L.slewH], [0, L.slewH]
    ], 16);
    const slewRing = markNamedPart(makeMesh('radar_slew_ring', slewGeo, matChrome));
    slewRing.position.set(0, L.shaftTopY - 0.02 * S + L.deckH - 0.01 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    if (L.hasSideCommsRelay) {
        const rx = -1.20 * S;
        const rz = -0.32 * S;
        const relayH = Math.min(1.08 * S, L.yawPivotY - L.plinthH - 0.95 * S);
        const relayBox = markNamedPart(makeMesh('radar_comms_relay_box', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, relayH, 0.72 * S, 0.04 * S, 2, 2.5)), matArmor));
        relayBox.position.set(rx, L.plinthH + relayH * 0.5 - 0.01 * S, rz);
        const relayCap = makeMesh('radar_comms_relay_cap', makeRoundedBox(0.64 * S, 0.09 * S, 0.78 * S, 0.025 * S, 2, 2.5), matDarkMetal);
        relayCap.position.set(rx, L.plinthH + relayH + 0.03 * S, rz);
        const conduitGeo = makeTaperedTube([[rx + 0.24 * S, L.plinthH + relayH * 0.65, rz], [rx + 0.42 * S, L.plinthH + relayH * 0.65, rz], [-(L.shaftW * 0.44), L.shaftBotY + 0.46 * S, rz]], 0.045 * S, 10, 8);
        const relayConduit = makeMesh('radar_comms_conduit', conduitGeo, matDarkMetal);
        conduitGeo.dispose();
        const mastTopY = Math.min(L.plinthH + relayH + 0.62 * S, L.yawPivotY - 0.26 * S);
        makeStrutBetween('radar_comms_mast', [rx - 0.10 * S, L.plinthH + relayH + 0.06 * S, rz - 0.14 * S], [rx - 0.10 * S, mastTopY, rz - 0.14 * S], [0.032 * S, 0.016 * S], matChrome, { parent: animGroup, embed: 0.02 * S });
        const mastTip = makeMesh('radar_comms_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
        mastTip.position.set(rx - 0.10 * S, mastTopY + 0.03 * S, rz - 0.14 * S);
        animGroup.add(relayBox, relayCap, relayConduit, mastTip);
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const tableGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.98, -0.02 * S], [L.rSlew * 1.06, 0.05 * S], [L.rSlew * 1.04, 0.16 * S], [L.rSlew * 0.88, 0.20 * S], [0, 0.20 * S]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('radar_turntable_base', tableGeo, matArmor)));
    tableGeo.dispose();

    const yokeCheekH = L.trunnionH + 0.08 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, yokeCheekH, 0.44 * S, 0.035 * S, 2, 2.5, 0.72));
    const capGeo = makeLatheProfile([[0, -0.05 * S], [0.16 * S, -0.05 * S], [0.16 * S, 0.05 * S], [0, 0.05 * S]], 12);
    capGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matDarkMetal);
        cheek.position.set(sgn * L.yokeHalfX, yokeCheekH * 0.5 + 0.06 * S, 0.08 * S);
        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
        cap.position.set(sgn * (L.yokeHalfX + 0.08 * S), L.trunnionH, 0.08 * S);
        turretYaw.add(cheek, cap);
    }
    yokeGeo.dispose();
    capGeo.dispose();

    const yokeBrace = makeMesh('radar_yoke_crossbar', makeRoundedBox(L.yokeHalfX * 2.0, 0.16 * S, 0.26 * S, 0.03 * S, 2, 2.5), matArmor);
    yokeBrace.position.set(0, 0.26 * S, 0.08 * S);
    turretYaw.add(yokeBrace);

    const txBox = markNamedPart(makeMesh('radar_transmitter_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.56 * S, 0.04 * S, 2, 2.5)), matArmor));
    txBox.position.set(0, 0.34 * S, -0.44 * S);
    turretYaw.add(txBox);

    const txFinGeo = makeRoundedBox(0.62 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`radar_tx_fin_${f + 1}`, txFinGeo, matDarkMetal);
        fin.position.set(0, 0.22 * S + f * 0.11 * S, -0.73 * S);
        turretYaw.add(fin);
    }
    txFinGeo.dispose();

    const dialPodGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.06 * S], [0, 0.06 * S]], 14);
    dialPodGeo.rotateZ(-Math.PI * 0.5);
    const dialPod = makeMesh('radar_azimuth_pod', dialPodGeo, matDarkMetal);
    dialPod.position.set(0.37 * S, 0.36 * S, -0.44 * S);
    turretYaw.add(dialPod);
    dialPodGeo.dispose();
    mountSurfaceDecal('radar_azimuth_dial_decal', dialPod, matAzimuthDial, [0.24 * S, 0.24 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    const iffPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.66 * S, -0.50 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const iffStemGeo = makeLatheProfile([[0, -0.14 * S], [0.055 * S, -0.14 * S], [0.045 * S, 0.06 * S], [0, 0.06 * S]], 10);
    iffPivot.add(makeMesh('radar_iff_stem', iffStemGeo, matChrome));
    iffStemGeo.dispose();
    const iffBar = markNamedPart(makeMesh('radar_iff_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.09 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matTrim));
    iffBar.position.set(0, 0.05 * S, 0);
    iffPivot.add(iffBar);
    const iffBeacon = makeMesh('radar_iff_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    iffBeacon.position.set(0, 0.13 * S, 0);
    iffPivot.add(iffBeacon);

    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionH, 0.08 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));
    const dishOffset = makeOffsetGroup(pitchPivot, 'dish_tilt_offset', { rot: [-L.dishTiltRad, 0, 0] });

    const dishPts = [[0, -0.09 * S], [L.rDish * 0.26, -0.09 * S], [L.rDish * 0.30, -0.02 * S]];
    const dishSteps = 8;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const rr = L.rDish * 0.28 + u * (L.rDish * 0.72);
        const yy = (u * u) * L.dishDepth - 0.02 * S;
        dishPts.push([rr, yy]);
    }
    dishPts.push([L.rDish + 0.04 * S, L.dishDepth + 0.02 * S]);
    dishPts.push([L.rDish + 0.02 * S, L.dishDepth + 0.09 * S]);
    dishPts.push([L.rDish - 0.05 * S, L.dishDepth + 0.09 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const rr = L.rDish * 0.24 + u * (L.rDish * 0.71);
        const yy = (u * u) * L.dishDepth + 0.04 * S;
        dishPts.push([rr, yy]);
    }
    dishPts.push([L.rDish * 0.22, 0.05 * S], [0, 0.05 * S]);

    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDishFace));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const rimTorusGeo = new THREE.TorusGeometry(L.rDish + 0.01 * S, 0.046 * S, 8, 24);
    const rimMesh = makeMesh('radar_dish_outer_rim', rimTorusGeo, matTrim);
    rimMesh.position.set(0, 0, L.dishDepth + 0.05 * S);
    dishOffset.add(rimMesh);
    rimTorusGeo.dispose();

    const rearCradle = markNamedPart(makeMesh('radar_dish_rear_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matDarkMetal));
    rearCradle.position.set(0, 0, -0.14 * S);
    dishOffset.add(rearCradle);

    const ribGeo = makeRoundedBox(0.08 * S, L.rDish * 0.84, 0.11 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`radar_dish_rib_${i + 1}`, ribGeo, matArmor);
        const midR = L.rDish * 0.46;
        rib.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, L.dishDepth * 0.24 - 0.06 * S);
        rib.rotation.z = ang + Math.PI * 0.5;
        dishOffset.add(rib);
    }
    ribGeo.dispose();

    const podGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pod = makeMesh(`radar_rim_pod_${i + 1}`, podGeo, matDarkMetal);
        pod.position.set(Math.cos(ang) * (L.rDish + 0.01 * S), Math.sin(ang) * (L.rDish + 0.01 * S), L.dishDepth + 0.05 * S);
        pod.rotation.z = ang;
        dishOffset.add(pod);
    }
    podGeo.dispose();

    const hubGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.14 * S, 0.14 * S], [0, 0.14 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    const dishHub = makeMesh('radar_dish_center_hub', hubGeo, matDarkMetal);
    dishHub.position.set(0, 0, 0.03 * S);
    dishOffset.add(dishHub);
    hubGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const anchorR = L.rDish * 0.66;
        const anchorZ = 0.44 * L.dishDepth + 0.02 * S;
        makeStrutBetween(
            `radar_feed_strut_${s + 1}`,
            [Math.cos(ang) * anchorR, Math.sin(ang) * anchorR, anchorZ],
            [Math.cos(ang) * 0.07 * S, Math.sin(ang) * 0.07 * S, L.focalZ],
            0.026 * S, matChrome, { parent: dishOffset, embed: 0.03 * S }
        );
    }

    const feedGeo = makeLatheProfile([
        [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.13 * S, -0.02 * S], [0.10 * S, 0.06 * S], [0.15 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feedhorn_emitter', feedGeo, matDarkMetal));
    feedHorn.position.set(0, 0, L.focalZ);
    dishOffset.add(feedHorn);
    feedGeo.dispose();

    const emitterCore = makeMesh('radar_emitter_core', new THREE.SphereGeometry(0.085 * S, 12, 10), matGlow, false);
    emitterCore.position.set(0, 0, L.focalZ + 0.12 * S);
    dishOffset.add(emitterCore);

    buildTelescopingPiston(
        'dish_elev_piston',
        turretYaw, [0, 0.24 * S, -0.18 * S],
        dishOffset, [0, -L.rDish * 0.24, -0.22 * S],
        [0.055 * S, 0.034 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.45 }
    );

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, 0.56 * S, -0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('port_a', animGroup, [-0.22 * S, L.shaftBotY + 0.34 * S, -(L.shaftD * 0.48 + 0.16 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_radar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaft, { name: 'col_radar_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(dishOffset, { name: 'col_radar_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
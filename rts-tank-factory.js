// Asset: rts_tank_factory | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi RTS Tank Factory with recessed assembly bay, sliding blast door, command tower, fuel silos, and toggleable gantry crane & radar.

export const meta = {
    id: 'rts_tank_factory',
    name: 'RTS Tank Factory',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'interactive_door'],
    sceneTags: ['rts', 'tank_factory', 'military', 'base', 'building', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'steel_cobalt', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasGantryAndRadar: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Tank Factory',
            values: { colorway: 'allied_olive', accentColor: '', bayWidth: 4.6, hasGantryAndRadar: true, doorOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Field Depot',
            values: { colorway: 'allied_olive', accentColor: '', bayWidth: 4.0, hasGantryAndRadar: false, doorOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Armor Foundry',
            values: { colorway: 'steel_cobalt', accentColor: '', bayWidth: 5.2, hasGantryAndRadar: true, doorOpen: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Assembly',
            values: { colorway: 'steel_cobalt', accentColor: '#00E5FF', bayWidth: 4.3, hasGantryAndRadar: true, doorOpen: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Open Hangar',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', bayWidth: 4.9, hasGantryAndRadar: false, doorOpen: 0.85, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_turret_bunker', 'rts_power_generator', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'steel_cobalt', 'desert_sand'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.0, 5.2, 4.6);
    const hasGantryAndRadar = options.hasGantryAndRadar !== undefined ? Boolean(options.hasGantryAndRadar) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasGantryAndRadar, doorOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        allied_olive: {
            armor: '#5C6F52',
            trim: '#3D464E',
            concrete: '#7F868F',
            hazard: '#E5A82B',
            faction: '#2F6FD6',
            glow: '#FF9E2C'
        },
        steel_cobalt: {
            armor: '#586B82',
            trim: '#363E4A',
            concrete: '#777F8A',
            hazard: '#F0B429',
            faction: '#C93B4B',
            glow: '#00E5FF'
        },
        desert_sand: {
            armor: '#C9AE82',
            trim: '#5A4A3A',
            concrete: '#8D857A',
            hazard: '#D97B29',
            faction: '#3B8C5A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bayWidth + 1.55) * S,
        plinthH: 0.26 * S,
        plinthD: 5.45 * S,
        hallW: bayWidth * S,
        hallH: 2.55 * S,
        hallD: 3.45 * S,
        hallZ: -0.32 * S,
        wallTaper: 0.92,
        bayOpenW: Math.min(bayWidth * 0.56, 2.65) * S,
        bayOpenH: 1.78 * S,
        bayFrameD: 0.62 * S,
        bayRecessD: 0.44 * S,
        doorMaxLift: 1.38 * S,
        towerW: 1.48 * S,
        towerH: 3.48 * S,
        towerD: 1.62 * S,
        rSilo: 0.40 * S,
        siloH: 1.88 * S,
        rStack: 0.19 * S,
        stackH: 1.48 * S,
        gantryH: 3.18 * S,
        gantryZ: 1.88 * S,
        hasGantryAndRadar,
        doorOpen
    });

    const matConcrete = makeMat('mat_tf_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matArmor = makeMat('mat_tf_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.56,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tf_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.28,
        microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_tf_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.42,
        metalness: 0.12
    });
    const matFaction = makeMat('mat_tf_faction', 'cloth_accent', {
        color: pal.faction,
        roughness: 0.48,
        metalness: 0.08
    });
    const matSteel = makeMat('mat_tf_steel', 'metal_hardware', {
        color: '#8E9AA8',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_tf_dark_iron', 'metal_hardware', {
        color: '#343B44',
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_tf_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matGlow = makeMat('mat_tf_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tf_armor) matByName.mat_tf_armor.color.set(p.armor);
        if (matByName.mat_tf_trim) matByName.mat_tf_trim.color.set(p.trim);
        if (matByName.mat_tf_concrete) matByName.mat_tf_concrete.color.set(p.concrete);
        if (matByName.mat_tf_hazard) matByName.mat_tf_hazard.color.set(p.hazard);
        if (matByName.mat_tf_faction) matByName.mat_tf_faction.color.set(p.faction);
        if (matByName.mat_tf_emissive) {
            matByName.mat_tf_emissive.color.set(g);
            setDayEmissive(matByName.mat_tf_emissive, g, 0.28);
            setNightEmissive(matByName.mat_tf_emissive, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth, Stepped Deck & Tank Roll-Out Ramp
    const plinth = markNamedPart(makeMesh(
        'factory_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronPad = makeMesh(
        'factory_rollout_pad',
        makeRoundedBox(L.bayOpenW + 0.42 * S, 0.05 * S, 1.55 * S, 0.02 * S, 2, 2.5),
        matTrim
    );
    apronPad.position.set(0, L.plinthH + 0.02 * S, L.plinthD * 0.5 - 0.86 * S);
    animGroup.add(apronPad);

    const rampLen = 0.72 * S;
    const rampGeo = makeBeveledExtrude(
        [[-0.08 * S, 0], [rampLen, 0], [0.06 * S, L.plinthH - 0.01 * S], [-0.08 * S, L.plinthH - 0.01 * S]],
        L.bayOpenW + 0.16 * S,
        0.02 * S,
        { axis: 'x', cornerRadius: 0.02 * S }
    );
    const rolloutRamp = markNamedPart(makeMesh('factory_rollout_ramp', rampGeo, matConcrete));
    rolloutRamp.position.set(0, 0, L.plinthD * 0.5 - 0.02 * S);
    animGroup.add(rolloutRamp);

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.085 * S, 0.10 * S],
        [0.085 * S, 0.42 * S], [0.065 * S, 0.48 * S], [0, 0.48 * S]
    ], 10));
    const bollardX = Math.min(L.bayOpenW * 0.5 + 0.34 * S, L.plinthW * 0.5 - 0.28 * S);
    for (const sgn of [-1, 1]) {
        const b = makeMesh(`guide_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        b.position.set(sgn * bollardX, L.plinthH - 0.015 * S, L.plinthD * 0.5 - 0.36 * S);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    // 2. Main Armored Hangar Hull & Structural Buttresses
    const wallBaseY = L.plinthH - 0.02 * S;
    const hangarHull = markNamedPart(makeMesh(
        'hangar_main_hull',
        makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.10 * S, 2, 2.45, L.wallTaper),
        matArmor
    ));
    hangarHull.position.set(0, wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hangarHull);

    const armorDado = makeMesh(
        'hangar_armor_dado',
        makeRoundedBox(L.hallW + 0.14 * S, 0.58 * S, L.hallD + 0.14 * S, 0.06 * S, 2, 2.5),
        matTrim
    );
    armorDado.position.set(0, wallBaseY + 0.29 * S, L.hallZ);
    animGroup.add(armorDado);

    const factionBand = makeMesh(
        'hangar_faction_stripe',
        makeRoundedBox(L.hallW * 0.96 + 0.06 * S, 0.22 * S, L.hallD * 0.96 + 0.06 * S, 0.03 * S, 2, 2.5),
        matFaction
    );
    factionBand.position.set(0, wallBaseY + L.hallH * 0.78, L.hallZ);
    animGroup.add(factionBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.hallH - 0.14 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`hangar_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            bt.position.set(sx * (L.hallW * 0.48), wallBaseY + (L.hallH - 0.14 * S) * 0.5, L.hallZ + sz * (L.hallD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // 3. Stepped Armored Roof, Clerestory Monitor, Cooling Vents & Top-Down Decal
    const roofBaseY = wallBaseY + L.hallH - 0.04 * S;
    const roofDeck = markNamedPart(makeMesh(
        'hangar_roof_deck',
        makeRoundedBox(L.hallW * 0.93, 0.24 * S, L.hallD * 0.93, 0.06 * S, 2, 2.45),
        matTrim
    ));
    roofDeck.position.set(0, roofBaseY + 0.12 * S, L.hallZ);
    animGroup.add(roofDeck);

    const roofMonitor = markNamedPart(makeMesh(
        'hangar_roof_monitor',
        makeRoundedBox(L.hallW * 0.62, 0.34 * S, L.hallD * 0.50, 0.06 * S, 2, 2.45, 0.90),
        matArmor
    ));
    roofMonitor.position.set(-0.22 * S, roofBaseY + 0.24 * S + 0.15 * S, L.hallZ - 0.10 * S);
    animGroup.add(roofMonitor);

    const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.5));
    for (let i = 0; i < 3; i++) {
        const vx = (-0.75 + i * 0.56) * S;
        const vent = makeMesh(`roof_cooling_vent_${i + 1}`, ventGeo, matSteel);
        vent.position.set(vx, roofBaseY + 0.24 * S + 0.10 * S, L.hallZ + L.hallD * 0.30);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const roofEmblemMat = makeCanvasDecal('mat_tf_roof_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.trim,
            primaryColor: pal.hazard,
            accentColor: pal.faction,
            transparentBg: false
        });
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(42, 42, w - 84, h - 84);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(118, 220, 276, 98);
        ctx2d.fillRect(178, 168, 156, 62);
        ctx2d.fillRect(256, 186, 154, 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARMOR WORKS', w * 0.5, 424, w - 96);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('factory_roof_emblem', roofMonitor, roofEmblemMat, [1.28 * S, 1.02 * S], {
        face: '+y',
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    // 4. Deep Recessed Tank Assembly Bay & Articulated Sliding Blast Door
    const hallFrontZ = L.hallZ + L.hallD * 0.5;
    const bayPortalZ = hallFrontZ + L.bayFrameD * 0.5 - 0.06 * S;
    const bayPortal = markNamedPart(makeMesh(
        'tank_bay_portal',
        makeRecessedPanel(L.bayOpenW + 0.42 * S, L.bayOpenH + 0.28 * S, L.bayFrameD, 0.21 * S, L.bayRecessD, 0.03 * S),
        matTrim
    ));
    bayPortal.position.set(0, wallBaseY + (L.bayOpenH + 0.28 * S) * 0.5, bayPortalZ);
    animGroup.add(bayPortal);

    const bayBackWallZ = bayPortalZ + L.bayFrameD * 0.5 - L.bayRecessD;
    const bayWorklight = makeMesh(
        'bay_interior_worklight',
        makeRoundedBox(L.bayOpenW * 0.72, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayWorklight.position.set(0, wallBaseY + L.bayOpenH - 0.06 * S, bayBackWallZ + 0.12 * S);
    animGroup.add(bayWorklight);

    const railGeo = makeRoundedBox(0.14 * S, 0.05 * S, 1.35 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bay_track_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * (L.bayOpenW * 0.30), L.plinthH + 0.055 * S, bayBackWallZ + 0.78 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const doorHeader = markNamedPart(makeMesh(
        'bay_door_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayOpenW + 0.56 * S, 0.46 * S, L.bayFrameD + 0.14 * S, 0.05 * S, 2, 2.45)),
        matArmor
    ));
    doorHeader.position.set(0, wallBaseY + L.bayOpenH + 0.38 * S, bayPortalZ + 0.02 * S);
    animGroup.add(doorHeader);

    const doorBeaconGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.065 * S, 0.16 * S], [0, 0.18 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const bcn = makeMesh(`bay_status_beacon_${sgn > 0 ? 'l' : 'r'}`, doorBeaconGeo, matGlow, false);
        bcn.position.set(sgn * (L.bayOpenW * 0.48), wallBaseY + L.bayOpenH + 0.60 * S, bayPortalZ + L.bayFrameD * 0.34);
        animGroup.add(bcn);
    }
    doorBeaconGeo.dispose();

    const blastDoorPivot = mountPivotAtLocal('blast_door_pivot', animGroup, [0, wallBaseY + 0.04 * S, bayPortalZ + L.bayFrameD * 0.24], {
        role: 'door_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.doorMaxLift] },
        defaultOpenRatio: doorOpen
    });
    const blastDoorOffset = makeOffsetGroup(blastDoorPivot, 'blast_door_offset', {
        rot: [0, 0, 0],
        pos: [0, doorOpen * L.doorMaxLift, 0]
    });

    const doorLeafH = L.bayOpenH - 0.04 * S;
    const blastDoorLeaf = markNamedPart(makeMesh(
        'blast_door_leaf',
        makeRoundedBox(L.bayOpenW - 0.04 * S, doorLeafH, 0.16 * S, 0.03 * S, 2, 2.5),
        matDarkIron
    ));
    blastDoorLeaf.position.set(0, doorLeafH * 0.5, 0);
    blastDoorOffset.add(blastDoorLeaf);

    const ribGeo = makeRoundedBox(L.bayOpenW - 0.14 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`blast_door_rib_${r + 1}`, ribGeo, matSteel);
        rib.position.set(0, (0.30 + r * 0.48) * S, 0.08 * S);
        blastDoorOffset.add(rib);
    }
    ribGeo.dispose();

    const doorDecalMat = makeCanvasDecal('mat_tf_door_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 78);
            ctx2d.lineTo(i + 34, h - 78);
            ctx2d.lineTo(i - 12, h);
            ctx2d.lineTo(i - 46, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 01', w * 0.5, 118, w - 64);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.15 });
    mountSurfaceDecal('blast_door_stencil', blastDoorLeaf, doorDecalMat, [L.bayOpenW * 0.72, 0.56 * S], {
        face: '+z',
        offsetUV: [0, 0.24 * S],
        surfaceOffset: 0.012 * S,
        parent: blastDoorOffset
    });

    // 5. Hero Asymmetry Left (+X): Armored Command Control Tower
    const towerX = L.hallW * 0.5 + L.towerW * 0.28;
    const towerZ = L.hallZ + 0.18 * S;
    const commandTower = markNamedPart(makeMesh(
        'command_control_tower',
        makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.08 * S, 2, 2.45, 0.90),
        matArmor
    ));
    commandTower.position.set(towerX, wallBaseY + L.towerH * 0.5, towerZ);
    animGroup.add(commandTower);

    const towerCap = makeMesh(
        'command_tower_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.98, 0.20 * S, L.towerD * 0.98, 0.04 * S, 2, 2.5)),
        matTrim
    );
    towerCap.position.set(towerX, wallBaseY + L.towerH + 0.06 * S, towerZ);
    animGroup.add(towerCap);

    const towerWinY = wallBaseY + L.towerH - 0.62 * S;
    const towerWinZ = towerZ + L.towerD * 0.46 + 0.06 * S;
    const towerWinFrame = markNamedPart(makeMesh(
        'command_window_frame',
        makeRecessedPanel(1.06 * S, 0.58 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S),
        matTrim
    ));
    towerWinFrame.position.set(towerX, towerWinY, towerWinZ);
    animGroup.add(towerWinFrame);

    const towerConsoleGlow = makeMesh(
        'command_console_glow',
        makeRoundedBox(0.84 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    towerConsoleGlow.position.set(towerX, towerWinY, towerWinZ - 0.02 * S);
    animGroup.add(towerConsoleGlow);

    const towerGlass = makeMesh(
        'command_window_glass',
        makeRoundedBox(0.88 * S, 0.40 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    towerGlass.position.set(towerX, towerWinY, towerWinZ + 0.04 * S);
    animGroup.add(towerGlass);

    const towerVisor = makeMesh(
        'command_window_visor',
        makeRoundedBox(1.16 * S, 0.09 * S, 0.32 * S, 0.02 * S, 2, 2.5),
        matHazard
    );
    towerVisor.position.set(towerX, towerWinY + 0.34 * S, towerWinZ + 0.08 * S);
    towerVisor.rotation.x = 0.22;
    animGroup.add(towerVisor);

    // 6. Hero Asymmetry Right (-X): Twin Armored Fuel Silos & Feed Pipes
    const siloX = -(L.hallW * 0.5 + L.rSilo * 0.88);
    const siloCradle = makeMesh(
        'fuel_silo_cradle',
        makeRoundedBox(L.rSilo * 2.25, 0.24 * S, 2.08 * S, 0.04 * S, 2, 2.5),
        matTrim
    );
    siloCradle.position.set(siloX, wallBaseY + 0.12 * S, L.hallZ);
    animGroup.add(siloCradle);

    const siloGeo = makeLatheProfile([
        [0, 0],
        [L.rSilo * 0.92, 0],
        [L.rSilo, 0.10 * S],
        [L.rSilo, L.siloH - 0.26 * S],
        [L.rSilo * 0.88, L.siloH - 0.10 * S],
        [L.rSilo * 0.45, L.siloH],
        [0, L.siloH]
    ], 16);
    const siloBandGeo = makeLatheProfile([
        [0, 0], [L.rSilo + 0.03 * S, 0], [L.rSilo + 0.03 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    for (const [idx, dz] of [-0.54 * S, 0.54 * S].entries()) {
        const sz = L.hallZ + dz;
        const silo = markNamedPart(makeMesh(`fuel_silo_${idx + 1}`, siloGeo, matSteel));
        silo.position.set(siloX, wallBaseY + 0.20 * S, sz);
        const band = makeMesh(`fuel_silo_band_${idx + 1}`, siloBandGeo, matHazard);
        band.position.set(siloX, wallBaseY + 0.20 * S + L.siloH * 0.54, sz);
        animGroup.add(silo, band);
        makeStrutBetween(
            `silo_feed_pipe_${idx + 1}`,
            [siloX + L.rSilo * 0.4, wallBaseY + 0.20 * S + L.siloH * 0.84, sz],
            [-(L.hallW * 0.44), wallBaseY + 0.20 * S + L.siloH * 0.84, sz],
            0.075 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.04 * S }
        );
    }
    siloGeo.dispose();
    siloBandGeo.dispose();

    // 7. Back-3/4 Polish (-Z): Rear Supply Intake, Radiator Grilles & Service Ladder
    const rearWallZ = L.hallZ - L.hallD * 0.5;
    const rearIntake = markNamedPart(makeMesh(
        'rear_supply_shutter',
        makeRecessedPanel(1.52 * S, 1.32 * S, 0.26 * S, 0.14 * S, 0.16 * S, 0.025 * S, { face: '-z' }),
        matTrim
    ));
    rearIntake.position.set(-0.35 * S, wallBaseY + 0.72 * S, rearWallZ - 0.06 * S);
    animGroup.add(rearIntake);

    const radGeo = makeRecessedPanel(0.76 * S, 0.92 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S, { face: '-z' });
    for (const [ri, rx] of [-1.42 * S, 0.82 * S].entries()) {
        const rad = makeMesh(`rear_radiator_${ri + 1}`, radGeo, matDarkIron);
        rad.position.set(rx, wallBaseY + 1.48 * S, rearWallZ - 0.04 * S);
        animGroup.add(rad);
    }
    radGeo.dispose();

    const ladderX = towerX + L.towerW * 0.48;
    const ladderZ = towerZ - 0.22 * S;
    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `tower_ladder_rail_${dz > 0 ? 'f' : 'b'}`,
            [ladderX, wallBaseY + 0.06 * S, ladderZ + dz],
            [ladderX, wallBaseY + L.towerH - 0.12 * S, ladderZ + dz],
            0.028 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let k = 0; k < 7; k++) {
        const ry = wallBaseY + (0.42 + k * 0.42) * S;
        makeStrutBetween(
            `tower_ladder_rung_${k + 1}`,
            [ladderX, ry, ladderZ - 0.18 * S],
            [ladderX, ry, ladderZ + 0.18 * S],
            0.020 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // 8. Toggleable Structure: Front Overhead Gantry Crane, Rooftop Radar & Smokestacks
    if (hasGantryAndRadar) {
        const gantrySpanX = Math.min(L.bayOpenW * 0.5 + 0.48 * S, L.plinthW * 0.5 - 0.24 * S);
        const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.gantryH, 0.26 * S, 0.04 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const gx = sgn * gantrySpanX;
            const leg = markNamedPart(makeMesh(`gantry_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matHazard));
            leg.position.set(gx, wallBaseY + L.gantryH * 0.5, L.gantryZ);
            animGroup.add(leg);
            makeStrutBetween(
                `gantry_tie_beam_${sgn > 0 ? 'l' : 'r'}`,
                [gx, wallBaseY + L.gantryH - 0.26 * S, L.gantryZ],
                [gx, wallBaseY + L.hallH - 0.24 * S, hallFrontZ - 0.06 * S],
                0.08 * S,
                matTrim,
                { parent: animGroup, embed: 0.05 * S }
            );
        }
        legGeo.dispose();

        const gantryBridge = markNamedPart(makeMesh(
            'gantry_bridge_girder',
            bakeConvexEdgeHighlight(makeRoundedBox(gantrySpanX * 2 + 0.52 * S, 0.34 * S, 0.38 * S, 0.05 * S, 2, 2.45)),
            matHazard
        ));
        gantryBridge.position.set(0, wallBaseY + L.gantryH + 0.08 * S, L.gantryZ);
        animGroup.add(gantryBridge);

        const trolleyX = 0.26 * S;
        const trolley = markNamedPart(makeMesh(
            'gantry_hoist_trolley',
            makeRoundedBox(0.58 * S, 0.26 * S, 0.46 * S, 0.04 * S, 2, 2.5),
            matDarkIron
        ));
        trolley.position.set(trolleyX, wallBaseY + L.gantryH - 0.14 * S, L.gantryZ);
        animGroup.add(trolley);

        const hookBlockY = wallBaseY + L.gantryH - 0.88 * S;
        const hookBlock = makeMesh(
            'gantry_hook_block',
            makeRoundedBox(0.28 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5),
            matHazard
        );
        hookBlock.position.set(trolleyX, hookBlockY, L.gantryZ);
        animGroup.add(hookBlock);
        for (const dx of [-0.08 * S, 0.08 * S]) {
            makeStrutBetween(
                `gantry_cable_${dx > 0 ? 'l' : 'r'}`,
                [trolleyX + dx, wallBaseY + L.gantryH - 0.22 * S, L.gantryZ],
                [trolleyX + dx, hookBlockY + 0.08 * S, L.gantryZ],
                0.016 * S,
                matSteel,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Rotating Tactical Radar Dish on Command Tower
        const radarBaseY = wallBaseY + L.towerH + 0.14 * S;
        const radarPedestal = makeMesh(
            'radar_pedestal',
            makeLatheProfile([
                [0, 0], [0.28 * S, 0], [0.22 * S, 0.28 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
            ], 12),
            matTrim
        );
        radarPedestal.position.set(towerX, radarBaseY, towerZ);
        animGroup.add(radarPedestal);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [towerX, radarBaseY + 0.32 * S, towerZ], {
            role: 'radar_spin',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarYoke = makeMesh('radar_yoke', makeRoundedBox(0.20 * S, 0.34 * S, 0.20 * S, 0.03 * S, 2, 2.5), matDarkIron);
        radarYoke.position.set(0, 0.17 * S, 0);
        radarPivot.add(radarYoke);

        const radarDish = markNamedPart(makeMesh(
            'radar_dish',
            makeCurvedPatch(0.96 * S, 0.56 * S, 0.06 * S, 0.65, 0.35, { segX: 10, segY: 8, oval: 0.85 }),
            matSteel
        ));
        radarDish.position.set(0, 0.42 * S, 0.04 * S);
        radarDish.rotation.x = -0.26;
        radarPivot.add(radarDish);

        makeStrutBetween('radar_feed_arm', [0, 0.42 * S, 0.06 * S], [0, 0.52 * S, 0.40 * S], 0.026 * S, matDarkIron, {
            parent: radarPivot,
            embed: 0.02 * S
        });
        const radarTip = makeMesh(
            'radar_beacon_tip',
            makeLatheProfile([[0, 0], [0.065 * S, 0.04 * S], [0.05 * S, 0.14 * S], [0, 0.16 * S]], 10),
            matGlow,
            false
        );
        radarTip.position.set(0, 0.48 * S, 0.40 * S);
        radarPivot.add(radarTip);

        // Twin Industrial Smokestacks on Rear-Right Roof
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.24, 0],
            [L.rStack * 1.10, 0.24 * S],
            [L.rStack * 0.86, L.stackH - 0.16 * S],
            [L.rStack * 1.04, L.stackH - 0.12 * S],
            [L.rStack * 1.04, L.stackH],
            [0, L.stackH]
        ], 14);
        for (const [si, sx] of [-(L.hallW * 0.28), -(L.hallW * 0.12)].entries()) {
            const stack = markNamedPart(makeMesh(`factory_smokestack_${si + 1}`, stackGeo, matDarkIron));
            stack.position.set(sx, roofBaseY + 0.18 * S, L.hallZ - L.hallD * 0.28);
            animGroup.add(stack);
        }
        stackGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.20 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [-0.22 * S, roofBaseY + 0.58 * S, L.hallZ - 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [-(L.hallW * 0.20), roofBaseY + (hasGantryAndRadar ? L.stackH + 0.20 * S : 0.48 * S), L.hallZ - L.hallD * 0.28], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hangarHull, roofDeck, roofMonitor, bayPortal], { name: 'col_factory_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([commandTower, towerCap], { name: 'col_command_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
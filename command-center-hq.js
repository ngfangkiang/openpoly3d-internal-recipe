// Asset: command_center_hq | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS Command Center Headquarters with tapered armored bunker, elevated ops bridge,
// asymmetric rotating radar tower, cantilevered VTOL helipad, rear reactor bay, and glowing tactical holo-core.

export const meta = {
    id: 'command_center_hq',
    name: 'Command Center Headquarters',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotating_radar'],
    sceneTags: ['building', 'hq', 'command_center', 'rts', 'base', 'bunker', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_vanguard', 'arctic_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.9, min: 4.2, max: 5.6, step: 0.35 },
        commandTier: { type: 'select', group: 'structure', default: 'citadel', options: ['outpost', 'citadel'] },
        hasRadarAndPad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Slate Citadel',
            values: { colorway: 'tactical_slate', accentColor: '', footprintWidth: 4.9, commandTier: 'citadel', hasRadarAndPad: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Field Outpost',
            values: { colorway: 'desert_vanguard', accentColor: '', footprintWidth: 4.2, commandTier: 'outpost', hasRadarAndPad: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Command Bastion',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', footprintWidth: 5.6, commandTier: 'citadel', hasRadarAndPad: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Ops HQ',
            values: { colorway: 'arctic_command', accentColor: '#00E5FF', footprintWidth: 5.25, commandTier: 'citadel', hasRadarAndPad: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Forward Recon Relay',
            values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.55, commandTier: 'outpost', hasRadarAndPad: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks_module', 'rts_resource_refinery', 'rts_defense_turret', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup, placeOnPlinth,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_vanguard', 'arctic_command'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.9);
    const commandTier = pick(options.commandTier, ['outpost', 'citadel'], 'citadel');
    const hasRadarAndPad = options.hasRadarAndPad !== undefined ? Boolean(options.hasRadarAndPad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, commandTier, hasRadarAndPad, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { armor: '#5D6B7A', trim: '#3B4552', concrete: '#78808A', steel: '#B6C2CE', hazard: '#D99B26', glass: '#7FC8E8', glow: '#00E5FF' },
        desert_vanguard: { armor: '#C2A87E', trim: '#6B563E', concrete: '#8E8577', steel: '#A8B0B8', hazard: '#D67B28', glass: '#89D2DC', glow: '#FF9E2C' },
        arctic_command: { armor: '#DCE6F0', trim: '#46586B', concrete: '#8A96A3', steel: '#C2CED9', hazard: '#2F6FD6', glass: '#9CE0FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isCitadel = commandTier === 'citadel';

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthD: 5.15 * S,
        plinthBaseH: 0.22 * S,
        plinthDeckH: 0.14 * S,
        plinthTotalH: 0.34 * S,
        wallW: footprintWidth * S,
        wallH: 2.35 * S,
        wallD: 3.75 * S,
        wallTaper: 0.92,
        opsW: (footprintWidth * 0.68) * S,
        opsH: (isCitadel ? 1.38 : 0.62) * S,
        opsD: 2.48 * S,
        towerW: 1.05 * S,
        towerH: (isCitadel ? 3.95 : 3.25) * S,
        towerD: 1.05 * S,
        padW: 1.65 * S,
        padD: 1.65 * S,
        padH: 0.16 * S,
        rDish: 0.66 * S,
        rCore: 0.24 * S,
        rStack: 0.16 * S,
        rBollard: 0.085 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matConcrete = makeMat('mat_hq_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_hq_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hq_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.24, microKind: 'metal'
    });
    const matSteel = makeMat('mat_hq_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHazard = makeMat('mat_hq_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.50, metalness: 0.08
    });
    const matGlass = makeMat('mat_hq_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_hq_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hq_concrete) matByName.mat_hq_concrete.color.set(p.concrete);
        if (matByName.mat_hq_armor) matByName.mat_hq_armor.color.set(p.armor);
        if (matByName.mat_hq_trim) matByName.mat_hq_trim.color.set(p.trim);
        if (matByName.mat_hq_steel) matByName.mat_hq_steel.color.set(p.steel);
        if (matByName.mat_hq_hazard) matByName.mat_hq_hazard.color.set(p.hazard);
        if (matByName.mat_hq_glass) matByName.mat_hq_glass.color.set(p.glass);
        if (matByName.mat_hq_glow) {
            matByName.mat_hq_glow.color.set(g);
            setDayEmissive(matByName.mat_hq_glow, g, 0.28);
            setNightEmissive(matByName.mat_hq_glow, g, 1.55);
        }
    });

    // 1. Stepped Armored Foundation Plinth & Front Entry Ramp
    const plinthBase = markNamedPart(makeMesh(
        'hq_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.08 * S, 2, L.smooth, 0.97),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'hq_plinth_deck',
        makeRoundedBox(L.plinthW - 0.30 * S, L.plinthDeckH, L.plinthD - 0.30 * S, 0.06 * S, 2, L.smooth),
        matTrim
    ));
    plinthDeck.position.set(0, L.plinthBaseH + L.plinthDeckH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthDeck);

    const rampMesh = makeMesh(
        'hq_entry_ramp',
        makeRoundedBox(1.75 * S, 0.24 * S, 0.72 * S, 0.04 * S, 2, L.smooth, 0.92),
        matConcrete
    );
    rampMesh.position.set(0, L.plinthTotalH * 0.42, L.wallD * 0.5 + 0.46 * S);
    rampMesh.rotation.x = 0.24;
    animGroup.add(rampMesh);

    const hazardStripGeo = makeRoundedBox(1.52 * S, 0.045 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const hazardStrip = makeMesh('hq_entry_hazard_strip', hazardStripGeo, matHazard);
    hazardStrip.position.set(0, L.plinthTotalH + 0.01 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(hazardStrip);
    hazardStripGeo.dispose();

    // 2. Main Tapered Armored Bunker Hull & Lower Armor Dado
    const wallBaseY = L.plinthTotalH - 0.03 * S;
    const mainHull = markNamedPart(makeMesh(
        'hq_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.12 * S, 2, L.smooth, L.wallTaper)),
        matArmor
    ));
    mainHull.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainHull);

    const lowerDado = makeMesh(
        'hq_lower_armor_dado',
        makeRoundedBox(L.wallW + 0.16 * S, 0.60 * S, L.wallD + 0.16 * S, 0.08 * S, 2, L.smooth, 0.96),
        matTrim
    );
    lowerDado.position.set(0, wallBaseY + 0.30 * S, 0);
    animGroup.add(lowerDado);

    const upperParapet = makeMesh(
        'hq_upper_parapet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.95, 0.24 * S, L.wallD * 0.95, 0.06 * S, 2, L.smooth)),
        matTrim
    );
    const mainRoofY = wallBaseY + L.wallH - 0.04 * S;
    upperParapet.position.set(0, mainRoofY + 0.10 * S, 0);
    animGroup.add(upperParapet);

    // Four chunky corner armor buttresses
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, L.wallH + 0.08 * S, 0.52 * S, 0.07 * S, 2, L.smooth, 0.84));
    const boltGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.06 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const buttress = makeMesh(`hq_buttress_${tag}`, buttressGeo, matTrim);
            buttress.position.set(sx * (L.wallW * 0.46), wallBaseY + L.wallH * 0.48, sz * (L.wallD * 0.46));
            animGroup.add(buttress);

            const capBolt = makeMesh(`hq_buttress_bolt_${tag}`, boltGeo, matSteel);
            capBolt.position.set(sx * (L.wallW * 0.45), mainRoofY + 0.12 * S, sz * (L.wallD * 0.45));
            animGroup.add(capBolt);
        }
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // 3. Front Armored Entrance Vestibule (deep recess proud of tapered wall)
    const vestW = 1.62 * S, vestH = 1.68 * S, vestD = 0.38 * S;
    const vestibule = markNamedPart(makeMesh(
        'hq_front_vestibule',
        makeRecessedPanel(vestW, vestH, vestD, 0.16 * S, 0.22 * S, 0.03 * S),
        matTrim
    ));
    vestibule.position.set(0, wallBaseY + vestH * 0.5 + 0.02 * S, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(vestibule);

    const blastDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 1.32 * S, 0.10 * S, 0.03 * S, 2, 2.5));
    const blastDoor = markNamedPart(makeMesh('hq_blast_door', blastDoorGeo, matSteel));
    blastDoor.position.set(0, wallBaseY + 0.80 * S, L.wallD * 0.5 + 0.16 * S);
    animGroup.add(blastDoor);
    blastDoorGeo.dispose();

    const doorSeam = makeMesh('hq_blast_door_seam', makeRoundedBox(0.05 * S, 1.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matTrim);
    doorSeam.position.set(0, wallBaseY + 0.80 * S, L.wallD * 0.5 + 0.21 * S);
    animGroup.add(doorSeam);

    const entryCanopy = makeMesh(
        'hq_entry_canopy',
        makeRoundedBox(2.05 * S, 0.16 * S, 0.84 * S, 0.04 * S, 2, L.smooth),
        matArmor
    );
    entryCanopy.position.set(0, wallBaseY + vestH + 0.14 * S, L.wallD * 0.5 + 0.36 * S);
    entryCanopy.rotation.x = 0.12;
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `hq_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.84 * S, wallBaseY + vestH - 0.36 * S, L.wallD * 0.5 + 0.06 * S],
            [sx * 0.84 * S, wallBaseY + vestH + 0.10 * S, L.wallD * 0.5 + 0.68 * S],
            0.05 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 512px Faction Command Emblem Decal on Vestibule Lintel
    const hqEmblemMat = makeCanvasDecal('mat_hq_emblem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex });
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('hq_lintel_emblem', entryCanopy, hqEmblemMat, [0.56 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Side Armored Intake Louvers on Main Hull
    const sideBayGeo = makeRecessedPanel(0.24 * S, 0.86 * S, 1.48 * S, 0.10 * S, 0.14 * S, 0.025 * S, { upAxis: '+x' });
    const sideBayNegGeo = makeRecessedPanel(0.24 * S, 0.86 * S, 1.48 * S, 0.10 * S, 0.14 * S, 0.025 * S, { upAxis: '-x' });
    const sideBayL = makeMesh('hq_side_intake_l', sideBayGeo, matTrim);
    sideBayL.position.set(L.wallW * 0.48 + 0.04 * S, wallBaseY + 1.38 * S, -0.10 * S);
    const sideBayR = makeMesh('hq_side_intake_r', sideBayNegGeo, matTrim);
    sideBayR.position.set(-(L.wallW * 0.48 + 0.04 * S), wallBaseY + 1.38 * S, -0.10 * S);
    animGroup.add(sideBayL, sideBayR);
    sideBayGeo.dispose();
    sideBayNegGeo.dispose();

    // 4. Elevated Command Bridge / Ops Tier (scales with commandTier)
    const opsBaseY = mainRoofY + 0.16 * S;
    const opsTier = markNamedPart(makeMesh(
        'hq_ops_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.opsW, L.opsH, L.opsD, 0.10 * S, 2, L.smooth, 0.90)),
        matArmor
    ));
    opsTier.position.set(0, opsBaseY + L.opsH * 0.5, -0.12 * S);
    animGroup.add(opsTier);

    const opsRoofY = opsBaseY + L.opsH - 0.03 * S;
    const opsCap = makeMesh(
        'hq_ops_roof_cap',
        makeRoundedBox(L.opsW * 0.94, 0.18 * S, L.opsD * 0.94, 0.05 * S, 2, L.smooth),
        matTrim
    );
    opsCap.position.set(0, opsRoofY + 0.08 * S, -0.12 * S);
    animGroup.add(opsCap);

    // Panoramic Command Bridge Viewport & Interior Tactical Glow
    const vpH = (isCitadel ? 0.56 : 0.34) * S;
    const vpY = opsBaseY + L.opsH * 0.56;
    const vpZ = -0.12 * S + L.opsD * 0.48 + 0.06 * S;
    const vpFrame = markNamedPart(makeMesh(
        'hq_bridge_viewport_frame',
        makeRecessedPanel(L.opsW * 0.78, vpH, 0.24 * S, 0.08 * S, 0.14 * S, 0.02 * S),
        matTrim
    ));
    vpFrame.position.set(0, vpY, vpZ);
    animGroup.add(vpFrame);

    const vpGlow = makeMesh(
        'hq_bridge_interior_glow',
        makeRoundedBox(L.opsW * 0.66, vpH - 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.5),
        matGlow, false
    );
    vpGlow.position.set(0, vpY, vpZ + 0.02 * S);
    animGroup.add(vpGlow);

    const vpGlass = makeMesh(
        'hq_bridge_glass',
        makeRoundedBox(L.opsW * 0.68, vpH - 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlass, false
    );
    vpGlass.position.set(0, vpY, vpZ + 0.09 * S);
    animGroup.add(vpGlass);

    if (isCitadel) {
        // Citadel Extra Armored Brow Visor & Twin Roof HVAC Vents
        const browVisor = makeMesh(
            'hq_bridge_brow_visor',
            makeRoundedBox(L.opsW * 0.86, 0.12 * S, 0.42 * S, 0.03 * S, 2, L.smooth),
            matSteel
        );
        browVisor.position.set(0, opsRoofY + 0.02 * S, vpZ + 0.10 * S);
        browVisor.rotation.x = 0.16;
        animGroup.add(browVisor);

        const hvacGeo = makeRecessedPanel(0.62 * S, 0.20 * S, 0.56 * S, 0.07 * S, 0.10 * S, 0.02 * S, { upAxis: '+y' });
        for (const sx of [-1, 1]) {
            const hvac = makeMesh(`hq_roof_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matTrim);
            hvac.position.set(sx * (L.opsW * 0.30), opsRoofY + 0.24 * S, -0.58 * S);
            animGroup.add(hvac);
        }
        hvacGeo.dispose();
    }

    // 5. Central Tactical Holo-Beacon Core (`core_pivot`)
    const coreBaseY = opsRoofY + 0.16 * S;
    const beaconRing = makeMesh(
        'hq_beacon_pedestal',
        makeLatheProfile([
            [0, 0], [0.44 * S, 0], [0.44 * S, 0.10 * S], [0.34 * S, 0.22 * S], [0.22 * S, 0.26 * S], [0, 0.26 * S]
        ], 12),
        matSteel
    );
    beaconRing.position.set(0, coreBaseY, 0.12 * S);
    animGroup.add(beaconRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreBaseY + 0.44 * S, 0.12 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.75 }
    }));
    const coreCrystal = makeMesh(
        'hq_holo_core_crystal',
        makeLatheProfile([
            [0, -L.rCore * 1.15], [L.rCore * 0.78, -L.rCore * 0.2], [L.rCore * 0.92, L.rCore * 0.18], [0, L.rCore * 1.25]
        ], 6),
        matGlow, false
    );
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    // 6. Back-3/4 Detail: Twin Rear Reactor Pods, Exhaust Stacks & Service Bulkhead
    const rearZ = -L.wallD * 0.5;
    const rearBulkhead = makeMesh(
        'hq_rear_service_bulkhead',
        makeRecessedPanel(1.38 * S, 1.32 * S, 0.30 * S, 0.12 * S, 0.16 * S, 0.025 * S, { upAxis: '-z' }),
        matTrim
    );
    rearBulkhead.position.set(0, wallBaseY + 0.92 * S, rearZ - 0.08 * S);
    animGroup.add(rearBulkhead);

    const reactorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.26 * S, 0.72 * S, 0.08 * S, 2, L.smooth));
    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.25, 0], [L.rStack * 1.15, 0.25 * S], [L.rStack, 1.12 * S], [L.rStack * 1.22, 1.20 * S], [0, 1.20 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const rx = sx * (L.wallW * 0.32);
        const tag = sx > 0 ? 'l' : 'r';
        const reactor = markNamedPart(makeMesh(`hq_reactor_pod_${tag}`, reactorGeo, matArmor));
        reactor.position.set(rx, wallBaseY + 0.64 * S, rearZ - 0.28 * S);
        animGroup.add(reactor);

        const stack = makeMesh(`hq_exhaust_stack_${tag}`, stackGeo, matSteel);
        stack.position.set(rx, wallBaseY + 1.22 * S, rearZ - 0.34 * S);
        animGroup.add(stack);

        const ventGlow = makeMesh(`hq_reactor_glow_${tag}`, makeRoundedBox(0.52 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        ventGlow.position.set(rx, wallBaseY + 0.76 * S, rearZ - 0.64 * S);
        animGroup.add(ventGlow);

        makeStrutBetween(
            `hq_reactor_conduit_${tag}`,
            [rx, wallBaseY + 1.05 * S, rearZ - 0.12 * S],
            [rx * 0.62, mainRoofY + 0.10 * S, rearZ + 0.36 * S],
            0.055 * S, matSteel, { parent: animGroup, embed: 0.05 * S }
        );
    }
    reactorGeo.dispose();
    stackGeo.dispose();

    // 7. Hero Asymmetric Extensions: Left Comms Radar Tower & Right VTOL Helipad Wing
    let padCenterWorld = null;
    if (hasRadarAndPad) {
        // Left (+X): Asymmetric Comms Tower & 360-degree Rotating Radar Dish
        const towerX = L.wallW * 0.44 + 0.22 * S;
        const towerZ = -0.35 * S;
        const commsTower = markNamedPart(makeMesh(
            'hq_comms_tower',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.09 * S, 2, L.smooth, 0.82)),
            matTrim
        ));
        commsTower.position.set(towerX, wallBaseY + L.towerH * 0.5, towerZ);
        animGroup.add(commsTower);

        const towerCapY = wallBaseY + L.towerH - 0.02 * S;
        const towerCollar = makeMesh(
            'hq_comms_collar',
            makeRoundedBox(L.towerW * 0.94, 0.18 * S, L.towerD * 0.94, 0.04 * S, 2, L.smooth),
            matSteel
        );
        towerCollar.position.set(towerX, towerCapY + 0.08 * S, towerZ);
        animGroup.add(towerCollar);

        const radarYawPivot = markNamedPart(mountPivotAtLocal('radar_yaw_pivot', animGroup, [towerX, towerCapY + 0.24 * S, towerZ], {
            role: 'radar_sweep',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));

        const radarYoke = makeMesh('hq_radar_yoke', makeRoundedBox(0.28 * S, 0.42 * S, 0.32 * S, 0.04 * S, 2, 2.5), matSteel);
        radarYoke.position.set(0, 0.18 * S, 0);
        radarYawPivot.add(radarYoke);

        const dishOffset = makeOffsetGroup(radarYawPivot, 'radar_dish_offset', { rot: [-0.42, 0, 0], pos: [0, 0.42 * S, 0.08 * S] });
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.35, 0.02 * S], [L.rDish * 0.72, 0.10 * S], [L.rDish, 0.24 * S],
            [L.rDish * 0.94, 0.28 * S], [L.rDish * 0.58, 0.15 * S], [0, 0.08 * S]
        ], 14);
        dishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('hq_radar_dish', dishGeo, matArmor));
        dishOffset.add(radarDish);

        const feedHorn = makeMesh('hq_radar_feed_horn', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.04 * S, 0.34 * S], [0.08 * S, 0.40 * S], [0, 0.42 * S]], 8), matSteel);
        feedHorn.rotation.x = Math.PI * 0.5;
        feedHorn.position.set(0, 0, 0.06 * S);
        dishOffset.add(feedHorn);

        const radarTipGlow = makeMesh('hq_radar_tip_beacon', new THREE.SphereGeometry(0.065 * S, 8, 6), matGlow, false);
        radarTipGlow.position.set(0, 0, 0.48 * S);
        dishOffset.add(radarTipGlow);

        // Right (-X): Cantilevered Drone / VTOL Helipad Wing
        const padX = -(L.wallW * 0.5 + L.padW * 0.38);
        const padY = wallBaseY + 1.18 * S;
        const padZ = 0.22 * S;
        padCenterWorld = [padX, padY + L.padH * 0.5, padZ];

        const helipadDeck = markNamedPart(makeMesh(
            'hq_helipad_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.06 * S, 2, L.smooth)),
            matTrim
        ));
        helipadDeck.position.set(padX, padY, padZ);
        animGroup.add(helipadDeck);

        for (const dz of [-0.52 * S, 0.52 * S]) {
            makeStrutBetween(
                `hq_helipad_strut_${dz > 0 ? 'f' : 'b'}`,
                [-(L.wallW * 0.44), wallBaseY + 0.32 * S, padZ + dz],
                [padX - 0.32 * S, padY - 0.04 * S, padZ + dz],
                0.07 * S, matSteel, { parent: animGroup, embed: 0.06 * S }
            );
        }

        const helipadMat = makeCanvasDecal('mat_hq_helipad_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hazard;
            ctx2d.lineWidth = 28;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 230px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.60);
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.58, metalness: 0.08 });
        mountSurfaceDecal('hq_helipad_mark', helipadDeck, helipadMat, [L.padW * 0.80, L.padD * 0.80], {
            face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const padLightGeo = new THREE.CylinderGeometry(0.055 * S, 0.07 * S, 0.08 * S, 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pl = makeMesh(`hq_pad_light_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padLightGeo, matGlow, false);
                pl.position.set(padX + sx * (L.padW * 0.41), padY + L.padH * 0.5 + 0.03 * S, padZ + sz * (L.padD * 0.41));
                animGroup.add(pl);
            }
        }
        padLightGeo.dispose();
    }

    // 8. Plinth-Clamped Perimeter Sensor Bollards (Zero Plinth Overhang)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.3, 0], [L.rBollard * 1.1, 0.10 * S], [L.rBollard, 0.48 * S], [0, 0.52 * S]
    ], 8);
    const bollardCapGeo = new THREE.SphereGeometry(L.rBollard * 0.72, 8, 6);
    for (const [bi, xr, zr] of [[1, 0.78, 0.84], [2, -0.78, 0.84], [3, 0.82, -0.82], [4, -0.82, -0.82]]) {
        const postGrp = new THREE.Group();
        postGrp.name = `hq_bollard_grp_${bi}`;
        const body = makeMesh(`hq_bollard_${bi}`, bollardGeo, matTrim);
        const cap = makeMesh(`hq_bollard_glow_${bi}`, bollardCapGeo, matGlow, false);
        cap.position.set(0, 0.52 * S, 0);
        postGrp.add(body, cap);
        animGroup.add(postGrp);
        placeOnPlinth(postGrp, plinthDeck, { xRatio: xr, zRatio: zr, margin: 0.16 * S, embed: 0.02 * S });
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTotalH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, coreBaseY + 0.72 * S, 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (padCenterWorld) {
        addSocket('mount_point_1', animGroup, padCenterWorld, [0, 0, 0], {
            accepts: ['prop_small', 'vfx_status']
        });
    }

    addAutoCollider([plinthBase, mainHull, opsTier], {
        name: 'col_hq_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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
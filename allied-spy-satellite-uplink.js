// Asset: allied_spy_satellite_uplink | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Allied Spy Satellite Uplink — Armored RTS comms bunker with 360-degree articulated parabolic radar dish.

export const meta = {
    id: 'allied_spy_satellite_uplink',
    name: 'Allied Spy Satellite Uplink',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_radar', 'night_beacons', 'equippable_sockets', 'rts_structure'],
    sceneTags: ['rts', 'allied', 'satellite', 'radar', 'uplink', 'military', 'building', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_blue', options: ['allied_blue', 'arctic_recon', 'olive_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.30, min: 1.05, max: 1.55, step: 0.05 },
        dishElevationDeg: { type: 'number', group: 'structure', default: 32, min: 15, max: 55, step: 5 },
        hasTelemetryWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Blue Uplink', values: { colorway: 'allied_blue', accentColor: '', dishRadius: 1.30, dishElevationDeg: 32, hasTelemetryWing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Relay Outpost', values: { colorway: 'allied_blue', accentColor: '', dishRadius: 1.05, dishElevationDeg: 20, hasTelemetryWing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Array', values: { colorway: 'arctic_recon', accentColor: '', dishRadius: 1.55, dishElevationDeg: 45, hasTelemetryWing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Orbital Lock', values: { colorway: 'allied_blue', accentColor: '#00E5FF', dishRadius: 1.30, dishElevationDeg: 50, hasTelemetryWing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forward Horizon Scan', values: { colorway: 'olive_command', accentColor: '#3BF28E', dishRadius: 1.45, dishElevationDeg: 18, hasTelemetryWing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['allied_prism_tower', 'allied_chronosphere_pad', 'allied_radar_command_truck', 'allied_power_plant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_blue', 'arctic_recon', 'olive_command'], 'allied_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 1.05, 1.55, 1.30);
    const dishElevationDeg = clamp(options.dishElevationDeg, 15, 55, 32);
    const hasTelemetryWing = options.hasTelemetryWing !== undefined ? Boolean(options.hasTelemetryWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, dishElevationDeg, hasTelemetryWing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_blue: { armor: '#D2DBE6', concrete: '#727B86', faction: '#2B68C9', gunmetal: '#363E4A', dish: '#C2CEDB', brass: '#D4A24C', glow: '#00E5FF', beacon: '#FF4B4B' },
        arctic_recon: { armor: '#E2ECF5', concrete: '#6A7887', faction: '#248EA6', gunmetal: '#323B47', dish: '#D2DCE8', brass: '#CFA152', glow: '#4DF3FF', beacon: '#FF9E2C' },
        olive_command: { armor: '#7C876D', concrete: '#787E84', faction: '#C98C2B', gunmetal: '#353B42', dish: '#B2BCC6', brass: '#D4A24C', glow: '#3BF28E', beacon: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.8 * S, plinthH: 0.26 * S, plinthD: 4.8 * S,
        apronW: 4.3 * S, apronH: 0.14 * S, apronD: 4.3 * S,
        baseW: 3.3 * S, baseH: 1.58 * S, baseD: 3.3 * S,
        riserH: 0.34 * S, rRiser: 1.02 * S,
        yawPivotY: (0.26 + 0.12 + 1.58 + 0.34) * S,
        rTurntable: 0.96 * S, turntableH: 0.28 * S,
        trunnionLocalY: 0.78 * S,
        cradleHalfX: 0.52 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.42 * S,
        focalZ: dishRadius * 0.92 * S,
        dishElevRad: THREE.MathUtils.degToRad(dishElevationDeg),
        annexW: 0.96 * S, annexH: 1.18 * S, annexD: 1.95 * S
    });

    const matConcrete = makeMat('mat_uplink_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_uplink_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFaction = makeMat('mat_uplink_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.42, metalness: 0.16, microKind: 'panel_lines'
    });
    const matGunmetal = makeMat('mat_uplink_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTurntable = makeMat('mat_uplink_turntable', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y', microKind: 'metal'
    });
    const matDish = makeMat('mat_uplink_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_uplink_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_uplink_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.60, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_uplink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_uplink_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.18, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_uplink_armor) matByName.mat_uplink_armor.color.set(p.armor);
        if (matByName.mat_uplink_concrete) matByName.mat_uplink_concrete.color.set(p.concrete);
        if (matByName.mat_uplink_faction) matByName.mat_uplink_faction.color.set(p.faction);
        if (matByName.mat_uplink_gunmetal) matByName.mat_uplink_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_uplink_turntable) matByName.mat_uplink_turntable.color.set(p.gunmetal);
        if (matByName.mat_uplink_dish) matByName.mat_uplink_dish.color.set(p.dish);
        if (matByName.mat_uplink_brass) matByName.mat_uplink_brass.color.set(p.brass);
        if (matByName.mat_uplink_glow) {
            matByName.mat_uplink_glow.color.set(g);
            setDayEmissive(matByName.mat_uplink_glow, g, 0.28);
            setNightEmissive(matByName.mat_uplink_glow, g, 1.55);
        }
        if (matByName.mat_uplink_beacon) {
            matByName.mat_uplink_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_uplink_beacon, p.beacon, 0.24);
            setNightEmissive(matByName.mat_uplink_beacon, p.beacon, 1.45);
        }
    });

    // 1. Stepped Reinforced Concrete Plinth & Corner Bumpers
    const baseColliderTargets = [];
    const plinth = markNamedPart(makeMesh('uplink_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseColliderTargets.push(plinth);

    const apronY = L.plinthH - 0.015 * S;
    const apron = makeMesh('uplink_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.06 * S, 2, 2.5), matGunmetal);
    apron.position.set(0, apronY + L.apronH * 0.5, 0);
    animGroup.add(apron);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.46 * S, 0.04 * S, 1, 2.5));
    const bumperOff = L.plinthW * 0.5 - 0.34 * S;
    for (const [bx, bz, tag] of [[bumperOff, bumperOff, 'fl'], [-bumperOff, bumperOff, 'fr'], [bumperOff, -bumperOff, 'bl'], [-bumperOff, -bumperOff, 'br']]) {
        const b = makeMesh(`plinth_bumper_${tag}`, bumperGeo, matFaction);
        b.position.set(bx, L.plinthH + 0.08 * S, bz);
        animGroup.add(b);
    }
    bumperGeo.dispose();

    // 2. Tapered Armored Bunker Core, Buttresses & Roof Collar
    const bunkerBaseY = apronY + L.apronH - 0.02 * S;
    const bunker = markNamedPart(makeMesh('uplink_bunker_body', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.12 * S, 2, 2.45, 0.90), matArmor));
    bunker.position.set(0, bunkerBaseY + L.baseH * 0.5, 0);
    animGroup.add(bunker);
    baseColliderTargets.push(bunker);

    const factionBand = makeMesh('bunker_faction_band', makeRoundedBox(L.baseW + 0.08 * S, 0.24 * S, L.baseD + 0.08 * S, 0.05 * S, 2, 2.5, 0.98), matFaction);
    factionBand.position.set(0, bunkerBaseY + 0.30 * S, 0);
    animGroup.add(factionBand);

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.baseH * 0.86, 0.42 * S, 0.05 * S, 2, 2.5, 0.78));
    const buttOff = L.baseW * 0.46;
    for (const [sx, sz, tag] of [[1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']]) {
        const bt = makeMesh(`bunker_buttress_${tag}`, buttGeo, matConcrete);
        bt.position.set(sx * buttOff, bunkerBaseY + L.baseH * 0.43, sz * buttOff);
        animGroup.add(bt);
    }
    buttGeo.dispose();

    const deckY = bunkerBaseY + L.baseH - 0.02 * S;
    const roofDeck = markNamedPart(makeMesh('bunker_roof_deck', makeRoundedBox(L.baseW * 0.94, 0.14 * S, L.baseD * 0.94, 0.05 * S, 2, 2.5), matGunmetal));
    roofDeck.position.set(0, deckY + 0.07 * S, 0);
    animGroup.add(roofDeck);

    // 3. Front (+Z) Recessed Blast Door Vestibule, Hood & Emblem Decal
    const doorW = 1.18 * S, doorH = 1.24 * S, doorD = 0.30 * S;
    const doorCenterY = bunkerBaseY + doorH * 0.5 + 0.02 * S;
    const doorZ = L.baseD * 0.5 + 0.08 * S;
    const blastVestibule = markNamedPart(makeMesh('uplink_front_vestibule', makeRecessedPanel(doorW, doorH, doorD, 0.12 * S, 0.20 * S, 0.025 * S), matGunmetal));
    blastVestibule.position.set(0, doorCenterY, doorZ);
    animGroup.add(blastVestibule);

    const blastDoorLeaf = makeMesh('uplink_blast_door', makeRoundedBox(doorW - 0.28 * S, doorH - 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5), matArmor);
    blastDoorLeaf.position.set(0, doorCenterY, doorZ - 0.03 * S);
    animGroup.add(blastDoorLeaf);

    const doorHood = makeMesh('uplink_door_hood', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.24 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matFaction);
    doorHood.position.set(0, doorCenterY + doorH * 0.5 + 0.06 * S, doorZ + 0.08 * S);
    animGroup.add(doorHood);

    const entryStep = makeMesh('uplink_entry_step', makeRoundedBox(doorW + 0.34 * S, 0.12 * S, 0.52 * S, 0.03 * S, 1, 2.5), matConcrete);
    entryStep.position.set(0, L.plinthH + 0.05 * S, doorZ + 0.24 * S);
    animGroup.add(entryStep);

    const doorLight = makeMesh('uplink_entry_light', makeRoundedBox(0.46 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    doorLight.position.set(0, doorCenterY + doorH * 0.5 - 0.04 * S, doorZ + 0.16 * S);
    animGroup.add(doorLight);

    const emblemMat = makeCanvasDecal('mat_allied_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#1E3A68';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8F0FA';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w * 0.62, 168);
        ctx.lineTo(w * 0.88, 134);
        ctx.lineTo(w * 0.68, 224);
        ctx.lineTo(w * 0.5, 296);
        ctx.lineTo(w * 0.32, 224);
        ctx.lineTo(w * 0.12, 134);
        ctx.lineTo(w * 0.38, 168);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALLIED UPLINK', w * 0.5, 392, w - 64);
        ctx.fillStyle = '#7CEEFF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('SAT-COM 04', w * 0.5, 444, w - 64);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('uplink_door_emblem', blastDoorLeaf, emblemMat, [0.58 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Left (+X) Observation Viewport & Back (-Z) Exhaust Louvers + Power Conduits
    const sideWinZ = 0.0;
    const sideWallX = L.baseW * 0.5 * 0.95 + 0.05 * S;
    const obsFrame = markNamedPart(makeMesh('bunker_obs_frame', makeRecessedPanel(0.24 * S, 0.56 * S, 1.38 * S, 0.08 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' }), matGunmetal));
    obsFrame.position.set(sideWallX, bunkerBaseY + 0.96 * S, sideWinZ);
    animGroup.add(obsFrame);

    const obsScreen = makeMesh('bunker_obs_screen', makeRoundedBox(0.04 * S, 0.36 * S, 1.14 * S, 0.01 * S, 1, 2.5), matGlow, false);
    obsScreen.position.set(sideWallX + 0.01 * S, bunkerBaseY + 0.96 * S, sideWinZ);
    animGroup.add(obsScreen);

    const obsGlass = makeMesh('bunker_obs_glass', makeRoundedBox(0.03 * S, 0.38 * S, 1.18 * S, 0.01 * S, 1, 2.5), matGlass, false);
    obsGlass.position.set(sideWallX + 0.07 * S, bunkerBaseY + 0.96 * S, sideWinZ);
    animGroup.add(obsGlass);

    const rearZ = -(L.baseD * 0.5 * 0.95 + 0.06 * S);
    const ventBox = markNamedPart(makeMesh('bunker_rear_exhaust', makeRecessedPanel(1.48 * S, 0.86 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matGunmetal));
    ventBox.position.set(0, bunkerBaseY + 0.86 * S, rearZ);
    animGroup.add(ventBox);

    const louverGeo = makeRoundedBox(1.22 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`rear_louver_${li + 1}`, louverGeo, matArmor);
        lv.position.set(0, bunkerBaseY + 0.62 * S + li * 0.16 * S, rearZ - 0.03 * S);
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    for (const [ci, cx] of [-0.92 * S, 0.92 * S].entries()) {
        const conduitGeo = makeTaperedTube([
            [cx, bunkerBaseY + 1.18 * S, rearZ + 0.12 * S],
            [cx, bunkerBaseY + 1.12 * S, rearZ - 0.26 * S],
            [cx, bunkerBaseY + 0.22 * S, rearZ - 0.26 * S],
            [cx, L.plinthH - 0.04 * S, rearZ - 0.22 * S]
        ], [0.065 * S, 0.065 * S, 0.065 * S, 0.075 * S], 14, lodSeg(10, 6));
        animGroup.add(makeMesh(`rear_power_conduit_${ci + 1}`, conduitGeo, matBrass));
    }

    // 5. Asymmetric Telemetry Wing (-X Side, Strictly Below yawPivotY for 360-deg Sweep Clearance)
    if (hasTelemetryWing) {
        const annexX = -(L.baseW * 0.5 + L.annexW * 0.36);
        const annexY = bunkerBaseY + L.annexH * 0.5;
        const annex = markNamedPart(makeMesh('uplink_telemetry_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.07 * S, 2, 2.45, 0.94), matArmor));
        annex.position.set(annexX, annexY, -0.15 * S);
        animGroup.add(annex);
        baseColliderTargets.push(annex);

        const annexTrim = makeMesh('telemetry_annex_trim', makeRoundedBox(L.annexW + 0.06 * S, 0.16 * S, L.annexD + 0.06 * S, 0.03 * S, 2, 2.5), matFaction);
        annexTrim.position.set(annexX, bunkerBaseY + L.annexH - 0.04 * S, -0.15 * S);
        animGroup.add(annexTrim);

        const fanHousing = makeMesh('telemetry_cooling_fan', makeLatheProfile([
            [0, 0], [0.30 * S, 0], [0.32 * S, 0.06 * S], [0.28 * S, 0.24 * S], [0.20 * S, 0.26 * S], [0, 0.26 * S]
        ], lodSeg(14, 10)), matGunmetal);
        fanHousing.position.set(annexX - 0.06 * S, bunkerBaseY + L.annexH + 0.02 * S, 0.32 * S);
        animGroup.add(fanHousing);

        const commsDome = makeMesh('telemetry_comms_radome', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.24 * S, 0.10 * S], [0.20 * S, 0.28 * S], [0.10 * S, 0.38 * S], [0, 0.40 * S]
        ], lodSeg(14, 10)), matDish);
        commsDome.position.set(annexX - 0.04 * S, bunkerBaseY + L.annexH + 0.02 * S, -0.58 * S);
        animGroup.add(commsDome);

        const bollardGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.08 * S, 0.42 * S], [0.06 * S, 0.48 * S], [0, 0.48 * S]
        ], lodSeg(10, 8));
        for (const [bi, bx] of [-1.45 * S, -1.95 * S].entries()) {
            const bol = makeMesh(`safety_bollard_${bi + 1}`, bollardGeo, matFaction);
            bol.position.set(bx, L.plinthH - 0.02 * S, 1.85 * S);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // 6. Central Armored Riser Pedestal
    const riserGeo = makeLatheProfile([
        [0, 0], [L.rRiser * 1.08, 0], [L.rRiser * 1.04, 0.10 * S],
        [L.rRiser * 0.96, L.riserH - 0.06 * S], [L.rRiser * 0.92, L.riserH], [0, L.riserH]
    ], lodSeg(18, 12));
    const riserPedestal = markNamedPart(makeMesh('uplink_turret_riser', riserGeo, matConcrete));
    riserPedestal.position.set(0, deckY + 0.06 * S, 0);
    animGroup.add(riserPedestal);

    // 7. Rotary Mechanism Rig: turret_yaw_pivot -> barrel_pitch_pivot -> dish_pitch_offset -> core_pivot
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4.5, spinAxis: 'y' }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rTurntable, -0.04 * S], [L.rTurntable * 1.02, 0.06 * S],
        [L.rTurntable * 0.94, L.turntableH], [0, L.turntableH]
    ], lodSeg(20, 12));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewRingGeo, matTurntable));
    turretYawPivot.add(slewRing);

    const counterWeight = markNamedPart(makeMesh('turret_counterweight', makeRoundedBox(1.14 * S, 0.62 * S, 0.78 * S, 0.08 * S, 2, 2.45, 0.92), matArmor));
    counterWeight.position.set(0, L.turntableH + 0.28 * S, -0.58 * S);
    turretYawPivot.add(counterWeight);

    const cwStripe = makeMesh('turret_cw_stripe', makeRoundedBox(1.18 * S, 0.14 * S, 0.66 * S, 0.03 * S, 1, 2.5), matFaction);
    cwStripe.position.set(0, L.turntableH + 0.44 * S, -0.58 * S);
    turretYawPivot.add(cwStripe);

    const screenMat = makeCanvasDecal('mat_radar_telemetry_screen', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', { bgColor: '#0A1A2E', primaryColor: '#00E5FF', accentColor: '#3BF28E' });
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8FCFF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ORB-LINK: LOCK', w * 0.56, h * 0.38, w * 0.40);
        ctx.fillStyle = '#3BF28E';
        ctx.fillText('SIG: 98.4 dB', w * 0.56, h * 0.62, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('turret_telemetry_display', counterWeight, screenMat, [0.76 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: turretYawPivot });

    // Twin Trunnion Cheeks & Asymmetric Side Beacon Mast (mounted on turretYawPivot so it rotates cleanly)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.72 * S, 0.56 * S, 0.04 * S, 2, 2.5, 0.84));
    for (const [ci, sx] of [-1, 1].entries()) {
        const ch = makeMesh(`trunnion_cheek_${ci === 0 ? 'r' : 'l'}`, cheekGeo, matGunmetal);
        ch.position.set(sx * L.cradleHalfX, L.turntableH + 0.32 * S, 0.02 * S);
        turretYawPivot.add(ch);
    }
    cheekGeo.dispose();

    const mastPost = makeMesh('turret_beacon_mast', makeTaperedTube([[0.64 * S, L.turntableH + 0.48 * S, -0.68 * S], [0.64 * S, L.turntableH + 1.12 * S, -0.68 * S]], [0.042 * S, 0.024 * S], 8, 8), matGunmetal);
    turretYawPivot.add(mastPost);
    const beaconBulb = makeMesh('turret_warning_beacon', makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.065 * S, 0.08 * S], [0.045 * S, 0.14 * S], [0, 0.15 * S]
    ], 10), matBeacon, false);
    beaconBulb.position.set(0.64 * S, L.turntableH + 1.10 * S, -0.68 * S);
    turretYawPivot.add(beaconBulb);

    // Elevation Pitch Pivot (Zeroed Rest Pose) + Preview Offset
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.02 * S], {
        role: 'dish_elevation', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, -10] }
    }));
    const dishPitchOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-L.dishElevRad, 0, 0], pos: [0, 0, 0] });

    const trunnionAxle = makeMesh('dish_trunnion_axle', makeLatheProfile([
        [0, -L.cradleHalfX - 0.14 * S], [0.11 * S, -L.cradleHalfX - 0.14 * S],
        [0.11 * S, L.cradleHalfX + 0.14 * S], [0, L.cradleHalfX + 0.14 * S]
    ], 12), matBrass);
    trunnionAxle.rotation.z = -Math.PI * 0.5;
    dishPitchOffset.add(trunnionAxle);

    const dishBackHub = markNamedPart(makeMesh('dish_back_hub', makeRoundedBox(0.76 * S, 0.62 * S, 0.40 * S, 0.06 * S, 2, 2.5), matGunmetal));
    dishBackHub.position.set(0, 0, 0.04 * S);
    dishPitchOffset.add(dishBackHub);

    // Parabolic Dish Bowl (thick double-walled lathe rotated +90 deg X so concavity faces +Z)
    const dishPairs = [[0, -0.06 * S]];
    const dishSteps = 8;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const yBack = -0.06 * S + u * u * (L.dishDepth - 0.04 * S);
        dishPairs.push([r, yBack]);
    }
    dishPairs.push([L.rDish + 0.05 * S, L.dishDepth + 0.03 * S]);
    dishPairs.push([L.rDish + 0.03 * S, L.dishDepth + 0.10 * S]);
    dishPairs.push([L.rDish - 0.03 * S, L.dishDepth + 0.09 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const r = u * (L.rDish - 0.03 * S);
        const yFront = 0.05 * S + u * u * L.dishDepth;
        dishPairs.push([r, yFront]);
    }
    dishPairs.push([0, 0.05 * S]);

    const dishGeo = makeLatheProfile(dishPairs, lodSeg(28, 18));
    const dishMesh = markNamedPart(makeMesh('satellite_parabolic_dish', dishGeo, matDish));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishMesh.position.set(0, 0, 0.24 * S);
    dishPitchOffset.add(dishMesh);

    const dishRimRing = makeMesh('dish_faction_rim', makeLatheProfile([
        [L.rDish - 0.02 * S, -0.03 * S], [L.rDish + 0.07 * S, -0.03 * S],
        [L.rDish + 0.07 * S, 0.05 * S], [L.rDish - 0.02 * S, 0.05 * S]
    ], lodSeg(28, 18)), matFaction);
    dishRimRing.rotation.x = Math.PI * 0.5;
    dishRimRing.position.set(0, 0, 0.24 * S + L.dishDepth + 0.04 * S);
    dishPitchOffset.add(dishRimRing);

    // 6 Radial Structural Backing Ribs
    for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2;
        const pIn = [Math.cos(ang) * 0.26 * S, Math.sin(ang) * 0.26 * S, 0.18 * S];
        const pOut = [Math.cos(ang) * (L.rDish * 0.90), Math.sin(ang) * (L.rDish * 0.90), 0.20 * S + L.dishDepth * 0.78];
        makeStrutBetween(`dish_back_rib_${ri + 1}`, pIn, pOut, [0.045 * S, 0.028 * S], matGunmetal, { parent: dishPitchOffset, embed: 0.03 * S });
    }

    // Center Dish Hub Cap & Circular Calibration Decal
    const rCenterCap = 0.26 * S;
    const centerCap = makeMesh('dish_center_hub_cap', makeLatheProfile([
        [0, 0], [rCenterCap, 0], [rCenterCap, 0.07 * S], [rCenterCap * 0.88, 0.10 * S], [0, 0.10 * S]
    ], 16), matGunmetal);
    centerCap.rotation.x = Math.PI * 0.5;
    centerCap.position.set(0, 0, 0.27 * S);
    dishPitchOffset.add(centerCap);

    const dialMat = makeCanvasDecal('mat_dish_center_target', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#182436';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.20, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - w * 0.42, cy); ctx.lineTo(cx + w * 0.42, cy);
        ctx.moveTo(cx, cy - h * 0.42); ctx.lineTo(cx, cy + h * 0.42); ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });
    mountSurfaceDecal('dish_center_cal_decal', centerCap, dialMat, [rCenterCap * 1.56, rCenterCap * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: dishPitchOffset
    });

    // 3 Tripod Feed-Horn Struts & Energy Core Focal Receiver (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchOffset, [0, 0, L.focalZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));

    const feedHorn = markNamedPart(makeMesh('uplink_feed_horn', makeLatheProfile([
        [0, -0.18 * S], [0.10 * S, -0.18 * S], [0.15 * S, -0.06 * S],
        [0.14 * S, 0.08 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]
    ], 14), matBrass));
    feedHorn.rotation.x = Math.PI * 0.5;
    corePivot.add(feedHorn);

    const emitterLens = markNamedPart(makeMesh('uplink_emitter_core', makeLatheProfile([
        [0, -0.02 * S], [0.11 * S, -0.02 * S], [0.10 * S, 0.06 * S], [0.05 * S, 0.10 * S], [0, 0.11 * S]
    ], 14), matGlow, false));
    emitterLens.rotation.x = Math.PI * 0.5;
    emitterLens.position.set(0, 0, 0.11 * S);
    corePivot.add(emitterLens);

    for (let si = 0; si < 3; si++) {
        const ang = Math.PI * 0.5 + (si / 3) * Math.PI * 2;
        const rAnchor = L.rDish * 0.78;
        const zAnchor = 0.26 * S + L.dishDepth * 0.62;
        makeStrutBetween(
            `feed_tripod_strut_${si + 1}`,
            [Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, zAnchor],
            [Math.cos(ang) * 0.09 * S, Math.sin(ang) * 0.09 * S, L.focalZ - 0.04 * S],
            0.032 * S, matGunmetal, { parent: dishPitchOffset, embed: 0.025 * S }
        );
    }

    // Twin Coupled Hydraulic Elevation Pistons (turretYawPivot <-> dishPitchOffset)
    for (const [pi, sx] of [-1, 1].entries()) {
        buildTelescopingPiston(
            `elev_piston_${pi === 0 ? 'r' : 'l'}`,
            turretYawPivot, [sx * 0.34 * S, L.turntableH + 0.14 * S, 0.46 * S],
            dishPitchOffset, [sx * 0.34 * S, -0.34 * S, 0.18 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matGunmetal, rod: matBrass },
            { maxStrokeRatio: 0.85 }
        );
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.baseD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turntableH + 0.60 * S, -0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.focalZ + 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseColliderTargets, { name: 'col_uplink_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([slewRing, counterWeight, dishMesh], { name: 'col_uplink_dish_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
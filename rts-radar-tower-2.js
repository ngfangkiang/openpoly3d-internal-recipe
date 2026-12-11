// Asset: rts_radar_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> core_pivot) | Vinyl-Chibi Tactical RTS Structure
// Features: Swappable Parabolic Dish / AESA Phased Array, Asymmetric Comms Generator Wing, 360-Deg Sweep Clearance

export const meta = {
    id: 'rts_radar_tower',
    name: 'RTS Radar Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_radar_sweep', 'building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'radar', 'tower', 'comms', 'defense', 'military', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_slate', options: ['allied_slate', 'vanguard_olive', 'crimson_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        dishStyle: { type: 'select', group: 'structure', default: 'parabolic_dish', options: ['parabolic_dish', 'phased_array'] },
        hasCommsWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Parabolic Tower', values: { colorway: 'allied_slate', accentColor: '', towerHeight: 3.4, dishStyle: 'parabolic_dish', hasCommsWing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'vanguard_olive', accentColor: '', towerHeight: 2.6, dishStyle: 'parabolic_dish', hasCommsWing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Command Long-Range Array', values: { colorway: 'crimson_ops', accentColor: '', towerHeight: 4.4, dishStyle: 'parabolic_dish', hasCommsWing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan AESA', values: { colorway: 'allied_slate', accentColor: '#00E5FF', towerHeight: 3.4, dishStyle: 'phased_array', hasCommsWing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Phased Array', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', towerHeight: 3.8, dishStyle: 'phased_array', hasCommsWing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_laser_turret', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_slate', 'vanguard_olive', 'crimson_ops'], 'allied_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.6, 4.4, 3.4);
    const dishStyle = pick(options.dishStyle, ['parabolic_dish', 'phased_array'], 'parabolic_dish');
    const hasCommsWing = options.hasCommsWing !== undefined ? Boolean(options.hasCommsWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, dishStyle, hasCommsWing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_slate: { hull: '#C6D0DC', trim: '#4A5668', faction: '#2F6FD6', concrete: '#7A828E', glow: '#00E5FF', beacon: '#FF5252' },
        vanguard_olive: { hull: '#8D9A7E', trim: '#444C3F', faction: '#D48A2C', concrete: '#787C76', glow: '#FF9E2C', beacon: '#FF5252' },
        crimson_ops: { hull: '#58606C', trim: '#2E333B', faction: '#C93B4B', concrete: '#6A707A', glow: '#FF3B6B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.10 * S, plinthH: 0.28 * S, plinthD: 3.90 * S,
        padW: 3.30 * S, padH: 0.20 * S, padD: 3.30 * S,
        shaftW: 2.08 * S, shaftH: towerHeight * S, shaftD: 2.08 * S, shaftTaper: 0.84,
        shaftBotY: 0.44 * S,
        shaftTopY: (0.44 + towerHeight) * S,
        deckH: 0.28 * S,
        yawPivotY: (0.44 + towerHeight + 0.34) * S,
        trunnionOffsetY: 0.88 * S,
        rDish: 1.46 * S,
        arrayW: 2.75 * S, arrayH: 1.56 * S,
        coreLocalZ: dishStyle === 'parabolic_dish' ? 1.18 * S : 0.24 * S,
        podW: 0.82 * S, podH: 1.24 * S, podD: 1.28 * S,
        hasCommsWing
    });

    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matHull = makeMat('mat_radar_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.22, microKind: 'panel_lines' });
    const matFaction = makeMat('mat_radar_faction', 'secondary_trim', { color: pal.faction, roughness: 0.40, metalness: 0.12 });
    const matMetal = makeMat('mat_radar_metal', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_radar_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.16, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_hull) matByName.mat_radar_hull.color.set(p.hull);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_faction) matByName.mat_radar_faction.color.set(p.faction);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.28);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_radar_beacon, p.beacon, 0.24);
            setNightEmissive(matByName.mat_radar_beacon, p.beacon, 1.65);
        }
    });

    const evalShaftHalfAtY = (y) => {
        const t = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };

    // 1. Stepped Reinforced Concrete Plinth & Corner Bollards
    const plinthBase = markNamedPart(makeMesh('radar_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45), matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthPad = markNamedPart(makeMesh('radar_plinth_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.08 * S, 2, 2.5), matTrim));
    plinthPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthPad);

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.28 * S], [0.08 * S, 0.36 * S], [0, 0.38 * S]
    ], lodSeg(10, 8)));
    const bolX = L.plinthW * 0.5 - 0.24 * S;
    const bolZ = L.plinthD * 0.5 - 0.24 * S;
    for (const [bi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const bol = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matBrass);
        bol.position.set(sx * bolX, L.plinthH - 0.03 * S, sz * bolZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Tapered Armored Tower Shaft, Buttresses & Upper Slew Deck
    const towerShaft = markNamedPart(makeMesh('radar_tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper), matHull));
    towerShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    const buttressH = Math.min(1.55 * S, L.shaftH * 0.52);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, buttressH, 0.42 * S, 0.06 * S, 2, 2.5, 0.72));
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const b = makeMesh(`tower_buttress_${tag}`, buttressGeo, matTrim);
        b.position.set(sx * (L.shaftW * 0.44), L.shaftBotY + buttressH * 0.48, sz * (L.shaftD * 0.44));
        b.rotation.y = Math.atan2(sx, sz);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const collarY = L.shaftBotY + L.shaftH * 0.58;
    const collarHalf = evalShaftHalfAtY(collarY);
    const collarBand = markNamedPart(makeMesh('tower_armor_collar', bakeConvexEdgeHighlight(makeRoundedBox(collarHalf * 2 + 0.18 * S, 0.30 * S, collarHalf * 2 + 0.18 * S, 0.06 * S, 2, 2.5)), matFaction));
    collarBand.position.set(0, collarY, 0);
    animGroup.add(collarBand);

    const topHalf = evalShaftHalfAtY(L.shaftTopY);
    const slewDeck = markNamedPart(makeMesh('tower_slew_deck', bakeConvexEdgeHighlight(makeRoundedBox(topHalf * 2 + 0.34 * S, L.deckH, topHalf * 2 + 0.34 * S, 0.08 * S, 2, 2.5)), matTrim));
    slewDeck.position.set(0, L.shaftTopY + L.deckH * 0.5 - 0.03 * S, 0);
    animGroup.add(slewDeck);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [topHalf * 0.88, 0], [topHalf * 0.90, 0.12 * S], [topHalf * 0.82, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(18, 12));
    const slewRing = makeMesh('tower_slew_bearing', slewRingGeo, matMetal);
    slewRing.position.set(0, L.shaftTopY + L.deckH - 0.05 * S, 0);
    animGroup.add(slewRing);

    // 3. Front Recessed Armored Access Hatch (+Z) & 512px Faction Decal
    const hatchH = 1.24 * S;
    const hatchBotY = L.shaftBotY + 0.08 * S;
    const hatchY = hatchBotY + hatchH * 0.5;
    const zWallFront = evalShaftHalfAtY(hatchBotY);
    const hatchD = 0.24 * S;
    const frontHatch = markNamedPart(makeMesh('tower_front_hatch', makeRecessedPanel(0.96 * S, hatchH, hatchD, 0.11 * S, 0.11 * S, 0.022 * S), matTrim));
    frontHatch.position.set(0, hatchY, zWallFront + 0.04 * S);
    animGroup.add(frontHatch);

    const hatchBrow = makeMesh('tower_hatch_brow', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.14 * S, 0.30 * S, 0.03 * S, 2, 2.5)), matFaction);
    hatchBrow.position.set(0, hatchY + hatchH * 0.5 + 0.04 * S, zWallFront + 0.07 * S);
    animGroup.add(hatchBrow);

    const hatchHandle = makeMesh('tower_hatch_handle', makeRoundedBox(0.08 * S, 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(0.28 * S, hatchY - 0.06 * S, zWallFront + 0.12 * S);
    animGroup.add(hatchHandle);

    const hatchLamp = makeMesh('tower_hatch_status_lamp', makeRoundedBox(0.10 * S, 0.20 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    hatchLamp.position.set(-0.56 * S, hatchY + 0.36 * S, zWallFront + 0.04 * S);
    animGroup.add(hatchLamp);

    const emblemMat = makeCanvasDecal('mat_radar_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: pal.trim, primaryColor: pal.faction, accentColor: glowHex });
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RDR-01', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tower_hatch_emblem', frontHatch, emblemMat, [0.56 * S, 0.56 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Back-3/4 Cooling Louver Bay & Power Junction Box (-Z)
    const ventY = L.shaftBotY + L.shaftH * 0.34;
    const zWallBack = evalShaftHalfAtY(ventY - 0.42 * S);
    const backVentBay = markNamedPart(makeMesh('tower_back_vent_bay', makeRecessedPanel(1.06 * S, 0.88 * S, 0.22 * S, 0.10 * S, 0.10 * S, 0.02 * S), matTrim));
    backVentBay.position.set(0, ventY, -(zWallBack + 0.03 * S));
    backVentBay.rotation.y = Math.PI;
    animGroup.add(backVentBay);

    const slatGeo = makeRoundedBox(0.80 * S, 0.06 * S, 0.10 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`back_vent_slat_${i + 1}`, slatGeo, matMetal);
        slat.position.set(0, ventY - 0.24 * S + i * 0.16 * S, -(zWallBack + 0.08 * S));
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const junctionBox = makeMesh('tower_back_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matMetal);
    junctionBox.position.set(-0.36 * S, L.shaftBotY + L.shaftH * 0.76, -(evalShaftHalfAtY(L.shaftBotY + L.shaftH * 0.76) + 0.04 * S));
    animGroup.add(junctionBox);

    makeStrutBetween('back_conduit_pipe', [-0.36 * S, ventY + 0.36 * S, -(zWallBack + 0.05 * S)], [-0.36 * S, L.shaftBotY + L.shaftH * 0.72, -(evalShaftHalfAtY(L.shaftBotY + L.shaftH * 0.72) + 0.05 * S)], 0.042 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

    // 5. Hero Asymmetric Side Comms Generator Wing (+X, Strictly Below Yaw Sweep)
    if (L.hasCommsWing) {
        const podX = Math.min(L.shaftW * 0.5 + L.podW * 0.44, L.plinthW * 0.5 - L.podW * 0.5 - 0.08 * S);
        const podBotY = L.plinthH - 0.02 * S;
        const commsPod = markNamedPart(makeMesh('comms_generator_pod', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.09 * S, 2, 2.45, 0.92)), matHull));
        commsPod.position.set(podX, podBotY + L.podH * 0.5, -0.10 * S);
        animGroup.add(commsPod);

        const podCap = makeMesh('comms_pod_cap', makeRoundedBox(L.podW * 0.88, 0.14 * S, L.podD * 0.88, 0.04 * S, 2, 2.5), matFaction);
        podCap.position.set(podX, podBotY + L.podH + 0.04 * S, -0.10 * S);
        animGroup.add(podCap);

        const finGeo = makeRoundedBox(0.12 * S, 0.68 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`comms_pod_fin_${f + 1}`, finGeo, matTrim);
            fin.position.set(podX + L.podW * 0.46, podBotY + L.podH * 0.5, -0.44 * S + f * 0.34 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const podGlowStrip = makeMesh('comms_pod_core_strip', makeRoundedBox(0.10 * S, 0.52 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false);
        podGlowStrip.position.set(podX, podBotY + L.podH * 0.56, -0.10 * S + L.podD * 0.46);
        animGroup.add(podGlowStrip);

        for (const [ci, cz] of [[1, -0.34 * S], [2, 0.14 * S]]) {
            makeStrutBetween(`comms_conduit_${ci}`, [L.shaftW * 0.42, podBotY + L.podH * 0.72, cz], [podX - L.podW * 0.38, podBotY + L.podH * 0.72, cz], 0.052 * S, matMetal, { parent: animGroup, embed: 0.05 * S });
        }

        const mastBotY = podBotY + L.podH + 0.06 * S;
        const mastTopY = Math.min(mastBotY + 0.92 * S, L.yawPivotY - 0.24 * S);
        if (mastTopY > mastBotY + 0.22 * S) {
            makeStrutBetween('comms_whip_mast', [podX + 0.10 * S, mastBotY, -0.38 * S], [podX + 0.10 * S, mastTopY, -0.38 * S], [0.042 * S, 0.018 * S], matMetal, { parent: animGroup, embed: 0.04 * S });
            const mastBeacon = makeMesh('comms_mast_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.045 * S, 2, 2.5), matBeacon, false);
            mastBeacon.position.set(podX + 0.10 * S, mastTopY + 0.03 * S, -0.38 * S);
            animGroup.add(mastBeacon);
        }
    }

    // 6. Rotating Turret Pedestal (`turret_yaw_pivot`)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'radar_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.04 * S], [0.84 * S, -0.04 * S], [0.88 * S, 0.14 * S], [0.76 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(18, 12));
    const turretDrum = makeMesh('turret_slew_drum', drumGeo, matMetal);
    turretYawPivot.add(turretDrum);

    const turretBody = markNamedPart(makeMesh('turret_armored_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.62 * S, 1.48 * S, 0.10 * S, 2, 2.45, 0.90)), matHull));
    turretBody.position.set(0, 0.44 * S, -0.06 * S);
    turretYawPivot.add(turretBody);

    const turretCounterweight = makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.46 * S, 0.56 * S, 0.07 * S, 2, 2.5)), matTrim);
    turretCounterweight.position.set(0, 0.46 * S, -0.78 * S);
    turretYawPivot.add(turretCounterweight);

    const cwGlow = makeMesh('turret_rear_status_bar', makeRoundedBox(0.68 * S, 0.09 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    cwGlow.position.set(0, 0.52 * S, -1.04 * S);
    turretYawPivot.add(cwGlow);

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.66 * S, 0.46 * S, 0.05 * S, 2, 2.5, 0.82));
    const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0, 0.08 * S]], lodSeg(12, 8));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const arm = makeMesh(`trunnion_yoke_${side}`, yokeGeo, matFaction);
        arm.position.set(sgn * 0.58 * S, 0.72 * S, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`trunnion_cap_${side}`, capGeo, matBrass);
        cap.position.set(sgn * 0.69 * S, L.trunnionOffsetY, 0);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        turretYawPivot.add(cap);
    }
    yokeGeo.dispose();
    capGeo.dispose();

    const opticsPod = makeMesh('turret_optics_pod', makeRoundedBox(0.26 * S, 0.24 * S, 0.44 * S, 0.04 * S, 2, 2.5), matTrim);
    opticsPod.position.set(-0.74 * S, 0.48 * S, 0.24 * S);
    const opticsLens = makeMesh('turret_optics_lens', makeRoundedBox(0.16 * S, 0.14 * S, 0.08 * S, 0.03 * S, 1, 2.5), matGlass, false);
    opticsLens.position.set(-0.74 * S, 0.48 * S, 0.46 * S);
    turretYawPivot.add(opticsPod, opticsLens);

    // 7. Elevating Radar Assembly (`barrel_pitch_pivot` -> `dish_tilt_offset` -> `core_pivot`)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0], {
        role: 'dish_elevation', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const dishTiltOffset = makeOffsetGroup(barrelPitchPivot, 'dish_tilt_offset', { rot: [-0.26, 0, 0] });

    const axleBar = makeMesh('dish_trunnion_axle', makeRoundedBox(1.26 * S, 0.20 * S, 0.22 * S, 0.05 * S, 2, 2.5), matMetal);
    dishTiltOffset.add(axleBar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishTiltOffset, [0, 0, L.coreLocalZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));

    if (dishStyle === 'parabolic_dish') {
        const dishPts = [
            [0, -0.14 * S],
            [0.44 * S, -0.14 * S],
            [L.rDish * 0.72, 0.02 * S],
            [L.rDish, 0.28 * S],
            [L.rDish, 0.38 * S],
            [L.rDish - 0.10 * S, 0.40 * S],
            [L.rDish * 0.66, 0.14 * S],
            [0.34 * S, 0.03 * S],
            [0, 0.00 * S]
        ];
        const dishGeo = makeLatheProfile(dishPts, lodSeg(24, 16));
        const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matHull));
        dishMesh.position.set(0, 0, 0.24 * S);
        dishMesh.rotation.x = Math.PI * 0.5;
        dishTiltOffset.add(dishMesh);

        const rimGeo = makeLatheProfile([
            [L.rDish - 0.10 * S, 0.33 * S],
            [L.rDish + 0.04 * S, 0.33 * S],
            [L.rDish + 0.04 * S, 0.43 * S],
            [L.rDish - 0.10 * S, 0.43 * S],
            [L.rDish - 0.10 * S, 0.33 * S]
        ], lodSeg(24, 16));
        const rimMesh = makeMesh('radar_dish_rim_trim', rimGeo, matFaction);
        rimMesh.position.set(0, 0, 0.24 * S);
        rimMesh.rotation.x = Math.PI * 0.5;
        dishTiltOffset.add(rimMesh);

        const rearHub = makeMesh('radar_dish_rear_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.74 * S, 0.40 * S, 0.10 * S, 2, 2.5)), matTrim);
        rearHub.position.set(0, 0, 0.02 * S);
        dishTiltOffset.add(rearHub);

        const ribGeo = makeRoundedBox(0.14 * S, L.rDish * 1.66, 0.12 * S, 0.03 * S, 1, 2.5);
        for (let r = 0; r < 2; r++) {
            const rib = makeMesh(`dish_rear_rib_${r + 1}`, ribGeo, matMetal);
            rib.position.set(0, 0, 0.14 * S);
            rib.rotation.z = r * Math.PI * 0.5 + Math.PI * 0.25;
            dishTiltOffset.add(rib);
        }
        ribGeo.dispose();

        for (let t = 0; t < 3; t++) {
            const ang = (t * Math.PI * 2) / 3 + Math.PI * 0.5;
            const px = Math.cos(ang) * (L.rDish * 0.68);
            const py = Math.sin(ang) * (L.rDish * 0.68);
            makeStrutBetween(`feed_horn_strut_${t + 1}`, [px, py, 0.44 * S], [0, 0, L.coreLocalZ - 0.06 * S], 0.036 * S, matMetal, { parent: dishTiltOffset, embed: 0.05 * S });
        }

        const feedCollarGeo = makeLatheProfile([
            [0, -0.14 * S], [0.22 * S, -0.14 * S], [0.26 * S, 0.04 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
        ], lodSeg(14, 10));
        const feedCollar = makeMesh('radar_feed_collar', feedCollarGeo, matBrass);
        feedCollar.rotation.x = Math.PI * 0.5;
        corePivot.add(feedCollar);

        const emitterCore = markNamedPart(makeMesh('radar_emitter_core', makeRoundedBox(0.20 * S, 0.20 * S, 0.26 * S, 0.07 * S, 2, 2.5), matGlow, false));
        emitterCore.position.set(0, 0, 0.12 * S);
        corePivot.add(emitterCore);

        const topBeacon = makeMesh('dish_top_beacon', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.05 * S, 2, 2.5), matBeacon, false);
        topBeacon.position.set(0, L.rDish + 0.06 * S, 0.58 * S);
        dishTiltOffset.add(topBeacon);
    } else {
        const arrayFrame = markNamedPart(makeMesh('radar_phased_array_frame', makeRecessedPanel(L.arrayW, L.arrayH, 0.34 * S, 0.16 * S, 0.14 * S, 0.032 * S), matHull));
        arrayFrame.position.set(0, 0.18 * S, 0.16 * S);
        dishTiltOffset.add(arrayFrame);

        const arrayTrimTop = makeMesh('phased_array_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.arrayW + 0.08 * S, 0.16 * S, 0.40 * S, 0.04 * S, 2, 2.5)), matFaction);
        arrayTrimTop.position.set(0, 0.18 * S + L.arrayH * 0.5 + 0.04 * S, 0.18 * S);
        dishTiltOffset.add(arrayTrimTop);

        const barGeo = makeRoundedBox(L.arrayW - 0.44 * S, 0.12 * S, 0.10 * S, 0.025 * S, 1, 2.5);
        const stripGeo = makeRoundedBox(L.arrayW - 0.56 * S, 0.05 * S, 0.06 * S, 0.015 * S, 1, 2.5);
        for (let b = 0; b < 3; b++) {
            const by = 0.18 * S - 0.38 * S + b * 0.38 * S;
            const bar = makeMesh(`array_louver_bar_${b + 1}`, barGeo, matTrim);
            bar.position.set(0, by, 0.25 * S);
            const strip = makeMesh(`array_glow_strip_${b + 1}`, stripGeo, matGlow, false);
            strip.position.set(0, by + 0.08 * S, 0.27 * S);
            dishTiltOffset.add(bar, strip);
        }
        barGeo.dispose();
        stripGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.92 * S, 0.34 * S, 0.06 * S, 2, 2.5));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const sidePod = makeMesh(`array_side_pod_${side}`, podGeo, matTrim);
            sidePod.position.set(sgn * (L.arrayW * 0.5 + 0.22 * S), 0.18 * S, 0.16 * S);
            dishTiltOffset.add(sidePod);
            makeStrutBetween(`array_pod_bridge_${side}`, [sgn * (L.arrayW * 0.46), 0.18 * S, 0.16 * S], [sgn * (L.arrayW * 0.5 + 0.14 * S), 0.18 * S, 0.16 * S], 0.06 * S, matMetal, { parent: dishTiltOffset, embed: 0.05 * S });
        }
        podGeo.dispose();

        const rearFinGeo = makeRoundedBox(0.12 * S, 1.12 * S, 0.22 * S, 0.025 * S, 1, 2.5);
        for (let rf = 0; rf < 4; rf++) {
            const rfin = makeMesh(`array_rear_heatsink_${rf + 1}`, rearFinGeo, matMetal);
            rfin.position.set(-0.75 * S + rf * 0.50 * S, 0.18 * S, -0.06 * S);
            dishTiltOffset.add(rfin);
        }
        rearFinGeo.dispose();

        const coreRingGeo = makeLatheProfile([[0, -0.06 * S], [0.24 * S, -0.06 * S], [0.24 * S, 0.08 * S], [0, 0.08 * S]], lodSeg(14, 10));
        const coreRing = makeMesh('array_core_ring', coreRingGeo, matBrass);
        coreRing.position.set(0, 0.18 * S, 0.04 * S);
        coreRing.rotation.x = Math.PI * 0.5;
        corePivot.add(coreRing);

        const coreNode = markNamedPart(makeMesh('radar_emitter_core', makeRoundedBox(0.24 * S, 0.24 * S, 0.14 * S, 0.06 * S, 2, 2.5), matGlow, false));
        coreNode.position.set(0, 0.18 * S, 0.10 * S);
        corePivot.add(coreNode);

        const arrayBeacon = makeMesh('array_top_beacon', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.05 * S, 2, 2.5), matBeacon, false);
        arrayBeacon.position.set(L.arrayW * 0.42, 0.18 * S + L.arrayH * 0.5 + 0.16 * S, 0.18 * S);
        dishTiltOffset.add(arrayBeacon);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.72 * S, -0.78 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', corePivot, [0, dishStyle === 'phased_array' ? 0.18 * S : 0, 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.shaftW * 0.5 + 0.04 * S), L.shaftBotY + 0.58 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthPad, towerShaft], { name: 'col_radar_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
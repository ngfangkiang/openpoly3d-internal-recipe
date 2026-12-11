// Asset: ore_chute_hopper | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy industrial mining ore hopper with rotary feeder drum, side drive gear, articulated discharge gate, and optional ore load & dust conduit.

export const meta = {
    id: 'ore_chute_hopper',
    name: 'Ore Chute Hopper',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_processing'],
    sceneTags: ['ore', 'chute', 'hopper', 'mining', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'foundry_iron', 'copper_mill'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateOpen: { type: 'number', group: 'state', default: 0.2, min: 0, max: 1, step: 0.05 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        hasSideConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Mining Hopper',
            values: { colorway: 'hazard_yellow', accentColor: '', gateOpen: 0.2, hasOreLoad: true, hasSideConduit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Chute',
            values: { colorway: 'foundry_iron', accentColor: '', gateOpen: 0.0, hasOreLoad: false, hasSideConduit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Mill Hopper',
            values: { colorway: 'copper_mill', accentColor: '', gateOpen: 0.35, hasOreLoad: true, hasSideConduit: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active Discharge',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', gateOpen: 0.65, hasOreLoad: true, hasSideConduit: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Gate Steel Unit',
            values: { colorway: 'foundry_iron', accentColor: '#FF9E2C', gateOpen: 0.85, hasOreLoad: false, hasSideConduit: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['conveyor_belt_segment', 'ore_crusher_mill', 'mining_dump_cart', 'industrial_smelter_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_iron', 'copper_mill'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateOpen = clamp(options.gateOpen, 0, 1, 0.2);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gateOpen, hasOreLoad, hasSideConduit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#D99B26', frame: '#3A414A', gear: '#D4A24C', roller: '#B8C4D0', vein: '#E0A84B', concrete: '#5A616C', glow: '#FF9E2C' },
        foundry_iron: { primary: '#566270', frame: '#2E343C', gear: '#B8C4D0', roller: '#9AA8B8', vein: '#7ED4E6', concrete: '#4C525C', glow: '#FF3B6B' },
        copper_mill: { primary: '#9C5238', frame: '#383436', gear: '#D99E54', roller: '#C4B6A6', vein: '#4BC88A', concrete: '#544E4A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.48 * S,
        baseH: 0.14 * S,
        baseD: 1.28 * S,
        legSpanX: 0.56 * S,
        legSpanZ: 0.46 * S,
        legW: 0.11 * S,
        throatY: 0.98 * S,
        throatW: 0.84 * S,
        throatD: 0.72 * S,
        throatH: 0.30 * S,
        binBotY: 1.10 * S,
        binTopY: 1.96 * S,
        binBotHalfW: 0.44 * S,
        binTopHalfW: 0.72 * S,
        binBotHalfD: 0.38 * S,
        binTopHalfD: 0.64 * S,
        chuteSlopeRad: 0.44,
        chuteLen: 0.74 * S,
        chuteW: 0.62 * S,
        chuteOriginY: 0.88 * S,
        chuteOriginZ: 0.32 * S,
        rGear: 0.28 * S,
        rRoller: 0.13 * S,
        rPipe: 0.068 * S,
        rBeacon: 0.056 * S,
        hasOreLoad,
        hasSideConduit
    });

    const matPrimary = makeMat('mat_hopper_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_hopper_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84
    });
    const matGear = makeMat('mat_hopper_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRoller = makeMat('mat_hopper_roller', 'metal_hardware', {
        color: pal.roller, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matValve = makeMat('mat_hopper_valve', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matConcrete = makeMat('mat_hopper_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02
    });
    const matRubber = makeMat('mat_hopper_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matOre = makeMat('mat_hopper_ore', 'stone_mineral', {
        color: '#464C56', roughness: 0.84, metalness: 0.08
    });
    const matVein = makeMat('mat_hopper_vein', 'metal_hardware', {
        color: pal.vein, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hopper_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hopper_primary) matByName.mat_hopper_primary.color.set(p.primary);
        if (matByName.mat_hopper_frame) matByName.mat_hopper_frame.color.set(p.frame);
        if (matByName.mat_hopper_gear) matByName.mat_hopper_gear.color.set(p.gear);
        if (matByName.mat_hopper_roller) matByName.mat_hopper_roller.color.set(p.roller);
        if (matByName.mat_hopper_valve) matByName.mat_hopper_valve.color.set(p.gear);
        if (matByName.mat_hopper_vein) matByName.mat_hopper_vein.color.set(p.vein);
        if (matByName.mat_hopper_concrete) matByName.mat_hopper_concrete.color.set(p.concrete);
        if (matByName.mat_hopper_beacon) {
            matByName.mat_hopper_beacon.color.set(g);
            setDayEmissive(matByName.mat_hopper_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hopper_beacon, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth, Vibration Pads & Anchor Bolts
    const plinth = markNamedPart(makeMesh(
        'hopper_concrete_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth),
        matConcrete
    ));
    plinth.position.set(0, L.baseH * 0.5, -0.02 * S);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    const legH = L.binBotY - L.baseH + 0.05 * S;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legW, 0.018 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legSpanX;
            const lz = sz * L.legSpanZ - 0.02 * S;

            const pad = makeMesh(`hopper_iso_pad_${tag}`, padGeo, matRubber);
            pad.position.set(lx, L.baseH + 0.018 * S, lz);
            animGroup.add(pad);

            const bolt = makeMesh(`hopper_anchor_bolt_${tag}`, boltGeo, matRoller);
            bolt.position.set(lx + sx * 0.11 * S, L.baseH + 0.012 * S, lz + sz * 0.09 * S);
            animGroup.add(bolt);

            const leg = makeMesh(`hopper_leg_${tag}`, legGeo, matFrame);
            leg.position.set(lx, L.baseH + legH * 0.5 + 0.02 * S, lz);
            animGroup.add(leg);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();
    legGeo.dispose();

    // Cross-Tie Beams & Structural X-Bracing (Left, Right, Rear)
    const sideTieGeo = makeRoundedBox(0.075 * S, 0.08 * S, L.legSpanZ * 2.0 + 0.04 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const tie = makeMesh(`hopper_side_tie_${sideTag}`, sideTieGeo, matFrame);
        tie.position.set(sx * L.legSpanX, L.baseH + 0.20 * S, -0.02 * S);
        animGroup.add(tie);

        const xPos = sx * L.legSpanX;
        const zFront = L.legSpanZ - 0.02 * S;
        const zBack = -L.legSpanZ - 0.02 * S;
        makeStrutBetween(`hopper_xbrace_${sideTag}_1`, [xPos, L.baseH + 0.24 * S, zFront], [xPos, L.binBotY - 0.06 * S, zBack], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween(`hopper_xbrace_${sideTag}_2`, [xPos - sx * 0.016 * S, L.baseH + 0.24 * S, zBack], [xPos - sx * 0.016 * S, L.binBotY - 0.06 * S, zFront], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    }
    sideTieGeo.dispose();

    const rearTieGeo = makeRoundedBox(L.legSpanX * 2.0 + 0.04 * S, 0.08 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const rearTie = makeMesh('hopper_rear_tie', rearTieGeo, matFrame);
    rearTie.position.set(0, L.baseH + 0.20 * S, -L.legSpanZ - 0.02 * S);
    animGroup.add(rearTie);
    rearTieGeo.dispose();

    const rearZ = -L.legSpanZ - 0.02 * S;
    makeStrutBetween('hopper_xbrace_rear_1', [-L.legSpanX, L.baseH + 0.24 * S, rearZ], [L.legSpanX, L.binBotY - 0.06 * S, rearZ], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('hopper_xbrace_rear_2', [L.legSpanX, L.baseH + 0.24 * S, rearZ - 0.016 * S], [-L.legSpanX, L.binBotY - 0.06 * S, rearZ - 0.016 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });

    // 2. Throat Housing & Collar Frame
    const throatBox = markNamedPart(makeMesh(
        'hopper_throat_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.throatW, L.throatH, L.throatD, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    throatBox.position.set(0, L.throatY, -0.02 * S);
    animGroup.add(throatBox);

    const collarBeamX = makeRoundedBox(L.legSpanX * 2.0 + 0.16 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`hopper_collar_x_${sz > 0 ? 'f' : 'b'}`, collarBeamX, matFrame);
        beam.position.set(0, L.binBotY, sz * L.legSpanZ - 0.02 * S);
        animGroup.add(beam);
    }
    collarBeamX.dispose();

    const collarBeamZ = makeRoundedBox(0.11 * S, 0.095 * S, L.legSpanZ * 2.0 - 0.04 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const beam = makeMesh(`hopper_collar_z_${sx > 0 ? 'l' : 'r'}`, collarBeamZ, matFrame);
        beam.position.set(sx * L.legSpanX, L.binBotY, -0.02 * S);
        animGroup.add(beam);
    }
    collarBeamZ.dispose();

    // 3. Upper Flared Pyramidal Ore Hopper Bin (4 Sloped Walls + Corner Ribs + Top Rim + Mid Stiffeners)
    const binH = L.binTopY - L.binBotY;
    const binMidY = (L.binBotY + L.binTopY) * 0.5;
    const wallSlopeX = Math.atan2(L.binTopHalfW - L.binBotHalfW, binH);
    const wallSlopeZ = Math.atan2(L.binTopHalfD - L.binBotHalfD, binH);
    const slantLenX = Math.hypot(L.binTopHalfW - L.binBotHalfW, binH);
    const slantLenZ = Math.hypot(L.binTopHalfD - L.binBotHalfD, binH);
    const wallThick = 0.068 * S;

    const fbWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binBotHalfW * 2.02, slantLenZ, wallThick, 0.016 * S, 2, L.smooth, L.binTopHalfW / L.binBotHalfW));
    for (const sz of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`hopper_wall_${sz > 0 ? 'front' : 'back'}`, fbWallGeo, matPrimary));
        wall.position.set(0, binMidY, -0.02 * S + sz * ((L.binBotHalfD + L.binTopHalfD) * 0.5));
        wall.rotation.x = sz * wallSlopeZ;
        animGroup.add(wall);
    }
    fbWallGeo.dispose();

    const lrWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallThick, slantLenX, L.binBotHalfD * 1.96, 0.016 * S, 2, L.smooth, L.binTopHalfD / L.binBotHalfD));
    for (const sx of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`hopper_wall_${sx > 0 ? 'left' : 'right'}`, lrWallGeo, matPrimary));
        wall.position.set(sx * ((L.binBotHalfW + L.binTopHalfW) * 0.5), binMidY, -0.02 * S);
        wall.rotation.z = -sx * wallSlopeX;
        animGroup.add(wall);
    }
    lrWallGeo.dispose();

    // 4 Corner Structural Gusset Ribs
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * (L.binBotHalfW + 0.01 * S), L.binBotY - 0.02 * S, -0.02 * S + sz * (L.binBotHalfD + 0.01 * S)];
            const pTop = [sx * (L.binTopHalfW + 0.015 * S), L.binTopY + 0.01 * S, -0.02 * S + sz * (L.binTopHalfD + 0.015 * S)];
            makeStrutBetween(`hopper_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, 0.044 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        }
    }

    // Rolled Top Rim Collar & Mid-Height Stiffening Bands
    const rimFrontBackGeo = makeRoundedBox(L.binTopHalfW * 2.0 + 0.14 * S, 0.088 * S, 0.11 * S, 0.020 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const rim = makeMesh(`hopper_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFrontBackGeo, matFrame);
        rim.position.set(0, L.binTopY + 0.02 * S, -0.02 * S + sz * (L.binTopHalfD + 0.02 * S));
        animGroup.add(rim);
    }
    rimFrontBackGeo.dispose();

    const rimLeftRightGeo = makeRoundedBox(0.11 * S, 0.080 * S, L.binTopHalfD * 2.0 - 0.04 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`hopper_top_rim_${sx > 0 ? 'l' : 'r'}`, rimLeftRightGeo, matFrame);
        rim.position.set(sx * (L.binTopHalfW + 0.02 * S), L.binTopY + 0.02 * S, -0.02 * S);
        animGroup.add(rim);
    }
    rimLeftRightGeo.dispose();

    const midHalfW = (L.binBotHalfW + L.binTopHalfW) * 0.5;
    const midHalfD = (L.binBotHalfD + L.binTopHalfD) * 0.5;
    const midBandFBGeo = makeRoundedBox(midHalfW * 2.0 + 0.08 * S, 0.062 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const band = makeMesh(`hopper_mid_band_${sz > 0 ? 'f' : 'b'}`, midBandFBGeo, matFrame);
        band.position.set(0, binMidY, -0.02 * S + sz * (midHalfD + 0.036 * S));
        animGroup.add(band);
    }
    midBandFBGeo.dispose();

    const midBandLRGeo = makeRoundedBox(0.068 * S, 0.056 * S, midHalfD * 2.0 - 0.02 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`hopper_mid_band_${sx > 0 ? 'l' : 'r'}`, midBandLRGeo, matFrame);
        band.position.set(sx * (midHalfW + 0.036 * S), binMidY, -0.02 * S);
        animGroup.add(band);
    }
    midBandLRGeo.dispose();

    // Inner Funnel Wear-Liner Floor (visible from top_down)
    const innerLiner = makeMesh('hopper_inner_liner', makeRoundedBox(L.binBotHalfW * 1.72, 0.06 * S, L.binBotHalfD * 1.68, 0.012 * S, 1, 2.5), matFrame);
    innerLiner.position.set(0, L.binBotY + 0.14 * S, -0.02 * S);
    innerLiner.rotation.x = 0.24;
    animGroup.add(innerLiner);

    // 4. Sloped Discharge Chute & Articulated Chute Gate
    const chuteGroup = markNamedPart(mountPivotAtLocal('chute_assembly_root', animGroup, [0, L.chuteOriginY, L.chuteOriginZ], null));
    const chuteFloor = markNamedPart(makeMesh(
        'hopper_chute_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, 0.065 * S, L.chuteLen, 0.014 * S, 2, L.smooth)),
        matFrame
    ));
    const cCos = Math.cos(L.chuteSlopeRad);
    const cSin = Math.sin(L.chuteSlopeRad);
    chuteFloor.position.set(0, -L.chuteLen * 0.45 * cSin, L.chuteLen * 0.45 * cCos);
    chuteFloor.rotation.x = L.chuteSlopeRad;
    chuteGroup.add(chuteFloor);

    const chuteWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.22 * S, L.chuteLen * 0.96, 0.014 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const wall = makeMesh(`hopper_chute_wall_${sx > 0 ? 'l' : 'r'}`, chuteWallGeo, matPrimary);
        wall.position.set(
            sx * (L.chuteW * 0.5 - 0.012 * S),
            0.095 * S - L.chuteLen * 0.44 * cSin,
            L.chuteLen * 0.44 * cCos
        );
        wall.rotation.x = L.chuteSlopeRad;
        chuteGroup.add(wall);
    }
    chuteWallGeo.dispose();

    // Rubber Spill Apron at Chute Tip
    const skirt = makeMesh('hopper_chute_skirt', makeRoundedBox(L.chuteW - 0.08 * S, 0.09 * S, 0.026 * S, 0.008 * S, 1, 2.5), matRubber);
    skirt.position.set(0, -L.chuteLen * 0.88 * cSin - 0.04 * S, L.chuteLen * 0.88 * cCos + 0.015 * S);
    chuteGroup.add(skirt);

    // Chute Support Knee-Braces back to Front Legs
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `hopper_chute_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legSpanX, L.baseH + 0.34 * S, L.legSpanZ - 0.02 * S],
            [sx * (L.chuteW * 0.44), L.chuteOriginY - L.chuteLen * 0.62 * cSin - 0.02 * S, L.chuteOriginZ + L.chuteLen * 0.62 * cCos],
            0.030 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
    }

    // Articulated Discharge Gate (Zeroed Pivot + Offset Sink)
    const gatePivotY = L.chuteOriginY + 0.18 * S - L.chuteLen * 0.72 * cSin;
    const gatePivotZ = L.chuteOriginZ + L.chuteLen * 0.72 * cCos;
    const chuteGatePivot = markNamedPart(mountPivotAtLocal('chute_gate_pivot', animGroup, [0, gatePivotY, gatePivotZ], {
        role: 'chute_damper_gate',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] },
        defaultOpenRatio: gateOpen
    }));
    const gateOffset = makeOffsetGroup(chuteGatePivot, 'chute_gate_offset', { rot: [-gateOpen * (Math.PI * 0.36), 0, 0] });

    const gatePlate = markNamedPart(makeMesh(
        'chute_gate_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.09 * S, 0.20 * S, 0.044 * S, 0.010 * S, 2, 2.5)),
        matGear
    ));
    gatePlate.position.set(0, -0.095 * S, 0.02 * S);
    gateOffset.add(gatePlate);

    const gateArmGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.046 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`chute_gate_arm_${sx > 0 ? 'l' : 'r'}`, gateArmGeo, matFrame);
        arm.position.set(sx * (L.chuteW * 0.5 + 0.026 * S), -0.045 * S, 0.01 * S);
        gateOffset.add(arm);
    }
    gateArmGeo.dispose();

    const gateShaftGeo = makeLatheProfile([[0, -L.chuteW * 0.56], [0.026 * S, -L.chuteW * 0.56], [0.026 * S, L.chuteW * 0.56], [0, L.chuteW * 0.56]], 10);
    gateShaftGeo.rotateZ(Math.PI * 0.5);
    gateOffset.add(makeMesh('chute_gate_shaft', gateShaftGeo, matRoller));
    gateShaftGeo.dispose();

    // 5. Rotary Crusher Feeder Drum & Side Drive Gear (Radial AO + Centered Spin Pivots)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.throatW * 0.5 - 0.095 * S, L.throatY, 0.02 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.088 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hopper_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.072 * S], [0.095 * S, -0.072 * S], [0.095 * S, 0.072 * S], [0, 0.072 * S]], 12);
    gearHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('hopper_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const feederPivot = markNamedPart(mountPivotAtLocal('feeder_rotor_pivot', animGroup, [0, L.throatY - 0.02 * S, 0.24 * S], {
        role: 'ore_feeder_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([[0, -L.chuteW * 0.44], [L.rRoller, -L.chuteW * 0.44], [L.rRoller, L.chuteW * 0.44], [0, L.chuteW * 0.44]], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    feederPivot.add(markNamedPart(makeMesh('hopper_feeder_drum', drumGeo, matRoller)));
    drumGeo.dispose();

    const paddleGeo = makeRoundedBox(L.chuteW * 0.84, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const paddle = makeMesh(`hopper_feeder_paddle_${i + 1}`, paddleGeo, matGear);
        paddle.position.set(0, Math.sin(ang) * L.rRoller, Math.cos(ang) * L.rRoller);
        paddle.rotation.x = -ang;
        feederPivot.add(paddle);
    }
    paddleGeo.dispose();

    // 6. Back-3/4 Industrial Motor Housing, Cooling Fins & Pipe Ports
    const motorBox = markNamedPart(makeMesh(
        'hopper_rear_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.34 * S, 0.32 * S, 0.032 * S, 2, L.smooth)),
        matFrame
    ));
    motorBox.position.set(0, L.throatY - 0.02 * S, -L.throatD * 0.5 - 0.14 * S);
    animGroup.add(motorBox);

    const finGeo = makeRoundedBox(0.52 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`hopper_motor_fin_${f + 1}`, finGeo, matRoller);
        fin.position.set(0, L.throatY - 0.10 * S + f * 0.085 * S, -L.throatD * 0.5 - 0.31 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.034 * S],
        [0.088 * S, 0.034 * S], [0.088 * S, 0.14 * S], [0.055 * S, 0.14 * S]
    ], 12);
    const portFlangeA = makeMesh('hopper_port_flange_a', flangeGeo, matFrame);
    portFlangeA.rotation.z = Math.PI * 0.5;
    portFlangeA.position.set(-0.31 * S, L.throatY - 0.02 * S, -L.throatD * 0.5 - 0.14 * S);
    animGroup.add(portFlangeA);

    const portFlangeB = makeMesh('hopper_port_flange_b', flangeGeo, matFrame);
    portFlangeB.rotation.z = -Math.PI * 0.5;
    portFlangeB.position.set(0.31 * S, L.throatY - 0.02 * S, -L.throatD * 0.5 - 0.14 * S);
    animGroup.add(portFlangeB);
    flangeGeo.dispose();

    // 7. Side Control Cabinet, Circular Load Gauge, Hazard Stencil & Status Beacon
    const controlBox = markNamedPart(makeMesh(
        'hopper_control_box',
        makeRecessedPanel(0.28 * S, 0.36 * S, 0.22 * S, 0.032 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    controlBox.position.set(L.legSpanX + 0.14 * S, L.throatY + 0.02 * S, 0.16 * S);
    animGroup.add(controlBox);

    const matGauge = makeCanvasDecal('mat_hopper_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('hopper_pressure_gauge', controlBox, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.084 * S, 0.011 * S, 8, 16);
    const gaugeBezel = makeMesh('hopper_gauge_bezel', bezelGeo, matGear);
    gaugeBezel.position.set(L.legSpanX + 0.14 * S, L.throatY + 0.06 * S, 0.275 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const frontPlaque = makeMesh('hopper_front_plaque', makeRoundedBox(0.46 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5), matFrame);
    frontPlaque.position.set(0, L.binBotY + 0.01 * S, L.legSpanZ + 0.045 * S);
    animGroup.add(frontPlaque);

    const matHazard = makeCanvasDecal('mat_hopper_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 10, 26);
            ctx2d.lineTo(i * 44 - 32, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE CHUTE 04', w * 0.5, h * 0.64, w * 0.88);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('hopper_hazard_stencil', frontPlaque, matHazard, [0.42 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Status Beacon on Control Box Top
    const beaconBase = makeMesh(
        'hopper_beacon_base',
        makeLatheProfile([[0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matFrame
    );
    beaconBase.position.set(L.legSpanX + 0.14 * S, L.throatY + 0.195 * S, 0.16 * S);
    const beacon = makeMesh('hopper_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beacon.position.set(L.legSpanX + 0.14 * S, L.throatY + 0.265 * S, 0.16 * S);
    animGroup.add(beaconBase, beacon);

    // 8. Optional Structure Knob A: Grizzly Grate Bars & Faceted Ore Pile (`hasOreLoad`)
    if (hasOreLoad) {
        const barGeo = makeRoundedBox(0.042 * S, 0.046 * S, L.binTopHalfD * 1.92, 0.008 * S, 1, 2.5);
        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`hopper_grizzly_bar_${b + 3}`, barGeo, matFrame);
            bar.position.set(b * 0.24 * S, L.binTopY - 0.04 * S, -0.02 * S);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const oreSpecs = [
            { pos: [0.0, 1.72, -0.02], r: 0.28, sx: 1.35, sy: 0.72, sz: 1.18, seed: 11, vein: false },
            { pos: [-0.30, 1.74, -0.14], r: 0.21, sx: 1.15, sy: 0.80, sz: 1.05, seed: 23, vein: false },
            { pos: [0.28, 1.76, 0.12], r: 0.22, sx: 1.12, sy: 0.78, sz: 1.10, seed: 37, vein: false },
            { pos: [-0.14, 1.82, 0.22], r: 0.16, sx: 1.05, sy: 0.85, sz: 0.95, seed: 51, vein: false },
            { pos: [0.18, 1.84, -0.20], r: 0.15, sx: 1.08, sy: 0.82, sz: 1.02, seed: 67, vein: false },
            { pos: [0.04, 1.90, 0.02], r: 0.13, sx: 1.10, sy: 0.88, sz: 0.96, seed: 83, vein: true },
            { pos: [-0.26, 1.86, 0.06], r: 0.095, sx: 1.0, sy: 0.92, sz: 1.05, seed: 97, vein: true },
            { pos: [0.22, 1.88, -0.06], r: 0.09, sx: 1.05, sy: 0.88, sz: 0.92, seed: 109, vein: true }
        ];
        for (const [idx, o] of oreSpecs.entries()) {
            const rawBlob = makeSmoothBlob(o.r * S, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.3, scaleX: o.sx, scaleY: o.sy, scaleZ: o.sz, seed: o.seed });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
            const rock = makeMesh(`hopper_ore_chunk_${idx + 1}`, rockGeo, o.vein ? matVein : matOre);
            rock.position.set(o.pos[0] * S, o.pos[1] * S, o.pos[2] * S);
            animGroup.add(rock);
            rockGeo.dispose();
        }
    }

    // 9. Optional Structure Knob B: Asymmetric Side Dust-Extraction Conduit & Manual Valve Wheel (`hasSideConduit`)
    if (hasSideConduit) {
        const pipePts = [
            [L.binTopHalfW - 0.08 * S, L.binTopY - 0.24 * S, -0.22 * S],
            [L.binTopHalfW + 0.14 * S, L.binTopY - 0.26 * S, -0.22 * S],
            [L.binTopHalfW + 0.16 * S, L.throatY + 0.22 * S, -0.22 * S],
            [L.legSpanX + 0.18 * S, L.baseH + 0.34 * S, -0.22 * S],
            [L.legSpanX - 0.02 * S, L.baseH + 0.34 * S, -0.22 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('hopper_dust_conduit', pipeGeo, matRoller)));
        pipeGeo.dispose();

        const collarGeo = makeLatheProfile([[0.05 * S, -0.028 * S], [0.102 * S, -0.028 * S], [0.102 * S, 0.028 * S], [0.05 * S, 0.028 * S]], 12);
        const cTop = makeMesh('hopper_conduit_flange_top', collarGeo, matFrame);
        cTop.position.set(L.binTopHalfW + 0.15 * S, L.binTopY - 0.44 * S, -0.22 * S);
        const cMid = makeMesh('hopper_conduit_flange_mid', collarGeo, matFrame);
        cMid.position.set(L.legSpanX + 0.22 * S, L.throatY + 0.14 * S, -0.22 * S);
        animGroup.add(cTop, cMid);
        collarGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.binTopHalfW + 0.14 * S, L.binTopY - 0.11 * S, -0.22 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const stemGeo = makeLatheProfile([[0, -0.14 * S], [0.026 * S, -0.14 * S], [0.026 * S, 0.02 * S], [0, 0.02 * S]], 10);
        valvePivot.add(makeMesh('hopper_valve_stem', stemGeo, matFrame));
        stemGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.14 * S, 0.020 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('hopper_valve_rim', rimGeo, matValve));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.26 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('hopper_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('hopper_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.46 * S, L.throatY - 0.02 * S, -L.throatD * 0.5 - 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.46 * S, L.throatY - 0.02 * S, -L.throatD * 0.5 - 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, throatBox, motorBox], { name: 'col_hopper_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(chuteGroup, { name: 'col_hopper_chute', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
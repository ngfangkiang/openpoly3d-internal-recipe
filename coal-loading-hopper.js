// Asset: coal_loading_hopper | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial elevated steel coal loading hopper with rotary gate gear, hinged discharge chute, and access catwalk.
// Rig: rotary_mechanism (gear_pivot + rotor_pivot + chute_pivot) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'coal_loading_hopper',
    name: 'Coal Loading Hopper',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'bulk_loading', 'pipe_ports'],
    sceneTags: ['coal', 'hopper', 'mining', 'industrial', 'factory', 'chute', 'machinery', 'railway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_iron', options: ['industrial_iron', 'hazard_yellow', 'weathered_oxide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hopperHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasAccessLadder: { type: 'boolean', group: 'structure', default: true },
        hasCoalMound: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Iron Hopper', values: { colorway: 'industrial_iron', accentColor: '', hopperHeight: 1.0, hasAccessLadder: true, hasCoalMound: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Yard Hopper', values: { colorway: 'hazard_yellow', accentColor: '', hopperHeight: 0.85, hasAccessLadder: false, hasCoalMound: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coaling Tower', values: { colorway: 'weathered_oxide', accentColor: '', hopperHeight: 1.25, hasAccessLadder: true, hasCoalMound: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Loading', values: { colorway: 'industrial_iron', accentColor: '#FF9E2C', hopperHeight: 1.05, hasAccessLadder: true, hasCoalMound: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Hazard Bin', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', hopperHeight: 1.0, hasAccessLadder: false, hasCoalMound: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mine_ore_cart', 'industrial_conveyor_belt', 'steam_water_tower', 'heavy_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_iron', 'hazard_yellow', 'weathered_oxide'], 'industrial_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hopperHeight = clamp(options.hopperHeight, 0.85, 1.25, 1.0);
    const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
    const hasCoalMound = options.hasCoalMound !== undefined ? Boolean(options.hasCoalMound) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hopperHeight, hasAccessLadder, hasCoalMound, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_iron: { hopper: '#4B5563', frame: '#2E343D', gear: '#D4A24C', concrete: '#727A84', coal: '#1F2329', accent: '#E5A124', glow: '#FF9E2C' },
        hazard_yellow: { hopper: '#D99B26', frame: '#343A44', gear: '#C2CCD6', concrete: '#6E757E', coal: '#1D2127', accent: '#2A2F36', glow: '#00E5FF' },
        weathered_oxide: { hopper: '#7D4234', frame: '#3B3635', gear: '#D4A24C', concrete: '#7A7872', coal: '#222428', accent: '#C87F32', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = 1.24 * hopperHeight * S;
    const baseH = 0.16 * S;
    const deckY = baseH + legH;
    const funnelH = 0.64 * S;
    const binTopY = deckY + funnelH;
    const binWallH = 0.56 * S;
    const rimY = binTopY + binWallH;

    const L = strictLayout({
        S,
        hopperHeight,
        hasAccessLadder,
        hasCoalMound,
        baseH,
        legH,
        deckY,
        funnelH,
        binTopY,
        binWallH,
        rimY,
        legSpanX: 0.78 * S,
        legSpanZ: 0.68 * S,
        legSize: 0.14 * S,
        binW: 1.72 * S,
        binD: 1.52 * S,
        wallThick: 0.085 * S,
        throatW: 0.72 * S,
        throatD: 0.62 * S,
        throatY: deckY - 0.14 * S,
        rGear: 0.24 * S,
        rWheel: 0.19 * S,
        rFlange: 0.125 * S,
        rBeacon: 0.062 * S,
        chutePivotY: deckY - 0.20 * S,
        chutePivotZ: 0.24 * S,
        chuteLen: 0.76 * S,
        chuteW: 0.62 * S
    });

    const matHopper = makeMat('mat_hopper_shell', 'primary_surface', {
        color: pal.hopper, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_hopper_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_hopper_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_hopper_hardware', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matConcrete = makeMat('mat_hopper_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matCoal = makeMat('mat_hopper_coal', 'stone_mineral', {
        color: pal.coal, roughness: 0.72, metalness: 0.10, microKind: 'stone'
    });
    const matAccent = makeMat('mat_hopper_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.55
    });
    const matGlow = makeMat('mat_hopper_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFrontStencil = makeCanvasDecal('mat_hopper_front_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        const stripeW = 34;
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#1B1F25';
        for (let i = -2; i < 18; i++) {
            const x = i * stripeW * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 22, 34); ctx2d.lineTo(x - 22, 34);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 34); ctx2d.lineTo(x + stripeW, h - 34);
            ctx2d.lineTo(x + stripeW - 22, h); ctx2d.lineTo(x - 22, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D8DEE6';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 42, w - 28, h - 84);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COAL HOPPER 04', w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = '#F3B431';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('MAX LOAD 12T  •  CLEAR CHUTE', w * 0.5, h * 0.69, w - 56);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

    const matRearStencil = makeCanvasDecal('mat_hopper_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BULK FEED UNIT', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = '#D8DEE6';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SEC-B  //  400V DRIVE', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_hopper_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E5A124';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF4D4F';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hopper_shell) matByName.mat_hopper_shell.color.set(p.hopper);
        if (matByName.mat_hopper_frame) matByName.mat_hopper_frame.color.set(p.frame);
        if (matByName.mat_hopper_gear) matByName.mat_hopper_gear.color.set(p.gear);
        if (matByName.mat_hopper_hardware) matByName.mat_hopper_hardware.color.set(p.gear);
        if (matByName.mat_hopper_concrete) matByName.mat_hopper_concrete.color.set(p.concrete);
        if (matByName.mat_hopper_accent) matByName.mat_hopper_accent.color.set(p.accent);
        if (matByName.mat_hopper_beacon) {
            matByName.mat_hopper_beacon.color.set(g);
            setDayEmissive(matByName.mat_hopper_beacon, g, 0.32);
            setNightEmissive(matByName.mat_hopper_beacon, g, 1.65);
        }
        if (matByName.mat_hopper_gauge) {
            setDayEmissive(matByName.mat_hopper_gauge, g, 0.22);
            setNightEmissive(matByName.mat_hopper_gauge, g, 1.20);
        }
    });

    // 1. Concrete Foundation Plinths & Side Rail Curbs (open center bay for mine cart pass-through)
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.baseH, 0.36 * S, 0.025 * S, { segments: 2, smoothness: 2.5, taper: 0.86, taperAnchor: 'bottom' }));
    const legPlateGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSize, L.legH + 0.06 * S, L.legSize, 0.018 * S, 2, 2.55));
    const boltGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.038 * S, 0.008 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        const curb = makeMesh(`hopper_rail_curb_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.11 * S, L.legSpanZ * 2.0 + 0.12 * S, 0.02 * S, 2, 2.5), matConcrete);
        curb.position.set(sx * L.legSpanX, 0.055 * S, 0);
        animGroup.add(curb);

        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`hopper_footing_${tag}`, footingGeo, matConcrete));
            foot.position.set(sx * L.legSpanX, L.baseH * 0.5, sz * L.legSpanZ);
            animGroup.add(foot);

            const plate = makeMesh(`hopper_baseplate_${tag}`, legPlateGeo, matFrame);
            plate.position.set(sx * L.legSpanX, L.baseH + 0.014 * S, sz * L.legSpanZ);
            animGroup.add(plate);

            const leg = markNamedPart(makeMesh(`hopper_gantry_leg_${tag}`, legGeo, matFrame));
            leg.position.set(sx * L.legSpanX, L.baseH + L.legH * 0.5, sz * L.legSpanZ);
            animGroup.add(leg);

            const bolt = makeMesh(`hopper_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.legSpanX + 0.08 * S), L.baseH + 0.032 * S, sz * (L.legSpanZ + 0.08 * S));
            animGroup.add(bolt);
        }
    }
    footingGeo.dispose();
    legPlateGeo.dispose();
    legGeo.dispose();
    boltGeo.dispose();

    // Cross-bracing on left, right, and rear sides (front +Z kept open for loading bay)
    const braceBotY = L.baseH + 0.18 * S;
    const braceTopY = L.deckY - 0.14 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`hopper_side_brace_a_${sTag}`, [sx * L.legSpanX, braceBotY, -L.legSpanZ], [sx * L.legSpanX, braceTopY, L.legSpanZ], 0.026 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
        makeStrutBetween(`hopper_side_brace_b_${sTag}`, [sx * L.legSpanX, braceBotY, L.legSpanZ], [sx * L.legSpanX, braceTopY, -L.legSpanZ], 0.026 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
    }
    makeStrutBetween('hopper_rear_brace_a', [-L.legSpanX, braceBotY, -L.legSpanZ], [L.legSpanX, braceTopY, -L.legSpanZ], 0.028 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
    makeStrutBetween('hopper_rear_brace_b', [L.legSpanX, braceBotY, -L.legSpanZ], [-L.legSpanX, braceTopY, -L.legSpanZ], 0.028 * S, matFrame, { embed: 0.03 * S, parent: animGroup });

    // 2. Ring Girder Deck Frame & Corner Gussets
    const girderH = 0.16 * S;
    const girderFbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanX * 2 + 0.24 * S, girderH, 0.16 * S, 0.018 * S, 2, 2.55));
    const girderLrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, girderH, L.legSpanZ * 2 + 0.06 * S, 0.018 * S, 2, 2.55));
    for (const sz of [-1, 1]) {
        const gFb = markNamedPart(makeMesh(`hopper_girder_${sz > 0 ? 'front' : 'rear'}`, girderFbGeo, matFrame));
        gFb.position.set(0, L.deckY, sz * L.legSpanZ);
        animGroup.add(gFb);
    }
    for (const sx of [-1, 1]) {
        const gLr = markNamedPart(makeMesh(`hopper_girder_${sx > 0 ? 'left' : 'right'}`, girderLrGeo, matFrame));
        gLr.position.set(sx * L.legSpanX, L.deckY, 0);
        animGroup.add(gLr);
    }
    girderFbGeo.dispose();
    girderLrGeo.dispose();

    // 3. Inverted Pyramidal Hopper Funnel + Open-Top Upper Bin Walls + Stiffener Ribs
    const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.throatW, L.funnelH + 0.08 * S, L.throatD, 0.035 * S, {
        segments: 2, smoothness: 2.45, taper: L.binW / L.throatW, taperAnchor: 'bottom'
    }));
    const funnel = markNamedPart(makeMesh('hopper_taper_funnel', funnelGeo, matHopper));
    funnel.position.set(0, L.deckY + L.funnelH * 0.5 - 0.04 * S, 0);
    animGroup.add(funnel);
    funnelGeo.dispose();

    // Open-top upper bin walls (4 separate perimeter plates so top_down reveals true hopper cavity)
    const wallFbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW, L.binWallH, L.wallThick, 0.016 * S, 2, 2.55));
    const wallLrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.binWallH, L.binD - L.wallThick * 1.9, 0.016 * S, 2, 2.55));
    const binWallY = L.binTopY + L.binWallH * 0.5 - 0.02 * S;
    const frontWall = markNamedPart(makeMesh('hopper_wall_front', wallFbGeo, matHopper));
    frontWall.position.set(0, binWallY, L.binD * 0.5 - L.wallThick * 0.5);
    const rearWall = markNamedPart(makeMesh('hopper_wall_rear', wallFbGeo, matHopper));
    rearWall.position.set(0, binWallY, -(L.binD * 0.5 - L.wallThick * 0.5));
    const leftWall = markNamedPart(makeMesh('hopper_wall_left', wallLrGeo, matHopper));
    leftWall.position.set(L.binW * 0.5 - L.wallThick * 0.5, binWallY, 0);
    const rightWall = markNamedPart(makeMesh('hopper_wall_right', wallLrGeo, matHopper));
    rightWall.position.set(-(L.binW * 0.5 - L.wallThick * 0.5), binWallY, 0);
    animGroup.add(frontWall, rearWall, leftWall, rightWall);
    wallFbGeo.dispose();
    wallLrGeo.dispose();

    // Rolled top rim collar (4 stepped non-coplanar lip rails)
    const rimFbGeo = makeRoundedBox(L.binW + 0.08 * S, 0.068 * S, 0.115 * S, 0.016 * S, 2, 2.55);
    const rimLrGeo = makeRoundedBox(0.115 * S, 0.068 * S, L.binD - 0.14 * S, 0.016 * S, 2, 2.55);
    for (const sz of [-1, 1]) {
        const rimFb = makeMesh(`hopper_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFbGeo, matFrame);
        rimFb.position.set(0, L.rimY, sz * (L.binD * 0.5 - 0.02 * S));
        animGroup.add(rimFb);
    }
    for (const sx of [-1, 1]) {
        const rimLr = makeMesh(`hopper_top_rim_${sx > 0 ? 'l' : 'r'}`, rimLrGeo, matFrame);
        rimLr.position.set(sx * (L.binW * 0.5 - 0.02 * S), L.rimY, 0);
        animGroup.add(rimLr);
    }
    rimFbGeo.dispose();
    rimLrGeo.dispose();

    // External vertical stiffener ribs around all 4 bin walls
    const ribFbGeo = makeRoundedBox(0.055 * S, L.binWallH * 0.88, 0.045 * S, 0.008 * S, 1, 2.6);
    const ribLrGeo = makeRoundedBox(0.045 * S, L.binWallH * 0.88, 0.055 * S, 0.008 * S, 1, 2.6);
    for (const rx of [-0.58 * S, 0.58 * S]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`hopper_rib_fb_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'l' : 'r'}`, ribFbGeo, matFrame);
            rib.position.set(rx, binWallY, sz * (L.binD * 0.5 + 0.014 * S));
            animGroup.add(rib);
        }
    }
    for (const rz of [-0.42 * S, 0.42 * S]) {
        for (const sx of [-1, 1]) {
            const rib = makeMesh(`hopper_rib_lr_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, ribLrGeo, matFrame);
            rib.position.set(sx * (L.binW * 0.5 + 0.014 * S), binWallY, rz);
            animGroup.add(rib);
        }
    }
    ribFbGeo.dispose();
    ribLrGeo.dispose();

    // Front & Rear Stencil Decals on bin walls
    mountSurfaceDecal('hopper_front_decal', frontWall, matFrontStencil, [0.96 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('hopper_rear_decal', rearWall, matRearStencil, [0.88 * S, 0.40 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Lower Discharge Gate Collar, Articulated Chute & Rotary Drive Mechanism
    const gateCollar = markNamedPart(makeMesh('hopper_gate_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.throatW + 0.10 * S, 0.24 * S, L.throatD + 0.10 * S, 0.025 * S, 2, 2.55)), matFrame));
    gateCollar.position.set(0, L.throatY, 0);
    animGroup.add(gateCollar);

    // Rotary Drive Gearbox & Spinning Primary Gear on +X side of gate housing
    const gearBox = markNamedPart(makeMesh('hopper_drive_gearbox', makeRoundedBox(0.24 * S, 0.28 * S, 0.30 * S, 0.022 * S, 2, 2.55), matFrame));
    gearBox.position.set(L.throatW * 0.5 + 0.12 * S, L.throatY, 0.04 * S);
    animGroup.add(gearBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.throatW * 0.5 + 0.29 * S, L.throatY, 0.04 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hopper_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.065 * S], [0.085 * S, -0.065 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('hopper_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // Manual Gate Handwheel (`rotor_pivot`) on -X side of gate housing
    const wheelShaftGeo = makeLatheProfile([[0, -0.14 * S], [0.036 * S, -0.14 * S], [0.036 * S, 0.14 * S], [0, 0.14 * S]], 10);
    wheelShaftGeo.rotateZ(-Math.PI * 0.5);
    const wheelShaft = makeMesh('hopper_handwheel_shaft', wheelShaftGeo, matFrame);
    wheelShaft.position.set(-(L.throatW * 0.5 + 0.11 * S), L.throatY, 0.04 * S);
    animGroup.add(wheelShaft);
    wheelShaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-(L.throatW * 0.5 + 0.24 * S), L.throatY, 0.04 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 18);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hopper_handwheel_rim', wheelRimGeo, matGear)));
    wheelRimGeo.dispose();
    const spokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.92, 0.024 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('hopper_handwheel_spoke_1', spokeGeo, matFrame);
    const sp2 = makeMesh('hopper_handwheel_spoke_2', spokeGeo, matFrame);
    sp2.rotation.x = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Articulated Discharge Chute (`chute_pivot` -> `chute_tilt_offset`)
    const chutePivot = markNamedPart(mountPivotAtLocal('chute_pivot', animGroup, [0, L.chutePivotY, L.chutePivotZ], {
        role: 'hinge_chute', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
    }));
    const chuteOffset = makeOffsetGroup(chutePivot, 'chute_tilt_offset', { rot: [0.42, 0, 0], pos: [0, 0, 0] });

    const chuteFloor = markNamedPart(makeMesh('hopper_chute_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, 0.048 * S, L.chuteLen, 0.012 * S, 2, 2.55)), matHopper));
    chuteFloor.position.set(0, -0.024 * S, L.chuteLen * 0.44);
    chuteOffset.add(chuteFloor);

    const chuteSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.18 * S, L.chuteLen, 0.010 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        const cSide = makeMesh(`hopper_chute_side_${sx > 0 ? 'l' : 'r'}`, chuteSideGeo, matAccent);
        cSide.position.set(sx * (L.chuteW * 0.5 - 0.022 * S), 0.072 * S, L.chuteLen * 0.44);
        chuteOffset.add(cSide);
    }
    chuteSideGeo.dispose();

    const chuteLip = makeMesh('hopper_chute_lip', makeRoundedBox(L.chuteW + 0.03 * S, 0.04 * S, 0.06 * S, 0.010 * S, 1, 2.5), matBrass);
    chuteLip.position.set(0, -0.028 * S, L.chuteLen * 0.92);
    chuteOffset.add(chuteLip);

    // 5. Hero Asymmetry #1: Side Electrical Control Box, Circular Gauge, Conduit & Work Beacon (-X front leg)
    const ctrlX = -(L.legSpanX + 0.14 * S);
    const ctrlY = L.baseH + L.legH * 0.52;
    const ctrlZ = L.legSpanZ + 0.02 * S;
    const ctrlBox = markNamedPart(makeMesh('hopper_control_box', makeRecessedPanel(0.26 * S, 0.38 * S, 0.20 * S, 0.03 * S, 0.025 * S, 0.010 * S, { face: '+z' }), matFrame));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    mountSurfaceDecal('hopper_load_gauge', ctrlBox, matGauge, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });
    const gaugeRimGeo = new THREE.TorusGeometry(0.074 * S, 0.011 * S, 8, 16);
    const gaugeRim = makeMesh('hopper_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(ctrlX, ctrlY + 0.06 * S, ctrlZ + 0.104 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const leverBase = makeMesh('hopper_switch_base', makeRoundedBox(0.12 * S, 0.055 * S, 0.035 * S, 0.008 * S, 1, 2.5), matAccent);
    leverBase.position.set(ctrlX, ctrlY - 0.095 * S, ctrlZ + 0.102 * S);
    animGroup.add(leverBase);

    const beaconBase = makeMesh('hopper_beacon_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 10), matFrame);
    beaconBase.position.set(ctrlX, ctrlY + 0.19 * S, ctrlZ);
    const beaconDome = markNamedPart(makeMesh('hopper_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beaconDome.position.set(ctrlX, ctrlY + 0.252 * S, ctrlZ);
    animGroup.add(beaconBase, beaconDome);

    const conduitGeo = makeTaperedTube([
        [ctrlX + 0.08 * S, ctrlY + 0.14 * S, ctrlZ - 0.04 * S],
        [ctrlX + 0.12 * S, L.deckY - 0.10 * S, ctrlZ - 0.06 * S],
        [-(L.throatW * 0.5 + 0.06 * S), L.throatY + 0.08 * S, 0.06 * S]
    ], 0.022 * S, 10, 8);
    animGroup.add(makeMesh('hopper_power_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // Under-girder work light bar illuminating the loading bay
    const lampHousing = makeMesh('hopper_bay_lamp_housing', makeRoundedBox(0.32 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5), matFrame);
    lampHousing.position.set(0, L.deckY - 0.095 * S, L.legSpanZ - 0.02 * S);
    const lampLens = makeMesh('hopper_bay_lamp_lens', makeRoundedBox(0.24 * S, 0.026 * S, 0.05 * S, 0.006 * S, 1, 2.5), matGlow, false);
    lampLens.position.set(0, L.deckY - 0.122 * S, L.legSpanZ - 0.02 * S);
    animGroup.add(lampHousing, lampLens);

    // 6. Standard Industrial Pipe Flanges (`port_a`, `port_b`) for dust extraction / pneumatic shaker
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.155 * S, 0], [0.155 * S, 0.036 * S],
        [L.rFlange, 0.036 * S], [L.rFlange, 0.18 * S], [0.085 * S, 0.18 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('hopper_dust_port_rear', flangeGeo, matFrame));
    portA.rotation.x = -Math.PI * 0.5;
    portA.position.set(-0.42 * S, L.deckY + 0.24 * S, -(L.binD * 0.42));
    const portB = markNamedPart(makeMesh('hopper_shaker_port_side', flangeGeo, matFrame));
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(-(L.binW * 0.44), L.deckY + 0.24 * S, -0.22 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // 7. Structure Knob #1: Side Access Ladder & Top Inspection Catwalk (`hasAccessLadder`)
    if (hasAccessLadder) {
        const ladX = L.legSpanX + 0.18 * S;
        const ladZ0 = -0.34 * S;
        const ladZ1 = 0.02 * S;
        const ladH = L.binTopY + 0.12 * S;
        const railGeo = makeRoundedBox(0.032 * S, ladH, 0.032 * S, 0.008 * S, 1, 2.6);
        for (const lz of [ladZ0, ladZ1]) {
            const rail = makeMesh(`hopper_ladder_rail_${lz > 0 ? 'f' : 'b'}`, railGeo, matAccent);
            rail.position.set(ladX, ladH * 0.5 + 0.02 * S, lz);
            animGroup.add(rail);
            makeStrutBetween(`hopper_ladder_mount_${lz > 0 ? 'f' : 'b'}`, [L.legSpanX, L.deckY, lz], [ladX, L.deckY, lz], 0.020 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        }
        railGeo.dispose();

        const rungCount = 6;
        const rungGeo = makeRoundedBox(0.026 * S, 0.026 * S, (ladZ1 - ladZ0) + 0.02 * S, 0.008 * S, 1, 2.6);
        for (let i = 0; i < rungCount; i++) {
            const ry = 0.26 * S + (i / (rungCount - 1)) * (L.binTopY - 0.34 * S);
            const rung = makeMesh(`hopper_ladder_rung_${i + 1}`, rungGeo, matBrass);
            rung.position.set(ladX, ry, (ladZ0 + ladZ1) * 0.5);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        // Top side inspection catwalk deck + guardrails along +X rim
        const walkX = L.binW * 0.5 + 0.24 * S;
        const walkY = L.binTopY + 0.04 * S;
        const walkDeck = markNamedPart(makeMesh('hopper_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.055 * S, 1.18 * S, 0.012 * S, 2, 2.55)), matFrame));
        walkDeck.position.set(walkX, walkY, -0.06 * S);
        animGroup.add(walkDeck);

        makeStrutBetween('hopper_catwalk_brace_f', [L.legSpanX, L.deckY, 0.42 * S], [walkX + 0.14 * S, walkY - 0.02 * S, 0.42 * S], 0.024 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
        makeStrutBetween('hopper_catwalk_brace_b', [L.legSpanX, L.deckY, -0.52 * S], [walkX + 0.14 * S, walkY - 0.02 * S, -0.52 * S], 0.024 * S, matFrame, { embed: 0.025 * S, parent: animGroup });

        const postH = 0.54 * S;
        const postGeo = makeRoundedBox(0.032 * S, postH, 0.032 * S, 0.008 * S, 1, 2.6);
        for (const pz of [-0.58 * S, 0.46 * S]) {
            const post = makeMesh(`hopper_rail_post_${pz > 0 ? 'f' : 'b'}`, postGeo, matAccent);
            post.position.set(walkX + 0.19 * S, walkY + postH * 0.5, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRail = makeMesh('hopper_catwalk_handrail', makeRoundedBox(0.034 * S, 0.034 * S, 1.10 * S, 0.008 * S, 1, 2.6), matAccent);
        topRail.position.set(walkX + 0.19 * S, walkY + postH, -0.06 * S);
        const midRail = makeMesh('hopper_catwalk_midrail', makeRoundedBox(0.026 * S, 0.026 * S, 1.10 * S, 0.006 * S, 1, 2.6), matAccent);
        midRail.position.set(walkX + 0.19 * S, walkY + postH * 0.54, -0.06 * S);
        animGroup.add(topRail, midRail);
    }

    // 8. Structure Knob #2: Heaped Faceted Coal Mound + Chute Coal Lumps (`hasCoalMound`)
    if (hasCoalMound) {
        const moundRaw = makeSmoothBlob(0.68 * S, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.8, scaleX: 1.12, scaleY: 0.56, scaleZ: 0.96, seed: 107 });
        const moundGeo = bakeConvexEdgeHighlight(makeFaceted(moundRaw, true), 0.10, 0.28);
        const coalMound = markNamedPart(makeMesh('hopper_coal_mound', moundGeo, matCoal));
        coalMound.position.set(0, L.rimY - 0.12 * S, 0);
        animGroup.add(coalMound);
        moundGeo.dispose();

        const lumpGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11 * S, 0), true), 0.12, 0.26);
        const crestOffsets = [
            [-0.28, 0.16, 0.18, 1.15], [0.22, 0.21, -0.14, 1.25], [0.02, 0.27, 0.04, 1.30],
            [-0.38, 0.08, -0.26, 0.95], [0.36, 0.10, 0.24, 1.05], [-0.08, 0.18, -0.34, 1.0],
            [0.14, 0.14, 0.32, 0.92]
        ];
        crestOffsets.forEach(([ox, oy, oz, sc], idx) => {
            const lump = makeMesh(`hopper_coal_chunk_${idx + 1}`, lumpGeo, matCoal);
            lump.position.set(ox * S, L.rimY - 0.06 * S + oy * S, oz * S);
            lump.scale.set(sc, sc * 0.78, sc * 0.92);
            lump.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI * 2, (rand() - 0.5) * 0.7);
            animGroup.add(lump);
        });

        // Coal lumps sliding down the articulated discharge chute
        const chuteLumps = [[-0.10, 0.055, 0.26, 0.72], [0.11, 0.052, 0.42, 0.68], [-0.02, 0.048, 0.58, 0.62]];
        chuteLumps.forEach(([cx, cy, cz, sc], idx) => {
            const cLump = makeMesh(`hopper_chute_coal_${idx + 1}`, lumpGeo, matCoal);
            cLump.position.set(cx * S, cy * S, cz * S);
            cLump.scale.set(sc, sc * 0.74, sc * 0.88);
            cLump.rotation.set(rand() * 0.8, rand() * Math.PI * 2, rand() * 0.8);
            chuteOffset.add(cLump);
        });
        lumpGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.42 * S, L.deckY + 0.24 * S, -(L.binD * 0.42 + 0.18 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.binW * 0.44 + 0.18 * S), L.deckY + 0.24 * S, -0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('chute_output', chuteOffset, [0, 0.02 * S, L.chuteLen * 0.95], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([funnel, frontWall, rearWall, leftWall, rightWall], { name: 'col_hopper_bin', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({ name: 'col_gantry_left', type: 'box', parentNode: animGroup, center: [L.legSpanX, L.deckY * 0.5, 0], halfExtents: [0.22 * S, L.deckY * 0.5, L.legSpanZ + 0.18 * S], layer: 'mechanism' });
    addCollider({ name: 'col_gantry_right', type: 'box', parentNode: animGroup, center: [-L.legSpanX, L.deckY * 0.5, 0], halfExtents: [0.22 * S, L.deckY * 0.5, L.legSpanZ + 0.18 * S], layer: 'mechanism' });
    addAutoCollider(chuteOffset, { name: 'col_discharge_chute', type: 'box', parentNode: chuteOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: car_wash_tunnel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (3 counter-rotating brush pivots)
// Features: Drive-through bay, panoramic side windows, soap spray arch, air-dryer blowers, pay kiosk & utility manifold

export const meta = {
    id: 'car_wash_tunnel',
    name: 'Automated Car Wash Tunnel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'drive_through_bay', 'pipe_ports', 'night_signage'],
    sceneTags: ['car_wash', 'tunnel', 'machinery', 'factory', 'automotive', 'city_service', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_express', options: ['aqua_express', 'retro_bubble', 'eco_foam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tunnelLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        brushTiers: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasDryerAndKiosk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aqua Express Tunnel', values: { colorway: 'aqua_express', accentColor: '', tunnelLength: 5.4, brushTiers: 6, hasDryerAndKiosk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Eco Wash', values: { colorway: 'eco_foam', accentColor: '', tunnelLength: 4.6, brushTiers: 4, hasDryerAndKiosk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Retro Superwash', values: { colorway: 'retro_bubble', accentColor: '', tunnelLength: 6.2, brushTiers: 8, hasDryerAndKiosk: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Night Wash', values: { colorway: 'aqua_express', accentColor: '#00E5FF', tunnelLength: 5.8, brushTiers: 6, hasDryerAndKiosk: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Retro Bay', values: { colorway: 'retro_bubble', accentColor: '#FF9E2C', tunnelLength: 5.0, brushTiers: 8, hasDryerAndKiosk: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['automated_tire_inflator', 'self_serve_vacuum_station', 'foam_cannon_gantry', 'city_gas_station_canopy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_express', 'retro_bubble', 'eco_foam'], 'aqua_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tunnelLength = clamp(options.tunnelLength, 4.6, 6.2, 5.4);
    const brushTiers = clampInt(options.brushTiers, 4, 8, 6);
    const hasDryerAndKiosk = options.hasDryerAndKiosk !== undefined ? Boolean(options.hasDryerAndKiosk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tunnelLength, brushTiers, hasDryerAndKiosk, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aqua_express: {
            body: '#EEF4FA', trim: '#1E78D6', brush: '#24C4E8', brushAlt: '#FF5E7E',
            concrete: '#3B424D', floor: '#2B3038', steel: '#B8C4D0', darkMetal: '#343B44',
            rubber: '#23272E', hazard: '#F2B830', glow: '#00E5FF', glass: '#8FD3F4'
        },
        retro_bubble: {
            body: '#F5EDE0', trim: '#D13B48', brush: '#F2B233', brushAlt: '#2F80ED',
            concrete: '#454348', floor: '#2E2D33', steel: '#C2CDD8', darkMetal: '#383840',
            rubber: '#242429', hazard: '#F5C43D', glow: '#32E6B5', glass: '#9ADBF5'
        },
        eco_foam: {
            body: '#EAF3EE', trim: '#278A56', brush: '#2EB8A6', brushAlt: '#7CD957',
            concrete: '#3C4642', floor: '#29322F', steel: '#B4C3CC', darkMetal: '#313C38',
            rubber: '#212926', hazard: '#E8B838', glow: '#52F27E', glass: '#92E0D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_express;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tunnelW: 4.10 * S,
        tunnelH: 3.15 * S,
        tunnelD: tunnelLength * S,
        slabW: 5.10 * S,
        slabH: 0.18 * S,
        slabD: (tunnelLength + 1.05) * S,
        wallThick: 0.30 * S,
        wallInnerX: 1.75 * S,
        wallCenterX: 1.90 * S,
        curbH: 0.56 * S,
        roofThick: 0.24 * S,
        roofOverhangX: 0.24 * S,
        roofOverhangZ: 0.22 * S,
        rBrushTop: 0.40 * S,
        topBrushLen: 2.38 * S,
        topBrushY: 2.26 * S,
        topBrushZ: 0.35 * S,
        rBrushSide: 0.42 * S,
        sideBrushH: 1.84 * S,
        sideBrushX: 1.06 * S,
        sideBrushY: 1.32 * S,
        sideBrushZ: -0.65 * S,
        sprayArchZ: (tunnelLength * 0.5 - 0.65) * S,
        dryerArchZ: -(tunnelLength * 0.5 - 0.68) * S,
        rTank: 0.26 * S,
        rGauge: 0.13 * S,
        rPipe: 0.055 * S
    });

    const matConcrete = makeMat('mat_wash_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matFloor = makeMat('mat_wash_floor', 'stone_mineral', {
        color: pal.floor, roughness: 0.86, metalness: 0.04
    });
    const matRubber = makeMat('mat_wash_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matBody = makeMat('mat_wash_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_wash_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.14
    });
    const matHazard = makeMat('mat_wash_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matBrushX = makeMat('mat_wash_brush_top', 'cloth_accent', {
        color: pal.brush, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_x'
    });
    const matBrushY = makeMat('mat_wash_brush_side', 'cloth_accent', {
        color: pal.brushAlt, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_wash_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_wash_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_wash_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wash_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalGreen = makeMat('mat_wash_signal_go', 'emissive_core', {
        color: '#34E878', roughness: 0.14, metalness: 0.04,
        emissive: '#34E878', emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: '#34E878', dayEmissiveIntensity: 0.45,
        nightEmissive: '#34E878', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_express;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wash_body) matByName.mat_wash_body.color.set(p.body);
        if (matByName.mat_wash_trim) matByName.mat_wash_trim.color.set(p.trim);
        if (matByName.mat_wash_brush_top) matByName.mat_wash_brush_top.color.set(p.brush);
        if (matByName.mat_wash_brush_side) matByName.mat_wash_brush_side.color.set(p.brushAlt);
        if (matByName.mat_wash_concrete) matByName.mat_wash_concrete.color.set(p.concrete);
        if (matByName.mat_wash_floor) matByName.mat_wash_floor.color.set(p.floor);
        if (matByName.mat_wash_glow) {
            matByName.mat_wash_glow.color.set(g);
            setDayEmissive(matByName.mat_wash_glow, g, 0.28);
            setNightEmissive(matByName.mat_wash_glow, g, 1.55);
        }
    });

    // ---- 1. Concrete Foundation Apron, Drainage Grates & Wheel Conveyor ----
    const floorGroup = makeGroup('wash_floor_group');
    animGroup.add(floorGroup);

    const baseSlab = markNamedPart(makeMesh('wash_base_slab', makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.04 * S, 2, 2.4), matConcrete));
    baseSlab.position.set(0, L.slabH * 0.5, 0);
    floorGroup.add(baseSlab);

    const driveDeck = makeMesh('wash_drive_lane', makeRoundedBox(L.wallInnerX * 2 - 0.14 * S, 0.03 * S, L.slabD - 0.16 * S, 0.01 * S, 1, 2.5), matFloor);
    driveDeck.position.set(0, L.slabH + 0.008 * S, 0);
    floorGroup.add(driveDeck);

    // Wheel conveyor track (driver-left side +X) & central steel drainage grates
    const conveyorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, L.tunnelD + 0.42 * S, 0.018 * S, 2, 2.5));
    for (const rx of [0.58 * S, 1.06 * S]) {
        const rail = makeMesh(`wash_conveyor_rail_${rx > 0.8 * S ? 'outer' : 'inner'}`, conveyorRailGeo, matHazard);
        rail.position.set(rx, L.slabH + 0.065 * S, 0);
        floorGroup.add(rail);
    }
    conveyorRailGeo.dispose();

    const chainBed = makeMesh('wash_conveyor_chain_bed', makeRoundedBox(0.38 * S, 0.036 * S, L.tunnelD + 0.32 * S, 0.008 * S, 1, 2.6), matDarkMetal);
    chainBed.position.set(0.82 * S, L.slabH + 0.028 * S, 0);
    floorGroup.add(chainBed);

    const grateGeo = makeRoundedBox(0.76 * S, 0.032 * S, 0.54 * S, 0.008 * S, 1, 2.5);
    for (let gi = -2; gi <= 2; gi++) {
        const grate = makeMesh(`wash_drain_grate_${gi + 3}`, grateGeo, matSteel);
        grate.position.set(-0.32 * S, L.slabH + 0.025 * S, gi * (L.tunnelD * 0.19));
        floorGroup.add(grate);
    }
    grateGeo.dispose();

    // Rubber wheel guide bumpers along both inner curbs
    const bumperGeo = makeRoundedBox(0.11 * S, 0.14 * S, L.tunnelD - 0.12 * S, 0.025 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const bmp = makeMesh(`wash_curb_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        bmp.position.set(sgn * (L.wallInnerX - 0.04 * S), L.slabH + 0.08 * S, 0);
        floorGroup.add(bmp);
    }
    bumperGeo.dispose();

    // ---- 2. Left & Right Structural Side Walls + Panoramic Observation Windows ----
    const wallBaseY = L.slabH - 0.015 * S;
    const wallTopY = wallBaseY + L.tunnelH;
    const sideGroups = { l: makeGroup('wash_wall_l_group'), r: makeGroup('wash_wall_r_group') };
    animGroup.add(sideGroups.l, sideGroups.r);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.04 * S, L.curbH, L.tunnelD, 0.03 * S, 2, 2.45));
    const headerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.04 * S, 0.44 * S, L.tunnelD, 0.03 * S, 2, 2.45));
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.08 * S, L.tunnelH, 0.34 * S, 0.035 * S, 2, 2.45));
    const winBayLen = (L.tunnelD - 1.18 * S) * 0.5;
    const winBayH = L.tunnelH - L.curbH - 0.44 * S + 0.04 * S;
    const winCenterY = wallBaseY + L.curbH + (L.tunnelH - L.curbH - 0.44 * S) * 0.5;
    const winGlassGeo = makeRoundedBox(0.036 * S, winBayH - 0.24 * S, winBayLen - 0.22 * S, 0.006 * S, 1, 2.6);
    const mullionGeo = makeRoundedBox(0.065 * S, 0.055 * S, winBayLen - 0.16 * S, 0.01 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grp = sideGroups[tag];
        const wx = sgn * L.wallCenterX;

        const curb = markNamedPart(makeMesh(`wash_side_curb_${tag}`, curbGeo, matBody));
        curb.position.set(wx, wallBaseY + L.curbH * 0.5, 0);
        grp.add(curb);

        const header = makeMesh(`wash_side_header_${tag}`, headerBeamGeo, matBody);
        header.position.set(wx, wallTopY - 0.22 * S, 0);
        grp.add(header);

        for (const [ci, cz] of [[1, L.tunnelD * 0.5 - 0.18 * S], [2, 0], [3, -(L.tunnelD * 0.5 - 0.18 * S)]]) {
            const col = makeMesh(`wash_col_${tag}_${ci}`, colGeo, matBody);
            col.position.set(wx, wallBaseY + L.tunnelH * 0.5, cz);
            grp.add(col);
        }

        // Twin panoramic recessed window frames per side
        const frameGeo = makeRecessedPanel(L.wallThick - 0.04 * S, winBayH, winBayLen, 0.10 * S, 0.10 * S, 0.018 * S, {
            upAxis: sgn > 0 ? '+x' : '-x', omitBack: true
        });
        for (const [bi, bz] of [[1, L.tunnelD * 0.25 - 0.04 * S], [2, -(L.tunnelD * 0.25 - 0.04 * S)]]) {
            const wf = makeMesh(`wash_win_frame_${tag}_${bi}`, frameGeo, matTrim);
            wf.position.set(wx, winCenterY, bz);
            grp.add(wf);

            const wg = makeMesh(`wash_win_glass_${tag}_${bi}`, winGlassGeo, matGlass, false);
            wg.position.set(wx, winCenterY, bz);
            grp.add(wg);

            const mul = makeMesh(`wash_win_mullion_${tag}_${bi}`, mullionGeo, matSteel);
            mul.position.set(wx, winCenterY, bz);
            grp.add(mul);
        }
        frameGeo.dispose();

        // Exterior horizontal accent stripe along curb
        const stripe = makeMesh(`wash_curb_stripe_${tag}`, makeRoundedBox(0.03 * S, 0.11 * S, L.tunnelD - 0.08 * S, 0.008 * S, 1, 2.5), matTrim);
        stripe.position.set(wx + sgn * (L.wallThick * 0.5 + 0.025 * S), wallBaseY + L.curbH * 0.58, 0);
        grp.add(stripe);
    }
    curbGeo.dispose();
    headerBeamGeo.dispose();
    colGeo.dispose();
    winGlassGeo.dispose();
    mullionGeo.dispose();

    // ---- 3. Overhead Roof Canopy, Portal Marquees & Rooftop Mechanical Deck ----
    const roofGroup = makeGroup('wash_roof_group');
    animGroup.add(roofGroup);

    const roofW = L.tunnelW + L.roofOverhangX * 2;
    const roofD = L.tunnelD + L.roofOverhangZ * 2;
    const roofDeckY = wallTopY + L.roofThick * 0.5 - 0.02 * S;

    const roofDeck = markNamedPart(makeMesh('wash_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofThick, roofD, 0.045 * S, 2, 2.4)), matBody));
    roofDeck.position.set(0, roofDeckY, 0);
    roofGroup.add(roofDeck);

    // Vibrant fascia collar stepped outward around roof perimeter
    const frontFascia = markNamedPart(makeMesh('wash_front_marquee', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.08 * S, 0.72 * S, 0.26 * S, 0.04 * S, 2, 2.4)), matTrim));
    frontFascia.position.set(0, roofDeckY + 0.26 * S, roofD * 0.5 + 0.04 * S);
    roofGroup.add(frontFascia);

    const rearFascia = markNamedPart(makeMesh('wash_rear_marquee', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.08 * S, 0.64 * S, 0.24 * S, 0.04 * S, 2, 2.4)), matTrim));
    rearFascia.position.set(0, roofDeckY + 0.22 * S, -(roofD * 0.5 + 0.04 * S));
    roofGroup.add(rearFascia);

    const sideFasciaGeo = makeRoundedBox(0.14 * S, 0.28 * S, roofD - 0.16 * S, 0.025 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const sf = makeMesh(`wash_side_fascia_${sgn > 0 ? 'l' : 'r'}`, sideFasciaGeo, matTrim);
        sf.position.set(sgn * (roofW * 0.5 + 0.02 * S), roofDeckY + 0.08 * S, 0);
        roofGroup.add(sf);
    }
    sideFasciaGeo.dispose();

    // Localized LED under-marquee light bars (+Z entrance & -Z exit)
    const ledBarGeo = makeRoundedBox(L.wallInnerX * 1.85, 0.065 * S, 0.08 * S, 0.018 * S, 1, 2.5);
    const frontLed = makeMesh('wash_front_led_strip', ledBarGeo, matGlow, false);
    frontLed.position.set(0, wallTopY - 0.06 * S, roofD * 0.5 + 0.05 * S);
    const rearLed = makeMesh('wash_rear_led_strip', ledBarGeo, matGlow, false);
    rearLed.position.set(0, wallTopY - 0.06 * S, -(roofD * 0.5 + 0.05 * S));
    roofGroup.add(frontLed, rearLed);
    ledBarGeo.dispose();

    // 512px Front & Rear Marquee Decals
    const matFrontSign = makeCanvasDecal('mat_wash_front_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        for (const [bx, by, br] of [[56, 46, 18], [86, 82, 11], [456, 44, 18], [428, 84, 12]]) {
            ctx2d.fillStyle = 'rgba(255,255,255,0.28)';
            ctx2d.beginPath(); ctx2d.arc(bx, by, br, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#FFFFFF'; ctx2d.lineWidth = 3; ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXPRESS CAR WASH', w * 0.5, h * 0.44, w - 130);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('DRIVE IN SLOWLY  ·  NEUTRAL GEAR', w * 0.5, h * 0.78, w - 120);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('wash_front_sign_decal', frontFascia, matFrontSign, [roofW * 0.84, 0.56 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: roofGroup });

    const matRearSign = makeCanvasDecal('mat_wash_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXIT  ·  SPARKLING CLEAN', w * 0.5, h * 0.45, w - 80);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('WAIT FOR GREEN SIGNAL', w * 0.5, h * 0.78, w - 100);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45 });
    mountSurfaceDecal('wash_rear_sign_decal', rearFascia, matRearSign, [roofW * 0.76, 0.50 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: roofGroup });

    // Rooftop Mechanical Pump Housing, Ribs & Beacon (Top-Down Visual Polish)
    const roofTopY = roofDeckY + L.roofThick * 0.5;
    const roofRibGeo = makeRoundedBox(roofW - 0.55 * S, 0.06 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let ri = -2; ri <= 2; ri++) {
        const rib = makeMesh(`wash_roof_rib_${ri + 3}`, roofRibGeo, matSteel);
        rib.position.set(0, roofTopY + 0.025 * S, ri * (L.tunnelD * 0.18));
        roofGroup.add(rib);
    }
    roofRibGeo.dispose();

    const hvacUnit = markNamedPart(makeMesh('wash_roof_pump_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.52 * S, 1.15 * S, 0.05 * S, 2, 2.45)), matDarkMetal));
    hvacUnit.position.set(-0.68 * S, roofTopY + 0.25 * S, -0.35 * S);
    roofGroup.add(hvacUnit);

    const hvacFanRing = makeMesh('wash_roof_fan_ring', makeLatheProfile([[0.22 * S, 0], [0.30 * S, 0], [0.30 * S, 0.09 * S], [0.22 * S, 0.09 * S]], 14), matSteel);
    hvacFanRing.position.set(-0.68 * S, roofTopY + 0.50 * S, -0.35 * S);
    roofGroup.add(hvacFanRing);

    const roofConduit = makeMesh('wash_roof_duct', makeRoundedBox(0.95 * S, 0.18 * S, 0.26 * S, 0.03 * S, 2, 2.45), matSteel);
    roofConduit.position.set(0.38 * S, roofTopY + 0.12 * S, -0.35 * S);
    roofGroup.add(roofConduit);

    const beaconBase = makeMesh('wash_roof_beacon_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 10), matDarkMetal);
    beaconBase.position.set(1.18 * S, roofTopY - 0.01 * S, 0.72 * S);
    const beaconDome = makeMesh('wash_roof_beacon_dome', new THREE.SphereGeometry(0.09 * S, 10, 8), matGlow, false);
    beaconDome.position.set(1.18 * S, roofTopY + 0.11 * S, 0.72 * S);
    roofGroup.add(beaconBase, beaconDome);

    // ---- 4. Entry Traffic Signal Light (+Z, -X Pillar) ----
    const sigX = -(L.wallCenterX + 0.08 * S);
    const sigY = wallBaseY + 2.15 * S;
    const sigZ = L.tunnelD * 0.5 + 0.18 * S;
    const sigBox = markNamedPart(makeMesh('wash_entry_signal_box', makeRoundedBox(0.24 * S, 0.52 * S, 0.20 * S, 0.03 * S, 2, 2.5), matDarkMetal));
    sigBox.position.set(sigX, sigY, sigZ);
    animGroup.add(sigBox);
    makeStrutBetween('wash_signal_bracket', [-(L.wallCenterX), sigY, L.tunnelD * 0.5], [sigX, sigY, sigZ], 0.03 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    const sigLensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0, 0.03 * S]], 12);
    sigLensGeo.rotateX(Math.PI * 0.5);
    const lensTop = makeMesh('wash_signal_lens_stop', sigLensGeo, matHazard);
    lensTop.position.set(sigX, sigY + 0.12 * S, sigZ + 0.095 * S);
    const lensBot = makeMesh('wash_signal_lens_go', sigLensGeo, matSignalGreen, false);
    lensBot.position.set(sigX, sigY - 0.12 * S, sigZ + 0.095 * S);
    animGroup.add(lensTop, lensBot);
    sigLensGeo.dispose();

    // ---- 5. Front Overhead Soap Spray Arch (Tubular Arch + 5 Nozzles) ----
    const archPts = [];
    const archHalfW = L.wallInnerX - 0.04 * S;
    const archTopY = wallTopY - 0.24 * S;
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        if (t <= 0.25) {
            const u = t / 0.25;
            archPts.push([-archHalfW, wallBaseY + 0.55 * S + u * (archTopY - wallBaseY - 0.95 * S), L.sprayArchZ]);
        } else if (t <= 0.75) {
            const ang = Math.PI - ((t - 0.25) / 0.5) * Math.PI;
            archPts.push([Math.cos(ang) * archHalfW, archTopY - 0.40 * S + Math.sin(ang) * 0.40 * S, L.sprayArchZ]);
        } else {
            const u = (t - 0.75) / 0.25;
            archPts.push([archHalfW, archTopY - 0.40 * S - u * (archTopY - wallBaseY - 0.95 * S), L.sprayArchZ]);
        }
    }
    const sprayArch = markNamedPart(makeMesh('wash_soap_spray_arch', makeTaperedTube(archPts, 0.055 * S, 24, 10, { capEnds: true }), matSteel));
    animGroup.add(sprayArch);

    const nozzleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.032 * S, -0.07 * S], [0.048 * S, -0.11 * S], [0, -0.11 * S]], 10);
    for (let ni = -2; ni <= 2; ni++) {
        const nx = ni * 0.56 * S;
        const noz = makeMesh(`wash_spray_nozzle_${ni + 3}`, nozzleGeo, matHazard);
        noz.position.set(nx, archTopY - 0.02 * S - Math.abs(ni) * 0.03 * S, L.sprayArchZ);
        noz.rotation.z = -ni * 0.14;
        animGroup.add(noz);
    }
    nozzleGeo.dispose();

    // ---- 6. Rotary Brush #1: Overhead Horizontal Top Roller (rotor_pivot, spinAxis: 'x') ----
    // Support yoke arms from ceiling down to roller axle ends
    const topArmX = L.topBrushLen * 0.5 + 0.09 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`wash_top_brush_arm_${tag}`, [sgn * topArmX, wallTopY - 0.06 * S, L.topBrushZ], [sgn * topArmX, L.topBrushY, L.topBrushZ], 0.055 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });
        const bearing = makeMesh(`wash_top_brush_bearing_${tag}`, makeRoundedBox(0.14 * S, 0.20 * S, 0.20 * S, 0.03 * S, 2, 2.5), matDarkMetal);
        bearing.position.set(sgn * topArmX, L.topBrushY, L.topBrushZ);
        animGroup.add(bearing);
    }
    const topMotor = makeMesh('wash_top_brush_motor', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.28 * S], [0.09 * S, 0.31 * S], [0, 0.31 * S]], 12), matTrim);
    topMotor.rotation.z = -Math.PI * 0.5;
    topMotor.position.set(topArmX + 0.04 * S, L.topBrushY, L.topBrushZ);
    animGroup.add(topMotor);

    const topBrushPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topBrushY, L.topBrushZ], {
        role: 'wash_top_brush', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const topAxleGeo = makeLatheProfile([[0, -topArmX], [0.065 * S, -topArmX], [0.065 * S, topArmX], [0, topArmX]], 12);
    topAxleGeo.rotateZ(-Math.PI * 0.5);
    topBrushPivot.add(makeMesh('wash_top_brush_axle', topAxleGeo, matSteel));
    topAxleGeo.dispose();

    const topDiscThick = (L.topBrushLen / brushTiers) * 0.84;
    const topCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rBrushTop, L.rBrushTop * 0.72, 0.44), topDiscThick, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    for (let ti = 0; ti < brushTiers; ti++) {
        const tx = -L.topBrushLen * 0.5 + (ti + 0.5) * (L.topBrushLen / brushTiers);
        const disc = makeMesh(`wash_top_bristle_tier_${ti + 1}`, topCogGeo, matBrushX);
        disc.position.set(tx, 0, 0);
        disc.rotation.x = (ti % 2) * (Math.PI / 10);
        topBrushPivot.add(disc);
    }
    topCogGeo.dispose();

    // ---- 7. Rotary Brushes #2 & #3: Left & Right Vertical Side Rollers (gear_pivot & ring_outer_pivot, spinAxis: 'y') ----
    const sideDiscThick = (L.sideBrushH / brushTiers) * 0.84;
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rBrushSide, L.rBrushSide * 0.70, 0.44), sideDiscThick, 0.018 * S, { axis: 'y', bevelSegments: 1 }));
    const sideAxleHalfH = L.sideBrushH * 0.5 + 0.14 * S;
    const sideAxleGeo = makeLatheProfile([[0, -sideAxleHalfH], [0.06 * S, -sideAxleHalfH], [0.06 * S, sideAxleHalfH], [0, sideAxleHalfH]], 12);
    const sideMotorGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.26 * S], [0.10 * S, 0.30 * S], [0, 0.30 * S]], 12);

    for (const [sgn, pivotName, rpm] of [[1, 'gear_pivot', 42], [-1, 'ring_outer_pivot', -42]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.sideBrushX;
        const armY = L.sideBrushY + L.sideBrushH * 0.5 + 0.16 * S;

        // Cantilever arm from side wall to brush top motor housing
        makeStrutBetween(`wash_side_brush_arm_${tag}`, [sgn * (L.wallCenterX - 0.05 * S), armY + 0.18 * S, L.sideBrushZ], [bx, armY, L.sideBrushZ], 0.06 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });
        const motor = makeMesh(`wash_side_brush_motor_${tag}`, sideMotorGeo, matTrim);
        motor.position.set(bx, armY - 0.02 * S, L.sideBrushZ);
        animGroup.add(motor);

        const sidePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [bx, L.sideBrushY, L.sideBrushZ], {
            role: `wash_side_brush_${tag}`, order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        sidePivot.add(makeMesh(`wash_side_brush_axle_${tag}`, sideAxleGeo, matSteel));
        for (let ti = 0; ti < brushTiers; ti++) {
            const ty = -L.sideBrushH * 0.5 + (ti + 0.5) * (L.sideBrushH / brushTiers);
            const disc = makeMesh(`wash_side_bristle_${tag}_${ti + 1}`, sideCogGeo, matBrushY);
            disc.position.set(0, ty, 0);
            disc.rotation.y = (ti % 2) * (Math.PI / 10);
            sidePivot.add(disc);
        }
    }
    sideCogGeo.dispose();
    sideAxleGeo.dispose();
    sideMotorGeo.dispose();

    // ---- 8. Exterior Utility Soap Tanks, Pipe Manifold & Circular Pressure Gauge (-X Exterior) ----
    const utilX = -(L.wallCenterX + L.wallThick * 0.5 + 0.32 * S);
    const tankBaseY = L.slabH - 0.015 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.92 * S], [L.rTank * 0.88, 1.04 * S],
        [L.rTank * 0.35, 1.08 * S], [L.rTank * 0.35, 1.18 * S], [0, 1.18 * S]
    ], 14);
    for (const [ti, tz, tMat] of [[1, 0.48 * S, matTrim], [2, -0.34 * S, matHazard]]) {
        const tank = markNamedPart(makeMesh(`wash_soap_tank_${ti}`, tankGeo, tMat));
        tank.position.set(utilX, tankBaseY, tz);
        animGroup.add(tank);
        makeStrutBetween(`wash_tank_pipe_${ti}`, [utilX, tankBaseY + 1.12 * S, tz], [-(L.wallCenterX), tankBaseY + 1.12 * S, tz], L.rPipe * 0.72, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    tankGeo.dispose();

    // Utility Control Box & Circular Lathe Pressure Gauge
    const utilBoxX = -(L.wallCenterX + L.wallThick * 0.5 + 0.14 * S);
    const utilBoxY = wallBaseY + 1.62 * S;
    const utilBox = makeMesh('wash_manifold_box', makeRoundedBox(0.28 * S, 0.44 * S, 0.56 * S, 0.03 * S, 2, 2.5), matDarkMetal);
    utilBox.position.set(utilBoxX, utilBoxY, 0.08 * S);
    animGroup.add(utilBox);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.05 * S], [0, 0.05 * S]], 16);
    gaugeBezelGeo.rotateZ(Math.PI * 0.5);
    const gaugeBezel = makeMesh('wash_pressure_gauge_bezel', gaugeBezelGeo, matSteel);
    gaugeBezel.position.set(utilBoxX - 0.13 * S, utilBoxY + 0.04 * S, 0.08 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_wash_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#252B34';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E04242';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
    mountSurfaceDecal('wash_pressure_gauge_face', gaugeBezel, matGauge, [L.rGauge * 1.75, L.rGauge * 1.75], { face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // Standard Pipe Port Flanges (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([[0.08 * S, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.115 * S, 0.04 * S], [0.115 * S, 0.22 * S], [0.08 * S, 0.22 * S]], 14);
    const portY = wallBaseY + 0.96 * S;
    const portZ = -L.tunnelD * 0.28;
    for (const sgn of [-1, 1]) {
        const fl = makeMesh(`wash_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        fl.rotation.z = -sgn * Math.PI * 0.5;
        fl.position.set(sgn * (L.wallCenterX + L.wallThick * 0.5 - 0.02 * S), portY, portZ);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    // ---- 9. Optional Structure Knob: Rear Air-Dryer Blower Arch & Exterior Pay Kiosk ----
    if (hasDryerAndKiosk) {
        // High-Velocity Air-Dryer Turbine Arch at -Z Exit
        const dryerBeamY = wallTopY - 0.22 * S;
        const dryerBeam = markNamedPart(makeMesh('wash_dryer_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallInnerX * 2 + 0.08 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matDarkMetal));
        dryerBeam.position.set(0, dryerBeamY, L.dryerArchZ);
        animGroup.add(dryerBeam);

        const blowerPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.50 * S, 0.08 * S, 2, 2.35));
        const blowerNozzleGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.11 * S, -0.26 * S], [0, -0.26 * S]], 12);
        for (const [bi, bx, tiltZ] of [[1, -0.92 * S, 0.22], [2, 0, 0], [3, 0.92 * S, -0.22]]) {
            const pod = markNamedPart(makeMesh(`wash_dryer_blower_${bi}`, blowerPodGeo, matTrim));
            pod.position.set(bx, dryerBeamY - 0.24 * S, L.dryerArchZ);
            pod.rotation.z = tiltZ;
            const noz = makeMesh(`wash_dryer_nozzle_${bi}`, blowerNozzleGeo, matSteel);
            noz.position.set(bx - Math.sin(tiltZ) * 0.18 * S, dryerBeamY - 0.42 * S, L.dryerArchZ);
            noz.rotation.z = tiltZ;
            animGroup.add(pod, noz);
        }
        blowerPodGeo.dispose();
        blowerNozzleGeo.dispose();

        // Exterior Self-Service Pay Kiosk (+X Front, Driver Side)
        const kioskX = L.wallCenterX + 0.46 * S;
        const kioskZ = L.tunnelD * 0.5 + 0.14 * S;
        const kioskBase = makeMesh('wash_kiosk_plinth', makeRoundedBox(0.74 * S, 0.16 * S, 0.64 * S, 0.03 * S, 2, 2.5), matConcrete);
        kioskBase.position.set(kioskX, L.slabH + 0.06 * S, kioskZ);
        const kioskBody = markNamedPart(makeMesh('wash_pay_kiosk', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 1.48 * S, 0.46 * S, 0.05 * S, 2, 2.4)), matBody));
        kioskBody.position.set(kioskX, L.slabH + 0.86 * S, kioskZ);
        const kioskHood = makeMesh('wash_kiosk_hood', makeRoundedBox(0.68 * S, 0.10 * S, 0.68 * S, 0.025 * S, 2, 2.4), matTrim);
        kioskHood.position.set(kioskX, L.slabH + 1.62 * S, kioskZ + 0.08 * S);
        kioskHood.rotation.x = 0.18;
        const kioskScreenFrame = makeMesh('wash_kiosk_screen_frame', makeRecessedPanel(0.44 * S, 0.52 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.012 * S), matDarkMetal);
        kioskScreenFrame.position.set(kioskX, L.slabH + 1.18 * S, kioskZ + 0.22 * S);
        animGroup.add(kioskBase, kioskBody, kioskHood, kioskScreenFrame);

        const matKioskUI = makeCanvasDecal('mat_wash_kiosk_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121A26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(14, 14, w - 28, 44);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SELECT WASH', w * 0.5, 36, w - 40);
            const tiers = [['BASIC', '$8', '#3498DB'], ['DELUXE', '$14', '#2ECC71'], ['ULTRA', '$20', '#F39C12']];
            tiers.forEach(([label, price, col], idx) => {
                const y = 76 + idx * 54;
                ctx2d.fillStyle = col;
                ctx2d.fillRect(20, y, w - 40, 42);
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.font = 'bold 20px sans-serif';
                ctx2d.textAlign = 'left';
                ctx2d.fillText(label, 34, y + 22, 110);
                ctx2d.textAlign = 'right';
                ctx2d.fillText(price, w - 34, y + 22, 70);
            });
        }, { width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.04, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('wash_kiosk_screen_ui', kioskScreenFrame, matKioskUI, [0.34 * S, 0.42 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // ---- 10. Sockets & Drive-Through Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.wallCenterX + L.wallThick * 0.5 + 0.20 * S), portY, portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.wallCenterX + L.wallThick * 0.5 + 0.20 * S, portY, portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // 4-Box hollow drive-through collision envelope so vehicles pass freely through the tunnel
    addAutoCollider(floorGroup, { name: 'col_wash_floor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(sideGroups.l, { name: 'col_wash_wall_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(sideGroups.r, { name: 'col_wash_wall_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(roofGroup, { name: 'col_wash_roof', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: outboard_boat_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Marine 4-stroke outboard propulsion unit on workshop transom stand with spinning propeller & articulated tiller.
// Rig: rotary_mechanism (rotor_pivot + tiller_pivot) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'outboard_boat_motor',
    name: 'Outboard Boat Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'marine_propulsion'],
    sceneTags: ['outboard', 'boat', 'motor', 'marine', 'engine', 'propeller', 'machinery', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marine_navy', options: ['marine_navy', 'rescue_red', 'classic_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        hasFuelCan: { type: 'boolean', group: 'structure', default: true },
        hasPropGuard: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marine Navy 40HP', values: { colorway: 'marine_navy', accentColor: '', bladeCount: 3, hasFuelCan: true, hasPropGuard: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ivory Skiff', values: { colorway: 'classic_ivory', accentColor: '', bladeCount: 3, hasFuelCan: false, hasPropGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue 5-Blade', values: { colorway: 'rescue_red', accentColor: '', bladeCount: 5, hasFuelCan: true, hasPropGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Dock Telemetry', values: { colorway: 'marine_navy', accentColor: '#00E5FF', bladeCount: 4, hasFuelCan: true, hasPropGuard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Guarded Safety Drive', values: { colorway: 'rescue_red', accentColor: '#FF9E2C', bladeCount: 4, hasFuelCan: false, hasPropGuard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marine_bilge_pump', 'dockside_winch_capstan', 'portable_marine_generator', 'boat_trailer_hitch_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marine_navy', 'rescue_red', 'classic_ivory'], 'marine_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const hasFuelCan = options.hasFuelCan !== undefined ? Boolean(options.hasFuelCan) : true;
    const hasPropGuard = options.hasPropGuard !== undefined ? Boolean(options.hasPropGuard) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasFuelCan, hasPropGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marine_navy: { cowl: '#1F3A5F', mid: '#2E3642', prop: '#C8A252', stand: '#3B4452', fuel: '#C93B4B', stripe: '#E8F1FA', glow: '#00E5FF' },
        rescue_red: { cowl: '#C4343D', mid: '#2A3038', prop: '#D0DAE4', stand: '#3A414A', fuel: '#D97724', stripe: '#FFF6E5', glow: '#FF9E2C' },
        classic_ivory: { cowl: '#EAE4D7', mid: '#3A4552', prop: '#D4A24C', stand: '#2E4A62', fuel: '#C93B4B', stripe: '#1F3A5F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.marine_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standW: 0.72 * S,
        standD: 0.76 * S,
        footH: 0.032 * S,
        railH: 0.048 * S,
        railY: 0.050 * S,
        railX: 0.315 * S,
        trayTopY: 0.092 * S,
        transomY: 0.96 * S,
        transomZ: -0.14 * S,
        transomW: 0.62 * S,
        transomH: 0.19 * S,
        transomD: 0.064 * S,
        motorZ: 0.08 * S,
        panY: 1.05 * S,
        cowlW: 0.34 * S,
        cowlH: 0.34 * S,
        cowlD: 0.54 * S,
        cowlY: 1.25 * S,
        cavPlateY: 0.50 * S,
        propY: 0.34 * S,
        propZ: 0.29 * S,
        rProp: 0.165 * S,
        rHub: 0.046 * S,
        rTorpedo: 0.060 * S,
        rGuard: 0.212 * S,
        rGauge: 0.046 * S,
        tillerX: 0.145 * S,
        tillerY: 1.02 * S,
        tillerZ: 0.18 * S,
        hasFuelCan,
        hasPropGuard
    });

    const matCowl = makeMat('mat_obm_cowling', 'primary_surface', {
        color: pal.cowl, roughness: 0.26, metalness: 0.14, hdrMetalness: 0.38,
        clearcoat: 0.55, clearcoatRoughness: 0.18, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMid = makeMat('mat_obm_midsection', 'secondary_trim', {
        color: pal.mid, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matProp = makeMat('mat_obm_propeller', 'metal_hardware', {
        color: pal.prop, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_obm_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matStand = makeMat('mat_obm_stand', 'metal_hardware', {
        color: pal.stand, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72
    });
    const matWood = makeMat('mat_obm_transom_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matRubber = makeMat('mat_obm_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFuel = makeMat('mat_obm_fuel_can', 'cloth_accent', {
        color: pal.fuel, roughness: 0.46, metalness: 0.04
    });
    const matKillCap = makeMat('mat_obm_kill_cap', 'cloth_accent', {
        color: '#D9383A', roughness: 0.38, metalness: 0.05
    });
    const matGlow = makeMat('mat_obm_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marine_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obm_cowling) matByName.mat_obm_cowling.color.set(p.cowl);
        if (matByName.mat_obm_midsection) matByName.mat_obm_midsection.color.set(p.mid);
        if (matByName.mat_obm_propeller) matByName.mat_obm_propeller.color.set(p.prop);
        if (matByName.mat_obm_stand) matByName.mat_obm_stand.color.set(p.stand);
        if (matByName.mat_obm_fuel_can) matByName.mat_obm_fuel_can.color.set(p.fuel);
        if (matByName.mat_obm_status_led) {
            matByName.mat_obm_status_led.color.set(g);
            setDayEmissive(matByName.mat_obm_status_led, g, 0.30);
            setNightEmissive(matByName.mat_obm_status_led, g, 1.55);
        }
    });

    // 1. Workshop Service Stand & Wooden Transom Board (Grounded at y = 0)
    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.016 * S], [0.036 * S, L.footH], [0, L.footH]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * L.railX, 0, sz * 0.31 * S);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.railH, L.standD, 0.012 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`stand_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matStand);
        rail.position.set(sx * L.railX, L.railY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const rearTie = makeMesh('stand_rear_tie', makeRoundedBox(L.standW - 0.04 * S, 0.042 * S, 0.052 * S, 0.010 * S, 2, 2.4), matStand);
    rearTie.position.set(0, L.railY, -0.32 * S);
    const midTie = makeMesh('stand_mid_tie', makeRoundedBox(L.standW - 0.04 * S, 0.042 * S, 0.052 * S, 0.010 * S, 2, 2.4), matStand);
    midTie.position.set(0, L.railY, -0.04 * S);
    const trayDeck = markNamedPart(makeMesh('stand_lower_tray', makeRoundedBox(L.standW - 0.09 * S, 0.024 * S, 0.34 * S, 0.008 * S, 2, 2.4), matStand));
    trayDeck.position.set(0, L.trayTopY - 0.012 * S, -0.18 * S);
    animGroup.add(rearTie, midTie, trayDeck);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const topX = sx * 0.255 * S;
        makeStrutBetween(`stand_leg_front_${tag}`, [sx * L.railX, L.railY + 0.01 * S, 0.20 * S], [topX, L.transomY, L.transomZ + 0.01 * S], 0.024 * S, matStand, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`stand_leg_rear_${tag}`, [sx * L.railX, L.railY + 0.01 * S, -0.32 * S], [topX, L.transomY, L.transomZ - 0.01 * S], 0.024 * S, matStand, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`stand_gusset_${tag}`, [sx * L.railX, L.railY + 0.36 * S, 0.06 * S], [sx * L.railX, L.railY + 0.36 * S, -0.25 * S], 0.016 * S, matStand, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    }

    const transomBoard = markNamedPart(makeMesh('stand_transom_board', bakeConvexEdgeHighlight(makeRoundedBox(L.transomW, L.transomH, L.transomD, 0.014 * S, 2, 2.5)), matWood));
    transomBoard.position.set(0, L.transomY, L.transomZ);
    animGroup.add(transomBoard);

    const boltGeo = makeLatheProfile([[0, -0.044 * S], [0.014 * S, -0.044 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`transom_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.255 * S, L.transomY + sy * 0.052 * S, L.transomZ);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Transom Clamp Bracket, Thumbscrews & Swivel Kingpin
    const clampSaddle = markNamedPart(makeMesh('motor_clamp_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, 2.4)), matMid));
    clampSaddle.position.set(0, L.transomY + 0.03 * S, L.transomZ + 0.03 * S);
    animGroup.add(clampSaddle);

    const screwGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.11 * S], [0.022 * S, 0.11 * S], [0.022 * S, 0.135 * S], [0, 0.135 * S]], 10);
    screwGeo.rotateX(-Math.PI * 0.5);
    const tHandleGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const screw = makeMesh(`clamp_screw_${tag}`, screwGeo, matChrome);
        screw.position.set(sx * 0.072 * S, L.transomY - 0.015 * S, L.transomZ - 0.03 * S);
        const handle = makeMesh(`clamp_thumb_handle_${tag}`, tHandleGeo, matChrome);
        handle.position.set(sx * 0.072 * S, L.transomY - 0.015 * S, L.transomZ - 0.158 * S);
        handle.rotation.z = sx * 0.35;
        animGroup.add(screw, handle);
    }
    screwGeo.dispose();
    tHandleGeo.dispose();

    const trimSectorPts = [[-0.02 * S, 0.08 * S], [0.16 * S, 0.06 * S], [0.18 * S, -0.10 * S], [0.04 * S, -0.16 * S], [-0.02 * S, -0.14 * S]];
    const trimBracket = makeMesh('motor_trim_bracket', makeBeveledExtrude(trimSectorPts, 0.14 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }), matMid);
    trimBracket.position.set(0, L.transomY - 0.08 * S, L.transomZ + 0.06 * S);
    const tiltPin = makeMesh('motor_tilt_pin', makeLatheProfile([[0, -0.095 * S], [0.012 * S, -0.095 * S], [0.012 * S, 0.095 * S], [0, 0.095 * S]], 8), matChrome);
    tiltPin.rotation.z = Math.PI * 0.5;
    tiltPin.position.set(0, L.transomY - 0.17 * S, L.transomZ + 0.15 * S);
    const swivelCol = makeMesh('motor_swivel_column', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.06 * S], [0.048 * S, 0.24 * S], [0.058 * S, 0.26 * S], [0, 0.26 * S]], 12), matMid);
    swivelCol.position.set(0, L.transomY - 0.16 * S, L.motorZ - 0.06 * S);
    animGroup.add(trimBracket, tiltPin, swivelCol);

    // 3. Sculpted Powerhead Cowling, Lower Pan, Louvers & Decals
    const lowerPan = markNamedPart(makeMesh('motor_lower_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW + 0.02 * S, 0.11 * S, L.cowlD - 0.02 * S, 0.036 * S, 2, 2.5, 1.04)), matMid));
    lowerPan.position.set(0, L.panY, L.motorZ);
    animGroup.add(lowerPan);

    const cowlRubBand = makeMesh('motor_cowl_rub_band', makeRoundedBox(L.cowlW + 0.028 * S, 0.028 * S, L.cowlD + 0.008 * S, 0.010 * S, 2, 2.5), matRubber);
    cowlRubBand.position.set(0, L.panY + 0.056 * S, L.motorZ);
    animGroup.add(cowlRubBand);

    const mainCowl = markNamedPart(makeMesh('motor_powerhead_cowling', bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW, L.cowlH, L.cowlD, 0.072 * S, 3, 2.45, 0.88)), matCowl));
    mainCowl.position.set(0, L.cowlY, L.motorZ);
    animGroup.add(mainCowl);

    const topCap = makeMesh('motor_cowl_top_crown', makeRoundedBox(L.cowlW * 0.78, 0.068 * S, L.cowlD * 0.80, 0.026 * S, 2, 2.4, 0.90), matMid);
    topCap.position.set(0, L.cowlY + L.cowlH * 0.50, L.motorZ - 0.02 * S);
    animGroup.add(topCap);

    const topScoop = makeMesh('motor_top_intake_scoop', makeRecessedPanel(0.18 * S, 0.042 * S, 0.24 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matMid);
    topScoop.position.set(0, L.cowlY + L.cowlH * 0.56, L.motorZ - 0.04 * S);
    animGroup.add(topScoop);

    const latchGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.064 * S, 0.008 * S, 1, 2.5);
    const badgePlateGeo = makeRoundedBox(0.016 * S, 0.135 * S, 0.34 * S, 0.006 * S, 1, 2.4);
    const matSideBadge = makeCanvasDecal('mat_obm_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cowl;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.moveTo(20, h * 0.78);
        ctx2d.lineTo(w - 28, h * 0.62);
        ctx2d.lineTo(w - 18, h * 0.82);
        ctx2d.lineTo(20, h * 0.92);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(22, h * 0.14, w - 44, 10);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('40 HP', 28, h * 0.58, w * 0.58);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('4-STROKE', w - 26, h * 0.52, w * 0.34);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.10 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const latch = makeMesh(`cowl_latch_${tag}`, latchGeo, matChrome);
        latch.position.set(sx * (L.cowlW * 0.50 + 0.010 * S), L.panY + 0.056 * S, L.motorZ - 0.06 * S);
        const plate = makeMesh(`cowl_badge_plate_${tag}`, badgePlateGeo, matCowl);
        plate.position.set(sx * (L.cowlW * 0.50 + 0.004 * S), L.cowlY + 0.01 * S, L.motorZ);
        const louver = makeMesh(`cowl_side_louver_${tag}`, makeRecessedPanel(0.024 * S, 0.075 * S, 0.14 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matMid);
        louver.position.set(sx * (L.cowlW * 0.46), L.cowlY + 0.115 * S, L.motorZ - 0.11 * S);
        animGroup.add(latch, plate, louver);
        mountSurfaceDecal(`cowl_hp_decal_${tag}`, plate, matSideBadge, [0.30 * S, 0.115 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    latchGeo.dispose();
    badgePlateGeo.dispose();

    // Front Control Bezel, Circular Tachometer Gauge, Status LED & Pull-Starter Handle
    const frontBezel = markNamedPart(makeMesh('motor_front_control_bezel', makeRecessedPanel(0.20 * S, 0.13 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }), matMid));
    frontBezel.position.set(0, L.cowlY - 0.04 * S, L.motorZ + L.cowlD * 0.48);
    animGroup.add(frontBezel);

    const gaugeDialHost = makeMesh('motor_tach_dial_host', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [0, 0.022 * S]], 16), matChrome);
    gaugeDialHost.rotation.x = Math.PI * 0.5;
    gaugeDialHost.position.set(-0.042 * S, L.cowlY - 0.04 * S, L.motorZ + L.cowlD * 0.49);
    animGroup.add(gaugeDialHost);

    const matTachDecal = makeCanvasDecal('mat_obm_tach_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#E53935';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.90, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#E8F1FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    const dGaugeDecal = L.rGauge * 1.76;
    mountSurfaceDecal('motor_tach_decal', gaugeDialHost, matTachDecal, [dGaugeDecal, dGaugeDecal], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const statusLed = makeMesh('motor_oil_status_led', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
    statusLed.position.set(0.048 * S, L.cowlY - 0.015 * S, L.motorZ + L.cowlD * 0.50);
    const starterGrip = makeMesh('motor_pull_starter_grip', makeRoundedBox(0.072 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.4), matRubber);
    starterGrip.position.set(0.046 * S, L.cowlY - 0.068 * S, L.motorZ + L.cowlD * 0.51);
    animGroup.add(statusLed, starterGrip);

    // 4. Midsection Drive Shaft Leg, Anti-Cavitation Plate, Torpedo Gearcase & Skeg
    const legPts = [[-0.08 * S, -0.14 * S], [0.08 * S, -0.10 * S], [0.09 * S, 0.08 * S], [0, 0.14 * S], [-0.09 * S, 0.08 * S]];
    const driveLeg = markNamedPart(makeMesh('motor_driveshaft_leg', bakeConvexEdgeHighlight(makeBeveledExtrude(legPts, 0.54 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })), matMid));
    driveLeg.position.set(0, L.cavPlateY + 0.27 * S, L.motorZ);
    animGroup.add(driveLeg);

    const exhaustPort = makeMesh('motor_exhaust_relief_port', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 10), matChrome);
    exhaustPort.rotation.x = -Math.PI * 0.5;
    exhaustPort.position.set(0, L.cavPlateY + 0.34 * S, L.motorZ - 0.12 * S);
    animGroup.add(exhaustPort);

    const cavPts = [[-0.12 * S, -0.16 * S], [0.12 * S, -0.16 * S], [0.14 * S, 0.04 * S], [0.08 * S, 0.24 * S], [-0.08 * S, 0.24 * S], [-0.14 * S, 0.04 * S]];
    const cavPlate = markNamedPart(makeMesh('motor_cavitation_plate', bakeConvexEdgeHighlight(makeBeveledExtrude(cavPts, 0.026 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 })), matMid));
    cavPlate.position.set(0, L.cavPlateY, L.motorZ + 0.04 * S);
    animGroup.add(cavPlate);

    const splashPlate = makeMesh('motor_splash_plate', makeBeveledExtrude(cavPts, 0.018 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }), matMid);
    splashPlate.scale.set(0.76, 1, 0.76);
    splashPlate.position.set(0, L.cavPlateY + 0.11 * S, L.motorZ + 0.02 * S);
    animGroup.add(splashPlate);

    const lowerStrut = makeMesh('motor_lower_unit_neck', makeRoundedBox(0.095 * S, 0.17 * S, 0.21 * S, 0.024 * S, 2, 2.4), matMid);
    lowerStrut.position.set(0, L.propY + 0.085 * S, L.motorZ + 0.02 * S);
    animGroup.add(lowerStrut);

    const torpedoGeo = makeLatheProfile([
        [0, -0.17 * S],
        [0.026 * S, -0.155 * S],
        [0.052 * S, -0.095 * S],
        [L.rTorpedo, -0.01 * S],
        [L.rTorpedo * 0.96, 0.12 * S],
        [L.rHub * 1.06, 0.17 * S],
        [0, 0.17 * S]
    ], 16);
    torpedoGeo.rotateX(Math.PI * 0.5);
    const torpedo = markNamedPart(makeMesh('motor_torpedo_gearcase', torpedoGeo, matMid));
    torpedo.position.set(0, L.propY, L.motorZ + 0.04 * S);
    animGroup.add(torpedo);

    const skegPts = [[-0.08 * S, 0.02 * S], [0.11 * S, 0.02 * S], [0.06 * S, -0.21 * S], [-0.04 * S, -0.21 * S]];
    const skeg = markNamedPart(makeMesh('motor_skeg_fin', bakeConvexEdgeHighlight(makeBeveledExtrude(skegPts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 })), matMid));
    skeg.position.set(0, L.propY - 0.03 * S, L.motorZ + 0.04 * S);
    animGroup.add(skeg);

    const anodeFin = makeMesh('motor_zinc_anode', makeRoundedBox(0.018 * S, 0.052 * S, 0.056 * S, 0.005 * S, 1, 2.4), matChrome);
    anodeFin.position.set(0, L.cavPlateY - 0.032 * S, L.propZ - 0.04 * S);
    animGroup.add(anodeFin);

    // 5. Spinning Multi-Blade Propeller (rotor_pivot centered at local [0, 0, 0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.propY, L.propZ], {
        role: 'propeller_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub, -0.055 * S],
        [L.rHub * 0.94, 0.055 * S],
        [L.rHub * 0.62, 0.11 * S],
        [0.016 * S, 0.145 * S],
        [0, 0.15 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('propeller_hub_cone', hubGeo, matProp)));

    const bladePts = [
        [0.0, 0.0],
        [0.026 * S, 0.022 * S],
        [0.068 * S, 0.058 * S],
        [0.078 * S, 0.115 * S],
        [0.048 * S, L.rProp - L.rHub * 0.55],
        [-0.012 * S, L.rProp - L.rHub * 0.60],
        [-0.044 * S, 0.095 * S],
        [-0.026 * S, 0.025 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.name = `prop_blade_mount_${i + 1}`;
        holder.rotation.z = ang;
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matProp);
        blade.position.set(0, L.rHub * 0.68, 0.008 * S);
        blade.rotation.y = 0.48;
        holder.add(blade);
        rotorPivot.add(holder);
    }
    bladeGeo.dispose();

    const propNutGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0, 0.028 * S]], 6);
    propNutGeo.rotateX(Math.PI * 0.5);
    const propNut = makeMesh('propeller_castle_nut', propNutGeo, matChrome);
    propNut.position.set(0, 0, 0.132 * S);
    rotorPivot.add(propNut);

    // 6. Optional Stainless Propeller Safety Shroud Guard (Structure Knob 1)
    if (L.hasPropGuard) {
        const guardGeo = new THREE.TorusGeometry(L.rGuard, 0.016 * S, 10, 28);
        const guardRing = markNamedPart(makeMesh('propeller_guard_ring', guardGeo, matChrome));
        guardRing.position.set(0, L.propY, L.propZ);
        animGroup.add(guardRing);
        guardGeo.dispose();

        const guardRim2 = new THREE.TorusGeometry(L.rGuard, 0.012 * S, 8, 24);
        const ringBack = makeMesh('propeller_guard_ring_aft', guardRim2, matChrome);
        ringBack.position.set(0, L.propY, L.propZ - 0.055 * S);
        animGroup.add(ringBack);
        guardRim2.dispose();

        makeStrutBetween('guard_strut_top', [0, L.cavPlateY - 0.005 * S, L.propZ - 0.02 * S], [0, L.propY + L.rGuard, L.propZ], 0.012 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('guard_strut_bot', [0, L.propY - 0.21 * S, L.motorZ + 0.07 * S], [0, L.propY - L.rGuard, L.propZ], 0.012 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`guard_strut_side_${sx > 0 ? 'l' : 'r'}`, [sx * 0.055 * S, L.propY, L.propZ - 0.16 * S], [sx * L.rGuard, L.propY, L.propZ - 0.03 * S], 0.010 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // 7. Articulated Tiller Steering Arm & Gear Shift Lever (Asymmetric Hero Focal Accent on +X)
    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', animGroup, [L.tillerX, L.tillerY, L.tillerZ], {
        role: 'steering_tiller', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 75], y: [-35, 35] }
    }));
    const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_rest_offset', { rot: [0.12, 0.34, 0] });

    const tillerKnuckle = makeMesh('tiller_hinge_knuckle', makeRoundedBox(0.068 * S, 0.064 * S, 0.072 * S, 0.014 * S, 2, 2.4), matMid);
    tillerOffset.add(tillerKnuckle);

    const tillerArmGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.012 * S, 0.16 * S], [0.04 * S, 0.018 * S, 0.34 * S]], [0.026 * S, 0.022 * S, 0.018 * S], 12, 10);
    tillerOffset.add(markNamedPart(makeMesh('tiller_steering_arm', tillerArmGeo, matMid)));

    const gripGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.02 * S], [0.025 * S, 0.09 * S],
        [0.028 * S, 0.16 * S], [0.026 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    gripGeo.rotateX(Math.PI * 0.5);
    const twistGrip = markNamedPart(makeMesh('tiller_throttle_grip', gripGeo, matRubber));
    twistGrip.position.set(0.04 * S, 0.018 * S, 0.33 * S);
    tillerOffset.add(twistGrip);

    const killBtn = makeMesh('tiller_kill_switch_cap', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.020 * S]], 10), matKillCap);
    killBtn.position.set(0.032 * S, 0.042 * S, 0.27 * S);
    tillerOffset.add(killBtn);

    const shiftLever = makeMesh('motor_gear_shift_lever', makeTaperedTube([[0, 0, 0], [-0.055 * S, 0.02 * S, 0.04 * S], [-0.095 * S, 0.045 * S, 0.08 * S]], [0.010 * S, 0.009 * S, 0.008 * S], 8, 8), matChrome);
    shiftLever.position.set(-L.cowlW * 0.48, L.panY, L.motorZ + 0.12 * S);
    const shiftKnob = makeMesh('motor_gear_shift_knob', new THREE.SphereGeometry(0.022 * S, 10, 8), matRubber);
    shiftKnob.position.set(-L.cowlW * 0.48 - 0.095 * S, L.panY + 0.045 * S, L.motorZ + 0.20 * S);
    animGroup.add(shiftLever, shiftKnob);

    // 8. Optional Auxiliary Marine Fuel Tank & Braided Fuel Line (Structure Knob 2)
    if (L.hasFuelCan) {
        const tankW = 0.31 * S;
        const tankH = 0.23 * S;
        const tankD = 0.21 * S;
        const tankX = -0.05 * S;
        const tankZ = -0.18 * S;
        const tankY = L.trayTopY + tankH * 0.5 - 0.006 * S;

        const fuelTank = markNamedPart(makeMesh('marine_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(tankW, tankH, tankD, 0.030 * S, 2, 2.4)), matFuel));
        fuelTank.position.set(tankX, tankY, tankZ);
        animGroup.add(fuelTank);

        const tankHandle = makeMesh('fuel_tank_handle', makeRoundedBox(0.13 * S, 0.034 * S, 0.036 * S, 0.010 * S, 1, 2.4), matFuel);
        tankHandle.position.set(tankX - 0.04 * S, L.trayTopY + tankH + 0.014 * S, tankZ);
        const fuelCap = makeMesh('fuel_tank_vent_cap', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.028 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 12), matRubber);
        fuelCap.position.set(tankX + 0.095 * S, L.trayTopY + tankH - 0.008 * S, tankZ - 0.02 * S);
        const hoseFitting = makeMesh('fuel_tank_outlet_fitting', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.032 * S], [0, 0.032 * S]], 8), matChrome);
        hoseFitting.position.set(tankX + 0.08 * S, L.trayTopY + tankH - 0.006 * S, tankZ + 0.055 * S);
        animGroup.add(tankHandle, fuelCap, hoseFitting);

        const hosePts = [
            [tankX + 0.08 * S, L.trayTopY + tankH + 0.015 * S, tankZ + 0.055 * S],
            [-0.14 * S, 0.48 * S, -0.08 * S],
            [-0.20 * S, 0.74 * S, -0.02 * S],
            [-0.19 * S, 0.96 * S, 0.06 * S],
            [-L.cowlW * 0.46, L.panY + 0.01 * S, L.motorZ + 0.04 * S]
        ];
        const fuelHose = markNamedPart(makeMesh('marine_fuel_hose', makeTaperedTube(hosePts, 0.010 * S, 20, 8), matRubber));
        animGroup.add(fuelHose);

        const primerGeo = makeLatheProfile([[0, -0.055 * S], [0.012 * S, -0.048 * S], [0.024 * S, -0.018 * S], [0.024 * S, 0.018 * S], [0.012 * S, 0.048 * S], [0, 0.055 * S]], 12);
        const primerBulb = makeMesh('fuel_primer_bulb', primerGeo, matRubber);
        primerBulb.position.set(-0.20 * S, 0.74 * S, -0.02 * S);
        primerBulb.rotation.z = 0.14;
        animGroup.add(primerBulb);
    }

    const fuelInletPort = makeMesh('motor_fuel_inlet_port', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 8), matChrome);
    fuelInletPort.rotation.z = Math.PI * 0.5;
    fuelInletPort.position.set(-L.cowlW * 0.48, L.panY + 0.01 * S, L.motorZ + 0.04 * S);
    animGroup.add(fuelInletPort);

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.cowlW * 0.56, L.panY + 0.01 * S, L.motorZ + 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.cavPlateY + 0.34 * S, L.motorZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([trayDeck, transomBoard], { name: 'col_stand_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mainCowl, lowerPan, driveLeg, torpedo], { name: 'col_motor_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_propeller_envelope', type: 'sphere', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}
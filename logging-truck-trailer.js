// Asset: logging_truck_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty stylized logging semi-trailer with twin I-beam skeletal frame,
// articulated landing gear, tandem/tri-axle bogie, steel log bunks, strapped timber load & 512px liveries.

export const meta = {
    id: 'logging_truck_trailer',
    name: 'Logging Truck Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'cargo_carrier', 'deployable_landing_gear'],
    sceneTags: ['vehicle', 'truck', 'trailer', 'logging', 'forestry', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forestry_amber', options: ['forestry_amber', 'timber_crimson', 'pine_olive'] },
        trailerLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.2, step: 0.5 },
        axleCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasTimberLoad: { type: 'boolean', group: 'structure', default: true },
        landingGearDown: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tandem Timber Haul',
            values: { colorway: 'forestry_amber', trailerLength: 6.2, axleCount: 2, hasTimberLoad: true, landingGearDown: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Deck',
            values: { colorway: 'pine_olive', trailerLength: 5.2, axleCount: 2, hasTimberLoad: false, landingGearDown: 1.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Tri-Axle Heavy Haul',
            values: { colorway: 'timber_crimson', trailerLength: 7.2, axleCount: 3, hasTimberLoad: true, landingGearDown: 0.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Forestry Rig',
            values: { colorway: 'forestry_amber', trailerLength: 6.2, axleCount: 3, hasTimberLoad: true, landingGearDown: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Parked Tri-Axle Empty',
            values: { colorway: 'timber_crimson', trailerLength: 6.7, axleCount: 3, hasTimberLoad: false, landingGearDown: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_logging_tractor', 'timber_grapple_loader', 'forestry_sawmill_shed', 'gravel_logging_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forestry_amber', 'timber_crimson', 'pine_olive'], 'forestry_amber');
    const trailerLength = clamp(options.trailerLength, 5.2, 7.2, 6.2);
    const axleCount = clampInt(options.axleCount, 2, 3, 2);
    const hasTimberLoad = options.hasTimberLoad !== undefined ? Boolean(options.hasTimberLoad) : true;
    const landingGearDown = clamp(options.landingGearDown, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, trailerLength, axleCount, hasTimberLoad, landingGearDown, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forestry_amber: { primary: '#D99B26', trim: '#2A2F37', rim: '#C2CCD6', caliper: '#D9483B', beacon: '#FF9E2C', bark: '#6E4726' },
        timber_crimson: { primary: '#B83A3A', trim: '#232830', rim: '#CBD3DC', caliper: '#E69F24', beacon: '#FF9E2C', bark: '#5F3C22' },
        pine_olive: { primary: '#3B6E4C', trim: '#252A32', rim: '#B8C2CC', caliper: '#D9534F', beacon: '#FFAE34', bark: '#734B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.forestry_amber;

    const length = trailerLength * S;
    const halfL = length * 0.5;
    const rWheel = 0.44 * S;
    const axleSpacing = 1.04 * S;
    const rearAxleZ = -halfL + 0.86 * S;
    const frontAxleZ = rearAxleZ + (axleCount - 1) * axleSpacing;
    const bunkCount = trailerLength >= 6.6 ? 5 : 4;

    const L = strictLayout({
        S,
        length,
        halfL,
        width: 2.16 * S,
        halfW: 1.08 * S,
        railX: 0.54 * S,
        railH: 0.24 * S,
        railW: 0.14 * S,
        frameBotY: 0.96 * S,
        deckY: 1.20 * S,
        bunkH: 0.14 * S,
        bunkTopY: 1.34 * S,
        stakeH: 1.46 * S,
        stakeTopY: 2.80 * S,
        rWheel,
        tireW: 0.34 * S,
        trackHalfW: 0.90 * S,
        axleSpacing,
        rearAxleZ,
        frontAxleZ,
        axleCount,
        bunkCount,
        rackZ: halfL - 0.64 * S,
        rackTopY: 2.94 * S,
        gearZ: halfL - 1.48 * S,
        gearStroke: 0.46 * S,
        rLog: 0.195 * S,
        rKingpin: 0.055 * S
    });

    const matChassis = makeMat('mat_trailer_chassis', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.18, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_trailer_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matSteel = makeMat('mat_trailer_steel', 'metal_hardware', {
        color: '#BCC6D2', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_trailer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matBark = makeMat('mat_timber_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matCutWood = makeMat('mat_timber_cut', 'wood_natural', {
        color: '#DFB986', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matHoseRed = makeMat('mat_hose_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.50, metalness: 0.04 });
    const matHoseBlue = makeMat('mat_hose_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.50, metalness: 0.04 });
    const matAmberLight = makeMat('mat_trailer_amber', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matWorkLight = makeMat('mat_trailer_worklight', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF3D6', emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: '#FFF3D6', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFF3D6', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });

    const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C24';
        ctx.fillRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEAVY TIMBER', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.42, transparent: false });

    const matRackSignDecal = makeCanvasDecal('mat_rack_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D99B26';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D99B26';
        ctx.fillRect(24, 24, w - 48, 46);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBER HAUL DIVISION', w * 0.5, 48, w - 68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('UNIT 408', w * 0.5, 134, w - 68);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MAX PAYLOAD 40T · STAY BACK 15M', w * 0.5, 204, w - 68);
    }, { width: 512, height: 256, roughness: 0.44, transparent: false });

    const matLogRingDecal = makeCanvasDecal('mat_log_ring_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#DFB986';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx.fill();
        for (let r = 14; r < w * 0.45; r += 16) {
            ctx.strokeStyle = r % 32 === 14 ? '#B68550' : '#9B6B3B';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.72, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forestry_amber;
        if (matByName.mat_trailer_chassis) matByName.mat_trailer_chassis.color.set(p.primary);
        if (matByName.mat_trailer_frame) matByName.mat_trailer_frame.color.set(p.trim);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_timber_bark) matByName.mat_timber_bark.color.set(p.bark);
        if (matByName.mat_trailer_amber) {
            matByName.mat_trailer_amber.color.set(p.beacon);
            setDayEmissive(matByName.mat_trailer_amber, p.beacon, 0.28);
            setNightEmissive(matByName.mat_trailer_amber, p.beacon, 1.55);
        }
    });

    // ---- Single-Root Kinematic Tree ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 1. Primary Structural Twin I-Beam Skeletal Frame ----
    const mainRailLen = L.length - 0.24 * S;
    const webGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.56, L.railH * 0.78, mainRailLen, 0.014 * S, 2, 2.5));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 1.18, 0.044 * S, mainRailLen + 0.02 * S, 0.010 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const web = makeMesh(`chassis_ibeam_web_${tag}`, webGeo, matFrame);
        web.position.set(sgn * L.railX, L.frameBotY + L.railH * 0.5, 0);
        const topF = makeMesh(`chassis_ibeam_top_${tag}`, flangeGeo, matChassis);
        topF.position.set(sgn * L.railX, L.deckY - 0.020 * S, 0);
        const botF = makeMesh(`chassis_ibeam_bot_${tag}`, flangeGeo, matFrame);
        botF.position.set(sgn * L.railX, L.frameBotY + 0.022 * S, 0);
        chassisPivot.add(web, topF, botF);
    }
    webGeo.dispose();
    flangeGeo.dispose();

    const crossCount = 7;
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2.0 - 0.04 * S, 0.13 * S, 0.12 * S, 0.014 * S, 2, 2.5));
    for (let i = 0; i < crossCount; i++) {
        const t = i / (crossCount - 1);
        const cz = -L.halfL + 0.34 * S + t * (L.length - 0.68 * S);
        const cm = makeMesh(`chassis_crossmember_${i + 1}`, crossGeo, matFrame);
        cm.position.set(0, L.frameBotY + L.railH * 0.5, cz);
        chassisPivot.add(cm);
    }
    crossGeo.dispose();

    // Central anti-slip catwalk spine (top-down polish)
    const catwalk = makeMesh(
        'center_catwalk_grate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.036 * S, L.length - 1.10 * S, 0.008 * S, 2, 2.6)),
        matSteel
    );
    catwalk.position.set(0, L.deckY - 0.036 * S, -0.18 * S);
    chassisPivot.add(catwalk);

    // ---- 2. Front Gooseneck Coupler, Kingpin & Pneumatic Air-Brake Hoses ----
    const fifthPlate = markNamedPart(makeMesh(
        'gooseneck_coupler_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.075 * S, 0.96 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    fifthPlate.position.set(0, L.frameBotY - 0.012 * S, L.halfL - 0.56 * S);
    chassisPivot.add(fifthPlate);

    const kingpinGeo = makeLatheProfile([
        [0, 0],
        [L.rKingpin * 1.15, 0],
        [L.rKingpin * 1.15, 0.05 * S],
        [L.rKingpin * 0.78, 0.06 * S],
        [L.rKingpin * 0.78, 0.12 * S],
        [L.rKingpin * 1.25, 0.13 * S],
        [L.rKingpin * 1.25, 0.19 * S],
        [0, 0.19 * S]
    ], 12);
    const kingpin = makeMesh('coupler_kingpin', kingpinGeo, matSteel);
    kingpin.position.set(0, L.frameBotY - 0.21 * S, L.halfL - 0.52 * S);
    chassisPivot.add(kingpin);
    kingpinGeo.dispose();

    const frontBulkhead = makeMesh(
        'front_apron_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.22 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
        matChassis
    );
    frontBulkhead.position.set(0, L.frameBotY + L.railH * 0.5, L.halfL - 0.09 * S);
    chassisPivot.add(frontBulkhead);

    for (const [tag, xOff, matHose] of [['red', -0.26 * S, matHoseRed], ['blue', 0.26 * S, matHoseBlue]]) {
        const glad = makeMesh(`gladhand_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.07 * S, 0.012 * S, 2, 2.5), matBrass);
        glad.position.set(xOff, L.frameBotY + 0.14 * S, L.halfL + 0.01 * S);
        const hosePts = [
            [xOff, L.frameBotY + 0.14 * S, L.halfL + 0.02 * S],
            [xOff * 1.18, L.frameBotY + 0.02 * S, L.halfL + 0.16 * S],
            [xOff * 0.95, L.frameBotY - 0.10 * S, L.halfL + 0.12 * S],
            [xOff * 0.80, L.frameBotY - 0.02 * S, L.halfL - 0.04 * S]
        ];
        const hose = makeMesh(`air_brake_hose_${tag}`, makeTaperedTube(hosePts, 0.018 * S, 14, 8), matHose);
        chassisPivot.add(glad, hose);
    }

    // ---- 3. Articulated Landing Gear (Prismatic Slide along Y) ----
    const landingGearPivot = markNamedPart(mountPivotAtLocal('landing_gear_pivot', chassisPivot, [0, L.frameBotY, L.gearZ], {
        role: 'landing_gear_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.gearStroke, 0] }, defaultOpenRatio: landingGearDown
    }));
    const landingGearOffset = makeOffsetGroup(landingGearPivot, 'landing_gear_offset', {
        pos: [0, -landingGearDown * L.gearStroke, 0]
    });

    const legSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.11 * S, 0.016 * S, 2, 2.5));
    const legInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.08 * S, 0.012 * S, 2, 2.5));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sleeve = makeMesh(`landing_gear_sleeve_${tag}`, legSleeveGeo, matFrame);
        sleeve.position.set(sgn * L.railX, L.frameBotY - 0.20 * S, L.gearZ);
        chassisPivot.add(sleeve);

        const innerLeg = makeMesh(`landing_gear_leg_${tag}`, legInnerGeo, matSteel);
        innerLeg.position.set(sgn * L.railX, -0.26 * S, 0);
        const foot = makeMesh(`landing_gear_foot_${tag}`, footPadGeo, matChassis);
        foot.position.set(sgn * L.railX, -0.47 * S, 0);
        landingGearOffset.add(innerLeg, foot);
    }
    legSleeveGeo.dispose();
    legInnerGeo.dispose();
    footPadGeo.dispose();

    makeStrutBetween('landing_gear_xbrace_a', [-L.railX, -0.06 * S, 0], [L.railX, -0.34 * S, 0], 0.022 * S, matFrame, { parent: landingGearOffset });
    makeStrutBetween('landing_gear_xbrace_b', [L.railX, -0.06 * S, 0], [-L.railX, -0.34 * S, 0], 0.022 * S, matFrame, { parent: landingGearOffset });

    // Right-side manual landing gear crank (asymmetric hardware detail)
    makeStrutBetween('landing_crank_shaft', [-L.railX - 0.04 * S, L.frameBotY - 0.18 * S, L.gearZ], [-L.halfW + 0.08 * S, L.frameBotY - 0.18 * S, L.gearZ], 0.018 * S, matSteel, { parent: chassisPivot });
    const crankArm = makeMesh('landing_crank_handle', makeRoundedBox(0.032 * S, 0.22 * S, 0.042 * S, 0.008 * S, 2, 2.5), matBrass);
    crankArm.position.set(-L.halfW + 0.06 * S, L.frameBotY - 0.27 * S, L.gearZ);
    chassisPivot.add(crankArm);

    // ---- 4. Front Protective Headache Rack + Work Floodlights + 512px Sign ----
    const rackPostH = L.rackTopY - L.deckY;
    const rackPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, rackPostH, 0.12 * S, 0.016 * S, 2, 2.5));
    const rackGussetPts = [[0, 0], [0.42 * S, 0], [0.06 * S, 0.44 * S], [0, 0.44 * S]];
    const rackGussetGeo = makeBeveledExtrude(rackGussetPts, 0.06 * S, 0.008 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeMesh(`headache_rack_post_${tag}`, rackPostGeo, matChassis);
        post.position.set(sgn * (L.halfW - 0.12 * S), L.deckY + rackPostH * 0.5 - 0.02 * S, L.rackZ);
        const gusset = makeMesh(`headache_rack_gusset_${tag}`, rackGussetGeo, matFrame);
        gusset.position.set(sgn * L.railX, L.deckY - 0.01 * S, L.rackZ + 0.04 * S);
        chassisPivot.add(post, gusset);
    }
    rackPostGeo.dispose();
    rackGussetGeo.dispose();

    const rackTopBar = markNamedPart(makeMesh(
        'headache_rack_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.14 * S, 0.13 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
        matChassis
    ));
    rackTopBar.position.set(0, L.rackTopY - 0.04 * S, L.rackZ);
    chassisPivot.add(rackTopBar);

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.34 * S, 0.08 * S, 0.055 * S, 0.010 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const bar = makeMesh(`headache_rack_louver_${i + 1}`, louverGeo, matFrame);
        bar.position.set(0, L.deckY + 0.32 * S + i * 0.24 * S, L.rackZ);
        chassisPivot.add(bar);
    }
    louverGeo.dispose();

    const rackSignPlate = makeMesh(
        'headache_rack_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.56 * S, 0.06 * S, 0.012 * S, 2, 2.6)),
        matFrame
    );
    rackSignPlate.position.set(0, L.rackTopY - 0.42 * S, L.rackZ + 0.03 * S);
    chassisPivot.add(rackSignPlate);
    mountSurfaceDecal('rack_fleet_sign_decal', rackSignPlate, matRackSignDecal, [1.04 * S, 0.48 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Twin overhead LED work floodlights on headache rack
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const housing = makeMesh(`worklight_housing_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.10 * S, 0.016 * S, 2, 2.5), matFrame);
        housing.position.set(sgn * 0.66 * S, L.rackTopY + 0.07 * S, L.rackZ);
        const lens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.072 * S, 0.025 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        lens.position.set(sgn * 0.66 * S, L.rackTopY + 0.07 * S, L.rackZ - 0.048 * S);
        chassisPivot.add(housing, lens);
    }

    // ---- 5. Log Bunks / Bolsters & Tall Tapered Stanchion Stakes ----
    const bunkStartZ = -L.halfL + 0.56 * S;
    const bunkEndZ = L.rackZ - 0.46 * S;
    const bunkZList = [];
    for (let i = 0; i < L.bunkCount; i++) {
        const t = i / (L.bunkCount - 1);
        bunkZList.push(bunkStartZ + t * (bunkEndZ - bunkStartZ));
    }

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.bunkH, 0.18 * S, 0.016 * S, 2, 2.5));
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.stakeH, 0.11 * S, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 0.72 }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.014 * S, 2, 2.5));
    const tipCapGeo = makeRoundedBox(0.095 * S, 0.075 * S, 0.095 * S, 0.012 * S, 2, 2.5);
    const stakeGussetGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.04 * S, 0.24 * S], [0, 0.24 * S]], 0.05 * S, 0.006 * S, { axis: 'z' });

    for (let i = 0; i < bunkZList.length; i++) {
        const bz = bunkZList[i];
        const bolster = makeMesh(`log_bunk_bolster_${i + 1}`, bolsterGeo, matChassis);
        bolster.position.set(0, L.deckY + L.bunkH * 0.5 - 0.008 * S, bz);
        chassisPivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stakeX = sgn * (L.halfW - 0.075 * S);
            const stake = makeMesh(`log_stake_${i + 1}_${tag}`, stakeGeo, matChassis);
            stake.position.set(stakeX, L.bunkTopY + L.stakeH * 0.5 - 0.02 * S, bz);
            const collar = makeMesh(`log_stake_collar_${i + 1}_${tag}`, collarGeo, matFrame);
            collar.position.set(stakeX, L.bunkTopY + 0.10 * S, bz);
            const tipRefl = makeMesh(`log_stake_tip_${i + 1}_${tag}`, tipCapGeo, matAmberLight, false);
            tipRefl.position.set(stakeX, L.stakeTopY + 0.015 * S, bz);
            const gusset = makeMesh(`log_stake_gusset_${i + 1}_${tag}`, stakeGussetGeo, matFrame);
            gusset.position.set(sgn * (L.halfW - 0.12 * S), L.bunkTopY - 0.01 * S, bz);
            if (sgn > 0) gusset.rotation.y = Math.PI;
            chassisPivot.add(stake, collar, tipRefl, gusset);
        }
    }
    bolsterGeo.dispose();
    stakeGeo.dispose();
    collarGeo.dispose();
    tipCapGeo.dispose();
    stakeGussetGeo.dispose();

    // ---- 6. Timber Log Pyramid Stack + Cut-Wood Ring Decals + Tension Chains ----
    if (hasTimberLoad) {
        const logSpan = (L.rackZ - 0.14 * S) - (-L.halfL + 0.06 * S);
        const logCenterZ = (L.rackZ - 0.14 * S + (-L.halfL + 0.06 * S)) * 0.5;
        const rows = [
            { y: L.bunkTopY + L.rLog * 0.96, xs: [-0.63 * S, -0.21 * S, 0.21 * S, 0.63 * S] },
            { y: L.bunkTopY + L.rLog * 2.66, xs: [-0.42 * S, 0, 0.42 * S] },
            { y: L.bunkTopY + L.rLog * 4.34, xs: [-0.21 * S, 0.21 * S] }
        ];

        let logIdx = 0;
        const cutDiscGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rLog * 0.86, -0.012 * S], [L.rLog * 0.88, 0.012 * S], [0, 0.012 * S]
        ], 12);
        cutDiscGeo.rotateX(Math.PI * 0.5);

        for (let rIdx = 0; rIdx < rows.length; rIdx++) {
            const row = rows[rIdx];
            for (let cIdx = 0; cIdx < row.xs.length; cIdx++) {
                logIdx++;
                const jitterL = (rand() - 0.5) * 0.30 * S;
                const thisLen = logSpan + jitterL;
                const halfLog = thisLen * 0.5;
                const rVar = L.rLog * (0.94 + rand() * 0.10);
                const logGeo = makeLatheProfile([
                    [0, -halfLog],
                    [rVar * 0.88, -halfLog],
                    [rVar * 0.98, -halfLog + 0.07 * S],
                    [rVar * 1.03, -halfLog * 0.45],
                    [rVar * 0.97, 0],
                    [rVar * 1.02, halfLog * 0.48],
                    [rVar * 0.96, halfLog - 0.07 * S],
                    [rVar * 0.88, halfLog],
                    [0, halfLog]
                ], 12);
                logGeo.rotateX(Math.PI * 0.5);

                const lx = row.xs[cIdx];
                const ly = row.y;
                const lz = logCenterZ + (rand() - 0.5) * 0.14 * S;
                const logMesh = makeMesh(`timber_log_${logIdx}`, logGeo, matBark);
                logMesh.position.set(lx, ly, lz);
                logMesh.rotation.z = (rand() - 0.5) * 0.8;
                chassisPivot.add(logMesh);
                logGeo.dispose();

                const frontCut = makeMesh(`timber_cut_front_${logIdx}`, cutDiscGeo, matCutWood);
                frontCut.position.set(lx, ly, lz + halfLog + 0.004 * S);
                const rearCut = makeMesh(`timber_cut_rear_${logIdx}`, cutDiscGeo, matCutWood);
                rearCut.position.set(lx, ly, lz - halfLog - 0.004 * S);
                chassisPivot.add(frontCut, rearCut);

                if (rIdx >= 1 || cIdx === 1 || cIdx === 2) {
                    mountSurfaceDecal(`log_ring_rear_${logIdx}`, rearCut, matLogRingDecal, [rVar * 1.56, rVar * 1.56], {
                        face: '-z', shape: 'circle', surfaceOffset: 0.0045
                    });
                }
            }
        }
        cutDiscGeo.dispose();

        // Tensioned overhead binding chains & side ratchet winches
        const chainZPositions = [
            bunkStartZ + (bunkEndZ - bunkStartZ) * 0.22,
            bunkStartZ + (bunkEndZ - bunkStartZ) * 0.52,
            bunkStartZ + (bunkEndZ - bunkStartZ) * 0.80
        ];
        const ratchetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.11 * S, 0.12 * S, 0.012 * S, 2, 2.5));
        for (let ci = 0; ci < chainZPositions.length; ci++) {
            const cz = chainZPositions[ci];
            const strapPts = [
                [-L.halfW + 0.12 * S, L.deckY - 0.04 * S, cz],
                [-L.halfW + 0.14 * S, L.bunkTopY + L.rLog * 1.6, cz],
                [-0.68 * S, L.bunkTopY + L.rLog * 3.8, cz],
                [-0.28 * S, L.bunkTopY + L.rLog * 5.45, cz],
                [0.28 * S, L.bunkTopY + L.rLog * 5.45, cz],
                [0.68 * S, L.bunkTopY + L.rLog * 3.8, cz],
                [L.halfW - 0.14 * S, L.bunkTopY + L.rLog * 1.6, cz],
                [L.halfW - 0.12 * S, L.deckY - 0.04 * S, cz]
            ];
            const chain = makeMesh(`cargo_chain_${ci + 1}`, makeTaperedTube(strapPts, 0.024 * S, 20, 6, { profile: 'strap' }), matSteel);
            const ratchet = makeMesh(`chain_ratchet_${ci + 1}`, ratchetGeo, matBrass);
            ratchet.position.set(-L.halfW + 0.10 * S, L.frameBotY + 0.08 * S, cz);
            chassisPivot.add(chain, ratchet);
        }
        ratchetGeo.dispose();
    }

    // ---- 7. Macro Asymmetric Side Equipment (Right Locker + Left Spare Wheel & Winch) ----
    const sideEquipZ = L.frontAxleZ + 0.92 * S;
    const toolLocker = markNamedPart(makeMesh(
        'side_chain_locker_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.82 * S, 0.020 * S, 2, 2.5)),
        matFrame
    ));
    toolLocker.position.set(-L.railX - 0.24 * S, L.frameBotY - 0.16 * S, sideEquipZ);
    const lockerLatch = makeMesh('side_locker_latch', makeRoundedBox(0.04 * S, 0.09 * S, 0.14 * S, 0.008 * S, 2, 2.5), matBrass);
    lockerLatch.position.set(-L.railX - 0.47 * S, L.frameBotY - 0.14 * S, sideEquipZ);
    chassisPivot.add(toolLocker, lockerLatch);

    // Left-side spare wheel carrier + hydraulic winch drum pivot
    const spareCarrier = makeMesh(
        'spare_wheel_carrier_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.72 * S, 0.014 * S, 2, 2.5)),
        matFrame
    );
    spareCarrier.position.set(L.railX + 0.16 * S, L.frameBotY - 0.24 * S, sideEquipZ);
    chassisPivot.add(spareCarrier);
    makeStrutBetween('spare_carrier_hanger_f', [L.railX, L.frameBotY + 0.02 * S, sideEquipZ + 0.30 * S], [L.railX + 0.38 * S, L.frameBotY - 0.22 * S, sideEquipZ + 0.30 * S], 0.022 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('spare_carrier_hanger_r', [L.railX, L.frameBotY + 0.02 * S, sideEquipZ - 0.30 * S], [L.railX + 0.38 * S, L.frameBotY - 0.22 * S, sideEquipZ - 0.30 * S], 0.022 * S, matFrame, { parent: chassisPivot });

    const spareWheelGrp = buildVehicleWheel('spare_wheel_l', chassisPivot, {
        scale: S * 0.82, wheelR: L.rWheel * 0.82, tireW: L.tireW * 0.82, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }).group;
    spareWheelGrp.rotation.z = Math.PI * 0.5;
    spareWheelGrp.position.set(L.railX + 0.16 * S, L.frameBotY - 0.10 * S, sideEquipZ);

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', chassisPivot, [L.halfW - 0.12 * S, L.frameBotY + 0.08 * S, L.gearZ - 0.42 * S], {
        role: 'rotary_drum', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchGeo = makeLatheProfile([
        [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.11 * S, -0.10 * S],
        [0.075 * S, -0.10 * S], [0.075 * S, 0.10 * S],
        [0.11 * S, 0.10 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_drum_mesh', winchGeo, matBrass));
    winchGeo.dispose();

    // ---- 8. Tandem / Tri-Axle Bogie Suspension, Wheels & Arched Fenders ----
    const bogieSpan = (L.axleCount - 1) * L.axleSpacing + L.rWheel * 2.15;
    const bogieMidZ = (L.rearAxleZ + L.frontAxleZ) * 0.5;
    const fenderTopY = L.rWheel * 2.0 + 0.055 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fenderDeck = makeMesh(
            `bogie_fender_top_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.08 * S, 0.048 * S, bogieSpan, 0.012 * S, 2, 2.5)),
            matFrame
        );
        fenderDeck.position.set(sgn * L.trackHalfW, fenderTopY, bogieMidZ);
        chassisPivot.add(fenderDeck);

        const frontLip = makeMesh(`bogie_fender_lip_f_${tag}`, makeRoundedBox(L.tireW + 0.08 * S, 0.24 * S, 0.045 * S, 0.010 * S, 2, 2.5), matFrame);
        frontLip.position.set(sgn * L.trackHalfW, fenderTopY - 0.11 * S, bogieMidZ + bogieSpan * 0.5 + 0.04 * S);
        frontLip.rotation.x = -0.35;
        const rearLip = makeMesh(`bogie_fender_lip_r_${tag}`, makeRoundedBox(L.tireW + 0.08 * S, 0.24 * S, 0.045 * S, 0.010 * S, 2, 2.5), matFrame);
        rearLip.position.set(sgn * L.trackHalfW, fenderTopY - 0.11 * S, bogieMidZ - bogieSpan * 0.5 - 0.04 * S);
        rearLip.rotation.x = 0.35;
        chassisPivot.add(frontLip, rearLip);

        // Side amber clearance markers along the outer frame rail
        for (let m = 0; m < 3; m++) {
            const mz = -L.halfL + 0.60 * S + m * ((L.length - 1.20 * S) / 2);
            const marker = makeMesh(`side_marker_${tag}_${m + 1}`, makeRoundedBox(0.03 * S, 0.045 * S, 0.11 * S, 0.008 * S, 1, 2.6), matAmberLight, false);
            marker.position.set(sgn * (L.railX + 0.10 * S), L.frameBotY + L.railH * 0.5, mz);
            chassisPivot.add(marker);
        }
    }

    const leafSpringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.085 * S, 0.68 * S, 0.014 * S, 2, 2.5));
    const axleNames = L.axleCount === 3 ? ['r', 'm', 'f'] : ['r', 'f'];
    for (let a = 0; a < L.axleCount; a++) {
        const az = L.rearAxleZ + a * L.axleSpacing;
        const aTag = axleNames[a];
        makeStrutBetween(`bogie_axle_beam_${aTag}`, [-L.trackHalfW, L.rWheel, az], [L.trackHalfW, L.rWheel, az], 0.056 * S, matFrame, { parent: chassisPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const spring = makeMesh(`leaf_spring_${aTag}${side}`, leafSpringGeo, matFrame);
            spring.position.set(sgn * L.railX, L.rWheel + 0.16 * S, az);
            chassisPivot.add(spring);

            makeStrutBetween(`suspension_hanger_f_${aTag}${side}`, [sgn * L.railX, L.frameBotY + 0.02 * S, az + 0.28 * S], [sgn * L.railX, L.rWheel + 0.16 * S, az + 0.28 * S], 0.028 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`suspension_hanger_r_${aTag}${side}`, [sgn * L.railX, L.frameBotY + 0.02 * S, az - 0.28 * S], [sgn * L.railX, L.rWheel + 0.16 * S, az - 0.28 * S], 0.028 * S, matSteel, { parent: chassisPivot });

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, az], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${aTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    leafSpringGeo.dispose();

    // ---- 9. Rear Underride Bumper, Taillights, Mudflaps, Hazard Decal & Safety Beacon ----
    const rearBumper = markNamedPart(makeMesh(
        'rear_underride_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.26 * S, 0.16 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    rearBumper.position.set(0, L.frameBotY - 0.04 * S, -L.halfL + 0.04 * S);
    chassisPivot.add(rearBumper);

    mountSurfaceDecal('rear_hazard_decal', rearBumper, matHazardDecal, [1.06 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`rear_taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matFrame);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.frameBotY - 0.02 * S, -L.halfL - 0.03 * S);
        const tlRed = makeMesh(`rear_brake_lens_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlRed.position.set(sgn * 0.72 * S, L.frameBotY - 0.02 * S, -L.halfL - 0.052 * S);
        const tlAmber = makeMesh(`rear_turn_lens_${tag}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmberLight, false);
        tlAmber.position.set(sgn * 0.88 * S, L.frameBotY - 0.02 * S, -L.halfL - 0.052 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW + 0.04 * S, 0.44 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTire);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel + 0.06 * S, -L.halfL + 0.14 * S);

        const shackle = makeMesh(`rear_tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.11 * S, 0.10 * S, 0.012 * S, 2, 2.5), matSteel);
        shackle.position.set(sgn * 0.42 * S, L.frameBotY - 0.18 * S, -L.halfL - 0.01 * S);

        chassisPivot.add(tlBezel, tlRed, tlAmber, mudflap, shackle);
    }

    // Asymmetric rear-left amber safety strobe beacon
    makeStrutBetween('rear_beacon_stalk', [L.halfW - 0.10 * S, L.frameBotY + 0.06 * S, -L.halfL + 0.06 * S], [L.halfW - 0.10 * S, L.deckY + 0.18 * S, -L.halfL + 0.06 * S], 0.022 * S, matSteel, { parent: chassisPivot });
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.058 * S, 0.11 * S], [0.032 * S, 0.145 * S], [0, 0.15 * S]
    ], 12);
    const beaconDome = makeMesh('rear_safety_beacon', beaconDomeGeo, matAmberLight, false);
    beaconDome.position.set(L.halfW - 0.10 * S, L.deckY + 0.17 * S, -L.halfL + 0.06 * S);
    chassisPivot.add(beaconDome);
    beaconDomeGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('custom_kingpin_hitch', chassisPivot, [0, L.frameBotY - 0.18 * S, L.halfL - 0.52 * S], [0, 0, 0], {
        provides: 'pipe_port', accepts: ['pipe_port']
    });
    for (let s = 0; s < 3; s++) {
        const sz = -L.halfL + 1.2 * S + s * ((L.length - 2.4 * S) / 2);
        addSocket(`cargo_slot_${s + 1}`, chassisPivot, [0, L.bunkTopY + 0.02 * S, sz], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(chassisPivot, { name: 'col_trailer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
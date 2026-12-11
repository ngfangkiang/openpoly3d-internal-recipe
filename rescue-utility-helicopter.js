// Asset: rescue_utility_helicopter | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'rescue_utility_helicopter',
    name: 'Rescue Utility Helicopter',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_doors', 'rotating_rotors'],
    sceneTags: ['vehicle', 'helicopter', 'aircraft', 'rescue', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_crimson', options: ['rescue_crimson', 'coastguard_amber', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.0, step: 0.35 },
        hasRescueHoist: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Crimson', values: { colorway: 'rescue_crimson', accentColor: '', rotorSpan: 5.4, hasRescueHoist: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'coastguard_amber', accentColor: '', rotorSpan: 4.6, hasRescueHoist: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy SAR Open', values: { colorway: 'rescue_crimson', accentColor: '', rotorSpan: 6.0, hasRescueHoist: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', rotorSpan: 5.75, hasRescueHoist: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Coastguard Open', values: { colorway: 'coastguard_amber', accentColor: '#FF9E2C', rotorSpan: 5.05, hasRescueHoist: false, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['helipad_landing_deck', 'rescue_ambulance_van', 'fire_response_truck', 'paramedic_vinyl_pilot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_crimson', 'coastguard_amber', 'tactical_slate'], 'rescue_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 4.6, 6.0, 5.4);
    const hasRescueHoist = options.hasRescueHoist !== undefined ? Boolean(options.hasRescueHoist) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasRescueHoist, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_crimson: { primary: '#EEF4FA', stripe: '#D6323B', trim: '#252B36', metal: '#B8C4D0', accent: '#FFBE0B', light: '#FFE7A8' },
        coastguard_amber: { primary: '#F5F7FA', stripe: '#F06A1A', trim: '#232A34', metal: '#C0CAD4', accent: '#00B4D8', light: '#FFE7A8' },
        tactical_slate: { primary: '#3B4452', stripe: '#E89B2D', trim: '#1C2028', metal: '#8894A4', accent: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        rotorDiameter: rotorSpan * S,
        rRotor: rotorSpan * 0.5 * S,
        rSkid: 0.052 * S,
        skidHalfW: 0.94 * S,
        skidFrontZ: 1.56 * S,
        skidRearZ: -1.12 * S,
        bellyY: 0.56 * S,
        cabinFloorY: 0.64 * S,
        cabinHalfW: 0.78 * S,
        cabinRoofY: 1.88 * S,
        cowlingTopY: 2.24 * S,
        rotorHubY: 2.54 * S,
        rotorMastZ: 0.04 * S,
        rMast: 0.105 * S,
        rRotorHub: 0.21 * S,
        noseZ: 2.28 * S,
        cabinFrontZ: 1.18 * S,
        cabinRearZ: -1.06 * S,
        tailEndZ: -4.18 * S,
        tailCenterY: 1.48 * S,
        tailRotorX: 0.19 * S,
        tailRotorY: 2.08 * S,
        tailRotorZ: -4.12 * S,
        rTailRotor: 0.48 * S,
        rTailHub: 0.085 * S,
        doorX: 0.79 * S,
        doorMidY: 1.24 * S,
        doorCenterZ: -0.04 * S,
        doorW: 1.06 * S,
        doorH: 0.98 * S,
        doorSlideMax: 0.84 * S,
        flirY: 0.62 * S,
        flirZ: 2.04 * S,
        rFlir: 0.145 * S,
        hasRescueHoist
    });

    const matBody = makeMat('mat_heli_body', 'primary_surface', {
        color: pal.primary, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.14, hdrClearcoat: 0.78, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_heli_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_heli_interior', 'secondary_trim', {
        color: '#2B313C', roughness: 0.84, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', {
        color: '#3A424E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMainBlade = makeMat('mat_heli_main_blade', 'secondary_trim', {
        color: '#242A33', roughness: 0.44, metalness: 0.18, aoAxis: 'radial_y'
    });
    const matBladeTip = makeMat('mat_heli_blade_tip', 'cloth_accent', {
        color: '#FFBE0B', roughness: 0.30, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matTailBlade = makeMat('mat_heli_tail_blade', 'secondary_trim', {
        color: '#242A33', roughness: 0.44, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_heli_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_heli_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#1CE87A', roughness: 0.14, metalness: 0.05,
        emissive: '#1CE87A', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#1CE87A', dayEmissiveIntensity: 0.28, nightEmissive: '#1CE87A', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_heli_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(0, h * 0.18, w, h * 0.64);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.06, h * 0.28, w * 0.12, h * 0.44);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(w * 0.105, h * 0.34, w * 0.03, h * 0.32);
        ctx.fillRect(w * 0.075, h * 0.455, w * 0.09, h * 0.09);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE 04', w * 0.22, h * 0.51, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.05 });

    const matMfdDecal = makeCanvasDecal('mat_heli_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#14334F';
        ctx.fillRect(16, 16, w * 0.44, h - 32);
        ctx.fillStyle = '#4B3219';
        ctx.fillRect(16, h * 0.52, w * 0.44, h * 0.48 - 16);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.52);
        ctx.lineTo(w * 0.44, h * 0.52);
        ctx.stroke();
        ctx.strokeStyle = '#1CE87A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.5, h * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ALT 1200', w * 0.74, h * 0.46, w * 0.38);
        ctx.fillText('RPM 100%', w * 0.74, h * 0.64, w * 0.38);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.18,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.primary);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(sx);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_metal) matByName.mat_heli_metal.color.set(p.metal);
        if (matByName.mat_heli_searchlight) {
            matByName.mat_heli_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_heli_searchlight, lx, 0.30);
            setNightEmissive(matByName.mat_heli_searchlight, lx, 1.85);
        }
    });

    const makeSuperEllipse = (hw, topY, botY, pwr = 2.6, seg = 16) => {
        const cy = (topY + botY) * 0.5;
        const hh = Math.max(0.02 * S, (topY - botY) * 0.5);
        const pts = [];
        for (let i = 0; i < seg; i++) {
            const a = (i / seg) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / pwr) * hw;
            const sy = cy + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / pwr) * hh;
            pts.push([sx, sy]);
        }
        return pts;
    };

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // 1. Primary Sculpted Fuselage Hull (+Z Loft)
    const hullPath = [
        [0, 0, L.cabinRearZ - 0.38 * S],
        [0, 0, L.cabinRearZ],
        [0, 0, -0.20 * S],
        [0, 0, 0.86 * S],
        [0, 0, 1.44 * S],
        [0, 0, 1.96 * S],
        [0, 0, L.noseZ]
    ];
    const hullStations = [
        { t: 0.00, profile: makeSuperEllipse(0.32 * S, 1.72 * S, 1.16 * S, 2.3) },
        { t: 0.14, profile: makeSuperEllipse(0.68 * S, 1.86 * S, 0.64 * S, 2.6) },
        { t: 0.42, profile: makeSuperEllipse(L.cabinHalfW, L.cabinRoofY, L.bellyY, 2.8) },
        { t: 0.68, profile: makeSuperEllipse(0.76 * S, 1.84 * S, L.bellyY, 2.7) },
        { t: 0.82, profile: makeSuperEllipse(0.66 * S, 1.48 * S, 0.60 * S, 2.5) },
        { t: 0.94, profile: makeSuperEllipse(0.46 * S, 1.18 * S, 0.70 * S, 2.2) },
        { t: 1.00, profile: makeSuperEllipse(0.16 * S, 0.96 * S, 0.80 * S, 2.0) }
    ];
    const fuselageHull = markNamedPart(makeMesh('fuselage_hull', makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 26, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBody));
    fuselagePivot.add(fuselageHull);

    // Lower Belly Cheeks & High-Vis Waist Stripe
    const bellySponson = makeMesh('belly_sponson', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.92, 0.16 * S, 2.15 * S, 0.04 * S, 2, 2.5)), matStripe);
    bellySponson.position.set(0, L.bellyY + 0.10 * S, 0.08 * S);
    fuselagePivot.add(bellySponson);

    // 2. Panoramic Cockpit Windscreen, Pillars & Interior Cabin
    const cockpitGlassPath = [
        [0, 0, 0.86 * S],
        [0, 0, 1.38 * S],
        [0, 0, 1.84 * S]
    ];
    const cockpitGlassStations = [
        { t: 0.0, profile: makeSuperEllipse(0.73 * S, 1.84 * S, 1.12 * S, 2.7) },
        { t: 0.55, profile: makeSuperEllipse(0.66 * S, 1.68 * S, 1.12 * S, 2.5) },
        { t: 1.0, profile: makeSuperEllipse(0.49 * S, 1.30 * S, 1.04 * S, 2.2) }
    ];
    const canopyGlass = markNamedPart(makeMesh('cockpit_windscreen', makeLoftSurface(cockpitGlassPath, cockpitGlassStations, {
        tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matGlass, false));
    fuselagePivot.add(canopyGlass);

    // Sculpted Cockpit Frame Pillars
    makeStrutBetween('cockpit_center_mullion', [0, 1.24 * S, 1.85 * S], [0, 1.84 * S, 0.94 * S], 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cockpit_pillar_${tag}`, [sgn * 0.46 * S, 1.22 * S, 1.80 * S], [sgn * 0.72 * S, 1.82 * S, 0.92 * S], 0.032 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        const chinWin = makeMesh(`chin_window_${tag}`, makeRoundedBox(0.32 * S, 0.20 * S, 0.04 * S, 0.015 * S, 1, 2.6), matGlass, false);
        chinWin.position.set(sgn * 0.30 * S, 0.88 * S, 1.98 * S);
        chinWin.rotation.set(0.32, sgn * 0.38, 0);
        fuselagePivot.add(chinWin);
    }

    // Cockpit Interior Dashboard, MFD & Twin Pilot Seats
    const dashBase = makeMesh('cockpit_dashboard', makeRoundedBox(1.16 * S, 0.24 * S, 0.42 * S, 0.03 * S, 2, 2.4), matInterior);
    dashBase.position.set(0, 1.08 * S, 1.48 * S);
    fuselagePivot.add(dashBase);
    mountSurfaceDecal('cockpit_mfd_screen', dashBase, matMfdDecal, [0.84 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: fuselagePivot
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatCushion = makeMesh(`pilot_seat_base_${tag}`, makeRoundedBox(0.38 * S, 0.10 * S, 0.42 * S, 0.025 * S, 1, 2.4), matInterior);
        seatCushion.position.set(sgn * 0.34 * S, L.cabinFloorY + 0.24 * S, 1.06 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.36 * S, 0.52 * S, 0.09 * S, 0.025 * S, 1, 2.4), matInterior);
        seatBack.position.set(sgn * 0.34 * S, L.cabinFloorY + 0.50 * S, 0.88 * S);
        seatBack.rotation.x = -0.14;
        const cyclic = makeStrutBetween(`cyclic_stick_${tag}`, [sgn * 0.34 * S, L.cabinFloorY + 0.18 * S, 1.32 * S], [sgn * 0.34 * S, L.cabinFloorY + 0.56 * S, 1.24 * S], 0.016 * S, matDarkMetal, { parent: fuselagePivot });
        fuselagePivot.add(seatCushion, seatBack, cyclic);
    }

    // 3. Recessed Side Cabin Doorways & Articulated Sliding Doors
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        const bay = makeMesh(`cabin_door_bay_${tag}`, makeRecessedPanel(0.16 * S, L.doorH, L.doorW, 0.04 * S, 0.12 * S, 0.012 * S, { upAxis }), matInterior);
        bay.position.set(sgn * (L.cabinHalfW - 0.06 * S), L.doorMidY, L.doorCenterZ);
        fuselagePivot.add(bay);

        const railTop = makeMesh(`door_rail_top_${tag}`, makeRoundedBox(0.045 * S, 0.04 * S, L.doorW + L.doorSlideMax, 0.01 * S, 1, 2.4), matDarkMetal);
        railTop.position.set(sgn * (L.cabinHalfW + 0.01 * S), L.doorMidY + L.doorH * 0.52, L.doorCenterZ - L.doorSlideMax * 0.45);
        const railBot = makeMesh(`door_rail_bot_${tag}`, makeRoundedBox(0.045 * S, 0.036 * S, L.doorW + L.doorSlideMax, 0.01 * S, 1, 2.4), matDarkMetal);
        railBot.position.set(sgn * (L.cabinHalfW + 0.01 * S), L.doorMidY - L.doorH * 0.52, L.doorCenterZ - L.doorSlideMax * 0.45);
        fuselagePivot.add(railTop, railBot);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, fuselagePivot, [sgn * L.doorX, L.doorMidY, L.doorCenterZ], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: 0
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlideMax] });

        const doorPanel = makeMesh(`door_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.doorH * 0.96, L.doorW * 0.96, 0.016 * S, 2, 2.5)), matBody);
        const doorStripe = makeMesh(`door_stripe_${tag}`, makeRoundedBox(0.062 * S, 0.16 * S, L.doorW * 0.92, 0.008 * S, 1, 2.4), matStripe);
        doorStripe.position.set(0, -0.22 * S, 0);
        const doorWinFrame = makeMesh(`door_win_frame_${tag}`, makeRecessedPanel(0.068 * S, 0.42 * S, 0.72 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis }), matTrim);
        doorWinFrame.position.set(0, 0.16 * S, 0);
        const doorGlass = makeMesh(`door_glass_${tag}`, makeRoundedBox(0.022 * S, 0.36 * S, 0.66 * S, 0.006 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(sgn * 0.016 * S, 0.16 * S, 0);
        const doorHandle = makeMesh(`door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        doorHandle.position.set(sgn * 0.038 * S, -0.06 * S, 0.34 * S);
        doorOffset.add(doorPanel, doorStripe, doorWinFrame, doorGlass, doorHandle);
    }

    // 4. Twin-Turbine Doghouse Cowling, Intakes, Exhausts & Top Strobe
    const cowlPath = [
        [0, L.cabinRoofY - 0.06 * S, -1.02 * S],
        [0, L.cabinRoofY - 0.04 * S, -0.35 * S],
        [0, L.cabinRoofY - 0.04 * S, 0.48 * S],
        [0, L.cabinRoofY - 0.08 * S, 0.96 * S]
    ];
    const cowlStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.36 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.42 * S, scaleY: 0.56 * S },
        { t: 0.75, profile: 'd_trim', scaleX: 0.40 * S, scaleY: 0.52 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.32 * S }
    ];
    const engineCowling = markNamedPart(makeMesh('turbine_cowling', makeLoftSurface(cowlPath, cowlStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    }), matBody));
    fuselagePivot.add(engineCowling);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.115 * S, 0.04 * S], [0.105 * S, 0.32 * S], [0.085 * S, 0.32 * S], [0, 0.24 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.24 * S, 0.20 * S, 0.12 * S, 0.025 * S, 0.07 * S, 0.01 * S), matDarkMetal);
        intake.position.set(sgn * 0.24 * S, L.cabinRoofY + 0.14 * S, 0.84 * S);
        const nozzle = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matMetal);
        nozzle.position.set(sgn * 0.26 * S, L.cabinRoofY + 0.14 * S, -0.94 * S);
        nozzle.rotation.y = sgn * 0.24;
        fuselagePivot.add(intake, nozzle);
    }
    exhaustGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.65, 0], [L.rMast * 1.45, 0.12 * S], [L.rMast, 0.22 * S], [L.rMast * 0.92, 0.48 * S], [0, 0.48 * S]
    ], 14);
    const rotorMast = makeMesh('rotor_mast_pylon', mastGeo, matDarkMetal);
    rotorMast.position.set(0, L.cowlingTopY - 0.12 * S, L.rotorMastZ);
    fuselagePivot.add(rotorMast);
    mastGeo.dispose();

    const gpsDome = makeMesh('dorsal_gps_dome', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.04 * S], [0.06 * S, 0.075 * S], [0, 0.085 * S]
    ], 12), matBody);
    gpsDome.position.set(0, L.cabinRoofY + 0.28 * S, -0.68 * S);
    const topStrobe = makeMesh('dorsal_strobe_beacon', makeRoundedBox(0.07 * S, 0.08 * S, 0.07 * S, 0.025 * S, 2, 2.4), matNavRed, false);
    topStrobe.position.set(0, L.cabinRoofY + 0.34 * S, -0.92 * S);
    fuselagePivot.add(gpsDome, topStrobe);

    // 5. Main 4-Blade Rotor Assembly (Centered at local [0, 0, 0])
    const mainRotorPivot = markNamedPart(mountPivotAtLocal('main_rotor_pivot', fuselagePivot, [0, L.rotorHubY, L.rotorMastZ], {
        role: 'main_rotor', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));
    const hubCapGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rRotorHub * 0.9, -0.05 * S], [L.rRotorHub, 0.02 * S], [L.rRotorHub * 0.82, 0.10 * S], [0, 0.13 * S]
    ], 16);
    const hubCap = makeMesh('main_rotor_hub', hubCapGeo, matDarkMetal);
    mainRotorPivot.add(hubCap);
    hubCapGeo.dispose();

    const mainBladeGeo = makeLoftSurface(
        [[L.rRotorHub * 0.72, 0, 0], [L.rRotor * 0.45, 0.015 * S, 0], [L.rRotor * 0.88, 0.028 * S, 0], [L.rRotor, 0.03 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.16 * S, twistDeg: 8 },
            { t: 0.35, profile: 'airfoil', thickness: 0.036 * S, chord: 0.22 * S, twistDeg: 5 },
            { t: 0.88, profile: 'airfoil', thickness: 0.030 * S, chord: 0.21 * S, twistDeg: 3 },
            { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S, twistDeg: 2 }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const tipBandGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.195 * S, 0.008 * S, 1, 2.4);
    const cuffGeo = makeRoundedBox(0.26 * S, 0.072 * S, 0.11 * S, 0.018 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const bladeHolder = makeGroup(`main_blade_arm_${i}`);
        bladeHolder.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bladeMesh = makeMesh(`main_rotor_blade_${i}`, mainBladeGeo, matMainBlade);
        const cuffMesh = makeMesh(`main_rotor_cuff_${i}`, cuffGeo, matMetal);
        cuffMesh.position.set(L.rRotorHub * 0.88, 0, 0);
        const tipBand = makeMesh(`main_rotor_tip_${i}`, tipBandGeo, matBladeTip);
        tipBand.position.set(L.rRotor * 0.84, 0.026 * S, 0);
        bladeHolder.add(bladeMesh, cuffMesh, tipBand);
        mainRotorPivot.add(bladeHolder);
    }
    mainBladeGeo.dispose();
    tipBandGeo.dispose();
    cuffGeo.dispose();

    // 6. Tapered Tail Boom, Stabilizers, Vertical Fin & Tail Rotor
    const boomPath = [
        [0, L.tailCenterY + 0.04 * S, L.tailEndZ],
        [0, L.tailCenterY + 0.02 * S, -2.85 * S],
        [0, L.tailCenterY - 0.06 * S, L.cabinRearZ + 0.16 * S]
    ];
    const boomStations = [
        { t: 0.0, profile: makeSuperEllipse(0.11 * S, 0.15 * S, -0.15 * S, 2.3, 12) },
        { t: 0.48, profile: makeSuperEllipse(0.19 * S, 0.24 * S, -0.22 * S, 2.4, 12) },
        { t: 1.0, profile: makeSuperEllipse(0.36 * S, 0.38 * S, -0.34 * S, 2.5, 12) }
    ];
    const tailBoom = markNamedPart(makeMesh('tail_boom', makeLoftSurface(boomPath, boomStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matBody));
    fuselagePivot.add(tailBoom);

    // Side Rescue Livery Decals on Tail Boom
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const decalPanel = makeMesh(`boom_livery_pad_${tag}`, makeRoundedBox(0.02 * S, 0.26 * S, 1.38 * S, 0.006 * S, 1, 2.4), matBody);
        decalPanel.position.set(sgn * 0.22 * S, L.tailCenterY - 0.01 * S, -2.28 * S);
        decalPanel.rotation.y = sgn * 0.095;
        fuselagePivot.add(decalPanel);
        mountSurfaceDecal(`livery_decal_${tag}`, decalPanel, matLiveryDecal, [1.28 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: fuselagePivot
        });
    }

    // Horizontal Stabilizers + Endplates
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface(
            [[sgn * 0.12 * S, L.tailCenterY + 0.02 * S, -3.28 * S], [sgn * 0.78 * S, L.tailCenterY + 0.02 * S, -3.38 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.38 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const stab = makeMesh(`horiz_stabilizer_${tag}`, stabGeo, matStripe);
        const endplate = makeMesh(`stab_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.30 * S, 0.28 * S, 0.008 * S, 1, 2.4)), matTrim);
        endplate.position.set(sgn * 0.79 * S, L.tailCenterY + 0.04 * S, -3.38 * S);
        fuselagePivot.add(stab, endplate);
        stabGeo.dispose();
    }

    // Swept Vertical Tail Fin + Ventral Tail Skid
    const finGeo = makeLoftSurface(
        [[0, L.tailCenterY - 0.06 * S, -3.86 * S], [0, L.tailCenterY + 0.52 * S, -4.10 * S], [0, L.tailCenterY + 0.96 * S, -4.28 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.68 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.10 * S, chord: 0.52 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const verticalFin = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matStripe));
    fuselagePivot.add(verticalFin);
    finGeo.dispose();

    const tailSkid = makeMesh('ventral_tail_skid', makeTaperedTube([
        [0, L.tailCenterY - 0.06 * S, -3.65 * S],
        [0, L.tailCenterY - 0.42 * S, -3.98 * S],
        [0, L.tailCenterY - 0.38 * S, -4.24 * S]
    ], 0.024 * S, 10, 8), matDarkMetal);
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.05 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.4), matSearchlight, false);
    tailStrobe.position.set(0, L.tailCenterY + 0.98 * S, -4.34 * S);
    fuselagePivot.add(tailSkid, tailStrobe);

    // Tail Rotor Gearbox & Spinning 4-Blade Tail Rotor
    const tailGearbox = makeMesh('tail_rotor_gearbox', makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.095 * S, 0.12 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matDarkMetal);
    tailGearbox.rotation.z = -Math.PI * 0.5;
    tailGearbox.position.set(0.02 * S, L.tailRotorY, L.tailRotorZ);
    fuselagePivot.add(tailGearbox);

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('tail_rotor_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tHubGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rTailHub, -0.03 * S], [L.rTailHub * 0.85, 0.05 * S], [0, 0.07 * S]
    ], 12);
    tHubGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_hub', tHubGeo, matMetal));
    tHubGeo.dispose();

    const tBladeGeo = makeRoundedBox(0.022 * S, L.rTailRotor - L.rTailHub * 0.6, 0.092 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const tArm = makeGroup(`tail_blade_arm_${i}`);
        tArm.rotation.x = i * Math.PI * 0.5;
        const tBlade = makeMesh(`tail_rotor_blade_${i}`, tBladeGeo, matTailBlade);
        tBlade.position.set(0.015 * S, L.rTailHub * 0.6 + (L.rTailRotor - L.rTailHub * 0.6) * 0.5, 0);
        tArm.add(tBlade);
        tailRotorPivot.add(tArm);
    }
    tBladeGeo.dispose();

    // 7. Landing Skids, Arched Cross-Tubes & Boarding Steps (Planted Flat on y = 0)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidTube = markNamedPart(makeMesh(`landing_skid_${tag}`, makeTaperedTube([
            [sgn * L.skidHalfW, L.rSkid, L.skidRearZ],
            [sgn * L.skidHalfW, L.rSkid, 0.15 * S],
            [sgn * L.skidHalfW, L.rSkid, L.skidFrontZ - 0.34 * S],
            [sgn * L.skidHalfW, L.rSkid + 0.16 * S, L.skidFrontZ]
        ], L.rSkid, 18, 10), matDarkMetal));
        const stepBar = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.88 * S, 0.008 * S, 1, 2.4), matMetal);
        stepBar.position.set(sgn * (L.skidHalfW - 0.04 * S), L.rSkid + 0.18 * S, L.doorCenterZ);
        fuselagePivot.add(skidTube, stepBar);

        for (const zCross of [0.68 * S, -0.68 * S]) {
            makeStrutBetween(`skid_strut_${tag}_${zCross > 0 ? 'f' : 'r'}`,
                [sgn * L.skidHalfW, L.rSkid, zCross],
                [sgn * 0.44 * S, L.bellyY + 0.08 * S, zCross],
                0.036 * S, matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }

    // 8. Nose FLIR Sensor Gimbal, Wire-Strike Cutters & Navigation Lights
    const flirPivot = markNamedPart(mountPivotAtLocal('flir_turret_pivot', fuselagePivot, [0, L.flirY, L.flirZ], {
        role: 'sensor_turret', order: 'YXZ', axes: ['y', 'x'], limitsDeg: { y: [-120, 120], x: [-45, 15] }
    }));
    const flirMount = makeMesh('flir_neck', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.4), matDarkMetal);
    flirMount.position.set(0, 0.09 * S, -0.02 * S);
    const flirBall = makeMesh('flir_housing', makeLatheProfile([
        [0, -L.rFlir], [L.rFlir * 0.86, -L.rFlir * 0.72], [L.rFlir, 0], [L.rFlir * 0.86, L.rFlir * 0.72], [0, L.rFlir]
    ], 14), matTrim);
    const flirLens = makeMesh('flir_optical_lens', makeRoundedBox(0.11 * S, 0.08 * S, 0.05 * S, 0.015 * S, 1, 2.6), matSearchlight, false);
    flirLens.position.set(0, -0.01 * S, L.rFlir - 0.01 * S);
    flirPivot.add(flirMount, flirBall, flirLens);

    // Wire-Strike Blades & Nav Lights
    const upperCutter = makeMesh('wire_cutter_top', makeRoundedBox(0.025 * S, 0.24 * S, 0.18 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    upperCutter.position.set(0, L.cabinRoofY + 0.04 * S, 1.02 * S);
    upperCutter.rotation.x = 0.42;
    const lowerCutter = makeMesh('wire_cutter_bot', makeRoundedBox(0.025 * S, 0.20 * S, 0.16 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    lowerCutter.position.set(0, L.bellyY - 0.06 * S, 1.42 * S);
    lowerCutter.rotation.x = -0.38;
    fuselagePivot.add(upperCutter, lowerCutter);

    const navPort = makeMesh('nav_light_port', makeRoundedBox(0.065 * S, 0.055 * S, 0.10 * S, 0.018 * S, 1, 2.4), matNavRed, false);
    navPort.position.set(L.cabinHalfW + 0.02 * S, 1.02 * S, 0.94 * S);
    const navStbd = makeMesh('nav_light_stbd', makeRoundedBox(0.065 * S, 0.055 * S, 0.10 * S, 0.018 * S, 1, 2.4), matNavGreen, false);
    navStbd.position.set(-(L.cabinHalfW + 0.02 * S), 1.02 * S, 0.94 * S);
    fuselagePivot.add(navPort, navStbd);

    // 9. Asymmetric Rescue Hoist Winch (+X Port Side) & Starboard Searchlight Pod (-X)
    if (L.hasRescueHoist) {
        const hoistArm = makeStrutBetween('rescue_hoist_boom', [0.58 * S, L.cabinRoofY - 0.06 * S, 0.14 * S], [1.06 * S, L.cabinRoofY - 0.02 * S, 0.14 * S], 0.042 * S, matMetal, { embed: 0.04 * S, parent: fuselagePivot });
        const hoistBrace = makeStrutBetween('rescue_hoist_brace', [0.68 * S, L.cabinRoofY - 0.24 * S, 0.14 * S], [0.98 * S, L.cabinRoofY - 0.04 * S, 0.14 * S], 0.024 * S, matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot });
        const winchDrum = makeMesh('rescue_winch_drum', makeLatheProfile([
            [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.125 * S, -0.06 * S], [0.125 * S, 0.06 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]
        ], 14), matStripe);
        winchDrum.rotation.x = Math.PI * 0.5;
        winchDrum.position.set(1.04 * S, L.cabinRoofY - 0.02 * S, 0.14 * S);
        const hookBumper = makeMesh('rescue_hook_bumper', makeLatheProfile([
            [0, -0.06 * S], [0.055 * S, -0.04 * S], [0.06 * S, 0.04 * S], [0, 0.06 * S]
        ], 10), matBladeTip);
        hookBumper.position.set(1.04 * S, L.cabinRoofY - 0.22 * S, 0.14 * S);
        const searchPod = makeMesh('starboard_searchlight_pod', makeRoundedBox(0.18 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.4), matDarkMetal);
        searchPod.position.set(-(L.cabinHalfW + 0.10 * S), 0.92 * S, 0.72 * S);
        const searchLens = makeMesh('starboard_searchlight_lens', makeRoundedBox(0.13 * S, 0.11 * S, 0.03 * S, 0.015 * S, 1, 2.6), matSearchlight, false);
        searchLens.position.set(-(L.cabinHalfW + 0.10 * S), 0.92 * S, 0.85 * S);
        fuselagePivot.add(hoistArm, hoistBrace, winchDrum, hookBumper, searchPod, searchLens);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [-0.34 * S, L.cabinFloorY + 0.28 * S, 1.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.30 * S, L.cabinRoofY + 0.14 * S, -1.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.30 * S, L.cabinRoofY + 0.14 * S, -1.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    if (L.hasRescueHoist) {
        addSocket('cargo_slot_1', fuselagePivot, [1.04 * S, L.cabinRoofY - 0.30 * S, 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addCollider({
        name: 'col_heli_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, 1.16 * S, 0.28 * S], halfExtents: [L.skidHalfW + 0.08 * S, 1.16 * S, 2.02 * S]
    });
    addCollider({
        name: 'col_heli_tail_boom', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, L.tailCenterY + 0.22 * S, -2.72 * S], halfExtents: [0.36 * S, 0.56 * S, 1.56 * S]
    });
    addCollider({
        name: 'col_heli_rotor_disc', type: 'box', parentNode: mainRotorPivot, layer: 'vehicle',
        center: [0, 0.02 * S, 0], halfExtents: [L.rRotor, 0.12 * S, L.rRotor]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorDiameter.toFixed(4)),
            wheelRadius: Number(L.rSkid.toFixed(4)),
            rotorDiameter: Number(L.rotorDiameter.toFixed(4))
        }
    });
}
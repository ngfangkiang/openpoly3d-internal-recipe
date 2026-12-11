// Asset: airport_helicopter | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero twin-turbine airport shuttle helicopter with articulated 4-blade main rotor,
// port tail rotor, sliding passenger doors, cockpit interior, tarmac skids with ground-handling wheels, and optional baggage pods/hoist.

export const meta = {
    id: 'airport_helicopter',
    name: 'Airport Shuttle Helicopter',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotary_flight'],
    sceneTags: ['aircraft', 'helicopter', 'airport', 'shuttle', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airport_shuttle', options: ['airport_shuttle', 'vip_navy', 'air_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        hasSideBaggagePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airport Shuttle', values: { colorway: 'airport_shuttle', accentColor: '', rotorSpan: 6.0, hasSideBaggagePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Utility', values: { colorway: 'air_rescue', accentColor: '', rotorSpan: 5.2, hasSideBaggagePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Executive VIP Open', values: { colorway: 'vip_navy', accentColor: '#D4A24C', rotorSpan: 6.8, hasSideBaggagePods: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tarmac Ops', values: { colorway: 'airport_shuttle', accentColor: '#00E5FF', rotorSpan: 6.0, hasSideBaggagePods: true, openAmount: 0.0, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Air Rescue Open', values: { colorway: 'air_rescue', accentColor: '#FF9E2C', rotorSpan: 6.4, hasSideBaggagePods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tug', 'airport_fuel_truck', 'airport_passenger_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airport_shuttle', 'vip_navy', 'air_rescue'], 'airport_shuttle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 5.2, 6.8, 6.0);
    const hasSideBaggagePods = options.hasSideBaggagePods !== undefined ? Boolean(options.hasSideBaggagePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasSideBaggagePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airport_shuttle: {
            body: '#EEF4FA', stripe: '#1E5AA8', trim: '#282E38', metal: '#BAC6D4',
            blade: '#262B33', tip: '#FFB703', seat: '#3A4556', light: '#FFF1D0',
            callsign: 'SKYPORT 04', reg: 'N-429AP'
        },
        vip_navy: {
            body: '#1D2D44', stripe: '#D4A24C', trim: '#171C24', metal: '#CDD6E0',
            blade: '#1F242C', tip: '#E0B25A', seat: '#6B4E37', light: '#FFE7B3',
            callsign: 'EXEC AIR', reg: 'N-880VP'
        },
        air_rescue: {
            body: '#E8533F', stripe: '#F8FAFC', trim: '#252A32', metal: '#B8C4D0',
            blade: '#22262D', tip: '#FFD166', seat: '#343A44', light: '#00E5FF',
            callsign: 'AIRPORT SAR', reg: 'N-911AR'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.airport_shuttle;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const lightHex = resolveHex(accentColor, pal.light);

    const boomScale = 0.88 + (rotorSpan - 5.2) / 1.6 * 0.24;
    const L = strictLayout({
        S,
        rotorSpan: rotorSpan * S,
        rRotor: rotorSpan * 0.5 * S,
        cabinHalfW: 0.90 * S,
        bellyY: 0.54 * S,
        floorY: 0.86 * S,
        beltlineY: 1.18 * S,
        roofY: 1.94 * S,
        cowlingTopY: 2.34 * S,
        noseZ: 2.48 * S,
        cockpitFrontZ: 1.88 * S,
        bPillarZ: 0.56 * S,
        cPillarZ: -0.96 * S,
        aftFuselageZ: -1.68 * S,
        tailEndZ: (-4.18 * boomScale) * S,
        tailHubY: 1.88 * S,
        rSkid: 0.052 * S,
        skidHalfW: 0.88 * S,
        skidFrontZ: 1.88 * S,
        skidRearZ: -1.16 * S,
        rWheel: 0.16 * S,
        tireW: 0.095 * S,
        mastZ: 0.06 * S,
        mastTopY: 2.66 * S,
        rMast: 0.075 * S,
        rTailRotor: 0.54 * S,
        doorSlideMax: 0.78 * S,
        hasSideBaggagePods
    });

    const rough = roleProfile.roughnessLadder || { armorOrPaint: 0.24, innerFrame: 0.74, chromePiston: 0.20, rubberTire: 0.88, glassCanopy: 0.10 };
    const matBody = makeMat('mat_heli_body', 'primary_surface', { color: pal.body, roughness: rough.armorOrPaint, metalness: 0.12, hdrClearcoat: 0.78, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_heli_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.65 });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', { color: pal.trim, roughness: rough.innerFrame, metalness: 0.08, microKind: 'carbon_weave' });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', { color: '#39404A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBlade = makeMat('mat_heli_blade', 'secondary_trim', { color: pal.blade, roughness: 0.46, metalness: 0.16, microKind: 'carbon_weave' });
    const matBladeTip = makeMat('mat_heli_tip', 'cloth_accent', { color: pal.tip, roughness: 0.36, metalness: 0.06 });
    const matSeat = makeMat('mat_heli_seat', 'secondary_trim', { color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matTire = makeMat('mat_heli_tire', 'secondary_trim', { color: '#1F232A', roughness: rough.rubberTire, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_heli_rim', 'metal_hardware', { color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', { color: '#8FD3F4', roughness: rough.glassCanopy, metalness: 0.15, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLandingLight = makeMat('mat_heli_landing_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_heli_nav_red', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28, nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_heli_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(16, Math.round(h * 0.58), w - 32, Math.round(h * 0.20));
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(16, Math.round(h * 0.50), w - 32, Math.round(h * 0.05));
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.callsign, 26, Math.round(h * 0.30), w - 180);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.reg, w - 26, Math.round(h * 0.68), 160);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.08 });

    const matAvionicsMfd = makeCanvasDecal('mat_heli_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B141E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A54';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#146EB4';
        ctx.fillRect(28, 28, 180, 74);
        ctx.fillStyle = '#734B24';
        ctx.fillRect(28, 102, 180, 74);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(48, 102);
        ctx.lineTo(188, 102);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RPM 100%', 236, 56, 240);
        ctx.fillStyle = '#22E568';
        ctx.fillText('ALT 0042 FT', 236, 98, 240);
        ctx.fillStyle = '#FFB703';
        ctx.fillText('TWR 118.7', 236, 140, 240);
        ctx.fillStyle = '#8FD3F4';
        ctx.fillText('HELIPAD H1', 236, 182, 240);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.35, nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airport_shuttle;
        const sx = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.body);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(sx);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_blade) matByName.mat_heli_blade.color.set(p.blade);
        if (matByName.mat_heli_tip) matByName.mat_heli_tip.color.set(p.tip);
        if (matByName.mat_heli_seat) matByName.mat_heli_seat.color.set(p.seat);
        if (matByName.mat_heli_landing_light) {
            matByName.mat_heli_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_heli_landing_light, lx, 0.30);
            setNightEmissive(matByName.mat_heli_landing_light, lx, 1.65);
        }
    });

    const makeHullOval = (hw, topY, botY, flatBot = 0.72) => [
        [0, topY],
        [hw * 0.68, topY - (topY - botY) * 0.08],
        [hw, topY - (topY - botY) * 0.42],
        [hw * 0.94, botY + (topY - botY) * 0.22],
        [hw * flatBot, botY],
        [-hw * flatBot, botY],
        [-hw * 0.94, botY + (topY - botY) * 0.22],
        [-hw, topY - (topY - botY) * 0.42],
        [-hw * 0.68, topY - (topY - botY) * 0.08]
    ];

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // 1. Primary Sculpted Lower Belly Hull & Streamlined Nose
    const bellyPts = [
        [0, 0, L.aftFuselageZ],
        [0, 0, L.cPillarZ],
        [0, 0, 0.10 * S],
        [0, 0, L.bPillarZ + 0.55 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.noseZ - 0.24 * S],
        [0, 0, L.noseZ]
    ];
    const bellyStations = [
        { t: 0.00, profile: makeHullOval(0.56 * S, 1.56 * S, 0.92 * S, 0.65) },
        { t: 0.18, profile: makeHullOval(L.cabinHalfW, L.beltlineY, L.bellyY, 0.78) },
        { t: 0.44, profile: makeHullOval(L.cabinHalfW, L.beltlineY, L.bellyY, 0.80) },
        { t: 0.68, profile: makeHullOval(L.cabinHalfW * 0.96, L.beltlineY - 0.04 * S, L.bellyY + 0.02 * S, 0.74) },
        { t: 0.84, profile: makeHullOval(0.74 * S, 1.10 * S, 0.60 * S, 0.62) },
        { t: 0.94, profile: makeHullOval(0.42 * S, 1.00 * S, 0.68 * S, 0.55) },
        { t: 1.00, profile: makeHullOval(0.10 * S, 0.88 * S, 0.78 * S, 0.50) }
    ];
    const bellyHull = markNamedPart(makeMesh('fuselage_belly_hull', makeLoftSurface(bellyPts, bellyStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBody));
    fuselagePivot.add(bellyHull);

    const noseCapGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.01 * S], [0.22 * S, 0.08 * S], [0.14 * S, 0.16 * S], [0, 0.18 * S]
    ], 12);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseRadome = makeMesh('nose_radome', noseCapGeo, matTrim);
    noseRadome.position.set(0, 0.83 * S, L.noseZ - 0.08 * S);
    fuselagePivot.add(noseRadome);
    noseCapGeo.dispose();

    // Accent chin stripe band
    const noseBand = makeMesh('nose_accent_band', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.11 * S, 0.54 * S, 0.025 * S, 2, 2.5)), matStripe);
    noseBand.position.set(0, 0.96 * S, 1.78 * S);
    fuselagePivot.add(noseBand);

    // 2. Upper Turbine Deck, Roof Cowling & Twin Engine Nacelles
    const roofPts = [
        [0, 0, L.aftFuselageZ - 0.10 * S],
        [0, 0, L.cPillarZ],
        [0, 0, L.mastZ],
        [0, 0, L.bPillarZ + 0.35 * S],
        [0, 0, 1.24 * S]
    ];
    const roofStations = [
        { t: 0.00, profile: makeHullOval(0.46 * S, 2.18 * S, 1.48 * S, 0.70) },
        { t: 0.25, profile: makeHullOval(0.76 * S, L.cowlingTopY, L.roofY - 0.08 * S, 0.85) },
        { t: 0.56, profile: makeHullOval(0.82 * S, L.cowlingTopY + 0.04 * S, L.roofY - 0.06 * S, 0.88) },
        { t: 0.84, profile: makeHullOval(0.72 * S, L.roofY + 0.22 * S, L.roofY - 0.04 * S, 0.82) },
        { t: 1.00, profile: makeHullOval(0.56 * S, L.roofY + 0.04 * S, L.roofY - 0.04 * S, 0.75) }
    ];
    const turbineCowling = markNamedPart(makeMesh('turbine_cowling', makeLoftSurface(roofPts, roofStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBody));
    fuselagePivot.add(turbineCowling);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.115 * S, 0.04 * S], [0.095 * S, 0.28 * S], [0.072 * S, 0.28 * S], [0, 0.20 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.14 * S, 0.24 * S, 0.44 * S, 0.025 * S, 0.07 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * 0.68 * S, L.roofY + 0.20 * S, 0.42 * S);
        const exhaust = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matDarkMetal);
        exhaust.position.set(sgn * 0.34 * S, L.roofY + 0.22 * S, -1.24 * S);
        exhaust.rotation.y = sgn * 0.22;
        fuselagePivot.add(intake, exhaust);
    }
    exhaustGeo.dispose();

    // 3. Open-Pillar Cabin Structure, Rear Bulkhead, Interior & Panoramic Glazing
    const cabinFloor = makeMesh('cabin_floor', makeRoundedBox(L.cabinHalfW * 1.84, 0.08 * S, 2.74 * S, 0.016 * S, 1, 2.4), matTrim);
    cabinFloor.position.set(0, L.floorY, 0.36 * S);
    const rearBulkhead = makeMesh('cabin_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.82, L.roofY - L.floorY + 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matBody);
    rearBulkhead.position.set(0, (L.roofY + L.floorY) * 0.5, L.cPillarZ - 0.16 * S);
    const cabinCeiling = makeMesh('cabin_ceiling_liner', makeRoundedBox(1.38 * S, 0.07 * S, 2.16 * S, 0.016 * S, 1, 2.4), matTrim);
    cabinCeiling.position.set(0, L.roofY - 0.04 * S, 0.12 * S);
    fuselagePivot.add(cabinFloor, rearBulkhead, cabinCeiling);

    // Cockpit & VIP Cabin Interior
    const dashConsole = makeMesh('cockpit_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.30 * S, 0.42 * S, 0.028 * S, 2, 2.5)), matTrim);
    dashConsole.position.set(0, L.floorY + 0.34 * S, 1.56 * S);
    fuselagePivot.add(dashConsole);
    mountSurfaceDecal('cockpit_mfd_screen', dashConsole, matAvionicsMfd, [0.98 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.005 * S, conformToSurface: false });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`pilot_seat_base_${tag}`, makeRoundedBox(0.42 * S, 0.12 * S, 0.44 * S, 0.025 * S, 2, 2.4), matSeat);
        seatBase.position.set(sgn * 0.38 * S, L.floorY + 0.12 * S, 1.02 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.40 * S, 0.52 * S, 0.11 * S, 0.025 * S, 2, 2.4), matSeat);
        seatBack.position.set(sgn * 0.38 * S, L.floorY + 0.40 * S, 0.82 * S);
        seatBack.rotation.x = -0.14;
        const cyclic = makeMesh(`pilot_cyclic_${tag}`, makeTaperedTube([
            [sgn * 0.38 * S, L.floorY + 0.04 * S, 1.32 * S],
            [sgn * 0.38 * S, L.floorY + 0.28 * S, 1.24 * S],
            [sgn * 0.38 * S, L.floorY + 0.42 * S, 1.22 * S]
        ], [0.022 * S, 0.018 * S, 0.024 * S], 8, 8), matDarkMetal);
        fuselagePivot.add(seatBase, seatBack, cyclic);
    }

    const vipBench = makeMesh('vip_passenger_bench', makeRoundedBox(1.42 * S, 0.16 * S, 0.48 * S, 0.03 * S, 2, 2.4), matSeat);
    vipBench.position.set(0, L.floorY + 0.14 * S, -0.56 * S);
    const vipBack = makeMesh('vip_passenger_back', makeRoundedBox(1.42 * S, 0.48 * S, 0.12 * S, 0.03 * S, 2, 2.4), matSeat);
    vipBack.position.set(0, L.floorY + 0.42 * S, -0.78 * S);
    fuselagePivot.add(vipBench, vipBack);

    // Structural Pillars & Panoramic Windshield
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillarA = makeMesh(`pillar_a_${tag}`, makeTaperedTube([
            [sgn * 0.72 * S, 1.08 * S, 1.88 * S],
            [sgn * 0.78 * S, 1.52 * S, 1.56 * S],
            [sgn * 0.64 * S, L.roofY, 1.18 * S]
        ], 0.044 * S, 10, 8), matTrim);
        const pillarB = makeMesh(`pillar_b_${tag}`, makeTaperedTube([
            [sgn * (L.cabinHalfW - 0.03 * S), L.beltlineY - 0.06 * S, L.bPillarZ],
            [sgn * 0.84 * S, (L.beltlineY + L.roofY) * 0.5, L.bPillarZ],
            [sgn * 0.76 * S, L.roofY, L.bPillarZ]
        ], 0.048 * S, 8, 8), matBody);
        const pillarC = makeMesh(`pillar_c_${tag}`, makeTaperedTube([
            [sgn * (L.cabinHalfW - 0.03 * S), L.beltlineY - 0.06 * S, L.cPillarZ],
            [sgn * 0.84 * S, (L.beltlineY + L.roofY) * 0.5, L.cPillarZ],
            [sgn * 0.76 * S, L.roofY, L.cPillarZ]
        ], 0.056 * S, 8, 8), matBody);
        const cockpitSideGlass = makeMesh(`cockpit_window_${tag}`, makeRoundedBox(0.024 * S, 0.66 * S, 0.94 * S, 0.008 * S, 1, 2.4), matGlass, false);
        cockpitSideGlass.position.set(sgn * 0.83 * S, 1.52 * S, 1.06 * S);
        cockpitSideGlass.rotation.z = sgn * 0.14;
        cockpitSideGlass.userData.aoOccluder = false;
        fuselagePivot.add(pillarA, pillarB, pillarC, cockpitSideGlass);
    }

    const wsCenterPillar = makeMesh('windshield_center_mullion', makeTaperedTube([
        [0, 1.08 * S, 1.98 * S],
        [0, 1.54 * S, 1.66 * S],
        [0, L.roofY, 1.24 * S]
    ], 0.026 * S, 8, 6), matTrim);
    const windshieldPts = [
        [0, 1.10 * S, 1.94 * S],
        [0, 1.52 * S, 1.62 * S],
        [0, L.roofY - 0.01 * S, 1.22 * S]
    ];
    const makeGlassArc = (hw) => [
        [-hw, -0.015 * S], [-hw * 0.55, 0.045 * S], [0, 0.065 * S], [hw * 0.55, 0.045 * S], [hw, -0.015 * S],
        [hw, -0.032 * S], [hw * 0.55, 0.028 * S], [0, 0.048 * S], [-hw * 0.55, 0.028 * S], [-hw, -0.032 * S]
    ];
    const windshieldMesh = makeMesh('panoramic_windshield', makeLoftSurface(windshieldPts, [
        { t: 0.0, profile: makeGlassArc(0.74 * S) },
        { t: 0.5, profile: makeGlassArc(0.78 * S) },
        { t: 1.0, profile: makeGlassArc(0.64 * S) }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), matGlass, false);
    windshieldMesh.userData.aoOccluder = false;
    fuselagePivot.add(wsCenterPillar, windshieldMesh);

    // 4. Articulated Sliding Passenger Cabin Doors (prismatic_slide along -Z)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rail = makeMesh(`door_rail_${side}`, makeRoundedBox(0.035 * S, 0.04 * S, 2.08 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        rail.position.set(sgn * (L.cabinHalfW + 0.022 * S), L.beltlineY - 0.04 * S, -0.58 * S);
        fuselagePivot.add(rail);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * L.cabinHalfW, 1.38 * S, -0.18 * S], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * 0.065 * S * openAmount, 0, -L.doorSlideMax * openAmount]
        });

        const doorLower = makeMesh(`door_lower_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.54 * S, 1.42 * S, 0.018 * S, 2, 2.4)), matBody);
        doorLower.position.set(0, -0.22 * S, 0);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.072 * S, 0.10 * S, 1.38 * S, 0.010 * S, 1, 2.4), matStripe);
        doorStripe.position.set(sgn * 0.004 * S, -0.16 * S, 0);
        const doorFrameTop = makeMesh(`door_frame_top_${side}`, makeRoundedBox(0.055 * S, 0.065 * S, 1.42 * S, 0.012 * S, 1, 2.4), matBody);
        doorFrameTop.position.set(-sgn * 0.055 * S, 0.50 * S, 0);
        const doorFrameF = makeMesh(`door_frame_f_${side}`, makeRoundedBox(0.055 * S, 0.50 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBody);
        doorFrameF.position.set(-sgn * 0.028 * S, 0.26 * S, 0.67 * S);
        doorFrameF.rotation.z = sgn * 0.12;
        const doorFrameR = makeMesh(`door_frame_r_${side}`, makeRoundedBox(0.055 * S, 0.50 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBody);
        doorFrameR.position.set(-sgn * 0.028 * S, 0.26 * S, -0.67 * S);
        doorFrameR.rotation.z = sgn * 0.12;
        const doorGlass = makeMesh(`door_window_${side}`, makeRoundedBox(0.024 * S, 0.46 * S, 1.24 * S, 0.008 * S, 1, 2.4), matGlass, false);
        doorGlass.position.set(-sgn * 0.028 * S, 0.26 * S, 0);
        doorGlass.rotation.z = sgn * 0.12;
        doorGlass.userData.aoOccluder = false;
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.4), matMetal);
        doorHandle.position.set(sgn * 0.042 * S, -0.06 * S, 0.44 * S);
        doorHost.add(doorLower, doorStripe, doorFrameTop, doorFrameF, doorFrameR, doorGlass, doorHandle);

        mountSurfaceDecal(`door_livery_${side}`, doorLower, matLiveryDecal, [1.14 * S, 0.42 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: false
        });
    }

    // 5. Tail Boom, Horizontal Stabilizer, Swept Vertical Fin & Port Tail Rotor
    const boomPts = [
        [0, 1.46 * S, L.aftFuselageZ + 0.22 * S],
        [0, 1.62 * S, (L.aftFuselageZ + L.tailEndZ) * 0.5],
        [0, L.tailHubY - 0.12 * S, L.tailEndZ]
    ];
    const boomStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.42 * S, scaleY: 0.48 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.28 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.13 * S, scaleY: 0.17 * S }
    ];
    const tailBoom = markNamedPart(makeMesh('tail_boom', makeLoftSurface(boomPts, boomStations, {
        tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBody));
    fuselagePivot.add(tailBoom);

    const stabZ = L.tailEndZ + 0.92 * S;
    const stabY = L.tailHubY - 0.16 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface(
            [[sgn * 0.08 * S, stabY, stabZ], [sgn * 0.94 * S, stabY + 0.02 * S, stabZ - 0.10 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.46 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.060 * S, chord: 0.30 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const stabMesh = makeMesh(`horiz_stab_${tag}`, stabGeo, matBody);
        const winglet = makeMesh(`stab_winglet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.34 * S, 0.30 * S, 0.012 * S, 2, 2.4)), matStripe);
        winglet.position.set(sgn * 0.95 * S, stabY + 0.06 * S, stabZ - 0.12 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.055 * S, 0.065 * S, 0.085 * S, 0.018 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * 0.98 * S, stabY + 0.06 * S, stabZ + 0.02 * S);
        fuselagePivot.add(stabMesh, winglet, navLight);
    }

    const tailFinGeo = makeLoftSurface(
        [
            [0, L.tailHubY - 0.18 * S, L.tailEndZ + 0.16 * S],
            [0, L.tailHubY + 0.44 * S, L.tailEndZ - 0.16 * S],
            [0, L.tailHubY + 0.96 * S, L.tailEndZ - 0.42 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.15 * S, chord: 0.72 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.12 * S, chord: 0.56 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', tailFinGeo, matStripe));
    const ventralFin = makeMesh('ventral_tail_skid', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.54 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matTrim);
    ventralFin.position.set(0, L.tailHubY - 0.44 * S, L.tailEndZ + 0.04 * S);
    ventralFin.rotation.x = 0.24;
    const topBeacon = makeMesh('tail_beacon_light', makeRoundedBox(0.075 * S, 0.085 * S, 0.095 * S, 0.022 * S, 1, 2.4), matNavRed, false);
    topBeacon.position.set(0, L.tailHubY + 0.98 * S, L.tailEndZ - 0.40 * S);
    fuselagePivot.add(tailFin, ventralFin, topBeacon);

    // Port-side Tail Rotor Gearbox & Spinning 4-Blade Tail Rotor (+X asymmetry)
    const gearboxGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.12 * S], [0.07 * S, 0.22 * S], [0, 0.22 * S]], 10);
    gearboxGeo.rotateZ(-Math.PI * 0.5);
    const tailGearbox = makeMesh('tail_rotor_gearbox', gearboxGeo, matDarkMetal);
    tailGearbox.position.set(0.04 * S, L.tailHubY + 0.18 * S, L.tailEndZ - 0.06 * S);
    fuselagePivot.add(tailGearbox);
    gearboxGeo.dispose();

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('tail_rotor_pivot', fuselagePivot, [0.25 * S, L.tailHubY + 0.18 * S, L.tailEndZ - 0.06 * S], {
        role: 'rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([[0, -0.04 * S], [0.085 * S, -0.04 * S], [0.085 * S, 0.04 * S], [0.045 * S, 0.09 * S], [0, 0.09 * S]], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matMetal));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.018 * S, L.rTailRotor, 0.088 * S, 0.006 * S, 1, 2.4);
    tailBladeGeo.translate(0, L.rTailRotor * 0.5 + 0.04 * S, 0);
    const tailTipGeo = makeRoundedBox(0.020 * S, 0.095 * S, 0.090 * S, 0.005 * S, 1, 2.4);
    tailTipGeo.translate(0, L.rTailRotor - 0.01 * S, 0);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bWrap = makeGroup(`tail_blade_wrap_${i}`);
        bWrap.rotation.x = ang;
        const blade = makeMesh(`tail_blade_${i}`, tailBladeGeo, matBlade);
        blade.rotation.y = 0.20;
        const tip = makeMesh(`tail_blade_tip_${i}`, tailTipGeo, matBladeTip);
        tip.rotation.y = 0.20;
        bWrap.add(blade, tip);
        tailRotorPivot.add(bWrap);
    }
    tailBladeGeo.dispose();
    tailTipGeo.dispose();

    // 6. Main Rotor Mast, Swashplate & 4-Blade Articulated Main Rotor
    const mastCollarGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.30 * S, 0.12 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const mastCollar = makeMesh('rotor_mast_collar', mastCollarGeo, matTrim);
    mastCollar.position.set(0, L.cowlingTopY - 0.04 * S, L.mastZ);
    fuselagePivot.add(mastCollar);
    mastCollarGeo.dispose();

    const mainRotorPivot = markNamedPart(mountPivotAtLocal('main_rotor_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'y' }
    }));
    const mastShaftGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rMast, -0.34 * S], [L.rMast, 0.02 * S], [0.19 * S, 0.04 * S],
        [0.21 * S, 0.12 * S], [0.14 * S, 0.19 * S], [0, 0.21 * S]
    ], 14);
    const swashplateGeo = makeLatheProfile([
        [0, -0.22 * S], [0.22 * S, -0.22 * S], [0.22 * S, -0.15 * S], [0, -0.15 * S]
    ], 12);
    mainRotorPivot.add(
        makeMesh('main_rotor_hub_mast', mastShaftGeo, matDarkMetal),
        makeMesh('main_rotor_swashplate', swashplateGeo, matMetal)
    );
    mastShaftGeo.dispose();
    swashplateGeo.dispose();

    const mainBladeGeo = makeLoftSurface(
        [
            [0.22 * S, 0.06 * S, 0],
            [L.rRotor * 0.55, 0.03 * S, 0],
            [L.rRotor - 0.18 * S, -0.02 * S, 0]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.20 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const mainTipGeo = makeRoundedBox(0.20 * S, 0.028 * S, 0.21 * S, 0.008 * S, 1, 2.4);
    mainTipGeo.translate(L.rRotor - 0.09 * S, -0.02 * S, 0);
    const gripGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.12 * S, 0.016 * S, 1, 2.4);
    gripGeo.translate(0.18 * S, 0.06 * S, 0);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bGroup = makeGroup(`main_blade_arm_${i}`);
        bGroup.rotation.y = ang;
        const grip = makeMesh(`blade_grip_${i}`, gripGeo, matMetal);
        const blade = makeMesh(`main_rotor_blade_${i}`, mainBladeGeo, matBlade);
        blade.rotation.x = 0.08;
        const tip = makeMesh(`main_rotor_tip_${i}`, mainTipGeo, matBladeTip);
        tip.rotation.x = 0.08;
        makeStrutBetween(`pitch_link_${i}`, [0.16 * S, -0.17 * S, 0.06 * S], [0.18 * S, 0.05 * S, 0.05 * S], 0.014 * S, matMetal, { parent: bGroup });
        bGroup.add(grip, blade, tip);
        mainRotorPivot.add(bGroup);
    }
    mainBladeGeo.dispose();
    mainTipGeo.dispose();
    gripGeo.dispose();

    // 7. Landing Skids, Arched Cross-Tubes, Boarding Steps & Ground-Handling Wheels
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skidPts = [
            [sgn * L.skidHalfW, L.rSkid, L.skidRearZ],
            [sgn * L.skidHalfW, L.rSkid, 0.20 * S],
            [sgn * L.skidHalfW, L.rSkid, L.skidFrontZ],
            [sgn * L.skidHalfW, L.rSkid + 0.19 * S, L.skidFrontZ + 0.34 * S]
        ];
        const skid = makeMesh(`landing_skid_${side}`, makeTaperedTube(skidPts, L.rSkid, 14, 10), matDarkMetal);
        const stepRail = makeMesh(`boarding_step_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 1.38 * S, 0.010 * S, 1, 2.4)), matMetal);
        stepRail.position.set(sgn * (L.skidHalfW + 0.09 * S), 0.28 * S, -0.14 * S);
        makeStrutBetween(`step_brace_f_${side}`, [sgn * L.skidHalfW, L.rSkid + 0.02 * S, 0.36 * S], [sgn * (L.skidHalfW + 0.07 * S), 0.28 * S, 0.36 * S], 0.022 * S, matDarkMetal, { parent: fuselagePivot });
        makeStrutBetween(`step_brace_r_${side}`, [sgn * L.skidHalfW, L.rSkid + 0.02 * S, -0.64 * S], [sgn * (L.skidHalfW + 0.07 * S), 0.28 * S, -0.64 * S], 0.022 * S, matDarkMetal, { parent: fuselagePivot });
        fuselagePivot.add(skid, stepRail);

        // Ground-handling tarmac wheels on rear skid mounts
        const wX = sgn * (L.skidHalfW + 0.14 * S);
        const wZ = -0.88 * S;
        makeStrutBetween(`wheel_arm_${side}`, [sgn * L.skidHalfW, L.rSkid + 0.02 * S, wZ], [wX, L.rWheel, wZ], 0.032 * S, matDarkMetal, { parent: fuselagePivot });
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, fuselagePivot, [wX, L.rWheel, wZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`ground_wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matDarkMetal, caliper: matStripe
        });
    }

    for (const [tag, zPos] of [['f', 0.94 * S], ['r', -0.62 * S]]) {
        const crossTube = makeMesh(`skid_cross_tube_${tag}`, makeTaperedTube([
            [-L.skidHalfW, L.rSkid + 0.01 * S, zPos],
            [-L.skidHalfW * 0.72, L.bellyY + 0.04 * S, zPos],
            [0, L.bellyY + 0.12 * S, zPos],
            [L.skidHalfW * 0.72, L.bellyY + 0.04 * S, zPos],
            [L.skidHalfW, L.rSkid + 0.01 * S, zPos]
        ], 0.044 * S, 14, 10), matDarkMetal);
        fuselagePivot.add(crossTube);
    }

    // 8. Nose Landing Light, VHF Antennas & Asymmetric Pitot Probe
    const landingBezel = makeMesh('nose_light_bezel', makeRecessedPanel(0.28 * S, 0.16 * S, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
    landingBezel.position.set(0, 0.74 * S, L.noseZ - 0.22 * S);
    landingBezel.rotation.x = 0.22;
    const landingLens = makeMesh('nose_light_lens', makeRoundedBox(0.20 * S, 0.095 * S, 0.028 * S, 0.012 * S, 1, 2.4), matLandingLight, false);
    landingLens.position.set(0, 0.73 * S, L.noseZ - 0.17 * S);
    landingLens.rotation.x = 0.22;
    const vhfAntenna = makeMesh('vhf_whip_antenna', makeTaperedTube([
        [-0.18 * S, 1.82 * S, -2.25 * S],
        [-0.22 * S, 2.28 * S, -2.38 * S]
    ], [0.018 * S, 0.008 * S], 6, 6), matDarkMetal);
    const pitotTube = makeMesh('nose_pitot_probe', makeTaperedTube([
        [-0.44 * S, 0.94 * S, 2.02 * S],
        [-0.50 * S, 0.96 * S, 2.38 * S]
    ], [0.016 * S, 0.009 * S], 6, 6), matMetal);
    fuselagePivot.add(landingBezel, landingLens, vhfAntenna, pitotTube);

    // 9. Optional Structure Knob: Side Baggage Pods, Starboard Rescue Hoist & Gimbal Searchlight
    if (hasSideBaggagePods) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pod = makeMesh(`baggage_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 1.48 * S, 0.065 * S, 2, 2.5)), matBody);
            pod.position.set(sgn * (L.cabinHalfW + 0.08 * S), 0.78 * S, -0.34 * S);
            const podTrim = makeMesh(`baggage_pod_latch_${side}`, makeRoundedBox(0.04 * S, 0.08 * S, 0.42 * S, 0.010 * S, 1, 2.4), matMetal);
            podTrim.position.set(sgn * (L.cabinHalfW + 0.23 * S), 0.80 * S, -0.34 * S);
            fuselagePivot.add(pod, podTrim);
        }

        // Asymmetric Starboard (-X) Hoist Winch
        const hoistArm = makeMesh('rescue_hoist_arm', makeTaperedTube([
            [-0.72 * S, L.roofY + 0.04 * S, 0.22 * S],
            [-1.12 * S, L.roofY + 0.04 * S, 0.22 * S]
        ], 0.042 * S, 6, 8), matDarkMetal);
        const hoistDrumGeo = makeLatheProfile([[0, -0.16 * S], [0.11 * S, -0.16 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]], 10);
        hoistDrumGeo.rotateX(Math.PI * 0.5);
        const hoistDrum = makeMesh('rescue_hoist_drum', hoistDrumGeo, matStripe);
        hoistDrum.position.set(-1.10 * S, L.roofY + 0.02 * S, 0.22 * S);
        const hoistHook = makeMesh('rescue_hoist_hook', makeRoundedBox(0.06 * S, 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.4), matMetal);
        hoistHook.position.set(-1.10 * S, L.roofY - 0.15 * S, 0.22 * S);
        fuselagePivot.add(hoistArm, hoistDrum, hoistHook);
        hoistDrumGeo.dispose();

        // Chin Gimbal Searchlight Turret
        const searchPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', fuselagePivot, [0, 0.54 * S, 1.98 * S], {
            role: 'turret_yaw', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 25], y: [-75, 75] }
        }));
        const gimbalNeck = makeMesh('searchlight_neck', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.4), matDarkMetal);
        gimbalNeck.position.set(0, 0.02 * S, 0);
        const gimbalHead = makeMesh('searchlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.24 * S, 0.055 * S, 2, 2.5)), matTrim);
        gimbalHead.position.set(0, -0.10 * S, 0.02 * S);
        const gimbalLens = makeMesh('searchlight_lens', makeRoundedBox(0.14 * S, 0.12 * S, 0.03 * S, 0.025 * S, 1, 2.4), matLandingLight, false);
        gimbalLens.position.set(0, -0.10 * S, 0.14 * S);
        searchPivot.add(gimbalNeck, gimbalHead, gimbalLens);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0.38 * S, L.floorY + 0.18 * S, 1.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.36 * S, L.floorY + 0.22 * S, -0.56 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [-0.36 * S, L.floorY + 0.22 * S, -0.56 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.36 * S, L.roofY + 0.22 * S, -1.52 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.36 * S, L.roofY + 0.22 * S, -1.52 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_heli_cabin', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.24 * S, 0.34 * S], halfExtents: [1.08 * S, 1.22 * S, 2.18 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.76 * S, (L.aftFuselageZ + L.tailEndZ) * 0.5],
        halfExtents: [0.98 * S, 0.64 * S, Math.abs(L.tailEndZ - L.aftFuselageZ) * 0.5 + 0.22 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_rotor', type: 'box', parentNode: mainRotorPivot,
        center: [0, 0.04 * S, 0], halfExtents: [L.rRotor, 0.16 * S, L.rRotor], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}
// Asset: urban_private_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Front: +Z

export const meta = {
    id: 'urban_private_jet',
    name: 'Urban Private Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear'],
    sceneTags: ['aircraft', 'private_jet', 'bizjet', 'urban', 'airport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_pearl', options: ['executive_pearl', 'midnight_obsidian', 'skyline_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.2 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Pearl', values: { colorway: 'executive_pearl', accentColor: '', wingSpan: 6.4, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Jet', values: { colorway: 'skyline_cobalt', accentColor: '', wingSpan: 5.6, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Bizjet Open', values: { colorway: 'executive_pearl', accentColor: '#D4A24C', wingSpan: 7.4, hasWinglets: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Departure', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', wingSpan: 6.6, hasWinglets: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Skyline Sport Open', values: { colorway: 'skyline_cobalt', accentColor: '#FF9E2C', wingSpan: 6.0, hasWinglets: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_luggage_tug', 'executive_helipad_deck', 'vip_tarmac_shuttle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_pearl', 'midnight_obsidian', 'skyline_cobalt'], 'executive_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.6, 7.4, 6.4);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasWinglets, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        executive_pearl: { body: '#F2F6FA', belly: '#2B3340', stripe: '#D4A24C', trim: '#252B36', seat: '#5A3A22', accent: '#00E5FF', cabin: '#FFE4A8' },
        midnight_obsidian: { body: '#2B313D', belly: '#181C24', stripe: '#00E5FF', trim: '#1C2028', seat: '#3A312C', accent: '#00E5FF', cabin: '#B8ECFF' },
        skyline_cobalt: { body: '#2F6FD6', belly: '#EEF5FB', stripe: '#FF9E2C', trim: '#232936', seat: '#4A3628', accent: '#FF9E2C', cabin: '#FFE8B6' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_pearl;
    const accentHex = resolveHex(accentColor, pal.accent);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        fuseL: 6.80 * S,
        fuseHalfW: 0.68 * S,
        halfSpan: (wingSpan * 0.5) * S,
        bellyY: 0.66 * S,
        beltlineY: 1.38 * S,
        cockpitFrontZ: 2.26 * S,
        cockpitRearZ: 0.88 * S,
        cockpitW: 0.86 * S,
        tubDepth: 0.56 * S,
        cockpitFloorY: 0.82 * S,
        rWheel: 0.24 * S,
        tireW: 0.14 * S,
        noseGearZ: 2.38 * S,
        mainGearX: 0.94 * S,
        mainGearZ: -0.32 * S,
        engineX: 1.06 * S,
        engineY: 1.46 * S,
        engineZ: -1.78 * S,
        rNacelle: 0.33 * S,
        tailTopY: 3.16 * S,
        tailHalfSpan: 1.44 * S
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.86, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.36, metalness: 0.18, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_jet_stripe', 'primary_surface', {
        color: stripeHex, roughness: 0.24, metalness: 0.30, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_jet_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_jet_steel', 'metal_hardware', {
        color: '#6E7784', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#626A76', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: stripeHex, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#7CC6EB', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCabinWin = makeMat('mat_jet_cabin_win', 'emissive_core', {
        color: pal.cabin, roughness: 0.10, metalness: 0.14,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matAccent = makeMat('mat_jet_accent', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_jet_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_jet_nav_stbd', 'emissive_core', {
        color: '#22E588', roughness: 0.14, metalness: 0.05,
        emissive: '#22E588', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#22E588', dayEmissiveIntensity: 0.35,
        nightEmissive: '#22E588', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTaxiLight = makeMat('mat_jet_taxi_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.80 : 0.30,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.80, nightUseAccent: false
    });

    const tailDecalMat = makeCanvasDecal('mat_jet_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.64);
        ctx.lineTo(w * 0.90, h * 0.24);
        ctx.lineTo(w * 0.90, h * 0.42);
        ctx.lineTo(w * 0.10, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colorway === 'midnight_obsidian' ? '#EEF5FB' : '#1E2430';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N-880EJ', w * 0.50, h * 0.78, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_pearl;
        const ax = rHex(applied.accentColor, p.accent);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_stripe) matByName.mat_jet_stripe.color.set(sx);
        if (matByName.mat_jet_caliper) matByName.mat_jet_caliper.color.set(sx);
        if (matByName.mat_jet_seat) matByName.mat_jet_seat.color.set(p.seat);
        if (matByName.mat_jet_cabin_win) {
            matByName.mat_jet_cabin_win.color.set(p.cabin);
            setDayEmissive(matByName.mat_jet_cabin_win, p.cabin, 0.12);
            setNightEmissive(matByName.mat_jet_cabin_win, p.cabin, 1.25);
        }
        if (matByName.mat_jet_accent) {
            matByName.mat_jet_accent.color.set(ax);
            setDayEmissive(matByName.mat_jet_accent, ax, 0.35);
            setNightEmissive(matByName.mat_jet_accent, ax, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const zMin = -L.fuseL * 0.5;
    const zMax = L.fuseL * 0.5;
    const zSpan = zMax - zMin;
    const rawStations = [
        { z: zMin, halfW: 0.09 * S, topY: 1.48 * S, floorY: 1.48 * S, bellyY: 1.24 * S, cHalfW: 0.04 * S, closed: true, crownY: 1.54 * S },
        { z: -2.45 * S, halfW: 0.45 * S, topY: 1.56 * S, floorY: 1.56 * S, bellyY: 0.86 * S, cHalfW: 0.24 * S, closed: true, crownY: 1.78 * S },
        { z: -1.36 * S, halfW: 0.66 * S, topY: 1.58 * S, floorY: 1.58 * S, bellyY: 0.68 * S, cHalfW: 0.38 * S, closed: true, crownY: 1.90 * S },
        { z: 0.40 * S, halfW: L.fuseHalfW, topY: 1.56 * S, floorY: 1.56 * S, bellyY: L.bellyY, cHalfW: 0.43 * S, closed: true, crownY: 1.88 * S },
        { z: L.cockpitRearZ - 0.08 * S, halfW: 0.66 * S, topY: L.beltlineY, floorY: L.beltlineY, bellyY: L.bellyY, cHalfW: 0.43 * S, closed: true, crownY: 1.80 * S },
        { z: L.cockpitRearZ, halfW: 0.65 * S, topY: L.beltlineY, floorY: L.cockpitFloorY, bellyY: L.bellyY, cHalfW: 0.43 * S, closed: false },
        { z: 1.62 * S, halfW: 0.60 * S, topY: L.beltlineY, floorY: L.cockpitFloorY, bellyY: 0.68 * S, cHalfW: 0.41 * S, closed: false },
        { z: L.cockpitFrontZ, halfW: 0.52 * S, topY: L.beltlineY, floorY: L.cockpitFloorY, bellyY: 0.74 * S, cHalfW: 0.36 * S, closed: false },
        { z: L.cockpitFrontZ + 0.08 * S, halfW: 0.50 * S, topY: L.beltlineY, floorY: L.beltlineY, bellyY: 0.76 * S, cHalfW: 0.34 * S, closed: true, crownY: L.beltlineY + 0.06 * S },
        { z: 2.94 * S, halfW: 0.28 * S, topY: 1.18 * S, floorY: 1.18 * S, bellyY: 0.88 * S, cHalfW: 0.14 * S, closed: true, crownY: 1.24 * S },
        { z: zMax, halfW: 0.06 * S, topY: 1.06 * S, floorY: 1.06 * S, bellyY: 0.98 * S, cHalfW: 0.02 * S, closed: true, crownY: 1.07 * S }
    ];
    const fusePts = rawStations.map((st) => [0, 0, st.z]);
    const fuseStations = rawStations.map((st) => ({
        t: (st.z - zMin) / zSpan,
        profile: makeFuselageCockpitSection(
            st.halfW, st.topY, st.floorY, st.bellyY, st.cHalfW,
            st.closed ? { closed: true, crownY: st.crownY } : {}
        )
    }));
    const fuseGeo = makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 44, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuseMesh = markNamedPart(makeMesh('jet_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuseMesh);
    fuseGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.14 * S, 0.12 * S], [0.08 * S, 0.24 * S], [0.02 * S, 0.31 * S], [0, 0.32 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = makeMesh('nose_radome_cone', radomeGeo, matBelly);
    radome.position.set(0, 1.03 * S, zMax - 0.08 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const wingBoxFairing = makeMesh('belly_wingbox_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.28 * S, 2.18 * S, 0.08 * S, 2, 2.4)), matBelly);
    wingBoxFairing.position.set(0, 0.74 * S, -0.14 * S);
    fuselagePivot.add(wingBoxFairing);

    const dorsalGeo = makeLoftSurface(
        [[0, 1.82 * S, 0.64 * S], [0, 1.88 * S, -0.46 * S], [0, 1.78 * S, -1.96 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.24 * S },
            { t: 0.45, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.26 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.18 * S }
        ],
        { tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const dorsalSpine = markNamedPart(makeMesh('dorsal_spine_fairing', dorsalGeo, matBody));
    fuselagePivot.add(dorsalSpine);
    dorsalGeo.dispose();

    if (hasWinglets) {
        const satcomGeo = makeLoftSurface(
            [[0, 1.97 * S, -0.10 * S], [0, 2.00 * S, -0.56 * S], [0, 1.94 * S, -1.06 * S]],
            [
                { t: 0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.10 * S },
                { t: 0.45, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.19 * S },
                { t: 1, profile: 'd_trim', scaleX: 0.04 * S, scaleY: 0.08 * S }
            ],
            { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
        );
        fuselagePivot.add(markNamedPart(makeMesh('dorsal_satcom_radome', satcomGeo, matBody)));
        satcomGeo.dispose();
    }

    const cockpit = buildAircraftCockpit('jet_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: accentHex
    }, { trim: matTrim, interior: matTrim, seat: matSeat, accent: matAccent, glass: matGlass });

    const canopy = buildVehicleCanopy('jet_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const winZList = [0.28 * S, -0.20 * S, -0.68 * S, -1.16 * S];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`fuselage_cheatline_${sideTag}`, makeRoundedBox(0.03 * S, 0.085 * S, 3.05 * S, 0.01 * S, 1, 2.6), matStripe);
        stripe.position.set(sgn * (L.fuseHalfW - 0.01 * S), 1.18 * S, -0.28 * S);
        fuselagePivot.add(stripe);

        for (let i = 0; i < winZList.length; i++) {
            const wz = winZList[i];
            const bezel = makeMesh(`cabin_win_bezel_${sideTag}_${i}`, makeRecessedPanel(0.05 * S, 0.24 * S, 0.30 * S, 0.025 * S, 0.02 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
            bezel.position.set(sgn * (L.fuseHalfW - 0.015 * S), 1.44 * S, wz);
            const pane = makeMesh(`cabin_win_pane_${sideTag}_${i}`, makeRoundedBox(0.02 * S, 0.17 * S, 0.23 * S, 0.01 * S, 1, 2.8), matCabinWin, false);
            pane.position.set(sgn * (L.fuseHalfW - 0.005 * S), 1.44 * S, wz);
            fuselagePivot.add(bezel, pane);
        }
    }

    const doorFrame = makeMesh('port_airstair_door_frame', makeRecessedPanel(0.05 * S, 0.78 * S, 0.54 * S, 0.03 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    doorFrame.position.set(L.fuseHalfW - 0.02 * S, 1.24 * S, 0.62 * S);
    const doorStepLight = makeMesh('port_entry_light', makeRoundedBox(0.03 * S, 0.04 * S, 0.14 * S, 0.008 * S, 1, 2.5), matTaxiLight, false);
    doorStepLight.position.set(L.fuseHalfW + 0.005 * S, 1.66 * S, 0.62 * S);
    const pitotGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.01 * S], [0.012 * S, 0.18 * S], [0.005 * S, 0.28 * S], [0, 0.29 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotProbe = makeMesh('port_pitot_probe', pitotGeo, matChrome);
    pitotProbe.position.set(0.52 * S, 1.14 * S, 2.44 * S);
    pitotGeo.dispose();

    const vhfGeo = makeLoftSurface(
        [[-0.32 * S, 1.78 * S, -0.08 * S], [-0.36 * S, 2.04 * S, -0.22 * S]],
        [{ t: 0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.22 * S }, { t: 1, profile: 'airfoil', thickness: 0.014 * S, chord: 0.11 * S }],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vhfBlade = makeMesh('stbd_vhf_antenna', vhfGeo, matTrim);
    vhfGeo.dispose();
    const apuGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.055 * S, 0.22 * S], [0, 0.22 * S]], 10);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuShroud = makeMesh('stbd_apu_exhaust', apuGeo, matSteel);
    apuShroud.position.set(-0.28 * S, 1.48 * S, -2.72 * S);
    apuGeo.dispose();
    fuselagePivot.add(doorFrame, doorStepLight, pitotProbe, vhfBlade, apuShroud);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.48 * S, 0.78 * S, 0.12 * S],
                [sgn * (L.halfSpan * 0.56), 0.88 * S, -0.34 * S],
                [sgn * L.halfSpan, 0.98 * S, -0.82 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.66 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.12 * S, chord: 1.04 * S },
                { t: 1, profile: 'airfoil', thickness: 0.075 * S, chord: 0.56 * S }
            ],
            { tubularSeg: 18, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.halfSpan * 0.68), 0.90 * S, -0.94 * S], {
            role: 'wing_aileron', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.28, sgn * 0.06] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.42, 0.048 * S, 0.22 * S, 0.012 * S, 1, 2.5)), matStripe);
        ailMesh.position.set(0, 0, -0.10 * S);
        ailOffset.add(ailMesh);

        const navMat = side === 'l' ? matNavPort : matNavStbd;
        if (hasWinglets) {
            const wlGeo = makeLoftSurface(
                [
                    [sgn * (L.halfSpan - 0.04 * S), 0.96 * S, -0.82 * S],
                    [sgn * (L.halfSpan + 0.06 * S), 1.30 * S, -1.00 * S],
                    [sgn * (L.halfSpan + 0.15 * S), 1.64 * S, -1.16 * S]
                ],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.54 * S },
                    { t: 0.5, profile: 'airfoil', thickness: 0.052 * S, chord: 0.40 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.26 * S }
                ],
                { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
            );
            fuselagePivot.add(markNamedPart(makeMesh(`winglet_${side}`, wlGeo, matStripe)));
            wlGeo.dispose();

            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.05 * S, 0.05 * S, 0.14 * S, 0.014 * S, 1, 2.6), navMat, false);
            navLens.position.set(sgn * (L.halfSpan + 0.03 * S), 1.00 * S, -0.64 * S);
            fuselagePivot.add(navLens);
        } else {
            const podGeo = makeLatheProfile([
                [0, -0.40 * S], [0.055 * S, -0.26 * S], [0.068 * S, 0.0], [0.058 * S, 0.24 * S], [0.025 * S, 0.36 * S], [0, 0.40 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const pod = makeMesh(`wingtip_fairing_${side}`, podGeo, matStripe);
            pod.position.set(sgn * (L.halfSpan + 0.02 * S), 0.98 * S, -0.80 * S);
            fuselagePivot.add(pod);
            podGeo.dispose();

            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.045 * S, 0.045 * S, 0.11 * S, 0.012 * S, 1, 2.6), navMat, false);
            navLens.position.set(sgn * (L.halfSpan + 0.06 * S), 0.98 * S, -0.58 * S);
            fuselagePivot.add(navLens);
        }

        const pylonGeo = makeLoftSurface(
            [[sgn * 0.48 * S, L.engineY - 0.04 * S, L.engineZ + 0.08 * S], [sgn * (L.engineX - 0.22 * S), L.engineY, L.engineZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.88 * S },
                { t: 1, profile: 'airfoil', thickness: 0.10 * S, chord: 0.78 * S }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`engine_pylon_${side}`, pylonGeo, matBelly));
        pylonGeo.dispose();

        const cowlGeo = makeLatheProfile([
            [0, -0.78 * S], [0.20 * S, -0.78 * S], [0.26 * S, -0.56 * S], [L.rNacelle, -0.10 * S],
            [L.rNacelle * 1.02, 0.38 * S], [L.rNacelle * 0.94, 0.72 * S], [L.rNacelle * 0.82, 0.76 * S],
            [L.rNacelle * 0.74, 0.66 * S], [0, 0.56 * S]
        ], 18);
        cowlGeo.rotateX(Math.PI * 0.5);
        const cowl = markNamedPart(makeMesh(`engine_nacelle_${side}`, cowlGeo, matBody));
        cowl.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(cowl);
        cowlGeo.dispose();

        const lipGeo = makeLatheProfile([
            [L.rNacelle * 0.78, 0.64 * S], [L.rNacelle * 0.96, 0.68 * S], [L.rNacelle * 0.95, 0.78 * S],
            [L.rNacelle * 0.79, 0.78 * S], [L.rNacelle * 0.76, 0.70 * S], [L.rNacelle * 0.78, 0.64 * S]
        ], 18);
        lipGeo.rotateX(Math.PI * 0.5);
        const lip = makeMesh(`engine_intake_lip_${side}`, lipGeo, matChrome);
        lip.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(lip);
        lipGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, -0.92 * S], [0.14 * S, -0.90 * S], [0.22 * S, -0.72 * S], [0, -0.70 * S]
        ], 14);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const nozzle = makeMesh(`engine_nozzle_${side}`, nozzleGeo, matSteel);
        nozzle.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(nozzle);
        nozzleGeo.dispose();

        const coreRing = makeMesh(`engine_core_glow_${side}`, makeRoundedBox(0.20 * S, 0.20 * S, 0.04 * S, 0.08 * S, 2, 2.5), matAccent, false);
        coreRing.position.set(sgn * L.engineX, L.engineY, L.engineZ - 0.89 * S);
        fuselagePivot.add(coreRing);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot, [sgn * L.engineX, L.engineY, L.engineZ + 0.62 * S], {
            role: 'turbofan_rotor', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 420, spinAxis: 'z' }
        }));
        const spinnerGeo = makeLatheProfile([[0, 0], [0.085 * S, 0.0], [0.068 * S, 0.10 * S], [0.02 * S, 0.16 * S], [0, 0.17 * S]], 12);
        spinnerGeo.rotateX(Math.PI * 0.5);
        fanPivot.add(makeMesh(`fan_spinner_${side}`, spinnerGeo, matChrome));
        spinnerGeo.dispose();
        const bladeGeo = makeRoundedBox(0.055 * S, L.rNacelle * 0.68, 0.018 * S, 0.008 * S, 1, 2.4);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${side}_${b}`, bladeGeo, matSteel);
            blade.position.set(Math.cos(ang) * L.rNacelle * 0.36, Math.sin(ang) * L.rNacelle * 0.36, 0.02 * S);
            blade.rotation.set(0.25, 0, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }
        bladeGeo.dispose();
    }

    const vFinGeo = makeLoftSurface(
        [[0, 1.48 * S, -2.02 * S], [0, 2.34 * S, -2.56 * S], [0, L.tailTopY, -3.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.56 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.14 * S, chord: 1.20 * S },
            { t: 1, profile: 'airfoil', thickness: 0.10 * S, chord: 0.88 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_stabilizer', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    mountSurfaceDecal('tail_livery_l', vFinMesh, tailDecalMat, [0.56 * S, 0.30 * S], { face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0.12 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('tail_livery_r', vFinMesh, tailDecalMat, [0.56 * S, 0.30 * S], { face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.06 * S, 0.12 * S], conformToSurface: 'auto' });

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 2.34 * S, -3.08 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.46, 0, 0] });
    const rudderMesh = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.44 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matStripe);
    rudderMesh.position.set(0, 0, -0.13 * S);
    rudderOffset.add(rudderMesh);

    const bulletGeo = makeLatheProfile([
        [0, -0.58 * S], [0.09 * S, -0.44 * S], [0.13 * S, -0.05 * S], [0.11 * S, 0.36 * S], [0.04 * S, 0.56 * S], [0, 0.60 * S]
    ], 14);
    bulletGeo.rotateX(Math.PI * 0.5);
    const bulletFairing = makeMesh('t_tail_bullet_fairing', bulletGeo, matBelly);
    bulletFairing.position.set(0, L.tailTopY + 0.02 * S, -2.98 * S);
    fuselagePivot.add(bulletFairing);
    bulletGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.06 * S, L.tailTopY + 0.02 * S, -2.98 * S], [sgn * L.tailHalfSpan, L.tailTopY - 0.04 * S, -3.44 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.78 * S },
                { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: 0.42 * S }
            ],
            { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(markNamedPart(makeMesh(`horiz_stabilizer_${side}`, hStabGeo, matBody)));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * (L.tailHalfSpan * 0.56), L.tailTopY - 0.01 * S, -3.52 * S], {
            role: 'tail_elevator', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, -sgn * 0.30, 0] });
        const elevMesh = makeMesh(`elevator_blade_${side}`, makeRoundedBox(L.tailHalfSpan * 0.68, 0.042 * S, 0.18 * S, 0.01 * S, 1, 2.5), matStripe);
        elevMesh.position.set(0, 0, -0.09 * S);
        elevOffset.add(elevMesh);
    }

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, 0.76 * S, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [-88, 0] }
    }));
    const noseDrop = 0.76 * S - L.rWheel;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDrop * 0.56, 0], 0.042 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_lower', [0, -noseDrop * 0.48, 0], [0, -noseDrop * 0.80, 0], 0.028 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.02 * S, -0.22 * S], [0, -noseDrop * 0.48, 0], 0.022 * S, matSteel, { parent: gearFrontPivot });
    const noseYoke = makeMesh('nose_gear_yoke', makeRoundedBox(0.18 * S, 0.05 * S, 0.08 * S, 0.014 * S, 1, 2.4), matSteel);
    noseYoke.position.set(0, -noseDrop * 0.80, 0);
    gearFrontPivot.add(noseYoke);
    makeStrutBetween('nose_fork_l', [0.08 * S, -noseDrop * 0.80, 0], [0.08 * S, -noseDrop, 0], 0.020 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [-0.08 * S, -noseDrop * 0.80, 0], [-0.08 * S, -noseDrop, 0], 0.020 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_pin', [-0.085 * S, -noseDrop, 0], [0.085 * S, -noseDrop, 0], 0.018 * S, matChrome, { parent: gearFrontPivot });
    const taxiLamp = makeMesh('nose_taxi_light', makeRoundedBox(0.08 * S, 0.06 * S, 0.05 * S, 0.014 * S, 1, 2.5), matTaxiLight, false);
    taxiLamp.position.set(0, -noseDrop * 0.42, 0.055 * S);
    gearFrontPivot.add(taxiLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel * 0.86, tireW: L.tireW * 0.82, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    wheelFrontPivot.position.y = -(0.76 * S - L.rWheel * 0.86);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nDoor = makeMesh(`nose_gear_door_${side}`, makeRoundedBox(0.03 * S, 0.20 * S, 0.46 * S, 0.008 * S, 1, 2.4), matBelly);
        nDoor.position.set(sgn * 0.16 * S, 0.66 * S, L.noseGearZ - 0.04 * S);
        fuselagePivot.add(nDoor);

        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, 0.82 * S, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['z'], limitsDeg: { z: sgn > 0 ? [0, 86] : [-86, 0] }
        }));
        const mainDrop = 0.82 * S - L.rWheel;
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.05 * S, 0], [0, -mainDrop * 0.58, 0], 0.048 * S, matSteel, { parent: gPivot });
        makeStrutBetween(`main_oleo_lower_${side}`, [0, -mainDrop * 0.48, 0], [0, -mainDrop, 0], 0.032 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.28 * S, 0.02 * S, 0], [0, -mainDrop * 0.46, 0], 0.024 * S, matSteel, { parent: gPivot });
        makeStrutBetween(`main_axle_${side}`, [0, -mainDrop, 0], [sgn * 0.13 * S, -mainDrop, 0], 0.024 * S, matChrome, { parent: gPivot });

        const strutDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.032 * S, 0.44 * S, 0.26 * S, 0.010 * S, 1, 2.4), matBelly);
        strutDoor.position.set(sgn * 0.055 * S, -mainDrop * 0.36, 0);
        gPivot.add(strutDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_m${side}_pivot`, gPivot, [sgn * 0.12 * S, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_m${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, L.engineZ - 0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, L.engineZ - 0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.28 * S, 0], halfExtents: [0.74 * S, 0.66 * S, L.fuseL * 0.48], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.52, 0.88 * S, -0.34 * S], rot: [0, -0.28, 0.06],
        halfExtents: [L.halfSpan * 0.50, 0.14 * S, 0.68 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.52, 0.88 * S, -0.34 * S], rot: [0, 0.28, -0.06],
        halfExtents: [L.halfSpan * 0.50, 0.14 * S, 0.68 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, 2.38 * S, -2.72 * S], rot: [-0.40, 0, 0],
        halfExtents: [L.tailHalfSpan * 0.85, 0.96 * S, 0.58 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.halfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}
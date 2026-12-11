// Asset: allied_harrier_jump_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Allied VTOL Harrier Jump Jet: open-bay cockpit + bubble canopy + piston, twin side intakes, 4 Pegasus vectoring nozzles, swept anhedral wings, tricycle gear & modular strike ordnance.

export const meta = {
    id: 'allied_harrier_jump_jet',
    name: 'Allied Harrier Jump Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'vtol_aircraft', 'openable_canopy'],
    sceneTags: ['aircraft', 'jet', 'vtol', 'harrier', 'military', 'allied', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'naval_slate', 'desert_hawk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        ordnanceLoadout: { type: 'select', group: 'structure', default: 'full_strike', options: ['full_strike', 'interceptor', 'clean_ferry'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Strike', values: { colorway: 'allied_cobalt', accentColor: '', wingSpan: 6.2, ordnanceLoadout: 'full_strike', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ferry', values: { colorway: 'naval_slate', accentColor: '', wingSpan: 5.4, ordnanceLoadout: 'clean_ferry', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Strike Open', values: { colorway: 'allied_cobalt', accentColor: '', wingSpan: 7.0, ordnanceLoadout: 'full_strike', openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Interceptor', values: { colorway: 'naval_slate', accentColor: '#00E5FF', wingSpan: 6.2, ordnanceLoadout: 'interceptor', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Hawk Open', values: { colorway: 'desert_hawk', accentColor: '#FF9E2C', wingSpan: 6.6, ordnanceLoadout: 'interceptor', openAmount: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['allied_carrier_deck_catapult', 'allied_tactical_pilot', 'allied_vtol_missile_pod', 'allied_radar_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'naval_slate', 'desert_hawk'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.4, 7.0, 6.2);
    const ordnanceLoadout = pick(options.ordnanceLoadout, ['full_strike', 'interceptor', 'clean_ferry'], 'full_strike');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, ordnanceLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: { body: '#6E8296', secondary: '#2F6FD6', trim: '#28303B', accent: '#E8EEF5', light: '#00E5FF', code: 'AF-08' },
        naval_slate: { body: '#5A6573', secondary: '#39424E', trim: '#222831', accent: '#F2B705', light: '#00E5FF', code: 'NV-14' },
        desert_hawk: { body: '#C6AE8B', secondary: '#7C6952', trim: '#2E2B27', accent: '#C93B4B', light: '#FF9E2C', code: 'DH-22' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        halfSpan: wingSpan * 0.5 * S,
        wingSpanScaled: wingSpan * S,
        bellyY: 0.72 * S,
        beltlineY: 1.46 * S,
        cockpitRearZ: 0.68 * S,
        cockpitFrontZ: 2.08 * S,
        cockpitW: 0.92 * S,
        tubDepth: 0.44 * S,
        noseBaseZ: 2.70 * S,
        tailZ: -3.25 * S,
        rWheel: 0.24 * S,
        rNoseWheel: 0.19 * S,
        tireW: 0.18 * S,
        noseTireW: 0.14 * S,
        noseGearZ: 2.05 * S,
        mainGearZ: -0.38 * S,
        mainGearX: 0.78 * S,
        rNozzle: 0.20 * S,
        rPod: 0.13 * S,
        rMissile: 0.068 * S
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.30, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.16,
        hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_jet_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_jet_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.34, metalness: 0.12
    });
    const matDarkMetal = makeMat('mat_jet_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matInterior = makeMat('mat_jet_interior', 'secondary_trim', {
        color: '#2B3038', roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_jet_emissive', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThrusterGlow = makeMat('mat_jet_thruster_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#22E580', roughness: 0.14, metalness: 0.05,
        emissive: '#22E580', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#22E580', dayEmissiveIntensity: 0.25,
        nightEmissive: '#22E580', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const roundelDecalMat = makeCanvasDecal('mat_allied_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1D3E78';
        ctx.fillRect(w * 0.06, cy - h * 0.13, w * 0.88, h * 0.26);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(w * 0.09, cy - h * 0.08, w * 0.82, h * 0.16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.09, cy - h * 0.025, w * 0.82, h * 0.05);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = '#1D3E78';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#EEF5FB';
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.19 : w * 0.08;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = '#EEF5FB';
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.08, transparent: true });

    const tailCodeDecalMat = makeCanvasDecal('mat_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.16);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.06, h * 0.32, w * 0.88, h * 0.05);
        ctx.font = 'bold 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#EEF5FB';
        ctx.strokeStyle = '#181E27';
        ctx.lineWidth = 10;
        ctx.strokeText(pal.code, w * 0.5, h * 0.66, w * 0.86);
        ctx.fillText(pal.code, w * 0.5, h * 0.66, w * 0.86);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_secondary) matByName.mat_jet_secondary.color.set(p.secondary);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(p.accent);
        if (matByName.mat_jet_emissive) {
            matByName.mat_jet_emissive.color.set(lx);
            setDayEmissive(matByName.mat_jet_emissive, lx, 0.30);
            setNightEmissive(matByName.mat_jet_emissive, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-12, 12], z: [-25, 25] }
    }));

    const sTailTip = makeFuselageCockpitSection(0.18 * S, 1.38 * S, null, 1.08 * S, 0.10 * S, { closed: true, crownY: 1.44 * S });
    const sTailMid = makeFuselageCockpitSection(0.38 * S, 1.50 * S, null, 0.88 * S, 0.24 * S, { closed: true, crownY: 1.58 * S });
    const sAftBay = makeFuselageCockpitSection(0.62 * S, 1.56 * S, null, 0.74 * S, 0.40 * S, { closed: true, crownY: 1.66 * S });
    const sMidBay = makeFuselageCockpitSection(0.68 * S, 1.56 * S, null, 0.72 * S, 0.44 * S, { closed: true, crownY: 1.66 * S });
    const sCockpitRearBulk = makeFuselageCockpitSection(0.64 * S, L.beltlineY, null, 0.74 * S, L.cockpitW * 0.5, { closed: true, crownY: 1.55 * S });
    const sCockpitRearOpen = makeFuselageCockpitSection(0.62 * S, L.beltlineY, L.beltlineY - L.tubDepth, 0.75 * S, L.cockpitW * 0.5, { sillWidth: 0.14 * S });
    const sCockpitMidOpen = makeFuselageCockpitSection(0.58 * S, L.beltlineY, L.beltlineY - L.tubDepth, 0.78 * S, L.cockpitW * 0.48, { sillWidth: 0.13 * S });
    const sCockpitFwdOpen = makeFuselageCockpitSection(0.50 * S, L.beltlineY - 0.02 * S, L.beltlineY - L.tubDepth + 0.02 * S, 0.84 * S, L.cockpitW * 0.43, { sillWidth: 0.11 * S });
    const sCockpitFwdBulk = makeFuselageCockpitSection(0.48 * S, L.beltlineY - 0.03 * S, null, 0.86 * S, L.cockpitW * 0.42, { closed: true, crownY: 1.47 * S });
    const sNoseBase = makeFuselageCockpitSection(0.34 * S, 1.32 * S, null, 0.96 * S, 0.22 * S, { closed: true, crownY: 1.36 * S });

    const fuselagePts = [
        [0, 0, L.tailZ],
        [0, 0, -2.20 * S],
        [0, 0, -1.00 * S],
        [0, 0, 0.05 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 1.42 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.noseBaseZ]
    ];
    const fuselageStations = [
        { t: 0.00, profile: sTailTip },
        { t: 0.18, profile: sTailMid },
        { t: 0.38, profile: sAftBay },
        { t: 0.55, profile: sMidBay },
        { t: 0.647, profile: sCockpitRearBulk },
        { t: 0.660, profile: sCockpitRearOpen },
        { t: 0.785, profile: sCockpitMidOpen },
        { t: 0.896, profile: sCockpitFwdOpen },
        { t: 0.909, profile: sCockpitFwdBulk },
        { t: 1.00, profile: sNoseBase }
    ];
    const fuselageGeo = makeLoftSurface(fuselagePts, fuselageStations, {
        tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    });
    const fuselageMesh = markNamedPart(makeMesh('harrier_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.32 * S, 0.18 * S], [0.24 * S, 0.48 * S],
        [0.13 * S, 0.74 * S], [0.045 * S, 0.90 * S], [0, 0.94 * S]
    ], 16, [1.0, 1.0, 0.72]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('nose_radome', radomeGeo, matSecondary));
    radomeMesh.position.set(0, 1.14 * S, L.noseBaseZ - 0.05 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const pitotGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.14 * S], [0.006 * S, 0.36 * S], [0, 0.38 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotMesh = makeMesh('nose_pitot_probe', pitotGeo, matChrome);
    pitotMesh.position.set(0, 1.14 * S, L.noseBaseZ + 0.85 * S);
    fuselagePivot.add(pitotMesh);
    pitotGeo.dispose();

    const taxiBezel = makeMesh('nose_taxi_bezel', makeRecessedPanel(0.16 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
    taxiBezel.position.set(0, 0.99 * S, L.noseBaseZ + 0.24 * S);
    const taxiLens = makeMesh('nose_taxi_light', makeRoundedBox(0.11 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matEmissive, false);
    taxiLens.position.set(0, 0.99 * S, L.noseBaseZ + 0.265 * S);
    fuselagePivot.add(taxiBezel, taxiLens);

    const cockpit = buildAircraftCockpit('harrier', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior, seat: matInterior, dark: matDarkMetal, accent: matAccent, glass: matGlass });

    const canopy = buildVehicleCanopy('harrier_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal, [0.018 * S, 0.011 * S],
        { cylinder: matDarkMetal, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const spineGeo = makeLoftSurface(
        [[0, 1.54 * S, L.cockpitRearZ - 0.04 * S], [0, 1.62 * S, -0.30 * S], [0, 1.56 * S, -1.75 * S], [0, 1.42 * S, -2.85 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.36 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.40 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.30 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.16 * S }
        ],
        { tubularSeg: 16, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_avionics_spine', spineGeo, matBody)));
    spineGeo.dispose();

    const iffAntenna = makeMesh('dorsal_iff_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.22 * S, 0.008 * S, 1, 2.4, 0.58)), matAccent);
    iffAntenna.position.set(0.08 * S, 1.84 * S, -0.52 * S);
    iffAntenna.rotation.x = -0.22;
    fuselagePivot.add(iffAntenna);

    const probePts = [
        [-0.56 * S, 1.18 * S, 1.28 * S],
        [-0.72 * S, 1.22 * S, 1.56 * S],
        [-0.76 * S, 1.24 * S, 2.18 * S],
        [-0.76 * S, 1.24 * S, 2.52 * S]
    ];
    const probeMesh = markNamedPart(makeMesh('refueling_probe_r', makeTaperedTube(probePts, [0.052 * S, 0.038 * S, 0.030 * S, 0.022 * S], 14, 8), matDarkMetal));
    const probeTipGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.038 * S, 0.05 * S], [0.020 * S, 0.11 * S], [0, 0.12 * S]], 10);
    probeTipGeo.rotateX(Math.PI * 0.5);
    const probeTip = makeMesh('refueling_probe_tip', probeTipGeo, matChrome);
    probeTip.position.set(-0.76 * S, 1.24 * S, 2.50 * S);
    fuselagePivot.add(probeMesh, probeTip);
    probeTipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const intakeBodyGeo = makeLoftSurface(
            [[sgn * 0.68 * S, 1.16 * S, -0.10 * S], [sgn * 0.80 * S, 1.18 * S, 0.56 * S], [sgn * 0.78 * S, 1.18 * S, 1.22 * S]],
            [
                { t: 0.0, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.30 * S },
                { t: 0.55, profile: 'rect', scaleX: 0.32 * S, scaleY: 0.40 * S },
                { t: 1.0, profile: 'rect', scaleX: 0.28 * S, scaleY: 0.38 * S }
            ],
            { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const intakeCowling = markNamedPart(makeMesh(`side_intake_${side}`, intakeBodyGeo, matSecondary));
        fuselagePivot.add(intakeCowling);
        intakeBodyGeo.dispose();

        const intakeMouth = makeMesh(`intake_mouth_${side}`, makeRecessedPanel(0.46 * S, 0.62 * S, 0.14 * S, 0.048 * S, 0.095 * S, 0.012 * S), matTrim);
        intakeMouth.position.set(sgn * 0.79 * S, 1.18 * S, 1.22 * S);
        const splitterPlate = makeMesh(`intake_splitter_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.64 * S, 0.34 * S, 0.008 * S, 1, 2.4)), matDarkMetal);
        splitterPlate.position.set(sgn * 0.58 * S, 1.18 * S, 1.18 * S);
        const blowInPanel = makeMesh(`intake_blowin_doors_${side}`, makeRecessedPanel(0.07 * S, 0.34 * S, 0.42 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkMetal);
        blowInPanel.position.set(sgn * 1.03 * S, 1.22 * S, 0.82 * S);
        fuselagePivot.add(intakeMouth, splitterPlate, blowInPanel);
    }

    const nozzleDrumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rNozzle * 0.88, -0.14 * S], [L.rNozzle * 0.92, 0.14 * S], [0, 0.14 * S]
    ], 12);
    nozzleDrumGeo.rotateZ(Math.PI * 0.5);
    const nozzleShroudGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.96, 0], [L.rNozzle * 0.90, 0.18 * S],
        [L.rNozzle * 0.72, 0.40 * S], [L.rNozzle * 0.60, 0.40 * S], [L.rNozzle * 0.66, 0.12 * S], [0, 0.08 * S]
    ], 14);
    nozzleShroudGeo.rotateX(-Math.PI * 0.5);
    const nozzleCoreGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.54, 0], [L.rNozzle * 0.44, 0.12 * S], [0, 0.12 * S]
    ], 10);
    nozzleCoreGeo.rotateX(-Math.PI * 0.5);

    let thrusterIdx = 1;
    for (const [rowTag, zPos, xOff] of [['f', 0.24 * S, 0.76 * S], ['r', -0.82 * S, 0.68 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const nPivot = markNamedPart(mountPivotAtLocal(`nozzle_${rowTag}${side}_pivot`, fuselagePivot, [sgn * xOff, 0.98 * S, zPos], {
                role: 'vtol_nozzle', axes: ['x'], limitsDeg: { x: [0, 95] }
            }));
            const drum = makeMesh(`nozzle_drum_${rowTag}${side}`, nozzleDrumGeo, matDarkMetal);
            const shroud = makeMesh(`nozzle_shroud_${rowTag}${side}`, nozzleShroudGeo, matDarkMetal);
            shroud.position.set(sgn * 0.06 * S, 0, -0.02 * S);
            const core = makeMesh(`nozzle_core_${rowTag}${side}`, nozzleCoreGeo, matThrusterGlow, false);
            core.position.set(sgn * 0.06 * S, 0, -0.22 * S);
            nPivot.add(drum, shroud, core);

            const shield = makeMesh(`heat_shield_${rowTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.28 * S, 0.44 * S, 0.010 * S, 1, 2.4)), matChrome);
            shield.position.set(sgn * (xOff - 0.10 * S), 0.98 * S, zPos - 0.34 * S);
            fuselagePivot.add(shield);

            addSocket(`thruster_fx_${thrusterIdx}`, nPivot, [sgn * 0.06 * S, 0, -0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
            thrusterIdx += 1;
        }
    }
    nozzleDrumGeo.dispose();
    nozzleShroudGeo.dispose();
    nozzleCoreGeo.dispose();

    const outriggerPodGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.04 * S], [0.095 * S, 0.24 * S], [0.095 * S, 0.62 * S], [0.055 * S, 0.80 * S], [0, 0.84 * S]
    ], 12);
    outriggerPodGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.44 * S, 1.54 * S, -0.08 * S],
            [sgn * (L.halfSpan * 0.54), 1.39 * S, -0.58 * S],
            [sgn * L.halfSpan, 1.22 * S, -1.16 * S]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0.0, profile: 'airfoil', chord: 1.92 * S, thickness: 0.16 * S },
            { t: 0.54, profile: 'airfoil', chord: 1.32 * S, thickness: 0.115 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.62 * S, thickness: 0.062 * S }
        ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const lerxPts = [
            [sgn * 0.46 * S, 1.48 * S, 0.72 * S],
            [sgn * 0.84 * S, 1.46 * S, 0.46 * S],
            [sgn * 1.12 * S, 1.44 * S, 0.16 * S]
        ];
        const lerxGeo = makeLoftSurface(lerxPts, [
            { t: 0.0, profile: 'airfoil', chord: 0.52 * S, thickness: 0.075 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.76 * S, thickness: 0.090 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        fuselagePivot.add(makeMesh(`wing_lerx_${side}`, lerxGeo, matSecondary));
        lerxGeo.dispose();

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.halfSpan * 0.74), 1.31 * S, -1.36 * S], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.34, -sgn * 0.11] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.36, 0.044 * S, 0.24 * S, 0.008 * S, 1, 2.4)), matSecondary);
        ailBlade.position.set(0, 0, -0.09 * S);
        ailOffset.add(ailBlade);

        const outPod = makeMesh(`outrigger_pod_${side}`, outriggerPodGeo, matTrim);
        outPod.position.set(sgn * (L.halfSpan - 0.24 * S), 1.18 * S, -1.52 * S);
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.08 * S, 0.046 * S, 0.16 * S, 0.012 * S, 1, 2.6), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.01 * S), 1.22 * S, -1.16 * S);
        fuselagePivot.add(outPod, navLight);

        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, roundelDecalMat, [0.74 * S, 0.42 * S], {
            face: '+y', surfaceOffset: 0.005 * S, offsetUV: [sgn * 0.12 * S, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: fuselagePivot,
            center: [sgn * (L.halfSpan * 0.54), 1.38 * S, -0.64 * S],
            rot: [0, -sgn * 0.34, -sgn * 0.11],
            halfExtents: [L.halfSpan * 0.48, 0.11 * S, 0.68 * S],
            layer: 'vehicle'
        });
    }
    outriggerPodGeo.dispose();

    const finGeo = makeLoftSurface(
        [[0, 1.48 * S, -2.26 * S], [0, 2.18 * S, -2.62 * S], [0, 2.86 * S, -2.92 * S]],
        [
            { t: 0.0, profile: 'airfoil', chord: 1.56 * S, thickness: 0.14 * S },
            { t: 0.5, profile: 'airfoil', chord: 1.10 * S, thickness: 0.10 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.64 * S, thickness: 0.068 * S }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFinMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(tailFinMesh);
    finGeo.dispose();

    const rwrPod = makeMesh('tail_rwr_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.56 * S, 0.024 * S, 2, 2.5)), matSecondary);
    rwrPod.position.set(0, 2.86 * S, -2.92 * S);
    const tailStrobe = makeMesh('tail_beacon', makeRoundedBox(0.055 * S, 0.055 * S, 0.07 * S, 0.012 * S, 1, 2.6), matNavRed, false);
    tailStrobe.position.set(0, 2.93 * S, -3.02 * S);
    fuselagePivot.add(rwrPod, tailStrobe);

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`tail_code_${sgn > 0 ? 'l' : 'r'}`, tailFinMesh, tailCodeDecalMat, [0.46 * S, 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.06 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 2.12 * S, -3.14 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0.14, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 1.12 * S, 0.28 * S, 0.012 * S, 1, 2.4)), matSecondary);
    rudderBlade.position.set(0, 0, -0.12 * S);
    rudderOffset.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stabGeo = makeLoftSurface(
            [[sgn * 0.20 * S, 1.32 * S, -2.56 * S], [sgn * 1.48 * S, 1.14 * S, -3.08 * S]],
            [
                { t: 0.0, profile: 'airfoil', chord: 0.96 * S, thickness: 0.085 * S },
                { t: 1.0, profile: 'airfoil', chord: 0.42 * S, thickness: 0.044 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`horizontal_stabilizer_${side}`, stabGeo, matBody));
        stabGeo.dispose();
    }

    const ventralFin = makeMesh('ventral_tail_strake', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.26 * S, 1.18 * S, 0.014 * S, 1, 2.4)), matTrim);
    ventralFin.position.set(0, 0.88 * S, -2.38 * S);
    const tailPuffer = makeMesh('tail_puffer_nozzle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.30 * S, 0.024 * S, 1, 2.4)), matDarkMetal);
    tailPuffer.position.set(0, 1.24 * S, L.tailZ - 0.06 * S);
    fuselagePivot.add(ventralFin, tailPuffer);

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, 0.84 * S, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseBayDoor = makeMesh('gear_bay_door_f', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.56 * S, 0.008 * S, 1, 2.4)), matTrim);
    noseBayDoor.position.set(0.18 * S, -0.08 * S, -0.08 * S);
    noseBayDoor.rotation.z = 1.28;
    const noseUpperStrut = makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -0.34 * S, 0], [0.046 * S, 0.038 * S], matDarkMetal, { parent: gearFrontPivot });
    const noseLowerPiston = makeStrutBetween('nose_oleo_piston', [0, -0.32 * S, 0], [0, -0.52 * S, 0], [0.030 * S, 0.028 * S], matChrome, { parent: gearFrontPivot });
    const noseDragBrace = makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.24 * S], [0, -0.34 * S, 0], 0.020 * S, matDarkMetal, { parent: gearFrontPivot });
    const noseForkL = makeStrutBetween('nose_fork_l', [0, -0.50 * S, 0], [0.10 * S, -(0.84 * S - L.rNoseWheel), 0], 0.022 * S, matDarkMetal, { parent: gearFrontPivot });
    const noseForkR = makeStrutBetween('nose_fork_r', [0, -0.50 * S, 0], [-0.10 * S, -(0.84 * S - L.rNoseWheel), 0], 0.022 * S, matDarkMetal, { parent: gearFrontPivot });
    const noseAxle = makeStrutBetween('nose_axle', [-0.11 * S, -(0.84 * S - L.rNoseWheel), 0], [0.11 * S, -(0.84 * S - L.rNoseWheel), 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    gearFrontPivot.add(noseBayDoor);
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -(0.84 * S - L.rNoseWheel), 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.86 * S, 0.045 * S, 2, 2.5)), matBody);
        sponson.position.set(sgn * (L.mainGearX - 0.14 * S), 0.80 * S, L.mainGearZ);
        fuselagePivot.add(sponson);

        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, 0.80 * S, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 92] }
        }));
        const dropY = -(0.80 * S - L.rWheel);
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.04 * S, 0], [0, -0.30 * S, 0], [0.052 * S, 0.044 * S], matDarkMetal, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -0.28 * S, 0], [0, dropY + 0.04 * S, 0], [0.034 * S, 0.032 * S], matChrome, { parent: gPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.22 * S, 0.02 * S, -0.22 * S], [0, -0.28 * S, 0], 0.024 * S, matDarkMetal, { parent: gPivot });
        makeStrutBetween(`main_axle_${side}`, [0, dropY, 0], [sgn * 0.16 * S, dropY, 0], 0.030 * S, matChrome, { parent: gPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [sgn * 0.15 * S, dropY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }

    if (ordnanceLoadout !== 'clean_ferry') {
        const missileBodyGeo = makeLatheProfile([
            [0, 0], [L.rMissile, 0], [L.rMissile, 1.34 * S], [L.rMissile * 0.65, 1.50 * S], [0, 1.58 * S]
        ], 10);
        missileBodyGeo.rotateX(Math.PI * 0.5);
        const missileBandGeo = makeLatheProfile([
            [0, 0], [L.rMissile * 1.06, 0], [L.rMissile * 1.06, 0.12 * S], [0, 0.12 * S]
        ], 10);
        missileBandGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const outerX = sgn * (L.halfSpan * 0.68);
            const outerY = 1.30 * S;
            const outerZ = -0.88 * S;
            const outerPylon = makeMesh(`outer_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.26 * S, 0.84 * S, 0.014 * S, 1, 2.4)), matTrim);
            outerPylon.position.set(outerX, outerY - 0.11 * S, outerZ);
            fuselagePivot.add(outerPylon);

            const mGroup = makeGroup(`aim9_missile_${side}`);
            mGroup.position.set(outerX, outerY - 0.29 * S, outerZ - 0.72 * S);
            mGroup.add(makeMesh(`missile_body_${side}`, missileBodyGeo, matAccent));
            const band = makeMesh(`missile_band_${side}`, missileBandGeo, matSecondary);
            band.position.set(0, 0, 1.18 * S);
            mGroup.add(band);
            for (const ang of [Math.PI * 0.25, Math.PI * 0.75]) {
                const fin = makeMesh(`missile_fin_${side}_${Math.round(ang * 10)}`, makeRoundedBox(0.28 * S, 0.018 * S, 0.24 * S, 0.004 * S, 1, 2.4), matDarkMetal);
                fin.position.set(0, 0, 0.16 * S);
                fin.rotation.z = ang;
                mGroup.add(fin);
            }
            fuselagePivot.add(mGroup);
        }
        missileBodyGeo.dispose();
        missileBandGeo.dispose();
    }

    if (ordnanceLoadout === 'full_strike') {
        const rocketPodGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.85, 0], [L.rPod, 0.14 * S], [L.rPod, 1.06 * S], [L.rPod * 0.76, 1.24 * S], [0, 1.26 * S]
        ], 12);
        rocketPodGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const innerX = sgn * (L.halfSpan * 0.42);
            const innerY = 1.40 * S;
            const innerZ = -0.52 * S;
            const innerPylon = makeMesh(`inner_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.30 * S, 0.98 * S, 0.016 * S, 1, 2.4)), matTrim);
            innerPylon.position.set(innerX, innerY - 0.13 * S, innerZ);
            const pod = makeMesh(`rocket_pod_${side}`, rocketPodGeo, matSecondary);
            pod.position.set(innerX, innerY - 0.36 * S, innerZ - 0.62 * S);
            const podFace = makeMesh(`rocket_pod_face_${side}`, makeRecessedPanel(L.rPod * 1.32, L.rPod * 1.32, 0.05 * S, 0.02 * S, 0.024 * S, 0.006 * S), matDarkMetal);
            podFace.position.set(innerX, innerY - 0.36 * S, innerZ + 0.56 * S);
            fuselagePivot.add(innerPylon, pod, podFace);

            const gunPod = makeMesh(`aden_gun_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 1.56 * S, 0.042 * S, 2, 2.5)), matDarkMetal);
            gunPod.position.set(sgn * 0.24 * S, L.bellyY - 0.05 * S, -0.22 * S);
            const barrel = makeStrutBetween(`aden_barrel_${side}`, [sgn * 0.24 * S, L.bellyY - 0.06 * S, 0.52 * S], [sgn * 0.24 * S, L.bellyY - 0.06 * S, 0.92 * S], 0.024 * S, matChrome, { parent: fuselagePivot });
            fuselagePivot.add(gunPod, barrel);
        }
        rocketPodGeo.dispose();
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(tailFinMesh, { name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpanScaled.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}
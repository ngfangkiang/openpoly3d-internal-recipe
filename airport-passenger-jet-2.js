// Asset: airport_passenger_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Commercial twin-engine narrow-body airliner with articulated flight surfaces, spinning turbofans,
// openable port boarding door + vestibule alcove, retractable tricycle gear, and 512px airline livery.

export const meta = {
    id: 'airport_passenger_jet',
    name: 'Airport Passenger Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_doors'],
    sceneTags: ['airport', 'aircraft', 'airliner', 'passenger_jet', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'skyline_blue', options: ['skyline_blue', 'crimson_flagship', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 10.6, min: 9.2, max: 12.0, step: 0.7 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Skyline Airliner',
            values: { colorway: 'skyline_blue', accentColor: '', fuselageLength: 10.6, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Commuter',
            values: { colorway: 'eco_emerald', accentColor: '', fuselageLength: 9.2, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Flagship Boarding',
            values: { colorway: 'crimson_flagship', accentColor: '', fuselageLength: 12.0, hasWinglets: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Departure',
            values: { colorway: 'skyline_blue', accentColor: '#00E5FF', fuselageLength: 10.6, hasWinglets: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Charter Boarding',
            values: { colorway: 'crimson_flagship', accentColor: '#FF9E2C', fuselageLength: 9.9, hasWinglets: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tractor', 'airport_jetbridge_gate', 'airport_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['skyline_blue', 'crimson_flagship', 'eco_emerald'], 'skyline_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 9.2, 12.0, 10.6);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasWinglets, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        skyline_blue: {
            body: '#F2F6FA', belly: '#D6DFE8', livery: '#1E5BB8', stripe: '#38A3F1',
            wing: '#DCE3EC', trim: '#282E38', metal: '#B8C4D0', rim: '#C6D0DC',
            beacon: '#FF2A3C', light: '#FFF4D6', cabinGlow: '#FFE3A8', code: 'SK-738'
        },
        crimson_flagship: {
            body: '#F6F4F0', belly: '#D8D4CE', livery: '#B8293D', stripe: '#D4A24C',
            wing: '#DFDCD6', trim: '#252932', metal: '#C0C8D2', rim: '#D4A24C',
            beacon: '#FF2A3C', light: '#FFF4D6', cabinGlow: '#FFD996', code: 'CF-900'
        },
        eco_emerald: {
            body: '#F3F8F5', belly: '#D4E0DA', livery: '#1F7A52', stripe: '#6BC48B',
            wing: '#D9E4DF', trim: '#262E2C', metal: '#B8C6C0', rim: '#C4D0CA',
            beacon: '#FF2A3C', light: '#FFF4D6', cabinGlow: '#E8F7B8', code: 'EC-320'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.skyline_blue;
    const accentHex = resolveHex(accentColor, pal.stripe);
    const landLightHex = resolveHex(accentColor, pal.light);

    const halfL = fuselageLength * 0.5 * S;
    const rFuse = 0.78 * S;
    const fuseCenterY = 1.60 * S;
    const wingSpan = fuselageLength * 0.96 * S;
    const halfSpan = wingSpan * 0.5;

    const L = strictLayout({
        S,
        fusL: fuselageLength * S,
        halfL,
        rFuse,
        fuseRy: rFuse * 1.07,
        fuseCenterY,
        bellyY: fuseCenterY - rFuse * 1.07,
        wingSpan,
        halfSpan,
        wingRootZ: 0.55 * S,
        wingRootY: fuseCenterY - 0.34 * S,
        wingRootChord: 2.38 * S,
        wingTipChord: 0.62 * S,
        wingSweepZ: -1.78 * S,
        wingDihedralY: 0.44 * S,
        engineX: 1.72 * S,
        engineY: 0.88 * S,
        engineZ: 0.82 * S,
        rNacelle: 0.41 * S,
        nacelleLen: 1.54 * S,
        rFan: 0.33 * S,
        tailRootZ: -halfL + 1.38 * S,
        tailTopY: fuseCenterY + 2.74 * S,
        tailRootChord: 2.08 * S,
        tailTipChord: 0.78 * S,
        tailSweepZ: -1.16 * S,
        hStabSpan: 1.78 * S,
        hStabY: fuseCenterY + 0.16 * S,
        hStabZ: -halfL + 1.04 * S,
        rWheelFront: 0.20 * S,
        rWheelMain: 0.28 * S,
        tireWFront: 0.11 * S,
        tireWMain: 0.16 * S,
        noseGearZ: halfL - 1.56 * S,
        mainGearZ: -0.22 * S,
        mainGearX: 1.18 * S,
        doorZ: halfL - 2.32 * S,
        doorH: 0.86 * S,
        doorW: 0.48 * S,
        hasWinglets: hasWinglets ? 1 : 0
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.82, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.30, metalness: 0.22, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matLivery = makeMat('mat_jet_livery', 'primary_surface', {
        color: pal.livery, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.65
    });
    const matWing = makeMat('mat_jet_wing', 'primary_surface', {
        color: pal.wing, roughness: 0.32, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_jet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matFan = makeMat('mat_jet_fan', 'metal_hardware', {
        color: '#47505C', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6E7785', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'secondary_trim', {
        color: '#3A414A', roughness: 0.44, metalness: 0.28, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#6BB8E8', roughness: 0.09, metalness: 0.18, transparent: true, opacity: 0.62,
        side: THREE.FrontSide, depthWrite: false,
        emissive: '#3C7FB8', emissiveIntensity: nightMode ? 0.35 : 0.04,
        dayEmissive: '#3C7FB8', dayEmissiveIntensity: 0.04,
        nightEmissive: '#64B5F6', nightEmissiveIntensity: 0.38
    });
    const matLandingLight = makeMat('mat_jet_landlight', 'emissive_core', {
        color: landLightHex, roughness: 0.12, metalness: 0.06,
        emissive: landLightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: landLightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: landLightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.26,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_jet_cabin_glow', 'emissive_core', {
        color: pal.cabinGlow, roughness: 0.16, metalness: 0.04,
        emissive: pal.cabinGlow, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: pal.cabinGlow, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.cabinGlow, nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const decalWindows = makeCanvasDecal('decal_cabin_windows', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Airline cheatline stripe
        ctx.fillStyle = pal.livery;
        ctx.fillRect(0, h * 0.62, w, h * 0.18);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.80, w, h * 0.08);
        // Cabin window oval row
        const winCount = 16;
        const padX = w * 0.04;
        const stepX = (w - padX * 2) / winCount;
        for (let i = 0; i < winCount; i++) {
            const cx = padX + (i + 0.5) * stepX;
            const cy = h * 0.36;
            const rx = stepX * 0.27;
            const ry = h * 0.17;
            ctx.fillStyle = '#2A3340';
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx + 2, ry + 2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = nightMode ? pal.cabinGlow : '#7FBCE6';
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.beginPath();
            ctx.ellipse(cx - rx * 0.22, cy - ry * 0.25, rx * 0.32, ry * 0.25, -0.3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.livery;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`AIRWAYS  ${pal.code}`, padX, h * 0.16, w * 0.45);
    }, {
        width: 512, height: 128, roughness: 0.22, metalness: 0.08,
        emissive: nightMode ? pal.cabinGlow : '#000000',
        emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.cabinGlow, nightEmissiveIntensity: 0.55
    });

    const decalTailLogo = makeCanvasDecal('decal_tail_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.78);
        ctx.quadraticCurveTo(w * 0.42, h * 0.22, w * 0.88, h * 0.16);
        ctx.quadraticCurveTo(w * 0.58, h * 0.46, w * 0.48, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.82);
        ctx.quadraticCurveTo(w * 0.54, h * 0.48, w * 0.86, h * 0.36);
        ctx.quadraticCurveTo(w * 0.64, h * 0.64, w * 0.56, h * 0.84);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.skyline_blue;
        const ax = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_livery) matByName.mat_jet_livery.color.set(p.livery);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(ax);
        if (matByName.mat_jet_wing) matByName.mat_jet_wing.color.set(p.wing);
        if (matByName.mat_jet_rim) matByName.mat_jet_rim.color.set(p.rim);
        if (matByName.mat_jet_landlight) {
            matByName.mat_jet_landlight.color.set(lx);
            setDayEmissive(matByName.mat_jet_landlight, lx, 0.28);
            setNightEmissive(matByName.mat_jet_landlight, lx, 1.65);
        }
        if (matByName.mat_jet_cabin_glow) {
            matByName.mat_jet_cabin_glow.color.set(p.cabinGlow);
            setDayEmissive(matByName.mat_jet_cabin_glow, p.cabinGlow, 0.08);
            setNightEmissive(matByName.mat_jet_cabin_glow, p.cabinGlow, 1.15);
        }
    });

    // Single-Root Kinematic Hierarchy: anim_root -> fuselage_pivot
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 14], z: [-18, 18] }
    }));

    // 1. Primary Fuselage Loft (+Z nose, -Z upswept tailcone)
    const makeOvalProfile = (rx, ry, yShift = 0, segs = 16) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const bellyFlatten = s < 0 ? 0.94 : 1.0;
            pts.push([c * rx, s * ry * bellyFlatten + yShift]);
        }
        return pts;
    };

    const fusePts = [
        [0, L.fuseCenterY + 0.30 * S, -L.halfL],
        [0, L.fuseCenterY + 0.24 * S, -L.halfL + 0.65 * S],
        [0, L.fuseCenterY + 0.10 * S, -L.halfL + 1.85 * S],
        [0, L.fuseCenterY, -L.halfL + 3.10 * S],
        [0, L.fuseCenterY, 0],
        [0, L.fuseCenterY, L.halfL - 2.25 * S],
        [0, L.fuseCenterY - 0.05 * S, L.halfL - 1.35 * S],
        [0, L.fuseCenterY - 0.14 * S, L.halfL - 0.62 * S],
        [0, L.fuseCenterY - 0.20 * S, L.halfL - 0.18 * S],
        [0, L.fuseCenterY - 0.21 * S, L.halfL]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeOvalProfile(0.09 * S, 0.09 * S, 0, 16) },
        { t: 0.07, profile: makeOvalProfile(0.26 * S, 0.28 * S, 0, 16) },
        { t: 0.20, profile: makeOvalProfile(0.58 * S, 0.64 * S, 0, 16) },
        { t: 0.33, profile: makeOvalProfile(L.rFuse, L.fuseRy, 0, 16) },
        { t: 0.68, profile: makeOvalProfile(L.rFuse, L.fuseRy, 0, 16) },
        { t: 0.80, profile: makeOvalProfile(L.rFuse * 0.93, L.fuseRy * 0.94, 0, 16) },
        { t: 0.89, profile: makeOvalProfile(L.rFuse * 0.72, L.fuseRy * 0.70, 0, 16) },
        { t: 0.95, profile: makeOvalProfile(L.rFuse * 0.44, L.fuseRy * 0.42, 0, 16) },
        { t: 0.985, profile: makeOvalProfile(L.rFuse * 0.20, L.fuseRy * 0.19, 0, 16) },
        { t: 1.00, profile: makeOvalProfile(0.03 * S, 0.03 * S, 0, 16) }
    ];
    const fuseGeo = makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: lodSeg(26, 16), radialSeg: lodSeg(18, 12),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Nose radome cap ring & APU tail exhaust nozzle
    const noseBandGeo = makeLatheProfile([
        [0, 0], [L.rFuse * 0.46, 0.02 * S], [L.rFuse * 0.34, 0.22 * S], [L.rFuse * 0.16, 0.38 * S], [0, 0.44 * S]
    ], lodSeg(16, 10));
    noseBandGeo.rotateX(Math.PI * 0.5);
    const noseCone = makeMesh('nose_radome_tip', noseBandGeo, matBelly);
    noseCone.position.set(0, L.fuseCenterY - 0.18 * S, L.halfL - 0.42 * S);
    fuselagePivot.add(noseCone);
    noseBandGeo.dispose();

    const apuGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.24 * S], [0.08 * S, 0.24 * S], [0.07 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuNozzle = makeMesh('tail_apu_exhaust', apuGeo, matMetal);
    apuNozzle.position.set(0, L.fuseCenterY + 0.30 * S, -L.halfL + 0.08 * S);
    fuselagePivot.add(apuNozzle);
    apuGeo.dispose();

    // Lower wing-body belly fairing
    const bellyFairingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.rFuse * 1.94, 0.42 * S, 3.45 * S, 0.16 * S, 2, 2.5)
    );
    const bellyFairing = makeMesh('wing_body_fairing', bellyFairingGeo, matBelly);
    bellyFairing.position.set(0, L.bellyY + 0.19 * S, -0.05 * S);
    fuselagePivot.add(bellyFairing);
    bellyFairingGeo.dispose();

    // 2. Wrap-Around 6-Pane Airliner Cockpit Windshield & Flight Deck Glare Brow
    const cockpitZ = L.halfL - 1.32 * S;
    const cockpitY = L.fuseCenterY + 0.17 * S;
    const cockpitFrameGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.96 * S, 0.30 * S, 0.58 * S, 0.08 * S, 2, 2.4, { taper: 0.78 })
    );
    const cockpitFrame = markNamedPart(makeMesh('cockpit_windshield_frame', cockpitFrameGeo, matTrim));
    cockpitFrame.position.set(0, cockpitY, cockpitZ);
    cockpitFrame.rotation.x = 0.28;
    fuselagePivot.add(cockpitFrame);
    cockpitFrameGeo.dispose();

    const paneSpecs = [
        { name: 'cockpit_pane_fl', x: 0.18 * S, y: cockpitY + 0.01 * S, z: cockpitZ + 0.24 * S, ry: 0.26, rx: 0.32, w: 0.30 * S, h: 0.20 * S },
        { name: 'cockpit_pane_fr', x: -0.18 * S, y: cockpitY + 0.01 * S, z: cockpitZ + 0.24 * S, ry: -0.26, rx: 0.32, w: 0.30 * S, h: 0.20 * S },
        { name: 'cockpit_pane_sl', x: 0.43 * S, y: cockpitY + 0.01 * S, z: cockpitZ + 0.03 * S, ry: 1.05, rx: 0.18, w: 0.28 * S, h: 0.19 * S },
        { name: 'cockpit_pane_sr', x: -0.43 * S, y: cockpitY + 0.01 * S, z: cockpitZ + 0.03 * S, ry: -1.05, rx: 0.18, w: 0.28 * S, h: 0.19 * S }
    ];
    for (const p of paneSpecs) {
        const pGeo = makeRoundedBox(p.w, p.h, 0.04 * S, 0.012 * S, 1, 2.4);
        const pane = makeMesh(p.name, pGeo, matGlass, false);
        pane.position.set(p.x, p.y, p.z);
        pane.rotation.set(p.rx, p.ry, 0);
        fuselagePivot.add(pane);
        pGeo.dispose();
    }

    // Dual cockpit wipers & pitot probes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`pitot_probe_${tag}`,
            [sgn * 0.44 * S, L.fuseCenterY - 0.16 * S, L.halfL - 0.94 * S],
            [sgn * 0.48 * S, L.fuseCenterY - 0.16 * S, L.halfL - 0.72 * S],
            0.012 * S, matChrome, { parent: fuselagePivot }
        );
    }

    // 3. Cabin Window & Airline Livery Decals (Port & Starboard)
    const cabinStripW = L.fusL * 0.56;
    const cabinStripH = 0.54 * S;
    mountSurfaceDecal('cabin_windows_l', fuselageMesh, decalWindows, [cabinStripW, cabinStripH], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0.15 * S, 0.06 * S]
    });
    mountSurfaceDecal('cabin_windows_r', fuselageMesh, decalWindows, [cabinStripW, cabinStripH], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [-0.15 * S, 0.06 * S]
    });

    // 4. Hero Asymmetry: Port Boarding Door (Articulated + Recessed Vestibule) & Starboard Cargo Hatches
    const vestibuleGeo = makeRecessedPanel(0.24 * S, L.doorH, L.doorW, 0.04 * S, 0.18 * S, 0.012 * S, { upAxis: '+x' });
    const vestibule = makeMesh('boarding_vestibule_l', vestibuleGeo, matTrim);
    vestibule.position.set(L.rFuse - 0.10 * S, L.fuseCenterY + 0.02 * S, L.doorZ);
    fuselagePivot.add(vestibule);
    vestibuleGeo.dispose();

    const cabinEntryGlow = makeMesh('boarding_cabin_light', makeRoundedBox(0.04 * S, L.doorH * 0.72, L.doorW * 0.72, 0.01 * S, 1, 2.4), matCabinGlow, false);
    cabinEntryGlow.position.set(L.rFuse - 0.16 * S, L.fuseCenterY + 0.02 * S, L.doorZ);
    fuselagePivot.add(cabinEntryGlow);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', fuselagePivot, [L.rFuse + 0.01 * S, L.fuseCenterY + 0.02 * S, L.doorZ + L.doorW * 0.5], {
        role: 'boarding_door', axes: ['y'], limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOpenRad = -openAmount * (Math.PI * 0.56);
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, doorOpenRad, 0] });
    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorH * 0.96, L.doorW * 0.96, 0.025 * S, 2, 2.5));
    const doorPanel = makeMesh('boarding_door_panel_l', doorPanelGeo, matBody);
    doorPanel.position.set(0.01 * S, 0, -L.doorW * 0.48);
    const doorWin = makeMesh('boarding_door_window_l', makeRoundedBox(0.075 * S, 0.16 * S, 0.11 * S, 0.02 * S, 1, 2.4), matGlass, false);
    doorWin.position.set(0.012 * S, 0.16 * S, -L.doorW * 0.48);
    const doorHandle = makeMesh('boarding_door_handle_l', makeRoundedBox(0.03 * S, 0.045 * S, 0.12 * S, 0.008 * S, 1, 2.4), matChrome);
    doorHandle.position.set(0.045 * S, -0.02 * S, -L.doorW * 0.68);
    doorLOffset.add(doorPanel, doorWin, doorHandle);
    doorPanelGeo.dispose();

    // Starboard recessed cargo doors (asymmetric detail)
    for (const [tag, zOff] of [['fwd', L.halfL - 2.65 * S], ['aft', -L.halfL + 3.05 * S]]) {
        const cGeo = makeRecessedPanel(0.10 * S, 0.44 * S, 0.68 * S, 0.03 * S, 0.035 * S, 0.01 * S, { upAxis: '-x' });
        const cargoDoor = makeMesh(`cargo_hatch_${tag}_r`, cGeo, matBelly);
        cargoDoor.position.set(-(L.rFuse - 0.06 * S), L.fuseCenterY - 0.36 * S, zOff);
        fuselagePivot.add(cargoDoor);
        cGeo.dispose();
    }

    // 5. Swept Main Wings, Flap Track Fairings, Ailerons & Optional Sharklet Winglets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootX = sgn * (L.rFuse * 0.72);
        const midX = sgn * (L.halfSpan * 0.46);
        const tipX = sgn * L.halfSpan;
        const wingPts = [
            [rootX, L.wingRootY, L.wingRootZ],
            [midX, L.wingRootY + L.wingDihedralY * 0.44, L.wingRootZ + L.wingSweepZ * 0.45],
            [tipX, L.wingRootY + L.wingDihedralY, L.wingRootZ + L.wingSweepZ]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.25 * S, chord: L.wingRootChord },
            { t: 0.48, profile: 'airfoil', thickness: 0.16 * S, chord: L.wingRootChord * 0.58 },
            { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: L.wingTipChord }
        ];
        const wGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            mirrorSide: side, smoothCapNormals: true
        });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wGeo, matWing));
        fuselagePivot.add(wingMesh);
        wGeo.dispose();

        // 3 under-wing flap track canoe fairings per wing
        for (let fi = 0; fi < 3; fi++) {
            const frac = 0.26 + fi * 0.19;
            const fx = sgn * (L.rFuse * 0.78 + (L.halfSpan - L.rFuse * 0.78) * frac);
            const fy = L.wingRootY + L.wingDihedralY * frac - 0.10 * S;
            const fz = L.wingRootZ + L.wingSweepZ * frac - (L.wingRootChord * (1 - frac * 0.55)) * 0.36;
            const fGeo = makeLatheProfile([
                [0, 0], [0.055 * S, 0.12 * S], [0.068 * S, 0.36 * S], [0.052 * S, 0.62 * S], [0, 0.76 * S]
            ], 8);
            fGeo.rotateX(Math.PI * 0.5);
            const fairing = makeMesh(`flap_fairing_${side}_${fi + 1}`, fGeo, matBelly);
            fairing.position.set(fx, fy, fz - 0.36 * S);
            fuselagePivot.add(fairing);
            fGeo.dispose();
        }

        // Articulated outboard Aileron
        const ailFrac = 0.74;
        const ailX = sgn * (L.rFuse * 0.72 + (L.halfSpan - L.rFuse * 0.72) * ailFrac);
        const ailY = L.wingRootY + L.wingDihedralY * ailFrac;
        const ailZ = L.wingRootZ + L.wingSweepZ * ailFrac - 0.42 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_aileron', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [sgn * openAmount * 0.12, -sgn * 0.31, sgn * 0.08] });
        const ailGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.055 * S, 0.26 * S, 0.016 * S, 1, 2.4));
        const ailBlade = makeMesh(`aileron_blade_${side}`, ailGeo, matAccent);
        ailBlade.position.set(0, 0, -0.12 * S);
        ailOffset.add(ailBlade);
        ailGeo.dispose();

        // Optional Sharklet Winglet + Wingtip Nav Light (Port +X = Red, Starboard -X = Green)
        const navMat = side === 'l' ? matNavRed : matNavGreen;
        if (hasWinglets) {
            const wlPts = [
                [tipX - sgn * 0.04 * S, L.wingRootY + L.wingDihedralY, L.wingRootZ + L.wingSweepZ],
                [tipX + sgn * 0.14 * S, L.wingRootY + L.wingDihedralY + 0.36 * S, L.wingRootZ + L.wingSweepZ - 0.22 * S],
                [tipX + sgn * 0.24 * S, L.wingRootY + L.wingDihedralY + 0.86 * S, L.wingRootZ + L.wingSweepZ - 0.56 * S]
            ];
            const wlStations = [
                { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: L.wingTipChord * 0.96 },
                { t: 0.5, profile: 'airfoil', thickness: 0.055 * S, chord: L.wingTipChord * 0.68 },
                { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: L.wingTipChord * 0.36 }
            ];
            const wlGeo = makeLoftSurface(wlPts, wlStations, {
                tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
            });
            fuselagePivot.add(makeMesh(`sharklet_winglet_${side}`, wlGeo, matLivery));
            wlGeo.dispose();
        }
        const navPod = makeMesh(`nav_light_${side}`, makeRoundedBox(0.09 * S, 0.065 * S, 0.18 * S, 0.024 * S, 1, 2.6), navMat, false);
        navPod.position.set(tipX + sgn * 0.03 * S, L.wingRootY + L.wingDihedralY + 0.01 * S, L.wingRootZ + L.wingSweepZ + 0.18 * S);
        fuselagePivot.add(navPod);

        // Wing-root landing light pod
        const landLight = makeMesh(`landing_light_${side}`, makeRoundedBox(0.22 * S, 0.09 * S, 0.08 * S, 0.025 * S, 1, 2.6), matLandingLight, false);
        landLight.position.set(sgn * (L.rFuse + 0.24 * S), L.wingRootY + 0.01 * S, L.wingRootZ + L.wingRootChord * 0.44);
        fuselagePivot.add(landLight);
    }

    // 6. Twin Under-Wing High-Bypass Turbofan Engines + Spinning Fan Pivots
    const cowlProfile = [
        [L.rFan * 0.96, -L.nacelleLen * 0.46],
        [L.rNacelle * 0.88, -L.nacelleLen * 0.48],
        [L.rNacelle * 1.02, -L.nacelleLen * 0.14],
        [L.rNacelle * 1.04, L.nacelleLen * 0.24],
        [L.rNacelle * 0.96, L.nacelleLen * 0.46],
        [L.rFan * 1.02, L.nacelleLen * 0.50],
        [L.rFan * 0.96, L.nacelleLen * 0.36],
        [L.rFan * 0.96, -L.nacelleLen * 0.46]
    ];
    const cowlGeo = makeLatheProfile(cowlProfile, lodSeg(20, 14));
    cowlGeo.rotateX(Math.PI * 0.5);

    const lipGeo = makeLatheProfile([
        [L.rFan * 0.97, L.nacelleLen * 0.41],
        [L.rNacelle * 0.98, L.nacelleLen * 0.45],
        [L.rFan * 1.03, L.nacelleLen * 0.51],
        [L.rFan * 0.95, L.nacelleLen * 0.46],
        [L.rFan * 0.97, L.nacelleLen * 0.41]
    ], lodSeg(20, 14));
    lipGeo.rotateX(Math.PI * 0.5);

    const coreGeo = makeLatheProfile([
        [0, -L.nacelleLen * 0.72],
        [L.rNacelle * 0.44, -L.nacelleLen * 0.56],
        [L.rNacelle * 0.58, -L.nacelleLen * 0.26],
        [0, -L.nacelleLen * 0.16]
    ], 14);
    coreGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, -0.06 * S], [0.11 * S, -0.06 * S], [0.095 * S, 0.08 * S], [0.04 * S, 0.18 * S], [0, 0.21 * S]
    ], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(0.068 * S, L.rFan * 0.88, 0.022 * S, 0.008 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.engineX;
        const ey = L.engineY;
        const ez = L.engineZ;

        // Swept engine pylon bridging under-wing to nacelle
        const pylonShape = [
            [-0.45 * S, -0.18 * S],
            [0.52 * S, -0.12 * S],
            [0.24 * S, 0.46 * S],
            [-0.58 * S, 0.42 * S]
        ];
        const pylonGeo = makeBeveledExtrude(pylonShape, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S });
        const pylon = makeMesh(`engine_pylon_${side}`, pylonGeo, matWing);
        pylon.position.set(ex, ey + L.rNacelle * 0.86, ez - 0.12 * S);
        fuselagePivot.add(pylon);
        pylonGeo.dispose();

        const cowl = markNamedPart(makeMesh(`engine_nacelle_${side}`, cowlGeo, matLivery));
        cowl.position.set(ex, ey, ez);
        const lip = makeMesh(`engine_intake_lip_${side}`, lipGeo, matChrome);
        lip.position.set(ex, ey, ez);
        const core = makeMesh(`engine_core_exhaust_${side}`, coreGeo, matMetal);
        core.position.set(ex, ey, ez);
        fuselagePivot.add(cowl, lip, core);

        // Articulated spinning turbofan rotor
        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot, [ex, ey, ez + L.nacelleLen * 0.24], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`fan_spinner_${side}`, spinnerGeo, matTrim);
        fanPivot.add(spinner);
        const bladeCount = 10;
        for (let bi = 0; bi < bladeCount; bi++) {
            const ang = (bi / bladeCount) * Math.PI * 2;
            const bMesh = makeMesh(`fan_blade_${side}_${bi + 1}`, bladeGeo, matFan, false);
            bMesh.position.set(Math.cos(ang) * (L.rFan * 0.48), Math.sin(ang) * (L.rFan * 0.48), 0);
            bMesh.rotation.set(0, 0.34, ang - Math.PI * 0.5);
            fanPivot.add(bMesh);
        }
    }
    cowlGeo.dispose();
    lipGeo.dispose();
    coreGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    // 7. Empennage: Vertical Stabilizer, Swept Rudder, Tail Logo & Horizontal Stabilizers + Elevators
    const finPts = [
        [0, L.fuseCenterY + L.fuseRy * 0.72, L.tailRootZ],
        [0, (L.fuseCenterY + L.tailTopY) * 0.52, L.tailRootZ + L.tailSweepZ * 0.48],
        [0, L.tailTopY, L.tailRootZ + L.tailSweepZ]
    ];
    const finStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: L.tailRootChord },
        { t: 0.5, profile: 'airfoil', thickness: 0.16 * S, chord: (L.tailRootChord + L.tailTipChord) * 0.5 },
        { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: L.tailTipChord }
    ];
    const finGeo = makeLoftSurface(finPts, finStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matLivery));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    // Tail airline emblem decal on both sides of vertical stabilizer
    const logoSize = L.tailTipChord * 0.92;
    mountSurfaceDecal('tail_logo_l', tailFin, decalTailLogo, [logoSize, logoSize], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [-0.08 * S, 0.05 * S]
    });
    mountSurfaceDecal('tail_logo_r', tailFin, decalTailLogo, [logoSize, logoSize], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0.08 * S, 0.05 * S]
    });

    // Swept Rudder Pivot aligned to vertical stabilizer trailing-edge angle
    const finMidY = (L.fuseCenterY + L.fuseRy * 0.72 + L.tailTopY) * 0.52;
    const finTeMidZ = L.tailRootZ + L.tailSweepZ * 0.52 - ((L.tailRootChord + L.tailTipChord) * 0.26);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, finMidY, finTeMidZ], {
        role: 'control_rudder', axes: ['y'], limitsDeg: { y: [-26, 26] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.36, 0, 0] });
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.56 * S, 0.34 * S, 0.02 * S, 1, 2.4));
    const rudderBlade = makeMesh('rudder_blade', rudderGeo, matAccent);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderOffset.add(rudderBlade);
    rudderGeo.dispose();

    // Horizontal Stabilizers & Articulated Elevators
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPts = [
            [sgn * 0.16 * S, L.hStabY, L.hStabZ],
            [sgn * L.hStabSpan, L.hStabY + 0.14 * S, L.hStabZ - 0.68 * S]
        ];
        const hStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 1.08 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.44 * S }
        ];
        const hGeo = makeLoftSurface(hPts, hStations, {
            tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            mirrorSide: side, smoothCapNormals: true
        });
        fuselagePivot.add(makeMesh(`horizontal_stabilizer_${side}`, hGeo, matWing));
        hGeo.dispose();

        const elPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [
            sgn * (L.hStabSpan * 0.54), L.hStabY + 0.07 * S, L.hStabZ - 0.64 * S
        ], { role: 'control_elevator', axes: ['x'], limitsDeg: { x: [-22, 22] } }));
        const elOffset = makeOffsetGroup(elPivot, `elevator_${side}_offset`, { rot: [-openAmount * 0.10, -sgn * 0.34, sgn * 0.07] });
        const elGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.048 * S, 0.24 * S, 0.014 * S, 1, 2.4));
        const elBlade = makeMesh(`elevator_blade_${side}`, elGeo, matAccent);
        elBlade.position.set(0, 0, -0.10 * S);
        elOffset.add(elBlade);
        elGeo.dispose();
    }

    // 8. Dorsal Satcom Radome, VHF Blade Antennas & Anti-Collision Beacons
    if (hasWinglets) {
        const satGeo = makeRoundedBox(0.38 * S, 0.16 * S, 0.88 * S, 0.075 * S, 2, 2.6, { taper: 0.72 });
        const satDome = makeMesh('dorsal_satcom_radome', satGeo, matBody);
        satDome.position.set(0, L.fuseCenterY + L.fuseRy + 0.04 * S, -0.55 * S);
        fuselagePivot.add(satDome);
        satGeo.dispose();
    }

    const vhfShape = [[0, 0], [0.22 * S, 0], [0.06 * S, 0.20 * S], [-0.08 * S, 0.20 * S]];
    const vhfGeo = makeBeveledExtrude(vhfShape, 0.025 * S, 0.005 * S, { axis: 'x' });
    const vhfTop = makeMesh('vhf_antenna_top', vhfGeo, matBody);
    vhfTop.position.set(0, L.fuseCenterY + L.fuseRy - 0.02 * S, 1.85 * S);
    const vhfBot = makeMesh('vhf_antenna_belly', vhfGeo, matBelly);
    vhfBot.rotation.x = Math.PI;
    vhfBot.position.set(0, L.bellyY + 0.02 * S, -1.65 * S);
    fuselagePivot.add(vhfTop, vhfBot);
    vhfGeo.dispose();

    const beaconTop = makeMesh('beacon_top', makeRoundedBox(0.08 * S, 0.07 * S, 0.12 * S, 0.028 * S, 1, 2.6), matNavRed, false);
    beaconTop.position.set(0, L.fuseCenterY + L.fuseRy + 0.02 * S, 0.42 * S);
    const beaconBot = makeMesh('beacon_belly', makeRoundedBox(0.08 * S, 0.07 * S, 0.12 * S, 0.028 * S, 1, 2.6), matNavRed, false);
    beaconBot.position.set(0, L.bellyY - 0.01 * S, 0.92 * S);
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.06 * S, 0.06 * S, 0.07 * S, 0.022 * S, 1, 2.6), matLandingLight, false);
    tailStrobe.position.set(0, L.fuseCenterY + 0.38 * S, -L.halfL - 0.01 * S);
    fuselagePivot.add(beaconTop, beaconBot, tailStrobe);

    // 9. Tricycle Landing Gear (Retractable Pivots -> Forked Oleo Struts -> Radial-AO Twin Wheels)
    // Nose Gear (retracts aft/upward into nose bay)
    const noseBayY = L.bellyY + 0.12 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseBayY, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseStrutH = noseBayY - L.rWheelFront;
    makeStrutBetween('nose_oleo_upper', [0, 0.08 * S, 0], [0, -noseStrutH * 0.58, 0], 0.055 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseStrutH * 0.52, 0], [0, -noseStrutH + 0.08 * S, 0], 0.036 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.04 * S, 0.34 * S], [0, -noseStrutH * 0.56, 0.02 * S], 0.026 * S, matTrim, { parent: gearFrontPivot });
    // Axle beam clearing twin nose wheels
    const noseWheelOffX = 0.125 * S;
    makeStrutBetween('nose_wheel_axle', [-noseWheelOffX, -noseStrutH, 0], [noseWheelOffX, -noseStrutH, 0], 0.030 * S, matChrome, { parent: gearFrontPivot });
    const noseTaxiLight = makeMesh('nose_taxi_light', makeRoundedBox(0.09 * S, 0.06 * S, 0.05 * S, 0.018 * S, 1, 2.6), matLandingLight, false);
    noseTaxiLight.position.set(0, -noseStrutH * 0.42, 0.065 * S);
    gearFrontPivot.add(noseTaxiLight);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseStrutH, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nw = buildVehicleWheel(`wheel_nose_${side}`, wheelFrontPivot, {
            scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        nw.group.position.set(sgn * noseWheelOffX, 0, 0);
    }

    // Main Landing Gear (Left & Right under wing root, retracting inward/upward)
    const mainBayY = L.wingRootY - 0.04 * S;
    const mainStrutH = mainBayY - L.rWheelMain;
    const mainWheelOffX = 0.165 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainBayY, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-92, 0] : [0, 92] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.10 * S, 0], [0, -mainStrutH * 0.56, 0], 0.068 * S, matMetal, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainStrutH * 0.50, 0], [0, -mainStrutH + 0.06 * S, 0], 0.046 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.42 * S, 0.06 * S, 0], [0, -mainStrutH * 0.58, 0], 0.032 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_wheel_axle_${side}`, [-mainWheelOffX, -mainStrutH, 0], [mainWheelOffX, -mainStrutH, 0], 0.040 * S, matChrome, { parent: gPivot });

        const doorGeo = makeRoundedBox(0.04 * S, 0.52 * S, 0.42 * S, 0.012 * S, 1, 2.4);
        const gearDoor = makeMesh(`main_gear_door_${side}`, doorGeo, matBelly);
        gearDoor.position.set(sgn * 0.12 * S, -0.24 * S, 0);
        gPivot.add(gearDoor);
        doorGeo.dispose();

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_m${side}_pivot`, gPivot, [0, -mainStrutH, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        for (const sub of ['l', 'r']) {
            const subSgn = sub === 'l' ? 1 : -1;
            const mw = buildVehicleWheel(`wheel_main_${side}_${sub}`, wPivot, {
                scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side: sub, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
            mw.group.position.set(subSgn * mainWheelOffX, 0, 0);
        }
    }

    // 10. Strongly-Bound Sockets, Passenger Seat Array & Analytical OBB Colliders
    addSocket('driver_seat', fuselagePivot, [0.22 * S, L.fuseCenterY - 0.08 * S, cockpitZ - 0.18 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, L.engineZ - L.nacelleLen * 0.72], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, L.engineZ - L.nacelleLen * 0.72], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocketArray({
        baseName: 'passenger_seat',
        parentNode: fuselagePivot,
        origin: [-0.34 * S, L.fuseCenterY - 0.14 * S, -L.halfL * 0.42],
        step: [0.68 * S, 0, 0.72 * S],
        counts: [2, 1, 8],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: '16-seat twin-aisle passenger cabin array'
    });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, L.fuseCenterY, 0], halfExtents: [L.rFuse, L.fuseRy, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.52, L.wingRootY + L.wingDihedralY * 0.5, L.wingRootZ + L.wingSweepZ * 0.48],
        rot: [0, -0.34, 0.08],
        halfExtents: [L.halfSpan * 0.48, 0.22 * S, 0.88 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.52, L.wingRootY + L.wingDihedralY * 0.5, L.wingRootZ + L.wingSweepZ * 0.48],
        rot: [0, 0.34, -0.08],
        halfExtents: [L.halfSpan * 0.48, 0.22 * S, 0.88 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.fuseCenterY + L.tailTopY) * 0.52, L.tailRootZ + L.tailSweepZ * 0.5],
        halfExtents: [0.18 * S, (L.tailTopY - L.fuseCenterY) * 0.46, 0.86 * S], layer: 'vehicle'
    });

    void roleProfile;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}
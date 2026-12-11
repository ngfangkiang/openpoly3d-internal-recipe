// Asset: propeller_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Single-engine low-wing propeller plane with open-bay cockpit, framed bubble canopy,
// 3-blade spinning prop, tricycle landing gear, articulated control surfaces & 512px livery.

export const meta = {
    id: 'propeller_plane',
    name: 'Propeller Plane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_canopy'],
    sceneTags: ['aircraft', 'plane', 'propeller', 'aviation', 'airport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_crimson', options: ['vintage_crimson', 'sky_trainer', 'arctic_bush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.2 },
        hasWingPylons: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Racer', values: { colorway: 'vintage_crimson', accentColor: '', wingSpan: 5.4, hasWingPylons: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trainer', values: { colorway: 'sky_trainer', accentColor: '', wingSpan: 4.6, hasWingPylons: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Range Bush Open', values: { colorway: 'arctic_bush', accentColor: '', wingSpan: 6.2, hasWingPylons: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'vintage_crimson', accentColor: '#00E5FF', wingSpan: 5.6, hasWingPylons: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aerobatic Trainer Open', values: { colorway: 'sky_trainer', accentColor: '#FF9E2C', wingSpan: 5.2, hasWingPylons: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_control_tower', 'baggage_tug_tractor', 'runway_fuel_truck', 'hangar_service_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_crimson', 'sky_trainer', 'arctic_bush'], 'vintage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 4.6, 6.2, 5.4);
    const hasWingPylons = options.hasWingPylons !== undefined ? Boolean(options.hasWingPylons) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasWingPylons, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_crimson: { body: '#C93B4B', secondary: '#FFF6E5', trim: '#2E3440', metal: '#C4CFD9', leather: '#5A3A22', accent: '#D4A24C', light: '#FFF0C2', code: 'RD-07' },
        sky_trainer: { body: '#2F6FD6', secondary: '#EEF5FB', trim: '#252B36', metal: '#B8C4D0', leather: '#4B3320', accent: '#FF9E2C', light: '#00E5FF', code: 'TR-42' },
        arctic_bush: { body: '#EEF5FB', secondary: '#E05A36', trim: '#323945', metal: '#B8C4D0', leather: '#523622', accent: '#E05A36', light: '#FF9E2C', code: 'AK-19' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wingSpan: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        zTail: -2.35 * S,
        zNose: 2.15 * S,
        bodyHalfW: 0.52 * S,
        bellyY: 0.66 * S,
        beltlineY: 1.44 * S,
        cockpitFrontZ: 0.68 * S,
        cockpitRearZ: -0.58 * S,
        cockpitW: 0.84 * S,
        tubDepth: 0.50 * S,
        wingY: 0.84 * S,
        propY: 1.12 * S,
        propZ: 2.26 * S,
        rProp: 0.78 * S,
        rSpinner: 0.21 * S,
        rWheel: 0.24 * S,
        tireW: 0.14 * S,
        rNoseWheel: 0.19 * S,
        noseTireW: 0.11 * S,
        mainGearX: 0.88 * S,
        mainGearY: 0.80 * S,
        mainGearZ: 0.24 * S,
        noseGearY: 0.68 * S,
        noseGearZ: 1.16 * S,
        hasWingPylons
    });

    const totalZ = L.zNose - L.zTail;
    const zToT = (z) => clamp((z - L.zTail) / totalZ, 0, 1, 0);

    const sTail = makeFuselageCockpitSection(0.10 * S, 1.24 * S, 1.24 * S, 1.00 * S, 0.05 * S, { closed: true, crownY: 1.32 * S, bellyWidthRatio: 0.55 });
    const sMidAft = makeFuselageCockpitSection(0.28 * S, 1.32 * S, 1.32 * S, 0.84 * S, 0.18 * S, { closed: true, crownY: 1.44 * S, bellyWidthRatio: 0.65 });
    const sBulkRear = makeFuselageCockpitSection(0.48 * S, L.beltlineY, L.beltlineY, 0.68 * S, 0.38 * S, { closed: true, crownY: 1.54 * S, bellyWidthRatio: 0.72 });
    const sCockpitRear = makeFuselageCockpitSection(0.50 * S, L.beltlineY, 0.96 * S, L.bellyY, 0.41 * S, { sillWidth: 0.08 * S, bellyWidthRatio: 0.74 });
    const sCockpitMid = makeFuselageCockpitSection(L.bodyHalfW, L.beltlineY, 0.94 * S, L.bellyY, 0.42 * S, { sillWidth: 0.08 * S, bellyWidthRatio: 0.76 });
    const sCockpitFront = makeFuselageCockpitSection(0.50 * S, L.beltlineY, 0.96 * S, L.bellyY, 0.40 * S, { sillWidth: 0.08 * S, bellyWidthRatio: 0.74 });
    const sBulkFront = makeFuselageCockpitSection(0.49 * S, L.beltlineY, L.beltlineY, 0.68 * S, 0.36 * S, { closed: true, crownY: 1.50 * S, bellyWidthRatio: 0.72 });
    const sCowling = makeFuselageCockpitSection(0.46 * S, 1.38 * S, 1.38 * S, 0.72 * S, 0.30 * S, { closed: true, crownY: 1.46 * S, bellyWidthRatio: 0.68 });
    const sNoseRing = makeFuselageCockpitSection(0.34 * S, 1.28 * S, 1.28 * S, 0.84 * S, 0.22 * S, { closed: true, crownY: 1.36 * S, bellyWidthRatio: 0.64 });

    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28, metalness: 0.16,
        hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_plane_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_plane_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_plane_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.36, metalness: 0.18
    });
    const matLeather = makeMat('mat_plane_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_plane_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_plane_caliper', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_plane_landing_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_plane_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_plane_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_plane_beacon', 'emissive_core', {
        color: '#FF6B2B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF6B2B', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#FF6B2B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF6B2B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const roundelDecal = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.fillStyle = '#1D3557';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a1 = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const a2 = a1 + Math.PI / 5;
            const x1 = cx + Math.cos(a1) * r * 0.30;
            const y1 = cy + Math.sin(a1) * r * 0.30;
            const x2 = cx + Math.cos(a2) * r * 0.13;
            const y2 = cy + Math.sin(a2) * r * 0.13;
            if (i === 0) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.06 });

    const tailCodeDecal = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.10);
        ctx.fillRect(w * 0.08, h * 0.74, w * 0.84, h * 0.10);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.04 });

    const stripeDecal = makeCanvasDecal('decal_fuselage_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.28, w, h * 0.26);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.58, w, h * 0.14);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_crimson;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_secondary) matByName.mat_plane_secondary.color.set(p.secondary);
        if (matByName.mat_plane_trim) matByName.mat_plane_trim.color.set(p.trim);
        if (matByName.mat_plane_accent) matByName.mat_plane_accent.color.set(ax);
        if (matByName.mat_plane_caliper) matByName.mat_plane_caliper.color.set(ax);
        if (matByName.mat_plane_landing_light) {
            matByName.mat_plane_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_plane_landing_light, lx, 0.25);
            setNightEmissive(matByName.mat_plane_landing_light, lx, 1.6);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-20, 20], z: [-35, 35] }
    }));

    const fuselageGeo = makeLoftSurface(
        [[0, 0, L.zTail], [0, 0, L.zNose]],
        [
            { t: zToT(L.zTail), profile: sTail },
            { t: zToT(-1.65 * S), profile: sMidAft },
            { t: zToT(L.cockpitRearZ - 0.08 * S), profile: sBulkRear },
            { t: zToT(L.cockpitRearZ), profile: sCockpitRear },
            { t: zToT(0.05 * S), profile: sCockpitMid },
            { t: zToT(L.cockpitFrontZ), profile: sCockpitFront },
            { t: zToT(L.cockpitFrontZ + 0.08 * S), profile: sBulkFront },
            { t: zToT(1.68 * S), profile: sCowling },
            { t: zToT(L.zNose), profile: sNoseRing }
        ],
        { tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
    );
    const fuselageMesh = markNamedPart(makeMesh('fuselage_hull', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const cowlGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.38 * S, 0.05 * S], [0.35 * S, 0.16 * S],
        [0.26 * S, 0.22 * S], [0.20 * S, 0.22 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 20);
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlRing = markNamedPart(makeMesh('engine_cowling_ring', cowlGeo, matSecondary));
    cowlRing.position.set(0, L.propY, L.zNose - 0.06 * S);
    fuselagePivot.add(cowlRing);
    cowlGeo.dispose();

    const chinScoop = makeMesh('chin_oil_cooler', makeRecessedPanel(0.32 * S, 0.18 * S, 0.52 * S, 0.032 * S, 0.09 * S, 0.012 * S), matTrim);
    chinScoop.position.set(0, 0.72 * S, 1.68 * S);
    fuselagePivot.add(chinScoop);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const zEx = (1.76 - i * 0.20) * S;
            const pipeGeo = makeTaperedTube(
                [[sgn * 0.36 * S, 1.04 * S, zEx], [sgn * 0.49 * S, 1.01 * S, zEx - 0.05 * S], [sgn * 0.51 * S, 1.00 * S, zEx - 0.12 * S]],
                [0.034 * S, 0.030 * S, 0.026 * S], 6, 8
            );
            fuselagePivot.add(makeMesh(`exhaust_stub_${tag}_${i + 1}`, pipeGeo, matTrim));
            pipeGeo.dispose();
        }
    }

    const dorsalSpineGeo = makeLoftSurface(
        [[0, 1.44 * S, L.cockpitRearZ - 0.04 * S], [0, 1.38 * S, -1.30 * S], [0, 1.28 * S, -1.96 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.28 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.18 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.08 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('dorsal_spine_fairing', dorsalSpineGeo, matSecondary));
    dorsalSpineGeo.dispose();

    const cockpit = buildAircraftCockpit('prop_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, seat: matLeather, accent: matAccent, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('prop_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.016 * S, 0.010 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.propY, L.propZ], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 420, spinAxis: 'z' }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rSpinner, -0.06 * S], [L.rSpinner * 0.96, 0.06 * S],
        [L.rSpinner * 0.72, 0.22 * S], [L.rSpinner * 0.34, 0.34 * S], [0, 0.40 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    propPivot.add(markNamedPart(makeMesh('propeller_spinner', spinnerGeo, matAccent)));
    spinnerGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0, 0.08 * S, 0], [0, L.rProp * 0.52, 0], [0, L.rProp, 0]],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.10 * S, thickness: 0.036 * S, twistDeg: 32 },
            { t: 0.55, profile: 'airfoil', chord: 0.17 * S, thickness: 0.024 * S, twistDeg: 18 },
            { t: 1.0, profile: 'airfoil', chord: 0.09 * S, thickness: 0.012 * S, twistDeg: 10 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const bladeTipGeo = makeRoundedBox(0.085 * S, 0.10 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const bladeHolder = makeOffsetGroup(propPivot, `prop_blade_${i + 1}_offset`, { rot: [0, 0, ang] });
        bladeHolder.add(makeMesh(`prop_blade_${i + 1}`, bladeGeo, matTrim));
        const tip = makeMesh(`prop_blade_tip_${i + 1}`, bladeTipGeo, matAccent);
        tip.position.set(0, L.rProp - 0.04 * S, 0);
        bladeHolder.add(tip);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.34 * S, L.wingY, 0.24 * S],
                [sgn * L.halfSpan * 0.54, L.wingY + 0.06 * S, 0.16 * S],
                [sgn * L.halfSpan, L.wingY + 0.13 * S, 0.06 * S]
            ],
            [
                { t: 0.0, profile: 'airfoil', chord: 1.24 * S, thickness: 0.18 * S },
                { t: 0.55, profile: 'airfoil', chord: 0.94 * S, thickness: 0.13 * S },
                { t: 1.0, profile: 'airfoil', chord: 0.56 * S, thickness: 0.08 * S }
            ],
            { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const fillet = makeMesh(`wing_root_fillet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 1.18 * S, 0.05 * S, 2, 2.4)), matSecondary);
        fillet.position.set(sgn * 0.48 * S, L.wingY + 0.05 * S, 0.22 * S);
        fuselagePivot.add(fillet);

        const tipCap = makeMesh(`wingtip_fairing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.54 * S, 0.03 * S, 2, 2.4)), matSecondary);
        tipCap.position.set(sgn * (L.halfSpan + 0.02 * S), L.wingY + 0.13 * S, 0.05 * S);
        fuselagePivot.add(tipCap);

        const navLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.12 * S, 0.015 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.08 * S), L.wingY + 0.13 * S, 0.20 * S);
        fuselagePivot.add(navLight);

        const landBezel = makeMesh(`landing_light_bezel_${side}`, makeRecessedPanel(0.18 * S, 0.09 * S, 0.08 * S, 0.018 * S, 0.03 * S, 0.008 * S), matTrim);
        landBezel.position.set(sgn * 1.16 * S, L.wingY + 0.045 * S, 0.68 * S);
        const landLens = makeMesh(`landing_light_lens_${side}`, makeRoundedBox(0.13 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.5), matLandingLight, false);
        landLens.position.set(sgn * 1.16 * S, L.wingY + 0.045 * S, 0.72 * S);
        fuselagePivot.add(landBezel, landLens);

        const ailX = sgn * L.halfSpan * 0.66;
        const ailY = L.wingY + 0.085 * S;
        const ailZ = -0.26 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'aileron_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.42, 0.048 * S, 0.20 * S, 0.012 * S, 2, 2.5));
        const ailMesh = makeMesh(`aileron_blade_${side}`, ailGeo, matSecondary);
        ailMesh.position.set(0, 0, -0.09 * S);
        ailPivot.add(ailMesh);
        ailGeo.dispose();

        for (const hOff of [-0.28, 0.28]) {
            makeStrutBetween(`aileron_hinge_${side}_${hOff > 0 ? 'out' : 'in'}`, [ailX + sgn * hOff * S, ailY, ailZ + 0.09 * S], [ailX + sgn * hOff * S, ailY, ailZ - 0.02 * S], 0.014 * S, matMetal, { parent: fuselagePivot });
        }

        mountSurfaceDecal(`decal_roundel_${side}`, wingMesh, roundelDecal, [0.54 * S, 0.54 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [sgn * L.halfSpan * 0.14, 0.02 * S], parent: fuselagePivot
        });

        if (L.hasWingPylons) {
            const pylonX = sgn * 1.38 * S;
            const pylonY = L.wingY - 0.06 * S;
            const pylon = makeMesh(`wing_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matTrim);
            pylon.position.set(pylonX, pylonY, 0.20 * S);
            fuselagePivot.add(pylon);

            const tankGeo = makeLatheProfile([
                [0, -0.58 * S], [0.06 * S, -0.46 * S], [0.13 * S, -0.22 * S],
                [0.14 * S, 0.18 * S], [0.09 * S, 0.44 * S], [0, 0.56 * S]
            ], 14);
            tankGeo.rotateX(Math.PI * 0.5);
            const tank = makeMesh(`drop_tank_${side}`, tankGeo, matSecondary);
            tank.position.set(pylonX, pylonY - 0.16 * S, 0.22 * S);
            fuselagePivot.add(tank);
            tankGeo.dispose();

            for (const fSgn of [-1, 1]) {
                const tFin = makeMesh(`drop_tank_fin_${side}_${fSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.018 * S, 0.18 * S, 0.005 * S, 1, 2.2), matAccent);
                tFin.position.set(pylonX + fSgn * 0.09 * S, pylonY - 0.16 * S, -0.22 * S);
                fuselagePivot.add(tFin);
            }
        }
    }

    const pitotGeo = makeTaperedTube([[1.58 * S, L.wingY + 0.06 * S, 0.62 * S], [1.58 * S, L.wingY + 0.06 * S, 1.04 * S]], [0.014 * S, 0.007 * S], 4, 8);
    fuselagePivot.add(makeMesh('pitot_tube_l', pitotGeo, matChrome));
    pitotGeo.dispose();

    const mastGeo = makeTaperedTube([[0, 1.44 * S, -0.96 * S], [0, 1.88 * S, -1.08 * S]], [0.022 * S, 0.010 * S], 4, 8);
    fuselagePivot.add(makeMesh('radio_antenna_mast', mastGeo, matTrim));
    mastGeo.dispose();

    const stepBar = makeMesh('boarding_step_l', makeRoundedBox(0.14 * S, 0.03 * S, 0.22 * S, 0.008 * S, 1, 2.4), matMetal);
    stepBar.position.set(0.52 * S, 0.72 * S, -0.52 * S);
    fuselagePivot.add(stepBar);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, 1.20 * S, -1.96 * S], [sgn * 1.12 * S, 1.22 * S, -2.08 * S]],
            [
                { t: 0.0, profile: 'airfoil', chord: 0.66 * S, thickness: 0.08 * S },
                { t: 1.0, profile: 'airfoil', chord: 0.36 * S, thickness: 0.05 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();
    }

    const vFinGeo = makeLoftSurface(
        [[0, 1.18 * S, -1.92 * S], [0, 1.72 * S, -2.08 * S], [0, 2.26 * S, -2.22 * S]],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.88 * S, thickness: 0.11 * S },
            { t: 0.5, profile: 'airfoil', chord: 0.68 * S, thickness: 0.085 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.44 * S, thickness: 0.06 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 1.72 * S, -2.40 * S], {
        role: 'tail_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.26, 0, 0] });
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.96 * S, 0.24 * S, 0.018 * S, 2, 2.5));
    const rudderMesh = makeMesh('rudder_blade', rudderGeo, matSecondary);
    rudderMesh.position.set(0, 0, -0.10 * S);
    rudderOffset.add(rudderMesh);
    rudderGeo.dispose();

    for (const yOff of [-0.30, 0.30]) {
        makeStrutBetween(`rudder_hinge_${yOff > 0 ? 'top' : 'bot'}`, [0, 1.72 * S + yOff * S, -2.30 * S], [0, 1.72 * S + yOff * S, -2.44 * S], 0.016 * S, matMetal, { parent: fuselagePivot });
    }

    const tailBeacon = makeMesh('tail_strobe_beacon', makeRoundedBox(0.06 * S, 0.075 * S, 0.10 * S, 0.02 * S, 1, 2.4), matBeacon, false);
    tailBeacon.position.set(0, 2.29 * S, -2.22 * S);
    fuselagePivot.add(tailBeacon);

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`decal_tail_${face === '+x' ? 'l' : 'r'}`, vFinMesh, tailCodeDecal, [0.34 * S, 0.18 * S], {
            face, surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.04 * S], parent: fuselagePivot
        });
        mountSurfaceDecal(`decal_stripe_${face === '+x' ? 'l' : 'r'}`, fuselageMesh, stripeDecal, [0.96 * S, 0.22 * S], {
            face, surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.95 * S, -0.02 * S], parent: fuselagePivot
        });
    }

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.noseGearY, L.noseGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -0.24 * S, 0], 0.036 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_lower', [0, -0.22 * S, 0], [0, -0.36 * S, 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    for (const fSgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${fSgn > 0 ? 'l' : 'r'}`, [0, -0.34 * S, 0], [fSgn * 0.08 * S, -0.49 * S, 0], 0.016 * S, matTrim, { parent: gearFrontPivot });
    }
    makeStrutBetween('nose_axle_pin', [-0.085 * S, -0.49 * S, 0], [0.085 * S, -0.49 * S, 0], 0.018 * S, matMetal, { parent: gearFrontPivot });

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -0.49 * S, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.mainGearY, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 88] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.05 * S, 0], [0, -0.34 * S, 0], 0.040 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_oleo_lower_${side}`, [0, -0.32 * S, 0], [0, -0.56 * S, 0], 0.026 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.22 * S, 0.02 * S, 0], [0, -0.30 * S, 0], 0.020 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_axle_${side}`, [0, -0.56 * S, 0], [sgn * 0.10 * S, -0.56 * S, 0], 0.024 * S, matMetal, { parent: gearPivot });

        const gearDoor = makeMesh(`gear_door_${side}`, makeRoundedBox(0.03 * S, 0.36 * S, 0.22 * S, 0.008 * S, 1, 2.4), matBody);
        gearDoor.position.set(-sgn * 0.04 * S, -0.22 * S, 0);
        gearPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.10 * S, -0.56 * S, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propPivot, [0, 0, 0.42 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.15 * S, -0.05 * S], halfExtents: [0.56 * S, 0.85 * S, 2.45 * S], layer: 'vehicle'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: fuselagePivot,
            center: [sgn * (L.halfSpan * 0.56), L.wingY + 0.06 * S, 0.14 * S],
            halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.56 * S],
            rot: [0, 0, sgn * 0.05], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}
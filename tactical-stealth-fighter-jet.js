// Asset: tactical_stealth_fighter_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Seat Stealth Air-Superiority Fighter
// Features: Open-Bay Chined Fuselage, Centerline HOTAS Cockpit, Hydraulic Canopy, Swept Delta Wings, Tricycle Gear

export const meta = {
    id: 'tactical_stealth_fighter_jet',
    name: 'Tactical Stealth Fighter Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_landing_gear', 'articulated_control_surfaces'],
    sceneTags: ['aircraft', 'fighter_jet', 'military', 'stealth', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'air_superiority', options: ['air_superiority', 'stealth_obsidian', 'desert_aggressor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasUnderwingOrdnance: { type: 'boolean', group: 'structure', default: true },
        canopyOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Air Superiority', values: { colorway: 'air_superiority', accentColor: '', wingSpan: 5.6, hasUnderwingOrdnance: true, canopyOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clean Aggressor', values: { colorway: 'desert_aggressor', accentColor: '', wingSpan: 4.8, hasUnderwingOrdnance: false, canopyOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Scramble Open', values: { colorway: 'air_superiority', accentColor: '', wingSpan: 6.4, hasUnderwingOrdnance: true, canopyOpen: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Stealth', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', wingSpan: 6.0, hasUnderwingOrdnance: true, canopyOpen: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Airshow Clean', values: { colorway: 'stealth_obsidian', accentColor: '#FF9E2C', wingSpan: 5.2, hasUnderwingOrdnance: false, canopyOpen: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_runway_tarmac_strip', 'mobile_radar_command_truck', 'ace_fighter_pilot', 'air_defense_missile_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['air_superiority', 'stealth_obsidian', 'desert_aggressor'], 'air_superiority');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanOpt = clamp(options.wingSpan, 4.8, 6.4, 5.6);
    const hasUnderwingOrdnance = options.hasUnderwingOrdnance !== undefined ? Boolean(options.hasUnderwingOrdnance) : true;
    const canopyOpen = clamp(options.canopyOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanOpt, hasUnderwingOrdnance, canopyOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        air_superiority: {
            body: '#7B8794', belly: '#A8B3BE', trim: '#2A313B', nose: '#4C5663',
            stripe: '#2F6FD6', thruster: '#FF8A2B', hud: '#00E5FF', missile: '#E8EEF4', roundel: '#1E4E8C'
        },
        stealth_obsidian: {
            body: '#2F3640', belly: '#232830', trim: '#191D24', nose: '#1F242C',
            stripe: '#C93B4B', thruster: '#00E5FF', hud: '#00E5FF', missile: '#9BA6B2', roundel: '#C93B4B'
        },
        desert_aggressor: {
            body: '#C6A77D', belly: '#9E8564', trim: '#3B342C', nose: '#5C4B3B',
            stripe: '#C93B4B', thruster: '#FF9E2C', hud: '#FFB703', missile: '#EDE8DC', roundel: '#7A3E2D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.air_superiority;
    const glowHex = resolveHex(accentColor, pal.thruster);
    const hudHex = resolveHex(accentColor, pal.hud);

    const L = strictLayout({
        S,
        wingSpan: wingSpanOpt * S,
        halfSpan: wingSpanOpt * 0.5 * S,
        bellyY: 0.68 * S,
        beltlineY: 1.28 * S,
        cockpitFrontZ: 2.05 * S,
        cockpitRearZ: 0.45 * S,
        cockpitW: 0.94 * S,
        tubDepth: 0.44 * S,
        cockpitFloorY: 0.84 * S,
        rWheelFront: 0.17 * S,
        tireWFront: 0.11 * S,
        rWheelMain: 0.23 * S,
        tireWMain: 0.15 * S,
        noseGearZ: 2.26 * S,
        mainGearZ: -0.78 * S,
        mainGearHalfW: 0.96 * S,
        nozzleX: 0.40 * S,
        nozzleY: 1.02 * S,
        nozzleRearZ: -3.56 * S,
        wingY: 0.98 * S,
        finBaseY: 1.38 * S,
        finH: 1.56 * S,
        hasUnderwingOrdnance
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.45,
        hdrClearcoat: 0.35, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matNose = makeMat('mat_jet_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.44, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_jet_seat', 'cloth_accent', {
        color: '#2C323B', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matStripe = makeMat('mat_jet_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.12
    });
    const matSteel = makeMat('mat_jet_steel', 'metal_hardware', {
        color: '#6E7885', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matMissile = makeMat('mat_jet_missile', 'primary_surface', {
        color: pal.missile, roughness: 0.34, metalness: 0.18
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'cloth_accent', {
        color: '#D4A24C', roughness: 0.30, metalness: 0.28, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_canopy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_jet_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.04,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matTaxiLight = makeMat('mat_jet_taxi_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.2,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const roundelDecal = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.roundel;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(cx - r * 0.94, cy - r * 0.12, r * 1.88, r * 0.24);
        ctx.fillStyle = pal.roundel;
        ctx.fillRect(cx - r * 0.94, cy - r * 0.05, r * 1.88, r * 0.10);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    const tailCodeDecal = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 36, w - 56, 30);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(28, 74, w - 56, 10);
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('AF-27', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.air_superiority;
        const gx = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_nose) matByName.mat_jet_nose.color.set(p.nose);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_stripe) matByName.mat_jet_stripe.color.set(p.stripe);
        if (matByName.mat_jet_missile) matByName.mat_jet_missile.color.set(p.missile);
        if (matByName.mat_jet_thruster) {
            matByName.mat_jet_thruster.color.set(gx);
            setDayEmissive(matByName.mat_jet_thruster, gx, 0.45);
            setNightEmissive(matByName.mat_jet_thruster, gx, 1.85);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-25, 25] }
    }));

    const fusePts = [
        [0, 0, -3.08 * S],
        [0, 0, -1.80 * S],
        [0, 0, -0.35 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 1.25 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.95 * S]
    ];
    const fuseStations = [
        { t: 0.000, profile: makeFuselageCockpitSection(0.74 * S, 1.24 * S, null, 0.78 * S, 0.36 * S, { closed: true, crownY: 1.32 * S, chineY: 0.98 * S }) },
        { t: 0.212, profile: makeFuselageCockpitSection(0.96 * S, 1.32 * S, null, 0.70 * S, 0.44 * S, { closed: true, crownY: 1.44 * S, chineY: 0.98 * S }) },
        { t: 0.453, profile: makeFuselageCockpitSection(1.02 * S, 1.34 * S, null, L.bellyY, 0.46 * S, { closed: true, crownY: 1.46 * S, chineY: 0.98 * S }) },
        { t: 0.572, profile: makeFuselageCockpitSection(0.88 * S, L.beltlineY, null, L.bellyY, 0.45 * S, { closed: true, crownY: L.beltlineY + 0.14 * S, chineY: 0.96 * S }) },
        { t: 0.585, profile: makeFuselageCockpitSection(0.86 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, 0.45 * S, { chineY: 0.96 * S }) },
        { t: 0.718, profile: makeFuselageCockpitSection(0.78 * S, L.beltlineY, L.cockpitFloorY, 0.69 * S, 0.46 * S, { chineY: 0.96 * S }) },
        { t: 0.851, profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY - 0.02 * S, L.cockpitFloorY + 0.02 * S, 0.72 * S, 0.40 * S, { chineY: 0.96 * S }) },
        { t: 0.864, profile: makeFuselageCockpitSection(0.62 * S, L.beltlineY - 0.02 * S, null, 0.73 * S, 0.38 * S, { closed: true, crownY: L.beltlineY + 0.02 * S, chineY: 0.96 * S }) },
        { t: 1.000, profile: makeFuselageCockpitSection(0.32 * S, 1.10 * S, null, 0.84 * S, 0.22 * S, { closed: true, crownY: 1.14 * S, chineY: 0.96 * S }) }
    ];
    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 36, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    }));
    const fuselageMesh = markNamedPart(makeMesh('jet_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.31 * S, 0.16 * S], [0.24 * S, 0.46 * S],
        [0.14 * S, 0.78 * S], [0.05 * S, 0.98 * S], [0, 1.05 * S]
    ], 18, [1.0, 1.0, 0.78]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = markNamedPart(makeMesh('jet_radome', radomeGeo, matNose));
    radome.position.set(0, 0.98 * S, 2.84 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const pitotGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.18 * S], [0.005 * S, 0.32 * S], [0, 0.34 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitot = makeMesh('nose_pitot_probe', pitotGeo, matChrome);
    pitot.position.set(0, 0.98 * S, 3.84 * S);
    fuselagePivot.add(pitot);
    pitotGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, 1.32 * S, -3.02 * S], [0, 1.38 * S, -1.60 * S], [0, 1.38 * S, -0.35 * S], [0, 1.34 * S, L.cockpitRearZ - 0.04 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.34 * S },
            { t: 0.42, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.46 * S },
            { t: 0.80, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.44 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.38 * S }
        ],
        { tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const dorsalSpine = markNamedPart(makeMesh('dorsal_spine', bakeConvexEdgeHighlight(spineGeo), matBody));
    fuselagePivot.add(dorsalSpine);
    spineGeo.dispose();

    const refuelHatch = makeMesh('dorsal_refuel_hatch', makeRecessedPanel(0.28 * S, 0.05 * S, 0.42 * S, 0.025 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    refuelHatch.position.set(0, 1.56 * S, -0.68 * S);
    const uhfBlade = makeMesh('asymmetric_uhf_blade_l', makeRoundedBox(0.028 * S, 0.24 * S, 0.18 * S, 0.008 * S, 1, 2.5), matTrim);
    uhfBlade.position.set(0.18 * S, 1.56 * S, -1.32 * S);
    uhfBlade.rotation.x = -0.28;
    const aoaSensor = makeMesh('asymmetric_aoa_sensor_r', makeRoundedBox(0.06 * S, 0.04 * S, 0.22 * S, 0.008 * S, 1, 2.5), matChrome);
    aoaSensor.position.set(-0.56 * S, 1.02 * S, 2.38 * S);
    fuselagePivot.add(refuelHatch, uhfBlade, aoaSensor);

    const cockpit = buildAircraftCockpit('jet_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: hudHex
    }, { trim: matTrim, interior: matTrim, seat: matSeat, accent: matStripe, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('jet_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount: canopyOpen, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.12 * S, L.cockpitRearZ + 0.24 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intakeGeo = makeLoftSurface(
            [[sgn * 0.90 * S, 0.98 * S, -0.50 * S], [sgn * 0.94 * S, 0.98 * S, 0.55 * S], [sgn * 0.88 * S, 0.98 * S, 1.18 * S]],
            [
                { t: 0.0, profile: 'rect', scaleX: 0.34 * S, scaleY: 0.30 * S },
                { t: 0.65, profile: 'rect', scaleX: 0.36 * S, scaleY: 0.34 * S },
                { t: 1.0, profile: 'rect', scaleX: 0.32 * S, scaleY: 0.32 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const intakeBody = markNamedPart(makeMesh(`air_intake_${tag}`, bakeConvexEdgeHighlight(intakeGeo), matBody));
        const intakeMouth = makeMesh(`air_intake_mouth_${tag}`, makeRecessedPanel(0.28 * S, 0.26 * S, 0.10 * S, 0.025 * S, 0.075 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
        intakeMouth.position.set(sgn * 0.88 * S, 0.98 * S, 1.18 * S);
        fuselagePivot.add(intakeBody, intakeMouth);
        intakeGeo.dispose();

        const nozzleOuterGeo = makeLatheProfile([
            [0, 0], [0.33 * S, 0], [0.32 * S, 0.16 * S], [0.29 * S, 0.42 * S],
            [0.24 * S, 0.56 * S], [0.19 * S, 0.56 * S], [0.20 * S, 0.32 * S], [0, 0.30 * S]
        ], 14);
        nozzleOuterGeo.rotateX(-Math.PI * 0.5);
        const nozzle = markNamedPart(makeMesh(`afterburner_nozzle_${tag}`, nozzleOuterGeo, matSteel));
        nozzle.position.set(sgn * L.nozzleX, L.nozzleY, -3.02 * S);

        const coreGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.17 * S, 0.05 * S], [0, 0.06 * S]], 12);
        coreGeo.rotateX(-Math.PI * 0.5);
        const core = makeMesh(`afterburner_core_${tag}`, coreGeo, matThruster, false);
        core.position.set(sgn * L.nozzleX, L.nozzleY, -3.44 * S);
        fuselagePivot.add(nozzle, core);
        nozzleOuterGeo.dispose();
        coreGeo.dispose();
    }

    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.72 * S, L.wingY, -0.82 * S],
                [sgn * (L.halfSpan * 0.55), L.wingY - 0.02 * S, -1.28 * S],
                [sgn * L.halfSpan, L.wingY - 0.04 * S, -1.82 * S]
            ],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: 2.38 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.12 * S, chord: 1.56 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.72 * S }
            ],
            { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, bakeConvexEdgeHighlight(wingGeo), matBody));
        fuselagePivot.add(wingMesh);
        wingMeshes[side] = wingMesh;
        wingGeo.dispose();

        const roundelSz = Math.min(0.62 * S, L.halfSpan * 0.24);
        mountSurfaceDecal(`decal_roundel_${side}`, wingMesh, roundelDecal, [roundelSz, roundelSz], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S,
            offsetUV: [sgn * 0.12 * S, -0.05 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.halfSpan * 0.68), L.wingY - 0.025 * S, -2.02 * S], {
            role: 'wing_aileron', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.16, 0] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, makeRoundedBox(L.halfSpan * 0.34, 0.048 * S, 0.28 * S, 0.01 * S, 1, 2.5), matTrim);
        ailMesh.position.set(0, 0, -0.11 * S);
        ailOffset.add(ailMesh);

        const stabGeo = makeLoftSurface(
            [[sgn * 0.64 * S, 1.04 * S, -2.84 * S], [sgn * 1.68 * S, 1.02 * S, -3.38 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 1.02 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.42 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const stabMesh = markNamedPart(makeMesh(`horiz_stabilator_${side}`, bakeConvexEdgeHighlight(stabGeo), matBody));
        fuselagePivot.add(stabMesh);
        stabGeo.dispose();

        const navPod = makeMesh(`wingtip_nav_pod_${side}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.68 * S, 0.016 * S, 1, 2.5), matTrim);
        navPod.position.set(sgn * (L.halfSpan + 0.015 * S), L.wingY - 0.04 * S, -1.82 * S);
        const navLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.055 * S, 0.045 * S, 0.10 * S, 0.012 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.03 * S), L.wingY - 0.04 * S, -1.50 * S);
        fuselagePivot.add(navPod, navLight);
    }

    const finGeo = makeLoftSurface(
        [[0, L.finBaseY, -2.42 * S], [0, L.finBaseY + L.finH * 0.52, -2.76 * S], [0, L.finBaseY + L.finH, -3.14 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 1.56 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.09 * S, chord: 1.08 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.05 * S, chord: 0.56 * S }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', bakeConvexEdgeHighlight(finGeo), matBody));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    const finTipCap = makeMesh('tail_fin_tip_stripe', makeRoundedBox(0.058 * S, 0.12 * S, 0.54 * S, 0.012 * S, 1, 2.4), matStripe);
    finTipCap.position.set(0, L.finBaseY + L.finH - 0.08 * S, -3.14 * S);
    fuselagePivot.add(finTipCap);

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`decal_tail_${sgn > 0 ? 'l' : 'r'}`, tailFin, tailCodeDecal, [0.54 * S, 0.27 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + L.finH * 0.44, -3.20 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.24, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.056 * S, L.finH * 0.72, 0.26 * S, 0.012 * S, 1, 2.5), matTrim);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderOffset.add(rudderBlade);

    if (hasUnderwingOrdnance) {
        const missileBodyGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.062 * S, 0.06 * S], [0.062 * S, 1.18 * S],
            [0.044 * S, 1.38 * S], [0.016 * S, 1.52 * S], [0, 1.56 * S]
        ], 10);
        missileBodyGeo.rotateX(Math.PI * 0.5);
        const tipMissileGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.046 * S, 0.05 * S], [0.046 * S, 0.96 * S],
            [0.028 * S, 1.12 * S], [0, 1.20 * S]
        ], 10);
        tipMissileGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pylonX = sgn * (L.halfSpan * 0.56);
            const pylonZ = -1.24 * S;
            const pylon = makeMesh(`weapon_pylon_${side}`, makeRoundedBox(0.065 * S, 0.24 * S, 0.78 * S, 0.014 * S, 1, 2.4), matTrim);
            pylon.position.set(pylonX, L.wingY - 0.14 * S, pylonZ);
            const missile = markNamedPart(makeMesh(`aam_missile_${side}`, missileBodyGeo, matMissile));
            missile.position.set(pylonX, L.wingY - 0.29 * S, pylonZ - 0.62 * S);
            const finH = makeMesh(`aam_fin_h_${side}`, makeRoundedBox(0.28 * S, 0.018 * S, 0.18 * S, 0.004 * S, 1, 2.2), matTrim);
            finH.position.set(pylonX, L.wingY - 0.29 * S, pylonZ - 0.50 * S);
            const finV = makeMesh(`aam_fin_v_${side}`, makeRoundedBox(0.018 * S, 0.26 * S, 0.18 * S, 0.004 * S, 1, 2.2), matTrim);
            finV.position.set(pylonX, L.wingY - 0.29 * S, pylonZ - 0.50 * S);
            const band = makeMesh(`aam_band_${side}`, makeRoundedBox(0.132 * S, 0.132 * S, 0.08 * S, 0.018 * S, 1, 2.5), matStripe);
            band.position.set(pylonX, L.wingY - 0.29 * S, pylonZ + 0.36 * S);
            fuselagePivot.add(pylon, missile, finH, finV, band);

            const railX = sgn * (L.halfSpan + 0.095 * S);
            const tipMissile = makeMesh(`wingtip_missile_${side}`, tipMissileGeo, matMissile);
            tipMissile.position.set(railX, L.wingY - 0.04 * S, -2.26 * S);
            const tipFin = makeMesh(`wingtip_missile_fin_${side}`, makeRoundedBox(0.16 * S, 0.016 * S, 0.14 * S, 0.004 * S, 1, 2.2), matTrim);
            tipFin.position.set(railX + sgn * 0.04 * S, L.wingY - 0.04 * S, -2.14 * S);
            fuselagePivot.add(tipMissile, tipFin);
        }
        missileBodyGeo.dispose();
        tipMissileGeo.dispose();
    }

    const noseBay = makeMesh('nose_gear_bay', makeRecessedPanel(0.32 * S, 0.08 * S, 0.68 * S, 0.03 * S, 0.055 * S, 0.008 * S, { upAxis: '-y' }), matTrim);
    noseBay.position.set(0, L.bellyY + 0.06 * S, L.noseGearZ - 0.14 * S);
    fuselagePivot.add(noseBay);

    const noseGearTopY = L.bellyY + 0.06 * S;
    const noseDrop = noseGearTopY - L.rWheelFront;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseGearTopY, L.noseGearZ], {
        role: 'gear_retract', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    makeStrutBetween('nose_oleo_upper', [0, 0.02 * S, 0], [0, -noseDrop + 0.16 * S, 0], [0.042 * S, 0.036 * S], matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop + 0.18 * S, 0], [0, -noseDrop + 0.06 * S, 0], 0.026 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.26 * S], [0, -noseDrop + 0.18 * S, 0], 0.018 * S, matTrim, { parent: gearFrontPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${sgn > 0 ? 'l' : 'r'}`, [0, -noseDrop + 0.10 * S, 0], [sgn * (L.tireWFront * 0.66), -noseDrop, 0], 0.016 * S, matSteel, { parent: gearFrontPivot });
    }
    makeStrutBetween('nose_axle_pin', [-L.tireWFront * 0.68, -noseDrop, 0], [L.tireWFront * 0.68, -noseDrop, 0], 0.018 * S, matChrome, { parent: gearFrontPivot });
    const taxiLamp = makeMesh('nose_taxi_lamp', makeRoundedBox(0.065 * S, 0.065 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTaxiLight, false);
    taxiLamp.position.set(0, -noseDrop + 0.24 * S, 0.055 * S);
    gearFrontPivot.add(taxiLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const mainGearTopY = L.bellyY + 0.08 * S;
    const mainDrop = mainGearTopY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.04 * S, 0.34 * S, 0.56 * S, 0.01 * S, 1, 2.4), matBody);
        bayDoor.position.set(sgn * (L.mainGearHalfW + 0.16 * S), L.bellyY - 0.10 * S, L.mainGearZ);
        fuselagePivot.add(bayDoor);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearHalfW, mainGearTopY, L.mainGearZ], {
            role: 'gear_retract', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.02 * S, 0], [0, -mainDrop + 0.14 * S, 0], [0.048 * S, 0.040 * S], matSteel, { parent: gearPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDrop + 0.18 * S, 0], [0, -mainDrop, 0], 0.030 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.24 * S, 0, 0.14 * S], [0, -mainDrop + 0.18 * S, 0], 0.020 * S, matTrim, { parent: gearPivot });
        const axleOutX = sgn * (L.tireWMain * 0.78);
        makeStrutBetween(`main_axle_stub_${side}`, [0, -mainDrop, 0], [axleOutX, -mainDrop, 0], 0.026 * S, matChrome, { parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [axleOutX, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_main_${side}`, wPivot, {
            scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.nozzleX, L.nozzleY, L.nozzleRearZ], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.nozzleX, L.nozzleY, L.nozzleRearZ], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_jet_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.56, L.wingY, -1.32 * S], rot: [0, 0.36, 0],
        halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.78 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.56, L.wingY, -1.32 * S], rot: [0, -0.36, 0],
        halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.78 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, L.finBaseY + L.finH * 0.5, -2.80 * S], rot: [0, 0, 0],
        halfExtents: [0.12 * S, L.finH * 0.5, 0.72 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}
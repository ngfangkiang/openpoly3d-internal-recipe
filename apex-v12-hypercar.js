// Asset: apex_v12_hypercar | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Shading: hybrid
// Mid-engine V12 wide-body hypercar with articulated doors, active aero wing, and full LHD cockpit.

export const meta = {
    id: 'apex_v12_hypercar',
    name: 'Apex V12 Hypercar',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'active_aero'],
    sceneTags: ['hypercar', 'supercar', 'racing', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_orange', options: ['solar_orange', 'rosso_corsa', 'carbon_phantom', 'electric_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.24, min: 3.92, max: 4.48, step: 0.14 },
        hasActiveAeroWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Track Hero',
            values: { colorway: 'solar_orange', accentColor: '', chassisLength: 4.24, hasActiveAeroWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stradale',
            values: { colorway: 'rosso_corsa', accentColor: '', chassisLength: 3.92, hasActiveAeroWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Endurance Open',
            values: { colorway: 'electric_cobalt', accentColor: '', chassisLength: 4.48, hasActiveAeroWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Carbon Night Sprint',
            values: { colorway: 'carbon_phantom', accentColor: '#00E5FF', chassisLength: 4.24, hasActiveAeroWing: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Touring GT Open',
            values: { colorway: 'rosso_corsa', accentColor: '#FF9E2C', chassisLength: 4.34, hasActiveAeroWing: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['f1_pit_gantry_arch', 'apex_pit_crew_mechanic', 'carbon_racing_helmet', 'asphalt_apex_chicane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_orange', 'rosso_corsa', 'carbon_phantom', 'electric_cobalt'], 'solar_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.92, 4.48, 4.24);
    const hasActiveAeroWing = options.hasActiveAeroWing !== undefined ? Boolean(options.hasActiveAeroWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasActiveAeroWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        solar_orange: { body: '#F06A1A', carbon: '#1F232A', interior: '#2A2E36', rim: '#D4A24C', caliper: '#FFB703', plenum: '#D94B16', light: '#FFF3D6', stripe: '#FFF6E5' },
        rosso_corsa: { body: '#C92A38', carbon: '#1D2026', interior: '#2B2626', rim: '#C8D1DC', caliper: '#FFD166', plenum: '#E63946', light: '#FFF5E1', stripe: '#FFF6E5' },
        carbon_phantom: { body: '#272C36', carbon: '#161920', interior: '#232730', rim: '#8C96A6', caliper: '#00E5FF', plenum: '#00B4D8', light: '#00E5FF', stripe: '#00E5FF' },
        electric_cobalt: { body: '#1F5FD6', carbon: '#1B2028', interior: '#252B36', rim: '#DCE4EE', caliper: '#FF9E2C', plenum: '#FF9E2C', light: '#B8F2FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_orange;
    const lightHex = resolveHex(accentColor, pal.light);
    const caliperHex = resolveHex(accentColor, pal.caliper);
    const ladder = roleProfile.roughnessLadder;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.04 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.84 * S,
        roofY: 1.56 * S,
        rWheel: 0.40 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.88 * S,
        doorFrontZ: 0.68 * S,
        doorRearZ: -0.24 * S,
        hoodLength: 1.06 * S,
        trunkLength: 0.96 * S,
        wingSpan: 1.94 * S,
        wingY: 1.38 * S,
        wingZ: -chassisLength * 0.44 * S
    });

    const matBody = makeMat('mat_hc_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.24, ladder.armorOrPaint), metalness: 0.18,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matCarbon = makeMat('mat_hc_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_hc_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_hc_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_hc_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_hc_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_hc_caliper', 'primary_surface', {
        color: caliperHex, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matTitanium = makeMat('mat_hc_titanium', 'metal_hardware', {
        color: '#C9D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlenum = makeMat('mat_hc_plenum', 'metal_hardware', {
        color: pal.plenum, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_hc_glass', 'glass_clear', {
        color: '#7CC6E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_hc_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_hc_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalRoofLivery = makeCanvasDecal('decal_hc_roof_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.20, 0, w * 0.11, h);
        ctx.fillRect(w * 0.34, 0, w * 0.035, h);
        ctx.fillStyle = caliperHex;
        ctx.fillRect(w * 0.40, h * 0.12, w * 0.42, h * 0.76);
        ctx.fillStyle = '#181B22';
        ctx.fillRect(w * 0.43, h * 0.18, w * 0.36, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', w * 0.61, h * 0.52, w * 0.32);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06, transparent: true });

    const decalSideRoundel = makeCanvasDecal('decal_hc_side_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.strokeStyle = '#1D2129';
        ctx.stroke();
        ctx.fillStyle = '#1D2129';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', cx, cy + 10, w * 0.66);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.05, transparent: true });

    const decalNoseCrest = makeCanvasDecal('decal_hc_nose_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E26';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.26);
        ctx.lineTo(w * 0.76, h * 0.76);
        ctx.lineTo(w * 0.5, h * 0.94);
        ctx.lineTo(w * 0.24, h * 0.76);
        ctx.lineTo(w * 0.12, h * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 120px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V12', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_orange;
        const lx = rHex(applied.accentColor, p.light);
        const cx = rHex(applied.accentColor, p.caliper);
        if (matByName.mat_hc_body) matByName.mat_hc_body.color.set(p.body);
        if (matByName.mat_hc_carbon) matByName.mat_hc_carbon.color.set(p.carbon);
        if (matByName.mat_hc_interior) matByName.mat_hc_interior.color.set(p.interior);
        if (matByName.mat_hc_rim) matByName.mat_hc_rim.color.set(p.rim);
        if (matByName.mat_hc_caliper) matByName.mat_hc_caliper.color.set(cx);
        if (matByName.mat_hc_plenum) matByName.mat_hc_plenum.color.set(p.plenum);
        if (matByName.mat_hc_headlight) {
            matByName.mat_hc_headlight.color.set(lx);
            setDayEmissive(matByName.mat_hc_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_hc_headlight, lx, 1.55);
        }
    });

    // 1. Single-Root Kinematic Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: L.hoodLength,
        trunkLength: L.trunkLength,
        bevel: 0.055 * S,
        cornerRadius: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('hypercar_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // 2. Front Splitter, Recessed Aero Intakes, Hood Vent & Asymmetric Tow Strap
    const splitter = markNamedPart(makeMesh('front_carbon_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matCarbon));
    splitter.position.set(0, L.groundClearance + 0.015 * S, L.length * 0.5 - 0.02 * S);
    const frontGrille = makeMesh('front_center_intake', makeRecessedPanel(L.width * 0.44, 0.20 * S, 0.09 * S, 0.022 * S, 0.05 * S, 0.008 * S), matCarbon);
    frontGrille.position.set(0, L.groundClearance + 0.20 * S, L.length * 0.5 - 0.01 * S);
    const hoodVent = makeMesh('hood_extractor_vent', makeRecessedPanel(0.74 * S, 0.06 * S, 0.42 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.095 * S, L.frontAxleZ + 0.04 * S);
    hoodVent.rotation.x = 0.14;
    const noseCrestPlinth = makeMesh('nose_crest_plinth', makeRoundedBox(0.16 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5), matCarbon);
    noseCrestPlinth.position.set(0, L.beltlineY - 0.155 * S, L.length * 0.5 - 0.18 * S);
    noseCrestPlinth.rotation.x = 0.18;
    chassisPivot.add(splitter, frontGrille, hoodVent, noseCrestPlinth);
    mountSurfaceDecal('decal_nose_badge', noseCrestPlinth, decalNoseCrest, [0.13 * S, 0.13 * S], { face: '+y', surfaceOffset: 0.0045 });

    // Asymmetric racing tow-loop on right front splitter
    const towStrap = makeMesh('front_tow_strap_r', makeRoundedBox(0.055 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.4), matCaliper);
    towStrap.position.set(-0.46 * S, L.groundClearance + 0.045 * S, L.length * 0.5 + 0.11 * S);
    chassisPivot.add(towStrap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endplate = makeMesh(`splitter_endplate_${tag}`, makeRoundedBox(0.034 * S, 0.14 * S, 0.26 * S, 0.008 * S, 1, 2.4), matCarbon);
        endplate.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.groundClearance + 0.075 * S, L.length * 0.5 - 0.03 * S);
        const sideIntake = makeMesh(`front_brake_intake_${tag}`, makeRecessedPanel(0.38 * S, 0.18 * S, 0.08 * S, 0.02 * S, 0.045 * S, 0.008 * S), matCarbon);
        sideIntake.position.set(sgn * 0.68 * S, L.groundClearance + 0.19 * S, L.length * 0.5 - 0.02 * S);
        chassisPivot.add(endplate, sideIntake);

        if (hasActiveAeroWing) {
            const canard = makeMesh(`front_aero_canard_${tag}`, makeRoundedBox(0.09 * S, 0.024 * S, 0.22 * S, 0.006 * S, 1, 2.4), matCarbon);
            canard.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.25 * S, L.length * 0.5 - 0.16 * S);
            canard.rotation.set(0.16, sgn * 0.12, -sgn * 0.14);
            chassisPivot.add(canard);
        }

        // Side Skirts & Lateral Mid-Engine Air Intake Scoops (upAxis '+x'/'-x')
        const skirtLen = Math.max(0.95 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18);
        const sideSkirt = makeMesh(`side_carbon_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, skirtLen, 0.012 * S, 2, 2.5)), matCarbon);
        sideSkirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.03 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        const engineScoop = makeMesh(`mid_engine_scoop_${tag}`, makeRecessedPanel(0.08 * S, 0.34 * S, 0.62 * S, 0.024 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        engineScoop.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.34 * S);
        chassisPivot.add(sideSkirt, engineScoop);

        // Twin-blade LED Headlights & Taillights
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.08 * S, 0.02 * S, 0.036 * S, 0.007 * S), matCarbon);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.068 * S, 0.026 * S, 0.009 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 + 0.014 * S);
        const drlStrip = makeMesh(`headlight_drl_${tag}`, makeRoundedBox(0.24 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6), matHeadlight, false);
        drlStrip.position.set(sgn * 0.68 * S, hlY - 0.055 * S, L.length * 0.5 + 0.016 * S);

        const tlY = L.beltlineY - 0.14 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.46 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.38 * S, 0.052 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, drlStrip, tlBezel, tlLens);
    }

    // Center rear LED lightbar & F1 rain-light
    const rearLightbar = makeMesh('rear_led_lightbar', makeRoundedBox(0.76 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    rearLightbar.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
    const rainLight = makeMesh('rear_f1_rain_light', makeRoundedBox(0.075 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.6), matTaillight, false);
    rainLight.position.set(0, L.groundClearance + 0.085 * S, -L.length * 0.5 - 0.055 * S);
    chassisPivot.add(rearLightbar, rainLight);

    // 3. Greenhouse, Articulated Doors, Mirrors & Full LHD Cabin
    const gh = buildVehicleGreenhouse('hypercar_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.34,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.16 * S,
        rearBotZ: -1.10 * S,
        rearTopZ: -0.78 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    mountSurfaceDecal('decal_roof_livery', gh.roofMesh, decalRoofLivery, [0.84 * S, 0.72 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S]
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matCarbon, interior: matInterior, glass: matGlass, accent: matCaliper });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_num_${side}`, door.outerPanel, decalSideRoundel, [0.34 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matCarbon, interior: matInterior, body: matBody, hardware: matTitanium });

    // 4. Mid-Engine V12 Bay (Visible through Rear Deck Glass), Roof Scoop & Shark Fin
    const v12DeckY = L.beltlineY - 0.02 * S;
    const v12CenterZ = -L.length * 0.33;
    const engineBayRecess = makeMesh('v12_engine_bay_well', makeRecessedPanel(0.92 * S, 0.08 * S, 0.84 * S, 0.04 * S, 0.055 * S, 0.01 * S, { upAxis: '+y' }), matCarbon);
    engineBayRecess.position.set(0, v12DeckY - 0.02 * S, v12CenterZ);
    const engineGlass = makeMesh('v12_engine_cover_glass', makeRoundedBox(0.84 * S, 0.022 * S, 0.76 * S, 0.008 * S, 1, 2.4), matGlass, false);
    engineGlass.position.set(0, v12DeckY + 0.028 * S, v12CenterZ);
    const strutBrace = makeMesh('v12_engine_strut_brace', makeRoundedBox(0.74 * S, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.4), matTitanium);
    strutBrace.position.set(0, v12DeckY + 0.006 * S, v12CenterZ);
    chassisPivot.add(engineBayRecess, engineGlass, strutBrace);

    for (const sgn of [-1, 1]) {
        const plenum = makeMesh(`v12_intake_plenum_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.065 * S, 0.62 * S, 0.016 * S, 2, 2.4), matPlenum);
        plenum.position.set(sgn * 0.21 * S, v12DeckY - 0.018 * S, v12CenterZ);
        chassisPivot.add(plenum);
    }

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rear_deck_louver_${i + 1}`, makeRoundedBox(0.76 * S, 0.02 * S, 0.065 * S, 0.006 * S, 1, 2.4), matCarbon);
        louver.position.set(0, v12DeckY + 0.046 * S, v12CenterZ + (0.24 - i * 0.24) * S);
        louver.rotation.x = -0.22;
        chassisPivot.add(louver);
    }

    // Asymmetric left-side quick-fill racing fuel cap on rear quarter deck
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const fuelCap = makeMesh('racing_fuel_cap_l', fuelCapGeo, matTitanium);
    fuelCap.position.set(0.68 * S, L.beltlineY - 0.02 * S, -0.78 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    // Centered dorsal shark-fin antenna (clear of roof scoop)
    const sharkFin = makeMesh('roof_shark_fin', makeRoundedBox(0.032 * S, 0.13 * S, 0.34 * S, 0.01 * S, 1, 2.4), matCarbon);
    sharkFin.position.set(0, L.roofY + 0.052 * S, gh.rearTopZ + 0.12 * S);
    sharkFin.rotation.x = -0.18;
    chassisPivot.add(sharkFin);

    if (hasActiveAeroWing) {
        const roofScoop = makeMesh('roof_air_intake_scoop', makeRecessedPanel(0.32 * S, 0.13 * S, 0.42 * S, 0.022 * S, 0.055 * S, 0.01 * S), matCarbon);
        roofScoop.position.set(0, L.roofY + 0.06 * S, -0.16 * S);
        chassisPivot.add(roofScoop);
    }

    // 5. Rear Multi-Fin Diffuser & Quad Titanium Exhausts
    const diffuser = markNamedPart(makeMesh('rear_carbon_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.18 * S, 0.24 * S, 0.016 * S, 2, 2.5)), matCarbon));
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);

    for (const [idx, xOff] of [-0.66, -0.26, 0.26, 0.66].entries()) {
        const fin = makeMesh(`diffuser_strake_${idx + 1}`, makeRoundedBox(0.028 * S, 0.15 * S, 0.26 * S, 0.006 * S, 1, 2.4), matCarbon);
        fin.position.set(xOff * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.02 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.17 * S],
        [0.036 * S, 0.17 * S], [0.032 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [-0.22, -0.10, 0.10, 0.22].entries()) {
        const pipe = makeMesh(`exhaust_tip_${idx + 1}`, exhaustGeo, matTitanium);
        pipe.position.set(xOff * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.07 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // 6. Active Aero Swan-Neck Rear Wing (Articulated Airbrake Pivot)
    if (hasActiveAeroWing) {
        const wingPivot = markNamedPart(mountPivotAtLocal('aero_wing_pivot', chassisPivot, [0, L.wingY, L.wingZ], {
            role: 'active_aero_wing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, 'aero_wing_offset', { rot: [openAmount * 0.34, 0, 0] });

        const halfSpan = L.wingSpan * 0.5;
        const wingGeo = makeLoftSurface(
            [[-halfSpan, 0, 0], [0, 0.025 * S, 0.03 * S], [halfSpan, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.34 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.058 * S, chord: 0.38 * S },
                { t: 1, profile: 'airfoil', thickness: 0.052 * S, chord: 0.34 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('active_aero_wing_blade', wingGeo, matCarbon));
        wingOffset.add(wingBlade);
        wingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylonX = sgn * 0.44 * S;
            makeStrutBetween(
                `wing_pylon_${tag}`,
                [pylonX, L.beltlineY - 0.08 * S, L.wingZ + 0.14 * S],
                [pylonX, L.wingY - 0.01 * S, L.wingZ + 0.02 * S],
                [0.032 * S, 0.026 * S],
                matCarbon,
                { embed: 0.025 * S, parent: chassisPivot }
            );
            const endplate = makeMesh(`wing_endplate_${tag}`, makeRoundedBox(0.026 * S, 0.24 * S, 0.42 * S, 0.008 * S, 1, 2.4), matBody);
            endplate.position.set(sgn * (halfSpan + 0.006 * S), -0.02 * S, 0.02 * S);
            wingOffset.add(endplate);
        }
    }

    // 7. Fender Flares, Suspension Axles & 5-Spoke Hypercar Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matCarbon, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 8. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.34 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', chassisPivot, [-0.16 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.16 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [0.16 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.16 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, { name: 'col_hypercar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
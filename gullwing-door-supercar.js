// Asset: gullwing_door_supercar | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wide-body mid-engine supercar with roof-hinged gullwing doors + gas struts
// Hierarchy: anim_root -> chassis_pivot -> (door_l/r_pivot, steer_fl/fr_pivot -> wheel_fl/fr_pivot, wheel_rl/rr_pivot)

export const meta = {
    id: 'gullwing_door_supercar',
    name: 'Gullwing Door Supercar',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'supercar', 'gullwing', 'racing', 'gt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosso_corsa', options: ['rosso_corsa', 'silver_arrow', 'stealth_carbon', 'volt_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.16, min: 3.84, max: 4.48, step: 0.16 },
        hasAeroWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rosso Corsa GT', values: { colorway: 'rosso_corsa', accentColor: '', chassisLength: 4.16, hasAeroWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Touring', values: { colorway: 'silver_arrow', accentColor: '', chassisLength: 3.84, hasAeroWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Gullwing Showcase', values: { colorway: 'rosso_corsa', accentColor: '#FFBE0B', chassisLength: 4.48, hasAeroWing: true, openAmount: 0.9, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Stealth Night Run', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', chassisLength: 4.16, hasAeroWing: true, openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Volt Track Open', values: { colorway: 'volt_yellow', accentColor: '#FF3B6B', chassisLength: 4.00, hasAeroWing: false, openAmount: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gt_pit_lane_gantry', 'racing_apex_curb_track', 'cyber_pit_crew_mechanic', 'carbon_racing_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildVehicleSideMirror, buildVehicleWheel,
        buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosso_corsa', 'silver_arrow', 'stealth_carbon', 'volt_yellow'], 'rosso_corsa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.48, 4.16);
    const hasAeroWing = options.hasAeroWing !== undefined ? Boolean(options.hasAeroWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAeroWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosso_corsa: { body: '#C92A38', trim: '#1F232B', rim: '#D6DFE8', caliper: '#FFBE0B', stripe: '#FFF6E5', light: '#E8F7FF', engine: '#D9383A' },
        silver_arrow: { body: '#CFD8E2', trim: '#232832', rim: '#B8C4D0', caliper: '#E63946', stripe: '#1F232B', light: '#00E5FF', engine: '#C93B4B' },
        stealth_carbon: { body: '#2B303A', trim: '#171A20', rim: '#D4A24C', caliper: '#00E5FF', stripe: '#00E5FF', light: '#00E5FF', engine: '#D4A24C' },
        volt_yellow: { body: '#E8B923', trim: '#1E222A', rim: '#3A414A', caliper: '#FF3B6B', stripe: '#1E222A', light: '#FFF3C4', engine: '#E63946' }
    };
    const pal = PALETTES[colorway] || PALETTES.rosso_corsa;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.17 * S,
        beltlineY: 0.84 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.30 * S,
        frontTopZ: 0.16 * S,
        rearBotZ: -1.24 * S,
        rearTopZ: -0.74 * S,
        hasAeroWing
    });

    const smooth = roleProfile?.smoothness || 2.55;
    const matBody = makeMat('mat_sc_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.18,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
    });
    const matCarbon = makeMat('mat_sc_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_sc_interior', 'cloth_accent', {
        color: '#252932', roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_sc_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_sc_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_sc_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_sc_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_sc_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEngine = makeMat('mat_sc_engine', 'metal_hardware', {
        color: pal.engine, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.78
    });
    const matTow = makeMat('mat_sc_tow', 'primary_surface', {
        color: '#E63946', roughness: 0.28, metalness: 0.36
    });
    const matGlass = makeMat('mat_sc_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_sc_light', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_sc_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matLiveryHood = makeCanvasDecal('mat_sc_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.26, 0, w * 0.11, h);
        ctx.fillRect(w * 0.40, 0, w * 0.035, h);
        ctx.save();
        ctx.translate(w * 0.50, h * 0.78);
        ctx.beginPath();
        ctx.moveTo(0, -34);
        ctx.lineTo(28, -14);
        ctx.lineTo(22, 26);
        ctx.lineTo(0, 38);
        ctx.lineTo(-22, 26);
        ctx.lineTo(-28, -14);
        ctx.closePath();
        ctx.fillStyle = '#1C2026';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', 0, 2, 42);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.12, transparent: true });

    const matDoorNumber = makeCanvasDecal('mat_sc_door_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1E222A';
        ctx.stroke();
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('88', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.06, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosso_corsa;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sc_body) matByName.mat_sc_body.color.set(p.body);
        if (matByName.mat_sc_carbon) matByName.mat_sc_carbon.color.set(p.trim);
        if (matByName.mat_sc_rim) matByName.mat_sc_rim.color.set(p.rim);
        if (matByName.mat_sc_caliper) matByName.mat_sc_caliper.color.set(p.caliper);
        if (matByName.mat_sc_engine) matByName.mat_sc_engine.color.set(p.engine);
        if (matByName.mat_sc_light) {
            matByName.mat_sc_light.color.set(lx);
            setDayEmissive(matByName.mat_sc_light, lx, 0.35);
            setNightEmissive(matByName.mat_sc_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S, trunkSlopeDrop: 0.04 * S,
        hoodLength: 1.18 * S, trunkLength: 1.04 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('supercar_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front aerodynamic splitter, side canards, recessed twin-duct grille & asymmetric tow hook
    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.055 * S, 0.30 * S, 0.012 * S, 2, smooth)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.018 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_aero_grille', makeRecessedPanel(L.width * 0.64, 0.20 * S, 0.09 * S, 0.022 * S, 0.05 * S, 0.008 * S), matCarbon);
    grille.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(splitter, grille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.05 * S, 0.09 * S, 0.24 * S, 0.008 * S, 1, 2.5), matCarbon);
        canard.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.groundClearance + 0.075 * S, L.length * 0.5 - 0.06 * S);
        const hoodVent = makeMesh(`hood_vent_${tag}`, makeRecessedPanel(0.30 * S, 0.04 * S, 0.34 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
        hoodVent.position.set(sgn * 0.36 * S, L.beltlineY - 0.085 * S, L.frontAxleZ - 0.06 * S);
        hoodVent.rotation.x = 0.14;
        const sideScoop = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.30 * S, 0.44 * S, 0.024 * S, 0.055 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.28 * S);
        const sideSkirt = makeMesh(`side_skirt_${tag}`, makeRoundedBox(0.10 * S, 0.06 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.15, 0.012 * S, 1, 2.5), matCarbon);
        sideSkirt.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.03 * S, 0);
        chassisPivot.add(canard, hoodVent, sideScoop, sideSkirt);
    }

    // Asymmetric front-right anodized tow hook (-X) and rear-left flush fuel filler cap (+X)
    const towRingGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 6, 14);
    const towRing = makeMesh('front_tow_hook', towRingGeo, matTow);
    towRing.rotation.x = Math.PI * 0.5;
    towRing.position.set(-0.52 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.045 * S);
    towRingGeo.dispose();
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matChrome);
    fuelCap.rotation.z = -Math.PI * 0.42;
    fuelCap.position.set(L.width * 0.475, L.beltlineY - 0.06 * S, L.rearAxleZ + 0.24 * S);
    fuelCapGeo.dispose();
    chassisPivot.add(towRing, fuelCap);

    // Greenhouse (openable front doors leave side bays clear for gullwing doors)
    const gh = buildVehicleGreenhouse('supercar_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.455, roofHalfW: L.width * 0.355,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        roofThick: 0.055 * S, pillarRadius: 0.038 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    // Roof scoop & centered rear shark-fin antenna
    const roofScoop = makeMesh('roof_intake_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, 0.42 * S, 0.018 * S, 2, smooth)), matCarbon);
    roofScoop.position.set(0, L.roofY + 0.042 * S, -0.34 * S);
    const finPts = [[-0.08 * S, 0], [0.10 * S, 0], [-0.05 * S, 0.095 * S], [-0.09 * S, 0.085 * S]];
    const sharkFin = makeMesh('roof_shark_fin', makeBeveledExtrude(finPts, 0.024 * S, 0.004 * S, { axis: 'x' }), matCarbon);
    sharkFin.position.set(0, L.roofY + 0.02 * S, L.rearTopZ + 0.10 * S);
    chassisPivot.add(roofScoop, sharkFin);

    // Mid-engine rear showcase bay (visible twin-turbo V10 manifolds under tinted rear glass)
    const engineBay = makeMesh('rear_engine_bay', makeRecessedPanel(L.width * 0.56, 0.16 * S, 0.72 * S, 0.04 * S, 0.11 * S, 0.01 * S, { upAxis: '+y' }), matCarbon);
    engineBay.position.set(0, L.beltlineY - 0.02 * S, L.rearAxleZ - 0.06 * S);
    const engineBlock = makeMesh('v10_engine_block', makeRoundedBox(0.46 * S, 0.10 * S, 0.52 * S, 0.014 * S, 1, 2.5), matChrome);
    engineBlock.position.set(0, L.beltlineY - 0.04 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(engineBay, engineBlock);
    for (const sgn of [-1, 1]) {
        const valveCover = makeMesh(`valve_cover_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.48 * S, 0.012 * S, 1, 2.5), matEngine);
        valveCover.position.set(sgn * 0.17 * S, L.beltlineY + 0.02 * S, L.rearAxleZ - 0.06 * S);
        valveCover.rotation.z = sgn * -0.22;
        chassisPivot.add(valveCover);
    }

    // Rear diffuser, vertical aero strakes, quad titanium exhausts & F1 rain light
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.18 * S, 0.22 * S, 0.016 * S, 2, smooth)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.03 * S);
    chassisPivot.add(diffuser);
    for (const [idx, xFrac] of [-0.34, -0.14, 0.14, 0.34].entries()) {
        const strake = makeMesh(`diffuser_strake_${idx + 1}`, makeRoundedBox(0.026 * S, 0.15 * S, 0.24 * S, 0.005 * S, 1, 2.4), matCarbon);
        strake.position.set(xFrac * L.width, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.01 * S);
        chassisPivot.add(strake);
    }
    const rainLight = makeMesh('rear_rain_light', makeRoundedBox(0.09 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTailLight, false);
    rainLight.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.07 * S);
    chassisPivot.add(rainLight);

    const pipeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.17 * S], [0.032 * S, 0.17 * S], [0, 0.14 * S]], 10);
    pipeGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [-0.15, -0.055, 0.055, 0.15].entries()) {
        const pipe = makeMesh(`exhaust_tip_${idx + 1}`, pipeGeo, matChrome);
        pipe.position.set(xOff * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(pipe);
    }
    pipeGeo.dispose();

    // Structure Knob: GT Swan-Neck Rear Wing + Engine Louvers OR Touring Ducktail Lip
    if (L.hasAeroWing) {
        const wingY = L.beltlineY + 0.44 * S;
        const wingZ = -L.length * 0.5 + 0.14 * S;
        const wingGeo = makeLoftSurface(
            [[-L.width * 0.48, 0, 0], [0, 0.015 * S, 0.02 * S], [L.width * 0.48, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.26 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.048 * S, chord: 0.30 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.26 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('gt_rear_wing_blade', wingGeo, matCarbon));
        wingBlade.position.set(0, wingY, wingZ);
        wingBlade.rotation.x = 0.08;
        chassisPivot.add(wingBlade);
        wingGeo.dispose();

        const endplatePts = [[-0.17 * S, -0.11 * S], [0.17 * S, -0.07 * S], [0.15 * S, 0.10 * S], [-0.14 * S, 0.12 * S]];
        const endplateGeo = makeBeveledExtrude(endplatePts, 0.024 * S, 0.005 * S, { axis: 'x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`wing_pylon_${tag}`, [sgn * 0.38 * S, L.beltlineY - 0.06 * S, wingZ + 0.08 * S], [sgn * 0.36 * S, wingY + 0.01 * S, wingZ + 0.01 * S], [0.024 * S, 0.020 * S], matCarbon, { parent: chassisPivot, embed: 0.02 * S });
            const endplate = makeMesh(`wing_endplate_${tag}`, endplateGeo, matBody);
            endplate.position.set(sgn * (L.width * 0.48 + 0.005 * S), wingY, wingZ);
            chassisPivot.add(endplate);
        }
        endplateGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const louver = makeMesh(`engine_louver_${i + 1}`, makeRoundedBox(0.68 * S, 0.022 * S, 0.085 * S, 0.005 * S, 1, 2.4), matCarbon);
            louver.position.set(0, L.beltlineY + 0.06 * S, L.rearAxleZ + 0.16 * S - i * 0.17 * S);
            louver.rotation.x = 0.16;
            chassisPivot.add(louver);
        }
    } else {
        const ducktail = markNamedPart(makeMesh('touring_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.075 * S, 0.16 * S, 0.016 * S, 2, smooth)), matBody));
        ducktail.position.set(0, L.beltlineY + 0.03 * S, -L.length * 0.5 + 0.12 * S);
        ducktail.rotation.x = -0.18;
        chassisPivot.add(ducktail);
    }

    // Roof-Hinged Articulated Gullwing Doors (Z-axis upward swing + recessed jambs + telescoping gas struts)
    const maxGullwingDeg = 68;
    const openRad = (openAmount * maxGullwingDeg * Math.PI) / 180;
    const doorLen = L.doorFrontZ - L.doorRearZ;
    const doorMidZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
    const hingeX = gh.roofHalfW - 0.045 * S;
    const hingeY = L.roofY - 0.025 * S;
    const doorH = L.beltlineY - L.doorBotY;
    const topFrontZ = L.frontTopZ - doorMidZ;
    const topRearZ = (gh.bTopZ !== undefined ? gh.bTopZ : L.doorRearZ - 0.04 * S) - doorMidZ;
    const botFrontZ = L.doorFrontZ - doorMidZ;
    const botRearZ = L.doorRearZ - doorMidZ;
    const outerDoorX = L.width * 0.5 - 0.038 * S - hingeX;
    const topSashX = gh.roofHalfW - hingeX;
    const sashDy = L.beltlineY - hingeY;
    const sashDx = outerDoorX - topSashX;
    const sashSlantH = Math.hypot(sashDx, sashDy);
    const sashTumbleRad = Math.atan2(Math.abs(sashDx), Math.abs(sashDy));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Recessed door aperture jamb & carbon step sill (satisfies BLIND_SEALED_DOOR)
        const jambSill = makeMesh(`door_jamb_sill_${side}`, makeRoundedBox(0.18 * S, 0.08 * S, doorLen + 0.04 * S, 0.014 * S, 1, 2.5), matCarbon);
        jambSill.position.set(sgn * (L.width * 0.5 - 0.13 * S), L.doorBotY - 0.02 * S, doorMidZ);
        const jambFront = makeMesh(`door_jamb_front_${side}`, makeRoundedBox(0.16 * S, doorH + 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.4), matCarbon);
        jambFront.position.set(sgn * (L.width * 0.5 - 0.12 * S), L.doorBotY + doorH * 0.5, L.doorFrontZ - 0.02 * S);
        const jambRear = makeMesh(`door_jamb_rear_${side}`, makeRoundedBox(0.16 * S, doorH + 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.4), matCarbon);
        jambRear.position.set(sgn * (L.width * 0.5 - 0.12 * S), L.doorBotY + doorH * 0.5, L.doorRearZ + 0.02 * S);
        chassisPivot.add(jambSill, jambFront, jambRear);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * hingeX, hingeY, doorMidZ], {
            role: 'door_gullwing', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: side === 'l' ? [0, maxGullwingDeg] : [-maxGullwingDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, sgn * openRad] });

        // Roof-edge hinge knuckles & upper gullwing spine
        const pTR = [sgn * topSashX, 0, topRearZ];
        const pTF = [sgn * topSashX, 0, topFrontZ];
        const pBF = [sgn * outerDoorX, sashDy, botFrontZ];
        const pBR = [sgn * outerDoorX, sashDy, botRearZ];

        const hingeSpine = makeMesh(`gullwing_hinge_spine_${side}`, makeRoundedBox(0.065 * S, 0.042 * S, Math.abs(topFrontZ - topRearZ) + 0.08 * S, 0.01 * S, 1, 2.4), matBody);
        hingeSpine.position.set(sgn * (topSashX * 0.5), 0.005 * S, (topFrontZ + topRearZ) * 0.5);
        doorHost.add(hingeSpine);

        makeStrutBetween(`door_sash_top_${side}`, pTR, pTF, 0.024 * S, matCarbon, { parent: doorHost, embed: 0.015 * S });
        makeStrutBetween(`door_sash_front_${side}`, pTF, pBF, 0.022 * S, matCarbon, { parent: doorHost, embed: 0.015 * S });
        makeStrutBetween(`door_sash_rear_${side}`, pTR, pBR, 0.024 * S, matCarbon, { parent: doorHost, embed: 0.015 * S });
        makeStrutBetween(`door_sash_belt_${side}`, pBR, pBF, 0.024 * S, matCarbon, { parent: doorHost, embed: 0.015 * S });

        // Sloped gullwing side window glass
        const glassPts = [
            [botRearZ + 0.03 * S, -sashSlantH * 0.47],
            [botFrontZ - 0.04 * S, -sashSlantH * 0.47],
            [topFrontZ - 0.03 * S, sashSlantH * 0.47],
            [topRearZ + 0.03 * S, sashSlantH * 0.47]
        ];
        const sideGlassGeo = makeBeveledExtrude(glassPts, 0.018 * S, 0.003 * S, { axis: 'x' });
        const sideGlass = makeMesh(`door_glass_${side}`, sideGlassGeo, matGlass, false);
        sideGlass.position.set(sgn * (topSashX + outerDoorX) * 0.5, sashDy * 0.5, 0);
        sideGlass.rotation.z = sgn * sashTumbleRad;
        doorHost.add(sideGlass);
        sideGlassGeo.dispose();

        // Sculpted lower gullwing door body panel + carbon aero blade + interior trim card + handle
        const panelY = sashDy - doorH * 0.5;
        const outerPanel = markNamedPart(makeMesh(`door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, doorH, doorLen, 0.016 * S, 2, smooth)), matBody));
        outerPanel.position.set(sgn * outerDoorX, panelY, 0);
        const aeroBlade = makeMesh(`door_aero_blade_${side}`, makeRoundedBox(0.035 * S, 0.11 * S, doorLen * 0.88, 0.008 * S, 1, 2.5), matCarbon);
        aeroBlade.position.set(sgn * (outerDoorX + 0.032 * S), panelY - doorH * 0.24, -0.02 * S);
        const innerCard = makeMesh(`door_inner_card_${side}`, makeRoundedBox(0.042 * S, doorH * 0.84, doorLen * 0.86, 0.012 * S, 1, 2.4), matInterior);
        innerCard.position.set(sgn * (outerDoorX - 0.046 * S), panelY, 0);
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.022 * S, 0.034 * S, 0.14 * S, 0.006 * S, 1, 2.5), matChrome);
        doorHandle.position.set(sgn * (outerDoorX + 0.036 * S), panelY + doorH * 0.28, -0.22 * S);
        doorHost.add(outerPanel, aeroBlade, innerCard, doorHandle);

        mountSurfaceDecal(`door_num_decal_${side}`, outerPanel, matDoorNumber, [0.34 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.03 * S], conformToSurface: 'auto', parent: doorHost
        });

        // Aerodynamic side mirror mounted on the gullwing door front corner
        buildVehicleSideMirror(side, {
            doorHost,
            mirrorMountPos: [sgn * (outerDoorX + 0.02 * S), sashDy + 0.04 * S, botFrontZ - 0.14 * S]
        }, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });

        // Coupled hydraulic gullwing gas strut (chassisPivot <-> doorHost)
        const strutBaseLocal = [sgn * (gh.cabinHalfW - 0.06 * S), L.beltlineY + 0.12 * S, L.doorRearZ + 0.08 * S];
        const strutDoorLocal = [sgn * (topSashX + 0.10 * S), -0.24 * S, topRearZ + 0.06 * S];
        buildTelescopingPiston(
            `gullwing_strut_${side}`, chassisPivot, strutBaseLocal,
            doorHost, strutDoorLocal, [0.014 * S, 0.009 * S],
            { cylinder: matCarbon, rod: matChrome }, { maxStrokeRatio: 2.5 }
        );
    }

    // Full LHD 2-seat supercar cabin interior
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matInterior, body: matBody, hardware: matChrome });

    // Front hood racing stripe & GT crest decal
    mountSurfaceDecal('hood_livery_decal', lowerChassis, matLiveryHood, [0.96 * S, 0.96 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.005 * S,
        offsetUV: [0, -L.frontAxleZ * 0.92], conformToSurface: 'auto', parent: chassisPivot
    });

    // Sharp LED headlights, DRL blades, and full-width rear taillight signature
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.12 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.007 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.03 * S);
        hlBezel.rotation.y = sgn * 0.16;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.32 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.002 * S);
        hlLens.rotation.y = sgn * 0.16;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.35 * S, 0.058 * S, 0.022 * S, 0.007 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    const tailBar = makeMesh('rear_taillight_bar', makeRoundedBox(L.width * 0.84, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    tailBar.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.014 * S);
    chassisPivot.add(tailBar);

    // Wide-body fender flares, axle bridges & 5-spoke wheels with brake calipers
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matCarbon, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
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

    // Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_l', chassisPivot, [0.10 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_r', chassisPivot, [-0.10 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, { name: 'col_supercar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
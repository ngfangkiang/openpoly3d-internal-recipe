// Asset: wedge_supercar | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Wedge GT Supercar

export const meta = {
    id: 'wedge_supercar',
    name: 'Wedge Supercar',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'deployable_aero'],
    sceneTags: ['vehicle', 'supercar', 'wedge', 'racing', 'gt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'solar_amber', 'carbon_stealth', 'arctic_gt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.16, min: 3.84, max: 4.44, step: 0.12 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson GT', values: { colorway: 'apex_crimson', accentColor: '', chassisLength: 4.16, hasRearWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Street Wedge', values: { colorway: 'arctic_gt', accentColor: '', chassisLength: 3.84, hasRearWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Solar Endurance Open', values: { colorway: 'solar_amber', accentColor: '', chassisLength: 4.44, hasRearWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Carbon Night Sprint', values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', chassisLength: 4.28, hasRearWing: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wingless Coupe Open', values: { colorway: 'apex_crimson', accentColor: '#FF9E2C', chassisLength: 4.00, hasRearWing: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['formula_pit_gantry', 'racing_chicane_track', 'gt_pit_crew_mech', 'vinyl_race_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'solar_amber', 'carbon_stealth', 'arctic_gt'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.44, 4.16);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearWing, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { body: '#C93B4B', trim: '#1F232B', rim: '#D4A24C', caliper: '#FFBE0B', stripe: '#FFF6E5', light: '#00E5FF' },
        solar_amber: { body: '#E8871E', trim: '#1D2028', rim: '#3A414A', caliper: '#E63946', stripe: '#1F232B', light: '#FFF6E5' },
        carbon_stealth: { body: '#2C323D', trim: '#171A21', rim: '#8C96A4', caliper: '#00E5FF', stripe: '#00E5FF', light: '#00E5FF' },
        arctic_gt: { body: '#EEF5FB', trim: '#232833', rim: '#C2CDD8', caliper: '#C93B4B', stripe: '#2F6FD6', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 2.02 * S,
        halfW: 1.01 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.30 * S,
        doorBotY: 0.31 * S,
        wingHalfW: 0.96 * S
    });

    const matBody = makeMat('mat_wedge_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.16,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matTrim = makeMat('mat_wedge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_wedge_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wedge_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_wedge_rotor', 'metal_hardware', {
        color: '#717985', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_wedge_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_wedge_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTowHook = makeMat('mat_wedge_towhook', 'cloth_accent', {
        color: '#E63946', roughness: 0.36, metalness: 0.28
    });
    const matGlass = makeMat('mat_wedge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_wedge_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_wedge_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAmber = makeMat('mat_wedge_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matHoodLivery = makeCanvasDecal('mat_wedge_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.04, w * 0.16, h * 0.92);
        ctx.fillRect(w * 0.28, h * 0.04, w * 0.05, h * 0.92);
        ctx.fillStyle = '#191D24';
        ctx.beginPath();
        ctx.roundRect(w * 0.42, h * 0.20, w * 0.48, h * 0.60, 24);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 176px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.66, h * 0.52, w * 0.40);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.08 });

    const matPlateDecal = makeCanvasDecal('mat_wedge_plate', (ctx, w, h) => {
        ctx.fillStyle = '#171B22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '800 108px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-07', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wedge_body) matByName.mat_wedge_body.color.set(p.body);
        if (matByName.mat_wedge_trim) matByName.mat_wedge_trim.color.set(p.trim);
        if (matByName.mat_wedge_rim) matByName.mat_wedge_rim.color.set(p.rim);
        if (matByName.mat_wedge_caliper) matByName.mat_wedge_caliper.color.set(p.caliper);
        if (matByName.mat_wedge_headlight) {
            matByName.mat_wedge_headlight.color.set(lx);
            setDayEmissive(matByName.mat_wedge_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_wedge_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.25 * S, trunkSlopeDrop: 0.03 * S,
        hoodLength: L.length * 0.32, trunkLength: L.length * 0.24,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('wedge_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.6)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.018 * S, L.halfL - 0.04 * S);
    const noseIntake = makeMesh('front_wedge_intake', makeRecessedPanel(L.width * 0.64, 0.19 * S, 0.08 * S, 0.022 * S, 0.045 * S, 0.008 * S), matTrim);
    noseIntake.position.set(0, L.groundClearance + 0.16 * S, L.halfL - 0.008 * S);
    const hoodDuct = makeMesh('hood_naca_duct', makeRecessedPanel(0.54 * S, 0.045 * S, 0.36 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodDuct.position.set(0, L.beltlineY - 0.12 * S, L.doorFrontZ + 0.42 * S);
    hoodDuct.rotation.x = 0.16;
    const towHook = makeMesh('front_tow_hook_l', makeRoundedBox(0.085 * S, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.4), matTowHook);
    towHook.position.set(0.46 * S, L.groundClearance + 0.032 * S, L.halfL + 0.12 * S);
    chassisPivot.add(splitter, noseIntake, hoodDuct, towHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.11 * S, 0.024 * S, 0.24 * S, 0.006 * S, 1, 2.4), matTrim);
        canard.position.set(sgn * (L.halfW + 0.025 * S), L.groundClearance + 0.12 * S, L.halfL - 0.20 * S);
        canard.rotation.set(0.12, sgn * 0.18, sgn * -0.14);

        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.014 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.halfW - 0.015 * S), L.groundClearance + 0.045 * S, 0);

        const sideIntake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.09 * S, 0.32 * S, 0.54 * S, 0.024 * S, 0.055 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideIntake.position.set(sgn * (L.halfW - 0.012 * S), L.beltlineY - 0.24 * S, L.doorRearZ - 0.34 * S);
        const intakeBlade = makeMesh(`side_intake_vane_${tag}`, makeRoundedBox(0.055 * S, 0.024 * S, 0.44 * S, 0.005 * S, 1, 2.4), matBody);
        intakeBlade.position.set(sgn * (L.halfW + 0.005 * S), L.beltlineY - 0.24 * S, L.doorRearZ - 0.34 * S);

        const hlY = L.beltlineY - 0.30 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.12 * S, 0.075 * S, 0.020 * S, 0.036 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.halfL - 0.02 * S);
        hlBezel.rotation.y = sgn * 0.12;
        const hlDrl = makeMesh(`headlight_drl_${tag}`, makeRoundedBox(0.32 * S, 0.052 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlDrl.position.set(sgn * 0.64 * S, hlY + 0.012 * S, L.halfL + 0.008 * S);
        hlDrl.rotation.y = sgn * 0.12;
        const hlTurn = makeMesh(`headlight_turn_${tag}`, makeRoundedBox(0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.4), matAmber, false);
        hlTurn.position.set(sgn * 0.72 * S, hlY - 0.032 * S, L.halfL + 0.004 * S);
        hlTurn.rotation.y = sgn * 0.12;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.14 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.36 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.14 * S, -L.halfL - 0.014 * S);

        chassisPivot.add(canard, skirt, sideIntake, intakeBlade, hlBezel, hlDrl, hlTurn, tlBezel, tlLens);
    }

    const rearLightBar = makeMesh('rear_light_bar', makeRoundedBox(0.92 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    rearLightBar.position.set(0, L.beltlineY - 0.14 * S, -L.halfL - 0.012 * S);
    const rearGrille = makeMesh('rear_exhaust_grille', makeRecessedPanel(L.width * 0.78, 0.24 * S, 0.07 * S, 0.022 * S, 0.040 * S, 0.008 * S), matTrim);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.groundClearance + 0.30 * S, -L.halfL + 0.012 * S);
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.halfL + 0.02 * S);
    const platePlinth = makeMesh('rear_plate_plinth', makeRoundedBox(0.46 * S, 0.16 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
    platePlinth.position.set(0, L.groundClearance + 0.30 * S, -L.halfL - 0.015 * S);
    chassisPivot.add(rearLightBar, rearGrille, diffuser, platePlinth);

    for (const fx of [-0.62, -0.31, 0.0, 0.31, 0.62]) {
        const fin = makeMesh(`diffuser_fin_${Math.round((fx + 1) * 10)}`, makeRoundedBox(0.026 * S, 0.15 * S, 0.24 * S, 0.005 * S, 1, 2.4), matTrim);
        fin.position.set(fx * S, L.groundClearance + 0.07 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.15 * S],
        [0.040 * S, 0.165 * S], [0.034 * S, 0.15 * S], [0.034 * S, 0.03 * S], [0, 0.03 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, ex] of [-0.52, -0.39, 0.39, 0.52].entries()) {
        const pipe = makeMesh(`exhaust_tip_${idx + 1}`, exhaustGeo, matChrome);
        pipe.position.set(ex * S, L.groundClearance + 0.12 * S, -L.halfL + 0.02 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('wedge_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.14 * S,
        rearBotZ: -1.30 * S, rearTopZ: -0.76 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const roofScoop = makeMesh('roof_intake_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.48 * S, 0.022 * S, 2, 2.4, 0.82)), matTrim);
    roofScoop.position.set(0, L.roofY + 0.048 * S, -0.52 * S);
    const engineDeck = makeMesh('engine_bay_deck', makeRecessedPanel(0.92 * S, 0.05 * S, 0.72 * S, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    engineDeck.position.set(0, L.beltlineY - 0.012 * S, -L.halfL + 0.46 * S);
    chassisPivot.add(roofScoop, engineDeck);

    for (const sgn of [-1, 1]) {
        const valveCover = makeMesh(`v12_bank_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.055 * S, 0.54 * S, 0.012 * S, 1, 2.4), matChrome);
        valveCover.position.set(sgn * 0.20 * S, L.beltlineY - 0.004 * S, -L.halfL + 0.46 * S);
        chassisPivot.add(valveCover);
    }
    for (let i = 0; i < 4; i++) {
        const louvre = makeMesh(`engine_louvre_${i + 1}`, makeRoundedBox(0.84 * S, 0.022 * S, 0.095 * S, 0.005 * S, 1, 2.4), matTrim);
        louvre.position.set(0, L.beltlineY + 0.032 * S, -L.halfL + 0.24 * S + i * 0.15 * S);
        louvre.rotation.x = -0.18;
        chassisPivot.add(louvre);
    }

    const telemetryMast = makeStrutBetween('telemetry_antenna_r', [-0.62 * S, L.beltlineY - 0.02 * S, -L.halfL + 0.28 * S], [-0.65 * S, L.beltlineY + 0.34 * S, -L.halfL + 0.22 * S], [0.014 * S, 0.006 * S], matTrim, { parent: chassisPivot });
    chassisPivot.add(telemetryMast);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    if (hasRearWing) {
        const wingPivot = markNamedPart(mountPivotAtLocal('rear_wing_pivot', chassisPivot, [0, L.beltlineY + 0.36 * S, -L.halfL + 0.16 * S], {
            role: 'active_aero_wing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 5] }
        }));
        const wingHost = makeOffsetGroup(wingPivot, 'rear_wing_offset', { rot: [-openAmount * 0.22, 0, 0] });

        const pylonPts = [[-0.10 * S, -0.04 * S], [0.14 * S, -0.04 * S], [0.06 * S, 0.38 * S], [-0.08 * S, 0.38 * S]];
        const pylonGeo = makeBeveledExtrude(pylonPts, 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const pylon = makeMesh(`wing_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matTrim);
            pylon.position.set(sgn * 0.42 * S, L.beltlineY - 0.02 * S, -L.halfL + 0.18 * S);
            chassisPivot.add(pylon);
        }
        pylonGeo.dispose();

        const foilGeo = makeLoftSurface(
            [[-L.wingHalfW, 0, 0], [0, 0.018 * S, -0.02 * S], [L.wingHalfW, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.050 * S, chord: 0.34 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        wingHost.add(makeMesh('rear_wing_mainplane', foilGeo, matTrim));
        foilGeo.dispose();

        const endplatePts = [[-0.20 * S, -0.10 * S], [0.22 * S, -0.06 * S], [0.16 * S, 0.14 * S], [-0.18 * S, 0.10 * S]];
        const endplateGeo = makeBeveledExtrude(endplatePts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const plate = makeMesh(`wing_endplate_${sgn > 0 ? 'l' : 'r'}`, endplateGeo, matBody);
            plate.position.set(sgn * L.wingHalfW, 0, 0);
            wingHost.add(plate);
        }
        endplateGeo.dispose();
    }

    mountSurfaceDecal('hood_racing_livery', chassisMesh, matHoodLivery, [0.84 * S, 0.68 * S], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0.16 * S, -(L.halfL - 0.56 * S)]
    });
    mountSurfaceDecal('rear_license_plate', platePlinth, matPlateDecal, [0.40 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [-0.45 * S, L.groundClearance + 0.12 * S, -L.halfL - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [0.45 * S, L.groundClearance + 0.12 * S, -L.halfL - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_wedge_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
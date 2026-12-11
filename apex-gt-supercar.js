// Asset: apex_gt_supercar | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Mid-engine wide-body GT supercar with articulated doors, active rear aero wing,
// visible V10 engine bay, full LHD cockpit interior, and 512px racing livery decals.

export const meta = {
    id: 'apex_gt_supercar',
    name: 'Apex GT Supercar',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.4,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'active_aero'],
    sceneTags: ['vehicle', 'supercar', 'racing', 'gt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'rosso_corsa',
            options: ['rosso_corsa', 'cyber_cobalt', 'stealth_carbon', 'solar_gold']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.8, max: 4.4, step: 0.15 },
        aeroKit: {
            type: 'select',
            group: 'structure',
            default: 'gt_wing',
            options: ['gt_wing', 'ducktail', 'track_full']
        },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rosso GT Hero',
            values: { colorway: 'rosso_corsa', accentColor: '', chassisLength: 4.12, aeroKit: 'gt_wing', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Street Ducktail',
            values: { colorway: 'cyber_cobalt', accentColor: '', chassisLength: 3.8, aeroKit: 'ducktail', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Track Edition Open',
            values: { colorway: 'solar_gold', accentColor: '', chassisLength: 4.4, aeroKit: 'track_full', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Carbon',
            values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', chassisLength: 4.12, aeroKit: 'track_full', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Coupe Open',
            values: { colorway: 'cyber_cobalt', accentColor: '#FF9E2C', chassisLength: 3.95, aeroKit: 'ducktail', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gt_pit_lane_gantry', 'racing_apex_curb_track', 'formula_pit_crew_chief', 'hydraulic_race_car_lift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosso_corsa', 'cyber_cobalt', 'stealth_carbon', 'solar_gold'], 'rosso_corsa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.8, 4.4, 4.12);
    const aeroKit = pick(options.aeroKit, ['gt_wing', 'ducktail', 'track_full'], 'gt_wing');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, aeroKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rosso_corsa: { body: '#C92A37', carbon: '#22262E', trim: '#1B1F26', rim: '#D4A24C', caliper: '#FFBE0B', engine: '#C92A37', light: '#FFF4D6', stripe: '#F4F6F9' },
        cyber_cobalt: { body: '#1F62D1', carbon: '#1F242D', trim: '#191D24', rim: '#C8D3DF', caliper: '#FF5A36', engine: '#2F6FD6', light: '#00E5FF', stripe: '#EEF5FB' },
        stealth_carbon: { body: '#2B303A', carbon: '#1A1E25', trim: '#14171D', rim: '#7E8896', caliper: '#00E5FF', engine: '#3B4250', light: '#00E5FF', stripe: '#00E5FF' },
        solar_gold: { body: '#E09B1F', carbon: '#21252D', trim: '#1A1E25', rim: '#2A2F38', caliper: '#E63946', engine: '#D4A24C', light: '#FFF6E5', stripe: '#21252D' }
    };
    const pal = PALETTES[colorway] || PALETTES.rosso_corsa;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.98 * S,
        halfW: 0.99 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.84 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.68 * S,
        doorRearZ: -0.24 * S,
        cabinHalfW: 0.88 * S,
        roofHalfW: 0.72 * S,
        frontTopZ: 0.20 * S,
        rearBotZ: -1.10 * S,
        rearTopZ: -0.76 * S,
        wingHalfW: 0.94 * S,
        wingY: 1.24 * S,
        wingZ: -chassisLength * 0.45 * S,
        hasWing: aeroKit === 'gt_wing' || aeroKit === 'track_full',
        hasTrackExtras: aeroKit === 'track_full'
    });

    const matBody = makeMat('mat_supercar_body', 'primary_surface', {
        color: pal.body,
        roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18,
        metalness: 0.20,
        hdrClearcoat: 0.92,
        hdrClearcoatRoughness: 0.08,
        weathering: roleProfile.weatheringPreset
    });
    const matCarbon = makeMat('mat_supercar_carbon', 'secondary_trim', {
        color: pal.carbon,
        roughness: 0.48,
        metalness: 0.12,
        microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_supercar_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.80,
        metalness: 0.05,
        microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_supercar_tire', 'secondary_trim', {
        color: '#1C2026',
        roughness: roleProfile.roughnessLadder.rubberTire || 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_supercar_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_supercar_rotor', 'metal_hardware', {
        color: '#707884',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_supercar_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.24,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_supercar_chrome', 'metal_hardware', {
        color: '#D6DFE8',
        roughness: roleProfile.roughnessLadder.chromePiston || 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matEngine = makeMat('mat_supercar_engine', 'metal_hardware', {
        color: pal.engine,
        roughness: 0.28,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matTowHook = makeMat('mat_supercar_towhook', 'metal_hardware', {
        color: '#E63946',
        roughness: 0.26,
        metalness: 0.46,
        hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_supercar_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: roleProfile.roughnessLadder.glassCanopy || 0.08,
        metalness: 0.16,
        transparent: true,
        opacity: 0.50,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_supercar_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_supercar_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.5,
        nightUseAccent: false
    });

    const matHoodCrest = makeCanvasDecal('mat_supercar_hood_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.36, 0, w * 0.10, h);
        ctx.fillRect(w * 0.54, 0, w * 0.10, h);
        ctx.fillStyle = '#181C24';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.64, h * 0.24);
        ctx.lineTo(w * 0.58, h * 0.48);
        ctx.lineTo(w * 0.50, h * 0.56);
        ctx.lineTo(w * 0.42, h * 0.48);
        ctx.lineTo(w * 0.36, h * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.024;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', w * 0.50, h * 0.35, w * 0.22);
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.15 });

    const matRearPlate = makeCanvasDecal('mat_supercar_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.54)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GT', w * 0.50, h * 0.54, w * 0.82);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosso_corsa;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_supercar_body) matByName.mat_supercar_body.color.set(p.body);
        if (matByName.mat_supercar_carbon) matByName.mat_supercar_carbon.color.set(p.carbon);
        if (matByName.mat_supercar_rim) matByName.mat_supercar_rim.color.set(p.rim);
        if (matByName.mat_supercar_caliper) matByName.mat_supercar_caliper.color.set(p.caliper);
        if (matByName.mat_supercar_engine) matByName.mat_supercar_engine.color.set(p.engine);
        if (matByName.mat_supercar_headlight) {
            matByName.mat_supercar_headlight.color.set(lx);
            setDayEmissive(matByName.mat_supercar_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_supercar_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 1.08 * S,
        trunkLength: 0.96 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('supercar_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Front aero splitter, endplates, central intake grille, twin brake ducts, hood vent
    const splitter = markNamedPart(makeMesh(
        'front_splitter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.5)),
        matCarbon
    ));
    splitter.position.set(0, L.groundClearance + 0.018 * S, L.halfL - 0.02 * S);
    chassisPivot.add(splitter);

    const grille = makeMesh(
        'front_intake_grille',
        makeRecessedPanel(L.width * 0.50, 0.20 * S, 0.08 * S, 0.022 * S, 0.048 * S, 0.008 * S),
        matTrim
    );
    grille.position.set(0, L.groundClearance + 0.19 * S, L.halfL - 0.01 * S);
    chassisPivot.add(grille);

    const hoodVent = makeMesh(
        'hood_aero_vent',
        makeRecessedPanel(0.64 * S, 0.05 * S, 0.34 * S, 0.025 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }),
        matCarbon
    );
    hoodVent.position.set(0, L.beltlineY - 0.075 * S, L.frontAxleZ + 0.06 * S);
    hoodVent.rotation.x = 0.12;
    chassisPivot.add(hoodVent);

    // Asymmetric front-right anodized racing tow hook
    const towRingGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 6, 12);
    towRingGeo.rotateX(Math.PI * 0.5);
    const towHook = markNamedPart(makeMesh('front_tow_hook_r', towRingGeo, matTowHook));
    towHook.position.set(-0.52 * S, L.groundClearance + 0.12 * S, L.halfL + 0.055 * S);
    chassisPivot.add(towHook);
    towRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const endplate = makeMesh(
            `splitter_endplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.15 * S, 0.24 * S, 0.006 * S, 1, 2.4)),
            matCarbon
        );
        endplate.position.set(sgn * (L.halfW + 0.008 * S), L.groundClearance + 0.08 * S, L.halfL - 0.03 * S);
        chassisPivot.add(endplate);

        const brakeDuct = makeMesh(
            `front_brake_duct_${tag}`,
            makeRecessedPanel(0.32 * S, 0.17 * S, 0.07 * S, 0.018 * S, 0.04 * S, 0.006 * S),
            matTrim
        );
        brakeDuct.position.set(sgn * 0.69 * S, L.groundClearance + 0.19 * S, L.halfL - 0.02 * S);
        chassisPivot.add(brakeDuct);

        // Angular LED headlight cluster + eyebrow DRL
        const hlY = L.beltlineY - 0.20 * S;
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.36 * S, 0.12 * S, 0.08 * S, 0.018 * S, 0.036 * S, 0.006 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.halfL - 0.025 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.30 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.66 * S, hlY - 0.006 * S, L.halfL + 0.008 * S);
        const hlDrl = makeMesh(
            `headlight_drl_${tag}`,
            makeRoundedBox(0.32 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlDrl.position.set(sgn * 0.65 * S, hlY + 0.044 * S, L.halfL + 0.006 * S);
        chassisPivot.add(hlBezel, hlLens, hlDrl);

        // Side skirt & lateral side engine air intake scoop (upAxis: '+x' / '-x')
        const skirtLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.22;
        const skirt = makeMesh(
            `side_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.075 * S, skirtLen, 0.012 * S, 2, 2.4)),
            matCarbon
        );
        skirt.position.set(sgn * (L.halfW - 0.01 * S), L.groundClearance + 0.038 * S, 0);
        chassisPivot.add(skirt);

        const sideScoop = makeMesh(
            `side_intake_scoop_${tag}`,
            makeRecessedPanel(0.08 * S, 0.34 * S, 0.56 * S, 0.028 * S, 0.048 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matCarbon
        );
        sideScoop.position.set(sgn * (L.halfW - 0.015 * S), L.groundClearance + 0.38 * S, -0.58 * S);
        chassisPivot.add(sideScoop);

        // Front dive planes (canards) for track_full aero kit
        if (L.hasTrackExtras) {
            const canard = makeMesh(
                `front_canard_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.24 * S, 0.005 * S, 1, 2.4)),
                matCarbon
            );
            canard.position.set(sgn * (L.halfW + 0.024 * S), L.groundClearance + 0.28 * S, L.halfL - 0.14 * S);
            canard.rotation.z = sgn * 0.22;
            chassisPivot.add(canard);
        }
    }

    // Asymmetric left-rear billet aluminum quick-fill fuel cap
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const fuelCap = markNamedPart(makeMesh('race_fuel_cap_l', fuelCapGeo, matChrome));
    fuelCap.position.set(L.halfW - 0.16 * S, L.beltlineY + 0.006 * S, -0.82 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    // Rear diffuser, vertical aero strakes, mesh grille, quad exhausts, full-width LED tail bar
    const diffuser = markNamedPart(makeMesh(
        'rear_diffuser',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.17 * S, 0.22 * S, 0.014 * S, 2, 2.5)),
        matCarbon
    ));
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(diffuser);

    for (const sx of [-0.62, -0.24, 0.24, 0.62]) {
        const strake = makeMesh(
            `diffuser_strake_${sx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(sx) * 100)}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.15 * S, 0.24 * S, 0.005 * S, 1, 2.4)),
            matCarbon
        );
        strake.position.set(sx * S, L.groundClearance + 0.065 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(strake);
    }

    const rearMesh = makeMesh(
        'rear_vent_grille',
        makeRecessedPanel(L.width * 0.78, 0.24 * S, 0.07 * S, 0.022 * S, 0.036 * S, 0.006 * S),
        matTrim
    );
    rearMesh.rotation.y = Math.PI;
    rearMesh.position.set(0, L.beltlineY - 0.22 * S, -L.halfL + 0.014 * S);
    chassisPivot.add(rearMesh);

    const plateMount = makeMesh(
        'rear_plate_mount',
        makeRoundedBox(0.42 * S, 0.14 * S, 0.03 * S, 0.006 * S, 1, 2.4),
        matTrim
    );
    plateMount.position.set(0, L.beltlineY - 0.22 * S, -L.halfL - 0.006 * S);
    chassisPivot.add(plateMount);
    mountSurfaceDecal('decal_rear_plate', plateMount, matRearPlate, [0.38 * S, 0.12 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    // Watertight quad titanium exhaust tips
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.018 * S],
        [0.044 * S, 0.17 * S], [0.031 * S, 0.17 * S],
        [0.031 * S, 0.045 * S], [0, 0.045 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, exX] of [-0.48, -0.37, 0.37, 0.48].entries()) {
        const pipe = makeMesh(`exhaust_tip_${idx + 1}`, exhaustGeo, matChrome);
        pipe.position.set(exX * S, L.groundClearance + 0.095 * S, -L.halfL - 0.015 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Full-width LED tail light bar + side pods + F1 rain light
    const tailBar = makeMesh(
        'taillight_bar_center',
        makeRoundedBox(L.width * 0.86, 0.046 * S, 0.028 * S, 0.008 * S, 1, 2.6),
        matTailLight,
        false
    );
    tailBar.position.set(0, L.beltlineY - 0.085 * S, -L.halfL - 0.012 * S);
    const rainLight = makeMesh(
        'rear_rain_light',
        makeRoundedBox(0.085 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matTailLight,
        false
    );
    rainLight.position.set(0, L.groundClearance + 0.075 * S, -L.halfL - 0.082 * S);
    chassisPivot.add(tailBar, rainLight);

    // Visible mid-engine V10 bay behind cabin (top-down & back-3/4 focal detail)
    const engineBayZ = -1.42 * S;
    const engineBay = markNamedPart(makeMesh(
        'mid_engine_bay_frame',
        makeRecessedPanel(0.92 * S, 0.08 * S, 0.78 * S, 0.055 * S, 0.052 * S, 0.008 * S, { upAxis: '+y' }),
        matCarbon
    ));
    engineBay.position.set(0, L.beltlineY - 0.012 * S, engineBayZ);
    chassisPivot.add(engineBay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plenum = makeMesh(
            `v10_intake_plenum_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.085 * S, 0.56 * S, 0.018 * S, 2, 2.5)),
            matEngine
        );
        plenum.position.set(sgn * 0.21 * S, L.beltlineY + 0.014 * S, engineBayZ);
        plenum.rotation.z = -sgn * 0.18;
        chassisPivot.add(plenum);
    }
    makeStrutBetween('engine_bay_brace_a', [-0.38 * S, L.beltlineY + 0.04 * S, engineBayZ + 0.28 * S], [0.38 * S, L.beltlineY + 0.04 * S, engineBayZ - 0.28 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('engine_bay_brace_b', [0.38 * S, L.beltlineY + 0.04 * S, engineBayZ + 0.28 * S], [-0.38 * S, L.beltlineY + 0.04 * S, engineBayZ - 0.28 * S], 0.014 * S, matChrome, { parent: chassisPivot });

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `engine_glass_louver_${i + 1}`,
            makeRoundedBox(0.82 * S, 0.016 * S, 0.16 * S, 0.004 * S, 1, 2.4),
            matGlass,
            false
        );
        louver.position.set(0, L.beltlineY + 0.072 * S, engineBayZ + (0.22 - i * 0.22) * S);
        louver.rotation.x = 0.14;
        chassisPivot.add(louver);
    }

    // Greenhouse, articulated openable doors, mirrors, and LHD interior
    const gh = buildVehicleGreenhouse('supercar_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ,
        rearTopZ: L.rearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matCarbon, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCarbon, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lightHex
    }, { trim: matTrim });

    // Centerline shark-fin antenna + optional track roof air scoop
    const sharkFin = makeMesh(
        'roof_shark_fin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.085 * S, 0.18 * S, 0.008 * S, 1, 2.4, 0.55)),
        matCarbon
    );
    sharkFin.position.set(0, L.roofY + 0.042 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(sharkFin);

    if (L.hasTrackExtras) {
        const roofScoop = markNamedPart(makeMesh(
            'roof_air_scoop',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.48 * S, 0.022 * S, 2, 2.5, 0.82)),
            matCarbon
        ));
        roofScoop.position.set(0, L.roofY + 0.055 * S, -0.22 * S);
        const scoopInlet = makeMesh(
            'roof_scoop_inlet',
            makeRecessedPanel(0.24 * S, 0.072 * S, 0.05 * S, 0.014 * S, 0.028 * S, 0.005 * S),
            matTrim
        );
        scoopInlet.position.set(0, L.roofY + 0.058 * S, 0.015 * S);
        chassisPivot.add(roofScoop, scoopInlet);
    }

    // Active Aero Rear Wing (gt_wing / track_full) OR Integrated Carbon Ducktail (ducktail)
    if (L.hasWing) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `wing_pylon_${tag}`,
                [sgn * 0.44 * S, L.beltlineY - 0.04 * S, L.wingZ + 0.10 * S],
                [sgn * 0.44 * S, L.wingY - 0.01 * S, L.wingZ + 0.02 * S],
                [0.024 * S, 0.018 * S],
                matCarbon,
                { embed: 0.025 * S, parent: chassisPivot }
            );
        }
        const wingPivot = markNamedPart(mountPivotAtLocal('rear_wing_pivot', chassisPivot, [0, L.wingY, L.wingZ], {
            role: 'active_aero',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-18, 12] }
        }));
        const wingBladeGeo = makeLoftSurface(
            [[-L.wingHalfW, 0, 0], [0, 0.022 * S, 0], [L.wingHalfW, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.27 * S, twistDeg: 6 },
                { t: 0.5, profile: 'airfoil', thickness: 0.044 * S, chord: 0.30 * S, twistDeg: 4 },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.27 * S, twistDeg: 6 }
            ],
            { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        wingPivot.add(markNamedPart(makeMesh('rear_wing_blade', wingBladeGeo, matCarbon)));
        wingBladeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wEnd = makeMesh(
                `wing_endplate_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.17 * S, 0.34 * S, 0.006 * S, 1, 2.4)),
                matBody
            );
            wEnd.position.set(sgn * (L.wingHalfW + 0.006 * S), -0.01 * S, -0.02 * S);
            wingPivot.add(wEnd);
        }
    } else {
        const ducktail = markNamedPart(makeMesh(
            'rear_ducktail_spoiler',
            bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.095 * S, 0.22 * S, 0.016 * S, 2, 2.5, 0.86)),
            matCarbon
        ));
        ducktail.position.set(0, L.beltlineY + 0.022 * S, -L.halfL + 0.14 * S);
        ducktail.rotation.x = -0.34;
        chassisPivot.add(ducktail);
    }

    // Hood racing stripe & crest decal (+Y face: -V = +Z forward)
    mountSurfaceDecal('decal_hood_crest', chassisMesh, matHoodCrest, [0.58 * S, 0.72 * S], {
        face: '+y',
        offsetUV: [0, -L.length * 0.31],
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    // Wide-body fender flares, axles, steering knuckles, and 4 forged alloy wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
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
                scale: S,
                wheelR: L.rWheel,
                tireW: L.tireW,
                side,
                spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', chassisPivot, [0.42 * S, L.groundClearance + 0.095 * S, -L.halfL - 0.16 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [-0.42 * S, L.groundClearance + 0.095 * S, -L.halfL - 0.16 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, { name: 'col_supercar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
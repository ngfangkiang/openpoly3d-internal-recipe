// Asset: gt_apex_sports_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Wide-body stylized-hero GT sports car with openable doors, LHD cockpit, 512px racing livery, and toggleable swan-neck rear wing.

export const meta = {
    id: 'gt_apex_sports_car',
    name: 'GT Apex Sports Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'sports_car', 'racing', 'supercar', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'cobalt_gt', 'obsidian_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.06, min: 3.74, max: 4.38, step: 0.16 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson GT', values: { colorway: 'apex_crimson', accentColor: '', chassisLength: 4.06, hasRearWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Track Coupe', values: { colorway: 'cobalt_gt', accentColor: '', chassisLength: 3.74, hasRearWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'apex_crimson', accentColor: '#FFBE0B', chassisLength: 4.38, hasRearWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Spec Carbon', values: { colorway: 'obsidian_carbon', accentColor: '#00E5FF', chassisLength: 4.22, hasRearWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Touring Open', values: { colorway: 'cobalt_gt', accentColor: '#FF9E2C', chassisLength: 4.06, hasRearWing: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gt_apex_pit_gantry', 'gt_apex_racing_driver', 'gt_apex_asphalt_chicane', 'gt_apex_tire_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'cobalt_gt', 'obsidian_carbon'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.74, 4.38, 4.06);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { body: '#C93B4B', carbon: '#232832', trim: '#1E222A', rim: '#D4A24C', caliper: '#FFBE0B', stripe: '#FFF6E5', light: '#FFF6E5', hud: '#00E5FF' },
        cobalt_gt: { body: '#2F6FD6', carbon: '#222730', trim: '#1C2028', rim: '#C8D2DC', caliper: '#E63946', stripe: '#EEF5FB', light: '#E6F7FF', hud: '#00E5FF' },
        obsidian_carbon: { body: '#2B313C', carbon: '#1B1F27', trim: '#15181F', rim: '#9AA4B2', caliper: '#00E5FF', stripe: '#00E5FF', light: '#00E5FF', hud: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.40 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.26 * S,
        hoodSlopeDrop: 0.13 * S,
        trunkSlopeDrop: 0.05 * S
    });

    const matBody = makeMat('mat_gt_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18,
        metalness: 0.16, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matCarbon = makeMat('mat_gt_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.46, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_gt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_gt_accent', 'cloth_accent', {
        color: stripeHex, roughness: 0.36, metalness: 0.12
    });
    const matTire = makeMat('mat_gt_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gt_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gt_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gt_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_gt_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_gt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_gt_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_gt_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matDoorNumber = makeCanvasDecal('mat_gt_door_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.fillStyle = '#1E222A';
        ctx.font = `900 ${Math.round(w * 0.48)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.53, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.04 });

    const matRoofLivery = makeCanvasDecal('mat_gt_roof_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(w * 0.34, h * 0.06, w * 0.11, h * 0.88);
        ctx.fillRect(w * 0.55, h * 0.06, w * 0.11, h * 0.88);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(w * 0.28, h * 0.36, w * 0.44, h * 0.28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `900 ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX 07', w * 0.5, h * 0.50, w * 0.40);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.06 });

    const matRearPlate = makeCanvasDecal('mat_gt_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `900 ${Math.round(h * 0.52)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-07', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 192, transparent: false, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_gt_body) matByName.mat_gt_body.color.set(p.body);
        if (matByName.mat_gt_carbon) matByName.mat_gt_carbon.color.set(p.carbon);
        if (matByName.mat_gt_rim) matByName.mat_gt_rim.color.set(p.rim);
        if (matByName.mat_gt_caliper) matByName.mat_gt_caliper.color.set(p.caliper);
        if (matByName.mat_gt_accent) matByName.mat_gt_accent.color.set(sx);
        if (matByName.mat_gt_headlight) {
            matByName.mat_gt_headlight.color.set(lx);
            setDayEmissive(matByName.mat_gt_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_gt_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop,
        trunkSlopeDrop: L.trunkSlopeDrop,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('gt_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Front Aero: Splitter, Canards, Wide Recessed Grille, Brake Ducts, Hood Vent & Asymmetric Tow Hook
    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;
    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.5)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.02 * S, frontZ - 0.02 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.21 * S, 0.08 * S, 0.022 * S, 0.045 * S, 0.008 * S), matCarbon);
    grille.position.set(0, L.groundClearance + 0.21 * S, frontZ - 0.01 * S);
    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.06 * S, 0.92 * S, 0.018 * S, 2, 2.6, 0.88)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.05 * S, frontZ * 0.56);
    hoodBulge.rotation.x = 0.095;
    const hoodVent = makeMesh('hood_extractor_vent', makeRecessedPanel(0.46 * S, 0.05 * S, 0.28 * S, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.022 * S, frontZ * 0.58);
    hoodVent.rotation.x = 0.095;
    const towHook = makeMesh('front_tow_hook_r', new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12), matAccent);
    towHook.rotation.x = Math.PI * 0.5;
    towHook.position.set(-0.56 * S, L.groundClearance + 0.055 * S, frontZ + 0.11 * S);
    chassisPivot.add(splitter, grille, hoodBulge, hoodVent, towHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.036 * S, 0.11 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCarbon);
        canard.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.groundClearance + 0.075 * S, frontZ - 0.03 * S);
        const duct = makeMesh(`front_brake_duct_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.07 * S, 0.018 * S, 0.036 * S, 0.006 * S), matCarbon);
        duct.position.set(sgn * 0.70 * S, L.groundClearance + 0.20 * S, frontZ - 0.02 * S);
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.012 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.width * 0.5 - 0.015 * S), L.groundClearance + 0.032 * S, 0);
        const sideIntake = makeMesh(`side_air_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.28 * S, 0.44 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideIntake.position.set(sgn * (L.width * 0.5 - 0.016 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.26 * S);
        chassisPivot.add(canard, duct, skirt, sideIntake);
    }

    // Asymmetric left-side fuel filler cap
    const fuelCap = makeMesh('fuel_filler_cap_l', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.056 * S, 0.022 * S], [0, 0.022 * S]], 12), matChrome);
    fuelCap.rotation.z = -Math.PI * 0.5;
    fuelCap.position.set(L.width * 0.5 - 0.006 * S, L.beltlineY - 0.14 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(fuelCap);

    // Greenhouse, Articulated Doors, Mirrors & LHD Cabin Interior
    const gh = buildVehicleGreenhouse('gt_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.20 * S,
        rearBotZ: -1.24 * S, rearTopZ: -0.78 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    if (gh && gh.roofMesh) {
        mountSurfaceDecal('roof_racing_livery', gh.roofMesh, matRoofLivery, [0.76 * S, 0.72 * S], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Centerline roof shark-fin antenna aft of livery
    const finGeo = makeBeveledExtrude([[-0.09 * S, 0], [0.09 * S, 0], [-0.06 * S, 0.085 * S], [-0.10 * S, 0.085 * S]], 0.024 * S, 0.005 * S, { axis: 'x' });
    const sharkFin = makeMesh('roof_shark_fin', finGeo, matCarbon);
    sharkFin.position.set(0, L.roofY + 0.008 * S, gh.rearTopZ + 0.10 * S);
    chassisPivot.add(sharkFin);
    finGeo.dispose();

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matCarbon, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        if (door && door.outerPanel) {
            mountSurfaceDecal(`door_number_${side}`, door.outerPanel, matDoorNumber, [0.34 * S, 0.34 * S], {
                face: side === 'l' ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
            });
        }
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: pal.hud
    }, { trim: matTrim, hardware: matChrome });

    // Rear Engine-Bay Louvers (Top-Down & Back-3/4 Detail)
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rear_engine_louver_${i + 1}`, makeRoundedBox(0.84 * S - i * 0.06 * S, 0.026 * S, 0.11 * S, 0.006 * S, 1, 2.5), matCarbon);
        louver.position.set(0, L.beltlineY - 0.015 * S - i * 0.014 * S, -1.28 * S - i * 0.16 * S);
        louver.rotation.x = -0.14;
        chassisPivot.add(louver);
    }

    // Rear Diffuser, Strake Fins, Quad Exhausts & Rear License Plate
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, rearZ + 0.02 * S);
    chassisPivot.add(diffuser);

    for (const fx of [-0.30, -0.10, 0.10, 0.30]) {
        const strake = makeMesh(`diffuser_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.24 * S, 0.005 * S, 1, 2.4), matCarbon);
        strake.position.set(fx * S, L.groundClearance + 0.068 * S, rearZ - 0.01 * S);
        chassisPivot.add(strake);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.16 * S], [0.032 * S, 0.16 * S], [0, 0.13 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const ex of [-0.62, -0.48, 0.48, 0.62]) {
        const pipe = makeMesh(`exhaust_tip_${ex > 0 ? 'l' : 'r'}_${Math.round(Math.abs(ex) * 100)}`, exhaustGeo, matChrome);
        pipe.position.set(ex * S, L.groundClearance + 0.08 * S, rearZ - 0.05 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const plateBack = makeMesh('rear_plate_backing', makeRoundedBox(0.42 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    plateBack.position.set(0, L.groundClearance + 0.29 * S, rearZ - 0.008 * S);
    chassisPivot.add(plateBack);
    mountSurfaceDecal('rear_plate_decal', plateBack, matRearPlate, [0.38 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    // Headlights, DRLs & Full-Width LED Taillight Bar
    const tailBar = makeMesh('taillight_center_bar', makeRoundedBox(L.width * 0.86, 0.045 * S, 0.03 * S, 0.01 * S, 1, 2.8), matTaillight, false);
    tailBar.position.set(0, L.beltlineY - 0.15 * S, rearZ - 0.012 * S);
    chassisPivot.add(tailBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, frontZ - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.075 * S, 0.028 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, frontZ + 0.014 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.15 * S, rearZ + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.15 * S, rearZ - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Structure Knob: High-Downforce Swan-Neck GT Wing vs. Flush Carbon Ducktail Lip
    if (hasRearWing) {
        const wingY = L.beltlineY + 0.30 * S;
        const wingZ = rearZ + 0.12 * S;
        const wingHalfW = L.width * 0.49;
        const bladeGeo = makeLoftSurface(
            [[-wingHalfW, 0, 0], [0, 0.02 * S, 0.03 * S], [wingHalfW, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.044 * S, chord: 0.28 * S },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = makeMesh('rear_gt_wing_blade', bladeGeo, matCarbon);
        wingBlade.position.set(0, wingY, wingZ);
        wingBlade.rotation.x = 0.12;
        chassisPivot.add(wingBlade);
        bladeGeo.dispose();

        const pylonGeo = makeBeveledExtrude([[0.05 * S, -0.02 * S], [0.16 * S, -0.02 * S], [0.06 * S, 0.33 * S], [-0.04 * S, 0.33 * S]], 0.032 * S, 0.005 * S, { axis: 'x' });
        const endplateGeo = makeBeveledExtrude([[-0.18 * S, -0.08 * S], [0.16 * S, -0.06 * S], [0.14 * S, 0.11 * S], [-0.15 * S, 0.13 * S]], 0.022 * S, 0.005 * S, { axis: 'x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`rear_wing_pylon_${tag}`, pylonGeo, matTrim);
            pylon.position.set(sgn * 0.42 * S, L.beltlineY - 0.05 * S, wingZ);
            const endplate = makeMesh(`rear_wing_endplate_${tag}`, endplateGeo, matBody);
            endplate.position.set(sgn * (wingHalfW + 0.004 * S), wingY, wingZ);
            chassisPivot.add(pylon, endplate);
        }
        pylonGeo.dispose();
        endplateGeo.dispose();
    } else {
        const ducktail = makeMesh('rear_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.075 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matCarbon);
        ducktail.position.set(0, L.beltlineY - 0.02 * S, rearZ + 0.09 * S);
        ducktail.rotation.x = 0.24;
        chassisPivot.add(ducktail);
    }

    // Wide-Body Fender Flares, Axles & Articulated Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.045 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx_l', chassisPivot, [0.55 * S, L.groundClearance + 0.08 * S, rearZ - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('exhaust_fx_r', chassisPivot, [-0.55 * S, L.groundClearance + 0.08 * S, rearZ - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_gt_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}
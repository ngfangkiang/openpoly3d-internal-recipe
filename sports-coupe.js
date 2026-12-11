// Asset: sports_coupe | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'sports_coupe',
    name: 'Sports Coupe',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'sports_car', 'coupe', 'gt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gt', options: ['crimson_gt', 'cobalt_apex', 'obsidian_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.06, min: 3.76, max: 4.36, step: 0.15 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson GT Track', values: { colorway: 'crimson_gt', accentColor: '', chassisLength: 4.06, hasRearWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street', values: { colorway: 'cobalt_apex', accentColor: '', chassisLength: 3.76, hasRearWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand GT Doors Open', values: { colorway: 'crimson_gt', accentColor: '', chassisLength: 4.36, hasRearWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night Run', values: { colorway: 'obsidian_carbon', accentColor: '#00E5FF', chassisLength: 4.21, hasRearWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Touring Open', values: { colorway: 'cobalt_apex', accentColor: '#FF9E2C', chassisLength: 4.06, hasRearWing: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gt_track_curb_straight', 'pit_lane_tool_cart', 'racing_driver_helmet', 'garage_hydraulic_lift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gt', 'cobalt_apex', 'obsidian_carbon'], 'crimson_gt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.36, 4.06);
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
        crimson_gt: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#232830', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FF9E2C', plate: '#1F242D', plateText: '#FFF6E5' },
        cobalt_apex: { body: '#2F6FD6', stripe: '#EEF5FB', trim: '#1E232B', rim: '#C6D1DC', caliper: '#E63946', light: '#00E5FF', plate: '#1B222C', plateText: '#EEF5FB' },
        obsidian_carbon: { body: '#2B313B', stripe: '#00E5FF', trim: '#171B22', rim: '#929CA8', caliper: '#00E5FF', light: '#00E5FF', plate: '#12161C', plateText: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gt;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.84 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        wingHalfW: 0.88 * S,
        hasRearWing
    });

    const matBody = makeMat('mat_coupe_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18,
        metalness: 0.18, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
    });
    const matCarbon = makeMat('mat_coupe_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matDark = makeMat('mat_coupe_dark', 'secondary_trim', {
        color: '#20252E', roughness: 0.80, metalness: 0.06
    });
    const matTire = makeMat('mat_coupe_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_coupe_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_coupe_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_coupe_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.24, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_coupe_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_coupe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_coupe_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_coupe_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matHoodLivery = makeCanvasDecal('mat_coupe_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.26, h * 0.04, w * 0.18, h * 0.92);
        ctx.fillRect(w * 0.49, h * 0.04, w * 0.06, h * 0.92);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.45, h * 0.04, w * 0.03, h * 0.92);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.12 });

    const matDoorRoundel = makeCanvasDecal('mat_coupe_door_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.035;
        ctx.strokeStyle = pal.trim;
        ctx.stroke();
        ctx.fillStyle = '#1E232B';
        ctx.font = `900 ${Math.round(w * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + h * 0.03, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.06 });

    const matPlate = makeCanvasDecal('mat_coupe_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.plate;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.plateText;
        ctx.font = '800 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT-07', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 160, transparent: false, roughness: 0.32, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coupe_body) matByName.mat_coupe_body.color.set(p.body);
        if (matByName.mat_coupe_carbon) matByName.mat_coupe_carbon.color.set(p.trim);
        if (matByName.mat_coupe_rim) matByName.mat_coupe_rim.color.set(p.rim);
        if (matByName.mat_coupe_caliper) matByName.mat_coupe_caliper.color.set(p.caliper);
        if (matByName.mat_coupe_headlight) {
            matByName.mat_coupe_headlight.color.set(lx);
            setDayEmissive(matByName.mat_coupe_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_coupe_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.11 * S, trunkSlopeDrop: 0.05 * S,
        hoodLength: L.length * 0.28, trunkLength: L.length * 0.17,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.050 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.050 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('coupe_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.058 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.22 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matDark);
    grille.position.set(0, L.groundClearance + 0.24 * S, L.length * 0.5 - 0.014 * S);
    const hoodVent = makeMesh('hood_vent', makeRecessedPanel(0.62 * S, 0.04 * S, 0.34 * S, 0.032 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.055 * S, L.frontAxleZ - 0.08 * S);
    hoodVent.rotation.x = 0.08;
    chassisPivot.add(splitter, grille, hoodVent);

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const [idx, fx] of [-0.34 * S, -0.12 * S, 0.12 * S, 0.34 * S].entries()) {
        const fin = makeMesh(`diffuser_fin_${idx}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.16 * S, 0.005 * S, 1, 2.4), matDark);
        fin.position.set(fx, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.025 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.045 * S, 0.15 * S], [0.033 * S, 0.16 * S], [0.028 * S, 0.07 * S], [0, 0.07 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, off] of [0.50 * S, 0.62 * S].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}${idx}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * off, L.groundClearance + 0.085 * S, -L.length * 0.5 + 0.02 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('coupe_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.12 * S,
        rearBotZ: -1.34 * S, rearTopZ: -0.78 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matCarbon, interior: matDark, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_roundel_${side}`, door.outerPanel, matDoorRoundel, [0.36 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005,
            offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matDark, hardware: matChrome });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`splitter_canard_${tag}`, makeRoundedBox(0.03 * S, 0.12 * S, 0.22 * S, 0.006 * S, 1, 2.4), matCarbon);
        canard.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.groundClearance + 0.08 * S, L.length * 0.5 - 0.06 * S);
        const fDuct = makeMesh(`front_duct_${tag}`, makeRecessedPanel(0.26 * S, 0.18 * S, 0.07 * S, 0.02 * S, 0.036 * S, 0.006 * S), matDark);
        fDuct.position.set(sgn * 0.72 * S, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.022 * S);

        const skirtLen = Math.max(0.95 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.22);
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.07 * S, skirtLen, 0.014 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.width * 0.5 - 0.015 * S), L.groundClearance + 0.038 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);

        const sideIntake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.26 * S, 0.38 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideIntake.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.beltlineY - 0.24 * S, L.doorRearZ - 0.24 * S);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.075 * S, 0.020 * S, 0.036 * S, 0.007 * S), matDark);
        hlBezel.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 - 0.018 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.072 * S, 0.026 * S, 0.009 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 + 0.012 * S);

        const tlY = L.beltlineY - 0.15 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matDark);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.35 * S, 0.060 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 - 0.016 * S);

        chassisPivot.add(canard, fDuct, skirt, sideIntake, hlBezel, hlLens, tlBezel, tlLens);
    }

    const tlBar = makeMesh('taillight_center_bar', makeRoundedBox(0.88 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.8), matTaillight, false);
    tlBar.position.set(0, L.beltlineY - 0.15 * S, -L.length * 0.5 - 0.015 * S);
    const plateRecess = makeMesh('rear_plate_recess', makeRecessedPanel(0.44 * S, 0.15 * S, 0.05 * S, 0.016 * S, 0.022 * S, 0.005 * S), matDark);
    plateRecess.rotation.y = Math.PI;
    plateRecess.position.set(0, L.groundClearance + 0.30 * S, -L.length * 0.5 + 0.006 * S);
    chassisPivot.add(tlBar, plateRecess);
    mountSurfaceDecal('rear_plate_decal', plateRecess, matPlate, [0.36 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.020 * S, parent: chassisPivot
    });

    // Asymmetric focal details: driver-side billet fuel cap (+X) & passenger-side front tow hook (-X)
    const rCap = 0.072 * S;
    const fuelCapGeo = makeLatheProfile([[0, 0], [rCap, 0], [rCap, 0.018 * S], [rCap * 0.82, 0.024 * S], [0, 0.024 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_cap_l', fuelCapGeo, matChrome);
    fuelCap.position.set(L.width * 0.5 - 0.008 * S, L.beltlineY - 0.09 * S, L.rearAxleZ + 0.08 * S);
    fuelCapGeo.dispose();

    const rTow = 0.044 * S;
    const towGeo = new THREE.TorusGeometry(rTow, 0.012 * S, 6, 12);
    towGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('tow_hook_r', towGeo, matCaliper);
    towHook.position.set(-0.50 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.035 * S);
    towGeo.dispose();
    chassisPivot.add(fuelCap, towHook);

    // Centered roof shark-fin antenna
    const finGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.06 * S, 0.075 * S], [0.01 * S, 0.075 * S]], 0.022 * S, 0.004 * S, { axis: 'x' });
    const sharkFin = makeMesh('roof_shark_fin', finGeo, matCarbon);
    sharkFin.position.set(0, L.roofY + 0.015 * S, gh.rearTopZ + 0.12 * S);
    chassisPivot.add(sharkFin);
    finGeo.dispose();

    // Offset racing stripe decal along hood (+y face: -V = +Z forward)
    mountSurfaceDecal('hood_livery_decal', lowerChassis, matHoodLivery, [0.76 * S, 0.88 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.14 * S, -(L.frontAxleZ - 0.05 * S)],
        conformToSurface: 'auto', parent: chassisPivot
    });

    if (L.hasRearWing) {
        const wingZ = -L.length * 0.5 + 0.16 * S;
        const wingY = L.beltlineY + 0.30 * S;
        const wingBladeGeo = makeLoftSurface(
            [[-L.wingHalfW, wingY, wingZ], [0, wingY + 0.018 * S, wingZ - 0.02 * S], [L.wingHalfW, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.25 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.044 * S, chord: 0.28 * S },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.25 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('rear_wing_blade', wingBladeGeo, matCarbon));
        chassisPivot.add(wingBlade);
        wingBladeGeo.dispose();

        const pylonGeo = makeBeveledExtrude([
            [-0.08 * S, 0], [0.08 * S, 0], [0.02 * S, 0.31 * S], [-0.07 * S, 0.31 * S]
        ], 0.028 * S, 0.005 * S, { axis: 'x' });
        const endplateGeo = makeBeveledExtrude([
            [-0.17 * S, -0.07 * S], [0.15 * S, -0.04 * S], [0.12 * S, 0.11 * S], [-0.15 * S, 0.12 * S]
        ], 0.020 * S, 0.004 * S, { axis: 'x' });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`wing_pylon_${tag}`, pylonGeo, matDark);
            pylon.position.set(sgn * 0.40 * S, L.beltlineY - 0.02 * S, wingZ + 0.02 * S);
            const endplate = makeMesh(`wing_endplate_${tag}`, endplateGeo, matBody);
            endplate.position.set(sgn * (L.wingHalfW + 0.006 * S), wingY, wingZ);
            chassisPivot.add(pylon, endplate);
        }
        pylonGeo.dispose();
        endplateGeo.dispose();
    } else {
        const ducktail = markNamedPart(makeMesh('ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.075 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matBody));
        ducktail.position.set(0, L.beltlineY + 0.02 * S, -L.length * 0.5 + 0.12 * S);
        ducktail.rotation.x = -0.26;
        chassisPivot.add(ducktail);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matDark, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.56 * S, L.groundClearance + 0.085 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.56 * S, L.groundClearance + 0.085 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_coupe_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}
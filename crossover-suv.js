// Asset: crossover_suv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban Crossover SUV with elevated cladding, split DRL fascia, openable doors, and modular roof cargo rack.
export const meta = {
    id: 'crossover_suv',
    name: 'Urban Crossover SUV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_cargo'],
    sceneTags: ['vehicle', 'crossover', 'suv', 'car', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_pearl', options: ['alpine_pearl', 'forest_sage', 'sunset_copper', 'obsidian_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.06, min: 3.74, max: 4.38, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Urban', values: { colorway: 'alpine_pearl', accentColor: '', chassisLength: 4.06, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City CUV', values: { colorway: 'sunset_copper', accentColor: '', chassisLength: 3.74, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'forest_sage', accentColor: '', chassisLength: 4.38, hasRoofRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night', values: { colorway: 'obsidian_sport', accentColor: '#00E5FF', chassisLength: 4.06, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Tourer Open', values: { colorway: 'sunset_copper', accentColor: '#FF9E2C', chassisLength: 4.22, hasRoofRack: false, openAmount: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_sedan', 'ev_charging_station', 'asphalt_city_road', 'offroad_camp_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_pearl', 'forest_sage', 'sunset_copper', 'obsidian_sport'], 'alpine_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.74, 4.38, 4.06);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_pearl: { body: '#EDF2F7', roofBox: '#2D343E', trim: '#262B33', skid: '#BCC6D1', rim: '#C8D2DC', caliper: '#E63946', light: '#E6F9FF' },
        forest_sage: { body: '#3B6E5C', roofBox: '#22282F', trim: '#23282E', skid: '#B8C2CC', rim: '#C2CCD6', caliper: '#D4A24C', light: '#FFF4D6' },
        sunset_copper: { body: '#C85A32', roofBox: '#262A30', trim: '#22262D', skid: '#C5CED8', rim: '#D4A24C', caliper: '#FF9E2C', light: '#FFF6E5' },
        obsidian_sport: { body: '#2B313B', roofBox: '#1D2128', trim: '#181C22', skid: '#8E98A4', rim: '#9AA4B2', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_pearl;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = chassisLength * S;
    const halfLM = lenM * 0.5;
    const L = strictLayout({
        S,
        length: lenM,
        halfL: halfLM,
        width: 1.94 * S,
        halfW: 0.97 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.96 * S,
        roofY: 1.66 * S,
        hoodSlopeDrop: 0.10 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        frontAxleZ: lenM * 0.315,
        rearAxleZ: -lenM * 0.315,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.26 * S,
        frontTopZ: 0.20 * S,
        rearBotZ: -halfLM + 0.22 * S,
        rearTopZ: -halfLM + 0.58 * S,
        doorBotY: 0.42 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_cuv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.16, hdrClearcoat: 0.82
    });
    const matRoofBox = makeMat('mat_cuv_roofbox', 'primary_surface', {
        color: pal.roofBox, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_cuv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matSkid = makeMat('mat_cuv_skid', 'metal_hardware', {
        color: pal.skid, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_cuv_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_cuv_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cuv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cuv_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cuv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cuv_glass', 'glass_clear', {
        color: '#84C9EC', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matSunroof = makeMat('mat_cuv_sunroof', 'glass_clear', {
        color: '#1E2A38', roughness: 0.09, metalness: 0.22, hdrClearcoat: 0.90
    });
    const matLight = makeMat('mat_cuv_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cuv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.48 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.48, nightUseAccent: false
    });

    const matBadge = makeCanvasDecal('mat_cuv_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1D232C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE5EE';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#DCE5EE';
        ctx.lineWidth = w * 0.06;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.48, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.42);
        ctx.moveTo(cx + r * 0.48, cy - r * 0.42);
        ctx.lineTo(cx - r * 0.48, cy + r * 0.42);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.24, metalness: 0.48 });

    const matPlate = makeCanvasDecal('mat_cuv_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#242A34';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(24, 24, 64, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EV', 56, h * 0.5, 52);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('XVR 26', w * 0.57, h * 0.54, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

    const matSideEmblem = makeCanvasDecal('mat_cuv_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(12, 16, w - 24, h - 32);
        ctx.strokeStyle = '#CFD8E2';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XVR AWD', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_pearl;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_cuv_body) matByName.mat_cuv_body.color.set(p.body);
        if (matByName.mat_cuv_roofbox) matByName.mat_cuv_roofbox.color.set(p.roofBox);
        if (matByName.mat_cuv_trim) matByName.mat_cuv_trim.color.set(p.trim);
        if (matByName.mat_cuv_skid) matByName.mat_cuv_skid.color.set(p.skid);
        if (matByName.mat_cuv_rim) matByName.mat_cuv_rim.color.set(p.rim);
        if (matByName.mat_cuv_caliper) matByName.mat_cuv_caliper.color.set(p.caliper);
        if (matByName.mat_cuv_light) {
            matByName.mat_cuv_light.color.set(lx);
            setDayEmissive(matByName.mat_cuv_light, lx, 0.32);
            setNightEmissive(matByName.mat_cuv_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop, hoodLength: L.halfL - L.doorFrontZ,
        trunkSlopeDrop: 0.04 * S, trunkLength: 0.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('cuv_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Front Bumper Cladding, Skid Plate, Recessed Grille & Emblem
    const frontBumper = makeMesh('front_bumper_cladding', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.07 * S, L.halfL - 0.04 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.12 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matSkid);
    frontSkid.position.set(0, L.groundClearance + 0.045 * S, L.halfL + 0.018 * S);
    frontSkid.rotation.x = 0.22;

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.28 * S, 0.09 * S, 0.026 * S, 0.052 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.36 * S, L.halfL - 0.006 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`grille_louver_${i}`, makeRoundedBox(L.width * 0.48, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.6), matSkid);
        louver.position.set(0, L.groundClearance + (0.28 + i * 0.078) * S, L.halfL + 0.014 * S);
        chassisPivot.add(louver);
    }

    const badgeBossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.022 * S], [0, 0.022 * S]], 16);
    badgeBossGeo.rotateX(Math.PI * 0.5);
    const badgeBoss = makeMesh('front_badge_boss', badgeBossGeo, matChrome);
    badgeBoss.position.set(0, L.groundClearance + 0.36 * S, L.halfL + 0.022 * S);
    chassisPivot.add(badgeBoss);
    badgeBossGeo.dispose();
    mountSurfaceDecal('front_badge_decal', badgeBoss, matBadge, [0.112 * S, 0.112 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: chassisPivot
    });

    // Hood Character Creases (Top-Down Detail)
    const hoodLen = L.halfL - L.doorFrontZ - 0.22 * S;
    const hoodSlope = Math.atan2(L.hoodSlopeDrop, L.halfL - L.doorFrontZ);
    for (const sgn of [-1, 1]) {
        const crease = makeMesh(`hood_crease_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.028 * S, hoodLen, 0.010 * S, 1, 2.5), matBody);
        crease.position.set(sgn * 0.48 * S, L.beltlineY - L.hoodSlopeDrop * 0.46, L.doorFrontZ + hoodLen * 0.52 + 0.06 * S);
        crease.rotation.x = hoodSlope;
        chassisPivot.add(crease);
    }

    // Side Rocker Cladding & Brushed Silver Sill Trim
    const rockerLen = L.frontAxleZ - L.rearAxleZ - L.rWheel * 1.98;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`rocker_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, rockerLen, 0.018 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.halfW - 0.015 * S), L.groundClearance + 0.07 * S, 0);
        const sillTrim = makeMesh(`rocker_silver_trim_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, rockerLen * 0.90, 0.008 * S, 1, 2.5), matSkid);
        sillTrim.position.set(sgn * (L.halfW + 0.042 * S), L.groundClearance + 0.08 * S, 0);
        chassisPivot.add(skirt, sillTrim);
    }

    // Asymmetric EV/Fuel Charging Flap on Left Rear Quarter
    const fuelFlap = makeMesh('fuel_charge_flap_l', makeRoundedBox(0.022 * S, 0.16 * S, 0.20 * S, 0.008 * S, 1, 2.5), matBody);
    fuelFlap.position.set(L.halfW - 0.002 * S, L.beltlineY - 0.18 * S, L.rearAxleZ - 0.18 * S);
    chassisPivot.add(fuelFlap);

    // Rear Diffuser, Silver Skid Plate, License Plate Recess, Dual Exhausts & Wiper
    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.97, 0.18 * S, 0.20 * S, 0.020 * S, 2, 2.5)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.08 * S, -L.halfL + 0.03 * S);
    const rearSkid = makeMesh('rear_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.11 * S, 0.12 * S, 0.014 * S, 2, 2.4)), matSkid);
    rearSkid.position.set(0, L.groundClearance + 0.055 * S, -L.halfL - 0.024 * S);

    const plateRecess = makeMesh('rear_plate_recess', makeRecessedPanel(0.46 * S, 0.20 * S, 0.06 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
    plateRecess.rotation.y = Math.PI;
    plateRecess.position.set(0, L.groundClearance + 0.34 * S, -L.halfL + 0.012 * S);
    const plateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.38 * S, 0.14 * S, 0.020 * S, 0.004 * S, 1, 2.5), matSkid);
    plateBacking.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.002 * S);
    chassisPivot.add(rearDiffuser, rearSkid, plateRecess, plateBacking);

    mountSurfaceDecal('rear_plate_decal', plateBacking, matPlate, [0.35 * S, 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const exhaustGeo = makeLatheProfile([[0, 0.02 * S], [0.036 * S, 0.02 * S], [0.044 * S, 0.15 * S], [0.034 * S, 0.15 * S], [0.034 * S, 0.05 * S], [0, 0.05 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.075 * S, -L.halfL - 0.045 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Greenhouse, Openable Doors, Side Mirrors & Full LHD Interior
    const gh = buildVehicleGreenhouse('cuv_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, matSideEmblem, [0.22 * S, 0.068 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045,
            offsetUV: [side === 'l' ? 0.18 * S : -0.18 * S, -0.12 * S], parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Panoramic Sunroof, Rear Roof Spoiler, Shark-Fin Antenna & Rear Wiper
    const roofSpanZ = L.frontTopZ - L.rearTopZ;
    const sunroof = makeMesh('panoramic_sunroof', makeRoundedBox(L.width * 0.58, 0.020 * S, roofSpanZ * 0.62, 0.008 * S, 1, 2.6), matSunroof);
    sunroof.position.set(0, L.roofY + 0.008 * S, (L.frontTopZ + L.rearTopZ) * 0.5 + 0.08 * S);

    const rearSpoiler = makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.74, 0.055 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matTrim);
    rearSpoiler.position.set(0, L.roofY + 0.012 * S, L.rearTopZ - 0.06 * S);
    rearSpoiler.rotation.x = -0.14;

    const finPts = [[-0.085 * S, 0], [0.105 * S, 0], [-0.035 * S, 0.082 * S], [-0.090 * S, 0.072 * S]];
    const sharkFin = makeMesh('shark_fin_antenna', makeBeveledExtrude(finPts, 0.032 * S, 0.007 * S, { axis: 'x', bevelSegments: 2 }), matTrim);
    sharkFin.position.set(0, L.roofY + 0.006 * S, L.rearTopZ + 0.18 * S);

    const wiperArm = makeMesh('rear_wiper_arm', makeRoundedBox(0.26 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5), matTrim);
    wiperArm.position.set(0.11 * S, L.beltlineY + 0.055 * S, L.rearBotZ - 0.035 * S);
    wiperArm.rotation.z = 0.08;
    chassisPivot.add(sunroof, rearSpoiler, sharkFin, wiperArm);

    // Optional Structural Roof Rack + Asymmetric Touring Cargo Box
    if (hasRoofRack) {
        const railLen = roofSpanZ * 0.80;
        const railMidZ = (L.frontTopZ + L.rearTopZ) * 0.5 + 0.02 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railX = sgn * (L.width * 0.34);
            const rail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.042 * S, 0.036 * S, railLen, 0.010 * S, 1, 2.5), matSkid);
            rail.position.set(railX, L.roofY + 0.072 * S, railMidZ);
            chassisPivot.add(rail);
            for (const [idx, zOff] of [-0.36, 0.36].entries()) {
                const foot = makeMesh(`roof_rail_foot_${tag}_${idx}`, makeRoundedBox(0.048 * S, 0.076 * S, 0.09 * S, 0.010 * S, 1, 2.5), matTrim);
                foot.position.set(railX, L.roofY + 0.036 * S, railMidZ + railLen * zOff);
                chassisPivot.add(foot);
            }
        }
        const barSpanX = L.width * 0.68;
        const barFrontZ = railMidZ + railLen * 0.26;
        const barRearZ = railMidZ - railLen * 0.24;
        for (const [tag, bz] of [['f', barFrontZ], ['r', barRearZ]]) {
            const bar = makeMesh(`roof_crossbar_${tag}`, makeRoundedBox(barSpanX, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5), matTrim);
            bar.position.set(0, L.roofY + 0.098 * S, bz);
            chassisPivot.add(bar);
        }
        const boxBase = makeMesh('roof_cargo_box_base', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.09 * S, 1.18 * S, 0.028 * S, 2, 2.4)), matTrim);
        boxBase.position.set(-0.28 * S, L.roofY + 0.148 * S, railMidZ + 0.04 * S);
        const boxLid = makeMesh('roof_cargo_box_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.14 * S, 1.14 * S, 0.042 * S, 2, 2.4, 0.84)), matRoofBox);
        boxLid.position.set(-0.28 * S, L.roofY + 0.242 * S, railMidZ + 0.04 * S);
        const boxClasp = makeMesh('roof_cargo_clasp', makeRoundedBox(0.032 * S, 0.045 * S, 0.12 * S, 0.008 * S, 1, 2.5), matChrome);
        boxClasp.position.set(-0.55 * S, L.roofY + 0.185 * S, railMidZ + 0.04 * S);
        chassisPivot.add(boxBase, boxLid, boxClasp);
    }

    // Split DRL Headlights, Fog Pods & Full-Width Crossover Rear Lightbar
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drl = makeMesh(`front_drl_strip_${tag}`, makeRoundedBox(0.34 * S, 0.034 * S, 0.038 * S, 0.008 * S, 1, 2.6), matLight, false);
        drl.position.set(sgn * 0.65 * S, L.beltlineY - 0.13 * S, L.halfL + 0.006 * S);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.67 * S, L.beltlineY - 0.25 * S, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.082 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.67 * S, L.beltlineY - 0.25 * S, L.halfL + 0.014 * S);

        const fogBezel = makeMesh(`fog_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.09 * S, 0.06 * S, 0.016 * S, 0.026 * S, 0.006 * S), matTrim);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.16 * S, L.halfL - 0.006 * S);
        const fogLens = makeMesh(`fog_lens_${tag}`, makeRoundedBox(0.10 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.6), matLight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.16 * S, L.halfL + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.14 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.14 * S, -L.halfL - 0.016 * S);

        chassisPivot.add(drl, hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens);
    }

    const rearBar = makeMesh('rear_lightbar_bridge', makeRoundedBox(0.96 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    rearBar.position.set(0, L.beltlineY - 0.14 * S, -L.halfL - 0.014 * S);
    chassisPivot.add(rearBar);

    // Fender Flares, Suspension Struts, Steering Pivots & 4 Alloy Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`control_arm_${axleTag}${side}`, [sgn * 0.36 * S, L.groundClearance + 0.16 * S, zPos], [sgn * (L.trackHalfW - 0.12 * S), L.rWheel, zPos], 0.026 * S, matSkid, { parent: chassisPivot });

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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_cargo_slot', chassisPivot, [0.28 * S, L.roofY + (hasRoofRack ? 0.12 : 0.02) * S, -0.32 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(chassisPivot, { name: 'col_crossover_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
// Asset: utility_cherry_picker_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Aerial Lift

export const meta = {
    id: 'utility_cherry_picker_truck',
    name: 'Utility Cherry Picker Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_boom', 'elevated_work_platform'],
    sceneTags: ['vehicle', 'truck', 'utility', 'cherry_picker', 'construction', 'aerial_lift', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_amber', options: ['municipal_amber', 'power_grid_white', 'forestry_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomExtension: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal Service', values: { colorway: 'municipal_amber', accentColor: '', boomExtension: 0.35, hasOutriggers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Transit', values: { colorway: 'power_grid_white', accentColor: '', boomExtension: 0.0, hasOutriggers: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Aerial Reach', values: { colorway: 'municipal_amber', accentColor: '', boomExtension: 0.95, hasOutriggers: true, openAmount: 0.6, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Line Repair', values: { colorway: 'power_grid_white', accentColor: '#FF9E2C', boomExtension: 0.5, hasOutriggers: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forestry Crew Open', values: { colorway: 'forestry_olive', accentColor: '#FFD166', boomExtension: 0.65, hasOutriggers: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['power_line_transformer_pole', 'roadwork_traffic_barrier_set', 'construction_site_generator', 'utility_lineworker_crew'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_amber', 'power_grid_white', 'forestry_olive'], 'municipal_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.35);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomExtension, hasOutriggers, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_amber: {
            body: '#E89B24', boom: '#F2B830', trim: '#282E38',
            bed: '#3D4552', bucket: '#EEF3F7', rim: '#C4CFD9',
            caliper: '#D9483B', beacon: '#FF9E2C', stripe: '#1F242C'
        },
        power_grid_white: {
            body: '#EDF2F7', boom: '#F59E0B', trim: '#252B36',
            bed: '#374151', bucket: '#F8FAFC', rim: '#B8C4D0',
            caliper: '#E07A22', beacon: '#FF9E2C', stripe: '#1D4ED8'
        },
        forestry_olive: {
            body: '#4A6B49', boom: '#E2A72E', trim: '#24292E',
            bed: '#38403A', bucket: '#EFECE3', rim: '#AEB7BE',
            caliper: '#C95A2B', beacon: '#FFD166', stripe: '#2B3A2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        boomExtension,
        hasOutriggers,
        length: 4.68 * S,
        width: 2.04 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.22 * S,
        roofY: 2.08 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        frontAxleZ: 1.54 * S,
        rearAxleZ: -1.32 * S,
        trackHalfW: 0.88 * S,
        doorFrontZ: 1.06 * S,
        doorRearZ: 0.16 * S,
        doorBotY: 0.46 * S,
        cabRearBotZ: -0.02 * S,
        cabRearTopZ: 0.06 * S,
        bedFrontZ: -0.06 * S,
        bedRearZ: -2.32 * S,
        deckY: 1.24 * S,
        turretZ: -1.16 * S,
        trunnionH: 0.62 * S,
        outerBoomLen: 1.48 * S,
        innerBoomLen: 1.26 * S,
        maxTeleSlide: 1.08 * S,
        boomPitchRad: -(0.28 + boomExtension * 0.44),
        rTurretRing: 0.42 * S,
        rBeacon: 0.065 * S,
        rPad: 0.16 * S
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.24, rl.armorOrPaint), metalness: 0.14,
        hdrClearcoat: 0.65, weathering: roleProfile.weatheringPreset
    });
    const matBoom = makeMat('mat_boom_paint', 'primary_surface', {
        color: pal.boom, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.50
    });
    const matBucket = makeMat('mat_bucket_fiberglass', 'cloth_accent', {
        color: pal.bucket, roughness: 0.42, metalness: 0.04
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matBed = makeMat('mat_bed_steel', 'secondary_trim', {
        color: pal.bed, roughness: 0.62, metalness: 0.36, hdrMetalness: 0.68, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: rl.rubberTire || 0.88, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D5DEE7', roughness: rl.chromePiston || 0.18, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCone = makeMat('mat_safety_cone', 'cloth_accent', {
        color: '#F25C2A', roughness: 0.48, metalness: 0.02
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: rl.glassCanopy || 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('decal_utility_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.68, w, h * 0.24);
        ctx.fillStyle = '#F5B82E';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 56, h * 0.68);
            ctx.lineTo(i * 56 + 26, h * 0.68);
            ctx.lineTo(i * 56 + 8, h * 0.92);
            ctx.lineTo(i * 56 - 18, h * 0.92);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(24, 24, w - 48, h * 0.36);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUNICIPAL UTILITY · 07', w * 0.5, 24 + h * 0.18, w - 72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const rearDecalMat = makeCanvasDecal('decal_utility_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5B82E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E24';
        for (let i = -4; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 68, 0);
            ctx.lineTo(i * 68 + 32, 0);
            ctx.lineTo(i * 68 - 22, h);
            ctx.lineTo(i * 68 - 54, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(76, 48, w - 152, h - 96);
        ctx.strokeStyle = '#F5B82E';
        ctx.lineWidth = 8;
        ctx.strokeRect(76, 48, w - 152, h - 96);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERIAL LIFT · KEEP CLEAR', w * 0.5, h * 0.5, w - 180);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_boom_paint) matByName.mat_boom_paint.color.set(p.boom);
        if (matByName.mat_bucket_fiberglass) matByName.mat_bucket_fiberglass.color.set(p.bucket);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.40);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, hoodLength: 1.16 * S, trunkSlopeDrop: 0.0, trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.42 * S, 0.09 * S, 0.032 * S, 0.052 * S, 0.010 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.01 * S);
    const grilleBarGeo = makeRoundedBox(L.width * 0.48, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`grille_slat_${i + 1}`, grilleBarGeo, matChrome);
        bar.position.set(0, L.groundClearance + (0.41 + i * 0.11) * S, L.length * 0.5 + 0.014 * S);
        chassisPivot.add(bar);
    }
    grilleBarGeo.dispose();

    const rearBumper = makeMesh('rear_bumper_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matBed);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.05 * S);
    const towPintle = makeMesh('rear_tow_pintle', makeRoundedBox(0.18 * S, 0.16 * S, 0.14 * S, 0.02 * S, 2, 2.4), matChrome);
    towPintle.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.20 * S);
    chassisPivot.add(frontBumper, grille, rearBumper, towPintle);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.78 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const step = makeMesh(`cab_step_${side}`, makeRoundedBox(0.16 * S, 0.055 * S, 0.84 * S, 0.012 * S, 2, 2.4), matBed);
        step.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(step);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: 0.46 * S, hudColor: beaconHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.50 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.09 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.016 * S);

        const mudflap = makeMesh(`mudflap_${tag}`, makeRoundedBox(0.36 * S, 0.34 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.09 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }

    const beaconBarBase = makeMesh('roof_beacon_base', makeRoundedBox(1.16 * S, 0.055 * S, 0.24 * S, 0.012 * S, 2, 2.4), matTrim);
    beaconBarBase.position.set(0, L.roofY + 0.038 * S, 0.42 * S);
    chassisPivot.add(beaconBarBase);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.94, 0.075 * S], [L.rBeacon * 0.62, 0.115 * S], [0, 0.125 * S]], 12);
    for (const sgn of [-1, 1]) {
        const dome = makeMesh(`roof_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconDomeGeo, matBeacon, false);
        dome.position.set(sgn * 0.42 * S, L.roofY + 0.058 * S, 0.42 * S);
        chassisPivot.add(dome);
    }
    beaconDomeGeo.dispose();

    const bedLen = L.bedFrontZ - L.bedRearZ;
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedDeckMesh = markNamedPart(makeMesh('utility_bed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.10 * S, bedLen, 0.014 * S, 2, 2.4)), matBed));
    bedDeckMesh.position.set(0, L.deckY - 0.03 * S, bedCenterZ);
    chassisPivot.add(bedDeckMesh);

    const rearFascia = makeMesh('rear_bed_fascia', makeRoundedBox(L.width * 0.94, 0.36 * S, 0.08 * S, 0.012 * S, 2, 2.4), matBed);
    rearFascia.position.set(0, L.deckY - 0.24 * S, L.bedRearZ + 0.02 * S);
    chassisPivot.add(rearFascia);
    mountSurfaceDecal('decal_rear_chevron', rearFascia, rearDecalMat, [0.98 * S, 0.26 * S], { face: '-z', surfaceOffset: 0.0045 });

    const sideCabinetZ = [-0.46 * S, -2.02 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const faceDir = sgn > 0 ? '+x' : '-x';
        for (const [idx, cz] of sideCabinetZ.entries()) {
            const cabW = idx === 0 ? 0.68 * S : 0.48 * S;
            const locker = makeMesh(`tool_locker_${side}_${idx + 1}`, makeRecessedPanel(0.16 * S, 0.54 * S, cabW, 0.028 * S, 0.034 * S, 0.008 * S, { upAxis: faceDir }), matBody);
            locker.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.54 * S, cz);
            const latch = makeMesh(`locker_latch_${side}_${idx + 1}`, makeRoundedBox(0.024 * S, 0.075 * S, 0.055 * S, 0.005 * S, 1, 2.4), matChrome);
            latch.position.set(sgn * (L.width * 0.5 + 0.052 * S), L.groundClearance + 0.56 * S, cz);
            chassisPivot.add(locker, latch);
        }
        const sideDecalHost = makeMesh(`bed_side_panel_${side}`, makeRoundedBox(0.06 * S, 0.26 * S, 1.32 * S, 0.008 * S, 2, 2.4), matBody);
        sideDecalHost.position.set(sgn * (L.width * 0.49), L.deckY + 0.14 * S, bedCenterZ);
        chassisPivot.add(sideDecalHost);
        mountSurfaceDecal(`decal_side_${side}`, sideDecalHost, sideDecalMat, [1.14 * S, 0.22 * S], { face: faceDir, surfaceOffset: 0.0045 });
    }

    const gantryL = makeStrutBetween('boom_cradle_post_l', [0.46 * S, L.deckY - 0.02 * S, -0.10 * S], [0.46 * S, L.roofY + 0.12 * S, -0.10 * S], 0.036 * S, matTrim, { parent: chassisPivot });
    const gantryR = makeStrutBetween('boom_cradle_post_r', [-0.46 * S, L.deckY - 0.02 * S, -0.10 * S], [-0.46 * S, L.roofY + 0.12 * S, -0.10 * S], 0.036 * S, matTrim, { parent: chassisPivot });
    const gantryCross = makeStrutBetween('boom_cradle_cross', [-0.46 * S, L.roofY + 0.10 * S, -0.10 * S], [0.46 * S, L.roofY + 0.10 * S, -0.10 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    void gantryL; void gantryR; void gantryCross;

    // Hero Asymmetry: Left side utility ladder + Right side safety cone rack & whip antenna
    const ladderX = L.width * 0.5 + 0.085 * S;
    makeStrutBetween('side_ladder_rail_top', [ladderX, L.deckY + 0.24 * S, -0.22 * S], [ladderX, L.deckY + 0.24 * S, -2.14 * S], 0.018 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('side_ladder_rail_bot', [ladderX, L.deckY - 0.02 * S, -0.22 * S], [ladderX, L.deckY - 0.02 * S, -2.14 * S], 0.018 * S, matChrome, { parent: chassisPivot });
    for (let i = 0; i < 6; i++) {
        const rz = (-0.36 - i * 0.32) * S;
        makeStrutBetween(`side_ladder_rung_${i + 1}`, [ladderX, L.deckY - 0.02 * S, rz], [ladderX, L.deckY + 0.24 * S, rz], 0.012 * S, matChrome, { parent: chassisPivot });
    }
    for (const bz of [-0.42 * S, -1.94 * S]) {
        makeStrutBetween(`ladder_mount_${bz > -1 ? 'f' : 'r'}`, [L.width * 0.47, L.deckY + 0.12 * S, bz], [ladderX, L.deckY + 0.12 * S, bz], 0.018 * S, matTrim, { parent: chassisPivot });
    }

    const radioMast = makeStrutBetween('cab_radio_antenna', [-L.width * 0.44, L.beltlineY - 0.04 * S, 0.96 * S], [-L.width * 0.48, L.roofY + 0.58 * S, 0.88 * S], [0.010 * S, 0.005 * S], matTrim, { parent: chassisPivot });
    void radioMast;

    const controlBox = makeMesh('bed_hydraulic_console', makeRecessedPanel(0.14 * S, 0.34 * S, 0.32 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    controlBox.position.set(-L.width * 0.49, L.deckY + 0.26 * S, -0.34 * S);
    chassisPivot.add(controlBox);

    if (L.hasOutriggers) {
        const coneGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.022 * S], [0.075 * S, 0.03 * S], [0.022 * S, 0.36 * S], [0, 0.36 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const cone = makeMesh(`safety_cone_${i + 1}`, coneGeo, matCone);
            cone.position.set(-0.68 * S, L.deckY + (0.02 + i * 0.065) * S, -2.02 * S);
            chassisPivot.add(cone);
        }
        coneGeo.dispose();

        const deployed = L.boomExtension >= 0.25;
        const outReachX = deployed ? 0.54 * S : 0.08 * S;
        const jackDropY = deployed ? L.groundClearance + 0.18 * S : 0.12 * S;
        const padGeo = makeLatheProfile([[0, 0], [L.rPad, 0], [L.rPad, 0.035 * S], [L.rPad * 0.72, 0.055 * S], [0, 0.055 * S]], 12);

        for (const [zTag, oz] of [['f', -0.22 * S], ['r', -2.08 * S]]) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const housing = makeMesh(`outrigger_box_${zTag}${side}`, makeRoundedBox(0.32 * S, 0.20 * S, 0.22 * S, 0.014 * S, 2, 2.4), matTrim);
                housing.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.20 * S, oz);
                const beam = makeMesh(`outrigger_beam_${zTag}${side}`, makeRoundedBox(0.28 * S + outReachX, 0.13 * S, 0.14 * S, 0.012 * S, 2, 2.4), matBoom);
                beam.position.set(sgn * (L.width * 0.44 + outReachX * 0.5), L.groundClearance + 0.20 * S, oz);

                const legX = sgn * (L.width * 0.5 + outReachX + 0.04 * S);
                const legTopY = L.groundClearance + 0.30 * S;
                const legBotY = Math.max(0.035 * S, legTopY - jackDropY - 0.16 * S);
                makeStrutBetween(`outrigger_jack_${zTag}${side}`, [legX, legTopY, oz], [legX, legBotY + 0.03 * S, oz], 0.052 * S, matTrim, { parent: chassisPivot });
                makeStrutBetween(`outrigger_rod_${zTag}${side}`, [legX, legBotY + 0.14 * S, oz], [legX, legBotY, oz], 0.032 * S, matChrome, { parent: chassisPivot });

                const pad = makeMesh(`outrigger_pad_${zTag}${side}`, padGeo, matBed);
                pad.position.set(legX, legBotY - 0.025 * S, oz);
                chassisPivot.add(housing, beam, pad);
            }
        }
        padGeo.dispose();
    }

    // ---- Articulated Cherry Picker Turret, Telescoping Boom & Self-Leveling Bucket ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rTurretRing, -0.02 * S], [L.rTurretRing, 0.14 * S],
        [L.rTurretRing * 0.86, 0.18 * S], [L.rTurretRing * 0.82, 0.28 * S], [0, 0.28 * S]
    ], 18);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', slewRingGeo, matTrim));
    turretPivot.add(slewPedestal);
    slewRingGeo.dispose();

    const turretDeck = makeMesh('turret_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.12 * S, 0.78 * S, 0.016 * S, 2, 2.4)), matBoom);
    turretDeck.position.set(0, 0.30 * S, -0.06 * S);
    const counterweight = makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.36 * S, 0.30 * S, 0.024 * S, 2, 2.4)), matTrim);
    counterweight.position.set(0, 0.46 * S, -0.34 * S);
    turretPivot.add(turretDeck, counterweight);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, 0.48 * S, 0.014 * S, 2, 2.4)), matBoom);
        cheek.position.set(sgn * 0.20 * S, 0.50 * S, -0.04 * S);
        turretPivot.add(cheek);
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.trunnionH, -0.06 * S], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 8] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPitchRad, 0, 0] });

    const boomPin = makeStrutBetween('boom_trunnion_pin', [-0.26 * S, 0, 0], [0.26 * S, 0, 0], 0.048 * S, matChrome, { parent: boomHost });
    void boomPin;

    const outerBoomMesh = markNamedPart(makeMesh('boom_outer_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.26 * S, L.outerBoomLen, 0.022 * S, 2, 2.4)), matBoom));
    outerBoomMesh.position.set(0, 0, L.outerBoomLen * 0.5 - 0.10 * S);
    const boomCollar = makeMesh('boom_tip_collar', makeRoundedBox(0.30 * S, 0.30 * S, 0.14 * S, 0.016 * S, 2, 2.4), matTrim);
    boomCollar.position.set(0, 0, L.outerBoomLen - 0.12 * S);
    const hoseTrack = makeMesh('boom_hose_track', makeRoundedBox(0.06 * S, 0.10 * S, L.outerBoomLen * 0.86, 0.010 * S, 1, 2.4), matTrim);
    hoseTrack.position.set(0.16 * S, 0.03 * S, L.outerBoomLen * 0.48);
    boomHost.add(outerBoomMesh, boomCollar, hoseTrack);

    buildTelescopingPiston(
        'boom_lift_piston',
        turretPivot, [0, 0.32 * S, 0.24 * S],
        boomHost, [0, -0.10 * S, 0.92 * S],
        [0.052 * S, 0.032 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomHost, [0, 0, L.outerBoomLen - 0.16 * S], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.maxTeleSlide] }, defaultOpenRatio: L.boomExtension
    }));
    const boomTeleHost = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, L.boomExtension * L.maxTeleSlide] });

    const innerBoomMesh = markNamedPart(makeMesh('boom_inner_fiberglass', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, L.innerBoomLen + 0.32 * S, 0.018 * S, 2, 2.4)), matBucket));
    innerBoomMesh.position.set(0, 0, L.innerBoomLen * 0.5 - 0.16 * S);
    const jibHead = makeMesh('boom_jib_knuckle', makeRoundedBox(0.24 * S, 0.22 * S, 0.20 * S, 0.020 * S, 2, 2.4), matTrim);
    jibHead.position.set(0, 0, L.innerBoomLen);
    boomTeleHost.add(innerBoomMesh, jibHead);

    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomTeleHost, [0, 0, L.innerBoomLen + 0.04 * S], {
        role: 'bucket_level', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 75] }
    }));
    const bucketHost = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [-L.boomPitchRad, 0, 0] });

    const bW = 0.86 * S;
    const bH = 0.88 * S;
    const bD = 0.72 * S;
    const bThick = 0.055 * S;
    const bZ = 0.40 * S;
    const bY = 0.28 * S;

    const bucketFloor = markNamedPart(makeMesh('bucket_floor', makeRoundedBox(bW, 0.07 * S, bD, 0.014 * S, 2, 2.4), matBucket));
    bucketFloor.position.set(0, bY - bH * 0.5, bZ);
    const bucketFront = makeMesh('bucket_wall_front', makeRoundedBox(bW, bH, bThick, 0.014 * S, 2, 2.4), matBucket);
    bucketFront.position.set(0, bY, bZ + bD * 0.5 - bThick * 0.5);
    const bucketBack = makeMesh('bucket_wall_back', makeRoundedBox(bW, bH, bThick, 0.014 * S, 2, 2.4), matBucket);
    bucketBack.position.set(0, bY, bZ - bD * 0.5 + bThick * 0.5);
    const bucketSideL = makeMesh('bucket_wall_l', makeRoundedBox(bThick, bH, bD - bThick * 1.4, 0.014 * S, 2, 2.4), matBucket);
    bucketSideL.position.set(bW * 0.5 - bThick * 0.5, bY, bZ);
    const bucketSideR = makeMesh('bucket_wall_r', makeRoundedBox(bThick, bH, bD - bThick * 1.4, 0.014 * S, 2, 2.4), matBucket);
    bucketSideR.position.set(-bW * 0.5 + bThick * 0.5, bY, bZ);
    const bucketLip = makeMesh('bucket_safety_lip', makeRoundedBox(bW + 0.05 * S, 0.075 * S, bD + 0.05 * S, 0.018 * S, 2, 2.4), matBoom);
    bucketLip.position.set(0, bY + bH * 0.5 + 0.01 * S, bZ);
    const bucketBracket = makeMesh('bucket_yoke_bracket', makeRoundedBox(0.32 * S, 0.24 * S, 0.16 * S, 0.016 * S, 2, 2.4), matTrim);
    bucketBracket.position.set(0, 0.0, 0.04 * S);
    const bucketControls = makeMesh('bucket_joystick_panel', makeRoundedBox(0.26 * S, 0.12 * S, 0.18 * S, 0.014 * S, 2, 2.4), matTrim);
    bucketControls.position.set(0.22 * S, bY + bH * 0.5 + 0.08 * S, bZ + bD * 0.42);
    const bucketLamp = makeMesh('bucket_work_lamp', makeRoundedBox(0.16 * S, 0.10 * S, 0.08 * S, 0.012 * S, 1, 2.4), matHeadlight, false);
    bucketLamp.position.set(-0.24 * S, bY + bH * 0.5 + 0.08 * S, bZ + bD * 0.52);

    bucketHost.add(bucketFloor, bucketFront, bucketBack, bucketSideL, bucketSideR, bucketLip, bucketBracket, bucketControls, bucketLamp);

    // ---- Heavy-Duty Wheels, Steering Knuckles & Axles ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.44 * S, 0.46 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', bucketHost, [0, bY + 0.02 * S, bZ], [0, 0, 0], { accepts: ['character_rider', 'tool', 'prop_small'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.06 * S, -0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([lowerChassisMesh, gh.group, bedDeckMesh], { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_aerial_boom', type: 'box', parentNode: boomHost,
        center: [0, 0, (L.outerBoomLen + L.innerBoomLen * 0.5) * 0.5],
        halfExtents: [0.18 * S, 0.18 * S, (L.outerBoomLen + L.innerBoomLen * 0.6) * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_aerial_bucket', type: 'box', parentNode: bucketHost,
        center: [0, bY, bZ], halfExtents: [bW * 0.52, bH * 0.52, bD * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
// Asset: farm_tractor | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Stylized heavy-duty utility farm tractor with enclosed cab, openable doors, optional articulated front loader, and 3-point rear hitch.

export const meta = {
    id: 'farm_tractor',
    name: 'Utility Farm Tractor',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_loader'],
    sceneTags: ['vehicle', 'tractor', 'farm', 'agriculture', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_green', options: ['heritage_green', 'harvest_red', 'orchard_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseLength: { type: 'number', group: 'proportion', default: 2.30, min: 2.05, max: 2.55, step: 0.05 },
        hasFrontLoader: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Loader Tractor',
            values: { colorway: 'heritage_green', accentColor: '', wheelbaseLength: 2.30, hasFrontLoader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Orchard Utility',
            values: { colorway: 'orchard_blue', accentColor: '', wheelbaseLength: 2.05, hasFrontLoader: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Loader Open',
            values: { colorway: 'harvest_red', accentColor: '', wheelbaseLength: 2.55, hasFrontLoader: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Harvest Rig',
            values: { colorway: 'heritage_green', accentColor: '#FF9E2C', wheelbaseLength: 2.35, hasFrontLoader: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Row-Crop Tractor',
            values: { colorway: 'harvest_red', accentColor: '#00E5FF', wheelbaseLength: 2.30, hasFrontLoader: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['farm_hay_trailer', 'farm_red_barn', 'farm_grain_silo', 'farm_wooden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_green', 'harvest_red', 'orchard_blue'], 'heritage_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 2.05, 2.55, 2.30);
    const hasFrontLoader = options.hasFrontLoader !== undefined ? Boolean(options.hasFrontLoader) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseLength, hasFrontLoader, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_green: { body: '#2E7D32', stripe: '#F2C94C', rim: '#F2C94C', chassis: '#2B313A', beacon: '#FF9E2C', badge: 'AGRO-750' },
        harvest_red: { body: '#C93B4B', stripe: '#EEF5FB', rim: '#D8DFE6', chassis: '#262B33', beacon: '#FF9E2C', badge: 'FIELD-900' },
        orchard_blue: { body: '#2F6FD6', stripe: '#EEF5FB', rim: '#EEF5FB', chassis: '#252B34', beacon: '#FF9E2C', badge: 'VALLEY-620' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_green;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const rearAxleZ = -0.94 * S;
    const wheelbase = wheelbaseLength * S;
    const frontAxleZ = rearAxleZ + wheelbase;
    const midZ = (frontAxleZ + rearAxleZ) * 0.5;
    const hoodRearZ = 0.46 * S;
    const hoodFrontZ = frontAxleZ + 0.34 * S;
    const hoodLen = hoodFrontZ - hoodRearZ;

    const L = strictLayout({
        S,
        wheelbase,
        rearAxleZ,
        frontAxleZ,
        midZ,
        chassisLen: wheelbase + 0.72 * S,
        rWheelF: 0.44 * S,
        tireWF: 0.28 * S,
        trackHalfWF: 0.78 * S,
        rWheelR: 0.78 * S,
        tireWR: 0.46 * S,
        trackHalfWR: 0.88 * S,
        groundClearance: 0.44 * S,
        hoodW: 0.84 * S,
        hoodRearZ,
        hoodFrontZ,
        hoodLen,
        hoodMidZ: (hoodRearZ + hoodFrontZ) * 0.5,
        hoodBotY: 0.96 * S,
        hoodTopY: 1.60 * S,
        cabFloorY: 0.96 * S,
        cabBeltY: 1.54 * S,
        roofY: 2.38 * S,
        cabHalfW: 0.60 * S,
        roofHalfW: 0.54 * S,
        doorFrontZ: 0.46 * S,
        doorRearZ: -0.14 * S,
        cabRearZ: -0.88 * S,
        boomPivotY: 1.48 * S,
        boomPivotZ: 0.56 * S,
        boomHalfW: 0.52 * S,
        boomReachZ: hoodLen + 0.78 * S
    });

    const matBody = makeMat('mat_tractor_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_tractor_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.62, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tractor_trim', 'secondary_trim', {
        color: '#232830', roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matTire = makeMat('mat_tractor_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tractor_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_tractor_hub', 'metal_hardware', {
        color: '#5A626E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tractor_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tractor_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_tractor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tractor_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tractor_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tractor_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('mat_tractor_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, Math.round(h * 0.38), w - 32, Math.round(h * 0.24));
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(16, Math.round(h * 0.64), w - 32, Math.round(h * 0.09));
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badge, w - 34, Math.round(h * 0.50), w - 90);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.08 });

    const matSmvDecal = makeCanvasDecal('mat_tractor_smv_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 18);
        ctx.lineTo(w - 18, h - 22);
        ctx.lineTo(18, h - 22);
        ctx.closePath();
        ctx.fillStyle = '#D92B2B';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w - 58, h - 50);
        ctx.lineTo(58, h - 50);
        ctx.closePath();
        ctx.fillStyle = '#FF7A1A';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.05 });

    const matDashDecal = makeCanvasDecal('mat_tractor_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        const centers = [w * 0.24, w * 0.50, w * 0.76];
        const radii = [h * 0.32, h * 0.38, h * 0.32];
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(centers[i], h * 0.52, radii[i], 0, Math.PI * 2);
            ctx.fillStyle = '#0B0E12';
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#6D7A89';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(centers[i], h * 0.52);
            ctx.lineTo(centers[i] + radii[i] * 0.65, h * 0.52 - radii[i] * 0.45);
            ctx.lineWidth = 4;
            ctx.strokeStyle = i === 1 ? '#FF6B35' : '#00E5FF';
            ctx.stroke();
        }
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RPM   2200   PTO', w * 0.5, h * 0.16, w - 32);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.20, metalness: 0.05,
        emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.18, nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tractor_body) matByName.mat_tractor_body.color.set(p.body);
        if (matByName.mat_tractor_rim) matByName.mat_tractor_rim.color.set(p.rim);
        if (matByName.mat_tractor_chassis) matByName.mat_tractor_chassis.color.set(p.chassis);
        if (matByName.mat_tractor_beacon) {
            matByName.mat_tractor_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tractor_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_tractor_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Lower Engine Spine & Arch-Cutout Frame
    const frameGeo = makeWheelWellChassis({
        length: L.chassisLen,
        width: L.hoodW,
        groundClearance: L.groundClearance,
        beltlineY: L.hoodBotY + 0.08 * S,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.04 * S,
        axles: [
            { z: L.frontAxleZ - L.midZ, wheelRadius: L.rWheelF, clearance: 0.06 * S, tireWidth: L.tireWF },
            { z: L.rearAxleZ - L.midZ, wheelRadius: L.rWheelR, clearance: 0.06 * S, tireWidth: L.tireWR }
        ]
    });
    const frameMesh = markNamedPart(makeMesh('tractor_lower_frame', frameGeo, matChassis));
    frameMesh.position.set(0, 0, L.midZ);
    chassisPivot.add(frameMesh);
    frameGeo.dispose();

    // 2. Sculpted Engine Hood / Bonnet, Nose Grille & Front Weights
    const hoodMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.96, L.hoodTopY - L.hoodBotY, L.hoodLen, 0.085 * S, { segments: 2, smoothness: 2.4, taper: 0.88 }));
    const hoodMain = markNamedPart(makeMesh('tractor_engine_hood', hoodMainGeo, matBody));
    hoodMain.position.set(0, (L.hoodBotY + L.hoodTopY) * 0.5, L.hoodMidZ);
    chassisPivot.add(hoodMain);

    const hoodCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.78, 0.10 * S, L.hoodLen * 0.92, 0.04 * S, 2, 2.4));
    const hoodCap = makeMesh('tractor_hood_crown', hoodCapGeo, matBody);
    hoodCap.position.set(0, L.hoodTopY + 0.025 * S, L.hoodMidZ - 0.02 * S);
    chassisPivot.add(hoodCap);

    mountSurfaceDecal('hood_stripe_l', hoodMain, matHoodDecal, [L.hoodLen * 0.82, 0.24 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S] });
    mountSurfaceDecal('hood_stripe_r', hoodMain, matHoodDecal, [L.hoodLen * 0.82, 0.24 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S] });

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`hood_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.06 * S, 0.22 * S, L.hoodLen * 0.44, 0.02 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * (L.hoodW * 0.465), L.hoodBotY + 0.20 * S, L.hoodMidZ + 0.10 * S);
        chassisPivot.add(vent);
    }

    const grille = markNamedPart(makeMesh('tractor_front_grille', makeRecessedPanel(L.hoodW * 0.72, 0.44 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.01 * S), matTrim));
    grille.position.set(0, L.hoodBotY + 0.30 * S, L.hoodFrontZ - 0.01 * S);
    chassisPivot.add(grille);

    const noseBadge = makeMesh('tractor_nose_badge', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.4), matBrass);
    noseBadge.position.set(0, L.hoodTopY - 0.07 * S, L.hoodFrontZ + 0.015 * S);
    chassisPivot.add(noseBadge);

    const bumperBar = makeMesh('tractor_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 1.12, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matChassis);
    bumperBar.position.set(0, L.groundClearance + 0.24 * S, L.hoodFrontZ + 0.08 * S);
    chassisPivot.add(bumperBar);

    const weightGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.20 * S, 0.014 * S, 1, 2.4);
    for (let i = -2; i <= 2; i++) {
        const wPlate = makeMesh(`front_weight_${i + 3}`, weightGeo, matChassis);
        wPlate.position.set(i * 0.11 * S, L.groundClearance + 0.25 * S, L.hoodFrontZ + 0.18 * S);
        chassisPivot.add(wPlate);
    }
    weightGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.16 * S, 0.12 * S, 0.08 * S, 0.018 * S, 0.035 * S, 0.008 * S), matTrim);
        hlPod.position.set(sgn * 0.24 * S, L.hoodTopY - 0.16 * S, L.hoodFrontZ + 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.24 * S, L.hoodTopY - 0.16 * S, L.hoodFrontZ + 0.036 * S);
        chassisPivot.add(hlPod, hlLens);
    }

    // 3. Cab Floor Tub, Greenhouse, Openable Doors, Mirrors & Operator Station
    const cabTub = markNamedPart(makeMesh('tractor_cab_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2.0, 0.14 * S, L.doorFrontZ - L.cabRearZ + 0.04 * S, 0.03 * S, 2, 2.4)), matChassis));
    cabTub.position.set(0, L.cabFloorY - 0.05 * S, (L.doorFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabTub);

    const cabBulkhead = makeMesh('tractor_cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.94, L.cabBeltY - L.cabFloorY, 0.12 * S, 0.02 * S, 2, 2.4)), matBody);
    cabBulkhead.position.set(0, (L.cabFloorY + L.cabBeltY) * 0.5, L.cabRearZ + 0.05 * S);
    chassisPivot.add(cabBulkhead);

    mountSurfaceDecal('rear_smv_sign', cabBulkhead, matSmvDecal, [0.34 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S] });

    const gh = buildVehicleGreenhouse('tractor_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.cabBeltY,
        roofY: L.roofY,
        cabinHalfW: L.cabHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.10 * S,
        roofThick: 0.11 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.cabFloorY + 0.04 * S,
            beltlineY: L.cabBeltY,
            bodyHalfW: L.cabHalfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Cab Roof Overhang Visor, Work Lights & Amber Beacon
    const roofCap = makeMesh('tractor_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.18, 0.08 * S, (L.doorFrontZ - L.cabRearZ) * 0.96, 0.03 * S, 2, 2.4)), matBody);
    roofCap.position.set(0, L.roofY + 0.055 * S, (L.doorFrontZ + L.cabRearZ) * 0.5 + 0.04 * S);
    chassisPivot.add(roofCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fWork = makeMesh(`roof_worklight_f_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.06 * S, 0.012 * S, 1, 2.4), matHeadlight, false);
        fWork.position.set(sgn * 0.36 * S, L.roofY + 0.04 * S, L.doorFrontZ - 0.05 * S);
        const rWork = makeMesh(`roof_worklight_r_${tag}`, makeRoundedBox(0.12 * S, 0.07 * S, 0.055 * S, 0.012 * S, 1, 2.4), matHeadlight, false);
        rWork.position.set(sgn * 0.34 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.06 * S);
        chassisPivot.add(fWork, rWork);
    }

    const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.062 * S, 0.05 * S], [0, 0.05 * S]], 12), matTrim);
    beaconBase.position.set(0.32 * S, L.roofY + 0.09 * S, L.cabRearZ + 0.30 * S);
    const beaconLens = makeMesh('roof_beacon_lens', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.11 * S], [0.03 * S, 0.14 * S], [0, 0.145 * S]], 12), matBeacon, false);
    beaconLens.position.set(0.32 * S, L.roofY + 0.135 * S, L.cabRearZ + 0.30 * S);
    chassisPivot.add(beaconBase, beaconLens);

    // Operator Station (Central Suspension Seat, Steering Column, Gauge Console, Joystick)
    const seatBase = makeMesh('operator_seat_pedestal', makeRoundedBox(0.30 * S, 0.20 * S, 0.32 * S, 0.02 * S, 1, 2.4), matChassis);
    seatBase.position.set(0, L.cabFloorY + 0.11 * S, -0.34 * S);
    const seatCushion = makeMesh('operator_seat_cushion', makeRoundedBox(0.44 * S, 0.10 * S, 0.42 * S, 0.03 * S, 2, 2.4), matTrim);
    seatCushion.position.set(0, L.cabFloorY + 0.24 * S, -0.34 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.42 * S, 0.48 * S, 0.10 * S, 0.03 * S, 2, 2.4), matTrim);
    seatBack.position.set(0, L.cabFloorY + 0.50 * S, -0.52 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.24 * S, 0.16 * S, 0.08 * S, 0.025 * S, 1, 2.4), matTrim);
    seatHeadrest.position.set(0, L.cabFloorY + 0.80 * S, -0.56 * S);
    chassisPivot.add(seatBase, seatCushion, seatBack, seatHeadrest);

    const dashConsole = makeMesh('operator_dash_console', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matTrim);
    dashConsole.position.set(0, L.cabFloorY + 0.32 * S, L.doorFrontZ - 0.16 * S);
    chassisPivot.add(dashConsole);
    mountSurfaceDecal('dash_gauge_cluster', dashConsole, matDashDecal, [0.46 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S] });

    makeStrutBetween('steering_column', [0, L.cabFloorY + 0.38 * S, L.doorFrontZ - 0.16 * S], [0, L.cabFloorY + 0.62 * S, L.doorFrontZ - 0.34 * S], 0.032 * S, matChassis, { parent: chassisPivot });
    const steerWheel = makeMesh('steering_wheel', new THREE.TorusGeometry(0.16 * S, 0.022 * S, 8, 18), matTrim);
    steerWheel.position.set(0, L.cabFloorY + 0.63 * S, L.doorFrontZ - 0.35 * S);
    steerWheel.rotation.x = 0.72;
    chassisPivot.add(steerWheel);

    makeStrutBetween('hydraulic_joystick_rod', [-0.28 * S, L.cabFloorY + 0.24 * S, -0.22 * S], [-0.30 * S, L.cabFloorY + 0.52 * S, -0.16 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    const joyKnob = makeMesh('hydraulic_joystick_knob', makeLatheProfile([[0, 0], [0.028 * S, 0.015 * S], [0.032 * S, 0.06 * S], [0, 0.075 * S]], 10), matBeacon);
    joyKnob.position.set(-0.30 * S, L.cabFloorY + 0.51 * S, -0.16 * S);
    chassisPivot.add(joyKnob);

    // 4. Hero Asymmetry: Right Vertical Exhaust Stack & Left Fuel Tank + Boarding Ladder
    const exhaustCurve = makeTaperedTube(
        [[-0.44 * S, L.hoodBotY + 0.16 * S, 0.72 * S], [-0.54 * S, L.hoodBotY + 0.28 * S, 0.66 * S], [-0.54 * S, L.roofY + 0.10 * S, 0.62 * S], [-0.58 * S, L.roofY + 0.20 * S, 0.56 * S]],
        [0.044 * S, 0.046 * S, 0.042 * S, 0.040 * S],
        14, 10
    );
    const exhaustStack = markNamedPart(makeMesh('tractor_exhaust_stack', exhaustCurve, matChassis));
    const mufflerDrum = makeMesh('tractor_muffler_drum', makeLatheProfile([[0, 0], [0.088 * S, 0.02 * S], [0.088 * S, 0.44 * S], [0, 0.46 * S]], 12), matChassis);
    mufflerDrum.position.set(-0.54 * S, L.hoodBotY + 0.34 * S, 0.64 * S);
    const rainCap = makeMesh('tractor_exhaust_cap', makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.006 * S, 1, 2.2), matSteel);
    rainCap.position.set(-0.58 * S, L.roofY + 0.215 * S, 0.56 * S);
    rainCap.rotation.z = 0.18;
    chassisPivot.add(exhaustStack, mufflerDrum, rainCap);

    const fuelTank = markNamedPart(makeMesh('tractor_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.56 * S, 0.04 * S, 2, 2.4)), matTrim));
    fuelTank.position.set(0.50 * S, L.cabFloorY - 0.18 * S, 0.18 * S);
    const fuelCap = makeMesh('tractor_fuel_cap', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.03 * S], [0, 0.03 * S]], 10), matBrass);
    fuelCap.position.set(0.54 * S, L.cabFloorY - 0.01 * S, 0.34 * S);
    chassisPivot.add(fuelTank, fuelCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepX = sgn * 0.64 * S;
        makeStrutBetween(`ladder_rail_f_${tag}`, [stepX, L.cabFloorY - 0.04 * S, 0.34 * S], [stepX, 0.44 * S, 0.34 * S], 0.018 * S, matChassis, { parent: chassisPivot });
        makeStrutBetween(`ladder_rail_r_${tag}`, [stepX, L.cabFloorY - 0.04 * S, -0.02 * S], [stepX, 0.44 * S, -0.02 * S], 0.018 * S, matChassis, { parent: chassisPivot });
        for (const stepY of [0.48 * S, 0.72 * S]) {
            const rung = makeMesh(`ladder_step_${tag}_${Math.round(stepY * 100)}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.38 * S, 0.008 * S, 1, 2.2), matSteel);
            rung.position.set(stepX, stepY, 0.16 * S);
            chassisPivot.add(rung);
        }
    }

    // 5. Rear Fenders, Tail Lights, Differential & 3-Point Hydraulic Hitch (Back-3/4 Polish)
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheelR + 0.095 * S, 0.055 * S, 6, 16, Math.PI * 0.78);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(-0.18);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fenderArch = makeMesh(`rear_fender_arch_${tag}`, rearFenderGeo, matBody);
        fenderArch.scale.set(3.8, 1, 1);
        fenderArch.position.set(sgn * (L.trackHalfWR - 0.04 * S), L.rWheelR, L.rearAxleZ);
        const tlBox = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.07 * S, 0.014 * S, 1, 2.4), matTrim);
        tlBox.position.set(sgn * 0.76 * S, L.cabBeltY - 0.14 * S, L.rearAxleZ - 0.52 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.76 * S, L.cabBeltY - 0.14 * S, L.rearAxleZ - 0.555 * S);
        chassisPivot.add(fenderArch, tlBox, tlLens);
    }
    rearFenderGeo.dispose();

    const rearDiff = markNamedPart(makeMesh('rear_differential', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 0.46 * S, 0.06 * S, 2, 2.4)), matChassis));
    rearDiff.position.set(0, L.rWheelR, L.rearAxleZ);
    const ptoGuard = makeMesh('rear_pto_guard', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.058 * S, 0.14 * S], [0, 0.14 * S]], 10), matBrass);
    ptoGuard.rotation.x = -Math.PI * 0.5;
    ptoGuard.position.set(0, L.rWheelR - 0.06 * S, L.rearAxleZ - 0.22 * S);
    chassisPivot.add(rearDiff, ptoGuard);

    // 3-Point Hitch Links
    makeStrutBetween('hitch_top_link', [0, L.rWheelR + 0.18 * S, L.rearAxleZ - 0.20 * S], [0, L.rWheelR + 0.16 * S, L.rearAxleZ - 0.74 * S], 0.026 * S, matSteel, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hitch_lower_arm_${tag}`, [sgn * 0.26 * S, L.rWheelR - 0.14 * S, L.rearAxleZ - 0.18 * S], [sgn * 0.34 * S, L.rWheelR - 0.24 * S, L.rearAxleZ - 0.78 * S], 0.032 * S, matChassis, { parent: chassisPivot });
        makeStrutBetween(`hitch_lift_rod_${tag}`, [sgn * 0.24 * S, L.rWheelR + 0.22 * S, L.rearAxleZ - 0.24 * S], [sgn * 0.30 * S, L.rWheelR - 0.18 * S, L.rearAxleZ - 0.54 * S], 0.020 * S, matSteel, { parent: chassisPivot });
    }
    const drawbar = makeMesh('rear_drawbar', makeRoundedBox(0.74 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.2), matChassis);
    drawbar.position.set(0, L.rWheelR - 0.24 * S, L.rearAxleZ - 0.76 * S);
    chassisPivot.add(drawbar);

    // 6. Front & Rear Axles + Deep-Lugged Agricultural Wheels
    makeStrutBetween('axle_beam_f', [-L.trackHalfWF, L.rWheelF, L.frontAxleZ], [L.trackHalfWF, L.rWheelF, L.frontAxleZ], 0.062 * S, matChassis, { parent: chassisPivot });
    makeStrutBetween('axle_beam_r', [-L.trackHalfWR, L.rWheelR, L.rearAxleZ], [L.trackHalfWR, L.rWheelR, L.rearAxleZ], 0.095 * S, matChassis, { parent: chassisPivot });

    const lugFrontGeo = makeRoundedBox(L.tireWF * 0.78, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.2);
    const lugRearGeo = makeRoundedBox(L.tireWR * 0.44, 0.052 * S, 0.088 * S, 0.012 * S, 1, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.trackHalfWF, L.rWheelF, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
        }));
        const wfPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, wfPivot, { scale: S, wheelR: L.rWheelF, tireW: L.tireWF, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matHub, caliper: matChassis });
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            const lug = makeMesh(`lug_f${side}_${i}`, lugFrontGeo, matTire);
            lug.position.set(0, Math.cos(ang) * (L.rWheelF - 0.012 * S), Math.sin(ang) * (L.rWheelF - 0.012 * S));
            lug.rotation.x = ang;
            wfPivot.add(lug);
        }

        const wrPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfWR, L.rWheelR, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wrPivot, { scale: S, wheelR: L.rWheelR, tireW: L.tireWR, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matHub, caliper: matChassis });
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            for (const halfSgn of [-1, 1]) {
                const lug = makeMesh(`lug_r${side}_${i}_${halfSgn > 0 ? 'a' : 'b'}`, lugRearGeo, matTire);
                const rPos = L.rWheelR - 0.015 * S;
                const aOff = ang + halfSgn * 0.10;
                lug.position.set(halfSgn * L.tireWR * 0.22, Math.cos(aOff) * rPos, Math.sin(aOff) * rPos);
                lug.rotation.set(aOff, halfSgn * 0.34, 0);
                wrPivot.add(lug);
            }
        }
    }
    lugFrontGeo.dispose();
    lugRearGeo.dispose();

    // 7. Optional Articulated Front-End Loader + Telescoping Hydraulic Pistons
    let boomHost = null;
    if (hasFrontLoader) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = makeMesh(`loader_tower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.72 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matChassis);
            tower.position.set(sgn * L.boomHalfW, 1.18 * S, L.boomPivotZ);
            makeStrutBetween(`loader_tower_brace_${tag}`, [sgn * 0.36 * S, 0.90 * S, L.boomPivotZ], [sgn * L.boomHalfW, 1.04 * S, L.boomPivotZ], 0.042 * S, matChassis, { parent: chassisPivot });
            chassisPivot.add(tower);
        }

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
            role: 'loader_boom', axes: ['x'], limitsDeg: { x: [-42, 12] }
        }));
        boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.42, 0, 0] });

        const elbowY = 0.14 * S;
        const elbowZ = L.boomReachZ * 0.54;
        const tipY = -0.96 * S;
        const tipZ = L.boomReachZ;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const x = sgn * L.boomHalfW;
            makeStrutBetween(`loader_arm_upper_${tag}`, [x, 0, 0], [x, elbowY, elbowZ], [0.058 * S, 0.052 * S], matBody, { parent: boomHost });
            makeStrutBetween(`loader_arm_lower_${tag}`, [x, elbowY, elbowZ], [x, tipY, tipZ], [0.052 * S, 0.046 * S], matBody, { parent: boomHost });
            const elbowCap = makeMesh(`loader_elbow_${tag}`, makeRoundedBox(0.11 * S, 0.15 * S, 0.18 * S, 0.025 * S, 1, 2.4), matChassis);
            elbowCap.position.set(x, elbowY, elbowZ);
            boomHost.add(elbowCap);

            buildTelescopingPiston(
                `loader_piston_${tag}`,
                chassisPivot, [x, 0.96 * S, L.boomPivotZ + 0.08 * S],
                boomHost, [x, elbowY - 0.04 * S, elbowZ - 0.14 * S],
                [0.044 * S, 0.026 * S],
                { cylinder: matChassis, rod: matSteel },
                { maxStrokeRatio: 2.1 }
            );
        }

        makeStrutBetween('loader_cross_tube', [-L.boomHalfW, elbowY - 0.18 * S, elbowZ + 0.24 * S], [L.boomHalfW, elbowY - 0.18 * S, elbowZ + 0.24 * S], 0.048 * S, matChassis, { parent: boomHost });

        const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomHost, [0, tipY, tipZ], {
            role: 'loader_bucket', axes: ['x'], limitsDeg: { x: [-35, 55] }
        }));
        const bucketW = 1.72 * S;
        const bucketProfile = [
            [-0.08 * S, 0.44 * S], [-0.14 * S, 0.08 * S], [-0.04 * S, -0.06 * S],
            [0.54 * S, -0.06 * S], [0.54 * S, 0.00 * S], [0.04 * S, 0.02 * S],
            [-0.04 * S, 0.12 * S], [0.00 * S, 0.42 * S]
        ];
        const bucketShellGeo = makeBeveledExtrude(bucketProfile, bucketW, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S });
        const bucketShell = markNamedPart(makeMesh('loader_bucket_shell', bucketShellGeo, matChassis));
        bucketPivot.add(bucketShell);
        bucketShellGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`loader_bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.50 * S, 0.62 * S, 0.01 * S, 1, 2.2), matChassis);
            cheek.position.set(sgn * (bucketW * 0.5), 0.19 * S, 0.22 * S);
            bucketPivot.add(cheek);
        }

        const toothGeo = makeRoundedBox(0.06 * S, 0.045 * S, 0.14 * S, 0.008 * S, 1, 2.2);
        for (let i = -2; i <= 2; i++) {
            const tooth = makeMesh(`bucket_tooth_${i + 3}`, toothGeo, matSteel);
            tooth.position.set(i * 0.34 * S, -0.04 * S, 0.56 * S);
            bucketPivot.add(tooth);
        }
        toothGeo.dispose();

        addSocket('claw_tip', boomHost, [0, tipY + 0.14 * S, tipZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addAutoCollider(boomHost, { name: 'col_loader_boom', type: 'box', parentNode: boomHost, layer: 'vehicle' });
    }

    addSocket('driver_seat', chassisPivot, [0, L.cabFloorY + 0.34 * S, -0.30 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('rear_hitch', chassisPivot, [0, L.rWheelR - 0.24 * S, L.rearAxleZ - 0.80 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(chassisPivot, { name: 'col_tractor_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheelR.toFixed(4)),
            frontWheelRadius: Number(L.rWheelF.toFixed(4)),
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}
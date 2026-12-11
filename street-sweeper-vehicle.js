// Asset: street_sweeper_vehicle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Forward Municipal Sweeper

export const meta = {
    id: 'street_sweeper_vehicle',
    name: 'Municipal Street Sweeper',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tilting_hopper', 'rotary_brooms'],
    sceneTags: ['vehicle', 'truck', 'municipal', 'street_sweeper', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_amber', options: ['municipal_amber', 'civic_white', 'eco_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hopperLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.75, max: 2.45, step: 0.15 },
        hasSideBrooms: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Municipal Amber',
            values: { colorway: 'municipal_amber', accentColor: '', hopperLength: 2.05, hasSideBrooms: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility',
            values: { colorway: 'eco_mint', accentColor: '', hopperLength: 1.75, hasSideBrooms: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Hopper Dump',
            values: { colorway: 'municipal_amber', accentColor: '', hopperLength: 2.45, hasSideBrooms: true, openAmount: 0.7, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Patrol',
            values: { colorway: 'civic_white', accentColor: '#FF9E2C', hopperLength: 1.90, hasSideBrooms: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Eco Electric Open',
            values: { colorway: 'eco_mint', accentColor: '#00E5FF', hopperLength: 2.20, hasSideBrooms: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_asphalt_road_segment', 'municipal_trash_bin_set', 'road_work_cone_barrier', 'city_sanitation_worker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_amber', 'civic_white', 'eco_mint'], 'municipal_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hopperLength = clamp(options.hopperLength, 1.75, 2.45, 2.05);
    const hasSideBrooms = options.hasSideBrooms !== undefined ? Boolean(options.hasSideBrooms) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hopperLength, hasSideBrooms, openAmount, nightMode, scale: S });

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
        municipal_amber: {
            body: '#E89B22',
            hopper: '#EEF3F7',
            trim: '#2B313B',
            rim: '#B8C4D0',
            caliper: '#D9483B',
            bristle: '#2F6FD6',
            beacon: '#FF9E2C',
            liveryBg: '#1F2630',
            liveryStripe: '#F4B41A',
            unitCode: 'SW-04'
        },
        civic_white: {
            body: '#EEF5FB',
            hopper: '#DDE6EE',
            trim: '#262C36',
            rim: '#C0CCD8',
            caliper: '#E63946',
            bristle: '#E89B22',
            beacon: '#FF9E2C',
            liveryBg: '#2F6FD6',
            liveryStripe: '#FF9E2C',
            unitCode: 'DPW-12'
        },
        eco_mint: {
            body: '#3B9E78',
            hopper: '#F0F7F4',
            trim: '#242B33',
            rim: '#C4D2DC',
            caliper: '#00B8D9',
            bristle: '#2E6F40',
            beacon: '#00E5FF',
            liveryBg: '#1B3A32',
            liveryStripe: '#56C896',
            unitCode: 'ECO-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headLightHex = '#FFF4D6';

    const cabLen = 1.66;
    const totalLen = cabLen + hopperLength;
    const halfLen = totalLen * 0.5;

    const L = strictLayout({
        S,
        length: totalLen * S,
        halfL: halfLen * S,
        width: 1.88 * S,
        groundClearance: 0.24 * S,
        beltlineY: 1.04 * S,
        roofY: 1.92 * S,
        rWheel: 0.38 * S,
        tireW: 0.28 * S,
        frontAxleZ: (halfLen - 0.80) * S,
        rearAxleZ: (-halfLen + 0.84) * S,
        trackHalfW: 0.81 * S,
        doorFrontZ: (halfLen - 0.24) * S,
        doorRearZ: (halfLen - 1.18) * S,
        cabRearZ: (halfLen - 1.40) * S,
        doorBotY: 0.84 * S,
        hopperLen: (hopperLength - 0.14) * S,
        hopperW: 1.78 * S,
        hopperH: 1.12 * S,
        hopperFrontZ: (halfLen - 1.46) * S,
        hopperRearZ: (-halfLen + 0.08) * S,
        hopperHingeZ: (-halfLen + 0.22) * S,
        hopperBaseY: 0.98 * S,
        rBroom: 0.34 * S,
        rBeacon: 0.075 * S,
        hasSideBrooms
    });

    const matBody = makeMat('mat_sweeper_body', 'primary_surface', {
        color: pal.body,
        roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.14,
        hdrClearcoat: 0.72,
        microKind: 'panel_lines'
    });
    const matHopper = makeMat('mat_sweeper_hopper', 'primary_surface', {
        color: pal.hopper,
        roughness: 0.30,
        metalness: 0.12,
        hdrClearcoat: 0.45,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_sweeper_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: roleProfile.roughnessLadder.innerFrame || 0.78,
        metalness: 0.08,
        microKind: 'rubber'
    });
    const matSteel = makeMat('mat_sweeper_steel', 'metal_hardware', {
        color: '#9AA7B5',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_sweeper_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: roleProfile.roughnessLadder.chromePiston || 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_sweeper_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_sweeper_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: roleProfile.roughnessLadder.rubberTire || 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_sweeper_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.54,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_sweeper_rotor', 'metal_hardware', {
        color: '#6E7682',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_sweeper_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.18,
        aoAxis: 'radial_x'
    });
    const matBristle = makeMat('mat_sweeper_bristle', 'cloth_accent', {
        color: pal.bristle,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'knurled_grip',
        aoAxis: 'radial_y'
    });
    const matHose = makeMat('mat_sweeper_hose', 'secondary_trim', {
        color: '#252B33',
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sweeper_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: roleProfile.roughnessLadder.glassCanopy || 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_sweeper_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_sweeper_headlight', 'emissive_core', {
        color: headLightHex,
        roughness: 0.10,
        metalness: 0.05,
        emissive: headLightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headLightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: headLightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matTaillight = makeMat('mat_sweeper_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_sweeper_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.liveryBg;
        ctx.fillRect(0, h * 0.14, w, h * 0.72);
        ctx.fillStyle = pal.liveryStripe;
        ctx.fillRect(0, h * 0.14, w, h * 0.12);
        ctx.fillRect(0, h * 0.74, w, h * 0.12);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLEAN CITY', w * 0.08, h * 0.44, w * 0.56);
        ctx.fillStyle = pal.liveryStripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(`MUNICIPAL · ${pal.unitCode}`, w * 0.08, h * 0.64, w * 0.56);
        ctx.strokeStyle = pal.liveryStripe;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.82, h * 0.50, h * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('04', w * 0.82, h * 0.52, w * 0.18);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.05, alphaTest: 0.25 });

    const matRearChevron = makeCanvasDecal('mat_sweeper_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#20242C';
        ctx.fillRect(0, 0, w, h);
        const stripeW = 54;
        ctx.fillStyle = '#F4B41A';
        for (let i = -4; i < 14; i++) {
            const x0 = i * stripeW * 2;
            ctx.beginPath();
            ctx.moveTo(x0, h);
            ctx.lineTo(x0 + stripeW, h);
            ctx.lineTo(x0 + stripeW + h * 0.55, 0);
            ctx.lineTo(x0 + h * 0.55, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#191D24';
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx.strokeStyle = '#F4B41A';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION SWEEPER', w * 0.50, h * 0.50, w * 0.46);
    }, { width: 512, height: 144, roughness: 0.38, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sweeper_body) matByName.mat_sweeper_body.color.set(p.body);
        if (matByName.mat_sweeper_hopper) matByName.mat_sweeper_hopper.color.set(p.hopper);
        if (matByName.mat_sweeper_rim) matByName.mat_sweeper_rim.color.set(p.rim);
        if (matByName.mat_sweeper_caliper) matByName.mat_sweeper_caliper.color.set(p.caliper);
        if (matByName.mat_sweeper_bristle) matByName.mat_sweeper_bristle.color.set(p.bristle);
        if (matByName.mat_sweeper_beacon) {
            matByName.mat_sweeper_beacon.color.set(bx);
            setDayEmissive(matByName.mat_sweeper_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_sweeper_beacon, bx, 1.65);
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
        hoodLength: 0.24 * S,
        hoodSlopeDrop: 0.05 * S,
        trunkLength: 0.16 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('sweeper_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.09 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, L.halfL - 0.006 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.00, 0.18 * S, 0.20 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.02 * S);
    const underSuctionHood = makeMesh('underbody_suction_hood', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, 0.46 * S, 0.022 * S, 2, 2.4, 0.88)), matTrim);
    underSuctionHood.position.set(0, L.groundClearance - 0.02 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 + 0.10 * S);
    const suctionSkirt = makeMesh('suction_rubber_skirt', makeRoundedBox(1.18 * S, 0.12 * S, 0.44 * S, 0.012 * S, 1, 2.5), matHose);
    suctionSkirt.position.set(0, L.groundClearance - 0.12 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 + 0.10 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper, underSuctionHood, suctionSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.54 * S, 0.010 * S, 2, 2.5), matSteel);
        step.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.18 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, L.groundClearance + 0.38 * S, L.halfL - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, L.groundClearance + 0.38 * S, L.halfL + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.groundClearance + 0.42 * S, -L.halfL + 0.010 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.64 * S, L.groundClearance + 0.42 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(step, hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('sweeper_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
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
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance + 0.24 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const roofRackZ = (L.doorFrontZ - 0.22 * S + L.cabRearZ + 0.06 * S) * 0.5;
    const roofRack = makeMesh('cab_roof_rack', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.055 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matSteel);
    roofRack.position.set(0, L.roofY + 0.045 * S, roofRackZ);
    chassisPivot.add(roofRack);

    const beaconGeo = makeLatheProfile([
        [0, 0],
        [L.rBeacon, 0],
        [L.rBeacon * 0.96, 0.11 * S],
        [L.rBeacon * 0.72, 0.15 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`roof_beacon_base_${tag}`, makeRoundedBox(0.16 * S, 0.036 * S, 0.16 * S, 0.010 * S, 2, 2.5), matTrim);
        bBase.position.set(sgn * 0.44 * S, L.roofY + 0.08 * S, roofRackZ);
        const bDome = makeMesh(`roof_beacon_dome_${tag}`, beaconGeo, matBeacon, false);
        bDome.position.set(sgn * 0.44 * S, L.roofY + 0.095 * S, roofRackZ);
        chassisPivot.add(bBase, bDome);
    }
    beaconGeo.dispose();

    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_dump_pivot', chassisPivot, [0, L.hopperBaseY, L.hopperHingeZ], {
        role: 'hopper_dump', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }, defaultOpenRatio: openAmount
    }));
    const hopperOffset = makeOffsetGroup(hopperPivot, 'hopper_dump_offset', { rot: [-openAmount * 0.58, 0, 0] });

    const hopperLocalCenterZ = (L.hopperFrontZ + L.hopperRearZ) * 0.5 - L.hopperHingeZ;
    const hopperBody = markNamedPart(makeMesh('debris_hopper_body', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hopperW, L.hopperH, L.hopperLen, 0.055 * S, 3, 2.3, 0.94)
    ), matHopper));
    hopperBody.position.set(0, L.hopperH * 0.5, hopperLocalCenterZ);
    hopperOffset.add(hopperBody);

    const hopperSkirt = makeMesh('hopper_lower_skirt', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hopperW * 0.96, 0.14 * S, L.hopperLen * 0.96, 0.022 * S, 2, 2.5)
    ), matTrim);
    hopperSkirt.position.set(0, 0.07 * S, hopperLocalCenterZ);
    hopperOffset.add(hopperSkirt);

    const plenum = makeMesh('hopper_intake_plenum', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hopperW * 0.72, 0.24 * S, L.hopperLen * 0.62, 0.032 * S, 2, 2.4, 0.90)
    ), matBody);
    plenum.position.set(0, L.hopperH + 0.10 * S, hopperLocalCenterZ + L.hopperLen * 0.12);
    hopperOffset.add(plenum);

    const cycloneGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.08 * S],
        [0.26 * S, 0.24 * S],
        [0.18 * S, 0.30 * S],
        [0, 0.30 * S]
    ], 16);
    const cycloneDrum = makeMesh('hopper_cyclone_drum', cycloneGeo, matSteel);
    cycloneDrum.position.set(-0.34 * S, L.hopperH + 0.18 * S, hopperLocalCenterZ + L.hopperLen * 0.22);
    hopperOffset.add(cycloneDrum);
    cycloneGeo.dispose();

    const exhaustStack = makeMesh('hopper_exhaust_stack', makeTaperedTube([
        [0.52 * S, L.hopperH * 0.45, hopperLocalCenterZ + L.hopperLen * 0.44],
        [0.56 * S, L.hopperH + 0.14 * S, hopperLocalCenterZ + L.hopperLen * 0.44],
        [0.56 * S, L.hopperH + 0.38 * S, hopperLocalCenterZ + L.hopperLen * 0.40],
        [0.56 * S, L.hopperH + 0.46 * S, hopperLocalCenterZ + L.hopperLen * 0.30]
    ], [0.052 * S, 0.052 * S, 0.048 * S, 0.044 * S], 14, 10, { capEnds: true }), matChrome);
    hopperOffset.add(exhaustStack);

    const rearDoorFrame = makeMesh('hopper_tailgate_panel', makeRecessedPanel(
        L.hopperW * 0.84, L.hopperH * 0.72, 0.09 * S, 0.05 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' }
    ), matBody);
    rearDoorFrame.position.set(0, L.hopperH * 0.54, hopperLocalCenterZ - L.hopperLen * 0.5 - 0.012 * S);
    const rearWorkLight = makeMesh('hopper_rear_beacon', makeRoundedBox(0.76 * S, 0.11 * S, 0.10 * S, 0.018 * S, 2, 2.5), matBeacon, false);
    rearWorkLight.position.set(0, L.hopperH + 0.05 * S, hopperLocalCenterZ - L.hopperLen * 0.44);
    hopperOffset.add(rearDoorFrame, rearWorkLight);

    const lockerPanel = makeMesh('right_tool_locker', makeRecessedPanel(
        0.09 * S, 0.42 * S, L.hopperLen * 0.38, 0.026 * S, 0.042 * S, 0.010 * S, { upAxis: '-x' }
    ), matSteel);
    lockerPanel.position.set(-L.hopperW * 0.5 - 0.008 * S, L.hopperH * 0.34, hopperLocalCenterZ + L.hopperLen * 0.18);
    const waterCap = makeMesh('water_filler_cap', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.045 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]
    ], 12), matBrass);
    waterCap.rotation.z = Math.PI * 0.5;
    waterCap.position.set(-L.hopperW * 0.5 + 0.01 * S, L.hopperH * 0.72, hopperLocalCenterZ - L.hopperLen * 0.24);
    hopperOffset.add(lockerPanel, waterCap);

    const wanderHose = makeMesh('left_wander_hose', makeTaperedTube([
        [L.hopperW * 0.44, L.hopperH + 0.16 * S, hopperLocalCenterZ + L.hopperLen * 0.08],
        [L.hopperW * 0.56, L.hopperH + 0.12 * S, hopperLocalCenterZ - L.hopperLen * 0.06],
        [L.hopperW * 0.58, L.hopperH * 0.66, hopperLocalCenterZ - L.hopperLen * 0.28],
        [L.hopperW * 0.56, L.hopperH * 0.28, hopperLocalCenterZ - L.hopperLen * 0.14],
        [L.hopperW * 0.55, L.hopperH * 0.32, hopperLocalCenterZ + L.hopperLen * 0.22]
    ], 0.068 * S, 20, 10, { capEnds: true }), matHose);
    const wanderNozzle = makeMesh('left_wander_nozzle', makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.064 * S, 0.28 * S], [0.056 * S, 0.30 * S], [0, 0.30 * S]
    ], 12), matChrome);
    wanderNozzle.rotation.x = Math.PI * 0.5;
    wanderNozzle.position.set(L.hopperW * 0.55, L.hopperH * 0.32, hopperLocalCenterZ + L.hopperLen * 0.20);
    hopperOffset.add(wanderHose, wanderNozzle);

    mountSurfaceDecal('decal_hopper_livery_l', hopperBody, matSideLivery, [L.hopperLen * 0.68, 0.34 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.08 * S], conformToSurface: 'auto', parent: hopperOffset
    });
    mountSurfaceDecal('decal_hopper_livery_r', hopperBody, matSideLivery, [L.hopperLen * 0.68, 0.34 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.08 * S], conformToSurface: 'auto', parent: hopperOffset
    });
    mountSurfaceDecal('decal_rear_chevron', hopperBody, matRearChevron, [L.hopperW * 0.78, 0.24 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.26 * S], conformToSurface: 'auto', parent: hopperOffset
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `hopper_piston_${tag}`,
            chassisPivot,
            [sgn * 0.44 * S, L.groundClearance + 0.24 * S, L.hopperFrontZ - 0.30 * S],
            hopperOffset,
            [sgn * 0.44 * S, 0.06 * S, hopperLocalCenterZ + L.hopperLen * 0.24],
            [0.036 * S, 0.022 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    if (L.hasSideBrooms) {
        const sprayBarZ = L.halfL + 0.14 * S;
        const sprayBarY = L.groundClearance + 0.06 * S;
        makeStrutBetween('front_spray_bar', [-0.74 * S, sprayBarY, sprayBarZ], [0.74 * S, sprayBarY, sprayBarZ], 0.018 * S, matChrome, { parent: chassisPivot });
        for (const nx of [-0.52, -0.18, 0.18, 0.52]) {
            const nozzle = makeMesh(`spray_nozzle_${nx > 0 ? 'p' : 'n'}${Math.round(Math.abs(nx) * 100)}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, 2.5), matBrass);
            nozzle.position.set(nx * S, sprayBarY - 0.025 * S, sprayBarZ + 0.012 * S);
            chassisPivot.add(nozzle);
        }

        const shroudGeo = makeLatheProfile([
            [0, 0],
            [L.rBroom * 0.86, 0],
            [L.rBroom * 0.92, 0.04 * S],
            [L.rBroom * 0.42, 0.08 * S],
            [0, 0.085 * S]
        ], 16);
        const bristleSkirtGeo = makeLatheProfile([
            [0, 0],
            [L.rBroom, 0],
            [L.rBroom * 0.84, 0.16 * S],
            [0, 0.16 * S]
        ], 18);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bx = sgn * 0.72 * S;
            const bz = L.halfL + 0.20 * S;
            const by = 0.02 * S;

            makeStrutBetween(`broom_arm_upper_${side}`, [sgn * 0.42 * S, L.groundClearance + 0.14 * S, L.halfL - 0.04 * S], [bx, by + 0.24 * S, bz], 0.036 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
            makeStrutBetween(`broom_arm_lower_${side}`, [sgn * 0.48 * S, L.groundClearance + 0.04 * S, L.halfL - 0.06 * S], [bx, by + 0.18 * S, bz - 0.06 * S], 0.026 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });

            const broomPivot = markNamedPart(mountPivotAtLocal(`broom_${side}_pivot`, chassisPivot, [bx, by, bz], {
                role: 'broom_spin',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 42, spinAxis: 'y' }
            }));

            const bristleSkirt = makeMesh(`broom_bristles_${side}`, bristleSkirtGeo, matBristle);
            bristleSkirt.position.set(0, 0, 0);
            const shroud = makeMesh(`broom_shroud_${side}`, shroudGeo, matBody);
            shroud.position.set(0, 0.15 * S, 0);
            const motorHub = makeMesh(`broom_motor_${side}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.022 * S, 2, 2.5), matTrim);
            motorHub.position.set(0, 0.24 * S, 0);
            broomPivot.add(bristleSkirt, shroud, motorHub);
        }
        shroudGeo.dispose();
        bristleSkirtGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.58 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('hose_port', hopperOffset, [L.hopperW * 0.55, L.hopperH * 0.32, hopperLocalCenterZ + L.hopperLen * 0.48], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_sweeper_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hopperOffset, { name: 'col_sweeper_hopper', type: 'box', parentNode: hopperOffset, layer: 'vehicle' });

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
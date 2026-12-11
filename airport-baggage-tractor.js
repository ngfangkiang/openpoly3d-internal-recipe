// Asset: airport_baggage_tractor | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Ground support airport baggage tractor with articulated cab doors, 512px tarmac livery, rear utility rack, and pintle tow hitch.

export const meta = {
    id: 'airport_baggage_tractor',
    name: 'Airport Baggage Tractor',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.1,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'tow_hitch'],
    sceneTags: ['vehicle', 'airport', 'baggage_tractor', 'tug', 'ground_support', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'tarmac_amber',
            options: ['tarmac_amber', 'airline_white', 'electric_teal']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        chassisLength: {
            type: 'number',
            group: 'proportion',
            default: 3.60,
            min: 3.30,
            max: 3.95,
            step: 0.05
        },
        hasRearCargoRack: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasRoofBeacon: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Tarmac Amber Tug',
            values: {
                colorway: 'tarmac_amber',
                accentColor: '',
                chassisLength: 3.60,
                hasRearCargoRack: true,
                hasRoofBeacon: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Ramp Tug',
            values: {
                colorway: 'airline_white',
                accentColor: '',
                chassisLength: 3.30,
                hasRearCargoRack: false,
                hasRoofBeacon: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Heavy Tow Open',
            values: {
                colorway: 'tarmac_amber',
                accentColor: '',
                chassisLength: 3.95,
                hasRearCargoRack: true,
                hasRoofBeacon: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Shift e-Tug',
            values: {
                colorway: 'electric_teal',
                accentColor: '#FF9E2C',
                chassisLength: 3.65,
                hasRearCargoRack: true,
                hasRoofBeacon: true,
                openAmount: 0.0,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Airline Express Open',
            values: {
                colorway: 'airline_white',
                accentColor: '#00E5FF',
                chassisLength: 3.75,
                hasRearCargoRack: false,
                hasRoofBeacon: true,
                openAmount: 0.5,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'airport_baggage_cart',
        'airport_belt_loader',
        'airport_pushback_tug',
        'airport_fuel_bowser'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tarmac_amber', 'airline_white', 'electric_teal'], 'tarmac_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.30, 3.95, 3.60);
    const hasRearCargoRack = options.hasRearCargoRack !== undefined ? Boolean(options.hasRearCargoRack) : true;
    const hasRoofBeacon = options.hasRoofBeacon !== undefined ? Boolean(options.hasRoofBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        chassisLength,
        hasRearCargoRack,
        hasRoofBeacon,
        openAmount,
        nightMode,
        scale: S
    });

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
        tarmac_amber: {
            body: '#E8A825',
            trim: '#262C36',
            deck: '#353C47',
            rim: '#C4CDD8',
            caliper: '#D93B3B',
            hazard: '#E85325',
            beacon: '#FF9E2C',
            liveryStripe: '#1F242D',
            liveryText: '#1F242D'
        },
        airline_white: {
            body: '#EEF3F8',
            trim: '#222833',
            deck: '#3A424E',
            rim: '#BCC6D2',
            caliper: '#2F6FD6',
            hazard: '#D9432E',
            beacon: '#FF9E2C',
            liveryStripe: '#1E4C8A',
            liveryText: '#1E4C8A'
        },
        electric_teal: {
            body: '#2C8C82',
            trim: '#232830',
            deck: '#323A44',
            rim: '#C8D2DC',
            caliper: '#00C2D1',
            hazard: '#F07824',
            beacon: '#00E5FF',
            liveryStripe: '#EEF5FB',
            liveryText: '#EEF5FB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tarmac_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.76 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.66 * S,
        rWheel: 0.36 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.29 * S,
        trackHalfW: 0.77 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        cabRearBotZ: -0.60 * S,
        cabRearTopZ: -0.50 * S,
        cabFrontTopZ: 0.24 * S,
        deckTopY: 0.88 * S,
        rBeacon: 0.068 * S,
        rExt: 0.052 * S,
        hasRearCargoRack,
        hasRoofBeacon
    });

    const matBody = makeMat('mat_tug_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.26,
        metalness: 0.12,
        hdrClearcoat: 0.68,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tug_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.80,
        metalness: 0.05,
        microKind: 'rubber'
    });
    const matDeck = makeMat('mat_tug_deck', 'secondary_trim', {
        color: pal.deck,
        roughness: 0.64,
        metalness: 0.28,
        microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_tug_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tug_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tug_rotor', 'metal_hardware', {
        color: '#6A727E',
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tug_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.18,
        aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tug_steel', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matHazard = makeMat('mat_tug_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_tug_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_tug_headlight', 'emissive_core', {
        color: '#FFF4DC',
        roughness: 0.12,
        metalness: 0.04,
        emissive: '#FFF4DC',
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4DC',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF4DC',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tug_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.80 : 0.42,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tug_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const decalHazardMat = makeCanvasDecal('decal_tug_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        const stripeW = 46;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h, h);
            ctx.lineTo(x - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.04, transparent: false });

    const decalLiveryMat = makeCanvasDecal('decal_tug_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.liveryStripe;
        ctx.fillRect(16, 26, w - 32, 20);
        ctx.fillRect(16, h - 46, w - 32, 14);
        ctx.fillStyle = '#D9432E';
        ctx.fillRect(16, 52, 92, 14);
        ctx.fillStyle = pal.liveryText;
        ctx.font = '900 76px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GSE-04', 22, h * 0.54, w - 44);
        ctx.font = '700 28px sans-serif';
        ctx.fillText('RAMP OPS', 24, h * 0.77, w - 48);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: true, alphaTest: 0.2 });

    const decalRoofMat = makeCanvasDecal('decal_tug_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.liveryText;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.liveryText;
        ctx.font = '900 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUG 04', w * 0.5, h * 0.52, w - 68);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04, transparent: true, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tarmac_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tug_body) matByName.mat_tug_body.color.set(p.body);
        if (matByName.mat_tug_trim) matByName.mat_tug_trim.color.set(p.trim);
        if (matByName.mat_tug_deck) matByName.mat_tug_deck.color.set(p.deck);
        if (matByName.mat_tug_rim) matByName.mat_tug_rim.color.set(p.rim);
        if (matByName.mat_tug_caliper) matByName.mat_tug_caliper.color.set(p.caliper);
        if (matByName.mat_tug_hazard) matByName.mat_tug_hazard.color.set(p.hazard);
        if (matByName.mat_tug_beacon) {
            matByName.mat_tug_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tug_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_tug_beacon, bx, 1.80);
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
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: L.length * 0.24,
        trunkLength: L.length * 0.22,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('tug_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh(
        'front_push_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.5)),
        matTrim
    ));
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.03 * S);
    chassisPivot.add(frontBumper);
    mountSurfaceDecal('decal_front_hazard', frontBumper, decalHazardMat, [L.width * 0.62, 0.11 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const guard = makeMesh(
            `front_bumper_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.29 * S, 0.12 * S, 0.018 * S, 2, 2.4)),
            matTrim
        );
        guard.position.set(sgn * (L.width * 0.37), L.groundClearance + 0.14 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(guard);
    }

    const frontGrille = markNamedPart(makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.48, 0.26 * S, 0.07 * S, 0.022 * S, 0.040 * S, 0.008 * S),
        matTrim
    ));
    frontGrille.position.set(0, L.groundClearance + 0.38 * S, L.length * 0.5 - 0.012 * S);
    chassisPivot.add(frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(
            `front_grille_slat_${i + 1}`,
            makeRoundedBox(L.width * 0.41, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4),
            matSteel
        );
        slat.position.set(0, L.groundClearance + (0.31 + i * 0.068) * S, L.length * 0.5 - 0.004 * S);
        chassisPivot.add(slat);
    }

    const frontTowEye = makeMesh(
        'front_tow_shackle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.06 * S, 0.12 * S, 0.014 * S, 1, 2.4)),
        matSteel
    );
    frontTowEye.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.14 * S);
    chassisPivot.add(frontTowEye);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoodVent = makeMesh(
            `hood_louver_${tag}`,
            makeRecessedPanel(0.32 * S, 0.028 * S, 0.28 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
            matTrim
        );
        hoodVent.position.set(sgn * 0.38 * S, L.beltlineY - 0.03 * S, L.frontAxleZ + 0.04 * S);
        hoodVent.rotation.x = 0.11;
        chassisPivot.add(hoodVent);
    }

    const rearDeckLen = (L.cabRearBotZ - (-L.length * 0.48));
    const rearDeckCenterZ = (L.cabRearBotZ + (-L.length * 0.48)) * 0.5;
    const rearDeck = markNamedPart(makeMesh(
        'rear_utility_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.055 * S, rearDeckLen, 0.012 * S, 2, 2.5)),
        matDeck
    ));
    rearDeck.position.set(0, L.deckTopY - 0.015 * S, rearDeckCenterZ);
    chassisPivot.add(rearDeck);

    const rearBumper = markNamedPart(makeMesh(
        'rear_counterweight_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.20 * S, 0.022 * S, 2, 2.5)),
        matTrim
    ));
    rearBumper.position.set(0, L.groundClearance + 0.15 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('decal_rear_hazard', rearBumper, decalHazardMat, [L.width * 0.64, 0.12 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `rear_quarter_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.34 * S, Math.max(0.46 * S, rearDeckLen * 0.54), 0.008 * S, 1, 2.4)),
            matBody
        );
        sidePanel.position.set(sgn * (L.width * 0.5 - 0.005 * S), L.beltlineY - 0.21 * S, rearDeckCenterZ - 0.06 * S);
        chassisPivot.add(sidePanel);
        mountSurfaceDecal(`decal_side_livery_${tag}`, sidePanel, decalLiveryMat, [0.42 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const rearPad = makeMesh(
            `rear_corner_pad_${tag}`,
            makeRoundedBox(0.14 * S, 0.24 * S, 0.10 * S, 0.018 * S, 2, 2.4),
            matTrim
        );
        rearPad.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.15 * S, -L.length * 0.5 - 0.10 * S);
        chassisPivot.add(rearPad);
    }

    const gh = buildVehicleGreenhouse('tug_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_callsign', gh.roofMesh, decalRoofMat, [0.84 * S, 0.42 * S], {
        face: '+y',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `roof_grab_rail_${tag}`,
            [sgn * (L.width * 0.37), L.roofY + 0.055 * S, L.cabFrontTopZ - 0.06 * S],
            [sgn * (L.width * 0.37), L.roofY + 0.055 * S, L.cabRearTopZ + 0.06 * S],
            0.014 * S,
            matSteel,
            { parent: chassisPivot }
        );
        for (const [endTag, zEnd] of [['f', L.cabFrontTopZ - 0.06 * S], ['r', L.cabRearTopZ + 0.06 * S]]) {
            makeStrutBetween(
                `roof_rail_post_${tag}_${endTag}`,
                [sgn * (L.width * 0.37), L.roofY - 0.01 * S, zEnd],
                [sgn * (L.width * 0.37), L.roofY + 0.055 * S, zEnd],
                0.013 * S,
                matTrim,
                { parent: chassisPivot }
            );
        }
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: beaconHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.42 * S;
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.24 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S),
            matTrim
        );
        hlBezel.position.set(sgn * (L.width * 0.36), hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.17 * S, 0.095 * S, 0.024 * S, 0.010 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * (L.width * 0.36), hlY, L.length * 0.5 + 0.016 * S);

        const turnLamp = makeMesh(
            `front_turn_lamp_${tag}`,
            makeRoundedBox(0.08 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.5),
            matBeacon,
            false
        );
        turnLamp.position.set(sgn * (L.width * 0.45), hlY - 0.13 * S, L.length * 0.5 + 0.008 * S);

        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.24 * S, 0.12 * S, 0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S),
            matTrim
        );
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.width * 0.34), L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.010 * S);
        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.17 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.6),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * (L.width * 0.34), L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.014 * S);

        const revLamp = makeMesh(
            `reverse_work_lamp_${tag}`,
            makeRoundedBox(0.09 * S, 0.055 * S, 0.020 * S, 0.007 * S, 1, 2.5),
            matHeadlight,
            false
        );
        revLamp.position.set(sgn * (L.width * 0.18), L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.012 * S);
        chassisPivot.add(hlBezel, hlLens, turnLamp, tlBezel, tlLens, revLamp);
    }

    const extTankGeo = makeLatheProfile([
        [0, 0],
        [L.rExt, 0.015 * S],
        [L.rExt, 0.25 * S],
        [L.rExt * 0.72, 0.29 * S],
        [L.rExt * 0.32, 0.31 * S],
        [L.rExt * 0.32, 0.35 * S],
        [0, 0.35 * S]
    ], 12);
    const extTank = markNamedPart(makeMesh('safety_fire_extinguisher', extTankGeo, matHazard));
    extTank.position.set(L.width * 0.33, L.deckTopY + 0.03 * S, L.cabRearBotZ - 0.075 * S);
    extTankGeo.dispose();
    const extBracket = makeMesh(
        'extinguisher_bracket',
        makeRoundedBox(0.13 * S, 0.04 * S, 0.08 * S, 0.008 * S, 1, 2.4),
        matSteel
    );
    extBracket.position.set(L.width * 0.33, L.deckTopY + 0.18 * S, L.cabRearBotZ - 0.04 * S);
    chassisPivot.add(extTank, extBracket);

    const antBase = makeMesh(
        'radio_antenna_base',
        makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.010 * S, 1, 2.4),
        matTrim
    );
    antBase.position.set(-L.width * 0.35, L.roofY + 0.025 * S, L.cabRearTopZ + 0.04 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'tarmac_whip_antenna',
        [-L.width * 0.35, L.roofY + 0.03 * S, L.cabRearTopZ + 0.04 * S],
        [-L.width * 0.37, L.roofY + 0.54 * S, L.cabRearTopZ - 0.06 * S],
        [0.010 * S, 0.004 * S],
        matTrim,
        { parent: chassisPivot }
    );

    const hitchPivot = markNamedPart(mountPivotAtLocal(
        'tow_hitch_pivot',
        chassisPivot,
        [0, L.groundClearance + 0.17 * S, -L.length * 0.5 - 0.08 * S],
        { role: 'tow_coupler', axes: ['y'], limitsDeg: { y: [-45, 45] } }
    ));
    const hitchHost = makeOffsetGroup(hitchPivot, 'tow_hitch_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const hitchPlate = makeMesh(
        'tow_hitch_mount_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.06 * S, 0.010 * S, 1, 2.4)),
        matSteel
    );
    hitchPlate.position.set(0, 0, 0.01 * S);
    const hitchJawTop = makeMesh(
        'tow_hitch_jaw_top',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.4)),
        matSteel
    );
    hitchJawTop.position.set(0, 0.042 * S, -0.08 * S);
    const hitchJawBot = makeMesh(
        'tow_hitch_jaw_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.4)),
        matSteel
    );
    hitchJawBot.position.set(0, -0.042 * S, -0.08 * S);
    const hitchPin = makeMesh(
        'tow_hitch_lock_pin',
        makeRoundedBox(0.032 * S, 0.18 * S, 0.032 * S, 0.010 * S, 1, 2.4),
        matHazard
    );
    hitchPin.position.set(0, 0.025 * S, -0.11 * S);
    const hitchHandle = makeMesh(
        'tow_hitch_pin_handle',
        makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4),
        matHazard
    );
    hitchHandle.position.set(0, 0.12 * S, -0.11 * S);
    hitchHost.add(hitchPlate, hitchJawTop, hitchJawBot, hitchPin, hitchHandle);

    if (L.hasRearCargoRack) {
        const rackMinZ = -L.length * 0.45;
        const rackMaxZ = L.cabRearBotZ - 0.14 * S;
        const rackHalfW = L.width * 0.42;
        const rackTopY = L.deckTopY + 0.24 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rack_side_rail_${tag}`,
                [sgn * rackHalfW, rackTopY, rackMinZ],
                [sgn * rackHalfW, rackTopY, rackMaxZ],
                0.016 * S,
                matSteel,
                { parent: chassisPivot }
            );
            for (const [pTag, zPost] of [['f', rackMaxZ], ['r', rackMinZ]]) {
                makeStrutBetween(
                    `rack_post_${tag}_${pTag}`,
                    [sgn * rackHalfW, L.deckTopY - 0.01 * S, zPost],
                    [sgn * rackHalfW, rackTopY, zPost],
                    0.016 * S,
                    matSteel,
                    { parent: chassisPivot }
                );
            }
        }
        makeStrutBetween(
            'rack_rear_rail',
            [-rackHalfW, rackTopY, rackMinZ],
            [rackHalfW, rackTopY, rackMinZ],
            0.016 * S,
            matSteel,
            { parent: chassisPivot }
        );

        const toolCase = markNamedPart(makeMesh(
            'ramp_utility_case',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.36 * S, 0.020 * S, 2, 2.5)),
            matTrim
        ));
        toolCase.position.set(-0.22 * S, L.deckTopY + 0.115 * S, (rackMinZ + rackMaxZ) * 0.5);
        const caseLatch = makeMesh(
            'utility_case_latch',
            makeRoundedBox(0.18 * S, 0.035 * S, 0.03 * S, 0.006 * S, 1, 2.4),
            matHazard
        );
        caseLatch.position.set(-0.22 * S, L.deckTopY + 0.16 * S, (rackMinZ + rackMaxZ) * 0.5 - 0.18 * S);
        chassisPivot.add(toolCase, caseLatch);

        const chockPts = [
            [-0.08 * S, 0],
            [0.08 * S, 0],
            [0.04 * S, 0.11 * S],
            [-0.06 * S, 0.11 * S]
        ];
        const chockGeo = makeBeveledExtrude(chockPts, 0.14 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 });
        for (const [idx, zOff] of [-0.09 * S, 0.10 * S].entries()) {
            const chock = makeMesh(`wheel_chock_${idx + 1}`, chockGeo, matHazard);
            chock.position.set(0.32 * S, L.deckTopY + 0.01 * S, (rackMinZ + rackMaxZ) * 0.5 + zOff);
            chassisPivot.add(chock);
        }
        chockGeo.dispose();
    }

    if (L.hasRoofBeacon) {
        const beaconZ = L.cabFrontTopZ - 0.18 * S;
        const beaconBase = makeMesh(
            'roof_beacon_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5)),
            matTrim
        );
        beaconBase.position.set(0, L.roofY + 0.026 * S, beaconZ);
        chassisPivot.add(beaconBase);

        const beaconPivot = markNamedPart(mountPivotAtLocal(
            'beacon_pivot',
            chassisPivot,
            [0, L.roofY + 0.05 * S, beaconZ],
            {
                role: 'warning_beacon',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 45, spinAxis: 'y' }
            }
        ));
        const domeGeo = makeLatheProfile([
            [0, 0],
            [L.rBeacon, 0.01 * S],
            [L.rBeacon * 0.96, 0.095 * S],
            [L.rBeacon * 0.72, 0.135 * S],
            [0, 0.145 * S]
        ], 14);
        const beaconDome = makeMesh('roof_beacon_dome', domeGeo, matBeacon, false);
        beaconPivot.add(beaconDome);
        domeGeo.dispose();

        const cageRing = makeMesh(
            'roof_beacon_guard_ring',
            new THREE.TorusGeometry(L.rBeacon * 1.24, 0.008 * S, 6, 14),
            matSteel
        );
        cageRing.rotation.x = Math.PI * 0.5;
        cageRing.position.set(0, L.roofY + 0.14 * S, beaconZ);
        chassisPivot.add(cageRing);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const workHousing = makeMesh(
                `roof_worklight_housing_${tag}`,
                makeRoundedBox(0.11 * S, 0.075 * S, 0.07 * S, 0.012 * S, 1, 2.5),
                matTrim
            );
            workHousing.position.set(sgn * 0.28 * S, L.roofY + 0.055 * S, L.cabFrontTopZ - 0.02 * S);
            const workLens = makeMesh(
                `roof_worklight_lens_${tag}`,
                makeRoundedBox(0.082 * S, 0.048 * S, 0.016 * S, 0.006 * S, 1, 2.5),
                matHeadlight,
                false
            );
            workLens.position.set(sgn * 0.28 * S, L.roofY + 0.055 * S, L.cabFrontTopZ + 0.018 * S);
            chassisPivot.add(workHousing, workLens);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.044 * S,
            matTrim,
            { parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(
                    `steer_${axleTag}${side}_pivot`,
                    chassisPivot,
                    [sgn * L.trackHalfW, L.rWheel, zPos],
                    { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-36, 36] } }
                )
                : chassisPivot;
            const wPivot = mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(
                `wheel_${axleTag}${side}`,
                wPivot,
                { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 },
                { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }
            );
        }
    }
    flareGeo.dispose();

    addSocket(
        'driver_seat',
        chassisPivot,
        interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.34 * S, 0.06 * S],
        [0, 0, 0],
        { accepts: ['character_driver'] }
    );
    addSocket(
        'pintle_mount',
        hitchHost,
        [0, 0, -0.14 * S],
        [0, Math.PI, 0],
        { accepts: ['reins_anchor', 'prop_small'] }
    );
    addAutoCollider(chassisPivot, {
        name: 'col_tug_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });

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
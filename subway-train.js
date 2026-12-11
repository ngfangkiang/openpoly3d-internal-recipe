// Asset: subway_train | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Modern metropolitan subway lead car with twin rail bogies, sliding plug doors,
// full passenger/cab interior, LED destination headsign, and optional roof pantograph.

export const meta = {
    id: 'subway_train',
    name: 'Metropolitan Subway Train',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 4.9,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'subway', 'metro', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'metro_azure',
            options: ['metro_azure', 'emerald_line', 'crimson_express']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.6 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro Azure Line',
            values: { colorway: 'metro_azure', accentColor: '', carLength: 8.4, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Third-Rail',
            values: { colorway: 'emerald_line', accentColor: '', carLength: 7.2, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Boarding Open',
            values: { colorway: 'metro_azure', accentColor: '', carLength: 9.6, hasPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Express Service',
            values: { colorway: 'crimson_express', accentColor: '#00E5FF', carLength: 8.4, hasPantograph: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Emerald Commuter Open',
            values: { colorway: 'emerald_line', accentColor: '#FF9E2C', carLength: 9.0, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['metro_station_platform', 'elevated_rail_viaduct', 'subway_ticket_gate', 'metro_train_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_azure', 'emerald_line', 'crimson_express'], 'metro_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 7.2, 9.6, 8.4);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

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
        metro_azure: {
            body: '#E8EEF5',
            stripe: '#2563EB',
            mask: '#202630',
            seat: '#2F6FD6',
            led: '#00E5FF',
            lineCode: 'M1',
            routeName: 'CENTRAL'
        },
        emerald_line: {
            body: '#EEF3EE',
            stripe: '#2B8A57',
            mask: '#1F2724',
            seat: '#3B8C5A',
            led: '#7CFF6B',
            lineCode: 'M2',
            routeName: 'PARKWAY'
        },
        crimson_express: {
            body: '#F2ECE8',
            stripe: '#C93B4B',
            mask: '#241F24',
            seat: '#B83242',
            led: '#FF9E2C',
            lineCode: 'EX',
            routeName: 'AIRPORT'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_azure;
    const ledHex = resolveHex(accentColor, pal.led);

    const len = carLength * S;
    const halfL = len * 0.5;
    const width = 2.66 * S;
    const halfW = width * 0.5;
    const rWheel = 0.36 * S;
    const wheelW = 0.14 * S;
    const gaugeHalf = 0.74 * S;
    const bogieFrontZ = len * 0.30;
    const bogieRearZ = -len * 0.30;
    const bogieAxleHalf = 0.68 * S;
    const floorY = 0.90 * S;
    const beltlineY = 1.82 * S;
    const windowTopY = 2.66 * S;
    const roofBaseY = 2.86 * S;
    const roofY = 3.16 * S;
    const doorOpenW = 1.44 * S;
    const doorHalfW = doorOpenW * 0.5;
    const doorLeafW = 0.73 * S;
    const doorSlideMax = 0.64 * S;
    const cabWallZ = halfL - 1.24 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width,
        halfW,
        rWheel,
        wheelW,
        gaugeHalf,
        bogieFrontZ,
        bogieRearZ,
        bogieAxleHalf,
        floorY,
        beltlineY,
        windowTopY,
        roofBaseY,
        roofY,
        doorOpenW,
        doorHalfW,
        doorLeafW,
        doorSlideMax,
        cabWallZ,
        wallThick: 0.12 * S,
        hasPantograph
    });

    const matBody = makeMat('mat_train_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.22,
        metalness: 0.16,
        hdrClearcoat: 0.72,
        microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_train_stripe', 'primary_surface', {
        color: pal.stripe,
        roughness: 0.24,
        metalness: 0.12,
        hdrClearcoat: 0.65
    });
    const matMask = makeMat('mat_train_mask', 'secondary_trim', {
        color: pal.mask,
        roughness: 0.44,
        metalness: 0.10
    });
    const matUnderbody = makeMat('mat_train_underbody', 'secondary_trim', {
        color: '#2B303A',
        roughness: 0.86,
        metalness: 0.08,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_train_rubber', 'secondary_trim', {
        color: '#23272F',
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matSteel = makeMat('mat_train_steel', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_train_iron', 'metal_hardware', {
        color: '#414954',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matWheelSteel = makeMat('mat_train_wheel', 'metal_hardware', {
        color: '#9BA6B2',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_train_wheel_hub', 'secondary_trim', {
        color: '#343B44',
        roughness: 0.54,
        metalness: 0.26,
        aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_train_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matFloor = makeMat('mat_train_floor', 'secondary_trim', {
        color: '#5C6470',
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matCaution = makeMat('mat_train_caution', 'secondary_trim', {
        color: '#EAB308',
        roughness: 0.42,
        metalness: 0.05
    });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_train_headlight', 'emissive_core', {
        color: '#FFF8E8',
        roughness: 0.10,
        metalness: 0.05,
        emissive: '#FFF4D6',
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FFF4D6',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFF4D6',
        nightEmissiveIntensity: 1.65,
        nightUseAccent: false
    });
    const matTaillight = makeMat('mat_train_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.50,
        nightUseAccent: false
    });
    const matLedAccent = makeMat('mat_train_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCabinLight = makeMat('mat_train_cabin_light', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.18,
        metalness: 0.02,
        emissive: '#FFF2D6',
        emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FFF2D6',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF2D6',
        nightEmissiveIntensity: 1.15,
        nightUseAccent: false
    });

    const matHeadsignDecal = makeCanvasDecal('mat_train_headsign', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3342';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(20, 22, 118, h - 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, 79, h * 0.52, 106);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(pal.routeName, 160, h * 0.52, w - 184);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.22,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matSideLiveryDecal = makeCanvasDecal('mat_train_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.roundRect(14, 14, 112, h - 28, 18);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, 70, h * 0.52, 98);
        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO 042', 146, h * 0.52, w - 164);
    }, {
        width: 512,
        height: 128,
        transparent: true,
        roughness: 0.32
    });

    const matCabConsoleDecal = makeCanvasDecal('mat_train_console', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('80 KM/H  ATC OK', 32, h * 0.36, w - 64);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(32, h * 0.60, w * 0.58, 18);
        ctx.fillStyle = '#22C55E';
        ctx.fillRect(32, h * 0.78, w * 0.36, 12);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.24,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.1 : 0.38,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_azure;
        const lx = rHex(applied.accentColor, p.led);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(p.stripe);
        if (matByName.mat_train_mask) matByName.mat_train_mask.color.set(p.mask);
        if (matByName.mat_train_seat) matByName.mat_train_seat.color.set(p.seat);
        if (matByName.mat_train_led) {
            matByName.mat_train_led.color.set(lx);
            setDayEmissive(matByName.mat_train_led, lx, 0.28);
            setNightEmissive(matByName.mat_train_led, lx, 1.45);
        }
        if (matByName.mat_train_headsign) {
            setDayEmissive(matByName.mat_train_headsign, lx, 0.35);
            setNightEmissive(matByName.mat_train_headsign, lx, 1.15);
        }
        if (matByName.mat_train_console) {
            setDayEmissive(matByName.mat_train_console, lx, 0.38);
            setNightEmissive(matByName.mat_train_console, lx, 1.1);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-3, 3], z: [-4, 4] }
    }));

    // ---- Primary Underframe & Floor Deck ----
    const floorDeck = markNamedPart(makeMesh(
        'car_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, 0.16 * S, L.length - 0.12 * S, 0.024 * S, 2, 2.5)),
        matFloor
    ));
    floorDeck.position.set(0, L.floorY - 0.08 * S, 0);
    chassisPivot.add(floorDeck);

    const underSpine = makeMesh(
        'underbody_spine',
        makeRoundedBox(L.width * 0.56, 0.26 * S, L.length * 0.88, 0.03 * S, 2, 2.4),
        matUnderbody
    );
    underSpine.position.set(0, L.floorY - 0.24 * S, 0);
    chassisPivot.add(underSpine);

    // Center underbody traction equipment bays & air tanks (clear of bogies)
    const midBayLen = Math.max(1.2 * S, (L.bogieFrontZ - L.bogieRearZ) - 2.35 * S);
    const inverterBox = makeMesh(
        'underbody_inverter_box',
        makeRecessedPanel(L.width * 0.84, 0.38 * S, midBayLen * 0.52, 0.035 * S, 0.045 * S, 0.01 * S, { upAxis: '+x' }),
        matUnderbody
    );
    inverterBox.position.set(0, L.floorY - 0.34 * S, -midBayLen * 0.18);
    chassisPivot.add(inverterBox);

    const tankGeo = makeLatheProfile([
        [0, -0.44 * S], [0.13 * S, -0.42 * S], [0.15 * S, -0.34 * S],
        [0.15 * S, 0.34 * S], [0.13 * S, 0.42 * S], [0, 0.44 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`underbody_air_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matDarkIron);
        tank.position.set(sgn * (L.halfW - 0.44 * S), L.floorY - 0.34 * S, midBayLen * 0.28);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // ---- Twin Rail Bogies & 8 Flanged Steel Wheels ----
    const wheelProfileGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.5],
        [L.rWheel + 0.045 * S, -L.wheelW * 0.38],
        [L.rWheel + 0.045 * S, -L.wheelW * 0.24],
        [L.rWheel, -L.wheelW * 0.20],
        [L.rWheel * 0.985, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], 18);
    wheelProfileGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rWheel * 0.56, -0.05 * S], [L.rWheel * 0.52, 0.055 * S], [0, 0.055 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.01 * S], [0.08 * S, 0.06 * S], [0.095 * S, 0.11 * S],
        [0.08 * S, 0.16 * S], [0.095 * S, 0.21 * S], [0.08 * S, 0.26 * S], [0, 0.27 * S]
    ], 10);

    for (const [bogieTag, bogieZ] of [['f', L.bogieFrontZ], ['r', L.bogieRearZ]]) {
        const bogieBolster = makeMesh(
            `bogie_bolster_${bogieTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.gaugeHalf * 2.15, 0.18 * S, 0.48 * S, 0.022 * S, 2, 2.5)),
            matDarkIron
        );
        bogieBolster.position.set(0, L.rWheel + 0.18 * S, bogieZ);
        chassisPivot.add(bogieBolster);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(
                `bogie_sideframe_${bogieTag}_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.bogieAxleHalf * 2.45, 0.025 * S, 2, 2.5)),
                matUnderbody
            );
            sideFrame.position.set(sgn * (L.gaugeHalf + 0.19 * S), L.rWheel + 0.06 * S, bogieZ);
            chassisPivot.add(sideFrame);

            const coilSpring = makeMesh(`bogie_spring_${bogieTag}_${sideTag}`, springGeo, matSteel);
            coilSpring.position.set(sgn * (L.gaugeHalf + 0.19 * S), L.rWheel + 0.16 * S, bogieZ);
            chassisPivot.add(coilSpring);
        }

        for (const [axleIdx, dz] of [['1', L.bogieAxleHalf], ['2', -L.bogieAxleHalf]]) {
            const zAxle = bogieZ + dz;
            makeStrutBetween(
                `axle_shaft_${bogieTag}${axleIdx}`,
                [-L.gaugeHalf - 0.22 * S, L.rWheel, zAxle],
                [L.gaugeHalf + 0.22 * S, L.rWheel, zAxle],
                0.055 * S,
                matDarkIron,
                { parent: chassisPivot }
            );
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(
                    `wheel_${bogieTag}${side}${axleIdx}_pivot`,
                    chassisPivot,
                    [sgn * L.gaugeHalf, L.rWheel, zAxle],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                );
                const wMesh = makeMesh(`rail_wheel_${bogieTag}${side}${axleIdx}`, wheelProfileGeo, matWheelSteel);
                if (sgn < 0) wMesh.rotation.y = Math.PI;
                const hubMesh = makeMesh(`rail_hub_${bogieTag}${side}${axleIdx}`, hubCapGeo, matWheelHub);
                hubMesh.position.set(sgn * 0.045 * S, 0, 0);
                wPivot.add(wMesh, hubMesh);
            }
        }
    }
    wheelProfileGeo.dispose();
    hubCapGeo.dispose();
    springGeo.dispose();

    // ---- Roof Crown & Side Walls (Genuine Open Doorways at z in [-doorHalfW, +doorHalfW]) ----
    const roofCrown = markNamedPart(makeMesh(
        'car_roof_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.06 * S, L.roofY - L.roofBaseY, L.length - 0.16 * S, 0.11 * S, 3, 2.35, 0.88)),
        matBody
    ));
    roofCrown.position.set(0, (L.roofBaseY + L.roofY) * 0.5, 0);
    chassisPivot.add(roofCrown);

    const roofEaveL = makeMesh('roof_header_l', makeRoundedBox(L.wallThick, L.roofBaseY - L.windowTopY + 0.04 * S, L.length - 0.22 * S, 0.018 * S, 2, 2.5), matBody);
    roofEaveL.position.set(L.halfW - L.wallThick * 0.5, (L.windowTopY + L.roofBaseY) * 0.5, 0);
    const roofEaveR = makeMesh('roof_header_r', makeRoundedBox(L.wallThick, L.roofBaseY - L.windowTopY + 0.04 * S, L.length - 0.22 * S, 0.018 * S, 2, 2.5), matBody);
    roofEaveR.position.set(-(L.halfW - L.wallThick * 0.5), (L.windowTopY + L.roofBaseY) * 0.5, 0);
    chassisPivot.add(roofEaveL, roofEaveR);

    const bayFrontZ0 = L.doorHalfW;
    const bayFrontZ1 = L.halfL - 0.26 * S;
    const bayFrontLen = bayFrontZ1 - bayFrontZ0;
    const bayFrontMidZ = (bayFrontZ0 + bayFrontZ1) * 0.5;

    const bayRearZ0 = -L.halfL + 0.20 * S;
    const bayRearZ1 = -L.doorHalfW;
    const bayRearLen = bayRearZ1 - bayRearZ0;
    const bayRearMidZ = (bayRearZ0 + bayRearZ1) * 0.5;

    const waistH = L.beltlineY - L.floorY;
    const waistMidY = (L.floorY + L.beltlineY) * 0.5;
    const winH = L.windowTopY - L.beltlineY;
    const winMidY = (L.beltlineY + L.windowTopY) * 0.5;

    const sideWaistFrontMeshes = {};
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - L.wallThick * 0.5);

        // Front & rear lower waist walls (leaving center doorway open!)
        const waistF = makeMesh(
            `side_waist_fwd_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, waistH, bayFrontLen, 0.018 * S, 2, 2.5)),
            matBody
        );
        waistF.position.set(wallX, waistMidY, bayFrontMidZ);
        sideWaistFrontMeshes[side] = waistF;

        const waistR = makeMesh(
            `side_waist_aft_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, waistH, bayRearLen, 0.018 * S, 2, 2.5)),
            matBody
        );
        waistR.position.set(wallX, waistMidY, bayRearMidZ);

        // Colorway livery stripes (proud of wall by 10mm)
        const stripeF = makeMesh(`side_stripe_fwd_${side}`, makeRoundedBox(0.022 * S, 0.24 * S, bayFrontLen - 0.04 * S, 0.006 * S, 1, 2.6), matStripe);
        stripeF.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.24 * S, bayFrontMidZ);
        const stripeR = makeMesh(`side_stripe_aft_${side}`, makeRoundedBox(0.022 * S, 0.24 * S, bayRearLen - 0.04 * S, 0.006 * S, 1, 2.6), matStripe);
        stripeR.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.24 * S, bayRearMidZ);

        // Upper accent beltline trim
        const topStripe = makeMesh(`roof_stripe_${side}`, makeRoundedBox(0.022 * S, 0.08 * S, L.length - 0.42 * S, 0.006 * S, 1, 2.6), matStripe);
        topStripe.position.set(sgn * (L.halfW + 0.008 * S), L.windowTopY + 0.11 * S, 0);

        // Doorway threshold caution strip
        const sillStep = makeMesh(`door_sill_${side}`, makeRoundedBox(0.14 * S, 0.026 * S, L.doorOpenW - 0.02 * S, 0.006 * S, 1, 2.6), matCaution);
        sillStep.position.set(sgn * (L.halfW - 0.07 * S), L.floorY + 0.012 * S, 0);

        chassisPivot.add(waistF, waistR, stripeF, stripeR, topStripe, sillStep);

        // Window mullions & panoramic side windows
        const pillarZs = [bayFrontZ1 - 0.08 * S, bayFrontMidZ, L.doorHalfW + 0.08 * S, -L.doorHalfW - 0.08 * S, bayRearMidZ, bayRearZ0 + 0.08 * S];
        pillarZs.forEach((pz, idx) => {
            const pillar = makeMesh(`side_pillar_${side}_${idx}`, makeRoundedBox(L.wallThick * 0.92, winH + 0.04 * S, 0.15 * S, 0.014 * S, 2, 2.5), matMask);
            pillar.position.set(wallX, winMidY, pz);
            chassisPivot.add(pillar);
        });

        const winSpans = [
            [bayFrontZ1 - 0.15 * S, bayFrontMidZ + 0.07 * S],
            [bayFrontMidZ - 0.07 * S, L.doorHalfW + 0.15 * S],
            [-L.doorHalfW - 0.15 * S, bayRearMidZ + 0.07 * S],
            [bayRearMidZ - 0.07 * S, bayRearZ0 + 0.15 * S]
        ];
        winSpans.forEach(([zA, zB], idx) => {
            const wLen = Math.abs(zA - zB);
            const wMid = (zA + zB) * 0.5;
            const pane = makeMesh(`side_window_${side}_${idx}`, makeRoundedBox(0.028 * S, winH - 0.06 * S, wLen - 0.02 * S, 0.008 * S, 1, 2.6), matGlass, false);
            pane.position.set(sgn * (L.halfW - 0.045 * S), winMidY, wMid);
            chassisPivot.add(pane);
        });
    }

    // Mount 512px metro livery & car number decal on both sides
    mountSurfaceDecal('livery_decal_l', sideWaistFrontMeshes.l, matSideLiveryDecal, [1.28 * S, 0.32 * S], {
        face: '+x',
        surfaceOffset: 0.006 * S,
        offsetUV: [0, -0.14 * S],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('livery_decal_r', sideWaistFrontMeshes.r, matSideLiveryDecal, [1.28 * S, 0.32 * S], {
        face: '-x',
        surfaceOffset: 0.006 * S,
        offsetUV: [0, -0.14 * S],
        conformToSurface: 'auto'
    });

    // ---- Articulated Sliding Plug Doors (4 Prismatic Slide Pivots) ----
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (const [leafTag, dirZ] of [['fwd', 1], ['aft', -1]]) {
            const baseZ = dirZ * (L.doorLeafW * 0.5 - 0.005 * S);
            const dPivot = markNamedPart(mountPivotAtLocal(
                `door_${side}_${leafTag}_pivot`,
                chassisPivot,
                [sgn * (L.halfW + 0.022 * S), L.floorY, baseZ],
                {
                    role: 'door_slide',
                    kind: 'prismatic_slide',
                    axes: ['z'],
                    slideAxis: [0, 0, dirZ],
                    limitsMeters: dirZ > 0 ? { z: [0, L.doorSlideMax] } : { z: [-L.doorSlideMax, 0] },
                    defaultOpenRatio: openAmount
                }
            ));
            const slideZ = dirZ * openAmount * L.doorSlideMax;
            const dHost = makeOffsetGroup(dPivot, `door_${side}_${leafTag}_offset`, { rot: [0, 0, 0], pos: [0, 0, slideZ] });

            const doorH = L.windowTopY - L.floorY + 0.04 * S;
            const lowerDoorH = waistH + 0.02 * S;
            const doorLower = makeMesh(
                `door_leaf_lower_${side}_${leafTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, lowerDoorH, L.doorLeafW - 0.02 * S, 0.012 * S, 2, 2.5)),
                matBody
            );
            doorLower.position.set(0, lowerDoorH * 0.5 + 0.02 * S, 0);

            const doorStripe = makeMesh(
                `door_stripe_${side}_${leafTag}`,
                makeRoundedBox(0.016 * S, 0.24 * S, L.doorLeafW - 0.04 * S, 0.005 * S, 1, 2.6),
                matStripe
            );
            doorStripe.position.set(sgn * 0.028 * S, L.beltlineY - L.floorY - 0.24 * S, 0);

            const doorTop = makeMesh(
                `door_leaf_top_${side}_${leafTag}`,
                makeRoundedBox(0.052 * S, 0.10 * S, L.doorLeafW - 0.02 * S, 0.010 * S, 1, 2.5),
                matBody
            );
            doorTop.position.set(0, doorH - 0.05 * S, 0);

            for (const fSgn of [-1, 1]) {
                const stile = makeMesh(
                    `door_stile_${side}_${leafTag}_${fSgn > 0 ? 'a' : 'b'}`,
                    makeRoundedBox(0.052 * S, winH - 0.04 * S, 0.095 * S, 0.008 * S, 1, 2.5),
                    matMask
                );
                stile.position.set(0, waistH + winH * 0.5, fSgn * (L.doorLeafW * 0.5 - 0.055 * S));
                dHost.add(stile);
            }

            const doorGlass = makeMesh(
                `door_glass_${side}_${leafTag}`,
                makeRoundedBox(0.022 * S, winH - 0.08 * S, L.doorLeafW - 0.20 * S, 0.006 * S, 1, 2.6),
                matGlass,
                false
            );
            doorGlass.position.set(0, waistH + winH * 0.5, 0);

            const rubberEdge = makeMesh(
                `door_seal_${side}_${leafTag}`,
                makeRoundedBox(0.058 * S, doorH - 0.04 * S, 0.026 * S, 0.006 * S, 1, 2.6),
                matRubber
            );
            rubberEdge.position.set(0, doorH * 0.5, -dirZ * (L.doorLeafW * 0.5 - 0.006 * S));

            dHost.add(doorLower, doorStripe, doorTop, doorGlass, rubberEdge);
        }
    }

    // ---- Aerodynamic Front Nose Mask, Windshield, LED Headsign & Coupler (+Z) ----
    const noseLower = markNamedPart(makeMesh(
        'front_nose_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, waistH + 0.08 * S, 0.42 * S, 0.08 * S, 3, 2.4)),
        matBody
    ));
    noseLower.position.set(0, waistMidY - 0.02 * S, L.halfL - 0.16 * S);

    const noseMaskFrame = makeMesh(
        'front_mask_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.14 * S, winH + 0.34 * S, 0.24 * S, 0.06 * S, 2, 2.4)),
        matMask
    );
    noseMaskFrame.position.set(0, winMidY + 0.08 * S, L.halfL - 0.12 * S);

    const frontWindshield = makeMesh(
        'front_windshield',
        makeRoundedBox(L.width - 0.38 * S, winH - 0.12 * S, 0.06 * S, 0.02 * S, 2, 2.6),
        matGlass,
        false
    );
    frontWindshield.position.set(0, winMidY - 0.06 * S, L.halfL + 0.015 * S);

    const headsignHousing = makeMesh(
        'front_headsign_housing',
        makeRecessedPanel(1.38 * S, 0.32 * S, 0.10 * S, 0.03 * S, 0.04 * S, 0.012 * S),
        matMask
    );
    headsignHousing.position.set(0, L.windowTopY + 0.08 * S, L.halfL + 0.01 * S);

    const frontBumper = makeMesh(
        'front_anticlimber_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.6)),
        matDarkIron
    );
    frontBumper.position.set(0, L.floorY - 0.06 * S, L.halfL + 0.06 * S);

    const cowCatcher = makeMesh(
        'front_cowcatcher',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.22 * S, 0.18 * S, 0.025 * S, 2, 2.5, 0.84)),
        matUnderbody
    );
    cowCatcher.position.set(0, L.floorY - 0.34 * S, L.halfL - 0.04 * S);

    // Scharfenberg automatic front coupler
    const couplerShank = makeMesh('front_coupler_shank', makeRoundedBox(0.18 * S, 0.16 * S, 0.42 * S, 0.02 * S, 1, 2.5), matDarkIron);
    couplerShank.position.set(0, L.floorY - 0.20 * S, L.halfL + 0.18 * S);
    const couplerHead = makeMesh('front_coupler_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matSteel);
    couplerHead.position.set(0, L.floorY - 0.20 * S, L.halfL + 0.42 * S);

    chassisPivot.add(noseLower, noseMaskFrame, frontWindshield, headsignHousing, frontBumper, cowCatcher, couplerShank, couplerHead);

    mountSurfaceDecal('front_headsign_decal', headsignHousing, matHeadsignDecal, [1.24 * S, 0.24 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.036 * S,
        surfaceOffset: 0.0045 * S
    });

    // Twin front LED headlights, amber marker accents & wipers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.01 * S), matMask);
        hlBezel.position.set(sgn * 0.86 * S, L.floorY + 0.36 * S, L.halfL + 0.025 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.32 * S, 0.10 * S, 0.026 * S, 0.01 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.86 * S, L.floorY + 0.36 * S, L.halfL + 0.056 * S);

        const accentBar = makeMesh(`front_led_strip_${tag}`, makeRoundedBox(0.38 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLedAccent, false);
        accentBar.position.set(sgn * 0.86 * S, L.floorY + 0.48 * S, L.halfL + 0.052 * S);

        makeStrutBetween(
            `wiper_arm_${tag}`,
            [sgn * 0.44 * S, L.beltlineY + 0.02 * S, L.halfL + 0.05 * S],
            [sgn * 0.14 * S, L.beltlineY + 0.46 * S, L.halfL + 0.05 * S],
            0.014 * S,
            matRubber,
            { parent: chassisPivot }
        );
        chassisPivot.add(hlBezel, hlLens, accentBar);
    }

    // ---- Rear Gangway Bellows, Emergency Door & Taillights (-Z, Back-3/4 Polish) ----
    const rearWall = markNamedPart(makeMesh(
        'rear_bulkhead_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.08 * S, L.roofBaseY - L.floorY + 0.06 * S, 0.18 * S, 0.035 * S, 2, 2.5)),
        matBody
    ));
    rearWall.position.set(0, (L.floorY + L.roofBaseY) * 0.5, -L.halfL + 0.09 * S);
    chassisPivot.add(rearWall);

    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(
            `gangway_bellows_rib_${i}`,
            makeRoundedBox(1.24 * S - (i % 2) * 0.06 * S, 1.98 * S - (i % 2) * 0.06 * S, 0.09 * S, 0.028 * S, 2, 2.4),
            matRubber
        );
        rib.position.set(0, L.floorY + 1.02 * S, -L.halfL - 0.05 * S - i * 0.095 * S);
        chassisPivot.add(rib);
    }

    const rearDoor = makeMesh('rear_gangway_door', makeRecessedPanel(0.84 * S, 1.84 * S, 0.08 * S, 0.05 * S, 0.035 * S, 0.012 * S), matDarkIron);
    rearDoor.rotation.y = Math.PI;
    rearDoor.position.set(0, L.floorY + 0.96 * S, -L.halfL - 0.28 * S);

    const rearCoupler = makeMesh('rear_coupler_head', makeRoundedBox(0.28 * S, 0.20 * S, 0.34 * S, 0.025 * S, 2, 2.5), matDarkIron);
    rearCoupler.position.set(0, L.floorY - 0.20 * S, -L.halfL - 0.18 * S);
    chassisPivot.add(rearDoor, rearCoupler);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matMask);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.96 * S, L.floorY + 0.42 * S, -L.halfL - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * 0.96 * S, L.floorY + 0.42 * S, -L.halfL - 0.042 * S);

        const jumperCable = makeMesh(
            `rear_jumper_cable_${tag}`,
            makeTaperedTube([
                [sgn * 0.56 * S, L.floorY + 0.26 * S, -L.halfL - 0.02 * S],
                [sgn * 0.62 * S, L.floorY - 0.04 * S, -L.halfL - 0.16 * S],
                [sgn * 0.44 * S, L.floorY - 0.22 * S, -L.halfL - 0.12 * S]
            ], 0.026 * S, 10, 6),
            matRubber
        );
        chassisPivot.add(tlBezel, tlLens, jumperCable);
    }

    // ---- Interior Driver Cab & Passenger Cabin ----
    const cabPartition = makeMesh('cab_bulkhead_partition', makeRoundedBox(L.width - 0.26 * S, L.roofBaseY - L.floorY - 0.08 * S, 0.08 * S, 0.014 * S, 1, 2.5), matMask);
    cabPartition.position.set(0, (L.floorY + L.roofBaseY) * 0.5, L.cabWallZ);

    const cabDesk = makeMesh('cab_control_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.42 * S, 0.56 * S, 0.44 * S, 0.028 * S, 2, 2.5)), matMask);
    cabDesk.position.set(0, L.floorY + 0.52 * S, L.halfL - 0.56 * S);

    const driverSeatBase = makeMesh('driver_seat_cushion', makeRoundedBox(0.48 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5), matSeat);
    driverSeatBase.position.set(0.32 * S, L.floorY + 0.44 * S, L.cabWallZ + 0.44 * S);
    const driverSeatBack = makeMesh('driver_seat_back', makeRoundedBox(0.46 * S, 0.62 * S, 0.12 * S, 0.03 * S, 2, 2.5), matSeat);
    driverSeatBack.position.set(0.32 * S, L.floorY + 0.78 * S, L.cabWallZ + 0.24 * S);
    const driverSeatPedestal = makeMesh('driver_seat_pedestal', makeRoundedBox(0.18 * S, 0.38 * S, 0.18 * S, 0.02 * S, 1, 2.5), matDarkIron);
    driverSeatPedestal.position.set(0.32 * S, L.floorY + 0.19 * S, L.cabWallZ + 0.44 * S);

    const ceilingLight = makeMesh('cabin_ceiling_light_strip', makeRoundedBox(0.38 * S, 0.04 * S, L.length - 1.8 * S, 0.01 * S, 1, 2.6), matCabinLight, false);
    ceilingLight.position.set(0, L.roofBaseY - 0.03 * S, -0.32 * S);

    chassisPivot.add(cabPartition, cabDesk, driverSeatBase, driverSeatBack, driverSeatPedestal, ceilingLight);

    mountSurfaceDecal('cab_console_mfd', cabDesk, matCabConsoleDecal, [0.58 * S, 0.18 * S], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        offsetUV: [0.30 * S, 0]
    });

    // Longitudinal passenger benches & stainless grab poles
    const benchSpecs = [
        { tag: 'fwd', zCenter: (L.doorHalfW + L.cabWallZ) * 0.5, len: Math.max(0.8 * S, L.cabWallZ - L.doorHalfW - 0.24 * S) },
        { tag: 'aft', zCenter: (-L.doorHalfW + (-L.halfL + 0.28 * S)) * 0.5, len: Math.max(1.2 * S, L.halfL - L.doorHalfW - 0.48 * S) }
    ];
    let seatIdx = 1;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (const bench of benchSpecs) {
            const seatCush = makeMesh(`passenger_bench_${side}_${bench.tag}`, makeRoundedBox(0.46 * S, 0.12 * S, bench.len, 0.028 * S, 2, 2.5), matSeat);
            seatCush.position.set(sgn * (L.halfW - 0.36 * S), L.floorY + 0.44 * S, bench.zCenter);
            const seatBack = makeMesh(`passenger_back_${side}_${bench.tag}`, makeRoundedBox(0.10 * S, 0.44 * S, bench.len - 0.04 * S, 0.024 * S, 2, 2.5), matSeat);
            seatBack.position.set(sgn * (L.halfW - 0.18 * S), L.floorY + 0.72 * S, bench.zCenter);
            const seatPlinth = makeMesh(`passenger_plinth_${side}_${bench.tag}`, makeRoundedBox(0.36 * S, 0.38 * S, bench.len - 0.08 * S, 0.02 * S, 1, 2.5), matDarkIron);
            seatPlinth.position.set(sgn * (L.halfW - 0.34 * S), L.floorY + 0.19 * S, bench.zCenter);
            chassisPivot.add(seatCush, seatBack, seatPlinth);

            for (const subZ of [-0.26 * bench.len, 0.26 * bench.len]) {
                addSocket(
                    `passenger_seat_${seatIdx}`,
                    chassisPivot,
                    [sgn * (L.halfW - 0.42 * S), L.floorY + 0.50 * S, bench.zCenter + subZ],
                    [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0],
                    { accepts: ['character_rider'] }
                );
                seatIdx++;
            }
        }
        // Overhead grab rail & doorway stanchion poles
        makeStrutBetween(
            `overhead_rail_${side}`,
            [sgn * (L.halfW - 0.52 * S), L.roofBaseY - 0.24 * S, -L.halfL + 0.46 * S],
            [sgn * (L.halfW - 0.52 * S), L.roofBaseY - 0.24 * S, L.cabWallZ - 0.16 * S],
            0.020 * S,
            matSteel,
            { parent: chassisPivot }
        );
        for (const dz of [-L.doorHalfW - 0.10 * S, L.doorHalfW + 0.10 * S]) {
            makeStrutBetween(
                `stanchion_pole_${side}_${dz > 0 ? 'f' : 'a'}`,
                [sgn * (L.halfW - 0.52 * S), L.floorY, dz],
                [sgn * (L.halfW - 0.52 * S), L.roofBaseY - 0.02 * S, dz],
                0.022 * S,
                matSteel,
                { parent: chassisPivot }
            );
        }
    }

    // ---- Rooftop HVAC Pods, Asymmetric Comm Antennas & Optional Pantograph (Top-Down Polish) ----
    for (const [hTag, hz] of [['fwd', L.halfL * 0.44], ['aft', -L.halfL * 0.48]]) {
        const hvacPod = makeMesh(
            `roof_hvac_${hTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.28 * S, 1.54 * S, 0.055 * S, 2, 2.4, 0.90)),
            matBody
        );
        hvacPod.position.set(0, L.roofY + 0.11 * S, hz);
        const hvacGrille = makeMesh(
            `roof_hvac_grille_${hTag}`,
            makeRecessedPanel(1.06 * S, 0.06 * S, 0.98 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: '+y' }),
            matUnderbody
        );
        hvacGrille.position.set(0, L.roofY + 0.255 * S, hz);
        chassisPivot.add(hvacPod, hvacGrille);
    }

    // Hero asymmetry: left-side cab mirror camera pod, offset roof GPS dome & right-side HV cable conduit
    const camPodL = makeMesh('cab_camera_pod_l', makeRoundedBox(0.14 * S, 0.10 * S, 0.22 * S, 0.02 * S, 2, 2.5), matMask);
    camPodL.position.set(L.halfW + 0.06 * S, L.windowTopY - 0.14 * S, L.halfL - 0.34 * S);
    const gpsDome = makeMesh(
        'roof_gps_dome_l',
        makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.08 * S], [0.09 * S, 0.13 * S], [0, 0.14 * S]], 12),
        matMask
    );
    gpsDome.position.set(0.68 * S, L.roofY - 0.02 * S, L.halfL - 0.72 * S);
    const hvConduitR = makeMesh(
        'roof_hv_conduit_r',
        makeRoundedBox(0.08 * S, 0.06 * S, L.length * 0.62, 0.015 * S, 1, 2.5),
        matDarkIron
    );
    hvConduitR.position.set(-0.92 * S, L.roofY + 0.01 * S, -0.20 * S);
    chassisPivot.add(camPodL, gpsDome, hvConduitR);

    if (L.hasPantograph) {
        const pantoBase = makeMesh('pantograph_base_frame', makeRoundedBox(1.18 * S, 0.08 * S, 1.04 * S, 0.018 * S, 2, 2.5), matDarkIron);
        pantoBase.position.set(0, L.roofY + 0.03 * S, 0.04 * S);
        chassisPivot.add(pantoBase);

        const insGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.062 * S, 0.04 * S], [0.075 * S, 0.08 * S], [0.055 * S, 0.13 * S], [0, 0.14 * S]
        ], 10);
        for (const sx of [-0.46 * S, 0.46 * S]) {
            for (const sz of [-0.36 * S, 0.36 * S]) {
                const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'a'}`, insGeo, matCaution);
                ins.position.set(sx, L.roofY + 0.06 * S, 0.04 * S + sz);
                chassisPivot.add(ins);
            }
        }
        insGeo.dispose();

        const pantoPivot = markNamedPart(mountPivotAtLocal(
            'pantograph_pivot',
            chassisPivot,
            [0, L.roofY + 0.18 * S, -0.26 * S],
            { role: 'mechanism_hinge', axes: ['x'], limitsDeg: { x: [-18, 12] } }
        ));
        const pantoHost = makeGroup('pantograph_arm_assembly');
        pantoPivot.add(pantoHost);

        makeStrutBetween('panto_lower_arm', [0, 0, 0], [0, 0.44 * S, 0.68 * S], 0.034 * S, matSteel, { parent: pantoHost });
        makeStrutBetween('panto_upper_arm_l', [-0.22 * S, 0.44 * S, 0.68 * S], [-0.36 * S, 0.84 * S, 0.14 * S], 0.024 * S, matSteel, { parent: pantoHost });
        makeStrutBetween('panto_upper_arm_r', [0.22 * S, 0.44 * S, 0.68 * S], [0.36 * S, 0.84 * S, 0.14 * S], 0.024 * S, matSteel, { parent: pantoHost });
        makeStrutBetween('panto_elbow_crossbar', [-0.26 * S, 0.44 * S, 0.68 * S], [0.26 * S, 0.44 * S, 0.68 * S], 0.028 * S, matDarkIron, { parent: pantoHost });

        const collectorBow = makeMesh('panto_collector_bow', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.055 * S, 0.24 * S, 0.016 * S, 2, 2.5)), matDarkIron);
        collectorBow.position.set(0, 0.86 * S, 0.14 * S);
        const carbonStrip = makeMesh('panto_carbon_strip', makeRoundedBox(1.18 * S, 0.03 * S, 0.10 * S, 0.008 * S, 1, 2.6), matRubber);
        carbonStrip.position.set(0, 0.895 * S, 0.14 * S);
        pantoHost.add(collectorBow, carbonStrip);
    } else {
        const roofFairing = makeMesh('roof_thirdrail_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.16 * S, 1.32 * S, 0.04 * S, 2, 2.5)), matUnderbody);
        roofFairing.position.set(0, L.roofY + 0.05 * S, 0);
        chassisPivot.add(roofFairing);
    }

    // ---- Mandatory Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.32 * S, L.floorY + 0.50 * S, L.cabWallZ + 0.44 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_subway_car_body',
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
            wheelbase: Number((L.bogieFrontZ - L.bogieRearZ).toFixed(4))
        }
    });
}
// Asset: railway_subway_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: #16A Stylized Hero Transit Subway Car | Rig: wheeled_vehicle (Bogies + Sliding Pocket Doors + Pantograph)
// Features: Open Hollow Cabin Interior, 8 Flanged Rail Wheels, 512px LED Headsign & Livery Decals, Night Mode

export const meta = {
    id: 'railway_subway_car',
    name: 'Railway Subway Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'subway', 'metro', 'railway', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_azure', options: ['metro_azure', 'tokyo_emerald', 'crimson_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.4, max: 8.8, step: 0.6 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Azure', values: { colorway: 'metro_azure', accentColor: '', chassisLength: 7.6, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Underground', values: { colorway: 'tokyo_emerald', accentColor: '', chassisLength: 6.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Express Boarding', values: { colorway: 'metro_azure', accentColor: '', chassisLength: 8.8, hasPantograph: true, openAmount: 0.9, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Line', values: { colorway: 'crimson_express', accentColor: '#00E5FF', chassisLength: 7.6, hasPantograph: false, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Commuter', values: { colorway: 'tokyo_emerald', accentColor: '#FF9E2C', chassisLength: 8.2, hasPantograph: true, openAmount: 0.75, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['metro_rail_track_straight', 'subway_station_platform', 'metro_ticket_gate', 'transit_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_azure', 'tokyo_emerald', 'crimson_express'], 'metro_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 6.4, 8.8, 7.6);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasPantograph, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_azure: { body: '#DCE4EC', stripe: '#2F6FD6', nose: '#26303D', seat: '#35629E', led: '#FF9E2C', head: '#EEF8FF', lineCode: 'M1', routeLabel: 'CENTRAL LOOP' },
        tokyo_emerald: { body: '#E6ECEF', stripe: '#2E8B57', nose: '#24312C', seat: '#3E7A56', led: '#FFBE3B', head: '#FFF8E6', lineCode: 'E4', routeLabel: 'YAMANOTE EXP' },
        crimson_express: { body: '#D9DFE6', stripe: '#C93B4B', nose: '#2A2328', seat: '#9A3846', led: '#00E5FF', head: '#F0FAFF', lineCode: 'R9', routeLabel: 'AIRPORT LINK' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_azure;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 2.34 * S,
        halfW: 1.17 * S,
        floorY: 0.76 * S,
        beltlineY: 1.56 * S,
        windowTopY: 2.40 * S,
        roofY: 2.74 * S,
        roofCrownY: 2.94 * S,
        rWheel: 0.34 * S,
        wheelW: 0.14 * S,
        trackHalfW: 0.72 * S,
        bogieSpreadZ: (chassisLength * 0.5 - 1.55) * S,
        axleHalfSpan: 0.68 * S,
        doorBayHalfW: 0.62 * S,
        doorW: 0.61 * S,
        doorH: 1.62 * S,
        maxSlideZ: 0.54 * S,
        frontCabZ: (chassisLength * 0.5 - 0.72) * S,
        rearEndZ: -(chassisLength * 0.5 - 0.18) * S,
        wallT: 0.10 * S
    });

    const matBody = makeMat('mat_subway_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.84, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_subway_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.72
    });
    const matNose = makeMat('mat_subway_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.42, metalness: 0.24, hdrClearcoat: 0.40
    });
    const matTrim = makeMat('mat_subway_trim', 'secondary_trim', {
        color: '#2B313A', roughness: 0.84, metalness: 0.05, microKind: 'rubber'
    });
    const matBogie = makeMat('mat_subway_bogie', 'metal_hardware', {
        color: '#3A414A', roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72
    });
    const matWheel = makeMat('mat_subway_wheel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_subway_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFloor = makeMat('mat_subway_floor', 'stone_mineral', {
        color: '#525964', roughness: 0.86, metalness: 0.02
    });
    const matSeat = makeMat('mat_subway_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_subway_glass', 'glass_clear', {
        color: '#7CC6E8', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_subway_headlight', 'emissive_core', {
        color: pal.head, roughness: 0.12, metalness: 0.05,
        emissive: pal.head, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: pal.head, dayEmissiveIntensity: 0.35, nightEmissive: pal.head, nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_subway_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLed = makeMat('mat_subway_cabin_led', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.18, metalness: 0.04,
        emissive: '#FFF4DC', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.22, nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matAccentLed = makeMat('mat_subway_accent_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.04,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeadsignDecal = makeCanvasDecal('decal_subway_headsign', (ctx, w, h) => {
        ctx.fillStyle = '#10151C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3544';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(20, 22, 118, h - 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, 79, h * 0.52, 108);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(pal.routeLabel, 158, h * 0.53, w - 176);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.16,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.1
    });

    const matSideBadgeDecal = makeCanvasDecal('decal_subway_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(24, 28, 112, h - 56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, 80, h * 0.52, 100);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO 04', 156, h * 0.52, w - 180);
    }, { width: 512, height: 128, roughness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_azure;
        const lx = rHex(applied.accentColor, p.led);
        if (matByName.mat_subway_body) matByName.mat_subway_body.color.set(p.body);
        if (matByName.mat_subway_stripe) matByName.mat_subway_stripe.color.set(p.stripe);
        if (matByName.mat_subway_nose) matByName.mat_subway_nose.color.set(p.nose);
        if (matByName.mat_subway_seat) matByName.mat_subway_seat.color.set(p.seat);
        if (matByName.mat_subway_accent_led) {
            matByName.mat_subway_accent_led.color.set(lx);
            setDayEmissive(matByName.mat_subway_accent_led, lx, 0.35);
            setNightEmissive(matByName.mat_subway_accent_led, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-3, 3], z: [-4, 4] }
    }));

    // 1. Primary Underframe & Floor Deck
    const floorDeck = markNamedPart(makeMesh(
        'subway_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, 0.18 * S, L.length - 0.16 * S, 0.03 * S, 2, 2.5)),
        matFloor
    ));
    floorDeck.position.set(0, L.floorY - 0.09 * S, 0);
    chassisPivot.add(floorDeck);

    const underframeBeam = makeMesh(
        'underframe_spine',
        makeRoundedBox(L.width * 0.64, 0.14 * S, L.length - 0.42 * S, 0.025 * S, 2, 2.4),
        matBogie
    );
    underframeBeam.position.set(0, L.floorY - 0.22 * S, 0);
    chassisPivot.add(underframeBeam);

    // Underfloor traction inverter boxes & cylindrical air brake tanks
    const invBoxGeo = makeRoundedBox(0.56 * S, 0.32 * S, 1.18 * S, 0.03 * S, 2, 2.4);
    const invBoxL = makeMesh('underfloor_inverter_l', bakeConvexEdgeHighlight(invBoxGeo), matBogie);
    invBoxL.position.set(L.halfW - 0.34 * S, L.floorY - 0.31 * S, 0.25 * S);
    const invBoxR = makeMesh('underfloor_battery_r', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.30 * S, 0.96 * S, 0.03 * S, 2, 2.4)), matTrim);
    invBoxR.position.set(-(L.halfW - 0.34 * S), L.floorY - 0.30 * S, -0.35 * S);
    chassisPivot.add(invBoxL, invBoxR);
    invBoxGeo.dispose();

    const rTank = 0.13 * S;
    const tankGeo = makeLatheProfile([[0, 0], [rTank * 0.85, 0.03 * S], [rTank, 0.08 * S], [rTank, 0.78 * S], [rTank * 0.85, 0.83 * S], [0, 0.86 * S]], 10);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [-0.66 * S, -0.36 * S].entries()) {
        const tank = makeMesh(`air_brake_tank_${idx + 1}`, tankGeo, matSteel);
        tank.position.set(xOff, L.floorY - 0.32 * S, 0.42 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // 2. Sculpted Vaulted Roof Shell
    const roofPts = [
        [-L.halfW + 0.02 * S, 0],
        [-L.halfW + 0.08 * S, 0.16 * S],
        [-L.halfW * 0.58, 0.25 * S],
        [0, 0.28 * S],
        [L.halfW * 0.58, 0.25 * S],
        [L.halfW - 0.08 * S, 0.16 * S],
        [L.halfW - 0.02 * S, 0]
    ];
    const roofGeo = makeBeveledExtrude(roofPts, L.length - 0.22 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const roofShell = markNamedPart(makeMesh('subway_roof_shell', bakeConvexEdgeHighlight(roofGeo), matBody));
    roofShell.position.set(0, L.roofY - 0.06 * S, 0);
    chassisPivot.add(roofShell);
    roofGeo.dispose();

    // 3. Modular Side Walls, Panoramic Windows & Openable Double Pocket Doors
    const bodySpanZ = L.length - 0.74 * S;
    const doorCenterZ = 0.0;
    const doorMinZ = doorCenterZ - L.doorBayHalfW;
    const doorMaxZ = doorCenterZ + L.doorBayHalfW;
    const wallFrontEndZ = L.frontCabZ - 0.02 * S;
    const wallRearEndZ = L.rearEndZ + 0.02 * S;
    const frontWallLen = wallFrontEndZ - doorMaxZ;
    const rearWallLen = doorMinZ - wallRearEndZ;
    const frontWallMidZ = (wallFrontEndZ + doorMaxZ) * 0.5;
    const rearWallMidZ = (doorMinZ + wallRearEndZ) * 0.5;

    const lowerWallH = L.beltlineY - L.floorY + 0.08 * S;
    const lowerWallY = L.floorY + lowerWallH * 0.5 - 0.04 * S;
    const upperFriezeH = L.roofY - L.windowTopY + 0.06 * S;
    const upperFriezeY = L.windowTopY + upperFriezeH * 0.5 - 0.02 * S;
    const winH = L.windowTopY - L.beltlineY;
    const winY = (L.beltlineY + L.windowTopY) * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.halfW - L.wallT * 0.5);

        // Upper header frieze spanning full length above windows & doors
        const frieze = makeMesh(
            `side_frieze_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, upperFriezeH, bodySpanZ, 0.02 * S, 2, 2.5)),
            matBody
        );
        frieze.position.set(wallX, upperFriezeY, -0.18 * S);
        chassisPivot.add(frieze);

        // Top livery stripe along header
        const topStripe = makeMesh(
            `top_stripe_${side}`,
            makeRoundedBox(0.024 * S, 0.095 * S, bodySpanZ - 0.06 * S, 0.006 * S, 1, 2.6),
            matStripe
        );
        topStripe.position.set(sgn * (L.halfW + 0.008 * S), L.windowTopY + 0.10 * S, -0.18 * S);
        chassisPivot.add(topStripe);

        // Door status amber lamp above doorway
        const doorLamp = makeMesh(
            `door_status_lamp_${side}`,
            makeRoundedBox(0.036 * S, 0.055 * S, 0.24 * S, 0.01 * S, 1, 2.5),
            matAccentLed,
            false
        );
        doorLamp.position.set(sgn * (L.halfW + 0.018 * S), L.windowTopY + 0.14 * S, doorCenterZ);
        chassisPivot.add(doorLamp);

        // Doorway threshold step sill (visible when doors slide open)
        const sill = makeMesh(
            `door_threshold_${side}`,
            makeRoundedBox(L.wallT + 0.04 * S, 0.05 * S, L.doorBayHalfW * 2.02, 0.01 * S, 1, 2.5),
            matSteel
        );
        sill.position.set(wallX, L.floorY + 0.015 * S, doorCenterZ);
        chassisPivot.add(sill);

        // Front & rear lower wall sections flanking the open door bay
        for (const [segTag, segMidZ, segLen] of [['f', frontWallMidZ, frontWallLen], ['r', rearWallMidZ, rearWallLen]]) {
            const lowerWall = makeMesh(
                `lower_wall_${side}${segTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, segLen, 0.02 * S, 2, 2.5)),
                matBody
            );
            lowerWall.position.set(wallX, lowerWallY, segMidZ);
            chassisPivot.add(lowerWall);

            // Bold mid-body metro livery stripe
            const midStripe = makeMesh(
                `livery_stripe_${side}${segTag}`,
                makeRoundedBox(0.024 * S, 0.20 * S, segLen - 0.04 * S, 0.008 * S, 1, 2.6),
                matStripe
            );
            midStripe.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.16 * S, segMidZ);
            chassisPivot.add(midStripe);

            // Stainless lower rubbing rail
            const rubRail = makeMesh(
                `rub_rail_${side}${segTag}`,
                makeRoundedBox(0.028 * S, 0.065 * S, segLen - 0.04 * S, 0.01 * S, 1, 2.5),
                matSteel
            );
            rubRail.position.set(sgn * (L.halfW + 0.01 * S), L.floorY + 0.08 * S, segMidZ);
            chassisPivot.add(rubRail);

            // Side route badge decal on front lower flank
            if (segTag === 'f') {
                mountSurfaceDecal(`side_badge_${side}`, lowerWall, matSideBadgeDecal, [0.92 * S, 0.23 * S], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.028 * S, offsetUV: [0, -0.06 * S]
                });
            }

            // End piers & center window mullion
            const pierW = 0.18 * S;
            const zPositions = [segMidZ - segLen * 0.5 + pierW * 0.5, segMidZ, segMidZ + segLen * 0.5 - pierW * 0.5];
            for (const [pIdx, pz] of zPositions.entries()) {
                const pier = makeMesh(
                    `window_pier_${side}${segTag}_${pIdx}`,
                    makeRoundedBox(L.wallT, winH + 0.04 * S, pIdx === 1 ? 0.11 * S : pierW, 0.016 * S, 2, 2.5),
                    pIdx === 1 ? matNose : matBody
                );
                pier.position.set(wallX, winY, pz);
                chassisPivot.add(pier);
            }

            // Two recessed panoramic tinted windows per segment
            const paneSpan = (segLen - pierW * 2 - 0.11 * S) * 0.5;
            for (const [wIdx, wSign] of [-1, 1].entries()) {
                const wz = segMidZ + wSign * (paneSpan * 0.5 + 0.055 * S);
                const wFrame = makeMesh(
                    `win_frame_${side}${segTag}_${wIdx}`,
                    makeRoundedBox(L.wallT * 0.65, winH - 0.02 * S, paneSpan + 0.02 * S, 0.02 * S, 1, 2.5),
                    matTrim
                );
                wFrame.position.set(sgn * (L.halfW - L.wallT * 0.62), winY, wz);
                const wGlass = makeMesh(
                    `win_glass_${side}${segTag}_${wIdx}`,
                    makeRoundedBox(0.022 * S, winH - 0.08 * S, paneSpan - 0.04 * S, 0.008 * S, 1, 2.4),
                    matGlass,
                    false
                );
                wGlass.position.set(sgn * (L.halfW - L.wallT * 0.36), winY, wz);
                chassisPivot.add(wFrame, wGlass);
            }
        }

        // Articulated Sliding Double Pocket Doors (prismatic_slide along Z)
        for (const [leafTag, leafDir] of [['f', 1], ['r', -1]]) {
            const baseZ = doorCenterZ + leafDir * (L.doorW * 0.5 + 0.006 * S);
            const slideLimits = leafDir > 0 ? [0, L.maxSlideZ] : [-L.maxSlideZ, 0];
            const dPivot = markNamedPart(mountPivotAtLocal(`door_${side}${leafTag}_pivot`, chassisPivot, [sgn * (L.halfW + 0.026 * S), L.floorY + L.doorH * 0.5 + 0.02 * S, baseZ], {
                role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: slideLimits }, defaultOpenRatio: openAmount
            }));
            const dHost = makeOffsetGroup(dPivot, `door_${side}${leafTag}_offset`, { pos: [0, 0, leafDir * openAmount * L.maxSlideZ] });

            const doorLower = makeMesh(
                `door_panel_${side}${leafTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.doorH, L.doorW - 0.016 * S, 0.014 * S, 2, 2.5)),
                matBody
            );
            const doorStripe = makeMesh(
                `door_stripe_${side}${leafTag}`,
                makeRoundedBox(0.056 * S, 0.20 * S, L.doorW - 0.032 * S, 0.008 * S, 1, 2.5),
                matStripe
            );
            doorStripe.position.set(sgn * 0.006 * S, -0.19 * S, 0);
            const doorWinFrame = makeMesh(
                `door_win_frame_${side}${leafTag}`,
                makeRoundedBox(0.054 * S, 0.72 * S, L.doorW * 0.66, 0.02 * S, 1, 2.5),
                matTrim
            );
            doorWinFrame.position.set(0, 0.34 * S, 0);
            const doorWinGlass = makeMesh(
                `door_win_glass_${side}${leafTag}`,
                makeRoundedBox(0.062 * S, 0.64 * S, L.doorW * 0.56, 0.01 * S, 1, 2.4),
                matGlass,
                false
            );
            doorWinGlass.position.set(sgn * 0.004 * S, 0.34 * S, 0);
            const doorGasket = makeMesh(
                `door_gasket_${side}${leafTag}`,
                makeRoundedBox(0.052 * S, L.doorH - 0.02 * S, 0.028 * S, 0.006 * S, 1, 2.4),
                matTrim
            );
            doorGasket.position.set(0, 0, -leafDir * (L.doorW * 0.5 - 0.016 * S));
            dHost.add(doorLower, doorStripe, doorWinFrame, doorWinGlass, doorGasket);
        }
    }

    // 4. Aerodynamic Front Cab Nose (+Z)
    const noseLower = markNamedPart(makeMesh(
        'front_nose_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.02 * S, L.beltlineY - L.floorY + 0.14 * S, 0.74 * S, 0.12 * S, 2, 2.4)),
        matBody
    ));
    noseLower.position.set(0, L.floorY + (L.beltlineY - L.floorY) * 0.5 - 0.02 * S, L.halfL - 0.38 * S);

    const noseMask = makeMesh(
        'front_nose_mask',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 1.38 * S, 0.24 * S, 0.08 * S, 2, 2.4)),
        matNose
    );
    noseMask.position.set(0, L.beltlineY + 0.36 * S, L.halfL - 0.15 * S);
    noseMask.rotation.x = -0.14;

    const frontWindshield = markNamedPart(makeMesh(
        'front_windshield',
        makeRoundedBox(L.width * 0.76, 0.86 * S, 0.05 * S, 0.02 * S, 2, 2.5),
        matGlass,
        false
    ));
    frontWindshield.position.set(0, L.beltlineY + 0.44 * S, L.halfL - 0.04 * S);
    frontWindshield.rotation.x = -0.14;

    // Front brow & glowing 512px LED destination headsign
    const frontBrow = makeMesh(
        'front_destination_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.34 * S, 0.58 * S, 0.07 * S, 2, 2.4)),
        matNose
    );
    frontBrow.position.set(0, L.roofY - 0.06 * S, L.halfL - 0.38 * S);
    const headsignHousing = makeMesh(
        'front_headsign_housing',
        makeRecessedPanel(1.24 * S, 0.26 * S, 0.10 * S, 0.026 * S, 0.04 * S, 0.01 * S),
        matTrim
    );
    headsignHousing.position.set(0, L.roofY - 0.05 * S, L.halfL - 0.09 * S);
    mountSurfaceDecal('front_headsign_led', headsignHousing, matHeadsignDecal, [1.12 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.006 * S, insideRecess: true, recessDepth: 0.032 * S
    });

    // Asymmetric windshield wiper blade & cab side mirrors
    const wiperPivot = mountPivotAtLocal('wiper_pivot', chassisPivot, [0.36 * S, L.beltlineY + 0.04 * S, L.halfL - 0.01 * S], {
        role: 'wiper_sweep', axes: ['z'], limitsDeg: { z: [-10, 75] }
    });
    const wiperArm = makeStrutBetween('wiper_arm', [0, 0, 0], [-0.46 * S, 0.48 * S, -0.06 * S], 0.014 * S, matTrim, { parent: wiperPivot });
    wiperArm.castShadow = true;

    // Front bumper, anti-climber ribs & Scharfenberg coupler
    const frontBumper = makeMesh(
        'front_anti_climber',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.5)),
        matTrim
    );
    frontBumper.position.set(0, L.floorY - 0.12 * S, L.halfL + 0.01 * S);

    const skirtPlow = makeMesh(
        'front_obstacle_deflector',
        makeRoundedBox(L.width * 0.84, 0.26 * S, 0.14 * S, 0.025 * S, 2, 2.4),
        matBogie
    );
    skirtPlow.position.set(0, L.floorY - 0.34 * S, L.halfL - 0.10 * S);
    skirtPlow.rotation.x = 0.22;

    const couplerF = makeMesh('front_coupler_head', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matSteel);
    couplerF.position.set(0, L.floorY - 0.18 * S, L.halfL + 0.20 * S);
    makeStrutBetween('front_coupler_shank', [0, L.floorY - 0.18 * S, L.halfL - 0.20 * S], [0, L.floorY - 0.18 * S, L.halfL + 0.16 * S], 0.055 * S, matBogie, { parent: chassisPivot });

    chassisPivot.add(noseLower, noseMask, frontWindshield, frontBrow, headsignHousing, frontBumper, skirtPlow, couplerF);

    // Front headlights & red marker lights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.18 * S, 0.09 * S, 0.024 * S, 0.04 * S, 0.01 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.floorY + 0.34 * S, L.halfL - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.11 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.76 * S, L.floorY + 0.34 * S, L.halfL + 0.015 * S);
        const mkLens = makeMesh(`marker_light_${tag}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.03 * S, 0.01 * S, 1, 2.6), matTaillight, false);
        mkLens.position.set(sgn * 0.58 * S, L.floorY + 0.34 * S, L.halfL + 0.015 * S);
        chassisPivot.add(hlBezel, hlLens, mkLens);
    }

    // 5. Rear Inter-Car Gangway & Back-3/4 Detail (-Z)
    const rearBulkhead = markNamedPart(makeMesh(
        'rear_end_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, L.roofY - L.floorY, 0.16 * S, 0.03 * S, 2, 2.5)),
        matBody
    ));
    rearBulkhead.position.set(0, (L.floorY + L.roofY) * 0.5, L.rearEndZ);
    chassisPivot.add(rearBulkhead);

    // Accordion rubber gangway bellows (4 sculpted ribs)
    for (let i = 0; i < 4; i++) {
        const zRib = L.rearEndZ - (0.11 + i * 0.075) * S;
        const rib = makeMesh(
            `gangway_bellows_rib_${i + 1}`,
            makeRoundedBox(1.18 * S, 1.88 * S, 0.06 * S, 0.025 * S, 2, 2.4),
            matTrim
        );
        rib.position.set(0, L.floorY + 0.96 * S, zRib);
        chassisPivot.add(rib);
    }
    const gangwayDoor = makeMesh('rear_gangway_door', makeRoundedBox(0.84 * S, 1.72 * S, 0.06 * S, 0.02 * S, 1, 2.5), matSteel);
    gangwayDoor.position.set(0, L.floorY + 0.90 * S, L.rearEndZ - 0.36 * S);
    const gangwayWin = makeMesh('rear_gangway_glass', makeRoundedBox(0.50 * S, 0.66 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlass, false);
    gangwayWin.position.set(0, L.floorY + 1.24 * S, L.rearEndZ - 0.39 * S);
    const couplerR = makeMesh('rear_coupler_head', makeRoundedBox(0.26 * S, 0.18 * S, 0.30 * S, 0.03 * S, 2, 2.4), matSteel);
    couplerR.position.set(0, L.floorY - 0.18 * S, L.rearEndZ - 0.32 * S);
    chassisPivot.add(gangwayDoor, gangwayWin, couplerR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.86 * S, L.floorY + 0.38 * S, L.rearEndZ - 0.08 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.86 * S, L.floorY + 0.38 * S, L.rearEndZ - 0.11 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Asymmetric rear high-voltage jumper cable coil on right rear corner
    const jumperGeo = makeTaperedTube([
        [-0.78 * S, L.floorY + 0.68 * S, L.rearEndZ - 0.09 * S],
        [-0.86 * S, L.floorY + 0.36 * S, L.rearEndZ - 0.24 * S],
        [-0.72 * S, L.floorY + 0.12 * S, L.rearEndZ - 0.18 * S]
    ], 0.024 * S, 10, 6);
    chassisPivot.add(makeMesh('rear_jumper_cable', jumperGeo, matTrim));
    jumperGeo.dispose();

    // 6. Open Cabin Interior (Driver Console, Longitudinal Benches, Grab Poles & Ceiling LEDs)
    const cabDash = makeMesh('cab_driver_console', makeRoundedBox(1.56 * S, 0.56 * S, 0.44 * S, 0.04 * S, 2, 2.4), matNose);
    cabDash.position.set(0, L.floorY + 0.42 * S, L.halfL - 0.56 * S);
    const driverSeatBase = makeMesh('cab_driver_seat', makeRoundedBox(0.48 * S, 0.46 * S, 0.46 * S, 0.05 * S, 2, 2.5), matSeat);
    driverSeatBase.position.set(0.32 * S, L.floorY + 0.28 * S, L.halfL - 1.10 * S);
    const driverSeatBack = makeMesh('cab_driver_backrest', makeRoundedBox(0.46 * S, 0.66 * S, 0.12 * S, 0.04 * S, 2, 2.5), matSeat);
    driverSeatBack.position.set(0.32 * S, L.floorY + 0.68 * S, L.halfL - 1.28 * S);
    chassisPivot.add(cabDash, driverSeatBase, driverSeatBack);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [segTag, segMidZ, segLen] of [['f', frontWallMidZ - 0.18 * S, frontWallLen - 0.42 * S], ['r', rearWallMidZ + 0.10 * S, rearWallLen - 0.34 * S]]) {
            const benchLen = Math.max(0.85 * S, segLen);
            const benchCushion = makeMesh(`passenger_bench_${side}${segTag}`, makeRoundedBox(0.46 * S, 0.14 * S, benchLen, 0.035 * S, 2, 2.5), matSeat);
            benchCushion.position.set(sgn * (L.halfW - 0.33 * S), L.floorY + 0.38 * S, segMidZ);
            const benchBack = makeMesh(`passenger_backrest_${side}${segTag}`, makeRoundedBox(0.11 * S, 0.48 * S, benchLen, 0.03 * S, 2, 2.5), matSeat);
            benchBack.position.set(sgn * (L.halfW - 0.16 * S), L.floorY + 0.66 * S, segMidZ);
            chassisPivot.add(benchCushion, benchBack);
        }
        // Overhead grab rail & vertical stainless stanchion poles
        makeStrutBetween(`overhead_handrail_${side}`, [sgn * 0.56 * S, L.roofY - 0.26 * S, L.rearEndZ + 0.45 * S], [sgn * 0.56 * S, L.roofY - 0.26 * S, L.frontCabZ - 0.35 * S], 0.018 * S, matSteel, { parent: chassisPivot });
        for (const [pIdx, pz] of [doorMinZ - 0.12 * S, doorMaxZ + 0.12 * S].entries()) {
            makeStrutBetween(`stanchion_pole_${side}_${pIdx + 1}`, [sgn * 0.56 * S, L.floorY, pz], [sgn * 0.56 * S, L.roofY - 0.06 * S, pz], 0.022 * S, matSteel, { parent: chassisPivot });
        }
    }

    // Ceiling interior LED light strips (visible through panoramic windows & open doors at night)
    for (const [idx, zPos] of [-L.halfL * 0.46, 0, L.halfL * 0.40].entries()) {
        const strip = makeMesh(`cabin_ceiling_led_${idx + 1}`, makeRoundedBox(0.36 * S, 0.04 * S, 1.25 * S, 0.01 * S, 1, 2.5), matCabinLed, false);
        strip.position.set(0, L.roofY - 0.08 * S, zPos);
        chassisPivot.add(strip);
    }

    // 7. Top-Down Roof Equipment: Dual HVAC Units, Asymmetric Antenna & Optional Pantograph
    for (const [idx, hvacZ] of [-L.halfL * 0.48, L.halfL * 0.44].entries()) {
        const hvacPod = markNamedPart(makeMesh(
            `roof_hvac_unit_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.26 * S, 1.38 * S, 0.05 * S, 2, 2.5)),
            matBody
        ));
        hvacPod.position.set(0, L.roofCrownY + 0.03 * S, hvacZ);
        const hvacVent = makeMesh(
            `roof_hvac_grille_${idx + 1}`,
            makeRecessedPanel(1.06 * S, 0.07 * S, 0.96 * S, 0.04 * S, 0.035 * S, 0.01 * S, { upAxis: '+y' }),
            matTrim
        );
        hvacVent.position.set(0, L.roofCrownY + 0.15 * S, hvacZ);
        chassisPivot.add(hvacPod, hvacVent);
    }

    // Hero asymmetric roof radio antenna & horn pod offset to +X near front cab
    const antennaBase = makeMesh('roof_antenna_pod', makeRoundedBox(0.18 * S, 0.10 * S, 0.34 * S, 0.02 * S, 2, 2.4), matNose);
    antennaBase.position.set(0.48 * S, L.roofCrownY + 0.01 * S, L.halfL - 0.92 * S);
    makeStrutBetween('roof_antenna_mast', [0.48 * S, L.roofCrownY + 0.04 * S, L.halfL - 0.98 * S], [0.48 * S, L.roofCrownY + 0.42 * S, L.halfL - 1.06 * S], [0.016 * S, 0.008 * S], matSteel, { parent: chassisPivot });
    chassisPivot.add(antennaBase);

    if (hasPantograph) {
        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, L.roofCrownY + 0.02 * S, 0], {
            role: 'pantograph_lift', axes: ['x'], limitsDeg: { x: [-18, 12] }
        }));
        const pantoBase = makeMesh('pantograph_frame', makeRoundedBox(0.96 * S, 0.08 * S, 0.92 * S, 0.02 * S, 2, 2.5), matBogie);
        pantoBase.position.set(0, 0.06 * S, 0);
        pantoPivot.add(pantoBase);

        const rIns = 0.048 * S;
        const insGeo = makeLatheProfile([[0, 0], [rIns, 0.02 * S], [rIns * 0.72, 0.05 * S], [rIns, 0.08 * S], [rIns * 0.72, 0.11 * S], [0, 0.12 * S]], 8);
        for (const sx of [-0.36 * S, 0.36 * S]) {
            for (const sz of [-0.34 * S, 0.34 * S]) {
                const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, insGeo, matBrass);
                ins.position.set(sx, -0.02 * S, sz);
                pantoPivot.add(ins);
            }
        }
        insGeo.dispose();

        // Z-arm articulated collector struts & double carbon contact bow
        makeStrutBetween('panto_lower_arm', [0, 0.10 * S, -0.34 * S], [0, 0.42 * S, 0.38 * S], 0.028 * S, matStripe, { parent: pantoPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`panto_upper_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.12 * S, 0.42 * S, 0.38 * S], [sgn * 0.28 * S, 0.68 * S, -0.06 * S], 0.020 * S, matSteel, { parent: pantoPivot });
        }
        const collectorBow = makeMesh('pantograph_collector_bow', makeRoundedBox(1.36 * S, 0.048 * S, 0.24 * S, 0.014 * S, 2, 2.5), matBrass);
        collectorBow.position.set(0, 0.70 * S, -0.06 * S);
        pantoPivot.add(collectorBow);
    }

    // 8. Dual Rail Bogies & 8 Flanged Steel Wheels
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.94, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.36],
        [L.rWheel, L.wheelW * 0.26],
        [L.rWheel * 1.12, L.wheelW * 0.34],
        [L.rWheel * 1.12, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const railWheelGeoL = makeLatheProfile(wheelProfile, 14);
    railWheelGeoL.rotateZ(-Math.PI * 0.5);
    const railWheelGeoR = makeLatheProfile(wheelProfile, 14);
    railWheelGeoR.rotateZ(Math.PI * 0.5);

    const rSpring = 0.082 * S;
    const springGeo = makeLatheProfile([[0, 0], [rSpring, 0.02 * S], [rSpring * 0.82, 0.07 * S], [rSpring, 0.12 * S], [rSpring * 0.82, 0.17 * S], [rSpring, 0.22 * S], [0, 0.24 * S]], 8);

    for (const [bogieTag, bogieZ] of [['f', L.bogieSpreadZ], ['r', -L.bogieSpreadZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bogieTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'bogie_yaw', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        // Bolster kingpin column connecting bogie cleanly into underframe
        const bolster = makeMesh(`bogie_bolster_${bogieTag}`, makeRoundedBox(L.trackHalfW * 2.15, 0.18 * S, 0.42 * S, 0.03 * S, 2, 2.4), matBogie);
        bolster.position.set(0, 0.18 * S, 0);
        const kingpin = makeMesh(`bogie_kingpin_${bogieTag}`, makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.4), matBogie);
        kingpin.position.set(0, 0.30 * S, 0);
        bogiePivot.add(bolster, kingpin);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(
                `bogie_sideframe_${bogieTag}${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.axleHalfSpan * 2.38, 0.03 * S, 2, 2.4)),
                matBogie
            );
            sideFrame.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.05 * S, 0);
            const spring = makeMesh(`bogie_coil_spring_${bogieTag}${sideTag}`, springGeo, matBrass);
            spring.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.14 * S, 0);
            bogiePivot.add(sideFrame, spring);

            // Third-rail collector shoe beam when underground mode (no pantograph)
            if (!hasPantograph) {
                const shoe = makeMesh(`third_rail_shoe_${bogieTag}${sideTag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.48 * S, 0.015 * S, 1, 2.4), matBrass);
                shoe.position.set(sgn * (L.trackHalfW + 0.30 * S), -0.10 * S, 0);
                bogiePivot.add(shoe);
            }
        }

        // Two wheelsets per bogie
        for (const [axIdx, axOffZ] of [L.axleHalfSpan, -L.axleHalfSpan].entries()) {
            makeStrutBetween(`bogie_axle_${bogieTag}${axIdx + 1}`, [-(L.trackHalfW + 0.18 * S), 0, axOffZ], [L.trackHalfW + 0.18 * S, 0, axOffZ], 0.055 * S, matBogie, { parent: bogiePivot });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wName = axIdx === 0 ? `wheel_${bogieTag}${side}_pivot` : `wheel_${bogieTag}2${side}_pivot`;
                const wPivot = mountPivotAtLocal(wName, bogiePivot, [sgn * L.trackHalfW, 0, axOffZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bogieTag}${axIdx + 1}${side}`, sgn > 0 ? railWheelGeoL : railWheelGeoR, matWheel);
                wPivot.add(wMesh);
            }
        }
    }
    railWheelGeoL.dispose();
    railWheelGeoR.dispose();
    springGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.32 * S, L.floorY + 0.48 * S, L.halfL - 1.10 * S], [0, 0, 0], { accepts: ['character_driver'] });

    const seatZs = [frontWallMidZ - 0.50 * S, frontWallMidZ + 0.14 * S, rearWallMidZ - 0.32 * S, rearWallMidZ + 0.32 * S];
    let seatNum = 1;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rotY = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        for (const sz of seatZs) {
            addSocket(`passenger_seat_${seatNum}`, chassisPivot, [sgn * (L.halfW - 0.36 * S), L.floorY + 0.46 * S, sz], [0, rotY, 0], { accepts: ['character_rider'] });
            seatNum++;
        }
    }

    addAutoCollider(chassisPivot, { name: 'col_subway_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.bogieSpreadZ * 2).toFixed(4))
        }
    });
}
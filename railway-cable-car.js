// Asset: railway_cable_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heritage double-ended railway cable car with 4 flanged rail wheels, recessed hinged boarding doors, gripman lever, and optional clerestory roof.
// Rig: wheeled_vehicle (chassis_pivot -> steer_fl/fr -> wheel_*, door_l/r_pivot, grip_lever_pivot, bell_pivot).

export const meta = {
    id: 'railway_cable_car',
    name: 'Railway Cable Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'railway', 'cable_car', 'tram', 'streetcar', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'alpine_cobalt', 'emerald_tram'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasClerestoryRoof: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Crimson', values: { colorway: 'heritage_crimson', accentColor: '', carLength: 4.8, hasClerestoryRoof: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'alpine_cobalt', accentColor: '', carLength: 4.2, hasClerestoryRoof: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'heritage_crimson', accentColor: '', carLength: 5.4, hasClerestoryRoof: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Emerald Line', values: { colorway: 'emerald_tram', accentColor: '#FF9E2C', carLength: 4.8, hasClerestoryRoof: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Alpine Low-Roof Open', values: { colorway: 'alpine_cobalt', accentColor: '#00E5FF', carLength: 5.1, hasClerestoryRoof: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_cable_track_straight', 'vintage_tram_stop_shelter', 'cable_car_turntable_pad', 'streetcar_conductor_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'alpine_cobalt', 'emerald_tram'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 4.2, 5.4, 4.8);
    const hasClerestoryRoof = options.hasClerestoryRoof !== undefined ? Boolean(options.hasClerestoryRoof) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasClerestoryRoof, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: { body: '#A82A37', upper: '#F5E8CE', roof: '#4A4E57', wood: '#8B5A2E', trim: '#2A2F38', brass: '#D4A24C', lamp: '#FFBE55' },
        alpine_cobalt: { body: '#27579E', upper: '#EEF4FA', roof: '#3E4652', wood: '#96653B', trim: '#232830', brass: '#D8B25C', lamp: '#FFD06A' },
        emerald_tram: { body: '#236B4B', upper: '#F7EED8', roof: '#3B4248', wood: '#7C4E29', trim: '#22272D', brass: '#D4A24C', lamp: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.02 * S,
        halfW: 1.01 * S,
        rWheel: 0.34 * S,
        rFlange: 0.385 * S,
        wheelW: 0.16 * S,
        trackHalfW: 0.72 * S,
        frontAxleZ: carLength * 0.28 * S,
        rearAxleZ: -carLength * 0.28 * S,
        groundClearance: 0.26 * S,
        floorY: 0.48 * S,
        beltlineY: 1.24 * S,
        windowTopY: 2.06 * S,
        roofY: 2.24 * S,
        cabinHalfL: carLength * 0.31 * S,
        doorW: 0.62 * S,
        doorZCenter: 0.0,
        clerestoryH: 0.26 * S,
        hasClerestoryRoof
    });

    const matBody = makeMat('mat_cablecar_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.32, roleProfile.roughnessLadder.armorOrPaint + 0.06), metalness: 0.12, hdrClearcoat: 0.72
    });
    const matUpper = makeMat('mat_cablecar_upper', 'secondary_trim', {
        color: pal.upper, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matRoof = makeMat('mat_cablecar_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matWood = makeMat('mat_cablecar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_cablecar_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.62, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matWheelSteel = makeMat('mat_cablecar_wheel', 'metal_hardware', {
        color: '#6C7582', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_cablecar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cablecar_glass', 'glass_clear', {
        color: '#9BD6F2', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlamp = makeMat('mat_cablecar_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.04,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.32, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMarkerRed = makeMat('mat_cablecar_marker', 'emissive_core', {
        color: '#FF3547', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3547', emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: '#FF3547', dayEmissiveIntensity: 0.24, nightEmissive: '#FF3547', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matDestDecal = makeCanvasDecal('mat_cablecar_dest', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF3D6';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POWELL & HYDE · 59', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.04,
        emissive: '#FFD68A', emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: '#FFD68A', dayEmissiveIntensity: 0.08, nightEmissive: '#FFD68A', nightEmissiveIntensity: 0.85
    });

    const matCrestDecal = makeCanvasDecal('mat_cablecar_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = 12;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF4D4';
        ctx.font = 'bold 88px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 18', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = '#E6B85C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MUNICIPAL CABLE RY', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 256, transparent: true, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_cablecar_body) matByName.mat_cablecar_body.color.set(p.body);
        if (matByName.mat_cablecar_upper) matByName.mat_cablecar_upper.color.set(p.upper);
        if (matByName.mat_cablecar_roof) matByName.mat_cablecar_roof.color.set(p.roof);
        if (matByName.mat_cablecar_wood) matByName.mat_cablecar_wood.color.set(p.wood);
        if (matByName.mat_cablecar_brass) matByName.mat_cablecar_brass.color.set(p.brass);
        if (matByName.mat_cablecar_lamp) {
            matByName.mat_cablecar_lamp.color.set(lx);
            setDayEmissive(matByName.mat_cablecar_lamp, lx, 0.32);
            setNightEmissive(matByName.mat_cablecar_lamp, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Underframe, Bogie Truck, Cable Grip Plow, Cowcatchers & Running Boards
    const underframeH = L.floorY - L.groundClearance;
    const underframe = markNamedPart(makeMesh('car_underframe', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, underframeH, L.length * 0.90, 0.025 * S, 2, 2.4)), matIron));
    underframe.position.set(0, L.groundClearance + underframeH * 0.5, 0);
    chassisPivot.add(underframe);

    const floorDeck = markNamedPart(makeMesh('car_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, L.length * 0.96, 0.018 * S, 2, 2.4)), matWood));
    floorDeck.position.set(0, L.floorY + 0.02 * S, 0);
    chassisPivot.add(floorDeck);

    const cablePlow = makeMesh('cable_grip_plow', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matIron);
    cablePlow.position.set(0, 0.19 * S, 0);
    chassisPivot.add(cablePlow);

    const springGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.03 * S], [0.062 * S, 0.06 * S],
        [0.078 * S, 0.09 * S], [0.062 * S, 0.12 * S], [0.078 * S, 0.15 * S],
        [0.068 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const runBoard = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.055 * S, L.length * 0.84, 0.012 * S, 2, 2.5)), matWood);
        runBoard.position.set(sgn * (L.halfW + 0.04 * S), L.groundClearance + 0.08 * S, 0);
        const bogieBeam = makeMesh(`bogie_sideframe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.14 * S, (L.frontAxleZ - L.rearAxleZ) + 0.52 * S, 0.016 * S, 2, 2.4)), matIron);
        bogieBeam.position.set(sgn * (L.trackHalfW + 0.12 * S), L.rWheel + 0.02 * S, 0);
        chassisPivot.add(runBoard, bogieBeam);
        for (const zSp of [-0.28 * S, 0.28 * S]) {
            const spr = makeMesh(`bogie_spring_${tag}_${zSp > 0 ? 'f' : 'r'}`, springGeo, matBrass);
            spr.position.set(sgn * (L.trackHalfW + 0.12 * S), L.rWheel + 0.06 * S, zSp);
            chassisPivot.add(spr);
        }
    }
    springGeo.dispose();

    const cowPts = [[-L.width * 0.44, 0], [L.width * 0.44, 0], [L.width * 0.36, 0.18 * S], [-L.width * 0.36, 0.18 * S]];
    const cowGeo = makeBeveledExtrude(cowPts, 0.12 * S, 0.014 * S, { axis: 'y', bevelSegments: 2 });
    for (const zDir of [1, -1]) {
        const endTag = zDir > 0 ? 'f' : 'r';
        const bumper = makeMesh(`end_bumper_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.11 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matIron);
        bumper.position.set(0, L.floorY - 0.06 * S, zDir * (L.halfL + 0.02 * S));
        const cow = makeMesh(`cowcatcher_${endTag}`, cowGeo, matIron);
        cow.position.set(0, L.groundClearance - 0.04 * S, zDir * (L.halfL + 0.08 * S));
        if (zDir < 0) cow.rotation.y = Math.PI;
        const coupler = makeMesh(`coupler_pin_${endTag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.18 * S, 0.016 * S, 2, 2.4), matBrass);
        coupler.position.set(0, L.floorY - 0.08 * S, zDir * (L.halfL + 0.11 * S));
        chassisPivot.add(bumper, cow, coupler);
    }
    cowGeo.dispose();

    // 2. Four Flanged Steel Rail Wheels + Axles
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.32],
        [L.rWheel, -L.wheelW * 0.26],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.84, L.wheelW * 0.5],
        [L.rWheel * 0.78, L.wheelW * 0.30],
        [L.rWheel * 0.34, L.wheelW * 0.30],
        [L.rWheel * 0.30, L.wheelW * 0.54],
        [0, L.wheelW * 0.54]
    ], 16);
    const spokeGeo = makeRoundedBox(L.rWheel * 1.48, 0.045 * S, 0.055 * S, 0.008 * S, 1, 2.4);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-8, 8] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const rimMesh = makeMesh(`rail_wheel_${axleTag}${side}`, wheelGeo, matWheelSteel);
            rimMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wPivot.add(rimMesh);
            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelSteel);
                sp.position.set(sgn * (L.wheelW * 0.24), 0, 0);
                sp.rotation.y = Math.PI * 0.5;
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
        }
    }
    wheelGeo.dispose();
    spokeGeo.dispose();

    // 3. Lower Body Aprons, Mid-Cabin Walls, Recessed Side Panels & Articulated Boarding Doors
    const waistH = L.beltlineY - L.floorY;
    const waistY = L.floorY + waistH * 0.5;
    const wallT = 0.11 * S;
    const sideSegLen = L.cabinHalfL - L.doorW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - wallT * 0.5);
        for (const zSign of [1, -1]) {
            const zTag = zSign > 0 ? 'f' : 'r';
            const segZ = zSign * (L.doorW * 0.5 + sideSegLen * 0.5);
            const waistSeg = makeMesh(`cabin_waist_${tag}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallT, waistH, sideSegLen, 0.018 * S, 2, 2.4)), matBody);
            waistSeg.position.set(wallX, waistY, segZ);
            chassisPivot.add(waistSeg);

            const recPanel = makeMesh(`waist_recess_${tag}_${zTag}`, makeRecessedPanel(0.045 * S, waistH * 0.66, sideSegLen * 0.78, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matUpper);
            recPanel.position.set(sgn * (L.halfW + 0.008 * S), waistY, segZ);
            chassisPivot.add(recPanel);

            if (zSign > 0) {
                mountSurfaceDecal(`fleet_crest_${tag}`, recPanel, matCrestDecal, [sideSegLen * 0.64, waistH * 0.50], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
                });
            }
        }

        // Brass rub rail & upper header beam along full cabin side
        const rubRail = makeMesh(`brass_rubrail_${tag}`, makeRoundedBox(0.036 * S, 0.045 * S, L.cabinHalfL * 2.02, 0.010 * S, 2, 2.4), matBrass);
        rubRail.position.set(sgn * (L.halfW + 0.014 * S), L.beltlineY - 0.02 * S, 0);
        const headerBeam = makeMesh(`cabin_header_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallT * 1.08, 0.16 * S, L.cabinHalfL * 2.04, 0.016 * S, 2, 2.4)), matUpper);
        headerBeam.position.set(wallX, L.windowTopY + 0.08 * S, 0);
        chassisPivot.add(rubRail, headerBeam);

        // Recessed Door Jamb & Articulated Hinged Boarding Door (Zero BLIND_SEALED_DOOR)
        const jamb = makeMesh(`door_jamb_${tag}`, makeRecessedPanel(0.16 * S, L.windowTopY - L.floorY, L.doorW + 0.08 * S, 0.045 * S, 0.12 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        jamb.position.set(sgn * (L.halfW - 0.06 * S), (L.floorY + L.windowTopY) * 0.5, L.doorZCenter);
        chassisPivot.add(jamb);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, chassisPivot, [sgn * (L.halfW - 0.01 * S), L.floorY + 0.04 * S, L.doorZCenter + L.doorW * 0.48], {
            role: 'cabin_door', axes: ['y'], limitsDeg: sgn > 0 ? { y: [-72, 0] } : { y: [0, 72] }
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, -sgn * openAmount * 1.12, 0] });
        const doorH = L.windowTopY - L.floorY - 0.06 * S;
        const doorLowerH = waistH - 0.04 * S;
        const doorLower = makeMesh(`door_lower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, doorLowerH, L.doorW * 0.94, 0.012 * S, 2, 2.4)), matBody);
        doorLower.position.set(0, doorLowerH * 0.5, -L.doorW * 0.47);
        const doorUpperFrame = makeMesh(`door_frame_${tag}`, makeRecessedPanel(0.060 * S, doorH - doorLowerH, L.doorW * 0.94, 0.055 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        doorUpperFrame.position.set(0, doorLowerH + (doorH - doorLowerH) * 0.5, -L.doorW * 0.47);
        const doorGlass = makeMesh(`door_glass_${tag}`, makeRoundedBox(0.018 * S, (doorH - doorLowerH) * 0.78, L.doorW * 0.72, 0.004 * S, 1, 2.2), matGlass, false);
        doorGlass.position.set(0, doorLowerH + (doorH - doorLowerH) * 0.5, -L.doorW * 0.47);
        const doorHandle = makeMesh(`door_handle_${tag}`, makeRoundedBox(0.045 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
        doorHandle.position.set(sgn * 0.045 * S, doorLowerH + 0.06 * S, -L.doorW * 0.84);
        doorOffset.add(doorLower, doorUpperFrame, doorGlass, doorHandle);

        // Side Windows (2 glazed bays per side flanking the door)
        const winH = L.windowTopY - L.beltlineY;
        const winY = L.beltlineY + winH * 0.5;
        for (const zSign of [1, -1]) {
            const zTag = zSign > 0 ? 'f' : 'r';
            const bayZ = zSign * (L.doorW * 0.5 + sideSegLen * 0.5);
            const winGlass = makeMesh(`side_window_${tag}_${zTag}`, makeRoundedBox(0.022 * S, winH * 0.90, sideSegLen * 0.86, 0.004 * S, 1, 2.2), matGlass, false);
            winGlass.position.set(wallX, winY, bayZ);
            const mullion = makeMesh(`window_mullion_${tag}_${zTag}`, makeRoundedBox(0.042 * S, winH * 0.94, 0.042 * S, 0.008 * S, 1, 2.4), matWood);
            mullion.position.set(wallX, winY, bayZ);
            chassisPivot.add(winGlass, mullion);
        }

        // Corner & Mid Cabin Stanchions + Open-Platform Brass Porch Poles
        for (const zPost of [-L.halfL + 0.14 * S, -L.cabinHalfL, L.cabinHalfL, L.halfL - 0.14 * S]) {
            const isPorch = Math.abs(zPost) > L.cabinHalfL + 0.05 * S;
            makeStrutBetween(
                `stanchion_${tag}_${zPost.toFixed(2)}`,
                [sgn * (L.halfW - 0.06 * S), isPorch ? L.floorY : L.beltlineY - 0.04 * S, zPost],
                [sgn * (L.halfW - 0.06 * S), L.roofY - 0.02 * S, zPost],
                isPorch ? 0.032 * S : 0.046 * S,
                isPorch ? matBrass : matWood,
                { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }

    // 4. Front & Rear Dash Aprons, Bulkhead Partitions, Headlamps & Marker Lights
    const lampHousingGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.135 * S, 0.05 * S], [0.155 * S, 0.14 * S],
        [0.145 * S, 0.18 * S], [0.125 * S, 0.18 * S], [0, 0.14 * S]
    ], 14);
    lampHousingGeo.rotateX(Math.PI * 0.5);

    for (const zDir of [1, -1]) {
        const endTag = zDir > 0 ? 'f' : 'r';
        const apron = makeMesh(`end_apron_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, waistH * 0.88, 0.11 * S, 0.022 * S, 2, 2.4)), matBody);
        apron.position.set(0, L.floorY + waistH * 0.44, zDir * (L.halfL - 0.07 * S));
        const apronCap = makeMesh(`apron_cap_${endTag}`, makeRoundedBox(L.width * 0.94, 0.055 * S, 0.14 * S, 0.012 * S, 2, 2.4), matBrass);
        apronCap.position.set(0, L.floorY + waistH * 0.88, zDir * (L.halfL - 0.07 * S));
        chassisPivot.add(apron, apronCap);

        // Glazed Front/Rear Cabin Bulkheads
        const bulkLower = makeMesh(`bulkhead_lower_${endTag}`, makeRoundedBox(L.width * 0.88, waistH, 0.09 * S, 0.014 * S, 2, 2.4), matWood);
        bulkLower.position.set(0, waistY, zDir * L.cabinHalfL);
        const bulkGlass = makeMesh(`bulkhead_glass_${endTag}`, makeRoundedBox(L.width * 0.72, (L.windowTopY - L.beltlineY) * 0.84, 0.022 * S, 0.004 * S, 1, 2.2), matGlass, false);
        bulkGlass.position.set(0, (L.beltlineY + L.windowTopY) * 0.5, zDir * L.cabinHalfL);
        chassisPivot.add(bulkLower, bulkGlass);

        // Cyclops Brass Headlamp + Glowing Lens
        const lampBody = makeMesh(`headlamp_housing_${endTag}`, lampHousingGeo, matBrass);
        lampBody.position.set(0, L.floorY + waistH * 0.52, zDir * (L.halfL - 0.02 * S));
        if (zDir < 0) lampBody.rotation.y = Math.PI;
        const lampLens = makeMesh(`headlamp_lens_${endTag}`, makeRoundedBox(0.21 * S, 0.21 * S, 0.04 * S, 0.09 * S, 2, 2.6), matHeadlamp, false);
        lampLens.position.set(0, L.floorY + waistH * 0.52, zDir * (L.halfL + 0.15 * S));
        chassisPivot.add(lampBody, lampLens);

        // Twin Ruby Marker Lights
        for (const sgn of [-1, 1]) {
            const mTag = sgn > 0 ? 'l' : 'r';
            const marker = makeMesh(`marker_lamp_${endTag}_${mTag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.025 * S, 1, 2.5), matMarkerRed, false);
            marker.position.set(sgn * (L.halfW - 0.18 * S), L.roofY - 0.08 * S, zDir * (L.halfL + 0.01 * S));
            chassisPivot.add(marker);
        }
    }
    lampHousingGeo.dispose();

    // 5. Interior Benches, Overhead Grab Rail & Articulated Cable Grip Lever
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBench = makeMesh(`interior_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, L.cabinHalfL * 1.72, 0.015 * S, 2, 2.4)), matWood);
        seatBench.position.set(sgn * (L.halfW - 0.28 * S), L.floorY + 0.44 * S, 0);
        const benchBase = makeMesh(`bench_support_${tag}`, makeRoundedBox(0.30 * S, 0.40 * S, L.cabinHalfL * 1.56, 0.012 * S, 2, 2.4), matIron);
        benchBase.position.set(sgn * (L.halfW - 0.28 * S), L.floorY + 0.22 * S, 0);
        chassisPivot.add(seatBench, benchBase);
        makeStrutBetween(`grab_rail_${tag}`, [sgn * 0.46 * S, L.roofY - 0.22 * S, -L.cabinHalfL * 0.85], [sgn * 0.46 * S, L.roofY - 0.22 * S, L.cabinHalfL * 0.85], 0.018 * S, matBrass, { parent: chassisPivot });
    }

    // Gripman's Cable Grip Lever (Autonomous Role Joint) & Brass Brake Wheel
    const gripPivot = markNamedPart(mountPivotAtLocal('grip_lever_pivot', chassisPivot, [0.16 * S, L.floorY + 0.06 * S, L.cabinHalfL + 0.42 * S], {
        role: 'grip_lever', axes: ['x'], limitsDeg: { x: [-26, 26] }
    }));
    const gripShaft = makeMesh('grip_lever_shaft', makeRoundedBox(0.042 * S, 1.08 * S, 0.042 * S, 0.012 * S, 2, 2.4), matIron);
    gripShaft.position.set(0, 0.54 * S, 0);
    const gripHandle = makeMesh('grip_lever_handle', makeRoundedBox(0.068 * S, 0.20 * S, 0.068 * S, 0.022 * S, 2, 2.4), matBrass);
    gripHandle.position.set(0, 1.06 * S, 0);
    gripPivot.add(gripShaft, gripHandle);

    const brakeCol = makeMesh('brake_column', makeRoundedBox(0.055 * S, 0.88 * S, 0.055 * S, 0.016 * S, 2, 2.4), matIron);
    brakeCol.position.set(-0.24 * S, L.floorY + 0.46 * S, L.cabinHalfL + 0.48 * S);
    const brakeWheelGeo = new THREE.TorusGeometry(0.16 * S, 0.022 * S, 8, 16);
    brakeWheelGeo.rotateX(Math.PI * 0.5);
    const brakeWheel = makeMesh('brake_wheel', brakeWheelGeo, matBrass);
    brakeWheel.position.set(-0.24 * S, L.floorY + 0.90 * S, L.cabinHalfL + 0.48 * S);
    chassisPivot.add(brakeCol, brakeWheel);
    brakeWheelGeo.dispose();

    // 6. Arched Main Streetcar Roof, Destination Signboards, Optional Clerestory Monitor & Hero Asymmetry
    const roofW = L.width * 1.08;
    const roofHW = roofW * 0.5;
    const roofArchH = 0.16 * S;
    const roofThick = 0.095 * S;
    const roofPts = [];
    const archSegs = 8;
    for (let i = 0; i <= archSegs; i++) {
        const u = -1 + (2 * i) / archSegs;
        roofPts.push([u * roofHW, roofArchH * (1 - u * u)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const u = -1 + (2 * i) / archSegs;
        roofPts.push([u * roofHW, roofArchH * (1 - u * u) - roofThick]);
    }
    const roofGeo = makeBeveledExtrude(roofPts, L.length * 1.04, 0.018 * S, { axis: 'z', bevelSegments: 2 });
    const mainRoof = markNamedPart(makeMesh('car_main_roof', bakeConvexEdgeHighlight(roofGeo), matRoof));
    mainRoof.position.set(0, L.roofY + 0.02 * S, 0);
    chassisPivot.add(mainRoof);

    // Front & Rear Destination Signboards (512px Canvas Decal)
    for (const zDir of [1, -1]) {
        const endTag = zDir > 0 ? 'f' : 'r';
        const signBox = makeMesh(`dest_signboard_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.22 * S, 0.08 * S, 0.014 * S, 2, 2.4)), matIron);
        signBox.position.set(0, L.roofY + 0.18 * S, zDir * (L.halfL - 0.12 * S));
        chassisPivot.add(signBox);
        mountSurfaceDecal(`dest_sign_decal_${endTag}`, signBox, matDestDecal, [1.08 * S, 0.18 * S], {
            face: zDir > 0 ? '+z' : '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // Optional Clerestory Monitor Roof + Articulated Brass Roof Bell (Structure Knob)
    if (L.hasClerestoryRoof) {
        const clLen = L.cabinHalfL * 1.92;
        const clW = L.width * 0.56;
        const clBase = markNamedPart(makeMesh('clerestory_monitor', bakeConvexEdgeHighlight(makeRoundedBox(clW, L.clerestoryH, clLen, 0.024 * S, 2, 2.4)), matUpper));
        clBase.position.set(0, L.roofY + roofArchH + L.clerestoryH * 0.36, 0);
        const clCap = makeMesh('clerestory_cap', bakeConvexEdgeHighlight(makeRoundedBox(clW * 1.12, 0.075 * S, clLen * 1.06, 0.022 * S, 2, 2.4)), matRoof);
        clCap.position.set(0, L.roofY + roofArchH + L.clerestoryH * 0.86, 0);
        chassisPivot.add(clBase, clCap);

        for (const sgn of [-1, 1]) {
            const transom = makeMesh(`clerestory_transom_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, L.clerestoryH * 0.44, clLen * 0.84, 0.006 * S, 1, 2.4), matHeadlamp, false);
            transom.position.set(sgn * (clW * 0.5 + 0.008 * S), L.roofY + roofArchH + L.clerestoryH * 0.40, 0);
            chassisPivot.add(transom);
        }

        // Front Roof Warning Bell (Autonomous Role Joint)
        const bellYoke = makeMesh('roof_bell_yoke', makeRoundedBox(0.24 * S, 0.16 * S, 0.08 * S, 0.012 * S, 2, 2.4), matIron);
        bellYoke.position.set(0, L.roofY + roofArchH + 0.06 * S, L.cabinHalfL + 0.42 * S);
        chassisPivot.add(bellYoke);

        const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', chassisPivot, [0, L.roofY + roofArchH + 0.12 * S, L.cabinHalfL + 0.42 * S], {
            role: 'warning_bell', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const bellGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.062 * S, -0.06 * S], [0.105 * S, -0.14 * S],
            [0.095 * S, -0.14 * S], [0.052 * S, -0.06 * S], [0, -0.02 * S]
        ], 12);
        const bellMesh = makeMesh('roof_brass_bell', bellGeo, matBrass);
        bellPivot.add(bellMesh);
        bellGeo.dispose();
    }

    // Hero Asymmetry: Side-Mounted Conductor Lantern (+X Front Porch) & Twin Brass Air Horn (-X Roof Edge)
    const lanternArm = makeMesh('conductor_lantern_arm', makeRoundedBox(0.18 * S, 0.04 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBrass);
    lanternArm.position.set(L.halfW + 0.06 * S, L.windowTopY - 0.18 * S, L.cabinHalfL + 0.24 * S);
    const lanternCage = makeMesh('conductor_lantern_cage', makeRoundedBox(0.13 * S, 0.20 * S, 0.13 * S, 0.022 * S, 2, 2.4), matBrass);
    lanternCage.position.set(L.halfW + 0.14 * S, L.windowTopY - 0.30 * S, L.cabinHalfL + 0.24 * S);
    const lanternCore = makeMesh('conductor_lantern_glow', makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.018 * S, 1, 2.5), matHeadlamp, false);
    lanternCore.position.set(L.halfW + 0.14 * S, L.windowTopY - 0.30 * S, L.cabinHalfL + 0.24 * S);

    const hornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.030 * S, 0.22 * S], [0.072 * S, 0.32 * S], [0.064 * S, 0.32 * S], [0, 0.24 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const roofHorn = makeMesh('roof_brass_horn', hornGeo, matBrass);
    roofHorn.position.set(-L.halfW * 0.72, L.roofY + roofArchH * 0.65, L.cabinHalfL + 0.10 * S);
    chassisPivot.add(lanternArm, lanternCage, lanternCore, roofHorn);
    hornGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, [0.0, L.floorY + 0.12 * S, L.cabinHalfL + 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZ = [-0.55 * S, 0.55 * S];
    let seatIdx = 1;
    for (const sgn of [1, -1]) {
        for (const zPos of seatZ) {
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sgn * (L.halfW - 0.34 * S), L.floorY + 0.48 * S, zPos], [0, -sgn * Math.PI * 0.5, 0], { accepts: ['character_rider'] });
            seatIdx += 1;
        }
    }

    addAutoCollider(chassisPivot, { name: 'col_cablecar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
// Asset: vintage_railway_cable_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Heritage narrow-gauge railway cable car with flanged bogie wheelsets, open-air benches,
// hollow mahogany cabin, sliding pocket doors, gripman lever, brass gong, and clerestory roof.

export const meta = {
    id: 'vintage_railway_cable_car',
    name: 'Vintage Railway Cable Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'railway', 'cable_car', 'tram', 'vintage', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'alpine_emerald', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasClerestoryRoof: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Crimson', values: { colorway: 'heritage_crimson', accentColor: '', carLength: 5.4, hasClerestoryRoof: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Summer Car', values: { colorway: 'alpine_emerald', accentColor: '', carLength: 4.8, hasClerestoryRoof: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'heritage_crimson', accentColor: '#FFBE0B', carLength: 6.2, hasClerestoryRoof: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Line 60', values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', carLength: 5.6, hasClerestoryRoof: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Open-Top', values: { colorway: 'alpine_emerald', accentColor: '#FFD166', carLength: 5.2, hasClerestoryRoof: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['railway_cable_track_straight', 'vintage_cable_car_turntable', 'heritage_tram_stop_shelter', 'cable_car_conductor_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'alpine_emerald', 'royal_cobalt'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 4.8, 6.2, 5.4);
    const hasClerestoryRoof = options.hasClerestoryRoof !== undefined ? Boolean(options.hasClerestoryRoof) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasClerestoryRoof, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: { body: '#A82633', cream: '#F6EBD8', roof: '#464C54', brass: '#D4A24C', light: '#FFAD42' },
        alpine_emerald: { body: '#236B4B', cream: '#F3ECD8', roof: '#3E464D', brass: '#D9A74E', light: '#FFBE55' },
        royal_cobalt: { body: '#254C8F', cream: '#EEF2F7', roof: '#3B424D', brass: '#D0A452', light: '#FFB547' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        width: 2.12 * S,
        halfW: 1.06 * S,
        halfL: carLength * 0.5 * S,
        rWheel: 0.34 * S,
        wheelW: 0.13 * S,
        railHalfGauge: 0.62 * S,
        frontAxleZ: carLength * 0.24 * S,
        rearAxleZ: -carLength * 0.24 * S,
        underframeY: 0.54 * S,
        deckY: 0.72 * S,
        deckThick: 0.12 * S,
        beltlineY: 1.54 * S,
        eaveY: 2.50 * S,
        roofCrownY: 2.74 * S,
        clerestoryTopY: 3.04 * S,
        cabinHalfL: carLength * 0.23 * S,
        cabinHalfW: 0.98 * S,
        wallThick: 0.08 * S,
        doorW: 0.74 * S,
        doorSlideMax: 0.56 * S,
        rStanchion: 0.024 * S,
        rAxle: 0.044 * S,
        rLamp: 0.135 * S,
        rGong: 0.115 * S,
        hasClerestoryRoof: hasClerestoryRoof ? 1 : 0
    });

    const matBody = makeMat('mat_cc_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.65 });
    const matCream = makeMat('mat_cc_cream', 'secondary_trim', { color: pal.cream, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.45 });
    const matWood = makeMat('mat_cc_wood', 'wood_natural', { color: '#8F5A32', roughness: 0.66, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_cc_darkwood', 'wood_natural', { color: '#5A381E', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_cc_iron', 'metal_hardware', { color: '#313740', roughness: 0.54, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal' });
    const matSteelWheel = makeMat('mat_cc_wheel', 'metal_hardware', { color: '#8A94A0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matWheelHub = makeMat('mat_cc_wheelhub', 'metal_hardware', { color: '#454C56', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_cc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matRoof = makeMat('mat_cc_roof', 'secondary_trim', { color: pal.roof, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matGlass = makeMat('mat_cc_glass', 'glass_clear', { color: '#9FD6EC', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matHeadlamp = makeMat('mat_cc_headlamp', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMarkerRed = makeMat('mat_cc_marker', 'emissive_core', {
        color: '#E63946', roughness: 0.14, metalness: 0.05,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.25, nightEmissive: '#E63946', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matGripHandle = makeMat('mat_cc_griphandle', 'cloth_accent', { color: '#C93B4B', roughness: 0.48, metalness: 0.06, microKind: 'leather' });

    const matDecalRoute = makeCanvasDecal('mat_cc_route_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1D2B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POWELL & HYDE · LINE 60', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12, transparent: false });

    const matDecalCrest = makeCanvasDecal('mat_cc_side_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#F6EBD8';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 18', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('MUNICIPAL CABLE RWY', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_cc_body) matByName.mat_cc_body.color.set(p.body);
        if (matByName.mat_cc_cream) matByName.mat_cc_cream.color.set(p.cream);
        if (matByName.mat_cc_roof) matByName.mat_cc_roof.color.set(p.roof);
        if (matByName.mat_cc_brass) matByName.mat_cc_brass.color.set(p.brass);
        if (matByName.mat_cc_headlamp) {
            matByName.mat_cc_headlamp.color.set(lx);
            setDayEmissive(matByName.mat_cc_headlamp, lx, 0.30);
            setNightEmissive(matByName.mat_cc_headlamp, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 2. Heavy Steel Underframe, Bogie Truck, Cable Grip Jaw & Flanged Wheels ----
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, L.length * 0.94, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railBeamGeo, matIron);
        beam.position.set(sgn * (L.railHalfGauge + 0.14 * S), L.underframeY, 0);
        chassisPivot.add(beam);
    }
    railBeamGeo.dispose();

    const crossGeo = makeRoundedBox((L.railHalfGauge + 0.18 * S) * 2, 0.12 * S, 0.12 * S, 0.014 * S, 2, 2.4);
    for (const [idx, zPos] of [-L.halfL * 0.84, L.rearAxleZ, 0, L.frontAxleZ, L.halfL * 0.84].entries()) {
        const cross = makeMesh(`underframe_cross_${idx}`, crossGeo, matIron);
        cross.position.set(0, L.underframeY - 0.01 * S, zPos);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    // Central underground cable-slot grip jaw assembly between axles
    const gripJaw = makeMesh('cable_grip_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matIron);
    gripJaw.position.set(0, L.rWheel * 0.72, 0.18 * S);
    const gripShoe = makeMesh('cable_grip_shoe', makeRoundedBox(0.22 * S, 0.08 * S, 0.52 * S, 0.014 * S, 2, 2.4), matBrass);
    gripShoe.position.set(0, L.rWheel * 0.24, 0.18 * S);
    chassisPivot.add(gripJaw, gripShoe);

    // Bogie sideframes, journal boxes & coil springs
    const bogieSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.18 * S, (L.frontAxleZ - L.rearAxleZ) + 0.68 * S, 0.022 * S, 2, 2.4));
    const journalGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.18 * S, 0.02 * S, 2, 2.4);
    const springGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.052 * S, 0.05 * S],
        [0.068 * S, 0.08 * S], [0.052 * S, 0.11 * S], [0.068 * S, 0.14 * S],
        [0.052 * S, 0.17 * S], [0.068 * S, 0.20 * S], [0, 0.20 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const frameX = sgn * (L.railHalfGauge + 0.13 * S);
        const sideFrame = makeMesh(`bogie_sideframe_${sideTag}`, bogieSideGeo, matIron);
        sideFrame.position.set(frameX, L.rWheel + 0.04 * S, 0);
        chassisPivot.add(sideFrame);

        for (const [zTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
            const jBox = makeMesh(`axle_journal_${zTag}${sideTag}`, journalGeo, matIron);
            jBox.position.set(frameX + sgn * 0.03 * S, L.rWheel, zPos);
            const spring = makeMesh(`bogie_spring_${zTag}${sideTag}`, springGeo, matBrass);
            spring.position.set(frameX, L.rWheel + 0.11 * S, zPos - Math.sign(zPos) * 0.24 * S);
            chassisPivot.add(jBox, spring);
        }
    }
    bogieSideGeo.dispose();
    journalGeo.dispose();
    springGeo.dispose();

    // Flanged steel railway wheel geometry (watertight Lathe around Y, then rotated to X axle for radial_x AO)
    const wheelRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel + 0.048 * S, -L.wheelW * 0.5],
        [L.rWheel + 0.048 * S, -L.wheelW * 0.28],
        [L.rWheel, -L.wheelW * 0.22],
        [L.rWheel * 0.985, L.wheelW * 0.5],
        [L.rWheel * 0.78, L.wheelW * 0.5],
        [L.rWheel * 0.72, L.wheelW * 0.22],
        [L.rWheel * 0.34, L.wheelW * 0.22],
        [L.rWheel * 0.34, L.wheelW * 0.42],
        [0, L.wheelW * 0.42]
    ], 18);
    wheelRimGeo.rotateZ(-Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.52],
        [L.rWheel * 0.30, -L.wheelW * 0.52],
        [L.rWheel * 0.30, L.wheelW * 0.56],
        [L.rWheel * 0.18, L.wheelW * 0.62],
        [0, L.wheelW * 0.62]
    ], 12);
    wheelHubGeo.rotateZ(-Math.PI * 0.5);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`steel_axle_${axleTag}`, [-L.railHalfGauge - 0.12 * S, L.rWheel, zPos], [L.railHalfGauge + 0.12 * S, L.rWheel, zPos], L.rAxle, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.railHalfGauge, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const wMesh = makeMesh(`wheel_${axleTag}${side}_rim`, wheelRimGeo, matSteelWheel);
            const hMesh = makeMesh(`wheel_${axleTag}${side}_hub`, wheelHubGeo, matWheelHub);
            if (sgn < 0) {
                wMesh.rotation.y = Math.PI;
                hMesh.rotation.y = Math.PI;
            }
            wPivot.add(wMesh, hMesh);
        }
    }
    wheelRimGeo.dispose();
    wheelHubGeo.dispose();

    // ---- 3. Wooden Deck, Side Running Boards & Front/Rear Cowcatcher Pilots ----
    const mainDeck = markNamedPart(makeMesh('main_wooden_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.deckThick, L.length * 0.96, 0.018 * S, 2, 2.4)), matDarkWood));
    mainDeck.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    chassisPivot.add(mainDeck);

    const sillTrimGeo = makeRoundedBox(0.055 * S, 0.11 * S, L.length * 0.965, 0.012 * S, 2, 2.5);
    const stepBoardGeo = makeRoundedBox(0.24 * S, 0.055 * S, L.length * 0.78, 0.012 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`deck_sill_trim_${tag}`, sillTrimGeo, matBrass);
        sill.position.set(sgn * (L.halfW + 0.01 * S), L.deckY - L.deckThick * 0.45, 0);
        const stepBoard = makeMesh(`side_running_board_${tag}`, stepBoardGeo, matWood);
        stepBoard.position.set(sgn * (L.halfW + 0.11 * S), L.deckY - 0.30 * S, 0);
        chassisPivot.add(sill, stepBoard);

        for (const [bIdx, bZ] of [-L.halfL * 0.62, -L.halfL * 0.22, L.halfL * 0.22, L.halfL * 0.62].entries()) {
            makeStrutBetween(`step_bracket_${tag}_${bIdx}`,
                [sgn * (L.railHalfGauge + 0.14 * S), L.underframeY - 0.02 * S, bZ],
                [sgn * (L.halfW + 0.14 * S), L.deckY - 0.31 * S, bZ],
                0.022 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
        }
    }
    sillTrimGeo.dispose();
    stepBoardGeo.dispose();

    // Front & rear angled cowcatcher pilot fenders + iron bumpers
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.14 * S, 0.022 * S, 2, 2.5));
    const pilotFrameGeo = makeRoundedBox(L.width * 0.80, 0.06 * S, 0.36 * S, 0.012 * S, 2, 2.4);
    const couplerGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.24 * S, 0.016 * S, 2, 2.4);
    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'front' : 'rear';
        const endZ = endSgn * L.halfL;
        const bumper = makeMesh(`end_bumper_${eTag}`, bumperGeo, matIron);
        bumper.position.set(0, L.deckY - 0.08 * S, endZ - endSgn * 0.02 * S);
        const pilot = makeMesh(`cowcatcher_pilot_${eTag}`, pilotFrameGeo, matIron);
        pilot.position.set(0, L.rWheel * 0.56, endZ + endSgn * 0.06 * S);
        pilot.rotation.x = endSgn * 0.28;
        const coupler = makeMesh(`coupler_hook_${eTag}`, couplerGeo, matBrass);
        coupler.position.set(0, L.deckY - 0.12 * S, endZ + endSgn * 0.09 * S);
        chassisPivot.add(bumper, pilot, coupler);

        for (const sIdx of [-3, -2, -1, 0, 1, 2, 3]) {
            const xSlat = sIdx * 0.20 * S;
            makeStrutBetween(`pilot_slat_${eTag}_${sIdx + 3}`,
                [xSlat, L.deckY - 0.16 * S, endZ - endSgn * 0.08 * S],
                [xSlat * 0.88, L.rWheel * 0.38, endZ + endSgn * 0.18 * S],
                0.016 * S, matWood, { parent: chassisPivot, embed: 0.018 * S });
        }
    }
    bumperGeo.dispose();
    pilotFrameGeo.dispose();
    couplerGeo.dispose();

    // ---- 4. Central Enclosed Hollow Cabin (Sidewalls, Glazed Bays, Bulkheads & Sliding Pocket Doors) ----
    const cabinW = L.cabinHalfW * 2;
    const cabinL = L.cabinHalfL * 2;
    const wallLowerH = L.beltlineY - L.deckY;
    const windowH = L.eaveY - L.beltlineY - 0.14 * S;
    const sideBayL = (cabinL - L.doorW) * 0.5;

    const wainscotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, wallLowerH, sideBayL, 0.014 * S, 2, 2.5));
    const creamBandGeo = makeRoundedBox(L.wallThick + 0.016 * S, 0.14 * S, sideBayL - 0.02 * S, 0.01 * S, 2, 2.5);
    const headerGeo = makeRoundedBox(L.wallThick + 0.012 * S, 0.15 * S, cabinL + 0.04 * S, 0.014 * S, 2, 2.4);
    const postGeo = makeRoundedBox(L.wallThick + 0.01 * S, L.eaveY - L.deckY, 0.085 * S, 0.012 * S, 2, 2.4);
    const winGlassGeo = makeRoundedBox(0.018 * S, windowH - 0.04 * S, sideBayL - 0.10 * S, 0.004 * S, 1, 2.8);
    const sashRailGeo = makeRoundedBox(L.wallThick * 0.72, 0.042 * S, sideBayL - 0.04 * S, 0.008 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.cabinHalfW - L.wallThick * 0.5);

        const header = makeMesh(`cabin_header_${tag}`, headerGeo, matCream);
        header.position.set(wallX, L.eaveY - 0.075 * S, 0);
        chassisPivot.add(header);

        for (const [bTag, bSgn] of [['fwd', 1], ['aft', -1]]) {
            const bayZ = bSgn * (L.doorW * 0.5 + sideBayL * 0.5);
            const panel = markNamedPart(makeMesh(`cabin_wainscot_${tag}_${bTag}`, wainscotGeo, matBody));
            panel.position.set(wallX, L.deckY + wallLowerH * 0.5, bayZ);
            const band = makeMesh(`cabin_cream_band_${tag}_${bTag}`, creamBandGeo, matCream);
            band.position.set(wallX, L.beltlineY - 0.12 * S, bayZ);
            const sillRail = makeMesh(`cabin_sill_rail_${tag}_${bTag}`, sashRailGeo, matWood);
            sillRail.position.set(wallX, L.beltlineY + 0.02 * S, bayZ);
            const glass = makeMesh(`cabin_window_${tag}_${bTag}`, winGlassGeo, matGlass, false);
            glass.userData.aoOccluder = false;
            glass.position.set(wallX, L.beltlineY + windowH * 0.5 + 0.01 * S, bayZ);
            const mullion = makeMesh(`cabin_mullion_${tag}_${bTag}`, makeRoundedBox(L.wallThick * 0.65, windowH, 0.036 * S, 0.006 * S, 1, 2.5), matWood);
            mullion.position.set(wallX, L.beltlineY + windowH * 0.5 + 0.01 * S, bayZ);
            chassisPivot.add(panel, band, sillRail, glass, mullion);

            if (bTag === 'fwd') {
                mountSurfaceDecal(`crest_decal_${tag}`, panel, matDecalCrest, [sideBayL * 0.72, wallLowerH * 0.42], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006, conformToSurface: 'auto', offsetUV: [0, -0.05 * S]
                });
            }
        }

        // Corner & doorway jamb posts
        for (const [pIdx, pZ] of [-L.cabinHalfL + 0.04 * S, -L.doorW * 0.5, L.doorW * 0.5, L.cabinHalfL - 0.04 * S].entries()) {
            const post = makeMesh(`cabin_post_${tag}_${pIdx}`, postGeo, matWood);
            post.position.set(wallX, L.deckY + (L.eaveY - L.deckY) * 0.5, pZ);
            chassisPivot.add(post);
        }

        // Articulated Sliding Pocket Door (prismatic_slide along Z into hollow cabin wall pocket)
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, chassisPivot, [wallX - sgn * 0.026 * S, L.deckY, 0], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlideMax] });
        const doorH = L.eaveY - L.deckY - 0.16 * S;
        const doorLowerH = wallLowerH - 0.04 * S;
        const doorLower = makeMesh(`door_${tag}_lower`, makeRoundedBox(0.044 * S, doorLowerH, L.doorW - 0.03 * S, 0.008 * S, 2, 2.5), matWood);
        doorLower.position.set(0, doorLowerH * 0.5 + 0.02 * S, 0);
        const doorTopRail = makeMesh(`door_${tag}_toprail`, makeRoundedBox(0.044 * S, 0.065 * S, L.doorW - 0.03 * S, 0.008 * S, 1, 2.5), matWood);
        doorTopRail.position.set(0, doorH - 0.032 * S, 0);
        const doorGlass = makeMesh(`door_${tag}_glass`, makeRoundedBox(0.016 * S, doorH - doorLowerH - 0.08 * S, L.doorW - 0.12 * S, 0.004 * S, 1, 2.8), matGlass, false);
        doorGlass.userData.aoOccluder = false;
        doorGlass.position.set(0, doorLowerH + (doorH - doorLowerH - 0.04 * S) * 0.5, 0);
        const doorHandle = makeMesh(`door_${tag}_handle`, makeRoundedBox(0.068 * S, 0.18 * S, 0.024 * S, 0.008 * S, 1, 2.5), matBrass);
        doorHandle.position.set(sgn * 0.024 * S, wallLowerH + 0.02 * S, L.doorW * 0.36);
        for (const stSgn of [-1, 1]) {
            const stile = makeMesh(`door_${tag}_stile_${stSgn > 0 ? 'f' : 'a'}`, makeRoundedBox(0.046 * S, doorH - 0.02 * S, 0.055 * S, 0.008 * S, 1, 2.5), matWood);
            stile.position.set(0, doorH * 0.5 + 0.01 * S, stSgn * (L.doorW * 0.5 - 0.042 * S));
            doorOffset.add(stile);
        }
        doorOffset.add(doorLower, doorTopRail, doorGlass, doorHandle);
    }
    wainscotGeo.dispose();
    creamBandGeo.dispose();
    headerGeo.dispose();
    postGeo.dispose();
    winGlassGeo.dispose();
    sashRailGeo.dispose();

    // Front & Rear Cabin Bulkheads with central open archway + flanking glazed windows
    const bulkW = cabinW * 0.30;
    const bulkLowerGeo = makeRoundedBox(bulkW, wallLowerH, L.wallThick, 0.012 * S, 2, 2.5);
    const bulkHeaderGeo = makeRoundedBox(cabinW - 0.04 * S, 0.24 * S, L.wallThick + 0.01 * S, 0.014 * S, 2, 2.4);
    const bulkGlassGeo = makeRoundedBox(bulkW - 0.09 * S, windowH - 0.08 * S, 0.016 * S, 0.004 * S, 1, 2.8);
    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'fwd' : 'aft';
        const bZ = endSgn * (L.cabinHalfL - L.wallThick * 0.5);
        const bHead = makeMesh(`bulkhead_header_${eTag}`, bulkHeaderGeo, matWood);
        bHead.position.set(0, L.eaveY - 0.12 * S, bZ);
        chassisPivot.add(bHead);
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.cabinHalfW - bulkW * 0.5 - 0.04 * S);
            const bLow = makeMesh(`bulkhead_lower_${eTag}_${sTag}`, bulkLowerGeo, matBody);
            bLow.position.set(bx, L.deckY + wallLowerH * 0.5, bZ);
            const bGlass = makeMesh(`bulkhead_glass_${eTag}_${sTag}`, bulkGlassGeo, matGlass, false);
            bGlass.userData.aoOccluder = false;
            bGlass.position.set(bx, L.beltlineY + windowH * 0.48, bZ);
            const bJamb = makeMesh(`bulkhead_jamb_${eTag}_${sTag}`, makeRoundedBox(0.065 * S, L.eaveY - L.deckY, L.wallThick + 0.012 * S, 0.01 * S, 1, 2.5), matWood);
            bJamb.position.set(sgn * (L.cabinHalfW - bulkW - 0.04 * S), L.deckY + (L.eaveY - L.deckY) * 0.5, bZ);
            chassisPivot.add(bLow, bGlass, bJamb);
        }
    }
    bulkLowerGeo.dispose();
    bulkHeaderGeo.dispose();
    bulkGlassGeo.dispose();

    // ---- 5. Interior Cabin Benches, Overhead Pendant Lamp & Open-Air Platform Benches ----
    const intBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.075 * S, cabinL - 0.24 * S, 0.014 * S, 2, 2.5));
    const intBackGeo = makeRoundedBox(0.06 * S, 0.36 * S, cabinL - 0.24 * S, 0.012 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`interior_bench_${tag}`, intBenchGeo, matWood);
        bench.position.set(sgn * (L.cabinHalfW - 0.30 * S), L.deckY + 0.44 * S, 0);
        const back = makeMesh(`interior_bench_back_${tag}`, intBackGeo, matWood);
        back.position.set(sgn * (L.cabinHalfW - 0.11 * S), L.deckY + 0.66 * S, 0);
        chassisPivot.add(bench, back);
    }
    intBenchGeo.dispose();
    intBackGeo.dispose();

    // Interior ceiling brass pendant lamp
    const pendantStem = makeMesh('cabin_lamp_stem', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.03 * S, 0.06 * S], [0.02 * S, 0.18 * S], [0, 0.18 * S]], 10), matBrass);
    pendantStem.position.set(0, L.roofCrownY - 0.22 * S, 0);
    const pendantGlobe = makeMesh('cabin_lamp_globe', makeLatheProfile([[0, 0], [0.06 * S, 0.015 * S], [0.095 * S, 0.07 * S], [0.07 * S, 0.13 * S], [0, 0.145 * S]], 12), matHeadlamp, false);
    pendantGlobe.position.set(0, L.roofCrownY - 0.36 * S, 0);
    chassisPivot.add(pendantStem, pendantGlobe);

    // Front & rear open-air seating bays: outward-facing benches, dash aprons, stanchions & headlamps
    const openBayL = L.halfL - L.cabinHalfL - 0.34 * S;
    const openBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.07 * S, openBayL * 0.72, 0.014 * S, 2, 2.5));
    const openBackGeo = makeRoundedBox(0.065 * S, 0.40 * S, openBayL * 0.72, 0.012 * S, 2, 2.5);
    const dashApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.88 * S, 0.11 * S, 0.024 * S, 2, 2.5));
    const dashTrimGeo = makeRoundedBox(L.width * 0.88, 0.07 * S, 0.13 * S, 0.014 * S, 2, 2.5);
    const lampHousingGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.65, 0], [L.rLamp * 0.96, 0.05 * S],
        [L.rLamp, 0.15 * S], [L.rLamp * 1.06, 0.17 * S], [L.rLamp * 0.90, 0.17 * S], [0, 0.15 * S]
    ], 16);
    lampHousingGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.80, 0.036 * S], [0, 0.048 * S]], 14);
    lampLensGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'front' : 'rear';
        const bayCenterZ = endSgn * (L.cabinHalfL + openBayL * 0.44);
        const dashZ = endSgn * (L.halfL - 0.14 * S);

        // Curved end dash apron + brass handrail + cyclops brass headlamp
        const apron = markNamedPart(makeMesh(`dash_apron_${eTag}`, dashApronGeo, matBody));
        apron.position.set(0, L.deckY + 0.44 * S, dashZ);
        const apronCap = makeMesh(`dash_cap_${eTag}`, dashTrimGeo, matBrass);
        apronCap.position.set(0, L.deckY + 0.89 * S, dashZ);
        const lampHousing = makeMesh(`headlamp_housing_${eTag}`, lampHousingGeo, matBrass);
        lampHousing.position.set(0, L.deckY + 0.56 * S, dashZ + endSgn * 0.04 * S);
        if (endSgn < 0) lampHousing.rotation.y = Math.PI;
        const lampLens = makeMesh(`headlamp_lens_${eTag}`, lampLensGeo, matHeadlamp, false);
        lampLens.position.set(0, L.deckY + 0.56 * S, dashZ + endSgn * 0.20 * S);
        if (endSgn < 0) lampLens.rotation.y = Math.PI;
        chassisPivot.add(apron, apronCap, lampHousing, lampLens);

        // Open-air benches & vertical brass grab stanchions
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const bench = makeMesh(`open_bench_${eTag}_${sTag}`, openBenchGeo, matWood);
            bench.position.set(sgn * (L.halfW - 0.24 * S), L.deckY + 0.44 * S, bayCenterZ);
            const back = makeMesh(`open_bench_back_${eTag}_${sTag}`, openBackGeo, matCream);
            back.position.set(sgn * (L.halfW - 0.44 * S), L.deckY + 0.68 * S, bayCenterZ);
            chassisPivot.add(bench, back);

            // Stanchion posts connecting deck to roof eave
            for (const [stIdx, stZ] of [bayCenterZ, dashZ - endSgn * 0.04 * S].entries()) {
                const stX = stIdx === 0 ? sgn * (L.halfW - 0.08 * S) : sgn * (L.width * 0.42);
                makeStrutBetween(`brass_stanchion_${eTag}_${sTag}_${stIdx}`,
                    [stX, L.deckY - 0.02 * S, stZ],
                    [stX * 0.96, L.eaveY + 0.02 * S, stZ],
                    L.rStanchion, matBrass, { parent: chassisPivot, embed: 0.02 * S });
            }
        }
    }
    openBenchGeo.dispose();
    openBackGeo.dispose();
    dashApronGeo.dispose();
    dashTrimGeo.dispose();
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // ---- 6. Gripman's Control Station, Articulated Grip Lever & Asymmetric Brass Gong ----
    const gripPedestal = makeMesh('grip_control_pedestal', makeRoundedBox(0.28 * S, 0.52 * S, 0.34 * S, 0.02 * S, 2, 2.4), matIron);
    gripPedestal.position.set(0, L.deckY + 0.24 * S, L.cabinHalfL + openBayL * 0.62);
    const ratchetArc = makeMesh('grip_ratchet_quadrant', makeBeveledExtrude([
        [0, 0], [0.22 * S, 0.14 * S], [0.16 * S, 0.26 * S], [-0.16 * S, 0.26 * S], [-0.22 * S, 0.14 * S]
    ], 0.04 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S }), matBrass);
    ratchetArc.position.set(0, L.deckY + 0.44 * S, L.cabinHalfL + openBayL * 0.62);
    chassisPivot.add(gripPedestal, ratchetArc);

    const gripLeverPivot = markNamedPart(mountPivotAtLocal('grip_lever_pivot', chassisPivot, [0, L.deckY + 0.46 * S, L.cabinHalfL + openBayL * 0.62], {
        role: 'control_lever', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const gripLeverOffset = makeOffsetGroup(gripLeverPivot, 'grip_lever_offset', { rot: [(openAmount - 0.3) * 0.35, 0, 0], pos: [0, 0, 0] });
    const leverRod = makeMesh('grip_lever_rod', makeTaperedTube([[0, -0.04 * S, 0], [0, 0.68 * S, 0.04 * S]], [0.022 * S, 0.016 * S], 6, 8), matIron);
    const leverHandle = makeMesh('grip_lever_handle', makeLatheProfile([[0, 0], [0.028 * S, 0.01 * S], [0.032 * S, 0.16 * S], [0.024 * S, 0.19 * S], [0, 0.19 * S]], 10), matGripHandle);
    leverHandle.position.set(0, 0.65 * S, 0.04 * S);
    gripLeverOffset.add(leverRod, leverHandle);

    // Asymmetric hero detail #1: Front-left (+X) brass warning gong bell mounted under roof eave
    const gongPivot = markNamedPart(mountPivotAtLocal('gong_bell_pivot', chassisPivot, [0.46 * S, L.eaveY - 0.03 * S, L.halfL - 0.26 * S], {
        role: 'warning_bell', axes: ['z'], limitsDeg: { z: [-18, 18] }
    }));
    const gongOffset = makeOffsetGroup(gongPivot, 'gong_bell_offset', { rot: [0, 0, openAmount * 0.18], pos: [0, 0, 0] });
    const gongDome = makeMesh('brass_gong_dome', makeLatheProfile([
        [0, 0], [L.rGong * 0.25, -0.01 * S], [L.rGong * 0.62, -0.05 * S],
        [L.rGong, -0.14 * S], [L.rGong * 0.92, -0.15 * S], [0, -0.13 * S]
    ], 16), matBrass);
    const gongClapper = makeMesh('brass_gong_clapper', makeLatheProfile([[0, -0.18 * S], [0.026 * S, -0.16 * S], [0.012 * S, -0.04 * S], [0, -0.04 * S]], 8), matIron);
    gongOffset.add(gongDome, gongClapper);

    // Asymmetric hero detail #2: Front-right (-X) brass conductor route lantern on stanchion
    const lanternGroup = makeGroup('conductor_lantern_r');
    lanternGroup.position.set(-L.width * 0.42 - 0.09 * S, L.beltlineY + 0.36 * S, L.halfL - 0.18 * S);
    const lanternCap = makeMesh('lantern_cap_r', makeLatheProfile([[0, 0.12 * S], [0.075 * S, 0.06 * S], [0.06 * S, 0.04 * S], [0, 0.04 * S]], 10), matBrass);
    const lanternBody = makeMesh('lantern_glow_r', makeLatheProfile([[0, -0.06 * S], [0.052 * S, -0.05 * S], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 10), matHeadlamp, false);
    const lanternBase = makeMesh('lantern_base_r', makeRoundedBox(0.11 * S, 0.04 * S, 0.11 * S, 0.01 * S, 1, 2.5), matBrass);
    lanternBase.position.y = -0.075 * S;
    lanternGroup.add(lanternCap, lanternBody, lanternBase);
    chassisPivot.add(lanternGroup);
    makeStrutBetween('lantern_bracket_r',
        [-L.width * 0.42, L.beltlineY + 0.36 * S, L.halfL - 0.18 * S],
        [-L.width * 0.42 - 0.09 * S, L.beltlineY + 0.36 * S, L.halfL - 0.18 * S],
        0.014 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });

    // ---- 7. Vaulted Barrel Roof, Route Signboards, Corner Marker Lamps & Clerestory Monitor ----
    const roofProfile2D = [
        [-L.halfW - 0.08 * S, 0],
        [-L.halfW - 0.04 * S, 0.09 * S],
        [-L.halfW * 0.62, 0.21 * S],
        [0, L.roofCrownY - L.eaveY],
        [L.halfW * 0.62, 0.21 * S],
        [L.halfW + 0.04 * S, 0.09 * S],
        [L.halfW + 0.08 * S, 0]
    ];
    const mainRoofGeo = makeBeveledExtrude(roofProfile2D, L.length + 0.28 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const mainRoof = markNamedPart(makeMesh('vaulted_main_roof', mainRoofGeo, matRoof));
    mainRoof.position.set(0, L.eaveY, 0);
    chassisPivot.add(mainRoof);

    // Cream fascia eave trim + front/rear route destination signboards (512px Canvas Decal) + corner ruby marker lamps
    const eaveTrimGeo = makeRoundedBox(0.055 * S, 0.095 * S, L.length + 0.24 * S, 0.012 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const trim = makeMesh(`roof_eave_trim_${sgn > 0 ? 'l' : 'r'}`, eaveTrimGeo, matCream);
        trim.position.set(sgn * (L.halfW + 0.055 * S), L.eaveY + 0.02 * S, 0);
        chassisPivot.add(trim);
    }
    eaveTrimGeo.dispose();

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.25 * S, 0.065 * S, 0.012 * S, 2, 2.5));
    const markerGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.01 * S], [0.048 * S, 0.045 * S], [0.035 * S, 0.075 * S], [0, 0.08 * S]], 10);
    markerGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'front' : 'rear';
        const signBoard = markNamedPart(makeMesh(`route_signboard_${eTag}`, signBoardGeo, matCream));
        signBoard.position.set(0, L.eaveY + 0.24 * S, endSgn * (L.halfL + 0.09 * S));
        chassisPivot.add(signBoard);

        mountSurfaceDecal(`route_decal_${eTag}`, signBoard, matDecalRoute, [1.18 * S, 0.21 * S], {
            face: endSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        for (const sgn of [-1, 1]) {
            const mLamp = makeMesh(`marker_lamp_${eTag}_${sgn > 0 ? 'l' : 'r'}`, markerGeo, matMarkerRed, false);
            mLamp.position.set(sgn * 0.78 * S, L.eaveY + 0.14 * S, endSgn * (L.halfL + 0.12 * S));
            if (endSgn < 0) mLamp.rotation.y = Math.PI;
            chassisPivot.add(mLamp);
        }
    }
    signBoardGeo.dispose();
    markerGeo.dispose();

    // Structural toggle: Raised Clerestory Monitor Roof vs. Sleek Open-Top Summer Roof Rails
    if (hasClerestoryRoof) {
        const clL = L.length * 0.68;
        const clW = L.width * 0.56;
        const clH = L.clerestoryTopY - L.roofCrownY - 0.08 * S;
        const clBase = markNamedPart(makeMesh('clerestory_monitor_box', bakeConvexEdgeHighlight(makeRoundedBox(clW, clH, clL, 0.016 * S, 2, 2.5)), matCream));
        clBase.position.set(0, L.roofCrownY + clH * 0.42, 0);

        const clCapProfile = [
            [-clW * 0.58, 0], [-clW * 0.54, 0.05 * S], [0, 0.13 * S], [clW * 0.54, 0.05 * S], [clW * 0.58, 0]
        ];
        const clCap = makeMesh('clerestory_cap_roof', makeBeveledExtrude(clCapProfile, clL + 0.18 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }), matRoof);
        clCap.position.set(0, L.roofCrownY + clH * 0.88, 0);
        chassisPivot.add(clBase, clCap);

        // Glowing clerestory transom windows along both sides
        const transomGeo = makeRoundedBox(0.025 * S, clH * 0.52, clL * 0.24, 0.006 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            for (const [tIdx, tZ] of [-clL * 0.30, 0, clL * 0.30].entries()) {
                const transom = makeMesh(`clerestory_transom_${sgn > 0 ? 'l' : 'r'}_${tIdx}`, transomGeo, matHeadlamp, false);
                transom.position.set(sgn * (clW * 0.5 + 0.008 * S), L.roofCrownY + clH * 0.46, tZ);
                chassisPivot.add(transom);
            }
        }
        transomGeo.dispose();

        // Roof brass ventilator cowls + asymmetric roof signal mast
        const cowlGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.10 * S], [0.09 * S, 0.14 * S], [0, 0.17 * S]], 10);
        for (const [vIdx, vZ] of [-clL * 0.28, clL * 0.28].entries()) {
            const cowl = makeMesh(`roof_vent_cowl_${vIdx}`, cowlGeo, matBrass);
            cowl.position.set(0, L.clerestoryTopY + 0.01 * S, vZ);
            chassisPivot.add(cowl);
        }
        cowlGeo.dispose();

        // Asymmetric roof trolley/signal arm base slightly offset to -X
        const mastBase = makeMesh('roof_signal_mast_base', makeRoundedBox(0.18 * S, 0.08 * S, 0.26 * S, 0.014 * S, 2, 2.4), matIron);
        mastBase.position.set(-0.14 * S, L.clerestoryTopY + 0.03 * S, -0.18 * S);
        chassisPivot.add(mastBase);
        makeStrutBetween('roof_signal_mast_arm',
            [-0.14 * S, L.clerestoryTopY + 0.05 * S, -0.18 * S],
            [-0.14 * S, L.clerestoryTopY + 0.42 * S, -1.18 * S],
            [0.022 * S, 0.014 * S], matBrass, { parent: chassisPivot, embed: 0.02 * S });
    } else {
        // Low-profile summer car roof luggage rails + twin brass dome vents
        const railL = L.length * 0.66;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`roof_rail_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.58 * S, L.roofCrownY + 0.06 * S, -railL * 0.5],
                [sgn * 0.58 * S, L.roofCrownY + 0.06 * S, railL * 0.5],
                0.018 * S, matBrass, { parent: chassisPivot });
            for (const [pIdx, pZ] of [-railL * 0.48, 0, railL * 0.48].entries()) {
                makeStrutBetween(`roof_rail_post_${sgn > 0 ? 'l' : 'r'}_${pIdx}`,
                    [sgn * 0.58 * S, L.roofCrownY - 0.06 * S, pZ],
                    [sgn * 0.58 * S, L.roofCrownY + 0.06 * S, pZ],
                    0.016 * S, matBrass, { parent: chassisPivot, embed: 0.02 * S });
            }
        }
        const domeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.07 * S], [0, 0.11 * S]], 12);
        for (const [dIdx, dZ] of [-0.65 * S, 0.65 * S].entries()) {
            const dome = makeMesh(`summer_roof_vent_${dIdx}`, domeGeo, matBrass);
            dome.position.set(0, L.roofCrownY - 0.02 * S, dZ);
            chassisPivot.add(dome);
        }
        domeGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Physics Collider ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.02 * S, L.cabinHalfL + openBayL * 0.34], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.halfW - 0.24 * S, L.deckY + 0.48 * S, L.cabinHalfL + openBayL * 0.44], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-(L.halfW - 0.24 * S), L.deckY + 0.48 * S, L.cabinHalfL + openBayL * 0.44], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', chassisPivot, [L.cabinHalfW - 0.30 * S, L.deckY + 0.48 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', chassisPivot, [-(L.cabinHalfW - 0.30 * S), L.deckY + 0.48 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_cable_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
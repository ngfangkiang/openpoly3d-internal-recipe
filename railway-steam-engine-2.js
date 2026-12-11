// Asset: railway_steam_engine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle

export const meta = {
    id: 'railway_steam_engine',
    name: 'Railway Steam Engine',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'interactive_mechanism'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'steam_engine', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'obsidian_iron', 'emerald_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasCowcatcher: { type: 'boolean', group: 'structure', default: true },
        hasSteamDomeBell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Express', values: { colorway: 'royal_crimson', accentColor: '', boilerLength: 4.4, hasCowcatcher: true, hasSteamDomeBell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shunter Switcher', values: { colorway: 'obsidian_iron', accentColor: '', boilerLength: 3.8, hasCowcatcher: false, hasSteamDomeBell: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Transcontinental', values: { colorway: 'emerald_express', accentColor: '', boilerLength: 5.0, hasCowcatcher: true, hasSteamDomeBell: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Mail', values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', boilerLength: 4.4, hasCowcatcher: true, hasSteamDomeBell: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freight Hauler', values: { colorway: 'emerald_express', accentColor: '#00E5FF', boilerLength: 4.7, hasCowcatcher: false, hasSteamDomeBell: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steam_coal_tender', 'vintage_passenger_coach', 'railway_straight_track', 'railway_station_clock_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'obsidian_iron', 'emerald_express'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerLength = clamp(options.boilerLength, 3.8, 5.0, 4.4);
    const hasCowcatcher = options.hasCowcatcher !== undefined ? Boolean(options.hasCowcatcher) : true;
    const hasSteamDomeBell = options.hasSteamDomeBell !== undefined ? Boolean(options.hasSteamDomeBell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerLength, hasCowcatcher, hasSteamDomeBell, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { body: '#A82834', cabRoof: '#2D333C', iron: '#2A2F38', brass: '#D4A24C', steel: '#B8C4D0', wheelCenter: '#96222E', lamp: '#FF9E2C' },
        obsidian_iron: { body: '#343B46', cabRoof: '#1F242C', iron: '#22262E', brass: '#CFA049', steel: '#B0BCC8', wheelCenter: '#3E4652', lamp: '#FFB84D' },
        emerald_express: { body: '#246B48', cabRoof: '#232830', iron: '#282D35', brass: '#D9AA4E', steel: '#BDC9D4', wheelCenter: '#1E5A3D', lamp: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const totalL = boilerLength * S;
    const cabL = 1.38 * S;
    const barrelL = totalL - cabL;
    const L = strictLayout({
        S,
        totalL,
        cabL,
        barrelL,
        frameW: 1.24 * S,
        deckW: 1.94 * S,
        cabW: 1.96 * S,
        trackHalfW: 0.78 * S,
        rPilot: 0.34 * S,
        rDrive: 0.56 * S,
        wheelThick: 0.14 * S,
        frameBotY: 0.50 * S,
        frameTopY: 1.12 * S,
        deckY: 1.22 * S,
        boilerCenterY: 1.82 * S,
        rBoiler: 0.64 * S,
        cabFloorY: 1.26 * S,
        cabWaistY: 1.98 * S,
        cabRoofY: 2.92 * S,
        frontZ: totalL * 0.5,
        rearZ: -totalL * 0.5,
        cabFrontZ: -totalL * 0.5 + cabL,
        smokeboxZ: totalL * 0.5 - 0.56 * S,
        pilotAxleZ: totalL * 0.5 - 0.70 * S,
        driveFrontZ: totalL * 0.5 - 1.96 * S,
        driveRearZ: -totalL * 0.5 + cabL * 0.78,
        rStackBase: 0.20 * S,
        rStackTop: 0.28 * S,
        stackH: 0.86 * S,
        rDome: 0.25 * S,
        rLamp: 0.19 * S,
        hasCowcatcher,
        hasSteamDomeBell
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.78,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_loco_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.72, metalness: 0.34, hdrMetalness: 0.52,
        microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_loco_roof', 'secondary_trim', {
        color: pal.cabRoof, roughness: 0.66, metalness: 0.18
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_loco_copper', 'metal_hardware', {
        color: '#C27448', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matWheelRim = makeMat('mat_loco_wheel_rim', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelSpoke = makeMat('mat_loco_wheel_spoke', 'primary_surface', {
        color: pal.wheelCenter, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_loco_wood', 'wood_natural', {
        color: '#8C5E36', roughness: 0.74, metalness: 0.03
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlamp = makeMat('mat_loco_headlamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matFirebox = makeMat('mat_loco_firebox', 'emissive_core', {
        color: '#FF5E1A', roughness: 0.18, metalness: 0.04,
        emissive: '#FF5E1A', emissiveIntensity: nightMode ? 1.5 : 0.45,
        dayEmissive: '#FF5E1A', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF5E1A', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matMarkerRed = makeMat('mat_loco_marker_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_loco_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#F3D289';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#F6DFA4';
        ctx.font = 'bold 112px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1884', w * 0.5, h * 0.46, w - 96);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EXPRESS', w * 0.5, h * 0.76, w - 110);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.40 });

    const matGaugeDecal = makeCanvasDecal('decal_steam_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B2F36';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.strokeStyle = i >= 7 ? '#C93B4B' : '#2B2F36';
            ctx.lineWidth = 6;
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.62, cy - rad * 0.34);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_roof) matByName.mat_loco_roof.color.set(p.cabRoof);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.iron);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_wheel_spoke) matByName.mat_loco_wheel_spoke.color.set(p.wheelCenter);
        if (matByName.mat_loco_headlamp) {
            matByName.mat_loco_headlamp.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlamp, lx, 0.35);
            setNightEmissive(matByName.mat_loco_headlamp, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Underframe, Buffer Beams & Running Boards
    const mainFrame = markNamedPart(makeMesh(
        'loco_main_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameTopY - L.frameBotY, L.totalL - 0.12 * S, 0.035 * S, 2, 2.5)),
        matIron
    ));
    mainFrame.position.set(0, (L.frameBotY + L.frameTopY) * 0.5, 0);
    chassisPivot.add(mainFrame);

    const runningDeck = markNamedPart(makeMesh(
        'loco_running_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.08 * S, L.totalL + 0.06 * S, 0.018 * S, 2, 2.5)),
        matIron
    ));
    runningDeck.position.set(0, L.deckY, 0);
    chassisPivot.add(runningDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckTrim = makeMesh(`deck_trim_${tag}`, makeRoundedBox(0.03 * S, 0.045 * S, L.totalL + 0.04 * S, 0.008 * S, 1, 2.5), matBrass);
        deckTrim.position.set(sgn * (L.deckW * 0.5 + 0.006 * S), L.deckY, 0);
        chassisPivot.add(deckTrim);

        const stepPlate = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.20 * S, 0.035 * S, 0.38 * S, 0.008 * S, 1, 2.4), matIron);
        stepPlate.position.set(sgn * (L.deckW * 0.5 - 0.04 * S), L.deckY - 0.42 * S, L.rearZ + 0.26 * S);
        chassisPivot.add(stepPlate);
        makeStrutBetween(`cab_step_strut_f_${tag}`, [sgn * (L.deckW * 0.5 - 0.06 * S), L.deckY, L.rearZ + 0.40 * S], [sgn * (L.deckW * 0.5 - 0.06 * S), L.deckY - 0.42 * S, L.rearZ + 0.40 * S], 0.022 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`cab_step_strut_r_${tag}`, [sgn * (L.deckW * 0.5 - 0.06 * S), L.deckY, L.rearZ + 0.12 * S], [sgn * (L.deckW * 0.5 - 0.06 * S), L.deckY - 0.42 * S, L.rearZ + 0.12 * S], 0.022 * S, matIron, { parent: chassisPivot });
    }

    const frontBeam = markNamedPart(makeMesh(
        'front_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.06 * S, 0.30 * S, 0.22 * S, 0.024 * S, 2, 2.5)),
        matBody
    ));
    frontBeam.position.set(0, L.deckY - 0.16 * S, L.frontZ + 0.04 * S);
    const rearBeam = makeMesh(
        'rear_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, 0.28 * S, 0.20 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    rearBeam.position.set(0, L.deckY - 0.16 * S, L.rearZ - 0.04 * S);
    chassisPivot.add(frontBeam, rearBeam);

    const bufferGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.055 * S, 0.06 * S],
        [0.055 * S, 0.22 * S], [0.125 * S, 0.23 * S], [0.125 * S, 0.27 * S], [0, 0.27 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);
    for (const [endTag, zPos, rotY] of [['f', L.frontZ + 0.13 * S, 0], ['r', L.rearZ - 0.13 * S, Math.PI]]) {
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            buf.rotation.y = rotY;
            buf.position.set(sgn * 0.68 * S, L.deckY - 0.16 * S, zPos);
            chassisPivot.add(buf);
        }
    }
    bufferGeo.dispose();

    const couplerPocket = makeMesh('rear_coupler', makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.02 * S, 2, 2.5), matIron);
    couplerPocket.position.set(0, L.deckY - 0.16 * S, L.rearZ - 0.18 * S);
    chassisPivot.add(couplerPocket);

    // 2. Cylindrical Boiler, Smokebox, Brass Bands & Hinged Smokebox Door
    const boilerLen = L.smokeboxZ - L.cabFrontZ + 0.12 * S;
    const boilerGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 0.96, 0], [L.rBoiler, 0.04 * S],
        [L.rBoiler, boilerLen - 0.04 * S], [L.rBoiler * 0.96, boilerLen], [0, boilerLen]
    ], 24);
    boilerGeo.rotateX(Math.PI * 0.5);
    const boilerMesh = markNamedPart(makeMesh('loco_boiler_barrel', boilerGeo, matBody));
    boilerMesh.position.set(0, L.boilerCenterY, L.cabFrontZ - 0.06 * S);
    chassisPivot.add(boilerMesh);
    boilerGeo.dispose();

    const smokeboxLen = L.frontZ - L.smokeboxZ + 0.06 * S;
    const smokeboxGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 1.03, 0], [L.rBoiler * 1.04, 0.05 * S],
        [L.rBoiler * 1.04, smokeboxLen - 0.05 * S], [L.rBoiler * 0.98, smokeboxLen], [0, smokeboxLen]
    ], 24);
    smokeboxGeo.rotateX(Math.PI * 0.5);
    const smokeboxMesh = markNamedPart(makeMesh('loco_smokebox', smokeboxGeo, matIron));
    smokeboxMesh.position.set(0, L.boilerCenterY, L.smokeboxZ - 0.02 * S);
    chassisPivot.add(smokeboxMesh);
    smokeboxGeo.dispose();

    const saddle = makeMesh('smokebox_saddle', bakeConvexEdgeHighlight(makeRoundedBox(1.10 * S, 0.56 * S, smokeboxLen * 0.82, 0.03 * S, 2, 2.5)), matIron);
    saddle.position.set(0, L.deckY + 0.24 * S, L.smokeboxZ + smokeboxLen * 0.46);
    chassisPivot.add(saddle);

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rBoiler + 0.016 * S, 0], [L.rBoiler + 0.022 * S, 0.02 * S],
        [L.rBoiler + 0.022 * S, 0.06 * S], [L.rBoiler + 0.016 * S, 0.08 * S], [0, 0.08 * S]
    ], 24);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const zBand = L.cabFrontZ + 0.22 * S + (i / 3) * (boilerLen - 0.44 * S);
        const band = makeMesh(`boiler_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0, L.boilerCenterY, zBand);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    const smokeDoorPivot = markNamedPart(mountPivotAtLocal('smokebox_door_pivot', chassisPivot, [L.rBoiler * 0.72, L.boilerCenterY, L.frontZ + 0.04 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 95] }
    }));
    const smokeDoorGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 0.78, 0], [L.rBoiler * 0.76, 0.04 * S],
        [L.rBoiler * 0.48, 0.14 * S], [L.rBoiler * 0.16, 0.18 * S], [0, 0.19 * S]
    ], 20);
    smokeDoorGeo.rotateX(Math.PI * 0.5);
    const smokeDoorMesh = makeMesh('smokebox_door', smokeDoorGeo, matIron);
    smokeDoorMesh.position.set(-L.rBoiler * 0.72, 0, -0.01 * S);
    const dartWheel = makeMesh('smokebox_lock_wheel', makeRoundedBox(0.24 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.4), matBrass);
    dartWheel.position.set(-L.rBoiler * 0.72, 0, 0.18 * S);
    const dartBar = makeMesh('smokebox_lock_bar', makeRoundedBox(0.045 * S, 0.24 * S, 0.045 * S, 0.01 * S, 1, 2.4), matBrass);
    dartBar.position.set(-L.rBoiler * 0.72, 0, 0.18 * S);
    smokeDoorPivot.add(smokeDoorMesh, dartWheel, dartBar);
    smokeDoorGeo.dispose();

    // 3. Flared Smokestack & Front Headlamp
    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStackBase * 1.35, 0], [L.rStackBase * 1.15, 0.10 * S],
        [L.rStackBase * 0.86, 0.24 * S], [L.rStackBase * 0.96, L.stackH * 0.68],
        [L.rStackTop, L.stackH * 0.86], [L.rStackTop * 1.08, L.stackH * 0.94],
        [L.rStackTop * 0.82, L.stackH], [0, L.stackH]
    ], 20);
    const stackMesh = markNamedPart(makeMesh('loco_smokestack', stackGeo, matIron));
    stackMesh.position.set(0, L.boilerCenterY + L.rBoiler * 0.86, L.smokeboxZ + smokeboxLen * 0.45);
    const stackCrown = makeMesh('smokestack_brass_crown', makeLatheProfile([
        [0, 0], [L.rStackTop * 1.09, 0], [L.rStackTop * 1.12, 0.05 * S], [L.rStackTop * 0.86, 0.08 * S], [0, 0.08 * S]
    ], 20), matBrass);
    stackCrown.position.set(0, L.boilerCenterY + L.rBoiler * 0.86 + L.stackH - 0.06 * S, L.smokeboxZ + smokeboxLen * 0.45);
    chassisPivot.add(stackMesh, stackCrown);
    stackGeo.dispose();

    const lampHousing = markNamedPart(makeMesh(
        'front_headlamp_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rLamp * 2.1, L.rLamp * 2.1, 0.34 * S, 0.04 * S, 2, 2.6)),
        matBrass
    ));
    lampHousing.position.set(0, L.boilerCenterY + L.rBoiler * 0.72, L.frontZ + 0.02 * S);
    const lampLensGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.78, 0], [L.rLamp * 0.78, 0.03 * S], [L.rLamp * 0.56, 0.06 * S], [0, 0.07 * S]
    ], 16);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampLens = makeMesh('front_headlamp_lens', lampLensGeo, matHeadlamp, false);
    lampLens.position.set(0, L.boilerCenterY + L.rBoiler * 0.72, L.frontZ + 0.17 * S);
    chassisPivot.add(lampHousing, lampLens);
    lampLensGeo.dispose();

    // 4. Optional Steam Dome, Sand Dome & Articulated Brass Bell
    if (L.hasSteamDomeBell) {
        const domeGeo = makeLatheProfile([
            [0, 0], [L.rDome * 1.24, 0], [L.rDome * 1.02, 0.08 * S],
            [L.rDome, 0.38 * S], [L.rDome * 0.84, 0.50 * S],
            [L.rDome * 0.44, 0.58 * S], [0, 0.60 * S]
        ], 18);
        const steamDome = markNamedPart(makeMesh('boiler_steam_dome', domeGeo, matBrass));
        steamDome.position.set(0, L.boilerCenterY + L.rBoiler * 0.84, L.cabFrontZ + boilerLen * 0.34);
        const sandDome = makeMesh('boiler_sand_dome', domeGeo, matBody);
        sandDome.scale.set(0.92, 0.84, 0.92);
        sandDome.position.set(0, L.boilerCenterY + L.rBoiler * 0.84, L.cabFrontZ + boilerLen * 0.68);
        chassisPivot.add(steamDome, sandDome);
        domeGeo.dispose();

        const bellY = L.boilerCenterY + L.rBoiler + 0.28 * S;
        const bellZ = L.smokeboxZ - 0.14 * S;
        const bellBase = makeMesh('bell_yoke_base', makeRoundedBox(0.32 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.5), matIron);
        bellBase.position.set(0, L.boilerCenterY + L.rBoiler * 0.94, bellZ);
        chassisPivot.add(bellBase);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`bell_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.13 * S, L.boilerCenterY + L.rBoiler * 0.94, bellZ], [sgn * 0.13 * S, bellY, bellZ], 0.022 * S, matIron, { parent: chassisPivot });
        }
        const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', chassisPivot, [0, bellY, bellZ], {
            role: 'bell_swing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
        }));
        const bellGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0], [0.065 * S, -0.06 * S],
            [0.095 * S, -0.14 * S], [0.135 * S, -0.20 * S],
            [0.115 * S, -0.21 * S], [0, -0.17 * S]
        ], 16);
        bellPivot.add(makeMesh('brass_bell', bellGeo, matBrass));
        bellGeo.dispose();
    }

    // 5. Optional Front Cowcatcher Plow
    if (L.hasCowcatcher) {
        const plowTopZ = L.frontZ + 0.12 * S;
        const plowTipZ = L.frontZ + 0.78 * S;
        const plowBotY = 0.18 * S;
        const plowTopY = L.deckY - 0.24 * S;
        const plowHalfW = L.deckW * 0.44;

        makeStrutBetween('cowcatcher_rail_l', [plowHalfW, plowBotY, plowTopZ], [0, plowBotY, plowTipZ], 0.036 * S, matIron, { parent: chassisPivot });
        makeStrutBetween('cowcatcher_rail_r', [-plowHalfW, plowBotY, plowTopZ], [0, plowBotY, plowTipZ], 0.036 * S, matIron, { parent: chassisPivot });
        makeStrutBetween('cowcatcher_spine', [0, plowTopY, plowTopZ], [0, plowBotY, plowTipZ], 0.042 * S, matIron, { parent: chassisPivot });
        for (let i = -3; i <= 3; i++) {
            const frac = i / 3;
            const xTop = frac * (plowHalfW * 0.88);
            const zBot = plowTipZ - Math.abs(frac) * (plowTipZ - plowTopZ) * 0.92;
            const xBot = frac * plowHalfW * 0.94;
            makeStrutBetween(`cowcatcher_bar_${i + 4}`, [xTop, plowTopY, plowTopZ], [xBot, plowBotY, zBot], 0.022 * S, matSteel, { parent: chassisPivot });
        }
    }

    // 6. Engineer's Cab, Interior Firebox, Pressure Gauge & Roof
    const cabFloor = makeMesh('cab_floor', makeRoundedBox(L.cabW - 0.08 * S, 0.08 * S, L.cabL - 0.04 * S, 0.015 * S, 2, 2.5), matWood);
    cabFloor.position.set(0, L.cabFloorY, L.rearZ + L.cabL * 0.5);
    chassisPivot.add(cabFloor);

    const cabFrontWall = makeMesh('cab_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabRoofY - L.cabFloorY, 0.12 * S, 0.025 * S, 2, 2.5)), matBody);
    cabFrontWall.position.set(0, (L.cabFloorY + L.cabRoofY) * 0.5, L.cabFrontZ);
    chassisPivot.add(cabFrontWall);

    const sideWaistH = L.cabWaistY - L.cabFloorY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xWall = sgn * (L.cabW * 0.5 - 0.05 * S);
        const sideWaist = markNamedPart(makeMesh(
            `cab_side_waist_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, sideWaistH, L.cabL, 0.02 * S, 2, 2.5)),
            matBody
        ));
        sideWaist.position.set(xWall, L.cabFloorY + sideWaistH * 0.5, L.rearZ + L.cabL * 0.5);
        chassisPivot.add(sideWaist);

        mountSurfaceDecal(`cab_numberplate_${tag}`, sideWaist, matPlateDecal, [0.56 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, parent: chassisPivot
        });

        const winH = L.cabRoofY - L.cabWaistY - 0.10 * S;
        const winY = L.cabWaistY + winH * 0.5;
        const pillarFront = makeMesh(`cab_pillar_f_${tag}`, makeRoundedBox(0.10 * S, winH + 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.5), matBody);
        pillarFront.position.set(xWall, winY, L.cabFrontZ - 0.06 * S);
        const pillarMid = makeMesh(`cab_pillar_m_${tag}`, makeRoundedBox(0.09 * S, winH + 0.10 * S, 0.10 * S, 0.015 * S, 1, 2.5), matBrass);
        pillarMid.position.set(xWall, winY, L.rearZ + L.cabL * 0.52);
        const pillarRear = makeMesh(`cab_pillar_r_${tag}`, makeRoundedBox(0.10 * S, winH + 0.12 * S, 0.16 * S, 0.018 * S, 1, 2.5), matBody);
        pillarRear.position.set(xWall, winY, L.rearZ + 0.08 * S);
        const winGlass = makeMesh(`cab_window_glass_${tag}`, makeRoundedBox(0.025 * S, winH * 0.90, L.cabL - 0.34 * S, 0.005 * S, 1, 2.2), matGlass, false);
        winGlass.position.set(xWall, winY, L.rearZ + L.cabL * 0.5);
        chassisPivot.add(pillarFront, pillarMid, pillarRear, winGlass);

        // Rear corner marker lantern
        const markerBase = makeMesh(`rear_marker_base_${tag}`, makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.02 * S, 1, 2.5), matBrass);
        markerBase.position.set(sgn * (L.cabW * 0.5 - 0.16 * S), L.cabWaistY + 0.08 * S, L.rearZ - 0.06 * S);
        const markerLens = makeMesh(`rear_marker_lens_${tag}`, makeRoundedBox(0.075 * S, 0.09 * S, 0.03 * S, 0.012 * S, 1, 2.5), matMarkerRed, false);
        markerLens.position.set(sgn * (L.cabW * 0.5 - 0.16 * S), L.cabWaistY + 0.08 * S, L.rearZ - 0.115 * S);
        chassisPivot.add(markerBase, markerLens);
    }

    // Arched Cab Roof + Clerestory Vent
    const cabRoofMain = markNamedPart(makeMesh(
        'cab_roof_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.24 * S, 0.12 * S, L.cabL + 0.28 * S, 0.04 * S, 2, 2.4)),
        matRoof
    ));
    cabRoofMain.position.set(0, L.cabRoofY + 0.04 * S, L.rearZ + L.cabL * 0.5 - 0.04 * S);
    const cabClerestory = makeMesh(
        'cab_roof_clerestory',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.56, 0.14 * S, L.cabL * 0.72, 0.03 * S, 2, 2.4)),
        matRoof
    );
    cabClerestory.position.set(0, L.cabRoofY + 0.15 * S, L.rearZ + L.cabL * 0.5);
    chassisPivot.add(cabRoofMain, cabClerestory);

    // Cab Interior: Firebox Backhead, Glowing Grate, Brass Gauge, Whistle & Seat
    const fireboxBack = makeMesh('cab_firebox_backhead', makeRecessedPanel(0.96 * S, 0.92 * S, 0.22 * S, 0.08 * S, 0.06 * S, 0.015 * S, { face: '-z' }), matIron);
    fireboxBack.position.set(0, L.cabFloorY + 0.50 * S, L.cabFrontZ - 0.15 * S);
    const fireboxGrate = makeMesh('cab_firebox_glow', makeRoundedBox(0.46 * S, 0.30 * S, 0.04 * S, 0.012 * S, 1, 2.4), matFirebox, false);
    fireboxGrate.position.set(0, L.cabFloorY + 0.36 * S, L.cabFrontZ - 0.24 * S);
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 16);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('cab_pressure_gauge', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(0.24 * S, L.cabFloorY + 0.80 * S, L.cabFrontZ - 0.25 * S);
    chassisPivot.add(fireboxBack, fireboxGrate, gaugeHousing);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('cab_pressure_dial', gaugeHousing, matGaugeDecal, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const driverBench = makeMesh('cab_engineer_seat', makeRoundedBox(0.42 * S, 0.10 * S, 0.44 * S, 0.02 * S, 2, 2.5), matWood);
    driverBench.position.set(0.56 * S, L.cabFloorY + 0.44 * S, L.rearZ + 0.54 * S);
    chassisPivot.add(driverBench);
    makeStrutBetween('cab_seat_leg', [0.56 * S, L.cabFloorY, L.rearZ + 0.54 * S], [0.56 * S, L.cabFloorY + 0.44 * S, L.rearZ + 0.54 * S], 0.035 * S, matIron, { parent: chassisPivot });

    // 7. Hero Asymmetry: Left Air Compressor + Copper Pipe & Right Brass Steam Whistle
    const compressor = makeMesh('air_compressor_l', makeRoundedBox(0.24 * S, 0.44 * S, 0.28 * S, 0.04 * S, 2, 2.4), matIron);
    compressor.position.set(L.rBoiler + 0.14 * S, L.boilerCenterY - 0.14 * S, L.cabFrontZ + boilerLen * 0.26);
    chassisPivot.add(compressor);

    const pipeLeftGeo = makeTaperedTube([
        [L.rBoiler + 0.12 * S, L.boilerCenterY - 0.04 * S, L.cabFrontZ + 0.06 * S],
        [L.rBoiler + 0.12 * S, L.boilerCenterY - 0.04 * S, L.smokeboxZ + 0.10 * S],
        [L.rBoiler * 0.72, L.boilerCenterY - 0.08 * S, L.smokeboxZ + 0.18 * S]
    ], 0.034 * S, 16, 8);
    chassisPivot.add(makeMesh('feedwater_pipe_l', pipeLeftGeo, matCopper));
    pipeLeftGeo.dispose();

    const handrailRightGeo = makeTaperedTube([
        [-(L.rBoiler + 0.10 * S), L.boilerCenterY + 0.18 * S, L.cabFrontZ],
        [-(L.rBoiler + 0.10 * S), L.boilerCenterY + 0.18 * S, L.smokeboxZ + 0.24 * S]
    ], 0.022 * S, 10, 8);
    chassisPivot.add(makeMesh('boiler_handrail_r', handrailRightGeo, matBrass));
    handrailRightGeo.dispose();

    const whistleGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.045 * S, 0.30 * S], [0.058 * S, 0.32 * S], [0, 0.36 * S]
    ], 12);
    const whistle = makeMesh('steam_whistle_r', whistleGeo, matBrass);
    whistle.position.set(-0.34 * S, L.cabRoofY + 0.08 * S, L.cabFrontZ - 0.18 * S);
    chassisPivot.add(whistle);
    whistleGeo.dispose();

    // 8. Steam Cylinders, Spoked Railway Wheels & Side Coupling Rods
    const cylGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.25 * S, 0.04 * S],
        [0.25 * S, 0.66 * S], [0.24 * S, 0.70 * S], [0, 0.70 * S]
    ], 16);
    cylGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cyl = markNamedPart(makeMesh(`steam_cylinder_${tag}`, cylGeo, matIron));
        cyl.position.set(sgn * (L.trackHalfW + 0.02 * S), L.rDrive + 0.04 * S, L.pilotAxleZ - 0.36 * S);
        chassisPivot.add(cyl);

        // Coupling rod spanning both driving wheels + piston rod to cylinder
        makeStrutBetween(
            `coupling_rod_${tag}`,
            [sgn * (L.trackHalfW + L.wheelThick * 0.68), L.rDrive - 0.14 * S, L.driveRearZ],
            [sgn * (L.trackHalfW + L.wheelThick * 0.68), L.rDrive - 0.14 * S, L.driveFrontZ],
            0.036 * S, matSteel, { parent: chassisPivot }
        );
        makeStrutBetween(
            `piston_rod_${tag}`,
            [sgn * (L.trackHalfW + L.wheelThick * 0.68), L.rDrive - 0.04 * S, L.driveFrontZ],
            [sgn * (L.trackHalfW + 0.04 * S), L.rDrive + 0.04 * S, L.pilotAxleZ - 0.32 * S],
            0.030 * S, matSteel, { parent: chassisPivot }
        );
    }
    cylGeo.dispose();

    function buildRailWheel(name, parentPivot, radius, spokeCount, side) {
        const sgn = side === 'l' ? 1 : -1;
        const hw = L.wheelThick * 0.5;
        const rimGeo = makeLatheProfile([
            [0, -hw], [radius * 1.07, -hw], [radius * 1.07, -hw + 0.028 * S],
            [radius, -hw + 0.032 * S], [radius, hw], [radius * 0.80, hw],
            [radius * 0.80, -hw * 0.6], [0, -hw * 0.6]
        ], 20);
        rimGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        parentPivot.add(makeMesh(`${name}_rim`, rimGeo, matWheelRim));
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -hw * 0.9], [radius * 0.28, -hw * 0.9], [radius * 0.26, hw * 1.12], [0, hw * 1.12]
        ], 14);
        hubGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        parentPivot.add(makeMesh(`${name}_hub`, hubGeo, matWheelSpoke));
        hubGeo.dispose();

        const spokeGroup = makeGroup(`${name}_spokes`);
        const spokeGeo = makeRoundedBox(L.wheelThick * 0.52, radius * 0.72, 0.036 * S, 0.008 * S, 1, 2.4);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sp = makeMesh(`${name}_sp_${i}`, spokeGeo, matWheelSpoke);
            sp.position.set(0, Math.cos(ang) * radius * 0.44, Math.sin(ang) * radius * 0.44);
            sp.rotation.x = ang;
            spokeGroup.add(sp);
        }
        spokeGeo.dispose();
        parentPivot.add(spokeGroup);
    }

    const axleSpecs = [
        ['f', L.pilotAxleZ, L.rPilot, 6],
        ['m', L.driveFrontZ, L.rDrive, 10],
        ['r', L.driveRearZ, L.rDrive, 10]
    ];
    for (const [axleTag, zPos, rW, spokes] of axleSpecs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, rW, zPos], [L.trackHalfW, rW, zPos], 0.055 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rW, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildRailWheel(`wheel_${axleTag}${side}`, wPivot, rW, spokes, side);
        }
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, [0.56 * S, L.cabFloorY + 0.50 * S, L.rearZ + 0.54 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx', chassisPivot, [0, L.boilerCenterY + L.rBoiler * 0.86 + L.stackH + 0.04 * S, L.smokeboxZ + smokeboxLen * 0.45], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, { name: 'col_locomotive_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rDrive.toFixed(4)),
            wheelbase: Number((L.pilotAxleZ - L.driveRearZ).toFixed(4))
        }
    });
}
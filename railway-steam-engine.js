// Asset: railway_steam_engine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Steam Locomotive
// Articulated flanged driving/pilot wheels, hinged smokebox & cab doors, brass bell, and detailed firebox cab.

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
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'steam_exhaust'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'steam_engine', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'emerald_express', 'midnight_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerLength: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        drivingAxles: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage 4-6-0 Express',
            values: { colorway: 'heritage_crimson', accentColor: '', boilerLength: 5.0, drivingAxles: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-4-0 Branchline',
            values: { colorway: 'emerald_express', accentColor: '', boilerLength: 4.4, drivingAxles: 2, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Heavy Freight Open',
            values: { colorway: 'heritage_crimson', accentColor: '', boilerLength: 5.6, drivingAxles: 3, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Mail Express',
            values: { colorway: 'midnight_iron', accentColor: '#FF9E2C', boilerLength: 5.0, drivingAxles: 3, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Emerald Inspection Open',
            values: { colorway: 'emerald_express', accentColor: '#00E5FF', boilerLength: 4.7, drivingAxles: 2, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coal_tender_car', 'vintage_passenger_coach', 'railway_signal_gantry', 'victorian_train_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'emerald_express', 'midnight_iron'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerLength = clamp(options.boilerLength, 4.4, 5.6, 5.0);
    const drivingAxles = clampInt(options.drivingAxles, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerLength, drivingAxles, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: {
            body: '#9E2A2B', trim: '#252930', iron: '#353B44', brass: '#D4A24C',
            wheel: '#8A2326', roof: '#2E333B', wood: '#7C5332', lamp: '#FFBE55'
        },
        emerald_express: {
            body: '#215E42', trim: '#1F242A', iron: '#323840', brass: '#D9AE59',
            wheel: '#1B4B35', roof: '#2A3038', wood: '#8A5E3B', lamp: '#FFE08A'
        },
        midnight_iron: {
            body: '#2D3442', trim: '#181C23', iron: '#282E37', brass: '#C99846',
            wheel: '#3A414E', roof: '#1E232B', wood: '#6A472B', lamp: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const frameLen = boilerLength * S;
    const cabLen = 1.56 * S;
    const frameRearZ = -frameLen * 0.5;
    const frameFrontZ = frameLen * 0.5;
    const cabRearZ = frameRearZ + 0.14 * S;
    const cabFrontZ = cabRearZ + cabLen;
    const smokeboxFrontZ = frameFrontZ - 0.18 * S;
    const smokeboxLen = 0.92 * S;
    const smokeboxRearZ = smokeboxFrontZ - smokeboxLen;
    const barrelLen = smokeboxRearZ - cabFrontZ;
    const rDrive = 0.54 * S;
    const rPilot = 0.31 * S;
    const rFlangeAdd = 0.045 * S;
    const driveWheelW = 0.14 * S;
    const pilotWheelW = 0.11 * S;
    const driveSpanStart = cabFrontZ - 0.18 * S;
    const driveSpanEnd = smokeboxRearZ - 0.34 * S;
    const rearDriveZ = driveSpanStart;

    const L = strictLayout({
        S,
        frameLen,
        frameW: 1.98 * S,
        trackHalfW: 0.72 * S,
        frameY: 0.84 * S,
        frameH: 0.28 * S,
        boardY: 1.18 * S,
        boardW: 2.16 * S,
        rDrive,
        rPilot,
        rFlangeAdd,
        driveWheelW,
        pilotWheelW,
        drivingAxles,
        frameRearZ,
        frameFrontZ,
        cabLen,
        cabW: 2.14 * S,
        cabRearZ,
        cabFrontZ,
        cabCenterZ: (cabRearZ + cabFrontZ) * 0.5,
        cabFloorY: 1.02 * S,
        cabBeltY: 1.88 * S,
        cabEaveY: 2.74 * S,
        cabRoofY: 2.98 * S,
        rBoiler: 0.60 * S,
        boilerY: 1.82 * S,
        smokeboxFrontZ,
        smokeboxRearZ,
        smokeboxLen,
        barrelLen,
        stackZ: smokeboxFrontZ - smokeboxLen * 0.46,
        stackTopY: 3.16 * S,
        pilotAxleZ: frameFrontZ - 0.48 * S,
        driveSpanStart,
        driveSpanEnd,
        rearDriveZ,
        cylZ: frameFrontZ - 0.54 * S,
        cylY: rDrive + 0.04 * S,
        rCyl: 0.23 * S,
        rLamp: 0.16 * S,
        rBell: 0.12 * S
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.22
    });
    const matIron = makeMat('mat_loco_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.82, metalness: 0.22, hdrMetalness: 0.45, microKind: 'metal'
    });
    const matSmokebox = makeMat('mat_loco_smokebox', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.12, microKind: 'metal'
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWheelSpoke = makeMat('mat_loco_wheel_spoke', 'primary_surface', {
        color: pal.wheel, roughness: 0.38, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_loco_wheel_tire', 'metal_hardware', {
        color: '#AEB8C2', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRoof = makeMat('mat_loco_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.78, metalness: 0.10, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_loco_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlamp = makeMat('mat_loco_headlamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.8 : 0.35,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });
    const matFirebox = makeMat('mat_loco_firebox', 'emissive_core', {
        color: '#FF6A1A', roughness: 0.20, metalness: 0.04,
        emissive: '#FF5500', emissiveIntensity: nightMode ? 1.6 : 0.65,
        dayEmissive: '#FF5500', dayEmissiveIntensity: 0.65,
        nightEmissive: '#FF6A1A', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matMarkerRed = makeMat('mat_loco_marker_red', 'emissive_core', {
        color: '#E63946', roughness: 0.16, metalness: 0.06,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.2,
        nightEmissive: '#E63946', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const liveryMat = makeCanvasDecal('mat_loco_livery_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#E8C476';
        ctx.font = 'bold 96px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 1885', w * 0.5, h * 0.44, w - 90);
        ctx.fillStyle = '#F5E7C8';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('IMPERIAL STEAM', w * 0.5, h * 0.76, w - 100);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.28, transparent: false });

    const gaugeMat = makeCanvasDecal('mat_loco_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A2E1E';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#252930';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.70), cy + Math.sin(a) * (r * 0.70));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.fillStyle = '#252930';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.48, r * 0.9);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.iron);
        if (matByName.mat_loco_smokebox) matByName.mat_loco_smokebox.color.set(p.trim);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_wheel_spoke) matByName.mat_loco_wheel_spoke.color.set(p.wheel);
        if (matByName.mat_loco_roof) matByName.mat_loco_roof.color.set(p.roof);
        if (matByName.mat_loco_headlamp) {
            matByName.mat_loco_headlamp.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlamp, lx, 0.35);
            setNightEmissive(matByName.mat_loco_headlamp, lx, 1.8);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Underframe, Buffer Beams & Side Running Boards
    const spineFrame = makeMesh(
        'loco_main_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, L.frameH, L.frameLen, 0.025 * S, 2, 2.5)),
        matIron
    );
    spineFrame.position.set(0, L.frameY, 0);
    chassisPivot.add(markNamedPart(spineFrame));

    const frontBeam = makeMesh(
        'front_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, 0.34 * S, 0.22 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    frontBeam.position.set(0, L.frameY - 0.06 * S, L.frameFrontZ + 0.06 * S);
    const rearBeam = makeMesh(
        'rear_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, 0.36 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    rearBeam.position.set(0, L.frameY - 0.05 * S, L.frameRearZ - 0.06 * S);
    chassisPivot.add(frontBeam, rearBeam);

    const runningBoardLen = L.smokeboxFrontZ - L.cabFrontZ + 0.26 * S;
    const runningBoardCenterZ = (L.smokeboxFrontZ + L.cabFrontZ) * 0.5 + 0.05 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = makeMesh(
            `running_board_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, runningBoardLen, 0.014 * S, 2, 2.5)),
            matIron
        );
        board.position.set(sgn * (L.boardW * 0.5 - 0.18 * S), L.boardY, runningBoardCenterZ);
        const valance = makeMesh(
            `running_board_trim_${tag}`,
            makeRoundedBox(0.03 * S, 0.045 * S, runningBoardLen - 0.04 * S, 0.008 * S, 1, 2.5),
            matBrass
        );
        valance.position.set(sgn * (L.boardW * 0.5 + 0.008 * S), L.boardY, runningBoardCenterZ);
        chassisPivot.add(board, valance);
    }

    // 2. Cowcatcher (Front Iron Pilot) & Front/Rear Couplers + Buffers
    const cowDeck = makeMesh(
        'cowcatcher_top_frame',
        bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.86 * S, 0], [0.86 * S, 0], [0.14 * S, 0.88 * S], [-0.14 * S, 0.88 * S]],
            0.09 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.02 * S }
        )),
        matIron
    );
    cowDeck.position.set(0, L.frameY - 0.22 * S, L.frameFrontZ + 0.10 * S);
    const cowShoe = makeMesh(
        'cowcatcher_bottom_shoe',
        bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.90 * S, 0], [0.90 * S, 0], [0.18 * S, 0.96 * S], [-0.18 * S, 0.96 * S]],
            0.075 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.02 * S }
        )),
        matIron
    );
    cowShoe.position.set(0, 0.16 * S, L.frameFrontZ + 0.12 * S);
    chassisPivot.add(markNamedPart(cowDeck), cowShoe);

    const slatCount = 9;
    for (let i = 0; i < slatCount; i++) {
        const u = (i / (slatCount - 1)) * 2 - 1;
        const topX = u * 0.78 * S;
        const topZ = L.frameFrontZ + 0.16 * S + (1 - Math.abs(u)) * 0.66 * S;
        const botX = u * 0.84 * S;
        const botZ = L.frameFrontZ + 0.20 * S + (1 - Math.abs(u)) * 0.82 * S;
        makeStrutBetween(
            `cowcatcher_bar_${i}`,
            [topX, L.frameY - 0.22 * S, topZ],
            [botX, 0.17 * S, botZ],
            0.022 * S,
            matIron,
            { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    const frontCoupler = makeMesh('front_coupler_head', makeRoundedBox(0.18 * S, 0.16 * S, 0.34 * S, 0.022 * S, 2, 2.4), matIron);
    frontCoupler.position.set(0, L.frameY - 0.06 * S, L.frameFrontZ + 0.30 * S);
    const rearCoupler = makeMesh('rear_coupler_head', makeRoundedBox(0.20 * S, 0.18 * S, 0.36 * S, 0.022 * S, 2, 2.4), matIron);
    rearCoupler.position.set(0, L.frameY - 0.06 * S, L.frameRearZ - 0.30 * S);
    chassisPivot.add(frontCoupler, rearCoupler);

    const bufferGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.065 * S, 0.08 * S],
        [0.065 * S, 0.22 * S], [0.14 * S, 0.24 * S], [0.14 * S, 0.28 * S], [0, 0.29 * S]
    ], lodSeg(12));
    bufferGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rBuf = makeMesh(`rear_buffer_${tag}`, bufferGeo, matIron);
        rBuf.position.set(sgn * 0.68 * S, L.frameY - 0.05 * S, L.frameRearZ - 0.15 * S);
        chassisPivot.add(rBuf);
    }
    bufferGeo.dispose();

    // 3. Boiler Barrel, Smokebox, Saddle & Brass Boiler Bands
    const saddle = makeMesh(
        'smokebox_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.72 * S, L.smokeboxLen * 0.86, 0.03 * S, 2, 2.4)),
        matSmokebox
    );
    saddle.position.set(0, L.frameY + 0.42 * S, L.smokeboxRearZ + L.smokeboxLen * 0.5);
    chassisPivot.add(saddle);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 1.03, 0], [L.rBoiler * 1.03, L.barrelLen * 0.14],
        [L.rBoiler, L.barrelLen * 0.22], [L.rBoiler, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(22));
    barrelGeo.rotateX(Math.PI * 0.5);
    const boilerBarrel = makeMesh('boiler_barrel', barrelGeo, matBody);
    boilerBarrel.position.set(0, L.boilerY, L.cabFrontZ - 0.04 * S);
    chassisPivot.add(markNamedPart(boilerBarrel));
    barrelGeo.dispose();

    const smokeboxGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 1.045, 0], [L.rBoiler * 1.045, L.smokeboxLen * 0.92],
        [L.rBoiler * 1.01, L.smokeboxLen], [0, L.smokeboxLen]
    ], lodSeg(22));
    smokeboxGeo.rotateX(Math.PI * 0.5);
    const smokebox = makeMesh('smokebox_drum', smokeboxGeo, matSmokebox);
    smokebox.position.set(0, L.boilerY, L.smokeboxRearZ - 0.02 * S);
    chassisPivot.add(markNamedPart(smokebox));
    smokeboxGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.018 * S, 0.024 * S, 8, lodSeg(22));
    for (let i = 0; i < 4; i++) {
        const bz = L.cabFrontZ + 0.16 * S + (i / 3) * (L.barrelLen - 0.32 * S);
        const band = makeMesh(`boiler_brass_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0, L.boilerY, bz);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    // Articulated Front Smokebox Door + Recessed Cavity
    const smokeCavity = makeMesh(
        'smokebox_inner_flue_plate',
        makeRecessedPanel(L.rBoiler * 1.38, L.rBoiler * 1.38, 0.12 * S, 0.09 * S, 0.08 * S, 0.012 * S),
        matSmokebox
    );
    smokeCavity.position.set(0, L.boilerY, L.smokeboxFrontZ - 0.04 * S);
    chassisPivot.add(smokeCavity);

    const smokeDoorPivot = markNamedPart(mountPivotAtLocal(
        'smokebox_door_pivot', chassisPivot,
        [L.rBoiler * 0.94, L.boilerY, L.smokeboxFrontZ + 0.015 * S],
        { role: 'hatch_hinge', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount }
    ));
    const smokeDoorHost = makeOffsetGroup(smokeDoorPivot, 'smokebox_door_offset', { rot: [0, openAmount * 1.45, 0] });
    const sDoorGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 0.88, 0], [L.rBoiler * 0.88, 0.05 * S],
        [L.rBoiler * 0.72, 0.14 * S], [L.rBoiler * 0.24, 0.19 * S], [0, 0.20 * S]
    ], lodSeg(20));
    sDoorGeo.rotateX(Math.PI * 0.5);
    const sDoorMesh = makeMesh('smokebox_door_plate', sDoorGeo, matSmokebox);
    sDoorMesh.position.set(-L.rBoiler * 0.94, 0, 0);
    const dartBarA = makeMesh('smokebox_dart_handle_a', makeRoundedBox(0.38 * S, 0.042 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
    dartBarA.position.set(-L.rBoiler * 0.94, 0, 0.21 * S);
    dartBarA.rotation.z = 0.42;
    const dartBarB = makeMesh('smokebox_dart_handle_b', makeRoundedBox(0.32 * S, 0.036 * S, 0.042 * S, 0.01 * S, 1, 2.5), matSteel);
    dartBarB.position.set(-L.rBoiler * 0.94, 0, 0.23 * S);
    dartBarB.rotation.z = -0.68;
    const doorBoss = makeMesh('smokebox_door_boss', makeRoundedBox(0.14 * S, 0.14 * S, 0.08 * S, 0.035 * S, 2, 2.5), matBrass);
    doorBoss.position.set(-L.rBoiler * 0.94, 0, 0.18 * S);
    smokeDoorHost.add(sDoorMesh, dartBarA, dartBarB, doorBoss);
    sDoorGeo.dispose();

    // 4. Smokestack, Steam Dome, Sand Dome, Headlamp & Asymmetric Brass Bell + Air Pump
    const stackH = L.stackTopY - (L.boilerY + L.rBoiler * 0.82);
    const stackGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.24 * S, stackH * 0.14], [0.16 * S, stackH * 0.30],
        [0.17 * S, stackH * 0.72], [0.29 * S, stackH * 0.88], [0.27 * S, stackH],
        [0.15 * S, stackH], [0.14 * S, stackH * 0.82], [0, stackH * 0.80]
    ], lodSeg(18));
    const smokestack = makeMesh('smokestack_chimney', stackGeo, matSmokebox);
    smokestack.position.set(0, L.boilerY + L.rBoiler * 0.82, L.stackZ);
    const stackRimGeo = new THREE.TorusGeometry(0.28 * S, 0.028 * S, 8, lodSeg(18));
    stackRimGeo.rotateX(Math.PI * 0.5);
    const stackRim = makeMesh('smokestack_brass_crown', stackRimGeo, matBrass);
    stackRim.position.set(0, L.stackTopY - 0.04 * S, L.stackZ);
    chassisPivot.add(markNamedPart(smokestack), stackRim);
    stackGeo.dispose();
    stackRimGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.08 * S], [0.25 * S, 0.15 * S],
        [0.25 * S, 0.40 * S], [0.21 * S, 0.52 * S], [0.11 * S, 0.58 * S], [0, 0.59 * S]
    ], lodSeg(16));
    const steamDomeZ = L.cabFrontZ + L.barrelLen * 0.32;
    const sandDomeZ = L.cabFrontZ + L.barrelLen * 0.68;
    const steamDome = makeMesh('boiler_steam_dome', domeGeo, matBrass);
    steamDome.position.set(0, L.boilerY + L.rBoiler * 0.86, steamDomeZ);
    const sandDome = makeMesh('boiler_sand_dome', domeGeo, matBody);
    sandDome.position.set(0, L.boilerY + L.rBoiler * 0.86, sandDomeZ);
    sandDome.scale.set(0.92, 0.86, 0.92);
    chassisPivot.add(markNamedPart(steamDome), markNamedPart(sandDome));
    domeGeo.dispose();

    // Twin Brass Safety Valves + Whistle behind Steam Dome
    const valveGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.045 * S, 0.16 * S], [0.060 * S, 0.20 * S], [0.036 * S, 0.25 * S], [0, 0.26 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const valve = makeMesh(`safety_valve_${sgn > 0 ? 'l' : 'r'}`, valveGeo, matBrass);
        valve.position.set(sgn * 0.11 * S, L.boilerY + L.rBoiler * 0.95, steamDomeZ - 0.32 * S);
        chassisPivot.add(valve);
    }
    valveGeo.dispose();

    // Sand pipes curving from sand dome down to driving rail line
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sandPipeGeo = makeTaperedTube([
            [sgn * 0.18 * S, L.boilerY + L.rBoiler * 1.12, sandDomeZ],
            [sgn * 0.58 * S, L.boilerY + 0.14 * S, sandDomeZ - 0.05 * S],
            [sgn * 0.68 * S, L.boardY + 0.04 * S, sandDomeZ - 0.12 * S],
            [sgn * 0.72 * S, L.rDrive + 0.10 * S, sandDomeZ - 0.16 * S]
        ], 0.020 * S, 10, 6);
        chassisPivot.add(makeMesh(`sand_pipe_${tag}`, sandPipeGeo, matSteel));
        sandPipeGeo.dispose();
    }

    // Front Brass Box Headlamp
    const lampY = L.boilerY + L.rBoiler * 0.84;
    const lampZ = L.smokeboxFrontZ - 0.04 * S;
    const lampBracket = makeMesh('headlamp_bracket', makeRoundedBox(0.36 * S, 0.08 * S, 0.34 * S, 0.015 * S, 1, 2.5), matIron);
    lampBracket.position.set(0, lampY - 0.08 * S, lampZ + 0.08 * S);
    const lampHousing = makeMesh(
        'headlamp_housing',
        makeRecessedPanel(0.38 * S, 0.42 * S, 0.34 * S, 0.045 * S, 0.08 * S, 0.014 * S),
        matBrass
    );
    lampHousing.position.set(0, lampY + 0.14 * S, lampZ + 0.08 * S);
    const lampCap = makeMesh('headlamp_chimney_cap', makeRoundedBox(0.18 * S, 0.11 * S, 0.18 * S, 0.025 * S, 2, 2.4), matSmokebox);
    lampCap.position.set(0, lampY + 0.38 * S, lampZ + 0.08 * S);
    const lampLensGeo = makeLatheProfile([[0, 0], [L.rLamp, 0], [L.rLamp * 0.88, 0.05 * S], [0, 0.065 * S]], 14);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampLens = makeMesh('headlamp_glow_lens', lampLensGeo, matHeadlamp, false);
    lampLens.position.set(0, lampY + 0.14 * S, lampZ + 0.22 * S);
    chassisPivot.add(lampBracket, markNamedPart(lampHousing), lampCap, lampLens);
    lampLensGeo.dispose();

    // Hero Asymmetry: Swinging Brass Bell (Top-Front Left-Biased) + Right-Side Air Compressor & Tank + Left Handrail/Whistle
    const bellYokeZ = L.smokeboxRearZ - 0.22 * S;
    const bellBaseY = L.boilerY + L.rBoiler * 0.94;
    const bellStand = makeMesh('bell_yoke_stand', makeRoundedBox(0.28 * S, 0.28 * S, 0.08 * S, 0.016 * S, 2, 2.4), matIron);
    bellStand.position.set(0.14 * S, bellBaseY + 0.12 * S, bellYokeZ);
    chassisPivot.add(bellStand);

    const bellPivot = markNamedPart(mountPivotAtLocal(
        'bell_pivot', chassisPivot,
        [0.14 * S, bellBaseY + 0.24 * S, bellYokeZ],
        { role: 'bell_swing', axes: ['z'], limitsDeg: { z: [-32, 32] } }
    ));
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell * 1.15, 0], [L.rBell * 0.85, 0.08 * S],
        [L.rBell * 0.65, 0.17 * S], [L.rBell * 0.35, 0.21 * S], [0, 0.22 * S]
    ], 14);
    const bellMesh = makeMesh('loco_brass_bell', bellGeo, matBrass);
    bellMesh.position.set(0, -0.20 * S, 0);
    bellPivot.add(bellMesh);
    bellGeo.dispose();

    // Right-side (-X) Westinghouse Air Compressor & Horizontal Reservoir Tank
    const pumpGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.14 * S, 0.18 * S], [0.11 * S, 0.22 * S],
        [0.14 * S, 0.44 * S], [0.10 * S, 0.50 * S], [0, 0.51 * S]
    ], 12);
    const airPump = makeMesh('westinghouse_air_pump', pumpGeo, matIron);
    airPump.position.set(-(L.rBoiler + 0.16 * S), L.boardY + 0.04 * S, L.cabFrontZ + 0.68 * S);
    const tankGeo = makeLatheProfile([[0, 0], [0.13 * S, 0.04 * S], [0.13 * S, 0.96 * S], [0, 1.00 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('air_brake_reservoir_tank', tankGeo, matIron);
    airTank.position.set(-(L.boardW * 0.5 - 0.18 * S), L.boardY - 0.16 * S, L.cabFrontZ + 0.46 * S);
    chassisPivot.add(airPump, airTank);
    pumpGeo.dispose();
    tankGeo.dispose();

    // Boiler Handrails (both sides) + Left-side Steam Whistle Pipe
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `boiler_handrail_${tag}`,
            [sgn * (L.rBoiler + 0.09 * S), L.boilerY + 0.26 * S, L.cabFrontZ],
            [sgn * (L.rBoiler + 0.09 * S), L.boilerY + 0.26 * S, L.smokeboxFrontZ - 0.10 * S],
            0.018 * S, matBrass, { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    // 5. Engineer's Cab (Recessed Interior, Arched Roof, Openable Side Doors, Firebox & Back-3/4 Details)
    const cabFloor = makeMesh(
        'cab_wood_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, 0.12 * S, L.cabLen, 0.018 * S, 2, 2.5)),
        matWood
    );
    cabFloor.position.set(0, L.cabFloorY, L.cabCenterZ);
    chassisPivot.add(cabFloor);

    // Front Cab Bulkhead (meets boiler) & Rear Cab Bulkhead with Twin Portholes
    const cabFrontWall = makeMesh(
        'cab_front_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabEaveY - L.cabFloorY, 0.12 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    cabFrontWall.position.set(0, (L.cabFloorY + L.cabEaveY) * 0.5, L.cabFrontZ);
    const cabRearLower = makeMesh(
        'cab_rear_lower_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabBeltY - L.cabFloorY, 0.12 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    cabRearLower.position.set(0, (L.cabFloorY + L.cabBeltY) * 0.5, L.cabRearZ);
    const cabRearUpper = makeMesh(
        'cab_rear_upper_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.30 * S, 0.12 * S, 0.02 * S, 2, 2.5)),
        matBody
    );
    cabRearUpper.position.set(0, L.cabEaveY - 0.15 * S, L.cabRearZ);
    const cabRearCenterPillar = makeMesh(
        'cab_rear_center_pillar',
        makeRoundedBox(0.56 * S, L.cabEaveY - L.cabBeltY - 0.24 * S, 0.11 * S, 0.016 * S, 1, 2.5),
        matBody
    );
    cabRearCenterPillar.position.set(0, (L.cabBeltY + L.cabEaveY - 0.24 * S) * 0.5, L.cabRearZ);
    chassisPivot.add(markNamedPart(cabFrontWall), cabRearLower, cabRearUpper, cabRearCenterPillar);

    // Rear Cab Window Panes + Brass Marker Lamps + Rear Entry Steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rCornerPost = makeMesh(
            `cab_rear_corner_post_${tag}`,
            makeRoundedBox(0.24 * S, L.cabEaveY - L.cabBeltY, 0.12 * S, 0.016 * S, 1, 2.5),
            matBody
        );
        rCornerPost.position.set(sgn * (L.cabW * 0.5 - 0.12 * S), (L.cabBeltY + L.cabEaveY) * 0.5, L.cabRearZ);
        const rGlass = makeMesh(
            `cab_rear_window_glass_${tag}`,
            makeRoundedBox(0.56 * S, 0.56 * S, 0.024 * S, 0.008 * S, 1, 2.5),
            matGlass, false
        );
        rGlass.position.set(sgn * 0.54 * S, L.cabBeltY + 0.30 * S, L.cabRearZ);
        const mHousing = makeMesh(`rear_marker_lamp_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.024 * S, 2, 2.5), matBrass);
        mHousing.position.set(sgn * (L.cabW * 0.5 - 0.18 * S), L.cabBeltY - 0.18 * S, L.cabRearZ - 0.10 * S);
        const mLens = makeMesh(`rear_marker_lens_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.03 * S, 0.018 * S, 1, 2.5), matMarkerRed, false);
        mLens.position.set(sgn * (L.cabW * 0.5 - 0.18 * S), L.cabBeltY - 0.18 * S, L.cabRearZ - 0.17 * S);
        const step = makeMesh(`cab_rear_step_${tag}`, makeRoundedBox(0.32 * S, 0.05 * S, 0.24 * S, 0.01 * S, 1, 2.5), matIron);
        step.position.set(sgn * (L.cabW * 0.5 - 0.12 * S), 0.52 * S, L.cabRearZ + 0.08 * S);
        makeStrutBetween(
            `cab_grab_iron_${tag}`,
            [sgn * (L.cabW * 0.5 + 0.04 * S), L.cabFloorY + 0.05 * S, L.cabRearZ - 0.04 * S],
            [sgn * (L.cabW * 0.5 + 0.04 * S), L.cabBeltY + 0.42 * S, L.cabRearZ - 0.04 * S],
            0.018 * S, matBrass, { embed: 0.02 * S, parent: chassisPivot }
        );
        chassisPivot.add(rCornerPost, rGlass, mHousing, mLens, step);
    }

    // Cab Side Walls (Front Window Section) + Articulated Rear Cab Side Doors (Recessed Aperture)
    const cabSideWinLen = 0.88 * S;
    const cabSideWinZ = L.cabFrontZ - cabSideWinLen * 0.5;
    const cabDoorLen = L.cabLen - cabSideWinLen - 0.10 * S;
    const cabDoorH = L.cabEaveY - L.cabFloorY - 0.12 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideX = sgn * (L.cabW * 0.5 - 0.055 * S);
        const lowerPanel = makeMesh(
            `cab_side_lower_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.cabBeltY - L.cabFloorY, cabSideWinLen, 0.018 * S, 2, 2.5)),
            matBody
        );
        lowerPanel.position.set(sideX, (L.cabFloorY + L.cabBeltY) * 0.5, cabSideWinZ);
        const upperHeader = makeMesh(
            `cab_side_header_${side}`,
            makeRoundedBox(0.11 * S, 0.18 * S, L.cabLen, 0.014 * S, 1, 2.5),
            matBody
        );
        upperHeader.position.set(sideX, L.cabEaveY - 0.09 * S, L.cabCenterZ);
        const midPost = makeMesh(
            `cab_side_mid_post_${side}`,
            makeRoundedBox(0.11 * S, L.cabEaveY - L.cabBeltY, 0.12 * S, 0.014 * S, 1, 2.5),
            matBody
        );
        midPost.position.set(sideX, (L.cabBeltY + L.cabEaveY) * 0.5, L.cabFrontZ - cabSideWinLen);
        const sideGlass = makeMesh(
            `cab_side_window_glass_${side}`,
            makeRoundedBox(0.024 * S, L.cabEaveY - L.cabBeltY - 0.20 * S, cabSideWinLen - 0.16 * S, 0.008 * S, 1, 2.5),
            matGlass, false
        );
        sideGlass.position.set(sideX, (L.cabBeltY + L.cabEaveY - 0.14 * S) * 0.5, cabSideWinZ);
        chassisPivot.add(lowerPanel, upperHeader, midPost, sideGlass);

        mountSurfaceDecal(`livery_plate_${side}`, lowerPanel, liveryMat, [0.74 * S, 0.37 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });

        // Articulated Cab Door hinged on rear corner pillar
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`, chassisPivot,
            [sideX, L.cabFloorY + 0.06 * S, L.cabRearZ + 0.08 * S],
            { role: 'door_hinge', axes: ['y'], limitsDeg: { y: side === 'l' ? [0, 95] : [-95, 0] }, defaultOpenRatio: openAmount }
        ));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * openAmount * 1.15, 0] });
        const dLower = makeMesh(
            `cab_door_panel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.cabBeltY - L.cabFloorY - 0.06 * S, cabDoorLen, 0.014 * S, 2, 2.5)),
            matBody
        );
        dLower.position.set(0, (L.cabBeltY - L.cabFloorY - 0.06 * S) * 0.5, cabDoorLen * 0.5);
        const dFrameTop = makeMesh(
            `cab_door_window_frame_${side}`,
            makeRoundedBox(0.075 * S, 0.10 * S, cabDoorLen, 0.012 * S, 1, 2.5),
            matTrimOrIron(matIron)
        );
        dFrameTop.position.set(0, cabDoorH - 0.12 * S, cabDoorLen * 0.5);
        const dHandle = makeMesh(`cab_door_handle_${side}`, makeRoundedBox(0.04 * S, 0.03 * S, 0.14 * S, 0.008 * S, 1, 2.5), matBrass);
        dHandle.position.set(sgn * 0.055 * S, (L.cabBeltY - L.cabFloorY) * 0.72, cabDoorLen - 0.10 * S);
        doorHost.add(dLower, dFrameTop, dHandle);
    }

    function matTrimOrIron(m) { return m; }

    // Arched Overhanging Cab Roof + Clerestory Roof Ventilator
    const roofProfile = [
        [-L.cabW * 0.57, 0],
        [-L.cabW * 0.55, 0.07 * S],
        [-L.cabW * 0.30, 0.21 * S],
        [0, 0.25 * S],
        [L.cabW * 0.30, 0.21 * S],
        [L.cabW * 0.55, 0.07 * S],
        [L.cabW * 0.57, 0]
    ];
    const cabRoofGeo = makeBeveledExtrude(roofProfile, L.cabLen + 0.42 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const cabRoof = makeMesh('cab_arched_roof', bakeConvexEdgeHighlight(cabRoofGeo), matRoof);
    cabRoof.position.set(0, L.cabEaveY - 0.02 * S, L.cabCenterZ - 0.06 * S);
    const roofVent = makeMesh(
        'cab_roof_ventilator',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.14 * S, 0.68 * S, 0.022 * S, 2, 2.4)),
        matRoof
    );
    roofVent.position.set(0, L.cabRoofY + 0.03 * S, L.cabCenterZ);
    chassisPivot.add(markNamedPart(cabRoof), roofVent);
    cabRoofGeo.dispose();

    // Cab Interior: Firebox Backhead, Glowing Furnace Grate, Brass Gauge Dial, Regulator Lever & Engineer Benches
    const fireboxBackhead = makeMesh(
        'cab_firebox_backhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 1.06 * S, 0.42 * S, 0.04 * S, 2, 2.4)),
        matSmokebox
    );
    fireboxBackhead.position.set(0, L.cabFloorY + 0.54 * S, L.cabFrontZ - 0.20 * S);
    const fireboxGrate = makeMesh(
        'cab_firebox_glow_grate',
        makeRoundedBox(0.40 * S, 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matFirebox, false
    );
    fireboxGrate.position.set(0, L.cabFloorY + 0.34 * S, L.cabFrontZ - 0.41 * S);
    const regulatorLever = makeMesh('cab_regulator_lever', makeRoundedBox(0.045 * S, 0.36 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
    regulatorLever.position.set(0.24 * S, L.cabFloorY + 0.88 * S, L.cabFrontZ - 0.45 * S);
    regulatorLever.rotation.z = -0.32;
    const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 14);
    gaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('cab_pressure_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(-0.22 * S, L.cabFloorY + 0.86 * S, L.cabFrontZ - 0.41 * S);
    chassisPivot.add(fireboxBackhead, fireboxGrate, regulatorLever, gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('cab_pressure_gauge_dial', gaugeBezel, gaugeMat, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    for (const sgn of [-1, 1]) {
        const seat = makeMesh(`cab_engineer_seat_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.38 * S, 0.34 * S, 0.46 * S, 0.025 * S, 2, 2.4), matWood);
        seat.position.set(sgn * 0.72 * S, L.cabFloorY + 0.20 * S, L.cabCenterZ + 0.06 * S);
        chassisPivot.add(seat);
    }

    // 6. Twin External Steam Cylinders, Valve Chests & Piston Rods
    const cylGeo = makeLatheProfile([
        [0, 0], [L.rCyl, 0], [L.rCyl, 0.72 * S], [L.rCyl * 0.86, 0.76 * S], [0, 0.76 * S]
    ], lodSeg(16));
    cylGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cylX = sgn * (L.trackHalfW + 0.24 * S);
        const cyl = makeMesh(`steam_cylinder_${tag}`, cylGeo, matSmokebox);
        cyl.position.set(cylX, L.cylY, L.cylZ - 0.38 * S);
        const capFront = makeMesh(`steam_cylinder_cap_${tag}`, makeRoundedBox(L.rCyl * 1.32, L.rCyl * 1.32, 0.06 * S, 0.03 * S, 2, 2.5), matBrass);
        capFront.position.set(cylX, L.cylY, L.cylZ + 0.38 * S);
        const valveChest = makeMesh(`steam_valve_chest_${tag}`, makeRoundedBox(0.28 * S, 0.22 * S, 0.56 * S, 0.024 * S, 2, 2.5), matIron);
        valveChest.position.set(cylX - sgn * 0.04 * S, L.cylY + L.rCyl + 0.08 * S, L.cylZ);
        chassisPivot.add(cyl, capFront, valveChest);
    }
    cylGeo.dispose();

    // 7. Flanged Spoked Locomotive Wheels (Pilot Axle + 2 or 3 Driving Axles) & Side Coupling Rods
    function buildFlangedLocoWheel(name, parent, rWheel, wTire, spokeCount, sideSgn) {
        const grp = makeGroup(`${name}_grp`);
        const rFlange = rWheel + L.rFlangeAdd;
        const tireGeo = makeLatheProfile([
            [rWheel * 0.80, -wTire * 0.5],
            [rWheel, -wTire * 0.5],
            [rWheel, wTire * 0.30],
            [rFlange, wTire * 0.34],
            [rFlange, wTire * 0.50],
            [rWheel * 0.80, wTire * 0.50],
            [rWheel * 0.80, -wTire * 0.5]
        ], lodSeg(20));
        tireGeo.rotateZ(sideSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        grp.add(makeMesh(`${name}_tire`, tireGeo, matWheelTire));
        tireGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -wTire * 0.55], [rWheel * 0.26, -wTire * 0.55],
            [rWheel * 0.26, wTire * 0.55], [0, wTire * 0.55]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${name}_hub`, hubGeo, matWheelSpoke));
        hubGeo.dispose();

        const spokeGeo = makeRoundedBox(wTire * 0.52, rWheel * 0.68, 0.042 * S, 0.008 * S, 1, 2.5);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${name}_spoke_${i}`, spokeGeo, matWheelSpoke);
            spoke.rotation.x = ang;
            spoke.position.set(0, Math.cos(ang) * rWheel * 0.48, Math.sin(ang) * rWheel * 0.48);
            grp.add(spoke);
        }
        spokeGeo.dispose();

        const counterWeight = makeMesh(
            `${name}_counterweight`,
            makeRoundedBox(wTire * 0.66, rWheel * 0.22, rWheel * 0.56, 0.016 * S, 1, 2.5),
            matWheelSpoke
        );
        counterWeight.position.set(0, -rWheel * 0.64, 0);
        grp.add(counterWeight);

        parent.add(grp);
        return grp;
    }

    // Leading Pilot Axle
    makeStrutBetween('axle_shaft_pilot', [-L.trackHalfW, L.rPilot, L.pilotAxleZ], [L.trackHalfW, L.rPilot, L.pilotAxleZ], 0.055 * S, matIron, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPivot = markNamedPart(mountPivotAtLocal(
            `wheel_p1${side}_pivot`, chassisPivot,
            [sgn * L.trackHalfW, L.rPilot, L.pilotAxleZ],
            { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        buildFlangedLocoWheel(`wheel_p1${side}`, pPivot, L.rPilot, L.pilotWheelW, 6, sgn);
    }

    // Driving Axles (2 or 3 based on drivingAxles knob) + Curved Wheel Splashers + Coupling Rods
    const driveZList = [];
    for (let i = 0; i < L.drivingAxles; i++) {
        const u = L.drivingAxles === 1 ? 0.5 : i / (L.drivingAxles - 1);
        driveZList.push(L.driveSpanStart + u * (L.driveSpanEnd - L.driveSpanStart));
    }

    const splasherGeo = new THREE.TorusGeometry(L.rDrive + 0.095 * S, 0.048 * S, 6, 14, Math.PI);
    splasherGeo.rotateY(Math.PI * 0.5);

    driveZList.forEach((zPos, idx) => {
        const axleNum = idx + 1;
        makeStrutBetween(
            `axle_shaft_drive_${axleNum}`,
            [-L.trackHalfW, L.rDrive, zPos],
            [L.trackHalfW, L.rDrive, zPos],
            0.072 * S, matIron, { parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const dPivot = markNamedPart(mountPivotAtLocal(
                `wheel_d${axleNum}${side}_pivot`, chassisPivot,
                [sgn * L.trackHalfW, L.rDrive, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));
            buildFlangedLocoWheel(`wheel_d${axleNum}${side}`, dPivot, L.rDrive, L.driveWheelW, 10, sgn);

            const splasher = makeMesh(`wheel_splasher_d${axleNum}_${side}`, splasherGeo, matBody);
            splasher.position.set(sgn * (L.trackHalfW + 0.04 * S), L.rDrive, zPos);
            chassisPivot.add(splasher);
        }
    });
    splasherGeo.dispose();

    // Side Coupling Rods & Main Connecting Rod from Cylinders
    const firstDriveZ = driveZList[0];
    const lastDriveZ = driveZList[driveZList.length - 1];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rodX = sgn * (L.trackHalfW + L.driveWheelW * 0.62);
        makeStrutBetween(
            `side_coupling_rod_${side}`,
            [rodX, L.rDrive - 0.14 * S, firstDriveZ],
            [rodX, L.rDrive - 0.14 * S, lastDriveZ],
            0.036 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `piston_connecting_rod_${side}`,
            [sgn * (L.trackHalfW + 0.24 * S), L.cylY, L.cylZ - 0.34 * S],
            [rodX + sgn * 0.035 * S, L.rDrive - 0.14 * S, lastDriveZ],
            0.032 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot }
        );
    }

    // 8. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.46 * S, L.cabFloorY + 0.38 * S, L.cabCenterZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('exhaust_fx', chassisPivot, [0, L.stackTopY + 0.04 * S, L.stackZ], [0, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, {
        name: 'col_loco_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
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
            wheelRadius: Number(L.rDrive.toFixed(4)),
            wheelbase: Number(Math.abs(L.pilotAxleZ - L.rearDriveZ).toFixed(4))
        }
    });
}
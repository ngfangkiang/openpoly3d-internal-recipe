// Asset: card_conveyor_belt | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Automated stylized card sorting conveyor belt with concentric Z-axis rollers, drive gear, motor housing, control console, cards & optional optical scanner arch.
// Rig: rotary_mechanism (gear_pivot, rotor_pivot, ring_outer_pivot) | Sockets: port_a, port_b | SubArchetype: 16C_precision_machinery

export const meta = {
    id: 'card_conveyor_belt',
    name: 'Card Conveyor Belt',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'conveyor_transport'],
    sceneTags: ['conveyor', 'belt', 'card', 'factory', 'machinery', 'sorting', 'industrial', 'roller'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_teal', options: ['factory_teal', 'hazard_amber', 'arcade_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        cardCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasScannerArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Teal Factory Card Sorter',
            values: { colorway: 'factory_teal', accentColor: '', beltLength: 2.1, cardCount: 4, hasScannerArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Belt',
            values: { colorway: 'hazard_amber', accentColor: '', beltLength: 1.7, cardCount: 2, hasScannerArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Card Line',
            values: { colorway: 'arcade_crimson', accentColor: '', beltLength: 2.5, cardCount: 6, hasScannerArch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Scanner Line',
            values: { colorway: 'factory_teal', accentColor: '#00E5FF', beltLength: 2.1, cardCount: 5, hasScannerArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Hazard Transfer Belt',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', beltLength: 2.3, cardCount: 3, hasScannerArch: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['card_printing_press', 'card_stacker_hopper', 'automated_sorting_arm', 'factory_control_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_teal', 'hazard_amber', 'arcade_crimson'], 'factory_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 1.7, 2.5, 2.1);
    const cardCount = clampInt(options.cardCount, 2, 6, 4);
    const hasScannerArch = options.hasScannerArch !== undefined ? Boolean(options.hasScannerArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, cardCount, hasScannerArch, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_teal: { frame: '#2E6F78', iron: '#343B44', brass: '#D4A24C', roller: '#C2CEDB', glow: '#00E5FF', cardAccent: '#C93B4B' },
        hazard_amber: { frame: '#D48C2A', iron: '#2F353E', brass: '#B8C4D0', roller: '#DCE4EC', glow: '#FF9E2C', cardAccent: '#2F6FD6' },
        arcade_crimson: { frame: '#B83848', iron: '#2C313A', brass: '#E0B254', roller: '#C8D2DC', glow: '#FF3B6B', cardAccent: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRoller = 0.105 * S;
    const beltLenS = beltLength * S;
    const beltW = 0.64 * S;
    const beltY = 0.78 * S;
    const beltThick = 0.022 * S;
    const beltTopY = beltY + rRoller + beltThick;
    const halfSpan = beltLenS * 0.5 - rRoller - 0.03 * S;
    const railH = 0.19 * S;
    const railThick = 0.058 * S;
    const railZ = beltW * 0.5 + railThick * 0.5 + 0.012 * S;
    const legX = halfSpan * 0.72;
    const padH = 0.055 * S;

    const L = strictLayout({
        S,
        beltLenS,
        beltW,
        beltY,
        beltThick,
        beltTopY,
        rRoller,
        rGear: 0.145 * S,
        rMotor: 0.115 * S,
        halfSpan,
        railH,
        railThick,
        railZ,
        legX,
        padH,
        legH: beltY - railH * 0.35 - padH,
        cardW: 0.19 * S,
        cardH: 0.014 * S,
        cardD: 0.27 * S,
        archH: 0.52 * S
    });

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.66, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_conv_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.58, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', {
        color: pal.roller, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_conv_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBelt = makeMat('mat_conv_belt', 'secondary_trim', {
        color: '#252A32', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFoot = makeMat('mat_conv_foot', 'stone_mineral', {
        color: '#20242B', roughness: 0.90, metalness: 0.02
    });
    const matCard = makeMat('mat_conv_card', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.50, metalness: 0.02
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_conv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_iron) matByName.mat_conv_iron.color.set(p.iron);
        if (matByName.mat_conv_brass) matByName.mat_conv_brass.color.set(p.brass);
        if (matByName.mat_conv_roller) matByName.mat_conv_roller.color.set(p.roller);
        if (matByName.mat_conv_glow) {
            matByName.mat_conv_glow.color.set(g);
            setDayEmissive(matByName.mat_conv_glow, g, 0.30);
            setNightEmissive(matByName.mat_conv_glow, g, 1.55);
        }
    });

    // 1. Floor Base Skids & Support A-Frames
    const skidGeo = makeRoundedBox(0.24 * S, L.padH, L.beltW + 0.24 * S, 0.014 * S, 2, 2.5);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.legH + 0.04 * S, 0.088 * S, 0.014 * S, 2, 2.55));
    const collarGeo = makeRoundedBox(0.118 * S, 0.045 * S, 0.118 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        const xPos = sx * L.legX;
        const tagX = sx > 0 ? 'r' : 'l';
        const skid = markNamedPart(makeMesh(`conv_base_skid_${tagX}`, skidGeo, matFoot));
        skid.position.set(xPos, L.padH * 0.5, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const zPos = sz * L.railZ;
            const tagZ = sz > 0 ? 'f' : 'b';
            const leg = makeMesh(`conv_support_leg_${tagX}_${tagZ}`, legGeo, matIron);
            leg.position.set(xPos, L.padH + L.legH * 0.5, zPos);
            animGroup.add(leg);

            const collar = makeMesh(`conv_leg_collar_${tagX}_${tagZ}`, collarGeo, matBrass);
            collar.position.set(xPos, L.padH + 0.02 * S, zPos);
            animGroup.add(collar);

            const anchorBolt = makeMesh(`conv_skid_bolt_${tagX}_${tagZ}`, boltGeo, matBrass);
            anchorBolt.position.set(xPos + sx * 0.068 * S, L.padH + 0.008 * S, zPos);
            animGroup.add(anchorBolt);
        }

        makeStrutBetween(
            `conv_cross_brace_${tagX}`,
            [xPos, L.padH + L.legH * 0.34, -L.railZ],
            [xPos, L.padH + L.legH * 0.34, L.railZ],
            0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
    }
    skidGeo.dispose();
    legGeo.dispose();
    collarGeo.dispose();

    // Longitudinal lower tie-beams connecting left and right A-frames
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `conv_tie_beam_${sz > 0 ? 'f' : 'b'}`,
            [-L.legX, L.padH + L.legH * 0.34, sz * L.railZ],
            [L.legX, L.padH + L.legH * 0.34, sz * L.railZ],
            0.024 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
    }

    // 2. Front & Rear Side Frame Rails + Guide Rails
    const railLen = L.beltLenS - 0.06 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railThick, 0.018 * S, 2, 2.55));
    let frontRailMesh = null;
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const rail = markNamedPart(makeMesh(`conv_side_rail_${tagZ}`, railGeo, matFrame));
        rail.position.set(0, L.beltY, sz * L.railZ);
        animGroup.add(rail);
        if (sz > 0) frontRailMesh = rail;

        // End bearing blocks wrapping roller shafts
        for (const sx of [-1, 1]) {
            const bearGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.042 * S, 0.012 * S, 1, 2.5);
            const bear = makeMesh(`conv_bearing_${sx > 0 ? 'r' : 'l'}_${tagZ}`, bearGeo, matIron);
            bear.position.set(sx * L.halfSpan, L.beltY, sz * (L.railZ + L.railThick * 0.45));
            animGroup.add(bear);
            bearGeo.dispose();
        }

        // Card alignment guide rails above belt edges
        const guideY = L.beltTopY + 0.048 * S;
        const guideZ = sz * (L.beltW * 0.5 + 0.008 * S);
        const guideBarGeo = makeRoundedBox(L.halfSpan * 1.92, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const guideBar = makeMesh(`conv_guide_rail_${tagZ}`, guideBarGeo, matBrass);
        guideBar.position.set(0, guideY, guideZ);
        animGroup.add(guideBar);
        guideBarGeo.dispose();

        for (const gx of [-L.halfSpan * 0.65, 0, L.halfSpan * 0.65]) {
            makeStrutBetween(
                `conv_guide_post_${tagZ}_${Math.round(gx * 100)}`,
                [gx, L.beltY + L.railH * 0.42, sz * L.railZ],
                [gx, guideY, guideZ],
                0.011 * S, matIron, { embed: 0.014 * S, parent: animGroup }
            );
        }

        // Side rail rivets for front and back_34 polish
        for (let r = -2; r <= 2; r++) {
            const rv = makeMesh(`conv_rail_bolt_${tagZ}_${r + 3}`, boltGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(r * (railLen * 0.19), L.beltY - 0.045 * S, sz * (L.railZ + L.railThick * 0.5 + 0.006 * S));
            animGroup.add(rv);
        }
    }
    railGeo.dispose();
    boltGeo.dispose();

    // Side rail hazard stencil decal on front rail
    const matRailStencil = makeCanvasDecal('mat_conv_rail_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 54, h * 0.72);
            ctx2d.lineTo(i * 44 + 32, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CARD LINE 01', w * 0.5, h * 0.38, w * 0.88);
    }, { width: 512, height: 128, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('conv_rail_stencil', frontRailMesh, matRailStencil, [0.56 * S, 0.12 * S], {
        face: '+z', offsetUV: [-0.22 * S, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Continuous Looped Conveyor Belt (Stadium Extrusion along Z) + Cleats
    const beltOuterR = L.rRoller + L.beltThick;
    const beltPts = [];
    const arcSegs = 12;
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        beltPts.push([L.halfSpan + Math.cos(a) * beltOuterR, Math.sin(a) * beltOuterR]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        beltPts.push([-L.halfSpan + Math.cos(a) * beltOuterR, Math.sin(a) * beltOuterR]);
    }
    const beltLoopGeo = makeBeveledExtrude(beltPts, L.beltW, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    const beltLoopMesh = markNamedPart(makeMesh('conv_belt_loop', beltLoopGeo, matBelt));
    beltLoopMesh.position.set(0, L.beltY, 0);
    animGroup.add(beltLoopMesh);
    beltLoopGeo.dispose();

    // Raised rubber belt cleats across top surface
    const cleatCount = Math.max(7, Math.round(beltLength * 4.5));
    const cleatGeo = makeRoundedBox(0.022 * S, 0.012 * S, L.beltW - 0.04 * S, 0.004 * S, 1, 2.5);
    for (let c = 0; c < cleatCount; c++) {
        const t = (c + 0.5) / cleatCount;
        const cx = -L.halfSpan * 0.92 + t * (L.halfSpan * 1.84);
        const cleat = makeMesh(`conv_belt_cleat_${c + 1}`, cleatGeo, matIron);
        cleat.position.set(cx, L.beltTopY + 0.004 * S, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // 4. Concentric Rotary Mechanisms (Left Drive Roller, Right Idler Roller, Front Drive Gear)
    const drumHalfW = L.beltW * 0.5 + 0.018 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfW],
        [L.rRoller * 0.72, -drumHalfW],
        [L.rRoller * 0.96, -drumHalfW + 0.018 * S],
        [L.rRoller * 0.96, drumHalfW - 0.018 * S],
        [L.rRoller * 0.72, drumHalfW],
        [0, drumHalfW]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);

    const shaftGeo = makeLatheProfile([
        [0, -(L.railZ + 0.08 * S)],
        [0.032 * S, -(L.railZ + 0.08 * S)],
        [0.032 * S, L.railZ + 0.08 * S],
        [0, L.railZ + 0.08 * S]
    ], 12);
    shaftGeo.rotateX(Math.PI * 0.5);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-L.halfSpan, L.beltY, 0], {
        role: 'drive_roller', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivot.add(makeMesh('conv_drive_roller', drumGeo, matRoller));
    rotorPivot.add(makeMesh('conv_drive_shaft', shaftGeo, matRoller));

    const idlerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [L.halfSpan, L.beltY, 0], {
        role: 'idler_roller', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    idlerPivot.add(makeMesh('conv_idler_roller', drumGeo, matRoller));
    idlerPivot.add(makeMesh('conv_idler_shaft', shaftGeo, matRoller));
    drumGeo.dispose();
    shaftGeo.dispose();

    // Front-left exposed drive gear on extended shaft
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.halfSpan, L.beltY, L.railZ + 0.095 * S], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.052 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_gear', cogGeo, matRoller)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.042 * S], [0.052 * S, -0.042 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_drive_gear_hub', hubGeo, matIron));
    hubGeo.dispose();

    // 5. Asymmetric Focal Accents: Rear-Left Drive Motor + Front-Right Control Console
    const motorGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 0.75, 0],
        [L.rMotor, 0.025 * S],
        [L.rMotor, 0.24 * S],
        [L.rMotor * 0.80, 0.28 * S],
        [0, 0.28 * S]
    ], 16);
    motorGeo.rotateX(-Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('conv_drive_motor', motorGeo, matIron));
    motorBody.position.set(-L.halfSpan, L.beltY, -(L.railZ + 0.02 * S));
    animGroup.add(motorBody);
    motorGeo.dispose();

    // Motor cooling ribs
    const ribGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.18 * S, 0.004 * S, 1, 2.5);
    for (let m = -1; m <= 1; m++) {
        const rib = makeMesh(`conv_motor_fin_${m + 2}`, ribGeo, matFrame);
        rib.position.set(-L.halfSpan, L.beltY + m * 0.052 * S, -(L.railZ + 0.15 * S));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Flexible power conduit from motor into rear frame
    const conduitGeo = makeTaperedTube([
        [-L.halfSpan + 0.06 * S, L.beltY - 0.04 * S, -(L.railZ + 0.20 * S)],
        [-L.halfSpan + 0.18 * S, L.beltY - 0.14 * S, -(L.railZ + 0.16 * S)],
        [-L.halfSpan + 0.30 * S, L.beltY - 0.06 * S, -(L.railZ - 0.01 * S)]
    ], 0.016 * S, 12, 8);
    animGroup.add(makeMesh('conv_power_conduit', conduitGeo, matBelt));
    conduitGeo.dispose();

    // Front-Right Operator Control Console Box
    const ctrlX = L.halfSpan * 0.52;
    const ctrlZ = L.railZ + 0.125 * S;
    const ctrlY = L.beltY - 0.02 * S;
    const ctrlBox = markNamedPart(makeMesh('conv_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.19 * S, 0.022 * S, 2, 2.55)), matIron));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    // Control console digital screen + circular speed gauge
    const matScreen = makeCanvasDecal('mat_conv_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`CNT: 0${cardCount}`, w * 0.5, h * 0.38, w * 0.84);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('24 RPM · RUN', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });
    mountSurfaceDecal('conv_ctrl_screen', ctrlBox, matScreen, [0.16 * S, 0.10 * S], {
        face: '+z', offsetUV: [-0.05 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matDial = makeCanvasDecal('mat_conv_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('conv_speed_dial', ctrlBox, matDial, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', offsetUV: [0.095 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tactile Emergency Stop & Start Buttons on Control Box Top
    const btnBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.018 * S], [0.016 * S, 0.036 * S], [0.032 * S, 0.036 * S], [0.032 * S, 0.050 * S], [0, 0.052 * S]], 12);
    const eStop = makeMesh('conv_estop_button', btnBaseGeo, matGlow, false);
    eStop.position.set(ctrlX + 0.08 * S, ctrlY + 0.112 * S, ctrlZ);
    animGroup.add(eStop);
    btnBaseGeo.dispose();

    const startBtnGeo = makeRoundedBox(0.055 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    const startBtn = makeMesh('conv_start_button', startBtnGeo, matBrass);
    startBtn.position.set(ctrlX - 0.06 * S, ctrlY + 0.118 * S, ctrlZ);
    animGroup.add(startBtn);
    startBtnGeo.dispose();

    // 6. Stylized Collectible Cards Riding the Belt (cardCount structure knob)
    const cardSymbols = ['★', '♦', '♠', '♣', '♥', '✦'];
    const cardColors = ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D4A24C', '#7A42B8', '#E06D2B'];
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.006 * S, 1, 2.4);

    for (let i = 0; i < cardCount; i++) {
        const u = cardCount === 1 ? 0.5 : i / (cardCount - 1);
        const usableSpan = L.halfSpan * 1.48;
        const cx = -usableSpan * 0.5 + u * usableSpan;
        const cz = (rand() - 0.5) * 0.06 * S;
        const yawJitter = (rand() - 0.5) * 0.12;

        const cardMesh = markNamedPart(makeMesh(`conv_card_${i + 1}`, cardGeo, matCard));
        cardMesh.position.set(cx, L.beltTopY + L.cardH * 0.5 + 0.006 * S, cz);
        cardMesh.rotation.y = yawJitter;
        animGroup.add(cardMesh);

        const sym = cardSymbols[i % cardSymbols.length];
        const col = cardColors[i % cardColors.length];
        const matCardArt = makeCanvasDecal(`mat_conv_card_art_${i + 1}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = col;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = col;
            ctx2d.font = 'bold 116px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(sym, w * 0.5, h * 0.48, w * 0.72);
            ctx2d.fillStyle = '#2E333B';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText(`#${String(i + 1).padStart(2, '0')}`, w * 0.5, h * 0.80, w * 0.70);
        }, { width: 256, height: 320, transparent: false, roughness: 0.42 });

        mountSurfaceDecal(`conv_card_face_${i + 1}`, cardMesh, matCardArt, [L.cardW * 0.90, L.cardD * 0.90], {
            face: '+y', surfaceOffset: 0.0028 * S, parent: cardMesh
        });
    }
    cardGeo.dispose();

    // 7. Optional Overhead Optical Card Scanner Arch (hasScannerArch structure knob)
    let archHeadMesh = null;
    if (hasScannerArch) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.archH, 0.095 * S, 0.016 * S, 2, 2.55));
        for (const sz of [-1, 1]) {
            const post = makeMesh(`conv_scanner_post_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
            post.position.set(0, L.beltY + L.archH * 0.5 + 0.02 * S, sz * L.railZ);
            animGroup.add(post);
        }
        postGeo.dispose();

        const archHeadY = L.beltY + L.archH + 0.04 * S;
        archHeadMesh = markNamedPart(makeMesh('conv_scanner_head', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, L.beltW + 0.24 * S, 0.024 * S, 2, 2.55)), matFrame));
        archHeadMesh.position.set(0, archHeadY, 0);
        animGroup.add(archHeadMesh);

        // Underside optical lens housing & glowing scan strip
        const lensFrame = makeMesh('conv_scanner_lens_frame', makeRoundedBox(0.14 * S, 0.036 * S, L.beltW * 0.82, 0.008 * S, 1, 2.5), matIron);
        lensFrame.position.set(0, archHeadY - 0.088 * S, 0);
        animGroup.add(lensFrame);

        const scanLens = makeMesh('conv_scanner_lens_glass', makeRoundedBox(0.10 * S, 0.016 * S, L.beltW * 0.76, 0.004 * S, 1, 2.5), matGlass, false);
        scanLens.position.set(0, archHeadY - 0.102 * S, 0);
        animGroup.add(scanLens);

        const scanBar = makeMesh('conv_scanner_beam_bar', makeRoundedBox(0.032 * S, 0.014 * S, L.beltW * 0.72, 0.004 * S, 1, 2.5), matGlow, false);
        scanBar.position.set(0, archHeadY - 0.094 * S, 0);
        animGroup.add(scanBar);

        // Top-right status beacon tower on scanner arch
        const beaconBase = makeMesh('conv_beacon_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 12), matIron);
        beaconBase.position.set(0, archHeadY + 0.072 * S, L.beltW * 0.32);
        animGroup.add(beaconBase);

        const beaconGlobe = markNamedPart(makeMesh('conv_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
        beaconGlobe.position.set(0, archHeadY + 0.155 * S, L.beltW * 0.32);
        animGroup.add(beaconGlobe);

        // Front scanner badge decal
        const matArchBadge = makeCanvasDecal('mat_conv_arch_badge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 44px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPTIC SCAN', w * 0.5, h * 0.52, w * 0.86);
        }, { width: 256, height: 96, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('conv_arch_badge', archHeadMesh, matArchBadge, [0.20 * S, 0.078 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.beltLenS * 0.5, L.beltY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.beltLenS * 0.5, L.beltY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_conveyor_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (archHeadMesh) {
        addAutoCollider(archHeadMesh, { name: 'col_scanner_arch', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
// Asset: chained_elevator_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy 4-column industrial chained elevator hoist with overhead X-axis winch sheaves,
// brass drive cog, side motor/gauge console, counterweight, and prismatic vertical lift platform.

export const meta = {
    id: 'chained_elevator_platform',
    name: 'Chained Elevator Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'vertical_lift', 'pipe_ports', 'cargo_platform'],
    sceneTags: ['elevator', 'platform', 'chain', 'hoist', 'winch', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'foundry_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        hasSafetyRailings: { type: 'boolean', group: 'structure', default: true },
        liftRatio: { type: 'number', group: 'state', default: 0.22, min: 0.0, max: 0.75, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Steel Hoist',
            values: { colorway: 'hazard_steel', accentColor: '', frameHeight: 2.8, hasSafetyRailings: true, liftRatio: 0.22, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Lift',
            values: { colorway: 'foundry_iron', accentColor: '', frameHeight: 2.2, hasSafetyRailings: false, liftRatio: 0.05, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Brass Freight Lift',
            values: { colorway: 'factory_brass', accentColor: '', frameHeight: 3.4, hasSafetyRailings: true, liftRatio: 0.65, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Hoist',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', frameHeight: 2.8, hasSafetyRailings: true, liftRatio: 0.50, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Brass Cargo Deck',
            values: { colorway: 'factory_brass', accentColor: '#FF9E2C', frameHeight: 3.0, hasSafetyRailings: false, liftRatio: 0.35, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['overhead_gantry_crane', 'hydraulic_freight_winch', 'industrial_cargo_pallet', 'steam_pressure_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'foundry_iron'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 2.2, 3.4, 2.8);
    const hasSafetyRailings = options.hasSafetyRailings !== undefined ? Boolean(options.hasSafetyRailings) : true;
    const liftRatio = clamp(options.liftRatio, 0.0, 0.75, 0.22);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameHeight, hasSafetyRailings, liftRatio, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_steel: {
            frame: '#475261',
            trim: '#2D343E',
            gear: '#D4A24C',
            accent: '#E8A838',
            deck: '#584B3E',
            base: '#282C34',
            chain: '#6E7784',
            glow: '#FF9E2C'
        },
        factory_brass: {
            frame: '#3B4854',
            trim: '#262E36',
            gear: '#DCA94A',
            accent: '#C96D3B',
            deck: '#7A5434',
            base: '#252930',
            chain: '#7D8794',
            glow: '#FFB74D'
        },
        foundry_iron: {
            frame: '#3A3F47',
            trim: '#23272E',
            gear: '#B8C4D0',
            accent: '#C93B4B',
            deck: '#4A433D',
            base: '#20242B',
            chain: '#636B76',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameH = frameHeight * S;
    const baseH = 0.14 * S;
    const platH = 0.12 * S;
    const platRestY = baseH + platH * 0.5 + 0.02 * S;
    const drumY = frameH - 0.18 * S;
    const maxTravelY = Math.max(0.55 * S, drumY - platRestY - (hasSafetyRailings ? 1.02 * S : 0.42 * S));
    const liftOffsetY = maxTravelY * liftRatio;
    const platWorldTopY = platRestY + liftOffsetY + platH * 0.5 + 0.02 * S;

    const L = strictLayout({
        S,
        frameH,
        baseW: 2.08 * S,
        baseH,
        baseD: 1.78 * S,
        colX: 0.84 * S,
        colZ: 0.68 * S,
        colW: 0.13 * S,
        colH: frameH - baseH - 0.10 * S,
        platW: 1.42 * S,
        platH,
        platD: 1.18 * S,
        platRestY,
        platTopLocalY: platH * 0.5 + 0.036 * S,
        maxTravelY,
        liftOffsetY,
        platWorldTopY,
        chainX: 0.62 * S,
        chainZ: 0.48 * S,
        drumY,
        rShaft: 0.048 * S,
        rDrum: 0.125 * S,
        rCog: 0.25 * S,
        rLink: 0.036 * S,
        rLinkTube: 0.012 * S,
        rBeacon: 0.068 * S,
        motorX: 0.84 * S + 0.26 * S,
        motorY: Math.min(frameH - 0.72 * S, Math.max(baseH + 0.86 * S, frameH * 0.60)),
        motorZ: 0.18 * S,
        cwZ: -0.68 * S - 0.16 * S,
        cwW: 0.88 * S,
        cwH: 0.34 * S,
        cwD: 0.16 * S,
        cwRestY: drumY - 0.46 * S - liftOffsetY * 0.78,
        railH: 0.76 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matBase = makeMat('mat_elev_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matDeck = makeMat('mat_elev_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.72, metalness: 0.08, microKind: 'wood', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_elev_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_elev_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
    });
    const matChain = makeMat('mat_elev_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGearX = makeMat('mat_elev_gear_x', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_elev_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.14
    });
    const matGlow = makeMat('mat_elev_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elev_frame) matByName.mat_elev_frame.color.set(p.frame);
        if (matByName.mat_elev_trim) matByName.mat_elev_trim.color.set(p.trim);
        if (matByName.mat_elev_gear_x) matByName.mat_elev_gear_x.color.set(p.gear);
        if (matByName.mat_elev_accent) matByName.mat_elev_accent.color.set(p.accent);
        if (matByName.mat_elev_deck) matByName.mat_elev_deck.color.set(p.deck);
        if (matByName.mat_elev_chain) matByName.mat_elev_chain.color.set(p.chain);
        if (matByName.mat_elev_beacon) {
            matByName.mat_elev_beacon.color.set(g);
            setDayEmissive(matByName.mat_elev_beacon, g, 0.30);
            setNightEmissive(matByName.mat_elev_beacon, g, 1.55);
        }
    });

    // ---- 1. Foundation Plinth, Pit Floor & Loading Ramp ----
    const baseSlab = markNamedPart(makeMesh(
        'elev_foundation_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pitPlate = makeMesh(
        'elev_pit_pad',
        makeRoundedBox(L.platW + 0.06 * S, 0.028 * S, L.platD + 0.06 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    pitPlate.position.set(0, L.baseH + 0.012 * S, 0);
    animGroup.add(pitPlate);

    const rampProfile = [
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.022 * S],
        [0, L.baseH * 0.88]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.platW - 0.10 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const rampMesh = markNamedPart(makeMesh('elev_loading_ramp', rampGeo, matFrame));
    rampMesh.position.set(0, 0, L.baseD * 0.5 - 0.02 * S);
    animGroup.add(rampMesh);
    rampGeo.dispose();

    const padGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`elev_col_plinth_${tag}`, padGeo, matTrim);
            pad.position.set(sx * L.colX, L.baseH + 0.032 * S, sz * L.colZ);
            animGroup.add(pad);

            const bolt = makeMesh(`elev_plinth_bolt_${tag}`, boltGeo, matGearX);
            bolt.position.set(sx * (L.colX + 0.095 * S), L.baseH + 0.078 * S, sz * (L.colZ + 0.095 * S));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Four Vertical Gantry Columns, Inner Guide Rails & Rear X-Bracing ----
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colW, 0.022 * S, 2, L.smooth));
    const railGeo = makeRoundedBox(0.042 * S, L.colH - 0.16 * S, 0.056 * S, 0.008 * S, 1, 2.5);
    const collarGeo = makeRoundedBox(L.colW + 0.056 * S, 0.055 * S, L.colW + 0.056 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const col = markNamedPart(makeMesh(`elev_column_${tag}`, colGeo, matFrame));
            col.position.set(sx * L.colX, L.baseH + L.colH * 0.5 + 0.02 * S, sz * L.colZ);
            animGroup.add(col);

            const guideRail = makeMesh(`elev_guide_rail_${tag}`, railGeo, matTrim);
            guideRail.position.set(sx * (L.colX - L.colW * 0.52), L.baseH + L.colH * 0.5 + 0.02 * S, sz * L.colZ);
            animGroup.add(guideRail);

            const collarMid = makeMesh(`elev_col_collar_${tag}`, collarGeo, matTrim);
            collarMid.position.set(sx * L.colX, L.baseH + L.colH * 0.52, sz * L.colZ);
            animGroup.add(collarMid);
        }
    }
    colGeo.dispose();
    railGeo.dispose();
    collarGeo.dispose();

    // Rear diagonal X-bracing (offset in Z so the two crossing bars never Z-fight)
    makeStrutBetween(
        'elev_rear_brace_a',
        [-L.colX, L.baseH + 0.24 * S, -L.colZ - 0.020 * S],
        [L.colX, L.frameH - 0.26 * S, -L.colZ - 0.020 * S],
        0.026 * S,
        matTrim,
        { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'elev_rear_brace_b',
        [L.colX, L.baseH + 0.24 * S, -L.colZ + 0.020 * S],
        [-L.colX, L.frameH - 0.26 * S, -L.colZ + 0.020 * S],
        0.026 * S,
        matTrim,
        { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    // Side structural cross-ties (mid-height)
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `elev_side_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.colX, L.baseH + L.colH * 0.52, -L.colZ],
            [sx * L.colX, L.baseH + L.colH * 0.52, L.colZ],
            0.032 * S,
            matTrim,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 3. Overhead Winch Gantry Crown ----
    const sideHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, L.colZ * 2 + 0.34 * S, 0.022 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const hdr = markNamedPart(makeMesh(`elev_gantry_side_${sx > 0 ? 'l' : 'r'}`, sideHeaderGeo, matFrame));
        hdr.position.set(sx * L.colX, L.frameH - 0.04 * S, 0);
        animGroup.add(hdr);
    }
    sideHeaderGeo.dispose();

    const crossHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 - 0.14 * S, 0.13 * S, 0.14 * S, 0.018 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const cross = makeMesh(`elev_gantry_cross_${sz > 0 ? 'f' : 'b'}`, crossHeaderGeo, matTrim);
        cross.position.set(0, L.frameH - 0.02 * S, sz * L.colZ);
        animGroup.add(cross);
    }
    crossHeaderGeo.dispose();

    const capPlate = makeMesh(
        'elev_gantry_cap_plate',
        makeRoundedBox(L.colX * 2 + 0.10 * S, 0.048 * S, 0.44 * S, 0.012 * S, 1, 2.5),
        matFrame
    );
    capPlate.position.set(0, L.frameH + 0.064 * S, 0);
    animGroup.add(capPlate);

    // Bearing pillow-blocks cradling both overhead X-axis winch shafts
    const pillowGeo = makeRoundedBox(0.10 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pb = makeMesh(`elev_pillow_block_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillowGeo, matTrim);
            pb.position.set(sx * L.colX, L.drumY, sz * L.chainZ);
            animGroup.add(pb);
        }
    }
    pillowGeo.dispose();

    // ---- 4. Overhead X-Axis Rotary Winch Shafts, Chain Sheaves & Drive Cog ----
    const segDrum = lodSeg(18, 12);
    const halfAxle = L.colX + 0.14 * S;
    const axleGeo = makeLatheProfile([
        [0, -halfAxle],
        [L.rShaft, -halfAxle],
        [L.rShaft, halfAxle],
        [0, halfAxle]
    ], lodSeg(12, 8));
    axleGeo.rotateZ(-Math.PI * 0.5);

    const sheaveGeo = makeLatheProfile([
        [0, -0.068 * S],
        [L.rDrum, -0.068 * S],
        [L.rDrum, -0.042 * S],
        [L.rDrum * 0.68, -0.028 * S],
        [L.rDrum * 0.68, 0.028 * S],
        [L.rDrum, 0.042 * S],
        [L.rDrum, 0.068 * S],
        [0, 0.068 * S]
    ], segDrum);
    sheaveGeo.rotateZ(-Math.PI * 0.5);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.drumY, L.chainZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    gearPivot.add(makeMesh('elev_front_axle', axleGeo, matGearX));
    for (const sx of [-1, 1]) {
        const sh = makeMesh(`elev_front_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matGearX);
        sh.position.set(sx * L.chainX, 0, 0);
        gearPivot.add(sh);
    }

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(14, L.rCog, L.rCog * 0.78, 0.46), 0.078 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 })
    );
    const mainCog = markNamedPart(makeMesh('elev_drive_cog', cogGeo, matGearX));
    mainCog.position.set(L.colX + 0.13 * S, 0, 0);
    gearPivot.add(mainCog);
    cogGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumY, -L.chainZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivot.add(makeMesh('elev_rear_axle', axleGeo, matGearX));
    for (const sx of [-1, 1]) {
        const sh = makeMesh(`elev_rear_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matGearX);
        sh.position.set(sx * L.chainX, 0, 0);
        rotorPivot.add(sh);
    }
    axleGeo.dispose();
    sheaveGeo.dispose();

    // ---- 5. Asymmetric Hero Detail: Side Winch Motor, Gauge Console & Status Beacon (+X) ----
    const motorHousing = markNamedPart(makeMesh(
        'elev_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.46 * S, 0.52 * S, 0.032 * S, 2, L.smooth)),
        matFrame
    ));
    motorHousing.position.set(L.motorX, L.motorY, L.motorZ);
    animGroup.add(motorHousing);

    // Mount brackets welding motor housing firmly to +X column
    makeStrutBetween(
        'elev_motor_bracket_top',
        [L.colX, L.motorY + 0.14 * S, L.colZ * 0.45],
        [L.motorX, L.motorY + 0.14 * S, L.motorZ],
        0.034 * S,
        matTrim,
        { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'elev_motor_bracket_bot',
        [L.colX, L.motorY - 0.14 * S, L.colZ * 0.45],
        [L.motorX, L.motorY - 0.14 * S, L.motorZ],
        0.034 * S,
        matTrim,
        { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
    );

    // Cooling fins on motor outer +X face
    const finGeo = makeRoundedBox(0.045 * S, 0.026 * S, 0.36 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`elev_motor_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(L.motorX + 0.185 * S, L.motorY - 0.11 * S + f * 0.072 * S, L.motorZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Circular pressure/load dial bezel + clipped 256px canvas gauge on +Z front of motor housing
    const dialBodyGeo = makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.115 * S, 0.036 * S],
        [0.102 * S, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(16, 12));
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('elev_load_dial_body', dialBodyGeo, matGearX);
    dialBody.position.set(L.motorX, L.motorY + 0.04 * S, L.motorZ + 0.25 * S);
    animGroup.add(dialBody);
    dialBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_elev_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8A838';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.78, Math.PI * 2.08);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TONS', w * 0.5, h * 0.80, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('elev_load_gauge_face', dialBody, matGauge, [0.175 * S, 0.175 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Drive belt/chain guard linking motor box up to overhead brass drive cog
    makeStrutBetween(
        'elev_drive_guard_front',
        [L.motorX - 0.04 * S, L.motorY + 0.18 * S, L.motorZ + 0.12 * S],
        [L.colX + 0.13 * S, L.drumY - 0.04 * S, L.chainZ],
        [0.036 * S, 0.028 * S],
        matTrim,
        { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
    );

    // Flanged hydraulic/steam power ports on motor housing (-Z) and lower +X base
    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.032 * S],
        [0.082 * S, 0.032 * S],
        [0.082 * S, 0.13 * S],
        [0.055 * S, 0.13 * S]
    ], lodSeg(12, 8));
    const portA = makeMesh('elev_pipe_port_a', flangeGeo, matTrim);
    portA.rotation.x = -Math.PI * 0.5;
    portA.position.set(L.motorX, L.motorY - 0.04 * S, L.motorZ - 0.24 * S);
    animGroup.add(portA);

    const portB = makeMesh('elev_pipe_port_b', flangeGeo, matTrim);
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(-L.colX - 0.06 * S, L.baseH + 0.36 * S, -L.colZ);
    animGroup.add(portB);
    flangeGeo.dispose();

    // Vertical power conduit from foundation up to motor box and overhead beacon
    const conduitGeo = makeTaperedTube([
        [L.colX + 0.08 * S, L.baseH * 0.8, -0.10 * S],
        [L.colX + 0.12 * S, L.motorY - 0.24 * S, -0.04 * S],
        [L.motorX - 0.04 * S, L.motorY - 0.16 * S, L.motorZ - 0.12 * S]
    ], 0.024 * S, 10, 8);
    animGroup.add(makeMesh('elev_power_conduit', conduitGeo, matTrim));
    conduitGeo.dispose();

    // Overhead status beacon on +X front gantry corner
    const beaconPedGeo = makeLatheProfile([
        [0.072 * S, 0],
        [0.072 * S, 0.045 * S],
        [0.056 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 10);
    const beaconPed = makeMesh('elev_beacon_pedestal', beaconPedGeo, matTrim);
    beaconPed.position.set(L.colX, L.frameH + 0.04 * S, L.colZ);
    const beaconDome = markNamedPart(makeMesh('elev_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beaconDome.position.set(L.colX, L.frameH + 0.135 * S, L.colZ);
    animGroup.add(beaconPed, beaconDome);
    beaconPedGeo.dispose();

    // ---- 6. Rear Counterweight Assembly (-Z) ----
    const cwBlock = markNamedPart(makeMesh(
        'elev_counterweight_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.022 * S, 2, L.smooth)),
        matTrim
    ));
    cwBlock.position.set(0, L.cwRestY, L.cwZ);
    animGroup.add(cwBlock);

    const cwBand = makeMesh(
        'elev_counterweight_band',
        makeRoundedBox(L.cwW + 0.022 * S, 0.055 * S, L.cwD + 0.022 * S, 0.010 * S, 1, 2.5),
        matAccent
    );
    cwBand.position.set(0, L.cwRestY, L.cwZ);
    animGroup.add(cwBand);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `elev_cw_guide_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.cwW * 0.42), L.baseH, L.cwZ],
            [sx * (L.cwW * 0.42), L.frameH - 0.04 * S, L.cwZ],
            0.018 * S,
            matChain,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 7. Prismatic Sliding Elevator Platform (platform_pivot -> platform_offset) ----
    const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', animGroup, [0, L.platRestY, 0], {
        role: 'elevator_platform',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxTravelY] },
        defaultOpenRatio: liftRatio
    }));

    const platHost = makeOffsetGroup(platformPivot, 'platform_offset', { rot: [0, 0, 0], pos: [0, L.liftOffsetY, 0] });

    const platFrame = markNamedPart(makeMesh(
        'elev_platform_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platD, 0.020 * S, 2, L.smooth)),
        matFrame
    ));
    platHost.add(platFrame);

    // Inset reinforced deck slab proud above frame to prevent coplanar Z-fighting
    const deckSlab = markNamedPart(makeMesh(
        'elev_platform_deck',
        makeRoundedBox(L.platW - 0.10 * S, 0.044 * S, L.platD - 0.10 * S, 0.008 * S, 1, 2.5),
        matDeck
    ));
    deckSlab.position.set(0, L.platH * 0.5 + 0.014 * S, 0);
    platHost.add(deckSlab);

    // Hazard chevron stencil decals on unobstructed front (+z) and rear (-z) platform skirts
    const matHazard = makeCanvasDecal('mat_elev_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.72, 0);
            ctx2d.lineTo(x + h * 0.72, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LIFT 04', w * 0.5, h * 0.64, w * 0.28);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('elev_hazard_front', platFrame, matHazard, [L.platW * 0.84, L.platH * 0.74], {
        face: '+z', surfaceOffset: 0.005 * S, parent: platHost
    });
    mountSurfaceDecal('elev_hazard_rear', platFrame, matHazard, [L.platW * 0.84, L.platH * 0.74], {
        face: '-z', surfaceOffset: 0.005 * S, parent: platHost
    });

    // 4 Corner chain-shackle clevises + 4 guide-shoe brackets clasping the vertical column rails
    const clevisGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.088 * S, 0.014 * S, 1, 2.5);
    const shoeGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.11 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clevis = makeMesh(`elev_chain_clevis_${tag}`, clevisGeo, matGearX);
            clevis.position.set(sx * L.chainX, L.platH * 0.5 + 0.042 * S, sz * L.chainZ);
            platHost.add(clevis);

            const shoe = makeMesh(`elev_guide_shoe_${tag}`, shoeGeo, matTrim);
            shoe.position.set(sx * (L.platW * 0.5 + 0.04 * S), 0.01 * S, sz * L.colZ);
            platHost.add(shoe);
        }
    }
    clevisGeo.dispose();
    shoeGeo.dispose();

    // Optional Safety Railings & Hinged Front Loading Gate (structure knob)
    if (hasSafetyRailings) {
        const postGeo = makeRoundedBox(0.044 * S, L.railH, 0.044 * S, 0.010 * S, 1, 2.5);
        const postX = L.platW * 0.46;
        const postZ = L.platD * 0.44;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const post = makeMesh(`elev_rail_post_${tag}`, postGeo, matTrim);
                post.position.set(sx * postX, L.platTopLocalY + L.railH * 0.5 - 0.02 * S, sz * postZ);
                platHost.add(post);
            }
        }
        postGeo.dispose();

        const sideRailGeo = makeRoundedBox(0.032 * S, 0.034 * S, postZ * 2 - 0.04 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const topR = makeMesh(`elev_side_rail_top_${tag}`, sideRailGeo, matAccent);
            topR.position.set(sx * postX, L.platTopLocalY + L.railH - 0.03 * S, 0);
            const midR = makeMesh(`elev_side_rail_mid_${tag}`, sideRailGeo, matTrim);
            midR.position.set(sx * postX, L.platTopLocalY + L.railH * 0.50, 0);
            platHost.add(topR, midR);
        }
        sideRailGeo.dispose();

        const rearRailGeo = makeRoundedBox(postX * 2 - 0.05 * S, 0.034 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        const rearTop = makeMesh('elev_rear_rail_top', rearRailGeo, matAccent);
        rearTop.position.set(0, L.platTopLocalY + L.railH - 0.03 * S, -postZ);
        const rearMid = makeMesh('elev_rear_rail_mid', rearRailGeo, matTrim);
        rearMid.position.set(0, L.platTopLocalY + L.railH * 0.50, -postZ);
        platHost.add(rearTop, rearMid);
        rearRailGeo.dispose();

        // Hinged front safety bar on front-left (+X, +Z) stanchion
        const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', platHost, [postX, L.platTopLocalY + L.railH * 0.64, postZ], {
            role: 'safety_gate', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }
        }));
        const gateBarGeo = makeRoundedBox(postX * 2 - 0.06 * S, 0.038 * S, 0.034 * S, 0.008 * S, 1, 2.5);
        const gateBar = makeMesh('elev_front_safety_bar', gateBarGeo, matAccent);
        gateBar.position.set(-(postX - 0.03 * S), 0, 0);
        gatePivot.add(gateBar);
        gateBarGeo.dispose();
    }

    // ---- 8. Four Vertical Interlocking Hoist Chains & Counterweight Chain Drops ----
    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, lodSeg(6, 5), lodSeg(10, 8));
    linkGeo.scale(0.72, 1.24, 1.0);
    const linkPitch = L.rLink * 1.65;

    const buildChainRun = (prefix, xPos, zPos, yBottom, yTop) => {
        const span = Math.max(linkPitch, yTop - yBottom);
        const count = Math.max(2, Math.round(span / linkPitch));
        const stepY = span / count;
        for (let i = 0; i < count; i++) {
            const lk = makeMesh(`${prefix}_${i + 1}`, linkGeo, matChain);
            lk.position.set(xPos, yBottom + (i + 0.5) * stepY, zPos);
            if (i % 2 === 1) lk.rotation.y = Math.PI * 0.5;
            animGroup.add(lk);
        }
    };

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            buildChainRun(`elev_chain_${tag}`, sx * L.chainX, sz * L.chainZ, L.platWorldTopY + 0.02 * S, L.drumY);
        }
    }

    // Twin counterweight chains dropping behind rear gantry beam
    for (const sx of [-1, 1]) {
        buildChainRun(
            `elev_cw_chain_${sx > 0 ? 'l' : 'r'}`,
            sx * (L.cwW * 0.28),
            L.cwZ,
            L.cwRestY + L.cwH * 0.45,
            L.drumY
        );
    }
    linkGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.motorX, L.motorY - 0.04 * S, L.motorZ - 0.37 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.colX - 0.19 * S, L.baseH + 0.36 * S, -L.colZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot', platHost, [0, L.platTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseSlab, { name: 'col_elev_foundation', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(platFrame, { name: 'col_elev_platform', type: 'box', parentNode: platHost, layer: 'mechanism' });
    addAutoCollider(capPlate, { name: 'col_elev_gantry_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
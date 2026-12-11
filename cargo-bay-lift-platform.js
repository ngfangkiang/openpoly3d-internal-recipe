// Asset: cargo_bay_lift_platform | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism + prismatic_slide + look_at_pair pistons

export const meta = {
    id: 'cargo_bay_lift_platform',
    name: 'Cargo Bay Lift Platform',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cargo_lift', 'pipe_ports', 'cargo_deck'],
    sceneTags: ['cargo_bay', 'lift', 'platform', 'hydraulic', 'machinery', 'space', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_hazard', options: ['orbital_hazard', 'freighter_slate', 'colonial_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasControlPylon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Hazard Lift',
            values: { colorway: 'orbital_hazard', accentColor: '', liftHeight: 0.45, hasSafetyRails: true, hasControlPylon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Low-Profile Deck',
            values: { colorway: 'freighter_slate', accentColor: '', liftHeight: 0.0, hasSafetyRails: false, hasControlPylon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Elevation Heavy Bay',
            values: { colorway: 'colonial_white', accentColor: '', liftHeight: 1.0, hasSafetyRails: true, hasControlPylon: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active Lift',
            values: { colorway: 'orbital_hazard', accentColor: '#00E5FF', liftHeight: 0.65, hasSafetyRails: true, hasControlPylon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Deck Slate Console',
            values: { colorway: 'freighter_slate', accentColor: '#FF9E2C', liftHeight: 0.25, hasSafetyRails: false, hasControlPylon: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cargo_bay_gantry_crane', 'pressurized_cargo_container', 'hydraulic_loading_forklift', 'airlock_blast_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_hazard', 'freighter_slate', 'colonial_white'], 'orbital_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.45);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasControlPylon = options.hasControlPylon !== undefined ? Boolean(options.hasControlPylon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasSafetyRails, hasControlPylon, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_hazard: { armor: '#D89E2A', frame: '#363D47', deck: '#47505D', steel: '#C2CDD8', rubber: '#22262E', glow: '#FF9E2C' },
        freighter_slate: { armor: '#4F5D6B', frame: '#2E343E', deck: '#3E4652', steel: '#B8C4D0', rubber: '#1E2229', glow: '#FF6B35' },
        colonial_white: { armor: '#DCE3EA', frame: '#3B4656', deck: '#4C5868', steel: '#C8D3DE', rubber: '#252A33', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxTravel = 0.62 * S;
    const baseH = 0.20 * S;
    const deckRestBotY = baseH + 0.04 * S;
    const L = strictLayout({
        S,
        baseW: 2.38 * S,
        baseH,
        baseD: 1.98 * S,
        deckW: 2.02 * S,
        deckH: 0.14 * S,
        deckD: 1.62 * S,
        deckRestBotY,
        maxTravel,
        liftY: liftHeight * maxTravel,
        pumpW: 0.88 * S,
        pumpH: 0.56 * S,
        pumpD: 0.42 * S,
        pumpZ: -1.16 * S,
        rGear: 0.22 * S,
        rGauge: 0.075 * S,
        rBeacon: 0.068 * S,
        rRail: 0.024 * S,
        railH: 0.72 * S,
        pylonX: -1.34 * S,
        pylonZ: 0.52 * S,
        pylonH: 1.08 * S,
        hasSafetyRails,
        hasControlPylon
    });

    const matArmor = makeMat('mat_lift_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44,
        metalness: 0.24, hdrMetalness: 0.40, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_lift_frame', 'secondary_trim', {
        color: pal.frame, roughness: roleProfile.roughnessLadder.innerFrame || 0.42,
        metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matDeck = makeMat('mat_lift_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_lift_steel', 'metal_hardware', {
        color: pal.steel, roughness: roleProfile.roughnessLadder.chromePiston || 0.20,
        metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_lift_gear', 'metal_hardware', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_lift_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: roleProfile.roughnessLadder.rubberTire || 0.88,
        metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lift_glass', 'glass_clear', {
        color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_lift_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_armor) matByName.mat_lift_armor.color.set(p.armor);
        if (matByName.mat_lift_frame) matByName.mat_lift_frame.color.set(p.frame);
        if (matByName.mat_lift_deck) matByName.mat_lift_deck.color.set(p.deck);
        if (matByName.mat_lift_gear) matByName.mat_lift_gear.color.set(p.armor);
        if (matByName.mat_lift_glow) {
            matByName.mat_lift_glow.color.set(g);
            setDayEmissive(matByName.mat_lift_glow, g, 0.34);
            setNightEmissive(matByName.mat_lift_glow, g, 1.65);
        }
    });

    // ---- 1. Base Plinth, Sump Pit, Outriggers & Front Loading Ramp ----
    const basePlinthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.22 * S, 0.09 * S, 0.025 * S, { upAxis: '+y' }));
    const basePlinth = markNamedPart(makeMesh('lift_base_plinth', basePlinthGeo, matFrame));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const sumpFloorGeo = makeRoundedBox(L.baseW - 0.50 * S, 0.04 * S, L.baseD - 0.50 * S, 0.008 * S, 1, 2.5);
    const sumpFloor = makeMesh('lift_sump_floor', sumpFloorGeo, matRubber);
    sumpFloor.position.set(0, L.baseH - 0.08 * S, 0);
    animGroup.add(sumpFloor);
    sumpFloorGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.024 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`lift_outrigger_${tag}`, outriggerGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.5 - 0.08 * S), 0.07 * S, sz * (L.baseD * 0.5 - 0.08 * S));
            animGroup.add(pad);
            const bolt = makeMesh(`lift_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.5 - 0.06 * S), 0.135 * S, sz * (L.baseD * 0.5 - 0.06 * S));
            animGroup.add(bolt);
        }
    }
    outriggerGeo.dispose();
    boltGeo.dispose();

    const rampProfile = [
        [0, 0],
        [0.28 * S, 0],
        [0.28 * S, 0.032 * S],
        [0.02 * S, L.baseH - 0.015 * S],
        [0, L.baseH - 0.015 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.deckW * 0.88, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const frontRamp = markNamedPart(makeMesh('lift_front_ramp', rampGeo, matArmor));
    frontRamp.position.set(0, 0, L.baseD * 0.5 - 0.02 * S);
    animGroup.add(frontRamp);
    rampGeo.dispose();

    // ---- 2. Rear Hydraulic Pump Manifold, Pipe Flanges & Rotating Drive Gear ----
    const pumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.035 * S, 2, 2.5));
    const pumpHousing = markNamedPart(makeMesh('lift_pump_housing', pumpGeo, matFrame));
    pumpHousing.position.set(0, L.pumpH * 0.5 + 0.02 * S, L.pumpZ);
    animGroup.add(pumpHousing);
    pumpGeo.dispose();

    const pumpCapGeo = makeRoundedBox(L.pumpW * 0.90, 0.06 * S, L.pumpD * 0.88, 0.016 * S, 1, 2.5);
    const pumpCap = makeMesh('lift_pump_cap', pumpCapGeo, matArmor);
    pumpCap.position.set(0, L.pumpH + 0.04 * S, L.pumpZ);
    animGroup.add(pumpCap);
    pumpCapGeo.dispose();

    const finGeo = makeRoundedBox(0.03 * S, L.pumpH * 0.68, L.pumpD * 0.72, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`lift_pump_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(-0.26 * S + i * 0.08 * S, L.pumpH * 0.5 + 0.02 * S, L.pumpZ - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.12 * S, 0], [0.12 * S, 0.032 * S],
        [0.092 * S, 0.032 * S], [0.092 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`lift_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.pumpW * 0.5 - 0.01 * S), 0.30 * S, L.pumpZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const matPumpPlate = makeCanvasDecal('mat_lift_pump_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.armor;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EFF5';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYD-PUMP 04', w * 0.5, h * 0.44, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('320 BAR MAX', w * 0.5, h * 0.78, w - 32);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('lift_pump_plate', pumpHousing, matPumpPlate, [0.34 * S, 0.16 * S], {
        face: '-z', offsetUV: [0.22 * S, 0.05 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.18 * S, 0.30 * S, L.pumpZ - L.pumpD * 0.5 - 0.055 * S], {
        role: 'hydraulic_flywheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('lift_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.078 * S, -0.055 * S], [0.078 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('lift_gear_hub', gearHubGeo, matSteel));
    gearHubGeo.dispose();

    // ---- 3. Prismatic Lift Platform Pivot & Deck Assembly ----
    const liftPlatformPivot = markNamedPart(mountPivotAtLocal('lift_platform_pivot', animGroup, [0, 0, 0], {
        role: 'cargo_lift_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxTravel] }, slideAxis: [0, 1, 0], defaultOpenRatio: liftHeight
    }));
    const liftPlatformOffset = makeOffsetGroup(liftPlatformPivot, 'lift_platform_offset', [0, 0, 0], [0, L.liftY, 0]);

    const deckFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.14 * S, 0.026 * S, 0.022 * S, { upAxis: '+y' }));
    const deckFrame = markNamedPart(makeMesh('lift_deck_frame', deckFrameGeo, matArmor));
    deckFrame.position.set(0, L.deckRestBotY + L.deckH * 0.5, 0);
    liftPlatformOffset.add(deckFrame);
    deckFrameGeo.dispose();

    const deckPlateGeo = makeRoundedBox(L.deckW - 0.30 * S, 0.034 * S, L.deckD - 0.30 * S, 0.008 * S, 1, 2.5);
    const deckPlate = markNamedPart(makeMesh('lift_deck_tread_plate', deckPlateGeo, matDeck));
    deckPlate.position.set(0, L.deckRestBotY + L.deckH - 0.024 * S, 0);
    liftPlatformOffset.add(deckPlate);
    deckPlateGeo.dispose();

    const matDeckDecal = makeCanvasDecal('mat_lift_deck_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const bw = 34;
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.rect(0, 0, w, h);
        ctx2d.rect(bw, bw, w - bw * 2, h - bw * 2);
        ctx2d.clip('evenodd');
        ctx2d.fillStyle = '#E0A426';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 28, 0);
            ctx2d.lineTo(x - h + 28, h);
            ctx2d.lineTo(x - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.restore();
        ctx2d.strokeStyle = 'rgba(232, 240, 248, 0.72)';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(bw + 16, bw + 16, w - (bw + 16) * 2, h - (bw + 16) * 2);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 48, h * 0.5); ctx2d.lineTo(w * 0.5 + 48, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.5 - 48); ctx2d.lineTo(w * 0.5, h * 0.5 + 48);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EFF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04 // MAX 12T', w * 0.5, h - bw - 34, w - bw * 2 - 48);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.12 });
    mountSurfaceDecal('lift_deck_stencil', deckPlate, matDeckDecal, [(L.deckW - 0.34 * S), (L.deckD - 0.34 * S)], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: liftPlatformOffset
    });

    const bumperGeoX = makeRoundedBox(0.05 * S, 0.075 * S, L.deckD * 0.72, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const b = makeMesh(`lift_deck_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeoX, matRubber);
        b.position.set(sx * (L.deckW * 0.5 + 0.012 * S), L.deckRestBotY + L.deckH * 0.5, 0);
        liftPlatformOffset.add(b);
    }
    bumperGeoX.dispose();

    const bumperGeoZ = makeRoundedBox(L.deckW * 0.72, 0.075 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`lift_deck_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeoZ, matRubber);
        b.position.set(0, L.deckRestBotY + L.deckH * 0.5, sz * (L.deckD * 0.5 + 0.012 * S));
        liftPlatformOffset.add(b);
    }
    bumperGeoZ.dispose();

    const ibeamGeo = makeRoundedBox(L.deckW * 0.86, 0.055 * S, 0.09 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`lift_under_beam_${sz > 0 ? 'f' : 'b'}`, ibeamGeo, matFrame);
        beam.position.set(0, L.deckRestBotY + 0.012 * S, sz * 0.46 * S);
        liftPlatformOffset.add(beam);
    }
    ibeamGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.055 * S, 0.014 * S, 8, 14);
    ringGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ring = makeMesh(`lift_tiedown_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ringGeo, matSteel);
            ring.position.set(sx * (L.deckW * 0.5 - 0.16 * S), L.deckRestBotY + L.deckH + 0.008 * S, sz * (L.deckD * 0.5 - 0.16 * S));
            liftPlatformOffset.add(ring);
        }
    }
    ringGeo.dispose();

    const chockGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const chock = makeMesh(`lift_wheel_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matRubber);
        chock.position.set(sx * 0.52 * S, L.deckRestBotY + L.deckH + 0.018 * S, L.deckD * 0.5 - 0.06 * S);
        liftPlatformOffset.add(chock);
    }
    chockGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.16 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`lift_deck_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matEmissive, false);
        led.position.set(sx * (L.deckW * 0.34), L.deckRestBotY + L.deckH * 0.52, L.deckD * 0.5 + 0.018 * S);
        liftPlatformOffset.add(led);
    }
    ledStripGeo.dispose();

    // ---- 4. Coupled 4-Ram Hydraulic Telescoping Pistons ----
    const bracketGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'r'}${sx > 0 ? 'l' : 'r'}`;
            const basePt = [sx * 0.78 * S, 0.13 * S, sz * 0.46 * S];
            const deckPt = [sx * 0.20 * S, L.deckRestBotY + 0.018 * S, sz * 0.46 * S];

            const trunnion = makeMesh(`lift_piston_base_${tag}`, bracketGeo, matFrame);
            trunnion.position.set(basePt[0], basePt[1] - 0.015 * S, basePt[2]);
            animGroup.add(trunnion);

            const clevis = makeMesh(`lift_piston_clevis_${tag}`, bracketGeo, matFrame);
            clevis.position.set(deckPt[0], deckPt[1] + 0.015 * S, deckPt[2]);
            liftPlatformOffset.add(clevis);

            buildTelescopingPiston(
                `piston_${tag}`,
                animGroup, basePt,
                liftPlatformOffset, deckPt,
                [0.056 * S, 0.036 * S],
                { cylinder: matArmor, rod: matSteel },
                { embed: 0.03 * S, maxExtensionMeters: 1.08 * S, overlapRatio: 0.42 }
            );
        }
    }
    bracketGeo.dispose();

    // ---- 5. Optional Perimeter Safety Rails (hasSafetyRails) ----
    if (hasSafetyRails) {
        const postGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.05 * S], [L.rRail, 0.06 * S], [L.rRail, L.railH], [0, L.railH]], 10);
        const sideRailGeo = makeRoundedBox(L.rRail * 1.6, L.rRail * 1.6, L.deckD - 0.14 * S, 0.008 * S, 1, 2.5);
        const rearRailGeo = makeRoundedBox(L.deckW - 0.14 * S, L.rRail * 1.6, L.rRail * 1.6, 0.008 * S, 1, 2.5);
        const kickSideGeo = makeRoundedBox(0.024 * S, 0.12 * S, L.deckD - 0.16 * S, 0.006 * S, 1, 2.5);
        const kickRearGeo = makeRoundedBox(L.deckW - 0.16 * S, 0.12 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const deckTopY = L.deckRestBotY + L.deckH - 0.008 * S;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const rx = sx * (L.deckW * 0.5 - 0.07 * S);
            for (const [idx, rz] of [-L.deckD * 0.5 + 0.07 * S, 0, L.deckD * 0.5 - 0.07 * S].entries()) {
                const post = makeMesh(`lift_rail_post_${sideTag}_${idx + 1}`, postGeo, matFrame);
                post.position.set(rx, deckTopY, rz);
                liftPlatformOffset.add(post);
            }
            for (const [rIdx, hFrac] of [0.54, 0.96].entries()) {
                const bar = makeMesh(`lift_side_rail_${sideTag}_${rIdx + 1}`, sideRailGeo, matArmor);
                bar.position.set(rx, deckTopY + L.railH * hFrac, 0);
                liftPlatformOffset.add(bar);
            }
            const kick = makeMesh(`lift_side_kick_${sideTag}`, kickSideGeo, matFrame);
            kick.position.set(rx, deckTopY + 0.07 * S, 0);
            liftPlatformOffset.add(kick);
        }

        const rearZ = -L.deckD * 0.5 + 0.07 * S;
        const rearMidPost = makeMesh('lift_rail_post_rear_mid', postGeo, matFrame);
        rearMidPost.position.set(0, deckTopY, rearZ);
        liftPlatformOffset.add(rearMidPost);

        for (const [rIdx, hFrac] of [0.54, 0.96].entries()) {
            const rBar = makeMesh(`lift_rear_rail_${rIdx + 1}`, rearRailGeo, matArmor);
            rBar.position.set(0, deckTopY + L.railH * hFrac, rearZ);
            liftPlatformOffset.add(rBar);
        }
        const kickRear = makeMesh('lift_rear_kick', kickRearGeo, matFrame);
        kickRear.position.set(0, deckTopY + 0.07 * S, rearZ);
        liftPlatformOffset.add(kickRear);

        postGeo.dispose();
        sideRailGeo.dispose();
        rearRailGeo.dispose();
        kickSideGeo.dispose();
        kickRearGeo.dispose();
    }

    // ---- 6. Optional Asymmetric Control Console Pylon & Rotating Warning Beacon ----
    let pylonGroup = null;
    if (hasControlPylon) {
        pylonGroup = markNamedPart(makeGroup('lift_control_pylon_group'));
        pylonGroup.position.set(L.pylonX, 0, L.pylonZ);
        animGroup.add(pylonGroup);

        const pylonBaseGeo = makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.024 * S, 2, 2.5);
        const pylonBase = makeMesh('lift_pylon_base', pylonBaseGeo, matRubber);
        pylonBase.position.set(0, 0.07 * S, 0);
        pylonGroup.add(pylonBase);
        pylonBaseGeo.dispose();

        const conduitGeo = makeRoundedBox(0.28 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        const conduit = makeMesh('lift_pylon_conduit', conduitGeo, matFrame);
        conduit.position.set(0.16 * S, 0.08 * S, 0);
        pylonGroup.add(conduit);
        conduitGeo.dispose();

        const pylonPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.pylonH * 0.74, 0.20 * S, 0.024 * S, 2, 2.5));
        const pylonPost = makeMesh('lift_pylon_post', pylonPostGeo, matFrame);
        pylonPost.position.set(0, 0.12 * S + L.pylonH * 0.37, 0);
        pylonGroup.add(pylonPost);
        pylonPostGeo.dispose();

        const consoleHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.32 * S, 0.26 * S, 0.028 * S, 2, 2.5));
        const consoleHead = markNamedPart(makeMesh('lift_console_head', consoleHeadGeo, matArmor));
        consoleHead.position.set(0, L.pylonH - 0.06 * S, 0.02 * S);
        pylonGroup.add(consoleHead);
        consoleHeadGeo.dispose();

        const matScreenDecal = makeCanvasDecal('mat_lift_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LIFT CTRL', 24, 48, w - 48);
            const bars = Math.max(1, Math.round(liftHeight * 6));
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < bars ? glowHex : '#263242';
                ctx2d.fillRect(24 + b * 34, 74, 24, 42);
            }
            ctx2d.fillStyle = '#DCE6F0';
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText(`ELEV ${Math.round(liftHeight * 100)}%`, 24, 152, w - 48);
        }, { width: 256, height: 176, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('lift_console_screen', consoleHead, matScreenDecal, [0.24 * S, 0.16 * S], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: pylonGroup
        });

        const gaugeBodyGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.92, 0.055 * S], [0, 0.055 * S]
        ], 14);
        gaugeBodyGeo.rotateZ(Math.PI * 0.5);
        const gaugeBody = makeMesh('lift_pressure_gauge_body', gaugeBodyGeo, matSteel);
        gaugeBody.position.set(-0.16 * S, L.pylonH - 0.05 * S, 0.02 * S);
        pylonGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_lift_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141921';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
        mountSurfaceDecal('lift_pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pylonGroup
        });

        const leverStemGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.14 * S], [0.032 * S, 0.16 * S], [0.032 * S, 0.19 * S], [0, 0.20 * S]], 10);
        const lever = makeMesh('lift_control_lever', leverStemGeo, matSteel);
        lever.position.set(0.11 * S, L.pylonH + 0.08 * S, 0.02 * S);
        lever.rotation.x = 0.28;
        pylonGroup.add(lever);
        leverStemGeo.dispose();

        const beaconCollarGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.045 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]], 12);
        const beaconCollar = makeMesh('lift_beacon_collar', beaconCollarGeo, matFrame);
        beaconCollar.position.set(-0.07 * S, L.pylonH + 0.095 * S, 0.02 * S);
        pylonGroup.add(beaconCollar);
        beaconCollarGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', pylonGroup, [-0.07 * S, L.pylonH + 0.195 * S, 0.02 * S], {
            role: 'warning_beacon_rotor', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const reflectorGeo = makeRoundedBox(0.052 * S, 0.078 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        rotorPivot.add(makeMesh('lift_beacon_reflector', reflectorGeo, matRotor));
        reflectorGeo.dispose();
        const coreGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        const coreMesh = makeMesh('lift_beacon_core', coreGeo, matEmissive, false);
        coreMesh.position.set(0, 0, 0.022 * S);
        rotorPivot.add(coreMesh);
        coreGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0.066 * S, 0], [0.068 * S, 0.075 * S], [0.056 * S, 0.115 * S], [0.028 * S, 0.132 * S], [0, 0.136 * S]
        ], 14);
        const beaconDome = makeMesh('lift_beacon_dome', domeGeo, matGlass, false);
        beaconDome.position.set(-0.07 * S, L.pylonH + 0.142 * S, 0.02 * S);
        pylonGroup.add(beaconDome);
        domeGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.pumpW * 0.5 + 0.13 * S), 0.30 * S, L.pumpZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.pumpW * 0.5 + 0.13 * S), 0.30 * S, L.pumpZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', liftPlatformOffset, [-0.46 * S, L.deckRestBotY + L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', liftPlatformOffset, [0.46 * S, L.deckRestBotY + L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, pumpHousing], { name: 'col_lift_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckFrame], { name: 'col_lift_deck', type: 'box', parentNode: liftPlatformOffset, layer: 'mechanism' });
    if (pylonGroup) {
        addAutoCollider(pylonGroup, { name: 'col_lift_pylon', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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
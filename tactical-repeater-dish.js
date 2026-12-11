// Asset: tactical_repeater_dish | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Ground-locked tripod + 360° yaw + articulated dish pitch
export const meta = {
    id: 'tactical_repeater_dish',
    name: 'Tactical Repeater Dish',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'signal_relay', 'pipe_ports'],
    sceneTags: ['tactical', 'military', 'radar', 'dish', 'comms', 'repeater', 'antenna', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_sand', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        hasBaseCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Relay', values: { colorway: 'tactical_olive', accentColor: '', dishSize: 1.0, hasAuxArray: true, hasBaseCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'desert_sand', accentColor: '', dishSize: 0.85, hasAuxArray: false, hasBaseCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Long-Range Array', values: { colorway: 'tactical_olive', accentColor: '', dishSize: 1.2, hasAuxArray: true, hasBaseCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Active', values: { colorway: 'arctic_recon', accentColor: '#00E5FF', dishSize: 1.05, hasAuxArray: true, hasBaseCage: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Desert Repeater', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', dishSize: 0.95, hasAuxArray: false, hasBaseCage: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['field_generator_unit', 'tactical_radar_trailer', 'armored_comms_shelter', 'portable_signal_mast'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_sand', 'arctic_recon'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishSize = clamp(options.dishSize, 0.85, 1.2, 1.0);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const hasBaseCage = options.hasBaseCage !== undefined ? Boolean(options.hasBaseCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishSize, hasAuxArray, hasBaseCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4B5B44', dish: '#CFD5CC', steel: '#363E47', brass: '#D4A24C', rubber: '#22262C', glow: '#3FB950' },
        desert_sand: { armor: '#B59B73', dish: '#E4DAC6', steel: '#3E3A36', brass: '#C9963E', rubber: '#262422', glow: '#FF9E2C' },
        arctic_recon: { armor: '#B9C7D4', dish: '#E8EFF5', steel: '#394552', brass: '#B8C4D0', rubber: '#232A32', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        dishSize,
        hasAuxArray,
        hasBaseCage,
        plinthW: 0.78 * S,
        plinthH: 0.16 * S,
        plinthD: 0.78 * S,
        footSpan: 0.76 * S,
        footH: 0.08 * S,
        pedestalW: 0.58 * S,
        pedestalH: 0.82 * S,
        pedestalD: 0.56 * S,
        slewY: 1.04 * S,
        rSlew: 0.29 * S,
        yokeSpanX: 0.34 * S,
        trunnionLocalY: 0.42 * S,
        rDish: 0.62 * S * dishSize,
        dishDepth: 0.22 * S * dishSize,
        focalZ: 0.46 * S * dishSize,
        rHub: 0.17 * S * dishSize,
        rFeed: 0.068 * S * dishSize,
        dishTiltRad: 26 * Math.PI / 180
    });

    const matRubber = makeMat('mat_rep_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_rep_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorRotary = makeMat('mat_rep_armor_rotary', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.52, aoAxis: 'radial_y', microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDishFace = makeMat('mat_rep_dish_face', 'secondary_trim', {
        color: pal.dish, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.62, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_rep_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y', microKind: 'metal'
    });
    const matBrass = makeMat('mat_rep_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_rep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rep_armor) matByName.mat_rep_armor.color.set(p.armor);
        if (matByName.mat_rep_armor_rotary) matByName.mat_rep_armor_rotary.color.set(p.armor);
        if (matByName.mat_rep_dish_face) matByName.mat_rep_dish_face.color.set(p.dish);
        if (matByName.mat_rep_steel) matByName.mat_rep_steel.color.set(p.steel);
        if (matByName.mat_rep_brass) matByName.mat_rep_brass.color.set(p.brass);
        if (matByName.mat_rep_rubber) matByName.mat_rep_rubber.color.set(p.rubber);
        if (matByName.mat_rep_glow) {
            matByName.mat_rep_glow.color.set(g);
            setDayEmissive(matByName.mat_rep_glow, g, 0.32);
            setNightEmissive(matByName.mat_rep_glow, g, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh('rep_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, 2.5)), matSteel));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footPadGeo = makeRoundedBox(0.24 * S, L.footH, 0.24 * S, 0.02 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const fx = Math.cos(ang) * L.footSpan;
        const fz = Math.sin(ang) * L.footSpan;
        const pad = makeMesh(`rep_outrigger_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(fx, L.footH * 0.5, fz);
        pad.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(pad);

        const bolt = makeMesh(`rep_outrigger_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx, L.footH + 0.014 * S, fz);
        animGroup.add(bolt);

        makeStrutBetween(
            `rep_outrigger_arm_${i + 1}`,
            [Math.cos(ang) * 0.28 * S, L.plinthH * 0.62, Math.sin(ang) * 0.28 * S],
            [fx, L.footH * 0.65, fz],
            [0.055 * S, 0.044 * S],
            matArmor,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `rep_outrigger_brace_${i + 1}`,
            [Math.cos(ang) * 0.24 * S, L.plinthH + 0.34 * S, Math.sin(ang) * 0.24 * S],
            [fx * 0.88, L.footH + 0.01 * S, fz * 0.88],
            [0.028 * S, 0.024 * S],
            matSteel,
            { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'rep_pedestal_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.04 * S, { segments: 2, smoothness: 2.5, taper: 0.86, taperAnchor: 'bottom' })),
        matArmor
    ));
    pedestal.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.015 * S, 0);
    animGroup.add(pedestal);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.31 * S, 0], [0.32 * S, 0.03 * S], [0.29 * S, 0.075 * S], [0.27 * S, 0.11 * S], [0, 0.11 * S]
    ], 18);
    const slewCollar = markNamedPart(makeMesh('rep_slew_collar', collarGeo, matSteel));
    slewCollar.position.set(0, L.slewY - 0.10 * S, 0);
    animGroup.add(slewCollar);
    collarGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh(
        'rep_front_console',
        makeRecessedPanel(0.34 * S, 0.28 * S, 0.09 * S, 0.032 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
        matSteel
    ));
    consoleHousing.position.set(0, L.plinthH + 0.44 * S, L.pedestalD * 0.48 + 0.032 * S);
    animGroup.add(consoleHousing);

    const matScreen = makeCanvasDecal('mat_rep_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1418';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A3A';
        ctx2d.lineWidth = 2;
        for (let g = 1; g < 6; g++) {
            const gx = (w / 6) * g;
            const gy = (h / 6) * g;
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 20; x <= w - 20; x += 8) {
            const t = (x - 20) / (w - 40);
            const y = h * 0.56 - Math.sin(t * Math.PI * 5) * h * 0.22 * Math.sin(t * Math.PI);
            if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LINK 98.4%', 22, 42, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('RPT-04 // CH-7', 22, h - 22, w - 44);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('rep_console_display', consoleHousing, matScreen, [0.25 * S, 0.19 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const consoleGlass = makeMesh('rep_console_glass', makeRoundedBox(0.26 * S, 0.20 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlass, false);
    consoleGlass.position.set(0, L.plinthH + 0.44 * S, L.pedestalD * 0.48 + 0.072 * S);
    animGroup.add(consoleGlass);

    const finGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rep_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.plinthH + 0.42 * S + f * 0.08 * S, -L.pedestalD * 0.47 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const junctionBox = markNamedPart(makeMesh('rep_rear_junction_box', makeRoundedBox(0.38 * S, 0.24 * S, 0.14 * S, 0.02 * S, 2, 2.5), matSteel));
    junctionBox.position.set(0, L.plinthH + 0.18 * S, -L.pedestalD * 0.48 - 0.05 * S);
    animGroup.add(junctionBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.026 * S], [0.048 * S, 0.026 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const port = makeMesh(`rep_cable_port_${idx === 0 ? 'a' : 'b'}`, flangeGeo, matBrass);
        port.position.set(sx * 0.11 * S, L.plinthH + 0.18 * S, -L.pedestalD * 0.48 - 0.11 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const batteryPack = markNamedPart(makeMesh('rep_side_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.42 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matArmor));
    batteryPack.position.set(-L.pedestalW * 0.5 - 0.075 * S, L.plinthH + 0.28 * S, 0.02 * S);
    animGroup.add(batteryPack);

    const batteryStrip = makeMesh('rep_battery_charge_bar', makeRoundedBox(0.018 * S, 0.18 * S, 0.042 * S, 0.005 * S, 1, 2.5), matGlow, false);
    batteryStrip.position.set(-L.pedestalW * 0.5 - 0.175 * S, L.plinthH + 0.34 * S, 0.02 * S);
    animGroup.add(batteryStrip);

    const claspGeo = makeRoundedBox(0.032 * S, 0.07 * S, 0.045 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-0.10, 0.10]) {
        const clasp = makeMesh(`rep_battery_clasp_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        clasp.position.set(-L.pedestalW * 0.5 - 0.165 * S, L.plinthH + 0.15 * S, 0.02 * S + sz * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    if (L.hasBaseCage) {
        const postX = L.pedestalW * 0.5 + 0.10 * S;
        const postZ = L.pedestalD * 0.5 + 0.10 * S;
        const railYLow = L.plinthH + 0.16 * S;
        const railYTop = L.plinthH + 0.62 * S;
        const railPts = [
            [postX, railYTop, postZ],
            [postX, railYTop, -postZ],
            [-postX, railYTop, -postZ]
        ];
        for (let r = 0; r < railPts.length; r++) {
            const p = railPts[r];
            makeStrutBetween(`rep_cage_post_${r + 1}`, [p[0], railYLow, p[2]], p, 0.022 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`rep_cage_foot_${r + 1}`, [p[0], railYLow, p[2]], [p[0] * 0.62, railYLow, p[2] * 0.62], 0.020 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }
        makeStrutBetween('rep_cage_bar_side', railPts[0], railPts[1], 0.022 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('rep_cage_bar_rear', railPts[1], railPts[2], 0.022 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.45), 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('rep_slew_ring_gear', slewGearGeo, matBrass));
    slewGear.position.set(0, 0.032 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const turntableDeck = markNamedPart(makeMesh(
        'rep_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.62 * S, 0.03 * S, 2, 2.5)),
        matArmorRotary
    ));
    turntableDeck.position.set(0, 0.11 * S, -0.02 * S);
    turretYaw.add(turntableDeck);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trunnionLocalY + 0.04 * S, 0.22 * S, 0.022 * S, { segments: 2, smoothness: 2.5, taper: 0.78, taperAnchor: 'bottom' }));
    const capGeo = makeLatheProfile([
        [0, -0.04 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.04 * S], [0.065 * S, 0.06 * S], [0, 0.06 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`rep_yoke_arm_${tag}`, yokeArmGeo, matSteel));
        arm.position.set(sgn * L.yokeSpanX, 0.14 * S + (L.trunnionLocalY * 0.5), 0.02 * S);
        turretYaw.add(arm);

        const cap = makeMesh(`rep_trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeSpanX + 0.055 * S), L.trunnionLocalY + 0.10 * S, 0.02 * S);
        turretYaw.add(cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    const counterweight = markNamedPart(makeMesh('rep_rear_counterweight', makeRoundedBox(0.46 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5), matSteel));
    counterweight.position.set(0, 0.24 * S, -0.26 * S);
    turretYaw.add(counterweight);

    const beaconBase = makeMesh('rep_beacon_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.040 * S, 0.05 * S], [0, 0.05 * S]], 10), matSteel);
    beaconBase.position.set(0.16 * S, 0.34 * S, -0.26 * S);
    const beaconDome = makeMesh('rep_status_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.16 * S, 0.395 * S, -0.26 * S);
    turretYaw.add(beaconBase, beaconDome);

    const whipMast = makeMesh('rep_whip_antenna', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.08 * S], [0.008 * S, 0.58 * S], [0, 0.60 * S]], 8), matSteel);
    whipMast.position.set(-0.18 * S, 0.34 * S, -0.28 * S);
    turretYaw.add(whipMast);

    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY + 0.10 * S, 0.02 * S], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const dishHost = makeOffsetGroup(pitchPivot, 'dish_tilt_offset', { rot: [-L.dishTiltRad, 0, 0] });

    const cradleAxle = makeMesh('rep_trunnion_axle', makeLatheProfile([[0, -L.yokeSpanX], [0.052 * S, -L.yokeSpanX], [0.052 * S, L.yokeSpanX], [0, L.yokeSpanX]], 12), matSteel);
    cradleAxle.rotation.z = Math.PI * 0.5;
    dishHost.add(cradleAxle);

    const dishPairs = [
        [0, -0.05 * S],
        [L.rDish * 0.28, -0.045 * S],
        [L.rDish * 0.56, L.dishDepth * 0.20],
        [L.rDish * 0.84, L.dishDepth * 0.58],
        [L.rDish, L.dishDepth],
        [L.rDish * 1.02, L.dishDepth + 0.032 * S],
        [L.rDish * 0.96, L.dishDepth + 0.032 * S],
        [L.rDish * 0.78, L.dishDepth * 0.62],
        [L.rDish * 0.48, L.dishDepth * 0.24],
        [L.rDish * 0.18, 0.035 * S],
        [0, 0.025 * S]
    ];
    const dishGeo = makeLatheProfile(dishPairs, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishShell = markNamedPart(makeMesh('rep_parabolic_dish', dishGeo, matDishFace));
    dishShell.position.set(0, 0, 0.09 * S);
    dishHost.add(dishShell);
    dishGeo.dispose();

    const rearHubGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rHub * 0.88, -0.18 * S], [L.rHub, -0.14 * S], [L.rHub, 0.02 * S], [0, 0.02 * S]
    ], 18);
    rearHubGeo.rotateX(Math.PI * 0.5);
    const rearHub = markNamedPart(makeMesh('rep_transceiver_hub', rearHubGeo, matArmorRotary));
    rearHub.position.set(0, 0, 0.04 * S);
    dishHost.add(rearHub);
    rearHubGeo.dispose();

    const matDial = makeCanvasDecal('mat_rep_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TX-OK', w * 0.5, h * 0.54, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const dialDiam = L.rHub * 1.48;
    mountSurfaceDecal('rep_rear_status_dial', rearHub, matDial, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dishHost
    });

    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        makeStrutBetween(
            `rep_dish_rib_${k + 1}`,
            [Math.cos(a) * L.rHub * 0.72, Math.sin(a) * L.rHub * 0.72, 0.02 * S],
            [Math.cos(a) * L.rDish * 0.88, Math.sin(a) * L.rDish * 0.88, 0.07 * S + L.dishDepth * 0.62],
            [0.024 * S, 0.018 * S],
            matSteel,
            { embed: 0.02 * S, radialSeg: 6, parent: dishHost }
        );
    }

    if (L.hasBaseCage) {
        const cowl = markNamedPart(makeMesh('rep_rear_weather_cowl', makeRoundedBox(L.rHub * 2.15, L.rHub * 0.75, 0.20 * S, 0.02 * S, 2, 2.5), matSteel));
        cowl.position.set(0, L.rHub * 0.82, -0.05 * S);
        dishHost.add(cowl);
    }

    const feedGeo = makeLatheProfile([
        [0, 0], [L.rFeed * 1.15, 0], [L.rFeed * 1.15, 0.09 * S], [L.rFeed * 0.68, 0.14 * S],
        [L.rFeed * 0.62, L.focalZ - 0.12 * S], [L.rFeed * 1.35, L.focalZ - 0.04 * S],
        [L.rFeed * 1.35, L.focalZ + 0.03 * S], [L.rFeed * 0.95, L.focalZ + 0.06 * S], [0, L.focalZ + 0.06 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedhorn = markNamedPart(makeMesh('rep_feedhorn_emitter', feedGeo, matBrass));
    feedhorn.position.set(0, 0, 0.10 * S);
    dishHost.add(feedhorn);
    feedGeo.dispose();

    const feedTip = makeMesh('rep_feedhorn_core', new THREE.SphereGeometry(L.rFeed * 0.78, 12, 10), matGlow, false);
    feedTip.position.set(0, 0, 0.10 * S + L.focalZ + 0.045 * S);
    dishHost.add(feedTip);

    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        makeStrutBetween(
            `rep_feed_strut_${s + 1}`,
            [Math.cos(ang) * L.rDish * 0.86, Math.sin(ang) * L.rDish * 0.86, 0.09 * S + L.dishDepth * 0.78],
            [Math.cos(ang) * L.rFeed * 0.95, Math.sin(ang) * L.rFeed * 0.95, 0.10 * S + L.focalZ - 0.02 * S],
            [0.017 * S, 0.015 * S],
            matSteel,
            { embed: 0.022 * S, radialSeg: 6, parent: dishHost }
        );
    }

    if (L.hasAuxArray) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.10 * S, 0.02 * S, 2, 2.5));
        const faceGeo = makeRoundedBox(0.10 * S, 0.28 * S, 0.02 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * (L.rDish + 0.09 * S);
            makeStrutBetween(
                `rep_aux_bracket_${tag}`,
                [sgn * L.rDish * 0.76, 0, 0.10 * S + L.dishDepth * 0.35],
                [podX, 0, 0.16 * S + L.dishDepth * 0.35],
                0.026 * S,
                matSteel,
                { embed: 0.025 * S, radialSeg: 8, parent: dishHost }
            );
            const pod = markNamedPart(makeMesh(`rep_aux_relay_pod_${tag}`, podGeo, matArmorRotary));
            pod.position.set(podX, 0, 0.16 * S + L.dishDepth * 0.35);
            dishHost.add(pod);

            const face = makeMesh(`rep_aux_relay_face_${tag}`, faceGeo, matDishFace);
            face.position.set(podX, 0, 0.21 * S + L.dishDepth * 0.35);
            dishHost.add(face);
        }
        podGeo.dispose();
        faceGeo.dispose();

        const trackerBody = markNamedPart(makeMesh('rep_optical_tracker', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.02 * S, 2, 2.5), matSteel));
        trackerBody.position.set(0.18 * S, L.rDish * 0.84, 0.12 * S + L.dishDepth * 0.55);
        const trackerLens = makeMesh('rep_tracker_lens', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.03 * S, 12), matGlass, false);
        trackerLens.rotation.x = Math.PI * 0.5;
        trackerLens.position.set(0.18 * S, L.rDish * 0.84, 0.20 * S + L.dishDepth * 0.55);
        dishHost.add(trackerBody, trackerLens);
    }

    buildTelescopingPiston(
        'elevation_piston',
        turretYaw, [0, 0.16 * S, -0.22 * S],
        dishHost, [0, -0.22 * S, -0.08 * S],
        [0.034 * S, 0.020 * S],
        { cylinder: matSteel, rod: matBrass },
        { embed: 0.02 * S, maxStrokeRatio: 0.45 }
    );

    addSocket('turret_muzzle', dishHost, [0, 0, 0.10 * S + L.focalZ + 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.11 * S, L.plinthH + 0.18 * S, -L.pedestalD * 0.48 - 0.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.11 * S, L.plinthH + 0.18 * S, -L.pedestalD * 0.48 - 0.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestal, junctionBox, batteryPack], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dishShell, rearHub, feedhorn], { name: 'col_dish_assembly', type: 'box', parentNode: dishHost, layer: 'mechanism' });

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
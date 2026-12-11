// Asset: harbor_crane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Stylized dockside portal jib crane with 360-deg slewing turret, luffing boom, hydraulic pistons & cargo hook

export const meta = {
    id: 'harbor_crane',
    name: 'Harbor Crane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cargo_hoist', 'articulated_boom'],
    sceneTags: ['harbor', 'crane', 'port', 'dock', 'machinery', 'industrial', 'cargo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_yellow', options: ['port_yellow', 'maritime_red', 'harbor_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomAngleDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 55, step: 5 },
        hasCargoBundle: { type: 'boolean', group: 'structure', default: true },
        hasRadarMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Port Yellow Dock Crane',
            values: { colorway: 'port_yellow', accentColor: '', boomAngleDeg: 32, hasCargoBundle: true, hasRadarMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Crane',
            values: { colorway: 'harbor_blue', accentColor: '', boomAngleDeg: 20, hasCargoBundle: false, hasRadarMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Maritime Crane',
            values: { colorway: 'maritime_red', accentColor: '', boomAngleDeg: 48, hasCargoBundle: true, hasRadarMast: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Cargo Hoist',
            values: { colorway: 'port_yellow', accentColor: '#FF9E2C', boomAngleDeg: 40, hasCargoBundle: true, hasRadarMast: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Harbor Blue Empty Hook',
            values: { colorway: 'harbor_blue', accentColor: '#00E5FF', boomAngleDeg: 25, hasCargoBundle: false, hasRadarMast: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shipping_container_stack', 'harbor_tugboat', 'dockside_cargo_forklift', 'port_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_yellow', 'maritime_red', 'harbor_blue'], 'port_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomAngleDeg = clamp(options.boomAngleDeg, 15, 55, 32);
    const hasCargoBundle = options.hasCargoBundle !== undefined ? Boolean(options.hasCargoBundle) : true;
    const hasRadarMast = options.hasRadarMast !== undefined ? Boolean(options.hasRadarMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomAngleDeg, hasCargoBundle, hasRadarMast, nightMode, scale: S });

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
        port_yellow: { primary: '#E8A825', frame: '#363D47', concrete: '#6A717B', wood: '#9C6B3F', glow: '#FF9E2C', unitCode: 'PORT-07' },
        maritime_red: { primary: '#C93B4B', frame: '#323842', concrete: '#6D747E', wood: '#8D5E36', glow: '#FF9E2C', unitCode: 'DOCK-12' },
        harbor_blue: { primary: '#2F6FD6', frame: '#343B46', concrete: '#6E7682', wood: '#9C6B3F', glow: '#00E5FF', unitCode: 'QUAY-04' }
    };
    const pal = PALETTES[colorway] || PALETTES.port_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railHalfX: 1.04 * S,
        railLen: 2.52 * S,
        plinthH: 0.14 * S,
        railH: 0.08 * S,
        rBogieWheel: 0.105 * S,
        bogieZ: 0.78 * S,
        portalDeckY: 1.56 * S,
        portalW: 1.64 * S,
        portalH: 0.20 * S,
        slewY: 1.90 * S,
        rSlewGear: 0.58 * S,
        boomPivotY: 0.42 * S,
        boomPivotZ: 0.56 * S,
        boomLen: 2.85 * S,
        boomAngleRad: (boomAngleDeg * Math.PI) / 180,
        rWinchDrum: 0.16 * S,
        rSheave: 0.15 * S,
        rGaugeDial: 0.115 * S,
        cableLen: 1.38 * S,
        hasCargoBundle,
        hasRadarMast
    });

    const sm = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.38, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_crane_wheel', 'metal_hardware', {
        color: '#8C97A4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matConcrete = makeMat('mat_crane_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matWood = makeMat('mat_crane_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#22262E';
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.65, h);
            ctx2d.lineTo(x - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#181B22';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 192, roughness: 0.50, metalness: 0.08, transparent: false });

    const matUnitBadge = makeCanvasDecal('mat_crane_unit_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222730';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.unitCode, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171B23';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_concrete) matByName.mat_crane_concrete.color.set(p.concrete);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.35);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
        if (matByName.mat_crane_gauge) {
            setDayEmissive(matByName.mat_crane_gauge, g, 0.22);
            setNightEmissive(matByName.mat_crane_gauge, g, 1.15);
        }
    });

    // ---- 1. Portal Rail Base & Bogie Trucks ----
    const plinthGeo = makeRoundedBox(0.42 * S, L.plinthH, L.railLen, 0.025 * S, 2, sm);
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.railH, L.railLen - 0.08 * S, 0.015 * S, 1, sm));
    const bumperGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, sm);
    const bogieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.56 * S, 0.03 * S, 2, sm));
    const bogieWheelGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rBogieWheel, -0.055 * S], [L.rBogieWheel, -0.025 * S],
        [L.rBogieWheel * 1.16, -0.025 * S], [L.rBogieWheel * 1.16, 0.025 * S],
        [L.rBogieWheel, 0.025 * S], [L.rBogieWheel, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const wheelY = L.plinthH + L.railH + L.rBogieWheel - 0.012 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const plinth = markNamedPart(makeMesh(`crane_rail_plinth_${sideTag}`, plinthGeo, matConcrete));
        plinth.position.set(sx * L.railHalfX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const railBeam = makeMesh(`crane_rail_beam_${sideTag}`, railBeamGeo, matChrome);
        railBeam.position.set(sx * L.railHalfX, L.plinthH + L.railH * 0.5 - 0.01 * S, 0);
        animGroup.add(railBeam);

        for (const sz of [-1, 1]) {
            const endTag = sz > 0 ? 'f' : 'b';
            const bumper = makeMesh(`crane_rail_bumper_${sideTag}_${endTag}`, bumperGeo, matPrimary);
            bumper.position.set(sx * L.railHalfX, L.plinthH + 0.08 * S, sz * (L.railLen * 0.5 - 0.11 * S));
            animGroup.add(bumper);

            const bogie = makeMesh(`crane_bogie_${sideTag}_${endTag}`, bogieGeo, matFrame);
            bogie.position.set(sx * L.railHalfX, wheelY + 0.11 * S, sz * L.bogieZ);
            animGroup.add(bogie);

            for (const wOff of [-0.17 * S, 0.17 * S]) {
                const wh = makeMesh(`crane_bogie_wheel_${sideTag}_${endTag}_${wOff > 0 ? '1' : '2'}`, bogieWheelGeo, matWheel);
                wh.rotation.z = Math.PI * 0.5;
                wh.position.set(sx * L.railHalfX, wheelY, sz * L.bogieZ + wOff);
                animGroup.add(wh);
            }
        }
    }
    plinthGeo.dispose();
    railBeamGeo.dispose();
    bumperGeo.dispose();
    bogieGeo.dispose();
    bogieWheelGeo.dispose();

    // Portal Deck, 4 Splayed Legs, Cross-Bracing & Slew Pedestal
    const portalDeck = markNamedPart(makeMesh('crane_portal_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.portalW, L.portalH, L.portalW, 0.04 * S, 2, sm)), matPrimary));
    portalDeck.position.set(0, L.portalDeckY, 0);
    animGroup.add(portalDeck);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`crane_portal_leg_${tag}`,
                [sx * L.railHalfX, wheelY + 0.15 * S, sz * L.bogieZ],
                [sx * 0.62 * S, L.portalDeckY - 0.03 * S, sz * 0.60 * S],
                [0.105 * S, 0.095 * S], matPrimary, { embed: 0.045 * S, radialSeg: 8, parent: animGroup });
        }
    }
    for (const sx of [-1, 1]) {
        makeStrutBetween(`crane_portal_tie_z_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.85 * S, 0.90 * S, -0.70 * S], [sx * 0.85 * S, 0.90 * S, 0.70 * S],
            0.055 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
    }
    for (const sz of [-1, 1]) {
        makeStrutBetween(`crane_portal_tie_x_${sz > 0 ? 'f' : 'b'}`,
            [-0.84 * S, 0.98 * S, sz * 0.69 * S], [0.84 * S, 0.98 * S, sz * 0.69 * S],
            0.052 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
    }

    // Quay Power Conduit Junction Box on -X Rear Plinth (outside turret sweep)
    const conduitBox = makeMesh('crane_power_junction', makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.025 * S, 1, sm), matFrame);
    conduitBox.position.set(-L.railHalfX - 0.08 * S, L.plinthH + 0.15 * S, 0);
    animGroup.add(conduitBox);

    const slewPedestal = makeMesh('crane_slew_pedestal', makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.64 * S, 0.05 * S], [0.56 * S, 0.09 * S], [0.56 * S, 0.22 * S], [0, 0.22 * S]
    ], 18), matFrame);
    slewPedestal.position.set(0, L.portalDeckY + L.portalH * 0.5 - 0.02 * S, 0);
    animGroup.add(slewPedestal);

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlewGear, L.rSlewGear * 0.86, 0.48), 0.08 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matChrome));
    slewGear.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const deckBoltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, sm);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2;
        const bolt = makeMesh(`crane_slew_bolt_${b + 1}`, deckBoltGeo, matChrome);
        bolt.position.set(Math.cos(ang) * 0.60 * S, L.portalDeckY + L.portalH * 0.5 + 0.018 * S, Math.sin(ang) * 0.60 * S);
        animGroup.add(bolt);
    }
    deckBoltGeo.dispose();

    // ---- 2. 360-Deg Slewing Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('crane_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.16 * S, 1.92 * S, 0.04 * S, 2, sm)), matFrame));
    turretDeck.position.set(0, 0.08 * S, -0.06 * S);
    turretYaw.add(turretDeck);

    const machineHouse = markNamedPart(makeMesh('crane_machinery_house', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.82 * S, 1.18 * S, 0.05 * S, 2, sm)), matPrimary));
    machineHouse.position.set(-0.18 * S, 0.55 * S, -0.26 * S);
    turretYaw.add(machineHouse);

    // Side Recessed Louver Bays
    const louverGeo = makeRecessedPanel(0.08 * S, 0.36 * S, 0.62 * S, 0.04 * S, 0.04 * S, 0.012 * S, { upAxis: '-x' });
    const louverL = makeMesh('crane_house_louver_r', louverGeo, matFrame);
    louverL.position.set(-0.67 * S, 0.58 * S, -0.34 * S);
    turretYaw.add(louverL);
    louverGeo.dispose();

    // Circular Pressure Gauge Dial on -X House Side
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [L.rGaugeDial * 1.14, 0], [L.rGaugeDial * 1.14, 0.055 * S], [L.rGaugeDial, 0.065 * S], [0, 0.065 * S]], 16);
    gaugeHousingGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('crane_gauge_bezel', gaugeHousingGeo, matChrome);
    gaugeHousing.position.set(-0.64 * S, 0.60 * S, 0.12 * S);
    turretYaw.add(gaugeHousing);
    gaugeHousingGeo.dispose();
    mountSurfaceDecal('crane_pressure_gauge_face', gaugeHousing, matGaugeDecal, [L.rGaugeDial * 1.76, L.rGaugeDial * 1.76], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Rear Heavy Counterweight Block + Hazard Chevron Decal
    const counterweight = markNamedPart(makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.54 * S, 0.44 * S, 0.045 * S, 2, sm)), matConcrete));
    counterweight.position.set(0, 0.42 * S, -0.96 * S);
    turretYaw.add(counterweight);
    mountSurfaceDecal('crane_counterweight_hazard', counterweight, matHazardDecal, [1.18 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretYaw
    });

    // Rear Asymmetric Exhaust Stack (-X side of Machinery House)
    const exhaustGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.44 * S], [0.088 * S, 0.48 * S], [0.088 * S, 0.54 * S], [0, 0.54 * S]], 12);
    const exhaust = makeMesh('crane_exhaust_stack', exhaustGeo, matFrame);
    exhaust.position.set(-0.46 * S, 0.90 * S, -0.68 * S);
    turretYaw.add(exhaust);
    exhaustGeo.dispose();

    // Operator Cab (Asymmetric +X Side)
    const cabBody = markNamedPart(makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.80 * S, 0.88 * S, 0.045 * S, 2, sm)), matPrimary));
    cabBody.position.set(0.62 * S, 0.54 * S, 0.34 * S);
    turretYaw.add(cabBody);

    const cabFrontGlass = makeMesh('crane_cab_front_glass', makeRoundedBox(0.46 * S, 0.38 * S, 0.04 * S, 0.012 * S, 1, sm), matGlass, false);
    cabFrontGlass.position.set(0.62 * S, 0.64 * S, 0.77 * S);
    const cabSideGlass = makeMesh('crane_cab_side_glass', makeRoundedBox(0.04 * S, 0.36 * S, 0.52 * S, 0.012 * S, 1, sm), matGlass, false);
    cabSideGlass.position.set(0.90 * S, 0.64 * S, 0.40 * S);
    const cabVisor = makeMesh('crane_cab_visor', makeRoundedBox(0.62 * S, 0.055 * S, 0.22 * S, 0.015 * S, 1, sm), matFrame);
    cabVisor.position.set(0.62 * S, 0.89 * S, 0.82 * S);
    cabVisor.rotation.x = 0.16;
    turretYaw.add(cabFrontGlass, cabSideGlass, cabVisor);

    mountSurfaceDecal('crane_unit_badge', cabBody, matUnitBadge, [0.40 * S, 0.20 * S], {
        face: '+x', offsetUV: [0.04 * S, -0.18 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretYaw
    });

    const beaconBase = makeMesh('crane_cab_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.06 * S, 0.04 * S], [0, 0.04 * S]], 10), matFrame);
    beaconBase.position.set(0.62 * S, 0.93 * S, 0.48 * S);
    const cabBeacon = makeMesh('crane_cab_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    cabBeacon.position.set(0.62 * S, 1.00 * S, 0.48 * S);
    turretYaw.add(beaconBase, cabBeacon);

    // A-Frame Crown Tower & Spinning Winch Drum (rotor_pivot)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`crane_aframe_front_${tag}`,
            [sx * 0.24 * S, 0.86 * S, 0.10 * S], [sx * 0.18 * S, 1.56 * S, -0.10 * S],
            0.052 * S, matPrimary, { embed: 0.04 * S, radialSeg: 8, parent: turretYaw });
        makeStrutBetween(`crane_aframe_back_${tag}`,
            [sx * 0.28 * S, 0.86 * S, -0.70 * S], [sx * 0.18 * S, 1.56 * S, -0.10 * S],
            0.048 * S, matPrimary, { embed: 0.04 * S, radialSeg: 8, parent: turretYaw });
    }
    const aframeCrown = makeMesh('crane_aframe_crown', makeRoundedBox(0.52 * S, 0.14 * S, 0.22 * S, 0.025 * S, 1, sm), matFrame);
    aframeCrown.position.set(0, 1.58 * S, -0.10 * S);
    turretYaw.add(aframeCrown);

    const winchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 1.08 * S, -0.18 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rWinchDrum * 1.24, -0.22 * S], [L.rWinchDrum * 1.24, -0.18 * S],
        [L.rWinchDrum, -0.18 * S], [L.rWinchDrum, 0.18 * S],
        [L.rWinchDrum * 1.24, 0.18 * S], [L.rWinchDrum * 1.24, 0.22 * S], [0, 0.22 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matWheel)));
    drumGeo.dispose();

    // Optional Roof Radar & Floodlight Mast (Asymmetric Structure Knob)
    if (L.hasRadarMast) {
        const mastPost = makeMesh('crane_radar_mast_post', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.042 * S, 0.62 * S], [0, 0.62 * S]
        ], 10), matFrame);
        mastPost.position.set(-0.48 * S, 0.92 * S, -0.06 * S);
        turretYaw.add(mastPost);

        const floodHousing = makeMesh('crane_floodlight_pod', makeRoundedBox(0.24 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, sm), matFrame);
        floodHousing.position.set(-0.48 * S, 1.38 * S, 0.02 * S);
        const floodLens = makeMesh('crane_floodlight_lens', makeRoundedBox(0.18 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, sm), matGlow, false);
        floodLens.position.set(-0.48 * S, 1.38 * S, 0.08 * S);
        turretYaw.add(floodHousing, floodLens);

        const radarPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [-0.48 * S, 1.56 * S, -0.06 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarBar = makeMesh('crane_radar_scanner', makeRoundedBox(0.46 * S, 0.07 * S, 0.08 * S, 0.02 * S, 1, sm), matChrome);
        radarPivot.add(radarBar);
    }

    // ---- 3. Articulated Luffing Boom (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 20] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomAngleRad, 0, 0] });

    const boomRoot = markNamedPart(makeMesh('crane_boom_root', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.28 * S, 0.34 * S, 0.035 * S, 2, sm)), matFrame));
    boomRoot.position.set(0, 0, 0.06 * S);
    boomOffset.add(boomRoot);

    // Tapered 3-Chord Lattice Jib Boom
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`crane_boom_chord_${tag}`,
            [sx * 0.21 * S, -0.08 * S, 0.12 * S], [sx * 0.13 * S, -0.04 * S, L.boomLen],
            [0.048 * S, 0.038 * S], matPrimary, { embed: 0.04 * S, radialSeg: 8, parent: boomOffset });
    }
    makeStrutBetween('crane_boom_top_chord',
        [0, 0.16 * S, 0.12 * S], [0, 0.11 * S, L.boomLen],
        [0.046 * S, 0.036 * S], matPrimary, { embed: 0.04 * S, radialSeg: 8, parent: boomOffset });

    const bayCount = 5;
    for (let i = 0; i < bayCount; i++) {
        const t0 = 0.10 + (i / bayCount) * 0.84;
        const t1 = 0.10 + ((i + 1) / bayCount) * 0.84;
        const z0 = t0 * L.boomLen;
        const z1 = t1 * L.boomLen;
        const x0 = (0.21 - 0.08 * t0) * S;
        const x1 = (0.21 - 0.08 * t1) * S;
        const yBot0 = (-0.08 + 0.04 * t0) * S;
        const yBot1 = (-0.08 + 0.04 * t1) * S;
        const yTop0 = (0.16 - 0.05 * t0) * S;
        const yTop1 = (0.16 - 0.05 * t1) * S;

        makeStrutBetween(`crane_boom_cross_${i + 1}`, [-x0, yBot0, z0], [x0, yBot0, z0], 0.026 * S, matFrame, { embed: 0.025 * S, radialSeg: 6, parent: boomOffset });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`crane_boom_diag_${sx > 0 ? 'l' : 'r'}_${i + 1}`,
                [sx * x0, yBot0, z0], [0, yTop1, z1],
                0.024 * S, matFrame, { embed: 0.025 * S, radialSeg: 6, parent: boomOffset });
        }
        if (i === bayCount - 1) {
            makeStrutBetween('crane_boom_cross_end', [-x1, yBot1, z1], [x1, yBot1, z1], 0.026 * S, matFrame, { embed: 0.025 * S, radialSeg: 6, parent: boomOffset });
        }
    }

    // Boom Tip Head & Sheave Pulley
    const boomHead = markNamedPart(makeMesh('crane_boom_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.26 * S, 0.03 * S, 2, sm)), matFrame));
    boomHead.position.set(0, 0.04 * S, L.boomLen + 0.04 * S);
    boomOffset.add(boomHead);

    const sheaveGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rSheave, -0.045 * S], [L.rSheave * 0.84, 0], [L.rSheave, 0.045 * S], [0, 0.045 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveWheel = makeMesh('crane_tip_sheave', sheaveGeo, matWheel);
    sheaveWheel.position.set(0, -0.02 * S, L.boomLen + 0.06 * S);
    boomOffset.add(sheaveWheel);
    sheaveGeo.dispose();

    // Coupled Hydraulic Luffing Pistons (look_at_pair)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(`luff_piston_${tag}`,
            turretYaw, [sx * 0.20 * S, 0.20 * S, 0.80 * S],
            boomOffset, [sx * 0.19 * S, -0.06 * S, 0.96 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 0.85 }
        );
    }

    // ---- 4. Hoist Cable, Hook Block & Optional Cargo Bundle ----
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', boomOffset, [0, -0.02 * S, L.boomLen + 0.06 * S], {
        role: 'hook_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_offset', { rot: [L.boomAngleRad, 0, 0] });

    makeStrutBetween('crane_hoist_cable',
        [0, 0, 0], [0, -L.cableLen, 0],
        0.022 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: hookOffset });

    const hookBlock = markNamedPart(makeMesh('crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.16 * S, 0.03 * S, 2, sm)), matPrimary));
    hookBlock.position.set(0, -L.cableLen - 0.12 * S, 0);
    hookOffset.add(hookBlock);

    const hookSwivel = makeMesh('crane_hook_swivel', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.045 * S, -0.09 * S], [0, -0.09 * S]
    ], 10), matChrome);
    hookSwivel.position.set(0, -L.cableLen - 0.26 * S, 0);
    hookOffset.add(hookSwivel);

    const hookCurvePts = [
        [0, -L.cableLen - 0.33 * S, 0],
        [0, -L.cableLen - 0.42 * S, 0.04 * S],
        [0, -L.cableLen - 0.51 * S, 0.09 * S],
        [0, -L.cableLen - 0.57 * S, 0.02 * S],
        [0, -L.cableLen - 0.54 * S, -0.08 * S],
        [0, -L.cableLen - 0.46 * S, -0.10 * S]
    ];
    const craneHook = markNamedPart(makeMesh('crane_forged_hook', makeTaperedTube(hookCurvePts, [0.032 * S, 0.038 * S, 0.042 * S, 0.040 * S, 0.032 * S, 0.020 * S], 18, 10), matFrame));
    hookOffset.add(craneHook);

    const hookThroatY = -L.cableLen - 0.53 * S;
    if (L.hasCargoBundle) {
        const crateY = hookThroatY - 0.54 * S;
        const crateW = 0.62 * S;
        const crateH = 0.46 * S;
        const crateD = 0.62 * S;
        const crate = markNamedPart(makeMesh('crane_cargo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.03 * S, 2, sm)), matWood));
        crate.position.set(0, crateY, 0);
        hookOffset.add(crate);

        const strapGeo = makeRoundedBox(crateW + 0.024 * S, 0.055 * S, crateD + 0.024 * S, 0.012 * S, 1, sm);
        for (const sy of [-0.14 * S, 0.14 * S]) {
            const band = makeMesh(`crane_cargo_band_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matFrame);
            band.position.set(0, crateY + sy, 0);
            hookOffset.add(band);
        }
        strapGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`crane_cargo_sling_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [0, hookThroatY + 0.02 * S, 0],
                    [sx * (crateW * 0.44), crateY + crateH * 0.46, sz * (crateD * 0.44)],
                    0.014 * S, matChrome, { embed: 0.02 * S, radialSeg: 6, parent: hookOffset });
            }
        }
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('claw_tip', hookOffset, [0, hookThroatY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('port_a', animGroup, [-L.railHalfX - 0.21 * S, L.plinthH + 0.15 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([portalDeck, slewPedestal], { name: 'col_gantry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, machineHouse, counterweight, cabBody], { name: 'col_turret_house', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomRoot, boomHead], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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
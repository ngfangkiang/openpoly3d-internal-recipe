// Asset: allied_ore_refinery_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'allied_ore_refinery_crane',
    name: 'Allied Ore Refinery Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_crane_hoist'],
    sceneTags: ['crane', 'refinery', 'ore', 'allied', 'factory', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'hazard_amber', 'arctic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasOreClaw: { type: 'boolean', group: 'structure', default: true },
        hasSideHopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Refinery Hero',
            values: { colorway: 'allied_cobalt', accentColor: '', boomLength: 1.0, hasOreClaw: true, hasSideHopper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hook Crane',
            values: { colorway: 'arctic_steel', accentColor: '', boomLength: 0.8, hasOreClaw: false, hasSideHopper: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Extended Boom',
            values: { colorway: 'allied_cobalt', accentColor: '#FF9E2C', boomLength: 1.25, hasOreClaw: true, hasSideHopper: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', boomLength: 1.05, hasOreClaw: true, hasSideHopper: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Hoist Rig',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', boomLength: 1.15, hasOreClaw: false, hasSideHopper: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'allied_ore_harvester_truck',
        'allied_ore_silo_tank',
        'allied_refinery_conveyor_bay',
        'allied_power_turbine_gen'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'hazard_amber', 'arctic_steel'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.8, 1.25, 1.0);
    const hasOreClaw = options.hasOreClaw !== undefined ? Boolean(options.hasOreClaw) : true;
    const hasSideHopper = options.hasSideHopper !== undefined ? Boolean(options.hasSideHopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasOreClaw, hasSideHopper, nightMode, scale: S });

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
        allied_cobalt: { armor: '#2B5EA8', trim: '#DCE4EC', frame: '#3A414A', brass: '#D4A24C', glow: '#00E5FF', ore: '#E5A93B' },
        hazard_amber: { armor: '#D69129', trim: '#2E333B', frame: '#383E47', brass: '#C8A456', glow: '#FF9E2C', ore: '#E5A93B' },
        arctic_steel: { armor: '#6E859C', trim: '#EBF1F6', frame: '#353C46', brass: '#B8C4D0', glow: '#38D9FF', ore: '#D99F38' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomTiltRad = 32 * Math.PI / 180;
    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        curbH: 0.10 * S,
        pedH: 0.62 * S,
        rPedBot: 0.56 * S,
        rPedTop: 0.44 * S,
        slewY: 0.96 * S,
        rSlew: 0.48 * S,
        houseW: 1.06 * S,
        houseH: 0.68 * S,
        houseD: 1.24 * S,
        boomPivotY: 0.54 * S,
        boomPivotZ: 0.22 * S,
        boomLen: 1.92 * S * boomLength,
        boomTiltRad,
        cableDrop: 0.54 * S,
        pipePortX: 0.72 * S,
        pipePortY: 0.58 * S,
        rDriveGear: 0.22 * S,
        rWinch: 0.16 * S,
        clawTipLocalY: hasOreClaw ? -0.94 * S : -0.84 * S
    });

    const matArmor = makeMat('mat_crane_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.28,
        hdrMetalness: 0.54,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.22,
        hdrMetalness: 0.48
    });
    const matFrame = makeMat('mat_crane_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: '#C2CEDB',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBrassGear = makeMat('mat_crane_brass_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matSlewRing = makeMat('mat_crane_slew_ring', 'metal_hardware', {
        color: '#9BA7B5',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matWinchDrum = makeMat('mat_crane_winch_drum', 'metal_hardware', {
        color: '#8894A2',
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matConcrete = makeMat('mat_crane_concrete', 'stone_mineral', {
        color: '#5A616D',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#262A31',
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#7CC4E8',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOre = makeMat('mat_crane_ore', 'stone_mineral', {
        color: pal.ore,
        roughness: 0.34,
        metalness: 0.44,
        hdrMetalness: 0.72,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 0.48 : 0.10,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.10,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_armor) matByName.mat_crane_armor.color.set(p.armor);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_brass_gear) matByName.mat_crane_brass_gear.color.set(p.brass);
        if (matByName.mat_crane_ore) {
            matByName.mat_crane_ore.color.set(p.ore);
            setDayEmissive(matByName.mat_crane_ore, '#FF9E2C', 0.10);
            setNightEmissive(matByName.mat_crane_ore, '#FF9E2C', 0.48);
        }
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    const matSideInsignia = makeCanvasDecal('mat_crane_insignia_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2432';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F2B830';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(22 + i * 78, h - 22);
            ctx2d.lineTo(54 + i * 78, h - 22);
            ctx2d.lineTo(74 + i * 78, h - 54);
            ctx2d.lineTo(42 + i * 78, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ALLIED RF-04', 42, h * 0.40, w - 84);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, h * 0.62, w - 84, 12);
    }, { width: 512, height: 256, roughness: 0.45 });

    const matHazardStrip = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB32E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 34, h);
            ctx2d.lineTo(i * 64 + 84, 0);
            ctx2d.lineTo(i * 64 + 50, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#15181E';
        ctx2d.fillRect(72, h * 0.24, w - 144, h * 0.52);
        ctx2d.strokeStyle = '#EAB32E';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(72, h * 0.24, w - 144, h * 0.52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION SWING', w * 0.5, h * 0.51, w - 168);
    }, { width: 512, height: 160, roughness: 0.50 });

    const matGaugeDial = makeCanvasDecal('mat_crane_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F2B830';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.8, -Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + h * 0.26, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    // ---- 1. Static Foundation Base & Refinery Pedestal (animGroup) ----
    const baseParts = [];
    const basePlinth = markNamedPart(makeMesh(
        'crane_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseParts.push(basePlinth);

    const upperCurb = makeMesh(
        'crane_base_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.18 * S, L.curbH, L.baseD - 0.18 * S, 0.03 * S, 2, 2.5)),
        matFrame
    );
    upperCurb.position.set(0, L.baseH + L.curbH * 0.5, 0);
    animGroup.add(upperCurb);
    baseParts.push(upperCurb);

    const outriggerPadGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.5);
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.024 * S, 0.06 * S], [0, 0.06 * S]], lodSeg(8, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`crane_outrigger_pad_${tag}`, outriggerPadGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.46), 0.04 * S, sz * (L.baseD * 0.46));
            animGroup.add(pad);
            baseParts.push(pad);

            const legStrut = makeStrutBetween(
                `crane_outrigger_arm_${tag}`,
                [sx * 0.44 * S, L.baseH + 0.06 * S, sz * 0.44 * S],
                [sx * (L.baseW * 0.46), 0.09 * S, sz * (L.baseD * 0.46)],
                [0.065 * S, 0.052 * S],
                matArmor,
                { embed: 0.03 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
            baseParts.push(legStrut);

            const bolt = makeMesh(`crane_anchor_bolt_${tag}`, anchorBoltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.36), L.baseH + L.curbH - 0.006 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    outriggerPadGeo.dispose();
    anchorBoltGeo.dispose();

    const pedY0 = L.baseH + L.curbH - 0.02 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedBot, 0],
        [L.rPedBot, 0.12 * S],
        [L.rPedTop + 0.05 * S, 0.18 * S],
        [L.rPedTop + 0.03 * S, L.pedH - 0.10 * S],
        [L.rPedTop + 0.08 * S, L.pedH - 0.06 * S],
        [L.rPedTop + 0.08 * S, L.pedH],
        [0, L.pedH]
    ], lodSeg(18, 12));
    const pedestal = markNamedPart(makeMesh('crane_pedestal_drum', pedGeo, matFrame));
    pedestal.position.set(0, pedY0, 0);
    animGroup.add(pedestal);
    baseParts.push(pedestal);
    pedGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.24 * S],
        [0.15 * S, 0.24 * S],
        [0.15 * S, 0.28 * S],
        [0, 0.28 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const pipePort = markNamedPart(makeMesh(`crane_slurry_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
        pipePort.rotation.z = -sgn * Math.PI * 0.5;
        pipePort.position.set(sgn * (L.rPedTop - 0.01 * S), L.pipePortY, 0);
        animGroup.add(pipePort);
    }
    flangeGeo.dispose();

    const dialCapGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.04 * S],
        [0.11 * S, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(16, 10));
    dialCapGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('crane_pressure_dial_bezel', dialCapGeo, matSteel);
    dialBezel.position.set(0, L.pipePortY + 0.04 * S, L.rPedTop + 0.03 * S);
    animGroup.add(dialBezel);
    dialCapGeo.dispose();
    mountSurfaceDecal('crane_pressure_gauge_face', dialBezel, matGaugeDial, [0.19 * S, 0.19 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    if (hasSideHopper) {
        const hopperBox = markNamedPart(makeMesh(
            'crane_ore_hopper_bin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.50 * S, 0.03 * S, 2, 2.4, 1.18)),
            matArmor
        ));
        hopperBox.position.set(-0.56 * S, L.baseH + L.curbH + 0.22 * S, 0.44 * S);
        animGroup.add(hopperBox);
        baseParts.push(hopperBox);

        const hopperRim = makeMesh(
            'crane_ore_hopper_rim',
            makeRoundedBox(0.56 * S, 0.055 * S, 0.58 * S, 0.015 * S, 1, 2.5),
            matTrim
        );
        hopperRim.position.set(-0.56 * S, L.baseH + L.curbH + 0.41 * S, 0.44 * S);
        animGroup.add(hopperRim);

        const hopperOre = makeMesh(
            'crane_hopper_ore_pile',
            makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.1, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.18, seed: 17 }),
            matOre
        );
        hopperOre.position.set(-0.56 * S, L.baseH + L.curbH + 0.40 * S, 0.44 * S);
        animGroup.add(hopperOre);

        makeStrutBetween(
            'crane_hopper_conduit',
            [-0.56 * S, L.baseH + L.curbH + 0.14 * S, 0.22 * S],
            [-0.36 * S, L.baseH + L.curbH + 0.22 * S, 0.04 * S],
            [0.055 * S, 0.055 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 2. Rotating Crane Turret (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretParts = [];
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48),
        0.10 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matSlewRing));
    slewRing.position.set(0, 0.02 * S, 0);
    turretYawPivot.add(slewRing);
    turretParts.push(slewRing);
    slewGearGeo.dispose();

    const deckPlate = makeMesh(
        'crane_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.12 * S, 0.10 * S, L.houseD + 0.14 * S, 0.025 * S, 2, 2.5)),
        matFrame
    );
    deckPlate.position.set(0, 0.10 * S, -0.06 * S);
    turretYawPivot.add(deckPlate);
    turretParts.push(deckPlate);

    const mainHouse = markNamedPart(makeMesh(
        'crane_machinery_house',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.05 * S, 2, 2.45)),
        matArmor
    ));
    mainHouse.position.set(0, 0.14 * S + L.houseH * 0.5, -0.10 * S);
    turretYawPivot.add(mainHouse);
    turretParts.push(mainHouse);

    mountSurfaceDecal('crane_insignia_r', mainHouse, matSideInsignia, [0.56 * S, 0.28 * S], {
        face: '-x',
        offsetUV: [0.06 * S, 0.04 * S],
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    const louverGeoL = makeRecessedPanel(0.06 * S, 0.30 * S, 0.42 * S, 0.035 * S, 0.03 * S, 0.008 * S, { upAxis: '+x' });
    const louverL = makeMesh('crane_intake_louver_l', louverGeoL, matFrame);
    louverL.position.set(L.houseW * 0.5 + 0.01 * S, 0.46 * S, -0.34 * S);
    turretYawPivot.add(louverL);
    louverGeoL.dispose();

    const louverGeoR = makeRecessedPanel(0.06 * S, 0.30 * S, 0.42 * S, 0.035 * S, 0.03 * S, 0.008 * S, { upAxis: '-x' });
    const louverR = makeMesh('crane_intake_louver_r', louverGeoR, matFrame);
    louverR.position.set(-L.houseW * 0.5 - 0.01 * S, 0.46 * S, -0.34 * S);
    turretYawPivot.add(louverR);
    louverGeoR.dispose();

    const roofCap = makeMesh(
        'crane_house_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW - 0.14 * S, 0.08 * S, L.houseD - 0.16 * S, 0.025 * S, 2, 2.5)),
        matTrim
    );
    roofCap.position.set(0, 0.14 * S + L.houseH + 0.035 * S, -0.12 * S);
    turretYawPivot.add(roofCap);

    const counterweight = markNamedPart(makeMesh(
        'crane_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.08 * S, 0.46 * S, 0.34 * S, 0.045 * S, 2, 2.4)),
        matFrame
    ));
    counterweight.position.set(0, 0.38 * S, -L.houseD * 0.5 - 0.20 * S);
    turretYawPivot.add(counterweight);
    turretParts.push(counterweight);

    mountSurfaceDecal('crane_counterweight_hazard', counterweight, matHazardStrip, [0.92 * S, 0.26 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    const stackGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.055 * S, 0.32 * S],
        [0.072 * S, 0.36 * S],
        [0.048 * S, 0.42 * S],
        [0, 0.42 * S]
    ], lodSeg(10, 8));
    for (const sx of [-0.24, 0.24]) {
        const stack = makeMesh(`crane_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matSteel);
        stack.position.set(sx * S, 0.14 * S + L.houseH + 0.04 * S, -0.56 * S);
        turretYawPivot.add(stack);
    }
    stackGeo.dispose();

    // Operator Cab (Asymmetric Left +X Hero Accent)
    const cabBody = markNamedPart(makeMesh(
        'crane_operator_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.62 * S, 0.64 * S, 0.045 * S, 2, 2.45)),
        matTrim
    ));
    cabBody.position.set(L.houseW * 0.5 + 0.20 * S, 0.46 * S, 0.20 * S);
    turretYawPivot.add(cabBody);
    turretParts.push(cabBody);

    const cabRoof = makeMesh(
        'crane_cab_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.07 * S, 0.70 * S, 0.02 * S, 2, 2.5)),
        matArmor
    );
    cabRoof.position.set(L.houseW * 0.5 + 0.20 * S, 0.79 * S, 0.22 * S);
    turretYawPivot.add(cabRoof);

    const cabGlass = makeMesh(
        'crane_cab_windshield',
        makeRoundedBox(0.40 * S, 0.32 * S, 0.06 * S, 0.015 * S, 1, 2.6),
        matGlass,
        false
    );
    cabGlass.position.set(L.houseW * 0.5 + 0.20 * S, 0.54 * S, 0.51 * S);
    turretYawPivot.add(cabGlass);

    const cabSideGlass = makeMesh(
        'crane_cab_side_glass',
        makeRoundedBox(0.06 * S, 0.30 * S, 0.40 * S, 0.015 * S, 1, 2.6),
        matGlass,
        false
    );
    cabSideGlass.position.set(L.houseW * 0.5 + 0.44 * S, 0.54 * S, 0.22 * S);
    turretYawPivot.add(cabSideGlass);

    const cabLamp = makeMesh('crane_cab_spotlight', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    cabLamp.position.set(L.houseW * 0.5 + 0.20 * S, 0.85 * S, 0.48 * S);
    turretYawPivot.add(cabLamp);

    const beaconBase = makeMesh(
        'crane_beacon_base',
        makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.05 * S], [0.055 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.28 * S, 0.14 * S + L.houseH + 0.07 * S, 0.14 * S);
    const beaconDome = makeMesh('crane_status_beacon', new THREE.SphereGeometry(0.065 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.28 * S, 0.14 * S + L.houseH + 0.16 * S, 0.14 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Continuous Z-axis Side Drive Gear (gear_pivot, aoAxis: 'radial_z')
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [-L.houseW * 0.5 - 0.06 * S, 0.46 * S, 0.26 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDriveGear, L.rDriveGear * 0.78, 0.46),
        0.075 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('crane_drive_gear', sideCogGeo, matBrassGear)));
    sideCogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.07 * S, -0.06 * S], [0.07 * S, 0.06 * S], [0, 0.06 * S]], 10);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_drive_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // Continuous X-axis Cable Winch Drum (rotor_pivot, aoAxis: 'radial_x')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, 0.14 * S + L.houseH + 0.20 * S, -0.22 * S], {
        role: 'winch_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const winchDrumGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rWinch * 1.28, -0.26 * S],
        [L.rWinch * 1.28, -0.21 * S],
        [L.rWinch, -0.21 * S],
        [L.rWinch, 0.21 * S],
        [L.rWinch * 1.28, 0.21 * S],
        [L.rWinch * 1.28, 0.26 * S],
        [0, 0.26 * S]
    ], lodSeg(16, 10));
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('crane_winch_drum', winchDrumGeo, matWinchDrum)));
    winchDrumGeo.dispose();

    const cheekGeo = makeRoundedBox(0.06 * S, 0.30 * S, 0.32 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`crane_winch_bracket_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.29 * S, 0.14 * S + L.houseH + 0.16 * S, -0.22 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // ---- 3. Articulated Hydraulic Crane Boom (boom_pitch_pivot -> boom_offset) ----
    const boomPitchPivot = markNamedPart(mountPivotAtLocal('boom_pitch_pivot', turretYawPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-32, 16] }
    }));
    const boomOffset = makeOffsetGroup(boomPitchPivot, 'boom_offset', { rot: [-L.boomTiltRad, 0, 0] });

    const boomTrunnion = makeMesh(
        'crane_boom_trunnion',
        makeRoundedBox(0.46 * S, 0.26 * S, 0.28 * S, 0.03 * S, 2, 2.5),
        matFrame
    );
    boomTrunnion.position.set(0, 0, 0.04 * S);
    boomOffset.add(boomTrunnion);

    const mainGirder = markNamedPart(makeMesh(
        'crane_boom_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, L.boomLen, 0.025 * S, 2, 2.45)),
        matArmor
    ));
    mainGirder.position.set(0, 0, L.boomLen * 0.5);
    boomOffset.add(mainGirder);

    const railGeo = makeRoundedBox(0.055 * S, 0.065 * S, L.boomLen * 0.92, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`crane_boom_truss_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sx * 0.16 * S, 0.12 * S, L.boomLen * 0.48);
        boomOffset.add(rail);
    }
    railGeo.dispose();

    const braceGeo = makeRoundedBox(0.36 * S, 0.045 * S, 0.065 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const zBrace = L.boomLen * (0.20 + i * 0.22);
        const brace = makeMesh(`crane_boom_cross_brace_${i + 1}`, braceGeo, matFrame);
        brace.position.set(0, 0.135 * S, zBrace);
        boomOffset.add(brace);
    }
    braceGeo.dispose();

    const headCheekGeo = makeRoundedBox(0.055 * S, 0.30 * S, 0.32 * S, 0.015 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const headCheek = makeMesh(`crane_boom_head_cheek_${sx > 0 ? 'l' : 'r'}`, headCheekGeo, matFrame);
        headCheek.position.set(sx * 0.15 * S, -0.02 * S, L.boomLen - 0.04 * S);
        boomOffset.add(headCheek);
    }
    headCheekGeo.dispose();

    const sheaveGeo = makeLatheProfile([
        [0, -0.045 * S],
        [0.14 * S, -0.045 * S],
        [0.115 * S, -0.015 * S],
        [0.115 * S, 0.015 * S],
        [0.14 * S, 0.045 * S],
        [0, 0.045 * S]
    ], lodSeg(14, 10));
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const tipSheave = makeMesh('crane_tip_sheave', sheaveGeo, matSteel);
    tipSheave.position.set(0, -0.03 * S, L.boomLen - 0.02 * S);
    boomOffset.add(tipSheave);
    sheaveGeo.dispose();

    const tipBeacon = makeMesh('crane_boom_tip_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    tipBeacon.position.set(0, 0.18 * S, L.boomLen - 0.05 * S);
    boomOffset.add(tipBeacon);

    // Coupled Hydraulic Lift Pistons (look_at_pair across turret_yaw_pivot <-> boom_offset)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_lift_piston_${tag}`,
            turretYawPivot,
            [sx * 0.24 * S, 0.22 * S, 0.48 * S],
            boomOffset,
            [sx * 0.24 * S, -0.09 * S, L.boomLen * 0.42],
            [0.050 * S, 0.032 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.025 * S, maxStrokeRatio: 1.65 }
        );
    }

    // ---- 4. Plumb-Hanging Hoist Block & Ore Grapple Claw (hoist_pivot -> hoist_offset) ----
    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', boomOffset, [0, -0.04 * S, L.boomLen - 0.02 * S], {
        role: 'hoist_pendulum',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-18, 18] }
    }));
    const hoistOffset = makeOffsetGroup(hoistPivot, 'hoist_offset', { rot: [L.boomTiltRad, 0, 0] });

    const cableGeo = makeLatheProfile([
        [0, -L.cableDrop],
        [0.018 * S, -L.cableDrop],
        [0.018 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 8);
    const hoistCable = makeMesh('crane_hoist_cable', cableGeo, matSteel);
    hoistOffset.add(hoistCable);
    cableGeo.dispose();

    const hookBlock = markNamedPart(makeMesh(
        'crane_hoist_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.16 * S, 0.025 * S, 2, 2.5)),
        matArmor
    ));
    hookBlock.position.set(0, -L.cableDrop - 0.08 * S, 0);
    hoistOffset.add(hookBlock);

    if (hasOreClaw) {
        const clawHub = makeMesh(
            'crane_claw_hub',
            makeLatheProfile([[0, -0.10 * S], [0.14 * S, -0.10 * S], [0.16 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 12),
            matFrame
        );
        clawHub.position.set(0, -L.cableDrop - 0.20 * S, 0);
        hoistOffset.add(clawHub);

        const prongPts = [
            [0.08 * S, 0, 0],
            [0.22 * S, -0.10 * S, 0],
            [0.24 * S, -0.24 * S, 0],
            [0.10 * S, -0.34 * S, 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.036 * S, 0.032 * S, 0.026 * S, 0.016 * S], 10, 6, { profile: 'rect', aspect: 0.72 });
        for (let p = 0; p < 3; p++) {
            const prong = makeMesh(`crane_grapple_prong_${p + 1}`, prongGeo, matSteel);
            prong.position.set(0, -L.cableDrop - 0.24 * S, 0);
            prong.rotation.y = (p * Math.PI * 2) / 3;
            hoistOffset.add(prong);
        }
        prongGeo.dispose();

        const oreChunk = markNamedPart(makeMesh(
            'crane_clamped_ore_chunk',
            makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.26, freq: 3.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.02, seed: 42 }),
            matOre
        ));
        oreChunk.position.set(0, -L.cableDrop - 0.42 * S, 0);
        hoistOffset.add(oreChunk);
    } else {
        const hookPts = [
            [0, 0, 0],
            [0, -0.10 * S, 0],
            [0.09 * S, -0.19 * S, 0],
            [0.06 * S, -0.28 * S, 0],
            [-0.06 * S, -0.26 * S, 0],
            [-0.08 * S, -0.18 * S, 0]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.032 * S, 0.030 * S, 0.030 * S, 0.026 * S, 0.022 * S, 0.014 * S], 14, 8, { profile: 'round' });
        const heavyHook = markNamedPart(makeMesh('crane_heavy_hook', hookGeo, matSteel));
        heavyHook.position.set(0, -L.cableDrop - 0.16 * S, 0);
        hoistOffset.add(heavyHook);
        hookGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.pipePortX, L.pipePortY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipePortX, L.pipePortY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hoistOffset, [0, L.clawTipLocalY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseParts, { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretParts, { name: 'col_crane_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(mainGirder, { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(hoistOffset, { name: 'col_crane_hoist', type: 'box', parentNode: hoistOffset, layer: 'mechanism' });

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
// Asset: music_stage_moving_head_light | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Archetype: ergonomic_furniture

export const meta = {
    id: 'music_stage_moving_head_light',
    name: 'Stage Moving Head Light',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_lighting', 'pan_tilt_fixture', 'dmx_controllable', 'concert_prop'],
    sceneTags: ['stage', 'concert', 'moving_head', 'spotlight', 'lighting', 'music_stage', 'dmx', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tour_black', options: ['tour_black', 'arena_titanium', 'festival_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headStyle: { type: 'select', group: 'structure', default: 'beam_spot', options: ['beam_spot', 'wash_matrix'] },
        hasSnootVisor: { type: 'boolean', group: 'structure', default: true },
        tiltDeg: { type: 'number', group: 'state', default: -18, min: -60, max: 60, step: 6 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Touring Beam Spot', values: { colorway: 'tour_black', accentColor: '', headStyle: 'beam_spot', hasSnootVisor: true, tiltDeg: -18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact White Beam', values: { colorway: 'festival_white', accentColor: '', headStyle: 'beam_spot', hasSnootVisor: false, tiltDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arena Wash Matrix', values: { colorway: 'arena_titanium', accentColor: '#FF3B6B', headStyle: 'wash_matrix', hasSnootVisor: true, tiltDeg: -30, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Concert Show Night', values: { colorway: 'tour_black', accentColor: '#00E5FF', headStyle: 'beam_spot', hasSnootVisor: true, tiltDeg: -24, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Wash Rig', values: { colorway: 'arena_titanium', accentColor: '#FF9E2C', headStyle: 'wash_matrix', hasSnootVisor: false, tiltDeg: 18, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['music_stage_line_array_speaker', 'music_stage_dj_booth_console', 'music_stage_truss_arch', 'music_stage_floor_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tour_black', 'arena_titanium', 'festival_white'], 'tour_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headStyle = pick(options.headStyle, ['beam_spot', 'wash_matrix'], 'beam_spot');
    const hasSnootVisor = options.hasSnootVisor !== undefined ? Boolean(options.hasSnootVisor) : true;
    const tiltDeg = clamp(options.tiltDeg, -60, 60, -18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, headStyle, hasSnootVisor, tiltDeg, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tour_black: { chassis: '#2D323A', trim: '#1F232A', metal: '#A8B4C2', brass: '#D4A24C', rubber: '#22252B', glow: '#00E5FF', badgeBg: '#191D24' },
        arena_titanium: { chassis: '#56606E', trim: '#343B46', metal: '#C6D1DC', brass: '#E0AE56', rubber: '#252930', glow: '#FF3B6B', badgeBg: '#272C35' },
        festival_white: { chassis: '#E4EAF0', trim: '#B9C4D0', metal: '#9AA7B5', brass: '#D4A24C', rubber: '#323740', glow: '#FF9E2C', badgeBg: '#2B313B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tour_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.028 * S,
        rFoot: 0.030 * S,
        baseW: 0.42 * S,
        baseH: 0.160 * S,
        baseD: 0.36 * S,
        baseBotY: 0.022 * S,
        baseMidY: 0.102 * S,
        baseTopY: 0.182 * S,
        slewH: 0.026 * S,
        rSlew: 0.112 * S,
        slewTopY: 0.206 * S,
        yokeBarW: 0.40 * S,
        yokeBarH: 0.066 * S,
        yokeBarD: 0.135 * S,
        yokeArmW: 0.056 * S,
        yokeArmD: 0.125 * S,
        yokeInnerHalfW: 0.146 * S,
        yokeArmCenterX: 0.174 * S,
        trunnionLocalY: 0.295 * S,
        rHub: 0.052 * S,
        headW: 0.254 * S,
        headH: 0.236 * S,
        headD: 0.340 * S,
        headFrontZ: 0.170 * S,
        headRearZ: -0.170 * S,
        rLens: 0.092 * S,
        rWashCell: 0.028 * S,
        tiltRad: THREE.MathUtils.degToRad(tiltDeg)
    });

    const matChassis = makeMat('mat_stage_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stage_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.10, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_stage_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_stage_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_stage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBaffle = makeMat('mat_stage_baffle', 'secondary_trim', {
        color: '#16191F', roughness: 0.84, metalness: 0.06
    });
    const matGlass = makeMat('mat_stage_glass', 'glass_clear', {
        color: '#C2F0FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeam = makeMat('mat_stage_beam', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.10 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.10, nightUseAccent: true
    });
    const matStatusLed = makeMat('mat_stage_led', 'emissive_core', {
        color: '#34F5A4', roughness: 0.16, metalness: 0.04,
        emissive: '#34F5A4', emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: '#34F5A4', dayEmissiveIntensity: 0.35,
        nightEmissive: '#34F5A4', nightEmissiveIntensity: 1.50
    });

    const matDmxScreen = makeCanvasDecal('mat_stage_dmx_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0A1019';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#244A68';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#12263A';
        ctx.fillRect(22, 22, w - 44, 54);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DMX 001', 36, 61, 210);
        ctx.fillStyle = '#34F5A4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(headStyle === 'beam_spot' ? 'BEAM 380' : 'WASH 740', 278, 58, 200);
        ctx.fillStyle = '#DCEEFF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('CH:24  5600K', 36, 126, 440);
        ctx.fillStyle = '#8FAEC8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(`TILT ${tiltDeg >= 0 ? '+' : ''}${Math.round(tiltDeg)}°  PAN 0°`, 36, 174, 440);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < 6 ? '#00E5FF' : '#243A4E';
            ctx.fillRect(36 + i * 54, 198, 42, 24);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#8CEEFF', emissiveIntensity: nightMode ? 1.30 : 0.28,
        dayEmissive: '#8CEEFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#8CEEFF', nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matYokeBadge = makeCanvasDecal('mat_stage_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText(headStyle === 'beam_spot' ? 'PRO BEAM 380R' : 'PRO WASH 740X', 34, 78, w - 68);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tour_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stage_chassis) matByName.mat_stage_chassis.color.set(p.chassis);
        if (matByName.mat_stage_trim) matByName.mat_stage_trim.color.set(p.trim);
        if (matByName.mat_stage_metal) matByName.mat_stage_metal.color.set(p.metal);
        if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
        if (matByName.mat_stage_rubber) matByName.mat_stage_rubber.color.set(p.rubber);
        if (matByName.mat_stage_beam) {
            matByName.mat_stage_beam.color.set(g);
            setDayEmissive(matByName.mat_stage_beam, g, 0.45);
            setNightEmissive(matByName.mat_stage_beam, g, 2.10);
        }
        if (matByName.mat_stage_dmx_screen) {
            setDayEmissive(matByName.mat_stage_dmx_screen, g, 0.28);
            setNightEmissive(matByName.mat_stage_dmx_screen, g, 1.30);
        }
    });

    // ---- 1. Base Chassis, Feet, Handles, DMX Front & Rear I/O ----
    const baseBody = markNamedPart(makeMesh(
        'stage_base_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, 2.45, 0.94)),
        matChassis
    ));
    baseBody.position.set(0, L.baseMidY, 0);
    animGroup.add(baseBody);

    const baseSkirt = makeMesh(
        'stage_base_skirt',
        makeRoundedBox(L.baseW + 0.014 * S, 0.032 * S, L.baseD + 0.014 * S, 0.012 * S, 2, 2.5),
        matTrim
    );
    baseSkirt.position.set(0, L.baseBotY + 0.018 * S, 0);
    animGroup.add(baseSkirt);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.006 * S], [L.rFoot * 0.82, L.footH], [0, L.footH]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`stage_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.08, 0.012 * S],
        [L.rSlew * 0.96, L.slewH], [0, L.slewH]
    ], lodSeg(20, 12));
    const slewRing = markNamedPart(makeMesh('stage_slew_deck', slewRingGeo, matMetal));
    slewRing.position.set(0, L.baseTopY - 0.004 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const dmxBay = markNamedPart(makeMesh(
        'stage_dmx_panel',
        makeRecessedPanel(0.24 * S, 0.098 * S, 0.024 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    dmxBay.position.set(0, L.baseMidY + 0.008 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(dmxBay);

    const dmxScreenPlate = makeMesh(
        'stage_dmx_screen_plate',
        makeRoundedBox(0.118 * S, 0.060 * S, 0.008 * S, 0.003 * S, 1, 2.6),
        matBaffle
    );
    dmxScreenPlate.position.set(-0.036 * S, L.baseMidY + 0.008 * S, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(dmxScreenPlate);
    mountSurfaceDecal('stage_dmx_oled_decal', dmxScreenPlate, matDmxScreen, [0.110 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const bx = 0.044 * S + (i % 2) * 0.034 * S;
        const by = L.baseMidY + (i < 2 ? 0.022 * S : -0.006 * S);
        const btn = makeMesh(`stage_dmx_btn_${i + 1}`, btnGeo, i === 3 ? matBrass : matMetal);
        btn.position.set(bx, by, L.baseD * 0.5 + 0.014 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const ledGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 8);
    ledGeo.rotateX(Math.PI * 0.5);
    const ledPwr = makeMesh('stage_led_pwr', ledGeo, matStatusLed, false);
    ledPwr.position.set(-0.104 * S, L.baseMidY + 0.022 * S, L.baseD * 0.5 + 0.014 * S);
    const ledDmx = makeMesh('stage_led_dmx', ledGeo, matBeam, false);
    ledDmx.position.set(-0.104 * S, L.baseMidY - 0.004 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(ledPwr, ledDmx);
    ledGeo.dispose();

    // Side carry handles (+/-X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(
            `stage_handle_plate_${tag}`,
            makeRoundedBox(0.016 * S, 0.088 * S, 0.175 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        plate.position.set(sgn * (L.baseW * 0.5 - 0.002 * S), L.baseMidY + 0.004 * S, 0);
        animGroup.add(plate);

        const handlePts = [
            [sgn * (L.baseW * 0.5 - 0.008 * S), L.baseMidY + 0.004 * S, -0.064 * S],
            [sgn * (L.baseW * 0.5 + 0.030 * S), L.baseMidY + 0.004 * S, -0.056 * S],
            [sgn * (L.baseW * 0.5 + 0.032 * S), L.baseMidY + 0.004 * S, 0.056 * S],
            [sgn * (L.baseW * 0.5 - 0.008 * S), L.baseMidY + 0.004 * S, 0.064 * S]
        ];
        const handle = markNamedPart(makeMesh(
            `stage_carry_handle_${tag}`,
            makeTaperedTube(handlePts, 0.011 * S, 12, 8),
            matMetal
        ));
        animGroup.add(handle);
    }

    // Rear I/O panel (-Z) with PowerCON, XLR DMX ports & exhaust vents
    const rearBay = markNamedPart(makeMesh(
        'stage_rear_io_bay',
        makeRecessedPanel(0.30 * S, 0.105 * S, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.baseMidY + 0.006 * S, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rearBay);

    const connGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0.013 * S, 0.008 * S],
        [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));
    connGeo.rotateX(-Math.PI * 0.5);
    const portOffsetsX = [-0.105 * S, -0.052 * S, 0.052 * S, 0.105 * S];
    for (let i = 0; i < portOffsetsX.length; i++) {
        const portMesh = makeMesh(`stage_rear_port_${i + 1}`, connGeo, i < 2 ? matMetal : matBrass);
        portMesh.position.set(portOffsetsX[i], L.baseMidY + 0.014 * S, -L.baseD * 0.5 - 0.008 * S);
        animGroup.add(portMesh);
    }
    connGeo.dispose();

    const ventGeo = makeRoundedBox(0.068 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`stage_rear_vent_${i + 1}`, ventGeo, matBaffle);
        slat.position.set(0, L.baseMidY - 0.022 * S + i * 0.016 * S, -L.baseD * 0.5 - 0.010 * S);
        animGroup.add(slat);
    }
    ventGeo.dispose();

    // Asymmetric wireless DMX antenna on rear-right corner (outside 360° yoke sweep cylinder)
    const antX = -L.baseW * 0.5 - 0.012 * S;
    const antZ = -L.baseD * 0.5 + 0.032 * S;
    const antMount = makeMesh('stage_wireless_mount', makeRoundedBox(0.026 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    antMount.position.set(antX + 0.006 * S, L.baseTopY - 0.024 * S, antZ);
    const antMastGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.008 * S, 0.028 * S], [0.006 * S, 0.105 * S], [0.003 * S, 0.112 * S], [0, 0.112 * S]
    ], 8);
    const antMast = markNamedPart(makeMesh('stage_dmx_antenna', antMastGeo, matRubber));
    antMast.position.set(antX, L.baseTopY - 0.010 * S, antZ);
    animGroup.add(antMount, antMast);
    antMastGeo.dispose();

    // ---- 2. Pan Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewTopY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-270, 270] }
    }));
    const yokePanOff = makeOffsetGroup(turretYaw, 'yoke_pan_offset', { rot: [0, 0, 0] });

    const yokeCrossbar = markNamedPart(makeMesh(
        'stage_yoke_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeBarW, L.yokeBarH, L.yokeBarD, 0.018 * S, 2, 2.4)),
        matChassis
    ));
    yokeCrossbar.position.set(0, L.yokeBarH * 0.5 - 0.006 * S, 0);
    yokePanOff.add(yokeCrossbar);

    const armProfile = [
        [-L.yokeArmD * 0.48, 0],
        [L.yokeArmD * 0.48, 0],
        [L.yokeArmD * 0.40, L.trunnionLocalY + 0.028 * S],
        [0, L.trunnionLocalY + 0.056 * S],
        [-L.yokeArmD * 0.40, L.trunnionLocalY + 0.028 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, L.yokeArmW, 0.009 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const hubCapGeo = makeLatheProfile([
        [0, 0], [L.rHub, 0], [L.rHub * 0.96, 0.014 * S],
        [L.rHub * 0.68, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`stage_yoke_arm_${tag}`, armGeo, matChassis));
        arm.position.set(sgn * L.yokeArmCenterX, 0.022 * S, 0);
        yokePanOff.add(arm);

        const armRib = makeMesh(
            `stage_yoke_rib_${tag}`,
            makeRoundedBox(0.012 * S, L.trunnionLocalY * 0.68, 0.044 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        armRib.position.set(sgn * (L.yokeArmCenterX + L.yokeArmW * 0.5), L.trunnionLocalY * 0.50, 0);
        yokePanOff.add(armRib);

        const hubCap = makeMesh(`stage_trunnion_cap_${tag}`, hubCapGeo, matMetal);
        hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hubCap.position.set(sgn * (L.yokeArmCenterX + L.yokeArmW * 0.5 - 0.003 * S), L.trunnionLocalY, 0);
        yokePanOff.add(hubCap);

        const lockKnob = makeMesh(`stage_tilt_knob_${tag}`, makeRoundedBox(0.018 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
        lockKnob.position.set(sgn * (L.yokeArmCenterX + L.yokeArmW * 0.5 + 0.022 * S), L.trunnionLocalY, 0);
        yokePanOff.add(lockKnob);

        makeStrutBetween(
            `stage_trunnion_axle_${tag}`,
            [sgn * (L.yokeArmCenterX - 0.010 * S), L.trunnionLocalY, 0],
            [sgn * (L.headW * 0.5 - 0.022 * S), L.trunnionLocalY, 0],
            0.024 * S, matMetal, { parent: yokePanOff, embed: 0.016 * S }
        );
    }
    armGeo.dispose();
    hubCapGeo.dispose();

    const yokeBadgePlate = makeMesh(
        'stage_yoke_badge_plate',
        makeRoundedBox(0.145 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6),
        matTrim
    );
    yokeBadgePlate.position.set(0, L.yokeBarH * 0.5 - 0.006 * S, L.yokeBarD * 0.5 + 0.002 * S);
    yokePanOff.add(yokeBadgePlate);
    mountSurfaceDecal('stage_yoke_badge_decal', yokeBadgePlate, matYokeBadge, [0.136 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: yokePanOff
    });

    // ---- 3. Tilt Optical Head (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yokePanOff, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-135, 135] }
    }));
    const headTiltOff = makeOffsetGroup(barrelPitch, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const headCore = markNamedPart(makeMesh(
        'stage_head_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.036 * S, 2, 2.35)),
        matChassis
    ));
    headTiltOff.add(headCore);

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const cowl = makeMesh(
            `stage_head_cowl_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.024 * S, L.headD * 0.72, 0.010 * S, 2, 2.5)),
            matTrim
        );
        cowl.position.set(0, sy * (L.headH * 0.5 + 0.004 * S), -0.012 * S);
        headTiltOff.add(cowl);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(
            `stage_head_intake_${tag}`,
            makeRecessedPanel(0.018 * S, 0.112 * S, 0.140 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        intake.position.set(sgn * (L.headW * 0.5 + 0.002 * S), 0, -0.025 * S);
        headTiltOff.add(intake);
    }

    // Rear Heatsink Fin Array & Exhaust Fan (-Z of optical head)
    const rearCap = makeMesh(
        'stage_head_rear_cap',
        makeRoundedBox(L.headW * 0.84, L.headH * 0.84, 0.034 * S, 0.018 * S, 2, 2.4),
        matTrim
    );
    rearCap.position.set(0, 0, L.headRearZ - 0.008 * S);
    headTiltOff.add(rearCap);

    const finGeo = makeRoundedBox(L.headW * 0.74, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`stage_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, (-0.068 + i * 0.034) * S, L.headRearZ - 0.026 * S);
        headTiltOff.add(fin);
    }
    finGeo.dispose();

    const fanHubGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.044 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(14, 10));
    fanHubGeo.rotateX(-Math.PI * 0.5);
    const fanHub = markNamedPart(makeMesh('stage_rear_fan_hub', fanHubGeo, matBaffle));
    fanHub.position.set(0, 0, L.headRearZ - 0.028 * S);
    headTiltOff.add(fanHub);
    fanHubGeo.dispose();

    const rearHandlePts = [
        [-0.065 * S, L.headH * 0.34, L.headRearZ - 0.008 * S],
        [-0.056 * S, L.headH * 0.34, L.headRearZ - 0.056 * S],
        [0.056 * S, L.headH * 0.34, L.headRearZ - 0.056 * S],
        [0.065 * S, L.headH * 0.34, L.headRearZ - 0.008 * S]
    ];
    const rearHandle = makeMesh('stage_head_rear_handle', makeTaperedTube(rearHandlePts, 0.0085 * S, 10, 8), matMetal);
    headTiltOff.add(rearHandle);

    // ---- 4. Front Optical System (headStyle: beam_spot vs wash_matrix) ----
    if (headStyle === 'beam_spot') {
        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.14, 0.032 * S],
            [L.rLens * 1.04, 0.046 * S], [L.rLens * 0.94, 0.046 * S],
            [L.rLens * 0.88, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(24, 14));
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = markNamedPart(makeMesh('stage_beam_bezel', bezelGeo, matMetal));
        bezel.position.set(0, 0, L.headFrontZ - 0.010 * S);
        headTiltOff.add(bezel);
        bezelGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.82, 0], [L.rLens * 0.78, 0.016 * S], [0, 0.022 * S]
        ], lodSeg(18, 12));
        coreGeo.rotateX(Math.PI * 0.5);
        const emitterCore = markNamedPart(makeMesh('stage_beam_core', coreGeo, matBeam, false));
        emitterCore.position.set(0, 0, L.headFrontZ + 0.006 * S);
        headTiltOff.add(emitterCore);
        coreGeo.dispose();

        const haloGeo = new THREE.TorusGeometry(L.rLens * 0.98, 0.0065 * S, 8, lodSeg(24, 14));
        const haloRing = makeMesh('stage_beam_aura_ring', haloGeo, matBeam, false);
        haloRing.position.set(0, 0, L.headFrontZ + 0.034 * S);
        headTiltOff.add(haloRing);
        haloGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.88, 0], [L.rLens * 0.86, 0.012 * S],
            [L.rLens * 0.58, 0.032 * S], [0, 0.040 * S]
        ], lodSeg(20, 12));
        lensGeo.rotateX(Math.PI * 0.5);
        const fresnelLens = markNamedPart(makeMesh('stage_fresnel_lens', lensGeo, matGlass, false));
        fresnelLens.position.set(0, 0, L.headFrontZ + 0.016 * S);
        headTiltOff.add(fresnelLens);
        lensGeo.dispose();
    } else {
        const washFrame = markNamedPart(makeMesh(
            'stage_wash_faceplate',
            makeRecessedPanel(L.headW * 0.90, L.headH * 0.90, 0.034 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
            matMetal
        ));
        washFrame.position.set(0, 0, L.headFrontZ + 0.004 * S);
        headTiltOff.add(washFrame);

        const cellCoords = [[0, 0]];
        const cellDist = L.rWashCell * 2.38;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            cellCoords.push([Math.cos(a) * cellDist, Math.sin(a) * cellDist]);
        }

        const cellRimGeo = makeLatheProfile([
            [0, 0], [L.rWashCell * 1.12, 0], [L.rWashCell * 1.04, 0.022 * S],
            [L.rWashCell * 0.86, 0.022 * S], [0, 0.008 * S]
        ], lodSeg(12, 8));
        cellRimGeo.rotateX(Math.PI * 0.5);

        const cellCoreGeo = makeLatheProfile([
            [0, 0], [L.rWashCell * 0.78, 0], [L.rWashCell * 0.64, 0.014 * S], [0, 0.016 * S]
        ], lodSeg(10, 8));
        cellCoreGeo.rotateX(Math.PI * 0.5);

        const cellGlassGeo = makeLatheProfile([
            [0, 0], [L.rWashCell * 0.86, 0], [L.rWashCell * 0.62, 0.018 * S], [0, 0.022 * S]
        ], lodSeg(10, 8));
        cellGlassGeo.rotateX(Math.PI * 0.5);

        for (let i = 0; i < cellCoords.length; i++) {
            const [cx, cy] = cellCoords[i];
            const rim = makeMesh(`stage_wash_cell_rim_${i + 1}`, cellRimGeo, matBaffle);
            rim.position.set(cx, cy, L.headFrontZ + 0.004 * S);
            const core = makeMesh(`stage_wash_cell_core_${i + 1}`, cellCoreGeo, matBeam, false);
            core.position.set(cx, cy, L.headFrontZ + 0.010 * S);
            const glass = makeMesh(`stage_wash_cell_glass_${i + 1}`, cellGlassGeo, matGlass, false);
            glass.position.set(cx, cy, L.headFrontZ + 0.014 * S);
            headTiltOff.add(rim, core, glass);
        }
        cellRimGeo.dispose();
        cellCoreGeo.dispose();
        cellGlassGeo.dispose();
    }

    // ---- 5. Optional Glare Snoot Visor & Clips (hasSnootVisor) ----
    if (hasSnootVisor) {
        const visorPts = [
            [-L.headW * 0.44, L.headH * 0.14],
            [-L.headW * 0.44, L.headH * 0.46],
            [L.headW * 0.44, L.headH * 0.46],
            [L.headW * 0.44, L.headH * 0.14],
            [L.headW * 0.36, L.headH * 0.14],
            [L.headW * 0.36, L.headH * 0.38],
            [-L.headW * 0.36, L.headH * 0.38],
            [-L.headW * 0.36, L.headH * 0.14]
        ];
        const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, 0.068 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const visor = markNamedPart(makeMesh('stage_snoot_visor', visorGeo, matTrim));
        visor.position.set(0, 0.008 * S, L.headFrontZ + 0.032 * S);
        headTiltOff.add(visor);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const clip = makeMesh(
                `stage_visor_clip_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.016 * S, 0.034 * S, 0.034 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            clip.position.set(sgn * (L.headW * 0.45), L.headH * 0.24, L.headFrontZ + 0.006 * S);
            headTiltOff.add(clip);
        }
    }

    // ---- 6. Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', headTiltOff, [0, 0, L.headFrontZ + 0.056 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.078 * S, L.baseMidY + 0.014 * S, -L.baseD * 0.5 - 0.022 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.078 * S, L.baseMidY + 0.014 * S, -L.baseD * 0.5 - 0.022 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseBody, baseSkirt, slewRing], { name: 'col_stage_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(headTiltOff, { name: 'col_stage_head', type: 'box', parentNode: headTiltOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
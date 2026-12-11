// Asset: mech_hoist_hook | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy mecha-hangar armored sheave block, spinning ratchet pulley, swivel thrust bearing, forged J-hook & spring safety latch.

export const meta = {
    id: 'mech_hoist_hook',
    name: 'Mech Hoist Hook',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hoist_hook'],
    sceneTags: ['mech', 'hoist', 'hook', 'crane', 'pulley', 'factory', 'hangar', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'mech_gunmetal', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasSideGuards: { type: 'boolean', group: 'structure', default: true },
        latchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow 50T Hoist',
            values: { colorway: 'hazard_yellow', accentColor: '', teethCount: 12, hasSideGuards: true, latchOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gunmetal Hook',
            values: { colorway: 'mech_gunmetal', accentColor: '', teethCount: 8, hasSideGuards: false, latchOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Hoist Rig',
            values: { colorway: 'rescue_orange', accentColor: '', teethCount: 16, hasSideGuards: true, latchOpen: 0.4, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Bay Active Hoist',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', teethCount: 12, hasSideGuards: true, latchOpen: 0.7, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Gunmetal Open Latch',
            values: { colorway: 'mech_gunmetal', accentColor: '#FF9E2C', teethCount: 14, hasSideGuards: false, latchOpen: 0.9, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_gantry_winch', 'mech_hydraulic_jack', 'hangar_power_conduit', 'heavy_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'mech_gunmetal', 'rescue_orange'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasSideGuards = options.hasSideGuards !== undefined ? Boolean(options.hasSideGuards) : true;
    const latchOpen = clamp(options.latchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasSideGuards, latchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E0A82E', frame: '#363D47', sheave: '#C2CCD6', hook: '#A6B2BE', latch: '#C93B4B', rubber: '#22262D', glow: '#FF9E2C' },
        mech_gunmetal: { armor: '#4E5866', frame: '#2B313A', sheave: '#D4A24C', hook: '#BCC7D2', latch: '#E07A2E', rubber: '#1F2329', glow: '#00E5FF' },
        rescue_orange: { armor: '#D95B26', frame: '#323842', sheave: '#C8D2DC', hook: '#B4BFC9', latch: '#F0C43E', rubber: '#23272E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        blockW: 0.78 * S,
        blockH: 0.72 * S,
        blockD: 0.44 * S,
        cheekThick: 0.085 * S,
        sheaveY: 1.28 * S,
        rSheave: 0.36 * S,
        swivelY: 0.88 * S,
        rSwivel: 0.145 * S,
        cableSpanX: 0.24 * S,
        rCable: 0.068 * S,
        topFairleadY: 1.78 * S,
        rGauge: 0.095 * S,
        latchLocalY: -0.24 * S,
        latchLocalZ: -0.095 * S,
        hookSaddleLocalY: -0.68 * S,
        hookSaddleLocalZ: 0.05 * S
    });

    const matArmor = makeMat('mat_hoist_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.38, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_hoist_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matSheave = makeMat('mat_hoist_sheave', 'metal_hardware', {
        color: pal.sheave, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHook = makeMat('mat_hoist_hook', 'metal_hardware', {
        color: pal.hook, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matLatch = makeMat('mat_hoist_latch', 'secondary_trim', {
        color: pal.latch, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.40
    });
    const matRubber = makeMat('mat_hoist_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_hoist_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoist_armor) matByName.mat_hoist_armor.color.set(p.armor);
        if (matByName.mat_hoist_frame) matByName.mat_hoist_frame.color.set(p.frame);
        if (matByName.mat_hoist_sheave) matByName.mat_hoist_sheave.color.set(p.sheave);
        if (matByName.mat_hoist_hook) matByName.mat_hoist_hook.color.set(p.hook);
        if (matByName.mat_hoist_latch) matByName.mat_hoist_latch.color.set(p.latch);
        if (matByName.mat_hoist_beacon) {
            matByName.mat_hoist_beacon.color.set(g);
            setDayEmissive(matByName.mat_hoist_beacon, g, 0.30);
            setNightEmissive(matByName.mat_hoist_beacon, g, 1.55);
        }
    });

    const blockGroup = [];
    const cheekProfile = [
        [-L.blockW * 0.40, -L.blockH * 0.50],
        [L.blockW * 0.40, -L.blockH * 0.50],
        [L.blockW * 0.50, -L.blockH * 0.22],
        [L.blockW * 0.48, L.blockH * 0.28],
        [L.blockW * 0.34, L.blockH * 0.50],
        [-L.blockW * 0.34, L.blockH * 0.50],
        [-L.blockW * 0.48, L.blockH * 0.28],
        [-L.blockW * 0.50, -L.blockH * 0.22]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.016 * S, {
        axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const cheekZ = L.blockD * 0.5 - L.cheekThick * 0.5;
    const cheekFront = markNamedPart(makeMesh('hoist_cheek_front', cheekGeo, matArmor));
    cheekFront.position.set(0, L.sheaveY, cheekZ);
    const cheekRear = markNamedPart(makeMesh('hoist_cheek_rear', cheekGeo, matArmor));
    cheekRear.position.set(0, L.sheaveY, -cheekZ);
    animGroup.add(cheekFront, cheekRear);
    blockGroup.push(cheekFront, cheekRear);
    cheekGeo.dispose();

    const lowerSaddleBlock = markNamedPart(makeMesh(
        'hoist_lower_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.72, 0.16 * S, L.blockD * 0.86, 0.022 * S, 2, L.smoothness)),
        matFrame
    ));
    lowerSaddleBlock.position.set(0, L.sheaveY - L.blockH * 0.42, 0);
    animGroup.add(lowerSaddleBlock);
    blockGroup.push(lowerSaddleBlock);

    const upperBridge = markNamedPart(makeMesh(
        'hoist_upper_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.66, 0.13 * S, L.blockD * 0.82, 0.02 * S, 2, L.smoothness)),
        matFrame
    ));
    upperBridge.position.set(0, L.sheaveY + L.blockH * 0.43, 0);
    animGroup.add(upperBridge);
    blockGroup.push(upperBridge);

    const tiePlateGeo = makeRoundedBox(0.065 * S, L.blockH * 0.42, L.blockD * 0.78, 0.014 * S, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const tiePlate = makeMesh(`hoist_side_tie_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matFrame);
        tiePlate.position.set(sgn * (L.blockW * 0.42), L.sheaveY - 0.05 * S, 0);
        animGroup.add(tiePlate);
        blockGroup.push(tiePlate);
    }
    tiePlateGeo.dispose();

    const fairleadGeo = makeLatheProfile([
        [0, 0],
        [L.rCable * 1.65, 0],
        [L.rCable * 1.65, 0.045 * S],
        [L.rCable * 1.32, 0.065 * S],
        [L.rCable * 1.24, 0.15 * S],
        [L.rCable * 1.48, 0.175 * S],
        [L.rCable * 1.48, 0.21 * S],
        [0, 0.21 * S]
    ], 14);
    const cableStubGeo = makeLatheProfile([
        [0, 0],
        [L.rCable * 0.88, 0],
        [L.rCable * 0.88, 0.16 * S],
        [0, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const collar = markNamedPart(makeMesh(`hoist_cable_fairlead_${sideTag}`, fairleadGeo, matFrame));
        collar.position.set(sgn * L.cableSpanX, L.sheaveY + L.blockH * 0.46, 0);
        const stub = makeMesh(`hoist_cable_stub_${sideTag}`, cableStubGeo, matHook);
        stub.position.set(sgn * L.cableSpanX, L.sheaveY + L.blockH * 0.56, 0);
        animGroup.add(collar, stub);
        blockGroup.push(collar, stub);
    }
    fairleadGeo.dispose();
    cableStubGeo.dispose();

    const matStencil = makeCanvasDecal('mat_hoist_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B422';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 8, 36);
            ctx2d.lineTo(i * 44 - 30, 36);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 36);
            ctx2d.lineTo(i * 44 + 22, h - 36);
            ctx2d.lineTo(i * 44 - 8, h);
            ctx2d.lineTo(i * 44 - 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH HOIST', w * 0.5, h * 0.42, w * 0.86);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('MAX LOAD 50T', w * 0.5, h * 0.67, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('hoist_front_stencil', cheekFront, matStencil, [0.46 * S, 0.21 * S], {
        face: '+z', offsetUV: [0, -0.15 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const gaugeDialGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.036 * S],
        [L.rGauge, 0.048 * S],
        [0, 0.048 * S]
    ], 18);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = markNamedPart(makeMesh('hoist_load_gauge_housing', gaugeDialGeo, matFrame));
    gaugeDial.position.set(-0.17 * S, L.sheaveY + 0.14 * S, cheekZ + L.cheekThick * 0.5 - 0.012 * S);
    animGroup.add(gaugeDial);
    gaugeDialGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 1.02, 0.013 * S, 8, 18);
    const gaugeRim = makeMesh('hoist_load_gauge_rim', gaugeRimGeo, matSheave);
    gaugeRim.position.set(-0.17 * S, L.sheaveY + 0.14 * S, cheekZ + L.cheekThick * 0.5 + 0.034 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_hoist_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151920';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('hoist_load_gauge_face', gaugeDial, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearPanel = markNamedPart(makeMesh(
        'hoist_rear_service_panel',
        makeRecessedPanel(0.46 * S, 0.34 * S, 0.05 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearPanel.position.set(0, L.sheaveY - 0.06 * S, -(cheekZ + L.cheekThick * 0.5 + 0.015 * S));
    animGroup.add(rearPanel);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`hoist_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.sheaveY + 0.16 * S + f * 0.055 * S, -(cheekZ + L.cheekThick * 0.5 + 0.014 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const hexBoltGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.024 * S],
        [0.022 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 6);
    hexBoltGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const bolt = makeMesh(`hoist_cheek_bolt_${zTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}`, hexBoltGeo, matSheave);
                bolt.position.set(sx * 0.27 * S, L.sheaveY + sy * 0.25 * S, sz * (cheekZ + L.cheekThick * 0.5 - 0.004 * S));
                if (sz < 0) bolt.rotation.y = Math.PI;
                animGroup.add(bolt);
            }
        }
    }
    hexBoltGeo.dispose();

    const podBox = markNamedPart(makeMesh(
        'hoist_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.22 * S, 0.022 * S, 2, L.smoothness)),
        matFrame
    ));
    podBox.position.set(L.blockW * 0.50 + 0.04 * S, L.sheaveY + 0.08 * S, 0);
    animGroup.add(podBox);
    blockGroup.push(podBox);

    const beaconBase = makeMesh(
        'hoist_beacon_base',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10),
        matFrame
    );
    beaconBase.position.set(L.blockW * 0.50 + 0.04 * S, L.sheaveY + 0.21 * S, 0);
    const beaconDome = markNamedPart(makeMesh('hoist_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 8), matBeacon, false));
    beaconDome.position.set(L.blockW * 0.50 + 0.04 * S, L.sheaveY + 0.265 * S, 0);
    animGroup.add(beaconBase, beaconDome);

    const conduitGeo = makeTaperedTube([
        [L.blockW * 0.44, L.sheaveY - 0.06 * S, -0.05 * S],
        [L.blockW * 0.54, L.sheaveY - 0.14 * S, -0.07 * S],
        [L.blockW * 0.36, L.sheaveY - 0.34 * S, -0.04 * S]
    ], 0.02 * S, 10, 8);
    const conduit = makeMesh('hoist_sensor_conduit', conduitGeo, matRubber);
    animGroup.add(conduit);
    conduitGeo.dispose();

    if (hasSideGuards) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.38 * S, L.blockD * 1.06, 0.024 * S, 2, L.smoothness));
        const bracketGeo = makeRoundedBox(0.11 * S, 0.055 * S, L.blockD * 0.94, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.blockW * 0.51 + (sgn > 0 ? 0.06 * S : 0.015 * S));
            const by = sgn > 0 ? L.sheaveY - 0.16 * S : L.sheaveY - 0.02 * S;
            const bumper = markNamedPart(makeMesh(`hoist_rubber_bumper_${sideTag}`, bumperGeo, matRubber));
            bumper.position.set(bx, by, 0);
            const brTop = makeMesh(`hoist_guard_bracket_top_${sideTag}`, bracketGeo, matArmor);
            brTop.position.set(bx - sgn * 0.03 * S, by + 0.16 * S, 0);
            const brBot = makeMesh(`hoist_guard_bracket_bot_${sideTag}`, bracketGeo, matArmor);
            brBot.position.set(bx - sgn * 0.03 * S, by - 0.16 * S, 0);
            animGroup.add(bumper, brTop, brBot);
            blockGroup.push(bumper);
        }
        bumperGeo.dispose();
        bracketGeo.dispose();
    }

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.sheaveY, 0], {
        role: 'sheave_pulley', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rSheave, L.rSheave * 0.84, 0.46),
        0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('hoist_ratchet_sheave', cogGeo, matSheave)));
    cogGeo.dispose();

    const flangeHalfZ = 0.095 * S;
    const sheaveFlangeGeo = makeLatheProfile([
        [0, -flangeHalfZ],
        [L.rSheave * 0.90, -flangeHalfZ],
        [L.rSheave * 0.90, -0.055 * S],
        [L.rSheave * 0.72, -0.03 * S],
        [L.rSheave * 0.72, 0.03 * S],
        [L.rSheave * 0.90, 0.055 * S],
        [L.rSheave * 0.90, flangeHalfZ],
        [0, flangeHalfZ]
    ], 18);
    sheaveFlangeGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hoist_sheave_groove', sheaveFlangeGeo, matSheave));
    sheaveFlangeGeo.dispose();

    const axleHubGeo = makeLatheProfile([
        [0, -(L.blockD * 0.54)],
        [0.095 * S, -(L.blockD * 0.54)],
        [0.115 * S, -(L.blockD * 0.48)],
        [0.115 * S, L.blockD * 0.48],
        [0.095 * S, L.blockD * 0.54],
        [0, L.blockD * 0.54]
    ], 14);
    axleHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('hoist_sheave_axle', axleHubGeo, matFrame)));
    axleHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.16 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const capSpoke = makeMesh(`hoist_axle_key_${sz > 0 ? 'f' : 'b'}`, spokeGeo, matSheave);
        capSpoke.position.set(0, 0, sz * (L.blockD * 0.53));
        gearPivot.add(capSpoke);
    }
    spokeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'swivel_hook', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const swivelCollarGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rSwivel * 0.78, -0.14 * S],
        [L.rSwivel, -0.10 * S],
        [L.rSwivel, 0.02 * S],
        [L.rSwivel * 0.84, 0.06 * S],
        [L.rSwivel * 0.84, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const swivelCollar = markNamedPart(makeMesh('hoist_swivel_collar', swivelCollarGeo, matHook));
    rotorPivot.add(swivelCollar);
    swivelCollarGeo.dispose();

    const retainNutGeo = makeLatheProfile([
        [0, -0.19 * S],
        [0.095 * S, -0.19 * S],
        [0.095 * S, -0.11 * S],
        [0, -0.11 * S]
    ], 6);
    rotorPivot.add(makeMesh('hoist_swivel_nut', retainNutGeo, matFrame));
    retainNutGeo.dispose();

    const hookPts = [
        [0, -0.12 * S, 0],
        [0, -0.24 * S, -0.02 * S],
        [0, -0.38 * S, -0.12 * S],
        [0, -0.54 * S, -0.18 * S],
        [0, -0.70 * S, -0.12 * S],
        [0, -0.80 * S, 0.04 * S],
        [0, -0.77 * S, 0.21 * S],
        [0, -0.64 * S, 0.31 * S],
        [0, -0.49 * S, 0.30 * S],
        [0, -0.40 * S, 0.23 * S]
    ];
    const hookRadii = [
        0.072 * S, 0.078 * S, 0.088 * S, 0.098 * S, 0.108 * S,
        0.116 * S, 0.102 * S, 0.084 * S, 0.068 * S, 0.052 * S
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, hookRadii, 24, 12, {
        profile: 'rect', aspect: 1.25, squareness: 0.55, normalHint: [0, 0, 1], capEnds: true
    }));
    const hookBody = markNamedPart(makeMesh('hoist_forged_hook', hookGeo, matHook));
    rotorPivot.add(hookBody);
    hookGeo.dispose();

    const ribGeo = makeTaperedTube([
        [0, -0.34 * S, -0.16 * S],
        [0, -0.54 * S, -0.23 * S],
        [0, -0.72 * S, -0.17 * S],
        [0, -0.82 * S, 0.02 * S]
    ], [0.024 * S, 0.032 * S, 0.034 * S, 0.026 * S], 14, 8, { profile: 'round', capEnds: true });
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`hoist_hook_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
        rib.position.x = sx * 0.068 * S;
        rotorPivot.add(rib);
    }
    ribGeo.dispose();

    const tipCap = makeMesh('hoist_hook_tip_cap', new THREE.SphereGeometry(0.056 * S, 10, 8), matArmor);
    tipCap.position.set(0, -0.40 * S, 0.23 * S);
    rotorPivot.add(tipCap);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', rotorPivot, [0, L.latchLocalY, L.latchLocalZ], {
        role: 'safety_latch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 0] }
    }));
    const latchOpenRad = latchOpen * (46 * Math.PI / 180);
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [-latchOpenRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.034 * S, -0.075 * S],
        [0.034 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 10);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    latchOffset.add(makeMesh('hoist_latch_knuckle', knuckleGeo, matFrame));
    knuckleGeo.dispose();

    const latchStrut = makeStrutBetween(
        'hoist_safety_latch_tongue',
        [0, 0, 0.01 * S],
        [0, -0.16 * S, 0.30 * S],
        [0.032 * S, 0.026 * S],
        matLatch,
        { embed: 0.015 * S, radialSeg: 8, parent: latchOffset }
    );
    markNamedPart(latchStrut);

    const latchTab = makeMesh(
        'hoist_latch_thumb_tab',
        makeRoundedBox(0.088 * S, 0.036 * S, 0.056 * S, 0.01 * S, 1, 2.5),
        matRubber
    );
    latchTab.position.set(0, -0.11 * S, 0.21 * S);
    latchTab.rotation.x = 0.48;
    latchOffset.add(latchTab);

    addSocket('port_a', animGroup, [-L.cableSpanX, L.topFairleadY, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cableSpanX, L.topFairleadY, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('custom_hoist_load', rotorPivot, [0, L.hookSaddleLocalY, L.hookSaddleLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(blockGroup, { name: 'col_hoist_block', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([swivelCollar, hookBody], { name: 'col_hoist_hook', type: 'capsule', parentNode: rotorPivot, layer: 'mechanism' });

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
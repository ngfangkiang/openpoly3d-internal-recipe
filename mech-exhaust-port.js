// Asset: mech_exhaust_port | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Heavy armored mech exhaust thruster port with spinning radial turbine, blast louvers, and heat-sink manifold.

export const meta = {
    id: 'mech_exhaust_port',
    name: 'Mech Exhaust Port',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'exhaust_vent', 'pipe_ports'],
    sceneTags: ['mech', 'exhaust', 'thruster', 'turbine', 'vent', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_amber', options: ['titanium_amber', 'mecha_cobalt', 'hazard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasBlastLouvers: { type: 'boolean', group: 'structure', default: true },
        hasHeatSinkManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium Reactor Vent',
            values: { colorway: 'titanium_amber', accentColor: '', bladeCount: 8, hasBlastLouvers: true, hasHeatSinkManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Auxiliary Port',
            values: { colorway: 'hazard_olive', accentColor: '', bladeCount: 6, hasBlastLouvers: false, hasHeatSinkManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Thruster',
            values: { colorway: 'mecha_cobalt', accentColor: '', bladeCount: 12, hasBlastLouvers: true, hasHeatSinkManifold: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Overdrive Plasma Vent',
            values: { colorway: 'titanium_amber', accentColor: '#00E5FF', bladeCount: 10, hasBlastLouvers: true, hasHeatSinkManifold: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Heat-Sink Port',
            values: { colorway: 'mecha_cobalt', accentColor: '#FF9E2C', bladeCount: 8, hasBlastLouvers: false, hasHeatSinkManifold: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_reactor_core', 'mech_cooling_manifold', 'mech_hydraulic_gantry', 'mech_armored_bulkhead'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_amber', 'mecha_cobalt', 'hazard_olive'], 'titanium_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasBlastLouvers = options.hasBlastLouvers !== undefined ? Boolean(options.hasBlastLouvers) : true;
    const hasHeatSinkManifold = options.hasHeatSinkManifold !== undefined ? Boolean(options.hasHeatSinkManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasBlastLouvers, hasHeatSinkManifold, nightMode, scale: S });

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
        titanium_amber: {
            shroud: '#5E6875',
            frame: '#2E343D',
            hardware: '#B8C4D0',
            brass: '#D4A24C',
            base: '#232830',
            glow: '#FF9E2C'
        },
        mecha_cobalt: {
            shroud: '#2F6FD6',
            frame: '#252D3A',
            hardware: '#DCE4EC',
            brass: '#D4A24C',
            base: '#1F242C',
            glow: '#00E5FF'
        },
        hazard_olive: {
            shroud: '#4F6348',
            frame: '#2C3136',
            hardware: '#AEB8C2',
            brass: '#D99B38',
            base: '#22262A',
            glow: '#FF5E3A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasBlastLouvers,
        hasHeatSinkManifold,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        shroudW: 1.06 * S,
        shroudH: 0.84 * S,
        shroudD: 0.72 * S,
        shroudY: 0.56 * S,
        shroudZ: -0.10 * S,
        axleY: 0.56 * S,
        nozzleStartZ: 0.22 * S,
        nozzleLen: 0.34 * S,
        nozzleFrontZ: 0.56 * S,
        rNozzleOuter: 0.34 * S,
        rNozzleInner: 0.275 * S,
        rRotor: 0.255 * S,
        rHub: 0.088 * S,
        rotorZ: 0.33 * S,
        rFlange: 0.125 * S,
        rGauge: 0.095 * S,
        rCanister: 0.082 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBase = makeMat('mat_exhaust_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matShroud = makeMat('mat_exhaust_shroud', 'primary_surface', {
        color: pal.shroud, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_exhaust_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matHardware = makeMat('mat_exhaust_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_exhaust_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_exhaust_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_exhaust_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exhaust_base) matByName.mat_exhaust_base.color.set(p.base);
        if (matByName.mat_exhaust_shroud) matByName.mat_exhaust_shroud.color.set(p.shroud);
        if (matByName.mat_exhaust_frame) matByName.mat_exhaust_frame.color.set(p.frame);
        if (matByName.mat_exhaust_hardware) matByName.mat_exhaust_hardware.color.set(p.hardware);
        if (matByName.mat_exhaust_rotor) matByName.mat_exhaust_rotor.color.set(p.hardware);
        if (matByName.mat_exhaust_brass) matByName.mat_exhaust_brass.color.set(p.brass);
        if (matByName.mat_exhaust_glow) {
            matByName.mat_exhaust_glow.color.set(g);
            setDayEmissive(matByName.mat_exhaust_glow, g, 0.35);
            setNightEmissive(matByName.mat_exhaust_glow, g, 1.65);
        }
    });

    // 1. Primary Deck Plinth & Hold-Down Clamps
    const basePlinth = markNamedPart(makeMesh(
        'exhaust_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, { segments: 2, smoothness: smooth, taper: 0.94 })),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.16 * S, 0.012 * S, 1, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.baseW * 0.40);
            const cz = sz * (L.baseD * 0.39);
            const clampPad = makeMesh(`exhaust_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matFrame);
            clampPad.position.set(cx, L.baseH + 0.018 * S, cz);
            const bolt = makeMesh(`exhaust_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(cx, L.baseH + 0.042 * S, cz);
            animGroup.add(clampPad, bolt);
        }
    }
    clampGeo.dispose();

    // 2. Main Armored Shroud Housing & Side Intake Bays
    const mainShroud = markNamedPart(makeMesh(
        'exhaust_main_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.055 * S, { segments: 2, smoothness: smooth, taper: 0.95 })),
        matShroud
    ));
    mainShroud.position.set(0, L.shroudY, L.shroudZ);
    animGroup.add(mainShroud);

    const shoulderArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.88, 0.08 * S, L.shroudD * 0.86, 0.022 * S, 2, smooth));
    const shoulderCap = makeMesh('exhaust_top_crown', shoulderArmorGeo, matFrame);
    shoulderCap.position.set(0, L.shroudY + L.shroudH * 0.5 + 0.025 * S, L.shroudZ);
    animGroup.add(shoulderCap);
    shoulderArmorGeo.dispose();

    for (const sgn of [-1, 1]) {
        const intakePanel = makeMesh(
            `exhaust_side_intake_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.08 * S, 0.34 * S, 0.40 * S, 0.036 * S, 0.042 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        intakePanel.position.set(sgn * (L.shroudW * 0.5 + 0.02 * S), L.shroudY - 0.14 * S, L.shroudZ - 0.04 * S);
        animGroup.add(intakePanel);
    }

    // 3. Concentric Exhaust Nozzle Barrel & Bolted Collar (+Z)
    const nozzleProfile = [
        [L.rNozzleInner, 0],
        [L.rNozzleOuter + 0.045 * S, 0],
        [L.rNozzleOuter + 0.045 * S, 0.07 * S],
        [L.rNozzleOuter, 0.09 * S],
        [L.rNozzleOuter * 0.96, L.nozzleLen - 0.03 * S],
        [L.rNozzleOuter * 0.92, L.nozzleLen],
        [L.rNozzleInner * 1.03, L.nozzleLen],
        [L.rNozzleInner, L.nozzleLen - 0.03 * S],
        [L.rNozzleInner, 0]
    ];
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, 24));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('exhaust_nozzle_barrel', nozzleGeo, matFrame));
    nozzleMesh.position.set(0, L.axleY, L.nozzleStartZ);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const throatBackGeo = makeLatheProfile([[0, 0], [L.rNozzleInner + 0.02 * S, 0], [L.rNozzleInner + 0.02 * S, 0.04 * S], [0, 0.04 * S]], 16);
    throatBackGeo.rotateX(Math.PI * 0.5);
    const throatBack = makeMesh('exhaust_throat_bulkhead', throatBackGeo, matBase);
    throatBack.position.set(0, L.axleY, L.nozzleStartZ - 0.01 * S);
    animGroup.add(throatBack);
    throatBackGeo.dispose();

    const nozzleBoltCount = 8;
    for (let i = 0; i < nozzleBoltCount; i++) {
        const ang = (i / nozzleBoltCount) * Math.PI * 2 + Math.PI / 8;
        const nb = makeMesh(`exhaust_collar_bolt_${i + 1}`, boltGeo, matBrass);
        nb.rotation.x = Math.PI * 0.5;
        nb.position.set(
            Math.cos(ang) * (L.rNozzleOuter + 0.020 * S),
            L.axleY + Math.sin(ang) * (L.rNozzleOuter + 0.020 * S),
            L.nozzleStartZ + 0.068 * S
        );
        animGroup.add(nb);
    }
    boltGeo.dispose();

    // Localized internal plasma/heat glow ring inside the throat
    const glowRingGeo = new THREE.TorusGeometry(L.rNozzleInner * 0.91, 0.016 * S, 8, 24);
    const glowRing = markNamedPart(makeMesh('exhaust_heat_core_ring', glowRingGeo, matGlow, false));
    glowRing.position.set(0, L.axleY, L.nozzleStartZ + 0.065 * S);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    // 4. Spinning Exhaust Turbine Rotor (Zeroed Rest Pose + radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rHub, -0.08 * S],
        [L.rHub * 0.96, 0.03 * S],
        [L.rHub * 0.45, 0.11 * S],
        [0, 0.13 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('exhaust_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeLen = L.rRotor - L.rHub * 0.65;
    const bladeGeo = makeRoundedBox(bladeLen, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeMount = new THREE.Group();
        bladeMount.rotation.z = ang;
        const blade = makeMesh(`exhaust_turbine_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rHub * 0.65 + bladeLen * 0.5, 0, 0);
        blade.rotation.x = 0.45;
        bladeMount.add(blade);
        rotorPivot.add(bladeMount);
    }
    bladeGeo.dispose();

    // 5. Optional Articulated Blast Louver Shields (Structure Knob 1)
    if (L.hasBlastLouvers) {
        const louverSpecs = [
            { name: 'louver_top_pivot', tag: 'top', sgnY: 1, openRotX: -0.30, limitsX: [-50, 12] },
            { name: 'louver_bot_pivot', tag: 'bot', sgnY: -1, openRotX: 0.30, limitsX: [-12, 50] }
        ];
        const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.042 * S, 0.24 * S, 0.010 * S, 1, smooth));
        const trimGeo = makeRoundedBox(0.50 * S, 0.018 * S, 0.045 * S, 0.005 * S, 1, smooth);
        for (const lv of louverSpecs) {
            const pivotY = L.axleY + lv.sgnY * (L.rNozzleOuter + 0.012 * S);
            const pivotZ = L.nozzleFrontZ - 0.14 * S;
            const lvPivot = markNamedPart(mountPivotAtLocal(lv.name, animGroup, [0, pivotY, pivotZ], {
                role: 'hinge_flap',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: lv.limitsX }
            }));
            const lvOffset = makeOffsetGroup(lvPivot, `louver_${lv.tag}_offset`, { rot: [lv.openRotX, 0, 0] });
            const plate = makeMesh(`exhaust_louver_${lv.tag}_plate`, louverGeo, matShroud);
            plate.position.set(0, lv.sgnY * 0.014 * S, 0.11 * S);
            const edgeTrim = makeMesh(`exhaust_louver_${lv.tag}_trim`, trimGeo, matBrass);
            edgeTrim.position.set(0, lv.sgnY * 0.036 * S, 0.19 * S);
            lvOffset.add(plate, edgeTrim);

            // Hinge brackets bridging louver pivot into nozzle collar
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `exhaust_louver_${lv.tag}_hinge_${sx > 0 ? 'l' : 'r'}`,
                    [sx * 0.20 * S, pivotY - lv.sgnY * 0.04 * S, pivotZ - 0.05 * S],
                    [sx * 0.20 * S, pivotY, pivotZ],
                    0.022 * S,
                    matHardware,
                    { embed: 0.015 * S, parent: animGroup }
                );
            }
        }
        louverGeo.dispose();
        trimGeo.dispose();
    }

    // 6. Optional Dorsal Heat-Sink Manifold, Asymmetric Coolant Pipe & Pressure Gauge (Structure Knob 2)
    if (L.hasHeatSinkManifold) {
        const railY = L.shroudY + L.shroudH * 0.5 + 0.075 * S;
        const finRail = markNamedPart(makeMesh(
            'exhaust_heatsink_rail',
            makeRoundedBox(0.76 * S, 0.055 * S, 0.46 * S, 0.012 * S, 1, smooth),
            matFrame
        ));
        finRail.position.set(0, railY, L.shroudZ);
        animGroup.add(finRail);

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.18 * S, 0.42 * S, 0.006 * S, 1, 2.5));
        for (let f = 0; f < 6; f++) {
            const fx = (-0.30 + f * 0.12) * S;
            const fin = makeMesh(`exhaust_radiator_fin_${f + 1}`, finGeo, matHardware);
            fin.position.set(fx, railY + 0.105 * S, L.shroudZ);
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Asymmetric Left (+X) Coolant Bypass Pipe
        const pipePts = [
            [0.34 * S, railY + 0.02 * S, L.shroudZ + 0.06 * S],
            [0.54 * S, railY + 0.02 * S, L.shroudZ + 0.06 * S],
            [0.60 * S, railY - 0.14 * S, L.shroudZ + 0.06 * S],
            [0.60 * S, L.axleY + 0.10 * S, L.shroudZ + 0.06 * S],
            [0.50 * S, L.axleY + 0.10 * S, L.shroudZ + 0.06 * S]
        ];
        const bypassPipe = markNamedPart(makeMesh(
            'exhaust_coolant_pipe',
            makeTaperedTube(pipePts, 0.036 * S, 18, 10, { capEnds: true }),
            matBrass
        ));
        animGroup.add(bypassPipe);

        // Asymmetric Left (+X) Circular Pressure Dial Gauge
        const gaugeHousingGeo = makeLatheProfile([
            [0, -0.04 * S],
            [L.rGauge, -0.04 * S],
            [L.rGauge, 0.035 * S],
            [L.rGauge * 0.88, 0.045 * S],
            [0, 0.045 * S]
        ], 16);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHost = markNamedPart(makeMesh('exhaust_pressure_gauge_body', gaugeHousingGeo, matBrass));
        gaugeHost.position.set(0.38 * S, L.shroudY + 0.25 * S, L.shroudZ + L.shroudD * 0.5 + 0.015 * S);
        animGroup.add(gaugeHost);
        gaugeHousingGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_exhaust_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.78, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.2
        });
        mountSurfaceDecal('exhaust_gauge_face', gaugeHost, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // 7. Asymmetric Right (-X) Status Beacon & Hazard Plaque
    const beaconX = -0.39 * S;
    const beaconBaseY = L.shroudY + L.shroudH * 0.5 + 0.055 * S;
    const beaconBase = makeMesh(
        'exhaust_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.048 * S, 0.07 * S], [0, 0.07 * S]], 12),
        matFrame
    );
    beaconBase.position.set(beaconX, beaconBaseY, L.shroudZ + 0.16 * S);
    const beaconBulb = markNamedPart(makeMesh('exhaust_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false));
    beaconBulb.position.set(beaconX, beaconBaseY + 0.105 * S, L.shroudZ + 0.16 * S);
    animGroup.add(beaconBase, beaconBulb);

    const plaqueMesh = markNamedPart(makeMesh(
        'exhaust_hazard_plaque',
        makeRoundedBox(0.32 * S, 0.13 * S, 0.028 * S, 0.006 * S, 1, smooth),
        matFrame
    ));
    plaqueMesh.position.set(-0.34 * S, L.shroudY + 0.28 * S, L.shroudZ + L.shroudD * 0.5 + 0.012 * S);
    animGroup.add(plaqueMesh);

    const matHazardDecal = makeCanvasDecal('mat_exhaust_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 4, 34);
            ctx2d.lineTo(i * 44 - 18, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXH-09 HOT', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('exhaust_hazard_decal', plaqueMesh, matHazardDecal, [0.29 * S, 0.11 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 8. Twin Side Flanged Pipe Ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.155 * S, 0],
        [0.155 * S, 0.038 * S],
        [L.rFlange, 0.038 * S],
        [L.rFlange, 0.16 * S],
        [0.088 * S, 0.16 * S],
        [0.088 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`exhaust_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.shroudW * 0.5 - 0.01 * S), L.axleY + 0.10 * S, L.shroudZ - 0.04 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 9. Back-3/4 Polish: Rear Recessed Intake Grille & Twin Accumulator Canisters (-Z)
    const rearGrille = markNamedPart(makeMesh(
        'exhaust_rear_intake_grille',
        makeRecessedPanel(0.56 * S, 0.44 * S, 0.08 * S, 0.045 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearGrille.position.set(0, L.shroudY + 0.06 * S, L.shroudZ - L.shroudD * 0.5 - 0.015 * S);
    animGroup.add(rearGrille);

    const canisterGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister, 0],
        [L.rCanister, 0.34 * S],
        [L.rCanister * 0.72, 0.39 * S],
        [0, 0.39 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const can = makeMesh(`exhaust_rear_canister_${sgn > 0 ? 'l' : 'r'}`, canisterGeo, matHardware);
        can.position.set(sgn * 0.38 * S, L.baseH + 0.06 * S, L.shroudZ - L.shroudD * 0.5 - 0.045 * S);
        animGroup.add(can);
    }
    canisterGeo.dispose();

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.shroudW * 0.5 + 0.15 * S), L.axleY + 0.10 * S, L.shroudZ - 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.shroudW * 0.5 + 0.15 * S, L.axleY + 0.10 * S, L.shroudZ - 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.nozzleFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_exhaust_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mainShroud, nozzleMesh], { name: 'col_exhaust_shroud', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
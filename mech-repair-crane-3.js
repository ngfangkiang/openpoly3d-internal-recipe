// Asset: mech_repair_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism

export const meta = {
    id: 'mech_repair_crane',
    name: 'Mech Repair Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'articulated_crane', 'pipe_ports'],
    sceneTags: ['mech', 'repair', 'crane', 'hangar', 'industrial', 'machinery', 'hydraulic', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hazard_amber',
            options: ['hazard_amber', 'hangar_cobalt', 'titanium_olive']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.3, step: 0.1 },
        boomAngleDeg: { type: 'number', group: 'structure', default: 32, min: 15, max: 55, step: 5 },
        hasWelderPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Bay Crane',
            values: {
                colorway: 'hazard_amber',
                accentColor: '',
                boomLength: 1.9,
                boomAngleDeg: 32,
                hasWelderPod: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Service Arm',
            values: {
                colorway: 'hangar_cobalt',
                accentColor: '',
                boomLength: 1.5,
                boomAngleDeg: 20,
                hasWelderPod: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Titan Gantry Arm',
            values: {
                colorway: 'titanium_olive',
                accentColor: '',
                boomLength: 2.3,
                boomAngleDeg: 48,
                hasWelderPod: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Overhaul Shift',
            values: {
                colorway: 'hazard_amber',
                accentColor: '#00E5FF',
                boomLength: 1.9,
                boomAngleDeg: 38,
                hasWelderPod: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Clean Cargo Hoist',
            values: {
                colorway: 'hangar_cobalt',
                accentColor: '#FF9E2C',
                boomLength: 2.1,
                boomAngleDeg: 25,
                hasWelderPod: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'mech_gantry_scaffold',
        'hydraulic_torque_welder',
        'hangar_power_conduit',
        'heavy_mech_diagnostics_bay'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'hangar_cobalt', 'titanium_olive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 1.5, 2.3, 1.9);
    const boomAngleDeg = clamp(options.boomAngleDeg, 15, 55, 32);
    const hasWelderPod = options.hasWelderPod !== undefined ? Boolean(options.hasWelderPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        boomLength,
        boomAngleDeg,
        hasWelderPod,
        nightMode,
        scale: S
    });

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
        hazard_amber: {
            armor: '#E09A2B',
            frame: '#343B46',
            base: '#252932',
            chrome: '#C8D3DF',
            brass: '#D4A24C',
            rubber: '#262A30',
            glow: '#00E5FF'
        },
        hangar_cobalt: {
            armor: '#3267B8',
            frame: '#363E4A',
            base: '#22262E',
            chrome: '#CFD8E3',
            brass: '#D9A74E',
            rubber: '#252930',
            glow: '#FF9E2C'
        },
        titanium_olive: {
            armor: '#586E53',
            frame: '#333840',
            base: '#23272C',
            chrome: '#C0CAD6',
            brass: '#CFA04A',
            rubber: '#24282C',
            glow: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomRad = THREE.MathUtils.degToRad(boomAngleDeg);
    const forearmDropRad = THREE.MathUtils.degToRad(boomAngleDeg * 1.15 + 14);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        rPedestal: 0.56 * S,
        pedestalH: 0.42 * S,
        slewTopY: 0.64 * S,
        rSlewGear: 0.54 * S,
        deckW: 1.06 * S,
        deckH: 0.16 * S,
        deckD: 1.38 * S,
        trunnionY: 0.58 * S,
        trunnionZ: 0.14 * S,
        cheekX: 0.27 * S,
        boomLen: boomLength * S,
        boomW: 0.34 * S,
        boomH: 0.30 * S,
        jibLen: 1.08 * S,
        jibW: 0.24 * S,
        jibH: 0.22 * S,
        wristLen: 0.24 * S,
        clawX: 0.15 * S,
        clawLen: 0.36 * S,
        rPumpGear: 0.20 * S,
        rCoolingFan: 0.19 * S,
        rPistonCyl: 0.056 * S,
        rPistonRod: 0.032 * S,
        rPin: 0.055 * S,
        boomRad,
        forearmDropRad
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_crane_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.34,
        metalness: 0.44,
        hdrMetalness: 0.72,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGearX = makeMat('mat_crane_gear_x', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotorY = makeMat('mat_crane_rotor_y', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.56,
        depthWrite: false
    });
    const matGlow = makeMat('mat_crane_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B233';
        const stripeW = w * 0.12;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 1.6, 0);
            ctx2d.lineTo(i * stripeW * 1.6 + stripeW, 0);
            ctx2d.lineTo(i * stripeW * 1.6 + stripeW - h * 0.55, h);
            ctx2d.lineTo(i * stripeW * 1.6 - h * 0.55, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.strokeStyle = '#F2B233';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY-04', w * 0.5, h * 0.51, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.15 });

    const matGaugeDecal = makeCanvasDecal('mat_crane_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E64848';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_crane_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TORQUE OK', 26, 56, w - 52);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(26, 84, w * 0.62, 22);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 122, w * 0.48, 22);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.fillRect(26, 160, w * 0.74, 22);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_armor) matByName.mat_crane_armor.color.set(p.armor);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_base) matByName.mat_crane_base.color.set(p.base);
        if (matByName.mat_crane_chrome) matByName.mat_crane_chrome.color.set(p.chrome);
        if (matByName.mat_crane_gear_x) matByName.mat_crane_gear_x.color.set(p.brass);
        if (matByName.mat_crane_glow) {
            matByName.mat_crane_glow.color.set(g);
            setDayEmissive(matByName.mat_crane_glow, g, 0.30);
            setNightEmissive(matByName.mat_crane_glow, g, 1.55);
        }
    });

    // ---- 1. Static Anchored Pedestal Base (animGroup) ----
    const basePlinth = markNamedPart(makeMesh(
        'crane_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const outriggerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.42 * S, 0.025 * S, 2, smooth));
    const footPadGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.32 * S, 0.02 * S, 2, smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.035 * S], [0, 0.035 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const outrigger = makeMesh(`crane_outrigger_${i + 1}`, outriggerArmGeo, matFrame);
        outrigger.position.set(dx * 0.80 * S, 0.12 * S, dz * 0.80 * S);
        outrigger.rotation.y = ang;
        animGroup.add(outrigger);

        const pad = makeMesh(`crane_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(dx * 0.96 * S, 0.035 * S, dz * 0.96 * S);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const anchorBolt = makeMesh(`crane_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        anchorBolt.position.set(dx * 0.96 * S, 0.068 * S, dz * 0.96 * S);
        animGroup.add(anchorBolt);
    }
    outriggerArmGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.06, 0],
        [L.rPedestal * 1.06, 0.08 * S],
        [L.rPedestal * 0.94, 0.12 * S],
        [L.rPedestal * 0.92, L.pedestalH - 0.07 * S],
        [L.rPedestal * 1.02, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.02, L.pedestalH],
        [0, L.pedestalH]
    ], 20);
    const pedestal = markNamedPart(makeMesh('crane_slew_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlewGear, L.rSlewGear * 0.88, 0.48),
        0.09 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matChrome));
    slewGear.position.set(0, L.slewTopY - 0.07 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.036 * S],
        [0.105 * S, 0.036 * S],
        [0.105 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crane_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.5 - 0.02 * S), L.baseH * 0.56, 0);
        animGroup.add(port);
    }
    pipeFlangeGeo.dispose();

    // ---- 2. Rotating Turret Superstructure (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewTopY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh(
        'crane_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, smooth)),
        matFrame
    ));
    turretDeck.position.set(0, L.deckH * 0.5 - 0.01 * S, -0.08 * S);
    turretYawPivot.add(turretDeck);

    const cheekPts = [
        [-0.36 * S, 0],
        [0.44 * S, 0],
        [0.34 * S, 0.64 * S],
        [-0.08 * S, 0.68 * S],
        [-0.36 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, L.deckH - 0.03 * S, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'crane_counterweight_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.54 * S, 0.62 * S, 0.045 * S, 2, smooth)),
        matArmor
    ));
    counterweight.position.set(0, L.deckH + 0.25 * S, -0.46 * S);
    turretYawPivot.add(counterweight);

    const rearVentPanel = makeMesh(
        'crane_rear_louver_bay',
        makeRecessedPanel(0.68 * S, 0.30 * S, 0.07 * S, 0.045 * S, 0.038 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    );
    rearVentPanel.position.set(0, L.deckH + 0.25 * S, -0.77 * S);
    turretYawPivot.add(rearVentPanel);

    const finGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`crane_heat_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.deckH + 0.16 * S + f * 0.06 * S, -0.785 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Top-down hero detail: spinning cooling fan on counterweight roof
    const fanShroudGeo = makeLatheProfile([
        [0, 0],
        [L.rCoolingFan * 1.18, 0],
        [L.rCoolingFan * 1.18, 0.07 * S],
        [L.rCoolingFan * 1.04, 0.07 * S],
        [L.rCoolingFan * 1.04, 0.025 * S],
        [0, 0.025 * S]
    ], 18);
    const fanShroud = makeMesh('crane_cooling_shroud', fanShroudGeo, matFrame);
    fanShroud.position.set(0.20 * S, L.deckH + 0.51 * S, -0.46 * S);
    turretYawPivot.add(fanShroud);
    fanShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.20 * S, L.deckH + 0.545 * S, -0.46 * S], {
        role: 'cooling_fan',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.025 * S], [0.052 * S, -0.025 * S], [0.052 * S, 0.025 * S], [0, 0.025 * S]], 10);
    rotorPivot.add(makeMesh('crane_fan_hub', fanHubGeo, matRotorY));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rCoolingFan * 0.86, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 5; b++) {
        const blade = makeMesh(`crane_fan_blade_${b + 1}`, bladeGeo, matRotorY);
        const a = (b / 5) * Math.PI * 2;
        blade.position.set(Math.cos(a) * L.rCoolingFan * 0.48, 0, Math.sin(a) * L.rCoolingFan * 0.48);
        blade.rotation.y = -a;
        blade.rotation.x = 0.32;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Left-side spinning hydraulic pump drive gear (radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [0.53 * S, L.deckH + 0.25 * S, -0.42 * S], {
        role: 'hydraulic_pump_gear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pumpGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rPumpGear, L.rPumpGear * 0.78, 0.46),
        0.075 * S,
        0.01 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('crane_pump_gear', pumpGearGeo, matGearX)));
    pumpGearGeo.dispose();
    const pumpHubGeo = makeLatheProfile([[0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
    pumpHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_pump_hub', pumpHubGeo, matFrame));
    pumpHubGeo.dispose();

    // Right-side asymmetric operator telemetry console & warning beacon mast
    const consoleBody = markNamedPart(makeMesh(
        'crane_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.38 * S, 0.30 * S, 0.028 * S, 2, smooth)),
        matFrame
    ));
    consoleBody.position.set(-0.56 * S, L.deckH + 0.22 * S, -0.34 * S);
    turretYawPivot.add(consoleBody);

    mountSurfaceDecal('crane_console_screen', consoleBody, matScreenDecal, [0.22 * S, 0.22 * S], {
        face: '-x',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, 0.03 * S],
        parent: turretYawPivot
    });

    const gaugeDialGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.04 * S],
        [0.082 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 16);
    gaugeDialGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('crane_pressure_dial_body', gaugeDialGeo, matChrome);
    gaugeHousing.position.set(-0.50 * S, L.deckH + 0.36 * S, -0.60 * S);
    turretYawPivot.add(gaugeHousing);
    gaugeDialGeo.dispose();

    mountSurfaceDecal('crane_pressure_dial_face', gaugeHousing, matGaugeDecal, [0.14 * S, 0.14 * S], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    const beaconMast = makeStrutBetween(
        'crane_beacon_mast',
        [-0.36 * S, L.deckH + 0.50 * S, -0.62 * S],
        [-0.36 * S, L.deckH + 0.86 * S, -0.62 * S],
        [0.028 * S, 0.022 * S],
        matFrame,
        { embed: 0.02 * S, parent: turretYawPivot }
    );
    const beaconDome = makeMesh('crane_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
    beaconDome.position.set(-0.36 * S, L.deckH + 0.90 * S, -0.62 * S);
    turretYawPivot.add(beaconDome);

    // ---- 3. Nested Articulated Boom Chain (boom_pivot -> forearm_pivot -> wrist_pivot -> claw_l/r_pivot) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-45, 25] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomRad, 0, 0] });

    const mainPinGeo = makeLatheProfile([
        [0, -0.36 * S],
        [L.rPin, -0.36 * S],
        [L.rPin, 0.36 * S],
        [0, 0.36 * S]
    ], 14);
    mainPinGeo.rotateZ(-Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_boom_trunnion_pin', mainPinGeo, matChrome));
    mainPinGeo.dispose();

    const boomMain = markNamedPart(makeMesh(
        'crane_primary_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, L.boomLen + 0.14 * S, 0.036 * S, 2, smooth)),
        matArmor
    ));
    boomMain.position.set(0, 0, L.boomLen * 0.5);
    boomOffset.add(boomMain);

    for (const sgn of [-1, 1]) {
        const trussBay = makeMesh(
            `crane_boom_recess_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.055 * S, L.boomH * 0.56, L.boomLen * 0.56, 0.032 * S, 0.028 * S, 0.008 * S, {
                upAxis: sgn > 0 ? '+x' : '-x'
            }),
            matFrame
        );
        trussBay.position.set(sgn * (L.boomW * 0.5 + 0.012 * S), 0, L.boomLen * 0.48);
        boomOffset.add(trussBay);
    }

    mountSurfaceDecal('crane_boom_hazard_l', boomMain, matHazardDecal, [L.boomLen * 0.42, L.boomH * 0.46], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, 0],
        parent: boomOffset
    });
    mountSurfaceDecal('crane_boom_hazard_r', boomMain, matHazardDecal, [L.boomLen * 0.42, L.boomH * 0.46], {
        face: '-x',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, 0],
        parent: boomOffset
    });

    const boomTopLug = makeMesh(
        'crane_boom_piston_lug',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.22 * S, 0.022 * S, 2, smooth)),
        matFrame
    );
    boomTopLug.position.set(0, L.boomH * 0.5 + 0.05 * S, L.boomLen * 0.56);
    boomOffset.add(boomTopLug);

    // Twin coupled hydraulic lift pistons (turret_yaw_pivot -> boom_offset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_lift_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sgn * 0.24 * S, L.deckH + 0.08 * S, 0.46 * S],
            boomOffset,
            [sgn * 0.24 * S, -L.boomH * 0.46, L.boomLen * 0.44],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.85 }
        );
    }

    // ---- 4. Articulated Knuckle Jib Forearm (forearm_pivot) ----
    const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', boomOffset, [0, 0, L.boomLen], {
        role: 'jib_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 85] }
    }));
    const forearmOffset = makeOffsetGroup(forearmPivot, 'forearm_offset', { rot: [L.forearmDropRad, 0, 0] });

    const elbowHubGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.14 * S, -0.22 * S],
        [0.14 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    elbowHubGeo.rotateZ(-Math.PI * 0.5);
    forearmOffset.add(makeMesh('crane_knuckle_joint_hub', elbowHubGeo, matFrame));
    elbowHubGeo.dispose();

    const jibBody = markNamedPart(makeMesh(
        'crane_jib_forearm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.jibW, L.jibH, L.jibLen + 0.08 * S, 0.03 * S, 2, smooth)),
        matArmor
    ));
    jibBody.position.set(0, 0, L.jibLen * 0.5);
    forearmOffset.add(jibBody);

    const jibCollar = makeMesh(
        'crane_jib_reinforcement_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.jibW + 0.05 * S, L.jibH + 0.05 * S, 0.18 * S, 0.022 * S, 2, smooth)),
        matFrame
    );
    jibCollar.position.set(0, 0, L.jibLen * 0.36);
    forearmOffset.add(jibCollar);

    // Coupled dorsal jib hydraulic piston (boom_offset -> forearm_offset)
    buildTelescopingPiston(
        'jib_pitch_piston',
        boomOffset,
        [0, L.boomH * 0.5 + 0.09 * S, L.boomLen * 0.56],
        forearmOffset,
        [0, L.jibH * 0.5 + 0.08 * S, L.jibLen * 0.36],
        [L.rPistonCyl * 0.88, L.rPistonRod * 0.88],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.022 * S, maxStrokeRatio: 1.9 }
    );

    // Structural toggle: Plasma Welder Sensor Pod & Rear Auxiliary Battery Rack
    if (hasWelderPod) {
        const podHousing = markNamedPart(makeMesh(
            'crane_welder_pod_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.38 * S, 0.026 * S, 2, smooth)),
            matFrame
        ));
        podHousing.position.set(L.jibW * 0.5 + 0.09 * S, 0.02 * S, L.jibLen * 0.68);
        forearmOffset.add(podHousing);

        const emitterBarrelGeo = makeLatheProfile([
            [0, 0],
            [0.055 * S, 0],
            [0.055 * S, 0.09 * S],
            [0.040 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 12);
        emitterBarrelGeo.rotateX(Math.PI * 0.5);
        const emitterBarrel = makeMesh('crane_welder_nozzle', emitterBarrelGeo, matChrome);
        emitterBarrel.position.set(L.jibW * 0.5 + 0.09 * S, 0.02 * S, L.jibLen * 0.68 + 0.18 * S);
        forearmOffset.add(emitterBarrel);
        emitterBarrelGeo.dispose();

        const welderLens = makeMesh('crane_welder_lens', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlass, false);
        welderLens.position.set(L.jibW * 0.5 + 0.09 * S, 0.02 * S, L.jibLen * 0.68 + 0.31 * S);
        forearmOffset.add(welderLens);

        const welderCore = makeMesh('crane_welder_core_glow', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        welderCore.position.set(L.jibW * 0.5 + 0.09 * S, 0.02 * S, L.jibLen * 0.68 + 0.29 * S);
        forearmOffset.add(welderCore);

        const hoseGeo = makeTaperedTube(
            [
                [L.jibW * 0.5 + 0.07 * S, 0.04 * S, L.jibLen * 0.52],
                [L.jibW * 0.5 + 0.15 * S, 0.10 * S, L.jibLen * 0.32],
                [L.jibW * 0.5 + 0.06 * S, 0.06 * S, L.jibLen * 0.10]
            ],
            [0.024 * S, 0.024 * S, 0.022 * S],
            14,
            8
        );
        forearmOffset.add(makeMesh('crane_welder_conduit', hoseGeo, matRubber));
        hoseGeo.dispose();

        const auxRack = markNamedPart(makeMesh(
            'crane_aux_battery_pack',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.028 * S, 2, smooth)),
            matFrame
        ));
        auxRack.position.set(-0.22 * S, L.deckH + 0.62 * S, -0.44 * S);
        turretYawPivot.add(auxRack);

        const cellStrip = makeMesh('crane_battery_charge_bar', makeRoundedBox(0.20 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
        cellStrip.position.set(-0.22 * S, L.deckH + 0.66 * S, -0.605 * S);
        turretYawPivot.add(cellStrip);
    }

    // ---- 5. Wrist Rotator & Articulated Grapple Claws (wrist_pivot -> claw_l/r_pivot + core_pivot) ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', forearmOffset, [0, 0, L.jibLen], {
        role: 'wrist_roll',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    }));

    const wristDrumGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.135 * S, -0.02 * S],
        [0.135 * S, 0.12 * S],
        [0.115 * S, 0.16 * S],
        [0.115 * S, L.wristLen],
        [0, L.wristLen]
    ], 16);
    wristDrumGeo.rotateX(Math.PI * 0.5);
    wristPivot.add(markNamedPart(makeMesh('crane_wrist_rotator_drum', wristDrumGeo, matChrome)));
    wristDrumGeo.dispose();

    const clawYoke = makeMesh(
        'crane_grapple_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.12 * S, 0.022 * S, 2, smooth)),
        matFrame
    );
    clawYoke.position.set(0, 0, L.wristLen);
    wristPivot.add(clawYoke);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wristPivot, [0, 0, L.wristLen + 0.055 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const magRingGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16);
    corePivot.add(makeMesh('crane_magnetic_hoist_core', magRingGeo, matGlow, false));
    magRingGeo.dispose();

    const jawPts = [
        [0, -0.04 * S],
        [0.08 * S, -0.04 * S],
        [0.13 * S, 0.14 * S],
        [0.05 * S, L.clawLen],
        [-0.02 * S, L.clawLen - 0.03 * S],
        [0.04 * S, 0.16 * S],
        [-0.03 * S, 0.02 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${tag}_pivot`, wristPivot, [sgn * L.clawX, 0, L.wristLen + 0.02 * S], {
            role: 'grapple_claw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-35, 25] : [-25, 35] }
        }));
        const mirroredPts = jawPts.map(([px, pz]) => [sgn * px, pz]);
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mirroredPts, 0.085 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
        const jawMesh = makeMesh(`crane_grapple_jaw_${tag}`, jawGeo, matArmor);
        clawPivot.add(jawMesh);
        jawGeo.dispose();

        const gripPad = makeMesh(`crane_claw_grip_pad_${tag}`, makeRoundedBox(0.036 * S, 0.075 * S, 0.12 * S, 0.008 * S, 1, 2.5), matRubber);
        gripPad.position.set(sgn * 0.042 * S, 0, L.clawLen * 0.72);
        clawPivot.add(gripPad);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.19 * S, L.baseH * 0.56, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.19 * S, L.baseH * 0.56, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('claw_tip', wristPivot, [0, 0, L.wristLen + L.clawLen * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_muzzle']
    });

    addAutoCollider([basePlinth, pedestal], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, counterweight], { name: 'col_crane_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([boomMain], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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
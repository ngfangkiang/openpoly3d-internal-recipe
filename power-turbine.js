// Asset: power_turbine | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'power_turbine',
    name: 'Industrial Power Turbine',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generator'],
    sceneTags: ['turbine', 'power', 'generator', 'energy', 'machinery', 'industrial', 'rotor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'hazard_amber', 'clean_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        hasIntakeShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Teal Turbine',
            values: { colorway: 'industrial_teal', accentColor: '', bladeCount: 10, hasExhaustStack: true, hasIntakeShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Rotor Unit',
            values: { colorway: 'clean_ceramic', accentColor: '', bladeCount: 6, hasExhaustStack: false, hasIntakeShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 14-Blade Generator',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 14, hasExhaustStack: true, hasIntakeShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Power Core',
            values: { colorway: 'industrial_teal', accentColor: '#00E5FF', bladeCount: 12, hasExhaustStack: true, hasIntakeShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Shrouded Drive',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bladeCount: 8, hasExhaustStack: false, hasIntakeShroud: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['power_transformer_unit', 'high_pressure_pipe_manifold', 'turbine_control_console', 'cooling_tower_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'hazard_amber', 'clean_ceramic'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const hasIntakeShroud = options.hasIntakeShroud !== undefined ? Boolean(options.hasIntakeShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasExhaustStack, hasIntakeShroud, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_teal: { casing: '#2E6A6E', trim: '#3B4450', blade: '#C4D0DC', brass: '#D4A24C', base: '#343A42', glow: '#00E5FF' },
        hazard_amber: { casing: '#C87A28', trim: '#363C46', blade: '#B8C4D0', brass: '#D8AE56', base: '#2D3138', glow: '#FF9E2C' },
        clean_ceramic: { casing: '#DCE4EC', trim: '#4A5564', blade: '#A8B8C8', brass: '#C89B48', base: '#3B424C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasExhaustStack,
        hasIntakeShroud,
        baseW: 1.66 * S,
        baseH: 0.20 * S,
        baseD: 2.04 * S,
        skidH: 0.10 * S,
        axleY: 0.94 * S,
        rCasing: 0.46 * S,
        rGenDrum: 0.36 * S,
        rRotorHub: 0.15 * S,
        rBladeTip: 0.43 * S,
        rShroudIn: 0.48 * S,
        rShroudOut: 0.56 * S,
        rotorZ: 0.66 * S,
        cabX: 0.65 * S,
        cabY: 0.74 * S,
        cabZ: -0.06 * S,
        rGauge: 0.095 * S,
        portX: 0.82 * S,
        portY: 0.68 * S,
        portAZ: -0.16 * S,
        portBZ: -0.58 * S,
        rStack: 0.13 * S
    });

    const matBase = makeMat('mat_turb_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matRubber = makeMat('mat_turb_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matCasing = makeMat('mat_turb_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matCastIron = makeMat('mat_turb_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matRotorBlade = makeMat('mat_turb_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_turb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_turb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_turb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_turb_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3E50';
        ctx2d.lineWidth = 4;
        for (let i = 1; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(24, (h * i) / 4);
            ctx2d.lineTo(w - 24, (h * i) / 4);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.68);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.lineTo(w * 0.52, h * 0.58);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.lineTo(w - 32, h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TURB-01 MW', 32, 56, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('42.8 HZ', 32, h - 36, w - 64);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_turb_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 1.95, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.80, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_turb_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH RPM', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 512, height: 128, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turb_casing) matByName.mat_turb_casing.color.set(p.casing);
        if (matByName.mat_turb_iron) matByName.mat_turb_iron.color.set(p.trim);
        if (matByName.mat_turb_blade) matByName.mat_turb_blade.color.set(p.blade);
        if (matByName.mat_turb_brass) matByName.mat_turb_brass.color.set(p.brass);
        if (matByName.mat_turb_base) matByName.mat_turb_base.color.set(p.base);
        if (matByName.mat_turb_glow) {
            matByName.mat_turb_glow.color.set(g);
            setDayEmissive(matByName.mat_turb_glow, g, 0.28);
            setNightEmissive(matByName.mat_turb_glow, g, 1.55);
        }
        if (matByName.mat_turb_telemetry) {
            setDayEmissive(matByName.mat_turb_telemetry, g, 0.30);
            setNightEmissive(matByName.mat_turb_telemetry, g, 1.20);
        }
        if (matByName.mat_turb_gauge) {
            setDayEmissive(matByName.mat_turb_gauge, g, 0.22);
            setNightEmissive(matByName.mat_turb_gauge, g, 1.15);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'turb_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.skidH, 1.80 * S, 0.018 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`turb_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidGeo, matCastIron);
        skid.position.set(sx * 0.46 * S, L.baseH + L.skidH * 0.5 - 0.01 * S, -0.02 * S);
        animGroup.add(skid);
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`turb_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.66 * S, L.baseH + 0.014 * S, sz * 0.78 * S);
            const bolt = makeMesh(`turb_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.66 * S, L.baseH + 0.046 * S, sz * 0.78 * S);
            animGroup.add(pad, bolt);
        }
    }
    skidGeo.dispose();
    padGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.42 * S, 0.24 * S, 0.028 * S, 2, 2.45));
    for (const [idx, sz] of [0.28 * S, -0.44 * S].entries()) {
        const saddle = makeMesh(`turb_pedestal_saddle_${idx + 1}`, saddleGeo, matCastIron);
        saddle.position.set(0, L.baseH + L.skidH + 0.18 * S, sz);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const casingPts = [
        [0, -0.92 * S],
        [0.24 * S, -0.92 * S],
        [0.34 * S, -0.84 * S],
        [L.rGenDrum, -0.78 * S],
        [L.rGenDrum, -0.26 * S],
        [0.42 * S, -0.20 * S],
        [L.rCasing, -0.14 * S],
        [L.rCasing, 0.42 * S],
        [0.38 * S, 0.52 * S],
        [0.24 * S, 0.58 * S],
        [0, 0.58 * S]
    ];
    const casingGeo = bakeConvexEdgeHighlight(makeLatheProfile(casingPts, 24));
    casingGeo.rotateX(Math.PI * 0.5);
    const casingMesh = markNamedPart(makeMesh('turb_main_casing', casingGeo, matCasing));
    casingMesh.position.set(0, L.axleY, 0);
    animGroup.add(casingMesh);
    casingGeo.dispose();

    const flangeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.09 * S, 0.64 * S, 0.016 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`turb_casing_flange_${sx > 0 ? 'l' : 'r'}`, flangeRibGeo, matCastIron);
        rib.position.set(sx * (L.rCasing + 0.02 * S), L.axleY, 0.14 * S);
        animGroup.add(rib);
        for (const bz of [-0.08 * S, 0.14 * S, 0.36 * S]) {
            const fb = makeMesh(`turb_flange_bolt_${sx > 0 ? 'l' : 'r'}_${Math.round(bz * 100)}`, boltGeo, matBrass);
            fb.position.set(sx * (L.rCasing + 0.03 * S), L.axleY + 0.056 * S, bz);
            animGroup.add(fb);
        }
    }
    flangeRibGeo.dispose();
    boltGeo.dispose();

    const finRingGeo = makeLatheProfile([
        [L.rGenDrum - 0.02 * S, -0.018 * S],
        [L.rGenDrum + 0.065 * S, -0.014 * S],
        [L.rGenDrum + 0.065 * S, 0.014 * S],
        [L.rGenDrum - 0.02 * S, 0.018 * S],
        [L.rGenDrum - 0.02 * S, -0.018 * S]
    ], 22);
    finRingGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`turb_gen_cooling_fin_${i + 1}`, finRingGeo, matCastIron);
        fin.position.set(0, L.axleY, -0.34 * S - i * 0.10 * S);
        animGroup.add(fin);
    }
    finRingGeo.dispose();

    const rearBox = markNamedPart(makeMesh(
        'turb_rear_junction_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.40 * S, 0.22 * S, 0.05 * S, 0.03 * S, 0.014 * S, { upAxis: '-z' })),
        matCastIron
    ));
    rearBox.position.set(0, L.axleY - 0.04 * S, -0.88 * S);
    animGroup.add(rearBox);

    const statorRingGeo = new THREE.TorusGeometry(L.rBladeTip * 0.64, 0.022 * S, 8, 24);
    const statorRing = makeMesh('turb_stator_glow_ring', statorRingGeo, matGlow, false);
    statorRing.position.set(0, L.axleY, 0.575 * S);
    animGroup.add(statorRing);
    statorRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubPts = [
        [0, -0.14 * S],
        [L.rRotorHub, -0.14 * S],
        [L.rRotorHub, 0.04 * S],
        [L.rRotorHub * 0.78, 0.14 * S],
        [L.rRotorHub * 0.36, 0.23 * S],
        [0, 0.26 * S]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubPts, 18));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('turb_rotor_nose_cone', hubGeo, matRotorBlade)));
    hubGeo.dispose();

    const hubCollarGeo = new THREE.TorusGeometry(L.rRotorHub * 0.96, 0.022 * S, 8, 18);
    const hubCollar = makeMesh('turb_rotor_collar', hubCollarGeo, matBrass);
    hubCollar.position.set(0, 0, 0.04 * S);
    rotorPivot.add(hubCollar);
    hubCollarGeo.dispose();

    const bladeLen = L.rBladeTip - L.rRotorHub * 0.72;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, bladeLen, 0.024 * S, 0.008 * S, 1, 2.3, 0.72));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`turb_rotor_blade_${i + 1}`, bladeGeo, matRotorBlade);
        blade.position.set(0, L.rRotorHub * 0.72 + bladeLen * 0.5, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    if (L.hasIntakeShroud) {
        const shroudPts = [
            [L.rShroudIn, 0.46 * S],
            [L.rShroudOut, 0.46 * S],
            [L.rShroudOut + 0.02 * S, 0.76 * S],
            [L.rShroudOut + 0.05 * S, 0.88 * S],
            [L.rShroudIn + 0.03 * S, 0.88 * S],
            [L.rShroudIn, 0.74 * S],
            [L.rShroudIn, 0.46 * S]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudPts, 26));
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroudMesh = markNamedPart(makeMesh('turb_intake_shroud', shroudGeo, matCasing));
        shroudMesh.position.set(0, L.axleY, 0);
        animGroup.add(shroudMesh);
        shroudGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const sa = (k * Math.PI) / 2 + Math.PI / 4;
            const pInner = [Math.cos(sa) * 0.34 * S, L.axleY + Math.sin(sa) * 0.34 * S, 0.50 * S];
            const pOuter = [Math.cos(sa) * (L.rShroudIn + 0.02 * S), L.axleY + Math.sin(sa) * (L.rShroudIn + 0.02 * S), 0.54 * S];
            makeStrutBetween(`turb_shroud_strut_${k + 1}`, pInner, pOuter, 0.028 * S, matCastIron, { embed: 0.025 * S, parent: animGroup });
        }
    }

    const cabStand = makeMesh('turb_console_stand', makeRoundedBox(0.22 * S, 0.38 * S, 0.42 * S, 0.018 * S, 1, 2.5), matCastIron);
    cabStand.position.set(L.cabX, L.baseH + 0.18 * S, L.cabZ);
    animGroup.add(cabStand);

    const controlCab = markNamedPart(makeMesh(
        'turb_control_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.62 * S, 0.54 * S, 0.042 * S, 0.026 * S, 0.014 * S, { upAxis: '+x' })),
        matCastIron
    ));
    controlCab.position.set(L.cabX, L.cabY, L.cabZ);
    animGroup.add(controlCab);

    mountSurfaceDecal('turb_telemetry_screen', controlCab, matTelemetry, [0.42 * S, 0.24 * S], {
        face: '+x', offsetUV: [0, 0.08 * S], insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const screenGlass = makeMesh('turb_screen_glass', makeRoundedBox(0.012 * S, 0.26 * S, 0.44 * S, 0.004 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(L.cabX + 0.132 * S, L.cabY + 0.08 * S, L.cabZ);
    animGroup.add(screenGlass);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('turb_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.position.set(L.cabX, L.cabY + 0.14 * S, L.cabZ + 0.26 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('turb_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh('turb_beacon_base', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]
    ], 12), matCastIron);
    beaconBase.position.set(L.cabX, L.cabY + 0.30 * S, L.cabZ - 0.14 * S);
    const beaconDome = makeMesh('turb_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false);
    beaconDome.position.set(L.cabX, L.cabY + 0.39 * S, L.cabZ - 0.14 * S);
    animGroup.add(beaconBase, beaconDome);

    const sideHatch = makeMesh('turb_side_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 0.52 * S, 0.014 * S, 1, 2.5)), matCastIron);
    sideHatch.position.set(-L.rCasing - 0.01 * S, L.axleY - 0.18 * S, 0.14 * S);
    animGroup.add(sideHatch);
    mountSurfaceDecal('turb_hazard_plate', sideHatch, matHazard, [0.44 * S, 0.11 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.115 * S, 0.045 * S], [0.115 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const portAFlange = makeMesh('turb_port_a_flange', portFlangeGeo, matCastIron);
    portAFlange.rotation.z = -Math.PI * 0.5;
    portAFlange.position.set(-L.portX, L.portY, L.portAZ);
    const portBFlange = makeMesh('turb_port_b_flange', portFlangeGeo, matCastIron);
    portBFlange.rotation.z = Math.PI * 0.5;
    portBFlange.position.set(L.portX, L.portY, L.portBZ);
    animGroup.add(portAFlange, portBFlange);
    portFlangeGeo.dispose();

    const pipeAGeo = makeTaperedTube([
        [-L.portX + 0.06 * S, L.portY, L.portAZ],
        [-0.58 * S, L.portY + 0.08 * S, L.portAZ],
        [-0.36 * S, L.axleY - 0.06 * S, L.portAZ + 0.06 * S]
    ], 0.095 * S, 12, 12);
    const pipeBGeo = makeTaperedTube([
        [L.portX - 0.06 * S, L.portY, L.portBZ],
        [0.54 * S, L.portY + 0.10 * S, L.portBZ],
        [0.28 * S, L.axleY - 0.04 * S, L.portBZ]
    ], 0.095 * S, 12, 12);
    animGroup.add(makeMesh('turb_intake_pipe', pipeAGeo, matCastIron), makeMesh('turb_outlet_pipe', pipeBGeo, matCastIron));
    pipeAGeo.dispose();
    pipeBGeo.dispose();

    if (L.hasExhaustStack) {
        const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rStack * 1.25, 0], [L.rStack * 1.25, 0.08 * S],
            [L.rStack, 0.10 * S], [L.rStack * 0.88, 0.56 * S],
            [L.rStack * 1.10, 0.62 * S], [L.rStack * 1.10, 0.68 * S], [0, 0.68 * S]
        ], 16));
        const exhaustStack = markNamedPart(makeMesh('turb_exhaust_stack', stackGeo, matCastIron));
        exhaustStack.position.set(-0.18 * S, L.axleY + L.rCasing - 0.08 * S, -0.06 * S);
        animGroup.add(exhaustStack);
        stackGeo.dispose();

        const valveStem = makeMesh('turb_valve_stem', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.032 * S, 0.16 * S], [0, 0.16 * S]], 10), matBrass);
        valveStem.position.set(0.18 * S, L.axleY + L.rCasing - 0.06 * S, 0.04 * S);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.18 * S, L.axleY + L.rCasing + 0.11 * S, 0.04 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.14 * S, 0.020 * S, 8, 16);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('turb_valve_rim', vRimGeo, matBrass));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.26 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('turb_valve_spoke_1', vSpokeGeo, matCastIron);
        const sp2 = makeMesh('turb_valve_spoke_2', vSpokeGeo, matCastIron);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portAZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portBZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_turbine_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(casingMesh, { name: 'col_turbine_casing', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(controlCab, { name: 'col_turbine_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
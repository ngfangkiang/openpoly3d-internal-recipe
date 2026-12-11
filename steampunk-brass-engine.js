// Asset: steampunk_brass_engine | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Horizontal riveted brass boiler, concentric spur-gear flywheel, flyball governor & steam manifold

export const meta = {
    id: 'steampunk_brass_engine',
    name: 'Steampunk Brass Engine',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pressure_boiler'],
    sceneTags: ['steampunk', 'engine', 'boiler', 'flywheel', 'brass', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'copper_foundry', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasDualStacks: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian Brass Engine',
            values: { colorway: 'victorian_brass', accentColor: '', teethCount: 14, hasDualStacks: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Iron Boiler',
            values: { colorway: 'obsidian_iron', accentColor: '', teethCount: 10, hasDualStacks: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Foundry Drive',
            values: { colorway: 'copper_foundry', accentColor: '', teethCount: 18, hasDualStacks: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Furnace Active',
            values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', teethCount: 14, hasDualStacks: true, hasValveWheel: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Aether Single-Stack Unit',
            values: { colorway: 'copper_foundry', accentColor: '#00E5FF', teethCount: 12, hasDualStacks: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'steampunk_clockwork_turbine',
        'steampunk_aether_condenser',
        'steampunk_flanged_pipe_manifold',
        'steampunk_pressure_governor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'copper_foundry', 'obsidian_iron'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasDualStacks = options.hasDualStacks !== undefined ? Boolean(options.hasDualStacks) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasDualStacks, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_brass: {
            boiler: '#9C5B34', brass: '#D4A24C', iron: '#343A42',
            base: '#525964', rubber: '#262A30', valve: '#A83232', glow: '#FF9E2C'
        },
        copper_foundry: {
            boiler: '#B8663E', brass: '#CFA052', iron: '#2F3640',
            base: '#4C545E', rubber: '#22262C', valve: '#2F6FD6', glow: '#FF7A24'
        },
        obsidian_iron: {
            boiler: '#464D58', brass: '#C49A48', iron: '#282D34',
            base: '#3E444D', rubber: '#1D2026', valve: '#B84238', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.62 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        bedW: 1.42 * S,
        bedH: 0.10 * S,
        bedD: 0.94 * S,
        bedTopY: 0.26 * S,
        boilerZ: -0.14 * S,
        boilerY: 0.72 * S,
        rBoiler: 0.34 * S,
        boilerLen: 1.12 * S,
        boilerTopY: 1.06 * S,
        axleX: 0.24 * S,
        axleY: 0.66 * S,
        axleZ: 0.30 * S,
        rGear: 0.38 * S,
        rFlywheel: 0.32 * S,
        rGauge: 0.125 * S,
        rStack: 0.088 * S,
        govX: 0.34 * S,
        govY: 1.12 * S,
        valveX: -0.54 * S,
        valveY: 0.58 * S,
        valveZ: 0.24 * S
    });

    const matBase = makeMat('mat_eng_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_eng_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matIron = makeMat('mat_eng_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBoiler = makeMat('mat_eng_boiler', 'primary_surface', {
        color: pal.boiler, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_eng_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpinZ = makeMat('mat_eng_brass_spin_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matIronSpinZ = makeMat('mat_eng_iron_spin_z', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matBrassSpinY = makeMat('mat_eng_brass_spin_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_eng_valve', 'cloth_accent', {
        color: pal.valve, roughness: 0.34, metalness: 0.24, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_eng_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_eng_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_eng_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2A1A';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, -0.35 * Math.PI, 0.15 * Math.PI);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2A221B';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 11; i++) {
            const a = (0.75 + i * 0.15) * Math.PI;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2A221B';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + w * 0.24, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.08, cy + w * 0.06);
        ctx2d.lineTo(cx + w * 0.26, cy - w * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2A1A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF0D0', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });

    const matPlateDecal = makeCanvasDecal('mat_eng_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A221B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 46px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV STEAM', w * 0.5, h * 0.56, w * 0.82);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PRESSURE 180 PSI', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eng_boiler) matByName.mat_eng_boiler.color.set(p.boiler);
        if (matByName.mat_eng_brass) matByName.mat_eng_brass.color.set(p.brass);
        if (matByName.mat_eng_brass_spin_z) matByName.mat_eng_brass_spin_z.color.set(p.brass);
        if (matByName.mat_eng_brass_spin_y) matByName.mat_eng_brass_spin_y.color.set(p.brass);
        if (matByName.mat_eng_iron) matByName.mat_eng_iron.color.set(p.iron);
        if (matByName.mat_eng_iron_spin_z) matByName.mat_eng_iron_spin_z.color.set(p.iron);
        if (matByName.mat_eng_base) matByName.mat_eng_base.color.set(p.base);
        if (matByName.mat_eng_rubber) matByName.mat_eng_rubber.color.set(p.rubber);
        if (matByName.mat_eng_valve) matByName.mat_eng_valve.color.set(p.valve);
        if (matByName.mat_eng_glow) {
            matByName.mat_eng_glow.color.set(g);
            setDayEmissive(matByName.mat_eng_glow, g, 0.36);
            setNightEmissive(matByName.mat_eng_glow, g, 1.60);
        }
        if (matByName.mat_eng_gauge_decal) {
            setNightEmissive(matByName.mat_eng_gauge_decal, g, 0.85);
        }
    });

    // ---- 1. Foundation Plinth, Isolation Pads & Cast-Iron Bedplate ----
    const baseSlab = markNamedPart(makeMesh('eng_stone_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const bedPlate = markNamedPart(makeMesh('eng_iron_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.024 * S, 2, 2.5)), matIron));
    bedPlate.position.set(0, L.baseH + L.bedH * 0.5 - 0.010 * S, 0);
    animGroup.add(bedPlate);

    const padGeo = makeRoundedBox(0.20 * S, 0.04 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`eng_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad);
            const bolt = makeMesh(`eng_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.028 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Primary Horizontal Riveted Boiler Drum & Saddles ----
    const halfB = L.boilerLen * 0.5;
    const boilerPts = [
        [0, -halfB - 0.10 * S],
        [L.rBoiler * 0.58, -halfB - 0.08 * S],
        [L.rBoiler * 0.90, -halfB - 0.03 * S],
        [L.rBoiler, -halfB + 0.02 * S],
        [L.rBoiler, halfB - 0.02 * S],
        [L.rBoiler * 0.90, halfB + 0.03 * S],
        [L.rBoiler * 0.58, halfB + 0.08 * S],
        [0, halfB + 0.10 * S]
    ];
    const boilerGeo = makeLatheProfile(boilerPts, 20);
    boilerGeo.rotateZ(-Math.PI * 0.5);
    const boilerDrum = markNamedPart(makeMesh('eng_boiler_drum', boilerGeo, matBoiler));
    boilerDrum.position.set(0, L.boilerY, L.boilerZ);
    animGroup.add(boilerDrum);
    boilerGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.58 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(`eng_boiler_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matIron);
        cradle.position.set(sx * 0.36 * S, L.bedTopY + 0.15 * S, L.boilerZ);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rBoiler - 0.01 * S, -0.034 * S],
        [L.rBoiler + 0.022 * S, -0.028 * S],
        [L.rBoiler + 0.022 * S, 0.028 * S],
        [L.rBoiler - 0.01 * S, 0.034 * S]
    ], 20);
    bandGeo.rotateZ(-Math.PI * 0.5);
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 6, 5);
    for (const [idx, bx] of [-0.36 * S, 0, 0.36 * S].entries()) {
        const band = makeMesh(`eng_boiler_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(bx, L.boilerY, L.boilerZ);
        animGroup.add(band);
        for (let r = 0; r < 8; r++) {
            const ang = (r / 8) * Math.PI * 2 + 0.2;
            const riv = makeMesh(`eng_band_${idx + 1}_rivet_${r + 1}`, rivetGeo, matBrass);
            riv.position.set(
                bx,
                L.boilerY + Math.sin(ang) * (L.rBoiler + 0.020 * S),
                L.boilerZ + Math.cos(ang) * (L.rBoiler + 0.020 * S)
            );
            animGroup.add(riv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // Top-down detail: Boiler inspection manhole + brass oil lubricator cups
    const manholeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.105 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const manhole = markNamedPart(makeMesh('eng_top_manhole', manholeGeo, matIron));
    manhole.position.set(0.06 * S, L.boilerTopY - 0.018 * S, L.boilerZ);
    animGroup.add(manhole);
    manholeGeo.dispose();

    const oilCupGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0.042 * S, 0.08 * S], [0, 0.085 * S]
    ], 10);
    for (const [i, ox] of [-0.14 * S, 0.16 * S].entries()) {
        const cup = makeMesh(`eng_oil_cup_${i + 1}`, oilCupGeo, matBrass);
        cup.position.set(ox, L.boilerTopY - 0.012 * S, L.boilerZ + 0.14 * S);
        cup.rotation.x = 0.42;
        animGroup.add(cup);
    }
    oilCupGeo.dispose();

    // ---- 3. Recessed Front Firebox Furnace & Glowing Ember Core ----
    const fireboxHousing = markNamedPart(makeMesh(
        'eng_firebox_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.34 * S, 0.24 * S, 0.055 * S, 0.08 * S, 0.016 * S, { face: '+z' })),
        matIron
    ));
    fireboxHousing.position.set(-0.24 * S, L.bedTopY + 0.16 * S, 0.20 * S);
    animGroup.add(fireboxHousing);

    const emberCore = markNamedPart(makeMesh(
        'eng_firebox_embers',
        makeRoundedBox(0.28 * S, 0.20 * S, 0.06 * S, 0.016 * S, 2, 2.4),
        matGlow,
        false
    ));
    emberCore.position.set(-0.24 * S, L.bedTopY + 0.16 * S, 0.255 * S);
    animGroup.add(emberCore);

    const grateBarGeo = makeRoundedBox(0.30 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let g = 0; g < 3; g++) {
        const bar = makeMesh(`eng_firebox_grate_${g + 1}`, grateBarGeo, matBrass);
        bar.position.set(-0.24 * S, L.bedTopY + 0.10 * S + g * 0.06 * S, 0.30 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // ---- 4. Hero Rotary Assembly 1: Concentric Spur Gear & Spoked Flywheel (gear_pivot, Z-spin) ----
    const bearingPedestal = markNamedPart(makeMesh(
        'eng_bearing_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.48 * S, 0.26 * S, 0.026 * S, 2, 2.5)),
        matIron
    ));
    bearingPedestal.position.set(L.axleX, L.bedTopY + 0.22 * S, 0.12 * S);
    animGroup.add(bearingPedestal);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.axleX, L.axleY, L.axleZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46), 0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 })
    );
    const mainGear = markNamedPart(makeMesh('eng_primary_spur_gear', cogGeo, matBrassSpinZ));
    mainGear.position.set(0, 0, 0.04 * S);
    gearPivot.add(mainGear);
    cogGeo.dispose();

    const flywheelRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.044 * S, 10, 22);
    const flywheelRim = markNamedPart(makeMesh('eng_flywheel_rim', flywheelRimGeo, matIronSpinZ));
    flywheelRim.position.set(0, 0, -0.05 * S);
    gearPivot.add(flywheelRim);
    flywheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rFlywheel * 1.88, 0.042 * S, 0.036 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const spoke = makeMesh(`eng_flywheel_spoke_${k + 1}`, spokeGeo, matBrassSpinZ);
        spoke.rotation.z = (k * Math.PI) / 3;
        spoke.position.set(0, 0, -0.05 * S);
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    const axleHubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.095 * S, -0.14 * S], [0.115 * S, -0.08 * S],
        [0.115 * S, 0.09 * S], [0.075 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    axleHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('eng_flywheel_hub', axleHubGeo, matIronSpinZ));
    axleHubGeo.dispose();

    // ---- 5. Hero Rotary Assembly 2: Vertical Centrifugal Flyball Governor (rotor_pivot, Y-spin) ----
    const govCollarGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]
    ], 14);
    const govCollar = makeMesh('eng_governor_collar', govCollarGeo, matBrass);
    govCollar.position.set(L.govX, L.boilerTopY - 0.02 * S, L.boilerZ);
    animGroup.add(govCollar);
    govCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.govX, L.govY, L.boilerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -0.04 * S], [0.024 * S, -0.04 * S], [0.024 * S, 0.28 * S],
        [0.046 * S, 0.29 * S], [0.046 * S, 0.33 * S], [0, 0.35 * S]
    ], 12);
    rotorPivot.add(makeMesh('eng_governor_spindle', spindleGeo, matBrassSpinY));
    spindleGeo.dispose();

    const flyballGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`eng_gov_upper_arm_${tag}`, [0, 0.28 * S, 0], [sgn * 0.14 * S, 0.14 * S, 0], 0.012 * S, matBrassSpinY, { parent: rotorPivot });
        makeStrutBetween(`eng_gov_lower_arm_${tag}`, [0, 0.06 * S, 0], [sgn * 0.11 * S, 0.16 * S, 0], 0.010 * S, matBrassSpinY, { parent: rotorPivot });
        const ball = makeMesh(`eng_gov_flyball_${tag}`, flyballGeo, matBrassSpinY);
        ball.position.set(sgn * 0.145 * S, 0.135 * S, 0);
        rotorPivot.add(ball);
    }
    flyballGeo.dispose();

    // ---- 6. Structure Knob 1: Dual Victorian Smokestacks vs Single Domed Stack ----
    if (hasDualStacks) {
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.35, 0], [L.rStack * 1.35, 0.05 * S],
            [L.rStack, 0.08 * S], [L.rStack * 0.92, 0.50 * S],
            [L.rStack * 1.42, 0.58 * S], [L.rStack * 1.38, 0.64 * S],
            [L.rStack * 0.85, 0.62 * S], [0, 0.56 * S]
        ], 14);
        for (const [i, sx] of [-0.38 * S, -0.10 * S].entries()) {
            const st = markNamedPart(makeMesh(`eng_smokestack_${i + 1}`, stackGeo, matIron));
            st.position.set(sx, L.boilerTopY - 0.03 * S, L.boilerZ);
            animGroup.add(st);
            const crownBand = makeMesh(`eng_stack_crown_${i + 1}`, makeLatheProfile([
                [0, 0], [L.rStack * 1.46, 0], [L.rStack * 1.46, 0.045 * S], [0, 0.045 * S]
            ], 14), matBrass);
            crownBand.position.set(sx, L.boilerTopY + 0.54 * S, L.boilerZ);
            animGroup.add(crownBand);
        }
        stackGeo.dispose();
        makeStrutBetween('eng_stack_crossbrace', [-0.38 * S, L.boilerTopY + 0.34 * S, L.boilerZ], [-0.10 * S, L.boilerTopY + 0.34 * S, L.boilerZ], 0.018 * S, matBrass, { parent: animGroup });

        // Asymmetric brass steam whistle mounted on outer left stack
        const whistleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.16 * S], [0.034 * S, 0.18 * S], [0, 0.21 * S]
        ], 10);
        const whistle = markNamedPart(makeMesh('eng_steam_whistle', whistleGeo, matBrass));
        whistle.position.set(-0.50 * S, L.boilerTopY + 0.24 * S, L.boilerZ);
        animGroup.add(whistle);
        whistleGeo.dispose();
        makeStrutBetween('eng_whistle_pipe', [-0.38 * S, L.boilerTopY + 0.26 * S, L.boilerZ], [-0.50 * S, L.boilerTopY + 0.26 * S, L.boilerZ], 0.014 * S, matBrass, { parent: animGroup });
    } else {
        const singleStackGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S],
            [0.125 * S, 0.10 * S], [0.115 * S, 0.38 * S],
            [0.165 * S, 0.44 * S], [0.12 * S, 0.48 * S], [0, 0.44 * S]
        ], 16);
        const singleStack = markNamedPart(makeMesh('eng_single_dome_stack', singleStackGeo, matIron));
        singleStack.position.set(-0.24 * S, L.boilerTopY - 0.03 * S, L.boilerZ);
        animGroup.add(singleStack);
        singleStackGeo.dispose();
    }

    // ---- 7. Front-Left Brass Pressure Gauge & Glass Aether Sight-Tube ----
    const gaugePipeGeo = makeTaperedTube([
        [-0.26 * S, L.boilerY + 0.20 * S, L.boilerZ + 0.22 * S],
        [-0.26 * S, L.boilerY + 0.24 * S, 0.14 * S],
        [-0.26 * S, L.boilerY + 0.20 * S, 0.23 * S]
    ], 0.024 * S, 10, 8);
    animGroup.add(makeMesh('eng_gauge_pipe', gaugePipeGeo, matBrass));
    gaugePipeGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rGauge, -0.05 * S], [L.rGauge, 0.05 * S], [0, 0.05 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('eng_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.26 * S, L.boilerY + 0.20 * S, 0.26 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.016 * S, 8, 20);
    const gaugeBezel = makeMesh('eng_pressure_gauge_bezel', gaugeBezelGeo, matIron);
    gaugeBezel.position.set(-0.26 * S, L.boilerY + 0.20 * S, 0.312 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('eng_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric right-shoulder glass aether/water sight-tube
    const sightX = 0.52 * S;
    const sightZ = 0.12 * S;
    const sightCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const sightBot = makeMesh('eng_sight_cap_bot', sightCapGeo, matBrass);
    sightBot.position.set(sightX, L.bedTopY + 0.26 * S, sightZ);
    const sightTop = makeMesh('eng_sight_cap_top', sightCapGeo, matBrass);
    sightTop.position.set(sightX, L.bedTopY + 0.62 * S, sightZ);
    animGroup.add(sightBot, sightTop);
    sightCapGeo.dispose();

    const liquidGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.34 * S], [0, 0.34 * S]], 12);
    const sightLiquid = markNamedPart(makeMesh('eng_sight_aether_core', liquidGeo, matGlow, false));
    sightLiquid.position.set(sightX, L.bedTopY + 0.29 * S, sightZ);
    animGroup.add(sightLiquid);
    liquidGeo.dispose();

    const glassTubeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.34 * S], [0, 0.34 * S]], 14);
    const sightGlass = makeMesh('eng_sight_glass_tube', glassTubeGeo, matGlass, false);
    sightGlass.position.set(sightX, L.bedTopY + 0.29 * S, sightZ);
    animGroup.add(sightGlass);
    glassTubeGeo.dispose();

    makeStrutBetween('eng_sight_pipe_bot', [0.36 * S, L.bedTopY + 0.28 * S, L.boilerZ + 0.16 * S], [sightX, L.bedTopY + 0.28 * S, sightZ], 0.018 * S, matBrass, { parent: animGroup });
    makeStrutBetween('eng_sight_pipe_top', [0.36 * S, L.bedTopY + 0.64 * S, L.boilerZ + 0.16 * S], [sightX, L.bedTopY + 0.64 * S, sightZ], 0.018 * S, matBrass, { parent: animGroup });

    // ---- 8. Structure Knob 2: Articulated Side Steam Valve Wheel ----
    if (hasValveWheel) {
        const feedPipeGeo = makeTaperedTube([
            [-0.48 * S, L.boilerY - 0.10 * S, L.boilerZ + 0.10 * S],
            [-0.54 * S, L.valveY, 0.08 * S],
            [L.valveX, L.valveY, L.valveZ - 0.04 * S]
        ], 0.032 * S, 12, 10);
        animGroup.add(makeMesh('eng_valve_feed_pipe', feedPipeGeo, matBoiler));
        feedPipeGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.145 * S, 0.022 * S, 8, 16);
        valvePivot.add(makeMesh('eng_valve_wheel_rim', vRimGeo, matValve));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(0.27 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const vSp1 = makeMesh('eng_valve_spoke_1', vSpokeGeo, matBrassSpinZ);
        const vSp2 = makeMesh('eng_valve_spoke_2', vSpokeGeo, matBrassSpinZ);
        vSp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        vSpokeGeo.dispose();

        const vNutGeo = makeLatheProfile([[0, -0.05 * S], [0.036 * S, -0.05 * S], [0.036 * S, 0.032 * S], [0, 0.038 * S]], 8);
        vNutGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('eng_valve_center_nut', vNutGeo, matBrassSpinZ));
        vNutGeo.dispose();
    }

    // ---- 9. Back-3/4 Polish: Rear Inspection Hatch, Nameplate, Manifold & Ribs ----
    const rearPanel = markNamedPart(makeMesh(
        'eng_rear_service_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.54 * S, 0.30 * S, 0.16 * S, 0.045 * S, 0.04 * S, 0.014 * S, { face: '-z' })),
        matIron
    ));
    rearPanel.position.set(0, L.bedTopY + 0.16 * S, -0.36 * S);
    animGroup.add(rearPanel);

    const nameplateBase = makeMesh('eng_rear_nameplate_base', makeRoundedBox(0.38 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5), matBrass);
    nameplateBase.position.set(0, L.bedTopY + 0.16 * S, -0.44 * S);
    animGroup.add(nameplateBase);
    mountSurfaceDecal('eng_rear_nameplate_decal', nameplateBase, matPlateDecal, [0.34 * S, 0.135 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPipeGeo = makeTaperedTube([
        [-0.36 * S, L.boilerY - 0.12 * S, L.boilerZ - 0.24 * S],
        [-0.28 * S, L.boilerY - 0.12 * S, -0.46 * S],
        [0.28 * S, L.boilerY - 0.12 * S, -0.46 * S],
        [0.36 * S, L.boilerY - 0.12 * S, L.boilerZ - 0.24 * S]
    ], 0.032 * S, 14, 10);
    animGroup.add(makeMesh('eng_rear_exhaust_manifold', rearPipeGeo, matBoiler));
    rearPipeGeo.dispose();

    const finGeo = makeRoundedBox(0.035 * S, 0.24 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`eng_rear_cooling_rib_${f + 1}`, finGeo, matIron);
        fin.position.set(-0.39 * S + f * 0.26 * S, L.bedTopY + 0.15 * S, -0.43 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 10. Standard Flanged Side Pipe Ports (OD ≈ 0.25m) & Sockets ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`eng_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.56 * S, L.boilerY, L.boilerZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    addSocket('port_a', animGroup, [-0.72 * S, L.boilerY, L.boilerZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.72 * S, L.boilerY, L.boilerZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // ---- 11. Analytical Colliders ----
    addAutoCollider([baseSlab, bedPlate], { name: 'col_engine_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([boilerDrum, fireboxHousing], { name: 'col_engine_boiler', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_engine_flywheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
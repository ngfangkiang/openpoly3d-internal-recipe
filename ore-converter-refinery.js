// Asset: ore_converter_refinery | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Rotary ore-converter kiln with bull-gear drive, smelting hood, feed hopper, and cyclone exhaust scrubber.

export const meta = {
    id: 'ore_converter_refinery',
    name: 'Ore Converter Refinery',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'smelting_furnace'],
    sceneTags: ['ore', 'converter', 'refinery', 'smelter', 'factory', 'machinery', 'industrial', 'kiln'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_amber', options: ['foundry_amber', 'hazard_steel', 'slag_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumRings: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasHopperChute: { type: 'boolean', group: 'structure', default: true },
        hasExhaustScrubber: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Amber Refinery',
            values: { colorway: 'foundry_amber', accentColor: '', drumRings: 3, hasHopperChute: true, hasExhaustScrubber: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Inline Converter',
            values: { colorway: 'hazard_steel', accentColor: '', drumRings: 2, hasHopperChute: false, hasExhaustScrubber: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Ring Smelter',
            values: { colorway: 'slag_cobalt', accentColor: '', drumRings: 4, hasHopperChute: true, hasExhaustScrubber: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Smelting',
            values: { colorway: 'foundry_amber', accentColor: '#FF5E1A', drumRings: 3, hasHopperChute: true, hasExhaustScrubber: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Scrubber-Only Steel Unit',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', drumRings: 3, hasHopperChute: false, hasExhaustScrubber: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ore_crusher_hopper', 'molten_slag_ladle_cart', 'industrial_belt_conveyor', 'factory_steam_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_amber', 'hazard_steel', 'slag_cobalt'], 'foundry_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumRings = clampInt(options.drumRings, 2, 4, 3);
    const hasHopperChute = options.hasHopperChute !== undefined ? Boolean(options.hasHopperChute) : true;
    const hasExhaustScrubber = options.hasExhaustScrubber !== undefined ? Boolean(options.hasExhaustScrubber) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumRings, hasHopperChute, hasExhaustScrubber, nightMode, scale: S });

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
        foundry_amber: { body: '#C4682D', frame: '#3A414A', brass: '#D4A24C', base: '#2D323A', tank: '#525964', glow: '#FF8C24', screen: '#00E5FF' },
        hazard_steel: { body: '#D6A428', frame: '#343B44', brass: '#B8C4D0', base: '#262B33', tank: '#4A5260', glow: '#FF4E2A', screen: '#3FB950' },
        slag_cobalt: { body: '#2F639C', frame: '#323842', brass: '#D8AD5C', base: '#242932', tank: '#4B5564', glow: '#FF7A1F', screen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drumRings,
        hasHopperChute: hasHopperChute ? 1 : 0,
        hasExhaustScrubber: hasExhaustScrubber ? 1 : 0,
        baseW: 2.42 * S,
        baseH: 0.22 * S,
        baseD: 1.50 * S,
        drumY: 0.96 * S,
        drumZ: -0.04 * S,
        drumLen: 1.38 * S,
        rDrum: 0.42 * S,
        rTire: 0.452 * S,
        rBullOuter: 0.505 * S,
        rBullInner: 0.448 * S,
        rPinionOuter: 0.165 * S,
        rPinionInner: 0.125 * S,
        rRoller: 0.105 * S,
        rTank: 0.19 * S,
        rStack: 0.20 * S,
        rFan: 0.175 * S,
        rGauge: 0.088 * S,
        hoodX: 0.86 * S,
        breechX: -0.84 * S,
        gearX: 0.16 * S,
        gearY: 0.577 * S,
        gearZ: 0.450 * S,
        consoleX: -0.44 * S,
        consoleZ: 0.51 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_ref_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_ref_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBody = makeMat('mat_ref_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.54, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDrumSpin = makeMat('mat_ref_drum_spin', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.58, aoAxis: 'radial_x', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ref_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matTank = makeMat('mat_ref_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_ref_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGearX = makeMat('mat_ref_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matFanY = makeMat('mat_ref_fan_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matOre = makeMat('mat_ref_raw_ore', 'stone_mineral', {
        color: '#5B514B', roughness: 0.84, metalness: 0.14
    });
    const matGlass = makeMat('mat_ref_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matMolten = makeMat('mat_ref_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ref_concrete) matByName.mat_ref_concrete.color.set(p.base);
        if (matByName.mat_ref_body) matByName.mat_ref_body.color.set(p.body);
        if (matByName.mat_ref_drum_spin) matByName.mat_ref_drum_spin.color.set(p.body);
        if (matByName.mat_ref_frame) matByName.mat_ref_frame.color.set(p.frame);
        if (matByName.mat_ref_tank) matByName.mat_ref_tank.color.set(p.tank);
        if (matByName.mat_ref_brass) matByName.mat_ref_brass.color.set(p.brass);
        if (matByName.mat_ref_gear_x) matByName.mat_ref_gear_x.color.set(p.brass);
        if (matByName.mat_ref_fan_y) matByName.mat_ref_fan_y.color.set(p.brass);
        if (matByName.mat_ref_molten) {
            matByName.mat_ref_molten.color.set(g);
            setDayEmissive(matByName.mat_ref_molten, g, 0.45);
            setNightEmissive(matByName.mat_ref_molten, g, 1.65);
        }
    });

    // 1. Reinforced Concrete Plinth & Shock Pads
    const plinth = markNamedPart(makeMesh(
        'refinery_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const apronTrim = makeMesh(
        'refinery_plinth_apron',
        makeRoundedBox(L.baseW - 0.10 * S, 0.042 * S, L.baseD - 0.10 * S, 0.012 * S, 1, 2.5),
        matFrame
    );
    apronTrim.position.set(0, L.baseH + 0.014 * S, 0);
    animGroup.add(apronTrim);

    const padGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.014 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad);
            const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.036 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_ref_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A825';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 10, h); ctx2d.lineTo(i - 32, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx2d.strokeStyle = '#E6A825';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE-CONV 04', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.25 });
    mountSurfaceDecal('refinery_hazard_stencil', plinth, matHazardDecal, [0.92 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Twin Cast-Iron Trunnion Cradles & Support Rollers
    const cradlePts = [
        [-0.46 * S, 0], [0.46 * S, 0], [0.40 * S, 0.46 * S], [0.24 * S, 0.46 * S],
        [0.14 * S, 0.28 * S], [-0.14 * S, 0.28 * S], [-0.24 * S, 0.46 * S], [-0.40 * S, 0.46 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.16 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const rollerGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rRoller, -0.07 * S], [L.rRoller, 0.07 * S], [0, 0.07 * S]
    ], 14);
    rollerGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const cx = sx * 0.42 * S;
        const cradle = makeMesh(`trunnion_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matFrame);
        cradle.position.set(cx, L.baseH - 0.015 * S, L.drumZ);
        animGroup.add(cradle);

        for (const sz of [-1, 1]) {
            const roller = makeMesh(`trunnion_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matBrass);
            roller.position.set(cx, L.drumY - 0.385 * S, L.drumZ + sz * 0.385 * S);
            animGroup.add(roller);
        }
    }
    cradleGeo.dispose();
    rollerGeo.dispose();

    // 3. Rotary Converter Kiln Drum (X-Axis Continuous Spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'kiln_drum_rotor',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfDrum = L.drumLen * 0.5;
    const drumGeo = makeLatheProfile([
        [0, -halfDrum],
        [L.rDrum * 0.72, -halfDrum],
        [L.rDrum * 0.94, -halfDrum + 0.12 * S],
        [L.rDrum, -halfDrum + 0.22 * S],
        [L.rDrum, halfDrum - 0.22 * S],
        [L.rDrum * 0.94, halfDrum - 0.12 * S],
        [L.rDrum * 0.72, halfDrum],
        [0, halfDrum]
    ], 22);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('converter_kiln_drum', drumGeo, matDrumSpin)));
    drumGeo.dispose();

    const tireGeo = makeLatheProfile([
        [L.rDrum - 0.015 * S, -0.055 * S],
        [L.rTire, -0.055 * S],
        [L.rTire, 0.055 * S],
        [L.rDrum - 0.015 * S, 0.055 * S]
    ], 22);
    tireGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < drumRings; i++) {
        const u = drumRings === 1 ? 0.5 : i / (drumRings - 1);
        const rx = -0.44 * S + u * 0.88 * S;
        const tire = makeMesh(`drum_riding_ring_${i + 1}`, tireGeo, matGearX);
        tire.position.set(rx, 0, 0);
        rotorPivot.add(tire);
    }
    tireGeo.dispose();

    const bullGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rBullOuter, L.rBullInner, 0.44),
        0.105 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    const bullGear = markNamedPart(makeMesh('drum_bull_gear', bullGearGeo, matGearX));
    bullGear.position.set(L.gearX, 0, 0);
    rotorPivot.add(bullGear);
    bullGearGeo.dispose();

    const cleatGeo = makeRoundedBox(L.drumLen * 0.72, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const cleat = makeMesh(`drum_rib_cleat_${k + 1}`, cleatGeo, matFrame);
        cleat.position.set(0, Math.cos(ang) * (L.rDrum + 0.008 * S), Math.sin(ang) * (L.rDrum + 0.008 * S));
        cleat.rotation.x = ang;
        rotorPivot.add(cleat);
    }
    cleatGeo.dispose();

    // 4. Front Drive Gearbox & Meshing Pinion (X-Axis Continuous Spin)
    const gearbox = markNamedPart(makeMesh(
        'drive_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.46 * S, 0.42 * S, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    gearbox.position.set(L.gearX + 0.24 * S, L.baseH + 0.22 * S, L.gearZ);
    animGroup.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, -0.18 * S], [0.13 * S, -0.18 * S], [0.145 * S, -0.14 * S],
        [0.145 * S, 0.14 * S], [0.13 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    motorGeo.rotateZ(Math.PI * 0.5);
    const driveMotor = makeMesh('drive_electric_motor', motorGeo, matTank);
    driveMotor.position.set(L.gearX + 0.44 * S, L.gearY, L.gearZ);
    animGroup.add(driveMotor);
    motorGeo.dispose();

    const driveShaft = makeStrutBetween(
        'drive_pinion_shaft',
        [L.gearX + 0.24 * S, L.gearY, L.gearZ],
        [L.gearX - 0.04 * S, L.gearY, L.gearZ],
        0.052 * S,
        matBrass,
        { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    if (driveShaft) markNamedPart(driveShaft);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'drive_pinion',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rPinionOuter, L.rPinionInner, 0.46),
        0.10 * S,
        0.011 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('drive_pinion_gear', pinionGeo, matGearX)));
    pinionGeo.dispose();
    const pinionHubGeo = makeLatheProfile([[0, -0.075 * S], [0.075 * S, -0.075 * S], [0.075 * S, 0.075 * S], [0, 0.075 * S]], 12);
    pinionHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('drive_pinion_hub', pinionHubGeo, matFrame));
    pinionHubGeo.dispose();

    // 5. Right-Side (+X) Smelting Discharge Hood, Molten Viewport & Slag Crucible
    const dischargeHood = markNamedPart(makeMesh(
        'smelting_discharge_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 1.24 * S, 0.96 * S, 0.036 * S, 2, L.smooth)),
        matBody
    ));
    dischargeHood.position.set(L.hoodX, L.baseH + 0.61 * S, L.drumZ);
    animGroup.add(dischargeHood);

    const hoodCapTrim = makeMesh(
        'discharge_hood_collar',
        makeRoundedBox(0.52 * S, 0.075 * S, 1.00 * S, 0.018 * S, 1, 2.5),
        matFrame
    );
    hoodCapTrim.position.set(L.hoodX, L.baseH + 1.22 * S, L.drumZ);
    animGroup.add(hoodCapTrim);

    const viewFrame = makeMesh(
        'furnace_viewport_frame',
        makeRecessedPanel(0.30 * S, 0.24 * S, 0.08 * S, 0.042 * S, 0.045 * S, 0.010 * S, { face: '+z' }),
        matFrame
    );
    viewFrame.position.set(L.hoodX, L.drumY + 0.06 * S, L.drumZ + 0.49 * S);
    animGroup.add(viewFrame);

    const moltenCore = markNamedPart(makeMesh(
        'molten_furnace_core',
        makeRoundedBox(0.21 * S, 0.15 * S, 0.035 * S, 0.008 * S, 1, 2.4),
        matMolten,
        false
    ));
    moltenCore.position.set(L.hoodX, L.drumY + 0.06 * S, L.drumZ + 0.505 * S);
    animGroup.add(moltenCore);

    const viewGlass = makeMesh(
        'furnace_viewport_glass',
        makeRoundedBox(0.22 * S, 0.16 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matGlass,
        false
    );
    viewGlass.position.set(L.hoodX, L.drumY + 0.06 * S, L.drumZ + 0.528 * S);
    animGroup.add(viewGlass);

    const slagSpout = makeMesh(
        'molten_slag_spout',
        makeRoundedBox(0.22 * S, 0.10 * S, 0.24 * S, 0.016 * S, 1, 2.5),
        matFrame
    );
    slagSpout.position.set(L.hoodX, L.baseH + 0.34 * S, L.drumZ + 0.52 * S);
    slagSpout.rotation.x = 0.22;
    animGroup.add(slagSpout);

    const crucibleGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.19 * S, 0.24 * S], [0.15 * S, 0.24 * S], [0.13 * S, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const crucible = markNamedPart(makeMesh('slag_catch_crucible', crucibleGeo, matFrame));
    crucible.position.set(L.hoodX, L.baseH - 0.01 * S, L.drumZ + 0.58 * S);
    animGroup.add(crucible);
    crucibleGeo.dispose();

    const slagPoolGeo = makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S], [0, 0.035 * S]], 14);
    const slagPool = makeMesh('molten_slag_pool', slagPoolGeo, matMolten, false);
    slagPool.position.set(L.hoodX, L.baseH + 0.175 * S, L.drumZ + 0.58 * S);
    animGroup.add(slagPool);
    slagPoolGeo.dispose();

    // 6. Left-Side (-X) Intake Breech & Optional Raw-Ore Feed Hopper
    const intakeBreech = markNamedPart(makeMesh(
        'ore_intake_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 1.12 * S, 0.90 * S, 0.034 * S, 2, L.smooth)),
        matFrame
    ));
    intakeBreech.position.set(L.breechX, L.baseH + 0.55 * S, L.drumZ);
    animGroup.add(intakeBreech);

    const breechTrim = makeMesh(
        'intake_breech_band',
        makeRoundedBox(0.47 * S, 0.12 * S, 0.93 * S, 0.016 * S, 1, 2.5),
        matBody
    );
    breechTrim.position.set(L.breechX, L.drumY, L.drumZ);
    animGroup.add(breechTrim);

    if (hasHopperChute) {
        const hopperBin = markNamedPart(makeMesh(
            'ore_feed_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.62 * S, 0.58 * S, 0.032 * S, 2, 2.5, 1.44)),
            matBody
        ));
        hopperBin.position.set(L.breechX, L.baseH + 1.38 * S, L.drumZ);
        animGroup.add(hopperBin);

        const hopperRim = makeMesh(
            'ore_hopper_rim',
            makeRecessedPanel(0.72 * S, 0.08 * S, 0.86 * S, 0.075 * S, 0.055 * S, 0.012 * S, { face: '+y' }),
            matFrame
        );
        hopperRim.position.set(L.breechX, L.baseH + 1.70 * S, L.drumZ);
        animGroup.add(hopperRim);

        for (let c = 0; c < 4; c++) {
            const ox = L.breechX + (c % 2 === 0 ? -0.11 : 0.11) * S + (rand() - 0.5) * 0.05 * S;
            const oz = L.drumZ + (c < 2 ? -0.14 : 0.14) * S + (rand() - 0.5) * 0.05 * S;
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.12 + rand() * 0.04) * S, {
                wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.2, scaleY: 0.72, seed: 300 + c * 17
            })));
            const rock = makeMesh(`raw_ore_chunk_${c + 1}`, rockGeo, matOre);
            rock.position.set(ox, L.baseH + 1.71 * S, oz);
            rock.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            animGroup.add(rock);
            rockGeo.dispose();
        }

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `hopper_brace_${sz > 0 ? 'f' : 'b'}`,
                [L.breechX - 0.26 * S, L.baseH + 1.46 * S, L.drumZ + sz * 0.30 * S],
                [L.breechX - 0.20 * S, L.baseH + 0.04 * S, L.drumZ + sz * 0.44 * S],
                0.032 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 7. Standard Flanged Pipe Ports (-X Input & +X Output)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.19 * S], [0.165 * S, 0.19 * S],
        [0.165 * S, 0.23 * S], [0.095 * S, 0.23 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const portA = markNamedPart(makeMesh('intake_pipe_flange', flangeGeo, matBrass));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(L.breechX - 0.20 * S, L.drumY, L.drumZ);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('discharge_pipe_flange', flangeGeo, matBrass));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.hoodX + 0.22 * S, L.drumY, L.drumZ);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 8. Front-Left Operator Telemetry Console, Gauge & Shutoff Valve
    const consoleBody = markNamedPart(makeMesh(
        'operator_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.72 * S, 0.26 * S, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    consoleBody.position.set(L.consoleX, L.baseH + 0.35 * S, L.consoleZ);
    animGroup.add(consoleBody);

    const screenRecess = makeMesh(
        'console_screen_bezel',
        makeRecessedPanel(0.34 * S, 0.24 * S, 0.048 * S, 0.028 * S, 0.024 * S, 0.006 * S, { face: '+z' }),
        matTank
    );
    screenRecess.position.set(L.consoleX, L.baseH + 0.52 * S, L.consoleZ + 0.145 * S);
    animGroup.add(screenRecess);

    const matScreen = makeCanvasDecal('mat_ref_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.screen;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.screen;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('KILN TEMP 1420C', 32, 68, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 98, (w - 64) * 0.76, 36);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 98, w - 64, 36);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('FLUX: 94.2%  OK', 32, 184, w - 64);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: pal.screen, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.screen, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('console_telemetry_screen', screenRecess, matScreen, [0.27 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [L.rGauge * 0.88, 0.048 * S], [0, 0.048 * S]
    ], 18);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = makeMesh('console_pressure_gauge_case', gaugeCaseGeo, matBrass);
    gaugeCase.position.set(L.consoleX + 0.14 * S, L.baseH + 0.79 * S, L.consoleZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matDial = makeCanvasDecal('mat_ref_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F0E4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242932';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.3, Math.PI * 0.12); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12, nightEmissive: '#FFE0A3', nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('console_pressure_dial', gaugeCase, matDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.consoleX - 0.28 * S, L.baseH + 0.48 * S, L.consoleZ], {
        role: 'shutoff_valve', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const vStemGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.08 * S], [0, 0.08 * S]], 8);
    vStemGeo.rotateZ(-Math.PI * 0.5);
    valvePivot.add(makeMesh('shutoff_valve_stem', vStemGeo, matFrame));
    vStemGeo.dispose();
    const vRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
    vRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('shutoff_valve_rim', vRimGeo, matGearX));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.020 * S, 0.21 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    const vSp1 = makeMesh('shutoff_valve_spoke_1', vSpokeGeo, matFrame);
    const vSp2 = makeMesh('shutoff_valve_spoke_2', vSpokeGeo, matFrame);
    vSp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 9. Rear Heat-Exchanger Tanks, Cooling Fins & Overhead Conduit Pipes (Back 3/4 Polish)
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.72 * S], [L.rTank * 0.86, 0.84 * S], [0.07 * S, 0.88 * S], [0, 0.88 * S]
    ], 16);
    const tankBandGeo = makeLatheProfile([
        [L.rTank - 0.01 * S, -0.025 * S], [L.rTank + 0.016 * S, -0.025 * S],
        [L.rTank + 0.016 * S, 0.025 * S], [L.rTank - 0.01 * S, 0.025 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const tx = sx * 0.34 * S;
        const tz = -0.52 * S;
        const tank = makeMesh(`rear_pressure_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matTank);
        tank.position.set(tx, L.baseH - 0.01 * S, tz);
        animGroup.add(tank);
        for (const by of [0.22 * S, 0.56 * S]) {
            const band = makeMesh(`rear_tank_band_${sx > 0 ? 'l' : 'r'}_${by > 0.3 * S ? 't' : 'b'}`, tankBandGeo, matBrass);
            band.position.set(tx, L.baseH + by, tz);
            animGroup.add(band);
        }
    }
    tankGeo.dispose();
    tankBandGeo.dispose();

    const rearPipeGeo = makeTaperedTube([
        [-0.34 * S, L.baseH + 0.84 * S, -0.52 * S],
        [-0.34 * S, L.baseH + 1.06 * S, -0.52 * S],
        [0.34 * S, L.baseH + 1.06 * S, -0.52 * S],
        [0.34 * S, L.baseH + 0.84 * S, -0.52 * S]
    ], 0.048 * S, 16, 10);
    animGroup.add(makeMesh('rear_manifold_bridge_pipe', rearPipeGeo, matBrass));
    rearPipeGeo.dispose();

    const hoodPipeGeo = makeTaperedTube([
        [0.34 * S, L.baseH + 1.06 * S, -0.52 * S],
        [0.64 * S, L.baseH + 1.06 * S, -0.44 * S],
        [L.hoodX, L.baseH + 1.02 * S, -0.34 * S]
    ], 0.044 * S, 12, 10);
    animGroup.add(makeMesh('rear_hood_feed_pipe', hoodPipeGeo, matFrame));
    hoodPipeGeo.dispose();

    const finGeo = makeRoundedBox(0.52 * S, 0.028 * S, 0.075 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.24 * S + f * 0.12 * S, -0.56 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 10. Optional Exhaust Cyclone Scrubber & Rotary Cooling Fan + Status Beacon
    let exhaustSocketY = L.baseH + 1.44 * S;
    if (hasExhaustScrubber) {
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.15, 0], [L.rStack * 1.15, 0.10 * S],
            [L.rStack, 0.14 * S], [L.rStack * 0.92, 0.72 * S],
            [L.rStack * 1.12, 0.80 * S], [L.rStack * 1.12, 0.92 * S],
            [L.rStack * 0.88, 0.92 * S], [L.rStack * 0.88, 0.82 * S], [0, 0.82 * S]
        ], 18);
        const stack = markNamedPart(makeMesh('exhaust_cyclone_scrubber', stackGeo, matTank));
        stack.position.set(L.hoodX, L.baseH + 1.24 * S, L.drumZ);
        animGroup.add(stack);
        stackGeo.dispose();

        const stackCollarGeo = makeLatheProfile([
            [L.rStack * 0.94, 0], [L.rStack * 1.06, 0], [L.rStack * 1.06, 0.05 * S], [L.rStack * 0.94, 0.05 * S]
        ], 18);
        const stackCollar = makeMesh('scrubber_mid_collar', stackCollarGeo, matBrass);
        stackCollar.position.set(L.hoodX, L.baseH + 1.66 * S, L.drumZ);
        animGroup.add(stackCollar);
        stackCollarGeo.dispose();

        const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [L.hoodX, L.baseH + 2.11 * S, L.drumZ], {
            role: 'exhaust_fan',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fanHubGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.046 * S, 0.045 * S], [0, 0.052 * S]], 10);
        fanPivot.add(makeMesh('exhaust_fan_hub', fanHubGeo, matFrame));
        fanHubGeo.dispose();

        const bladeGeo = makeRoundedBox(L.rFan * 0.86, 0.018 * S, 0.055 * S, 0.005 * S, 1, 2.5);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`exhaust_fan_blade_${b + 1}`, bladeGeo, matFanY);
            blade.position.set(Math.cos(ang) * (L.rFan * 0.48), 0, Math.sin(ang) * (L.rFan * 0.48));
            blade.rotation.set(0.32, -ang, 0);
            fanPivot.add(blade);
        }
        bladeGeo.dispose();
        exhaustSocketY = L.baseH + 2.18 * S;
    } else {
        const capGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.20 * S, 0.08 * S], [0.15 * S, 0.18 * S], [0, 0.20 * S]
        ], 16);
        const cap = makeMesh('discharge_vent_cap', capGeo, matTank);
        cap.position.set(L.hoodX, L.baseH + 1.24 * S, L.drumZ);
        animGroup.add(cap);
        capGeo.dispose();
    }

    const beaconPost = makeMesh(
        'status_beacon_post',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.06 * S], [0.042 * S, 0.09 * S], [0, 0.09 * S]], 10),
        matFrame
    );
    beaconPost.position.set(L.hoodX + 0.14 * S, L.baseH + 1.24 * S, L.drumZ + 0.34 * S);
    const beaconDome = markNamedPart(makeMesh('status_beacon_dome', new THREE.SphereGeometry(0.056 * S, 12, 8), matMolten, false));
    beaconDome.position.set(L.hoodX + 0.14 * S, L.baseH + 1.35 * S, L.drumZ + 0.34 * S);
    animGroup.add(beaconPost, beaconDome);

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.breechX - 0.43 * S, L.drumY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hoodX + 0.45 * S, L.drumY, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.hoodX, exhaustSocketY, L.drumZ], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinth, dischargeHood, intakeBreech, rotorPivot, consoleBody, gearbox], {
        name: 'col_refinery_main', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (hasHopperChute) {
        addAutoCollider(animGroup.getObjectByName('ore_feed_hopper'), {
            name: 'col_refinery_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
    }
    if (hasExhaustScrubber) {
        addAutoCollider(animGroup.getObjectByName('exhaust_cyclone_scrubber'), {
            name: 'col_refinery_scrubber', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
        });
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
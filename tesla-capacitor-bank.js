// Asset: tesla_capacitor_bank | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: High-voltage steampunk Tesla capacitor bank with Leyden glass cells, copper busbar, rotary spark-gap commutator, and optional toroidal discharge crown.
// Rig: rotary_mechanism (rotor_pivot Z-spin + breaker_pivot X-hinge) | Sockets: port_a, port_b, vfx_arc_top.

export const meta = {
    id: 'tesla_capacitor_bank',
    name: 'Tesla Capacitor Bank',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'high_voltage_capacitor'],
    sceneTags: ['tesla', 'capacitor', 'steampunk', 'machinery', 'electricity', 'coil', 'generator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'cobalt_lab', 'iron_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCount: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 2 },
        hasDischargeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian 4-Cell Bank',
            values: { colorway: 'victorian_brass', accentColor: '', cellCount: 4, hasDischargeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Cell Unit',
            values: { colorway: 'iron_foundry', accentColor: '', cellCount: 2, hasDischargeCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 6-Cell Overdrive',
            values: { colorway: 'cobalt_lab', accentColor: '', cellCount: 6, hasDischargeCrown: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Arc Discharge',
            values: { colorway: 'victorian_brass', accentColor: '#00E5FF', cellCount: 4, hasDischargeCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Shielded Busbar Rack',
            values: { colorway: 'cobalt_lab', accentColor: '#FF9E2C', cellCount: 4, hasDischargeCrown: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_aether_dynamo', 'brass_arc_transformer', 'insulated_copper_busbar', 'high_voltage_switchgear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'cobalt_lab', 'iron_foundry'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCount = clampInt(options.cellCount, 2, 6, 4);
    const hasDischargeCrown = options.hasDischargeCrown !== undefined ? Boolean(options.hasDischargeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCount, hasDischargeCrown, nightMode, scale: S });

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
        victorian_brass: {
            frame: '#323842',
            brass: '#D4A24C',
            copper: '#C46D43',
            ceramic: '#DCE2E8',
            plinth: '#23272F',
            glass: '#9AD9F5',
            glow: '#00E5FF'
        },
        cobalt_lab: {
            frame: '#2B4263',
            brass: '#C9B27C',
            copper: '#B86A4B',
            ceramic: '#E8EDF2',
            plinth: '#1E242E',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        iron_foundry: {
            frame: '#3F444C',
            brass: '#B89B6A',
            copper: '#A85C3A',
            ceramic: '#C8C2B8',
            plinth: '#262426',
            glass: '#A4C8D8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cellSpacing = 0.275 * S;
    const rackSpanW = Math.max(0.72 * S, cellCount * cellSpacing + 0.16 * S);
    const baseW = rackSpanW + 0.34 * S;
    const baseH = 0.18 * S;
    const baseD = 1.02 * S;
    const deckY = baseH + 0.24 * S;
    const cellH = 0.62 * S;
    const gantryY = deckY + cellH + 0.04 * S;
    const busbarY = gantryY + 0.22 * S;
    const toroidY = busbarY + 0.42 * S;
    const cellZ = -0.08 * S;
    const housingD = 0.66 * S;
    const rotorY = baseH + 0.30 * S;
    const rotorZ = cellZ + housingD * 0.5 + 0.14 * S;

    const L = strictLayout({
        S,
        cellCount,
        cellSpacing,
        rackSpanW,
        baseW,
        baseH,
        baseD,
        deckY,
        cellH,
        gantryY,
        busbarY,
        toroidY,
        cellZ,
        housingD,
        rotorY,
        rotorZ,
        rCell: 0.102 * S,
        rCore: 0.062 * S,
        rRotor: 0.175 * S,
        rToroid: Math.min(0.46 * S, rackSpanW * 0.34),
        rGauge: 0.095 * S,
        portX: rackSpanW * 0.5 + 0.12 * S,
        portY: baseH + 0.16 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matPlinth = makeMat('mat_tcb_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_tcb_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_tcb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_tcb_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_tcb_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCeramic = makeMat('mat_tcb_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.05
    });
    const matGlass = makeMat('mat_tcb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matPlasma = makeMat('mat_tcb_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_tcb_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.8 + (t / 8) * Math.PI * 1.4;
            ctx2d.strokeStyle = t >= 6 ? '#FF4D4D' : '#B8C4D0';
            ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', cx, cy + h * 0.24, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_tcb_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8C468';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.46, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('TESLA CAP-BANK MK.IV', w * 0.5, h * 0.78, w - 48);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.45,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: '#000000', nightEmissiveIntensity: 0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tcb_frame) matByName.mat_tcb_frame.color.set(p.frame);
        if (matByName.mat_tcb_brass) matByName.mat_tcb_brass.color.set(p.brass);
        if (matByName.mat_tcb_rotor) matByName.mat_tcb_rotor.color.set(p.brass);
        if (matByName.mat_tcb_copper) matByName.mat_tcb_copper.color.set(p.copper);
        if (matByName.mat_tcb_ceramic) matByName.mat_tcb_ceramic.color.set(p.ceramic);
        if (matByName.mat_tcb_plinth) matByName.mat_tcb_plinth.color.set(p.plinth);
        if (matByName.mat_tcb_glass) matByName.mat_tcb_glass.color.set(p.glass);
        if (matByName.mat_tcb_plasma) {
            matByName.mat_tcb_plasma.color.set(g);
            setDayEmissive(matByName.mat_tcb_plasma, g, 0.35);
            setNightEmissive(matByName.mat_tcb_plasma, g, 1.65);
        }
        if (matByName.mat_tcb_gauge) {
            setDayEmissive(matByName.mat_tcb_gauge, g, 0.22);
            setNightEmissive(matByName.mat_tcb_gauge, g, 1.15);
        }
    });

    // 1. Primary Plinth & Heavy Insulated Base
    const plinthMesh = markNamedPart(makeMesh(
        'tcb_insulated_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth),
        matPlinth
    ));
    plinthMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthMesh);

    const boltGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    const padGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`tcb_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH + 0.010 * S, sz * (L.baseD * 0.41));
            const bolt = makeMesh(`tcb_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.032 * S, sz * (L.baseD * 0.41));
            animGroup.add(pad, bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    // 2. Lower Capacitor Manifold Housing & Recessed Front Panel
    const lowerHousing = markNamedPart(makeMesh(
        'tcb_manifold_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackSpanW + 0.06 * S, 0.26 * S, L.housingD, 0.03 * S, 2, 2.55)),
        matFrame
    ));
    lowerHousing.position.set(0, L.baseH + 0.12 * S, L.cellZ);
    animGroup.add(lowerHousing);

    const frontConsole = makeMesh(
        'tcb_front_console',
        makeRecessedPanel(L.rackSpanW * 0.78, 0.18 * S, 0.09 * S, 0.022 * S, 0.025 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    frontConsole.position.set(0, L.baseH + 0.10 * S, L.cellZ + L.housingD * 0.5 + 0.035 * S);
    animGroup.add(frontConsole);

    mountSurfaceDecal('tcb_warning_plate', plinthMesh, matNameplate, [0.42 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Analog kV Gauge on Front-Left of Manifold
    const gaugeX = -L.rackSpanW * 0.34;
    const gaugeY = L.baseH + 0.14 * S;
    const gaugeZ = L.cellZ + L.housingD * 0.5 + 0.075 * S;
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.08, 0], [L.rGauge * 1.08, 0.045 * S],
        [L.rGauge * 0.96, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(16, 10));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('tcb_voltmeter_housing', gaugeBodyGeo, matBrass));
    gaugeHousing.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('tcb_voltmeter_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tactile Manual Breaker Lever on Front-Right of Console
    const breakerPivot = markNamedPart(mountPivotAtLocal('breaker_pivot', animGroup, [L.rackSpanW * 0.34, L.baseH + 0.14 * S, gaugeZ + 0.02 * S], {
        role: 'breaker_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
    }));
    const breakerOffset = makeOffsetGroup(breakerPivot, 'breaker_offset', { rot: [-0.32, 0, 0] });
    const leverHub = makeMesh('tcb_breaker_hub', makeRoundedBox(0.068 * S, 0.068 * S, 0.055 * S, 0.012 * S, 1, 2.5), matBrass);
    const leverArm = makeMesh('tcb_breaker_arm', makeRoundedBox(0.022 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5), matCopper);
    leverArm.position.set(0, 0.07 * S, 0.015 * S);
    const leverGripGeo = makeLatheProfile([[0, -0.045 * S], [0.024 * S, -0.045 * S], [0.028 * S, 0], [0.024 * S, 0.045 * S], [0, 0.045 * S]], 10);
    leverGripGeo.rotateZ(Math.PI * 0.5);
    const leverGrip = makeMesh('tcb_breaker_grip', leverGripGeo, matPlasma);
    leverGrip.position.set(0, 0.14 * S, 0.015 * S);
    breakerOffset.add(leverHub, leverArm, leverGrip);
    leverGripGeo.dispose();

    // 3. Structural Gantry Columns & Upper Clamp Frame
    const colH = L.gantryY - (L.baseH + 0.22 * S);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, colH + 0.04 * S, 0.068 * S, 0.014 * S, 1, 2.5));
    const colCollarGeo = makeRoundedBox(0.095 * S, 0.045 * S, 0.095 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.rackSpanW * 0.5 - 0.03 * S);
            const cz = L.cellZ + sz * 0.22 * S;
            const col = makeMesh(`tcb_gantry_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matFrame);
            col.position.set(cx, L.baseH + 0.22 * S + colH * 0.5, cz);
            const colTop = makeMesh(`tcb_gantry_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colCollarGeo, matBrass);
            colTop.position.set(cx, L.gantryY - 0.01 * S, cz);
            animGroup.add(col, colTop);
        }
    }
    colGeo.dispose();
    colCollarGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackSpanW + 0.08 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`tcb_upper_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame);
        rail.position.set(0, L.gantryY, L.cellZ + sz * 0.22 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const endBeamGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.48 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const beam = makeMesh(`tcb_end_beam_${sx > 0 ? 'l' : 'r'}`, endBeamGeo, matFrame);
        beam.position.set(sx * (L.rackSpanW * 0.5 - 0.03 * S), L.gantryY + 0.008 * S, L.cellZ);
        animGroup.add(beam);
    }
    endBeamGeo.dispose();

    // 4. Leyden Borosilicate Capacitor Cells & Ribbed Ceramic Bushings
    const cupGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rCell * 1.18, -0.02 * S], [L.rCell * 1.18, 0.05 * S],
        [L.rCell * 1.06, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(16, 10));
    const coreGeo = makeLatheProfile([
        [0, 0.06 * S], [L.rCore, 0.06 * S], [L.rCore * 0.94, L.cellH - 0.06 * S],
        [0, L.cellH - 0.06 * S]
    ], lodSeg(14, 10));
    const glassGeo = makeLatheProfile([
        [0, 0.07 * S], [L.rCell, 0.07 * S], [L.rCell, L.cellH - 0.06 * S],
        [0, L.cellH - 0.06 * S]
    ], lodSeg(18, 12));
    const capGeo = makeLatheProfile([
        [0, 0], [L.rCell * 1.12, 0], [L.rCell * 1.12, 0.045 * S],
        [L.rCell * 0.88, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(16, 10));
    const bushingGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.025 * S],
        [0.076 * S, 0.042 * S], [0.048 * S, 0.062 * S],
        [0.074 * S, 0.085 * S], [0.046 * S, 0.105 * S],
        [0.068 * S, 0.128 * S], [0.038 * S, 0.155 * S],
        [0.038 * S, 0.195 * S], [0, 0.195 * S]
    ], lodSeg(14, 10));
    const plasmaRingGeo = new THREE.TorusGeometry(L.rCore * 1.08, 0.014 * S, 8, lodSeg(16, 10));
    plasmaRingGeo.rotateX(Math.PI * 0.5);

    const cellXs = [];
    for (let i = 0; i < L.cellCount; i++) {
        const cx = (i - (L.cellCount - 1) * 0.5) * L.cellSpacing;
        cellXs.push(cx);

        const cup = makeMesh(`tcb_cell_cup_${i + 1}`, cupGeo, matBrass);
        cup.position.set(cx, L.deckY, L.cellZ);
        const core = makeMesh(`tcb_cell_core_${i + 1}`, coreGeo, matCopper);
        core.position.set(cx, L.deckY, L.cellZ);
        const plasmaRing = makeMesh(`tcb_cell_plasma_${i + 1}`, plasmaRingGeo, matPlasma, false);
        plasmaRing.position.set(cx, L.deckY + L.cellH * 0.50, L.cellZ);
        const glass = makeMesh(`tcb_cell_glass_${i + 1}`, glassGeo, matGlass, false);
        glass.position.set(cx, L.deckY, L.cellZ);
        const cap = makeMesh(`tcb_cell_cap_${i + 1}`, capGeo, matBrass);
        cap.position.set(cx, L.deckY + L.cellH - 0.065 * S, L.cellZ);
        const bushing = makeMesh(`tcb_cell_bushing_${i + 1}`, bushingGeo, matCeramic);
        bushing.position.set(cx, L.deckY + L.cellH + 0.005 * S, L.cellZ);

        animGroup.add(cup, core, plasmaRing, glass, cap, bushing);
    }
    cupGeo.dispose();
    coreGeo.dispose();
    glassGeo.dispose();
    capGeo.dispose();
    bushingGeo.dispose();
    plasmaRingGeo.dispose();

    // 5. Primary Copper Busbar Manifold
    const busbarLen = Math.max(0.46 * S, (L.cellCount - 1) * L.cellSpacing + 0.24 * S);
    const busbar = markNamedPart(makeMesh(
        'tcb_copper_busbar',
        bakeConvexEdgeHighlight(makeRoundedBox(busbarLen, 0.048 * S, 0.068 * S, 0.014 * S, 1, 2.5)),
        matCopper
    ));
    busbar.position.set(0, L.busbarY, L.cellZ);
    animGroup.add(busbar);

    const clampGeo = makeRoundedBox(0.056 * S, 0.066 * S, 0.088 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < cellXs.length; i++) {
        const bClamp = makeMesh(`tcb_busbar_clamp_${i + 1}`, clampGeo, matBrass);
        bClamp.position.set(cellXs[i], L.busbarY, L.cellZ);
        animGroup.add(bClamp);
    }
    clampGeo.dispose();

    // 6. Rotary Spark-Gap Commutator Wheel (Mandatory rotary_mechanism)
    const rotorMount = makeMesh(
        'tcb_rotor_pedestal',
        makeRoundedBox(0.24 * S, 0.22 * S, 0.18 * S, 0.024 * S, 2, 2.5),
        matFrame
    );
    rotorMount.position.set(0, L.rotorY - 0.03 * S, L.rotorZ - 0.10 * S);
    animGroup.add(rotorMount);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rRotor, L.rRotor * 0.78, 0.42),
        0.046 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('tcb_spark_rotor_disc', discGeo, matRotor)));
    discGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.062 * S, -0.045 * S], [0.062 * S, 0.045 * S],
        [0.042 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('tcb_spark_rotor_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const electrodeSpokeGeo = makeRoundedBox(L.rRotor * 1.42, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('tcb_rotor_spoke_a', electrodeSpokeGeo, matCopper);
    const sp2 = makeMesh('tcb_rotor_spoke_b', electrodeSpokeGeo, matCopper);
    sp2.rotation.z = Math.PI * 0.5;
    sp1.position.z = 0.026 * S;
    sp2.position.z = 0.026 * S;
    rotorPivot.add(sp1, sp2);
    electrodeSpokeGeo.dispose();

    // Stationary Spark-Gap Electrodes flanking rotor sweep (outside rRotor + 0.045*S)
    const sparkTipGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const postX = sx * (L.rRotor + 0.065 * S);
        makeStrutBetween(`tcb_spark_post_${sx > 0 ? 'l' : 'r'}`, [postX, L.baseH + 0.14 * S, L.rotorZ - 0.02 * S], [postX, L.rotorY, L.rotorZ], 0.022 * S, matCeramic, { embed: 0.015 * S, parent: animGroup });
        const tip = makeMesh(`tcb_spark_tip_${sx > 0 ? 'l' : 'r'}`, sparkTipGeo, matPlasma, false);
        tip.position.set(sx * (L.rRotor + 0.036 * S), L.rotorY, L.rotorZ);
        animGroup.add(tip);
    }
    sparkTipGeo.dispose();

    // 7. Optional Upper Toroidal Discharge Crown (Structure Knob)
    if (hasDischargeCrown) {
        const postSpanX = Math.min(L.rToroid * 0.72, (L.cellCount - 1) * L.cellSpacing * 0.5);
        const standoffGeo = makeLatheProfile([
            [0, -0.02 * S], [0.062 * S, -0.02 * S], [0.062 * S, 0.04 * S],
            [0.082 * S, 0.08 * S], [0.048 * S, 0.12 * S],
            [0.078 * S, 0.16 * S], [0.046 * S, 0.20 * S],
            [0.074 * S, 0.24 * S], [0.044 * S, 0.28 * S],
            [0.052 * S, 0.36 * S], [0, 0.36 * S]
        ], lodSeg(14, 10));
        for (const sx of [-1, 1]) {
            const standoff = makeMesh(`tcb_crown_standoff_${sx > 0 ? 'l' : 'r'}`, standoffGeo, matCeramic);
            standoff.position.set(sx * postSpanX, L.busbarY + 0.01 * S, L.cellZ);
            animGroup.add(standoff);
        }
        standoffGeo.dispose();

        const toroidGeo = new THREE.TorusGeometry(L.rToroid, 0.088 * S, lodSeg(14, 10), lodSeg(28, 18));
        toroidGeo.rotateX(Math.PI * 0.5);
        const toroid = markNamedPart(makeMesh('tcb_discharge_toroid', toroidGeo, matCopper));
        toroid.position.set(0, L.toroidY, L.cellZ);
        animGroup.add(toroid);
        toroidGeo.dispose();

        const crownDomeGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rToroid * 0.76, -0.04 * S], [L.rToroid * 0.72, 0.03 * S],
            [L.rToroid * 0.42, 0.085 * S], [0, 0.11 * S]
        ], lodSeg(18, 12));
        const crownDome = makeMesh('tcb_toroid_center_cap', crownDomeGeo, matBrass);
        crownDome.position.set(0, L.toroidY + 0.01 * S, L.cellZ);
        animGroup.add(crownDome);
        crownDomeGeo.dispose();

        const arcRingGeo = new THREE.TorusGeometry(L.rToroid * 0.84, 0.016 * S, 8, lodSeg(22, 14));
        arcRingGeo.rotateX(Math.PI * 0.5);
        const arcRing = makeMesh('tcb_crown_plasma_ring', arcRingGeo, matPlasma, false);
        arcRing.position.set(0, L.toroidY - 0.055 * S, L.cellZ);
        animGroup.add(arcRing);
        arcRingGeo.dispose();
    } else {
        const termCapGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.068 * S, 0.04 * S],
            [0.052 * S, 0.09 * S], [0, 0.11 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const tCap = makeMesh(`tcb_busbar_terminal_${sx > 0 ? 'l' : 'r'}`, termCapGeo, matBrass);
            tCap.position.set(sx * (busbarLen * 0.44), L.busbarY + 0.015 * S, L.cellZ);
            animGroup.add(tCap);
        }
        termCapGeo.dispose();
    }

    // 8. Hero Asymmetry: Side Choke Inductor Coil + Braided Copper Feed Cable (-X Side)
    const chokeX = -(L.rackSpanW * 0.5 + 0.13 * S);
    const chokeBase = makeMesh('tcb_choke_bracket', makeRoundedBox(0.22 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.5), matFrame);
    chokeBase.position.set(chokeX, L.baseH + 0.025 * S, L.cellZ + 0.12 * S);
    const chokeCoilGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.04 * S],
        [0.072 * S, 0.06 * S], [0.086 * S, 0.10 * S],
        [0.072 * S, 0.14 * S], [0.086 * S, 0.18 * S],
        [0.072 * S, 0.22 * S], [0.086 * S, 0.26 * S],
        [0.068 * S, 0.30 * S], [0.042 * S, 0.34 * S], [0, 0.36 * S]
    ], lodSeg(14, 10));
    const chokeCoil = markNamedPart(makeMesh('tcb_side_choke_coil', chokeCoilGeo, matCopper));
    chokeCoil.position.set(chokeX, L.baseH + 0.045 * S, L.cellZ + 0.12 * S);
    animGroup.add(chokeBase, chokeCoil);
    chokeCoilGeo.dispose();

    const feedCableGeo = makeTaperedTube([
        [chokeX, L.baseH + 0.36 * S, L.cellZ + 0.12 * S],
        [chokeX - 0.04 * S, L.deckY + L.cellH * 0.62, L.cellZ + 0.06 * S],
        [chokeX + 0.08 * S, L.busbarY + 0.04 * S, L.cellZ],
        [-(busbarLen * 0.45), L.busbarY, L.cellZ]
    ], 0.022 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('tcb_choke_feed_cable', feedCableGeo, matCopper));
    feedCableGeo.dispose();

    // 9. Back-3/4 Polish: Rear Cooling Fin Array & Dual Flanged Pipe/Conduit Ports
    const finGeo = makeRoundedBox(L.rackSpanW * 0.86, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tcb_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.06 * S + f * 0.056 * S, L.cellZ - L.housingD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const groundBar = makeMesh('tcb_rear_ground_bar', makeRoundedBox(L.rackSpanW * 0.92, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
    groundBar.position.set(0, L.deckY + 0.02 * S, L.cellZ - L.housingD * 0.5 - 0.02 * S);
    animGroup.add(groundBar);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S],
        [0.082 * S, 0.035 * S], [0.082 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`tcb_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rackSpanW * 0.5 + 0.01 * S), L.portY, L.cellZ - 0.12 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.cellZ - 0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.cellZ - 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_arc_top', animGroup, [0, hasDischargeCrown ? L.toroidY + 0.12 * S : L.busbarY + 0.12 * S, L.cellZ], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_muzzle']
    });

    addAutoCollider(animGroup, { name: 'col_tesla_capacitor_bank', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
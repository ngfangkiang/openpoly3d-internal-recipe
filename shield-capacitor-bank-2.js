// Asset: shield_capacitor_bank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'shield_capacitor_bank',
    name: 'Shield Capacitor Bank',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['scifi', 'space', 'shield', 'capacitor', 'generator', 'machinery', 'power'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'aegis_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasTopGyro: { type: 'boolean', group: 'structure', default: true },
        hasSideConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital 3-Cell Bank', values: { colorway: 'orbital_slate', accentColor: '', cellCount: 3, hasTopGyro: true, hasSideConduits: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Cell Unit', values: { colorway: 'aegis_cobalt', accentColor: '', cellCount: 2, hasTopGyro: false, hasSideConduits: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Cell Array', values: { colorway: 'hazard_amber', accentColor: '', cellCount: 4, hasTopGyro: true, hasSideConduits: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Overcharge', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', cellCount: 3, hasTopGyro: true, hasSideConduits: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Profile 4-Cell', values: { colorway: 'aegis_cobalt', accentColor: '#FF9E2C', cellCount: 4, hasTopGyro: false, hasSideConduits: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_conduit_junction', 'orbital_coolant_manifold', 'deflector_emitter_pylon', 'reactor_breaker_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'aegis_cobalt', 'hazard_amber'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCount = clampInt(options.cellCount, 2, 4, 3);
    const hasTopGyro = options.hasTopGyro !== undefined ? Boolean(options.hasTopGyro) : true;
    const hasSideConduits = options.hasSideConduits !== undefined ? Boolean(options.hasSideConduits) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCount, hasTopGyro, hasSideConduits, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: { armor: '#485464', frame: '#2B323C', machined: '#C8A055', base: '#232830', glow: '#00E5FF' },
        aegis_cobalt: { armor: '#2E5B9A', frame: '#262E3A', machined: '#C6D2DE', base: '#1F252E', glow: '#38F2FF' },
        hazard_amber: { armor: '#5A5E66', frame: '#2C2F36', machined: '#D4A24C', base: '#24272D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cellPitch = 0.44 * S;
    const bankSpan = (cellCount - 1) * cellPitch;
    const baseW = Math.max(1.36 * S, bankSpan + 0.88 * S);
    const baseH = 0.16 * S;
    const baseD = 1.08 * S;
    const padH = 0.04 * S;
    const deckY = padH + baseH;
    const cellH = 0.94 * S;
    const cellBotY = deckY + 0.06 * S;
    const busY = cellBotY + cellH + 0.06 * S;
    const busH = 0.14 * S;
    const busTopY = busY + busH * 0.5;
    const spineD = 0.34 * S;
    const spineZ = -0.26 * S;
    const cellZ = 0.08 * S;
    const portY = deckY + 0.44 * S;

    const L = strictLayout({
        S, cellCount, hasTopGyro, hasSideConduits,
        cellPitch, bankSpan, baseW, baseH, baseD, padH, deckY,
        cellH, cellBotY, busY, busH, busTopY,
        spineW: baseW - 0.18 * S, spineH: cellH + 0.16 * S, spineD, spineZ,
        cellZ, rCell: 0.145 * S, rCore: 0.062 * S,
        consoleW: Math.min(baseW - 0.24 * S, 1.06 * S), consoleH: 0.40 * S, consoleD: 0.28 * S, consoleZ: 0.36 * S,
        rGear: 0.155 * S, rGauge: 0.095 * S, rFlange: 0.125 * S,
        portY, portX: baseW * 0.5 - 0.04 * S,
        gyroY: busTopY + 0.42 * S, rGyro: 0.30 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_cap_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_cap_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_cap_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.64,
        microKind: 'carbon_weave'
    });
    const matMachined = makeMat('mat_cap_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotaryZ = makeMat('mat_cap_rotary_z', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotaryY = makeMat('mat_cap_rotary_y', 'metal_hardware', {
        color: pal.machined, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_cap_glass', 'glass_clear', {
        color: '#9EE2FA', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.36, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_cap_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_cap_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SHIELD CAP BANK', 30, 62, w - 60);
        const bars = 6;
        for (let i = 0; i < bars; i++) {
            const bx = 34 + i * 74;
            const bh = 68 + ((i * 29) % 72);
            ctx2d.fillStyle = i < 5 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(bx, h - 46 - bh, 50, bh);
        }
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('FLUX 98.4%  SYNC OK', 30, h - 18, w - 60);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_cap_flux_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.78, Math.PI * 2.08); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cap_armor) matByName.mat_cap_armor.color.set(p.armor);
        if (matByName.mat_cap_frame) matByName.mat_cap_frame.color.set(p.frame);
        if (matByName.mat_cap_base) matByName.mat_cap_base.color.set(p.base);
        if (matByName.mat_cap_machined) matByName.mat_cap_machined.color.set(p.machined);
        if (matByName.mat_cap_rotary_z) matByName.mat_cap_rotary_z.color.set(p.machined);
        if (matByName.mat_cap_rotary_y) matByName.mat_cap_rotary_y.color.set(p.machined);
        if (matByName.mat_cap_emissive) {
            matByName.mat_cap_emissive.color.set(g);
            setDayEmissive(matByName.mat_cap_emissive, g, 0.42);
            setNightEmissive(matByName.mat_cap_emissive, g, 1.65);
        }
        if (matByName.mat_cap_telemetry_ui) {
            setDayEmissive(matByName.mat_cap_telemetry_ui, g, 0.32);
            setNightEmissive(matByName.mat_cap_telemetry_ui, g, 1.25);
        }
        if (matByName.mat_cap_flux_gauge) {
            setDayEmissive(matByName.mat_cap_flux_gauge, g, 0.24);
            setNightEmissive(matByName.mat_cap_flux_gauge, g, 1.15);
        }
    });

    const padGeo = makeRoundedBox(0.24 * S, L.padH + 0.02 * S, 0.24 * S, 0.015 * S, 2, sm);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`cap_shock_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.40), (L.padH + 0.02 * S) * 0.5, sz * (L.baseD * 0.38));
            animGroup.add(pad);
            const bolt = makeMesh(`cap_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(sx * (L.baseW * 0.43), L.deckY - 0.008 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const basePlinth = markNamedPart(makeMesh(
        'cap_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, sm, 0.96)),
        matBase
    ));
    basePlinth.position.set(0, L.padH + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = makeMesh(
        'cap_deck_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.07 * S, L.baseD - 0.14 * S, 0.02 * S, 2, sm)),
        matFrame
    );
    upperDeck.position.set(0, L.deckY + 0.025 * S, -0.02 * S);
    animGroup.add(upperDeck);

    const rearSpine = markNamedPart(makeMesh(
        'cap_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.036 * S, 2, sm)),
        matArmor
    ));
    rearSpine.position.set(0, L.deckY + L.spineH * 0.5 - 0.01 * S, L.spineZ);
    animGroup.add(rearSpine);

    const rearBay = makeMesh(
        'cap_rear_breaker_bay',
        makeRecessedPanel(L.spineW * 0.58, L.spineH * 0.56, 0.08 * S, 0.04 * S, 0.045 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearBay.position.set(0, L.deckY + L.spineH * 0.54, L.spineZ - L.spineD * 0.5 - 0.015 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(L.spineW * 0.78, 0.026 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`cap_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.deckY + 0.18 * S + f * 0.15 * S, L.spineZ - L.spineD * 0.5 - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const cellCapBotGeo = makeLatheProfile([
        [0, 0], [L.rCell * 1.18, 0], [L.rCell * 1.18, 0.06 * S],
        [L.rCell * 1.04, 0.09 * S], [L.rCell * 1.04, 0.15 * S], [0, 0.15 * S]
    ], 16);
    const cellCapTopGeo = makeLatheProfile([
        [0, 0], [L.rCell * 1.04, 0], [L.rCell * 1.04, 0.07 * S],
        [L.rCell * 1.16, 0.10 * S], [L.rCell * 1.16, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const coreH = L.cellH - 0.24 * S;
    const coreGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.15, 0], [L.rCore * 0.85, coreH * 0.18],
        [L.rCore * 1.18, coreH * 0.34], [L.rCore * 0.85, coreH * 0.50],
        [L.rCore * 1.18, coreH * 0.66], [L.rCore * 0.85, coreH * 0.82],
        [L.rCore * 1.15, coreH], [0, coreH]
    ], 14);
    const glassGeo = new THREE.CylinderGeometry(L.rCell, L.rCell, coreH + 0.06 * S, 16, 1, false);
    const coilRingGeo = new THREE.TorusGeometry(L.rCell * 1.05, 0.014 * S, 8, 18);
    coilRingGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.cellCount; i++) {
        const cx = -L.bankSpan * 0.5 + i * L.cellPitch;
        const idx = i + 1;
        const botCap = makeMesh(`cap_cell_base_${idx}`, cellCapBotGeo, matFrame);
        botCap.position.set(cx, L.cellBotY - 0.015 * S, L.cellZ);
        animGroup.add(botCap);

        const topCap = makeMesh(`cap_cell_top_${idx}`, cellCapTopGeo, matMachined);
        topCap.position.set(cx, L.cellBotY + L.cellH - 0.15 * S, L.cellZ);
        animGroup.add(topCap);

        const core = markNamedPart(makeMesh(`cap_cell_core_${idx}`, coreGeo, matGlow, false));
        core.position.set(cx, L.cellBotY + 0.12 * S, L.cellZ);
        animGroup.add(core);

        const sleeve = makeMesh(`cap_cell_glass_${idx}`, glassGeo, matGlass, false);
        sleeve.position.set(cx, L.cellBotY + L.cellH * 0.5, L.cellZ);
        animGroup.add(sleeve);

        const midRing = makeMesh(`cap_cell_ring_${idx}`, coilRingGeo, matMachined);
        midRing.position.set(cx, L.cellBotY + L.cellH * 0.5, L.cellZ);
        animGroup.add(midRing);

        makeStrutBetween(
            `cap_cell_rod_f_${idx}`,
            [cx, L.cellBotY + 0.08 * S, L.cellZ + L.rCell * 1.08],
            [cx, L.cellBotY + L.cellH - 0.06 * S, L.cellZ + L.rCell * 1.08],
            0.014 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `cap_cell_rod_b_${idx}`,
            [cx, L.cellBotY + 0.08 * S, L.cellZ - L.rCell * 1.08],
            [cx, L.cellBotY + L.cellH - 0.06 * S, L.cellZ - L.rCell * 1.08],
            0.014 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    cellCapBotGeo.dispose();
    cellCapTopGeo.dispose();
    coreGeo.dispose();
    glassGeo.dispose();
    coilRingGeo.dispose();

    const topBusbar = markNamedPart(makeMesh(
        'cap_top_busbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bankSpan + 0.46 * S, L.busH, 0.56 * S, 0.028 * S, 2, sm)),
        matArmor
    ));
    topBusbar.position.set(0, L.busY, -0.06 * S);
    animGroup.add(topBusbar);

    const busStrip = makeMesh(
        'cap_bus_copper_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bankSpan + 0.34 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.5)),
        matMachined
    );
    busStrip.position.set(0, L.busTopY + 0.012 * S, L.cellZ);
    animGroup.add(busStrip);

    const frontConsole = markNamedPart(makeMesh(
        'cap_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.03 * S, 2, sm, 0.92)),
        matArmor
    ));
    frontConsole.position.set(0, L.deckY + L.consoleH * 0.5 - 0.01 * S, L.consoleZ);
    animGroup.add(frontConsole);

    const screenRecess = makeMesh(
        'cap_console_screen_bay',
        makeRecessedPanel(0.42 * S, 0.22 * S, 0.055 * S, 0.028 * S, 0.03 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    );
    screenRecess.position.set(-0.08 * S, L.deckY + L.consoleH * 0.56, L.consoleZ + L.consoleD * 0.5 + 0.005 * S);
    animGroup.add(screenRecess);

    mountSurfaceDecal('cap_telemetry_display', screenRecess, matScreen, [0.34 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.045 * S], [L.rGauge * 0.96, 0.055 * S], [0, 0.055 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('cap_flux_gauge_housing', gaugeHousingGeo, matMachined);
    gaugeHousing.position.set(-L.consoleW * 0.36, L.deckY + L.consoleH * 0.56, L.consoleZ + L.consoleD * 0.5 - 0.015 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('cap_flux_gauge_face', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [
        L.consoleW * 0.33, L.deckY + L.consoleH * 0.52, L.consoleZ + L.consoleD * 0.5 + 0.045 * S
    ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.055 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('cap_phase_flywheel', cogGeo, matRotaryZ)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.045 * S], [0.056 * S, -0.045 * S], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('cap_phase_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.busTopY + 0.11 * S, -0.06 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCollar = makeMesh('cap_core_collar', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.12 * S, 0.07 * S], [0, 0.07 * S]
    ], 14), matFrame);
    coreCollar.position.set(0, -0.11 * S, 0);
    corePivot.add(coreCollar);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
    const coreCrystal = markNamedPart(makeMesh('cap_harmonic_core', crystalGeo, matGlow, false));
    coreCrystal.position.set(0, 0.02 * S, 0);
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    if (L.hasTopGyro) {
        const yokeX = L.rGyro + 0.09 * S;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `cap_gyro_yoke_post_${side}`,
                [sgn * yokeX, L.busTopY - 0.02 * S, -0.06 * S],
                [sgn * yokeX, L.gyroY + 0.08 * S, -0.06 * S],
                0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `cap_gyro_yoke_arm_${side}`,
                [sgn * yokeX, L.gyroY + 0.08 * S, -0.06 * S],
                [sgn * 0.06 * S, L.gyroY + 0.13 * S, -0.06 * S],
                0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
            );
        }
        const crownCap = makeMesh('cap_gyro_crown_bearing', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.07 * S], [0.07 * S, 0.09 * S], [0, 0.09 * S]
        ], 12), matMachined);
        crownCap.position.set(0, L.gyroY + 0.09 * S, -0.06 * S);
        animGroup.add(crownCap);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gyroY, -0.06 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rGyro, 0.026 * S, 10, 24);
        ringGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('cap_gyro_ring', ringGeo, matRotaryY)));
        ringGeo.dispose();

        const hubRotorGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
        rotorPivot.add(makeMesh('cap_gyro_hub', hubRotorGeo, matFrame));
        hubRotorGeo.dispose();

        const vaneGeo = makeRoundedBox(L.rGyro * 0.92, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        for (let v = 0; v < 3; v++) {
            const ang = (v * Math.PI * 2) / 3;
            const vane = makeMesh(`cap_gyro_vane_${v + 1}`, vaneGeo, matRotaryY);
            vane.position.set(Math.cos(ang) * L.rGyro * 0.48, 0, Math.sin(ang) * L.rGyro * 0.48);
            vane.rotation.y = -ang;
            rotorPivot.add(vane);
        }
        vaneGeo.dispose();
    }

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 1.24, 0], [L.rFlange * 1.24, 0.04 * S],
        [L.rFlange, 0.04 * S], [L.rFlange, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`cap_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.spineW * 0.5 - 0.02 * S), L.portY, L.spineZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    if (L.hasSideConduits) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const cableGeo = makeTaperedTube([
                [sgn * (L.spineW * 0.48), L.portY + 0.14 * S, L.spineZ],
                [sgn * (L.spineW * 0.56), L.portY + 0.34 * S, L.spineZ + 0.06 * S],
                [sgn * (L.spineW * 0.52), L.busY - 0.02 * S, -0.06 * S]
            ], 0.038 * S, 12, 10);
            animGroup.add(makeMesh(`cap_side_conduit_${side}`, cableGeo, matRubber));
            cableGeo.dispose();
        }

        const mastX = L.spineW * 0.46;
        const mastZ = L.spineZ - 0.08 * S;
        const mastBase = makeMesh('cap_telemetry_mast_base', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matFrame);
        mastBase.position.set(mastX, L.busTopY + 0.04 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween(
            'cap_telemetry_mast_pole',
            [mastX, L.busTopY + 0.06 * S, mastZ],
            [mastX + 0.06 * S, L.busTopY + 0.48 * S, mastZ],
            [0.024 * S, 0.016 * S], matMachined, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const beaconDome = makeMesh('cap_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beaconDome.position.set(mastX + 0.06 * S, L.busTopY + 0.51 * S, mastZ);
        animGroup.add(beaconDome);

        const breakerBox = makeMesh('cap_manual_breaker_box', makeRoundedBox(0.14 * S, 0.22 * S, 0.18 * S, 0.02 * S, 1, 2.5), matFrame);
        breakerBox.position.set(-L.spineW * 0.5 - 0.05 * S, L.portY + 0.24 * S, L.spineZ + 0.14 * S);
        animGroup.add(breakerBox);

        makeStrutBetween(
            'cap_breaker_handle',
            [-L.spineW * 0.5 - 0.11 * S, L.portY + 0.24 * S, L.spineZ + 0.14 * S],
            [-L.spineW * 0.5 - 0.18 * S, L.portY + 0.34 * S, L.spineZ + 0.18 * S],
            0.014 * S, matMachined, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }

    addSocket('port_a', animGroup, [-L.portX - 0.06 * S, L.portY, L.spineZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.06 * S, L.portY, L.spineZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, rearSpine, frontConsole, topBusbar], {
        name: 'col_capacitor_bank_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (L.hasTopGyro) {
        addAutoCollider(animGroup.getObjectByName('rotor_pivot'), {
            name: 'col_capacitor_gyro', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism'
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
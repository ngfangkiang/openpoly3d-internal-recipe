// Asset: mech_missile_rack | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (360° Yaw + Elevation Pitch + Blast Lid + Dual Pistons)
// Multi-cell armored mech missile rack with sculpted warheads, targeting sensor pod, rear blast louvers & umbilical ports.

export const meta = {
    id: 'mech_missile_rack',
    name: 'Mech Missile Rack',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_elevation', 'missile_salvo', 'pipe_ports'],
    sceneTags: ['mech', 'missile', 'rack', 'pod', 'launcher', 'ordnance', 'turret', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_olive', options: ['titan_olive', 'vanguard_white', 'hazard_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        salvoCount: { type: 'select', group: 'structure', default: '6_cell', options: ['4_cell', '6_cell', '9_cell'] },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titan 6-Cell Salvo', values: { colorway: 'titan_olive', accentColor: '', salvoCount: '6_cell', hasBlastShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Cell Pod', values: { colorway: 'hazard_gunmetal', accentColor: '', salvoCount: '4_cell', hasBlastShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 9-Cell Barrage', values: { colorway: 'vanguard_white', accentColor: '', salvoCount: '9_cell', hasBlastShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Lock-On Active', values: { colorway: 'titan_olive', accentColor: '#00E5FF', salvoCount: '6_cell', hasBlastShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 9-Cell Stripped', values: { colorway: 'hazard_gunmetal', accentColor: '#FF9E2C', salvoCount: '9_cell', hasBlastShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_shoulder_railgun', 'mech_hangar_gantry', 'mech_ammo_crate', 'mech_biped_titan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_olive', 'vanguard_white', 'hazard_gunmetal'], 'titan_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const salvoCount = pick(options.salvoCount, ['4_cell', '6_cell', '9_cell'], '6_cell');
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, salvoCount, hasBlastShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titan_olive: { armor: '#4E5D46', trim: '#D4A24C', frame: '#343A42', warhead: '#C93B4B', base: '#252930', glow: '#FF9E2C' },
        vanguard_white: { armor: '#D8E0E8', trim: '#2F6FD6', frame: '#3B424D', warhead: '#D94336', base: '#282D36', glow: '#00E5FF' },
        hazard_gunmetal: { armor: '#454D59', trim: '#E5A93B', frame: '#2B3038', warhead: '#E85D2A', base: '#1F232A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cols = salvoCount === '4_cell' ? 2 : 3;
    const rows = salvoCount === '9_cell' ? 3 : 2;
    const cellPitch = 0.24 * S;
    const podW = cols * cellPitch + 0.22 * S;
    const podH = rows * cellPitch + 0.20 * S;
    const podD = 0.86 * S;
    const baseH = 0.16 * S;
    const slewY = baseH + 0.08 * S;
    const trunnionY = slewY + 0.56 * S;

    const L = strictLayout({
        S, cols, rows, cellPitch,
        baseW: 1.18 * S, baseH, baseD: 1.04 * S,
        slewY, rSlew: 0.39 * S,
        deckH: 0.11 * S, deckW: 0.78 * S, deckD: 0.74 * S,
        trunnionY, trunnionLocalY: trunnionY - slewY,
        podW, podH, podD,
        yokeHalfW: podW * 0.5 + 0.075 * S,
        rTube: 0.086 * S, rWarhead: 0.062 * S, rSensor: 0.072 * S,
        hasBlastShield
    });

    const matArmor = makeMat('mat_rack_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.56
    });
    const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_rack_slew_gear', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_rack_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_rack_warhead', 'secondary_trim', {
        color: pal.warhead, roughness: 0.30, metalness: 0.16, hdrMetalness: 0.38
    });
    const matGlass = makeMat('mat_rack_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rack_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_warhead) matByName.mat_rack_warhead.color.set(p.warhead);
        if (matByName.mat_rack_base) matByName.mat_rack_base.color.set(p.base);
        if (matByName.mat_rack_beacon) {
            matByName.mat_rack_beacon.color.set(g);
            setDayEmissive(matByName.mat_rack_beacon, g, 0.32);
            setNightEmissive(matByName.mat_rack_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Plinth Base, Shock Pads & Umbilical Pipe Ports ----
    const plinth = markNamedPart(makeMesh('rack_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)), matRubber));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const upperPlinth = makeMesh('rack_plinth_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.05 * S, L.baseD * 0.86, 0.018 * S, 2, 2.5)), matFrame);
    upperPlinth.position.set(0, L.baseH + 0.016 * S, 0);
    animGroup.add(upperPlinth);

    const padGeo = makeRoundedBox(0.20 * S, 0.048 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`rack_shock_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH * 0.28, sz * (L.baseD * 0.40));
            const bolt = makeMesh(`rack_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.028 * S],
        [0.056 * S, 0.028 * S], [0.056 * S, 0.11 * S],
        [0.072 * S, 0.11 * S], [0.072 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`rack_umbilical_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.baseW * 0.48), L.baseH * 0.52, -0.18 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const matHazardStrip = makeCanvasDecal('mat_rack_hazard_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#15181E';
        ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION // SLEW', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('rack_plinth_hazard_decal', plinth, matHazardStrip, [L.baseW * 0.72, L.baseH * 0.62], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Rotary Turret Yaw Pivot, Slew Gear & Heavy Yoke Cradle ----
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.48), 0.08 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('rack_slew_ring_gear', slewGearGeo, matGear));
    yawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableDeck = markNamedPart(makeMesh('rack_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 2, 2.55)), matFrame));
    turntableDeck.position.set(0, 0.085 * S, 0);
    yawPivot.add(turntableDeck);

    const yokeArmH = L.trunnionLocalY + 0.04 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, yokeArmH, 0.26 * S, 0.022 * S, 2, 2.5));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.068 * S, 0.068 * S], [0, 0.068 * S]], 14);
    for (const sx of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`rack_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matFrame));
        yoke.position.set(sx * L.yokeHalfW, 0.08 * S + yokeArmH * 0.45, 0);
        yawPivot.add(yoke);

        const brace = makeMesh(`rack_yoke_gusset_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.13 * S, 0.14 * S, 0.34 * S, 0.018 * S, 1, 2.5), matArmor);
        brace.position.set(sx * (L.yokeHalfW - 0.05 * S), 0.15 * S, 0);
        yawPivot.add(brace);

        const cap = makeMesh(`rack_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, trunnionCapGeo, matChrome);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.yokeHalfW + 0.045 * S), L.trunnionLocalY, 0);
        yawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    const rearCounterweight = makeMesh('rack_rear_capacitor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.78, 0.19 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matArmor);
    rearCounterweight.position.set(0, 0.18 * S, -L.deckD * 0.44);
    yawPivot.add(rearCounterweight);

    const statusBeaconBase = makeMesh('rack_beacon_mount', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    statusBeaconBase.position.set(-L.deckW * 0.28, 0.27 * S, -L.deckD * 0.44);
    const statusBeacon = makeMesh('rack_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    statusBeacon.position.set(-L.deckW * 0.28, 0.33 * S, -L.deckD * 0.44);
    yawPivot.add(statusBeaconBase, statusBeacon);

    // ---- 3. Articulated Elevation Pitch Pivot & Armored Missile Pod ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const pitchOffset = makeOffsetGroup(pitchPivot, 'barrel_pitch_offset', { rot: [-0.26, 0, 0] });

    const podCore = markNamedPart(makeMesh('rack_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.042 * S, 2, 2.55)), matArmor));
    pitchOffset.add(podCore);

    const topCap = makeMesh('rack_pod_top_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.88, 0.065 * S, L.podD * 0.84, 0.020 * S, 2, 2.5)), matTrim);
    topCap.position.set(0, L.podH * 0.5 + 0.018 * S, -0.02 * S);
    pitchOffset.add(topCap);

    const botPlate = makeMesh('rack_pod_bottom_skid', makeRoundedBox(L.podW * 0.84, 0.055 * S, L.podD * 0.78, 0.016 * S, 1, 2.5), matFrame);
    botPlate.position.set(0, -L.podH * 0.5 - 0.014 * S, -0.02 * S);
    pitchOffset.add(botPlate);

    const frontFaceGeo = makeRecessedPanel(L.podW * 0.90, L.podH * 0.88, 0.12 * S, 0.042 * S, 0.08 * S, 0.012 * S, { upAxis: '+z' });
    const frontFace = markNamedPart(makeMesh('rack_front_launch_face', frontFaceGeo, matFrame));
    frontFace.position.set(0, 0, L.podD * 0.5 + 0.026 * S);
    pitchOffset.add(frontFace);
    frontFaceGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.podW * 0.84, L.podH * 0.76, 0.10 * S, 0.040 * S, 0.06 * S, 0.010 * S, { upAxis: '-z' });
    const rearVent = markNamedPart(makeMesh('rack_rear_exhaust_bay', rearVentGeo, matFrame));
    rearVent.position.set(0, 0, -L.podD * 0.5 - 0.018 * S);
    pitchOffset.add(rearVent);
    rearVentGeo.dispose();

    const louverGeo = makeRoundedBox(L.podW * 0.72, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`rack_rear_louver_${lv + 1}`, louverGeo, matChrome);
        const yOff = (-0.30 + lv * 0.20) * L.podH;
        louver.position.set(0, yOff, -L.podD * 0.5 - 0.048 * S);
        louver.rotation.x = 0.35;
        pitchOffset.add(louver);
    }
    louverGeo.dispose();

    // ---- 4. Sculpted Missile Cells & Ogive Warheads ----
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, 0.09 * S],
        [L.rTube * 0.84, 0.10 * S], [L.rTube * 0.76, 0.09 * S], [0, 0.09 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rWarhead, 0], [L.rWarhead, 0.055 * S],
        [L.rWarhead * 0.84, 0.105 * S], [L.rWarhead * 0.45, 0.155 * S], [0, 0.185 * S]
    ], 14);
    warheadGeo.rotateX(Math.PI * 0.5);

    const collarGeo = new THREE.TorusGeometry(L.rWarhead * 0.96, 0.010 * S, 6, 14);
    for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
            const idx = r * L.cols + c + 1;
            const cx = (c - (L.cols - 1) * 0.5) * L.cellPitch;
            const cy = (r - (L.rows - 1) * 0.5) * L.cellPitch;

            const tube = makeMesh(`rack_launch_tube_${idx}`, tubeGeo, matFrame);
            tube.position.set(cx, cy, L.podD * 0.5 + 0.012 * S);
            pitchOffset.add(tube);

            const warhead = markNamedPart(makeMesh(`rack_missile_warhead_${idx}`, warheadGeo, matWarhead));
            warhead.position.set(cx, cy, L.podD * 0.5 + 0.036 * S);
            pitchOffset.add(warhead);

            const ring = makeMesh(`rack_warhead_ring_${idx}`, collarGeo, matChrome);
            ring.position.set(cx, cy, L.podD * 0.5 + 0.092 * S);
            pitchOffset.add(ring);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    collarGeo.dispose();

    // ---- 5. Side Ordnance Stencils, Top Gauge & Asymmetric Sensor Pod ----
    const matSideStencil = makeCanvasDecal('mat_rack_side_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222730';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A93B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(22, 22, w - 44, 48);
        ctx2d.fillStyle = '#15181E';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`MSL-0${L.cols * L.rows} // ARMED`, w * 0.5, 48, w - 60);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DANGER BACKBLAST', w * 0.5, h * 0.68, w - 60);
    }, { width: 512, height: 192 });

    mountSurfaceDecal('rack_stencil_l', podCore, matSideStencil, [L.podD * 0.56, L.podH * 0.34], {
        face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: pitchOffset
    });
    mountSurfaceDecal('rack_stencil_r', podCore, matSideStencil, [L.podD * 0.56, L.podH * 0.34], {
        face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: pitchOffset
    });

    const gaugeDial = makeMesh('rack_top_pressure_dial', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0, 0.036 * S]], 16), matFrame);
    gaugeDial.position.set(-L.podW * 0.24, L.podH * 0.5 + 0.045 * S, -0.14 * S);
    pitchOffset.add(gaugeDial);

    const matTopGauge = makeCanvasDecal('mat_rack_top_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('rack_top_gauge_face', gaugeDial, matTopGauge, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pitchOffset
    });

    const lugGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 6, 12, Math.PI);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`rack_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
        lug.position.set(sx * (L.podW * 0.32), L.podH * 0.5 + 0.042 * S, 0.14 * S);
        pitchOffset.add(lug);
    }
    lugGeo.dispose();

    // Asymmetric hero targeting sensor pod (+X side of pod)
    const sensorHousing = markNamedPart(makeMesh('rack_target_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matFrame));
    sensorHousing.position.set(L.podW * 0.5 + 0.065 * S, L.podH * 0.22, 0.18 * S);
    pitchOffset.add(sensorHousing);

    const sensorBezel = makeMesh('rack_sensor_bezel', makeLatheProfile([[0, 0], [L.rSensor, 0], [L.rSensor, 0.05 * S], [L.rSensor * 0.78, 0.065 * S], [0, 0.065 * S]], 14), matChrome);
    sensorBezel.rotation.x = Math.PI * 0.5;
    sensorBezel.position.set(L.podW * 0.5 + 0.065 * S, L.podH * 0.24, 0.33 * S);
    pitchOffset.add(sensorBezel);

    const sensorLens = makeMesh('rack_sensor_lens', new THREE.SphereGeometry(L.rSensor * 0.72, 12, 10), matGlass, false);
    sensorLens.scale.set(1, 1, 0.45);
    sensorLens.position.set(L.podW * 0.5 + 0.065 * S, L.podH * 0.24, 0.385 * S);
    pitchOffset.add(sensorLens);

    const sensorLaser = makeMesh('rack_sensor_lock_led', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    sensorLaser.position.set(L.podW * 0.5 + 0.065 * S, L.podH * 0.14, 0.355 * S);
    pitchOffset.add(sensorLaser);

    const antennaMast = makeMesh('rack_comms_antenna', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.012 * S, 0.34 * S], [0, 0.36 * S]], 8), matChrome);
    antennaMast.position.set(L.podW * 0.5 + 0.065 * S, L.podH * 0.32, 0.08 * S);
    pitchOffset.add(antennaMast);

    // ---- 6. Coupled Dual Hydraulic Elevation Pistons ----
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `rack_elev_piston_${sx > 0 ? 'l' : 'r'}`,
            yawPivot, [sx * (L.podW * 0.30), 0.13 * S, 0.24 * S],
            pitchOffset, [sx * (L.podW * 0.30), -L.podH * 0.48, 0.22 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 7. Optional Articulated Blast Shield Lid ----
    if (L.hasBlastShield) {
        const lidPivot = markNamedPart(mountPivotAtLocal('pod_lid_pivot', pitchOffset, [0, L.podH * 0.5 + 0.022 * S, L.podD * 0.46], {
            role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
        }));
        const lidOffset = makeOffsetGroup(lidPivot, 'pod_lid_offset', { rot: [-1.15, 0, 0] });

        const hingeBar = makeMesh('rack_lid_hinge_bar', makeRoundedBox(L.podW * 0.76, 0.056 * S, 0.056 * S, 0.016 * S, 1, 2.5), matChrome);
        lidOffset.add(hingeBar);

        const shieldPlate = markNamedPart(makeMesh('rack_blast_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.94, L.podH * 0.92, 0.052 * S, 0.018 * S, 2, 2.5)), matArmor));
        shieldPlate.position.set(0, -L.podH * 0.46, 0.045 * S);
        lidOffset.add(shieldPlate);

        const shieldTrim = makeMesh('rack_blast_shield_trim', makeRoundedBox(L.podW * 0.80, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
        shieldTrim.position.set(0, -L.podH * 0.82, 0.072 * S);
        lidOffset.add(shieldTrim);
    }

    // ---- 8. Hardware Interface Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', pitchOffset, [0, 0, L.podD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', pitchOffset, [0, 0, -L.podD * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.56, L.baseH * 0.52, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.56, L.baseH * 0.52, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_rack_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(podCore, { name: 'col_missile_pod', type: 'box', parentNode: pitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
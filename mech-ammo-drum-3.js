// Asset: mech_ammo_drum | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (X-axis rotary ammo carousel)
// Features: Cutaway armored drum, 8-16 brass 40mm shells, ratchet drive sprockets, optional feed chute & roll cage.

export const meta = {
    id: 'mech_ammo_drum',
    name: 'Mech Ammo Drum',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.96, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ammo_feed'],
    sceneTags: ['mech', 'ammo', 'drum', 'magazine', 'rotary', 'autocannon', 'ordnance', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ordnance', options: ['olive_ordnance', 'hazard_industrial', 'arctic_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roundCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasFeedChute: { type: 'boolean', group: 'structure', default: true },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical Drum', values: { colorway: 'olive_ordnance', accentColor: '', roundCount: 12, hasFeedChute: true, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Round Pod', values: { colorway: 'hazard_industrial', accentColor: '', roundCount: 8, hasFeedChute: false, hasRollCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Round Drum', values: { colorway: 'arctic_titan', accentColor: '', roundCount: 16, hasFeedChute: true, hasRollCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Feed', values: { colorway: 'olive_ordnance', accentColor: '#00E5FF', roundCount: 14, hasFeedChute: true, hasRollCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Chute Industrial', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', roundCount: 10, hasFeedChute: true, hasRollCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_autocannon_turret', 'mech_hydraulic_loader', 'mech_spent_casing_crate', 'mech_reactor_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_ordnance', 'hazard_industrial', 'arctic_titan'], 'olive_ordnance');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roundCount = clampInt(options.roundCount, 8, 16, 12);
    const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, roundCount, hasFeedChute, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_ordnance: { armor: '#4F5D46', frame: '#363D45', skid: '#242930', brass: '#D4A24C', warhead: '#C93B4B', glow: '#FF9E2C' },
        hazard_industrial: { armor: '#D69A2D', frame: '#343A42', skid: '#21252B', brass: '#DFB256', warhead: '#3A414A', glow: '#00E5FF' },
        arctic_titan: { armor: '#C8D2DC', frame: '#3C4654', skid: '#252B33', brass: '#CCA04E', warhead: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ordnance;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.055 * S,
        skidW: 1.34 * S,
        skidH: 0.12 * S,
        skidD: 0.92 * S,
        skidTopY: 0.175 * S,
        axleY: 0.66 * S,
        drumLen: 0.82 * S,
        rDrum: 0.34 * S,
        rCore: 0.175 * S,
        rShellRing: 0.255 * S,
        rShell: clamp(0.056 * S * (12 / roundCount), 0.040 * S, 0.068 * S, 0.056 * S),
        rSprocket: 0.365 * S,
        cradleHalfW: 0.53 * S,
        cheekThick: 0.11 * S,
        portX: 0.69 * S,
        rCage: 0.028 * S
    });

    const matArmor = makeMat('mat_drum_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_drum_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRubberSkid = makeMat('mat_drum_rubber', 'secondary_trim', {
        color: pal.skid, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matDrumRotor = makeMat('mat_drum_rotor', 'metal_hardware', {
        color: '#464F5B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matSprocket = makeMat('mat_drum_sprocket', 'metal_hardware', {
        color: '#9BA8B6', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matShellBrass = makeMat('mat_drum_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matWarhead = makeMat('mat_drum_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_drum_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_drum_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('40MM AP-HE', 28, 72, w - 56);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 76px monospace';
        ctx2d.fillText(String(roundCount * 20).padStart(3, '0'), 28, 166, w * 0.52);
        ctx2d.fillStyle = '#8FA4B8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RDS READY', 28, 212, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2B3645';
            ctx2d.fillRect(w * 0.62 + i * 24, 110, 16, 62);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_drum_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 8; t++) {
            const a = (Math.PI * 0.75) + (t / 7) * (Math.PI * 1.5);
            ctx2d.strokeStyle = t >= 6 ? '#FF4D4F' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_drum_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A828';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 34, 0);
            ctx2d.lineTo(i * 64 + 10, 72);
            ctx2d.lineTo(i * 64 - 24, 72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.fillText('CAUTION: ROTARY FEED', 24, 152, w - 48);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MK-IV MECH DRUM 40MM', 24, 212, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ordnance;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drum_armor) matByName.mat_drum_armor.color.set(p.armor);
        if (matByName.mat_drum_frame) matByName.mat_drum_frame.color.set(p.frame);
        if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.skid);
        if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
        if (matByName.mat_drum_warhead) matByName.mat_drum_warhead.color.set(p.warhead);
        if (matByName.mat_drum_beacon) {
            matByName.mat_drum_beacon.color.set(g);
            setDayEmissive(matByName.mat_drum_beacon, g, 0.32);
            setNightEmissive(matByName.mat_drum_beacon, g, 1.55);
        }
        if (matByName.mat_drum_telemetry) {
            setDayEmissive(matByName.mat_drum_telemetry, g, 0.24);
            setNightEmissive(matByName.mat_drum_telemetry, g, 1.30);
        }
        if (matByName.mat_drum_gauge) {
            setDayEmissive(matByName.mat_drum_gauge, g, 0.20);
            setNightEmissive(matByName.mat_drum_gauge, g, 1.15);
        }
    });

    // 1. Grounded Heavy Skid & Rubber Shock Pads
    const padGeo = makeRoundedBox(0.24 * S, L.padH, 0.22 * S, 0.016 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drum_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubberSkid);
            pad.position.set(sx * 0.50 * S, L.padH * 0.5, sz * 0.31 * S);
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const skidMesh = markNamedPart(makeMesh('drum_cradle_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.026 * S, 2, 2.55)), matFrame));
    skidMesh.position.set(0, L.padH + L.skidH * 0.5 - 0.008 * S, 0);
    animGroup.add(skidMesh);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drum_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSprocket);
            bolt.position.set(sx * 0.58 * S, L.skidTopY - 0.012 * S, sz * 0.37 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const lugGeo = makeRoundedBox(0.14 * S, 0.065 * S, 0.12 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`drum_clamp_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matArmor);
        lug.position.set(sx * 0.34 * S, L.padH + L.skidH * 0.5, L.skidD * 0.5 + 0.032 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 2. Twin A-Frame Bearing Trunnion Cheeks & Dual Pipe Ports
    const cheekProfile = [
        [-0.36 * S, 0], [0.36 * S, 0],
        [0.31 * S, 0.24 * S], [0.22 * S, 0.54 * S],
        [0.10 * S, 0.65 * S], [-0.10 * S, 0.65 * S],
        [-0.22 * S, 0.54 * S], [-0.31 * S, 0.24 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const capGeo = makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.045 * S], [0.105 * S, 0.055 * S], [0.105 * S, 0.115 * S], [0, 0.115 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`drum_trunnion_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cradleHalfW, L.skidTopY - 0.02 * S, 0);
        animGroup.add(cheek);

        const cap = makeMesh(`drum_bearing_cap_${tag}`, capGeo, matFrame);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + L.cheekThick * 0.5 - 0.01 * S), L.axleY, 0);
        animGroup.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // 3. Rear Armored Cowl, Heat Louvers & Recoil Buffers (Back-3/4 Polish)
    const rearBulkhead = markNamedPart(makeMesh('drum_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.66 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matArmor));
    rearBulkhead.position.set(0, L.skidTopY + 0.31 * S, -0.40 * S);
    animGroup.add(rearBulkhead);

    mountSurfaceDecal('drum_rear_hazard_decal', rearBulkhead, matHazard, [0.58 * S, 0.28 * S], {
        face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const louverGeo = makeRoundedBox(0.68 * S, 0.034 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`drum_rear_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(0, L.skidTopY + 0.09 * S + i * 0.075 * S, -0.495 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const bufferGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.045 * S], [0.048 * S, 0.12 * S], [0, 0.12 * S]], 12);
    for (const sx of [-1, 1]) {
        const buf = makeMesh(`drum_rear_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matRubberSkid);
        buf.rotation.x = -Math.PI * 0.5;
        buf.position.set(sx * 0.34 * S, L.skidTopY + 0.08 * S, -0.48 * S);
        animGroup.add(buf);
    }
    bufferGeo.dispose();

    // Lower armored belly trough under drum (strictly outside rDrum + 0.045*S)
    const troughGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.64 * S, 0.02 * S, 1, 2.5);
    const trough = makeMesh('drum_belly_trough', troughGeo, matFrame);
    trough.position.set(0, L.skidTopY + 0.04 * S, 0.04 * S);
    animGroup.add(trough);
    troughGeo.dispose();

    // 4. Rotary Ammo Carousel (rotor_pivot centered strictly at [0, L.axleY, 0], X-axis spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'ammo_drum_rotor', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -L.drumLen * 0.58], [0.085 * S, -L.drumLen * 0.58], [0.085 * S, -L.drumLen * 0.48],
        [L.rCore, -L.drumLen * 0.48], [L.rCore, -L.drumLen * 0.20], [L.rCore * 1.08, -L.drumLen * 0.16],
        [L.rCore * 1.08, L.drumLen * 0.16], [L.rCore, L.drumLen * 0.20],
        [L.rCore, L.drumLen * 0.48], [0.085 * S, L.drumLen * 0.48], [0.085 * S, L.drumLen * 0.58], [0, L.drumLen * 0.58]
    ], 16);
    spindleGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drum_central_spindle', spindleGeo, matDrumRotor)));
    spindleGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rDrum * 0.96, -0.024 * S], [L.rDrum, -0.012 * S],
        [L.rDrum, 0.012 * S], [L.rDrum * 0.96, 0.024 * S], [0, 0.024 * S]
    ], 18);
    flangeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`drum_divider_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matDrumRotor);
        flange.position.set(sx * (L.drumLen * 0.34), 0, 0);
        rotorPivot.add(flange);
    }
    flangeGeo.dispose();

    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(roundCount, L.rSprocket, L.rSprocket * 0.84, 0.48),
        0.044 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
        const sp = markNamedPart(makeMesh(`drum_drive_sprocket_${sx > 0 ? 'l' : 'r'}`, sprocketGeo, matSprocket));
        sp.position.set(sx * (L.drumLen * 0.50), 0, 0);
        rotorPivot.add(sp);
    }
    sprocketGeo.dispose();

    const casingLen = L.drumLen * 0.64;
    const tipLen = L.drumLen * 0.24;
    const casingGeo = makeLatheProfile([
        [0, -casingLen * 0.5], [L.rShell * 0.96, -casingLen * 0.5],
        [L.rShell, -casingLen * 0.44], [L.rShell, casingLen * 0.36],
        [L.rShell * 0.84, casingLen * 0.5], [0, casingLen * 0.5]
    ], 10);
    casingGeo.rotateZ(-Math.PI * 0.5);

    const tipGeo = makeLatheProfile([
        [0, 0], [L.rShell * 0.80, 0], [L.rShell * 0.72, tipLen * 0.45],
        [L.rShell * 0.38, tipLen * 0.82], [L.rShell * 0.14, tipLen], [0, tipLen]
    ], 10);
    tipGeo.rotateZ(-Math.PI * 0.5);

    for (let i = 0; i < roundCount; i++) {
        const ang = (i / roundCount) * Math.PI * 2;
        const ry = Math.sin(ang) * L.rShellRing;
        const rz = Math.cos(ang) * L.rShellRing;
        const shell = makeMesh(`drum_shell_casing_${i + 1}`, casingGeo, matShellBrass);
        shell.position.set(-0.08 * S, ry, rz);
        rotorPivot.add(shell);

        const tip = makeMesh(`drum_shell_warhead_${i + 1}`, tipGeo, matWarhead);
        tip.position.set(-0.08 * S + casingLen * 0.48, ry, rz);
        rotorPivot.add(tip);
    }
    casingGeo.dispose();
    tipGeo.dispose();

    // 5. Left-Side Telemetry Console, Circular Gauge & Status Beacon (Hero Asymmetry)
    const consoleBox = markNamedPart(makeMesh(
        'drum_telemetry_console',
        makeRecessedPanel(0.20 * S, 0.28 * S, 0.34 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '-x' }),
        matFrame
    ));
    consoleBox.position.set(-L.cradleHalfW - 0.10 * S, L.axleY + 0.14 * S, 0.20 * S);
    animGroup.add(consoleBox);

    mountSurfaceDecal('drum_telemetry_screen', consoleBox, matTelemetry, [0.26 * S, 0.14 * S], {
        face: '-x', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugePod = makeMesh('drum_gauge_bezel', makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.048 * S], [0.082 * S, 0.056 * S], [0, 0.056 * S]
    ], 14), matSprocket);
    gaugePod.rotation.x = Math.PI * 0.5;
    gaugePod.position.set(-L.cradleHalfW, L.axleY + 0.18 * S, 0.26 * S);
    animGroup.add(gaugePod);

    mountSurfaceDecal('drum_pressure_gauge_face', gaugePod, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh('drum_beacon_base', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]
    ], 10), matFrame);
    beaconBase.position.set(-L.cradleHalfW, L.skidTopY + 0.63 * S, 0.02 * S);
    const beaconDome = markNamedPart(makeMesh('drum_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    beaconDome.position.set(-L.cradleHalfW, L.skidTopY + 0.69 * S, 0.02 * S);
    animGroup.add(beaconBase, beaconDome);

    // 6. Optional Armored Feed Chute & Drive Motor (hasFeedChute)
    if (hasFeedChute) {
        const chuteProfile = [
            [-0.14 * S, -0.06 * S], [0.18 * S, -0.06 * S],
            [0.24 * S, 0.28 * S], [0.16 * S, 0.42 * S],
            [-0.08 * S, 0.42 * S], [-0.14 * S, 0.18 * S]
        ];
        const chuteBody = markNamedPart(makeMesh(
            'drum_feed_chute',
            bakeConvexEdgeHighlight(makeBeveledExtrude(chuteProfile, 0.26 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 })),
            matArmor
        ));
        chuteBody.position.set(0.24 * S, L.axleY + 0.30 * S, 0.20 * S);
        animGroup.add(chuteBody);

        const collar = makeMesh('drum_chute_collar', makeRoundedBox(0.32 * S, 0.075 * S, 0.28 * S, 0.014 * S, 1, 2.5), matFrame);
        collar.position.set(0.24 * S, L.axleY + 0.71 * S, 0.24 * S);
        animGroup.add(collar);

        const beltShellGeo = makeLatheProfile([
            [0, -0.09 * S], [0.036 * S, -0.09 * S], [0.036 * S, 0.07 * S], [0.012 * S, 0.12 * S], [0, 0.12 * S]
        ], 10);
        beltShellGeo.rotateZ(-Math.PI * 0.5);
        for (let b = 0; b < 3; b++) {
            const linkRound = makeMesh(`drum_chute_belt_round_${b + 1}`, beltShellGeo, matShellBrass);
            linkRound.position.set(0.24 * S, L.axleY + 0.42 * S + b * 0.105 * S, 0.34 * S + b * 0.025 * S);
            animGroup.add(linkRound);
        }
        beltShellGeo.dispose();

        const motorPod = markNamedPart(makeMesh('drum_feed_motor_pod', makeLatheProfile([
            [0, -0.14 * S], [0.115 * S, -0.14 * S], [0.125 * S, -0.10 * S],
            [0.125 * S, 0.10 * S], [0.115 * S, 0.14 * S], [0, 0.14 * S]
        ], 14), matFrame));
        motorPod.rotation.z = Math.PI * 0.5;
        motorPod.position.set(0.36 * S, L.axleY + 0.24 * S, -0.34 * S);
        animGroup.add(motorPod);

        const conduitGeo = makeTaperedTube([
            [0.36 * S, L.axleY + 0.24 * S, -0.26 * S],
            [0.44 * S, L.axleY + 0.34 * S, -0.08 * S],
            [0.36 * S, L.axleY + 0.42 * S, 0.14 * S]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh('drum_motor_conduit', conduitGeo, matRubberSkid));
        conduitGeo.dispose();
    }

    // 7. Optional Protective Roll Cage & Hoist Shackle (hasRollCage)
    if (hasRollCage) {
        const cageTopY = L.axleY + L.rSprocket + 0.16 * S;
        const cageFrontZ = L.rSprocket + 0.075 * S;
        for (const sx of [-1, 1]) {
            const archGeo = makeTaperedTube([
                [sx * 0.49 * S, L.skidTopY - 0.01 * S, cageFrontZ],
                [sx * 0.49 * S, cageTopY * 0.72, cageFrontZ + 0.02 * S],
                [sx * 0.49 * S, cageTopY, 0.12 * S],
                [sx * 0.49 * S, cageTopY, -0.36 * S],
                [sx * 0.49 * S, L.skidTopY + 0.26 * S, -0.40 * S]
            ], L.rCage, 16, 8);
            animGroup.add(makeMesh(`drum_roll_cage_${sx > 0 ? 'l' : 'r'}`, archGeo, matFrame));
            archGeo.dispose();
        }
        const crossBar = makeMesh('drum_cage_crossbar', makeRoundedBox(1.02 * S, 0.056 * S, 0.056 * S, 0.014 * S, 1, 2.5), matFrame);
        crossBar.position.set(0, cageTopY, -0.14 * S);
        animGroup.add(crossBar);

        const shackle = makeMesh('drum_hoist_shackle', new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16), matSprocket);
        shackle.position.set(0, cageTopY + 0.055 * S, -0.14 * S);
        animGroup.add(shackle);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('port_a', animGroup, [-L.portX, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_mech_ammo_drum_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
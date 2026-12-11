// Asset: mech_ammo_drum | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Concentric armored mech autocannon rotary ammo drum with spinning shell carousel, rear tension gear, telemetry pod, and armored feed chute.

export const meta = {
    id: 'mech_ammo_drum',
    name: 'Mech Autocannon Ammo Drum',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'ammo_feed', 'pipe_ports'],
    sceneTags: ['mech', 'ammo_drum', 'autocannon', 'rotary', 'machinery', 'military', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mecha_olive', options: ['mecha_olive', 'hazard_industrial', 'ace_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasFeedChute: { type: 'boolean', group: 'structure', default: true },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Drum', values: { colorway: 'mecha_olive', accentColor: '', shellCount: 10, hasFeedChute: true, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Cell Drum', values: { colorway: 'hazard_industrial', accentColor: '', shellCount: 6, hasFeedChute: false, hasRollCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 14-Cell Siege Drum', values: { colorway: 'ace_cobalt', accentColor: '', shellCount: 14, hasFeedChute: true, hasRollCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Armed Drum', values: { colorway: 'mecha_olive', accentColor: '#00E5FF', shellCount: 12, hasFeedChute: true, hasRollCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Feed Drum', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', shellCount: 8, hasFeedChute: true, hasRollCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_rotary_autocannon', 'mech_ammo_crate_pallet', 'mech_hydraulic_loader_arm', 'mech_missile_pod_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mecha_olive', 'hazard_industrial', 'ace_cobalt'], 'mecha_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellCount = clampInt(options.shellCount, 6, 14, 10);
    const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellCount, hasFeedChute, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mecha_olive: { armor: '#4F5D46', frame: '#323842', rubber: '#22262D', rotor: '#B4C0CC', brass: '#D4A24C', tip: '#C94B3B', glow: '#FF9E2C' },
        hazard_industrial: { armor: '#D69A2B', frame: '#2E343E', rubber: '#1F232A', rotor: '#B8C4D0', brass: '#E2B659', tip: '#3A414A', glow: '#FF3B6B' },
        ace_cobalt: { armor: '#2F5FA8', frame: '#2D3440', rubber: '#20242B', rotor: '#C8D3DF', brass: '#D8AA54', tip: '#E8EFF5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mecha_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shellCount,
        baseW: 1.22 * S,
        baseH: 0.14 * S,
        baseD: 0.96 * S,
        skidH: 0.045 * S,
        rOuter: 0.48 * S,
        rInner: 0.42 * S,
        rRotor: 0.37 * S,
        rHub: 0.14 * S,
        rShellRing: 0.275 * S,
        rShell: clamp(0.056 * S * (10 / shellCount), 0.036 * S, 0.064 * S, 0.052 * S),
        drumD: 0.72 * S,
        axleY: 0.64 * S,
        rRearGear: 0.25 * S,
        rDial: 0.088 * S,
        podX: -0.57 * S,
        podY: 0.60 * S,
        chuteX: 0.46 * S
    });

    const matArmor = makeMat('mat_drum_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drum_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.74
    });
    const matRubber = makeMat('mat_drum_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRotor = makeMat('mat_drum_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'uniform'
    });
    const matTip = makeMat('mat_shell_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false
    });
    const matBeacon = makeMat('mat_drum_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mecha_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drum_armor) matByName.mat_drum_armor.color.set(p.armor);
        if (matByName.mat_drum_frame) matByName.mat_drum_frame.color.set(p.frame);
        if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
        if (matByName.mat_drum_rotor) matByName.mat_drum_rotor.color.set(p.rotor);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.brass);
        if (matByName.mat_shell_tip) matByName.mat_shell_tip.color.set(p.tip);
        if (matByName.mat_drum_beacon) {
            matByName.mat_drum_beacon.color.set(g);
            setDayEmissive(matByName.mat_drum_beacon, g, 0.35);
            setNightEmissive(matByName.mat_drum_beacon, g, 1.55);
        }
    });

    // 1. Armored Skid Base & Rubber Pads
    const skidGeo = makeRoundedBox(0.24 * S, L.skidH, 0.24 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drum_skid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.40), L.skidH * 0.5, sz * (L.baseD * 0.38));
            animGroup.add(pad);
        }
    }
    skidGeo.dispose();

    const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5));
    const baseSlab = markNamedPart(makeMesh('drum_cradle_base', baseSlabGeo, matFrame));
    baseSlab.position.set(0, L.skidH + L.baseH * 0.5 - 0.012 * S, 0);
    animGroup.add(baseSlab);
    baseSlabGeo.dispose();

    const baseTopY = L.skidH + L.baseH - 0.012 * S;
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drum_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotor);
            bolt.position.set(sx * (L.baseW * 0.43), baseTopY + 0.012 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Twin cradle A-frame side saddles
    const cheekPts = [
        [-0.36 * S, 0], [0.36 * S, 0], [0.24 * S, 0.38 * S],
        [0.10 * S, 0.44 * S], [-0.10 * S, 0.44 * S], [-0.24 * S, 0.38 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.08 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`drum_cradle_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.rOuter * 0.86), baseTopY - 0.02 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `drum_cradle_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.baseW * 0.42), baseTopY, -L.baseD * 0.30],
            [sgn * (L.rOuter * 0.82), L.axleY - 0.14 * S, -L.drumD * 0.36],
            0.026 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
        );
    }

    // 2. Outer Static Armored Drum Shroud (Hollow Sleeve + Rear Bulkhead + Front Bezel)
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, -L.drumD * 0.5],
        [L.rOuter, -L.drumD * 0.5],
        [L.rOuter + 0.018 * S, -L.drumD * 0.42],
        [L.rOuter + 0.018 * S, L.drumD * 0.42],
        [L.rOuter, L.drumD * 0.5],
        [L.rInner, L.drumD * 0.5],
        [L.rInner, -L.drumD * 0.5]
    ], 28));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = markNamedPart(makeMesh('drum_outer_shroud', shroudGeo, matArmor));
    shroud.position.set(0, L.axleY, 0);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const rearBulkGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rOuter * 0.96, -0.055 * S],
        [L.rOuter * 0.98, 0.03 * S], [0, 0.03 * S]
    ], 24));
    rearBulkGeo.rotateX(Math.PI * 0.5);
    const rearBulk = markNamedPart(makeMesh('drum_rear_bulkhead', rearBulkGeo, matFrame));
    rearBulk.position.set(0, L.axleY, -L.drumD * 0.5 + 0.02 * S);
    animGroup.add(rearBulk);
    rearBulkGeo.dispose();

    const frontBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.025 * S, 0], [L.rOuter + 0.028 * S, 0],
        [L.rOuter + 0.028 * S, 0.055 * S], [L.rInner - 0.015 * S, 0.068 * S],
        [L.rInner - 0.025 * S, 0.048 * S], [L.rInner - 0.025 * S, 0]
    ], 28));
    frontBezelGeo.rotateX(Math.PI * 0.5);
    const frontBezel = markNamedPart(makeMesh('drum_front_bezel', frontBezelGeo, matFrame));
    frontBezel.position.set(0, L.axleY, L.drumD * 0.46);
    animGroup.add(frontBezel);
    frontBezelGeo.dispose();

    // Outer armor ribs & bezel hex bolts
    const ribGeo = makeRoundedBox(0.055 * S, 0.048 * S, L.drumD * 0.84, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rib = makeMesh(`drum_armor_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rOuter + 0.012 * S), L.axleY + Math.sin(ang) * (L.rOuter + 0.012 * S), 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bezelBoltGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 6);
    bezelBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rBolt = (L.rInner + L.rOuter) * 0.50;
        const b = makeMesh(`drum_bezel_bolt_${i + 1}`, bezelBoltGeo, matRotor);
        b.position.set(Math.cos(ang) * rBolt, L.axleY + Math.sin(ang) * rBolt, L.drumD * 0.50 + 0.012 * S);
        animGroup.add(b);
    }
    bezelBoltGeo.dispose();

    // Recessed front viewport glass
    const glassGeo = makeLatheProfile([[0, 0], [L.rInner - 0.022 * S, 0], [L.rInner - 0.022 * S, 0.014 * S], [0, 0.014 * S]], 24);
    glassGeo.rotateX(Math.PI * 0.5);
    const glassMesh = markNamedPart(makeMesh('drum_viewport_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.axleY, L.drumD * 0.485);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 3. Concentric Rotary Shell Carousel (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.drumD * 0.42], [L.rHub, -L.drumD * 0.42],
        [L.rHub * 1.12, L.drumD * 0.36], [L.rHub * 0.85, L.drumD * 0.44], [0, L.drumD * 0.44]
    ], 16));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drum_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.shellCount, L.rRotor, L.rRotor * 0.68, 0.38),
        L.drumD * 0.62, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const starWheel = markNamedPart(makeMesh('drum_rotor_starwheel', starGeo, matFrame));
    starWheel.position.set(0, 0, -0.02 * S);
    rotorPivot.add(starWheel);
    starGeo.dispose();

    const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.068 * S, 0.042 * S], [0, 0.048 * S]
    ], 6));
    capNutGeo.rotateX(Math.PI * 0.5);
    const capNut = makeMesh('drum_rotor_locknut', capNutGeo, matBrass);
    capNut.position.set(0, 0, L.drumD * 0.415);
    rotorPivot.add(capNut);
    capNutGeo.dispose();

    // Radial autocannon shells (brass casing + AP warhead tip)
    const shellCaseLen = L.drumD * 0.56;
    const shellTipLen = L.drumD * 0.22;
    const caseGeo = makeLatheProfile([
        [0, 0], [L.rShell * 1.04, 0], [L.rShell * 1.04, 0.018 * S],
        [L.rShell * 0.94, 0.022 * S], [L.rShell * 0.96, shellCaseLen * 0.84],
        [L.rShell * 0.78, shellCaseLen], [0, shellCaseLen]
    ], 12);
    caseGeo.rotateX(Math.PI * 0.5);

    const tipGeo = makeLatheProfile([
        [0, 0], [L.rShell * 0.76, 0], [L.rShell * 0.64, shellTipLen * 0.55],
        [L.rShell * 0.22, shellTipLen * 0.92], [0, shellTipLen]
    ], 12);
    tipGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.shellCount; i++) {
        const ang = (i / L.shellCount) * Math.PI * 2 + Math.PI / L.shellCount;
        const sx = Math.cos(ang) * L.rShellRing;
        const sy = Math.sin(ang) * L.rShellRing;
        const casing = makeMesh(`drum_shell_case_${i + 1}`, caseGeo, matBrass);
        casing.position.set(sx, sy, -L.drumD * 0.38);
        rotorPivot.add(casing);

        const tip = makeMesh(`drum_shell_tip_${i + 1}`, tipGeo, matTip);
        tip.position.set(sx, sy, -L.drumD * 0.38 + shellCaseLen - 0.008 * S);
        rotorPivot.add(tip);
    }
    caseGeo.dispose();
    tipGeo.dispose();

    // 4. Rear Spring-Tension Winding Gear (gear_pivot) & Cooling Fins
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, -L.drumD * 0.5 - 0.055 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -21, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rearCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rRearGear, L.rRearGear * 0.78, 0.44),
        0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('drum_rear_tension_gear', rearCogGeo, matRotor)));
    rearCogGeo.dispose();

    const rearHubGeo = makeLatheProfile([[0, -0.042 * S], [0.082 * S, -0.042 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]], 10);
    rearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drum_rear_gear_hub', rearHubGeo, matBrass));
    rearHubGeo.dispose();

    const finGeo = makeRoundedBox(0.56 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drum_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, baseTopY + 0.06 * S + f * 0.058 * S, -L.baseD * 0.44);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Right Side Telemetry Pod, Circular Tension Dial, Beacon & Manifold Port (port_a)
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.42 * S, 0.026 * S, 2, 2.5));
    const pod = markNamedPart(makeMesh('drum_telemetry_pod', podGeo, matFrame));
    pod.position.set(L.podX, L.podY, 0);
    animGroup.add(pod);
    podGeo.dispose();

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.16, 0.036 * S],
        [L.rDial * 1.04, 0.044 * S], [0, 0.044 * S]
    ], 18);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = markNamedPart(makeMesh('drum_tension_dial_bezel', dialHousingGeo, matRotor));
    dialHousing.position.set(L.podX, L.podY + 0.04 * S, 0.205 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_drum_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('drum_tension_dial_face', dialHousing, matDialDecal, [L.rDial * 1.78, L.rDial * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0.056 * S, 0], [0.056 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 12);
    const beaconBase = makeMesh('drum_beacon_base', beaconBaseGeo, matRotor);
    beaconBase.position.set(L.podX, L.podY + 0.175 * S, 0.04 * S);
    const beaconDomeGeo = new THREE.SphereGeometry(0.044 * S, 12, 8);
    const beaconDome = markNamedPart(makeMesh('drum_status_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(L.podX, L.podY + 0.228 * S, 0.04 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.058 * S, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S],
        [0.082 * S, 0.032 * S], [0.082 * S, 0.12 * S], [0.058 * S, 0.12 * S]
    ], 14);
    const portFlangeR = makeMesh('drum_manifold_flange_r', flangeGeo, matRotor);
    portFlangeR.rotation.z = Math.PI * 0.5;
    portFlangeR.position.set(L.podX - 0.10 * S, L.podY - 0.04 * S, -0.02 * S);
    animGroup.add(portFlangeR);

    // 6. Front & Rear Caliber / Hazard Stencil Decals
    const matStencilFront = makeCanvasDecal('mat_drum_stencil_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, h * 0.24);
            ctx2d.lineTo(i * 64 - 24, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('30MM AP-HE', w * 0.5, h * 0.64, w * 0.88);
    }, { width: 384, height: 128, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('drum_front_caliber_plate', baseSlab, matStencilFront, [0.54 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Structure Knob A: Armored Side Feed Chute & Live Belted Rounds (hasFeedChute)
    if (hasFeedChute) {
        const chutePts = [
            [-0.14 * S, 0], [0.16 * S, 0], [0.24 * S, 0.32 * S],
            [0.24 * S, 0.44 * S], [-0.04 * S, 0.44 * S], [-0.14 * S, 0.18 * S]
        ];
        const chuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chutePts, 0.52 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const chute = markNamedPart(makeMesh('drum_feed_chute', chuteGeo, matArmor));
        chute.position.set(L.chuteX, L.axleY + 0.02 * S, 0);
        animGroup.add(chute);
        chuteGeo.dispose();

        const mouthGeo = makeRecessedPanel(0.32 * S, 0.10 * S, 0.58 * S, 0.036 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' });
        const mouth = markNamedPart(makeMesh('drum_feed_mouth', mouthGeo, matFrame));
        mouth.position.set(L.chuteX + 0.10 * S, L.axleY + 0.47 * S, 0);
        animGroup.add(mouth);
        mouthGeo.dispose();

        const beltCaseGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.28 * S], [0.034 * S, 0.34 * S], [0, 0.34 * S]
        ], 10);
        beltCaseGeo.rotateX(Math.PI * 0.5);
        const beltTipGeo = makeLatheProfile([
            [0, 0], [0.033 * S, 0], [0.022 * S, 0.075 * S], [0, 0.12 * S]
        ], 10);
        beltTipGeo.rotateX(Math.PI * 0.5);
        const linkGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.055 * S, 0.005 * S, 1, 2.5);

        for (let b = 0; b < 3; b++) {
            const bx = L.chuteX + 0.02 * S + b * 0.088 * S;
            const bCase = makeMesh(`drum_belt_shell_case_${b + 1}`, beltCaseGeo, matBrass);
            bCase.position.set(bx, L.axleY + 0.52 * S, -0.22 * S);
            animGroup.add(bCase);

            const bTip = makeMesh(`drum_belt_shell_tip_${b + 1}`, beltTipGeo, matTip);
            bTip.position.set(bx, L.axleY + 0.52 * S, 0.11 * S);
            animGroup.add(bTip);
        }
        for (const lz of [-0.10 * S, 0.04 * S]) {
            const link = makeMesh(`drum_belt_link_${lz > 0 ? 'f' : 'b'}`, linkGeo, matFrame);
            link.position.set(L.chuteX + 0.108 * S, L.axleY + 0.515 * S, lz);
            animGroup.add(link);
        }
        beltCaseGeo.dispose();
        beltTipGeo.dispose();
        linkGeo.dispose();
    } else {
        const portFlangeL = makeMesh('drum_manifold_flange_l', flangeGeo, matRotor);
        portFlangeL.rotation.z = -Math.PI * 0.5;
        portFlangeL.position.set(L.rOuter + 0.01 * S, L.axleY, 0);
        animGroup.add(portFlangeL);
    }
    flangeGeo.dispose();

    // 8. Structure Knob B: Top Heavy Crane Roll-Cage & Lifting Handles (hasRollCage)
    if (hasRollCage) {
        for (const [tag, zOff] of [['f', 0.24 * S], ['b', -0.24 * S]]) {
            const barPts = [
                [-0.36 * S, L.axleY + 0.30 * S, zOff],
                [-0.32 * S, L.axleY + 0.56 * S, zOff],
                [-0.14 * S, L.axleY + 0.64 * S, zOff],
                [0.14 * S, L.axleY + 0.64 * S, zOff],
                [0.24 * S, L.axleY + 0.56 * S, zOff],
                [0.26 * S, L.axleY + 0.36 * S, zOff]
            ];
            const barGeo = makeTaperedTube(barPts, 0.026 * S, 18, 8);
            animGroup.add(markNamedPart(makeMesh(`drum_rollcage_bar_${tag}`, barGeo, matRotor)));
            barGeo.dispose();
        }
        makeStrutBetween(
            'drum_rollcage_crossbar',
            [-0.06 * S, L.axleY + 0.64 * S, -0.24 * S],
            [-0.06 * S, L.axleY + 0.64 * S, 0.24 * S],
            0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
        );
    }

    // 9. Hardware Interface Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.podX - 0.22 * S, L.podY - 0.04 * S, -0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket(
        'port_b',
        animGroup,
        hasFeedChute ? [L.chuteX + 0.10 * S, L.axleY + 0.56 * S, 0] : [L.rOuter + 0.13 * S, L.axleY, 0],
        hasFeedChute ? [-Math.PI * 0.5, 0, 0] : [0, Math.PI * 0.5, 0],
        { accepts: ['pipe_port'] }
    );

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
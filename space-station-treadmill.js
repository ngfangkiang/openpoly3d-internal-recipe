// Asset: space_station_treadmill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// ISS T2 / COLBERT-inspired orbital microgravity treadmill with VIS dampers, rotary belt drums, harness arch & 512px telemetry console.

export const meta = {
    id: 'space_station_treadmill',
    name: 'Space Station Treadmill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'exercise_station'],
    sceneTags: ['space_station', 'treadmill', 'orbital', 'fitness', 'sci_fi', 'machinery', 'iss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'safety_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        hasHarnessArch: { type: 'boolean', group: 'structure', default: true },
        hasCoolingManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital ISS T2 Standard', values: { colorway: 'orbital_white', accentColor: '', deckLength: 1.65, hasHarnessArch: true, hasCoolingManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crew Deck', values: { colorway: 'titanium_slate', accentColor: '', deckLength: 1.35, hasHarnessArch: false, hasCoolingManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mars Transit Rig', values: { colorway: 'safety_amber', accentColor: '', deckLength: 1.95, hasHarnessArch: true, hasCoolingManifold: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', deckLength: 1.65, hasHarnessArch: true, hasCoolingManifold: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Titanium Trainer', values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', deckLength: 1.80, hasHarnessArch: false, hasCoolingManifold: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_hydroponics_bay', 'space_station_airlock_hatch', 'zero_g_cryo_sleep_pod', 'orbital_telemetry_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCogPoints, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'safety_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.35, 1.95, 1.65);
    const hasHarnessArch = options.hasHarnessArch !== undefined ? Boolean(options.hasHarnessArch) : true;
    const hasCoolingManifold = options.hasCoolingManifold !== undefined ? Boolean(options.hasCoolingManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasHarnessArch, hasCoolingManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { shell: '#DCE4EE', frame: '#3A4350', metal: '#B8C4D0', belt: '#262B33', grip: '#4A5568', accent: '#2F6FD6', glow: '#00E5FF' },
        titanium_slate: { shell: '#5A6472', frame: '#2B313B', metal: '#C4CFD9', belt: '#20242B', grip: '#3A414A', accent: '#D4A24C', glow: '#FF9E2C' },
        safety_amber: { shell: '#D9822B', frame: '#323842', metal: '#B8C4D0', belt: '#23272F', grip: '#474F5C', accent: '#E8B84B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckL = deckLength * S;
    const deckW = 0.94 * S;
    const beltW = 0.62 * S;
    const baseH = 0.10 * S;
    const deckY = 0.24 * S;
    const deckH = 0.14 * S;
    const rRoller = 0.064 * S;
    const consoleZ = -deckL * 0.42;
    const uprightH = 1.24 * S;
    const archH = 1.92 * S;

    const L = strictLayout({
        S, deckL, deckW, beltW, baseH, deckY, deckH, rRoller,
        baseW: deckW + 0.16 * S,
        baseL: deckL + 0.14 * S,
        railW: 0.13 * S,
        railH: 0.065 * S,
        frontRollerZ: deckL * 0.44,
        rearRollerZ: -deckL * 0.42,
        rollerY: deckY + 0.005 * S,
        consoleZ,
        uprightX: deckW * 0.43,
        uprightH,
        consoleY: deckY + uprightH - 0.04 * S,
        archH,
        rDamper: 0.048 * S,
        rRail: 0.024 * S,
        rPipe: 0.042 * S,
        rDial: 0.072 * S,
        smooth: roleProfile.smoothness || 2.45,
        hasHarnessArch,
        hasCoolingManifold
    });

    const matShell = makeMat('mat_tm_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_tm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_tm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRoller = makeMat('mat_tm_roller', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matBasePad = makeMat('mat_tm_base_pad', 'stone_mineral', {
        color: '#22262E', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matBelt = makeMat('mat_tm_belt', 'primary_surface', {
        color: pal.belt, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    registerMaterialEffect(matBelt, { scrollUV: [0, -0.45] });

    const matGrip = makeMat('mat_tm_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_tm_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.52
    });
    const matGlass = makeMat('mat_tm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matEStop = makeMat('mat_tm_estop', 'emissive_core', {
        color: '#E53935', roughness: 0.24, metalness: 0.08,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.25
    });

    const matScreen = makeCanvasDecal('mat_tm_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A54';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#13263A';
        ctx2d.fillRect(16, 16, w - 32, 42);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('ISS-T2 ORBITAL VIS TREADMILL', 28, 44, w - 56);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('12.4', 28, 122, 140);
        ctx2d.fillStyle = '#8FA9C2';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('KM/H PACE', 28, 148, 140);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('0.85G', 195, 122, 145);
        ctx2d.fillStyle = '#8FA9C2';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('HARNESS LOAD', 195, 148, 145);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('142 BPM', 355, 122, 130);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(28, 206);
        ctx2d.lineTo(96, 206);
        ctx2d.lineTo(122, 174);
        ctx2d.lineTo(148, 224);
        ctx2d.lineTo(176, 192);
        ctx2d.lineTo(240, 206);
        ctx2d.lineTo(290, 206);
        ctx2d.lineTo(316, 170);
        ctx2d.lineTo(342, 226);
        ctx2d.lineTo(372, 196);
        ctx2d.lineTo(480, 206);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
    });

    const matDialGauge = makeCanvasDecal('mat_tm_vis_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.78, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.65, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VIS-G', w * 0.5, h * 0.80, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.06,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matServicePlate = makeCanvasDecal('mat_tm_service_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D9822B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 34);
            ctx2d.lineTo(i * 48 - 34, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EEF7';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('COLBERT VIS BAY', 20, 74, w - 40);
        ctx2d.fillStyle = '#9FB2C8';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('LOCKOUT BEFORE SERVICING', 20, 108, w - 40);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tm_shell) matByName.mat_tm_shell.color.set(p.shell);
        if (matByName.mat_tm_frame) matByName.mat_tm_frame.color.set(p.frame);
        if (matByName.mat_tm_metal) matByName.mat_tm_metal.color.set(p.metal);
        if (matByName.mat_tm_roller) matByName.mat_tm_roller.color.set(p.metal);
        if (matByName.mat_tm_belt) matByName.mat_tm_belt.color.set(p.belt);
        if (matByName.mat_tm_grip) matByName.mat_tm_grip.color.set(p.grip);
        if (matByName.mat_tm_accent) matByName.mat_tm_accent.color.set(p.accent);
        if (matByName.mat_tm_glow) {
            matByName.mat_tm_glow.color.set(g);
            setDayEmissive(matByName.mat_tm_glow, g, 0.32);
            setNightEmissive(matByName.mat_tm_glow, g, 1.55);
        }
    });

    // 1. Vibration Isolation System (VIS) Orbital Base Platform
    const visPlinth = markNamedPart(makeMesh(
        'tm_vis_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseL, 0.025 * S, 2, L.smooth)),
        matBasePad
    ));
    visPlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(visPlinth);

    const subFrame = markNamedPart(makeMesh(
        'tm_vis_subframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, 0.045 * S, L.deckL + 0.02 * S, 0.014 * S, 2, L.smooth)),
        matFrame
    ));
    subFrame.position.set(0, L.baseH + 0.022 * S, 0);
    animGroup.add(subFrame);

    // 4 Corner VIS Isolation Shock Dampers + Anchor Bolts
    const damperGeo = makeLatheProfile([
        [0, 0], [L.rDamper * 1.15, 0], [L.rDamper * 1.15, 0.03 * S],
        [L.rDamper * 0.88, 0.035 * S], [L.rDamper * 0.88, 0.095 * S],
        [L.rDamper * 1.05, 0.105 * S], [L.rDamper * 1.05, 0.155 * S],
        [L.rDamper * 0.72, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const damper = makeMesh(`tm_vis_damper_${tag}`, damperGeo, matMetal);
            damper.position.set(sx * (L.deckW * 0.44), L.baseH - 0.01 * S, sz * (L.deckL * 0.42));
            animGroup.add(damper);

            const bolt = makeMesh(`tm_vis_bolt_${tag}`, boltGeo, matAccent);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.012 * S, sz * (L.baseL * 0.44));
            animGroup.add(bolt);
        }
    }
    damperGeo.dispose();
    boltGeo.dispose();

    // 2. Main Running Deck Chassis, Slatted Belt & Side Foot Rails
    const deckChassis = markNamedPart(makeMesh(
        'tm_deck_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckL, 0.028 * S, 2, L.smooth)),
        matShell
    ));
    deckChassis.position.set(0, L.deckY, 0);
    animGroup.add(deckChassis);

    const beltSurface = markNamedPart(makeMesh(
        'tm_running_belt',
        makeRoundedBox(L.beltW, 0.028 * S, L.deckL * 0.86, 0.008 * S, 2, 2.6),
        matBelt
    ));
    beltSurface.position.set(0, L.deckY + L.deckH * 0.5 + 0.008 * S, 0.01 * S);
    animGroup.add(beltSurface);

    // Belt stride alignment slats + center glowing pace strip
    const slatCount = Math.max(7, Math.round(deckLength * 5));
    const slatGeo = makeRoundedBox(L.beltW * 0.94, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const u = (i / (slatCount - 1)) * 2 - 1;
        const slat = makeMesh(`tm_belt_slat_${i + 1}`, slatGeo, matFrame);
        slat.position.set(0, L.deckY + L.deckH * 0.5 + 0.020 * S, u * (L.deckL * 0.37) + 0.01 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const paceStrip = makeMesh(
        'tm_belt_pace_strip',
        makeRoundedBox(0.036 * S, 0.008 * S, L.deckL * 0.78, 0.003 * S, 1, 2.4),
        matGlow, false
    );
    paceStrip.position.set(0, L.deckY + L.deckH * 0.5 + 0.024 * S, 0.01 * S);
    animGroup.add(paceStrip);

    // Side foot rails & grip treads (stepped cleanly above deck chassis)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.deckL * 0.94, 0.016 * S, 2, L.smooth));
    const treadGeo = makeRoundedBox(L.railW * 0.72, 0.014 * S, L.deckL * 0.82, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`tm_foot_rail_${side}`, railGeo, matFrame));
        rail.position.set(sx * (L.beltW * 0.5 + L.railW * 0.56), L.deckY + L.deckH * 0.5 + L.railH * 0.34, 0);
        animGroup.add(rail);

        const tread = makeMesh(`tm_foot_tread_${side}`, treadGeo, matGrip);
        tread.position.set(sx * (L.beltW * 0.5 + L.railW * 0.56), L.deckY + L.deckH * 0.5 + L.railH * 0.86, 0);
        animGroup.add(tread);
    }
    railGeo.dispose();
    treadGeo.dispose();

    // 3. Rotary Drive Drums (Front Drive Roller = rotor_pivot, Rear Idler = gear_pivot)
    const buildRollerDrum = (pivotName, zPos, spinRpm, hasTimingGear) => {
        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.rollerY, zPos], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const drumHalfW = L.beltW * 0.5 + 0.04 * S;
        const drumGeo = makeLatheProfile([
            [0, -drumHalfW], [L.rRoller * 0.86, -drumHalfW], [L.rRoller, -drumHalfW + 0.02 * S],
            [L.rRoller, drumHalfW - 0.02 * S], [L.rRoller * 0.86, drumHalfW], [0, drumHalfW]
        ], 16);
        drumGeo.rotateZ(-Math.PI * 0.5);
        pivot.add(markNamedPart(makeMesh(`${pivotName}_drum`, drumGeo, matRoller)));
        drumGeo.dispose();

        const axleHalfW = L.deckW * 0.5 + 0.028 * S;
        const axleGeo = makeLatheProfile([
            [0, -axleHalfW], [0.024 * S, -axleHalfW], [0.024 * S, axleHalfW], [0, axleHalfW]
        ], 10);
        axleGeo.rotateZ(-Math.PI * 0.5);
        pivot.add(makeMesh(`${pivotName}_axle`, axleGeo, matFrame));
        axleGeo.dispose();

        if (hasTimingGear) {
            const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                makeCogPoints(12, L.rRoller * 1.18, L.rRoller * 0.92, 0.45),
                0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
            ));
            const cog = makeMesh(`${pivotName}_timing_gear`, cogGeo, matRoller);
            cog.position.set(L.deckW * 0.5 + 0.016 * S, 0, 0);
            pivot.add(cog);
            cogGeo.dispose();
        }
        return pivot;
    };

    buildRollerDrum('rotor_pivot', L.frontRollerZ, 42, true);
    buildRollerDrum('gear_pivot', L.rearRollerZ, 42, false);

    // Front toe-guard bumper + Rear Motor Cowling (Back 3/4 detail!)
    const frontBumper = makeMesh(
        'tm_front_toe_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.92, 0.08 * S, 0.09 * S, 0.02 * S, 2, L.smooth)),
        matAccent
    );
    frontBumper.position.set(0, L.deckY + 0.01 * S, L.deckL * 0.49);
    animGroup.add(frontBumper);

    const motorCowling = markNamedPart(makeMesh(
        'tm_rear_motor_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.86, 0.30 * S, 0.28 * S, 0.035 * S, 2, L.smooth)),
        matShell
    ));
    motorCowling.position.set(0, L.deckY + L.deckH * 0.5 + 0.12 * S, -L.deckL * 0.44);
    animGroup.add(motorCowling);

    mountSurfaceDecal('tm_rear_service_decal', motorCowling, matServicePlate, [0.42 * S, 0.21 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.62 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tm_motor_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.deckY + 0.06 * S + f * 0.058 * S, -L.deckL * 0.58 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Twin Aerospace Upright Masts, Gussets & Ergonomic Handrails
    const mastTopY = L.deckY + L.uprightH;
    const mastTopZ = L.consoleZ + 0.14 * S;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const mastX = sx * L.uprightX;
        const mast = markNamedPart(makeStrutBetween(
            `tm_upright_mast_${side}`,
            [mastX, L.deckY + 0.04 * S, L.consoleZ - 0.04 * S],
            [mastX, mastTopY, mastTopZ],
            [0.052 * S, 0.042 * S], matShell, { embed: 0.025 * S, radialSeg: 12, parent: animGroup }
        ));
        const gusset = makeMesh(
            `tm_mast_gusset_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.18 * S, 0.016 * S, 2, L.smooth)),
            matFrame
        );
        gusset.position.set(mastX, L.deckY + 0.14 * S, L.consoleZ + 0.02 * S);
        animGroup.add(gusset);

        // Curved ergonomic side handrail
        const railCurve = [
            [mastX, mastTopY - 0.14 * S, mastTopZ - 0.01 * S],
            [mastX, mastTopY - 0.22 * S, mastTopZ + 0.30 * S],
            [mastX, mastTopY - 0.28 * S, mastTopZ + 0.58 * S],
            [mastX, L.deckY + 0.08 * S, mastTopZ + 0.64 * S]
        ];
        const handrail = markNamedPart(makeMesh(
            `tm_handrail_${side}`,
            makeTaperedTube(railCurve, L.rRail, 18, 10, { capEnds: true }),
            matMetal
        ));
        animGroup.add(handrail);

        const gripSleeve = makeMesh(
            `tm_handrail_grip_${side}`,
            makeTaperedTube([railCurve[1], railCurve[2]], L.rRail * 1.38, 10, 10, { capEnds: true }),
            matGrip
        );
        animGroup.add(gripSleeve);
        void mast;
    }

    // Crossbar tying the two upright masts rigidly
    makeStrutBetween(
        'tm_upright_crossbar',
        [-L.uprightX, mastTopY - 0.10 * S, mastTopZ],
        [L.uprightX, mastTopY - 0.10 * S, mastTopZ],
        0.036 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    // 5. Articulated Telemetry Console (Zeroed console_pivot + tilted offset)
    const consolePivot = markNamedPart(mountPivotAtLocal('console_pivot', animGroup, [0, L.consoleY, mastTopZ + 0.04 * S], {
        role: 'hinged_console', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
    }));
    const consoleOffset = makeOffsetGroup(consolePivot, 'console_offset', { rot: [-0.42, 0, 0] });

    const consoleW = L.deckW * 0.88;
    const consoleH = 0.34 * S;
    const consoleD = 0.12 * S;
    const consoleHousing = markNamedPart(makeMesh(
        'tm_console_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(consoleW, consoleH, consoleD, 0.04 * S, 0.026 * S, 0.016 * S, { upAxis: '+z' })),
        matShell
    ));
    consoleOffset.add(consoleHousing);

    const screenBack = makeMesh(
        'tm_console_screen_plate',
        makeRoundedBox(consoleW * 0.66, consoleH * 0.68, 0.014 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    screenBack.position.set(-0.07 * S, 0.01 * S, consoleD * 0.5 - 0.020 * S);
    consoleOffset.add(screenBack);

    mountSurfaceDecal('tm_telemetry_display', screenBack, matScreen, [consoleW * 0.62, consoleH * 0.62], {
        face: '+z', surfaceOffset: 0.004 * S, parent: consoleOffset
    });

    const screenGlass = makeMesh(
        'tm_console_glass_visor',
        makeRoundedBox(consoleW * 0.65, consoleH * 0.67, 0.008 * S, 0.004 * S, 1, 2.5),
        matGlass, false
    );
    screenGlass.position.set(-0.07 * S, 0.01 * S, consoleD * 0.5 - 0.004 * S);
    consoleOffset.add(screenGlass);

    // Circular VIS G-load analog gauge on console right bay
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S], [L.rDial * 0.88, 0.028 * S], [0, 0.028 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('tm_vis_dial_bezel', dialGeo, matMetal);
    dialBezel.position.set(consoleW * 0.31, 0.055 * S, consoleD * 0.5 - 0.020 * S);
    consoleOffset.add(dialBezel);
    dialGeo.dispose();

    mountSurfaceDecal('tm_vis_dial_face', dialBezel, matDialGauge, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: consoleOffset
    });

    // Emergency Stop button + status LED strip
    const eStopBtn = makeMesh(
        'tm_estop_button',
        makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 12),
        matEStop
    );
    eStopBtn.rotation.x = Math.PI * 0.5;
    eStopBtn.position.set(consoleW * 0.31, -0.078 * S, consoleD * 0.5 - 0.016 * S);
    consoleOffset.add(eStopBtn);

    const statusBar = makeMesh(
        'tm_console_status_led',
        makeRoundedBox(consoleW * 0.78, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matGlow, false
    );
    statusBar.position.set(0, consoleH * 0.5 - 0.012 * S, 0.01 * S);
    consoleOffset.add(statusBar);

    // Zero-G Drink Pouch Holder mounted on left side of upright
    const cupHolder = makeMesh(
        'tm_zero_g_cup_holder',
        makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.058 * S, 0.095 * S], [0.048 * S, 0.095 * S],
            [0.044 * S, 0.016 * S], [0, 0.016 * S]
        ], 14),
        matFrame
    );
    cupHolder.position.set(L.uprightX + 0.08 * S, mastTopY - 0.14 * S, mastTopZ + 0.02 * S);
    animGroup.add(cupHolder);
    makeStrutBetween(
        'tm_cup_holder_arm',
        [L.uprightX, mastTopY - 0.11 * S, mastTopZ + 0.02 * S],
        [L.uprightX + 0.05 * S, mastTopY - 0.11 * S, mastTopZ + 0.02 * S],
        0.018 * S, matMetal, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // 6. Optional Microgravity Harness & Bungee Hold-Down Arch (Structure Knob #1)
    if (L.hasHarnessArch) {
        const archZ = 0.02 * S;
        const archHalfW = L.deckW * 0.46;
        const archPath = [
            [-archHalfW, L.deckY + 0.04 * S, archZ],
            [-archHalfW, L.deckY + 0.85 * S, archZ - 0.04 * S],
            [-archHalfW * 0.88, L.archH - 0.14 * S, archZ - 0.06 * S],
            [-archHalfW * 0.45, L.archH, archZ - 0.04 * S],
            [archHalfW * 0.45, L.archH, archZ - 0.04 * S],
            [archHalfW * 0.88, L.archH - 0.14 * S, archZ - 0.06 * S],
            [archHalfW, L.deckY + 0.85 * S, archZ - 0.04 * S],
            [archHalfW, L.deckY + 0.04 * S, archZ]
        ];
        const archFrame = markNamedPart(makeMesh(
            'tm_harness_arch_frame',
            makeTaperedTube(archPath, 0.036 * S, 28, 10, { capEnds: true }),
            matFrame
        ));
        animGroup.add(archFrame);

        // Overhead tensioner winch pod
        const winchPod = markNamedPart(makeMesh(
            'tm_overhead_tensioner_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.11 * S, 0.16 * S, 0.024 * S, 2, L.smooth)),
            matShell
        ));
        winchPod.position.set(0, L.archH + 0.01 * S, archZ - 0.04 * S);
        animGroup.add(winchPod);

        // Side bungee tension canisters + bungee tethers + waist harness bar
        const canisterGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.28 * S], [0.042 * S, 0.31 * S], [0, 0.31 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const pod = makeMesh(`tm_bungee_canister_${side}`, canisterGeo, matAccent);
            pod.position.set(sx * (archHalfW + 0.01 * S), L.deckY + 0.16 * S, archZ - 0.02 * S);
            animGroup.add(pod);

            const tetherPts = [
                [sx * archHalfW, L.deckY + 0.46 * S, archZ - 0.02 * S],
                [sx * (archHalfW * 0.72), L.deckY + 0.72 * S, archZ + 0.03 * S],
                [sx * 0.22 * S, L.deckY + 0.96 * S, archZ + 0.05 * S]
            ];
            const tether = makeMesh(
                `tm_bungee_tether_${side}`,
                makeTaperedTube(tetherPts, 0.014 * S, 12, 8, { capEnds: true }),
                matGrip
            );
            animGroup.add(tether);

            const upperTether = makeStrutBetween(
                `tm_upper_stabilizer_cord_${side}`,
                [sx * 0.14 * S, L.archH - 0.04 * S, archZ - 0.03 * S],
                [sx * 0.22 * S, L.deckY + 0.98 * S, archZ + 0.05 * S],
                0.010 * S, matMetal, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
            void upperTether;
        }
        canisterGeo.dispose();

        // Sculpted microgravity waist harness belt bar suspended by the bungees
        const harnessBar = markNamedPart(makeMesh(
            'tm_waist_harness_yoke',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.075 * S, 0.12 * S, 0.022 * S, 2, L.smooth)),
            matGrip
        ));
        harnessBar.position.set(0, L.deckY + 0.97 * S, archZ + 0.05 * S);
        animGroup.add(harnessBar);
    }

    // 7. Optional Asymmetric Cooling Manifold & Umbilical Telemetry Mast (Structure Knob #2 — Hero Asymmetry)
    const manifoldX = -L.deckW * 0.5 - 0.09 * S;
    const portY = L.deckY + 0.08 * S;
    if (L.hasCoolingManifold) {
        const manifoldBox = markNamedPart(makeMesh(
            'tm_cooling_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.44 * S, 0.024 * S, 2, L.smooth)),
            matFrame
        ));
        manifoldBox.position.set(manifoldX, portY + 0.04 * S, -L.deckL * 0.22);
        animGroup.add(manifoldBox);

        const flangeGeo = makeLatheProfile([
            [0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 1.45, 0.028 * S],
            [L.rPipe, 0.032 * S], [L.rPipe, 0.11 * S], [0, 0.11 * S]
        ], 12);
        for (const [idx, zOff] of [-0.11 * S, 0.11 * S].entries()) {
            const flange = makeMesh(`tm_umbilical_flange_${idx + 1}`, flangeGeo, matMetal);
            flange.rotation.z = Math.PI * 0.5;
            flange.position.set(manifoldX - 0.06 * S, portY + 0.02 * S, -L.deckL * 0.22 + zOff);
            animGroup.add(flange);
        }
        flangeGeo.dispose();

        const conduitPts = [
            [manifoldX + 0.02 * S, portY + 0.14 * S, -L.deckL * 0.34],
            [manifoldX - 0.02 * S, portY + 0.48 * S, L.consoleZ - 0.06 * S],
            [-L.uprightX, mastTopY - 0.28 * S, mastTopZ - 0.02 * S]
        ];
        const conduit = makeMesh(
            'tm_coolant_conduit',
            makeTaperedTube(conduitPts, 0.022 * S, 16, 8, { capEnds: true }),
            matAccent
        );
        animGroup.add(conduit);

        // Asymmetric telemetry status beacon on right-side upright mast
        const beaconPost = makeStrutBetween(
            'tm_beacon_mast',
            [-L.uprightX, mastTopY - 0.02 * S, mastTopZ],
            [-L.uprightX - 0.03 * S, mastTopY + 0.22 * S, mastTopZ - 0.02 * S],
            0.016 * S, matMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const beaconOrb = makeMesh(
            'tm_status_beacon_orb',
            new THREE.SphereGeometry(0.044 * S, 12, 10),
            matGlow, false
        );
        beaconOrb.position.set(-L.uprightX - 0.03 * S, mastTopY + 0.25 * S, mastTopZ - 0.02 * S);
        animGroup.add(beaconOrb);
        void beaconPost;
    }

    // 8. Standard Rotary Machinery Sockets & Analytical Physics Colliders
    const portX = L.hasCoolingManifold ? manifoldX - 0.17 * S : -L.deckW * 0.5 - 0.02 * S;
    addSocket('port_a', animGroup, [portX, portY + 0.02 * S, -L.deckL * 0.22 - 0.11 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [portX, portY + 0.02 * S, -L.deckL * 0.22 + 0.11 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cup_slot', animGroup, [L.uprightX + 0.08 * S, mastTopY - 0.06 * S, mastTopZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([visPlinth, deckChassis, motorCowling], { name: 'col_treadmill_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([consoleHousing], { name: 'col_treadmill_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
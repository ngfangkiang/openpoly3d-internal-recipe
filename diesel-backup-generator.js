// Asset: diesel_backup_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'diesel_backup_generator',
    name: 'Diesel Backup Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_source', 'interactive_panel'],
    sceneTags: ['generator', 'diesel', 'backup_power', 'factory', 'machinery', 'industrial', 'emergency'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'industrial_olive', 'emergency_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        hasFuelReserve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow 450kVA',
            values: { colorway: 'safety_yellow', accentColor: '', bladeCount: 7, hasExhaustStack: true, hasFuelReserve: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Olive Standby',
            values: { colorway: 'industrial_olive', accentColor: '', bladeCount: 5, hasExhaustStack: false, hasFuelReserve: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Red Prime Power',
            values: { colorway: 'emergency_red', accentColor: '', bladeCount: 9, hasExhaustStack: true, hasFuelReserve: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Load',
            values: { colorway: 'safety_yellow', accentColor: '#00E5FF', bladeCount: 8, hasExhaustStack: true, hasFuelReserve: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Olive Stack Unit',
            values: { colorway: 'industrial_olive', accentColor: '#FF9E2C', bladeCount: 6, hasExhaustStack: true, hasFuelReserve: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'industrial_transformer_unit',
        'heavy_fuel_storage_tank',
        'factory_power_junction_box',
        'portable_floodlight_tower'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'industrial_olive', 'emergency_red'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 5, 9, 7);
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const hasFuelReserve = options.hasFuelReserve !== undefined ? Boolean(options.hasFuelReserve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasExhaustStack, hasFuelReserve, nightMode, scale: S });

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
        safety_yellow: { canopy: '#E2A72B', trim: '#2E343E', dark: '#1F232A', steel: '#BDC8D4', brass: '#D4A24C', glow: '#FF9E2C', labelBg: '#232830' },
        industrial_olive: { canopy: '#4E6346', trim: '#2A3038', dark: '#1D2127', steel: '#B4C0CC', brass: '#C99844', glow: '#3FB950', labelBg: '#202620' },
        emergency_red: { canopy: '#C93B4B', trim: '#2C323B', dark: '#1E2229', steel: '#C4CFD9', brass: '#D4A24C', glow: '#FF9E2C', labelBg: '#2A2024' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        padH: 0.05 * S,
        skidW: 1.22 * S,
        skidH: 0.19 * S,
        skidD: 2.04 * S,
        deckY: 0.24 * S,
        bodyW: 1.06 * S,
        bodyH: 0.94 * S,
        bodyD: 1.66 * S,
        roofY: 1.18 * S,
        roofH: 0.075 * S,
        fanY: 0.72 * S,
        fanZ: 0.86 * S,
        rFan: 0.30 * S,
        rShroud: 0.35 * S,
        rBell: 0.27 * S,
        rGauge: 0.082 * S,
        rMuffler: 0.135 * S,
        rDrum: 0.17 * S,
        rValve: 0.105 * S,
        bladeCount,
        hasExhaustStack,
        hasFuelReserve
    });

    const matCanopy = makeMat('mat_gen_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSkid = makeMat('mat_gen_skid', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_gen_rubber', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_gen_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matValveBrass = makeMat('mat_gen_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matFan = makeMat('mat_gen_fan', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matStopRed = makeMat('mat_gen_estop', 'cloth_accent', {
        color: '#D93025', roughness: 0.30, metalness: 0.06
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_gen_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B4054';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('450 kVA', 28, 80, w - 56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('50.0 Hz  400V', 28, 134, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 166, w - 120, 26);
        ctx2d.fillStyle = '#1E2D3B';
        ctx2d.fillRect(w - 92, 166, 64, 26);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOAD 78%  RUN', 28, 226, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_gen_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = (0.75 + i * 0.1875) * Math.PI;
            const r0 = w * 0.31;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 56, w * 0.5);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_gen_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E2A72B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x - 16, 44);
            ctx2d.lineTo(x - 40, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.fillText('DIESEL GEN', 24, 114, w - 48);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BACKUP POWER  450kVA', 24, 166, w - 48);
        ctx2d.strokeStyle = '#E2A72B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 512, height: 210, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_canopy) matByName.mat_gen_canopy.color.set(p.canopy);
        if (matByName.mat_gen_skid) matByName.mat_gen_skid.color.set(p.trim);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.55);
        }
        if (matByName.mat_gen_screen) {
            setDayEmissive(matByName.mat_gen_screen, '#00E5FF', 0.35);
            setNightEmissive(matByName.mat_gen_screen, g, 1.35);
        }
        if (matByName.mat_gen_gauge) {
            setDayEmissive(matByName.mat_gen_gauge, '#FF9E2C', 0.22);
            setNightEmissive(matByName.mat_gen_gauge, g, 1.10);
        }
    });

    // ---- 1. Vibration Isolation Feet & Heavy Steel Skid Base ----
    const footGeo = makeRoundedBox(0.24 * S, L.padH, 0.26 * S, 0.014 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gen_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.skidW * 0.41), L.padH * 0.5, sz * (L.skidD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.skidH, L.skidD, 0.022 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`gen_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matSkid));
        rail.position.set(sx * (L.skidW * 0.43), L.padH + L.skidH * 0.5 - 0.008 * S, 0);
        animGroup.add(rail);
    }
    skidRailGeo.dispose();

    const subTank = markNamedPart(makeMesh(
        'gen_subbase_fuel_tank',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW - 0.20 * S, L.skidH * 0.94, L.skidD - 0.14 * S, 0.024 * S, 2, L.smooth)),
        matSkid
    ));
    subTank.position.set(0, L.padH + L.skidH * 0.52 - 0.008 * S, 0);
    animGroup.add(subTank);

    const bumperGeo = makeRoundedBox(L.skidW + 0.04 * S, L.skidH * 0.72, 0.09 * S, 0.02 * S, 2, L.smooth);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`gen_skid_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSkid);
        bumper.position.set(0, L.padH + L.skidH * 0.46, sz * (L.skidD * 0.5 - 0.01 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gen_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.skidW * 0.43), L.deckY + 0.010 * S, sz * (L.skidD * 0.45));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const forkPocketGeo = makeRoundedBox(0.04 * S, 0.085 * S, 0.22 * S, 0.01 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pocket = makeMesh(`gen_fork_pocket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, forkPocketGeo, matRubber);
            pocket.position.set(sx * (L.skidW * 0.505), L.padH + L.skidH * 0.44, sz * 0.34 * S);
            animGroup.add(pocket);
        }
    }
    forkPocketGeo.dispose();

    // ---- 2. Main Acoustic Canopy Housing & Stepped Roof Cap ----
    const canopy = markNamedPart(makeMesh(
        'gen_acoustic_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 2, L.smooth)),
        matCanopy
    ));
    canopy.position.set(0, L.deckY + L.bodyH * 0.5 - 0.012 * S, 0);
    animGroup.add(canopy);

    const roofCap = markNamedPart(makeMesh(
        'gen_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.05 * S, L.roofH, L.bodyD + 0.05 * S, 0.028 * S, 2, L.smooth)),
        matSkid
    ));
    roofCap.position.set(0, L.roofY + L.roofH * 0.36, 0);
    animGroup.add(roofCap);

    const roofVentGeo = makeRoundedBox(0.56 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`gen_roof_vent_${i + 1}`, roofVentGeo, matCanopy);
        slat.position.set(-0.14 * S, L.roofY + L.roofH * 0.88, -0.52 * S + i * 0.095 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    roofVentGeo.dispose();

    const liftPlate = makeMesh('gen_lift_plate', makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.01 * S, 1, 2.4), matSteel);
    liftPlate.position.set(0, L.roofY + L.roofH * 0.84, 0.16 * S);
    const liftBail = markNamedPart(makeMesh(
        'gen_lifting_eye',
        makeTaperedTube(
            [[-0.08 * S, 0, 0], [-0.075 * S, 0.12 * S, 0], [0, 0.17 * S, 0], [0.075 * S, 0.12 * S, 0], [0.08 * S, 0, 0]],
            0.024 * S, 12, 8
        ),
        matSteel
    ));
    liftBail.position.set(0, L.roofY + L.roofH * 0.84, 0.16 * S);
    animGroup.add(liftPlate, liftBail);

    const beaconBase = makeMesh(
        'gen_beacon_base',
        makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.042 * S], [0.058 * S, 0.064 * S], [0, 0.064 * S]], 12),
        matSkid
    );
    beaconBase.position.set(-0.34 * S, L.roofY + L.roofH * 0.72, 0.56 * S);
    const beaconDome = markNamedPart(makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(-0.34 * S, L.roofY + L.roofH * 0.72 + 0.082 * S, 0.56 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 3. Front (+Z) Radiator Shroud & Spinning Cooling Fan (`rotor_pivot`) ----
    const radFrame = markNamedPart(makeMesh(
        'gen_radiator_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.84 * S, 0.76 * S, 0.11 * S, 0.075 * S, 0.075 * S, 0.016 * S, { face: '+z' })),
        matSkid
    ));
    radFrame.position.set(0, L.fanY, L.bodyD * 0.5 + 0.042 * S);
    animGroup.add(radFrame);

    const shroudGeo = makeLatheProfile([
        [L.rShroud - 0.045 * S, 0],
        [L.rShroud, 0],
        [L.rShroud, 0.07 * S],
        [L.rShroud - 0.025 * S, 0.095 * S],
        [L.rShroud - 0.045 * S, 0.095 * S],
        [L.rShroud - 0.045 * S, 0]
    ], 20);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudRing = makeMesh('gen_fan_shroud', shroudGeo, matSteel);
    shroudRing.position.set(0, L.fanY, L.bodyD * 0.5 + 0.02 * S);
    animGroup.add(shroudRing);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.088 * S, -0.045 * S], [0.088 * S, 0.035 * S], [0.055 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gen_fan_hub', hubGeo, matFan)));
    hubGeo.dispose();

    const bladeLen = L.rFan - 0.065 * S;
    const bladeGeo = makeRoundedBox(0.086 * S, bladeLen, 0.018 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`gen_fan_blade_${i + 1}`, bladeGeo, matFan);
        const rMid = 0.068 * S + bladeLen * 0.5;
        blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.004 * S);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.x = 0.36;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rShroud * 0.56, 0.011 * S, 8, 20);
    const guardRing = makeMesh('gen_fan_guard_ring', guardRingGeo, matSteel);
    guardRing.position.set(0, L.fanY, L.fanZ + 0.058 * S);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rOut = L.rShroud * 0.96;
        const strut = makeStrutBetween(
            `gen_fan_guard_strut_${i + 1}`,
            [Math.cos(a) * rOut, L.fanY + Math.sin(a) * rOut, L.fanZ + 0.046 * S],
            [Math.cos(a + Math.PI) * rOut, L.fanY + Math.sin(a + Math.PI) * rOut, L.fanZ + 0.046 * S],
            0.009 * S,
            matSteel,
            { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
        if (strut && !strut.parent) animGroup.add(strut);
    }

    // ---- 4. Left Side (+X): Control Telemetry Console & Recessed Service Doors ----
    const consoleBox = markNamedPart(makeMesh(
        'gen_control_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.11 * S, 0.62 * S, 0.54 * S, 0.042 * S, 0.036 * S, 0.012 * S, { face: '+x' })),
        matSkid
    ));
    consoleBox.position.set(L.bodyW * 0.5 + 0.042 * S, L.deckY + 0.54 * S, 0.36 * S);
    animGroup.add(consoleBox);

    mountSurfaceDecal('gen_telemetry_display', consoleBox, matScreen, [0.36 * S, 0.19 * S], {
        face: '+x', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.032 * S, parent: animGroup
    });

    const screenGlass = makeMesh('gen_console_glass', makeRoundedBox(0.012 * S, 0.21 * S, 0.38 * S, 0.004 * S, 1, 2.2), matGlass, false);
    screenGlass.position.set(L.bodyW * 0.5 + 0.092 * S, L.deckY + 0.68 * S, 0.36 * S);
    animGroup.add(screenGlass);

    const dialBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.042 * S], [L.rGauge * 0.90, 0.048 * S], [0, 0.048 * S]
    ], 18);
    dialBodyGeo.rotateZ(-Math.PI * 0.5);
    const dialHousing = markNamedPart(makeMesh('gen_pressure_dial_housing', dialBodyGeo, matSteel));
    dialHousing.position.set(L.bodyW * 0.5 + 0.068 * S, L.deckY + 0.42 * S, 0.48 * S);
    animGroup.add(dialHousing);
    dialBodyGeo.dispose();

    mountSurfaceDecal('gen_pressure_gauge', dialHousing, matGauge, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const estopCollar = makeMesh('gen_estop_collar', makeRoundedBox(0.036 * S, 0.11 * S, 0.11 * S, 0.012 * S, 1, 2.5), matCanopy);
    estopCollar.position.set(L.bodyW * 0.5 + 0.088 * S, L.deckY + 0.42 * S, 0.24 * S);
    const estopGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.042 * S, 0.028 * S], [0.044 * S, 0.052 * S], [0.032 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    estopGeo.rotateZ(-Math.PI * 0.5);
    const estopBtn = markNamedPart(makeMesh('gen_emergency_stop', estopGeo, matStopRed));
    estopBtn.position.set(L.bodyW * 0.5 + 0.094 * S, L.deckY + 0.42 * S, 0.24 * S);
    animGroup.add(estopCollar, estopBtn);
    estopGeo.dispose();

    const serviceDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.055 * S, 0.68 * S, 0.58 * S, 0.048 * S, 0.024 * S, 0.010 * S, { face: '+x' }));
    const doorLeftRear = markNamedPart(makeMesh('gen_service_door_l', serviceDoorGeo, matCanopy));
    doorLeftRear.position.set(L.bodyW * 0.5 + 0.018 * S, L.deckY + 0.48 * S, -0.36 * S);
    animGroup.add(doorLeftRear);
    serviceDoorGeo.dispose();

    const louverGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.42 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const louver = makeMesh(`gen_louver_l_${i + 1}`, louverGeo, matSkid);
        louver.position.set(L.bodyW * 0.5 + 0.036 * S, L.deckY + 0.30 * S + i * 0.085 * S, -0.36 * S);
        animGroup.add(louver);
    }

    const latchGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.038 * S, 0.008 * S, 1, 2.4);
    const latchL = makeMesh('gen_door_latch_l', latchGeo, matSteel);
    latchL.position.set(L.bodyW * 0.5 + 0.048 * S, L.deckY + 0.50 * S, -0.14 * S);
    animGroup.add(latchL);

    // ---- 5. Right Side (-X): Dual Service Doors, Stencil & Optional Fuel Reserve ----
    const rightDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.055 * S, 0.68 * S, 0.58 * S, 0.048 * S, 0.024 * S, 0.010 * S, { face: '-x' }));
    for (const [idx, zPos] of [-0.36 * S, 0.36 * S].entries()) {
        const rDoor = markNamedPart(makeMesh(`gen_service_door_r_${idx + 1}`, rightDoorGeo, matCanopy));
        rDoor.position.set(-L.bodyW * 0.5 - 0.018 * S, L.deckY + 0.48 * S, zPos);
        animGroup.add(rDoor);
        const rLatch = makeMesh(`gen_door_latch_r_${idx + 1}`, latchGeo, matSteel);
        rLatch.position.set(-L.bodyW * 0.5 - 0.048 * S, L.deckY + 0.50 * S, zPos + 0.21 * S);
        animGroup.add(rLatch);
    }
    rightDoorGeo.dispose();
    latchGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const louverR = makeMesh(`gen_louver_r_${i + 1}`, louverGeo, matSkid);
        louverR.position.set(-L.bodyW * 0.5 - 0.036 * S, L.deckY + 0.30 * S + i * 0.085 * S, 0.36 * S);
        animGroup.add(louverR);
    }
    louverGeo.dispose();

    const stencilPlate = makeMesh('gen_stencil_plate', makeRoundedBox(0.028 * S, 0.24 * S, 0.54 * S, 0.008 * S, 1, 2.4), matSkid);
    stencilPlate.position.set(-L.bodyW * 0.5 - 0.026 * S, L.deckY + 0.72 * S, -0.36 * S);
    animGroup.add(stencilPlate);
    mountSurfaceDecal('gen_hazard_stencil', stencilPlate, matStencil, [0.48 * S, 0.19 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (L.hasFuelReserve) {
        const drumX = -L.bodyW * 0.5 - L.rDrum - 0.06 * S;
        const drumY = L.deckY + L.rDrum + 0.06 * S;
        const drumGeo = makeLatheProfile([
            [0, -0.36 * S], [L.rDrum * 0.92, -0.36 * S], [L.rDrum, -0.32 * S],
            [L.rDrum, 0.32 * S], [L.rDrum * 0.92, 0.36 * S], [0, 0.36 * S]
        ], 18);
        drumGeo.rotateX(Math.PI * 0.5);
        const auxDrum = markNamedPart(makeMesh('gen_aux_fuel_drum', drumGeo, matSkid));
        auxDrum.position.set(drumX, drumY, -0.26 * S);
        animGroup.add(auxDrum);
        drumGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(L.rDrum + 0.012 * S, 0.016 * S, 8, 18);
        for (const [idx, zOff] of [-0.20 * S, 0.20 * S].entries()) {
            const strap = makeMesh(`gen_fuel_strap_${idx + 1}`, strapGeo, matBrass);
            strap.position.set(drumX, drumY, -0.26 * S + zOff);
            animGroup.add(strap);
            const bracket = makeStrutBetween(
                `gen_fuel_bracket_${idx + 1}`,
                [-L.bodyW * 0.46, L.deckY + 0.08 * S, -0.26 * S + zOff],
                [drumX, drumY - L.rDrum * 0.78, -0.26 * S + zOff],
                0.024 * S,
                matSkid,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            if (bracket && !bracket.parent) animGroup.add(bracket);
        }
        strapGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.04 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 12);
        const fuelCap = makeMesh('gen_fuel_cap', capGeo, matBrass);
        fuelCap.position.set(drumX, drumY + L.rDrum - 0.01 * S, -0.42 * S);
        animGroup.add(fuelCap);
        capGeo.dispose();

        const feedPipe = makeMesh(
            'gen_fuel_feed_pipe',
            makeTaperedTube([
                [drumX, drumY + 0.04 * S, 0.08 * S],
                [drumX + 0.04 * S, drumY + 0.04 * S, 0.20 * S],
                [-L.bodyW * 0.46, drumY + 0.04 * S, 0.20 * S]
            ], 0.022 * S, 12, 8),
            matSteel
        );
        animGroup.add(feedPipe);

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [drumX - L.rDrum - 0.045 * S, drumY, -0.26 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const vStemGeo = makeLatheProfile([[0, -0.05 * S], [0.024 * S, -0.05 * S], [0.024 * S, 0.05 * S], [0, 0.05 * S]], 10);
        vStemGeo.rotateZ(Math.PI * 0.5);
        valvePivot.add(makeMesh('gen_valve_stem', vStemGeo, matValveBrass));
        vStemGeo.dispose();
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 8, 16);
        vRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('gen_valve_rim', vRimGeo, matValveBrass));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.016 * S, L.rValve * 1.92, 0.018 * S, 0.005 * S, 1, 2.4);
        const sp1 = makeMesh('gen_valve_spoke_1', vSpokeGeo, matValveBrass);
        const sp2 = makeMesh('gen_valve_spoke_2', vSpokeGeo, matValveBrass);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
    }

    // ---- 6. Rear (-Z): Alternator End-Bell & High-Voltage Output Busbar ----
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell, 0], [L.rBell, 0.14 * S], [L.rBell * 0.84, 0.21 * S], [L.rBell * 0.45, 0.23 * S], [0, 0.23 * S]
    ], 18);
    bellGeo.rotateX(-Math.PI * 0.5);
    const altBell = markNamedPart(makeMesh('gen_alternator_bell', bellGeo, matSkid));
    altBell.position.set(0, L.deckY + 0.56 * S, -L.bodyD * 0.5 + 0.02 * S);
    animGroup.add(altBell);
    bellGeo.dispose();

    const junctionBox = markNamedPart(makeMesh(
        'gen_hv_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.16 * S, 0.02 * S, 2, L.smooth)),
        matSkid
    ));
    junctionBox.position.set(0, L.deckY + 0.18 * S, -L.bodyD * 0.5 - 0.05 * S);
    animGroup.add(junctionBox);

    const lugGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.07 * S], [0.024 * S, 0.095 * S], [0, 0.095 * S]], 10);
    lugGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, xOff] of [-0.15 * S, 0, 0.15 * S].entries()) {
        const lug = makeMesh(`gen_output_lug_${idx + 1}`, lugGeo, idx === 1 ? matBrass : matSteel);
        lug.position.set(xOff, L.deckY + 0.18 * S, -L.bodyD * 0.5 - 0.11 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.078 * S, 0.035 * S], [0.078 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const portRear = makeMesh('gen_pipe_port_rear', flangeGeo, matSteel);
    portRear.rotation.x = -Math.PI * 0.5;
    portRear.position.set(0.32 * S, L.deckY + 0.62 * S, -L.bodyD * 0.5 + 0.01 * S);
    const portSide = makeMesh('gen_pipe_port_side', flangeGeo, matSteel);
    portSide.rotation.z = -Math.PI * 0.5;
    portSide.position.set(L.bodyW * 0.5 - 0.01 * S, L.deckY + 0.18 * S, -0.62 * S);
    animGroup.add(portRear, portSide);
    flangeGeo.dispose();

    // ---- 7. Roof Asymmetric Exhaust Muffler & Tall Stack (`hasExhaustStack`) ----
    if (L.hasExhaustStack) {
        const mufX = 0.25 * S;
        const mufY = L.roofY + L.roofH + L.rMuffler + 0.03 * S;
        const mufGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rMuffler * 0.88, -0.34 * S], [L.rMuffler, -0.29 * S],
            [L.rMuffler, 0.29 * S], [L.rMuffler * 0.88, 0.34 * S], [0, 0.34 * S]
        ], 16);
        mufGeo.rotateX(Math.PI * 0.5);
        const muffler = markNamedPart(makeMesh('gen_exhaust_muffler', mufGeo, matSteel));
        muffler.position.set(mufX, mufY, -0.24 * S);
        animGroup.add(muffler);
        mufGeo.dispose();

        for (const [idx, zOff] of [-0.18 * S, 0.18 * S].entries()) {
            const mBracket = makeStrutBetween(
                `gen_muffler_bracket_${idx + 1}`,
                [mufX, L.roofY + L.roofH * 0.4, -0.24 * S + zOff],
                [mufX, mufY - L.rMuffler * 0.72, -0.24 * S + zOff],
                0.026 * S,
                matSkid,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            if (mBracket && !mBracket.parent) animGroup.add(mBracket);
        }

        const exhaustPipe = markNamedPart(makeMesh(
            'gen_exhaust_stack',
            makeTaperedTube([
                [mufX, mufY, -0.52 * S],
                [mufX, mufY + 0.04 * S, -0.64 * S],
                [mufX, mufY + 0.22 * S, -0.68 * S],
                [mufX, mufY + 0.58 * S, -0.68 * S]
            ], [0.056 * S, 0.054 * S, 0.052 * S, 0.048 * S], 16, 12),
            matSteel
        ));
        animGroup.add(exhaustPipe);

        const shieldGeo = makeLatheProfile([
            [0.068 * S, 0], [0.074 * S, 0], [0.074 * S, 0.28 * S], [0.068 * S, 0.28 * S], [0.068 * S, 0]
        ], 14);
        const heatShield = makeMesh('gen_exhaust_heat_shield', shieldGeo, matSkid);
        heatShield.position.set(mufX, mufY + 0.20 * S, -0.68 * S);
        animGroup.add(heatShield);
        shieldGeo.dispose();

        const rainCap = makeMesh('gen_exhaust_rain_cap', makeRoundedBox(0.125 * S, 0.018 * S, 0.135 * S, 0.006 * S, 1, 2.4), matBrass);
        rainCap.position.set(mufX, mufY + 0.60 * S, -0.68 * S);
        rainCap.rotation.x = -0.32;
        animGroup.add(rainCap);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0.32 * S, L.deckY + 0.62 * S, -L.bodyD * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.10 * S, L.deckY + 0.18 * S, -0.62 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([subTank, canopy, roofCap], { name: 'col_generator_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (L.hasExhaustStack) {
        addAutoCollider(animGroup, { name: 'col_generator_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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
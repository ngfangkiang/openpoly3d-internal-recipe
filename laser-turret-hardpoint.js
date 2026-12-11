// Asset: laser_turret_hardpoint | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Hierarchy: animGroup -> turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot + elevation piston

export const meta = {
    id: 'laser_turret_hardpoint',
    name: 'Laser Turret Hardpoint',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_hardpoint', 'pipe_ports'],
    sceneTags: ['laser', 'turret', 'hardpoint', 'space', 'scifi', 'defense', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_cobalt', 'hazard_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin-Beam Orbital Hardpoint', values: { colorway: 'orbital_white', accentColor: '', barrelCount: 2, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Single-Emitter Pod', values: { colorway: 'vanguard_cobalt', accentColor: '', barrelCount: 1, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Twin-Laser', values: { colorway: 'hazard_gunmetal', accentColor: '', barrelCount: 2, hasArmorShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overcharge Mode', values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelCount: 2, hasArmorShield: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armored Single Rail-Laser', values: { colorway: 'vanguard_cobalt', accentColor: '#FF3B6B', barrelCount: 1, hasArmorShield: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_radar_array', 'plasma_capacitor_coil', 'space_cargo_crane', 'mecha_missile_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, buildTelescopingPiston,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_cobalt', 'hazard_gunmetal'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 2, 2);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', base: '#282D36', glow: '#00E5FF' },
        vanguard_cobalt: { hull: '#2F6FD6', frame: '#2E3540', metal: '#C6D2DE', brass: '#E0B15A', base: '#222730', glow: '#FF9E2C' },
        hazard_gunmetal: { hull: '#4A5260', frame: '#2A2F38', metal: '#D4A24C', brass: '#E8A838', base: '#20242B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.72 * S,
        baseH: 0.14 * S,
        slewTopY: 0.34 * S,
        rSlew: 0.48 * S,
        cheekX: 0.33 * S,
        pitchLocalY: 0.36 * S,
        pitchLocalZ: 0.04 * S,
        recoilLocalY: 0.02 * S,
        recoilLocalZ: 0.34 * S,
        recoilStroke: 0.14 * S,
        barrelLen: 0.84 * S,
        muzzleZ: 0.86 * S,
        rBarrel: (barrelCount === 1 ? 0.088 : 0.068) * S,
        rCore: 0.13 * S,
        rGauge: 0.092 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBase = makeMat('mat_turret_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHull = makeMat('mat_turret_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.78
    });
    const matMetalY = makeMat('mat_turret_metal_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matMetalZ = makeMat('mat_turret_metal_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_turret_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_hull) matByName.mat_turret_hull.color.set(p.hull);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_metal_y) matByName.mat_turret_metal_y.color.set(p.metal);
        if (matByName.mat_turret_metal_z) matByName.mat_turret_metal_z.color.set(p.brass);
        if (matByName.mat_turret_core) {
            matByName.mat_turret_core.color.set(g);
            setDayEmissive(matByName.mat_turret_core, g, 0.38);
            setNightEmissive(matByName.mat_turret_core, g, 1.65);
        }
    });

    const matTopStencil = makeCanvasDecal('mat_turret_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(36 + i * 38, h - 56, 22, 18);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HP-07', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('LASER HARDPOINT', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.1 });

    const matRearHud = makeCanvasDecal('mat_turret_rear_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CAPACITOR 98%', 28, 62, w - 56);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#283648';
            ctx2d.fillRect(28 + b * 40, 86, 30, 56);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('LOCK: ARMED', 28, 184, w - 56);
    }, {
        width: 256, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_turret_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    // ---- 1. Static Hardpoint Deck Base (strictly below L.slewTopY for 360° clearance) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * Math.PI * 0.25;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const basePlinth = markNamedPart(makeMesh(
        'hardpoint_deck_plinth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 })),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const clampGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.22 * S, 0.018 * S, 2, L.smoothness);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const cx = Math.cos(ang) * (L.rBase * 0.80);
        const cz = Math.sin(ang) * (L.rBase * 0.80);
        const clampMesh = makeMesh(`hardpoint_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(cx, L.baseH * 0.62, cz);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
        const boltMesh = makeMesh(`hardpoint_anchor_bolt_${i + 1}`, boltGeo, matMetalY);
        boltMesh.position.set(cx, L.baseH + 0.008 * S, cz);
        animGroup.add(boltMesh);
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.56 * S, 0.06 * S], [0.49 * S, 0.11 * S],
        [0.49 * S, 0.20 * S], [0.43 * S, 0.22 * S], [0, 0.22 * S]
    ], 24);
    const slewCollar = markNamedPart(makeMesh('hardpoint_slew_collar', slewCollarGeo, matFrame));
    slewCollar.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew, L.rSlew * 0.88, 0.48), 0.056 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('hardpoint_slew_gear', slewGearGeo, matMetalY));
    slewGear.position.set(0, L.slewTopY - 0.055 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.036 * S], [0.078 * S, 0.036 * S],
        [0.078 * S, 0.14 * S], [0.095 * S, 0.155 * S], [0, 0.155 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`hardpoint_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.56 * S, L.baseH * 0.92, -0.08 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const rearJunction = makeMesh('hardpoint_rear_junction', makeRoundedBox(0.36 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, L.smoothness), matFrame);
    rearJunction.position.set(0, L.baseH * 0.72, -0.58 * S);
    animGroup.add(rearJunction);
    const statusLed = makeMesh('hardpoint_status_led', makeRoundedBox(0.18 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5), matCore, false);
    statusLed.position.set(0, L.baseH * 0.78, -0.685 * S);
    animGroup.add(statusLed);

    // ---- 2. Rotary Turret Carriage (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewTopY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckPts = [
        [-0.36 * S, 0.40 * S], [0.36 * S, 0.40 * S], [0.46 * S, 0.12 * S],
        [0.44 * S, -0.44 * S], [-0.44 * S, -0.44 * S], [-0.46 * S, 0.12 * S]
    ];
    const deckPlate = markNamedPart(makeMesh(
        'turret_deck_plate',
        bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, 0.11 * S, 0.018 * S, { axis: 'y', bevelSegments: 2 })),
        matHull
    ));
    deckPlate.position.set(0, 0.04 * S, 0);
    turretYaw.add(deckPlate);

    const cheekPts = [
        [-0.34 * S, 0.02 * S], [0.28 * S, 0.02 * S], [0.24 * S, 0.38 * S],
        [0.08 * S, 0.48 * S], [-0.18 * S, 0.48 * S], [-0.36 * S, 0.30 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.015 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 14);
    const cheekMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matHull));
        cheek.position.set(sgn * L.cheekX, 0.04 * S, 0);
        turretYaw.add(cheek);
        cheekMeshes.push(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, capGeo, matMetalY);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.045 * S), L.pitchLocalY, L.pitchLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const rearBustle = markNamedPart(makeMesh(
        'turret_rear_capacitor_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.38 * S, 0.34 * S, 0.032 * S, { segments: 2, smoothness: L.smoothness, taper: 0.92 })),
        matHull
    ));
    rearBustle.position.set(0, 0.25 * S, -0.36 * S);
    turretYaw.add(rearBustle);

    const hudBezel = makeMesh('turret_rear_hud_bezel', makeRecessedPanel(0.32 * S, 0.24 * S, 0.05 * S, 0.028 * S, 0.022 * S, 0.008 * S, { face: '-z' }), matFrame);
    hudBezel.position.set(0, 0.26 * S, -0.535 * S);
    turretYaw.add(hudBezel);
    mountSurfaceDecal('turret_rear_hud_screen', rearBustle, matRearHud, [0.25 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.028 * S, parent: turretYaw
    });
    mountSurfaceDecal('turret_top_stencil', rearBustle, matTopStencil, [0.26 * S, 0.22 * S], {
        face: '+y', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const finGeo = makeRoundedBox(0.034 * S, 0.26 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (const fx of [-0.24, -0.18, 0.18, 0.24]) {
        const fin = makeMesh(`turret_rear_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, finGeo, matFrame);
        fin.position.set(fx * S, 0.24 * S, -0.53 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const cellCollarGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.055 * S], [0.068 * S, 0.068 * S], [0, 0.068 * S]], 12);
    const cellCoreGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.11 * S], [0.044 * S, 0.135 * S], [0, 0.135 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const collar = makeMesh(`turret_cap_collar_${tag}`, cellCollarGeo, matFrame);
        collar.position.set(sgn * 0.20 * S, 0.42 * S, -0.36 * S);
        const cell = makeMesh(`turret_cap_cell_${tag}`, cellCoreGeo, matCore, false);
        cell.position.set(sgn * 0.20 * S, 0.44 * S, -0.36 * S);
        turretYaw.add(collar, cell);
    }
    cellCollarGeo.dispose();
    cellCoreGeo.dispose();

    // Hero Asymmetric Accents: Left Optical Targeter Pod + Right Coolant Conduit & Gauge
    const sensorPylon = makeMesh('turret_sensor_pylon', makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.014 * S, 1, 2.4), matFrame);
    sensorPylon.position.set(L.cheekX + 0.08 * S, 0.38 * S, 0.02 * S);
    const sensorPod = markNamedPart(makeMesh(
        'turret_sensor_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.26 * S, 0.024 * S, 2, L.smoothness)),
        matHull
    ));
    sensorPod.position.set(L.cheekX + 0.16 * S, 0.44 * S, 0.05 * S);
    const sensorBezelGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
    const sensorBezel = makeMesh('turret_sensor_bezel', sensorBezelGeo, matMetalZ);
    sensorBezel.position.set(L.cheekX + 0.16 * S, 0.44 * S, 0.18 * S);
    sensorBezelGeo.dispose();
    const sensorLens = makeMesh('turret_sensor_lens', new THREE.SphereGeometry(0.052 * S, 12, 10), matOptic, false);
    sensorLens.scale.set(1, 1, 0.55);
    sensorLens.position.set(L.cheekX + 0.16 * S, 0.44 * S, 0.175 * S);
    const commsMast = makeMesh(
        'turret_comms_mast',
        makeTaperedTube([[0, 0, 0], [0, 0.24 * S, -0.04 * S], [0, 0.42 * S, -0.09 * S]], [0.014 * S, 0.010 * S, 0.005 * S], 8, 8),
        matMetalY
    );
    commsMast.position.set(L.cheekX + 0.16 * S, 0.51 * S, -0.02 * S);
    turretYaw.add(sensorPylon, sensorPod, sensorBezel, sensorLens, commsMast);

    const coolantConduit = makeMesh(
        'turret_coolant_manifold',
        makeTaperedTube([
            [-0.28 * S, 0.22 * S, -0.26 * S],
            [-0.43 * S, 0.22 * S, -0.18 * S],
            [-0.43 * S, 0.28 * S, -0.02 * S],
            [-0.35 * S, 0.30 * S, 0.04 * S]
        ], [0.026 * S, 0.028 * S, 0.028 * S, 0.024 * S], 12, 8),
        matFrame
    );
    turretYaw.add(coolantConduit);

    const dialPodGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.042 * S], [L.rGauge * 0.98, 0.052 * S], [0, 0.052 * S]], 16);
    const dialPod = makeMesh('turret_pressure_dial_pod', dialPodGeo, matMetalZ);
    dialPod.rotation.z = Math.PI * 0.5;
    dialPod.position.set(-(L.cheekX + 0.042 * S), 0.24 * S, -0.16 * S);
    turretYaw.add(dialPod);
    dialPodGeo.dispose();
    mountSurfaceDecal('turret_pressure_dial_face', dialPod, matDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Spinning Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.24 * S, -0.10 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreDrumGeo = makeLatheProfile([[0, -0.10 * S], [L.rCore * 0.72, -0.10 * S], [L.rCore, -0.05 * S], [L.rCore, 0.05 * S], [L.rCore * 0.72, 0.10 * S], [0, 0.10 * S]], 12);
    coreDrumGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('turret_core_drum', coreDrumGeo, matCore, false));
    coreDrumGeo.dispose();
    const coreRibGeo = makeRoundedBox(0.026 * S, L.rCore * 2.15, 0.16 * S, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 2; r++) {
        const rib = makeMesh(`turret_core_rib_${r + 1}`, coreRibGeo, matMetalZ);
        rib.rotation.z = r * Math.PI * 0.5;
        corePivot.add(rib);
    }
    coreRibGeo.dispose();

    // ---- 3. Elevating Breech & Cradle (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechBlock = markNamedPart(makeMesh(
        'turret_breech_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.28 * S, 0.54 * S, 0.028 * S, 2, L.smoothness)),
        matHull
    ));
    breechBlock.position.set(0, 0.02 * S, 0.06 * S);
    barrelPitch.add(breechBlock);

    const topRail = makeMesh('turret_breech_top_rail', makeRoundedBox(0.24 * S, 0.055 * S, 0.44 * S, 0.012 * S, 1, 2.5), matFrame);
    topRail.position.set(0, 0.175 * S, 0.06 * S);
    barrelPitch.add(topRail);

    const breechRibGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`turret_breech_rib_${i + 1}`, breechRibGeo, matMetalY);
        rib.position.set(0, 0.165 * S, -0.06 * S + i * 0.12 * S);
        barrelPitch.add(rib);
    }
    breechRibGeo.dispose();

    buildTelescopingPiston(
        'turret_elev_piston',
        turretYaw, [0, 0.07 * S, 0.26 * S],
        barrelPitch, [0, -0.10 * S, 0.20 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matMetalY },
        { embed: 0.02 * S }
    );

    if (hasArmorShield) {
        const shieldPts = [
            [-0.31 * S, -0.12 * S], [0.31 * S, -0.12 * S], [0.26 * S, 0.22 * S], [-0.26 * S, 0.22 * S]
        ];
        const mantletShield = markNamedPart(makeMesh(
            'turret_mantlet_shield',
            bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.048 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 })),
            matHull
        ));
        mantletShield.position.set(0, 0.03 * S, 0.34 * S);
        mantletShield.rotation.x = -0.18;
        barrelPitch.add(mantletShield);

        const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.26 * S, 0.38 * S, 0.012 * S, 2, L.smoothness));
        for (const sgn of [-1, 1]) {
            const plate = makeMesh(`turret_cheek_armor_${sgn > 0 ? 'l' : 'r'}`, cheekPlateGeo, matHull);
            plate.position.set(sgn * (L.cheekX + 0.068 * S), 0.21 * S, 0.06 * S);
            turretYaw.add(plate);
        }
        cheekPlateGeo.dispose();
    }

    // ---- 4. Recoiling Laser Emitter Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, L.recoilLocalY, L.recoilLocalZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ',
        axes: ['z'], slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsetsX = barrelCount === 2 ? [-0.125 * S, 0.125 * S] : [0];
    const shroudGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rBarrel * 1.18, -0.14 * S], [L.rBarrel * 1.18, 0.16 * S],
        [L.rBarrel * 0.96, 0.22 * S], [L.rBarrel * 0.88, 0.68 * S], [L.rBarrel * 0.78, 0.72 * S], [0, 0.72 * S]
    ], 14);
    shroudGeo.rotateX(Math.PI * 0.5);

    const coilGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBarrel * 1.24, -0.022 * S], [L.rBarrel * 1.32, 0],
        [L.rBarrel * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 14);
    coilGeo.rotateX(Math.PI * 0.5);

    const muzzleGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.92, 0], [L.rBarrel * 1.22, 0.05 * S],
        [L.rBarrel * 1.18, 0.13 * S], [L.rBarrel * 0.86, 0.14 * S], [0, 0.14 * S]
    ], 8);
    muzzleGeo.rotateX(Math.PI * 0.5);

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.76, 0], [L.rBarrel * 0.68, 0.035 * S], [0, 0.042 * S]
    ], 12);
    lensGeo.rotateX(Math.PI * 0.5);

    const glowStripGeo = makeRoundedBox(L.rBarrel * 0.42, L.rBarrel * 0.34, 0.52 * S, 0.008 * S, 1, 2.5);

    for (const [idx, bx] of barrelOffsetsX.entries()) {
        const tag = barrelCount === 2 ? (idx === 0 ? 'r' : 'l') : 'main';
        const shroud = markNamedPart(makeMesh(`laser_barrel_shroud_${tag}`, shroudGeo, matFrame));
        shroud.position.set(bx, 0, 0);
        recoilPivot.add(shroud);

        const glowStrip = makeMesh(`laser_barrel_core_${tag}`, glowStripGeo, matCore, false);
        glowStrip.position.set(bx, L.rBarrel * 0.88, 0.40 * S);
        recoilPivot.add(glowStrip);

        for (let c = 0; c < 3; c++) {
            const coil = makeMesh(`laser_focus_ring_${tag}_${c + 1}`, coilGeo, matMetalZ);
            coil.position.set(bx, 0, 0.24 * S + c * 0.18 * S);
            recoilPivot.add(coil);
        }

        const muzzle = markNamedPart(makeMesh(`laser_muzzle_crown_${tag}`, muzzleGeo, matMetalY));
        muzzle.position.set(bx, 0, 0.70 * S);
        recoilPivot.add(muzzle);

        const lens = makeMesh(`laser_muzzle_lens_${tag}`, lensGeo, matCore, false);
        lens.position.set(bx, 0, 0.82 * S);
        recoilPivot.add(lens);
    }
    shroudGeo.dispose();
    coilGeo.dispose();
    muzzleGeo.dispose();
    lensGeo.dispose();
    glowStripGeo.dispose();

    if (barrelCount === 2) {
        const bridge = makeMesh('laser_barrel_bridge', makeRoundedBox(0.28 * S, 0.095 * S, 0.11 * S, 0.014 * S, 1, 2.4), matHull);
        bridge.position.set(0, 0, 0.42 * S);
        recoilPivot.add(bridge);
    } else {
        const railGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.62 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`laser_single_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetalZ);
            rail.position.set(sgn * (L.rBarrel * 1.24), 0, 0.36 * S);
            recoilPivot.add(rail);
        }
        railGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.715 * S, L.baseH * 0.92, -0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.715 * S, L.baseH * 0.92, -0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, slewCollar], { name: 'col_hardpoint_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckPlate, rearBustle, ...cheekMeshes], { name: 'col_turret_carriage', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_laser_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}
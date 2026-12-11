// Asset: space_defense_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Kinematics: turret_yaw_pivot (360° Y) -> barrel_pitch_pivot (X) -> recoil_pivot (-Z slide) + telescoping elevation pistons

export const meta = {
    id: 'space_defense_turret',
    name: 'Space Defense Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'recoil_cannon', 'energy_core', 'pipe_ports'],
    sceneTags: ['space', 'turret', 'defense', 'scifi', 'cannon', 'orbital', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'interceptor_cobalt', 'vanguard_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelMode: { type: 'select', group: 'structure', default: 'twin_rail', options: ['twin_rail', 'quad_autocannon'] },
        hasShieldVanes: { type: 'boolean', group: 'structure', default: true },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Twin-Rail Defense',
            values: { colorway: 'orbital_white', accentColor: '', barrelMode: 'twin_rail', hasShieldVanes: true, barrelLength: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Point-Defense',
            values: { colorway: 'vanguard_obsidian', accentColor: '', barrelMode: 'twin_rail', hasShieldVanes: false, barrelLength: 0.85, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Quad-Autocannon Bastion',
            values: { colorway: 'interceptor_cobalt', accentColor: '', barrelMode: 'quad_autocannon', hasShieldVanes: true, barrelLength: 1.2, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Plasma Battery',
            values: { colorway: 'vanguard_obsidian', accentColor: '#00E5FF', barrelMode: 'twin_rail', hasShieldVanes: true, barrelLength: 1.1, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Flak Quad-Turret',
            values: { colorway: 'interceptor_cobalt', accentColor: '#FF9E2C', barrelMode: 'quad_autocannon', hasShieldVanes: false, barrelLength: 0.95, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_sensor_array', 'space_cargo_shuttle', 'colony_reactor_core', 'lunar_rover_explorer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'interceptor_cobalt', 'vanguard_obsidian'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelMode = pick(options.barrelMode, ['twin_rail', 'quad_autocannon'], 'twin_rail');
    const hasShieldVanes = options.hasShieldVanes !== undefined ? Boolean(options.hasShieldVanes) : true;
    const barrelLength = clamp(options.barrelLength, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelMode, hasShieldVanes, barrelLength, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            armor: '#DCE4EC',
            frame: '#3A414A',
            chrome: '#B8C4D0',
            plinth: '#2A3038',
            stripe: '#D4A24C',
            glow: '#00E5FF'
        },
        interceptor_cobalt: {
            armor: '#2F6FD6',
            frame: '#2E343E',
            chrome: '#C8D2DC',
            plinth: '#232830',
            stripe: '#FF9E2C',
            glow: '#00E5FF'
        },
        vanguard_obsidian: {
            armor: '#464E5A',
            frame: '#282D35',
            chrome: '#A8B4C0',
            plinth: '#1D2128',
            stripe: '#C93B4B',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        rPlinth: 0.78 * S,
        plinthH: 0.16 * S,
        rPedestal: 0.54 * S,
        pedestalH: 0.52 * S,
        rSlew: 0.50 * S,
        slewY: 0.72 * S,
        portX: 0.62 * S,
        portY: 0.42 * S,
        trunnionLocalY: 0.40 * S,
        trunnionLocalZ: 0.10 * S,
        cheekX: 0.40 * S,
        breechW: 0.62 * S,
        breechH: 0.34 * S,
        breechD: 0.58 * S,
        barrelLen: 1.05 * S * barrelLength,
        recoilStroke: 0.18 * S,
        rBarrelTwin: 0.068 * S,
        rBarrelQuad: 0.044 * S,
        muzzleZ: (0.28 + 1.05 * barrelLength + 0.14) * S,
        coreLocalY: 0.34 * S,
        coreLocalZ: -0.56 * S,
        rCore: 0.11 * S,
        radarX: 0.38 * S,
        radarY: 0.68 * S,
        radarZ: -0.18 * S,
        pistonX: 0.25 * S,
        pistonBaseY: 0.10 * S,
        pistonBaseZ: 0.34 * S,
        pistonTopY: -0.12 * S,
        pistonTopZ: 0.34 * S,
        rGauge: 0.088 * S,
        rLens: 0.056 * S
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', aoMode: 'cool'
    });
    const matChrome = makeMat('mat_turret_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matPlinth = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matStripe = makeMat('mat_turret_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.54, metalness: 0.08
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_turret_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#3A5878';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.54, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.54);
        ctx2d.lineTo(w * 0.48, h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('DEF-07', w * 0.58, h * 0.40, w * 0.34);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LOCK', w * 0.58, h * 0.64, w * 0.34);
        ctx2d.fillStyle = '#56A846';
        ctx2d.fillRect(w * 0.58, h * 0.72, w * 0.28, 14);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_turret_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(14, 18, w - 28, 22);
        ctx2d.fillStyle = '#1A202A';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('ORBITAL 07', 22, 108, w - 44);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(14, 128, w - 28, 12);
    }, { width: 320, height: 160, transparent: true, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_chrome) matByName.mat_turret_chrome.color.set(p.chrome);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.chrome);
        if (matByName.mat_turret_plinth) matByName.mat_turret_plinth.color.set(p.plinth);
        if (matByName.mat_turret_stripe) matByName.mat_turret_stripe.color.set(p.stripe);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.32);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
        if (matByName.mat_turret_screen) {
            setDayEmissive(matByName.mat_turret_screen, g, 0.30);
            setNightEmissive(matByName.mat_turret_screen, g, 1.35);
        }
        if (matByName.mat_turret_gauge) {
            setDayEmissive(matByName.mat_turret_gauge, g, 0.22);
            setNightEmissive(matByName.mat_turret_gauge, g, 1.15);
        }
    });

    // ---- 1. Static Foundation & Pedestal (animGroup) ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.55],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const basePlinth = markNamedPart(makeMesh('turret_base_plinth', plinthGeo, matPlinth));
    basePlinth.rotation.y = Math.PI / 8;
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rPedestal * 1.12, L.plinthH - 0.015 * S],
        [L.rPedestal * 1.12, L.plinthH + 0.07 * S],
        [L.rPedestal * 1.03, L.plinthH + 0.11 * S],
        [0, L.plinthH + 0.11 * S]
    ], 16);
    const baseCollar = markNamedPart(makeMesh('turret_base_collar', collarGeo, matFrame));
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, L.plinthH + 0.06 * S],
        [L.rPedestal, L.plinthH + 0.06 * S],
        [L.rPedestal * 0.94, L.slewY - 0.06 * S],
        [L.rPedestal * 1.02, L.slewY - 0.02 * S],
        [L.rPedestal * 1.02, L.slewY + 0.015 * S],
        [0, L.slewY + 0.015 * S]
    ], 16);
    const pedestalDrum = markNamedPart(makeMesh('turret_pedestal_drum', pedestalGeo, matArmor));
    animGroup.add(pedestalDrum);
    pedestalGeo.dispose();

    const outriggerPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.10 * S],
        [0.24 * S, 0.34 * S],
        [0, 0.38 * S]
    ];
    const outriggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outriggerPts, 0.14 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    const footPadGeo = makeRoundedBox(0.24 * S, 0.065 * S, 0.24 * S, 0.014 * S, 2, L.smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const legWrap = new THREE.Group();
        legWrap.rotation.y = ang;
        const strut = makeMesh(`turret_outrigger_leg_${i + 1}`, outriggerGeo, matFrame);
        strut.position.set(L.rPedestal * 0.72, 0.02 * S, 0);
        const pad = makeMesh(`turret_foot_pad_${i + 1}`, footPadGeo, matPlinth);
        pad.position.set(L.rPedestal * 0.72 + 0.36 * S, 0.032 * S, 0);
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(L.rPedestal * 0.72 + 0.36 * S, 0.062 * S, 0);
        legWrap.add(strut, pad, bolt);
        animGroup.add(legWrap);
    }
    outriggerGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('turret_slew_gear', slewGearGeo, matSlew));
    slewGear.position.set(0, L.slewY, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const consoleBox = markNamedPart(makeMesh('turret_front_console', makeRoundedBox(0.36 * S, 0.28 * S, 0.16 * S, 0.018 * S, 2, L.smooth), matFrame));
    consoleBox.position.set(0, L.plinthH + 0.28 * S, L.rPedestal * 0.96);
    animGroup.add(consoleBox);
    mountSurfaceDecal('turret_console_decal', consoleBox, matScreen, [0.27 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearHatchGeo = makeRecessedPanel(0.36 * S, 0.30 * S, 0.12 * S, 0.038 * S, 0.036 * S, 0.012 * S, { face: '-z' });
    const rearHatch = markNamedPart(makeMesh('turret_rear_hatch', rearHatchGeo, matFrame));
    rearHatch.position.set(0, L.plinthH + 0.28 * S, -L.rPedestal * 0.96);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.045 * S], [L.rGauge, 0.055 * S], [0, 0.055 * S]], 16);
    gaugeDialGeo.rotateZ(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('turret_gauge_housing', gaugeDialGeo, matChrome);
    gaugeHousing.position.set(L.rPedestal * 0.95, L.plinthH + 0.36 * S, 0.18 * S);
    animGroup.add(gaugeHousing);
    gaugeDialGeo.dispose();
    mountSurfaceDecal('turret_gauge_decal', gaugeHousing, matGauge, [L.rGauge * 1.78, L.rGauge * 1.78], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S], [0.095 * S, 0.036 * S],
        [0.095 * S, 0.15 * S], [0.115 * S, 0.15 * S], [0.115 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`turret_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.16 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. 360° Yaw Turret Head (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY + 0.032 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.04, 0], [L.rSlew * 1.04, 0.07 * S], [L.rSlew * 0.96, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const turntableDeck = markNamedPart(makeMesh('turret_turntable_deck', deckGeo, matFrame));
    turretYaw.add(turntableDeck);
    deckGeo.dispose();

    const hullPts = [
        [-0.46 * S, -0.44 * S],
        [0.46 * S, -0.44 * S],
        [0.54 * S, -0.06 * S],
        [0.44 * S, 0.38 * S],
        [-0.44 * S, 0.38 * S],
        [-0.54 * S, -0.06 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, 0.30 * S, 0.032 * S, { axis: 'y', bevelSegments: 2 }));
    const hullMain = markNamedPart(makeMesh('turret_hull_main', hullGeo, matArmor));
    hullMain.position.set(0, 0.24 * S, 0);
    turretYaw.add(hullMain);
    hullGeo.dispose();

    const cheekPts = [
        [-0.36 * S, 0],
        [0.32 * S, 0],
        [0.36 * S, 0.24 * S],
        [0.24 * S, 0.42 * S],
        [-0.20 * S, 0.44 * S],
        [-0.38 * S, 0.22 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.13 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S], [0.08 * S, 0.056 * S], [0, 0.056 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0.16 * S, 0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.06 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const bustleBox = markNamedPart(makeMesh('turret_bustle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.38 * S, 0.032 * S, 2, L.smooth)), matFrame));
    bustleBox.position.set(0, 0.34 * S, -0.44 * S);
    turretYaw.add(bustleBox);

    const dorsalCap = makeMesh('turret_dorsal_armor_cap', makeRoundedBox(0.68 * S, 0.08 * S, 0.48 * S, 0.02 * S, 2, L.smooth), matArmor);
    dorsalCap.position.set(0, 0.54 * S, -0.24 * S);
    turretYaw.add(dorsalCap);
    mountSurfaceDecal('turret_hull_stencil', dorsalCap, matStencil, [0.46 * S, 0.22 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    const finGeo = makeRoundedBox(0.56 * S, 0.034 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_bustle_heatsink_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, 0.595 * S, -0.14 * S - f * 0.10 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const stripeBand = makeMesh('turret_bustle_stripe', makeRoundedBox(0.78 * S, 0.055 * S, 0.14 * S, 0.01 * S, 1, 2.4), matStripe);
    stripeBand.position.set(0, 0.40 * S, -0.46 * S);
    turretYaw.add(stripeBand);

    // Rear Plasma Core Cage & Spinning Core (core_pivot)
    for (const sgn of [-1, 1]) {
        const ribGeo = makeTaperedTube([
            [sgn * 0.17 * S, 0.16 * S, -0.52 * S],
            [sgn * 0.19 * S, 0.34 * S, -0.70 * S],
            [sgn * 0.17 * S, 0.52 * S, -0.52 * S]
        ], 0.024 * S, 10, 8);
        turretYaw.add(makeMesh(`turret_core_cage_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matChrome));
        ribGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.coreLocalY, L.coreLocalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rCore * 0.62, -0.10 * S], [L.rCore, 0],
        [L.rCore * 0.62, 0.10 * S], [0, 0.14 * S]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('turret_energy_core', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();
    const coreRingGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCore * 1.18, -0.022 * S], [L.rCore * 1.18, 0.022 * S], [0, 0.022 * S]
    ], 12);
    for (const sy of [-1, 1]) {
        const cRing = makeMesh(`turret_core_cap_${sy > 0 ? 'top' : 'bot'}`, coreRingGeo, matSlew);
        cRing.position.set(0, sy * 0.135 * S, 0);
        corePivot.add(cRing);
    }
    coreRingGeo.dispose();

    // Asymmetric Focal Accent 1: Left-Side Rotating Targeting Radar (radar_pivot)
    const radarMast = makeMesh('turret_radar_mast', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.14 * S], [0, 0.14 * S]], 10), matFrame);
    radarMast.position.set(L.radarX, L.radarY - 0.13 * S, L.radarZ);
    turretYaw.add(radarMast);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretYaw, [L.radarX, L.radarY, L.radarZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const radarBar = makeMesh('turret_radar_bar', makeRoundedBox(0.32 * S, 0.065 * S, 0.09 * S, 0.014 * S, 2, L.smooth), matSlew);
    radarPivot.add(radarBar);
    const radarEmitter = makeMesh('turret_radar_emitter', makeRoundedBox(0.24 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
    radarEmitter.position.set(0, 0, 0.042 * S);
    radarPivot.add(radarEmitter);

    // Asymmetric Focal Accent 2: Right-Side Comms Whip Antenna
    const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 8), matFrame);
    antBase.position.set(-0.34 * S, 0.50 * S, -0.46 * S);
    const antMast = makeMesh('turret_antenna_mast', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.007 * S, 0.48 * S], [0, 0.48 * S]], 8), matChrome);
    antMast.position.set(-0.34 * S, 0.56 * S, -0.46 * S);
    const antTip = makeMesh('turret_antenna_beacon', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    antTip.position.set(-0.34 * S, 1.05 * S, -0.46 * S);
    turretYaw.add(antBase, antMast, antTip);

    // ---- 3. Elevating Cradle & Recoiling Barrels (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 12] }
    }));

    const breechBlock = markNamedPart(makeMesh('turret_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.028 * S, 2, L.smooth)), matFrame));
    breechBlock.position.set(0, 0, 0.04 * S);
    barrelPitch.add(breechBlock);

    const shroudMesh = markNamedPart(makeMesh('turret_barrel_shroud', bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 0.88, L.breechH * 0.78, 0.34 * S, 0.022 * S, 2, L.smooth)), matArmor));
    shroudMesh.position.set(0, 0, 0.42 * S);
    barrelPitch.add(shroudMesh);

    const opticPod = markNamedPart(makeMesh('turret_optic_pod', makeRoundedBox(0.20 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, L.smooth), matFrame));
    opticPod.position.set(0, L.breechH * 0.5 + 0.055 * S, 0.14 * S);
    const lensRingGeo = makeLatheProfile([[0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.04 * S], [0, 0.04 * S]], 14);
    lensRingGeo.rotateX(Math.PI * 0.5);
    const lensRing = makeMesh('turret_optic_bezel', lensRingGeo, matChrome);
    lensRing.position.set(0, L.breechH * 0.5 + 0.055 * S, 0.25 * S);
    const lensGlass = makeMesh('turret_optic_lens', new THREE.SphereGeometry(L.rLens, 12, 10), matOptic, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(0, L.breechH * 0.5 + 0.055 * S, 0.285 * S);
    const laserDot = makeMesh('turret_targeting_emitter', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    laserDot.position.set(0.068 * S, L.breechH * 0.5 + 0.055 * S, 0.26 * S);
    barrelPitch.add(opticPod, lensRing, lensGlass, laserDot);
    lensRingGeo.dispose();

    // Telescoping Hydraulic Elevation Pistons (turret_yaw_pivot <-> barrel_pitch_pivot)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * L.pistonX, L.pistonBaseY, L.pistonBaseZ],
            barrelPitch,
            [sgn * L.pistonX, L.pistonTopY, L.pistonTopZ],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.015 * S, maxStrokeRatio: 0.55 }
        );
    }

    // Optional Structural Armored Shield Vanes (structure knob: hasShieldVanes)
    if (hasShieldVanes) {
        const vanePts = [
            [-0.22 * S, -0.20 * S],
            [0.24 * S, -0.14 * S],
            [0.32 * S, 0.10 * S],
            [0.16 * S, 0.22 * S],
            [-0.24 * S, 0.18 * S]
        ];
        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.055 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
        const drumGeo = makeLatheProfile([[0, -0.11 * S], [0.095 * S, -0.11 * S], [0.095 * S, 0.11 * S], [0, 0.11 * S]], 12);
        drumGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const vane = markNamedPart(makeMesh(`turret_shield_vane_${sgn > 0 ? 'l' : 'r'}`, vaneGeo, matArmor));
            vane.position.set(sgn * (L.breechW * 0.5 + 0.06 * S), 0.02 * S, 0.36 * S);
            barrelPitch.add(vane);

            const drum = makeMesh(`turret_capacitor_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matStripe);
            drum.position.set(sgn * (L.cheekX + 0.11 * S), 0.28 * S, -0.22 * S);
            turretYaw.add(drum);
        }
        vaneGeo.dispose();
        drumGeo.dispose();

        const browShield = markNamedPart(makeMesh('turret_brow_shield', makeRoundedBox(L.breechW * 0.96, 0.055 * S, 0.26 * S, 0.014 * S, 2, L.smooth), matArmor));
        browShield.position.set(0, L.breechH * 0.5 + 0.14 * S, 0.36 * S);
        browShield.rotation.x = 0.14;
        barrelPitch.add(browShield);
    }

    // Recoil Slide Group (recoil_pivot)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    if (barrelMode === 'twin_rail') {
        const bLen = L.barrelLen;
        const rB = L.rBarrelTwin;
        const twinGeo = makeLatheProfile([
            [0, 0], [rB * 1.18, 0], [rB * 1.18, bLen * 0.26], [rB, bLen * 0.30],
            [rB * 0.92, bLen * 0.90], [rB * 1.12, bLen * 0.92], [rB * 1.12, bLen], [0, bLen]
        ], 14);
        twinGeo.rotateX(Math.PI * 0.5);
        const railGeo = makeRoundedBox(0.036 * S, 0.028 * S, bLen * 0.72, 0.007 * S, 1, 2.4);
        const glowStripGeo = makeRoundedBox(0.016 * S, 0.016 * S, bLen * 0.58, 0.004 * S, 1, 2.4);
        const brakeGeo = makeRoundedBox(rB * 2.55, rB * 2.15, 0.16 * S, 0.016 * S, 2, L.smooth);

        for (const sgn of [-1, 1]) {
            const bx = sgn * 0.155 * S;
            const barrel = markNamedPart(makeMesh(`turret_rail_barrel_${sgn > 0 ? 'l' : 'r'}`, twinGeo, matChrome));
            barrel.position.set(bx, 0, 0.28 * S);
            const railTop = makeMesh(`turret_rail_upper_${sgn > 0 ? 'l' : 'r'}`, railGeo, matArmor);
            railTop.position.set(bx, rB * 1.08, 0.28 * S + bLen * 0.48);
            const railBot = makeMesh(`turret_rail_lower_${sgn > 0 ? 'l' : 'r'}`, railGeo, matArmor);
            railBot.position.set(bx, -rB * 1.08, 0.28 * S + bLen * 0.48);
            const glowStrip = makeMesh(`turret_rail_glow_${sgn > 0 ? 'l' : 'r'}`, glowStripGeo, matGlow, false);
            glowStrip.position.set(bx + sgn * rB * 0.92, 0, 0.28 * S + bLen * 0.50);
            const brake = makeMesh(`turret_muzzle_brake_${sgn > 0 ? 'l' : 'r'}`, brakeGeo, matFrame);
            brake.position.set(bx, 0, 0.28 * S + bLen + 0.05 * S);
            recoilPivot.add(barrel, railTop, railBot, glowStrip, brake);
        }
        twinGeo.dispose();
        railGeo.dispose();
        glowStripGeo.dispose();
        brakeGeo.dispose();
    } else {
        const bLen = L.barrelLen;
        const rB = L.rBarrelQuad;
        const quadGeo = makeLatheProfile([
            [0, 0], [rB * 1.25, 0], [rB * 1.25, bLen * 0.24], [rB, bLen * 0.28],
            [rB * 0.92, bLen * 0.88], [rB * 1.22, bLen * 0.92], [rB * 1.22, bLen + 0.08 * S], [0, bLen + 0.08 * S]
        ], 12);
        quadGeo.rotateX(Math.PI * 0.5);
        const offsets = [[-0.145 * S, 0.072 * S], [0.145 * S, 0.072 * S], [-0.145 * S, -0.072 * S], [0.145 * S, -0.072 * S]];
        for (let q = 0; q < offsets.length; q++) {
            const [qx, qy] = offsets[q];
            const qb = markNamedPart(makeMesh(`turret_quad_barrel_${q + 1}`, quadGeo, matChrome));
            qb.position.set(qx, qy, 0.28 * S);
            recoilPivot.add(qb);
        }
        quadGeo.dispose();

        const clampGeo = makeRoundedBox(0.42 * S, 0.24 * S, 0.065 * S, 0.014 * S, 2, L.smooth);
        const clamp1 = makeMesh('turret_quad_clamp_mid', clampGeo, matFrame);
        clamp1.position.set(0, 0, 0.28 * S + bLen * 0.45);
        const clamp2 = makeMesh('turret_quad_clamp_fore', clampGeo, matStripe);
        clamp2.position.set(0, 0, 0.28 * S + bLen * 0.78);
        recoilPivot.add(clamp1, clamp2);
        clampGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('status_vfx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, pedestalDrum], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_turret_barrels', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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
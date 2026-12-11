// Asset: mech_core_torso | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Modular combat mech core torso with 360-deg waist slew ring, openable cockpit hatch,
// telescoping canopy actuator, spinning reactor turbine, and shoulder hardpoints.

export const meta = {
    id: 'mech_core_torso',
    name: 'Mech Core Torso',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'openable_cockpit', 'energy_core'],
    sceneTags: ['mech', 'torso', 'core', 'cockpit', 'scifi', 'mecha', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'crimson_ace', 'tactical_olive', 'arctic_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Core',
            values: { colorway: 'vanguard_cobalt', accentColor: '', armorBulk: 1.0, hasShoulderPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Chassis',
            values: { colorway: 'tactical_olive', accentColor: '', armorBulk: 0.85, hasShoulderPods: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Dreadnought',
            values: { colorway: 'crimson_ace', accentColor: '', armorBulk: 1.2, hasShoulderPods: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bay Open',
            values: { colorway: 'arctic_titan', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderPods: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Striker Core',
            values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', armorBulk: 1.15, hasShoulderPods: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_arm_cannon', 'mech_biped_legs', 'mech_sensor_head', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'crimson_ace', 'tactical_olive', 'arctic_titan'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderPods = options.hasShoulderPods !== undefined ? Boolean(options.hasShoulderPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_cobalt: { armor: '#2F6FD6', trim: '#283244', frame: '#3A414A', chrome: '#C4D0DC', glow: '#00E5FF', code: 'VG-07' },
        crimson_ace: { armor: '#C93B4B', trim: '#2B242B', frame: '#333942', chrome: '#D4D9E0', glow: '#FF9E2C', code: 'CA-01' },
        tactical_olive: { armor: '#556B45', trim: '#2E342D', frame: '#363C44', chrome: '#B8C4D0', glow: '#FF9E2C', code: 'TO-14' },
        arctic_titan: { armor: '#DCE4EC', trim: '#3D4856', frame: '#343B44', chrome: '#CFD8E2', glow: '#00E5FF', code: 'AT-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorBulk,
        plinthW: 1.18 * S,
        plinthH: 0.24 * S,
        plinthD: 1.06 * S,
        slewY: 0.44 * S,
        rSlew: 0.44 * S,
        torsoW: 1.32 * S * armorBulk,
        torsoH: 1.18 * S,
        torsoD: 0.96 * S * (0.92 + 0.08 * armorBulk),
        chestCenterY: 0.72 * S,
        coreY: 1.08 * S,
        coreZ: 0.46 * S * (0.92 + 0.08 * armorBulk),
        rCore: 0.14 * S,
        hatchHingeY: 0.96 * S,
        hatchHingeZ: 0.48 * S * (0.92 + 0.08 * armorBulk),
        shoulderY: 1.06 * S,
        shoulderX: 0.76 * S * armorBulk,
        rDrum: 0.22 * S,
        neckY: 1.36 * S,
        rNeck: 0.24 * S,
        backZ: -0.52 * S * (0.92 + 0.08 * armorBulk),
        barrelLen: 0.52 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_core_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.24, hdrMetalness: 0.44,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_core_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_core_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_core_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_core_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInterior = makeMat('mat_core_interior', 'cloth_accent', {
        color: '#3D3530', roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_core_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChestBadge = makeCanvasDecal('mat_chest_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(36, 36, w - 72, h - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(56, 56, w - 112, 54);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT ' + pal.code, w * 0.5, 84, w - 140);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px sans-serif';
        ctx.fillText('07', w * 0.5, h * 0.54, w - 120);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(64 + i * 68, h - 56);
            ctx.lineTo(98 + i * 68, h - 56);
            ctx.lineTo(80 + i * 68, h - 98);
            ctx.lineTo(46 + i * 68, h - 98);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 512, roughness: 0.38, metalness: 0.12 });

    const matHudScreen = makeCanvasDecal('mat_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, 62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.32 - 76, h * 0.52);
        ctx.lineTo(w * 0.32 + 76, h * 0.52);
        ctx.moveTo(w * 0.32, h * 0.52 - 76);
        ctx.lineTo(w * 0.32, h * 0.52 + 76);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CORE: 98.4%', w * 0.54, h * 0.34, w * 0.4);
        ctx.fillText('SYNC: LOCKED', w * 0.54, h * 0.54, w * 0.4);
        ctx.fillText('TEMP: NOMINAL', w * 0.54, h * 0.74, w * 0.4);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matBackPlate = makeCanvasDecal('mat_back_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 36);
        ctx.fillRect(24, h - 60, w - 48, 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REACTOR CORE', w * 0.5, h * 0.44, w - 80);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAUTION // HIGH THRUST', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_core_armor) matByName.mat_core_armor.color.set(p.armor);
        if (matByName.mat_core_trim) matByName.mat_core_trim.color.set(p.trim);
        if (matByName.mat_core_frame) matByName.mat_core_frame.color.set(p.frame);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(g);
            setDayEmissive(matByName.mat_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_core_glow, g, 1.55);
        }
        if (matByName.mat_cockpit_hud) {
            setDayEmissive(matByName.mat_cockpit_hud, g, 0.42);
            setNightEmissive(matByName.mat_cockpit_hud, g, 1.15);
        }
    });

    // ---- 1. Waist Docking Plinth & Slew-Ring Assembly (chassis_pivot) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    }));

    const plinth = markNamedPart(makeMesh(
        'waist_dock_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, L.smooth, 0.88)),
        matFrame
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    chassisPivot.add(plinth);

    const plinthCap = makeMesh(
        'waist_dock_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, 0.08 * S, L.plinthD * 0.84, 0.025 * S, 2, L.smooth)),
        matTrim
    );
    plinthCap.position.set(0, L.plinthH + 0.03 * S, 0);
    chassisPivot.add(plinthCap);

    const clampCoords = [
        [0.54 * S, 0.46 * S, 0.42],
        [-0.54 * S, 0.46 * S, -0.42],
        [0.54 * S, -0.46 * S, 2.72],
        [-0.54 * S, -0.46 * S, -2.72]
    ];
    for (let i = 0; i < clampCoords.length; i++) {
        const [cx, cz, ry] = clampCoords[i];
        const foot = makeMesh(
            `dock_clamp_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.30 * S, 0.03 * S, 2, L.smooth, 0.82)),
            matArmor
        );
        foot.position.set(cx, 0.07 * S, cz);
        foot.rotation.y = ry;
        chassisPivot.add(foot);
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        const dockPort = makeMesh(
            `dock_port_${idx === 0 ? 'r' : 'l'}`,
            makeRecessedPanel(0.08 * S, 0.12 * S, 0.34 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBrass
        );
        dockPort.position.set(sgn * (L.plinthW * 0.48), L.plinthH * 0.52, 0);
        chassisPivot.add(dockPort);

        makeStrutBetween(
            `waist_damper_${idx === 0 ? 'r' : 'l'}`,
            [sgn * 0.38 * S, L.plinthH * 0.85, 0.24 * S],
            [sgn * 0.26 * S, L.slewY - 0.02 * S, 0.16 * S],
            [0.038 * S, 0.028 * S],
            matChrome,
            { parent: chassisPivot }
        );
    }

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.08 * S],
        [L.rSlew * 0.94, 0.12 * S], [L.rSlew * 0.94, 0.19 * S],
        [L.rSlew * 0.82, 0.22 * S], [0, 0.22 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('waist_slew_ring', slewGeo, matFrame));
    slewRing.position.set(0, L.plinthH + 0.02 * S, 0);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    const gearPts = makeCogPoints(16, L.rSlew * 1.02, L.rSlew * 0.88, 0.46);
    const gearGeo = makeBeveledExtrude(gearPts, 0.055 * S, 0.008 * S, { axis: 'y' });
    const gearRing = makeMesh('waist_gear_ring', gearGeo, matBrass);
    gearRing.position.set(0, L.slewY - 0.06 * S, 0);
    chassisPivot.add(gearRing);
    gearGeo.dispose();

    // ---- 2. Articulated Upper Torso (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const abCol = makeMesh(
        'abdomen_core_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S * armorBulk, 0.42 * S, 0.64 * S, 0.04 * S, 2, L.smooth, 1.12)),
        matFrame
    );
    abCol.position.set(0, 0.20 * S, -0.02 * S);
    turretYaw.add(abCol);

    const innerFrame = markNamedPart(makeMesh(
        'torso_inner_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.84, L.torsoH * 0.78, L.torsoD * 0.78, 0.05 * S, 2, L.smooth, 1.14)),
        matFrame
    ));
    innerFrame.position.set(0, L.chestCenterY + 0.06 * S, -0.06 * S);
    turretYaw.add(innerFrame);

    const absLower = makeMesh(
        'abs_plate_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * armorBulk, 0.16 * S, 0.22 * S, 0.028 * S, 2, L.smooth, 1.08)),
        matTrim
    );
    absLower.position.set(0, 0.14 * S, 0.28 * S);
    const absUpper = makeMesh(
        'abs_plate_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S * armorBulk, 0.17 * S, 0.24 * S, 0.03 * S, 2, L.smooth, 1.08)),
        matArmor
    );
    absUpper.position.set(0, 0.30 * S, 0.31 * S);
    turretYaw.add(absLower, absUpper);

    // ---- 3. Recessed Cockpit Bay & Interior (Zero Blind-Sealed Door) ----
    const bayW = 0.56 * S * armorBulk;
    const bayH = 0.54 * S;
    const bayD = 0.38 * S;
    const bayZ = L.torsoD * 0.36;
    const cockpitBay = markNamedPart(makeMesh(
        'cockpit_bay',
        makeRecessedPanel(bayW, bayH, bayD, 0.045 * S, 0.28 * S, 0.015 * S, { upAxis: '+z' }),
        matTrim
    ));
    cockpitBay.position.set(0, 0.68 * S, bayZ);
    turretYaw.add(cockpitBay);

    const seatBase = makeMesh('pilot_seat_base', makeRoundedBox(0.28 * S, 0.08 * S, 0.22 * S, 0.02 * S, 2, 2.3), matInterior);
    seatBase.position.set(0, 0.50 * S, bayZ - 0.03 * S);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.26 * S, 0.28 * S, 0.07 * S, 0.02 * S, 2, 2.3), matInterior);
    seatBack.position.set(0, 0.66 * S, bayZ - 0.11 * S);
    seatBack.rotation.x = -0.14;
    const seatHead = makeMesh('pilot_headrest', makeRoundedBox(0.18 * S, 0.10 * S, 0.07 * S, 0.02 * S, 2, 2.3), matBrass);
    seatHead.position.set(0, 0.82 * S, bayZ - 0.12 * S);
    turretYaw.add(seatBase, seatBack, seatHead);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const stick = makeMesh(`pilot_stick_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.032 * S, 0.12 * S, 0.032 * S, 0.01 * S, 1, 2.4), matChrome);
        stick.position.set(sgn * 0.14 * S, 0.56 * S, bayZ + 0.05 * S);
        stick.rotation.x = 0.22;
        turretYaw.add(stick);
    }

    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.36 * S, 0.16 * S, 0.08 * S, 0.015 * S, 2, 2.4), matFrame);
    hudConsole.position.set(0, 0.66 * S, bayZ + 0.11 * S);
    hudConsole.rotation.x = -0.28;
    turretYaw.add(hudConsole);
    mountSurfaceDecal('hud_screen_decal', hudConsole, matHudScreen, [0.30 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 4. Primary V-Tapered Outer Armor & Collar ----
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const chestPlate = makeMesh(
            `chest_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * armorBulk, 0.64 * S, 0.54 * S, 0.048 * S, 2, L.smooth, 1.16)),
            matArmor
        );
        chestPlate.position.set(sgn * (0.44 * S * armorBulk), 0.78 * S, 0.14 * S);
        chestPlate.rotation.y = -sgn * 0.16;
        turretYaw.add(chestPlate);

        const chestVent = makeMesh(
            `chest_vent_${tag}`,
            makeRecessedPanel(0.22 * S * armorBulk, 0.16 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S, { upAxis: '+z' }),
            matBrass
        );
        chestVent.position.set(sgn * (0.46 * S * armorBulk), 0.66 * S, 0.40 * S);
        chestVent.rotation.y = -sgn * 0.16;
        turretYaw.add(chestVent);

        const sideIntake = makeMesh(
            `side_intake_${tag}`,
            makeRecessedPanel(0.14 * S, 0.34 * S, 0.46 * S, 0.03 * S, 0.06 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideIntake.position.set(sgn * (L.torsoW * 0.47), 0.62 * S, -0.04 * S);
        turretYaw.add(sideIntake);

        const collarSide = makeMesh(
            `collar_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.46 * S, 0.03 * S, 2, L.smooth, 0.85)),
            matArmor
        );
        collarSide.position.set(sgn * 0.34 * S, 1.24 * S, -0.02 * S);
        collarSide.rotation.z = -sgn * 0.18;
        turretYaw.add(collarSide);

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum * 0.92, 0], [L.rDrum, 0.06 * S],
            [L.rDrum, 0.24 * S], [L.rDrum * 0.86, 0.30 * S], [0, 0.30 * S]
        ], 16);
        const drum = markNamedPart(makeMesh(`shoulder_drum_${tag}`, drumGeo, matFrame));
        drum.position.set(sgn * (L.shoulderX - 0.14 * S), L.shoulderY, -0.02 * S);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYaw.add(drum);
        drumGeo.dispose();

        const trimRingGeo = makeLatheProfile([
            [0, 0], [L.rDrum * 1.08, 0], [L.rDrum * 1.08, 0.06 * S], [0, 0.06 * S]
        ], 16);
        const trimRing = makeMesh(`shoulder_trim_${tag}`, trimRingGeo, matBrass);
        trimRing.position.set(sgn * (L.shoulderX - 0.04 * S), L.shoulderY, -0.02 * S);
        trimRing.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYaw.add(trimRing);
        trimRingGeo.dispose();
    }

    const collarFront = makeMesh(
        'collar_guard_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, L.smooth)),
        matTrim
    );
    collarFront.position.set(0, 1.24 * S, 0.28 * S);
    turretYaw.add(collarFront);

    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.12, 0], [L.rNeck * 1.06, 0.09 * S],
        [L.rNeck * 0.88, 0.13 * S], [0, 0.13 * S]
    ], 18);
    const neckRing = markNamedPart(makeMesh('neck_collar_ring', neckGeo, matFrame));
    neckRing.position.set(0, L.neckY - 0.08 * S, -0.02 * S);
    turretYaw.add(neckRing);
    neckGeo.dispose();

    // ---- 5. Central Fusion Reactor Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.32, 0], [L.rCore * 1.26, 0.06 * S],
        [L.rCore * 1.08, 0.085 * S], [0, 0.085 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('core_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, 0, -0.04 * S);
    corePivot.add(coreBezel);
    bezelGeo.dispose();

    const coreOrbGeo = new THREE.SphereGeometry(L.rCore * 0.82, 16, 12);
    const coreOrb = markNamedPart(makeMesh('core_plasma_orb', coreOrbGeo, matGlow, false));
    coreOrb.position.set(0, 0, 0.02 * S);
    corePivot.add(coreOrb);

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.96, 0.018 * S, 8, 20);
    const coreRing = makeMesh('core_containment_ring', coreRingGeo, matChrome);
    coreRing.position.set(0, 0, 0.04 * S);
    corePivot.add(coreRing);

    const coreGlassGeo = new THREE.SphereGeometry(L.rCore * 1.06, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
    coreGlassGeo.rotateX(Math.PI * 0.5);
    const coreGlass = makeMesh('core_glass_dome', coreGlassGeo, matGlass, false);
    coreGlass.position.set(0, 0, 0.01 * S);
    corePivot.add(coreGlass);

    // ---- 6. Openable Armored Cockpit Hatch & Telescoping Piston ----
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', turretYaw, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const hatchShell = markNamedPart(makeMesh(
        'cockpit_hatch_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * armorBulk, 0.52 * S, 0.14 * S, 0.036 * S, 2, L.smooth, 0.92)),
        matArmor
    ));
    hatchShell.position.set(0, -0.26 * S, 0.04 * S);
    hatchOffset.add(hatchShell);

    const hatchVisor = makeMesh(
        'cockpit_visor_slit',
        makeRecessedPanel(0.38 * S * armorBulk, 0.09 * S, 0.06 * S, 0.016 * S, 0.03 * S, 0.008 * S, { upAxis: '+z' }),
        matGlow,
        false
    );
    hatchVisor.position.set(0, -0.10 * S, 0.11 * S);
    hatchOffset.add(hatchVisor);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const handle = makeMesh(`hatch_handle_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.032 * S, 0.14 * S, 0.045 * S, 0.01 * S, 1, 2.4), matBrass);
        handle.position.set(sgn * 0.22 * S * armorBulk, -0.34 * S, 0.11 * S);
        hatchOffset.add(handle);
    }

    mountSurfaceDecal('chest_unit_decal', hatchShell, matChestBadge, [0.30 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
    });

    buildTelescopingPiston(
        'cockpit_piston_l',
        turretYaw, [0.22 * S * armorBulk, 0.52 * S, bayZ + 0.08 * S],
        hatchOffset, [0.20 * S * armorBulk, -0.36 * S, -0.02 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 1.85 }
    );

    // ---- 7. Articulated Shoulder Pauldrons (pauldron_l/r_pivot) ----
    const pauldronPivots = {};
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            turretYaw,
            [sgn * (L.shoulderX - 0.02 * S), L.shoulderY + 0.18 * S, -0.02 * S],
            { role: `pauldron_${tag}`, order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-10, 42] : [-42, 10] } }
        ));
        pauldronPivots[tag] = pPivot;

        const pFrame = makeMesh(
            `pauldron_frame_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.56 * S, 0.03 * S, 2, L.smooth)),
            matFrame
        );
        pFrame.position.set(sgn * 0.16 * S, -0.04 * S, 0);
        pFrame.rotation.z = -sgn * 0.24;

        const pArmor = makeMesh(
            `pauldron_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.64 * S, 0.04 * S, 2, L.smooth, 0.88)),
            matArmor
        );
        pArmor.position.set(sgn * 0.20 * S, 0.06 * S, 0);
        pArmor.rotation.z = -sgn * 0.30;

        const pClasp = makeMesh(
            `pauldron_clasp_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.06 * S, 0.24 * S, 0.015 * S, 2, L.smooth)),
            matBrass
        );
        pClasp.position.set(sgn * 0.18 * S, 0.15 * S, 0.16 * S);
        pClasp.rotation.z = -sgn * 0.30;

        const pVent = makeMesh(
            `pauldron_vent_${tag}`,
            makeRecessedPanel(0.08 * S, 0.12 * S, 0.28 * S, 0.018 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        pVent.position.set(sgn * 0.35 * S, -0.02 * S, 0);

        pPivot.add(pFrame, pArmor, pClasp, pVent);
    }

    // ---- 8. Hero Asymmetry: Left Comms Mast + Right Target Pod & Shoulder Autocannon ----
    const commsBase = makeMesh('comms_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, L.smooth)), matFrame);
    commsBase.position.set(0.46 * S * armorBulk, 1.30 * S, -0.28 * S);
    const commsMast = makeMesh('comms_mast_l', makeRoundedBox(0.034 * S, 0.56 * S, 0.034 * S, 0.008 * S, 1, 2.5), matChrome);
    commsMast.position.set(0.46 * S * armorBulk, 1.62 * S, -0.28 * S);
    const dishGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.03 * S], [0.15 * S, 0.05 * S], [0.02 * S, 0.04 * S], [0, 0.02 * S]], 16);
    dishGeo.rotateX(Math.PI * 0.35);
    const commsDish = makeMesh('comms_dish_l', dishGeo, matBrass);
    commsDish.position.set(0.48 * S * armorBulk, 1.68 * S, -0.24 * S);
    turretYaw.add(commsBase, commsMast, commsDish);
    dishGeo.dispose();

    const sensorPod = makeMesh('target_sensor_pod_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.26 * S, 0.025 * S, 2, L.smooth)), matTrim);
    sensorPod.position.set(-0.46 * S * armorBulk, 1.24 * S, 0.24 * S);
    const sensorBezel = makeMesh('target_sensor_bezel', makeRoundedBox(0.14 * S, 0.12 * S, 0.04 * S, 0.015 * S, 1, 2.4), matBrass);
    sensorBezel.position.set(-0.46 * S * armorBulk, 1.24 * S, 0.37 * S);
    const sensorLens = makeMesh('target_sensor_lens', makeRoundedBox(0.09 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlow, false);
    sensorLens.position.set(-0.46 * S * armorBulk, 1.24 * S, 0.385 * S);
    turretYaw.add(sensorPod, sensorBezel, sensorLens);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [-0.56 * S * armorBulk, 1.32 * S, 0.14 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    const gunReceiver = makeMesh('vulcan_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.34 * S, 0.025 * S, 2, L.smooth)), matFrame);
    gunReceiver.position.set(0, 0, 0.04 * S);
    recoilPivot.add(gunReceiver);

    const barrelGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, L.barrelLen], [0.03 * S, L.barrelLen + 0.05 * S], [0, L.barrelLen + 0.05 * S]], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const [idx, bx] of [-0.038 * S, 0.038 * S].entries()) {
        const bMesh = makeMesh(`vulcan_barrel_${idx}`, barrelGeo, matChrome);
        bMesh.position.set(bx, 0, 0.18 * S);
        recoilPivot.add(bMesh);
    }
    barrelGeo.dispose();

    const muzzleClamp = makeMesh('vulcan_muzzle_clamp', makeRoundedBox(0.13 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.4), matBrass);
    muzzleClamp.position.set(0, 0, 0.18 * S + L.barrelLen * 0.72);
    recoilPivot.add(muzzleClamp);

    // ---- 9. Optional Dorsal Shoulder Missile Pods (hasShoulderPods) ----
    if (hasShoulderPods) {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'r' : 'l';
            const pylon = makeMesh(`pod_pylon_${tag}`, makeRoundedBox(0.12 * S, 0.24 * S, 0.18 * S, 0.02 * S, 2, L.smooth), matFrame);
            pylon.position.set(sgn * (0.42 * S * armorBulk), 1.36 * S, -0.14 * S);
            pylon.rotation.z = -sgn * 0.22;

            const pod = markNamedPart(makeMesh(
                `missile_pod_${tag}`,
                makeRecessedPanel(0.28 * S, 0.26 * S, 0.38 * S, 0.032 * S, 0.08 * S, 0.014 * S, { upAxis: '+z' }),
                matArmor
            ));
            pod.position.set(sgn * (0.48 * S * armorBulk), 1.54 * S, -0.10 * S);
            turretYaw.add(pylon, pod);

            for (let m = 0; m < 2; m++) {
                const tipGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
                const tip = makeMesh(`missile_tip_${tag}_${m}`, tipGeo, matBrass);
                tip.position.set(sgn * (0.48 * S * armorBulk) + (m === 0 ? -0.055 * S : 0.055 * S), 1.54 * S, 0.04 * S);
                turretYaw.add(tip);
            }
        }
    }

    // ---- 10. Dorsal Reactor Backpack, Spinning Turbine & Twin Thrusters (Back-3/4 Polish) ----
    const backpack = markNamedPart(makeMesh(
        'backpack_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S * armorBulk, 0.82 * S, 0.44 * S, 0.05 * S, 2, L.smooth, 0.92)),
        matTrim
    ));
    backpack.position.set(0, 0.84 * S, L.backZ);
    turretYaw.add(backpack);

    mountSurfaceDecal('back_warning_decal', backpack, matBackPlate, [0.54 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.20 * S], conformToSurface: 'auto'
    });

    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(
            `heatsink_fin_${f}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.26 * S, 0.34 * S, 0.012 * S, 1, 2.5)),
            matArmor
        );
        fin.position.set((-0.24 + f * 0.16) * S * armorBulk, 1.32 * S, L.backZ + 0.02 * S);
        turretYaw.add(fin);
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.34 * S * armorBulk, 1.12 * S, L.backZ + 0.12 * S],
            [sgn * 0.44 * S * armorBulk, 0.92 * S, L.backZ - 0.14 * S],
            [sgn * 0.36 * S * armorBulk, 0.62 * S, L.backZ - 0.10 * S],
            [sgn * 0.26 * S * armorBulk, 0.44 * S, L.backZ + 0.08 * S]
        ], 0.034 * S, 12, 8);
        turretYaw.add(makeMesh(`coolant_pipe_${idx === 0 ? 'r' : 'l'}`, pipeGeo, matBrass));
        pipeGeo.dispose();
    }

    const shroudGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.20 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    shroudGeo.rotateX(-Math.PI * 0.5);
    const exhaustShroud = makeMesh('reactor_exhaust_shroud', shroudGeo, matFrame);
    exhaustShroud.position.set(0, 0.72 * S, L.backZ - 0.18 * S);
    turretYaw.add(exhaustShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.72 * S, L.backZ - 0.28 * S], {
        role: 'reactor_turbine', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));
    const hubGeo = new THREE.SphereGeometry(0.065 * S, 12, 10);
    rotorPivot.add(makeMesh('turbine_hub', hubGeo, matGlow, false));
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`turbine_blade_${b}`, makeRoundedBox(0.045 * S, 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.4), matChrome);
        blade.position.set(Math.cos(ang) * 0.10 * S, Math.sin(ang) * 0.10 * S, 0);
        blade.rotation.z = ang + Math.PI * 0.5;
        blade.rotation.y = 0.35;
        rotorPivot.add(blade);
    }

    const thrusterPivots = {};
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`,
            turretYaw,
            [sgn * 0.28 * S * armorBulk, 0.44 * S, L.backZ - 0.10 * S],
            { role: `thruster_${tag}`, order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } }
        ));
        thrusterPivots[tag] = tPivot;

        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [-0.36, 0, 0] });
        const bellGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.14 * S, -0.14 * S], [0.17 * S, -0.26 * S], [0.13 * S, -0.26 * S], [0, -0.18 * S]
        ], 14);
        const bell = makeMesh(`thruster_bell_${tag}`, bellGeo, matFrame);
        tOffset.add(bell);
        bellGeo.dispose();

        const coneGeo = new THREE.ConeGeometry(0.11 * S, 0.14 * S, 12);
        const cone = makeMesh(`thruster_core_${tag}`, coneGeo, matGlow, false);
        cone.position.set(0, -0.17 * S, 0);
        tOffset.add(cone);
    }

    // ---- 11. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.18 * S + L.barrelLen + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('head_top', turretYaw, [0, L.neckY + 0.05 * S, -0.02 * S], [0, 0, 0], { accepts: ['helmet'] });
    addSocket('back_mount', turretYaw, [0, 0.88 * S, L.backZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['backpack', 'wings'] });
    addSocket('shoulder_mount_r', turretYaw, [-L.shoulderX - 0.18 * S, L.shoulderY, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, -0.24 * S, -0.10 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, -0.24 * S, -0.10 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinth, { name: 'col_waist_plinth', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([innerFrame, cockpitBay, backpack], { name: 'col_torso_core', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(pauldronPivots.l, { name: 'col_pauldron_l', type: 'box', parentNode: pauldronPivots.l, layer: 'vehicle' });
    addAutoCollider(pauldronPivots.r, { name: 'col_pauldron_r', type: 'box', parentNode: pauldronPivots.r, layer: 'vehicle' });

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
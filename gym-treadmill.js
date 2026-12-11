// Asset: gym_treadmill | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (folding deck + hydraulic soft-drop pistons + safety lever)
// Features: 512px telemetry display, directional running belt decal, rear motor service panel, optional media rack & gym gear

export const meta = {
    id: 'gym_treadmill',
    name: 'Commercial Gym Treadmill',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_treadmill', 'foldable_deck', 'telemetry_console', 'cup_holder'],
    sceneTags: ['gym', 'treadmill', 'fitness', 'cardio', 'equipment', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_cyan', 'volt_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.24, max: 1.60, step: 0.06 },
        hasTabletShelf: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Cardio Deck', values: { colorway: 'obsidian_crimson', accentColor: '', deckLength: 1.42, hasTabletShelf: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Runner', values: { colorway: 'titanium_cyan', accentColor: '', deckLength: 1.24, hasTabletShelf: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Sprint Pro', values: { colorway: 'volt_carbon', accentColor: '', deckLength: 1.60, hasTabletShelf: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Mode', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', deckLength: 1.48, hasTabletShelf: true, foldAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Storage Stance', values: { colorway: 'titanium_cyan', accentColor: '#FF9E2C', deckLength: 1.36, hasTabletShelf: false, foldAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_dumbbell_rack', 'gym_weight_bench', 'gym_stationary_bike', 'gym_locker_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_cyan', 'volt_carbon'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.24, 1.60, 1.42);
    const hasTabletShelf = options.hasTabletShelf !== undefined ? Boolean(options.hasTabletShelf) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasTabletShelf, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { chassis: '#2D323B', shroud: '#1F232A', chrome: '#B8C4D0', rubber: '#22262C', accent: '#D63848', towel: '#3A6EA5', glow: '#FF3B5C', screen: '#00E5FF' },
        titanium_cyan: { chassis: '#5A6370', shroud: '#39404A', chrome: '#CFD8E2', rubber: '#262A30', accent: '#1E88E5', towel: '#E07A5F', glow: '#00E5FF', screen: '#4DF3FF' },
        volt_carbon: { chassis: '#282C33', shroud: '#1A1D22', chrome: '#A9B5C2', rubber: '#1E2126', accent: '#B6D92A', towel: '#4A5568', glow: '#C6FF00', screen: '#C6FF00' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.50,
        frameW: 0.82 * S,
        halfFrameW: 0.41 * S,
        baseRailW: 0.068 * S,
        baseRailH: 0.064 * S,
        baseRailY: 0.068 * S,
        baseFrontZ: -0.84 * S,
        baseRearZ: 0.56 * S,
        deckL: deckLength * S,
        deckW: 0.68 * S,
        deckH: 0.072 * S,
        deckHingeZ: -0.44 * S,
        deckHingeY: 0.125 * S,
        beltW: 0.48 * S,
        footRailW: 0.092 * S,
        mastX: 0.375 * S,
        mastBotZ: -0.66 * S,
        mastTopZ: -0.54 * S,
        consoleY: 1.24 * S,
        consoleZ: -0.48 * S,
        consoleW: 0.78 * S,
        consoleH: 0.34 * S,
        consoleD: 0.14 * S,
        consoleTilt: -0.44,
        handrailY: 0.94 * S,
        handrailFwdZ: -0.06 * S,
        rMast: 0.030 * S,
        rRail: 0.022 * S,
        rRoller: 0.028 * S,
        rFoot: 0.032 * S,
        rCaster: 0.036 * S,
        rBottle: 0.036 * S,
        foldMaxDeg: 62,
        hasTabletShelf
    });

    const matChassis = makeMat('mat_tread_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matShroud = makeMat('mat_tread_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.36, metalness: 0.08, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_tread_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_tread_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_tread_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.12
    });
    const matTowel = makeMat('mat_tread_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tread_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_tread_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBtnStart = makeMat('mat_btn_start', 'emissive_core', {
        color: '#2ECC71', roughness: 0.24, metalness: 0.05,
        emissive: '#2ECC71', emissiveIntensity: nightMode ? 1.10 : 0.22,
        dayEmissive: '#2ECC71', dayEmissiveIntensity: 0.22,
        nightEmissive: '#2ECC71', nightEmissiveIntensity: 1.10
    });
    const matBtnStop = makeMat('mat_btn_stop', 'emissive_core', {
        color: '#E74C3C', roughness: 0.24, metalness: 0.05,
        emissive: '#E74C3C', emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: '#E74C3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#E74C3C', nightEmissiveIntensity: 1.15
    });

    const matScreenDecal = makeCanvasDecal('mat_tread_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = screenHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(22, 22, w - 44, 42);
        ctx.fillStyle = screenHex;
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('INTERVAL RUN · PRO 900', 34, 50, 290);
        ctx.fillStyle = '#FF5252';
        ctx.textAlign = 'right';
        ctx.fillText('HR 148 BPM', w - 34, 50, 150);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('12.4', 32, 140, 160);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('KM/H SPEED', 34, 166, 150);

        ctx.fillStyle = '#FFB74D';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('4.0%', 215, 134, 110);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('INCLINE', 218, 166, 100);

        ctx.fillStyle = '#69F0AE';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('24:18', 355, 134, 125);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('TIME · 342 KCAL', 348, 166, 136);

        const bars = [0.35, 0.48, 0.62, 0.78, 0.92, 0.85, 0.64, 0.72, 0.88, 0.96, 0.70, 0.52, 0.44, 0.58];
        for (let i = 0; i < bars.length; i++) {
            const bx = 32 + i * 32;
            const bh = Math.round(bars[i] * 50);
            ctx.fillStyle = i < 9 ? screenHex : 'rgba(159, 179, 200, 0.35)';
            ctx.fillRect(bx, h - 22 - bh, 22, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.30 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
    });

    const matBeltDecal = makeCanvasDecal('mat_belt_markings', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(218, 228, 240, 0.45)';
        ctx.lineWidth = 6;
        for (let i = 0; i < 6; i++) {
            const cy = 54 + i * 80;
            ctx.beginPath();
            ctx.moveTo(w * 0.24, cy + 20);
            ctx.lineTo(w * 0.50, cy - 12);
            ctx.lineTo(w * 0.76, cy + 20);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(w * 0.08, 18, 8, h - 36);
        ctx.fillRect(w * 0.92 - 8, 18, 8, h - 36);
    }, { width: 256, height: 512, transparent: true, roughness: 0.86, metalness: 0.02 });

    const matRearSpecDecal = makeCanvasDecal('mat_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9FB3C8';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#FFB74D';
        ctx.fillRect(14, 14, w - 28, 28);
        ctx.fillStyle = '#11151A';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION · 3.5 HP AC DRIVE', w * 0.5, 34, w - 40);
        ctx.fillStyle = '#CFD8E2';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('MODEL: OP3D-TR900', 20, 68, w - 40);
        ctx.fillText('220-240V ~ 50/60HZ · MAX 160KG', 20, 94, w - 40);
        ctx.fillStyle = '#78889A';
        ctx.font = '14px sans-serif';
        ctx.fillText('KEEP CLEAR OF FOLDING HYDRAULICS', 20, 114, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tread_chassis) matByName.mat_tread_chassis.color.set(p.chassis);
        if (matByName.mat_tread_shroud) matByName.mat_tread_shroud.color.set(p.shroud);
        if (matByName.mat_tread_chrome) matByName.mat_tread_chrome.color.set(p.chrome);
        if (matByName.mat_tread_rubber) matByName.mat_tread_rubber.color.set(p.rubber);
        if (matByName.mat_tread_accent) matByName.mat_tread_accent.color.set(p.accent);
        if (matByName.mat_tread_towel) matByName.mat_tread_towel.color.set(p.towel);
        if (matByName.mat_tread_led) {
            matByName.mat_tread_led.color.set(g);
            setDayEmissive(matByName.mat_tread_led, g, 0.32);
            setNightEmissive(matByName.mat_tread_led, g, 1.55);
        }
        if (matByName.mat_tread_screen) {
            setDayEmissive(matByName.mat_tread_screen, '#FFFFFF', 0.42);
            setNightEmissive(matByName.mat_tread_screen, '#FFFFFF', 1.30);
        }
        if (matByName.mat_btn_start) {
            setDayEmissive(matByName.mat_btn_start, '#2ECC71', 0.22);
            setNightEmissive(matByName.mat_btn_start, '#2ECC71', 1.10);
        }
        if (matByName.mat_btn_stop) {
            setDayEmissive(matByName.mat_btn_stop, '#E74C3C', 0.25);
            setNightEmissive(matByName.mat_btn_stop, '#E74C3C', 1.15);
        }
    });

    // ---- 1. Stationary Base Frame, Feet, Casters & Motor Hood ----
    const baseLen = L.baseRearZ - L.baseFrontZ;
    const baseMidZ = (L.baseFrontZ + L.baseRearZ) * 0.5;
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.022 * S], [L.rFoot * 0.65, 0.044 * S], [0, 0.044 * S]], 10);
    const casterGeo = makeLatheProfile([[0, -0.016 * S], [L.rCaster, -0.016 * S], [L.rCaster, 0.016 * S], [0, 0.016 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.halfFrameW - L.baseRailW * 0.5);
        const rail = markNamedPart(makeMesh(
            `base_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, baseLen, 0.012 * S, 2, L.smooth)),
            matChassis
        ));
        rail.position.set(rx, L.baseRailY, baseMidZ);
        animGroup.add(rail);

        for (const [ftTag, fz] of [['f', L.baseFrontZ + 0.12 * S], ['m', -0.08 * S], ['b', L.baseRearZ - 0.08 * S]]) {
            const foot = makeMesh(`base_foot_${tag}_${ftTag}`, footGeo, matRubber);
            foot.position.set(rx, 0, fz);
            animGroup.add(foot);
        }

        const caster = makeMesh(`transport_caster_${tag}`, casterGeo, matRubber);
        caster.rotation.z = Math.PI * 0.5;
        caster.position.set(rx + sgn * 0.026 * S, L.rCaster + 0.008 * S, L.baseFrontZ + 0.045 * S);
        animGroup.add(caster);
    }
    footGeo.dispose();
    casterGeo.dispose();

    const innerSpan = L.frameW - L.baseRailW * 2 + 0.024 * S;
    const frontCross = makeMesh('base_cross_front', makeRoundedBox(innerSpan, L.baseRailH - 0.012 * S, 0.068 * S, 0.010 * S, 2, L.smooth), matChassis);
    frontCross.position.set(0, L.baseRailY, L.baseFrontZ + 0.055 * S);
    const midCross = makeMesh('base_cross_mid', makeRoundedBox(innerSpan, L.baseRailH - 0.014 * S, 0.064 * S, 0.010 * S, 2, L.smooth), matChassis);
    midCross.position.set(0, L.baseRailY, L.deckHingeZ);
    const rearCross = makeMesh('base_cross_rear', makeRoundedBox(innerSpan, L.baseRailH - 0.016 * S, 0.058 * S, 0.010 * S, 2, L.smooth), matChassis);
    rearCross.position.set(0, L.baseRailY, L.baseRearZ - 0.045 * S);
    animGroup.add(frontCross, midCross, rearCross);

    const hoodPts = [
        [-0.36 * S, 0.0],
        [0.02 * S, 0.0],
        [0.02 * S, 0.145 * S],
        [-0.12 * S, 0.182 * S],
        [-0.32 * S, 0.156 * S],
        [-0.36 * S, 0.075 * S]
    ];
    const motorHood = markNamedPart(makeMesh(
        'motor_hood_main',
        bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.deckW - 0.02 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 })),
        matShroud
    ));
    motorHood.position.set(0, L.baseRailY + 0.012 * S, L.deckHingeZ - 0.03 * S);
    animGroup.add(motorHood);

    const hoodVent = makeMesh('motor_hood_vents', makeRecessedPanel(L.deckW * 0.62, 0.024 * S, 0.15 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matChassis);
    hoodVent.position.set(0, L.baseRailY + 0.184 * S, L.deckHingeZ - 0.21 * S);
    const hoodTrim = makeMesh('motor_hood_accent', makeRoundedBox(L.deckW - 0.01 * S, 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.5), matAccent);
    hoodTrim.position.set(0, L.baseRailY + 0.148 * S, L.deckHingeZ - 0.028 * S);
    animGroup.add(hoodVent, hoodTrim);

    const rearPowerBay = markNamedPart(makeMesh('rear_power_panel', makeRecessedPanel(0.24 * S, 0.078 * S, 0.032 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matChassis));
    rearPowerBay.position.set(0, L.baseRailY + 0.068 * S, L.baseFrontZ + 0.044 * S);
    const powerSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBtnStop);
    powerSwitch.position.set(-0.055 * S, L.baseRailY + 0.068 * S, L.baseFrontZ + 0.034 * S);
    const powerSocket = makeMesh('rear_power_socket', makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.4), matRubber);
    powerSocket.position.set(0.055 * S, L.baseRailY + 0.068 * S, L.baseFrontZ + 0.034 * S);
    animGroup.add(rearPowerBay, powerSwitch, powerSocket);

    const rearSpecPlate = makeMesh('rear_spec_plate', makeRoundedBox(0.20 * S, 0.082 * S, 0.012 * S, 0.003 * S, 1, 2.5), matChassis);
    rearSpecPlate.position.set(0, L.baseRailY + 0.125 * S, L.baseFrontZ + 0.052 * S);
    animGroup.add(rearSpecPlate);
    mountSurfaceDecal('rear_spec_decal', rearSpecPlate, matRearSpecDecal, [0.18 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 2. Foldable Running Deck (hinge_mechanism + Telescoping Pistons) ----
    const foldAng = foldAmount * (L.foldMaxDeg * Math.PI / 180);
    const deckFoldPivot = markNamedPart(mountPivotAtLocal('deck_fold_pivot', animGroup, [0, L.deckHingeY, L.deckHingeZ], {
        role: 'fold_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-L.foldMaxDeg, 0] }, defaultOpenRatio: foldAmount
    }));
    const deckFoldOff = makeOffsetGroup(deckFoldPivot, 'deck_fold_offset', { rot: [-foldAng, 0, 0] });

    const deckFrame = markNamedPart(makeMesh(
        'running_deck_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckL, 0.016 * S, 2, L.smooth)),
        matChassis
    ));
    deckFrame.position.set(0, 0, L.deckL * 0.5);
    deckFoldOff.add(deckFrame);

    const beltMesh = markNamedPart(makeMesh(
        'running_belt_surface',
        makeRoundedBox(L.beltW, 0.018 * S, L.deckL - 0.04 * S, 0.006 * S, 1, 2.6),
        matRubber
    ));
    beltMesh.position.set(0, L.deckH * 0.5 + 0.004 * S, L.deckL * 0.5);
    deckFoldOff.add(beltMesh);
    mountSurfaceDecal('running_belt_decal', beltMesh, matBeltDecal, [L.beltW * 0.86, L.deckL * 0.84], {
        face: '+y', surfaceOffset: 0.0045, parent: deckFoldOff
    });

    const rollerGeo = makeLatheProfile([[0, -L.beltW * 0.5], [L.rRoller, -L.beltW * 0.5], [L.rRoller, L.beltW * 0.5], [0, L.beltW * 0.5]], 12);
    const rollerFront = makeMesh('deck_roller_front', rollerGeo, matChrome);
    rollerFront.rotation.z = Math.PI * 0.5;
    rollerFront.position.set(0, 0.006 * S, 0.025 * S);
    const rollerRear = makeMesh('deck_roller_rear', rollerGeo, matChrome);
    rollerRear.rotation.z = Math.PI * 0.5;
    rollerRear.position.set(0, 0.006 * S, L.deckL - 0.025 * S);
    deckFoldOff.add(rollerFront, rollerRear);
    rollerGeo.dispose();

    const cushionGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.028 * S], [0, 0.028 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.deckW * 0.5 - L.footRailW * 0.5);
        const footRail = markNamedPart(makeMesh(
            `deck_foot_rail_${tag}`,
            makeRoundedBox(L.footRailW, 0.024 * S, L.deckL - 0.02 * S, 0.008 * S, 2, L.smooth),
            matRubber
        ));
        footRail.position.set(railX, L.deckH * 0.5 + 0.008 * S, L.deckL * 0.5);

        const railStripe = makeMesh(
            `deck_side_stripe_${tag}`,
            makeRoundedBox(0.014 * S, 0.022 * S, L.deckL * 0.78, 0.005 * S, 1, 2.5),
            matAccent
        );
        railStripe.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), 0.004 * S, L.deckL * 0.5);

        const endCap = makeMesh(
            `deck_endcap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footRailW + 0.012 * S, L.deckH + 0.014 * S, 0.062 * S, 0.012 * S, 2, L.smooth)),
            matShroud
        );
        endCap.position.set(railX, 0.002 * S, L.deckL - 0.012 * S);

        const cushF = makeMesh(`deck_cushion_${tag}_f`, cushionGeo, matAccent);
        cushF.position.set(sgn * (L.deckW * 0.5 - 0.05 * S), -L.deckH * 0.5 - 0.018 * S, L.deckL * 0.30);
        const cushB = makeMesh(`deck_cushion_${tag}_b`, cushionGeo, matAccent);
        cushB.position.set(sgn * (L.deckW * 0.5 - 0.05 * S), -L.deckH * 0.5 - 0.018 * S, L.deckL * 0.76);

        deckFoldOff.add(footRail, railStripe, endCap, cushF, cushB);

        buildTelescopingPiston(
            `deck_hydraulic_${tag}`,
            animGroup, [sgn * (L.halfFrameW - 0.08 * S), L.baseRailY + 0.018 * S, L.baseRearZ - 0.07 * S],
            deckFoldOff, [sgn * (L.deckW * 0.5 - 0.07 * S), -L.deckH * 0.5 + 0.01 * S, L.deckL * 0.52],
            [0.018 * S, 0.011 * S],
            { cylinder: matShroud, rod: matChrome },
            { embed: 0.014 * S, maxStrokeRatio: 1.85 }
        );
    }
    cushionGeo.dispose();

    // ---- 3. Upright Masts, Handrails & Rear Cable Bridge ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mx = sgn * L.mastX;
        const mastPts = [
            [mx, L.baseRailY + 0.01 * S, L.mastBotZ],
            [mx, L.consoleY * 0.50, (L.mastBotZ + L.mastTopZ) * 0.5 - 0.04 * S],
            [mx, L.consoleY - 0.05 * S, L.mastTopZ]
        ];
        const mast = markNamedPart(makeMesh(
            `upright_mast_${tag}`,
            makeTaperedTube(mastPts, [L.rMast * 1.15, L.rMast, L.rMast * 0.92], 14, 10, { profile: 'rect', squareness: 0.55 }),
            matChassis
        ));

        const collar = makeMesh(
            `mast_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.13 * S, 0.014 * S, 2, L.smooth)),
            matShroud
        );
        collar.position.set(mx, L.baseRailY + 0.055 * S, L.mastBotZ);

        const ledStrip = makeMesh(
            `mast_led_strip_${tag}`,
            makeRoundedBox(0.012 * S, 0.42 * S, 0.016 * S, 0.004 * S, 1, 2.4),
            matLed, false
        );
        ledStrip.position.set(mx + sgn * (L.rMast + 0.004 * S), L.consoleY * 0.56, (L.mastBotZ + L.mastTopZ) * 0.5 - 0.03 * S);
        ledStrip.rotation.x = 0.09;

        const handrailPts = [
            [mx, L.consoleY - 0.12 * S, L.mastTopZ + 0.02 * S],
            [mx + sgn * 0.015 * S, L.handrailY + 0.05 * S, L.mastTopZ + 0.18 * S],
            [mx + sgn * 0.020 * S, L.handrailY, L.handrailFwdZ],
            [mx + sgn * 0.016 * S, L.handrailY - 0.07 * S, L.handrailFwdZ + 0.05 * S]
        ];
        const handrail = markNamedPart(makeMesh(
            `side_handrail_${tag}`,
            makeTaperedTube(handrailPts, [L.rRail, L.rRail * 1.05, L.rRail * 1.08, L.rRail * 0.92], 14, 10),
            matRubber
        ));

        const hrPlate = makeMesh(
            `heart_rate_plate_${tag}`,
            makeRoundedBox(0.032 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.5),
            matChrome
        );
        hrPlate.position.set(mx + sgn * 0.018 * S, L.handrailY + 0.020 * S, L.handrailFwdZ - 0.09 * S);

        const thumbPod = makeMesh(
            `handrail_thumb_pod_${tag}`,
            makeRoundedBox(0.034 * S, 0.024 * S, 0.052 * S, 0.006 * S, 1, 2.4),
            sgn > 0 ? matBtnStart : matAccent
        );
        thumbPod.position.set(mx + sgn * 0.018 * S, L.handrailY + 0.024 * S, L.handrailFwdZ - 0.21 * S);

        animGroup.add(mast, collar, ledStrip, handrail, hrPlate, thumbPod);
    }

    makeStrutBetween('mast_cross_brace', [-L.mastX, 0.62 * S, L.mastBotZ + 0.02 * S], [L.mastX, 0.62 * S, L.mastBotZ + 0.02 * S], 0.020 * S, matChrome, { parent: animGroup, embed: 0.018 * S });
    const rearCableBridge = makeMesh('mast_rear_cable_box', makeRecessedPanel(0.32 * S, 0.12 * S, 0.044 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matShroud);
    rearCableBridge.position.set(0, 0.62 * S, L.mastBotZ + 0.006 * S);
    animGroup.add(rearCableBridge);

    // ---- 4. Sculpted Ergonomic Console, 512px Display, Cup Holders & Safety Lever ----
    const consoleGroup = markNamedPart(mountPivotAtLocal('console_assembly', animGroup, [0, L.consoleY, L.consoleZ]));
    const consoleTilt = makeOffsetGroup(consoleGroup, 'console_tilt_offset', { rot: [L.consoleTilt, 0, 0] });

    const consolePod = markNamedPart(makeMesh(
        'console_housing_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, L.smooth)),
        matShroud
    ));
    const consoleBack = makeMesh(
        'console_rear_louver',
        makeRecessedPanel(L.consoleW * 0.66, L.consoleH * 0.54, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matChassis
    );
    consoleBack.position.set(0, 0.01 * S, -L.consoleD * 0.5 - 0.006 * S);

    const screenBezel = markNamedPart(makeMesh(
        'console_screen_bezel',
        makeRecessedPanel(L.consoleW * 0.60, L.consoleH * 0.64, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matChassis
    ));
    screenBezel.position.set(0, 0.038 * S, L.consoleD * 0.5 + 0.004 * S);

    const screenBacking = makeMesh(
        'console_screen_backing',
        makeRoundedBox(L.consoleW * 0.54, L.consoleH * 0.52, 0.010 * S, 0.003 * S, 1, 2.5),
        matShroud
    );
    screenBacking.position.set(0, 0.038 * S, L.consoleD * 0.5 + 0.006 * S);

    const screenGlass = makeMesh(
        'console_screen_glass',
        makeRoundedBox(L.consoleW * 0.55, L.consoleH * 0.53, 0.006 * S, 0.003 * S, 1, 2.5),
        matGlass, false
    );
    screenGlass.position.set(0, 0.038 * S, L.consoleD * 0.5 + 0.019 * S);
    consoleTilt.add(consolePod, consoleBack, screenBezel, screenBacking, screenGlass);

    mountSurfaceDecal('console_telemetry_decal', screenBacking, matScreenDecal, [L.consoleW * 0.52, L.consoleH * 0.50], {
        face: '+z', surfaceOffset: 0.0045, parent: consoleTilt
    });

    const controlDeck = makeMesh('console_control_deck', makeRoundedBox(L.consoleW * 0.56, 0.068 * S, 0.034 * S, 0.010 * S, 2, L.smooth), matChassis);
    controlDeck.position.set(0, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.014 * S);
    const btnStart = makeMesh('console_btn_start', makeRoundedBox(0.064 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBtnStart);
    btnStart.position.set(-0.12 * S, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.030 * S);
    const btnStop = makeMesh('console_btn_stop', makeRoundedBox(0.064 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBtnStop);
    btnStop.position.set(0.12 * S, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.030 * S);
    consoleTilt.add(controlDeck, btnStart, btnStop);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleTilt, [0, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.028 * S], {
        role: 'safety_stop_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: 0
    }));
    const safetyClip = makeMesh('safety_stop_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.4)), matBtnStop);
    safetyClip.position.set(0, 0, 0.012 * S);
    const safetyCord = makeMesh('safety_lanyard_cord', makeTaperedTube([[0, -0.016 * S, 0.016 * S], [0.02 * S, -0.09 * S, 0.04 * S], [-0.01 * S, -0.15 * S, 0.02 * S]], 0.0045 * S, 10, 6), matAccent);
    leverPivot.add(safetyClip, safetyCord);

    const cupGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.088 * S], [0.042 * S, 0.088 * S], [0.039 * S, 0.012 * S], [0, 0.012 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cup = markNamedPart(makeMesh(`console_cup_holder_${tag}`, cupGeo, matChassis));
        cup.position.set(sgn * (L.consoleW * 0.39), -0.02 * S, L.consoleD * 0.36);
        cup.rotation.x = -L.consoleTilt;
        consoleTilt.add(cup);
    }
    cupGeo.dispose();

    // ---- 5. Structure Toggle: Media Tablet Shelf, Water Bottle & Draped Gym Towel ----
    if (L.hasTabletShelf) {
        const shelfBase = markNamedPart(makeMesh('console_tablet_shelf', makeRoundedBox(0.32 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, L.smooth), matChassis));
        shelfBase.position.set(0, L.consoleH * 0.5 + 0.006 * S, 0.012 * S);
        const shelfLip = makeMesh('console_tablet_lip', makeRoundedBox(0.30 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.5), matAccent);
        shelfLip.position.set(0, L.consoleH * 0.5 + 0.022 * S, 0.040 * S);
        consoleTilt.add(shelfBase, shelfLip);

        const bottleGeo = makeLatheProfile([
            [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.025 * S], [L.rBottle, 0.145 * S],
            [L.rBottle * 0.72, 0.178 * S], [L.rBottle * 0.62, 0.198 * S], [0, 0.198 * S]
        ], 12);
        const bottle = markNamedPart(makeMesh('gym_water_bottle', bottleGeo, matAccent));
        bottle.position.set(-L.consoleW * 0.39, -0.008 * S, L.consoleD * 0.36);
        bottle.rotation.x = -L.consoleTilt;
        const bottleCap = makeMesh('gym_bottle_cap', makeLatheProfile([[0, 0], [L.rBottle * 0.66, 0], [L.rBottle * 0.62, 0.028 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]], 10), matShroud);
        bottleCap.position.set(0, 0.194 * S, 0);
        bottle.add(bottleCap);
        consoleTilt.add(bottle);
        bottleGeo.dispose();

        const towelPts = [
            [L.mastX + 0.018 * S, L.handrailY - 0.14 * S, L.handrailFwdZ - 0.13 * S],
            [L.mastX + 0.018 * S, L.handrailY + 0.036 * S, L.handrailFwdZ - 0.13 * S],
            [L.mastX + 0.056 * S, L.handrailY + 0.020 * S, L.handrailFwdZ - 0.13 * S],
            [L.mastX + 0.064 * S, L.handrailY - 0.17 * S, L.handrailFwdZ - 0.12 * S]
        ];
        const towel = markNamedPart(makeMesh(
            'gym_handrail_towel',
            makeTaperedTube(towelPts, [0.046 * S, 0.048 * S, 0.048 * S, 0.044 * S], 12, 8, { profile: 'strap', aspect: 0.24, widthHint: [0, 0, 1] }),
            matTowel
        ));
        animGroup.add(towel);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('cup_slot', consoleTilt, [L.consoleW * 0.39, 0.02 * S, L.consoleD * 0.36], [-L.consoleTilt, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', consoleTilt, [0, L.consoleH * 0.5 + 0.024 * S, 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', deckFoldOff, [0, L.deckH * 0.5 + 0.014 * S, L.deckL * 0.5], [0, 0, 0], { accepts: ['character_foot_ik', 'prop_small'] });

    addAutoCollider([frontCross, midCross, rearCross, motorHood, consoleGroup], { name: 'col_treadmill_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deckFoldOff, { name: 'col_treadmill_deck', type: 'box', parentNode: deckFoldOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
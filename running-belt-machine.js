// Asset: running_belt_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial-grade motorized folding treadmill with animated rollers, hydraulic soft-drop piston, and 512px telemetry HUD.

export const meta = {
    id: 'running_belt_machine',
    name: 'Running Belt Machine',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_treadmill', 'foldable_deck', 'telemetry_console'],
    sceneTags: ['gym', 'fitness', 'treadmill', 'running', 'cardio', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_crimson', options: ['carbon_crimson', 'arctic_cobalt', 'titanium_volt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.28, max: 1.68, step: 0.10 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Carbon Treadmill', values: { colorway: 'carbon_crimson', accentColor: '', beltLength: 1.48, hasSideRails: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Runner', values: { colorway: 'arctic_cobalt', accentColor: '', beltLength: 1.28, hasSideRails: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Sprint Deck', values: { colorway: 'titanium_volt', accentColor: '', beltLength: 1.68, hasSideRails: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Folded', values: { colorway: 'carbon_crimson', accentColor: '#00E5FF', beltLength: 1.58, hasSideRails: true, foldAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Walk Pad', values: { colorway: 'arctic_cobalt', accentColor: '#FF9E2C', beltLength: 1.38, hasSideRails: false, foldAmount: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'stationary_spin_bike', 'dumbbell_storage_rack', 'rowing_ergometer_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_crimson', 'arctic_cobalt', 'titanium_volt'], 'carbon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 1.28, 1.68, 1.48);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasSideRails, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_crimson: { frame: '#2B3038', shroud: '#3E4550', accent: '#D63B4B', belt: '#24282E', glow: '#FF4757', hud: '#00E5FF' },
        arctic_cobalt: { frame: '#D6DEE8', shroud: '#4B5564', accent: '#2F6FD6', belt: '#262B33', glow: '#00E5FF', hud: '#38BDF8' },
        titanium_volt: { frame: '#555E6B', shroud: '#2B313B', accent: '#B8E02A', belt: '#22262C', glow: '#C8FF2E', hud: '#A3E635' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        deckLen: beltLength * S,
        deckW: 0.68 * S,
        deckThick: 0.095 * S,
        beltW: 0.48 * S,
        footboardW: 0.088 * S,
        footH: 0.026 * S,
        baseRailH: 0.068 * S,
        baseHalfW: 0.415 * S,
        uprightX: 0.415 * S,
        hoodD: 0.34 * S,
        hoodH: 0.195 * S,
        frontZ: -(beltLength * 0.5 + 0.16) * S,
        deckHingeY: 0.122 * S,
        deckHingeZ: -(beltLength * 0.5 - 0.05) * S,
        mastBaseZ: -(beltLength * 0.5 + 0.04) * S,
        mastTopZ: -(beltLength * 0.5 - 0.10) * S,
        consoleY: 1.20 * S,
        consoleW: 0.86 * S,
        consoleH: 0.12 * S,
        consoleD: 0.36 * S,
        railY: 0.94 * S,
        railBackZ: -(beltLength * 0.5 - 0.56) * S,
        rWheel: 0.036 * S,
        rRoller: 0.036 * S,
        rRail: 0.022 * S,
        maxFoldRad: 66 * (Math.PI / 180)
    });

    const matFrame = makeMat('mat_treadmill_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShroud = makeMat('mat_treadmill_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.34, metalness: 0.08, weathering: 'none'
    });
    const matBelt = makeMat('mat_treadmill_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_treadmill_grip', 'cloth_accent', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_treadmill_chrome', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRoller = makeMat('mat_treadmill_roller', 'metal_hardware', {
        color: '#8E9AA8', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_treadmill_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.40, metalness: 0.08
    });
    const matGlass = makeMat('mat_treadmill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_treadmill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_treadmill_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#162233';
        ctx.fillRect(20, 20, 150, 110);
        ctx.fillRect(182, 20, 150, 110);
        ctx.fillRect(344, 20, 148, 110);

        ctx.fillStyle = '#8FA8C8';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SPEED KM/H', 95, 46, 134);
        ctx.fillText('INCLINE %', 257, 46, 134);
        ctx.fillText('HEART BPM', 418, 46, 134);

        ctx.fillStyle = pal.hud;
        ctx.font = 'bold 44px monospace';
        ctx.fillText('10.8', 95, 102, 136);
        ctx.fillStyle = '#FFB74D';
        ctx.fillText('4.5', 257, 102, 136);
        ctx.fillStyle = '#FF5263';
        ctx.fillText('142', 418, 102, 136);

        ctx.fillStyle = '#141E2D';
        ctx.fillRect(20, 144, w - 40, 92);
        const bars = [0.35, 0.50, 0.65, 0.80, 0.72, 0.90, 0.95, 0.82, 0.60, 0.45, 0.70, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 64;
            ctx.fillStyle = i < 7 ? pal.hud : '#2A3D58';
            ctx.fillRect(34 + i * 37, 224 - bh, 24, bh);
        }
        ctx.fillStyle = '#E6F1FF';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('TIME 24:18   DIST 4.32 KM   KCAL 318', 32, 166, w - 64);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matBeltDecal = makeCanvasDecal('mat_treadmill_belt_marks', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 242, 250, 0.55)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(16, 16); ctx.lineTo(16, h - 16);
        ctx.moveTo(w - 16, 16); ctx.lineTo(w - 16, h - 16);
        ctx.stroke();

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 4; i++) {
            const cy = 86 + i * 114;
            ctx.beginPath();
            ctx.moveTo(w * 0.28, cy + 22);
            ctx.lineTo(w * 0.50, cy - 14);
            ctx.lineTo(w * 0.72, cy + 22);
            ctx.stroke();
        }
    }, { width: 256, height: 512, roughness: 0.85, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_treadmill_frame) matByName.mat_treadmill_frame.color.set(p.frame);
        if (matByName.mat_treadmill_shroud) matByName.mat_treadmill_shroud.color.set(p.shroud);
        if (matByName.mat_treadmill_accent) matByName.mat_treadmill_accent.color.set(a);
        if (matByName.mat_treadmill_glow) {
            matByName.mat_treadmill_glow.color.set(g);
            setDayEmissive(matByName.mat_treadmill_glow, g, 0.30);
            setNightEmissive(matByName.mat_treadmill_glow, g, 1.55);
        }
        if (matByName.mat_treadmill_hud) {
            setDayEmissive(matByName.mat_treadmill_hud, '#FFFFFF', 0.45);
            setNightEmissive(matByName.mat_treadmill_hud, '#FFFFFF', 1.25);
        }
    });

    // ---- 1. Grounded Base Chassis, Leveling Feet, Transport Wheels & Motor Hood ----
    const baseLen = 0.78 * S;
    const baseFrontBar = markNamedPart(makeMesh(
        'treadmill_base_front_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseHalfW * 2 + 0.07 * S, L.baseRailH, 0.075 * S, 0.014 * S, 2, L.smooth)),
        matFrame
    ));
    baseFrontBar.position.set(0, L.footH + L.baseRailH * 0.5, L.frontZ + 0.05 * S);
    animGroup.add(baseFrontBar);

    const baseMidBar = makeMesh(
        'treadmill_base_mid_bar',
        makeRoundedBox(L.baseHalfW * 2 - 0.02 * S, L.baseRailH * 0.85, 0.065 * S, 0.012 * S, 2, L.smooth),
        matFrame
    );
    baseMidBar.position.set(0, L.footH + L.baseRailH * 0.45, L.deckHingeZ + 0.14 * S);
    animGroup.add(baseMidBar);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, L.footH], [0, L.footH]], 10);
    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.86, -0.014 * S], [L.rWheel, -0.008 * S],
        [L.rWheel, 0.008 * S], [L.rWheel * 0.86, 0.014 * S], [0, 0.014 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(
            `treadmill_base_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseRailH, baseLen, 0.014 * S, 2, L.smooth)),
            matFrame
        ));
        sideRail.position.set(sgn * L.baseHalfW, L.footH + L.baseRailH * 0.5, L.frontZ + baseLen * 0.5 + 0.02 * S);
        animGroup.add(sideRail);

        const fFoot = makeMesh(`treadmill_foot_f_${tag}`, footGeo, matGrip);
        fFoot.position.set(sgn * L.baseHalfW, 0, L.frontZ + 0.08 * S);
        const mFoot = makeMesh(`treadmill_foot_m_${tag}`, footGeo, matGrip);
        mFoot.position.set(sgn * L.baseHalfW, 0, L.frontZ + baseLen - 0.06 * S);
        animGroup.add(fFoot, mFoot);

        const tWheel = makeMesh(`treadmill_transport_wheel_${tag}`, wheelGeo, matGrip);
        tWheel.rotation.z = -Math.PI * 0.5;
        tWheel.position.set(sgn * (L.baseHalfW - 0.055 * S), L.rWheel, L.frontZ + 0.012 * S);
        animGroup.add(tWheel);
    }
    footGeo.dispose();
    wheelGeo.dispose();

    const motorHood = markNamedPart(makeMesh(
        'treadmill_motor_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.06 * S, L.hoodH, L.hoodD, 0.028 * S, 2, L.smooth, 0.90)),
        matShroud
    ));
    motorHood.position.set(0, L.footH + L.baseRailH + L.hoodH * 0.44, L.frontZ + L.hoodD * 0.5 + 0.03 * S);
    animGroup.add(motorHood);

    const hoodAccentStripe = makeMesh(
        'treadmill_hood_accent',
        makeRoundedBox(L.deckW + 0.068 * S, 0.020 * S, L.hoodD * 0.72, 0.006 * S, 1, 2.5),
        matAccent
    );
    hoodAccentStripe.position.set(0, L.footH + L.baseRailH + L.hoodH * 0.62, L.frontZ + L.hoodD * 0.5 + 0.03 * S);
    animGroup.add(hoodAccentStripe);

    const rearVentPanel = markNamedPart(makeMesh(
        'treadmill_hood_vent_back',
        makeRecessedPanel(L.deckW * 0.64, L.hoodH * 0.54, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearVentPanel.position.set(0, L.footH + L.baseRailH + L.hoodH * 0.42, L.frontZ + 0.026 * S);
    animGroup.add(rearVentPanel);

    const powerInlet = makeMesh('treadmill_power_inlet', makeRoundedBox(0.065 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.5), matGrip);
    powerInlet.position.set(L.deckW * 0.24, L.footH + L.baseRailH + 0.045 * S, L.frontZ + 0.018 * S);
    const powerLed = makeMesh('treadmill_power_led', makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
    powerLed.position.set(L.deckW * 0.16, L.footH + L.baseRailH + 0.045 * S, L.frontZ + 0.016 * S);
    animGroup.add(powerInlet, powerLed);

    // ---- 2. Upright Masts, Console Head & Optional Extended Side Handrails ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.uprightX;
        const mastPath = [
            [ux, L.footH + L.baseRailH * 0.7, L.mastBaseZ],
            [ux, L.consoleY * 0.55, (L.mastBaseZ + L.mastTopZ) * 0.5 - 0.02 * S],
            [ux, L.consoleY - 0.03 * S, L.mastTopZ]
        ];
        const mast = markNamedPart(makeMesh(
            `treadmill_upright_${tag}`,
            makeTaperedTube(mastPath, [0.036 * S, 0.032 * S, 0.028 * S], 14, 10, { profile: 'rect', aspect: 1.45, squareness: 0.72, normalHint: [0, 0, 1] }),
            matFrame
        ));
        animGroup.add(mast);

        const gusset = makeMesh(
            `treadmill_upright_gusset_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.095 * S, 0.13 * S, 0.012 * S, 2, L.smooth)),
            matShroud
        );
        gusset.position.set(ux, L.footH + L.baseRailH + 0.035 * S, L.mastBaseZ + 0.01 * S);
        animGroup.add(gusset);

        const bolt = makeMesh(`treadmill_mast_bolt_${tag}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.088 * S, 8), matChrome);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(ux, L.footH + L.baseRailH + 0.045 * S, L.mastBaseZ + 0.02 * S);
        animGroup.add(bolt);

        if (hasSideRails) {
            const railPath = [
                [ux, L.railY + 0.12 * S, L.mastTopZ + 0.02 * S],
                [ux, L.railY + 0.03 * S, L.mastTopZ + 0.14 * S],
                [ux, L.railY, L.railBackZ],
                [ux, L.railY - 0.06 * S, L.railBackZ + 0.07 * S]
            ];
            const sideRailTube = markNamedPart(makeMesh(
                `treadmill_handrail_${tag}`,
                makeTaperedTube(railPath, L.rRail, 14, 10),
                matGrip
            ));
            animGroup.add(sideRailTube);

            makeStrutBetween(
                `treadmill_rail_stanchion_${tag}`,
                [ux, L.footH + L.baseRailH * 0.8, L.railBackZ + 0.02 * S],
                [ux, L.railY - 0.01 * S, L.railBackZ - 0.02 * S],
                0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
            );

            const pulsePlate = makeMesh(
                `treadmill_pulse_sensor_${tag}`,
                makeRoundedBox(0.026 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.5),
                matChrome
            );
            pulsePlate.position.set(ux, L.railY + 0.012 * S, L.mastTopZ + 0.28 * S);
            animGroup.add(pulsePlate);
        }
    }

    makeStrutBetween(
        'treadmill_mast_crossbar',
        [-L.uprightX, L.consoleY * 0.62, (L.mastBaseZ + L.mastTopZ) * 0.5 - 0.01 * S],
        [L.uprightX, L.consoleY * 0.62, (L.mastBaseZ + L.mastTopZ) * 0.5 - 0.01 * S],
        0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
    );

    // Console Assembly (angled ergonomically toward runner at +Z)
    const consoleGroup = makeGroup('treadmill_console_group');
    consoleGroup.position.set(0, L.consoleY, L.mastTopZ + 0.04 * S);
    consoleGroup.rotation.x = 0.42;
    animGroup.add(consoleGroup);

    const consoleBody = markNamedPart(makeMesh(
        'treadmill_console_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, L.smooth, 0.92)),
        matShroud
    ));
    consoleGroup.add(consoleBody);

    const screenBezel = markNamedPart(makeMesh(
        'treadmill_console_bezel',
        makeRecessedPanel(L.consoleW * 0.56, 0.024 * S, L.consoleD * 0.62, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    screenBezel.position.set(0, L.consoleH * 0.5 + 0.004 * S, -0.025 * S);
    consoleGroup.add(screenBezel);

    const screenPlate = makeMesh(
        'treadmill_screen_plate',
        makeRoundedBox(L.consoleW * 0.50, 0.008 * S, L.consoleD * 0.52, 0.002 * S, 1, 2.6),
        matFrame
    );
    screenPlate.position.set(0, L.consoleH * 0.5 + 0.005 * S, -0.025 * S);
    consoleGroup.add(screenPlate);
    mountSurfaceDecal('treadmill_hud_decal', screenPlate, matScreen, [L.consoleW * 0.48, L.consoleD * 0.48], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: consoleGroup
    });

    const screenGlass = makeMesh(
        'treadmill_screen_glass',
        makeRoundedBox(L.consoleW * 0.51, 0.004 * S, L.consoleD * 0.53, 0.002 * S, 1, 2.6),
        matGlass, false
    );
    screenGlass.position.set(0, L.consoleH * 0.5 + 0.014 * S, -0.025 * S);
    consoleGroup.add(screenGlass);

    const consoleRearCover = makeMesh(
        'treadmill_console_rear_vent',
        makeRecessedPanel(L.consoleW * 0.46, L.consoleH * 0.52, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matFrame
    );
    consoleRearCover.position.set(0, 0, -L.consoleD * 0.5 - 0.004 * S);
    consoleGroup.add(consoleRearCover);

    const tabletLip = makeMesh(
        'treadmill_tablet_lip',
        makeRoundedBox(L.consoleW * 0.36, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matAccent
    );
    tabletLip.position.set(0, L.consoleH * 0.5 + 0.012 * S, -L.consoleD * 0.42);
    consoleGroup.add(tabletLip);

    const safetyKey = markNamedPart(makeMesh(
        'treadmill_safety_key',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.4)),
        matAccent
    ));
    safetyKey.position.set(0, L.consoleH * 0.5 + 0.010 * S, L.consoleD * 0.36);
    consoleGroup.add(safetyKey);

    const cupGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.052 * S],
        [0.040 * S, 0.052 * S], [0.036 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cup = makeMesh(`treadmill_cup_holder_${tag}`, cupGeo, matGrip);
        cup.position.set(sgn * L.consoleW * 0.38, L.consoleH * 0.32, 0.02 * S);
        consoleGroup.add(cup);

        const btnPod = makeMesh(
            `treadmill_quick_btn_${tag}`,
            makeRoundedBox(0.085 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.5),
            matGlow, false
        );
        btnPod.position.set(sgn * 0.14 * S, L.consoleH * 0.5 + 0.008 * S, L.consoleD * 0.34);
        consoleGroup.add(btnPod);
    }
    cupGeo.dispose();

    // ---- 3. Articulated Folding Running Deck, Belt Rollers & Telescoping Soft-Drop Strut ----
    const deckPivot = markNamedPart(mountPivotAtLocal('deck_pivot', animGroup, [0, L.deckHingeY, L.deckHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-66, 0] }, defaultOpenRatio: foldAmount
    }));
    const deckOff = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-foldAmount * L.maxFoldRad, 0, 0] });

    const deckChassis = markNamedPart(makeMesh(
        'treadmill_deck_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckLen, 0.018 * S, 2, L.smooth)),
        matFrame
    ));
    deckChassis.position.set(0, 0, L.deckLen * 0.5);
    deckOff.add(deckChassis);

    const runningBelt = markNamedPart(makeMesh(
        'treadmill_running_belt',
        makeRoundedBox(L.beltW, 0.020 * S, L.deckLen - 0.06 * S, 0.006 * S, 1, 2.6),
        matBelt
    ));
    runningBelt.position.set(0, L.deckThick * 0.5 + 0.004 * S, L.deckLen * 0.5);
    deckOff.add(runningBelt);
    mountSurfaceDecal('treadmill_belt_chevron_decal', runningBelt, matBeltDecal, [L.beltW * 0.90, (L.deckLen - 0.14 * S) * 0.90], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: deckOff
    });

    const rearFootGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, L.deckHingeY - L.deckThick * 0.5 + 0.012 * S], [0, L.deckHingeY - L.deckThick * 0.5 + 0.012 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.beltW * 0.5 + L.footboardW * 0.5 + 0.006 * S);
        const footboard = markNamedPart(makeMesh(
            `treadmill_footboard_${tag}`,
            makeRoundedBox(L.footboardW, 0.022 * S, L.deckLen - 0.08 * S, 0.006 * S, 1, 2.5),
            matGrip
        ));
        footboard.position.set(fx, L.deckThick * 0.5 + 0.006 * S, L.deckLen * 0.5);
        deckOff.add(footboard);

        const edgeGlow = makeMesh(
            `treadmill_deck_led_${tag}`,
            makeRoundedBox(0.012 * S, 0.014 * S, L.deckLen - 0.16 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        edgeGlow.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), 0.010 * S, L.deckLen * 0.5);
        deckOff.add(edgeGlow);

        const rearCap = makeMesh(
            `treadmill_rear_endcap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footboardW + 0.014 * S, L.deckThick + 0.012 * S, 0.095 * S, 0.018 * S, 2, L.smooth)),
            matShroud
        );
        rearCap.position.set(fx, 0.004 * S, L.deckLen - 0.02 * S);
        deckOff.add(rearCap);

        const shockFoot = makeMesh(`treadmill_rear_shock_foot_${tag}`, rearFootGeo, matGrip);
        shockFoot.position.set(sgn * (L.deckW * 0.42), -L.deckHingeY, L.deckLen - 0.12 * S);
        deckOff.add(shockFoot);
    }
    rearFootGeo.dispose();

    // Front & Rear Spinning Belt Rollers (radial_x AO, centered at local [0,0,0])
    const rollerGeo = makeLatheProfile([
        [0, -L.beltW * 0.49], [L.rRoller * 0.90, -L.beltW * 0.49], [L.rRoller, -L.beltW * 0.46],
        [L.rRoller, L.beltW * 0.46], [L.rRoller * 0.90, L.beltW * 0.49], [0, L.beltW * 0.49]
    ], 14);
    for (const [rName, rZ] of [['roller_front_pivot', 0.045 * S], ['roller_rear_pivot', L.deckLen - 0.045 * S]]) {
        const rPivot = markNamedPart(mountPivotAtLocal(rName, deckOff, [0, 0.008 * S, rZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 140, spinAxis: 'x' }
        }));
        const rMesh = makeMesh(`${rName}_drum`, rollerGeo, matRoller);
        rMesh.rotation.z = -Math.PI * 0.5;
        rPivot.add(rMesh);
    }
    rollerGeo.dispose();

    // Coupled Hydraulic Soft-Drop Cylinder (tracks folding deck cleanly via look_at_pair)
    buildTelescopingPiston(
        'deck_softdrop_piston',
        animGroup, [0, L.footH + L.baseRailH * 0.5, L.deckHingeZ + 0.14 * S],
        deckOff, [0, -L.deckThick * 0.5 - 0.008 * S, 0.44 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matFrame, chrome: matChrome },
        { embed: 0.012 * S, maxStrokeRatio: 1.85 }
    );

    // ---- 4. Sockets & Colliders ----
    addSocket('top_stack', deckOff, [0, L.deckThick * 0.5 + 0.022 * S, L.deckLen * 0.52], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'character_foot_ik']
    });
    addSocket('cup_slot', consoleGroup, [L.consoleW * 0.38, L.consoleH * 0.52, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', consoleGroup, [0, L.consoleH * 0.54, -L.consoleD * 0.38], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_treadmill_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deckOff, { name: 'col_treadmill_deck', type: 'box', parentNode: deckOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
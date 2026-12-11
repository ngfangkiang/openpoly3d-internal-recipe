// Asset: mech_control_stick | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// Archetype: #3 fps_cockpit | Rig: fps_rig (camera-origin, -Z forward, z in [-0.78, -0.24])
// Features: Gimbaled HOTAS mech flight stick, split throttle quadrant, 512px tactical MFDs & HUD combiner

export const meta = {
    id: 'mech_control_stick',
    name: 'Mech Control Stick',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['cockpit_controls', 'mech_hotas', 'tactical_hud', 'throttle_quadrant'],
    sceneTags: ['mech', 'cockpit', 'control_stick', 'hotas', 'scifi', 'fps', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'titan_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stickHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.20, max: 0.30, step: 0.02 },
        consoleWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.76, step: 0.04 },
        hasHudCombiner: { type: 'boolean', group: 'structure', default: true },
        hasSideMfdWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vanguard Mech HOTAS', values: { colorway: 'vanguard_olive', accentColor: '', stickHeight: 0.24, consoleWidth: 0.64, hasHudCombiner: true, hasSideMfdWings: true, nightMode: false } },
        compact_min: { label: 'Compact Scout Stick', values: { colorway: 'titan_cobalt', accentColor: '', stickHeight: 0.20, consoleWidth: 0.54, hasHudCombiner: false, hasSideMfdWings: false, nightMode: false } },
        grand_max: { label: 'Heavy Assault Console', values: { colorway: 'hazard_amber', accentColor: '', stickHeight: 0.30, consoleWidth: 0.76, hasHudCombiner: true, hasSideMfdWings: true, nightMode: false } },
        night_or_state: { label: 'Night Combat HUD', values: { colorway: 'titan_cobalt', accentColor: '#00E5FF', stickHeight: 0.26, consoleWidth: 0.68, hasHudCombiner: true, hasSideMfdWings: true, nightMode: true } },
        alt_silhouette: { label: 'No-HUD Twin MFD Rig', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', stickHeight: 0.22, consoleWidth: 0.60, hasHudCombiner: false, hasSideMfdWings: true, nightMode: false } }
    },
    relatedAssets: ['mech_pilot_hud_helmet', 'mech_throttle_quadrant', 'mecha_assault_walker', 'cockpit_ejection_seat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'titan_cobalt', 'hazard_amber'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stickHeight = clamp(options.stickHeight, 0.20, 0.30, 0.24);
    const consoleWidth = clamp(options.consoleWidth, 0.54, 0.76, 0.64);
    const hasHudCombiner = options.hasHudCombiner !== undefined ? Boolean(options.hasHudCombiner) : true;
    const hasSideMfdWings = options.hasSideMfdWings !== undefined ? Boolean(options.hasSideMfdWings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stickHeight, consoleWidth, hasHudCombiner, hasSideMfdWings, nightMode });

    const PALETTES = {
        vanguard_olive: { chassis: '#566454', trim: '#2A3038', rubber: '#22262D', metal: '#B4C0CC', brass: '#D4A24C', safety: '#C93B4B', glow: '#00E5FF' },
        titan_cobalt: { chassis: '#34588A', trim: '#232A36', rubber: '#1D222B', metal: '#C0CCD8', brass: '#D4A24C', safety: '#E0483E', glow: '#38E8FF' },
        hazard_amber: { chassis: '#D4912A', trim: '#2B2F36', rubber: '#1F2329', metal: '#B8C4D0', brass: '#E2B455', safety: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        consoleW: consoleWidth,
        dashY: -0.28,
        dashZ: -0.60,
        dashH: 0.14,
        dashD: 0.20,
        trayW: consoleWidth * 0.94,
        trayY: -0.335,
        trayZ: -0.38,
        trayH: 0.056,
        trayD: 0.26,
        stickX: 0.055,
        stickY: -0.295,
        stickZ: -0.35,
        stickH: stickHeight,
        rGimbal: 0.056,
        rShaft: 0.017,
        throttleX: -(consoleWidth * 0.31),
        throttleY: -0.295,
        throttleZ: -0.37,
        throttleArmLen: 0.132,
        mfdCenterY: -0.155,
        mfdCenterZ: -0.485,
        mfdCenterW: 0.192,
        mfdCenterH: 0.122,
        mfdCenterD: 0.032,
        mfdWingX: consoleWidth * 0.365,
        mfdWingY: -0.168,
        mfdWingZ: -0.468,
        mfdWingW: 0.132,
        mfdWingH: 0.096,
        mfdWingD: 0.028,
        rBolt: 0.0065,
        rKnob: 0.011,
        hasHudCombiner,
        hasSideMfdWings
    });

    const matChassis = makeMat('mat_mech_chassis', 'primary_surface', { color: pal.chassis, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave' });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matMetal = makeMat('mat_mech_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matSafety = makeMat('mat_mech_safety', 'secondary_trim', { color: pal.safety, roughness: 0.42, metalness: 0.06 });
    const matGlass = makeMat('mat_mech_hud_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_chassis) matByName.mat_mech_chassis.color.set(p.chassis);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_rubber) matByName.mat_mech_rubber.color.set(p.rubber);
        if (matByName.mat_mech_metal) matByName.mat_mech_metal.color.set(p.metal);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_safety) matByName.mat_mech_safety.color.set(p.safety);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_glow, g, 1.45);
        }
    });

    const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.007, 6)));

    // 1. Main Console Deck, Glare Shield & Control Tray
    const dashDeck = markNamedPart(makeMesh('dash_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.dashH, L.dashD, 0.022, 2, 2.45)), matChassis));
    dashDeck.position.set(0, L.dashY, L.dashZ);
    dashDeck.userData.aoOccluder = false;
    animGroup.add(dashDeck);

    const glareShield = markNamedPart(makeMesh('dash_glare_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.78, 0.036, 0.14, 0.014, 2, 2.4)), matTrim));
    glareShield.position.set(0, L.dashY + L.dashH * 0.5 + 0.012, L.dashZ - 0.01);
    glareShield.userData.aoOccluder = false;
    animGroup.add(glareShield);

    const controlTray = markNamedPart(makeMesh('control_tray_base', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.018, 2, 2.45)), matTrim));
    controlTray.position.set(0, L.trayY, L.trayZ);
    animGroup.add(controlTray);

    const wristPad = makeMesh('pilot_wrist_pad', makeRoundedBox(L.trayW * 0.86, 0.022, 0.034, 0.009, 2, 2.5), matRubber);
    wristPad.position.set(0, L.trayY + L.trayH * 0.5 + 0.004, L.trayZ + L.trayD * 0.5 - 0.016);
    animGroup.add(wristPad);

    for (const [idx, sx] of [-1, 1].entries()) {
        const sideRail = makeMesh(`tray_bumper_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.044, L.trayD * 0.88, 0.008, 2, 2.4)), matChassis);
        sideRail.position.set(sx * (L.trayW * 0.5 - 0.006), L.trayY + 0.014, L.trayZ);
        animGroup.add(sideRail);

        const cornerBolt = makeMesh(`tray_bolt_${idx}`, boltGeo, matBrass);
        cornerBolt.position.set(sx * (L.trayW * 0.45), L.trayY + L.trayH * 0.5 + 0.002, L.trayZ + L.trayD * 0.36);
        animGroup.add(cornerBolt);
    }

    // Rear Armored Bulkhead, Heat-Sink Fins & Conduit Pipes (back_34 & top_down detail)
    const rearBulkhead = makeMesh('dash_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.82, L.dashH * 0.86, 0.055, 0.014, 2, 2.4)), matTrim);
    rearBulkhead.position.set(0, L.dashY, L.dashZ - L.dashD * 0.5 - 0.016);
    animGroup.add(rearBulkhead);

    for (const [idx, sx] of [-1, 1].entries()) {
        const finBlock = makeMesh(`rear_heatsink_${idx}`, makeRecessedPanel(0.11, 0.075, 0.028, 0.010, 0.012, 0.004, { upAxis: '-z' }), matMetal);
        finBlock.position.set(sx * (L.consoleW * 0.25), L.dashY + 0.006, L.dashZ - L.dashD * 0.5 - 0.044);
        animGroup.add(finBlock);

        const conduitGeo = makeTaperedTube([
            [sx * (L.consoleW * 0.14), L.dashY + 0.032, L.dashZ - L.dashD * 0.5 - 0.030],
            [sx * (L.consoleW * 0.18), L.dashY - 0.010, L.dashZ - L.dashD * 0.5 - 0.068],
            [sx * (L.consoleW * 0.10), L.dashY - 0.046, L.dashZ - L.dashD * 0.5 - 0.040]
        ], 0.012, 12, 8);
        const conduit = makeMesh(`rear_conduit_${idx}`, conduitGeo, matRubber);
        animGroup.add(conduit);
    }

    // 2. Central Telemetry MFD (512px Canvas Decal, strictly forward of dashMaxZ)
    const mfdNeck = makeMesh('mfd_center_neck', makeRoundedBox(0.088, 0.068, 0.048, 0.008, 2, 2.3), matMetal);
    mfdNeck.position.set(0, L.dashY + L.dashH * 0.5 + 0.022, L.mfdCenterZ - 0.022);
    animGroup.add(mfdNeck);

    const mfdCenterHousing = markNamedPart(makeMesh('mfd_center_housing', makeRecessedPanel(L.mfdCenterW, L.mfdCenterH, L.mfdCenterD, 0.013, 0.012, 0.004), matTrim));
    mfdCenterHousing.position.set(0, L.mfdCenterY, L.mfdCenterZ);
    mfdCenterHousing.rotation.set(-0.18, 0, 0);
    mfdCenterHousing.userData.aoOccluder = false;
    animGroup.add(mfdCenterHousing);

    const matCenterScreen = makeCanvasDecal('mat_mfd_center_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CORE: 98%  SYNC OK', 28, 50, 290);
        // Stylized mech torso telemetry silhouette
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(360, 46, 96, 72);
        ctx2d.strokeRect(386, 22, 44, 24);
        ctx2d.strokeRect(330, 52, 26, 60);
        ctx2d.strokeRect(460, 52, 26, 60);
        ctx2d.strokeRect(366, 126, 32, 86);
        ctx2d.strokeRect(418, 126, 32, 86);
        // Reactor & Armor Bars
        ctx2d.fillStyle = '#1B2D3D';
        ctx2d.fillRect(28, 76, 270, 26);
        ctx2d.fillRect(28, 122, 270, 26);
        ctx2d.fillRect(28, 168, 270, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 76, 244, 26);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 122, 198, 26);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 168, 224, 26);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('REACTOR OUTPUT', 36, 96, 240);
        ctx2d.fillText('HEAT SINK 62C', 36, 142, 240);
        ctx2d.fillText('ARMOR INTEGRITY', 36, 188, 240);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('mfd_center_screen', mfdCenterHousing, matCenterScreen, [L.mfdCenterW - 0.030, L.mfdCenterH - 0.030], {
        face: '+z', insideRecess: true, recessDepth: 0.010, surfaceOffset: 0.0045
    });

    const btnGeo = makeRoundedBox(0.016, 0.010, 0.010, 0.003, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const bx = -0.054 + i * 0.036;
        const btn = makeMesh(`mfd_center_btn_${i}`, btnGeo, i === 3 ? matSafety : matMetal);
        btn.position.set(bx, -L.mfdCenterH * 0.44, L.mfdCenterD * 0.5 + 0.002);
        mfdCenterHousing.add(btn);
    }
    btnGeo.dispose();

    // 3. Optional Side Wing MFDs (Weapons & Radar)
    if (L.hasSideMfdWings) {
        const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.92, 0.014], [0, 0.014]], 10);
        knobGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            makeStrutBetween(
                `mfd_wing_arm_${side}`,
                [sgn * (L.consoleW * 0.24), L.dashY + L.dashH * 0.35, L.dashZ + 0.04],
                [sgn * L.mfdWingX, L.mfdWingY - 0.025, L.mfdWingZ - 0.018],
                0.014, matMetal, { parent: animGroup, embed: 0.016 }
            );

            const wingHousing = markNamedPart(makeMesh(`mfd_wing_${side}_housing`, makeRecessedPanel(L.mfdWingW, L.mfdWingH, L.mfdWingD, 0.011, 0.010, 0.004), matTrim));
            wingHousing.position.set(sgn * L.mfdWingX, L.mfdWingY, L.mfdWingZ);
            wingHousing.rotation.set(-0.16, -sgn * 0.28, 0);
            wingHousing.userData.aoOccluder = false;
            animGroup.add(wingHousing);

            const matWingScreen = makeCanvasDecal(`mat_mfd_wing_${side}_screen`, (ctx2d, w, h) => {
                ctx2d.fillStyle = '#0A1018';
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.strokeStyle = glowHex;
                ctx2d.lineWidth = 6;
                ctx2d.strokeRect(12, 12, w - 24, h - 24);
                if (side === 'l') {
                    ctx2d.fillStyle = glowHex;
                    ctx2d.font = 'bold 28px monospace';
                    ctx2d.fillText('WPN BAY', 28, 52, 220);
                    ctx2d.fillStyle = '#FF9E2C';
                    ctx2d.fillRect(28, 76, 440, 32);
                    ctx2d.fillStyle = glowHex;
                    ctx2d.fillRect(28, 128, 360, 32);
                    ctx2d.fillRect(28, 180, 290, 32);
                    ctx2d.fillStyle = '#0A1018';
                    ctx2d.font = 'bold 22px monospace';
                    ctx2d.fillText('MISSILE POD: 12/12', 40, 100, 410);
                    ctx2d.fillText('AUTOCANNON: 420', 40, 152, 330);
                    ctx2d.fillText('RAIL CHARGE: 85%', 40, 204, 260);
                } else {
                    ctx2d.strokeStyle = glowHex;
                    ctx2d.lineWidth = 4;
                    const cx = w * 0.5;
                    const cy = h * 0.54;
                    for (const rad of [32, 64, 96]) {
                        ctx2d.beginPath();
                        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
                        ctx2d.stroke();
                    }
                    ctx2d.beginPath();
                    ctx2d.moveTo(cx - 108, cy);
                    ctx2d.lineTo(cx + 108, cy);
                    ctx2d.moveTo(cx, cy - 108);
                    ctx2d.lineTo(cx, cy + 108);
                    ctx2d.stroke();
                    ctx2d.fillStyle = '#FF3B6B';
                    ctx2d.beginPath();
                    ctx2d.arc(cx + 46, cy - 34, 10, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.beginPath();
                    ctx2d.arc(cx - 58, cy - 18, 9, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.fillStyle = glowHex;
                    ctx2d.font = 'bold 24px monospace';
                    ctx2d.fillText('RADAR 2.4KM', 24, 42, 200);
                }
            }, {
                width: 512, height: 256, transparent: false,
                dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
            });
            mountSurfaceDecal(`mfd_wing_${side}_screen`, wingHousing, matWingScreen, [L.mfdWingW - 0.026, L.mfdWingH - 0.026], {
                face: '+z', insideRecess: true, recessDepth: 0.008, surfaceOffset: 0.0045
            });

            const rotaryKnob = makeMesh(`mfd_wing_knob_${side}`, knobGeo, matBrass);
            rotaryKnob.position.set(sgn * (L.mfdWingW * 0.34), -L.mfdWingH * 0.42, L.mfdWingD * 0.5 + 0.002);
            wingHousing.add(rotaryKnob);
        }
        knobGeo.dispose();
    }

    // 4. Optional Tactical HUD Combiner (anchored into dash_glare_shield)
    let hudAnchorHost = animGroup;
    if (L.hasHudCombiner) {
        const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', animGroup, [0, L.dashY + L.dashH * 0.5 + 0.026, L.dashZ - 0.01], {
            role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
        }));

        const hudProjector = markNamedPart(makeMesh('hud_projector_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.038, 0.072, 0.010, 2, 2.4)), matChassis));
        hudProjector.position.set(0, 0.008, 0);
        hudProjector.userData.aoOccluder = false;
        hudGroup.add(hudProjector);

        const projectorLens = makeMesh('hud_projector_lens', makeRoundedBox(0.082, 0.010, 0.036, 0.004, 1, 2.2), matGlow);
        projectorLens.position.set(0, 0.026, 0.004);
        hudGroup.add(projectorLens);

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            makeStrutBetween(
                `hud_combiner_strut_${side}`,
                [sgn * 0.056, 0.012, 0.006],
                [sgn * 0.068, 0.138, -0.026],
                0.007, matMetal, { parent: hudGroup, embed: 0.014 }
            );
        }

        const hudGlass = markNamedPart(makeMesh('hud_combiner_glass', makeRoundedBox(0.144, 0.118, 0.006, 0.003, 1, 2.2), matGlass, false));
        hudGlass.position.set(0, 0.092, -0.014);
        hudGlass.rotation.set(-0.24, 0, 0);
        hudGlass.userData.aoOccluder = false;
        hudGroup.add(hudGlass);

        const matHudReticle = makeCanvasDecal('mat_hud_reticle', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(cx - 92, cy);
            ctx2d.lineTo(cx - 24, cy);
            ctx2d.moveTo(cx + 24, cy);
            ctx2d.lineTo(cx + 92, cy);
            ctx2d.moveTo(cx, cy - 82);
            ctx2d.lineTo(cx, cy - 24);
            ctx2d.moveTo(cx, cy + 24);
            ctx2d.lineTo(cx, cy + 82);
            ctx2d.stroke();
            // Pitch ladder ticks
            for (const dy of [-48, 48]) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx - 160, cy + dy);
                ctx2d.lineTo(cx - 115, cy + dy);
                ctx2d.moveTo(cx + 115, cy + dy);
                ctx2d.lineTo(cx + 160, cy + dy);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('LOCK', 36, 52, 110);
            ctx2d.fillText('ALT 14M', w - 156, 52, 130);
        }, {
            width: 512, height: 256, transparent: true, alphaTest: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
        });
        mountSurfaceDecal('hud_combiner_reticle', hudGlass, matHudReticle, [0.132, 0.104], {
            face: '+z', surfaceOffset: 0.0045
        });

        hudAnchorHost = hudGroup;
    }

    // 5. Primary Hero Assembly: Gimbaled Mech Control Stick (steering_pivot)
    const gimbalBaseGeo = makeLatheProfile([
        [0, 0], [L.rGimbal * 1.38, 0], [L.rGimbal * 1.34, 0.016], [L.rGimbal * 1.15, 0.026], [0, 0.026]
    ], 16);
    const gimbalBase = markNamedPart(makeMesh('stick_gimbal_base', bakeConvexEdgeHighlight(gimbalBaseGeo), matMetal));
    gimbalBase.position.set(L.stickX, L.trayY + L.trayH * 0.5 - 0.006, L.stickZ);
    animGroup.add(gimbalBase);
    gimbalBaseGeo.dispose();

    const bellowsGeo = makeLatheProfile([
        [0, 0], [L.rGimbal * 1.02, 0], [L.rGimbal * 0.78, 0.014], [L.rGimbal * 0.94, 0.028],
        [L.rGimbal * 0.68, 0.042], [L.rGimbal * 0.80, 0.056], [L.rShaft * 1.45, 0.070], [0, 0.070]
    ], 14);
    const bellowsBoot = markNamedPart(makeMesh('stick_rubber_bellows', bellowsGeo, matRubber));
    bellowsBoot.position.set(L.stickX, L.trayY + L.trayH * 0.5 + 0.010, L.stickZ);
    animGroup.add(bellowsBoot);
    bellowsGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gBolt = makeMesh(`gimbal_bolt_${i}`, boltGeo, matBrass);
        gBolt.position.set(L.stickX + Math.cos(ang) * L.rGimbal * 1.20, L.trayY + L.trayH * 0.5 + 0.014, L.stickZ + Math.sin(ang) * L.rGimbal * 1.20);
        animGroup.add(gBolt);
    }

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', animGroup, [L.stickX, L.stickY, L.stickZ], {
        role: 'mech_control_stick', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-18, 18], z: [-22, 22] }
    }));
    const steeringOffset = makeOffsetGroup(steeringPivot, 'steering_offset', { rot: [0.06, 0, 0] });

    // Twin mini hydraulic damper struts hugging the bellows
    for (const [idx, sx] of [-1, 1].entries()) {
        makeStrutBetween(
            `stick_damper_${idx}`,
            [sx * (L.rGimbal * 0.84), 0.012, -0.018],
            [sx * (L.rShaft * 1.65), 0.082, -0.008],
            0.0065, matMetal, { parent: steeringOffset, embed: 0.012 }
        );
    }

    // Contoured ergonomic stick shaft + knurled grip sleeve
    const shaftCurve = [
        [0, 0.02, 0],
        [0, L.stickH * 0.34, 0.012],
        [0, L.stickH * 0.68, 0.006],
        [0, L.stickH * 0.90, -0.008]
    ];
    const shaftMesh = markNamedPart(makeMesh('stick_core_shaft', makeTaperedTube(shaftCurve, [L.rShaft * 1.25, L.rShaft * 1.05, L.rShaft * 1.15, L.rShaft * 1.0], 14, 12), matMetal));
    steeringOffset.add(shaftMesh);

    const gripCurve = [
        [0, L.stickH * 0.28, 0.011],
        [0, L.stickH * 0.52, 0.012],
        [0, L.stickH * 0.76, 0.002]
    ];
    const gripSleeve = markNamedPart(makeMesh('stick_knurled_grip', makeTaperedTube(gripCurve, [L.rShaft * 1.38, L.rShaft * 1.56, L.rShaft * 1.44], 12, 12), matRubber));
    steeringOffset.add(gripSleeve);

    // Sculpted palm rest shelf at bottom of grip
    const palmRest = markNamedPart(makeMesh('stick_palm_rest', bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.018, 0.056, 0.007, 2, 2.4)), matChassis));
    palmRest.position.set(0.008, L.stickH * 0.29, 0.024);
    palmRest.rotation.set(0.14, 0, -0.08);
    steeringOffset.add(palmRest);

    // Chunky Mech Stick Control Head
    const headY = L.stickH * 0.90;
    const stickHead = markNamedPart(makeMesh('stick_control_head', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.068, 0.068, 0.014, 2, 2.5)), matChassis));
    stickHead.position.set(0, headY, -0.008);
    stickHead.rotation.set(0.16, 0, 0);
    steeringOffset.add(stickHead);

    // 4-Way Castle Hat Switch on top face
    const hatStem = makeMesh('stick_hat_stem', makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.014], [0, 0.014]], 8), matMetal);
    hatStem.position.set(-0.006, 0.032, 0.008);
    const hatCap = markNamedPart(makeMesh('stick_castle_hat', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.015, 0.012, 0.011, 8))), matTrim));
    hatCap.position.set(-0.006, 0.044, 0.008);
    stickHead.add(hatStem, hatCap);

    // Flip-Up Missile Fire Safety Guard + Glowing Fire Button
    const safetyPts = [[-0.012, 0], [-0.012, 0.022], [0.012, 0.022], [0.012, 0.006], [0.007, 0.006], [0.007, 0.016], [-0.007, 0.016], [-0.007, 0]];
    const safetyGuard = markNamedPart(makeMesh('stick_safety_guard', bakeConvexEdgeHighlight(makeBeveledExtrude(safetyPts, 0.024, 0.002, { axis: 'z' })), matSafety));
    safetyGuard.position.set(0.014, 0.028, -0.004);
    safetyGuard.rotation.set(-0.32, 0, 0);
    stickHead.add(safetyGuard);

    const fireBtn = markNamedPart(makeMesh('stick_fire_button', makeLatheProfile([[0, 0], [0.0085, 0], [0.0075, 0.011], [0, 0.011]], 10), matGlow));
    fireBtn.position.set(0.014, 0.030, -0.004);
    stickHead.add(fireBtn);

    // Dual-Stage Front Trigger (-Z enemyward face)
    const triggerPts = [[0, 0], [0.014, -0.004], [0.018, -0.026], [0.010, -0.034], [0.003, -0.022], [-0.004, -0.006]];
    const triggerMesh = markNamedPart(makeMesh('stick_front_trigger', bakeConvexEdgeHighlight(makeBeveledExtrude(triggerPts, 0.014, 0.002, { axis: 'x' })), matSafety));
    triggerMesh.position.set(0, -0.014, -0.030);
    triggerMesh.rotation.set(0, Math.PI, 0);
    stickHead.add(triggerMesh);

    // Side Thumb Trim Dial + Spine Status Strip
    const thumbDial = makeMesh('stick_thumb_dial', makeLatheProfile([[0, 0], [0.012, 0], [0.011, 0.010], [0, 0.010]], 10), matBrass);
    thumbDial.rotation.z = Math.PI * 0.5;
    thumbDial.position.set(-0.028, 0.006, 0.012);
    stickHead.add(thumbDial);

    const spineLed = makeMesh('stick_spine_led', makeRoundedBox(0.010, 0.044, 0.008, 0.003, 1, 2.2), matGlow);
    spineLed.position.set(0, L.stickH * 0.56, 0.034);
    steeringOffset.add(spineLed);

    addSocket('hand_r', steeringOffset, [0, L.stickH * 0.56, 0.010], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });

    // 6. Left-Side Mech Throttle Quadrant (lever_pivot)
    const throttleBase = markNamedPart(makeMesh('throttle_quadrant_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.054, 0.168, 0.014, 2, 2.45)), matChassis));
    throttleBase.position.set(L.throttleX, L.trayY + L.trayH * 0.5 + 0.014, L.throttleZ);
    animGroup.add(throttleBase);

    const throttleRail = makeMesh('throttle_detent_rail', makeRecessedPanel(0.048, 0.018, 0.134, 0.009, 0.010, 0.003, { upAxis: '+y' }), matTrim);
    throttleRail.position.set(L.throttleX, L.trayY + L.trayH * 0.5 + 0.038, L.throttleZ);
    animGroup.add(throttleRail);

    const matThrottleScale = makeCanvasDecal('mat_throttle_scale', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 26px monospace';
        const labels = ['MAX', '75%', '50%', 'IDLE'];
        for (let i = 0; i < 4; i++) {
            const y = 44 + i * 58;
            ctx2d.fillStyle = i === 0 ? '#FF9E2C' : '#DCE8F5';
            ctx2d.fillRect(16, y - 10, 52, 8);
            ctx2d.fillText(labels[i], 82, y + 4, 150);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('throttle_scale_plate', throttleBase, matThrottleScale, [0.032, 0.124], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.034, 0]
    });

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.throttleX, L.throttleY, L.throttleZ], {
        role: 'mech_throttle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-34, 24] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.14, 0, 0] });

    for (const [idx, sx] of [-1, 1].entries()) {
        makeStrutBetween(
            `throttle_arm_${idx}`,
            [sx * 0.016, 0.008, 0],
            [sx * 0.022, L.throttleArmLen, 0],
            0.0085, matMetal, { parent: leverOffset, embed: 0.012 }
        );
    }

    const throttleGrip = markNamedPart(makeMesh('throttle_split_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.038, 0.048, 0.013, 2, 2.55)), matRubber));
    throttleGrip.position.set(0, L.throttleArmLen, 0);
    leverOffset.add(throttleGrip);

    const throttleCap = makeMesh('throttle_grip_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.018, 0.042, 0.006, 2, 2.4)), matChassis);
    throttleCap.position.set(0, L.throttleArmLen + 0.016, -0.002);
    leverOffset.add(throttleCap);

    const boostLed = makeMesh('throttle_boost_led', makeRoundedBox(0.016, 0.010, 0.014, 0.003, 1, 2.2), matGlow);
    boostLed.position.set(0.036, L.throttleArmLen + 0.018, 0.012);
    leverOffset.add(boostLed);

    const thumbToggle = makeMesh('throttle_thumb_switch', makeRoundedBox(0.014, 0.016, 0.016, 0.004, 1, 2.2), matSafety);
    thumbToggle.position.set(0.058, L.throttleArmLen + 0.002, 0.004);
    leverOffset.add(thumbToggle);

    addSocket('hand_l', leverOffset, [0, L.throttleArmLen, 0], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });

    // 7. Right-Side Auxiliary Toggle Bank & Emergency Eject Handle
    const auxX = L.consoleW * 0.34;
    const auxBank = markNamedPart(makeMesh('aux_switch_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.106, 0.032, 0.136, 0.010, 2, 2.4)), matChassis));
    auxBank.position.set(auxX, L.trayY + L.trayH * 0.5 + 0.008, L.trayZ - 0.02);
    animGroup.add(auxBank);

    const toggleGeo = makeLatheProfile([[0, 0], [0.006, 0], [0.0035, 0.018], [0.0065, 0.024], [0, 0.024]], 8);
    for (let i = 0; i < 3; i++) {
        const tz = L.trayZ - 0.062 + i * 0.038;
        const tog = makeMesh(`aux_toggle_${i}`, toggleGeo, i === 0 ? matSafety : matBrass);
        tog.position.set(auxX - 0.018, L.trayY + L.trayH * 0.5 + 0.022, tz);
        tog.rotation.set(i === 1 ? -0.28 : 0.24, 0, 0);
        animGroup.add(tog);
    }
    toggleGeo.dispose();

    const ejectCurve = [
        [auxX + 0.022, L.trayY + L.trayH * 0.5 + 0.018, L.trayZ + 0.024],
        [auxX + 0.022, L.trayY + L.trayH * 0.5 + 0.048, L.trayZ + 0.028],
        [auxX + 0.022, L.trayY + L.trayH * 0.5 + 0.048, L.trayZ - 0.028],
        [auxX + 0.022, L.trayY + L.trayH * 0.5 + 0.018, L.trayZ - 0.024]
    ];
    const ejectHandle = markNamedPart(makeMesh('emergency_eject_handle', makeTaperedTube(ejectCurve, 0.0075, 14, 8), matSafety));
    animGroup.add(ejectHandle);

    boltGeo.dispose();

    // 8. Standard FPS Rig Sockets & Cockpit Analytical Collider
    addSocket('hud_anchor', hudAnchorHost, [0, L.hasHudCombiner ? 0.14 : -0.06, L.hasHudCombiner ? -0.01 : -0.52], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_mech_control_stick', type: 'box', parentNode: animGroup, layer: 'cockpit' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
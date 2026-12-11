// Asset: space_signal_beacon | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'space_signal_beacon',
    name: 'Space Signal Beacon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'signal_beacon'],
    sceneTags: ['space', 'beacon', 'signal', 'comms', 'radar', 'scifi', 'machinery', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_navy', 'mars_rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.35, step: 0.05 },
        vaneCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSolarPanels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Relay Standard', values: { colorway: 'orbital_white', accentColor: '', mastHeight: 1.0, vaneCount: 4, hasSolarPanels: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Drop Probe', values: { colorway: 'deep_space_navy', accentColor: '', mastHeight: 0.8, vaneCount: 3, hasSolarPanels: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Range Mars Array', values: { colorway: 'mars_rescue_orange', accentColor: '', mastHeight: 1.3, vaneCount: 6, hasSolarPanels: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Distress Pulse', values: { colorway: 'orbital_white', accentColor: '#00E5FF', mastHeight: 1.05, vaneCount: 4, hasSolarPanels: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Mast No-Solar', values: { colorway: 'mars_rescue_orange', accentColor: '#FF9E2C', mastHeight: 1.15, vaneCount: 5, hasSolarPanels: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_cargo_rover', 'lunar_solar_generator', 'deep_space_comm_dish', 'planetary_drill_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_navy', 'mars_rescue_orange'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 0.8, 1.35, 1.0);
    const vaneCount = clampInt(options.vaneCount, 3, 6, 4);
    const hasSolarPanels = options.hasSolarPanels !== undefined ? Boolean(options.hasSolarPanels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, vaneCount, hasSolarPanels, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#E8EEF4', frame: '#363F4D', rotor: '#D4A24C', base: '#252A34', glow: '#00E5FF', stripe: '#E05A2B' },
        deep_space_navy: { primary: '#2F486E', frame: '#232B38', rotor: '#B8C4D0', base: '#1E222B', glow: '#FF3B6B', stripe: '#D4A24C' },
        mars_rescue_orange: { primary: '#D9642E', frame: '#3A414A', rotor: '#E2B45A', base: '#282B30', glow: '#FF9E2C', stripe: '#F4F7FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const mastLen = 0.62 * S * mastHeight;
    const baseH = 0.16 * S;
    const chassisH = 0.58 * S;
    const chassisY = baseH + chassisH * 0.5 - 0.01 * S;
    const chassisTopY = baseH + chassisH - 0.01 * S;
    const rotorY = chassisTopY - 0.02 * S + mastLen;
    const lanternBotY = rotorY + 0.14 * S;
    const lanternH = 0.34 * S;

    const L = strictLayout({
        S,
        mastHeight,
        vaneCount,
        hasSolarPanels,
        rBase: 0.54 * S,
        baseH,
        rFoot: 0.72 * S,
        chassisW: 0.62 * S,
        chassisH,
        chassisD: 0.56 * S,
        chassisY,
        chassisTopY,
        mastBotY: chassisTopY - 0.02 * S,
        mastLen,
        rMast: 0.115 * S,
        rotorY,
        rRotorHub: 0.165 * S,
        rRotorRing: 0.42 * S,
        lanternBotY,
        lanternH,
        rLantern: 0.18 * S,
        coreY: lanternBotY + lanternH * 0.5,
        rCore: 0.088 * S,
        finialY: lanternBotY + lanternH,
        rFinialCap: 0.145 * S
    });

    const matBase = makeMat('mat_beacon_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matPrimary = makeMat('mat_beacon_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_beacon_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_beacon_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorFrame = makeMat('mat_beacon_rotor_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.65, 1.55] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_primary) matByName.mat_beacon_primary.color.set(p.primary);
        if (matByName.mat_beacon_frame) matByName.mat_beacon_frame.color.set(p.frame);
        if (matByName.mat_beacon_rotor_frame) matByName.mat_beacon_rotor_frame.color.set(p.frame);
        if (matByName.mat_beacon_rotor) matByName.mat_beacon_rotor.color.set(p.rotor);
        if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.rotor);
        if (matByName.mat_beacon_base) matByName.mat_beacon_base.color.set(p.base);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.35);
            setNightEmissive(matByName.mat_beacon_core, g, 1.55);
        }
    });

    const basePlinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.52],
        [L.rBase * 0.90, L.baseH],
        [0, L.baseH]
    ], 8);
    const basePlinth = markNamedPart(makeMesh('beacon_base_plinth', bakeConvexEdgeHighlight(basePlinthGeo), matBase));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const baseTrimGeo = makeLatheProfile([
        [0, L.baseH - 0.01 * S],
        [L.rBase * 0.84, L.baseH - 0.01 * S],
        [L.rBase * 0.80, L.baseH + 0.032 * S],
        [0, L.baseH + 0.032 * S]
    ], 8);
    animGroup.add(makeMesh('beacon_base_collar', baseTrimGeo, matFrame));
    baseTrimGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.13 * S, 0.045 * S],
        [0.095 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 10);
    const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const pad = makeMesh(`beacon_footpad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(sx * L.rFoot, 0, sz * L.rFoot);
        animGroup.add(pad);

        makeStrutBetween(
            `beacon_outrigger_strut_${i + 1}`,
            [sx * 0.25 * S, L.baseH + 0.24 * S, sz * 0.25 * S],
            [sx * (L.rFoot - 0.02 * S), 0.045 * S, sz * (L.rFoot - 0.02 * S)],
            [0.052 * S, 0.042 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `beacon_outrigger_brace_${i + 1}`,
            [sx * (L.rBase * 0.88), L.baseH * 0.45, sz * (L.rBase * 0.88)],
            [sx * (L.rFoot - 0.05 * S), 0.05 * S, sz * (L.rFoot - 0.05 * S)],
            0.026 * S,
            matBrass,
            { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`beacon_plinth_bolt_${b + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(a) * L.rBase * 0.78, L.baseH + 0.012 * S, Math.cos(a) * L.rBase * 0.78);
        bolt.rotation.y = a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const chassis = markNamedPart(makeMesh(
        'beacon_core_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.045 * S, 2, 2.45, 0.92)),
        matPrimary
    ));
    chassis.position.set(0, L.chassisY, 0);
    animGroup.add(chassis);

    const chassisCrownGeo = makeRoundedBox(L.chassisW * 0.84, 0.06 * S, L.chassisD * 0.84, 0.02 * S, 2, 2.5);
    const chassisCrown = makeMesh('beacon_chassis_crown', chassisCrownGeo, matFrame);
    chassisCrown.position.set(0, L.chassisTopY + 0.015 * S, 0);
    animGroup.add(chassisCrown);
    chassisCrownGeo.dispose();

    const consoleBayGeo = makeRecessedPanel(0.36 * S, 0.28 * S, 0.055 * S, 0.032 * S, 0.024 * S, 0.008 * S, { face: '+z' });
    const consoleBay = markNamedPart(makeMesh('beacon_telemetry_console', consoleBayGeo, matFrame));
    consoleBay.position.set(0, L.chassisY + 0.04 * S, L.chassisD * 0.5 + 0.012 * S);
    animGroup.add(consoleBay);
    consoleBayGeo.dispose();

    const matScreen = makeCanvasDecal('mat_beacon_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0,229,255,0.22)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let px = 20; px <= w - 20; px += 8) {
            const t = (px - 20) / (w - 40);
            const amp = Math.sin(t * Math.PI) * 52;
            const py = h * 0.54 + Math.sin(t * Math.PI * 6) * amp;
            if (px === 20) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TX 1420.4 MHz', 22, 42, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SIGNAL LOCK · OK', 22, h - 22, w - 44);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('beacon_telemetry_screen', consoleBay, matScreen, [0.28 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 2; i++) {
        const led = makeMesh(`beacon_console_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set((-0.09 + i * 0.06) * S, L.chassisY - 0.14 * S, L.chassisD * 0.5 + 0.014 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const rearPackGeo = makeRoundedBox(0.42 * S, 0.40 * S, 0.09 * S, 0.02 * S, 2, 2.5);
    const rearPack = makeMesh('beacon_rear_radiator_pack', rearPackGeo, matFrame);
    rearPack.position.set(0, L.chassisY, -L.chassisD * 0.5 - 0.03 * S);
    animGroup.add(rearPack);
    rearPackGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`beacon_cooling_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.chassisY - 0.11 * S + f * 0.072 * S, -L.chassisD * 0.5 - 0.08 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matHazard = makeCanvasDecal('mat_beacon_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 22, h);
            ctx2d.lineTo(sx + 22 + h * 0.35, h * 0.65);
            ctx2d.lineTo(sx + h * 0.35, h * 0.65);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RF-09 BEACON', 24, 58, w - 48);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('beacon_rear_stencil', chassis, matHazard, [0.28 * S, 0.11 * S], {
        face: '-z', offsetUV: [0, 0.19 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.032 * S],
        [0.078 * S, 0.032 * S],
        [0.078 * S, 0.105 * S],
        [0, 0.105 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`beacon_power_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.5 - 0.015 * S), L.chassisY - 0.10 * S, 0);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    const auxBox = markNamedPart(makeMesh('beacon_aux_transponder_box', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.02 * S, 2, 2.5), matFrame));
    auxBox.position.set(L.chassisW * 0.5 + 0.04 * S, L.baseH + 0.14 * S, -0.22 * S);
    animGroup.add(auxBox);

    const whipGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.022 * S, 0.06 * S],
        [0.010 * S, 0.44 * S],
        [0.018 * S, 0.47 * S],
        [0, 0.49 * S]
    ], 8);
    const whip = makeMesh('beacon_aux_whip_antenna', whipGeo, matBrass);
    whip.position.set(L.chassisW * 0.5 + 0.06 * S, L.baseH + 0.24 * S, -0.24 * S);
    animGroup.add(whip);
    whipGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [L.chassisW * 0.5 + 0.02 * S, L.baseH + 0.14 * S, -0.22 * S],
        [L.chassisW * 0.5 + 0.09 * S, L.baseH + 0.22 * S, -0.10 * S],
        [L.chassisW * 0.46, L.chassisY + 0.08 * S, -0.06 * S]
    ], 0.020 * S, 12, 8, { capEnds: true });
    animGroup.add(makeMesh('beacon_aux_conduit', conduitGeo, matBase));
    conduitGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.18, 0],
        [L.rMast * 1.18, L.mastLen * 0.22],
        [L.rMast, L.mastLen * 0.26],
        [L.rMast, L.mastLen * 0.88],
        [L.rMast * 0.82, L.mastLen + 0.16 * S],
        [0, L.mastLen + 0.16 * S]
    ], 14);
    const mast = markNamedPart(makeMesh('beacon_telescoping_mast', mastGeo, matFrame));
    mast.position.set(0, L.mastBotY, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const mastCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.32, 0],
        [L.rMast * 1.32, 0.055 * S],
        [L.rMast * 1.12, 0.07 * S],
        [0, 0.07 * S]
    ], 14);
    for (let c = 0; c < 2; c++) {
        const collar = makeMesh(`beacon_mast_collar_${c + 1}`, mastCollarGeo, matBrass);
        collar.position.set(0, L.mastBotY + (0.14 + c * 0.48) * L.mastLen, 0);
        animGroup.add(collar);
    }
    mastCollarGeo.dispose();

    const ribGeo = makeRoundedBox(0.036 * S, L.mastLen * 0.65, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const a = (r / 3) * Math.PI * 2;
        const rib = makeMesh(`beacon_mast_rib_${r + 1}`, ribGeo, matPrimary);
        rib.position.set(Math.sin(a) * L.rMast * 0.96, L.mastBotY + L.mastLen * 0.42, Math.cos(a) * L.rMast * 0.96);
        rib.rotation.y = a;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    if (hasSolarPanels) {
        const matSolarCell = makeCanvasDecal('mat_beacon_solar_cell', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#102446';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6FA8DC';
            ctx2d.lineWidth = 4;
            for (let gx = 0; gx <= w; gx += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            for (let gy = 0; gy <= h; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath(); ctx2d.moveTo(0, h * 0.5); ctx2d.lineTo(w, h * 0.5); ctx2d.stroke();
        }, { width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.32 });

        const panelW = 0.46 * S;
        const panelD = 0.34 * S;
        const panelThick = 0.032 * S;
        const tiltRad = 0.42;
        const hingeY = L.chassisY + 0.09 * S;

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.chassisW * 0.5 + 0.02 * S);
            const bracket = makeMesh(`beacon_solar_bracket_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, 2.5), matFrame);
            bracket.position.set(hingeX - sgn * 0.015 * S, hingeY, 0);
            animGroup.add(bracket);

            const panelGeo = makeRecessedPanel(panelW, panelThick, panelD, 0.028 * S, 0.012 * S, 0.006 * S, { face: '+y' });
            const panel = markNamedPart(makeMesh(`beacon_solar_panel_${side}`, panelGeo, matFrame));
            const cx = hingeX + sgn * (panelW * 0.5 * Math.cos(tiltRad) + 0.01 * S);
            const cy = hingeY + panelW * 0.5 * Math.sin(tiltRad);
            panel.position.set(cx, cy, 0);
            panel.rotation.z = sgn * tiltRad;
            animGroup.add(panel);
            panelGeo.dispose();

            mountSurfaceDecal(`beacon_solar_cells_${side}`, panel, matSolarCell, [panelW * 0.84, panelD * 0.82], {
                face: '+y', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
            });

            makeStrutBetween(
                `beacon_solar_strut_${side}`,
                [sgn * (L.chassisW * 0.48), L.chassisY - 0.04 * S, 0],
                [cx, cy - 0.01 * S, 0],
                0.018 * S,
                matBrass,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rRotorHub * 0.88, -0.095 * S],
        [L.rRotorHub, -0.06 * S],
        [L.rRotorHub, 0.06 * S],
        [L.rRotorHub * 0.88, 0.095 * S],
        [0, 0.095 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_hub', hubGeo, matRotorFrame)));
    hubGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRotorRing, 0.024 * S, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_gyro_ring', ringGeo, matRotor)));
    ringGeo.dispose();

    const vanePts = [
        [0, -0.055 * S],
        [L.rRotorRing - L.rRotorHub * 0.65, -0.032 * S],
        [L.rRotorRing - L.rRotorHub * 0.65, 0.032 * S],
        [0, 0.055 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const tipGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.024 * S, -0.055 * S],
        [0.024 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 8);
    for (let v = 0; v < vaneCount; v++) {
        const ang = (v / vaneCount) * Math.PI * 2;
        const vaneArm = makeMesh(`beacon_emitter_vane_${v + 1}`, vaneGeo, matRotorFrame);
        vaneArm.rotation.y = ang;
        vaneArm.position.set(Math.cos(ang) * L.rRotorHub * 0.72, 0, -Math.sin(ang) * L.rRotorHub * 0.72);
        rotorPivot.add(vaneArm);

        const tip = makeMesh(`beacon_vane_dipole_${v + 1}`, tipGeo, matRotor);
        tip.position.set(Math.cos(ang) * L.rRotorRing, 0.035 * S, -Math.sin(ang) * L.rRotorRing);
        rotorPivot.add(tip);
    }
    vaneGeo.dispose();
    tipGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 1.06, 0],
        [L.rLantern * 1.06, 0.045 * S],
        [L.rLantern * 0.88, 0.065 * S],
        [0, 0.065 * S]
    ], 14);
    const lanternBase = makeMesh('beacon_lantern_base', lanternBaseGeo, matFrame);
    lanternBase.position.set(0, L.lanternBotY - 0.02 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.03 * S, 0.03 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.9 }
    }));
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 1);
    rawCoreGeo.scale(1.0, 1.35, 1.0);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    corePivot.add(markNamedPart(makeMesh('beacon_signal_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.012 * S, 6, 16);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('beacon_core_coil_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 0.92, 0],
        [L.rLantern, L.lanternH * 0.16],
        [L.rLantern, L.lanternH * 0.82],
        [L.rLantern * 0.82, L.lanternH],
        [0, L.lanternH]
    ], 16);
    const lanternDome = markNamedPart(makeMesh('beacon_lantern_glass', domeGeo, matGlass, false));
    lanternDome.position.set(0, L.lanternBotY + 0.02 * S, 0);
    animGroup.add(lanternDome);
    domeGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + Math.PI / 6;
        const rCage = L.rLantern + 0.016 * S;
        makeStrutBetween(
            `beacon_lantern_cage_strut_${k + 1}`,
            [Math.sin(a) * rCage, L.lanternBotY + 0.02 * S, Math.cos(a) * rCage],
            [Math.sin(a) * (L.rFinialCap + 0.01 * S), L.finialY + 0.03 * S, Math.cos(a) * (L.rFinialCap + 0.01 * S)],
            0.014 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 0.96, 0],
        [L.rLantern * 0.96, 0.038 * S],
        [L.rFinialCap, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    const finialCap = markNamedPart(makeMesh('beacon_finial_cap', finialGeo, matPrimary));
    finialCap.position.set(0, L.finialY, 0);
    animGroup.add(finialCap);
    finialGeo.dispose();

    const matTopEmblem = makeCanvasDecal('mat_beacon_top_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = pal.rotor;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('beacon_top_emblem', finialCap, matTopEmblem, [L.rFinialCap * 1.5, L.rFinialCap * 1.5], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const spikeGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.026 * S, 0.06 * S],
        [0.010 * S, 0.28 * S],
        [0.020 * S, 0.31 * S],
        [0, 0.34 * S]
    ], 10);
    const spike = markNamedPart(makeMesh('beacon_top_transponder_spike', spikeGeo, matBrass));
    spike.position.set(0, L.finialY + 0.065 * S, 0);
    animGroup.add(spike);
    spikeGeo.dispose();

    addSocket('port_a', animGroup, [-(L.chassisW * 0.5 + 0.09 * S), L.chassisY - 0.10 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.5 + 0.09 * S, L.chassisY - 0.10 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_signal_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, chassis], { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mast, rotorPivot, lanternDome, finialCap, spike], { name: 'col_beacon_mast', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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
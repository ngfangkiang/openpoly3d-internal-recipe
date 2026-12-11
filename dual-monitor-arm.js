// Asset: dual_monitor_arm | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Articulated dual gas-spring monitor arm with C-clamp USB hub / grommet base & optional frameless displays.

export const meta = {
    id: 'dual_monitor_arm',
    name: 'Dual Monitor Arm',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_mount', 'articulated_arm', 'cable_management', 'vesa_mount'],
    sceneTags: ['monitor_arm', 'dual_monitor', 'office', 'tech', 'workstation', 'ergonomic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_silver', options: ['space_silver', 'matte_obsidian', 'studio_titanium'] },
        armSpan: { type: 'number', group: 'proportion', default: 0.76, min: 0.58, max: 0.96, step: 0.06 },
        mountStyle: { type: 'select', group: 'structure', default: 'c_clamp_usb', options: ['c_clamp_usb', 'grommet_minimal'] },
        hasMonitors: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Space Silver Dual Cockpit',
            values: { colorway: 'space_silver', armSpan: 0.76, mountStyle: 'c_clamp_usb', hasMonitors: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare VESA Mount',
            values: { colorway: 'matte_obsidian', armSpan: 0.58, mountStyle: 'grommet_minimal', hasMonitors: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Studio Extended',
            values: { colorway: 'studio_titanium', armSpan: 0.96, mountStyle: 'c_clamp_usb', hasMonitors: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Bias-Lit Workstation',
            values: { colorway: 'matte_obsidian', armSpan: 0.82, mountStyle: 'c_clamp_usb', hasMonitors: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Grommet Portrait Showcase',
            values: { colorway: 'space_silver', armSpan: 0.70, mountStyle: 'grommet_minimal', hasMonitors: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_standing_desk', 'ultrawide_curved_monitor', 'mechanical_keyboard_dock', 'usb_c_desk_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_silver', 'matte_obsidian', 'studio_titanium'], 'space_silver');
    const armSpan = clamp(options.armSpan, 0.58, 0.96, 0.76);
    const mountStyle = pick(options.mountStyle, ['c_clamp_usb', 'grommet_minimal'], 'c_clamp_usb');
    const hasMonitors = options.hasMonitors !== undefined ? Boolean(options.hasMonitors) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, armSpan, mountStyle, hasMonitors, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        space_silver: { body: '#C4CCD6', hardware: '#D8E0E8', trim: '#2E343D', accent: '#2F6FD6', glow: '#00E5FF', screenBg: '#101826' },
        matte_obsidian: { body: '#2D323B', hardware: '#6C7582', trim: '#1C2026', accent: '#C93B4B', glow: '#00E5FF', screenBg: '#0E131D' },
        studio_titanium: { body: '#7C8592', hardware: '#C8B088', trim: '#2A2F38', accent: '#D4A24C', glow: '#FF9E2C', screenBg: '#121822' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_silver;
    const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

    const L = strictLayout({
        S,
        baseW: 0.145 * S,
        baseD: 0.135 * S,
        baseH: 0.044 * S,
        baseZ: -0.14 * S,
        rPole: 0.022 * S,
        poleH: 0.355 * S,
        hubY: 0.255 * S,
        hubHalfW: 0.048 * S,
        rKnuckle: 0.020 * S,
        lowerLen: armSpan * 0.22 * S,
        lowerH: 0.036 * S,
        lowerD: 0.034 * S,
        elbowRise: 0.024 * S,
        upperLen: armSpan * 0.25 * S,
        upperRise: (0.145 + openAmount * 0.045) * S,
        upperH: 0.040 * S,
        upperD: 0.032 * S,
        vesaW: 0.112 * S,
        vesaH: 0.112 * S,
        vesaD: 0.014 * S,
        monW: clamp(armSpan * 0.70, 0.42, 0.56, 0.53) * S,
        monH: clamp(armSpan * 0.41, 0.25, 0.33, 0.31) * S,
        monD: 0.022 * S,
        yawBase: 0.78 - openAmount * 0.24,
        yawUpperNet: 0.68 - openAmount * 0.20,
        toeIn: 0.16 - openAmount * 0.06
    });

    const matBody = makeMat('mat_arm_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matHardware = makeMat('mat_arm_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_arm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_arm_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.40, metalness: 0.22
    });
    const matGlow = makeMat('mat_arm_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const makeMonitorDecal = (decalName, mode) => makeCanvasDecal(decalName, (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1B2538';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FF5F56';
        ctx.beginPath(); ctx.arc(24, 23, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFBD2E';
        ctx.beginPath(); ctx.arc(46, 23, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27C93F';
        ctx.beginPath(); ctx.arc(68, 23, 7, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#9FB3CE';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(mode === 'left' ? 'OPENPOLY STUDIO · 3D VIEWPORT' : 'TELEMETRY · BUILD PIPELINE', 94, 29, w - 114);

        if (mode === 'left') {
            ctx.fillStyle = '#152033';
            ctx.fillRect(16, 62, 138, h - 78);
            for (let i = 0; i < 8; i++) {
                ctx.fillStyle = i === 1 ? '#2F6FD6' : '#26354D';
                ctx.fillRect(26, 78 + i * 38, 118, 24);
                ctx.fillStyle = '#D8E6F8';
                ctx.font = '13px monospace';
                ctx.fillText(`NODE_0${i + 1}`, 34, 95 + i * 38, 102);
            }
            ctx.fillStyle = '#0D1422';
            ctx.fillRect(168, 62, w - 184, h - 78);
            ctx.strokeStyle = '#1F3554';
            ctx.lineWidth = 1.5;
            for (let gx = 190; gx < w - 20; gx += 32) {
                ctx.beginPath(); ctx.moveTo(gx, 66); ctx.lineTo(gx, h - 20); ctx.stroke();
            }
            for (let gy = 84; gy < h - 20; gy += 32) {
                ctx.beginPath(); ctx.moveTo(172, gy); ctx.lineTo(w - 20, gy); ctx.stroke();
            }
            ctx.strokeStyle = '#00E5FF';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(335, 135); ctx.lineTo(425, 185); ctx.lineTo(425, 290);
            ctx.lineTo(335, 340); ctx.lineTo(245, 290); ctx.lineTo(245, 185);
            ctx.closePath(); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(335, 135); ctx.lineTo(335, 238); ctx.lineTo(425, 185);
            ctx.moveTo(335, 238); ctx.lineTo(245, 185);
            ctx.moveTo(335, 238); ctx.lineTo(335, 340);
            ctx.stroke();
        } else {
            const bars = [0.68, 0.84, 0.56, 0.92, 0.74, 0.88, 0.64];
            ctx.fillStyle = '#152033';
            ctx.fillRect(16, 62, w - 32, 210);
            bars.forEach((v, i) => {
                const bx = 42 + i * 64;
                const bh = Math.round(v * 145);
                ctx.fillStyle = i === 3 ? '#00E5FF' : '#2F6FD6';
                ctx.fillRect(bx, 248 - bh, 38, bh);
            });
            ctx.fillStyle = '#152033';
            ctx.fillRect(16, 288, w - 32, h - 304);
            ctx.fillStyle = '#8FB8E8';
            ctx.font = 'bold 16px monospace';
            ctx.fillText('FPS: 120.0   TRIS: 8.4K   GPU: 18%', 34, 326, w - 68);
            ctx.fillStyle = '#27C93F';
            ctx.fillRect(34, 346, w - 96, 18);
            ctx.fillStyle = '#D8E6F8';
            ctx.font = '14px monospace';
            ctx.fillText('DUAL LINK SYNC · 4K 144Hz HDR', 34, 396, w - 68);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.52 : 0.14,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.52
    });

    const matScreenL = makeMonitorDecal('mat_screen_left', 'left');
    const matScreenR = makeMonitorDecal('mat_screen_right', 'right');

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_silver;
        if (matByName.mat_arm_body) matByName.mat_arm_body.color.set(p.body);
        if (matByName.mat_arm_hardware) matByName.mat_arm_hardware.color.set(p.hardware);
        if (matByName.mat_arm_trim) matByName.mat_arm_trim.color.set(p.trim);
        if (matByName.mat_arm_accent) matByName.mat_arm_accent.color.set(p.accent);
        if (matByName.mat_arm_glow) {
            matByName.mat_arm_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_arm_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_arm_glow, p.glow, 1.55);
        }
        for (const sKey of ['mat_screen_left', 'mat_screen_right']) {
            if (matByName[sKey]) {
                setDayEmissive(matByName[sKey], '#FFFFFF', 0.14);
                setNightEmissive(matByName[sKey], '#FFFFFF', 0.52);
            }
        }
    });

    const baseGroup = markNamedPart(makeGroup('arm_base_assembly'));
    baseGroup.position.set(0, 0, L.baseZ);
    animGroup.add(baseGroup);

    if (mountStyle === 'c_clamp_usb') {
        const padMesh = makeMesh('base_rubber_pad', makeRoundedBox(L.baseW + 0.008 * S, 0.008 * S, L.baseD + 0.008 * S, 0.004 * S, 1, smooth), matTrim);
        padMesh.position.set(0, 0.004 * S, 0);
        const plinth = markNamedPart(makeMesh('base_clamp_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, smooth)), matBody));
        plinth.position.set(0, 0.008 * S + L.baseH * 0.5, 0);
        baseGroup.add(padMesh, plinth);

        const usbPanel = markNamedPart(makeMesh('base_usb_hub_bay', makeRecessedPanel(L.baseW * 0.72, L.baseH * 0.58, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { face: '+z' }), matTrim));
        usbPanel.position.set(0, 0.008 * S + L.baseH * 0.50, L.baseD * 0.5 - 0.003 * S);
        baseGroup.add(usbPanel);

        for (const px of [-0.028 * S, 0]) {
            const usbPort = makeMesh(px < 0 ? 'hub_usb_a_1' : 'hub_usb_a_2', makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, smooth), matAccent);
            usbPort.position.set(px, 0.008 * S + L.baseH * 0.50, L.baseD * 0.5 + 0.003 * S);
            baseGroup.add(usbPort);
        }
        const usbC = makeMesh('hub_usb_c', makeRoundedBox(0.013 * S, 0.006 * S, 0.008 * S, 0.003 * S, 1, smooth), matHardware);
        usbC.position.set(0.026 * S, 0.008 * S + L.baseH * 0.50, L.baseD * 0.5 + 0.003 * S);
        const statusLed = makeMesh('hub_status_led', makeRoundedBox(0.018 * S, 0.004 * S, 0.006 * S, 0.002 * S, 1, smooth), matGlow, false);
        statusLed.position.set(0, 0.008 * S + L.baseH * 0.84, L.baseD * 0.5 + 0.002 * S);
        baseGroup.add(usbC, statusLed);

        const clampSpine = makeMesh('clamp_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.58, L.baseH * 1.15, 0.028 * S, 0.008 * S, 2, smooth)), matHardware);
        clampSpine.position.set(0, 0.008 * S + L.baseH * 0.58, -L.baseD * 0.5 - 0.006 * S);
        const clampScrewGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.036 * S], [0.024 * S, 0.042 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]], 12);
        const clampScrew = makeMesh('clamp_tension_knob', clampScrewGeo, matTrim);
        clampScrew.position.set(0, 0.008 * S + L.baseH * 0.58, -L.baseD * 0.5 - 0.016 * S);
        clampScrew.rotation.x = -Math.PI * 0.5;
        baseGroup.add(clampSpine, clampScrew);
        clampScrewGeo.dispose();
    } else {
        const grommetGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.010 * S],
            [0.062 * S, 0.018 * S], [0.052 * S, 0.036 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
        ], 18);
        const grommetBase = markNamedPart(makeMesh('base_grommet_flange', grommetGeo, matBody));
        const grommetRingGeo = makeLatheProfile([[0, 0], [0.070 * S, 0], [0.070 * S, 0.008 * S], [0, 0.008 * S]], 18);
        const grommetPad = makeMesh('base_grommet_pad', grommetRingGeo, matTrim);
        const grommetLed = makeMesh('grommet_status_led', makeRoundedBox(0.020 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, smooth), matGlow, false);
        grommetLed.position.set(0, 0.022 * S, 0.056 * S);
        baseGroup.add(grommetPad, grommetBase, grommetLed);
        grommetGeo.dispose();
        grommetRingGeo.dispose();
    }

    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.32, 0], [L.rPole * 1.32, 0.022 * S],
        [L.rPole, 0.030 * S], [L.rPole, L.poleH - 0.016 * S],
        [L.rPole * 1.06, L.poleH - 0.010 * S], [L.rPole * 0.92, L.poleH], [0, L.poleH]
    ], 16);
    const poleMesh = markNamedPart(makeMesh('center_column_pole', poleGeo, matHardware));
    poleMesh.position.set(0, L.baseH * 0.72, 0);
    baseGroup.add(poleMesh);
    poleGeo.dispose();

    const poleCap = makeMesh('column_top_cap', makeRoundedBox(L.rPole * 1.75, 0.012 * S, L.rPole * 1.75, 0.005 * S, 2, smooth), matTrim);
    poleCap.position.set(0, L.baseH * 0.72 + L.poleH + 0.002 * S, 0);
    const rearCableClip = makeMesh('column_rear_cable_clip', makeRoundedBox(0.056 * S, 0.026 * S, 0.044 * S, 0.008 * S, 2, smooth), matTrim);
    rearCableClip.position.set(0, L.hubY - 0.105 * S, -L.rPole - 0.014 * S);
    const rearClipBand = makeMesh('column_clip_accent', makeRoundedBox(0.060 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, smooth), matAccent);
    rearClipBand.position.set(0, L.hubY - 0.105 * S, -L.rPole - 0.028 * S);
    baseGroup.add(poleCap, rearCableClip, rearClipBand);

    const yokeHub = markNamedPart(makeMesh('dual_yoke_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.hubHalfW * 2.15, 0.056 * S, 0.058 * S, 0.014 * S, 2, smooth)), matBody));
    yokeHub.position.set(0, L.hubY, 0);
    const yokeClampBolt = makeMesh('yoke_rear_lock_bolt', makeRoundedBox(0.032 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, smooth), matTrim);
    yokeClampBolt.position.set(0, L.hubY, -0.032 * S);
    baseGroup.add(yokeHub, yokeClampBolt);

    const knuckleGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rKnuckle, -0.024 * S], [L.rKnuckle * 1.06, -0.016 * S],
        [L.rKnuckle * 1.06, 0.016 * S], [L.rKnuckle, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const capAccentGeo = makeLatheProfile([[0, 0], [L.rKnuckle * 0.72, 0], [L.rKnuckle * 0.62, 0.007 * S], [0, 0.007 * S]], 12);

    const armPivots = {};
    const vesaOffsets = {};

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const basePivot = markNamedPart(mountPivotAtLocal(`arm_base_${tag}_pivot`, animGroup, [sgn * L.hubHalfW, L.hubY, L.baseZ], {
            role: 'arm_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-90, 90] }
        }));
        armPivots[tag] = basePivot;
        const baseOff = makeOffsetGroup(basePivot, `arm_base_${tag}_offset`, { rot: [0, sgn * L.yawBase, 0] });

        const hubKnuckle = makeMesh(`hub_knuckle_${tag}`, knuckleGeo, matHardware);
        const hubCap = makeMesh(`hub_knuckle_cap_${tag}`, capAccentGeo, matAccent);
        hubCap.position.set(0, 0.023 * S, 0);
        baseOff.add(hubKnuckle, hubCap);

        const lowerBeam = markNamedPart(makeMesh(`lower_arm_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.lowerLen + 0.018 * S, L.lowerH, L.lowerD, 0.010 * S, 2, smooth)), matBody));
        lowerBeam.position.set(sgn * L.lowerLen * 0.5, 0, 0);
        const lowerTrough = makeMesh(`lower_cable_trough_${tag}`, makeRoundedBox(L.lowerLen * 0.68, 0.014 * S, L.lowerD * 0.74, 0.005 * S, 1, smooth), matTrim);
        lowerTrough.position.set(sgn * L.lowerLen * 0.5, -L.lowerH * 0.5 - 0.004 * S, 0);
        baseOff.add(lowerBeam, lowerTrough);

        const elbowPivot = markNamedPart(mountPivotAtLocal(`arm_elbow_${tag}_pivot`, baseOff, [sgn * L.lowerLen, L.elbowRise, 0], {
            role: 'elbow_swivel', kind: 'rigid_pivot', axes: ['y', 'x'], limitsDeg: { y: [-115, 115], x: [-30, 45] }
        }));
        const elbowOff = makeOffsetGroup(elbowPivot, `arm_elbow_${tag}_offset`, { rot: [0, -sgn * (L.yawBase + L.yawUpperNet), 0] });

        const elbowKnuckle = makeMesh(`elbow_knuckle_${tag}`, knuckleGeo, matHardware);
        elbowKnuckle.position.set(0, -L.elbowRise * 0.35, 0);
        const elbowCap = makeMesh(`elbow_cap_${tag}`, capAccentGeo, matAccent);
        elbowCap.position.set(0, -L.elbowRise * 0.35 + 0.023 * S, 0);
        elbowOff.add(elbowKnuckle, elbowCap);

        const diagLen = Math.hypot(L.upperLen, L.upperRise);
        const pitchAng = Math.atan2(L.upperRise, L.upperLen);
        const upperHousing = markNamedPart(makeMesh(`upper_gas_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(diagLen + 0.016 * S, L.upperH, L.upperD, 0.011 * S, 2, smooth)), matBody));
        upperHousing.position.set(sgn * L.upperLen * 0.5, L.upperRise * 0.5 + 0.008 * S, 0);
        upperHousing.rotation.z = sgn * pitchAng;
        const tensionWindow = makeMesh(`tension_gauge_${tag}`, makeRoundedBox(diagLen * 0.24, 0.008 * S, L.upperD * 0.56, 0.003 * S, 1, smooth), matAccent);
        tensionWindow.position.set(sgn * L.upperLen * 0.42, L.upperRise * 0.42 + L.upperH * 0.5 + 0.006 * S, 0);
        tensionWindow.rotation.z = sgn * pitchAng;
        const upperCableClip = makeMesh(`upper_cable_clip_${tag}`, makeRoundedBox(diagLen * 0.52, 0.014 * S, L.upperD * 0.72, 0.005 * S, 1, smooth), matTrim);
        upperCableClip.position.set(sgn * L.upperLen * 0.52, L.upperRise * 0.52 - L.upperH * 0.5 + 0.002 * S, 0);
        upperCableClip.rotation.z = sgn * pitchAng;
        elbowOff.add(upperHousing, tensionWindow, upperCableClip);

        makeStrutBetween(
            `gas_piston_strut_${tag}`,
            [sgn * 0.018 * S, -0.012 * S, 0],
            [sgn * (L.upperLen - 0.018 * S), L.upperRise - 0.018 * S, 0],
            0.0085 * S, matHardware, { parent: elbowOff, embed: 0.012 * S }
        );

        const vesaPivot = markNamedPart(mountPivotAtLocal(`vesa_head_${tag}_pivot`, elbowOff, [sgn * L.upperLen, L.upperRise, 0], {
            role: 'vesa_tilt', kind: 'rigid_pivot', order: 'YXZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-40, 45], y: [-90, 90], z: [-90, 90] }
        }));
        const portraitRoll = (sgn < 0 && openAmount > 0.65) ? (openAmount - 0.65) * 1.15 : 0;
        const vesaOff = makeOffsetGroup(vesaPivot, `vesa_head_${tag}_offset`, {
            rot: [-0.05 - openAmount * 0.06, sgn * (L.yawUpperNet - L.toeIn), portraitRoll]
        });
        vesaOffsets[tag] = vesaOff;

        const wristKnuckle = makeMesh(`wrist_knuckle_${tag}`, knuckleGeo, matHardware);
        wristKnuckle.scale.set(0.86, 0.78, 0.86);
        const tiltNeck = makeMesh(`vesa_tilt_neck_${tag}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.048 * S, 0.008 * S, 2, smooth), matBody);
        tiltNeck.position.set(0, 0, 0.020 * S);
        const vesaPlate = markNamedPart(makeMesh(`vesa_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.vesaW, L.vesaH, L.vesaD, 0.006 * S, 2, smooth)), matHardware));
        vesaPlate.position.set(0, 0, 0.044 * S);
        const vesaLatch = makeMesh(`vesa_release_latch_${tag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, smooth), matAccent);
        vesaLatch.position.set(0, L.vesaH * 0.5 + 0.004 * S, 0.042 * S);
        vesaOff.add(wristKnuckle, tiltNeck, vesaPlate, vesaLatch);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const screw = makeMesh(`vesa_screw_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, smooth), matTrim);
                screw.position.set(sx * L.vesaW * 0.36, sy * L.vesaH * 0.36, 0.044 * S + (hasMonitors ? -0.005 * S : 0.006 * S));
                vesaOff.add(screw);
            }
        }

        if (hasMonitors) {
            const monZ = 0.044 * S + L.vesaD * 0.5 + L.monD * 0.5 - 0.002 * S;
            const monChassis = markNamedPart(makeMesh(`monitor_chassis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.009 * S, 2, smooth)), matTrim));
            monChassis.position.set(0, 0, monZ);
            const monBezel = makeMesh(`monitor_bezel_${tag}`, makeRecessedPanel(L.monW - 0.006 * S, L.monH - 0.006 * S, 0.010 * S, 0.011 * S, 0.006 * S, 0.003 * S, { face: '+z' }), matTrim);
            monBezel.position.set(0, 0, monZ + L.monD * 0.5 - 0.003 * S);
            const monChin = makeMesh(`monitor_chin_${tag}`, makeRoundedBox(L.monW - 0.010 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, smooth), matBody);
            monChin.position.set(0, -L.monH * 0.5 + 0.007 * S, monZ + L.monD * 0.5 - 0.001 * S);
            const monPowerDot = makeMesh(`monitor_power_led_${tag}`, makeRoundedBox(0.008 * S, 0.003 * S, 0.005 * S, 0.001 * S, 1, smooth), matGlow, false);
            monPowerDot.position.set(L.monW * 0.42, -L.monH * 0.5 + 0.007 * S, monZ + L.monD * 0.5 + 0.003 * S);
            const rearVent = makeMesh(`monitor_rear_vent_${tag}`, makeRecessedPanel(L.monW * 0.56, 0.028 * S, 0.010 * S, 0.006 * S, 0.005 * S, 0.002 * S, { face: '-z' }), matBody);
            rearVent.position.set(0, L.monH * 0.30, monZ - L.monD * 0.5 - 0.001 * S);
            const rearBiasBar = makeMesh(`monitor_bias_led_${tag}`, makeRoundedBox(L.monW * 0.52, 0.010 * S, 0.008 * S, 0.003 * S, 1, smooth), matGlow, false);
            rearBiasBar.position.set(0, L.monH * 0.16, monZ - L.monD * 0.5 - 0.003 * S);
            vesaOff.add(monChassis, monBezel, monChin, monPowerDot, rearVent, rearBiasBar);

            mountSurfaceDecal(
                `monitor_screen_${tag}`,
                monChassis,
                sgn > 0 ? matScreenL : matScreenR,
                [L.monW - 0.032 * S, L.monH - 0.036 * S],
                { face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: vesaOff }
            );
        }
    }

    knuckleGeo.dispose();
    capAccentGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot_l', vesaOffsets.l, [0, 0, 0.052 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('monitor_slot_r', vesaOffsets.r, [0, 0, 0.052 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_arm_base_pole', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider(armPivots.l, { name: 'col_arm_left', type: 'box', parentNode: armPivots.l, layer: 'mechanism' });
    addAutoCollider(armPivots.r, { name: 'col_arm_right', type: 'box', parentNode: armPivots.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
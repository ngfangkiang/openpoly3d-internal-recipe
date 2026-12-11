// Asset: starship_captain_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Starship Bridge Command Chair with Swivel Turntable, Reclining Armored Throne, Prismatic Footrest & Dual Tactical Armrest Consoles

export const meta = {
    id: 'starship_captain_chair',
    name: 'Starship Captain Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['command_seating', 'swivel_turntable', 'recline_backrest', 'prismatic_footrest', 'tactical_console'],
    sceneTags: ['scifi', 'starship', 'captain', 'chair', 'command', 'bridge', 'ergonomic', 'furniture', 'console', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'federation_slate', options: ['federation_slate', 'admiral_gold', 'imperial_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.04 },
        hasHoloArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bridge Command Hero', values: { colorway: 'federation_slate', accentColor: '', seatWidth: 0.78, hasHoloArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Helm Seat', values: { colorway: 'federation_slate', accentColor: '', seatWidth: 0.68, hasHoloArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Admiral Flagship Reclined', values: { colorway: 'admiral_gold', accentColor: '', seatWidth: 0.90, hasHoloArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Red Alert Night Watch', values: { colorway: 'imperial_obsidian', accentColor: '#FF3B6B', seatWidth: 0.80, hasHoloArch: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Fleet Throne', values: { colorway: 'admiral_gold', accentColor: '#00E5FF', seatWidth: 0.84, hasHoloArch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bridge_helm_console', 'holo_tactical_table', 'starship_comms_station', 'captain_ready_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['federation_slate', 'admiral_gold', 'imperial_obsidian'], 'federation_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.68, 0.90, 0.78);
    const hasHoloArch = options.hasHoloArch !== undefined ? Boolean(options.hasHoloArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasHoloArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        federation_slate: {
            shell: '#4B5565',
            upholstery: '#2D3542',
            trim: '#B8C4D0',
            frame: '#2B313B',
            rubber: '#1F242C',
            accent: '#00E5FF',
            screenBg: '#091B28'
        },
        admiral_gold: {
            shell: '#E4E8EE',
            upholstery: '#2A3F5F',
            trim: '#D4A24C',
            frame: '#363E4A',
            rubber: '#232830',
            accent: '#FF9E2C',
            screenBg: '#121D2E'
        },
        imperial_obsidian: {
            shell: '#2B303A',
            upholstery: '#5C222B',
            trim: '#9AA6B5',
            frame: '#1B1F26',
            rubber: '#16191F',
            accent: '#FF3B6B',
            screenBg: '#1E0B12'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.federation_slate;
    const glowHex = resolveHex(accentColor, pal.accent);
    const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.45);
    const wSeat = seatWidth * S;

    const L = strictLayout({
        S,
        seatW: wSeat,
        seatD: 0.56 * S,
        seatTopY: 0.48 * S,
        panY: 0.375 * S,
        panH: 0.095 * S,
        swivelY: 0.33 * S,
        rBase: 0.34 * S,
        baseH: 0.095 * S,
        rCol: 0.088 * S,
        armX: wSeat * 0.5 + 0.055 * S,
        armTopY: 0.675 * S,
        armW: 0.135 * S,
        armD: 0.52 * S,
        consoleW: 0.112 * S,
        consoleD: 0.24 * S,
        reclineY: 0.44 * S,
        reclineZ: -0.23 * S,
        backH: 0.72 * S,
        backW: wSeat * 0.88,
        backD: 0.11 * S,
        headW: wSeat * 0.48,
        headH: 0.20 * S,
        footrestW: wSeat * 0.62,
        footrestH: 0.068 * S,
        footrestD: 0.34 * S,
        footrestStroke: 0.28 * S,
        reclineRad: openAmount * 0.26,
        leverTiltRad: (openAmount - 0.35) * 0.45
    });

    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matUpholstery = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.upholstery, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_chair_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_chair_holo_glass', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalLeft = makeCanvasDecal('decal_chair_helm_l', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('WARP CORE // NAV', 24, 48, w - 48);
        for (let i = 0; i < 4; i++) {
            const bx = 26 + i * 112;
            const bh = 50 + ((i * 37) % 75);
            ctx.fillStyle = 'rgba(255,255,255,0.14)';
            ctx.fillRect(bx, 72, 86, 118);
            ctx.fillStyle = glowHex;
            ctx.fillRect(bx + 6, 184 - bh, 74, bh);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('IMPULSE: 98%  SHIELDS: UP', 24, h - 26, w - 48);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matDecalRight = makeCanvasDecal('decal_chair_tac_r', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const cx = w * 0.32, cy = h * 0.54;
        for (const rad of [28, 56, 84]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - 90, cy); ctx.lineTo(cx + 90, cy);
        ctx.moveTo(cx, cy - 90); ctx.lineTo(cx, cy + 90);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(cx + 34, cy - 28, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TACTICAL', w * 0.58, 66, w * 0.38);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 19px monospace';
        ctx.fillText('PHASER: RDY', w * 0.58, 118, w * 0.38);
        ctx.fillText('TORP:  12/12', w * 0.58, 156, w * 0.38);
        ctx.fillText('COMMS: LOCK', w * 0.58, 194, w * 0.38);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matDecalBack = makeCanvasDecal('decal_chair_fleet_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.72);
        ctx.lineTo(w * 0.24, h * 0.24);
        ctx.lineTo(w * 0.32, h * 0.72);
        ctx.lineTo(w * 0.24, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F0F5FA';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BRIDGE-01', w * 0.38, h * 0.48, w * 0.56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('COMMAND DECK', w * 0.38, h * 0.76, w * 0.56);
    }, {
        width: 256, height: 128, roughness: 0.28, metalness: 0.35, transparent: false
    });

    const matDecalHolo = makeCanvasDecal('decal_chair_holo_hud', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.globalAlpha = 0.75;
        for (let x = 48; x < w - 32; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, h - 24); ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, 62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SECTOR 001 // FLAGSHIP', 26, 46, w - 52);
    }, {
        width: 512, height: 256, roughness: 0.10, metalness: 0.05, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.federation_slate;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.upholstery);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_holo_glass) matByName.mat_chair_holo_glass.color.set(g);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.40);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // ---- 1. Deck-Locked Plinth Base & Hydraulic Pedestal (animGroup) ----
    const baseGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.022 * S],
        [L.rBase * 0.90, 0.055 * S], [L.rBase * 0.68, L.baseH],
        [0, L.baseH]
    ], 16);
    const baseMesh = markNamedPart(makeMesh('chair_deck_plinth', baseGeo, matFrame));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const baseGlowRingGeo = makeLatheProfile([
        [L.rBase * 0.88, 0.044 * S], [L.rBase * 0.92, 0.044 * S],
        [L.rBase * 0.91, 0.056 * S], [L.rBase * 0.87, 0.056 * S]
    ], 16);
    const baseGlowRing = makeMesh('chair_base_glow_ring', baseGlowRingGeo, matGlow, false);
    animGroup.add(baseGlowRing);
    baseGlowRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fx = Math.sin(ang) * (L.rBase * 0.92);
        const fz = Math.cos(ang) * (L.rBase * 0.92);
        const foot = makeMesh(`chair_stabilizer_foot_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.14 * S, 0.014 * S, 2, smoothVal)), matShell);
        foot.position.set(fx, 0.026 * S, fz);
        foot.rotation.y = ang;
        const bolt = makeMesh(`chair_deck_bolt_${i}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
        bolt.position.set(Math.sin(ang) * (L.rBase * 1.02), 0.052 * S, Math.cos(ang) * (L.rBase * 1.02));
        bolt.rotation.y = ang;
        animGroup.add(foot, bolt);
    }

    const colGeo = makeLatheProfile([
        [0, L.baseH - 0.015 * S], [L.rCol * 1.38, L.baseH - 0.015 * S],
        [L.rCol * 1.24, L.baseH + 0.03 * S], [L.rCol * 0.92, L.baseH + 0.045 * S],
        [L.rCol * 1.05, L.baseH + 0.09 * S], [L.rCol * 0.90, L.baseH + 0.135 * S],
        [L.rCol * 1.05, L.baseH + 0.18 * S], [L.rCol * 1.18, L.swivelY + 0.02 * S],
        [0, L.swivelY + 0.02 * S]
    ], 14);
    const colMesh = markNamedPart(makeMesh('chair_pedestal_column', colGeo, matRubber));
    animGroup.add(colMesh);
    colGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.swivelY - 0.032 * S], [L.rCol * 1.55, L.swivelY - 0.032 * S],
        [L.rCol * 1.62, L.swivelY], [L.rCol * 1.48, L.swivelY + 0.024 * S],
        [0, L.swivelY + 0.024 * S]
    ], 14);
    const collarMesh = makeMesh('chair_swivel_collar', collarGeo, matTrim);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const umbilical = makeMesh('chair_power_umbilical', makeTaperedTube([
        [0, 0.03 * S, -L.rBase * 0.82],
        [0, 0.14 * S, -L.rBase * 0.72],
        [0, 0.26 * S, -L.rCol * 1.65],
        [0, L.swivelY + 0.02 * S, -L.rCol * 0.85]
    ], 0.022 * S, 12, 8), matRubber);
    animGroup.add(umbilical);

    // ---- 2. Swivel Turntable & Command Chassis (chair_swivel_pivot) ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('chair_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const localPanY = L.panY - L.swivelY;
    const localSeatTopY = L.seatTopY - L.swivelY;

    const seatPan = markNamedPart(makeMesh('chair_seat_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.96, L.panH, L.seatD * 0.98, 0.024 * S, 2, smoothVal, 1.06)), matShell));
    seatPan.position.set(0, localPanY, 0);
    swivelPivot.add(seatPan);

    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.84, 0.082 * S, L.seatD * 0.88, 0.032 * S, 3, 2.2), matUpholstery));
    seatCushion.position.set(0, localSeatTopY - 0.041 * S, 0.025 * S);
    swivelPivot.add(seatCushion);

    const frontLip = makeMesh('chair_seat_front_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.78, 0.032 * S, 0.045 * S, 0.012 * S, 2, smoothVal)), matTrim);
    frontLip.position.set(0, localPanY + 0.015 * S, L.seatD * 0.48);
    swivelPivot.add(frontLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`chair_thigh_bolster_${tag}`, makeRoundedBox(0.092 * S, 0.095 * S, L.seatD * 0.84, 0.034 * S, 2, 2.25), matUpholstery);
        bolster.position.set(sgn * (L.seatW * 0.43), localSeatTopY - 0.022 * S, 0.01 * S);
        bolster.rotation.z = sgn * 0.22;
        const skirt = makeMesh(`chair_side_fairing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.panH * 0.88, L.seatD * 0.86, 0.014 * S, 2, smoothVal)), matFrame);
        skirt.position.set(sgn * (L.seatW * 0.49), localPanY - 0.005 * S, -0.01 * S);
        swivelPivot.add(bolster, skirt);
    }

    // ---- 3. Prismatic Sliding Footrest / Command Utility Tray ----
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', swivelPivot, [0, localPanY - 0.018 * S, L.seatD * 0.42], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.footrestStroke] }, defaultOpenRatio: openAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_slide_offset', { pos: [0, 0, openAmount * L.footrestStroke] });

    const footTray = markNamedPart(makeMesh('chair_footrest_tray', makeRecessedPanel(L.footrestW, L.footrestH, L.footrestD, 0.022 * S, L.footrestH * 0.65, 0.008 * S, { upAxis: '+y' }), matFrame));
    footTray.position.set(0, 0, -L.footrestD * 0.46);
    const footFront = makeMesh('chair_footrest_front', bakeConvexEdgeHighlight(makeRoundedBox(L.footrestW + 0.02 * S, L.footrestH + 0.012 * S, 0.032 * S, 0.010 * S, 2, smoothVal)), matShell);
    footFront.position.set(0, 0, 0.022 * S);
    const footPad = makeMesh('chair_footrest_grip', makeRoundedBox(L.footrestW * 0.82, 0.016 * S, L.footrestD * 0.42, 0.005 * S, 1, 2.5), matRubber);
    footPad.position.set(0, L.footrestH * 0.46, -0.04 * S);
    const footHandle = makeMesh('chair_footrest_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matTrim);
    footHandle.position.set(0, 0, 0.044 * S);
    footrestOff.add(footTray, footFront, footPad, footHandle);

    // ---- 4. Dual Cantilevered Armrests & Built-In Tactical Consoles ----
    const localArmTopY = L.armTopY - L.swivelY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;

        makeStrutBetween(`chair_arm_strut_rear_${tag}`, [sgn * (L.seatW * 0.44), localPanY, -0.14 * S], [ax, localArmTopY - 0.06 * S, -0.12 * S], [0.026 * S, 0.024 * S], matFrame, { parent: swivelPivot, embed: 0.018 * S });
        makeStrutBetween(`chair_arm_strut_front_${tag}`, [sgn * (L.seatW * 0.44), localPanY, 0.14 * S], [ax, localArmTopY - 0.06 * S, 0.12 * S], [0.024 * S, 0.022 * S], matFrame, { parent: swivelPivot, embed: 0.018 * S });

        const armBody = markNamedPart(makeMesh(`chair_armrest_body_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.105 * S, L.armD, 0.024 * S, 2, smoothVal)), matShell));
        armBody.position.set(ax, localArmTopY - 0.052 * S, 0.02 * S);
        swivelPivot.add(armBody);

        const armGlow = makeMesh(`chair_arm_accent_${tag}`, makeRoundedBox(0.014 * S, 0.016 * S, L.armD * 0.72, 0.005 * S, 1, 2.5), matGlow, false);
        armGlow.position.set(ax + sgn * (L.armW * 0.50), localArmTopY - 0.052 * S, 0.02 * S);
        swivelPivot.add(armGlow);

        const armPad = makeMesh(`chair_armrest_pad_${tag}`, makeRoundedBox(L.armW * 0.86, 0.036 * S, L.armD * 0.46, 0.014 * S, 2, 2.2), matUpholstery);
        armPad.position.set(ax, localArmTopY + 0.008 * S, -0.11 * S);
        swivelPivot.add(armPad);

        const consoleGroup = K.makeGroup(`chair_console_${tag}`);
        consoleGroup.position.set(ax, localArmTopY + 0.004 * S, 0.14 * S);
        consoleGroup.rotation.x = -0.20;
        swivelPivot.add(consoleGroup);

        const consoleBay = markNamedPart(makeMesh(`chair_console_bay_${tag}`, makeRecessedPanel(L.consoleW, 0.032 * S, L.consoleD, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
        consoleGroup.add(consoleBay);

        const screenCarrier = makeMesh(`chair_console_screen_base_${tag}`, makeRoundedBox(L.consoleW - 0.032 * S, 0.012 * S, L.consoleD * 0.58, 0.003 * S, 1, 2.6), matRubber);
        screenCarrier.position.set(0, 0.006 * S, -L.consoleD * 0.14);
        consoleGroup.add(screenCarrier);

        mountSurfaceDecal(`chair_console_decal_${tag}`, screenCarrier, sgn > 0 ? matDecalLeft : matDecalRight, [L.consoleW - 0.036 * S, L.consoleD * 0.54], {
            face: '+y', surfaceOffset: 0.0045 * S
        });

        for (let k = 0; k < 3; k++) {
            const keyBtn = makeMesh(`chair_console_key_${tag}_${k}`, makeRoundedBox(0.020 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), k === 1 ? matGlow : matTrim, false);
            keyBtn.position.set((k - 1) * 0.026 * S, 0.012 * S, L.consoleD * 0.28);
            consoleGroup.add(keyBtn);
        }
    }

    // ---- 5. Right Armrest Articulated Command Lever (lever_pivot) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-L.armX + 0.01 * S, localArmTopY + 0.012 * S, 0.26 * S], {
        role: 'control_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-28, 28] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [L.leverTiltRad, 0, 0] });
    const leverStem = makeMesh('chair_tactical_lever_stem', makeTaperedTube([[0, -0.01 * S, 0], [0, 0.075 * S, 0]], [0.009 * S, 0.007 * S], 6, 8), matTrim);
    const leverGrip = makeMesh('chair_tactical_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.009 * S, 2, 2.3)), matFrame);
    leverGrip.position.set(0, 0.082 * S, 0);
    leverOff.add(leverStem, leverGrip);

    // ---- 6. Reclining High-Back Command Throne (backrest_pivot) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, L.reclineY - L.swivelY, L.reclineZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-24, 6] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, -0.032 * S], [0.044 * S, -0.032 * S], [0.048 * S, 0], [0.044 * S, 0.032 * S], [0, 0.032 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`chair_recline_knuckle_${tag}`, hingeGeo, matTrim);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sgn * (L.backW * 0.50), 0, 0);
        backrestOff.add(knuckle);
    }
    hingeGeo.dispose();

    const backShell = markNamedPart(makeMesh('chair_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.032 * S, 2, smoothVal, 0.88)), matShell));
    backShell.position.set(0, L.backH * 0.48, -0.025 * S);
    backrestOff.add(backShell);

    const lumbarCushion = makeMesh('chair_lumbar_cushion', makeRoundedBox(L.backW * 0.78, L.backH * 0.34, 0.078 * S, 0.030 * S, 3, 2.2), matUpholstery);
    lumbarCushion.position.set(0, L.backH * 0.22, 0.032 * S);
    const thoracicCushion = makeMesh('chair_thoracic_cushion', makeRoundedBox(L.backW * 0.74, L.backH * 0.44, 0.072 * S, 0.028 * S, 3, 2.2), matUpholstery);
    thoracicCushion.position.set(0, L.backH * 0.62, 0.026 * S);
    backrestOff.add(lumbarCushion, thoracicCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`chair_shoulder_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.backH * 0.62, 0.135 * S, 0.024 * S, 2, smoothVal)), matShell);
        wing.position.set(sgn * (L.backW * 0.45), L.backH * 0.52, 0.015 * S);
        wing.rotation.y = -sgn * 0.28;
        const wingPad = makeMesh(`chair_shoulder_pad_${tag}`, makeRoundedBox(0.044 * S, L.backH * 0.50, 0.082 * S, 0.016 * S, 2, 2.2), matUpholstery);
        wingPad.position.set(sgn * (L.backW * 0.41), L.backH * 0.52, 0.045 * S);
        wingPad.rotation.y = -sgn * 0.28;
        backrestOff.add(wing, wingPad);
    }

    const headNeck = makeMesh('chair_headrest_neck', bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.52, 0.085 * S, 0.068 * S, 0.016 * S, 2, smoothVal)), matFrame);
    headNeck.position.set(0, L.backH * 0.96, -0.01 * S);
    const headrest = markNamedPart(makeMesh('chair_headrest_cushion', makeRoundedBox(L.headW, L.headH, 0.105 * S, 0.036 * S, 3, 2.25), matUpholstery));
    headrest.position.set(0, L.backH + L.headH * 0.46, 0.018 * S);
    const headShell = makeMesh('chair_headrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, L.headH * 0.92, 0.064 * S, 0.024 * S, 2, smoothVal)), matShell);
    headShell.position.set(0, L.backH + L.headH * 0.48, -0.022 * S);
    backrestOff.add(headNeck, headrest, headShell);

    const earPodGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.042 * S, 0.008 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`chair_comms_earpod_${tag}`, earPodGeo, matTrim);
        pod.rotation.z = sgn * Math.PI * 0.5;
        pod.position.set(sgn * (L.headW * 0.54), L.backH + L.headH * 0.46, 0.005 * S);
        backrestOff.add(pod);
    }
    earPodGeo.dispose();

    // ---- 7. Back-3/4 Dorsal Spine, Louvers, Cables & Fleet Plaque (-Z) ----
    const rearSpine = markNamedPart(makeMesh('chair_rear_spine_bay', makeRecessedPanel(L.backW * 0.46, L.backH * 0.72, 0.048 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matFrame));
    rearSpine.position.set(0, L.backH * 0.48, -L.backD * 0.52 - 0.012 * S);
    backrestOff.add(rearSpine);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`chair_rear_louver_${i}`, makeRoundedBox(L.backW * 0.34, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim);
        louver.position.set(0, L.backH * (0.24 + i * 0.11), -L.backD * 0.60 - 0.015 * S);
        louver.rotation.x = 0.25;
        backrestOff.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cable = makeMesh(`chair_rear_cable_${tag}`, makeTaperedTube([
            [sgn * (L.backW * 0.28), 0.02 * S, -L.backD * 0.56],
            [sgn * (L.backW * 0.34), L.backH * 0.40, -L.backD * 0.72],
            [sgn * (L.backW * 0.24), L.backH * 0.82, -L.backD * 0.58]
        ], 0.014 * S, 10, 8), matRubber);
        backrestOff.add(cable);
    }

    const rearPlaque = makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.092 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matTrim);
    mountOnBounds(rearPlaque, rearSpine, '-z', 0.002 * S, [0, L.backH * 0.20, 0], backrestOff);
    mountSurfaceDecal('chair_rear_plaque_decal', rearPlaque, matDecalBack, [0.16 * S, 0.076 * S], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    // ---- 8. Optional Asymmetric Overhead Holo-Bridge Arch (hasHoloArch) ----
    if (hasHoloArch) {
        const boomTube = markNamedPart(makeMesh('chair_holo_boom', makeTaperedTube([
            [-L.headW * 0.42, L.backH * 0.86, -0.02 * S],
            [-L.headW * 0.62, L.backH + 0.16 * S, -0.04 * S],
            [-L.headW * 0.44, L.backH + 0.36 * S, 0.04 * S],
            [0.02 * S, L.backH + 0.40 * S, 0.14 * S]
        ], [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S], 16, 10), matFrame));
        backrestOff.add(boomTube);

        const emitterPod = makeMesh('chair_holo_emitter', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.042 * S, 0.085 * S, 0.012 * S, 2, smoothVal)), matTrim);
        emitterPod.position.set(0.02 * S, L.backH + 0.40 * S, 0.14 * S);
        backrestOff.add(emitterPod);

        const emitterLens = makeMesh('chair_holo_lens', makeRoundedBox(0.072 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.4), matGlow, false);
        emitterLens.position.set(0.02 * S, L.backH + 0.376 * S, 0.15 * S);
        backrestOff.add(emitterLens);

        const holoPane = markNamedPart(makeMesh('chair_holo_hud_pane', makeRoundedBox(0.32 * S, 0.15 * S, 0.008 * S, 0.004 * S, 1, 2.5), matGlass, false));
        holoPane.position.set(0.02 * S, L.backH + 0.39 * S, 0.22 * S);
        holoPane.rotation.x = 0.22;
        backrestOff.add(holoPane);

        mountSurfaceDecal('chair_holo_hud_decal', holoPane, matDecalHolo, [0.30 * S, 0.138 * S], {
            face: '+z', surfaceOffset: 0.0045 * S
        });
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', swivelPivot, [0, localSeatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('interior_socket', footrestOff, [0, 0.012 * S, -L.footrestD * 0.36], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cup_slot', swivelPivot, [-L.armX, localArmTopY + 0.012 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([baseMesh, colMesh], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatPan, seatCushion], { name: 'col_chair_seat', type: 'box', parentNode: swivelPivot, layer: 'prop' });
    addAutoCollider([backShell, headrest], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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
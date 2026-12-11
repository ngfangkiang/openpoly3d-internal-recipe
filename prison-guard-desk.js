// Asset: prison_guard_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'prison_guard_desk',
    name: 'Prison Guard Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'security_console', 'surface_placement'],
    sceneTags: ['prison', 'guard_desk', 'security', 'workstation', 'desk', 'furniture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_slate', options: ['steel_slate', 'warden_olive', 'cellblock_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasSecurityRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sector 04 Guard Desk', values: { colorway: 'steel_slate', accentColor: '', widthSpan: 1.50, hasSecurityRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Intake Desk', values: { colorway: 'warden_olive', accentColor: '', widthSpan: 1.25, hasSecurityRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Security Console', values: { colorway: 'steel_slate', accentColor: '#00E5FF', widthSpan: 1.75, hasSecurityRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Watch', values: { colorway: 'warden_olive', accentColor: '#FF9E2C', widthSpan: 1.55, hasSecurityRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cellblock Clerk Desk', values: { colorway: 'cellblock_rust', accentColor: '#FF3B6B', widthSpan: 1.45, hasSecurityRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['prison_cell_door', 'security_swivel_chair', 'cellblock_key_cabinet', 'prison_cctv_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_slate', 'warden_olive', 'cellblock_rust'], 'steel_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSecurityRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_slate: { body: '#4A5666', top: '#2E343D', trim: '#B8C4D0', dark: '#242931', accent: '#D4A24C', wood: '#8C5E38', glow: '#FF9E2C', screen: '#39E58C' },
        warden_olive: { body: '#4E5B49', top: '#313730', trim: '#C6BA98', dark: '#242922', accent: '#C93B4B', wood: '#7D512E', glow: '#FF9E2C', screen: '#56E39F' },
        cellblock_rust: { body: '#5D4C44', top: '#352E2B', trim: '#B0A89E', dark: '#282321', accent: '#E08B36', wood: '#6E4726', glow: '#FF5A36', screen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.052 * S;
    const pedW = 0.44 * S;
    const pedD = deskD - 0.08 * S;
    const kickH = 0.075 * S;
    const pedH = deskH - topThick - kickH;
    const drawerW = pedW - 0.068 * S;
    const drawerD = pedD - 0.065 * S;
    const drawerTopH = 0.145 * S;
    const drawerBotH = 0.255 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, pedW, pedD, kickH, pedH,
        pedX: deskW * 0.5 - pedW * 0.5 - 0.045 * S,
        leftLegX: -deskW * 0.5 + 0.085 * S,
        legFrontZ: deskD * 0.5 - 0.095 * S,
        legRearZ: -deskD * 0.5 + 0.095 * S,
        apronH: 0.105 * S,
        modestyH: 0.44 * S,
        drawerW, drawerD, drawerTopH, drawerBotH,
        drawerStroke: 0.34 * S,
        rLeg: 0.026 * S,
        rFoot: 0.032 * S,
        rMug: 0.038 * S,
        rBeacon: 0.036 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_desk_body', 'primary_surface', {
        color: pal.body, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTop = makeMat('mat_desk_top', 'secondary_trim', {
        color: pal.top, roughness: 0.78, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_desk_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_desk_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: screenHex, roughness: 0.16, metalness: 0.05,
        emissive: screenHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // GUARD POST', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, h * 0.74, w - 40);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12, transparent: false });

    const matLogDecal = makeCanvasDecal('mat_log_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4EFE1';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2C333D';
        ctx.fillRect(16, 18, w - 32, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELLBLOCK ROSTER', w * 0.5, 31, w - 40);
        ctx.strokeStyle = '#9AA3AD';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
            const y = 66 + i * 28;
            ctx.strokeRect(22, y - 9, 14, 14);
            ctx.beginPath();
            ctx.moveTo(46, y);
            ctx.lineTo(w - 22, y);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CLEAR', w * 0.74, h - 22, 80);
    }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0, transparent: false });

    const matCctvDecal = makeCanvasDecal('mat_cctv_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1C19';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2FE08B';
        ctx.lineWidth = 3;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 6); ctx.lineTo(w * 0.5, h - 6);
        ctx.moveTo(6, h * 0.5); ctx.lineTo(w - 6, h * 0.5);
        ctx.stroke();
        const labels = ['CAM-01 BLOCK A', 'CAM-02 YARD', 'CAM-03 GATE', 'CAM-04 HALL'];
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        for (let i = 0; i < 4; i++) {
            const ox = (i % 2) * (w * 0.5) + 14;
            const oy = Math.floor(i / 2) * (h * 0.5) + 12;
            ctx.fillStyle = '#5CF2A8';
            ctx.fillText(labels[i], ox, oy, w * 0.44);
            ctx.strokeStyle = 'rgba(92,242,168,0.35)';
            ctx.lineWidth = 2;
            for (let b = 0; b < 5; b++) {
                ctx.beginPath();
                ctx.moveTo(ox + 20 + b * 36, oy + 32);
                ctx.lineTo(ox + 20 + b * 36, oy + h * 0.42);
                ctx.stroke();
            }
        }
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#39E58C', emissiveIntensity: nightMode ? 1.20 : 0.30,
        dayEmissive: '#39E58C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#39E58C', nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_slate;
        const g = rHex(applied.accentColor, p.glow);
        const s = rHex(applied.accentColor, p.screen);
        if (matByName.mat_desk_body) matByName.mat_desk_body.color.set(p.body);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_dark) matByName.mat_desk_dark.color.set(p.dark);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.28);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(s);
            setDayEmissive(matByName.mat_status_led, s, 0.35);
            setNightEmissive(matByName.mat_status_led, s, 1.45);
        }
        if (matByName.mat_cctv_decal) {
            setDayEmissive(matByName.mat_cctv_decal, s, 0.30);
            setNightEmissive(matByName.mat_cctv_decal, s, 1.20);
        }
    });

    // 1. Primary Reinforced Tabletop + Bumper + Corner Gussets
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth)), matTop));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const topTrimBand = makeMesh('desk_top_trim_band', makeRoundedBox(L.deskW + 0.014 * S, L.topThick * 0.42, L.deskD + 0.014 * S, 0.008 * S, 2, 2.6), matDark);
    topTrimBand.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topTrimBand);

    const blotter = markNamedPart(makeMesh('desk_writing_blotter', makeRoundedBox(L.deskW * 0.44, 0.008 * S, L.deskD * 0.48, 0.004 * S, 1, 2.6), matAccent));
    blotter.position.set(-L.deskW * 0.14, L.deskH + 0.004 * S, 0.07 * S);
    animGroup.add(blotter);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerPlate = makeMesh(`desk_corner_bracket_${tag}`, makeRoundedBox(0.068 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.6), matTrim);
            cornerPlate.position.set(sx * (L.deskW * 0.5 - 0.032 * S), L.deskH + 0.004 * S, sz * (L.deskD * 0.5 - 0.032 * S));
            animGroup.add(cornerPlate);
        }
    }

    // 2. Right-Side Steel Pedestal Cabinet (True Recessed Cavity) + Kickplate
    const pedKick = markNamedPart(makeMesh('pedestal_kickplate', makeRoundedBox(L.pedW - 0.024 * S, L.kickH + 0.012 * S, L.pedD - 0.032 * S, 0.008 * S, 1, 2.6), matDark));
    pedKick.position.set(L.pedX, (L.kickH + 0.012 * S) * 0.5, -0.008 * S);
    animGroup.add(pedKick);

    const pedHousing = markNamedPart(makeMesh('pedestal_housing', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.026 * S, L.pedD * 0.82, 0.008 * S, { upAxis: '+z' }), matBody));
    pedHousing.position.set(L.pedX, L.kickH + L.pedH * 0.5, 0);
    animGroup.add(pedHousing);

    const pedRearLouver = makeMesh('pedestal_rear_louver', makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.52, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDark);
    pedRearLouver.position.set(L.pedX, L.kickH + L.pedH * 0.52, -L.pedD * 0.5 - 0.004 * S);
    animGroup.add(pedRearLouver);

    // 3. Two Articulated Prismatic Steel Drawers (Zeroed Pivots + Offset Groups)
    const topDrawerY = L.kickH + L.pedH - L.drawerTopH * 0.5 - 0.036 * S;
    const botDrawerY = L.kickH + L.drawerBotH * 0.5 + 0.036 * S;

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, topDrawerY, L.pedD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const topBox = markNamedPart(makeMesh('drawer_top_box', makeRecessedPanel(L.drawerW, L.drawerTopH, L.drawerD, 0.018 * S, L.drawerTopH * 0.78, 0.005 * S, { upAxis: '+y' }), matDark));
    topBox.position.set(0, 0, -L.drawerD * 0.5);
    const topFront = makeMesh('drawer_top_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerTopH + 0.014 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBody);
    topFront.position.set(0, 0, 0.010 * S);
    const topPull = makeMesh('drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
    topPull.position.set(0, 0, 0.030 * S);
    const topLock = makeMesh('drawer_top_lock', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8), matAccent);
    topLock.rotation.x = Math.PI * 0.5;
    topLock.position.set(L.drawerW * 0.36, L.drawerTopH * 0.24, 0.022 * S);
    const insideFolder = makeMesh('drawer_incident_folder', makeRoundedBox(L.drawerW * 0.62, 0.014 * S, L.drawerD * 0.55, 0.004 * S, 1, 2.6), matAccent);
    insideFolder.position.set(-0.02 * S, -L.drawerTopH * 0.30, -L.drawerD * 0.45);
    insideFolder.rotation.y = 0.08;
    const keyRing = makeMesh('drawer_key_ring', new THREE.TorusGeometry(0.024 * S, 0.004 * S, 6, 12), matTrim);
    keyRing.rotation.x = Math.PI * 0.5;
    keyRing.position.set(L.drawerW * 0.24, -L.drawerTopH * 0.32, -L.drawerD * 0.28);
    drawerTopOff.add(topBox, topFront, topPull, topLock, insideFolder, keyRing);

    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [L.pedX, botDrawerY, L.pedD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.45
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, openAmount * 0.45 * L.drawerStroke] });
    const botBox = markNamedPart(makeMesh('drawer_bot_box', makeRecessedPanel(L.drawerW, L.drawerBotH, L.drawerD, 0.018 * S, L.drawerBotH * 0.80, 0.005 * S, { upAxis: '+y' }), matDark));
    botBox.position.set(0, 0, -L.drawerD * 0.5);
    const botFront = makeMesh('drawer_bot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerBotH + 0.014 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBody);
    botFront.position.set(0, 0, 0.010 * S);
    const botPull = makeMesh('drawer_bot_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
    botPull.position.set(0, L.drawerBotH * 0.14, 0.030 * S);
    const botLabel = makeMesh('drawer_bot_label_holder', makeRoundedBox(0.088 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTrim);
    botLabel.position.set(0, -L.drawerBotH * 0.14, 0.024 * S);
    drawerBotOff.add(botBox, botFront, botPull, botLabel);

    // 4. Left-Side Heavy Steel Leg Frame, Knee Apron & Rear Modesty Panel
    const kneeW = L.deskW - L.pedW - 0.14 * S;
    const kneeCenterX = -L.pedW * 0.5 - 0.02 * S;
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;

    const kneeApron = markNamedPart(makeMesh('desk_knee_apron', makeRoundedBox(kneeW + 0.08 * S, L.apronH, 0.042 * S, 0.008 * S, 1, 2.6), matBody));
    kneeApron.position.set(kneeCenterX, apronY, L.legFrontZ);
    const leftApron = makeMesh('desk_apron_left', makeRoundedBox(0.046 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.6), matBody);
    leftApron.position.set(L.leftLegX, apronY, 0);
    animGroup.add(kneeApron, leftApron);

    const legH = L.deskH - L.topThick + 0.012 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.032 * S],
        [L.rLeg, 0.044 * S], [L.rLeg, legH], [0, legH]
    ], 10);
    const bootGeo = makeLatheProfile([
        [0, 0], [L.rFoot + 0.004 * S, 0], [L.rFoot + 0.004 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    for (const [tag, lz] of [['f', L.legFrontZ], ['b', L.legRearZ]]) {
        const leg = markNamedPart(makeMesh(`desk_leg_l_${tag}`, legGeo, matDark));
        leg.position.set(L.leftLegX, 0, lz);
        const boot = makeMesh(`desk_leg_foot_l_${tag}`, bootGeo, matTrim);
        boot.position.set(L.leftLegX, 0, lz);
        animGroup.add(leg, boot);
    }
    legGeo.dispose();
    bootGeo.dispose();

    makeStrutBetween('desk_stretcher_left', [L.leftLegX, 0.16 * S, L.legRearZ], [L.leftLegX, 0.16 * S, L.legFrontZ], 0.016 * S, matDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('desk_stretcher_rear', [L.leftLegX, 0.16 * S, L.legRearZ], [L.pedX - L.pedW * 0.45, 0.16 * S, L.legRearZ], 0.018 * S, matDark, { parent: animGroup, embed: 0.022 * S });

    // Rear Modesty Panel (-Z Face) + Mounted Institutional Plaque + Cable Channel
    const modestyY = L.deskH - L.topThick - L.modestyH * 0.5 + 0.006 * S;
    const modestyPanel = markNamedPart(makeMesh('desk_modesty_panel', makeRecessedPanel(kneeW + 0.06 * S, L.modestyH, 0.038 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matBody));
    modestyPanel.position.set(kneeCenterX, modestyY, -L.pedD * 0.5 + 0.020 * S);
    animGroup.add(modestyPanel);

    const plaqueFrame = markNamedPart(makeMesh('desk_front_plaque_frame', makeRoundedBox(Math.min(0.56 * S, kneeW * 0.72), 0.135 * S, 0.016 * S, 0.005 * S, 1, 2.6), matDark));
    mountOnBounds(plaqueFrame, modestyPanel, '-z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('desk_plaque_text', plaqueFrame, matPlaqueDecal, [Math.min(0.52 * S, kneeW * 0.66), 0.115 * S], { face: '-z', surfaceOffset: 0.0045 });

    const rearCableTray = makeMesh('desk_rear_cable_tray', makeRecessedPanel(kneeW * 0.76, 0.078 * S, 0.088 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }), matDark);
    rearCableTray.position.set(kneeCenterX, modestyY + L.modestyH * 0.18, -L.pedD * 0.5 + 0.085 * S);
    animGroup.add(rearCableTray);

    // 5. Desktop Guard Props (Clipboard Logbook, Mug, Key Stand, Baton)
    const clipX = -L.deskW * 0.13, clipZ = 0.08 * S;
    const clipboard = markNamedPart(makeMesh('guard_logbook_board', makeRoundedBox(0.22 * S, 0.014 * S, 0.28 * S, 0.004 * S, 1, 2.6), matWood));
    clipboard.position.set(clipX, L.deskH + 0.015 * S, clipZ);
    clipboard.rotation.y = 0.09;
    animGroup.add(clipboard);
    mountSurfaceDecal('guard_logbook_page', clipboard, matLogDecal, [0.185 * S, 0.235 * S], { face: '+y', surfaceOffset: 0.0045 });

    const clipMetal = makeMesh('guard_clipboard_clip', makeRoundedBox(0.085 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.6), matTrim);
    clipMetal.position.set(clipX + 0.011 * S, L.deskH + 0.026 * S, clipZ - 0.115 * S);
    clipMetal.rotation.y = 0.09;
    animGroup.add(clipMetal);

    const mugX = -L.deskW * 0.36, mugZ = L.deskD * 0.22;
    const mugGeo = makeLatheProfile([
        [0, 0], [L.rMug, 0], [L.rMug * 1.04, 0.092 * S],
        [L.rMug * 0.84, 0.092 * S], [L.rMug * 0.80, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const mug = markNamedPart(makeMesh('guard_coffee_mug', mugGeo, matTrim));
    mug.position.set(mugX, L.deskH - 0.002 * S, mugZ);
    const mugHandle = makeMesh('guard_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 10, Math.PI), matTrim);
    mugHandle.position.set(mugX + L.rMug * 0.96, L.deskH + 0.048 * S, mugZ);
    mugHandle.rotation.z = -Math.PI * 0.5;
    animGroup.add(mug, mugHandle);
    mugGeo.dispose();

    const batonX = L.pedX - 0.02 * S, batonZ = L.deskD * 0.24;
    const batonGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.12 * S], [0.022 * S, 0.13 * S],
        [0.018 * S, 0.145 * S], [0.019 * S, 0.34 * S], [0.014 * S, 0.36 * S], [0, 0.36 * S]
    ], 10);
    const baton = markNamedPart(makeMesh('guard_nightstick', batonGeo, matDark));
    baton.rotation.set(0, 0.28, -Math.PI * 0.5);
    baton.position.set(batonX - 0.17 * S, L.deskH + 0.019 * S, batonZ);
    animGroup.add(baton);
    batonGeo.dispose();

    const keyStandX = L.pedX + 0.06 * S, keyStandZ = -L.deskD * 0.06;
    const keyStandBase = markNamedPart(makeMesh('cell_key_rack_base', makeRoundedBox(0.18 * S, 0.018 * S, 0.09 * S, 0.005 * S, 1, 2.6), matDark));
    keyStandBase.position.set(keyStandX, L.deskH + 0.009 * S, keyStandZ);
    const keyStandBack = makeMesh('cell_key_rack_board', makeRoundedBox(0.17 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.6), matBody);
    keyStandBack.position.set(keyStandX, L.deskH + 0.082 * S, keyStandZ - 0.022 * S);
    keyStandBack.rotation.x = -0.14;
    animGroup.add(keyStandBase, keyStandBack);
    for (let k = -1; k <= 1; k++) {
        const keyTab = makeMesh(`cell_key_tag_${k + 2}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6), matAccent);
        keyTab.position.set(keyStandX + k * 0.046 * S, L.deskH + 0.072 * S, keyStandZ - 0.008 * S);
        animGroup.add(keyTab);
    }

    // 6. Optional Security Console Rig (CCTV Monitors, PA Intercom, Desk Lamp & Alert Beacon)
    if (hasSecurityRig) {
        const riserW = Math.min(0.76 * S, L.deskW * 0.54);
        const riserH = 0.088 * S;
        const riserD = 0.25 * S;
        const riserX = 0.08 * S;
        const riserZ = -L.deskD * 0.28;
        const riserTopY = L.deskH + riserH;

        const riserDeck = markNamedPart(makeMesh('security_riser_deck', makeRoundedBox(riserW, 0.024 * S, riserD, 0.007 * S, 2, 2.5), matDark));
        riserDeck.position.set(riserX, riserTopY - 0.012 * S, riserZ);
        animGroup.add(riserDeck);
        for (const sgn of [-1, 1]) {
            const legPost = makeMesh(`security_riser_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, riserH, riserD - 0.03 * S, 0.006 * S, 1, 2.6), matBody);
            legPost.position.set(riserX + sgn * (riserW * 0.5 - 0.03 * S), L.deskH + riserH * 0.5 - 0.004 * S, riserZ);
            animGroup.add(legPost);
        }

        // Dual Retro CCTV CRT Monitors
        const monW = 0.29 * S, monH = 0.22 * S, monD = 0.20 * S;
        for (const [idx, sgn] of [-1, 1].entries()) {
            const mx = riserX + sgn * (monW * 0.54);
            const my = riserTopY + monH * 0.5 + 0.014 * S;
            const yaw = -sgn * 0.14;
            const monStand = makeMesh(`cctv_stand_${idx + 1}`, makeRoundedBox(0.12 * S, 0.020 * S, 0.12 * S, 0.005 * S, 1, 2.6), matDark);
            monStand.position.set(mx, riserTopY + 0.008 * S, riserZ);
            const monShell = markNamedPart(makeMesh(`cctv_monitor_${idx + 1}`, makeRecessedPanel(monW, monH, monD, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }), matBody));
            monShell.position.set(mx, my, riserZ);
            monShell.rotation.y = yaw;
            const monRearBox = makeMesh(`cctv_crt_back_${idx + 1}`, makeRoundedBox(monW * 0.72, monH * 0.68, 0.068 * S, 0.012 * S, 2, 2.5), matDark);
            monRearBox.position.set(mx - Math.sin(yaw) * (monD * 0.5 + 0.018 * S), my, riserZ - Math.cos(yaw) * (monD * 0.5 + 0.018 * S));
            monRearBox.rotation.y = yaw;
            const ledMesh = makeMesh(`cctv_status_led_${idx + 1}`, makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6), matLed, false);
            ledMesh.position.set(mx + Math.cos(yaw) * (monW * 0.36) + Math.sin(yaw) * (monD * 0.5), my - monH * 0.41, riserZ - Math.sin(yaw) * (monW * 0.36) + Math.cos(yaw) * (monD * 0.5));
            ledMesh.rotation.y = yaw;
            animGroup.add(monStand, monShell, monRearBox, ledMesh);
            mountSurfaceDecal(`cctv_screen_${idx + 1}`, monShell, matCctvDecal, [monW - 0.056 * S, monH - 0.056 * S], { face: '+z', insideRecess: true, recessDepth: 0.022 * S });
        }

        // PA Intercom Box + Gooseneck Mic under Riser
        const paX = riserX - 0.14 * S, paZ = riserZ + 0.06 * S;
        const paBox = markNamedPart(makeMesh('guard_intercom_box', makeRoundedBox(0.16 * S, 0.044 * S, 0.11 * S, 0.007 * S, 1, 2.6), matDark));
        paBox.position.set(paX, L.deskH + 0.022 * S, paZ);
        const paBtn = makeMesh('guard_intercom_ptt', makeRoundedBox(0.042 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6), matAccent);
        paBtn.position.set(paX + 0.036 * S, L.deskH + 0.046 * S, paZ + 0.022 * S);
        const micNeck = makeMesh('guard_intercom_mic_neck', makeTaperedTube([
            [paX - 0.045 * S, L.deskH + 0.040 * S, paZ],
            [paX - 0.055 * S, L.deskH + 0.145 * S, paZ + 0.035 * S],
            [paX - 0.020 * S, L.deskH + 0.205 * S, paZ + 0.095 * S]
        ], 0.007 * S, 10, 6), matTrim);
        const micHead = makeMesh('guard_intercom_mic_head', makeRoundedBox(0.028 * S, 0.024 * S, 0.034 * S, 0.009 * S, 2, 2.4), matDark);
        micHead.position.set(paX - 0.020 * S, L.deskH + 0.205 * S, paZ + 0.102 * S);
        animGroup.add(paBox, paBtn, micNeck, micHead);

        // Caged Amber Alert Beacon on Right Monitor Top
        const bX = riserX + monW * 0.54, bY = riserTopY + monH + 0.016 * S, bZ = riserZ;
        const beaconBase = markNamedPart(makeMesh('alert_beacon_base', new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.28, 0.024 * S, 10), matDark));
        beaconBase.position.set(bX, bY + 0.012 * S, bZ);
        const beaconCore = makeMesh('alert_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.58, L.rBeacon * 0.62, 0.048 * S, 8), matGlow, false);
        beaconCore.position.set(bX, bY + 0.044 * S, bZ);
        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.044 * S],
            [L.rBeacon * 0.72, 0.068 * S], [0, 0.076 * S]
        ], 12);
        const beaconDome = makeMesh('alert_beacon_dome', beaconDomeGeo, matGlass, false);
        beaconDome.position.set(bX, bY + 0.022 * S, bZ);
        animGroup.add(beaconBase, beaconCore, beaconDome);
        beaconDomeGeo.dispose();

        // Articulated Industrial Desk Lamp on Left Rear Corner
        const lx = -L.deskW * 0.38, lz = -L.deskD * 0.26;
        const lampBase = markNamedPart(makeMesh('guard_lamp_base', makeRoundedBox(0.13 * S, 0.026 * S, 0.13 * S, 0.009 * S, 2, 2.5), matDark));
        lampBase.position.set(lx, L.deskH + 0.013 * S, lz);
        animGroup.add(lampBase);
        makeStrutBetween('guard_lamp_arm_low', [lx, L.deskH + 0.022 * S, lz], [lx - 0.04 * S, L.deskH + 0.24 * S, lz - 0.03 * S], 0.010 * S, matTrim, { parent: animGroup });
        makeStrutBetween('guard_lamp_arm_up', [lx - 0.04 * S, L.deskH + 0.24 * S, lz - 0.03 * S], [lx + 0.08 * S, L.deskH + 0.36 * S, lz + 0.09 * S], 0.009 * S, matTrim, { parent: animGroup });
        const shadeGeo = makeLatheProfile([
            [0, 0.088 * S], [0.028 * S, 0.088 * S], [0.080 * S, 0],
            [0.070 * S, 0], [0.022 * S, 0.080 * S], [0, 0.080 * S]
        ], 12);
        const shade = makeMesh('guard_lamp_shade', shadeGeo, matBody);
        shade.position.set(lx + 0.09 * S, L.deskH + 0.29 * S, lz + 0.10 * S);
        shade.rotation.set(0.32, 0, -0.24);
        const bulb = makeMesh('guard_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.096 * S, L.deskH + 0.305 * S, lz + 0.105 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0.08 * S, L.deskH, -L.deskD * 0.28], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [mugX, L.deskH, mugZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerTopOff, { name: 'col_drawer_top', type: 'box', parentNode: drawerTopOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
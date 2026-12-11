// Asset: tactical_field_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ruggedized deployable tactical field operations desk with sliding drawers, hinged gear bay, topo map well, and comms console.
export const meta = {
    id: 'tactical_field_desk',
    name: 'Tactical Field Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_lid', 'surface_placement'],
    sceneTags: ['desk', 'tactical', 'military', 'field_command', 'workstation', 'furniture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_slate'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.20, max: 1.68, step: 0.12 },
        drawerCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasCommsRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Command',
            values: { colorway: 'olive_drab', widthSpan: 1.44, drawerCount: 2, hasCommsRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Recon',
            values: { colorway: 'desert_tan', widthSpan: 1.20, drawerCount: 1, hasCommsRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Arctic Full Ops Open',
            values: { colorway: 'arctic_slate', widthSpan: 1.68, drawerCount: 2, hasCommsRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Ops Briefing',
            values: { colorway: 'olive_drab', widthSpan: 1.44, drawerCount: 1, hasCommsRig: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Map Table',
            values: { colorway: 'desert_tan', widthSpan: 1.56, drawerCount: 2, hasCommsRig: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rugged_field_chair', 'tactical_comms_crate', 'field_map_easel', 'deployable_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
    const widthSpan = clamp(options.widthSpan, 1.20, 1.68, 1.44);
    const drawerCount = clampInt(options.drawerCount, 1, 2, 2);
    const hasCommsRig = options.hasCommsRig !== undefined ? Boolean(options.hasCommsRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerCount, hasCommsRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4A5741', trim: '#2E343B', metal: '#8E99A4', rubber: '#23272C', wood: '#7E5E3E', accent: '#D4A24C', glow: '#FF9E2C', screenBg: '#0E1C18', screenInk: '#39E6A4' },
        desert_tan: { body: '#B39B76', trim: '#463C32', metal: '#9EA7AE', rubber: '#2C2824', wood: '#8B6B46', accent: '#C96F3B', glow: '#FFAE42', screenBg: '#1C1810', screenInk: '#FFB84D' },
        arctic_slate: { body: '#6D7A87', trim: '#2A313A', metal: '#B8C4D0', rubber: '#1F242B', wood: '#665E57', accent: '#4C9ED9', glow: '#00E5FF', screenBg: '#0C1622', screenInk: '#4CE0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.062 * S;
    const apronH = 0.088 * S;
    const pedW = 0.44 * S;
    const drawerH = 0.135 * S;
    const pedH = (drawerCount === 2 ? 0.34 : 0.20) * S;
    const pedD = deskD - 0.14 * S;
    const drawerW = pedW - 0.056 * S;
    const drawerD = pedD - 0.05 * S;

    const L = strictLayout({
        S,
        deskW,
        deskH,
        deskD,
        topThick,
        apronH,
        legH: deskH - topThick + 0.015 * S,
        legX: deskW * 0.5 - 0.085 * S,
        legZ: deskD * 0.5 - 0.085 * S,
        rLegTop: 0.025 * S,
        rLegBot: 0.021 * S,
        rFoot: 0.034 * S,
        pedW,
        pedH,
        pedD,
        pedX: deskW * 0.5 - pedW * 0.5 - 0.095 * S,
        pedY: deskH - topThick - pedH * 0.5 + 0.008 * S,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke: 0.30 * S,
        bayW: 0.38 * S,
        bayD: 0.21 * S,
        bayH: 0.044 * S,
        lidThick: 0.024 * S,
        bayX: deskW * 0.5 - 0.26 * S,
        lidHingeZ: -deskD * 0.5 + 0.065 * S,
        mapW: Math.min(0.64 * S, deskW * 0.46),
        mapD: 0.38 * S,
        mapX: -deskW * 0.16,
        mapZ: 0.12 * S,
        commsW: 0.42 * S,
        commsH: 0.27 * S,
        commsD: 0.17 * S,
        commsX: -deskW * 0.24,
        commsZ: -deskD * 0.5 + 0.135 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_tactical_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.06,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tactical_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_tactical_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_tactical_inlay', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matAccent = makeMat('mat_tactical_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.54, metalness: 0.18
    });
    const matGlow = makeMat('mat_tactical_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matMapDecal = makeCanvasDecal('decal_tactical_map', (ctx, w, h) => {
        ctx.fillStyle = '#D9CFAF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(72, 92, 68, 0.28)';
        ctx.lineWidth = 2;
        const step = 48;
        for (let gx = step; gx < w; gx += step) {
            ctx.beginPath(); ctx.moveTo(gx, 14); ctx.lineTo(gx, h - 14); ctx.stroke();
        }
        for (let gy = step; gy < h; gy += step) {
            ctx.beginPath(); ctx.moveTo(14, gy); ctx.lineTo(w - 14, gy); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(116, 88, 52, 0.45)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.ellipse(w * 0.36, h * 0.48, 54 + i * 32, 34 + i * 22, -0.25, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.ellipse(w * 0.74, h * 0.34, 48, 28, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.76);
        ctx.quadraticCurveTo(w * 0.42, h * 0.56, w * 0.74, h * 0.34);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w * 0.13, h * 0.71, 24, 16);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.34, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#2A332B';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2A332B';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SECTOR 07 // GRID 44-N', 24, 40, w - 48);
        ctx.font = 'bold 16px monospace';
        ctx.fillText('OBJ ALPHA', w * 0.66, h * 0.24, 140);
        ctx.fillText('FOB DELTA', w * 0.12, h * 0.87, 140);
    }, { width: 512, height: 320, roughness: 0.26, metalness: 0.04, transparent: false });

    const matScreenDecal = makeCanvasDecal('decal_comms_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.screenInk;
        ctx.lineWidth = 2;
        const cx = w * 0.30, cy = h * 0.54, rMax = h * 0.34;
        for (let k = 1; k <= 3; k++) {
            ctx.globalAlpha = 0.45;
            ctx.beginPath(); ctx.arc(cx, cy, (rMax * k) / 3, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - rMax, cy); ctx.lineTo(cx + rMax, cy);
        ctx.moveTo(cx, cy - rMax); ctx.lineTo(cx, cy + rMax);
        ctx.stroke();
        ctx.globalAlpha = 0.95;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rMax * 0.72, cy - rMax * 0.55); ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(cx + rMax * 0.42, cy - rMax * 0.28, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx - rMax * 0.35, cy + rMax * 0.22, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.screenInk;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('TAC-NET // UPLINK OK', 20, 32, w - 40);
        ctx.font = 'bold 16px monospace';
        ctx.fillText('CH-04: 148.65 MHz', w * 0.56, h * 0.32, w * 0.40);
        ctx.fillText('SIG:   98% ENCR', w * 0.56, h * 0.46, w * 0.40);
        ctx.fillText('BAT:   84% SOLR', w * 0.56, h * 0.60, w * 0.40);
        for (let b = 0; b < 6; b++) {
            ctx.fillStyle = b < 5 ? pal.screenInk : '#FF9E2C';
            ctx.fillRect(w * 0.56 + b * 28, h * 0.72, 20, 18 + (b % 3) * 8);
        }
        ctx.strokeStyle = pal.screenInk;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, {
        width: 512, height: 288, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: pal.screenInk, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: pal.screenInk, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.screenInk, nightEmissiveIntensity: 1.15
    });

    const matStencilDecal = makeCanvasDecal('decal_unit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6DEC8';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6DEC8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CMD-07 // FIELD', 22, 62, w - 44);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('RUGGED OPS DESK', 22, 98, w - 44);
    }, { width: 320, height: 128, roughness: 0.55, metalness: 0.02, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        if (matByName.mat_tactical_body) matByName.mat_tactical_body.color.set(p.body);
        if (matByName.mat_tactical_trim) matByName.mat_tactical_trim.color.set(p.trim);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_tactical_rubber) matByName.mat_tactical_rubber.color.set(p.rubber);
        if (matByName.mat_tactical_inlay) matByName.mat_tactical_inlay.color.set(p.wood);
        if (matByName.mat_tactical_accent) matByName.mat_tactical_accent.color.set(p.accent);
        if (matByName.mat_tactical_glow) {
            matByName.mat_tactical_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tactical_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_tactical_glow, p.glow, 1.45);
        }
        if (matByName.decal_comms_screen) {
            setDayEmissive(matByName.decal_comms_screen, p.screenInk, 0.28);
            setNightEmissive(matByName.decal_comms_screen, p.screenInk, 1.15);
        }
    });

    // ---- 1. Primary Tabletop Slab, Corner Bumpers & Side Carry Handles ----
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth)), matBody));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const trimBand = makeMesh('desk_perimeter_band', makeRoundedBox(L.deskW + 0.014 * S, 0.018 * S, L.deskD + 0.014 * S, 0.008 * S, 1, 2.6), matTrim);
    trimBand.position.set(0, L.deskH - L.topThick + 0.012 * S, 0);
    animGroup.add(trimBand);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topThick + 0.014 * S, 0.068 * S, 0.014 * S, 2, 2.4));
    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.deskW * 0.5 - 0.018 * S);
            const bz = sz * (L.deskD * 0.5 - 0.018 * S);
            const bumper = makeMesh(`desk_corner_bumper_${tag}`, bumperGeo, matRubber);
            bumper.position.set(bx, L.deskH - L.topThick * 0.5, bz);
            const rivet = makeMesh(`desk_corner_rivet_${tag}`, rivetGeo, matMetal);
            rivet.position.set(bx, L.deskH + 0.008 * S, bz);
            animGroup.add(bumper, rivet);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        const handleBar = makeMesh(`desk_side_handle_${sideTag}`, makeRoundedBox(0.022 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.5), matMetal);
        handleBar.position.set(sx * (L.deskW * 0.5 + 0.020 * S), L.deskH - L.topThick * 0.5, 0);
        animGroup.add(handleBar);
        for (const hz of [-0.068 * S, 0.068 * S]) {
            makeStrutBetween(`desk_handle_post_${sideTag}_${hz > 0 ? 'f' : 'b'}`, [sx * (L.deskW * 0.5 - 0.01 * S), L.deskH - L.topThick * 0.5, hz], [sx * (L.deskW * 0.5 + 0.020 * S), L.deskH - L.topThick * 0.5, hz], 0.008 * S, matTrim, { parent: animGroup });
        }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. Tactical Operations Map Well (Always Visible Top Detail) ----
    const mapFrame = markNamedPart(makeMesh('tactical_map_frame', makeRoundedBox(L.mapW + 0.036 * S, 0.016 * S, L.mapD + 0.036 * S, 0.006 * S, 1, 2.5), matTrim));
    mapFrame.position.set(L.mapX, L.deskH + 0.005 * S, L.mapZ);
    const mapBoard = markNamedPart(makeMesh('tactical_map_board', makeRoundedBox(L.mapW, 0.014 * S, L.mapD, 0.003 * S, 1, 2.6), matWood));
    mapBoard.position.set(L.mapX, L.deskH + 0.010 * S, L.mapZ);
    animGroup.add(mapFrame, mapBoard);
    mountSurfaceDecal('decal_map_overlay', mapBoard, matMapDecal, [L.mapW * 0.94, L.mapD * 0.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ruler = makeMesh('map_tactical_ruler', makeRoundedBox(0.24 * S, 0.007 * S, 0.028 * S, 0.002 * S, 1, 2.6), matMetal);
    ruler.position.set(L.mapX + L.mapW * 0.18, L.deskH + 0.020 * S, L.mapZ + L.mapD * 0.34);
    ruler.rotation.y = -0.18;
    const puck = makeMesh('map_compass_puck', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 12), matAccent);
    puck.position.set(L.mapX - L.mapW * 0.34, L.deskH + 0.016 * S, L.mapZ - L.mapD * 0.28);
    animGroup.add(ruler, puck);

    // ---- 3. Apron Frame, Rear Power Distribution Bay & Louvers (Back-3/4 Polish) ----
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const apronBack = markNamedPart(makeMesh('desk_apron_rear', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH + 0.04 * S, 0.045 * S, 0.024 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matBody));
    apronBack.position.set(0, apronY - 0.018 * S, -L.deskD * 0.5 + 0.068 * S);
    const powerBox = markNamedPart(makeMesh('rear_power_distribution_box', makeRecessedPanel(0.42 * S, 0.14 * S, 0.075 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
    powerBox.position.set(-L.deskW * 0.16, apronY - 0.04 * S, -L.deskD * 0.5 + 0.040 * S);
    animGroup.add(apronBack, powerBox);

    const louverGeo = makeRoundedBox(0.14 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(-L.deskW * 0.16 - 0.08 * S, apronY - 0.005 * S - i * 0.024 * S, -L.deskD * 0.5 + 0.016 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const powerPortGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (let p = 0; p < 2; p++) {
        const port = makeMesh(`rear_power_port_${p + 1}`, powerPortGeo, matAccent);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(-L.deskW * 0.16 + 0.08 * S + p * 0.055 * S, apronY - 0.04 * S, -L.deskD * 0.5 + 0.022 * S);
        animGroup.add(port);
    }
    powerPortGeo.dispose();

    const rearPlate = makeMesh('rear_stencil_plate', makeRoundedBox(0.28 * S, 0.10 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBody);
    mountOnBounds(rearPlate, apronBack, '-z', -0.002 * S, [L.deskW * 0.20, 0, 0], animGroup);
    mountSurfaceDecal('decal_rear_unit_id', rearPlate, matStencilDecal, [0.25 * S, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`desk_apron_side_${tag}`, makeRoundedBox(0.036 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5), matTrim);
        sideApron.position.set(sx * (L.deskW * 0.5 - 0.085 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    // ---- 4. Folding Tubular Legs, Leveling Feet & Cross-Bracing Stretchers ----
    const legGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rLegBot, 0.04 * S], [L.rLegBot, 0.26 * S],
        [L.rLegTop, 0.28 * S], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.028 * S],
        [L.rLegBot * 1.15, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const knuckleGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.068 * S, 0.010 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matTrim));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`desk_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const knuckle = makeMesh(`desk_leg_knuckle_${tag}`, knuckleGeo, matMetal);
            knuckle.position.set(lx, L.deskH - L.topThick - 0.022 * S, lz);
            animGroup.add(leg, foot, knuckle);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legX;
        makeStrutBetween(`desk_stretcher_low_${sideTag}`, [lx, 0.16 * S, -L.legZ], [lx, 0.16 * S, L.legZ], 0.014 * S, matTrim, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`desk_xbrace_a_${sideTag}`, [lx, 0.18 * S, -L.legZ], [lx, 0.54 * S, L.legZ], 0.010 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`desk_xbrace_b_${sideTag}`, [lx, 0.54 * S, -L.legZ], [lx, 0.18 * S, L.legZ], 0.010 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }
    makeStrutBetween('desk_rear_crossbar', [-L.legX, 0.22 * S, -L.legZ], [L.legX, 0.22 * S, -L.legZ], 0.016 * S, matTrim, { parent: animGroup, embed: 0.018 * S });
    legGeo.dispose();
    footGeo.dispose();
    knuckleGeo.dispose();

    // ---- 5. Recessed Tactical Drawer Pedestal & Prismatic Sliding Drawers ----
    const pedestal = markNamedPart(makeMesh('drawer_pedestal_housing', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.024 * S, L.pedD - 0.04 * S, 0.008 * S, { upAxis: '+z' }), matBody));
    pedestal.position.set(L.pedX, L.pedY, 0);
    animGroup.add(pedestal);

    let drawerTopOff = null;
    for (let dIdx = 0; dIdx < drawerCount; dIdx++) {
        const isTop = dIdx === 0;
        const dName = isTop ? 'top' : 'bot';
        const dy = drawerCount === 2
            ? (L.pedY + (isTop ? 0.076 * S : -0.076 * S))
            : L.pedY;
        const slideFactor = isTop ? openAmount : openAmount * 0.55;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${dName}_pivot`, animGroup, [L.pedX, dy, L.pedD * 0.5 - 0.01 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideFactor
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${dName}_offset`, { pos: [0, 0, slideFactor * L.drawerStroke] });
        if (isTop) drawerTopOff = dOff;

        const dBox = markNamedPart(makeMesh(`drawer_${dName}_box`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTrim));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`drawer_${dName}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBody);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_${dName}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matMetal);
        dPull.position.set(0, 0.006 * S, 0.032 * S);
        const dLabel = makeMesh(`drawer_${dName}_tag_slot`, makeRoundedBox(0.08 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.6), matAccent);
        dLabel.position.set(0, -0.032 * S, 0.022 * S);
        dOff.add(dBox, dFront, dPull, dLabel);

        if (isTop) {
            const folder = makeMesh('drawer_intel_folder', makeRoundedBox(0.24 * S, 0.018 * S, 0.30 * S, 0.004 * S, 1, 2.6), matAccent);
            folder.position.set(-0.02 * S, -L.drawerH * 0.30, -L.drawerD * 0.48);
            folder.rotation.y = 0.08;
            dOff.add(folder);
        }
    }

    // ---- 6. Recessed Rear-Right Gear Bay & Hinged Armored Lid (lid_pivot) ----
    const gearBay = markNamedPart(makeMesh('rear_gear_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.020 * S, L.bayH * 0.78, 0.005 * S, { upAxis: '+y' }), matTrim));
    gearBay.position.set(L.bayX, L.deskH + L.bayH * 0.5 - 0.008 * S, L.lidHingeZ + L.bayD * 0.5);
    const batteryPack = makeMesh('bay_radio_battery', makeRoundedBox(0.12 * S, 0.028 * S, 0.09 * S, 0.006 * S, 1, 2.5), matAccent);
    batteryPack.position.set(L.bayX - 0.08 * S, L.deskH + 0.014 * S, L.lidHingeZ + L.bayD * 0.5);
    const fieldTablet = makeMesh('bay_field_tablet', makeRoundedBox(0.13 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.5), matRubber);
    fieldTablet.position.set(L.bayX + 0.07 * S, L.deskH + 0.010 * S, L.lidHingeZ + L.bayD * 0.52);
    animGroup.add(gearBay, batteryPack, fieldTablet);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.deskH + L.bayH - 0.006 * S, L.lidHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (90 * Math.PI / 180), 0, 0] });
    const lidShell = markNamedPart(makeMesh('gear_bay_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, L.lidThick, L.bayD + 0.008 * S, 0.008 * S, 2, 2.5)), matBody));
    lidShell.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
    const lidClasp = makeMesh('gear_bay_lid_clasp', makeRoundedBox(0.064 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5), matMetal);
    lidClasp.position.set(0, 0.004 * S, L.bayD + 0.008 * S);
    lidOff.add(lidShell, lidClasp);

    for (const hx of [-0.11 * S, 0.11 * S]) {
        const hinge = makeMesh(`lid_hinge_${hx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
        hinge.position.set(L.bayX + hx, L.deskH + L.bayH - 0.006 * S, L.lidHingeZ - 0.004 * S);
        animGroup.add(hinge);
    }

    // ---- 7. Optional Tactical Comms Console, Whip Antenna & Night-Ops Field Lamp ----
    if (hasCommsRig) {
        const commsBase = markNamedPart(makeMesh('comms_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.commsW, L.commsH, L.commsD, 0.014 * S, 2, 2.5)), matTrim));
        commsBase.position.set(L.commsX, L.deskH + L.commsH * 0.5 - 0.008 * S, L.commsZ);
        const screenBezel = markNamedPart(makeMesh('comms_screen_bezel', makeRoundedBox(L.commsW * 0.84, L.commsH * 0.66, 0.022 * S, 0.006 * S, 1, 2.5), matRubber));
        screenBezel.position.set(L.commsX, L.deskH + L.commsH * 0.56, L.commsZ + L.commsD * 0.5 + 0.004 * S);
        screenBezel.rotation.x = -0.14;
        animGroup.add(commsBase, screenBezel);

        mountSurfaceDecal('decal_comms_display', screenBezel, matScreenDecal, [L.commsW * 0.76, L.commsH * 0.54], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const dialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 10);
        for (let k = 0; k < 3; k++) {
            const dial = makeMesh(`comms_dial_${k + 1}`, dialGeo, matMetal);
            dial.rotation.x = Math.PI * 0.5;
            dial.position.set(L.commsX - 0.12 * S + k * 0.055 * S, L.deskH + 0.044 * S, L.commsZ + L.commsD * 0.5 + 0.002 * S);
            animGroup.add(dial);
        }
        dialGeo.dispose();

        const statusLed = makeMesh('comms_status_led', makeRoundedBox(0.052 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(L.commsX + 0.11 * S, L.deskH + 0.044 * S, L.commsZ + L.commsD * 0.5 + 0.008 * S);
        animGroup.add(statusLed);

        const antX = L.commsX + L.commsW * 0.38;
        const antBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.016 * S, 0.045 * S], [0, 0.045 * S]], 10), matMetal);
        antBase.position.set(antX, L.deskH + L.commsH - 0.012 * S, L.commsZ - 0.02 * S);
        const antMast = makeMesh('comms_antenna_mast', makeLatheProfile([[0, 0], [0.006 * S, 0], [0.003 * S, 0.34 * S], [0, 0.34 * S]], 8), matRubber);
        antMast.position.set(antX, L.deskH + L.commsH + 0.028 * S, L.commsZ - 0.02 * S);
        const antTip = makeMesh('comms_antenna_tip', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
        antTip.position.set(antX, L.deskH + L.commsH + 0.372 * S, L.commsZ - 0.02 * S);
        animGroup.add(antBase, antMast, antTip);

        // Clamp-on Tactical Gooseneck Field Lamp (far -X rear corner, clear of lid sweep)
        const lampX = -L.deskW * 0.5 + 0.11 * S;
        const lampZ = -L.deskD * 0.5 + 0.11 * S;
        const lampClamp = makeMesh('field_lamp_clamp', makeRoundedBox(0.088 * S, 0.032 * S, 0.088 * S, 0.008 * S, 1, 2.5), matMetal);
        lampClamp.position.set(lampX, L.deskH + 0.010 * S, lampZ);
        animGroup.add(lampClamp);
        makeStrutBetween('field_lamp_arm_low', [lampX, L.deskH + 0.022 * S, lampZ], [lampX - 0.02 * S, L.deskH + 0.28 * S, lampZ - 0.02 * S], 0.010 * S, matTrim, { parent: animGroup });
        makeStrutBetween('field_lamp_arm_up', [lampX - 0.02 * S, L.deskH + 0.28 * S, lampZ - 0.02 * S], [lampX + 0.09 * S, L.deskH + 0.39 * S, lampZ + 0.12 * S], 0.009 * S, matTrim, { parent: animGroup });
        const shadeGeo = makeLatheProfile([[0, 0.075 * S], [0.024 * S, 0.075 * S], [0.068 * S, 0], [0.058 * S, 0], [0.018 * S, 0.066 * S], [0, 0.066 * S]], 12);
        const lampShade = makeMesh('field_lamp_shade', shadeGeo, matBody);
        lampShade.position.set(lampX + 0.10 * S, L.deskH + 0.33 * S, lampZ + 0.13 * S);
        lampShade.rotation.set(0.38, 0, -0.24);
        const lampBulb = makeMesh('field_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        lampBulb.position.set(lampX + 0.105 * S, L.deskH + 0.345 * S, lampZ + 0.138 * S);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH + 0.018 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    }
    addSocket('slot_1', animGroup, [L.bayX, L.deskH + 0.014 * S, L.lidHingeZ + L.bayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.lidThick, L.bayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_desk_top', type: 'box', parentNode: animGroup,
        center: [0, L.deskH - (L.topThick + L.apronH) * 0.5, 0],
        halfExtents: [L.deskW * 0.5, (L.topThick + L.apronH) * 0.5, L.deskD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_desk_pedestal', type: 'box', parentNode: animGroup,
        center: [L.pedX, L.pedY, 0],
        halfExtents: [L.pedW * 0.5, L.pedH * 0.5, L.pedD * 0.5],
        layer: 'prop'
    });
    if (hasCommsRig) {
        addCollider({
            name: 'col_comms_console', type: 'box', parentNode: animGroup,
            center: [L.commsX, L.deskH + L.commsH * 0.5, L.commsZ],
            halfExtents: [L.commsW * 0.5, L.commsH * 0.5, L.commsD * 0.5],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
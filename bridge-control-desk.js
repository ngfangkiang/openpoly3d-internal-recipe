// Asset: bridge_control_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Starship/command bridge control workstation with sliding tactical drawer, articulated throttle, outward rear service bay, and modular wing displays.
export const meta = {
    id: 'bridge_control_desk',
    name: 'Bridge Control Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'control_console', 'surface_placement'],
    sceneTags: ['bridge', 'control', 'desk', 'console', 'workstation', 'sci_fi', 'office', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'command_slate', options: ['command_slate', 'orbital_white', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.15, step: 0.15 },
        hasWingDisplays: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Command Bridge Slate', values: { colorway: 'command_slate', accentColor: '', widthSpan: 1.80, hasWingDisplays: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Helm Station', values: { colorway: 'orbital_white', accentColor: '', widthSpan: 1.45, hasWingDisplays: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Flagship Full Array', values: { colorway: 'command_slate', accentColor: '#FF9E2C', widthSpan: 2.15, hasWingDisplays: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Red Alert Night Shift', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', widthSpan: 1.80, hasWingDisplays: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Orbital Console', values: { colorway: 'orbital_white', accentColor: '#FF3B6B', widthSpan: 1.95, hasWingDisplays: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bridge_command_chair', 'holo_tactical_table', 'bridge_server_rack', 'wall_status_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['command_slate', 'orbital_white', 'tactical_olive'], 'command_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.15, 1.80);
    const hasWingDisplays = options.hasWingDisplays !== undefined ? Boolean(options.hasWingDisplays) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasWingDisplays, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        command_slate: { hull: '#46505E', trim: '#252A33', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', warn: '#FF9E2C', pad: '#2E3540' },
        orbital_white: { hull: '#DCE3EC', trim: '#3B4452', metal: '#C6D1DC', brass: '#D9A74E', glow: '#2F6FD6', warn: '#FF9E2C', pad: '#495362' },
        tactical_olive: { hull: '#4E5B4C', trim: '#272C26', metal: '#A6B0B8', brass: '#C99846', glow: '#FF9E2C', warn: '#FF3B6B', pad: '#323A30' }
    };
    const pal = PALETTES[colorway] || PALETTES.command_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.84 * S,
        topThick: 0.056 * S,
        pedW: 0.34 * S,
        pedD: 0.74 * S,
        plinthH: 0.045 * S,
        pedH: 0.675 * S,
        apronH: 0.13 * S,
        spineD: 0.22 * S,
        spineH: 0.64 * S,
        hoodH: 0.21 * S,
        hoodD: 0.28 * S,
        drawerW: 0.56 * S,
        drawerH: 0.095 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        doorW: 0.28 * S,
        doorH: 0.46 * S,
        rDial: 0.068 * S,
        rCore: 0.055 * S,
        rArm: 0.016 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matHull = makeMat('mat_bridge_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'rubber'
    });
    const matPad = makeMat('mat_bridge_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarn = makeMat('mat_bridge_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.16, metalness: 0.05,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
    });

    const mainScreenDecal = makeCanvasDecal('mat_decal_main_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A54';
        ctx.lineWidth = 3;
        for (let x = 32; x < w; x += 48) { ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, h - 18); ctx.stroke(); }
        for (let y = 32; y < h; y += 44) { ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(w - 18, y); ctx.stroke(); }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath(); ctx.arc(w * 0.28, h * 0.54, h * 0.28, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.28, h * 0.54, h * 0.16, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(w * 0.31, h * 0.46, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('NAV TELEMETRY // SECTOR 04', w * 0.50, 56, w * 0.44);
        const bars = [0.78, 0.92, 0.64, 0.85, 0.52];
        bars.forEach((v, i) => {
            const by = 86 + i * 28;
            ctx.fillStyle = '#1B2D40';
            ctx.fillRect(w * 0.50, by, w * 0.40, 16);
            ctx.fillStyle = i === 2 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(w * 0.50, by, w * 0.40 * v, 16);
        });
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#5AD8FF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
    });

    const wingScreenDecal = makeCanvasDecal('mat_decal_wing_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1926';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SYS STATUS', 26, 48, w - 52);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
            const px = 28 + (w - 56) * (i / 10);
            const py = h * 0.56 + Math.sin(i * 1.15) * (h * 0.18);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PWR 98%  |  SHD OK', 26, h - 28, w - 52);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#5AD8FF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    const dialDecal = makeCanvasDecal('mat_decal_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#141D28';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.strokeStyle = i % 3 === 0 ? '#FF9E2C' : '#8FD3F4';
            ctx.lineWidth = i % 3 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.66), cy + Math.sin(a) * (r * 0.66));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.86), cy + Math.sin(a) * (r * 0.86));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.35); ctx.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24,
        dayEmissive: '#4DC8E8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    const plaqueDecal = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1D242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BRIDGE CMD-01', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, transparent: false, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.command_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_hull) matByName.mat_bridge_hull.color.set(p.hull);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_pad) matByName.mat_bridge_pad.color.set(p.pad);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.30);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
        if (matByName.mat_bridge_warn) {
            matByName.mat_bridge_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_bridge_warn, p.warn, 0.25);
            setNightEmissive(matByName.mat_bridge_warn, p.warn, 1.25);
        }
        if (matByName.mat_decal_main_screen) {
            setDayEmissive(matByName.mat_decal_main_screen, '#5AD8FF', 0.32);
            setNightEmissive(matByName.mat_decal_main_screen, g, 1.05);
        }
        if (matByName.mat_decal_wing_screen) {
            setDayEmissive(matByName.mat_decal_wing_screen, '#5AD8FF', 0.30);
            setNightEmissive(matByName.mat_decal_wing_screen, g, 0.95);
        }
        if (matByName.mat_decal_dial) {
            setDayEmissive(matByName.mat_decal_dial, '#4DC8E8', 0.25);
            setNightEmissive(matByName.mat_decal_dial, g, 0.85);
        }
    });

    // 1. Primary Massing: Chamfered Wrap-Around Command Tabletop
    const hw = L.deskW * 0.5;
    const hd = L.deskD * 0.5;
    const deskShapePts = [
        [-hw, -hd * 0.65],
        [-hw * 0.84, -hd],
        [hw * 0.84, -hd],
        [hw, -hd * 0.65],
        [hw, hd * 0.72],
        [hw * 0.78, hd],
        [hw * 0.36, hd],
        [hw * 0.28, hd * 0.76],
        [-hw * 0.28, hd * 0.76],
        [-hw * 0.36, hd],
        [-hw * 0.78, hd],
        [-hw, hd * 0.72]
    ];
    const topGeo = makeBeveledExtrude(deskShapePts, L.topThick, 0.012 * S, {
        axis: 'y', cornerRadius: 0.04 * S, cornerSegments: 3, bevelSegments: 2
    });
    const topGroup = makeGroup('desk_top_assembly');
    const tabletopMesh = markNamedPart(makeMesh('bridge_tabletop', topGeo, matHull));
    tabletopMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    topGroup.add(tabletopMesh);

    const wristPad = makeMesh('bridge_wrist_pad', makeRoundedBox(L.deskW * 0.34, 0.014 * S, 0.11 * S, 0.006 * S, 2, L.smooth), matPad);
    wristPad.position.set(0, L.deskH + 0.007 * S, hd * 0.60);
    topGroup.add(wristPad);

    const trimStripL = makeMesh('tabletop_glow_trim_l', makeRoundedBox(0.016 * S, 0.012 * S, L.deskD * 0.42, 0.004 * S, 1, 2.4), matGlow, false);
    trimStripL.position.set(hw - 0.025 * S, L.deskH - L.topThick * 0.5, 0.02 * S);
    const trimStripR = makeMesh('tabletop_glow_trim_r', makeRoundedBox(0.016 * S, 0.012 * S, L.deskD * 0.42, 0.004 * S, 1, 2.4), matGlow, false);
    trimStripR.position.set(-(hw - 0.025 * S), L.deskH - L.topThick * 0.5, 0.02 * S);
    topGroup.add(trimStripL, trimStripR);
    animGroup.add(topGroup);

    // 2. Twin Structural Side Pedestals (Grounded on Rubber Plinths)
    const pedX = hw - L.pedW * 0.5 - 0.06 * S;
    const pedGroups = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pGrp = makeGroup(`pedestal_${tag}_group`);
        const px = sgn * pedX;
        const plinth = makeMesh(`pedestal_plinth_${tag}`, makeRoundedBox(L.pedW + 0.024 * S, L.plinthH, L.pedD + 0.024 * S, 0.012 * S, 2, L.smooth), matTrim);
        plinth.position.set(px, L.plinthH * 0.5, -0.02 * S);
        const body = markNamedPart(makeMesh(`pedestal_body_${tag}`, makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, 2, L.smooth), matHull));
        body.position.set(px, L.plinthH + L.pedH * 0.5 - 0.008 * S, -0.02 * S);
        const sideVent = makeMesh(`pedestal_vent_${tag}`, makeRecessedPanel(0.036 * S, L.pedH * 0.62, L.pedD * 0.58, 0.024 * S, 0.018 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(px + sgn * (L.pedW * 0.5 - 0.008 * S), L.plinthH + L.pedH * 0.5, -0.02 * S);
        const frontBay = makeMesh(`pedestal_front_bay_${tag}`, makeRecessedPanel(L.pedW * 0.76, L.pedH * 0.66, 0.036 * S, 0.020 * S, 0.018 * S, 0.006 * S, { face: '+z' }), matTrim);
        frontBay.position.set(px, L.plinthH + L.pedH * 0.52, -0.02 * S + L.pedD * 0.5 - 0.008 * S);
        const statusLed = makeMesh(`pedestal_led_${tag}`, makeRoundedBox(L.pedW * 0.42, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4), sgn > 0 ? matGlow : matWarn, false);
        statusLed.position.set(px, L.plinthH + L.pedH * 0.82, -0.02 * S + L.pedD * 0.5 + 0.006 * S);
        pGrp.add(plinth, body, sideVent, frontBay, statusLed);
        animGroup.add(pGrp);
        pedGroups.push(pGrp);
    }

    // 3. Rear Structural Service Spine + Outward-Swinging Rear Doors (-Z Face)
    const spineGroup = makeGroup('rear_spine_group');
    const spineW = L.deskW - 0.14 * S;
    const spineZ = -hd + L.spineD * 0.5 + 0.04 * S;
    const spinePlinth = makeMesh('rear_spine_plinth', makeRoundedBox(spineW, L.plinthH, L.spineD + 0.016 * S, 0.010 * S, 2, L.smooth), matTrim);
    spinePlinth.position.set(0, L.plinthH * 0.5, spineZ);
    const spineBody = markNamedPart(makeMesh('rear_spine_body', makeRecessedPanel(spineW, L.spineH, L.spineD, 0.06 * S, 0.12 * S, 0.010 * S, { face: '-z' }), matHull));
    spineBody.position.set(0, L.plinthH + L.spineH * 0.5 - 0.008 * S, spineZ);
    spineGroup.add(spinePlinth, spineBody);

    // Interior server rack blades & conduits inside the recessed -Z bay
    for (let i = 0; i < 3; i++) {
        const by = L.plinthH + 0.16 * S + i * 0.13 * S;
        const blade = makeMesh(`rear_server_blade_${i}`, makeRoundedBox(L.doorW * 1.82, 0.085 * S, 0.075 * S, 0.008 * S, 1, 2.5), matTrim);
        blade.position.set(0, by, spineZ - 0.015 * S);
        const bladeLed = makeMesh(`rear_blade_led_${i}`, makeRoundedBox(0.08 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4), i === 1 ? matWarn : matGlow, false);
        bladeLed.position.set(0.14 * S, by, spineZ - 0.056 * S);
        spineGroup.add(blade, bladeLed);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`rear_louver_${tag}`, makeRoundedBox(0.16 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.5), matMetal);
        louver.position.set(sgn * (spineW * 0.36), L.plinthH + L.spineH * 0.72, spineZ - L.spineD * 0.5 - 0.004 * S);
        const louver2 = makeMesh(`rear_louver_low_${tag}`, makeRoundedBox(0.16 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.5), matMetal);
        louver2.position.set(sgn * (spineW * 0.36), L.plinthH + L.spineH * 0.58, spineZ - L.spineD * 0.5 - 0.004 * S);
        spineGroup.add(louver, louver2);
    }
    animGroup.add(spineGroup);

    // Rear service bay doors hinged at +-doorHingeX on -Z face, swinging OUTWARD into -Z
    const doorHingeX = L.doorW + 0.010 * S;
    const doorY = L.plinthH + L.spineH * 0.5;
    const doorZ = spineZ - L.spineD * 0.5 - 0.008 * S;
    const doorSwingRad = openAmount * (95 * Math.PI / 180);

    const serviceDoorLPivot = markNamedPart(mountPivotAtLocal('service_door_l_pivot', animGroup, [doorHingeX, doorY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(serviceDoorLPivot, 'service_door_l_offset', { rot: [0, -doorSwingRad, 0] });
    const doorLPanel = makeMesh('rear_service_door_l', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008 * S, L.doorH, 0.022 * S, 0.006 * S, 2, L.smooth)), matHull);
    doorLPanel.position.set(-L.doorW * 0.5, 0, -0.011 * S);
    const doorLHandle = makeMesh('rear_door_handle_l', makeRoundedBox(0.018 * S, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    doorLHandle.position.set(-L.doorW + 0.036 * S, 0, -0.028 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    const serviceDoorRPivot = markNamedPart(mountPivotAtLocal('service_door_r_pivot', animGroup, [-doorHingeX, doorY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(serviceDoorRPivot, 'service_door_r_offset', { rot: [0, doorSwingRad, 0] });
    const doorRPanel = makeMesh('rear_service_door_r', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008 * S, L.doorH, 0.022 * S, 0.006 * S, 2, L.smooth)), matHull);
    doorRPanel.position.set(L.doorW * 0.5, 0, -0.011 * S);
    const doorRHandle = makeMesh('rear_door_handle_r', makeRoundedBox(0.018 * S, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    doorRHandle.position.set(L.doorW - 0.036 * S, 0, -0.028 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // 4. Sliding Central Tactical Keyboard & Diagnostic Drawer (prismatic_slide)
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const frontBeam = makeMesh('desk_front_apron_beam', makeRoundedBox(L.deskW - L.pedW * 2 - 0.08 * S, 0.032 * S, 0.045 * S, 0.006 * S, 1, 2.5), matMetal);
    frontBeam.position.set(0, L.deskH - L.topThick - 0.014 * S, hd * 0.44);
    animGroup.add(frontBeam);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_diag_pivot', animGroup, [0, apronY, hd * 0.54], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_diag_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('diag_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }), matTrim));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('diag_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matHull);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('diag_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0, 0.026 * S);
    const keyDeck = makeMesh('diag_keyboard_deck', makeRoundedBox(L.drawerW * 0.72, 0.018 * S, L.drawerD * 0.48, 0.005 * S, 1, 2.5), matHull);
    keyDeck.position.set(-0.04 * S, -0.010 * S, -L.drawerD * 0.44);
    const trackBall = makeMesh('diag_trackball', new THREE.SphereGeometry(0.022 * S, 10, 8), matWarn);
    trackBall.position.set(L.drawerW * 0.34, 0.002 * S, -L.drawerD * 0.44);
    drawerOff.add(drawerTray, drawerFront, drawerPull, keyDeck, trackBall);

    // 5. Raised Command Console Hood & Recessed Main Telemetry Screen
    const hoodW = L.deskW * 0.62;
    const hoodZ = -hd + L.hoodD * 0.5 + 0.05 * S;
    const hoodBase = markNamedPart(makeMesh('console_glare_hood', bakeConvexEdgeHighlight(makeRoundedBox(hoodW, L.hoodH, L.hoodD, 0.024 * S, 2, L.smooth, 0.92)), matHull));
    hoodBase.position.set(0, L.deskH + L.hoodH * 0.5 - 0.012 * S, hoodZ);
    topGroup.add(hoodBase);

    const screenBezel = markNamedPart(makeMesh('main_screen_bezel', makeRecessedPanel(hoodW * 0.66, L.hoodH * 0.74, 0.042 * S, 0.018 * S, 0.020 * S, 0.006 * S, { face: '+z' }), matTrim));
    screenBezel.position.set(0, L.deskH + L.hoodH * 0.52, hoodZ + L.hoodD * 0.5 - 0.004 * S);
    screenBezel.rotation.x = -0.18;
    topGroup.add(screenBezel);

    mountSurfaceDecal('main_screen_decal', screenBezel, mainScreenDecal, [hoodW * 0.58, L.hoodH * 0.60], {
        face: '+z', insideRecess: true, recessDepth: 0.015 * S, surfaceOffset: 0.004 * S, parent: topGroup
    });

    const screenGlass = makeMesh('main_screen_glass', makeRoundedBox(hoodW * 0.60, L.hoodH * 0.62, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, L.deskH + L.hoodH * 0.52, hoodZ + L.hoodD * 0.5 + 0.018 * S);
    screenGlass.rotation.x = -0.18;
    topGroup.add(screenGlass);

    // Front Command Plaque mounted proudly on the modesty front of the rear spine
    const plaqueFrame = makeMesh('bridge_cmd_plaque_frame', makeRoundedBox(0.32 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, spineBody, '+z', 0.002 * S, [0, 0.14 * S, 0], spineGroup);
    mountSurfaceDecal('bridge_cmd_plaque_decal', plaqueFrame, plaqueDecal, [0.29 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: spineGroup
    });

    // 6. Central Holographic Emitter Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deskH + L.hoodH - 0.008 * S, hoodZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const emitterGeo = makeLatheProfile([[0, 0], [L.rCore * 1.15, 0], [L.rCore * 1.0, 0.022 * S], [L.rCore * 0.65, 0.032 * S], [0, 0.032 * S]], 12);
    const emitterBase = makeMesh('holo_emitter_base', emitterGeo, matMetal);
    const holoRing = makeMesh('holo_emitter_ring', new THREE.TorusGeometry(L.rCore * 0.78, 0.008 * S, 8, 16), matGlow, false);
    holoRing.rotation.x = Math.PI * 0.5;
    holoRing.position.y = 0.044 * S;
    const holoBeacon = makeMesh('holo_emitter_beacon', new THREE.OctahedronGeometry(0.020 * S, 0), matGlow, false);
    holoBeacon.position.y = 0.048 * S;
    corePivot.add(emitterBase, holoRing, holoBeacon);
    emitterGeo.dispose();

    // 7. Articulated Command Throttle Lever (Right Side) + Push-Button Matrix & Radar Dial (Left Side)
    const throttleX = -L.deskW * 0.30;
    const throttleZ = 0.08 * S;
    const throttleQuad = makeMesh('throttle_quadrant', makeRecessedPanel(0.16 * S, 0.034 * S, 0.22 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    throttleQuad.position.set(throttleX, L.deskH + 0.012 * S, throttleZ);
    topGroup.add(throttleQuad);

    const throttlePivot = markNamedPart(mountPivotAtLocal('lever_throttle_pivot', animGroup, [throttleX, L.deskH + 0.018 * S, throttleZ], {
        role: 'lever_pivot', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 32] }, defaultOpenRatio: openAmount
    }));
    const throttlePitch = (0.35 - openAmount * 0.85);
    const throttleOff = makeOffsetGroup(throttlePivot, 'lever_throttle_offset', { rot: [throttlePitch, 0, 0] });
    for (const sx of [-0.032 * S, 0.032 * S]) {
        const stalk = makeMesh(`throttle_stalk_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.115 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
        stalk.position.set(sx, 0.056 * S, 0);
        throttleOff.add(stalk);
    }
    const throttleGrip = markNamedPart(makeMesh('throttle_t_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.032 * S, 0.042 * S, 0.012 * S, 2, L.smooth)), matTrim));
    throttleGrip.position.set(0, 0.112 * S, 0);
    const throttleCap = makeMesh('throttle_grip_led', makeRoundedBox(0.055 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matWarn, false);
    throttleCap.position.set(0, 0.128 * S, 0.008 * S);
    throttleOff.add(throttleGrip, throttleCap);

    // Left-side Tactical Push-Button Cluster & Circular Radar Gauge
    const btnPadX = L.deskW * 0.30;
    const btnPad = makeMesh('tactical_button_pad', makeRoundedBox(0.24 * S, 0.022 * S, 0.18 * S, 0.008 * S, 2, L.smooth), matTrim);
    btnPad.position.set(btnPadX, L.deskH + 0.008 * S, 0.06 * S);
    topGroup.add(btnPad);
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
            const kMat = (r === 0 && c === 3) ? matWarn : ((r + c) % 2 === 0 ? matGlow : matMetal);
            const key = makeMesh(`tactical_key_${r}_${c}`, makeRoundedBox(0.038 * S, 0.016 * S, 0.038 * S, 0.005 * S, 1, 2.4), kMat, false);
            key.position.set(btnPadX + (c - 1.5) * 0.052 * S, L.deskH + 0.024 * S, 0.06 * S + (r - 0.5) * 0.056 * S);
            topGroup.add(key);
        }
    }

    const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.96, 0.026 * S], [0, 0.026 * S]], 14);
    const dialHousing = makeMesh('bridge_radar_dial', dialGeo, matBrass);
    dialHousing.position.set(L.deskW * 0.24, L.deskH - 0.004 * S, -0.10 * S);
    topGroup.add(dialHousing);
    mountSurfaceDecal('bridge_radar_dial_face', dialHousing, dialDecal, [L.rDial * 1.70, L.rDial * 1.70], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: topGroup
    });
    dialGeo.dispose();

    // 8. Asymmetric Bridge Officer Props (Tilted Datapad on Left + Comms Dock on Right)
    const datapad = makeMesh('officer_datapad', makeRoundedBox(0.14 * S, 0.014 * S, 0.19 * S, 0.006 * S, 1, 2.5), matTrim);
    datapad.position.set(L.deskW * 0.36, L.deskH + 0.007 * S, 0.22 * S);
    datapad.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
    const datapadScreen = makeMesh('officer_datapad_screen', makeRoundedBox(0.11 * S, 0.006 * S, 0.14 * S, 0.002 * S, 1, 2.4), matGlow, false);
    datapadScreen.position.set(0, 0.006 * S, 0);
    datapad.add(datapadScreen);
    topGroup.add(datapad);

    const commsDock = makeMesh('comms_handset_dock', makeRoundedBox(0.06 * S, 0.12 * S, 0.09 * S, 0.010 * S, 1, 2.5), matTrim);
    commsDock.position.set(-(pedX + L.pedW * 0.5 + 0.022 * S), L.deskH - 0.16 * S, 0.12 * S);
    const commsHandset = makeMesh('comms_handset', makeRoundedBox(0.036 * S, 0.15 * S, 0.044 * S, 0.012 * S, 2, L.smooth), matMetal);
    commsHandset.position.set(-(pedX + L.pedW * 0.5 + 0.046 * S), L.deskH - 0.14 * S, 0.12 * S);
    commsHandset.rotation.x = 0.14;
    animGroup.add(commsDock, commsHandset);

    // 9. Structure Knob: Articulated Wing Telemetry Displays (hasWingDisplays)
    if (hasWingDisplays) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const baseX = sgn * (hoodW * 0.44);
            const armTopX = sgn * (L.deskW * 0.42);
            const armBaseY = L.deskH + L.hoodH * 0.55;
            const armTopY = L.deskH + L.hoodH + 0.18 * S;
            const armZ = hoodZ + 0.02 * S;
            makeStrutBetween(`wing_arm_lower_${tag}`, [baseX, armBaseY, armZ], [armTopX, armTopY - 0.04 * S, armZ + 0.04 * S], L.rArm, matMetal, { parent: topGroup, embed: 0.016 * S });
            const wingHousing = markNamedPart(makeMesh(`wing_display_housing_${tag}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.038 * S, 0.018 * S, 0.016 * S, 0.007 * S, { face: '+z' }), matHull));
            wingHousing.position.set(armTopX, armTopY, armZ + 0.065 * S);
            wingHousing.rotation.set(-0.14, -sgn * 0.36, 0);
            topGroup.add(wingHousing);
            mountSurfaceDecal(`wing_display_decal_${tag}`, wingHousing, wingScreenDecal, [0.27 * S, 0.19 * S], {
                face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S, parent: topGroup
            });
            const wingBeacon = makeMesh(`wing_beacon_${tag}`, makeRoundedBox(0.08 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4), sgn > 0 ? matGlow : matWarn, false);
            wingBeacon.position.set(0, 0.126 * S, 0);
            wingHousing.add(wingBeacon);
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH + L.hoodH, hoodZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.34, L.deskH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topGroup, { name: 'col_bridge_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroups[0], { name: 'col_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroups[1], { name: 'col_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(spineGroup, { name: 'col_rear_spine', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
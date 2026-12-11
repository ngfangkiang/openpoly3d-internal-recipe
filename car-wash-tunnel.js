// Asset: car_wash_tunnel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Automated drive-through rotary car wash tunnel with spinning vertical & overhead brushes,
// soap spray arch, turbo dryer plenum, pay kiosk, and chemical pump skid.

export const meta = {
    id: 'car_wash_tunnel',
    name: 'Car Wash Tunnel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'drive_through_bay', 'pipe_ports'],
    sceneTags: ['car_wash', 'tunnel', 'machinery', 'factory', 'rotary', 'industrial', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_express', options: ['aqua_express', 'retro_coral', 'industrial_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayLength: { type: 'number', group: 'proportion', default: 5.5, min: 4.6, max: 6.4, step: 0.45 },
        brushDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasDryerArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aqua Express Full Tunnel', values: { colorway: 'aqua_express', accentColor: '', bayLength: 5.5, brushDensity: 2, hasDryerArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Bay Wash', values: { colorway: 'industrial_yellow', accentColor: '', bayLength: 4.6, brushDensity: 1, hasDryerArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Retro Coral Deluxe Bay', values: { colorway: 'retro_coral', accentColor: '', bayLength: 6.4, brushDensity: 2, hasDryerArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Neon Express', values: { colorway: 'aqua_express', accentColor: '#00E5FF', bayLength: 5.95, brushDensity: 2, hasDryerArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bay Turbo Wash', values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', bayLength: 5.05, brushDensity: 1, hasDryerArch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vacuum_bay_station', 'gas_pump_canopy', 'automated_toll_gantry', 'industrial_pressure_washer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_express', 'retro_coral', 'industrial_yellow'], 'aqua_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayLength = clamp(options.bayLength, 4.6, 6.4, 5.5);
    const brushDensity = clampInt(options.brushDensity, 1, 2, 2);
    const hasDryerArch = options.hasDryerArch !== undefined ? Boolean(options.hasDryerArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayLength, brushDensity, hasDryerArch, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aqua_express: {
            fascia: '#EEF5FB', frame: '#2B7FD9', brush: '#38D9F5',
            iron: '#3A414A', tank: '#2F6FD6', glow: '#00E5FF', hazard: '#FF9E2C'
        },
        retro_coral: {
            fascia: '#FFF4E4', frame: '#D94854', brush: '#38C6B0',
            iron: '#383E4A', tank: '#D4A24C', glow: '#FF9E2C', hazard: '#E5A924'
        },
        industrial_yellow: {
            fascia: '#DCE4EC', frame: '#E5A924', brush: '#2F6FD6',
            iron: '#323842', tank: '#3B8C5A', glow: '#00E5FF', hazard: '#D94854'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_express;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalW: 3.92 * S,
        halfW: 1.96 * S,
        innerHalfW: 1.48 * S,
        tunnelD: bayLength * S,
        halfD: bayLength * 0.5 * S,
        baseH: 0.16 * S,
        curbH: 0.14 * S,
        curbW: 0.44 * S,
        bayH: 2.58 * S,
        roofH: 0.44 * S,
        roofY: 2.80 * S,
        colW: 0.24 * S,
        colD: 0.26 * S,
        rBrush: 0.40 * S,
        brushH: 1.88 * S,
        brushCenterY: 1.24 * S,
        brushX: 1.06 * S,
        rTopBrush: 0.34 * S,
        topBrushLen: 2.26 * S,
        topBrushY: 2.02 * S,
        rTank: 0.26 * S,
        rPipe: 0.042 * S,
        brushDensity,
        hasDryerArch
    });

    const matAsphalt = makeMat('mat_cw_asphalt', 'stone_mineral', { color: '#2E333B', roughness: 0.88, metalness: 0.03 });
    const matCurb = makeMat('mat_cw_curb', 'stone_mineral', { color: '#7A828E', roughness: 0.84, metalness: 0.04 });
    const matFascia = makeMat('mat_cw_fascia', 'primary_surface', {
        color: pal.fascia, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_cw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.65
    });
    const matSteel = makeMat('mat_cw_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_cw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_cw_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTank = makeMat('mat_cw_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.52
    });
    const matHazard = makeMat('mat_cw_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.10
    });
    const matBrushV = makeMat('mat_cw_brush_v', 'cloth_accent', {
        color: pal.brush, roughness: 0.68, metalness: 0.02, aoAxis: 'radial_y', microKind: 'cloth_fold'
    });
    const matBrushH = makeMat('mat_cw_brush_h', 'cloth_accent', {
        color: pal.brush, roughness: 0.68, metalness: 0.02, aoAxis: 'radial_x', microKind: 'cloth_fold'
    });
    const matBrushHubV = makeMat('mat_cw_brush_hub_v', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matBrushHubH = makeMat('mat_cw_brush_hub_h', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cw_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cw_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#142033';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h * 0.14);
        ctx2d.fillRect(0, h * 0.86, w, h * 0.14);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#38D9F5';
        for (const [bx, by, br] of [[56, 78, 18], [84, 118, 12], [456, 76, 18], [430, 120, 13]]) {
            ctx2d.beginPath();
            ctx2d.arc(bx, by, br, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAR WASH', w * 0.5, h * 0.46, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('EXPRESS TUNNEL', w * 0.5, h * 0.75, w * 0.68);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matExitDecal = makeCanvasDecal('mat_cw_exit_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRIVE OUT SLOWLY', w * 0.5, h * 0.5, w * 0.84);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });

    const matKioskDecal = makeCanvasDecal('mat_cw_kiosk_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1B2B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 16, w - 32, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SELECT WASH', w * 0.5, 43, w - 48);
        const tiers = [['BASIC', '#38D9F5'], ['DELUXE', '#FF9E2C'], ['ULTIMATE', '#3FB950']];
        tiers.forEach(([label, col], idx) => {
            const yy = 92 + idx * 50;
            ctx2d.fillStyle = col;
            ctx2d.fillRect(24, yy, w - 48, 38);
            ctx2d.fillStyle = '#101820';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText(label, w * 0.5, yy + 19, w - 64);
        });
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_cw_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_express;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cw_fascia) matByName.mat_cw_fascia.color.set(p.fascia);
        if (matByName.mat_cw_frame) matByName.mat_cw_frame.color.set(p.frame);
        if (matByName.mat_cw_iron) matByName.mat_cw_iron.color.set(p.iron);
        if (matByName.mat_cw_tank) matByName.mat_cw_tank.color.set(p.tank);
        if (matByName.mat_cw_hazard) matByName.mat_cw_hazard.color.set(p.hazard);
        if (matByName.mat_cw_brush_v) matByName.mat_cw_brush_v.color.set(p.brush);
        if (matByName.mat_cw_brush_h) matByName.mat_cw_brush_h.color.set(p.brush);
        if (matByName.mat_cw_glow) {
            matByName.mat_cw_glow.color.set(g);
            setDayEmissive(matByName.mat_cw_glow, g, 0.28);
            setNightEmissive(matByName.mat_cw_glow, g, 1.50);
        }
    });

    const floorGroup = makeGroup('cw_floor_group');
    const leftWallGroup = makeGroup('cw_left_wall_group');
    const rightWallGroup = makeGroup('cw_right_wall_group');
    const roofGroup = makeGroup('cw_roof_group');
    animGroup.add(floorGroup, leftWallGroup, rightWallGroup, roofGroup);

    const floorSlab = markNamedPart(makeMesh('cw_floor_slab', makeRoundedBox(L.totalW, L.baseH, L.tunnelD, 0.03 * S, 2, 2.5), matAsphalt));
    floorSlab.position.set(0, L.baseH * 0.5, 0);
    floorGroup.add(floorSlab);

    const drainRecess = makeMesh('cw_drain_channel', makeRoundedBox(0.46 * S, 0.022 * S, L.tunnelD - 0.36 * S, 0.006 * S, 1, 2.5), matIron);
    drainRecess.position.set(0, L.baseH + 0.008 * S, 0);
    floorGroup.add(drainRecess);

    const grateBarGeo = makeRoundedBox(0.40 * S, 0.016 * S, 0.045 * S, 0.004 * S, 1, 2.5);
    const grateCount = Math.max(8, Math.round(bayLength * 2.2));
    for (let i = 0; i < grateCount; i++) {
        const zBar = -L.halfD + 0.34 * S + (i / (grateCount - 1)) * (L.tunnelD - 0.68 * S);
        const bar = makeMesh(`cw_drain_bar_${i + 1}`, grateBarGeo, matSteel);
        bar.position.set(0, L.baseH + 0.020 * S, zBar);
        floorGroup.add(bar);
    }
    grateBarGeo.dispose();

    const railGeo = makeRoundedBox(0.065 * S, 0.085 * S, L.tunnelD - 0.24 * S, 0.014 * S, 1, 2.5);
    for (const railX of [0.58 * S, 0.94 * S]) {
        const rail = makeMesh(`cw_conveyor_rail_${railX > 0.7 * S ? 'outer' : 'inner'}`, railGeo, matSteel);
        rail.position.set(railX, L.baseH + 0.038 * S, 0);
        floorGroup.add(rail);
    }
    railGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.tunnelD - 0.08 * S, 0.025 * S, 2, 2.5));
    const ledStripGeo = makeRoundedBox(0.032 * S, 0.028 * S, L.tunnelD - 0.56 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wallTarget = sgn > 0 ? leftWallGroup : rightWallGroup;
        const curb = markNamedPart(makeMesh(`cw_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matCurb));
        curb.position.set(sgn * (L.halfW - L.curbW * 0.5 - 0.03 * S), L.baseH + L.curbH * 0.5 - 0.01 * S, 0);
        wallTarget.add(curb);

        const led = makeMesh(`cw_guide_led_${sgn > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
        led.position.set(sgn * (L.innerHalfW + 0.02 * S), L.baseH + L.curbH * 0.68, 0);
        wallTarget.add(led);
    }
    curbGeo.dispose();
    ledStripGeo.dispose();

    const archCount = bayLength >= 5.5 ? 4 : 3;
    const archZs = [];
    for (let i = 0; i < archCount; i++) {
        archZs.push(-L.halfD + 0.36 * S + (i / (archCount - 1)) * (L.tunnelD - 0.72 * S));
    }

    const colH = L.bayH - L.baseH - L.curbH + 0.16 * S;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.026 * S, 2, 2.5));
    const basePlateGeo = makeRoundedBox(L.colW + 0.08 * S, 0.045 * S, L.colD + 0.08 * S, 0.01 * S, 1, 2.5);
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.12 * S, 0.24 * S, L.colD + 0.02 * S, 0.026 * S, 2, 2.5));
    const colX = L.halfW - L.curbW * 0.5 - 0.03 * S;

    archZs.forEach((zPos, idx) => {
        for (const sgn of [-1, 1]) {
            const wallTarget = sgn > 0 ? leftWallGroup : rightWallGroup;
            const plate = makeMesh(`cw_col_plate_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, basePlateGeo, matIron);
            plate.position.set(sgn * colX, L.baseH + L.curbH + 0.012 * S, zPos);
            wallTarget.add(plate);

            const col = makeMesh(`cw_portal_col_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, colGeo, matFrame);
            col.position.set(sgn * colX, L.baseH + L.curbH + colH * 0.5 - 0.02 * S, zPos);
            wallTarget.add(col);

            makeStrutBetween(
                `cw_gusset_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (colX - 0.06 * S), L.bayH - 0.42 * S, zPos],
                [sgn * (colX - 0.44 * S), L.bayH - 0.02 * S, zPos],
                0.038 * S, matIron, { embed: 0.03 * S, radialSeg: 8, parent: wallTarget }
            );
        }
        const beam = makeMesh(`cw_portal_beam_${idx + 1}`, beamGeo, matFrame);
        beam.position.set(0, L.bayH + 0.06 * S, zPos);
        roofGroup.add(beam);
    });
    colGeo.dispose();
    basePlateGeo.dispose();
    beamGeo.dispose();

    const segSpan = (archZs[archZs.length - 1] - archZs[0]) / (archCount - 1);
    const panelSpan = segSpan - L.colD + 0.04 * S;
    const wainscotGeo = makeRoundedBox(0.11 * S, 0.62 * S, panelSpan, 0.018 * S, 1, 2.5);
    const glassGeo = makeRoundedBox(0.035 * S, 1.48 * S, panelSpan - 0.04 * S, 0.008 * S, 1, 2.4);
    const sideRailGeo = makeRoundedBox(0.055 * S, 0.055 * S, panelSpan + 0.02 * S, 0.012 * S, 1, 2.5);

    for (let i = 0; i < archCount - 1; i++) {
        const zMid = (archZs[i] + archZs[i + 1]) * 0.5;
        for (const sgn of [-1, 1]) {
            const wallTarget = sgn > 0 ? leftWallGroup : rightWallGroup;
            const wainscot = makeMesh(`cw_wainscot_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, wainscotGeo, matFascia);
            wainscot.position.set(sgn * colX, L.baseH + L.curbH + 0.30 * S, zMid);
            wallTarget.add(wainscot);

            const glass = makeMesh(`cw_window_glass_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
            glass.position.set(sgn * colX, L.baseH + L.curbH + 1.34 * S, zMid);
            wallTarget.add(glass);

            const guard = makeMesh(`cw_guardrail_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
            guard.position.set(sgn * (colX - 0.14 * S), L.baseH + L.curbH + 0.72 * S, zMid);
            wallTarget.add(guard);
        }
    }
    wainscotGeo.dispose();
    glassGeo.dispose();
    sideRailGeo.dispose();

    const roofMain = markNamedPart(makeMesh(
        'cw_roof_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.16 * S, L.roofH, L.tunnelD + 0.12 * S, 0.055 * S, 2, 2.5)),
        matFascia
    ));
    roofMain.position.set(0, L.roofY, 0);
    roofGroup.add(roofMain);

    const roofTrim = makeMesh(
        'cw_roof_stripe_trim',
        makeRoundedBox(L.totalW + 0.22 * S, 0.12 * S, L.tunnelD + 0.18 * S, 0.028 * S, 2, 2.5),
        matFrame
    );
    roofTrim.position.set(0, L.roofY - 0.12 * S, 0);
    roofGroup.add(roofTrim);

    const roofParapet = makeMesh(
        'cw_roof_parapet',
        makeRoundedBox(L.totalW - 0.36 * S, 0.14 * S, L.tunnelD - 0.42 * S, 0.03 * S, 2, 2.5),
        matIron
    );
    roofParapet.position.set(0, L.roofY + L.roofH * 0.5 + 0.05 * S, 0);
    roofGroup.add(roofParapet);

    const roofTankGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.06 * S], [0.24 * S, 1.32 * S], [0.22 * S, 1.38 * S], [0, 1.38 * S]
    ], lodSeg(16, 10));
    roofTankGeo.rotateZ(Math.PI * 0.5);
    const roofTank = markNamedPart(makeMesh('cw_roof_water_tank', roofTankGeo, matTank));
    roofTank.position.set(0.72 * S, L.roofY + L.roofH * 0.5 + 0.34 * S, -0.45 * S);
    roofGroup.add(roofTank);
    roofTankGeo.dispose();

    const saddleGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.42 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-0.42 * S, 0.42 * S]) {
        const saddle = makeMesh(`cw_roof_tank_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matIron);
        saddle.position.set(0.03 * S + sx, L.roofY + L.roofH * 0.5 + 0.18 * S, -0.45 * S);
        roofGroup.add(saddle);
    }
    saddleGeo.dispose();

    const hvacUnit = makeMesh(
        'cw_roof_hvac_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.96 * S, 0.42 * S, 0.78 * S, 0.09 * S, 0.06 * S, 0.02 * S, { upAxis: '+y' })),
        matSteel
    );
    hvacUnit.position.set(-0.88 * S, L.roofY + L.roofH * 0.5 + 0.26 * S, 0.58 * S);
    roofGroup.add(hvacUnit);

    const signBox = markNamedPart(makeMesh(
        'cw_hero_sign_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(2.68 * S, 0.86 * S, 0.22 * S, 0.08 * S, 0.05 * S, 0.024 * S, { upAxis: '+z' })),
        matFrame
    ));
    signBox.position.set(0, L.roofY + L.roofH * 0.5 + 0.54 * S, L.halfD - 0.14 * S);
    roofGroup.add(signBox);

    mountSurfaceDecal('cw_hero_sign_graphic', signBox, matSignDecal, [2.46 * S, 0.68 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: roofGroup
    });

    const signPostGeo = makeRoundedBox(0.12 * S, 0.34 * S, 0.12 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-0.94 * S, 0.94 * S]) {
        const post = makeMesh(`cw_sign_post_${sx > 0 ? 'l' : 'r'}`, signPostGeo, matIron);
        post.position.set(sx, L.roofY + L.roofH * 0.5 + 0.10 * S, L.halfD - 0.14 * S);
        roofGroup.add(post);
    }
    signPostGeo.dispose();

    const exitPlaque = makeMesh('cw_exit_sign_box', makeRoundedBox(1.96 * S, 0.36 * S, 0.12 * S, 0.02 * S, 2, 2.5), matIron);
    exitPlaque.position.set(0, L.roofY + 0.04 * S, -L.halfD - 0.10 * S);
    roofGroup.add(exitPlaque);
    mountSurfaceDecal('cw_exit_sign_graphic', exitPlaque, matExitDecal, [1.82 * S, 0.28 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: roofGroup
    });

    const trafficHousing = makeMesh('cw_entry_signal_box', makeRoundedBox(0.24 * S, 0.44 * S, 0.18 * S, 0.024 * S, 2, 2.5), matIron);
    trafficHousing.position.set(L.innerHalfW - 0.12 * S, L.bayH - 0.16 * S, L.halfD + 0.08 * S);
    roofGroup.add(trafficHousing);
    const lensGeo = new THREE.SphereGeometry(0.068 * S, 12, 10);
    const lensTop = makeMesh('cw_signal_lens_top', lensGeo, matHazard, false);
    lensTop.position.set(L.innerHalfW - 0.12 * S, L.bayH - 0.06 * S, L.halfD + 0.16 * S);
    const lensBot = makeMesh('cw_signal_lens_go', lensGeo, matGlow, false);
    lensBot.position.set(L.innerHalfW - 0.12 * S, L.bayH - 0.24 * S, L.halfD + 0.16 * S);
    roofGroup.add(lensTop, lensBot);
    lensGeo.dispose();

    const sprayZ = L.halfD - 0.72 * S;
    const sprayArchPts = [
        [-L.innerHalfW + 0.08 * S, L.baseH + L.curbH, sprayZ],
        [-L.innerHalfW + 0.08 * S, L.bayH - 0.46 * S, sprayZ],
        [-L.innerHalfW + 0.42 * S, L.bayH - 0.12 * S, sprayZ],
        [0, L.bayH - 0.08 * S, sprayZ],
        [L.innerHalfW - 0.42 * S, L.bayH - 0.12 * S, sprayZ],
        [L.innerHalfW - 0.08 * S, L.bayH - 0.46 * S, sprayZ],
        [L.innerHalfW - 0.08 * S, L.baseH + L.curbH, sprayZ]
    ];
    const sprayArch = markNamedPart(makeMesh('cw_soap_spray_arch', makeTaperedTube(sprayArchPts, L.rPipe, 20, 10), matSteel));
    animGroup.add(sprayArch);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.05 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const nozzleSpots = [
        [-L.innerHalfW + 0.12 * S, 1.05 * S, -Math.PI * 0.5],
        [-L.innerHalfW + 0.12 * S, 1.72 * S, -Math.PI * 0.5],
        [-0.78 * S, L.bayH - 0.12 * S, Math.PI],
        [0, L.bayH - 0.10 * S, Math.PI],
        [0.78 * S, L.bayH - 0.12 * S, Math.PI],
        [L.innerHalfW - 0.12 * S, 1.72 * S, Math.PI * 0.5],
        [L.innerHalfW - 0.12 * S, 1.05 * S, Math.PI * 0.5]
    ];
    nozzleSpots.forEach(([nx, ny, rz], idx) => {
        const noz = makeMesh(`cw_spray_nozzle_${idx + 1}`, nozzleGeo, matBrass);
        noz.position.set(nx, ny, sprayZ);
        noz.rotation.z = rz;
        animGroup.add(noz);
    });
    nozzleGeo.dispose();

    const vSpindleGeo = makeLatheProfile([
        [0, -L.brushH * 0.52], [0.068 * S, -L.brushH * 0.52],
        [0.068 * S, L.brushH * 0.52], [0, L.brushH * 0.52]
    ], lodSeg(12, 8));
    const vCapGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.055 * S], [0.14 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    const vTierGeo = makeBeveledExtrude(makeCogPoints(12, L.rBrush, L.rBrush * 0.72, 0.52), 0.38 * S, 0.026 * S, { axis: 'z', bevelSegments: 1 });
    vTierGeo.rotateX(Math.PI * 0.5);
    const motorGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.16 * S, 0.05 * S], [0.16 * S, 0.28 * S], [0.12 * S, 0.32 * S], [0, 0.32 * S]
    ], lodSeg(12, 8));

    const vBrushZs = brushDensity === 2 ? [L.halfD * 0.34, -L.halfD * 0.18] : [L.halfD * 0.16];
    vBrushZs.forEach((bz, pairIdx) => {
        for (const sgn of [1, -1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const pivotName = (pairIdx === 0 && sgn > 0)
                ? 'rotor_pivot'
                : (pairIdx === 0 ? 'rotor_r_pivot' : `rotor_rear_${sideTag}_pivot`);
            const brushPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.brushX, L.brushCenterY, bz], {
                role: 'brush_roller', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: sgn * 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }));

            brushPivot.add(makeMesh(`cw_vbrush_spindle_${pairIdx + 1}_${sideTag}`, vSpindleGeo, matBrushHubV));
            const topCap = makeMesh(`cw_vbrush_topcap_${pairIdx + 1}_${sideTag}`, vCapGeo, matBrushHubV);
            topCap.position.set(0, L.brushH * 0.46, 0);
            const botCap = makeMesh(`cw_vbrush_botcap_${pairIdx + 1}_${sideTag}`, vCapGeo, matBrushHubV);
            botCap.position.set(0, -L.brushH * 0.46, 0);
            botCap.rotation.z = Math.PI;
            brushPivot.add(topCap, botCap);

            for (let t = 0; t < 4; t++) {
                const ty = -L.brushH * 0.34 + t * (L.brushH * 0.226);
                const tier = makeMesh(`cw_vbrush_tier_${pairIdx + 1}_${sideTag}_${t + 1}`, vTierGeo, matBrushV);
                tier.position.set(0, ty, 0);
                tier.rotation.y = (t % 2) * (Math.PI / 12);
                brushPivot.add(tier);
            }

            const motorY = L.bayH - 0.14 * S;
            const motor = makeMesh(`cw_vbrush_motor_${pairIdx + 1}_${sideTag}`, motorGeo, matIron);
            motor.position.set(sgn * L.brushX, motorY - 0.10 * S, bz);
            roofGroup.add(motor);

            makeStrutBetween(
                `cw_vbrush_shaft_${pairIdx + 1}_${sideTag}`,
                [sgn * L.brushX, L.brushCenterY + L.brushH * 0.48, bz],
                [sgn * L.brushX, motorY + 0.04 * S, bz],
                0.044 * S, matSteel, { embed: 0.04 * S, radialSeg: 10, parent: roofGroup }
            );
            makeStrutBetween(
                `cw_vbrush_arm_${pairIdx + 1}_${sideTag}`,
                [sgn * L.brushX, motorY + 0.06 * S, bz],
                [sgn * (colX - 0.04 * S), L.bayH + 0.02 * S, bz],
                0.055 * S, matFrame, { embed: 0.05 * S, radialSeg: 8, parent: roofGroup }
            );
        }
    });
    vSpindleGeo.dispose();
    vCapGeo.dispose();
    vTierGeo.dispose();
    motorGeo.dispose();

    const topBrushZ = brushDensity === 2 ? L.halfD * 0.06 : -L.halfD * 0.18;
    const topBrushPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.topBrushY, topBrushZ], {
        role: 'overhead_brush_roller', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hSpindleGeo = makeLatheProfile([
        [0, -L.topBrushLen * 0.54], [0.064 * S, -L.topBrushLen * 0.54],
        [0.064 * S, L.topBrushLen * 0.54], [0, L.topBrushLen * 0.54]
    ], lodSeg(12, 8));
    hSpindleGeo.rotateZ(-Math.PI * 0.5);
    topBrushPivot.add(makeMesh('cw_hbrush_spindle', hSpindleGeo, matBrushHubH));
    hSpindleGeo.dispose();

    const hTierGeo = makeBeveledExtrude(makeCogPoints(12, L.rTopBrush, L.rTopBrush * 0.74, 0.50), 0.38 * S, 0.024 * S, { axis: 'x', bevelSegments: 1 });
    for (let t = 0; t < 5; t++) {
        const tx = -L.topBrushLen * 0.38 + t * (L.topBrushLen * 0.19);
        const hTier = makeMesh(`cw_hbrush_tier_${t + 1}`, hTierGeo, matBrushH);
        hTier.position.set(tx, 0, 0);
        hTier.rotation.x = (t % 2) * (Math.PI / 12);
        topBrushPivot.add(hTier);
    }
    hTierGeo.dispose();

    const hangerX = L.topBrushLen * 0.52;
    const bearingGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bearing = makeMesh(`cw_hbrush_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matIron);
        bearing.position.set(sgn * hangerX, L.topBrushY, topBrushZ);
        roofGroup.add(bearing);

        makeStrutBetween(
            `cw_hbrush_hanger_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * hangerX, L.topBrushY + 0.04 * S, topBrushZ],
            [sgn * hangerX, L.bayH + 0.08 * S, topBrushZ],
            0.052 * S, matFrame, { embed: 0.05 * S, radialSeg: 8, parent: roofGroup }
        );
    }
    bearingGeo.dispose();

    if (hasDryerArch) {
        const dryerZ = -L.halfD + 0.62 * S;
        const plenum = markNamedPart(makeMesh(
            'cw_dryer_plenum',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 1.92, 0.34 * S, 0.48 * S, 0.04 * S, 2, 2.5)),
            matFrame
        ));
        plenum.position.set(0, L.bayH - 0.18 * S, dryerZ);
        roofGroup.add(plenum);

        const blowerGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.22 * S, 0.18 * S], [0.16 * S, 0.34 * S], [0.12 * S, 0.44 * S], [0, 0.44 * S]
        ], lodSeg(14, 10));
        for (const [bIdx, bx] of [-0.76 * S, 0, 0.76 * S].entries()) {
            const blower = makeMesh(`cw_dryer_blower_${bIdx + 1}`, blowerGeo, matIron);
            blower.position.set(bx, L.bayH - 0.32 * S, dryerZ);
            blower.rotation.z = Math.PI;
            roofGroup.add(blower);
        }
        blowerGeo.dispose();

        const sideDuctGeo = makeRoundedBox(0.22 * S, 0.54 * S, 0.24 * S, 0.028 * S, 2, 2.5);
        for (const sgn of [-1, 1]) {
            const duct = makeMesh(`cw_dryer_side_duct_${sgn > 0 ? 'l' : 'r'}`, sideDuctGeo, matSteel);
            duct.position.set(sgn * (L.innerHalfW - 0.10 * S), L.bayH - 0.56 * S, dryerZ);
            roofGroup.add(duct);
        }
        sideDuctGeo.dispose();
    }

    const kioskX = L.halfW + 0.34 * S;
    const kioskZ = L.halfD - 0.58 * S;
    const kioskPedestal = makeMesh('cw_kiosk_pedestal', makeRoundedBox(0.58 * S, 0.18 * S, 0.56 * S, 0.024 * S, 2, 2.5), matCurb);
    kioskPedestal.position.set(kioskX, 0.09 * S, kioskZ);
    const kioskBody = markNamedPart(makeMesh(
        'cw_pay_kiosk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 1.48 * S, 0.40 * S, 0.036 * S, 2, 2.5)),
        matFascia
    ));
    kioskBody.position.set(kioskX, 0.16 * S + 0.74 * S, kioskZ);
    const kioskHood = makeMesh('cw_kiosk_hood', makeRoundedBox(0.50 * S, 0.12 * S, 0.52 * S, 0.022 * S, 2, 2.5), matFrame);
    kioskHood.position.set(kioskX, 1.66 * S, kioskZ + 0.04 * S);
    const kioskBeacon = makeMesh('cw_kiosk_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    kioskBeacon.position.set(kioskX, 1.78 * S, kioskZ);
    leftWallGroup.add(kioskPedestal, kioskBody, kioskHood, kioskBeacon);

    mountSurfaceDecal('cw_kiosk_screen_decal', kioskBody, matKioskDecal, [0.34 * S, 0.36 * S], {
        face: '+z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: leftWallGroup
    });

    const skidX = -L.halfW - 0.36 * S;
    const skidZ = -L.halfD * 0.32;
    const skidBase = makeMesh('cw_chem_skid_base', makeRoundedBox(0.64 * S, 0.16 * S, 1.36 * S, 0.024 * S, 2, 2.5), matCurb);
    skidBase.position.set(skidX, 0.08 * S, skidZ);
    rightWallGroup.add(skidBase);

    const chemTankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 1.06 * S], [L.rTank * 0.78, 1.18 * S], [0.06 * S, 1.24 * S], [0, 1.24 * S]
    ], lodSeg(16, 10));
    for (const [tIdx, tzOff] of [-0.34 * S, 0.34 * S].entries()) {
        const cTank = markNamedPart(makeMesh(`cw_soap_tank_${tIdx + 1}`, chemTankGeo, tIdx === 0 ? matTank : matHazard));
        cTank.position.set(skidX, 0.15 * S, skidZ + tzOff);
        rightWallGroup.add(cTank);

        makeStrutBetween(
            `cw_tank_riser_${tIdx + 1}`,
            [skidX, 1.32 * S, skidZ + tzOff],
            [-L.halfW + 0.12 * S, L.bayH + 0.02 * S, skidZ + tzOff],
            0.036 * S, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: rightWallGroup }
        );
    }
    chemTankGeo.dispose();

    const dialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 14);
    dialGeo.rotateZ(Math.PI * 0.5);
    const dialBezel = makeMesh('cw_manifold_gauge_bezel', dialGeo, matBrass);
    dialBezel.position.set(skidX - 0.18 * S, 0.88 * S, skidZ);
    rightWallGroup.add(dialBezel);
    dialGeo.dispose();
    mountSurfaceDecal('cw_manifold_gauge_face', dialBezel, matGaugeDecal, [0.18 * S, 0.18 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rightWallGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.095 * S, 0.04 * S], [0.095 * S, 0.18 * S], [0.06 * S, 0.18 * S]
    ], 12);
    flangeGeo.rotateZ(Math.PI * 0.5);
    const portA = makeMesh('cw_pipe_port_a', flangeGeo, matSteel);
    portA.position.set(skidX - 0.18 * S, 0.56 * S, skidZ - 0.34 * S);
    const portB = makeMesh('cw_pipe_port_b', flangeGeo, matSteel);
    portB.position.set(skidX - 0.18 * S, 0.30 * S, skidZ + 0.34 * S);
    rightWallGroup.add(portA, portB);
    flangeGeo.dispose();

    addSocket('port_a', animGroup, [skidX - 0.36 * S, 0.56 * S, skidZ - 0.34 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [skidX - 0.36 * S, 0.30 * S, skidZ + 0.34 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(floorGroup, { name: 'col_cw_floor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(leftWallGroup, { name: 'col_cw_wall_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rightWallGroup, { name: 'col_cw_wall_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(roofGroup, { name: 'col_cw_roof', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}
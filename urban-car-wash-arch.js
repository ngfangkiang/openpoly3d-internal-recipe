// Asset: urban_car_wash_arch | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Drive-through automated urban car wash gantry with 3 spinning foam brushes, spray arch, and control kiosk.

export const meta = {
    id: 'urban_car_wash_arch',
    name: 'Urban Car Wash Arch',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'drive_through_arch', 'pipe_ports'],
    sceneTags: ['car_wash', 'urban', 'city', 'arch', 'gantry', 'machinery', 'brushes', 'street'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_express', options: ['aqua_express', 'retro_diner', 'industrial_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.7, step: 0.1 },
        hasSprayBar: { type: 'boolean', group: 'structure', default: true },
        hasSideKiosk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aqua Express Bay',
            values: { colorway: 'aqua_express', accentColor: '', archHeight: 3.2, hasSprayBar: true, hasSideKiosk: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lane Arch',
            values: { colorway: 'industrial_yellow', accentColor: '', archHeight: 2.8, hasSprayBar: false, hasSideKiosk: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Retro Diner Deluxe',
            values: { colorway: 'retro_diner', accentColor: '', archHeight: 3.7, hasSprayBar: true, hasSideKiosk: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Neon Night Wash',
            values: { colorway: 'aqua_express', accentColor: '#00E5FF', archHeight: 3.3, hasSprayBar: true, hasSideKiosk: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fleet Depot Bay',
            values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', archHeight: 3.1, hasSprayBar: true, hasSideKiosk: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_vacuum_station', 'urban_gas_pump_canopy', 'urban_parking_barrier_gate', 'urban_ev_charger_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_express', 'retro_diner', 'industrial_yellow'], 'aqua_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 3.7, 3.2);
    const hasSprayBar = options.hasSprayBar !== undefined ? Boolean(options.hasSprayBar) : true;
    const hasSideKiosk = options.hasSideKiosk !== undefined ? Boolean(options.hasSideKiosk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, hasSprayBar, hasSideKiosk, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aqua_express: {
            body: '#2F6FD6',
            trim: '#2A3342',
            brushMain: '#38BDF8',
            brushBand: '#FFF6E5',
            steel: '#C4D0DC',
            brass: '#D4A24C',
            concrete: '#6B7280',
            rubber: '#252A32',
            hazard: '#F59E0B',
            glow: '#00E5FF'
        },
        retro_diner: {
            body: '#C93B4B',
            trim: '#2D3440',
            brushMain: '#F472B6',
            brushBand: '#FFF6E5',
            steel: '#D0DCE6',
            brass: '#E0B25A',
            concrete: '#737A86',
            rubber: '#242931',
            hazard: '#FBBF24',
            glow: '#FF3B6B'
        },
        industrial_yellow: {
            body: '#E09F1F',
            trim: '#323944',
            brushMain: '#2563EB',
            brushBand: '#FDE047',
            steel: '#B8C4D0',
            brass: '#C9953C',
            concrete: '#646B76',
            rubber: '#1F242B',
            hazard: '#EF4444',
            glow: '#FF9E2C'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.aqua_express;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayInnerW = 2.86 * S;
    const pillarW = 0.50 * S;
    const pillarD = 0.96 * S;
    const pillarX = (bayInnerW + pillarW) * 0.5;
    const apronH = 0.06 * S;
    const curbH = 0.14 * S;
    const pillarH = (archHeight - 0.62) * S;
    const headerH = 0.62 * S;
    const headerW = pillarX * 2 + pillarW + 0.24 * S;
    const headerD = 1.06 * S;
    const headerCenterY = apronH + pillarH + headerH * 0.5 - 0.04 * S;
    const roofTopY = headerCenterY + headerH * 0.5;
    const topBrushY = apronH + pillarH - 0.54 * S;
    const sideBrushCenterY = apronH + 1.08 * S;
    const sideBrushH = Math.min(1.62 * S, pillarH - 0.68 * S);

    const L = strictLayout({
        S,
        bayInnerW,
        pillarW,
        pillarD,
        pillarX,
        pillarH,
        apronW: pillarX * 2 + pillarW + 0.56 * S,
        apronH,
        apronD: 1.62 * S,
        curbH,
        headerW,
        headerH,
        headerD,
        headerCenterY,
        roofTopY,
        topBrushY,
        topBrushSpan: bayInnerW - 0.34 * S,
        rTopBrush: 0.30 * S,
        sideBrushX: pillarX - pillarW * 0.5 - 0.34 * S,
        sideBrushCenterY,
        sideBrushH,
        rSideBrush: 0.26 * S,
        rPipe: 0.042 * S,
        rNozzle: 0.024 * S,
        rGauge: 0.105 * S,
        rBlower: 0.24 * S,
        rBollard: 0.055 * S,
        rBeacon: 0.075 * S,
        kioskX: -(pillarX + pillarW * 0.5 + 0.44 * S),
        kioskZ: 0.28 * S,
        hasSprayBar: hasSprayBar ? 1 : 0,
        hasSideKiosk: hasSideKiosk ? 1 : 0
    });

    const matBody = makeMat('mat_wash_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.42,
        metalness: 0.14,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.22,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wash_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.48,
        metalness: 0.26,
        hdrMetalness: 0.55,
        microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_wash_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.10
    });
    const matSteel = makeMat('mat_wash_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_wash_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matConcrete = makeMat('mat_wash_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_wash_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBrushTop = makeMat('mat_wash_brush_top', 'cloth_accent', {
        color: pal.brushMain,
        roughness: 0.68,
        metalness: 0.02,
        aoAxis: 'radial_x',
        microKind: 'cloth_fold'
    });
    const matBrushTopBand = makeMat('mat_wash_brush_top_band', 'cloth_accent', {
        color: pal.brushBand,
        roughness: 0.64,
        metalness: 0.02,
        aoAxis: 'radial_x'
    });
    const matBrushSide = makeMat('mat_wash_brush_side', 'cloth_accent', {
        color: pal.brushMain,
        roughness: 0.68,
        metalness: 0.02,
        aoAxis: 'radial_y',
        microKind: 'cloth_fold'
    });
    const matBrushSideBand = makeMat('mat_wash_brush_side_band', 'cloth_accent', {
        color: pal.brushBand,
        roughness: 0.64,
        metalness: 0.02,
        aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_wash_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_express;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wash_body) matByName.mat_wash_body.color.set(p.body);
        if (matByName.mat_wash_trim) matByName.mat_wash_trim.color.set(p.trim);
        if (matByName.mat_wash_hazard) matByName.mat_wash_hazard.color.set(p.hazard);
        if (matByName.mat_wash_steel) matByName.mat_wash_steel.color.set(p.steel);
        if (matByName.mat_wash_brass) matByName.mat_wash_brass.color.set(p.brass);
        if (matByName.mat_wash_brush_top) matByName.mat_wash_brush_top.color.set(p.brushMain);
        if (matByName.mat_wash_brush_top_band) matByName.mat_wash_brush_top_band.color.set(p.brushBand);
        if (matByName.mat_wash_brush_side) matByName.mat_wash_brush_side.color.set(p.brushMain);
        if (matByName.mat_wash_brush_side_band) matByName.mat_wash_brush_side_band.color.set(p.brushBand);
        if (matByName.mat_wash_glow) {
            matByName.mat_wash_glow.color.set(g);
            setDayEmissive(matByName.mat_wash_glow, g, 0.35);
            setNightEmissive(matByName.mat_wash_glow, g, 1.65);
        }
    });

    // 1. Concrete Drive-Through Apron, Drain Grate & Guide Curbs
    const apron = markNamedPart(makeMesh('wash_concrete_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.02 * S, 2, 2.5), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const drainTray = makeMesh('wash_drain_frame', makeRoundedBox(L.bayInnerW - 0.44 * S, 0.022 * S, 0.44 * S, 0.008 * S, 1, 2.6), matTrim);
    drainTray.position.set(0, L.apronH + 0.008 * S, 0);
    animGroup.add(drainTray);

    const grateBarGeo = makeRoundedBox(L.bayInnerW - 0.52 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.6);
    for (let i = -3; i <= 3; i++) {
        const bar = makeMesh(`wash_drain_grate_${i + 4}`, grateBarGeo, matSteel);
        bar.position.set(0, L.apronH + 0.020 * S, i * 0.052 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // 2. Left & Right Structural Pillars (grouped for clean open-lane colliders)
    const pillarGroupL = makeGroup('wash_pillar_l_group');
    const pillarGroupR = makeGroup('wash_pillar_r_group');
    animGroup.add(pillarGroupL, pillarGroupR);

    const pillarMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.045 * S, 2, 2.45));
    const curbGeo = makeRoundedBox(L.pillarW + 0.22 * S, L.curbH, L.apronD - 0.14 * S, 0.03 * S, 2, 2.5);
    const bumperGeo = makeRoundedBox(0.08 * S, 0.22 * S, L.pillarD + 0.12 * S, 0.024 * S, 2, 2.5);
    const collarGeo = makeRoundedBox(L.pillarW + 0.08 * S, 0.14 * S, L.pillarD + 0.08 * S, 0.025 * S, 2, 2.5);
    const bayRecessGeo = makeRecessedPanel(0.06 * S, L.pillarH * 0.62, L.pillarD * 0.56, 0.055 * S, 0.032 * S, 0.012 * S, { upAxis: '+x' });
    const bayRecessGeoNeg = makeRecessedPanel(0.06 * S, L.pillarH * 0.62, L.pillarD * 0.56, 0.055 * S, 0.032 * S, 0.012 * S, { upAxis: '-x' });
    const ledStripGeo = makeRoundedBox(0.038 * S, L.pillarH * 0.66, 0.042 * S, 0.010 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grp = sgn > 0 ? pillarGroupL : pillarGroupR;
        const px = sgn * L.pillarX;

        const curb = makeMesh(`wash_curb_${tag}`, curbGeo, matHazard);
        curb.position.set(px, L.apronH + L.curbH * 0.5 - 0.01 * S, 0);
        grp.add(curb);

        const col = markNamedPart(makeMesh(`wash_pillar_${tag}`, pillarMainGeo, matBody));
        col.position.set(px, L.apronH + L.pillarH * 0.5, 0);
        grp.add(col);

        const baseCollar = makeMesh(`wash_pillar_collar_bot_${tag}`, collarGeo, matTrim);
        baseCollar.position.set(px, L.apronH + L.curbH + 0.05 * S, 0);
        const topCollar = makeMesh(`wash_pillar_collar_top_${tag}`, collarGeo, matTrim);
        topCollar.position.set(px, L.apronH + L.pillarH - 0.09 * S, 0);
        grp.add(baseCollar, topCollar);

        const rubberBump = makeMesh(`wash_wheel_bumper_${tag}`, bumperGeo, matRubber);
        rubberBump.position.set(px - sgn * (L.pillarW * 0.5 + 0.035 * S), L.apronH + 0.24 * S, 0);
        grp.add(rubberBump);

        const outerRecess = makeMesh(`wash_pillar_panel_${tag}`, sgn > 0 ? bayRecessGeo : bayRecessGeoNeg, matTrim);
        outerRecess.position.set(px + sgn * (L.pillarW * 0.5 + 0.012 * S), L.apronH + L.pillarH * 0.52, 0);
        grp.add(outerRecess);

        for (const sz of [-1, 1]) {
            const led = makeMesh(`wash_pillar_led_${tag}_${sz > 0 ? 'f' : 'b'}`, ledStripGeo, matGlow, false);
            led.position.set(px - sgn * (L.pillarW * 0.36), L.apronH + L.pillarH * 0.52, sz * (L.pillarD * 0.5 + 0.012 * S));
            grp.add(led);
        }
    }
    pillarMainGeo.dispose();
    curbGeo.dispose();
    bumperGeo.dispose();
    collarGeo.dispose();
    bayRecessGeo.dispose();
    bayRecessGeoNeg.dispose();
    ledStripGeo.dispose();

    // 3. Overhead Gantry Header, Illuminated Marquee Signs & Roof Blowers
    const headerGroup = makeGroup('wash_header_group');
    animGroup.add(headerGroup);

    const headerBody = markNamedPart(makeMesh('wash_gantry_header', bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.055 * S, 2, 2.4)), matBody));
    headerBody.position.set(0, L.headerCenterY, 0);
    headerGroup.add(headerBody);

    const roofCap = makeMesh('wash_roof_cap', makeRoundedBox(L.headerW - 0.18 * S, 0.08 * S, L.headerD - 0.16 * S, 0.025 * S, 2, 2.5), matTrim);
    roofCap.position.set(0, L.roofTopY + 0.025 * S, 0);
    headerGroup.add(roofCap);

    const fasciaBandGeo = makeRoundedBox(L.headerW + 0.06 * S, 0.075 * S, L.headerD + 0.06 * S, 0.018 * S, 2, 2.5);
    const fasciaBot = makeMesh('wash_fascia_band_bot', fasciaBandGeo, matTrim);
    fasciaBot.position.set(0, L.headerCenterY - L.headerH * 0.44, 0);
    headerGroup.add(fasciaBot);
    fasciaBandGeo.dispose();

    // Front & Rear Sign Housings + 512px Canvas Marquee Decals
    const signW = 2.52 * S;
    const signH = 0.40 * S;
    const signBoxGeo = makeRoundedBox(signW, signH, 0.10 * S, 0.024 * S, 2, 2.5);
    const frontSignBox = markNamedPart(makeMesh('wash_sign_front_box', signBoxGeo, matTrim));
    frontSignBox.position.set(0, L.headerCenterY + 0.03 * S, L.headerD * 0.5 + 0.032 * S);
    const rearSignBox = markNamedPart(makeMesh('wash_sign_rear_box', signBoxGeo, matTrim));
    rearSignBox.position.set(0, L.headerCenterY + 0.03 * S, -(L.headerD * 0.5 + 0.032 * S));
    headerGroup.add(frontSignBox, rearSignBox);
    signBoxGeo.dispose();

    const matSignFront = makeCanvasDecal('mat_wash_sign_front', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#0F172A');
        grad.addColorStop(0.5, '#1E293B');
        grad.addColorStop(1, '#0F172A');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AUTO CAR WASH', w * 0.5, h * 0.52, w - 110);

        ctx2d.fillStyle = glowHex;
        for (const bx of [44, w - 44]) {
            ctx2d.beginPath();
            ctx2d.arc(bx, h * 0.46, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.arc(bx + (bx < w * 0.5 ? 20 : -20), h * 0.70, 9, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('wash_front_marquee_decal', frontSignBox, matSignFront, [signW * 0.94, signH * 0.86], {
        face: '+z', surfaceOffset: 0.005 * S, parent: headerGroup
    });

    const matSignRear = makeCanvasDecal('mat_wash_sign_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111827';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXIT  •  AIR DRY', w * 0.5, h * 0.52, w - 80);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: pal.hazard, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('wash_rear_marquee_decal', rearSignBox, matSignRear, [signW * 0.94, signH * 0.86], {
        face: '-z', surfaceOffset: 0.005 * S, parent: headerGroup
    });

    // Twin Rooftop Air-Blower Turbine Pods + Roof Status Beacons (Top-Down & Back-3/4 Polish)
    const blowerDrumGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rBlower * 0.88, -0.22 * S],
        [L.rBlower, -0.17 * S],
        [L.rBlower, 0.17 * S],
        [L.rBlower * 0.88, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    blowerDrumGeo.rotateZ(Math.PI * 0.5);
    const blowerMountGeo = makeRoundedBox(0.52 * S, 0.12 * S, 0.44 * S, 0.02 * S, 1, 2.5);
    const beaconStemGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.072 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * 0.82 * S;
        const mount = makeMesh(`wash_blower_mount_${tag}`, blowerMountGeo, matTrim);
        mount.position.set(bx, L.roofTopY + 0.09 * S, -0.06 * S);
        const drum = markNamedPart(makeMesh(`wash_roof_blower_${tag}`, blowerDrumGeo, matSteel));
        drum.position.set(bx, L.roofTopY + 0.30 * S, -0.06 * S);
        headerGroup.add(mount, drum);

        const bStem = makeMesh(`wash_beacon_base_${tag}`, beaconStemGeo, matTrim);
        bStem.position.set(sx * (L.headerW * 0.40), L.roofTopY + 0.05 * S, 0.22 * S);
        const bDome = makeMesh(`wash_roof_beacon_${tag}`, beaconDomeGeo, matGlow, false);
        bDome.position.set(sx * (L.headerW * 0.40), L.roofTopY + 0.15 * S, 0.22 * S);
        headerGroup.add(bStem, bDome);
    }
    blowerDrumGeo.dispose();
    blowerMountGeo.dispose();
    beaconStemGeo.dispose();
    beaconDomeGeo.dispose();

    const roofConduit = makeMesh('wash_roof_conduit', makeRoundedBox(1.56 * S, 0.07 * S, 0.14 * S, 0.016 * S, 1, 2.5), matTrim);
    roofConduit.position.set(0, L.roofTopY + 0.10 * S, -0.24 * S);
    headerGroup.add(roofConduit);

    // 4. Rotary Brush Assembly 1: Top Horizontal Foam Roller (`rotor_pivot`, X-axis spin, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topBrushY, 0], {
        role: 'wash_top_roller',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const topAxleGeo = makeLatheProfile([
        [0, -(L.bayInnerW * 0.5 + 0.04 * S)],
        [0.048 * S, -(L.bayInnerW * 0.5 + 0.04 * S)],
        [0.048 * S, L.bayInnerW * 0.5 + 0.04 * S],
        [0, L.bayInnerW * 0.5 + 0.04 * S]
    ], 12);
    topAxleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('wash_top_brush_axle', topAxleGeo, matSteel));
    topAxleGeo.dispose();

    // Segmented foam bristle rings on top roller so X-axis spin is crisp and chunky
    const topSegCount = 9;
    const topSegLen = L.topBrushSpan / topSegCount;
    const topDiscGeo = makeLatheProfile([
        [0, -topSegLen * 0.44],
        [L.rTopBrush * 0.78, -topSegLen * 0.44],
        [L.rTopBrush, -topSegLen * 0.22],
        [L.rTopBrush * 0.94, 0],
        [L.rTopBrush, topSegLen * 0.22],
        [L.rTopBrush * 0.78, topSegLen * 0.44],
        [0, topSegLen * 0.44]
    ], 16);
    topDiscGeo.rotateZ(-Math.PI * 0.5);

    for (let i = 0; i < topSegCount; i++) {
        const xOff = -L.topBrushSpan * 0.5 + topSegLen * (i + 0.5);
        const isBand = i % 3 === 1;
        const disc = makeMesh(`wash_top_brush_seg_${i + 1}`, topDiscGeo, isBand ? matBrushTopBand : matBrushTop);
        disc.position.set(xOff, 0, 0);
        rotorPivot.add(disc);
    }
    topDiscGeo.dispose();

    // Hanger arms bridging top roller axle ends to the header/pillars (zero floating!)
    const hangerGeo = makeRoundedBox(0.10 * S, 0.62 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const bearingCapGeo = makeLatheProfile([
        [0, -0.05 * S], [0.09 * S, -0.05 * S], [0.09 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    bearingCapGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.bayInnerW * 0.5 - 0.04 * S);
        const hanger = makeMesh(`wash_top_hanger_${tag}`, hangerGeo, matTrim);
        hanger.position.set(hx, L.topBrushY + 0.28 * S, 0);
        const cap = makeMesh(`wash_top_bearing_${tag}`, bearingCapGeo, matBrass);
        cap.position.set(hx, L.topBrushY, 0);
        animGroup.add(hanger, cap);
    }
    hangerGeo.dispose();
    bearingCapGeo.dispose();

    // 5. Rotary Brush Assemblies 2 & 3: Left & Right Vertical Side Rollers (`brush_l_pivot` / `brush_r_pivot`, Y-axis spin, radial_y AO)
    const sideSegCount = 7;
    const sideSegH = L.sideBrushH / sideSegCount;
    const sideDiscGeo = makeLatheProfile([
        [0, -sideSegH * 0.44],
        [L.rSideBrush * 0.78, -sideSegH * 0.44],
        [L.rSideBrush, -sideSegH * 0.20],
        [L.rSideBrush * 0.93, 0],
        [L.rSideBrush, sideSegH * 0.20],
        [L.rSideBrush * 0.78, sideSegH * 0.44],
        [0, sideSegH * 0.44]
    ], 16);
    const sideShaftGeo = makeLatheProfile([
        [0, -(L.sideBrushH * 0.5 + 0.14 * S)],
        [0.042 * S, -(L.sideBrushH * 0.5 + 0.14 * S)],
        [0.042 * S, L.sideBrushH * 0.5 + 0.18 * S],
        [0, L.sideBrushH * 0.5 + 0.18 * S]
    ], 10);
    const motorCapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.14 * S], [0.08 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * L.sideBrushX;
        const brushPivot = markNamedPart(mountPivotAtLocal(`brush_${tag}_pivot`, animGroup, [bx, L.sideBrushCenterY, 0.06 * S], {
            role: 'wash_side_roller',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sx > 0 ? 52 : -52, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        brushPivot.add(makeMesh(`wash_side_shaft_${tag}`, sideShaftGeo, matSteel));
        for (let i = 0; i < sideSegCount; i++) {
            const yOff = -L.sideBrushH * 0.5 + sideSegH * (i + 0.5);
            const isBand = i % 3 === 1;
            const disc = makeMesh(`wash_side_brush_${tag}_seg_${i + 1}`, sideDiscGeo, isBand ? matBrushSideBand : matBrushSide);
            disc.position.set(0, yOff, 0);
            brushPivot.add(disc);
        }

        // Top & bottom support arms bridging side roller shaft to inner pillar wall
        const pillarInnerX = sx * (L.pillarX - L.pillarW * 0.5 + 0.04 * S);
        const topArmY = L.sideBrushCenterY + L.sideBrushH * 0.5 + 0.14 * S;
        const botArmY = L.sideBrushCenterY - L.sideBrushH * 0.5 - 0.10 * S;
        makeStrutBetween(`wash_side_arm_top_${tag}`, [pillarInnerX, topArmY, 0.06 * S], [bx, topArmY, 0.06 * S], 0.042 * S, matTrim, { embed: 0.03 * S, parent: animGroup });
        makeStrutBetween(`wash_side_arm_bot_${tag}`, [pillarInnerX, botArmY, 0.06 * S], [bx, botArmY, 0.06 * S], 0.038 * S, matTrim, { embed: 0.03 * S, parent: animGroup });

        const motorCap = makeMesh(`wash_side_motor_${tag}`, motorCapGeo, matTrim);
        motorCap.position.set(bx, topArmY + 0.02 * S, 0.06 * S);
        animGroup.add(motorCap);
    }
    sideDiscGeo.dispose();
    sideShaftGeo.dispose();
    motorCapGeo.dispose();

    // 6. High-Pressure Spray Nozzle Arch & Rear Blower Shroud (Structure Knob: hasSprayBar)
    if (hasSprayBar) {
        const sprayZ = L.pillarD * 0.42;
        const archPts = [
            [-(L.bayInnerW * 0.5 - 0.02 * S), L.apronH + 0.36 * S, sprayZ],
            [-(L.bayInnerW * 0.5 - 0.04 * S), L.apronH + L.pillarH - 0.36 * S, sprayZ],
            [-(L.bayInnerW * 0.32), L.apronH + L.pillarH - 0.08 * S, sprayZ],
            [0, L.apronH + L.pillarH - 0.05 * S, sprayZ],
            [L.bayInnerW * 0.32, L.apronH + L.pillarH - 0.08 * S, sprayZ],
            [L.bayInnerW * 0.5 - 0.04 * S, L.apronH + L.pillarH - 0.36 * S, sprayZ],
            [L.bayInnerW * 0.5 - 0.02 * S, L.apronH + 0.36 * S, sprayZ]
        ];
        const sprayPipe = markNamedPart(makeMesh('wash_spray_arch_pipe', makeTaperedTube(archPts, L.rPipe, 24, 10), matSteel));
        animGroup.add(sprayPipe);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 1.15, 0], [L.rNozzle * 1.15, 0.035 * S], [L.rNozzle * 0.72, 0.075 * S], [0, 0.075 * S]
        ], 10);
        const nozzleSpecs = [
            { pos: [0, L.apronH + L.pillarH - 0.07 * S, sprayZ], rot: [Math.PI, 0, 0] },
            { pos: [-0.78 * S, L.apronH + L.pillarH - 0.09 * S, sprayZ], rot: [Math.PI, 0, 0.18] },
            { pos: [0.78 * S, L.apronH + L.pillarH - 0.09 * S, sprayZ], rot: [Math.PI, 0, -0.18] },
            { pos: [-(L.bayInnerW * 0.5 - 0.06 * S), L.apronH + L.pillarH * 0.68, sprayZ], rot: [0, 0, -Math.PI * 0.5] },
            { pos: [L.bayInnerW * 0.5 - 0.06 * S, L.apronH + L.pillarH * 0.68, sprayZ], rot: [0, 0, Math.PI * 0.5] },
            { pos: [-(L.bayInnerW * 0.5 - 0.06 * S), L.apronH + L.pillarH * 0.36, sprayZ], rot: [0, 0, -Math.PI * 0.5] },
            { pos: [L.bayInnerW * 0.5 - 0.06 * S, L.apronH + L.pillarH * 0.36, sprayZ], rot: [0, 0, Math.PI * 0.5] }
        ];
        nozzleSpecs.forEach((ns, idx) => {
            const noz = makeMesh(`wash_spray_nozzle_${idx + 1}`, nozzleGeo, matBrass);
            noz.position.set(ns.pos[0], ns.pos[1], ns.pos[2]);
            noz.rotation.set(ns.rot[0], ns.rot[1], ns.rot[2]);
            animGroup.add(noz);
        });
        nozzleGeo.dispose();

        // Rear overhead air-dryer nozzle cowl under the back edge of the gantry
        const dryerCowl = makeMesh('wash_rear_dryer_cowl', makeRoundedBox(L.bayInnerW - 0.28 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.4, 0.86), matTrim);
        dryerCowl.position.set(0, L.headerCenterY - L.headerH * 0.5 - 0.08 * S, -L.headerD * 0.34);
        headerGroup.add(dryerCowl);
    }

    // 7. Right-Flank (+X) Pressurized Water & Foam Pipe Manifold + Circular PSI Gauge + Pipe Ports
    const pipeX = L.pillarX + L.pillarW * 0.5 + 0.11 * S;
    const manifoldPts = [
        [pipeX, L.apronH + 0.42 * S, -0.22 * S],
        [pipeX, L.apronH + 1.56 * S, -0.22 * S],
        [pipeX, L.apronH + 1.56 * S, 0.16 * S],
        [pipeX - 0.12 * S, L.apronH + 1.56 * S, 0.16 * S]
    ];
    animGroup.add(makeMesh('wash_supply_manifold', makeTaperedTube(manifoldPts, 0.048 * S, 16, 10), matSteel));

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.125 * S, 0], [0.125 * S, 0.038 * S], [0.09 * S, 0.038 * S], [0.09 * S, 0.14 * S], [0.055 * S, 0.14 * S]
    ], 14);
    const portA = makeMesh('wash_pipe_flange_a', flangeGeo, matTrim);
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(pipeX + 0.02 * S, L.apronH + 0.54 * S, -0.22 * S);
    const portB = makeMesh('wash_pipe_flange_b', flangeGeo, matTrim);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(pipeX + 0.02 * S, L.apronH + 1.18 * S, -0.22 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // Circular Brass Pressure Gauge Housing + Clipped Circle Dial Decal
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('wash_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(pipeX + 0.01 * S, L.apronH + 1.56 * S, 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_wash_psi_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E293B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#EF4444';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#0F172A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('wash_psi_dial_decal', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Macro Asymmetric Hero Accent: Driver-Side Payment & Control Kiosk (`hasSideKiosk` structure knob)
    const kioskGroup = makeGroup('wash_kiosk_group');
    if (hasSideKiosk) {
        animGroup.add(kioskGroup);

        const kioskPad = makeMesh('wash_kiosk_pad', makeRoundedBox(0.76 * S, L.apronH + 0.04 * S, 0.88 * S, 0.02 * S, 1, 2.5), matConcrete);
        kioskPad.position.set(L.kioskX, (L.apronH + 0.04 * S) * 0.5, L.kioskZ);
        kioskGroup.add(kioskPad);

        const kioskBody = markNamedPart(makeMesh('wash_control_kiosk', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 1.48 * S, 0.42 * S, 0.04 * S, 2, 2.45)), matBody));
        kioskBody.position.set(L.kioskX, L.apronH + 0.76 * S, L.kioskZ);
        kioskGroup.add(kioskBody);

        const kioskHood = makeMesh('wash_kiosk_hood', makeRoundedBox(0.54 * S, 0.14 * S, 0.52 * S, 0.024 * S, 2, 2.5), matTrim);
        kioskHood.position.set(L.kioskX, L.apronH + 1.50 * S, L.kioskZ + 0.04 * S);
        kioskGroup.add(kioskHood);

        const screenFrame = makeMesh('wash_kiosk_screen_frame', makeRoundedBox(0.36 * S, 0.40 * S, 0.05 * S, 0.012 * S, 1, 2.6), matTrim);
        screenFrame.position.set(L.kioskX, L.apronH + 1.14 * S, L.kioskZ + 0.21 * S);
        kioskGroup.add(screenFrame);

        const matKioskUi = makeCanvasDecal('mat_wash_kiosk_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F172A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(14, 14, w - 28, 42);
            ctx2d.fillStyle = '#0F172A';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SELECT WASH', w * 0.5, 36, w - 40);

            const tiers = [
                { label: '1. EXPRESS  $8', y: 84, col: '#38BDF8' },
                { label: '2. DELUXE  $12', y: 138, col: '#34D399' },
                { label: '3. ULTIMATE $18', y: 192, col: '#FBBF24' }
            ];
            for (const t of tiers) {
                ctx2d.fillStyle = '#1E293B';
                ctx2d.fillRect(18, t.y, w - 36, 40);
                ctx2d.fillStyle = t.col;
                ctx2d.fillRect(18, t.y, 10, 40);
                ctx2d.fillStyle = '#F8FAFC';
                ctx2d.font = 'bold 21px sans-serif';
                ctx2d.textAlign = 'left';
                ctx2d.fillText(t.label, 38, t.y + 21, w - 68);
            }
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('wash_kiosk_ui_decal', screenFrame, matKioskUi, [0.32 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: kioskGroup
        });

        const cardReader = makeMesh('wash_kiosk_card_reader', makeRoundedBox(0.16 * S, 0.14 * S, 0.06 * S, 0.012 * S, 1, 2.5), matSteel);
        cardReader.position.set(L.kioskX + 0.08 * S, L.apronH + 0.80 * S, L.kioskZ + 0.22 * S);
        kioskGroup.add(cardReader);

        // Bridge conduit from kiosk into right pillar
        makeStrutBetween('wash_kiosk_conduit', [L.kioskX + 0.20 * S, L.apronH + 0.34 * S, L.kioskZ], [-(L.pillarX + L.pillarW * 0.45), L.apronH + 0.34 * S, L.kioskZ], 0.036 * S, matTrim, { embed: 0.03 * S, parent: kioskGroup });

        // Protective safety bollards flanking the kiosk
        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.15, 0], [L.rBollard * 1.15, 0.04 * S], [L.rBollard, 0.05 * S], [L.rBollard, 0.78 * S], [L.rBollard * 0.65, 0.84 * S], [0, 0.86 * S]
        ], 12);
        for (const sz of [-1, 1]) {
            const bollard = makeMesh(`wash_kiosk_bollard_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matHazard);
            bollard.position.set(L.kioskX - 0.26 * S, L.apronH + 0.02 * S, L.kioskZ + sz * 0.32 * S);
            kioskGroup.add(bollard);
        }
        bollardGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders (Open-Lane Multi-Box Colliders)
    addSocket('port_a', animGroup, [pipeX + 0.16 * S, L.apronH + 0.54 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [pipeX + 0.16 * S, L.apronH + 1.18 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.07 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pillarGroupL, { name: 'col_wash_pillar_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pillarGroupR, { name: 'col_wash_pillar_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(headerGroup, { name: 'col_wash_header', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasSideKiosk) {
        addAutoCollider(kioskGroup, { name: 'col_wash_kiosk', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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
// Asset: science_laboratory_bay | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Clinical Science Laboratory Bay with Prismatic Containment Sash & Reagent Cabinet
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'science_laboratory_bay',
    name: 'Science Laboratory Bay',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_sash', 'openable_cabinet', 'lab_workstation'],
    sceneTags: ['science', 'laboratory', 'lab', 'bay', 'cleanroom', 'modular', 'clinic', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cleanroom_white', options: ['cleanroom_white', 'biohazard_slate', 'quantum_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        benchDepth: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.80, step: 0.06 },
        bayEquipment: { type: 'select', group: 'structure', default: 'fume_hood_full', options: ['fume_hood_full', 'specimen_minimal', 'sensor_array'] },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cleanroom Fume Bay', values: { colorway: 'cleanroom_white', accentColor: '', wallHeight: 3.0, benchDepth: 0.68, bayEquipment: 'fume_hood_full', openAmount: 0.25, nightMode: false } },
        compact_min: { label: 'Compact Minimal Bay', values: { colorway: 'cleanroom_white', accentColor: '', wallHeight: 2.6, benchDepth: 0.56, bayEquipment: 'specimen_minimal', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Sensor Lab Bay', values: { colorway: 'biohazard_slate', accentColor: '', wallHeight: 3.4, benchDepth: 0.80, bayEquipment: 'sensor_array', openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Night Shift Quantum Bay', values: { colorway: 'quantum_cobalt', accentColor: '#00E5FF', wallHeight: 3.0, benchDepth: 0.68, bayEquipment: 'sensor_array', openAmount: 0.45, nightMode: true } },
        alt_silhouette: { label: 'Biohazard Hood Bay', values: { colorway: 'biohazard_slate', accentColor: '#FF9E2C', wallHeight: 3.2, benchDepth: 0.74, bayEquipment: 'fume_hood_full', openAmount: 0.60, nightMode: false } }
    },
    relatedAssets: ['modular_cleanroom_corridor', 'cryo_specimen_pod', 'lab_centrifuge_station', 'biohazard_airlock_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cleanroom_white', 'biohazard_slate', 'quantum_cobalt'], 'cleanroom_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const benchDepth = clamp(options.benchDepth, 0.56, 0.80, 0.68);
    const bayEquipment = pick(options.bayEquipment, ['fume_hood_full', 'specimen_minimal', 'sensor_array'], 'fume_hood_full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, benchDepth, bayEquipment, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cleanroom_white: {
            wall: '#E6ECF2', trim: '#526070', bench: '#2D343E', steel: '#B8C4D0',
            brass: '#D4A24C', glass: '#8FD3F4', liquid: '#28C7A0', glow: '#00E5FF',
            stripe: '#2F6FD6', screenBg: '#0C1A28'
        },
        biohazard_slate: {
            wall: '#5A6470', trim: '#383F48', bench: '#252A30', steel: '#A4B0BC',
            brass: '#D99B38', glass: '#9CE0C8', liquid: '#F29F3D', glow: '#FF9E2C',
            stripe: '#D98B2B', screenBg: '#161B1F'
        },
        quantum_cobalt: {
            wall: '#C8D6E8', trim: '#2E4361', bench: '#202938', steel: '#C2CEDB',
            brass: '#78A8E8', glass: '#82D4FF', liquid: '#B84CFF', glow: '#00E5FF',
            stripe: '#3A7AE0', screenBg: '#091529'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cleanroom_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallD = 0.34;
    const wallFrontZ = wallD * 0.5;
    const benchY = 0.90;
    const benchTopThick = 0.055;
    const benchFrontZ = wallFrontZ + benchDepth;
    const corniceH = 0.24;
    const alcoveBotY = benchY;
    const alcoveH = Math.min(1.26, wallHeight - corniceH - benchY - 0.22);
    const alcoveTopY = alcoveBotY + alcoveH;
    const sashH = alcoveH * 0.54;
    const sashMaxLift = Math.max(0.24, alcoveH - sashH - 0.08);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        wallFrontZ,
        wallBackZ: -wallD * 0.5,
        corniceH,
        dadoH: 0.12,
        pilasterW: 0.20,
        pilasterX: 0.885,
        benchW: 1.82,
        benchDepth,
        benchY,
        benchTopThick,
        benchFrontZ,
        benchCenterZ: wallFrontZ + benchDepth * 0.5,
        cabW: 1.72,
        cabH: benchY - benchTopThick - 0.08,
        cabD: benchDepth - 0.06,
        alcoveW: 1.50,
        alcoveH,
        alcoveBotY,
        alcoveTopY,
        alcoveD: 0.24,
        alcoveZ: wallFrontZ + 0.10,
        sashW: 1.36,
        sashH,
        sashZ: wallFrontZ + 0.25,
        sashMaxLift,
        rSpecimen: 0.085,
        rTube: 0.016,
        rDuct: 0.11,
        rPipe: 0.022,
        rKnob: 0.022,
        rPod: 0.058
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matWall = makeMat('mat_lab_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08,
        aoYRange: [0, L.wallH]
    });
    const matBench = makeMat('mat_lab_bench', 'stone_mineral', {
        color: pal.bench, roughness: 0.44, metalness: 0.06
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_lab_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.06
    });
    const matLiquid = makeMat('mat_lab_liquid', 'cloth_accent', {
        color: pal.liquid, roughness: 0.14, metalness: 0.08
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const screenDecalMat = makeCanvasDecal('decal_lab_telemetry', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 44); ctx.lineTo(gx, h - 38); ctx.stroke();
        }
        for (let gy = 64; gy < h - 38; gy += 40) {
            ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(w - 20, gy); ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LAB BAY 04 // BIO-SAFE', 24, 34, w - 48);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const px = 24 + (i / 40) * (w - 48);
            const py = h * 0.52 + Math.sin(i * 0.65) * 34 + Math.cos(i * 1.4) * 14;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#38E8A8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('O2 20.9%  TEMP 21.4C  FLOW OK', 24, h - 14, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: true, emissiveIntensity: nightMode ? 0.95 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const gaugeDecalMat = makeCanvasDecal('decal_lab_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F2F6FA';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2B3440';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, rad - 6, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#D93B3B' : '#2B3440';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (rad * 0.66), cy + Math.sin(ang) * (rad * 0.66));
            ctx.lineTo(cx + Math.cos(ang) * (rad * 0.86), cy + Math.sin(ang) * (rad * 0.86));
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rad * 0.56, cy - rad * 0.38); ctx.stroke();
        ctx.fillStyle = '#2B3440';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kPa', cx, cy + rad * 0.56, rad * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    const serviceDecalMat = makeCanvasDecal('decal_service_back', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A838';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillRect(0, h - 34, w, 34);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SERVICE ACCESS', w * 0.5, h * 0.48, w - 32);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = '#9FB3C8';
        ctx.fillText('CLASS-II CLEANROOM · 240V', w * 0.5, h * 0.72, w - 32);
    }, { width: 512, height: 256, transparent: false, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cleanroom_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_wall) matByName.mat_lab_wall.color.set(p.wall);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_bench) matByName.mat_lab_bench.color.set(p.bench);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
        if (matByName.mat_lab_stripe) matByName.mat_lab_stripe.color.set(p.stripe);
        if (matByName.mat_lab_liquid) matByName.mat_lab_liquid.color.set(p.liquid);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.35);
            setNightEmissive(matByName.mat_lab_glow, g, 1.45);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Wall Envelope ----
    const backWallH = L.wallH - L.corniceH - L.dadoH;
    const backWall = markNamedPart(makeMesh(
        'bay_back_wall',
        makeRoundedBox(L.wallW, backWallH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWall
    ));
    backWall.position.set(0, L.dadoH + backWallH * 0.5, 0);
    animGroup.add(backWall);

    const dadoBase = markNamedPart(makeMesh(
        'bay_kickplate_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.024, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const cornice = markNamedPart(makeMesh(
        'bay_cornice_header',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Side Structural Pilasters (strictly inset inside |x| <= 0.985m for zero inter-tile Z-fighting)
    const pilasterH = backWallH - 0.016;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.075, 0.014, 2, smoothVal));
    const stripeGeo = makeRoundedBox(L.pilasterW - 0.02, 0.045, L.wallD + 0.095, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`bay_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pilasterX, L.dadoH + backWallH * 0.5, 0.012);
        animGroup.add(pil);

        const stripe = makeMesh(`bay_pilaster_stripe_${tag}`, stripeGeo, matStripe);
        stripe.position.set(sgn * L.pilasterX, L.benchY + 0.58, 0.012);
        animGroup.add(stripe);
    }
    pilasterGeo.dispose();
    stripeGeo.dispose();

    // ---- 2. Recessed Cleanroom Work Alcove & Overhead LED Valance ----
    const alcoveMesh = markNamedPart(makeMesh(
        'bay_alcove_recess',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.065, 0.18, 0.010, { upAxis: '+z' }),
        matWall
    ));
    alcoveMesh.position.set(0, L.alcoveBotY + L.alcoveH * 0.5, L.alcoveZ);
    alcoveMesh.userData.aoOccluder = false;
    animGroup.add(alcoveMesh);

    // Overhead Cleanroom Light Valance & Localized Emissive Diffuser Strip
    const valanceH = 0.12;
    const valanceY = L.alcoveTopY + valanceH * 0.5;
    const valance = markNamedPart(makeMesh(
        'bay_light_valance',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.06, valanceH, 0.30, 0.012, 2, smoothVal)),
        matTrim
    ));
    valance.position.set(0, valanceY, L.wallFrontZ + 0.14);
    animGroup.add(valance);

    const ledStrip = markNamedPart(makeMesh(
        'bay_led_diffuser',
        makeRoundedBox(L.alcoveW - 0.18, 0.026, 0.055, 0.006, 1, 2.4),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.alcoveTopY + 0.005, L.wallFrontZ + 0.21);
    animGroup.add(ledStrip);

    // Recessed Wall Telemetry Monitor inside upper-right alcove
    const monHousing = markNamedPart(makeMesh(
        'bay_telemetry_housing',
        makeRoundedBox(0.46, 0.26, 0.036, 0.010, 1, 2.5),
        matTrim
    ));
    monHousing.position.set(-0.36, L.alcoveTopY - 0.22, L.alcoveZ - 0.045);
    animGroup.add(monHousing);
    mountSurfaceDecal('bay_telemetry_screen', monHousing, screenDecalMat, [0.40, 0.20], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. Lower Laboratory Bench, Recessed Cabinet & Articulated Door ----
    const toeKick = makeMesh(
        'bench_toe_kick',
        makeRoundedBox(L.cabW - 0.06, 0.08, L.cabD - 0.08, 0.008, 1, 2.4),
        matTrim
    );
    toeKick.position.set(0, 0.04, L.wallFrontZ + (L.cabD - 0.08) * 0.5);
    animGroup.add(toeKick);

    // Right Drawer Pedestal & Left Recessed Cabinet Bay (non-overlapping in X)
    const halfCabW = L.cabW * 0.5 - 0.01;
    const cabCenterY = 0.08 + L.cabH * 0.5;
    const cabCenterZ = L.wallFrontZ + L.cabD * 0.5 - 0.015;

    const rightPedestal = markNamedPart(makeMesh(
        'bench_drawer_pedestal',
        makeRoundedBox(halfCabW, L.cabH, L.cabD, 0.012, 2, smoothVal),
        matWall
    ));
    rightPedestal.position.set(-halfCabW * 0.5 - 0.008, cabCenterY, cabCenterZ);
    animGroup.add(rightPedestal);

    // 2 Sculpted Drawer Fronts + Brushed Steel Bar Pulls on Right Pedestal
    const drawerW = halfCabW - 0.07;
    const drawerH = L.cabH * 0.42;
    const drawerGeo = makeRoundedBox(drawerW, drawerH, 0.028, 0.008, 1, 2.5);
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW * 0.46, 0.018, 0.032, 0.005, 1, 2.6));
    for (const [di, dy] of [[1, cabCenterY + L.cabH * 0.24], [2, cabCenterY - L.cabH * 0.24]]) {
        const drw = makeMesh(`bench_drawer_front_${di}`, drawerGeo, matTrim);
        drw.position.set(-halfCabW * 0.5 - 0.008, dy, cabCenterZ + L.cabD * 0.5 + 0.012);
        animGroup.add(drw);

        const pull = makeMesh(`bench_drawer_pull_${di}`, pullGeo, matSteel);
        pull.position.set(-halfCabW * 0.5 - 0.008, dy + drawerH * 0.22, cabCenterZ + L.cabD * 0.5 + 0.034);
        animGroup.add(pull);
    }
    drawerGeo.dispose();
    pullGeo.dispose();

    // Left Recessed Reagent Cabinet (Hollow Recessed Bay -> satisfies BLIND_SEALED_DOOR)
    const leftCabRecess = markNamedPart(makeMesh(
        'bench_reagent_cabinet',
        makeRecessedPanel(halfCabW, L.cabH, L.cabD, 0.048, L.cabD * 0.68, 0.010, { upAxis: '+z' }),
        matWall
    ));
    leftCabRecess.position.set(halfCabW * 0.5 + 0.008, cabCenterY, cabCenterZ);
    leftCabRecess.userData.aoOccluder = false;
    animGroup.add(leftCabRecess);

    // Internal Reagent Shelf & Storage Bottles visible when door opens
    const innerShelf = makeMesh(
        'cabinet_inner_shelf',
        makeRoundedBox(halfCabW - 0.11, 0.024, L.cabD * 0.56, 0.005, 1, 2.4),
        matSteel
    );
    innerShelf.position.set(halfCabW * 0.5 + 0.008, cabCenterY, cabCenterZ + 0.04);
    animGroup.add(innerShelf);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.038, 0], [0.040, 0.012], [0.040, 0.12],
        [0.018, 0.155], [0.018, 0.19], [0.022, 0.195], [0.022, 0.21], [0, 0.21]
    ], 12);
    for (const [bi, bx] of [[1, halfCabW * 0.5 - 0.12], [2, halfCabW * 0.5 + 0.12]]) {
        const btl = makeMesh(`cabinet_reagent_bottle_${bi}`, bottleGeo, bi === 1 ? matLiquid : matBrass);
        btl.position.set(bx, cabCenterY + 0.008, cabCenterZ + 0.06);
        animGroup.add(btl);
    }
    bottleGeo.dispose();

    // Articulated Lower Reagent Cabinet Door (door_l_pivot)
    const cabDoorW = halfCabW - 0.06;
    const cabDoorH = L.cabH - 0.06;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
        halfCabW + 0.008 - 0.03,
        cabCenterY,
        cabCenterZ + L.cabD * 0.5 + 0.016
    ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 100] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.35, 0] });
    const cabDoorLeaf = markNamedPart(makeMesh(
        'cabinet_door_leaf',
        makeRoundedBox(cabDoorW, cabDoorH, 0.030, 0.008, 2, smoothVal),
        matTrim
    ));
    cabDoorLeaf.position.set(-cabDoorW * 0.5, 0, 0);
    doorOff.add(cabDoorLeaf);

    const cabDoorHandle = makeMesh(
        'cabinet_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.16, 0.034, 0.005, 1, 2.6)),
        matSteel
    );
    cabDoorHandle.position.set(-cabDoorW + 0.06, 0.08, 0.024);
    doorOff.add(cabDoorHandle);

    // Chemical-Resistant Epoxy Countertop Slab & Backsplash
    const counterSlab = markNamedPart(makeMesh(
        'bench_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchTopThick, L.benchDepth + 0.02, 0.012, 2, smoothVal)),
        matBench
    ));
    counterSlab.position.set(0, L.benchY - L.benchTopThick * 0.5, L.benchCenterZ - 0.01);
    animGroup.add(counterSlab);

    // ---- 4. Prismatic Vertical Glass Containment Sash (sash_pivot) ----
    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.alcoveH - 0.04, 0.048, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trk = makeMesh(`sash_guide_track_${tag}`, trackGeo, matSteel);
        trk.position.set(sgn * (L.sashW * 0.5 + 0.022), L.alcoveBotY + L.alcoveH * 0.5, L.sashZ);
        animGroup.add(trk);
    }
    trackGeo.dispose();

    const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', animGroup, [0, L.alcoveBotY + 0.03, L.sashZ], {
        role: 'sash_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.sashMaxLift] }, defaultOpenRatio: openAmount
    }));
    const sashOff = makeOffsetGroup(sashPivot, 'sash_open_offset', [0, 0, 0], [0, openAmount * L.sashMaxLift, 0]);

    const railThick = 0.032;
    const railDepth = 0.030;
    const sashBotRail = markNamedPart(makeMesh(
        'sash_rail_bottom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, railThick, railDepth, 0.006, 1, 2.6)),
        matSteel
    ));
    sashBotRail.position.set(0, railThick * 0.5, 0);
    const sashTopRail = makeMesh(
        'sash_rail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, railThick, railDepth, 0.006, 1, 2.6)),
        matSteel
    );
    sashTopRail.position.set(0, L.sashH - railThick * 0.5, 0);
    sashOff.add(sashBotRail, sashTopRail);

    const stileH = L.sashH - railThick * 2;
    const stileGeo = makeRoundedBox(railThick, stileH, railDepth, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`sash_stile_${tag}`, stileGeo, matSteel);
        stile.position.set(sgn * (L.sashW * 0.5 - railThick * 0.5), L.sashH * 0.5, 0);
        sashOff.add(stile);
    }
    stileGeo.dispose();

    const sashGlass = markNamedPart(makeMesh(
        'sash_glass_pane',
        makeRoundedBox(L.sashW - railThick * 2 - 0.006, stileH - 0.006, 0.010, 0.002, 1, 2.2),
        matGlass,
        false
    ));
    sashGlass.position.set(0, L.sashH * 0.5, 0);
    sashOff.add(sashGlass);

    const sashHandle = makeMesh(
        'sash_grab_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.018, 0.036, 0.005, 1, 2.6)),
        matBrass
    );
    sashHandle.position.set(0, railThick * 0.5, railDepth * 0.5 + 0.018);
    sashOff.add(sashHandle);

    // ---- 5. Hero Benchtop Scientific Instruments (Asymmetric Focal Composition) ----
    // 5A. Bio-Specimen Containment Bioreactor (core_pivot, right-of-center)
    const specX = -0.34;
    const specZ = L.wallFrontZ + L.benchDepth * 0.62;
    const specBaseGeo = makeLatheProfile([
        [0, 0], [L.rSpecimen + 0.025, 0], [L.rSpecimen + 0.022, 0.045],
        [L.rSpecimen + 0.010, 0.065], [0, 0.065]
    ], 18);
    const specBase = markNamedPart(makeMesh('specimen_pod_base', specBaseGeo, matSteel));
    specBase.position.set(specX, L.benchY - 0.008, specZ);
    animGroup.add(specBase);
    specBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [specX, L.benchY + 0.19, specZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.075], [0.024, -0.052], [0.038, 0], [0.024, 0.052], [0, 0.075]
    ], 12);
    const coreMesh = markNamedPart(makeMesh('specimen_energy_core', coreGeo, matGlow, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const podGlassGeo = makeLatheProfile([
        [0, 0], [L.rSpecimen, 0], [L.rSpecimen, 0.28], [0, 0.28]
    ], 18);
    const podGlass = makeMesh('specimen_pod_glass', podGlassGeo, matGlass, false);
    podGlass.position.set(specX, L.benchY + 0.052, specZ);
    animGroup.add(podGlass);
    podGlassGeo.dispose();

    const specCapGeo = makeLatheProfile([
        [0, 0], [L.rSpecimen + 0.016, 0], [L.rSpecimen + 0.018, 0.035],
        [L.rSpecimen * 0.65, 0.055], [0, 0.055]
    ], 18);
    const specCap = makeMesh('specimen_pod_cap', specCapGeo, matBrass);
    specCap.position.set(specX, L.benchY + 0.326, specZ);
    animGroup.add(specCap);
    specCapGeo.dispose();

    // Circular Pressure Gauge mounted on front of specimen base
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.036, 0.022], [0, 0.022]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('specimen_pressure_gauge', gaugeBodyGeo, matSteel);
    gaugeBody.position.set(specX + L.rSpecimen + 0.018, L.benchY + 0.048, specZ + 0.045);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();
    mountSurfaceDecal('specimen_gauge_dial', gaugeBody, gaugeDecalMat, [0.062, 0.062], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5B. Optical Microscope Analyzer (left-of-center on bench)
    const scopeX = 0.36;
    const scopeZ = L.wallFrontZ + L.benchDepth * 0.64;
    const scopeBase = markNamedPart(makeMesh(
        'lab_microscope_base',
        makeRoundedBox(0.16, 0.036, 0.20, 0.008, 1, 2.5),
        matTrim
    ));
    scopeBase.position.set(scopeX, L.benchY + 0.012, scopeZ);
    animGroup.add(scopeBase);

    const scopeArmGeo = makeBeveledExtrude([
        [-0.024, 0.0], [0.032, 0.0], [0.048, 0.14], [0.018, 0.24],
        [-0.042, 0.26], [-0.042, 0.21], [0.008, 0.19], [0.002, 0.09]
    ], 0.036, 0.006, { axis: 'x', cornerRadius: 0.008 });
    const scopeArm = makeMesh('lab_microscope_arm', scopeArmGeo, matSteel);
    scopeArm.position.set(scopeX, L.benchY + 0.022, scopeZ - 0.03);
    animGroup.add(scopeArm);
    scopeArmGeo.dispose();

    const scopeStage = makeMesh(
        'lab_microscope_stage',
        makeRoundedBox(0.11, 0.014, 0.11, 0.004, 1, 2.4),
        matBench
    );
    scopeStage.position.set(scopeX, L.benchY + 0.115, scopeZ + 0.02);
    animGroup.add(scopeStage);

    const scopeBarrelGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.024, 0.08], [0.016, 0.13], [0, 0.13]
    ], 12);
    const scopeBarrel = makeMesh('lab_microscope_eyepiece', scopeBarrelGeo, matBrass);
    scopeBarrel.position.set(scopeX, L.benchY + 0.19, scopeZ + 0.02);
    scopeBarrel.rotation.x = 0.42;
    animGroup.add(scopeBarrel);
    scopeBarrelGeo.dispose();

    // 5C. Test Tube Reagent Rack (center bench)
    const rackX = 0.03;
    const rackZ = L.wallFrontZ + L.benchDepth * 0.56;
    const rackBase = markNamedPart(makeMesh(
        'reagent_rack_base',
        makeRoundedBox(0.22, 0.020, 0.075, 0.005, 1, 2.4),
        matSteel
    ));
    rackBase.position.set(rackX, L.benchY + 0.006, rackZ);
    const rackTop = makeMesh(
        'reagent_rack_bar',
        makeRoundedBox(0.22, 0.014, 0.068, 0.004, 1, 2.4),
        matSteel
    );
    rackTop.position.set(rackX, L.benchY + 0.095, rackZ);
    animGroup.add(rackBase, rackTop);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `reagent_rack_post_${sgn > 0 ? 'l' : 'r'}`,
            [rackX + sgn * 0.095, L.benchY + 0.01, rackZ],
            [rackX + sgn * 0.095, L.benchY + 0.095, rackZ],
            0.008, matSteel, { parent: animGroup, embed: 0.008 }
        );
    }
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0.012], [L.rTube, 0.15], [L.rTube + 0.004, 0.155], [0, 0.155]
    ], 10);
    const liqGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.78, 0.008], [L.rTube * 0.78, 0.075], [0, 0.075]
    ], 10);
    for (let ti = 0; ti < 3; ti++) {
        const tx = rackX + (ti - 1) * 0.056;
        const tube = makeMesh(`reagent_tube_${ti + 1}`, tubeGeo, matGlass, false);
        tube.position.set(tx, L.benchY + 0.014, rackZ);
        const liq = makeMesh(`reagent_liquid_${ti + 1}`, liqGeo, ti === 1 ? matGlow : matLiquid, false);
        liq.position.set(tx, L.benchY + 0.018, rackZ);
        animGroup.add(tube, liq);
    }
    tubeGeo.dispose();
    liqGeo.dispose();

    // ---- 6. Structure-Knob Equipment Modules (bayEquipment) ----
    if (bayEquipment === 'fume_hood_full') {
        const canopyH = Math.max(0.18, L.wallH - L.corniceH - (valanceY + valanceH * 0.5) + 0.02);
        const hoodCanopy = markNamedPart(makeMesh(
            'fume_hood_canopy',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.02, canopyH, 0.34, 0.014, { segments: 2, smoothness: smoothVal, taper: 0.74 })),
            matSteel
        ));
        hoodCanopy.position.set(0, valanceY + valanceH * 0.5 + canopyH * 0.5 - 0.01, L.wallFrontZ + 0.11);
        animGroup.add(hoodCanopy);

        const exhaustDuctGeo = makeLatheProfile([
            [0, 0], [L.rDuct + 0.02, 0], [L.rDuct + 0.02, 0.035],
            [L.rDuct, 0.045], [L.rDuct, 0.16], [0, 0.16]
        ], 18);
        const exhaustDuct = markNamedPart(makeMesh('fume_exhaust_duct', exhaustDuctGeo, matSteel));
        exhaustDuct.position.set(0, L.wallH - 0.015, 0.02);
        animGroup.add(exhaustDuct);
        exhaustDuctGeo.dispose();

        // Gas / Vacuum Manifold Valves on Left Pilaster
        const valveKnobGeo = makeLatheProfile([
            [0, 0], [0.010, 0], [0.010, 0.035], [L.rKnob, 0.042], [L.rKnob, 0.062], [0, 0.062]
        ], 10);
        valveKnobGeo.rotateX(Math.PI * 0.5);
        for (const [vi, vy] of [[1, L.benchY + 0.24], [2, L.benchY + 0.38]]) {
            const valve = makeMesh(`gas_manifold_valve_${vi}`, valveKnobGeo, vi === 1 ? matBrass : matStripe);
            valve.position.set(L.pilasterX, vy, L.wallFrontZ + 0.045);
            animGroup.add(valve);
        }
        valveKnobGeo.dispose();
    } else if (bayEquipment === 'sensor_array') {
        // Overhead Twin Optical Sensor Gantry & Cryo-Coolant Canister
        const railBar = markNamedPart(makeMesh(
            'sensor_gantry_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.10, 0.055, 0.065, 0.008, 1, 2.5)),
            matSteel
        ));
        railBar.position.set(0, L.wallH - L.corniceH - 0.06, L.wallFrontZ + 0.26);
        animGroup.add(railBar);

        const podGeo = makeLatheProfile([
            [0, 0], [L.rPod, 0.015], [L.rPod, 0.11], [L.rPod * 0.72, 0.14], [0, 0.14]
        ], 14);
        const lensGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.55, 0], [L.rPod * 0.55, 0.018], [0, 0.018]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.44;
            makeStrutBetween(
                `sensor_gantry_arm_${tag}`,
                [sx, L.wallH - L.corniceH - 0.06, L.wallFrontZ + 0.02],
                [sx, L.wallH - L.corniceH - 0.06, L.wallFrontZ + 0.26],
                0.016, matSteel, { parent: animGroup, embed: 0.015 }
            );
            const pod = markNamedPart(makeMesh(`sensor_optical_pod_${tag}`, podGeo, matTrim));
            pod.position.set(sx, L.wallH - L.corniceH - 0.18, L.wallFrontZ + 0.26);
            pod.rotation.x = 0.35;
            const lens = makeMesh(`sensor_pod_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(sx, L.wallH - L.corniceH - 0.19, L.wallFrontZ + 0.30);
            lens.rotation.x = Math.PI * 0.5 + 0.35;
            animGroup.add(pod, lens);
        }
        podGeo.dispose();
        lensGeo.dispose();

        // Side Cryo-Coolant Canister & Flexible Supply Conduit on Left Pilaster
        const tankGeo = makeLatheProfile([
            [0, 0], [0.062, 0.014], [0.065, 0.04], [0.065, 0.42], [0.032, 0.48], [0, 0.48]
        ], 14);
        const cryoTank = markNamedPart(makeMesh('cryo_coolant_canister', tankGeo, matStripe));
        cryoTank.position.set(L.pilasterX, L.benchY + 0.08, L.wallFrontZ + 0.085);
        animGroup.add(cryoTank);
        tankGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [L.pilasterX, L.benchY + 0.55, L.wallFrontZ + 0.085],
            [L.pilasterX - 0.06, L.benchY + 0.68, L.wallFrontZ + 0.12],
            [L.pilasterX - 0.14, L.benchY + 0.64, L.wallFrontZ + 0.03]
        ], [0.014, 0.014, 0.014], 14, 8);
        const cryoHose = makeMesh('cryo_supply_hose', hoseGeo, matBrass);
        animGroup.add(cryoHose);
        hoseGeo.dispose();
    } else {
        // specimen_minimal: Cleanroom Status Strip & Compact Ceiling Collar
        const collar = markNamedPart(makeMesh(
            'minimal_vent_collar',
            makeRoundedBox(0.68, 0.055, 0.18, 0.008, 1, 2.5),
            matSteel
        ));
        collar.position.set(0, L.wallH + 0.02, 0.0);
        animGroup.add(collar);
    }

    // ---- 7. Back-3/4 & Top-Down Architectural Polish (Service Hatch, Riser Pipes, Cable Tray) ----
    const backHatch = markNamedPart(makeMesh(
        'bay_back_service_hatch',
        makeRecessedPanel(0.92, 1.18, 0.075, 0.055, 0.042, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    backHatch.position.set(0, 1.24, L.wallBackZ - 0.024);
    animGroup.add(backHatch);
    mountSurfaceDecal('bay_service_stencil', backHatch, serviceDecalMat, [0.68, 0.34], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const [pi, px] of [[1, -0.64], [2, 0.64]]) {
        makeStrutBetween(
            `back_utility_riser_${pi}`,
            [px, L.dadoH + 0.02, L.wallBackZ - 0.045],
            [px, L.wallH - L.corniceH - 0.02, L.wallBackZ - 0.045],
            L.rPipe, pi === 1 ? matSteel : matBrass, { parent: animGroup, embed: 0.015 }
        );
        for (const [ci, cy] of [[1, 0.95], [2, 2.05]]) {
            const clampMesh = makeMesh(
                `back_riser_clamp_${pi}_${ci}`,
                makeRoundedBox(0.072, 0.036, 0.072, 0.006, 1, 2.5),
                matTrim
            );
            clampMesh.position.set(px, cy, L.wallBackZ - 0.032);
            animGroup.add(clampMesh);
        }
    }

    // Top-Down Rooftop Cable Raceway Tray (strictly inset within |x| <= 0.98m)
    const roofTray = markNamedPart(makeMesh(
        'bay_rooftop_cable_tray',
        makeRoundedBox(1.88, 0.042, 0.14, 0.008, 1, 2.5),
        matSteel
    ));
    roofTray.position.set(0, L.wallH + 0.018, -0.07);
    animGroup.add(roofTray);

    // ---- 8. Standard Sockets & Analytical Physics Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.benchY, L.benchCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('pipe_port', animGroup, [0, L.wallH, 0.02], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addCollider({
        name: 'col_wall_back', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bench_base', type: 'box', parentNode: animGroup,
        center: [0, L.benchY * 0.5, L.benchCenterZ],
        halfExtents: [L.benchW * 0.5, L.benchY * 0.5, L.benchDepth * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_overhead_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.alcoveTopY + (L.wallH - L.alcoveTopY) * 0.5, L.wallFrontZ + 0.14],
        halfExtents: [L.alcoveW * 0.52, (L.wallH - L.alcoveTopY) * 0.5, 0.18],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
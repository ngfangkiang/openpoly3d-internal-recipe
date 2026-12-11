// Asset: kitchen_range_oven | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi
// Articulated drop-down oven door, sliding warming drawer, 4-burner cooktop, and optional timer backsplash.

export const meta = {
    id: 'kitchen_range_oven',
    name: 'Stylized Kitchen Range Oven',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_appliance', 'openable_oven_door', 'openable_drawer', 'cooktop_surface'],
    sceneTags: ['oven', 'stove', 'kitchen', 'appliance', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_brass', options: ['cream_brass', 'mint_chrome', 'slate_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.12, step: 0.10 },
        hasBacksplash: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cream & Brass Range', values: { colorway: 'cream_brass', accentColor: '', widthSpan: 0.90, hasBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Apartment Range', values: { colorway: 'mint_chrome', accentColor: '', widthSpan: 0.72, hasBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Chef Wide Open Range', values: { colorway: 'slate_copper', accentColor: '', widthSpan: 1.12, hasBacksplash: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Baking Glow', values: { colorway: 'cream_brass', accentColor: '#FF9E2C', widthSpan: 0.92, hasBacksplash: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Island Slide-In Range', values: { colorway: 'mint_chrome', accentColor: '#00E5FF', widthSpan: 1.02, hasBacksplash: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_kitchen_fridge', 'butcher_block_island', 'copper_stockpot_set', 'kitchen_wall_hood'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_brass', 'mint_chrome', 'slate_copper'], 'cream_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.72, 1.12, 0.90);
    const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBacksplash, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const PALETTES = {
        cream_brass: { enamel: '#F3E8D2', trim: '#D4A24C', iron: '#31363F', cavity: '#262A32', pan: '#C95A3B', glow: '#FF9E2C' },
        mint_chrome: { enamel: '#A8D8C8', trim: '#C4CFD9', iron: '#2F353E', cavity: '#242930', pan: '#D97B48', glow: '#FFAE42' },
        slate_copper: { enamel: '#46505E', trim: '#C87D55', iron: '#252930', cavity: '#1E2228', pan: '#D4A24C', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = widthSpan * S;
    const bodyD = 0.66 * S;
    const L = strictLayout({
        S,
        bodyW,
        bodyD,
        frontZ: bodyD * 0.5,
        backZ: -bodyD * 0.5,
        footH: 0.060 * S,
        rFoot: 0.028 * S,
        drawerY: 0.135 * S,
        drawerH: 0.130 * S,
        drawerW: bodyW - 0.10 * S,
        drawerD: bodyD - 0.12 * S,
        drawerStroke: 0.28 * S,
        cavityBotY: 0.240 * S,
        cavityOuterH: 0.460 * S,
        cavityTopY: 0.700 * S,
        wallBorder: 0.055 * S,
        cavityDepth: bodyD - 0.10 * S,
        doorHingeY: 0.265 * S,
        doorW: bodyW - 0.070 * S,
        doorH: 0.420 * S,
        doorThick: 0.042 * S,
        doorFrameW: 0.068 * S,
        fasciaBotY: 0.700 * S,
        fasciaH: 0.105 * S,
        cooktopY: 0.820 * S,
        cooktopThick: 0.032 * S,
        rackLowY: 0.345 * S,
        rackHighY: 0.505 * S,
        backsplashH: 0.220 * S,
        backsplashD: 0.075 * S,
        rKnob: 0.024 * S,
        rBurnerLg: 0.062 * S,
        rBurnerSm: 0.046 * S,
        rTimer: 0.054 * S
    });

    const matEnamel = makeMat('mat_oven_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: 'none'
    });
    const matHardware = makeMat('mat_oven_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_oven_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.84, metalness: 0.14, microKind: 'rubber'
    });
    const matCavity = makeMat('mat_oven_cavity', 'stone_mineral', {
        color: pal.cavity, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines'
    });
    const matRack = makeMat('mat_oven_rack', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matPan = makeMat('mat_oven_pan', 'cloth_accent', {
        color: pal.pan, roughness: 0.42, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.28
    });
    const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matHeatGlow = makeMat('mat_oven_heat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPilotGlow = makeMat('mat_oven_pilot_glow', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.12, metalness: 0.04,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.40
    });

    const matTimerDecal = makeCanvasDecal('mat_oven_timer_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF8EB';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#31363F'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const rIn = i % 3 === 0 ? r * 0.70 : r * 0.80;
            ctx.strokeStyle = i % 3 === 0 ? '#262A32' : '#7A828E';
            ctx.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
            ctx.stroke();
        }
        ctx.fillStyle = '#262A32';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('180°C', cx, cy + r * 0.44, r * 1.15);
        ctx.strokeStyle = '#C93B4B'; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.46, cy - r * 0.34); ctx.stroke();
        ctx.strokeStyle = '#262A32'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.28, cy - r * 0.30); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.04,
        dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oven_enamel) matByName.mat_oven_enamel.color.set(p.enamel);
        if (matByName.mat_oven_hardware) matByName.mat_oven_hardware.color.set(p.trim);
        if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
        if (matByName.mat_oven_cavity) matByName.mat_oven_cavity.color.set(p.cavity);
        if (matByName.mat_oven_pan) matByName.mat_oven_pan.color.set(p.pan);
        if (matByName.mat_oven_heat_glow) {
            matByName.mat_oven_heat_glow.color.set(g);
            setDayEmissive(matByName.mat_oven_heat_glow, g, 0.24);
            setNightEmissive(matByName.mat_oven_heat_glow, g, 1.55);
        }
        if (matByName.mat_oven_timer_decal) {
            setDayEmissive(matByName.mat_oven_timer_decal, '#FFF4D8', 0.08);
            setNightEmissive(matByName.mat_oven_timer_decal, g, 0.65);
        }
    });

    const bodyGroup = makeGroup('oven_chassis_group');
    animGroup.add(bodyGroup);

    // 1. Turned Feet + Lower Plinth Chassis
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.85, 0], [L.rFoot * 0.95, 0.014 * S],
        [L.rFoot * 0.78, 0.036 * S], [L.rFoot * 1.05, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rFoot * 0.98, 0.014 * S], [L.rFoot * 0.88, 0.034 * S], [0, 0.034 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.bodyW * 0.5 - 0.075 * S);
            const fz = sz * (L.bodyD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`oven_foot_${tag}`, footGeo, matIron));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`oven_foot_collar_${tag}`, footCollarGeo, matHardware);
            collar.position.set(fx, 0, fz);
            bodyGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('oven_plinth_base', makeRecessedPanel(
        L.bodyW, 0.185 * S, L.bodyD, 0.042 * S, L.bodyD - 0.10 * S, 0.012 * S, { face: '+z' }
    ), matEnamel));
    plinthBase.position.set(0, L.footH + 0.0925 * S, 0);
    bodyGroup.add(plinthBase);

    // 2. Main Recessed Oven Cavity Body (True Hollow Interior)
    const cavityShell = markNamedPart(makeMesh('oven_cavity_body', makeRecessedPanel(
        L.bodyW, L.cavityOuterH, L.bodyD, L.wallBorder, L.cavityDepth, 0.016 * S, { face: '+z' }
    ), matEnamel));
    cavityShell.position.set(0, L.cavityBotY + L.cavityOuterH * 0.5, 0);
    bodyGroup.add(cavityShell);

    const cavityInnerW = L.bodyW - L.wallBorder * 2 - 0.012 * S;
    const cavityInnerH = L.cavityOuterH - L.wallBorder * 2 - 0.012 * S;
    const cavityLiner = makeMesh('oven_cavity_liner', makeRecessedPanel(
        cavityInnerW, cavityInnerH, L.cavityDepth - 0.008 * S, 0.014 * S, L.cavityDepth - 0.030 * S, 0.006 * S, { face: '+z' }
    ), matCavity);
    cavityLiner.position.set(0, L.cavityBotY + L.cavityOuterH * 0.5, L.frontZ - (L.cavityDepth - 0.008 * S) * 0.5 - 0.004 * S);
    bodyGroup.add(cavityLiner);

    // Interior Racks, Ceramic Baking Pan, Heating Coil & Oven Lamp
    const rackW = cavityInnerW - 0.036 * S;
    const rackD = L.cavityDepth - 0.090 * S;
    const rackCenterZ = L.frontZ - L.cavityDepth * 0.52;
    for (const [idx, ry] of [L.rackLowY, L.rackHighY].entries()) {
        const rTag = idx === 0 ? 'low' : 'high';
        const frameFront = makeMesh(`oven_rack_${rTag}_front`, makeRoundedBox(rackW, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.5), matRack);
        frameFront.position.set(0, ry, rackCenterZ + rackD * 0.48);
        const frameBack = makeMesh(`oven_rack_${rTag}_back`, makeRoundedBox(rackW, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.5), matRack);
        frameBack.position.set(0, ry, rackCenterZ - rackD * 0.48);
        bodyGroup.add(frameFront, frameBack);
        const barCount = 7;
        for (let b = 0; b < barCount; b++) {
            const bx = -rackW * 0.46 + (b / (barCount - 1)) * (rackW * 0.92);
            const bar = makeMesh(`oven_rack_${rTag}_bar_${b}`, makeRoundedBox(0.006 * S, 0.006 * S, rackD, 0.002 * S, 1, 2.4), matRack);
            bar.position.set(bx, ry + 0.004 * S, rackCenterZ);
            bodyGroup.add(bar);
        }
    }

    const panW = Math.min(0.32 * S, rackW * 0.56);
    const panD = Math.min(0.24 * S, rackD * 0.54);
    const panMesh = markNamedPart(makeMesh('oven_baking_pan', makeRecessedPanel(
        panW, 0.056 * S, panD, 0.016 * S, 0.040 * S, 0.010 * S, { upAxis: '+y' }
    ), matPan));
    panMesh.position.set(0, L.rackLowY + 0.032 * S, rackCenterZ + 0.015 * S);
    bodyGroup.add(panMesh);

    const coilY = L.cavityTopY - L.wallBorder - 0.028 * S;
    const coilHalfW = cavityInnerW * 0.34;
    const coilPts = [
        [-coilHalfW, coilY, L.frontZ - L.cavityDepth + 0.045 * S],
        [-coilHalfW, coilY, L.frontZ - 0.095 * S],
        [-coilHalfW * 0.35, coilY, L.frontZ - 0.075 * S],
        [coilHalfW * 0.35, coilY, L.frontZ - 0.075 * S],
        [coilHalfW, coilY, L.frontZ - 0.095 * S],
        [coilHalfW, coilY, L.frontZ - L.cavityDepth + 0.045 * S]
    ];
    const heatCoil = markNamedPart(makeMesh('oven_heating_coil', makeTaperedTube(coilPts, 0.009 * S, 20, 8), matHeatGlow, false));
    const interiorLamp = makeMesh('oven_interior_lamp', new THREE.SphereGeometry(0.024 * S, 10, 8), matHeatGlow, false);
    interiorLamp.position.set(0, coilY - 0.024 * S, L.frontZ - L.cavityDepth + 0.055 * S);
    bodyGroup.add(heatCoil, interiorLamp);

    // 3. Control Fascia + Turned Knobs + Pilot LED
    const fascia = markNamedPart(makeMesh('oven_control_fascia', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bodyW + 0.008 * S, L.fasciaH, L.bodyD + 0.012 * S, 0.016 * S, 2, smooth)
    ), matEnamel));
    fascia.position.set(0, L.fasciaBotY + L.fasciaH * 0.5, 0.004 * S);
    bodyGroup.add(fascia);

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.008 * S],
        [L.rKnob * 0.92, 0.012 * S], [L.rKnob * 0.86, 0.032 * S],
        [L.rKnob * 0.68, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const knobCount = widthSpan >= 0.95 ? 6 : 5;
    const knobSpan = L.bodyW * 0.72;
    const knobY = L.fasciaBotY + L.fasciaH * 0.52;
    const knobZ = L.frontZ + 0.006 * S;
    for (let i = 0; i < knobCount; i++) {
        const t = knobCount > 1 ? i / (knobCount - 1) - 0.5 : 0;
        const kx = t * knobSpan;
        const knob = markNamedPart(makeMesh(`oven_dial_knob_${i + 1}`, knobGeo, matHardware));
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(kx, knobY, knobZ);
        const ridge = makeMesh(`oven_dial_ridge_${i + 1}`, makeRoundedBox(0.006 * S, L.rKnob * 1.15, 0.010 * S, 0.002 * S, 1, 2.4), matIron);
        ridge.position.set(kx, knobY, knobZ + 0.036 * S);
        bodyGroup.add(knob, ridge);
    }
    knobGeo.dispose();

    const pilotBezel = makeMesh('oven_pilot_bezel', makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.006 * S, 1, 2.5), matHardware);
    pilotBezel.position.set(L.bodyW * 0.43, knobY, knobZ + 0.004 * S);
    const pilotLed = makeMesh('oven_pilot_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matPilotGlow, false);
    pilotLed.position.set(L.bodyW * 0.43, knobY, knobZ + 0.012 * S);
    bodyGroup.add(pilotBezel, pilotLed);

    // 4. Cooktop Deck, 4 Gas Burners & Cast-Iron Grates
    const cooktopDeck = markNamedPart(makeMesh('oven_cooktop_deck', makeRecessedPanel(
        L.bodyW + 0.020 * S, L.cooktopThick, L.bodyD + 0.020 * S, 0.038 * S, 0.014 * S, 0.010 * S, { upAxis: '+y' }
    ), matIron));
    cooktopDeck.position.set(0, L.cooktopY - L.cooktopThick * 0.5, 0);
    bodyGroup.add(cooktopDeck);

    const burnerBaseGeo = makeLatheProfile([
        [0, 0], [L.rBurnerLg, 0], [L.rBurnerLg * 0.96, 0.014 * S],
        [L.rBurnerLg * 0.82, 0.018 * S], [L.rBurnerLg * 1.04, 0.024 * S], [0, 0.026 * S]
    ], 16);
    const burnerSmallGeo = makeLatheProfile([
        [0, 0], [L.rBurnerSm, 0], [L.rBurnerSm * 0.96, 0.014 * S],
        [L.rBurnerSm * 0.82, 0.018 * S], [L.rBurnerSm * 1.04, 0.024 * S], [0, 0.026 * S]
    ], 16);
    const bxOff = L.bodyW * 0.255;
    const bzOff = L.bodyD * 0.215;
    const burnerDefs = [
        { tag: 'fl', x: bxOff, z: bzOff, large: true },
        { tag: 'fr', x: -bxOff, z: bzOff, large: false },
        { tag: 'bl', x: bxOff, z: -bzOff, large: false },
        { tag: 'br', x: -bxOff, z: -bzOff, large: true }
    ];
    const burnerBaseY = L.cooktopY - 0.010 * S;
    for (const b of burnerDefs) {
        const cap = markNamedPart(makeMesh(`oven_burner_${b.tag}`, b.large ? burnerBaseGeo : burnerSmallGeo, matHardware));
        cap.position.set(b.x, burnerBaseY, b.z);
        bodyGroup.add(cap);
    }
    burnerBaseGeo.dispose();
    burnerSmallGeo.dispose();

    const grateW = L.bodyW * 0.43;
    const grateD = L.bodyD * 0.78;
    const grateY = L.cooktopY + 0.014 * S;
    for (const sgn of [-1, 1]) {
        const gTag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * bxOff;
        for (const gzSide of [-1, 1]) {
            const railX = makeMesh(`oven_grate_${gTag}_rail_x_${gzSide > 0 ? 'f' : 'b'}`, makeRoundedBox(grateW, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
            railX.position.set(gx, grateY, gzSide * grateD * 0.48);
            bodyGroup.add(railX);
        }
        for (let r = 0; r < 3; r++) {
            const rx = gx + (r - 1) * (grateW * 0.44);
            const railZ = makeMesh(`oven_grate_${gTag}_rail_z_${r}`, makeRoundedBox(0.014 * S, 0.014 * S, grateD, 0.004 * S, 1, 2.5), matIron);
            railZ.position.set(rx, grateY + 0.004 * S, 0);
            bodyGroup.add(railZ);
        }
        const midBar = makeMesh(`oven_grate_${gTag}_mid_bar`, makeRoundedBox(grateW, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        midBar.position.set(gx, grateY, 0);
        bodyGroup.add(midBar);
    }

    // 5. Optional Backsplash Console + Analog Timer Dial + Brass Rail
    if (hasBacksplash) {
        const bsZ = L.backZ + L.backsplashD * 0.5 + 0.006 * S;
        const bsY = L.cooktopY + L.backsplashH * 0.5 - 0.006 * S;
        const bsPanel = markNamedPart(makeMesh('oven_backsplash_panel', bakeConvexEdgeHighlight(
            makeRoundedBox(L.bodyW + 0.012 * S, L.backsplashH, L.backsplashD, 0.016 * S, 2, smooth)
        ), matEnamel));
        bsPanel.position.set(0, bsY, bsZ);
        bodyGroup.add(bsPanel);

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rTimer * 1.12, 0], [L.rTimer * 1.12, 0.018 * S],
            [L.rTimer * 0.96, 0.022 * S], [0, 0.022 * S]
        ], 20);
        const timerBezel = markNamedPart(makeMesh('oven_timer_bezel', bezelGeo, matHardware));
        timerBezel.rotation.x = Math.PI * 0.5;
        timerBezel.position.set(0, bsY + 0.012 * S, bsZ + L.backsplashD * 0.5 - 0.004 * S);
        bodyGroup.add(timerBezel);
        bezelGeo.dispose();

        const dialD = L.rTimer * 1.76;
        mountSurfaceDecal('oven_timer_face_decal', timerBezel, matTimerDecal, [dialD, dialD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });

        const railY = L.cooktopY + L.backsplashH + 0.026 * S;
        const railBar = makeMesh('oven_spice_rail_bar', makeRoundedBox(L.bodyW * 0.82, 0.014 * S, 0.014 * S, 0.006 * S, 1, 2.5), matHardware);
        railBar.position.set(0, railY, bsZ);
        bodyGroup.add(railBar);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`oven_spice_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.bodyW * 0.38, L.cooktopY + L.backsplashH - 0.012 * S, bsZ], [sgn * L.bodyW * 0.38, railY, bsZ], 0.008 * S, matHardware, { parent: bodyGroup, embed: 0.010 * S });
        }
    }

    // 6. Back 3/4 Detail: Recessed Service Panel, Louvered Exhaust Vents & Gas Manifold
    const rearPanel = markNamedPart(makeMesh('oven_rear_service_panel', makeRecessedPanel(
        L.bodyW * 0.78, 0.44 * S, 0.026 * S, 0.028 * S, 0.014 * S, 0.006 * S, { face: '+z' }
    ), matIron));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.cavityBotY + L.cavityOuterH * 0.5, L.backZ - 0.004 * S);
    bodyGroup.add(rearPanel);

    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`oven_rear_vent_${v + 1}`, makeRoundedBox(L.bodyW * 0.48, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4), matHardware);
        slat.position.set(0, L.cavityTopY - 0.035 * S - v * 0.026 * S, L.backZ - 0.014 * S);
        slat.rotation.x = 0.25;
        bodyGroup.add(slat);
    }

    const gasManifold = makeMesh('oven_gas_inlet_box', makeRoundedBox(0.095 * S, 0.075 * S, 0.042 * S, 0.008 * S, 1, 2.5), matHardware);
    gasManifold.position.set(-L.bodyW * 0.30, L.footH + 0.14 * S, L.backZ - 0.016 * S);
    const gasPipe = makeMesh('oven_gas_inlet_pipe', makeTaperedTube([
        [-L.bodyW * 0.30, L.footH + 0.14 * S, L.backZ - 0.030 * S],
        [-L.bodyW * 0.30, L.footH + 0.09 * S, L.backZ - 0.068 * S],
        [-L.bodyW * 0.30, L.footH + 0.02 * S, L.backZ - 0.068 * S]
    ], 0.012 * S, 12, 8), matIron);
    bodyGroup.add(gasManifold, gasPipe);

    // 7. Articulated Drop-Down Oven Door (Zeroed Pivot + Offset Group)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_oven_pivot', animGroup, [0, L.doorHingeY, L.frontZ], {
        role: 'oven_door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 86] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_oven_offset', { rot: [openAmount * (80 * Math.PI / 180), 0, 0] });

    const winW = L.doorW - L.doorFrameW * 2;
    const winH = L.doorH - L.doorFrameW * 2;
    const doorMidY = L.doorH * 0.5;
    const doorMidZ = L.doorThick * 0.5;

    const frameTop = markNamedPart(makeMesh('oven_door_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameW, L.doorThick, 0.012 * S, 2, smooth)), matEnamel));
    frameTop.position.set(0, L.doorH - L.doorFrameW * 0.5, doorMidZ);
    const frameBot = makeMesh('oven_door_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameW, L.doorThick, 0.012 * S, 2, smooth)), matEnamel);
    frameBot.position.set(0, L.doorFrameW * 0.5, doorMidZ);
    const frameL = makeMesh('oven_door_frame_l', bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, winH + 0.012 * S, L.doorThick, 0.010 * S, 2, smooth)), matEnamel);
    frameL.position.set(L.doorW * 0.5 - L.doorFrameW * 0.5, doorMidY, doorMidZ);
    const frameR = makeMesh('oven_door_frame_r', bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, winH + 0.012 * S, L.doorThick, 0.010 * S, 2, smooth)), matEnamel);
    frameR.position.set(-L.doorW * 0.5 + L.doorFrameW * 0.5, doorMidY, doorMidZ);

    const doorGlass = markNamedPart(makeMesh('oven_door_window_glass', makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false));
    doorGlass.position.set(0, doorMidY, doorMidZ);
    doorOff.add(frameTop, frameBot, frameL, frameR, doorGlass);

    const handleY = L.doorH - L.doorFrameW * 0.48;
    const handleZ = L.doorThick + 0.044 * S;
    const handleBar = markNamedPart(makeMesh('oven_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.76, 0.022 * S, 0.022 * S, 0.009 * S, 2, 2.5)), matHardware));
    handleBar.position.set(0, handleY, handleZ);
    doorOff.add(handleBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`oven_handle_standoff_${tag}`, [sgn * L.doorW * 0.32, handleY, L.doorThick - 0.008 * S], [sgn * L.doorW * 0.32, handleY, handleZ], 0.011 * S, matHardware, { parent: doorOff, embed: 0.008 * S });
        const hinge = makeMesh(`oven_door_hinge_${tag}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.034 * S, 0.006 * S, 1, 2.5), matIron);
        hinge.position.set(sgn * (L.doorW * 0.38), 0.010 * S, 0.004 * S);
        doorOff.add(hinge);
    }

    // 8. Articulated Bottom Warming Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_warming_pivot', animGroup, [0, L.drawerY, L.frontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.5
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_warming_offset', { pos: [0, 0, openAmount * 0.5 * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('oven_warming_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }
    ), matCavity));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
    const drawerFront = makeMesh('oven_warming_drawer_front', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bodyW - 0.070 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.010 * S, 2, smooth)
    ), matEnamel);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerHandle = makeMesh('oven_warming_drawer_handle', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bodyW * 0.36, 0.018 * S, 0.026 * S, 0.007 * S, 1, 2.5)
    ), matHardware);
    drawerHandle.position.set(0, 0.012 * S, 0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.cooktopY + 0.020 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.rackLowY + 0.012 * S, rackCenterZ + 0.015 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.025 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(bodyGroup, { name: 'col_oven_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOff, { name: 'col_oven_door', type: 'box', parentNode: doorOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
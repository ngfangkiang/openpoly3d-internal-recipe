// Asset: gas_range_stove | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (oven door + warming drawer)
// Features: 4/6-burner cast-iron grates, recessed oven cavity + racks, toggleable backguard & night flames

export const meta = {
    id: 'gas_range_stove',
    name: 'Gas Range Stove',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cooking_range', 'openable_oven', 'openable_drawer', 'surface_placement'],
    sceneTags: ['stove', 'gas_range', 'kitchen', 'appliance', 'oven', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_cream', options: ['vintage_cream', 'stainless_pro', 'matte_charcoal'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.76, max: 1.10, step: 0.08 },
        burnerCount: { type: 'select', group: 'structure', default: '4', options: ['4', '6'] },
        hasBackguard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Cream Range', values: { colorway: 'vintage_cream', widthSpan: 0.90, burnerCount: '4', hasBackguard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slide-In', values: { colorway: 'matte_charcoal', widthSpan: 0.76, burnerCount: '4', hasBackguard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro 6-Burner Open', values: { colorway: 'stainless_pro', widthSpan: 1.10, burnerCount: '6', hasBackguard: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Evening Simmer', values: { colorway: 'vintage_cream', widthSpan: 0.90, burnerCount: '6', hasBackguard: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Island 6-Burner', values: { colorway: 'stainless_pro', widthSpan: 1.02, burnerCount: '6', hasBackguard: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_counter', 'vintage_refrigerator', 'range_hood_exhaust', 'cast_iron_dutch_oven'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_cream', 'stainless_pro', 'matte_charcoal'], 'vintage_cream');
    const widthSpan = clamp(options.widthSpan, 0.76, 1.10, 0.90);
    const burnerCount = pick(String(options.burnerCount ?? '4'), ['4', '6'], '4');
    const hasBackguard = options.hasBackguard !== undefined ? Boolean(options.hasBackguard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, burnerCount, hasBackguard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_cream: {
            body: '#F2E8D5', trim: '#D4A24C', grate: '#2E3238', drip: '#363B42',
            interior: '#262A30', rack: '#C4CDD6', flame: '#38B6FF', ovenGlow: '#FF9E2C',
            bodyRough: 0.36, bodyMetal: 0.08, bodyHdrMetal: 0.16
        },
        stainless_pro: {
            body: '#B8C4D0', trim: '#DCE4EC', grate: '#2B3036', drip: '#3B424B',
            interior: '#252930', rack: '#D0D8E0', flame: '#00D8FF', ovenGlow: '#FFB347',
            bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88
        },
        matte_charcoal: {
            body: '#3C424C', trim: '#D4A24C', grate: '#22262B', drip: '#2A2F36',
            interior: '#1F2329', rack: '#BCC6D0', flame: '#29C5FF', ovenGlow: '#FF9E2C',
            bodyRough: 0.52, bodyMetal: 0.18, bodyHdrMetal: 0.32
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_cream;
    const cols = burnerCount === '6' ? 3 : 2;
    const smoothVal = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        stoveW: widthSpan * S,
        stoveD: 0.68 * S,
        cooktopY: 0.815 * S,
        legH: 0.068 * S,
        bodyBotY: 0.056 * S,
        drawerBayH: 0.148 * S,
        ovenBayH: 0.435 * S,
        fasciaH: 0.132 * S,
        dripPanH: 0.044 * S,
        grateH: 0.032 * S,
        backguardH: 0.225 * S,
        backguardD: 0.072 * S,
        doorW: (widthSpan - 0.075) * S,
        doorH: 0.405 * S,
        doorThick: 0.036 * S,
        drawerW: (widthSpan - 0.095) * S,
        drawerH: 0.122 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.26 * S,
        rLegTop: 0.034 * S,
        rLegBot: 0.024 * S,
        rKnob: 0.025 * S,
        rHandle: 0.011 * S,
        cols,
        ovenDoorHingeY: 0.214 * S,
        ovenRackLowY: 0.335 * S,
        ovenRackHighY: 0.485 * S
    });

    const matBody = makeMat('mat_stove_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal
    });
    const matTrim = makeMat('mat_stove_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrate = makeMat('mat_stove_grate', 'secondary_trim', {
        color: pal.grate, roughness: 0.84, metalness: 0.16, microKind: 'metal'
    });
    const matDrip = makeMat('mat_stove_drip', 'secondary_trim', {
        color: pal.drip, roughness: 0.62, metalness: 0.24
    });
    const matInterior = makeMat('mat_stove_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.76, metalness: 0.08
    });
    const matRack = makeMat('mat_stove_rack', 'metal_hardware', {
        color: pal.rack, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_stove_glass', 'glass_clear', {
        color: '#8FB4C8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
        color: pal.flame, roughness: 0.14, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.20,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
    });
    const matOvenGlow = makeMat('mat_oven_glow', 'emissive_core', {
        color: pal.ovenGlow, roughness: 0.16, metalness: 0.04,
        emissive: pal.ovenGlow, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: pal.ovenGlow, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.ovenGlow, nightEmissiveIntensity: 1.65
    });

    const matTimerDecal = makeCanvasDecal('mat_stove_timer_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4656';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#4CE8FF';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18:45', w * 0.36, h * 0.52, w * 0.52);
        ctx.fillStyle = '#FFB347';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('190 C', w * 0.78, h * 0.38, w * 0.32);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('BAKE · GAS', w * 0.78, h * 0.70, w * 0.32);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#1E6F88', dayEmissiveIntensity: 0.28,
        nightEmissive: '#38D6FF', nightEmissiveIntensity: 0.95
    });

    const matBadgeDecal = makeCanvasDecal('mat_stove_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.beginPath();
        ctx.roundRect(10, 10, w - 20, h - 20, 16);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#F5E9D3';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF PRO', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_cream;
        if (matByName.mat_stove_body) {
            matByName.mat_stove_body.color.set(p.body);
            setBasePbr(matByName.mat_stove_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_stove_trim) matByName.mat_stove_trim.color.set(p.trim);
        if (matByName.mat_stove_grate) matByName.mat_stove_grate.color.set(p.grate);
        if (matByName.mat_stove_drip) matByName.mat_stove_drip.color.set(p.drip);
        if (matByName.mat_flame_glow) {
            matByName.mat_flame_glow.color.set(p.flame);
            setDayEmissive(matByName.mat_flame_glow, p.flame, 0.20);
            setNightEmissive(matByName.mat_flame_glow, p.flame, 1.85);
        }
        if (matByName.mat_oven_glow) {
            matByName.mat_oven_glow.color.set(p.ovenGlow);
            setDayEmissive(matByName.mat_oven_glow, p.ovenGlow, 0.15);
            setNightEmissive(matByName.mat_oven_glow, p.ovenGlow, 1.65);
        }
    });

    // 1. Leveling Legs & Lower Plinth Frame
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.08, 0.014 * S],
        [L.rLegTop * 0.82, 0.026 * S], [L.rLegTop, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const padGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.12, 0], [L.rLegBot * 1.12, 0.010 * S], [0, 0.010 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.stoveW * 0.5 - 0.068 * S);
            const lz = sz * (L.stoveD * 0.5 - 0.068 * S);
            const leg = markNamedPart(makeMesh(`stove_leg_${tag}`, legGeo, matTrim));
            leg.position.set(lx, 0.004 * S, lz);
            const pad = makeMesh(`stove_foot_pad_${tag}`, padGeo, matGrate);
            pad.position.set(lx, 0, lz);
            animGroup.add(leg, pad);
        }
    }
    legGeo.dispose();
    padGeo.dispose();

    const drawerBayCenterY = L.bodyBotY + L.drawerBayH * 0.5;
    const drawerBayMesh = markNamedPart(makeMesh(
        'stove_lower_bay',
        makeRecessedPanel(L.stoveW, L.drawerBayH, L.stoveD, 0.036 * S, L.stoveD * 0.72, 0.008 * S, { upAxis: '+z' }),
        matBody
    ));
    drawerBayMesh.position.set(0, drawerBayCenterY, 0);
    animGroup.add(drawerBayMesh);

    // 2. Main Oven Cavity Shell (True Hollow Recessed Bay)
    const ovenCenterY = L.bodyBotY + L.drawerBayH + L.ovenBayH * 0.5 - 0.004 * S;
    const ovenShell = markNamedPart(makeMesh(
        'stove_oven_cavity_shell',
        makeRecessedPanel(L.stoveW, L.ovenBayH, L.stoveD, 0.046 * S, L.stoveD * 0.74, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    ovenShell.position.set(0, ovenCenterY, 0);
    animGroup.add(ovenShell);

    const innerCavityW = L.stoveW - 0.11 * S;
    const innerCavityH = L.ovenBayH - 0.095 * S;
    const innerCavityD = L.stoveD * 0.68;
    const innerLinerBack = makeMesh(
        'oven_interior_back_liner',
        makeRoundedBox(innerCavityW, innerCavityH, 0.018 * S, 0.005 * S, 1, 2.5),
        matInterior
    );
    innerLinerBack.position.set(0, ovenCenterY, L.stoveD * 0.5 - innerCavityD - 0.006 * S);
    animGroup.add(innerLinerBack);

    const fanGuard = makeMesh(
        'oven_convection_fan_guard',
        makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.088 * S, 0.016 * S], [0.072 * S, 0.022 * S], [0, 0.022 * S]
        ], 14),
        matDrip
    );
    fanGuard.rotation.x = Math.PI * 0.5;
    fanGuard.position.set(0, ovenCenterY + 0.015 * S, L.stoveD * 0.5 - innerCavityD + 0.006 * S);
    animGroup.add(fanGuard);

    const ovenLampDome = makeMesh(
        'oven_interior_lamp',
        makeRoundedBox(0.078 * S, 0.036 * S, 0.026 * S, 0.012 * S, 2, 2.3),
        matOvenGlow, false
    );
    ovenLampDome.position.set(0, ovenCenterY + innerCavityH * 0.42, L.stoveD * 0.5 - innerCavityD + 0.014 * S);
    animGroup.add(ovenLampDome);

    // Oven Wire Racks (2 tiers)
    const rackW = innerCavityW - 0.024 * S;
    const rackD = innerCavityD - 0.08 * S;
    const rackZCenter = L.stoveD * 0.5 - innerCavityD * 0.5 - 0.02 * S;
    for (const [rIdx, ry] of [L.ovenRackLowY, L.ovenRackHighY].entries()) {
        const rTag = rIdx === 0 ? 'low' : 'high';
        const rackFront = makeMesh(`oven_rack_${rTag}_front`, makeRoundedBox(rackW, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matRack);
        rackFront.position.set(0, ry, rackZCenter + rackD * 0.5);
        const rackBack = makeMesh(`oven_rack_${rTag}_back`, makeRoundedBox(rackW, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matRack);
        rackBack.position.set(0, ry, rackZCenter - rackD * 0.5);
        animGroup.add(rackFront, rackBack);
        const wireCount = 5;
        for (let wi = 0; wi < wireCount; wi++) {
            const wx = -rackW * 0.46 + (rackW * 0.92) * (wi / (wireCount - 1));
            const wire = makeMesh(`oven_rack_${rTag}_wire_${wi}`, makeRoundedBox(0.006 * S, 0.006 * S, rackD, 0.002 * S, 1, 2.5), matRack);
            wire.position.set(wx, ry + 0.003 * S, rackZCenter);
            animGroup.add(wire);
        }
    }

    // 3. Articulated Warming Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_warming_pivot', animGroup, [0, drawerBayCenterY, L.stoveD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_warming_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'warming_drawer_box',
        makeRecessedPanel(L.drawerW - 0.02 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matInterior
    ));
    drawerBox.position.set(0, -0.004 * S, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'warming_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.010 * S, 0.028 * S, 0.009 * S, 2, smoothVal)),
        matBody
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerHandleW = L.drawerW * 0.52;
    const drawerBar = makeMesh(
        'warming_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerHandleW, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.5)),
        matTrim
    );
    drawerBar.position.set(0, 0.014 * S, 0.046 * S);
    drawerOff.add(drawerBox, drawerFront, drawerBar);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `warming_handle_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * (drawerHandleW * 0.42), 0.014 * S, 0.018 * S],
            [sx * (drawerHandleW * 0.42), 0.014 * S, 0.046 * S],
            0.008 * S, matTrim, { parent: drawerOff, embed: 0.008 * S }
        );
    }

    // 4. Articulated Hinged Oven Door (+X Pitch Open Downward)
    const ovenDoorPivot = markNamedPart(mountPivotAtLocal('door_oven_pivot', animGroup, [0, L.ovenDoorHingeY, L.stoveD * 0.5 + 0.006 * S], {
        role: 'oven_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 85] }, defaultOpenRatio: openAmount
    }));
    const ovenDoorOff = makeOffsetGroup(ovenDoorPivot, 'oven_door_offset', { rot: [openAmount * (78 * Math.PI / 180), 0, 0] });

    const railTopH = 0.088 * S;
    const railBotH = 0.068 * S;
    const stileW = 0.082 * S;
    const winW = L.doorW - stileW * 2;
    const winH = L.doorH - railTopH - railBotH;
    const winCenterY = railBotH + winH * 0.5;
    const doorZ = L.doorThick * 0.5;

    const doorTopRail = markNamedPart(makeMesh(
        'oven_door_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railTopH, L.doorThick, 0.010 * S, 2, smoothVal)),
        matBody
    ));
    doorTopRail.position.set(0, L.doorH - railTopH * 0.5, doorZ);

    const doorBotRail = makeMesh(
        'oven_door_bot_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railBotH, L.doorThick, 0.010 * S, 2, smoothVal)),
        matBody
    );
    doorBotRail.position.set(0, railBotH * 0.5, doorZ);

    for (const sx of [-1, 1]) {
        const stile = makeMesh(
            `oven_door_stile_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(stileW, winH + 0.008 * S, L.doorThick - 0.004 * S, 0.008 * S, 2, smoothVal)),
            matBody
        );
        stile.position.set(sx * (L.doorW * 0.5 - stileW * 0.5), winCenterY, doorZ);
        ovenDoorOff.add(stile);
    }

    const winBezel = makeMesh(
        'oven_door_window_bezel',
        makeRecessedPanel(winW + 0.022 * S, winH + 0.022 * S, 0.014 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z', omitBack: true }),
        matTrim
    );
    winBezel.position.set(0, winCenterY, L.doorThick + 0.002 * S);

    const doorGlass = markNamedPart(makeMesh(
        'oven_door_window_glass',
        makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matGlass, false
    ));
    doorGlass.position.set(0, winCenterY, doorZ);

    const handleW = L.doorW * 0.78;
    const handleY = L.doorH - railTopH * 0.48;
    const handleZ = L.doorThick + 0.044 * S;
    const doorHandle = markNamedPart(makeMesh(
        'oven_door_handle_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(handleW, L.rHandle * 2, L.rHandle * 2, L.rHandle * 0.85, 2, 2.3)),
        matTrim
    ));
    doorHandle.position.set(0, handleY, handleZ);
    ovenDoorOff.add(doorTopRail, doorBotRail, winBezel, doorGlass, doorHandle);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (handleW * 0.44);
        makeStrutBetween(`oven_handle_standoff_${tag}`, [hx, handleY, L.doorThick - 0.004 * S], [hx, handleY, handleZ], 0.010 * S, matTrim, { parent: ovenDoorOff, embed: 0.006 * S });
        const hingeKnuckle = makeMesh(`oven_hinge_knuckle_${tag}`, makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGrate);
        hingeKnuckle.position.set(sx * (L.doorW * 0.36), 0.004 * S, 0);
        ovenDoorOff.add(hingeKnuckle);
    }

    mountSurfaceDecal('oven_brand_badge', doorBotRail, matBadgeDecal, [0.125 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: ovenDoorOff
    });

    // 5. Front Control Console Fascia & Rotary Knobs
    const fasciaCenterY = L.bodyBotY + L.drawerBayH + L.ovenBayH + L.fasciaH * 0.5 - 0.008 * S;
    const fasciaBody = markNamedPart(makeMesh(
        'stove_control_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW + 0.008 * S, L.fasciaH, L.stoveD + 0.018 * S, 0.014 * S, 2, smoothVal)),
        matBody
    ));
    fasciaBody.position.set(0, fasciaCenterY, 0.009 * S);
    const fasciaStrip = makeMesh(
        'stove_fascia_trim_strip',
        makeRoundedBox(L.stoveW - 0.036 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    fasciaStrip.position.set(0, fasciaCenterY - L.fasciaH * 0.38, L.stoveD * 0.5 + 0.018 * S);
    animGroup.add(fasciaBody, fasciaStrip);

    const knobBaseGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.18, 0.010 * S], [L.rKnob * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const knobCapGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.92, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.88, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const knobCount = L.cols * 2 + 1;
    const knobSpanW = L.stoveW - 0.17 * S;
    const fasciaFrontZ = L.stoveD * 0.5 + 0.018 * S;
    for (let ki = 0; ki < knobCount; ki++) {
        const kx = -knobSpanW * 0.5 + knobSpanW * (ki / (knobCount - 1));
        const isCenter = ki === Math.floor(knobCount / 2);
        const kScale = isCenter ? 1.18 : 1.0;
        const bezel = makeMesh(`knob_bezel_${ki}`, knobBaseGeo, matGrate);
        bezel.scale.set(kScale, 1, kScale);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(kx, fasciaCenterY + 0.004 * S, fasciaFrontZ - 0.003 * S);
        const cap = markNamedPart(makeMesh(`control_knob_${ki}`, knobCapGeo, matTrim));
        cap.scale.set(kScale, 1, kScale);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(kx, fasciaCenterY + 0.004 * S, fasciaFrontZ + 0.008 * S);
        const pointer = makeMesh(`knob_pointer_${ki}`, makeRoundedBox(0.007 * S, L.rKnob * 1.35 * kScale, 0.010 * S, 0.003 * S, 1, 2.5), matGrate);
        pointer.position.set(kx, fasciaCenterY + 0.004 * S, fasciaFrontZ + 0.041 * S);
        if (!isCenter && nightMode && (ki === 0 || ki === knobCount - 1)) pointer.rotation.z = -0.65;
        animGroup.add(bezel, cap, pointer);
    }
    knobBaseGeo.dispose();
    knobCapGeo.dispose();

    const pilotLed = makeMesh('stove_pilot_led', makeRoundedBox(0.016 * S, 0.016 * S, 0.012 * S, 0.006 * S, 1, 2.3), matOvenGlow, false);
    pilotLed.position.set(L.stoveW * 0.5 - 0.044 * S, fasciaCenterY + 0.032 * S, fasciaFrontZ);
    animGroup.add(pilotLed);

    // 6. Recessed Cooktop Drip Pan, Gas Burners & Cast-Iron Grates
    const dripPan = markNamedPart(makeMesh(
        'stove_cooktop_drip_pan',
        makeRecessedPanel(L.stoveW - 0.016 * S, L.dripPanH, L.stoveD - 0.024 * S, 0.040 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }),
        matDrip
    ));
    dripPan.position.set(0, L.cooktopY - L.dripPanH * 0.5 + 0.004 * S, 0);
    animGroup.add(dripPan);

    const dripFloorY = L.cooktopY - 0.020 * S;
    const burnerBaseGeo = makeLatheProfile([
        [0, 0], [0.060 * S, 0], [0.056 * S, 0.014 * S], [0.046 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const burnerCapGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.056 * S, 0.008 * S], [0.048 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const flameRingGeo = makeLatheProfile([
        [0.044 * S, 0], [0.062 * S, 0.005 * S], [0.058 * S, 0.015 * S], [0.044 * S, 0.010 * S], [0.044 * S, 0]
    ], 14);

    const burnerPadX = L.stoveW - 0.14 * S;
    const burnerZRows = [0.145 * S, -0.145 * S];
    const grateY = L.cooktopY + L.grateH * 0.5;
    const grateModW = (burnerPadX / L.cols) - 0.014 * S;
    const grateModD = L.stoveD - 0.135 * S;

    for (let ci = 0; ci < L.cols; ci++) {
        const bx = L.cols === 2
            ? (ci === 0 ? -burnerPadX * 0.25 : burnerPadX * 0.25)
            : (-burnerPadX * 0.34 + burnerPadX * 0.34 * ci);

        // Cast-iron grate module perimeter frame
        const gGroup = makeGroup(`cast_iron_grate_${ci}`);
        gGroup.position.set(bx, grateY, 0);
        const barT = 0.014 * S;
        const barH = L.grateH;
        for (const sz of [-1, 1]) {
            const fb = makeMesh(`grate_${ci}_fb_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(grateModW, barH, barT, 0.004 * S, 1, 2.5), matGrate);
            fb.position.set(0, 0, sz * (grateModD * 0.5 - barT * 0.5));
            gGroup.add(fb);
        }
        for (const sx of [-1, 1]) {
            const sb = makeMesh(`grate_${ci}_sb_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(barT, barH - 0.004 * S, grateModD - barT * 2, 0.004 * S, 1, 2.5), matGrate);
            sb.position.set(sx * (grateModW * 0.5 - barT * 0.5), -0.002 * S, 0);
            gGroup.add(sb);
        }
        const midBar = makeMesh(`grate_${ci}_mid`, makeRoundedBox(grateModW - barT * 2, barH - 0.006 * S, barT * 0.9, 0.003 * S, 1, 2.5), matGrate);
        midBar.position.set(0, -0.003 * S, 0);
        gGroup.add(midBar);

        for (const [ri, bz] of burnerZRows.entries()) {
            const bScale = (ri === 0 && ci === 0) ? 1.16 : (ri === 1 && ci === L.cols - 1) ? 0.84 : 1.0;
            const bBase = makeMesh(`burner_base_${ci}_${ri}`, burnerBaseGeo, matRack);
            bBase.scale.set(bScale, 1, bScale);
            bBase.position.set(bx, dripFloorY - 0.002 * S, bz);
            const bCap = markNamedPart(makeMesh(`burner_cap_${ci}_${ri}`, burnerCapGeo, matGrate));
            bCap.scale.set(bScale, 1, bScale);
            bCap.position.set(bx, dripFloorY + 0.020 * S, bz);
            const flame = makeMesh(`burner_flame_${ci}_${ri}`, flameRingGeo, matFlame, false);
            flame.scale.set(bScale, nightMode ? 1.15 : 0.45, bScale);
            flame.position.set(bx, dripFloorY + 0.016 * S, bz);
            animGroup.add(bBase, bCap, flame);

            // 4 diagonal grate pot-support fingers per burner
            for (const dx of [-1, 1]) {
                for (const dz of [-1, 1]) {
                    const fx0 = dx * (grateModW * 0.46);
                    const fz0 = bz + dz * (grateModD * 0.23);
                    const fx1 = dx * (0.048 * S * bScale);
                    const fz1 = bz + dz * (0.048 * S * bScale);
                    makeStrutBetween(
                        `grate_${ci}_${ri}_f_${dx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`,
                        [fx0, -0.002 * S, fz0], [fx1, 0.004 * S, fz1],
                        [0.007 * S, 0.006 * S], matGrate, { parent: gGroup, embed: 0.004 * S }
                    );
                }
            }
        }
        animGroup.add(gGroup);
    }
    burnerBaseGeo.dispose();
    burnerCapGeo.dispose();
    flameRingGeo.dispose();

    // 7. Toggleable High Backguard vs Low Island Trim Lip
    const rearLipZ = -L.stoveD * 0.5 + L.backguardD * 0.5 + 0.004 * S;
    if (hasBackguard) {
        const bgMain = markNamedPart(makeMesh(
            'stove_backguard_riser',
            bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW, L.backguardH, L.backguardD, 0.014 * S, 2, smoothVal)),
            matBody
        ));
        bgMain.position.set(0, L.cooktopY + L.backguardH * 0.5 - 0.008 * S, rearLipZ);
        const bgCap = makeMesh(
            'stove_backguard_top_cap',
            makeRoundedBox(L.stoveW + 0.010 * S, 0.024 * S, L.backguardD + 0.014 * S, 0.008 * S, 2, 2.5),
            matTrim
        );
        bgCap.position.set(0, L.cooktopY + L.backguardH - 0.004 * S, rearLipZ);

        const timerBezel = markNamedPart(makeMesh(
            'stove_timer_bezel',
            makeRoundedBox(0.24 * S, 0.092 * S, 0.018 * S, 0.007 * S, 2, 2.5),
            matGrate
        ));
        timerBezel.position.set(0, L.cooktopY + L.backguardH * 0.56, rearLipZ + L.backguardD * 0.5 + 0.004 * S);
        animGroup.add(bgMain, bgCap, timerBezel);

        mountSurfaceDecal('stove_timer_screen', timerBezel, matTimerDecal, [0.215 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            for (let vi = 0; vi < 3; vi++) {
                const vent = makeMesh(`backguard_vent_${sx > 0 ? 'l' : 'r'}_${vi}`, makeRoundedBox(0.14 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGrate);
                vent.position.set(sx * (L.stoveW * 0.31), L.cooktopY + 0.055 * S + vi * 0.022 * S, rearLipZ + L.backguardD * 0.5 + 0.002 * S);
                animGroup.add(vent);
            }
        }
    } else {
        const islandLip = markNamedPart(makeMesh(
            'stove_island_trim_lip',
            bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW - 0.010 * S, 0.036 * S, 0.052 * S, 0.008 * S, 2, smoothVal)),
            matTrim
        ));
        islandLip.position.set(0, L.cooktopY + 0.014 * S, -L.stoveD * 0.5 + 0.030 * S);
        const ventStrip = makeMesh('stove_island_vent_grille', makeRoundedBox(L.stoveW * 0.62, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGrate);
        ventStrip.position.set(0, L.cooktopY + 0.034 * S, -L.stoveD * 0.5 + 0.030 * S);
        animGroup.add(islandLip, ventStrip);
    }

    // 8. Rear Service Panel, Louvers & Brass Gas Inlet Manifold (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'stove_rear_service_panel',
        makeRecessedPanel(L.stoveW - 0.08 * S, L.ovenBayH + 0.06 * S, 0.024 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matInterior
    ));
    rearPanel.position.set(0, ovenCenterY + 0.02 * S, -L.stoveD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    for (let li = 0; li < 4; li++) {
        const louver = makeMesh(`rear_cooling_louver_${li}`, makeRoundedBox(L.stoveW * 0.46, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matDrip);
        louver.position.set(0, ovenCenterY + 0.12 * S - li * 0.034 * S, -L.stoveD * 0.5 - 0.014 * S);
        animGroup.add(louver);
    }

    const gasPipeGeo = makeTaperedTube([
        [-L.stoveW * 0.28, 0.24 * S, -L.stoveD * 0.5 + 0.015 * S],
        [-L.stoveW * 0.28, 0.24 * S, -L.stoveD * 0.5 - 0.048 * S],
        [-L.stoveW * 0.28, 0.14 * S, -L.stoveD * 0.5 - 0.048 * S]
    ], 0.014 * S, 12, 8);
    const gasPipe = markNamedPart(makeMesh('rear_gas_inlet_pipe', gasPipeGeo, matTrim));
    const gasValve = makeMesh('rear_gas_shutoff_valve', makeRoundedBox(0.056 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGrate);
    gasValve.position.set(-L.stoveW * 0.28 + 0.018 * S, 0.19 * S, -L.stoveD * 0.5 - 0.048 * S);
    animGroup.add(gasPipe, gasValve);
    gasPipeGeo.dispose();

    // 9. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.cooktopY + L.grateH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.ovenRackLowY + 0.008 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', drawerOff, [0, -0.010 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stove_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
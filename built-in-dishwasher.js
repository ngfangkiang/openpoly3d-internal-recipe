// Asset: built_in_dishwasher | Pack: interior | OpenPoly3D V1.0 Recipe
// Under-counter built-in dishwasher with drop-down hinged door, dual sliding racks, and LED cycle fascia.

export const meta = {
    id: 'built_in_dishwasher',
    name: 'Built-In Dishwasher',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_appliance', 'openable_door', 'slide_rack', 'surface_placement'],
    sceneTags: ['dishwasher', 'kitchen', 'appliance', 'interior', 'cabinet', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'matte_obsidian', 'nordic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthClass: { type: 'number', group: 'proportion', default: 0.60, min: 0.45, max: 0.65, step: 0.05 },
        hasCountertop: { type: 'boolean', group: 'structure', default: true },
        hasDishLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Brushed Steel Built-In',
            values: { colorway: 'brushed_steel', accentColor: '', widthClass: 0.60, hasCountertop: true, hasDishLoad: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Slim 45cm Uninstalled',
            values: { colorway: 'nordic_cream', accentColor: '', widthClass: 0.45, hasCountertop: false, hasDishLoad: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Wide Pro Open Upper',
            values: { colorway: 'brushed_steel', accentColor: '', widthClass: 0.65, hasCountertop: true, hasDishLoad: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Eco Cycle',
            values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthClass: 0.60, hasCountertop: true, hasDishLoad: false, openAmount: 0.2, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cream Full Unload',
            values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', widthClass: 0.55, hasCountertop: false, hasDishLoad: true, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['kitchen_island_counter', 'smart_double_fridge', 'induction_range_oven', 'espresso_bar_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'nordic_cream'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthClass = clamp(options.widthClass, 0.45, 0.65, 0.60);
    const hasCountertop = options.hasCountertop !== undefined ? Boolean(options.hasCountertop) : true;
    const hasDishLoad = options.hasDishLoad !== undefined ? Boolean(options.hasDishLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthClass, hasCountertop, hasDishLoad, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        brushed_steel: {
            body: '#B8C4D0', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.88,
            fascia: '#2A3038', trim: '#343B44', hardware: '#D6DEE6',
            counter: '#A97848', ceramic: '#F4EFE6', mugAccent: '#2F6FD6', glow: '#00E5FF'
        },
        matte_obsidian: {
            body: '#2C313A', bodyRough: 0.44, bodyMetal: 0.36, bodyHdrMetal: 0.68,
            fascia: '#1B1F26', trim: '#232830', hardware: '#C8A45C',
            counter: '#6E4A2E', ceramic: '#EDE8DF', mugAccent: '#C93B4B', glow: '#00E5FF'
        },
        nordic_cream: {
            body: '#ECE3D3', bodyRough: 0.38, bodyMetal: 0.10, bodyHdrMetal: 0.22,
            fascia: '#3E4550', trim: '#4A515C', hardware: '#D4A24C',
            counter: '#C9A270', ceramic: '#FFF8EC', mugAccent: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorMaxDeg = 88;
    const lowerSlideRatio = openAmount >= 0.90 ? (openAmount - 0.90) / 0.10 : 0.0;
    const upperSlideRatio = openAmount >= 0.70 ? (openAmount - 0.70) / 0.30 : 0.0;

    const L = strictLayout({
        unitW: widthClass,
        bodyH: 0.82,
        unitD: 0.58,
        toeH: 0.11,
        toeRecess: 0.065,
        tubBorder: 0.036,
        tubWallBack: 0.072,
        tubH: 0.71,
        tubRecess: 0.508,
        doorThick: 0.038,
        doorH: 0.706,
        doorHingeY: 0.124,
        doorHingeZ: 0.298,
        fasciaH: 0.105,
        rackW: widthClass - 0.105,
        rackD: 0.44,
        rackStroke: 0.26,
        lowerRackY: 0.232,
        upperRackY: 0.525,
        counterThick: 0.042,
        counterW: widthClass + 0.064,
        counterD: 0.635,
        totalH: 0.862,
        openAngRad: openAmount * (doorMaxDeg * Math.PI / 180),
        lowerSlideRatio,
        upperSlideRatio,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_dw_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
        microKind: 'metal', weathering: 'none'
    });
    const matTub = makeMat('mat_dw_tub', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'cool'
    });
    const matFascia = makeMat('mat_dw_fascia', 'secondary_trim', {
        color: pal.fascia, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.40
    });
    const matTrim = makeMat('mat_dw_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_dw_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRack = makeMat('mat_dw_rack', 'secondary_trim', {
        color: '#7B8794', roughness: 0.54, metalness: 0.16
    });
    const matCounter = makeMat('mat_dw_counter', 'wood_natural', {
        color: pal.counter, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_dw_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.04
    });
    const matMugAccent = makeMat('mat_dw_mug_accent', 'cloth_accent', {
        color: pal.mugAccent, roughness: 0.22, metalness: 0.04
    });
    const matGlow = makeMat('mat_dw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDisplay = makeCanvasDecal('mat_dw_display', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3646';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);

        ctx.fillStyle = '#1C2430';
        ctx.fillRect(18, 18, 128, h - 36);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01:28', 82, h * 0.52, 114);

        ctx.fillStyle = '#D8E3F0';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ECO 45C', 166, h * 0.36, 150);

        ctx.fillStyle = '#8FA0B5';
        ctx.font = '600 15px sans-serif';
        ctx.fillText('AUTO  |  RINSE  |  DRY', 166, h * 0.68, 210);

        const dotXs = [408, 444, 480];
        for (let i = 0; i < dotXs.length; i++) {
            ctx.beginPath();
            ctx.arc(dotXs[i], h * 0.5, 11, 0, Math.PI * 2);
            ctx.fillStyle = i === 0 ? glowHex : '#323E4F';
            ctx.fill();
            ctx.strokeStyle = '#7A8CA3';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dw_body) {
            matByName.mat_dw_body.color.set(p.body);
            setBasePbr(matByName.mat_dw_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_dw_fascia) matByName.mat_dw_fascia.color.set(p.fascia);
        if (matByName.mat_dw_trim) matByName.mat_dw_trim.color.set(p.trim);
        if (matByName.mat_dw_hardware) matByName.mat_dw_hardware.color.set(p.hardware);
        if (matByName.mat_dw_counter) matByName.mat_dw_counter.color.set(p.counter);
        if (matByName.mat_dw_ceramic) matByName.mat_dw_ceramic.color.set(p.ceramic);
        if (matByName.mat_dw_mug_accent) matByName.mat_dw_mug_accent.color.set(p.mugAccent);
        if (matByName.mat_dw_glow) {
            matByName.mat_dw_glow.color.set(g);
            setDayEmissive(matByName.mat_dw_glow, g, 0.30);
            setNightEmissive(matByName.mat_dw_glow, g, 1.55);
        }
        if (matByName.mat_dw_display) {
            setDayEmissive(matByName.mat_dw_display, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_dw_display, '#FFFFFF', 1.05);
        }
    });

    // 1. Base Toe-Kick Plinth & Leveling Feet
    const toeD = L.unitD - L.toeRecess;
    const toeKick = markNamedPart(makeMesh('dw_toe_kick', makeRoundedBox(L.unitW - 0.016, L.toeH - 0.016, toeD, 0.008, 2, L.smooth), matTrim));
    toeKick.position.set(0, 0.016 + (L.toeH - 0.016) * 0.5, -L.toeRecess * 0.5);
    animGroup.add(toeKick);

    const toeVent = makeMesh('dw_toe_vent', makeRoundedBox(L.unitW * 0.52, 0.024, 0.012, 0.004, 1, 2.5), matFascia);
    toeVent.position.set(0, 0.056, toeKick.position.z + toeD * 0.5 + 0.004);
    animGroup.add(toeVent);

    const rFoot = 0.022;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot, 0.014], [rFoot * 0.65, 0.028], [0, 0.028]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`dw_foot_${tag}`, footGeo, matTrim);
            foot.position.set(sx * (L.unitW * 0.5 - 0.055), 0, sz > 0 ? (toeKick.position.z + toeD * 0.5 - 0.045) : (-L.unitD * 0.5 + 0.055));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Hollow Stainless Steel Wash Tub Cabinet (True +Z Recessed Cavity)
    const tubCabinet = markNamedPart(makeMesh(
        'dw_tub_cabinet',
        makeRecessedPanel(L.unitW, L.tubH, L.unitD, L.tubBorder, L.tubRecess, 0.008, { upAxis: '+z' }),
        matTub
    ));
    tubCabinet.position.set(0, L.toeH + L.tubH * 0.5, 0);
    animGroup.add(tubCabinet);

    // Outer Side Shroud Panels (stepped cleanly outside tub walls)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`dw_side_shroud_${tag}`, makeRoundedBox(0.012, L.tubH - 0.012, L.unitD - 0.016, 0.005, 2, L.smooth), matBody);
        sidePanel.position.set(sx * (L.unitW * 0.5 + 0.003), L.toeH + L.tubH * 0.5, -0.004);
        animGroup.add(sidePanel);
    }

    // Perimeter Rubber Door Gasket Trim on Front Tub Rim
    const gasketW = L.unitW - L.tubBorder * 1.1;
    const gasketTop = makeMesh('dw_gasket_top', makeRoundedBox(gasketW, 0.014, 0.014, 0.005, 1, 2.5), matTrim);
    gasketTop.position.set(0, L.bodyH - L.tubBorder * 0.5, L.unitD * 0.5 - 0.004);
    animGroup.add(gasketTop);
    for (const sx of [-1, 1]) {
        const gSide = makeMesh(`dw_gasket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014, L.tubH - L.tubBorder, 0.014, 0.005, 1, 2.5), matTrim);
        gSide.position.set(sx * (L.unitW * 0.5 - L.tubBorder * 0.5), L.toeH + L.tubH * 0.5, L.unitD * 0.5 - 0.004);
        animGroup.add(gSide);
    }

    // 3. Rear Service Panel, Louvers, Drain Hose & Inlet Valve (Back 3/4 Detail)
    const rearPanel = markNamedPart(makeMesh(
        'dw_rear_service_panel',
        makeRecessedPanel(L.unitW - 0.07, L.tubH - 0.10, 0.022, 0.024, 0.012, 0.005, { upAxis: '-z' }),
        matTrim
    ));
    rearPanel.position.set(0, L.toeH + L.tubH * 0.5, -L.unitD * 0.5 - 0.006);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`dw_rear_louver_${i + 1}`, makeRoundedBox(L.unitW * 0.42, 0.014, 0.012, 0.004, 1, 2.5), matFascia);
        slat.position.set(-L.unitW * 0.12, L.toeH + 0.44 + i * 0.042, -L.unitD * 0.5 - 0.015);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const rHose = 0.014;
    const hosePts = [
        [-L.unitW * 0.24, L.toeH + 0.08, -L.unitD * 0.5 + 0.01],
        [-L.unitW * 0.26, L.toeH + 0.14, -L.unitD * 0.5 - 0.036],
        [-L.unitW * 0.18, L.toeH + 0.34, -L.unitD * 0.5 - 0.038],
        [L.unitW * 0.04, L.toeH + 0.30, -L.unitD * 0.5 - 0.036],
        [L.unitW * 0.08, L.toeH + 0.06, -L.unitD * 0.5 - 0.024]
    ];
    const drainHose = markNamedPart(makeMesh('dw_drain_hose', makeTaperedTube(hosePts, rHose, 18, 8), matTrim));
    animGroup.add(drainHose);

    const valveGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.016], [0.012, 0.020], [0.012, 0.036], [0, 0.036]], 10);
    const inletValve = makeMesh('dw_water_inlet_valve', valveGeo, matHardware);
    inletValve.rotation.x = -Math.PI * 0.5;
    inletValve.position.set(L.unitW * 0.22, L.toeH + 0.14, -L.unitD * 0.5 + 0.004);
    const powerGrommet = makeMesh('dw_power_grommet', makeRoundedBox(0.055, 0.045, 0.018, 0.006, 1, 2.5), matFascia);
    powerGrommet.position.set(L.unitW * 0.22, L.toeH + 0.26, -L.unitD * 0.5 - 0.012);
    animGroup.add(inletValve, powerGrommet);
    valveGeo.dispose();

    // 4. Interior Sump Filter, Lower Spray Arm & Rack Guide Rails
    const tubFloorY = L.toeH + L.tubBorder;
    const sumpGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.072, 0.014], [0.042, 0.022], [0.036, 0.032], [0, 0.032]], 14);
    const sumpFilter = markNamedPart(makeMesh('dw_sump_filter', sumpGeo, matTrim));
    sumpFilter.position.set(0, tubFloorY - 0.004, -0.02);
    animGroup.add(sumpFilter);
    sumpGeo.dispose();

    const sprayArm = markNamedPart(makeMesh('dw_lower_spray_arm', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.86, 0.018, 0.034, 0.008, 2, 2.4)), matHardware));
    sprayArm.position.set(0, tubFloorY + 0.038, -0.02);
    sprayArm.rotation.y = 0.42;
    animGroup.add(sprayArm);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [tier, ry] of [['low', L.lowerRackY - 0.012], ['up', L.upperRackY - 0.012]]) {
            const rail = makeMesh(`dw_rail_${tier}_${tag}`, makeRoundedBox(0.016, 0.022, L.tubRecess - 0.04, 0.004, 1, 2.5), matHardware);
            rail.position.set(sx * (L.unitW * 0.5 - L.tubBorder - 0.006), ry, 0.025);
            animGroup.add(rail);
        }
    }

    // 5. Lower & Upper Sliding Dish Racks (prismatic_slide)
    const buildRackBasket = (prefix, parent, w, d, h, tineCount) => {
        const barT = 0.011;
        const frontBar = makeMesh(`${prefix}_bar_front`, makeRoundedBox(w, barT, barT, 0.004, 1, 2.5), matRack);
        frontBar.position.set(0, h, d * 0.5);
        const backBar = makeMesh(`${prefix}_bar_back`, makeRoundedBox(w, barT, barT, 0.004, 1, 2.5), matRack);
        backBar.position.set(0, h, -d * 0.5);
        const botFront = makeMesh(`${prefix}_bot_front`, makeRoundedBox(w, barT, barT, 0.004, 1, 2.5), matRack);
        botFront.position.set(0, 0, d * 0.5);
        const botBack = makeMesh(`${prefix}_bot_back`, makeRoundedBox(w, barT, barT, 0.004, 1, 2.5), matRack);
        botBack.position.set(0, 0, -d * 0.5);
        const pullTab = makeMesh(`${prefix}_pull_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.018, 0.006, 1, 2.5)), matFascia);
        pullTab.position.set(0, h - 0.012, d * 0.5 + 0.012);
        parent.add(frontBar, backBar, botFront, botBack, pullTab);

        for (const sx of [-1, 1]) {
            const st = sx > 0 ? 'l' : 'r';
            const sideTop = makeMesh(`${prefix}_side_top_${st}`, makeRoundedBox(barT, barT, d, 0.004, 1, 2.5), matRack);
            sideTop.position.set(sx * (w * 0.5), h, 0);
            const sideBot = makeMesh(`${prefix}_side_bot_${st}`, makeRoundedBox(barT, barT, d, 0.004, 1, 2.5), matRack);
            sideBot.position.set(sx * (w * 0.5), 0, 0);
            parent.add(sideTop, sideBot);
        }
        for (let i = 0; i < tineCount; i++) {
            const frac = tineCount > 1 ? i / (tineCount - 1) : 0.5;
            const tx = -w * 0.38 + frac * (w * 0.76);
            const rail = makeMesh(`${prefix}_floor_rib_${i + 1}`, makeRoundedBox(0.008, 0.008, d - 0.01, 0.003, 1, 2.4), matRack);
            rail.position.set(tx, 0, 0);
            parent.add(rail);
        }
    };

    const rackRestZ = 0.025;
    const lowerRackPivot = markNamedPart(mountPivotAtLocal('drawer_lower_pivot', animGroup, [0, L.lowerRackY, rackRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.rackStroke] }, defaultOpenRatio: L.lowerSlideRatio
    }));
    const lowerRackOff = makeOffsetGroup(lowerRackPivot, 'drawer_lower_offset', { pos: [0, 0, L.lowerSlideRatio * L.rackStroke] });
    buildRackBasket('dw_lower_rack', lowerRackOff, L.rackW, L.rackD, 0.095, 4);

    const upperRackPivot = markNamedPart(mountPivotAtLocal('drawer_upper_pivot', animGroup, [0, L.upperRackY, rackRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.rackStroke * 0.85] }, defaultOpenRatio: L.upperSlideRatio
    }));
    const upperRackOff = makeOffsetGroup(upperRackPivot, 'drawer_upper_offset', { pos: [0, 0, L.upperSlideRatio * L.rackStroke * 0.85] });
    buildRackBasket('dw_upper_rack', upperRackOff, L.rackW, L.rackD * 0.94, 0.082, 3);

    // Optional Dish Load (Plates, Cutlery Basket, Mugs, Bowl)
    if (hasDishLoad) {
        const rPlate = Math.min(0.102, L.rackW * 0.24);
        const plateGeo = makeLatheProfile([
            [0, 0], [rPlate * 0.58, 0], [rPlate * 0.92, 0.014], [rPlate, 0.022],
            [rPlate * 0.92, 0.024], [rPlate * 0.56, 0.010], [0, 0.010]
        ], 14);
        for (let i = 0; i < 4; i++) {
            const plate = makeMesh(`dw_plate_${i + 1}`, plateGeo, matCeramic);
            plate.rotation.z = Math.PI * 0.5 + 0.08;
            plate.position.set(-L.rackW * 0.26 + i * 0.044, rPlate + 0.008, -0.05);
            lowerRackOff.add(plate);
        }
        plateGeo.dispose();

        const caddyW = Math.min(0.11, L.rackW * 0.26);
        const cutleryCaddy = markNamedPart(makeMesh(
            'dw_cutlery_caddy',
            makeRecessedPanel(caddyW, 0.11, 0.16, 0.012, 0.092, 0.005, { upAxis: '+y' }),
            matTrim
        ));
        cutleryCaddy.position.set(L.rackW * 0.28, 0.056, 0.08);
        lowerRackOff.add(cutleryCaddy);

        for (const [idx, ox] of [-0.018, 0.018].entries()) {
            const utensil = makeMesh(`dw_utensil_${idx + 1}`, makeRoundedBox(0.012, 0.145, 0.008, 0.004, 1, 2.5), matHardware);
            utensil.position.set(cutleryCaddy.position.x + ox, 0.105, cutleryCaddy.position.z + (idx === 0 ? -0.02 : 0.025));
            utensil.rotation.z = idx === 0 ? 0.10 : -0.09;
            lowerRackOff.add(utensil);
        }

        const rMug = 0.038;
        const mugGeo = makeLatheProfile([[0, 0], [rMug * 0.88, 0], [rMug, 0.078], [rMug * 0.82, 0.078], [rMug * 0.78, 0.012], [0, 0.012]], 12);
        for (const [idx, mx] of [-L.rackW * 0.26, -L.rackW * 0.02].entries()) {
            const mug = makeMesh(`dw_mug_${idx + 1}`, mugGeo, idx === 0 ? matMugAccent : matCeramic);
            mug.rotation.x = Math.PI;
            mug.position.set(mx, 0.084, 0.06);
            upperRackOff.add(mug);
        }
        mugGeo.dispose();

        const rBowl = 0.068;
        const bowlGeo = makeLatheProfile([[0, 0], [rBowl * 0.45, 0], [rBowl * 0.88, 0.028], [rBowl, 0.056], [rBowl * 0.88, 0.056], [rBowl * 0.42, 0.014], [0, 0.014]], 14);
        const bowl = makeMesh('dw_bowl_1', bowlGeo, matCeramic);
        bowl.rotation.x = Math.PI;
        bowl.position.set(L.rackW * 0.22, 0.064, -0.06);
        upperRackOff.add(bowl);
        bowlGeo.dispose();
    }

    // 6. Front Drop-Down Hinged Door (Zeroed Pivot + Offset Group)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_main_pivot', animGroup, [0, L.doorHingeY, L.doorHingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, doorMaxDeg] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [L.openAngRad, 0, 0] });

    const doorPanelH = L.doorH - L.fasciaH;
    const doorMain = markNamedPart(makeMesh(
        'dw_door_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.008, doorPanelH, L.doorThick, 0.010, 2, L.smooth)),
        matBody
    ));
    doorMain.position.set(0, doorPanelH * 0.5, 0.006);
    doorOff.add(doorMain);

    const doorFascia = markNamedPart(makeMesh(
        'dw_control_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.008, L.fasciaH, L.doorThick + 0.004, 0.009, 2, L.smooth)),
        matFascia
    ));
    doorFascia.position.set(0, doorPanelH + L.fasciaH * 0.5 - 0.002, 0.008);
    doorOff.add(doorFascia);

    mountSurfaceDecal('dw_cycle_display', doorFascia, matDisplay, [L.unitW * 0.68, L.fasciaH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, parent: doorOff
    });

    const statusBar = makeMesh('dw_status_led_bar', makeRoundedBox(L.unitW * 0.24, 0.008, 0.008, 0.003, 1, 2.5), matGlow, false);
    statusBar.position.set(0, doorPanelH + 0.004, L.doorThick * 0.5 + 0.011);
    doorOff.add(statusBar);

    // Sculpted Tubular Stainless Door Handle
    const handleY = doorPanelH - 0.058;
    const handleHalfW = L.unitW * 0.36;
    const handleBar = markNamedPart(makeMesh(
        'dw_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(handleHalfW * 2, 0.022, 0.020, 0.008, 2, 2.4)),
        matHardware
    ));
    handleBar.position.set(0, handleY, L.doorThick * 0.5 + 0.042);
    doorOff.add(handleBar);

    const standoffGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.011, 0.036], [0, 0.036]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const st = makeMesh(`dw_handle_standoff_${tag}`, standoffGeo, matHardware);
        st.rotation.x = Math.PI * 0.5;
        st.position.set(sx * (handleHalfW - 0.036), handleY, L.doorThick * 0.5 + 0.002);
        doorOff.add(st);

        const hingeKnuckle = makeMesh(`dw_hinge_knuckle_${tag}`, makeRoundedBox(0.024, 0.036, 0.026, 0.006, 1, 2.5), matHardware);
        hingeKnuckle.position.set(sx * (L.unitW * 0.5 - 0.045), 0.008, -0.008);
        doorOff.add(hingeKnuckle);
    }
    standoffGeo.dispose();

    // Inner Door Liner, Detergent Dispenser & Steam Vent (Visible When Open)
    const innerLiner = makeMesh('dw_door_inner_liner', makeRoundedBox(L.unitW - 0.072, L.doorH - 0.068, 0.010, 0.004, 1, 2.5), matTub);
    innerLiner.position.set(0, L.doorH * 0.5, -L.doorThick * 0.5 + 0.004);
    const detergentPod = markNamedPart(makeMesh('dw_detergent_pod', makeRoundedBox(0.115, 0.088, 0.024, 0.008, 2, 2.5), matTrim));
    detergentPod.position.set(-L.unitW * 0.14, L.doorH * 0.64, -L.doorThick * 0.5 - 0.006);
    const rinseCap = makeMesh('dw_rinse_aid_cap', makeRoundedBox(0.042, 0.042, 0.016, 0.006, 1, 2.5), matMugAccent);
    rinseCap.position.set(L.unitW * 0.08, L.doorH * 0.64, -L.doorThick * 0.5 - 0.008);
    const steamVent = makeMesh('dw_steam_vent', makeRoundedBox(0.072, 0.042, 0.014, 0.005, 1, 2.5), matFascia);
    steamVent.position.set(L.unitW * 0.22, L.doorH * 0.80, -L.doorThick * 0.5 - 0.004);
    doorOff.add(innerLiner, detergentPod, rinseCap, steamVent);

    // 7. Optional Overhanging Kitchen Countertop OR Uninstalled Acoustic Top
    if (hasCountertop) {
        const counterSlab = markNamedPart(makeMesh(
            'dw_countertop_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.010, 2, L.smooth)),
            matCounter
        ));
        counterSlab.position.set(0, L.bodyH + L.counterThick * 0.5 - 0.002, 0.014);
        const backsplash = makeMesh('dw_backsplash_rail', makeRoundedBox(L.counterW, 0.065, 0.022, 0.006, 1, 2.5), matCounter);
        backsplash.position.set(0, L.totalH + 0.028, -L.counterD * 0.5 + 0.025);
        animGroup.add(counterSlab, backsplash);

        // Asymmetric Cozy Focal Accent: Ceramic Dish Soap Dispenser on Countertop
        const rSoap = 0.036;
        const soapGeo = makeLatheProfile([[0, 0], [rSoap, 0], [rSoap, 0.105], [rSoap * 0.45, 0.125], [rSoap * 0.45, 0.145], [0, 0.145]], 12);
        const soapBottle = makeMesh('dw_soap_dispenser', soapGeo, matCeramic);
        soapBottle.position.set(L.counterW * 0.34, L.totalH - 0.004, -L.counterD * 0.28);
        soapBottle.rotation.y = -0.35 + (rand() - 0.5) * 0.12;
        const soapNozzle = makeMesh('dw_soap_nozzle', makeRoundedBox(0.014, 0.014, 0.048, 0.004, 1, 2.5), matHardware);
        soapNozzle.position.set(soapBottle.position.x, L.totalH + 0.142, soapBottle.position.z + 0.016);
        soapNozzle.rotation.y = soapBottle.rotation.y;
        animGroup.add(soapBottle, soapNozzle);
        soapGeo.dispose();
    } else {
        const acousticBlanket = markNamedPart(makeMesh('dw_acoustic_top_pad', makeRoundedBox(L.unitW - 0.04, 0.016, L.unitD - 0.06, 0.006, 1, 2.5), matTrim));
        acousticBlanket.position.set(0, L.bodyH + 0.006, -0.01);
        animGroup.add(acousticBlanket);
        for (const sx of [-1, 1]) {
            const bracket = makeMesh(`dw_mount_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032, 0.014, 0.056, 0.004, 1, 2.5), matHardware);
            bracket.position.set(sx * (L.unitW * 0.34), L.bodyH + 0.008, L.unitD * 0.5 - 0.02);
            animGroup.add(bracket);
        }
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, hasCountertop ? L.totalH : L.bodyH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', lowerRackOff, [0, 0.05, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('pipe_inlet', animGroup, [L.unitW * 0.22, L.toeH + 0.14, -L.unitD * 0.5 - 0.032], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_dishwasher_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
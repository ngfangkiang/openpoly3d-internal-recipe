// Asset: double_door_fridge | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (twin doors + prismatic freezer drawer)
// Features: recessed fridge/freezer cavities, glass shelves, door bins, optional dispenser & 512px LED panel, rear condenser

export const meta = {
    id: 'double_door_fridge',
    name: 'Double Door Fridge',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_appliance', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['fridge', 'refrigerator', 'kitchen', 'appliance', 'interior', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_inox', options: ['brushed_inox', 'retro_mint', 'matte_obsidian', 'cream_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.80, max: 1.08, step: 0.04 },
        hasDispenser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Inox Fridge', values: { colorway: 'brushed_inox', accentColor: '', widthSpan: 0.92, hasDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Retro Mint', values: { colorway: 'retro_mint', accentColor: '', widthSpan: 0.80, hasDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Open', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.08, hasDispenser: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Kitchen Glow', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthSpan: 0.96, hasDispenser: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cream Atelier Minimal', values: { colorway: 'cream_atelier', accentColor: '#FF9E2C', widthSpan: 0.88, hasDispenser: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_counter', 'espresso_coffee_station', 'modern_range_oven', 'stylized_dining_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_inox', 'retro_mint', 'matte_obsidian', 'cream_atelier'], 'brushed_inox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.80, 1.08, 0.92);
    const hasDispenser = options.hasDispenser !== undefined ? Boolean(options.hasDispenser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDispenser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_inox: {
            body: '#B8C4D0', side: '#94A1AE', hardware: '#DCE4EC', trim: '#323842',
            liner: '#F2F6FA', glow: '#D8F5FF', uiAccent: '#00E5FF',
            bodyRough: 0.30, bodyMetal: 0.52, bodyHdrMetal: 0.86
        },
        retro_mint: {
            body: '#88C9B9', side: '#72B5A5', hardware: '#E5ECF2', trim: '#384249',
            liner: '#F7FAF8', glow: '#FFF3D1', uiAccent: '#FF9E2C',
            bodyRough: 0.36, bodyMetal: 0.08, bodyHdrMetal: 0.16
        },
        matte_obsidian: {
            body: '#2C313A', side: '#23272F', hardware: '#C8A35A', trim: '#1B1E24',
            liner: '#EDF2F7', glow: '#C6F2FF', uiAccent: '#00E5FF',
            bodyRough: 0.44, bodyMetal: 0.24, bodyHdrMetal: 0.42
        },
        cream_atelier: {
            body: '#EFE5D4', side: '#DFD3BE', hardware: '#D4A24C', trim: '#4A433C',
            liner: '#FAF8F4', glow: '#FFEBC4', uiAccent: '#FF9E2C',
            bodyRough: 0.38, bodyMetal: 0.06, bodyHdrMetal: 0.14
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_inox;
    const glowHex = resolveHex(accentColor, pal.glow);
    const uiHex = resolveHex(accentColor, pal.uiAccent);

    const cabW = widthSpan * S;
    const cabH = 1.82 * S;
    const cabD = 0.64 * S;
    const plinthH = 0.068 * S;
    const lowerH = 0.52 * S;
    const dividerH = 0.028 * S;
    const upperBotY = plinthH + lowerH + dividerH;
    const upperH = cabH - upperBotY;
    const doorD = 0.076 * S;
    const wallT = 0.044 * S;
    const recessD = cabD - 0.075 * S;
    const doorW = cabW * 0.5 - 0.008 * S;
    const drawerStroke = 0.36 * S;
    const maxDoorOpenRad = (108 * Math.PI) / 180;

    const L = strictLayout({
        S, cabW, cabH, cabD, plinthH, lowerH, dividerH, upperBotY, upperH,
        doorD, wallT, recessD, doorW, drawerStroke, maxDoorOpenRad,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45),
        innerW: cabW - wallT * 2,
        shelfD: recessD - 0.13 * S,
        shelfY1: upperBotY + upperH * 0.28,
        shelfY2: upperBotY + upperH * 0.54,
        shelfY3: upperBotY + upperH * 0.78,
        hingeX: cabW * 0.5 - 0.014 * S,
        hingeZ: cabD * 0.5 + 0.006 * S,
        drawerBoxW: cabW - wallT * 2 - 0.024 * S,
        drawerBoxH: lowerH - wallT * 2 - 0.024 * S,
        drawerBoxD: recessD - 0.05 * S
    });

    const matBody = makeMat('mat_fridge_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
        microKind: 'metal', normalScale: 0.16
    });
    const matSide = makeMat('mat_fridge_side', 'primary_surface', {
        color: pal.side, roughness: pal.bodyRough + 0.06, metalness: pal.bodyMetal * 0.85, hdrMetalness: pal.bodyHdrMetal * 0.85,
        microKind: 'panel_lines', normalScale: 0.14
    });
    const matHardware = makeMat('mat_fridge_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', normalScale: 0.10
    });
    const matTrim = makeMat('mat_fridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', normalScale: 0.25
    });
    const matLiner = makeMat('mat_fridge_liner', 'primary_surface', {
        color: pal.liner, roughness: 0.42, metalness: 0.02
    });
    const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matPropOrange = makeMat('mat_fridge_prop_orange', 'cloth_accent', {
        color: '#E87B35', roughness: 0.66, metalness: 0.02
    });
    const matPropBlue = makeMat('mat_fridge_prop_blue', 'cloth_accent', {
        color: '#3A7BD5', roughness: 0.62, metalness: 0.02
    });
    const matPropGreen = makeMat('mat_fridge_prop_green', 'cloth_accent', {
        color: '#52A85B', roughness: 0.58, metalness: 0.02
    });
    const matGlow = makeMat('mat_fridge_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDisplayDecal = makeCanvasDecal('mat_fridge_display', (ctx, w, h) => {
        ctx.fillStyle = '#141922';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3647';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = uiHex;
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('03°C', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillStyle = '#9AD8F0';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('-18°C', w * 0.5, h * 0.57, w * 0.78);
        ctx.fillStyle = '#263242';
        ctx.fillRect(w * 0.12, h * 0.68, w * 0.76, 4);
        const icons = ['ICE', 'H2O', 'ECO'];
        icons.forEach((lbl, idx) => {
            const cx = w * (0.24 + idx * 0.26);
            ctx.fillStyle = idx === 1 ? uiHex : '#7E90A8';
            ctx.beginPath();
            ctx.arc(cx, h * 0.80, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#11161F';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(lbl, cx, h * 0.815, 38);
        });
    }, {
        width: 256, height: 384, roughness: 0.14, metalness: 0.08,
        transparent: false,
        emissive: uiHex, emissiveIntensity: nightMode ? 1.30 : 0.32,
        dayEmissive: uiHex, dayEmissiveIntensity: 0.32,
        nightEmissive: uiHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_inox;
        const g = rHex(applied.accentColor, p.glow);
        const u = rHex(applied.accentColor, p.uiAccent);
        if (matByName.mat_fridge_body) {
            matByName.mat_fridge_body.color.set(p.body);
            setBasePbr(matByName.mat_fridge_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_fridge_side) {
            matByName.mat_fridge_side.color.set(p.side);
            setBasePbr(matByName.mat_fridge_side, { roughness: p.bodyRough + 0.06, metalness: p.bodyMetal * 0.85, hdrMetalness: p.bodyHdrMetal * 0.85 });
        }
        if (matByName.mat_fridge_hardware) matByName.mat_fridge_hardware.color.set(p.hardware);
        if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
        if (matByName.mat_fridge_led) {
            matByName.mat_fridge_led.color.set(g);
            setDayEmissive(matByName.mat_fridge_led, g, 0.28);
            setNightEmissive(matByName.mat_fridge_led, g, 1.55);
        }
        if (matByName.mat_fridge_display) {
            setDayEmissive(matByName.mat_fridge_display, u, 0.32);
            setNightEmissive(matByName.mat_fridge_display, u, 1.30);
        }
    });

    const bodyGroup = makeGroup('fridge_chassis_group');
    animGroup.add(bodyGroup);

    // Base plinth, front ventilation grille, and 4 leveling feet
    const plinth = markNamedPart(makeMesh('fridge_plinth', makeRoundedBox(L.cabW - 0.03 * S, L.plinthH, L.cabD - 0.04 * S, 0.010 * S, 2, 2.5), matTrim));
    plinth.position.set(0, L.plinthH * 0.5 + 0.012 * S, -0.01 * S);
    bodyGroup.add(plinth);

    const kickGrille = makeMesh('fridge_kickplate_grille', makeRecessedPanel(L.cabW - 0.14 * S, L.plinthH * 0.62, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matTrim);
    kickGrille.position.set(0, L.plinthH * 0.52 + 0.012 * S, L.cabD * 0.5 - 0.024 * S);
    bodyGroup.add(kickGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`fridge_kick_slat_${i}`, makeRoundedBox(L.cabW - 0.18 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5), matHardware);
        slat.position.set(0, L.plinthH * 0.32 + 0.014 * S + i * 0.011 * S, L.cabD * 0.5 - 0.018 * S);
        bodyGroup.add(slat);
    }

    const rFoot = 0.026 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.85, 0.014 * S], [rFoot * 0.65, 0.026 * S], [0, 0.026 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`fridge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.08 * S));
            bodyGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Main insulated cabinet shells with true recessed +Z cavities
    const lowerShell = markNamedPart(makeMesh('fridge_lower_cabinet', makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+z' }), matSide));
    lowerShell.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
    const dividerBeam = makeMesh('fridge_center_divider', makeRoundedBox(L.cabW - 0.004 * S, L.dividerH + 0.008 * S, L.cabD - 0.004 * S, 0.008 * S, 2, 2.5), matSide);
    dividerBeam.position.set(0, L.plinthH + L.lowerH + L.dividerH * 0.5, 0);
    const upperShell = markNamedPart(makeMesh('fridge_upper_cabinet', makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+z' }), matSide));
    upperShell.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
    bodyGroup.add(lowerShell, dividerBeam, upperShell);

    // Hygienic interior liner walls & ceiling LED bar
    const linerBack = makeMesh('fridge_interior_liner_back', makeRoundedBox(L.innerW - 0.006 * S, L.upperH - L.wallT * 2 - 0.006 * S, 0.016 * S, 0.004 * S, 1, 2.5), matLiner);
    linerBack.position.set(0, L.upperBotY + L.upperH * 0.5, -L.cabD * 0.5 + 0.072 * S);
    const airTower = makeMesh('fridge_interior_air_tower', makeRoundedBox(0.11 * S, L.upperH - L.wallT * 2 - 0.06 * S, 0.026 * S, 0.008 * S, 2, 2.4), matHardware);
    airTower.position.set(0, L.upperBotY + L.upperH * 0.5, -L.cabD * 0.5 + 0.088 * S);
    const ledBar = markNamedPart(makeMesh('fridge_interior_led_bar', makeRoundedBox(L.innerW * 0.68, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.5), matGlow, false));
    ledBar.position.set(0, L.cabH - L.wallT - 0.010 * S, 0.06 * S);
    bodyGroup.add(linerBack, airTower, ledBar);

    // 3 interior glass shelves with brushed aluminum front trims
    const shelfYs = [L.shelfY1, L.shelfY2, L.shelfY3];
    const shelfCenterZ = -L.cabD * 0.5 + 0.095 * S + L.shelfD * 0.5;
    shelfYs.forEach((sy, idx) => {
        const shelfGlass = markNamedPart(makeMesh(`fridge_shelf_${idx + 1}`, makeRoundedBox(L.innerW - 0.018 * S, 0.012 * S, L.shelfD, 0.004 * S, 1, 2.5), matGlass, false));
        shelfGlass.position.set(0, sy, shelfCenterZ);
        const shelfTrim = makeMesh(`fridge_shelf_trim_${idx + 1}`, makeRoundedBox(L.innerW - 0.016 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matHardware);
        shelfTrim.position.set(0, sy, shelfCenterZ + L.shelfD * 0.5);
        bodyGroup.add(shelfGlass, shelfTrim);
    });

    // Twin bottom crisper bins inside upper fridge compartment
    const crisperW = (L.innerW - 0.036 * S) * 0.5;
    const crisperH = (L.shelfY1 - L.upperBotY - L.wallT) * 0.72;
    for (const sgn of [-1, 1]) {
        const bin = makeMesh(`fridge_crisper_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(crisperW, crisperH, L.shelfD * 0.92, 0.014 * S, crisperH * 0.78, 0.006 * S, { upAxis: '+y' }), matGlass, false);
        bin.position.set(sgn * (crisperW * 0.5 + 0.008 * S), L.upperBotY + L.wallT + crisperH * 0.5 + 0.004 * S, shelfCenterZ);
        bodyGroup.add(bin);
    }

    // Stylized interior food items (milk cartons, bottles, fruit bowl) for rich open-door silhouette
    const cartonA = makeMesh('fridge_prop_carton_a', makeRoundedBox(0.085 * S, 0.18 * S, 0.085 * S, 0.010 * S, 2, 2.4), matPropBlue);
    cartonA.position.set(-L.innerW * 0.28, L.shelfY2 + 0.096 * S, shelfCenterZ - 0.03 * S);
    cartonA.rotation.y = 0.14;
    const cartonB = makeMesh('fridge_prop_carton_b', makeRoundedBox(0.082 * S, 0.16 * S, 0.082 * S, 0.010 * S, 2, 2.4), matPropOrange);
    cartonB.position.set(-L.innerW * 0.14, L.shelfY2 + 0.086 * S, shelfCenterZ + 0.02 * S);
    cartonB.rotation.y = -0.08;
    const rBottle = 0.034 * S;
    const bottleGeo = makeLatheProfile([
        [0, 0], [rBottle, 0], [rBottle, 0.13 * S], [rBottle * 0.42, 0.17 * S],
        [rBottle * 0.42, 0.21 * S], [rBottle * 0.48, 0.215 * S], [0, 0.215 * S]
    ], 10);
    const bottleA = makeMesh('fridge_prop_bottle_a', bottleGeo, matPropGreen);
    bottleA.position.set(L.innerW * 0.24, L.shelfY3 + 0.006 * S, shelfCenterZ - 0.02 * S);
    const bottleB = makeMesh('fridge_prop_bottle_b', bottleGeo, matPropOrange);
    bottleB.position.set(L.innerW * 0.13, L.shelfY3 + 0.006 * S, shelfCenterZ + 0.03 * S);
    bottleGeo.dispose();

    const bowlGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.10 * S, 0.055 * S], [0.088 * S, 0.055 * S], [0.05 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const fruitBowl = makeMesh('fridge_prop_fruit_bowl', bowlGeo, matLiner);
    fruitBowl.position.set(-L.innerW * 0.18, L.shelfY1 + 0.006 * S, shelfCenterZ);
    const fruitA = makeMesh('fridge_prop_fruit_a', makeSmoothBlob(0.034 * S, { amp: 0.05, seed: 11 }), matPropOrange);
    fruitA.position.set(-L.innerW * 0.20, L.shelfY1 + 0.048 * S, shelfCenterZ - 0.01 * S);
    const fruitB = makeMesh('fridge_prop_fruit_b', makeSmoothBlob(0.032 * S, { amp: 0.05, seed: 23 }), matPropGreen);
    fruitB.position.set(-L.innerW * 0.14, L.shelfY1 + 0.046 * S, shelfCenterZ + 0.015 * S);
    bowlGeo.dispose();
    bodyGroup.add(cartonA, cartonB, bottleA, bottleB, fruitBowl, fruitA, fruitB);

    // Top-down polish: subtle top rim + left/right sculpted hinge caps
    const topRim = makeMesh('fridge_top_cap_trim', makeRoundedBox(L.cabW - 0.04 * S, 0.014 * S, L.cabD - 0.04 * S, 0.006 * S, 1, 2.5), matTrim);
    topRim.position.set(0, L.cabH + 0.005 * S, -0.01 * S);
    bodyGroup.add(topRim);

    const rHinge = 0.012 * S;
    const hingePinGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.032 * S], [0, 0.032 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeCap = makeMesh(`fridge_top_hinge_cap_${tag}`, makeRoundedBox(0.088 * S, 0.028 * S, 0.115 * S, 0.009 * S, 2, 2.4), matTrim);
        hingeCap.position.set(sgn * (L.cabW * 0.5 - 0.052 * S), L.cabH + 0.012 * S, L.cabD * 0.5 - 0.025 * S);
        const topPin = makeMesh(`fridge_hinge_pin_top_${tag}`, hingePinGeo, matHardware);
        topPin.position.set(sgn * L.hingeX, L.cabH - 0.022 * S, L.hingeZ);
        const midBracket = makeMesh(`fridge_hinge_bracket_mid_${tag}`, makeRoundedBox(0.042 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.5), matHardware);
        midBracket.position.set(sgn * (L.cabW * 0.5 - 0.024 * S), L.upperBotY - 0.008 * S, L.cabD * 0.5 + 0.002 * S);
        bodyGroup.add(hingeCap, topPin, midBracket);
    }
    hingePinGeo.dispose();

    // Back-3/4 mechanical polish: recessed rear panel, condenser radiator coils, compressor louver bay & water inlet
    const rearServicePanel = markNamedPart(makeMesh('fridge_rear_service_panel', makeRecessedPanel(L.cabW - 0.10 * S, L.upperH * 0.72, 0.024 * S, 0.026 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matSide));
    rearServicePanel.rotation.y = Math.PI;
    rearServicePanel.position.set(0, L.upperBotY + L.upperH * 0.54, -L.cabD * 0.5 - 0.008 * S);
    bodyGroup.add(rearServicePanel);

    const coilTopY = L.upperBotY + L.upperH * 0.82;
    const coilBotY = L.upperBotY + L.upperH * 0.24;
    const coilZ = -L.cabD * 0.5 - 0.024 * S;
    const coilSpanW = L.cabW * 0.62;
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const cx = -coilSpanW * 0.5 + u * coilSpanW;
        makeStrutBetween(`fridge_condenser_tube_${i}`, [cx, coilBotY, coilZ], [cx, coilTopY, coilZ], 0.007 * S, matTrim, { parent: bodyGroup, embed: 0.004 * S });
    }
    makeStrutBetween('fridge_condenser_header_top', [-coilSpanW * 0.52, coilTopY, coilZ], [coilSpanW * 0.52, coilTopY, coilZ], 0.009 * S, matTrim, { parent: bodyGroup });
    makeStrutBetween('fridge_condenser_header_bot', [-coilSpanW * 0.52, coilBotY, coilZ], [coilSpanW * 0.52, coilBotY, coilZ], 0.009 * S, matTrim, { parent: bodyGroup });

    const compBay = makeMesh('fridge_rear_compressor_bay', makeRecessedPanel(L.cabW - 0.12 * S, L.lowerH * 0.68, 0.026 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    compBay.rotation.y = Math.PI;
    compBay.position.set(0, L.plinthH + L.lowerH * 0.44, -L.cabD * 0.5 - 0.008 * S);
    const waterValve = makeMesh('fridge_rear_water_valve', makeRoundedBox(0.048 * S, 0.048 * S, 0.032 * S, 0.008 * S, 1, 2.5), matHardware);
    waterValve.position.set(L.cabW * 0.30, L.plinthH + L.lowerH * 0.36, -L.cabD * 0.5 - 0.024 * S);
    bodyGroup.add(compBay, waterValve);

    // Articulated Twin Upper Doors (door_l_pivot on +X opens +Y; door_r_pivot on -X opens -Y)
    const doorMidY = L.upperBotY + L.upperH * 0.5;
    const doorOffsets = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, doorMidY, L.hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * openAmount * L.maxDoorOpenRad, 0]
        });
        doorOffsets[tag] = doorOff;

        const leafCenterX = -sgn * (L.doorW * 0.5 - 0.010 * S);
        const doorPanel = markNamedPart(makeMesh(`fridge_door_${tag}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.upperH - 0.006 * S, L.doorD, 0.018 * S, 2, L.smoothness)), matBody));
        doorPanel.position.set(leafCenterX, 0, L.doorD * 0.5);
        const gasket = makeMesh(`fridge_door_${tag}_gasket`, makeRoundedBox(L.doorW - 0.024 * S, L.upperH - 0.030 * S, 0.014 * S, 0.005 * S, 1, 2.5), matTrim);
        gasket.position.set(leafCenterX, 0, 0.002 * S);
        doorOff.add(doorPanel, gasket);

        // Sculpted vertical bar handle near center meeting edge
        const handleX = -sgn * (L.doorW - 0.068 * S);
        const handleH = L.upperH * 0.52;
        const handleY = -L.upperH * 0.08;
        const rHandle = 0.013 * S;
        const handleBar = markNamedPart(makeMesh(`fridge_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(rHandle * 2, handleH, rHandle * 2.1, rHandle * 0.85, 2, 2.4)), matHardware));
        handleBar.position.set(handleX, handleY, L.doorD + 0.042 * S);
        const standoffTop = makeMesh(`fridge_handle_standoff_top_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.5), matHardware);
        standoffTop.position.set(handleX, handleY + handleH * 0.38, L.doorD + 0.020 * S);
        const standoffBot = makeMesh(`fridge_handle_standoff_bot_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.5), matHardware);
        standoffBot.position.set(handleX, handleY - handleH * 0.38, L.doorD + 0.020 * S);
        doorOff.add(handleBar, standoffTop, standoffBot);

        // 2 interior door storage bins (inset to clear cabinet walls & shelves when closed)
        const binW = L.doorW - 0.11 * S;
        const binD = 0.082 * S;
        for (let b = 0; b < 2; b++) {
            const by = -L.upperH * 0.24 + b * (L.upperH * 0.36);
            const doorBin = makeMesh(`fridge_door_${tag}_bin_${b + 1}`, makeRecessedPanel(binW, 0.086 * S, binD, 0.010 * S, 0.068 * S, 0.004 * S, { upAxis: '+y' }), matGlass, false);
            doorBin.position.set(leafCenterX, by, -binD * 0.5 + 0.004 * S);
            doorOff.add(doorBin);
        }

        // Optional Water & Ice Dispenser + 512px LED Temperature Panel on Left (+X) Door
        if (sgn > 0 && hasDispenser) {
            const dispX = leafCenterX + 0.024 * S;
            const dispW = Math.min(L.doorW * 0.56, 0.24 * S);
            const dispH = 0.34 * S;
            const dispY = 0.04 * S;

            const dispAlcove = markNamedPart(makeMesh('fridge_dispenser_alcove', makeRecessedPanel(dispW, dispH, 0.042 * S, 0.020 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
            dispAlcove.position.set(dispX, dispY, L.doorD + 0.010 * S);
            const paddle = makeMesh('fridge_dispenser_paddle', makeRoundedBox(dispW * 0.44, dispH * 0.40, 0.014 * S, 0.005 * S, 1, 2.5), matHardware);
            paddle.position.set(dispX, dispY - 0.015 * S, L.doorD + 0.008 * S);
            const spoutGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.014 * S, 0.034 * S], [0, 0.034 * S]], 8);
            const spout = makeMesh('fridge_dispenser_spout', spoutGeo, matHardware);
            spout.position.set(dispX, dispY + dispH * 0.26, L.doorD + 0.016 * S);
            spoutGeo.dispose();
            const dripTray = makeMesh('fridge_dispenser_tray', makeRoundedBox(dispW - 0.026 * S, 0.016 * S, 0.046 * S, 0.005 * S, 1, 2.5), matHardware);
            dripTray.position.set(dispX, dispY - dispH * 0.45, L.doorD + 0.022 * S);

            // Digital control display frame above dispenser + surface decal
            const dispScreenH = 0.14 * S;
            const dispScreenFrame = markNamedPart(makeMesh('fridge_display_bezel', makeRoundedBox(dispW, dispScreenH, 0.016 * S, 0.006 * S, 1, 2.5), matTrim));
            dispScreenFrame.position.set(dispX, dispY + dispH * 0.5 + dispScreenH * 0.5 + 0.012 * S, L.doorD + 0.006 * S);
            doorOff.add(dispAlcove, paddle, spout, dripTray, dispScreenFrame);
            mountSurfaceDecal('fridge_display_decal', dispScreenFrame, matDisplayDecal, [dispW * 0.84, dispScreenH * 0.84], {
                face: '+z', surfaceOffset: 0.004, parent: doorOff
            });
        }

        // Minimal brushed nameplate badge on the right (-X) door
        if (sgn < 0) {
            const badge = makeMesh('fridge_brand_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matHardware);
            badge.position.set(leafCenterX, L.upperH * 0.34, L.doorD + 0.005 * S);
            doorOff.add(badge);
        }
    }

    // Articulated Bottom Pull-Out Freezer Drawer (prismatic_slide along +Z)
    const drawerMidY = L.plinthH + L.lowerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_freezer_pivot', animGroup, [0, drawerMidY, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_freezer_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });

    const freezerFront = markNamedPart(makeMesh('fridge_freezer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.006 * S, L.lowerH - 0.008 * S, L.doorD, 0.018 * S, 2, L.smoothness)), matBody));
    freezerFront.position.set(0, 0, L.doorD * 0.5 + 0.006 * S);
    const freezerGasket = makeMesh('fridge_freezer_gasket', makeRoundedBox(L.cabW - 0.036 * S, L.lowerH - 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.5), matTrim);
    freezerGasket.position.set(0, 0, 0.006 * S);
    const freezerBasket = markNamedPart(makeMesh('fridge_freezer_basket', makeRecessedPanel(L.drawerBoxW, L.drawerBoxH, L.drawerBoxD, 0.018 * S, L.drawerBoxH * 0.78, 0.008 * S, { upAxis: '+y' }), matLiner));
    freezerBasket.position.set(0, -0.008 * S, -L.drawerBoxD * 0.5);

    // Horizontal freezer bar handle + standoffs
    const fHandleW = L.cabW * 0.68;
    const fHandleY = L.lowerH * 0.28;
    const fHandleBar = markNamedPart(makeMesh('fridge_freezer_handle', bakeConvexEdgeHighlight(makeRoundedBox(fHandleW, 0.026 * S, 0.026 * S, 0.011 * S, 2, 2.4)), matHardware));
    fHandleBar.position.set(0, fHandleY, L.doorD + 0.048 * S);
    for (const sx of [-1, 1]) {
        const fStandoff = makeMesh(`fridge_freezer_standoff_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, 0.046 * S, 0.006 * S, 1, 2.5), matHardware);
        fStandoff.position.set(sx * fHandleW * 0.38, fHandleY, L.doorD + 0.024 * S);
        const rail = makeMesh(`fridge_freezer_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.024 * S, L.drawerBoxD * 0.92, 0.004 * S, 1, 2.5), matHardware);
        rail.position.set(sx * (L.drawerBoxW * 0.5 + 0.008 * S), -0.02 * S, -L.drawerBoxD * 0.5);
        drawerOff.add(fStandoff, rail);
    }
    drawerOff.add(freezerFront, freezerGasket, freezerBasket, fHandleBar);

    // Standard hinge_mechanism sockets
    addSocket('top_stack', animGroup, [0, L.cabH + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfY2 + 0.008 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.innerW * 0.16, L.shelfY1 + 0.008 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-L.innerW * 0.16, L.shelfY3 + 0.008 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', drawerOff, [0, -0.04 * S, -L.drawerBoxD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    // Analytical colliders (4 total: main cabinet + twin doors + pull-out freezer drawer)
    addAutoCollider(bodyGroup, { name: 'col_fridge_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOffsets.l, { name: 'col_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'prop' });
    addAutoCollider(doorOffsets.r, { name: 'col_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_freezer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
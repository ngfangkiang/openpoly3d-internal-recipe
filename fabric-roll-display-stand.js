// Asset: fabric_roll_display_stand | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'fabric_roll_display_stand',
    name: 'Fabric Roll Display Stand',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'surface_placement', 'textile_showcase'],
    sceneTags: ['fabric', 'textile', 'display_stand', 'retail_shop', 'tailor', 'atelier', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atelier_oak', options: ['atelier_oak', 'boutique_cream', 'industrial_iron'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        rollTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Atelier 3-Tier Stand', values: { colorway: 'atelier_oak', widthSpan: 1.20, rollTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Rack', values: { colorway: 'boutique_cream', widthSpan: 0.95, rollTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Tier Showroom', values: { colorway: 'industrial_iron', widthSpan: 1.45, rollTiers: 4, hasHeaderSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Boutique Glow', values: { colorway: 'atelier_oak', widthSpan: 1.30, rollTiers: 4, hasHeaderSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Cream Stand', values: { colorway: 'boutique_cream', widthSpan: 1.15, rollTiers: 3, hasHeaderSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailor_cutting_table', 'mannequin_display_form', 'boutique_checkout_counter', 'thread_spool_wall_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_oak', 'boutique_cream', 'industrial_iron'], 'atelier_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const rollTiers = clampInt(options.rollTiers, 2, 4, 3);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, rollTiers, hasHeaderSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        atelier_oak: {
            frame: '#8F5E36', trim: '#664022', hardware: '#D4A24C', darkMetal: '#3A414A',
            core: '#D8BC94', signBg: '#3D2716', signInk: '#F7E7C6', glow: '#FFB85C',
            rolls: ['#C93B4B', '#2F6FD6', '#D89B3C', '#3B8C5A']
        },
        boutique_cream: {
            frame: '#EDE4D3', trim: '#C9B79C', hardware: '#D9AE5F', darkMetal: '#6B6258',
            core: '#DFC7A2', signBg: '#4A3F35', signInk: '#FFF6E5', glow: '#FFE29A',
            rolls: ['#D66A78', '#5E8DC4', '#E0B25B', '#6BA383']
        },
        industrial_iron: {
            frame: '#3B424D', trim: '#272C34', hardware: '#C49A48', darkMetal: '#1F232A',
            core: '#C7A97E', signBg: '#22262E', signInk: '#E8EEF4', glow: '#FF9E2C',
            rolls: ['#B8423B', '#325E8A', '#C88E36', '#46735B']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_oak;

    const standW = widthSpan * S;
    const baseW = standW - 0.04 * S;
    const baseD = 0.54 * S;
    const legH = 0.095 * S;
    const baseH = 0.28 * S;
    const topThick = 0.036 * S;
    const baseTopY = legH + baseH + topThick;
    const tierSpacingY = 0.255 * S;
    const firstTierY = baseTopY + 0.195 * S;
    const rackTopY = firstTierY + (rollTiers - 1) * tierSpacingY + 0.145 * S;
    const uprightW = 0.056 * S;
    const innerSpan = standW - uprightW * 2 - 0.02 * S;
    const carcassBorder = 0.042 * S;

    const L = strictLayout({
        S, standW, baseW, baseD, legH, baseH, topThick, baseTopY,
        carcassBorder,
        drawerW: baseW - carcassBorder * 2 - 0.018 * S,
        drawerH: baseH - carcassBorder * 2 - 0.018 * S,
        drawerD: baseD - 0.09 * S,
        drawerStroke: 0.28 * S,
        uprightW, uprightD: 0.115 * S, innerSpan,
        uprightBotZ: 0.015 * S,
        uprightTopZ: -0.095 * S,
        rollTiers, tierSpacingY, firstTierY, rackTopY,
        rBolt: 0.082 * S, rCore: 0.034 * S, rAxle: 0.013 * S,
        boltLen: innerSpan - 0.07 * S,
        hasHeaderSign: hasHeaderSign ? 1 : 0,
        signW: standW * 0.84, signH: 0.18 * S, signD: 0.036 * S,
        signY: rackTopY + 0.185 * S
    });

    const isWoodFrame = colorway !== 'industrial_iron';
    const frameSlot = isWoodFrame ? 'wood_natural' : 'metal_hardware';
    const matFrame = makeMat('mat_stand_frame', frameSlot, {
        color: pal.frame,
        roughness: isWoodFrame ? 0.72 : 0.36,
        metalness: isWoodFrame ? 0.03 : 0.52,
        hdrMetalness: isWoodFrame ? 0.05 : 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_stand_iron', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCore = makeMat('mat_roll_core', 'secondary_trim', {
        color: pal.core, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const rollMats = [0, 1, 2, 3].map((i) => makeMat(`mat_fabric_roll_${i}`, 'cloth_accent', {
        color: pal.rolls[i], roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.75
    }));

    const decalHeaderFront = makeCanvasDecal('decal_header_front', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.signInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.fillText('ATELIER TEXTILES', w * 0.5, h * 0.43, w - 72);
        ctx.fillStyle = pal.hardware;
        ctx.font = '600 22px sans-serif';
        ctx.fillText('FINE WOVEN ROLLS  ·  SWATCH BAR', w * 0.5, h * 0.73, w - 72);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.04, transparent: false });

    const decalHeaderBack = makeCanvasDecal('decal_header_back', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hardware;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('TAILOR GUILD', w * 0.5, h * 0.5, w - 64);
    }, { width: 384, height: 144, roughness: 0.52, metalness: 0.04, transparent: false });

    const decalDrawerLabel = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2E241C';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('SWATCHES', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.65, transparent: false });

    const decalRuler = makeCanvasDecal('decal_yardstick', (ctx, w, h) => {
        ctx.fillStyle = '#D9B47C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2818';
        for (let i = 1; i < 24; i++) {
            const y = (h / 24) * i;
            const len = i % 4 === 0 ? w * 0.55 : w * 0.32;
            ctx.lineWidth = i % 4 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(len, y);
            ctx.stroke();
        }
    }, { width: 64, height: 512, roughness: 0.68, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_oak;
        const woodMode = applied.colorway !== 'industrial_iron';
        if (matByName.mat_stand_frame) {
            matByName.mat_stand_frame.color.set(p.frame);
            setBasePbr(matByName.mat_stand_frame, {
                roughness: woodMode ? 0.72 : 0.36,
                metalness: woodMode ? 0.03 : 0.52,
                hdrMetalness: woodMode ? 0.05 : 0.84
            });
        }
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.hardware);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.darkMetal);
        if (matByName.mat_roll_core) matByName.mat_roll_core.color.set(p.core);
        for (let i = 0; i < 4; i++) {
            const m = matByName[`mat_fabric_roll_${i}`];
            if (m) m.color.set(p.rolls[i]);
        }
        if (matByName.mat_gallery_glow) {
            matByName.mat_gallery_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_gallery_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_gallery_glow, p.glow, 1.55);
        }
    });

    // 1. Base Feet & Pedestal Swatch Cabinet
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.028 * S],
        [0.034 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.baseW * 0.5 - 0.075 * S);
            const lz = sz * (L.baseD * 0.5 - 0.075 * S);
            const leg = markNamedPart(makeMesh(`stand_foot_${tag}`, legGeo, matTrim));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const baseCenterY = L.legH + L.baseH * 0.5;
    const baseCarcass = markNamedPart(makeMesh(
        'stand_base_cabinet',
        makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.carcassBorder, L.drawerD * 0.88, 0.008 * S, { face: '+z' }),
        matFrame
    ));
    baseCarcass.position.set(0, baseCenterY, 0);
    animGroup.add(baseCarcass);

    const basePlinthTrim = makeMesh(
        'stand_base_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.026 * S, L.baseD + 0.018 * S, 0.008 * S, 2, 2.5)),
        matTrim
    );
    basePlinthTrim.position.set(0, L.legH + 0.013 * S, 0);
    animGroup.add(basePlinthTrim);

    const counterLedge = markNamedPart(makeMesh(
        'stand_counter_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.topThick, L.baseD + 0.036 * S, 0.012 * S, 2, 2.5)),
        matFrame
    ));
    counterLedge.position.set(0, L.baseTopY - L.topThick * 0.5, 0.006 * S);
    animGroup.add(counterLedge);

    // Rear -Z Cabinet Wainscoting & Ventilation Louvers
    const rearPanel = makeMesh(
        'stand_rear_wainscot',
        makeRecessedPanel(L.baseW - 0.09 * S, L.baseH - 0.065 * S, 0.022 * S, 0.026 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
        matTrim
    );
    rearPanel.position.set(0, baseCenterY, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    for (const sgn of [-1, 1]) {
        const louver = makeMesh(
            `stand_rear_louver_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.14 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matDarkMetal
        );
        louver.position.set(sgn * (L.baseW * 0.22), baseCenterY, -L.baseD * 0.5 - 0.014 * S);
        animGroup.add(louver);
    }

    // 2. Sliding Swatch & Notions Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_swatch_pivot',
        animGroup,
        [0, baseCenterY, L.baseD * 0.5 - 0.012 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_swatch_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_swatch_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matFrame
    );
    drawerFront.position.set(0, 0, 0.012 * S);

    const drawerPull = makeMesh(
        'drawer_swatch_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, -0.022 * S, 0.032 * S);

    const labelFrame = makeMesh(
        'drawer_label_holder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    labelFrame.position.set(0, 0.032 * S, 0.025 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, labelFrame);

    mountSurfaceDecal('decal_drawer_tag', labelFrame, decalDrawerLabel, [0.105 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: drawerOff
    });

    // Interior Drawer Swatch Cards & Spool Props
    const interiorFloorY = -L.drawerH * 0.5 + 0.030 * S;
    for (let i = 0; i < 3; i++) {
        const sw = makeMesh(
            `drawer_swatch_card_${i}`,
            makeRoundedBox(0.12 * S, 0.018 * S, 0.16 * S, 0.004 * S, 1, 2.4),
            rollMats[i % rollMats.length]
        );
        sw.position.set((-0.18 + i * 0.16) * S, interiorFloorY + 0.009 * S, -L.drawerD * 0.42);
        sw.rotation.y = (rand() - 0.5) * 0.14;
        drawerOff.add(sw);
    }
    const spoolGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S],
        [0.018 * S, 0.012 * S], [0.018 * S, 0.056 * S],
        [0.026 * S, 0.058 * S], [0.026 * S, 0.068 * S], [0, 0.068 * S]
    ], 10);
    const spoolMesh = makeMesh('drawer_thread_spool', spoolGeo, matCore);
    spoolMesh.position.set(0.24 * S, interiorFloorY, -L.drawerD * 0.36);
    drawerOff.add(spoolMesh);
    spoolGeo.dispose();

    // 3. Sculpted Tapered Side Uprights & Rear X-Bracing
    const upBotY = L.baseTopY - 0.018 * S;
    const upPts = [
        [L.uprightBotZ - L.uprightD * 0.60, upBotY],
        [L.uprightBotZ + L.uprightD * 0.55, upBotY],
        [L.uprightTopZ + L.uprightD * 0.42, L.rackTopY],
        [L.uprightTopZ - L.uprightD * 0.48, L.rackTopY]
    ];
    const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upPts, L.uprightW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));

    const uprightX = L.standW * 0.5 - L.uprightW * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upMesh = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matFrame));
        upMesh.position.set(sgn * uprightX, 0, 0);
        animGroup.add(upMesh);

        const footBracket = makeMesh(
            `stand_upright_shoe_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.024 * S, 0.042 * S, L.uprightD + 0.036 * S, 0.008 * S, 1, 2.5)),
            matBrass
        );
        footBracket.position.set(sgn * uprightX, L.baseTopY + 0.016 * S, L.uprightBotZ);
        animGroup.add(footBracket);
    }
    uprightGeo.dispose();

    // Rear Structural Rails & Offset Diagonal X-Bracing (Zero Z-Fighting)
    const evalUprightZ = (yVal) => {
        const u = clamp((yVal - upBotY) / (L.rackTopY - upBotY), 0, 1, 0);
        return L.uprightBotZ + u * (L.uprightTopZ - L.uprightBotZ);
    };
    const braceLowY = L.baseTopY + 0.10 * S;
    const braceHighY = L.rackTopY - 0.07 * S;
    const braceLowZ = evalUprightZ(braceLowY) - L.uprightD * 0.30;
    const braceHighZ = evalUprightZ(braceHighY) - L.uprightD * 0.30;

    makeStrutBetween('stand_rear_rail_bot', [-uprightX, braceLowY, braceLowZ], [uprightX, braceLowY, braceLowZ], 0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stand_rear_rail_top', [-uprightX, braceHighY, braceHighZ], [uprightX, braceHighY, braceHighZ], 0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stand_rear_xbrace_a', [-uprightX, braceLowY, braceLowZ - 0.008 * S], [uprightX, braceHighY, braceHighZ - 0.008 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_rear_xbrace_b', [uprightX, braceLowY, braceLowZ + 0.008 * S], [-uprightX, braceHighY, braceHighZ + 0.008 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    // 4. Tiered Fabric Rolls, Brass Cradles, Cores & Draped Swatch Waterfalls
    const halfBolt = L.boltLen * 0.5;
    const boltGeo = makeLatheProfile([
        [0, -halfBolt],
        [L.rBolt * 0.86, -halfBolt],
        [L.rBolt, -halfBolt + 0.018 * S],
        [L.rBolt * 0.99, -halfBolt * 0.35],
        [L.rBolt * 1.01, 0],
        [L.rBolt * 0.99, halfBolt * 0.35],
        [L.rBolt, halfBolt - 0.018 * S],
        [L.rBolt * 0.86, halfBolt],
        [0, halfBolt]
    ], 18);

    const coreHalf = halfBolt + 0.018 * S;
    const coreGeo = makeLatheProfile([
        [0, -coreHalf], [L.rCore, -coreHalf], [L.rCore, coreHalf], [0, coreHalf]
    ], 12);

    const axleHalf = uprightX + L.uprightW * 0.45;
    const axleGeo = makeLatheProfile([
        [0, -axleHalf], [L.rAxle * 1.35, -axleHalf], [L.rAxle * 1.35, -axleHalf + 0.022 * S],
        [L.rAxle, -axleHalf + 0.024 * S], [L.rAxle, axleHalf - 0.024 * S],
        [L.rAxle * 1.35, axleHalf - 0.022 * S], [L.rAxle * 1.35, axleHalf], [0, axleHalf]
    ], 10);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.092 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (let t = 0; t < rollTiers; t++) {
        const tierY = L.firstTierY + t * L.tierSpacingY;
        const upZ = evalUprightZ(tierY);
        const tierZ = upZ + 0.072 * S;
        const matFabric = rollMats[t % rollMats.length];
        const isHeroTop = t === rollTiers - 1;

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const cradle = makeMesh(`roll_cradle_${t}_${sideTag}`, cradleGeo, matBrass);
            cradle.position.set(sgn * (uprightX - L.uprightW * 0.25), tierY - 0.012 * S, upZ + 0.048 * S);
            const rivet = makeMesh(`roll_rivet_${t}_${sideTag}`, rivetGeo, matDarkMetal);
            rivet.position.set(sgn * (uprightX + L.uprightW * 0.52), tierY - 0.012 * S, upZ + 0.012 * S);
            animGroup.add(cradle, rivet);
        }

        const rollHost = isHeroTop
            ? markNamedPart(mountPivotAtLocal('roll_top_pivot', animGroup, [0, tierY, tierZ], {
                role: 'roller_spin', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }))
            : animGroup;
        const localY = isHeroTop ? 0 : tierY;
        const localZ = isHeroTop ? 0 : tierZ;

        const bolt = markNamedPart(makeMesh(`fabric_bolt_tier_${t}`, boltGeo, matFabric));
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.position.set(0, localY, localZ);

        const core = makeMesh(`fabric_core_tier_${t}`, coreGeo, matCore);
        core.rotation.z = -Math.PI * 0.5;
        core.position.set(0, localY, localZ);

        const axle = makeMesh(`fabric_axle_tier_${t}`, axleGeo, matDarkMetal);
        axle.rotation.z = -Math.PI * 0.5;
        axle.position.set(0, localY, localZ);

        rollHost.add(bolt, core, axle);

        // Draped Fabric Waterfall Tail Hanging Over Front of Roll
        const drapeW = L.boltLen * 0.88;
        const drapeH = 0.135 * S;
        const drapeGeo = makeSubdividedSheet(drapeW, drapeH, 0.008 * S, {
            segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.98,
            curveZ: 0.014 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
        });
        const drape = makeMesh(`fabric_drape_tier_${t}`, drapeGeo, matFabric);
        drape.position.set(0, tierY + 0.008 * S, tierZ + L.rBolt - 0.004 * S);
        animGroup.add(drape);
    }
    boltGeo.dispose();
    coreGeo.dispose();
    axleGeo.dispose();
    cradleGeo.dispose();
    rivetGeo.dispose();

    // 5. Overhead Boutique Header Sign & Gallery Light Bar
    if (hasHeaderSign) {
        const riserX = uprightX - 0.01 * S;
        const topUpZ = L.uprightTopZ;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `header_riser_${tag}`,
                [sgn * riserX, L.rackTopY - 0.025 * S, topUpZ],
                [sgn * riserX, L.signY, topUpZ + 0.012 * S],
                0.015 * S, matBrass, { parent: animGroup, embed: 0.018 * S }
            );
            const cap = makeMesh(
                `header_finial_${tag}`,
                new THREE.SphereGeometry(0.022 * S, 10, 8),
                matBrass
            );
            cap.position.set(sgn * riserX, L.signY + L.signH * 0.5 + 0.014 * S, topUpZ + 0.012 * S);
            animGroup.add(cap);
        }

        const signBoard = markNamedPart(makeMesh(
            'header_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, 2.5)),
            matFrame
        ));
        signBoard.position.set(0, L.signY, topUpZ + 0.012 * S);
        animGroup.add(signBoard);

        mountSurfaceDecal('decal_sign_front', signBoard, decalHeaderFront, [L.signW * 0.90, L.signH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('decal_sign_back', signBoard, decalHeaderBack, [L.signW * 0.68, L.signH * 0.72], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Localized Brass Gallery Light Bar & Warm LED Diffuser
        const lightY = L.signY - L.signH * 0.5 - 0.022 * S;
        const lightZ = topUpZ + 0.115 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `gallery_light_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.signW * 0.28, lightY + 0.022 * S, topUpZ + 0.018 * S],
                [sgn * L.signW * 0.28, lightY, lightZ],
                0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
            );
        }
        const lightHood = markNamedPart(makeMesh(
            'gallery_light_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.68, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.5)),
            matBrass
        ));
        lightHood.position.set(0, lightY, lightZ);
        lightHood.rotation.x = 0.22;

        const lightLed = makeMesh(
            'gallery_light_led',
            makeRoundedBox(L.signW * 0.62, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5),
            matGlow, false
        );
        lightLed.position.set(0, lightY - 0.011 * S, lightZ - 0.002 * S);
        lightLed.rotation.x = 0.22;
        animGroup.add(lightHood, lightLed);
    }

    // 6. Hero Asymmetry: Side Yardstick on +X Upright & Counter Swatch Book on -X Ledge
    const stickY = L.baseTopY + 0.42 * S;
    const stickZ = evalUprightZ(stickY);
    const pegTop = makeMesh('side_yardstick_peg', makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    pegTop.position.set(uprightX + L.uprightW * 0.5 + 0.010 * S, stickY + 0.22 * S, stickZ);
    const yardstick = markNamedPart(makeMesh(
        'side_tailor_yardstick',
        makeRoundedBox(0.010 * S, 0.54 * S, 0.042 * S, 0.003 * S, 1, 2.5),
        matCore
    ));
    yardstick.position.set(uprightX + L.uprightW * 0.5 + 0.016 * S, stickY, stickZ);
    yardstick.rotation.x = 0.06;
    animGroup.add(pegTop, yardstick);
    mountSurfaceDecal('decal_yardstick_marks', yardstick, decalRuler, [0.034 * S, 0.48 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const bookBase = makeMesh(
        'counter_swatch_book',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.12 * S, 0.006 * S, 1, 2.5)),
        rollMats[1]
    );
    bookBase.position.set(-L.standW * 0.28, L.baseTopY + 0.013 * S, L.baseD * 0.24);
    bookBase.rotation.y = 0.18;
    const bookBand = makeMesh(
        'counter_swatch_clasp',
        makeRoundedBox(0.026 * S, 0.030 * S, 0.124 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    bookBand.position.copy(bookBase.position);
    bookBand.rotation.copy(bookBase.rotation);
    animGroup.add(bookBase, bookBand);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.baseTopY, L.baseD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.standW * 0.26, L.baseTopY, L.baseD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, interiorFloorY + 0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([baseCarcass, counterLedge], { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_stand_full', type: 'box', parentNode: animGroup, layer: 'prop' });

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
// Asset: wooden_wine_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan wooden cellar wine rack with scalloped bottle tiers, stemware gallery,
// pull-out sommelier tasting drawer (prismatic_slide), and twin cellar doors.

export const meta = {
    id: 'wooden_wine_rack',
    name: 'Wooden Wine Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wine_storage', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wine_rack', 'furniture', 'interior', 'cellar', 'wood', 'dining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'dark_walnut', 'bordeaux_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        rackTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Cellar Rack', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 0.86, rackTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bistro Console', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 0.68, rackTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Vintage Showcase', values: { colorway: 'bordeaux_mahogany', accentColor: '', widthSpan: 1.04, rackTiers: 4, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Tasting Night', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', widthSpan: 0.92, rackTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Sommelier Tower', values: { colorway: 'bordeaux_mahogany', accentColor: '#D4A24C', widthSpan: 0.74, rackTiers: 4, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['oak_bar_counter', 'vintage_wine_barrel', 'artisan_cheese_board', 'hanging_stemware_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'dark_walnut', 'bordeaux_mahogany'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.68, 1.04, 0.86);
    const rackTiers = clampInt(options.rackTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, rackTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: { wood: '#9C6B3F', darkWood: '#6B4523', slate: '#3E444E', brass: '#D4A24C', iron: '#363C44', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5C3D24', darkWood: '#3D2615', slate: '#2E333B', brass: '#CFA052', iron: '#2A2F36', glow: '#FFB347' },
        bordeaux_mahogany: { wood: '#70352C', darkWood: '#4B211B', slate: '#363942', brass: '#DFB05A', iron: '#2F323A', glow: '#FF8C42' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bottleCols = clampInt(Math.floor((widthSpan - 0.14) / 0.145), 3, 6, 4);
    const rackW = widthSpan * S;
    const rackD = 0.44 * S;
    const sideThick = 0.042 * S;
    const innerW = rackW - sideThick * 2;
    const footH = 0.085 * S;
    const plinthH = 0.048 * S;
    const cabH = 0.44 * S;
    const dividerH = 0.030 * S;
    const drawerH = 0.135 * S;
    const tierH = 0.155 * S;
    const wineBayH = rackTiers * tierH + 0.03 * S;
    const stemBayH = 0.23 * S;
    const crownH = 0.056 * S;
    const baseY = footH + plinthH;
    const cabTopY = baseY + cabH;
    const drawerBotY = cabTopY + dividerH;
    const drawerTopY = drawerBotY + drawerH;
    const wineBotY = drawerTopY + dividerH;
    const wineTopY = wineBotY + wineBayH;
    const stemBotY = wineTopY + dividerH;
    const stemTopY = stemBotY + stemBayH;
    const totalH = stemTopY + crownH;

    const L = strictLayout({
        S, rackW, rackD, sideThick, innerW,
        footH, plinthH, cabH, dividerH, drawerH,
        tierH, wineBayH, stemBayH, crownH,
        baseY, cabTopY, drawerBotY, drawerTopY,
        wineBotY, wineTopY, stemBotY, stemTopY, totalH,
        bottleCols, rackTiers,
        drawerStroke: 0.26 * S,
        rBottle: 0.038 * S,
        rFoot: 0.028 * S,
        rHinge: 0.008 * S,
        rGlass: 0.034 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matSlate = makeMat('mat_serving_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matBottleGreen = makeMat('mat_bottle_emerald', 'primary_surface', {
        color: '#1E4D32', roughness: 0.12, metalness: 0.14, clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matBottleBurgundy = makeMat('mat_bottle_burgundy', 'primary_surface', {
        color: '#4B1926', roughness: 0.12, metalness: 0.14, clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matCork = makeMat('mat_wine_cork', 'wood_natural', {
        color: '#C89E6B', roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cork'
    });
    const matLabel = makeMat('mat_bottle_label', 'cloth_accent', {
        color: '#F4EBD9', roughness: 0.82, metalness: 0.02
    });
    const matCrystal = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#DFF2FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_cellar_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cellar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#F2D086';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE CELLAR', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#C99B4E';
        ctx.font = `600 ${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.fillText('EST. 1894 · GRAND CRU', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
        if (matByName.mat_serving_slate) matByName.mat_serving_slate.color.set(p.slate);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_cellar_led) {
            matByName.mat_cellar_led.color.set(g);
            setDayEmissive(matByName.mat_cellar_led, g, 0.15);
            setNightEmissive(matByName.mat_cellar_led, g, 1.60);
        }
    });

    // ---- 1. Turned Feet & Lower Plinth ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.72, 0], [L.rFoot * 0.96, L.footH * 0.32],
        [L.rFoot * 1.12, L.footH * 0.58], [L.rFoot * 0.82, L.footH * 0.84],
        [L.rFoot * 0.98, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const footCapGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.76, 0], [L.rFoot * 0.92, L.footH * 0.24], [0, L.footH * 0.24]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.075 * S);
            const fz = sz * (L.rackD * 0.5 - 0.065 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(fx, 0, fz);
            const cap = makeMesh(`rack_foot_ferrule_${tag}`, footCapGeo, matBrass);
            cap.position.set(fx, 0, fz);
            animGroup.add(foot, cap);
        }
    }
    footGeo.dispose();
    footCapGeo.dispose();

    const plinth = markNamedPart(makeMesh('rack_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, L.plinthH, L.rackD + 0.016 * S, 0.010 * S, 2, L.smooth)), matDarkWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // ---- 2. Side Carcass Panels & Recessed Rear Paneling (-Z Back Detail) ----
    const carcassH = L.stemTopY - L.baseY;
    const carcassMidY = L.baseY + carcassH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `rack_side_panel_${tag}`,
            makeRecessedPanel(L.sideThick, carcassH, L.rackD - 0.008 * S, 0.048 * S, 0.014 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sx * (L.rackW * 0.5 - L.sideThick * 0.5), carcassMidY, 0);
        animGroup.add(sidePanel);
    }

    const backPanelThick = 0.028 * S;
    const backPanel = markNamedPart(makeMesh(
        'rack_rear_panel',
        makeRecessedPanel(L.innerW + 0.008 * S, carcassH - 0.012 * S, backPanelThick, 0.045 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    backPanel.position.set(0, carcassMidY, -L.rackD * 0.5 + backPanelThick * 0.5 + 0.004 * S);
    animGroup.add(backPanel);

    // Rear cellar louver slats + brass anti-tip wall brackets for Back 3/4 craft
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`rack_rear_louver_${i + 1}`, makeRoundedBox(L.innerW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matWood);
        slat.position.set(0, L.baseY + 0.12 * S + i * 0.055 * S, -L.rackD * 0.5 - 0.002 * S);
        slat.rotation.x = 0.38;
        animGroup.add(slat);
    }
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`rack_rear_wall_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        bracket.position.set(sx * (L.innerW * 0.42), L.stemTopY - 0.05 * S, -L.rackD * 0.5 - 0.004 * S);
        animGroup.add(bracket);
    }

    // Horizontal structural dividers
    const shelfD = L.rackD - backPanelThick - 0.018 * S;
    const shelfZ = backPanelThick * 0.5 + 0.002 * S;
    for (const [name, yVal] of [
        ['rack_divider_cab', L.cabTopY + L.dividerH * 0.5],
        ['rack_divider_drawer', L.drawerTopY + L.dividerH * 0.5],
        ['rack_divider_stem', L.wineTopY + L.dividerH * 0.5]
    ]) {
        const div = makeMesh(name, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.dividerH, shelfD, 0.006 * S, 2, L.smooth)), matWood);
        div.position.set(0, yVal, shelfZ);
        animGroup.add(div);
    }

    // ---- 3. Lower Double-Door Cellar Cabinet (True Recessed Cavity + Outward Doors) ----
    const cabBodyD = L.rackD - backPanelThick - 0.028 * S;
    const cabCavity = markNamedPart(makeMesh(
        'rack_cellar_cavity',
        makeRecessedPanel(L.innerW - 0.008 * S, L.cabH - 0.006 * S, cabBodyD, 0.022 * S, cabBodyD * 0.84, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    cabCavity.position.set(0, L.baseY + L.cabH * 0.5, backPanelThick * 0.5 - 0.004 * S);
    animGroup.add(cabCavity);

    // Reserve magnum bottles & brass decanter inside the lower cellar cavity
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.94, 0], [L.rBottle, 0.02 * S],
        [L.rBottle, 0.165 * S], [L.rBottle * 0.72, 0.215 * S],
        [L.rBottle * 0.34, 0.245 * S], [L.rBottle * 0.33, 0.295 * S],
        [L.rBottle * 0.39, 0.302 * S], [L.rBottle * 0.31, 0.308 * S], [0, 0.308 * S]
    ], 10);
    const corkGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.26, 0], [L.rBottle * 0.27, 0.018 * S], [0, 0.018 * S]
    ], 8);
    const labelGeo = makeLatheProfile([
        [L.rBottle + 0.0018 * S, 0.055 * S], [L.rBottle + 0.0018 * S, 0.135 * S]
    ], 10);

    for (let i = 0; i < 3; i++) {
        const bx = -L.innerW * 0.26 + i * (L.innerW * 0.26);
        const bz = -0.02 * S + (i % 2 === 0 ? -0.025 * S : 0.015 * S);
        const resBtl = makeMesh(`cellar_reserve_bottle_${i + 1}`, bottleGeo, i === 1 ? matBottleBurgundy : matBottleGreen);
        resBtl.position.set(bx, L.baseY + 0.020 * S, bz);
        const resCork = makeMesh(`cellar_reserve_cork_${i + 1}`, corkGeo, matCork);
        resCork.position.set(bx, L.baseY + 0.020 * S + 0.302 * S, bz);
        const resLbl = makeMesh(`cellar_reserve_label_${i + 1}`, labelGeo, matLabel);
        resLbl.position.set(bx, L.baseY + 0.020 * S, bz);
        animGroup.add(resBtl, resCork, resLbl);
    }

    // Twin Outward-Swinging Front Cellar Doors (+Z face)
    const doorGap = 0.008 * S;
    const doorW = L.innerW * 0.5 - doorGap;
    const doorH = L.cabH - 0.014 * S;
    const doorThick = 0.024 * S;
    const doorZ = L.rackD * 0.5 - doorThick * 0.5 - 0.004 * S;
    const hingeGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.042 * S], [0, 0.042 * S]], 8);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (L.innerW * 0.5 - 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.baseY + L.cabH * 0.5, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const previewYaw = (isLeft ? 1 : -1) * openAmount * 1.48;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, previewYaw, 0] });
        const doorPanel = makeMesh(
            `cellar_door_panel_${tag}`,
            makeRecessedPanel(doorW, doorH, doorThick, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        );
        doorPanel.position.set(-sgn * (doorW * 0.5), 0, 0);
        const doorKnob = makeMesh(`cellar_door_knob_${tag}`, makeRoundedBox(0.018 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        doorKnob.position.set(-sgn * (doorW - 0.036 * S), 0.02 * S, doorThick * 0.5 + 0.010 * S);
        const hingeTop = makeMesh(`cellar_door_hinge_top_${tag}`, hingeGeo, matBrass);
        hingeTop.position.set(-sgn * 0.002 * S, doorH * 0.30, doorThick * 0.42);
        const hingeBot = makeMesh(`cellar_door_hinge_bot_${tag}`, hingeGeo, matBrass);
        hingeBot.position.set(-sgn * 0.002 * S, -doorH * 0.34, doorThick * 0.42);
        doorOff.add(doorPanel, doorKnob, hingeTop, hingeBot);
    }
    hingeGeo.dispose();

    // ---- 4. Pull-Out Sommelier Tasting Drawer (prismatic_slide) ----
    const drawerMidY = L.drawerBotY + L.drawerH * 0.5;
    const drawerW = L.innerW - 0.012 * S;
    const drawerBoxD = L.rackD - backPanelThick - 0.05 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tasting_pivot', animGroup, [0, drawerMidY, L.rackD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tasting_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'rack_tasting_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH - 0.014 * S, drawerBoxD, 0.018 * S, (L.drawerH - 0.014 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    drawerBox.position.set(0, 0, -drawerBoxD * 0.5);
    const drawerFront = makeMesh('rack_tasting_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.008 * S, L.drawerH - 0.006 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('rack_tasting_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    // Sommelier tools resting inside drawer cavity
    const corkscrew = makeMesh('drawer_corkscrew_handle', makeRoundedBox(0.095 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    corkscrew.position.set(-drawerW * 0.22, -L.drawerH * 0.28, -drawerBoxD * 0.42);
    corkscrew.rotation.y = 0.24;
    const stopper = makeMesh('drawer_wine_stopper', makeRoundedBox(0.026 * S, 0.026 * S, 0.058 * S, 0.008 * S, 1, 2.4), matCork);
    stopper.position.set(drawerW * 0.18, -L.drawerH * 0.26, -drawerBoxD * 0.48);
    stopper.rotation.y = -0.35;
    drawerOff.add(drawerBox, drawerFront, drawerPull, corkscrew, stopper);

    // ---- 5. Wine Bottle Cradle Bay (rackTiers x bottleCols) ----
    const colSpacing = (L.innerW - 0.06 * S) / L.bottleCols;
    const startX = -((L.bottleCols - 1) * colSpacing) * 0.5;
    const frontRailZ = L.rackD * 0.5 - 0.085 * S;
    const rearRailZ = -L.rackD * 0.5 + backPanelThick + 0.095 * S;
    const railH = 0.026 * S;

    for (let t = 0; t < L.rackTiers; t++) {
        const tierBaseY = L.wineBotY + 0.020 * S + t * L.tierH;
        const frontRail = makeMesh(`wine_tier_${t + 1}_front_rail`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.004 * S, railH, 0.026 * S, 0.006 * S, 1, L.smooth)), matWood);
        frontRail.position.set(0, tierBaseY, frontRailZ);
        const rearRail = makeMesh(`wine_tier_${t + 1}_rear_rail`, makeRoundedBox(L.innerW + 0.004 * S, railH, 0.026 * S, 0.006 * S, 1, L.smooth), matDarkWood);
        rearRail.position.set(0, tierBaseY + 0.008 * S, rearRailZ);
        animGroup.add(frontRail, rearRail);

        // Cradle separator ribs + seated wine bottles
        for (let c = 0; c <= L.bottleCols; c++) {
            const sepX = startX - colSpacing * 0.5 + c * colSpacing;
            const sep = makeMesh(`wine_tier_${t + 1}_sep_${c + 1}`, makeRoundedBox(0.016 * S, 0.030 * S, frontRailZ - rearRailZ + 0.026 * S, 0.004 * S, 1, 2.4), matDarkWood);
            sep.position.set(sepX, tierBaseY + 0.014 * S, (frontRailZ + rearRailZ) * 0.5);
            animGroup.add(sep);
        }

        for (let c = 0; c < L.bottleCols; c++) {
            // Curated lived-in asymmetry: leave 1 slot empty on top tier
            if (t === L.rackTiers - 1 && c === L.bottleCols - 1 && L.bottleCols >= 4) continue;
            const bx = startX + c * colSpacing;
            const by = tierBaseY + railH * 0.5 + L.rBottle - 0.004 * S;
            const bGroup = makeGroup(`wine_bottle_t${t + 1}_c${c + 1}`);
            bGroup.position.set(bx, by, rearRailZ - 0.032 * S);
            bGroup.rotation.set(Math.PI * 0.5 + 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06);

            const isBurgundy = (t + c) % 2 === 1;
            const bMesh = makeMesh(`wine_bottle_body_t${t + 1}_c${c + 1}`, bottleGeo, isBurgundy ? matBottleBurgundy : matBottleGreen);
            const cMesh = makeMesh(`wine_bottle_cork_t${t + 1}_c${c + 1}`, corkGeo, matCork);
            cMesh.position.y = 0.302 * S;
            const lMesh = makeMesh(`wine_bottle_lbl_t${t + 1}_c${c + 1}`, labelGeo, matLabel);
            bGroup.add(bMesh, cMesh, lMesh);
            animGroup.add(bGroup);
        }
    }

    // ---- 6. Upper Stemware Gallery, Hanging Goblets & Warm Cellar LED ----
    const glassCount = Math.min(L.bottleCols, 4);
    const glassSpacing = (L.innerW - 0.08 * S) / Math.max(glassCount, 1);
    const glassStartX = -((glassCount - 1) * glassSpacing) * 0.5;
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass * 0.88, 0], [L.rGlass * 0.88, 0.008 * S],
        [L.rGlass * 0.14, 0.014 * S], [L.rGlass * 0.12, 0.085 * S],
        [L.rGlass * 0.96, 0.122 * S], [L.rGlass * 1.02, 0.165 * S],
        [L.rGlass * 0.86, 0.195 * S], [L.rGlass * 0.78, 0.195 * S],
        [L.rGlass * 0.92, 0.162 * S], [L.rGlass * 0.86, 0.125 * S],
        [0, 0.095 * S]
    ], 10);

    for (let g = 0; g < glassCount; g++) {
        const gx = glassStartX + g * glassSpacing;
        for (const ox of [-0.016 * S, 0.016 * S]) {
            makeStrutBetween(
                `stemware_rail_${g + 1}_${ox > 0 ? 'l' : 'r'}`,
                [gx + ox, L.stemTopY - 0.014 * S, -L.rackD * 0.5 + backPanelThick + 0.04 * S],
                [gx + ox, L.stemTopY - 0.014 * S, L.rackD * 0.5 - 0.045 * S],
                0.005 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
            );
        }
        const goblet = makeMesh(`hanging_wine_glass_${g + 1}`, glassGeo, matCrystal, false);
        goblet.position.set(gx, L.stemTopY - 0.018 * S, 0.02 * S);
        goblet.rotation.x = Math.PI;
        animGroup.add(goblet);
    }

    // Localized recessed warm cellar LED accent strip under crown
    const ledHousing = makeMesh('rack_led_housing', makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matIron);
    ledHousing.position.set(0, L.stemTopY - 0.008 * S, L.rackD * 0.5 - 0.048 * S);
    const ledStrip = markNamedPart(makeMesh('rack_cellar_led_strip', makeRoundedBox(L.innerW * 0.68, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5), matLed, false));
    ledStrip.position.set(0, L.stemTopY - 0.015 * S, L.rackD * 0.5 - 0.048 * S);
    animGroup.add(ledHousing, ledStrip);

    // ---- 7. Beveled Serving Crown, Slate Slab, Plaque & Curated Top Vignette ----
    const crown = markNamedPart(makeMesh(
        'rack_serving_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.042 * S, L.crownH, L.rackD + 0.042 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    crown.position.set(0, L.stemTopY + L.crownH * 0.5, 0);
    const slateTop = markNamedPart(makeMesh(
        'rack_serving_slate_inlay',
        makeRoundedBox(L.rackW - 0.08 * S, 0.010 * S, L.rackD - 0.08 * S, 0.004 * S, 1, 2.6),
        matSlate
    ));
    slateTop.position.set(0, L.totalH + 0.003 * S, 0);
    animGroup.add(crown, slateTop);

    // Front brass plaque mounted cleanly on crown front edge via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = makeMesh('rack_brass_plaque_frame', makeRoundedBox(0.20 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, crown, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_cellar_plaque_art', plaqueFrame, matPlaqueDecal, [0.184 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: false
    });

    // Asymmetric artisan tasting vignette on top slate (standing bottle + glass + coaster)
    const topBottle = makeMesh('top_tasting_bottle', bottleGeo, matBottleBurgundy);
    topBottle.position.set(-L.rackW * 0.28, L.totalH + 0.008 * S, -0.05 * S);
    const topCork = makeMesh('top_tasting_cork', corkGeo, matCork);
    topCork.position.set(-L.rackW * 0.28, L.totalH + 0.008 * S + 0.302 * S, -0.05 * S);
    const topLabel = makeMesh('top_tasting_label', labelGeo, matLabel);
    topLabel.position.set(-L.rackW * 0.28, L.totalH + 0.008 * S, -0.05 * S);
    const topCoaster = makeMesh('top_tasting_coaster', makeRoundedBox(0.085 * S, 0.008 * S, 0.085 * S, 0.004 * S, 1, 2.5), matCork);
    topCoaster.position.set(-L.rackW * 0.14, L.totalH + 0.011 * S, 0.06 * S);
    topCoaster.rotation.y = 0.22;
    const topGlass = makeMesh('top_tasting_glass', glassGeo, matCrystal, false);
    topGlass.position.set(-L.rackW * 0.14, L.totalH + 0.015 * S, 0.06 * S);
    animGroup.add(topBottle, topCork, topLabel, topCoaster, topGlass);

    bottleGeo.dispose();
    corkGeo.dispose();
    labelGeo.dispose();
    glassGeo.dispose();

    // ---- 8. Hardware Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [L.rackW * 0.14, L.totalH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -drawerBoxD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.baseY + 0.022 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_wine_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
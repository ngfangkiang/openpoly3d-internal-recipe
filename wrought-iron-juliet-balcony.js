// Asset: wrought_iron_juliet_balcony | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m seamless modular building facade with projecting wrought iron Juliet balcony, corbelled sill,
// inward-swinging articulated French doors, optional flower planter box, and warm night lantern sconce.

export const meta = {
    id: 'wrought_iron_juliet_balcony',
    name: 'Wrought Iron Juliet Balcony',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_french_doors', 'balcony_railing', 'night_lantern'],
    sceneTags: ['balcony', 'juliet', 'wrought_iron', 'modular', 'facade', 'parisian', 'victorian', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_limestone', options: ['parisian_limestone', 'terracotta_villa', 'victorian_brick'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        balusterCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 2 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Parisian Limestone', values: { colorway: 'parisian_limestone', accentColor: '', wallHeight: 3.0, balusterCount: 7, hasFlowerBox: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bare Iron', values: { colorway: 'parisian_limestone', accentColor: '', wallHeight: 2.6, balusterCount: 5, hasFlowerBox: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Villa Open', values: { colorway: 'terracotta_villa', accentColor: '', wallHeight: 3.4, balusterCount: 9, hasFlowerBox: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Victorian Evening', values: { colorway: 'victorian_brick', accentColor: '#FF9E2C', wallHeight: 3.0, balusterCount: 7, hasFlowerBox: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Rose Villa Breeze', values: { colorway: 'terracotta_villa', accentColor: '#FF6B8A', wallHeight: 3.2, balusterCount: 5, hasFlowerBox: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['parisian_mansard_dormer_wall', 'cast_iron_street_lamp', 'stone_arch_shopfront_2m', 'cobblestone_courtyard_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_limestone', 'terracotta_villa', 'victorian_brick'], 'parisian_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const balusterCount = clampInt(options.balusterCount, 5, 9, 7);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, balusterCount, hasFlowerBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_limestone: {
            wall: '#DDD4C3', trim: '#C6BBA6', iron: '#2C313A', brass: '#D4A24C',
            wood: '#4B5B6B', glass: '#7FA9C2', glow: '#FF9E2C',
            pot: '#B85C38', leaf: '#3B7A4A', bloom: '#D94350', plaque: '#26436E'
        },
        terracotta_villa: {
            wall: '#D8A47F', trim: '#E5D5BE', iron: '#2B2B30', brass: '#D9A74E',
            wood: '#6B4426', glass: '#88B4C9', glow: '#FFAD42',
            pot: '#9E4B2F', leaf: '#428046', bloom: '#E85D75', plaque: '#6B3424'
        },
        victorian_brick: {
            wall: '#8F4C42', trim: '#B8B0A4', iron: '#252930', brass: '#CFA049',
            wood: '#333B42', glass: '#6F92A8', glow: '#FF9E2C',
            pot: '#8C4E35', leaf: '#2E663D', bloom: '#E6B84C', plaque: '#2B323C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorSillY = 0.46;
    const corniceH = 0.22;
    const doorH = Math.min(1.94, wallHeight - corniceH - doorSillY - 0.16);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH,
        doorSillY,
        doorW: 1.12,
        doorH,
        doorTopY: doorSillY + doorH,
        balcW: 1.36,
        balcD: 0.42,
        balcSlabH: 0.10,
        balcFrontZ: 0.50,
        balcHalfW: 0.62,
        railBotY: doorSillY + 0.08,
        railTopY: doorSillY + 0.96,
        railFriezeY: doorSillY + 0.82,
        rBaluster: 0.011,
        rScroll: 0.010,
        rNewel: 0.024,
        balusterCount,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWall = makeMat('mat_balc_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_balc_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_balc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_balc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_balc_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03
    });
    const matGlass = makeMat('mat_balc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        emissive: nightMode ? glowHex : '#2D3C4E',
        emissiveIntensity: nightMode ? 0.68 : 0.08,
        dayEmissive: '#2D3C4E', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.68, nightUseAccent: true
    });
    const matLantern = makeMat('mat_balc_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPot = makeMat('mat_balc_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matSoil = makeMat('mat_balc_soil', 'stone_mineral', {
        color: '#4A3628', roughness: 0.92, metalness: 0.0
    });
    const matLeaf = makeMat('mat_balc_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02
    });
    const matBloom = makeMat('mat_balc_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.46, metalness: 0.02
    });

    const matPlaque = makeCanvasDecal('mat_balc_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaque;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2E7D0';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(h * 0.40)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24', w * 0.5, h * 0.52, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_balc_wall) matByName.mat_balc_wall.color.set(p.wall);
        if (matByName.mat_balc_trim) matByName.mat_balc_trim.color.set(p.trim);
        if (matByName.mat_balc_iron) matByName.mat_balc_iron.color.set(p.iron);
        if (matByName.mat_balc_brass) matByName.mat_balc_brass.color.set(p.brass);
        if (matByName.mat_balc_wood) matByName.mat_balc_wood.color.set(p.wood);
        if (matByName.mat_balc_pot) matByName.mat_balc_pot.color.set(p.pot);
        if (matByName.mat_balc_leaf) matByName.mat_balc_leaf.color.set(p.leaf);
        if (matByName.mat_balc_bloom) matByName.mat_balc_bloom.color.set(p.bloom);
        if (matByName.mat_balc_glass) {
            matByName.mat_balc_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_balc_glass, '#2D3C4E', 0.08);
            setNightEmissive(matByName.mat_balc_glass, g, 0.68);
        }
        if (matByName.mat_balc_lantern) {
            matByName.mat_balc_lantern.color.set(g);
            setDayEmissive(matByName.mat_balc_lantern, g, 0.28);
            setNightEmissive(matByName.mat_balc_lantern, g, 1.55);
        }
    });

    // ---- 1. Primary 2.000m Seamless Facade Wall (3-Tier Dado + Piers + Cornice) ----
    const dadoBase = markNamedPart(makeMesh(
        'facade_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.03, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'facade_dado_cap',
        makeRoundedBox(L.wallW - 0.008, 0.045, L.wallD + 0.055, 0.010, 1, 2.5),
        matTrim
    );
    dadoCap.position.set(0, L.dadoH + 0.018, 0);
    animGroup.add(dadoCap);

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`facade_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.dadoH + pierH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(
            `door_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.10, L.wallD + 0.048, 0.012, 1, 2.5)),
            matTrim
        );
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), L.doorSillY + (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorTopY;
    const wallHeader = markNamedPart(makeMesh(
        'facade_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matWall
    ));
    wallHeader.position.set(0, L.doorTopY + headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const cornice = markNamedPart(makeMesh(
        'facade_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = makeRoundedBox(0.08, 0.065, 0.048, 0.006, 1, 2.5);
    for (let i = 0; i < 9; i++) {
        const dx = -0.84 + i * 0.21;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matTrim);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.025, L.wallD * 0.5 + 0.024);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.12, L.wallD + 0.064, 0.014, 1, 2.5)),
        matTrim
    ));
    lintel.position.set(0, L.doorTopY + 0.06, 0);
    animGroup.add(lintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.11], [0.09, 0.11], [0.065, -0.09], [-0.065, -0.09]],
        L.wallD + 0.082, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('door_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorTopY + 0.075, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Anti-tiling stone relief courses (front & back piers, strictly inboard of x = ±0.88)
    const quoinCoords = [
        [-0.79, 0.92, 0.174], [0.79, 1.34, 0.174], [-0.77, 1.98, 0.174],
        [0.78, 0.88, -0.174], [-0.78, 1.56, -0.174], [0.77, 2.12, -0.174]
    ];
    const quoinGeo = makeRoundedBox(0.22, 0.12, 0.022, 0.008, 1, 2.5);
    for (let i = 0; i < quoinCoords.length; i++) {
        const q = makeMesh(`facade_quoin_${i + 1}`, quoinGeo, matTrim);
        q.position.set(quoinCoords[i][0], quoinCoords[i][1], quoinCoords[i][2]);
        animGroup.add(q);
    }
    quoinGeo.dispose();

    // Hollow doorway perimeter jambs (true open pass-through so inward French doors never hit a sealed backing)
    const jambL = makeMesh('door_jamb_l', makeRoundedBox(0.055, L.doorH, L.wallD - 0.04, 0.008, 1, 2.5), matWood);
    jambL.position.set(L.doorW * 0.5 - 0.028, L.doorSillY + L.doorH * 0.5, 0);
    jambL.userData.aoOccluder = false;
    const jambR = makeMesh('door_jamb_r', makeRoundedBox(0.055, L.doorH, L.wallD - 0.04, 0.008, 1, 2.5), matWood);
    jambR.position.set(-L.doorW * 0.5 + 0.028, L.doorSillY + L.doorH * 0.5, 0);
    jambR.userData.aoOccluder = false;
    const jambTop = makeMesh('door_jamb_top', makeRoundedBox(L.doorW - 0.08, 0.055, L.wallD - 0.04, 0.008, 1, 2.5), matWood);
    jambTop.position.set(0, L.doorTopY - 0.028, 0);
    jambTop.userData.aoOccluder = false;
    animGroup.add(jambL, jambR, jambTop);

    // ---- 2. Articulated Double French Doors (Inward Swing -> Zero Balcony Railing Clip) ----
    const leafW = (L.doorW - 0.12) * 0.5;
    const leafH = L.doorH - 0.065;
    const leafThick = 0.052;
    const doorHingeZ = 0.04;
    const stileW = 0.068;
    const botRailH = 0.34;
    const topRailH = 0.085;
    const glassW = leafW - stileW * 2 + 0.012;
    const glassH = leafH - botRailH - topRailH + 0.012;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (L.doorW * 0.5 - 0.055);
        const limitsY = sgn > 0 ? [-85, 0] : [0, 85];
        const previewYaw = sgn > 0 ? -openAmount * 1.25 : openAmount * 1.25;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.doorSillY + 0.012, doorHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewYaw, 0] });

        const cx = -sgn * (leafW * 0.5);
        const stileOuter = makeMesh(`french_stile_outer_${tag}`, makeRoundedBox(stileW, leafH, leafThick, 0.008, 1, 2.5), matWood);
        stileOuter.position.set(-sgn * (stileW * 0.5), leafH * 0.5, 0);
        const stileInner = makeMesh(`french_stile_inner_${tag}`, makeRoundedBox(stileW, leafH, leafThick, 0.008, 1, 2.5), matWood);
        stileInner.position.set(-sgn * (leafW - stileW * 0.5), leafH * 0.5, 0);
        const railBot = makeMesh(`french_rail_bot_${tag}`, makeRoundedBox(leafW - stileW * 1.6, botRailH, leafThick - 0.008, 0.008, 1, 2.5), matWood);
        railBot.position.set(cx, botRailH * 0.5, 0);
        const railTop = makeMesh(`french_rail_top_${tag}`, makeRoundedBox(leafW - stileW * 1.6, topRailH, leafThick - 0.008, 0.008, 1, 2.5), matWood);
        railTop.position.set(cx, leafH - topRailH * 0.5, 0);

        const pane = markNamedPart(makeMesh(`french_glass_${tag}`, makeRoundedBox(glassW, glassH, 0.016, 0.004, 1, 2.4), matGlass));
        pane.position.set(cx, botRailH + glassH * 0.5, 0);

        const muntinV = makeMesh(`french_muntin_v_${tag}`, makeRoundedBox(0.022, glassH - 0.01, 0.032, 0.004, 1, 2.5), matWood);
        muntinV.position.set(cx, botRailH + glassH * 0.5, 0);
        doorOff.add(stileOuter, stileInner, railBot, railTop, pane, muntinV);

        for (let mi = 1; mi <= 2; mi++) {
            const my = botRailH + (glassH * mi) / 3;
            const muntinH = makeMesh(`french_muntin_h_${tag}_${mi}`, makeRoundedBox(glassW - 0.01, 0.022, 0.030, 0.004, 1, 2.5), matWood);
            muntinH.position.set(cx, my, 0);
            doorOff.add(muntinH);
        }

        const handleBase = makeMesh(`french_handle_plate_${tag}`, makeRoundedBox(0.028, 0.11, 0.016, 0.005, 1, 2.5), matBrass);
        handleBase.position.set(-sgn * (leafW - 0.042), 0.72, leafThick * 0.5 + 0.008);
        const handleLever = makeMesh(`french_handle_lever_${tag}`, makeRoundedBox(0.085, 0.018, 0.024, 0.006, 1, 2.5), matBrass);
        handleLever.position.set(-sgn * (leafW - 0.076), 0.72, leafThick * 0.5 + 0.030);
        doorOff.add(handleBase, handleLever);
    }

    // ---- 3. Corbelled Stone Balcony Ledge & Console Brackets ----
    const balconyGroup = makeGroup('juliet_balcony_assembly');
    animGroup.add(balconyGroup);

    const balconySlab = markNamedPart(makeMesh(
        'balcony_stone_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.balcW, L.balcSlabH, L.balcD, 0.016, 2, L.smoothness)),
        matTrim
    ));
    balconySlab.position.set(0, L.doorSillY - L.balcSlabH * 0.5, 0.14 + L.balcD * 0.5);
    balconyGroup.add(balconySlab);

    const slabLip = makeMesh(
        'balcony_slab_lip',
        makeRoundedBox(L.balcW - 0.08, 0.042, L.balcD - 0.05, 0.010, 1, 2.5),
        matTrim
    );
    slabLip.position.set(0, L.doorSillY - L.balcSlabH - 0.018, 0.14 + (L.balcD - 0.05) * 0.5);
    balconyGroup.add(slabLip);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0.0, 0.0], [0.34, 0.0], [0.34, -0.07], [0.24, -0.10], [0.16, -0.19], [0.09, -0.24], [0.0, -0.24]],
        0.12, 0.012, { axis: 'x', cornerRadius: 0.014 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`balcony_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.48, L.doorSillY - L.balcSlabH + 0.015, 0.145);
        balconyGroup.add(corbel);
    }
    corbelGeo.dispose();

    // ---- 4. Hero Wrought Iron Balustrade, Newel Finials & Scrollwork ----
    const topRailFront = markNamedPart(makeMesh(
        'iron_handrail_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.balcHalfW * 2 + 0.04, 0.044, 0.054, 0.012, 2, 2.4)),
        matIron
    ));
    topRailFront.position.set(0, L.railTopY, L.balcFrontZ);

    const friezeRailFront = makeMesh(
        'iron_frieze_rail',
        makeRoundedBox(L.balcHalfW * 2 - 0.01, 0.026, 0.032, 0.008, 1, 2.5),
        matIron
    );
    friezeRailFront.position.set(0, L.railFriezeY, L.balcFrontZ);

    const botRailFront = makeMesh(
        'iron_bottom_rail',
        makeRoundedBox(L.balcHalfW * 2 - 0.01, 0.030, 0.036, 0.008, 1, 2.5),
        matIron
    );
    botRailFront.position.set(0, L.railBotY, L.balcFrontZ);
    balconyGroup.add(topRailFront, friezeRailFront, botRailFront);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.028, 0.004], [0.022, 0.025], [0.036, 0.062],
        [0.032, 0.092], [0.014, 0.118], [0, 0.135]
    ], lodSeg(12, 8));
    const baseFlangeGeo = makeLatheProfile([
        [0, 0], [0.042, 0], [0.040, 0.018], [0.028, 0.036], [0, 0.038]
    ], lodSeg(10, 8));
    const returnLen = L.balcFrontZ - 0.14;
    const returnMidZ = 0.14 + returnLen * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * L.balcHalfW;
        const postH = L.railTopY - L.doorSillY + 0.02;

        const newel = markNamedPart(makeMesh(
            `iron_newel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rNewel * 2, postH, L.rNewel * 2, 0.008, 1, 2.5)),
            matIron
        ));
        newel.position.set(nx, L.doorSillY + postH * 0.5 - 0.01, L.balcFrontZ);

        const flange = makeMesh(`iron_newel_flange_${tag}`, baseFlangeGeo, matIron);
        flange.position.set(nx, L.doorSillY - 0.005, L.balcFrontZ);

        const collar = makeMesh(`iron_finial_collar_${tag}`, new THREE.TorusGeometry(0.024, 0.006, 6, 12), matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(nx, L.railTopY + 0.026, L.balcFrontZ);

        const finial = markNamedPart(makeMesh(`iron_newel_finial_${tag}`, finialGeo, matIron));
        finial.position.set(nx, L.railTopY + 0.022, L.balcFrontZ);

        const sideTop = makeMesh(`iron_side_top_${tag}`, makeRoundedBox(0.036, 0.038, returnLen, 0.008, 1, 2.5), matIron);
        sideTop.position.set(nx, L.railTopY, returnMidZ);
        const sideBot = makeMesh(`iron_side_bot_${tag}`, makeRoundedBox(0.028, 0.028, returnLen, 0.006, 1, 2.5), matIron);
        sideBot.position.set(nx, L.railBotY, returnMidZ);

        const wallPlate = makeMesh(`iron_wall_anchor_${tag}`, makeRoundedBox(0.072, 0.072, 0.024, 0.008, 1, 2.5), matIron);
        wallPlate.position.set(nx, L.railTopY, 0.176);

        const sidePicket = makeMesh(
            `iron_side_picket_${tag}`,
            makeRoundedBox(L.rBaluster * 2, L.railTopY - L.railBotY, L.rBaluster * 2, 0.004, 1, 2.4),
            matIron
        );
        sidePicket.position.set(nx, (L.railBotY + L.railTopY) * 0.5, returnMidZ);

        balconyGroup.add(newel, flange, collar, finial, sideTop, sideBot, wallPlate, sidePicket);
    }
    finialGeo.dispose();
    baseFlangeGeo.dispose();

    // Vertical wrought iron balusters + cast iron mid-collars
    const balSpan = L.balcHalfW * 2 - 0.24;
    const balH = L.railTopY - L.railBotY;
    const balMidY = (L.railBotY + L.railFriezeY) * 0.5;
    const balGeo = makeRoundedBox(L.rBaluster * 2, balH, L.rBaluster * 2, 0.004, 1, 2.4);
    const balBeadGeo = makeLatheProfile([[0, -0.024], [0.018, -0.012], [0.022, 0], [0.018, 0.012], [0, 0.024]], 8);
    for (let i = 0; i < L.balusterCount; i++) {
        const u = L.balusterCount > 1 ? i / (L.balusterCount - 1) : 0.5;
        const bx = -balSpan * 0.5 + u * balSpan;
        const bal = makeMesh(`iron_baluster_${i + 1}`, balGeo, matIron);
        bal.position.set(bx, L.railBotY + balH * 0.5, L.balcFrontZ);
        balconyGroup.add(bal);

        if (Math.abs(bx) > 0.06) {
            const bead = makeMesh(`iron_baluster_bead_${i + 1}`, balBeadGeo, matIron);
            bead.position.set(bx, balMidY, L.balcFrontZ);
            balconyGroup.add(bead);
        }
    }
    balGeo.dispose();
    balBeadGeo.dispose();

    // Ornate S-scrolls & frieze volutes via makeTaperedTube
    const scrollLoY = L.railBotY + 0.025;
    const scrollHiY = L.railFriezeY - 0.025;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mainScrollPts = [
            [sgn * 0.16, scrollLoY + 0.04, L.balcFrontZ],
            [sgn * 0.24, scrollLoY, L.balcFrontZ],
            [sgn * 0.34, scrollLoY + 0.14, L.balcFrontZ],
            [sgn * 0.28, balMidY, L.balcFrontZ],
            [sgn * 0.42, scrollHiY - 0.14, L.balcFrontZ],
            [sgn * 0.50, scrollHiY, L.balcFrontZ],
            [sgn * 0.55, scrollHiY - 0.07, L.balcFrontZ]
        ];
        const mainScroll = markNamedPart(makeMesh(
            `iron_scroll_main_${tag}`,
            makeTaperedTube(mainScrollPts, L.rScroll, lodSeg(18, 12), 6, { profile: 'rect', normalHint: [0, 0, 1] }),
            matIron
        ));
        balconyGroup.add(mainScroll);

        const friezeRing = makeMesh(`iron_frieze_ring_${tag}`, new THREE.TorusGeometry(0.052, 0.009, 6, 12), matIron);
        friezeRing.position.set(sgn * 0.36, (L.railFriezeY + L.railTopY) * 0.5, L.balcFrontZ);
        balconyGroup.add(friezeRing);
    }

    // Central wrought iron & brass medallion rosette
    const medRing = markNamedPart(makeMesh('iron_center_medallion', new THREE.TorusGeometry(0.115, 0.013, 8, 16), matIron));
    medRing.position.set(0, balMidY, L.balcFrontZ);
    const medBoss = makeMesh(
        'brass_center_rosette',
        bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.068], [0.052, 0], [0, -0.068], [-0.052, 0]],
            0.032, 0.008, { axis: 'z', cornerRadius: 0.010 }
        )),
        matBrass
    );
    medBoss.position.set(0, balMidY, L.balcFrontZ);
    balconyGroup.add(medRing, medBoss);

    // ---- 5. Optional Hanging Terracotta Flower Box (Structure Knob) ----
    if (hasFlowerBox) {
        const boxW = 0.78;
        const boxH = 0.17;
        const boxD = 0.17;
        const boxY = L.railTopY - 0.13;
        const boxZ = L.balcFrontZ + 0.115;

        const planter = markNamedPart(makeMesh(
            'flower_planter_box',
            makeRoundedBox(boxW, boxH, boxD, 0.014, { segments: 2, smoothness: 2.3, taper: 1.12 }),
            matPot
        ));
        planter.position.set(0, boxY, boxZ);

        const planterRim = makeMesh('flower_planter_rim', makeRoundedBox(boxW + 0.05, 0.032, boxD + 0.04, 0.009, 1, 2.4), matPot);
        planterRim.position.set(0, boxY + boxH * 0.5 - 0.01, boxZ);

        const soilBed = makeMesh('flower_soil_bed', makeRoundedBox(boxW - 0.04, 0.035, boxD - 0.04, 0.008, 1, 2.2), matSoil);
        soilBed.position.set(0, boxY + boxH * 0.5 - 0.006, boxZ);
        balconyGroup.add(planter, planterRim, soilBed);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hookPts = [
                [sgn * 0.26, L.railTopY + 0.03, L.balcFrontZ - 0.02],
                [sgn * 0.26, L.railTopY + 0.03, L.balcFrontZ + 0.03],
                [sgn * 0.26, boxY - boxH * 0.5 - 0.01, L.balcFrontZ + 0.03],
                [sgn * 0.26, boxY - boxH * 0.5 - 0.01, boxZ + boxD * 0.5 + 0.01],
                [sgn * 0.26, boxY + 0.03, boxZ + boxD * 0.5 + 0.01]
            ];
            const cradle = makeMesh(
                `flower_cradle_${tag}`,
                makeTaperedTube(hookPts, 0.009, 12, 6, { profile: 'rect', normalHint: [1, 0, 0] }),
                matIron
            );
            balconyGroup.add(cradle);
        }

        const foliageOffsets = [[-0.28, 0.03, 0.01], [-0.14, 0.05, -0.01], [0.0, 0.06, 0.015], [0.14, 0.05, -0.01], [0.28, 0.03, 0.01]];
        for (let i = 0; i < foliageOffsets.length; i++) {
            const fo = foliageOffsets[i];
            const leafMesh = makeMesh(
                `flower_foliage_${i + 1}`,
                makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.1, seed: 31 + i * 7 }),
                matLeaf
            );
            leafMesh.position.set(fo[0], boxY + boxH * 0.5 + fo[1], boxZ + fo[2]);
            leafMesh.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.14);
            balconyGroup.add(leafMesh);
        }

        const bloomOffsets = [[-0.25, 0.08, 0.03], [-0.10, 0.10, 0.02], [0.04, 0.11, 0.035], [0.18, 0.09, 0.02], [0.29, 0.07, 0.025]];
        for (let i = 0; i < bloomOffsets.length; i++) {
            const bo = bloomOffsets[i];
            const bloom = makeMesh(
                `flower_bloom_${i + 1}`,
                makeSmoothBlob(0.042, { wSeg: 7, hSeg: 5, amp: 0.22, seed: 73 + i * 11 }),
                matBloom
            );
            bloom.position.set(bo[0], boxY + boxH * 0.5 + bo[1], boxZ + bo[2]);
            balconyGroup.add(bloom);
        }
    }

    // ---- 6. Asymmetric Facade Accents (Wrought Iron Wall Lantern & House Plaque) ----
    const sconceY = Math.min(L.doorTopY - 0.28, 1.98);
    const sconceX = 0.78;
    const wallFrontZ = L.wallD * 0.5;

    const sconcePlate = markNamedPart(makeMesh('sconce_wall_plate', makeRoundedBox(0.085, 0.18, 0.028, 0.010, 1, 2.5), matIron));
    sconcePlate.position.set(sconceX, sconceY, wallFrontZ + 0.010);
    const sconceArm = makeMesh(
        'sconce_arm_scroll',
        makeTaperedTube([
            [sconceX, sconceY - 0.04, wallFrontZ + 0.012],
            [sconceX, sconceY + 0.03, wallFrontZ + 0.10],
            [sconceX, sconceY + 0.09, wallFrontZ + 0.19],
            [sconceX, sconceY + 0.05, wallFrontZ + 0.22]
        ], 0.010, 10, 6, { profile: 'rect', normalHint: [1, 0, 0] }),
        matIron
    );
    const lanternCore = markNamedPart(makeMesh(
        'sconce_lantern_glow',
        makeLatheProfile([[0, -0.075], [0.048, -0.065], [0.064, 0.045], [0, 0.055]], 6),
        matLantern, false
    ));
    lanternCore.position.set(sconceX, sconceY - 0.03, wallFrontZ + 0.22);
    const lanternCap = makeMesh(
        'sconce_lantern_cap',
        makeLatheProfile([[0, 0], [0.086, 0.004], [0.052, 0.055], [0.018, 0.085], [0, 0.105]], 6),
        matBrass
    );
    lanternCap.position.set(sconceX, sconceY + 0.022, wallFrontZ + 0.22);
    const lanternBase = makeMesh(
        'sconce_lantern_base',
        makeLatheProfile([[0, -0.035], [0.022, -0.018], [0.056, 0], [0, 0.006]], 6),
        matIron
    );
    lanternBase.position.set(sconceX, sconceY - 0.102, wallFrontZ + 0.22);
    animGroup.add(sconcePlate, sconceArm, lanternCore, lanternCap, lanternBase);

    const plaqueBase = markNamedPart(makeMesh('house_plaque_frame', makeRoundedBox(0.18, 0.18, 0.024, 0.082, 2, 2.0), matIron));
    plaqueBase.position.set(-0.78, sconceY - 0.06, wallFrontZ + 0.010);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('house_plaque_decal', plaqueBase, matPlaque, [0.155, 0.155], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('balcony_sill', animGroup, [0, L.doorSillY + 0.01, 0.34], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_facade_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(balconyGroup, { name: 'col_balcony_ledge', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
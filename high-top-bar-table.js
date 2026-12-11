// Asset: high_top_bar_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron pedestal pub table with brass rim banding, optional footrest ring,
// under-table bag hooks, and asymmetric tabletop bistro lantern, leather coasters, and menu tent.

export const meta = {
    id: 'high_top_bar_table',
    name: 'High Top Bar Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['bar_table', 'surface_placement', 'footrest_ring', 'ambient_lantern'],
    sceneTags: ['bar_table', 'high_top', 'bistro', 'pub', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'walnut_brass',
            options: ['walnut_brass', 'industrial_oak', 'marble_noir']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        topDiameter: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        hasFootRing: { type: 'boolean', group: 'structure', default: true },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut & Brass Bistro',
            values: { colorway: 'walnut_brass', accentColor: '', topDiameter: 0.78, hasFootRing: true, hasTableProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Industrial High-Top',
            values: { colorway: 'industrial_oak', accentColor: '', topDiameter: 0.62, hasFootRing: false, hasTableProps: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Marble Lounge Table',
            values: { colorway: 'marble_noir', accentColor: '', topDiameter: 0.96, hasFootRing: true, hasTableProps: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Cocktail Glow',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', topDiameter: 0.84, hasFootRing: true, hasTableProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Oak Pub Table',
            values: { colorway: 'industrial_oak', accentColor: '#00E5FF', topDiameter: 0.74, hasFootRing: true, hasTableProps: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['swivel_bar_stool', 'brass_pub_draft_tap', 'bistro_menu_chalkboard', 'pendant_bar_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'industrial_oak', 'marble_noir'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topDiameter = clamp(options.topDiameter, 0.62, 0.96, 0.78);
    const hasFootRing = options.hasFootRing !== undefined ? Boolean(options.hasFootRing) : true;
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, topDiameter, hasFootRing, hasTableProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        walnut_brass: {
            top: '#7B4D2B', topRough: 0.70, base: '#2E333B', trim: '#D4A24C',
            accent: '#5A3A22', card: '#FFF6E5', cardInk: '#2E221A', glow: '#FF9E2C'
        },
        industrial_oak: {
            top: '#A97546', topRough: 0.74, base: '#3A414A', trim: '#B8C4D0',
            accent: '#3E4650', card: '#F7F3EA', cardInk: '#262C34', glow: '#FF9E2C'
        },
        marble_noir: {
            top: '#EAE6DE', topRough: 0.44, base: '#282321', trim: '#D8AE5E',
            accent: '#7C2A3B', card: '#FFF8EE', cardInk: '#2B1F22', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTopVal = topDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        tableH: 1.05 * S,
        rTop: rTopVal,
        topThick: 0.046 * S,
        apronH: 0.048 * S,
        rApron: Math.min(rTopVal * 0.42, 0.175 * S),
        rCol: 0.044 * S,
        rColBaluster: 0.064 * S,
        rBase: Math.max(0.24 * S, rTopVal * 0.66),
        baseH: 0.135 * S,
        glideH: 0.014 * S,
        rGlide: 0.024 * S,
        footRingY: 0.31 * S,
        rFootRing: Math.max(0.20 * S, rTopVal * 0.56),
        rFootTube: 0.015 * S,
        rLantern: 0.056 * S,
        lanternH: 0.175 * S,
        rCoaster: 0.048 * S,
        menuW: 0.115 * S,
        menuH: 0.155 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matTop = makeMat('mat_bar_top', 'wood_natural', {
        color: pal.top,
        roughness: pal.topRough,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matBase = makeMat('mat_bar_base', 'metal_hardware', {
        color: pal.base,
        roughness: 0.56,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bar_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_bar_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#D8EEF8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_top) {
            matByName.mat_bar_top.color.set(p.top);
            setBasePbr(matByName.mat_bar_top, { roughness: p.topRough, metalness: 0.02 });
        }
        if (matByName.mat_bar_base) matByName.mat_bar_base.color.set(p.base);
        if (matByName.mat_bar_trim) matByName.mat_bar_trim.color.set(p.trim);
        if (matByName.mat_bar_accent) matByName.mat_bar_accent.color.set(p.accent);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.28);
            setNightEmissive(matByName.mat_bar_glow, g, 1.65);
        }
    });

    const segRound = lodSeg(24, 16);
    const segCol = lodSeg(18, 12);
    const topBotY = L.tableH - L.topThick;

    // 1. Primary Tabletop Slab & Brass Perimeter Banding
    const topGeo = makeLatheProfile([
        [0, topBotY],
        [L.rTop - 0.018 * S, topBotY],
        [L.rTop - 0.004 * S, topBotY + 0.007 * S],
        [L.rTop, topBotY + 0.012 * S],
        [L.rTop, L.tableH - 0.008 * S],
        [L.rTop - 0.009 * S, L.tableH],
        [0, L.tableH]
    ], segRound);
    const topMesh = markNamedPart(makeMesh('bar_tabletop_slab', topGeo, matTop));
    animGroup.add(topMesh);

    const bandGeo = makeLatheProfile([
        [L.rTop - 0.008 * S, topBotY + 0.011 * S],
        [L.rTop + 0.005 * S, topBotY + 0.011 * S],
        [L.rTop + 0.006 * S, topBotY + L.topThick * 0.50],
        [L.rTop + 0.005 * S, L.tableH - 0.010 * S],
        [L.rTop - 0.008 * S, L.tableH - 0.010 * S],
        [L.rTop - 0.008 * S, topBotY + 0.011 * S]
    ], segRound);
    const rimBand = markNamedPart(makeMesh('bar_tabletop_band', bakeConvexEdgeHighlight(bandGeo), matTrim));
    animGroup.add(rimBand);

    // 2. Under-Table Spider Hub, Radial Support Brackets & Bag Hooks
    const apronBotY = topBotY - L.apronH;
    const apronGeo = makeLatheProfile([
        [0, apronBotY],
        [L.rApron * 0.72, apronBotY],
        [L.rApron, apronBotY + 0.018 * S],
        [L.rApron, topBotY + 0.008 * S],
        [0, topBotY + 0.008 * S]
    ], segCol);
    const apronHub = markNamedPart(makeMesh('bar_under_apron', apronGeo, matBase));
    animGroup.add(apronHub);

    const spiderSpan = Math.max(0.12 * S, L.rTop * 0.62 - L.rApron * 0.5);
    const spiderGeo = bakeConvexEdgeHighlight(makeRoundedBox(spiderSpan, 0.026 * S, 0.032 * S, 0.006 * S, 1, L.smooth));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const arm = markNamedPart(makeMesh(`bar_spider_arm_${i}`, spiderGeo, matBase));
        const rArmMid = L.rApron * 0.65 + spiderSpan * 0.42;
        arm.position.set(Math.cos(ang) * rArmMid, topBotY - 0.015 * S, Math.sin(ang) * rArmMid);
        arm.rotation.y = -ang;
        animGroup.add(arm);

        const rRiv = L.rTop + 0.005 * S;
        const riv = makeMesh(`bar_rim_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * rRiv, topBotY + L.topThick * 0.50, Math.sin(ang) * rRiv);
        animGroup.add(riv);
    }
    spiderGeo.dispose();
    rivetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hookX = sgn * (L.rApron * 0.85);
        const hookGeo = makeTaperedTube([
            [hookX, topBotY + 0.008 * S, 0],
            [hookX + sgn * 0.012 * S, topBotY - 0.042 * S, 0],
            [hookX + sgn * 0.044 * S, topBotY - 0.056 * S, 0],
            [hookX + sgn * 0.062 * S, topBotY - 0.034 * S, 0]
        ], [0.0075 * S, 0.007 * S, 0.0065 * S, 0.0085 * S], 10, 8, { capEnds: true });
        const hookMesh = markNamedPart(makeMesh(`bar_bag_hook_${tag}`, hookGeo, matTrim));
        animGroup.add(hookMesh);
    }

    // 3. Turned Cast-Iron Central Pedestal Column & Collars
    const colTopY = apronBotY + 0.012 * S;
    const colBotY = L.baseH - 0.015 * S;
    const colSpan = colTopY - colBotY;
    const colGeo = makeLatheProfile([
        [0, colBotY],
        [L.rCol * 1.42, colBotY],
        [L.rCol * 1.30, colBotY + colSpan * 0.07],
        [L.rCol * 1.06, colBotY + colSpan * 0.16],
        [L.rCol * 1.02, colBotY + colSpan * 0.36],
        [L.rColBaluster, colBotY + colSpan * 0.48],
        [L.rCol * 0.96, colBotY + colSpan * 0.58],
        [L.rCol * 0.92, colBotY + colSpan * 0.84],
        [L.rCol * 1.24, colBotY + colSpan * 0.93],
        [L.rCol * 1.38, colTopY],
        [0, colTopY]
    ], segCol);
    const colMain = markNamedPart(makeMesh('bar_column_main', colGeo, matBase));
    animGroup.add(colMain);

    const neckCollarY = colTopY - 0.052 * S;
    const neckCollarGeo = makeLatheProfile([
        [L.rCol * 0.85, neckCollarY - 0.014 * S],
        [L.rCol * 1.38, neckCollarY - 0.014 * S],
        [L.rCol * 1.46, neckCollarY],
        [L.rCol * 1.38, neckCollarY + 0.014 * S],
        [L.rCol * 0.85, neckCollarY + 0.014 * S],
        [L.rCol * 0.85, neckCollarY - 0.014 * S]
    ], segCol);
    const neckCollar = markNamedPart(makeMesh('bar_column_neck_collar', bakeConvexEdgeHighlight(neckCollarGeo), matTrim));
    animGroup.add(neckCollar);

    // 4. Weighted Cast-Iron Flared Pedestal Base, Structural Ribs & Leveling Glides
    const basePlinthGeo = makeLatheProfile([
        [0, L.glideH * 0.72],
        [L.rBase, L.glideH * 0.72],
        [L.rBase, L.glideH + 0.022 * S],
        [L.rBase * 0.92, L.glideH + 0.042 * S],
        [L.rBase * 0.62, L.baseH * 0.64],
        [L.rCol * 1.65, L.baseH - 0.016 * S],
        [L.rCol * 1.48, L.baseH],
        [0, L.baseH]
    ], segRound);
    const basePlinth = markNamedPart(makeMesh('bar_base_plinth', basePlinthGeo, matBase));
    animGroup.add(basePlinth);

    const baseTrimGeo = makeLatheProfile([
        [L.rCol * 1.30, L.baseH - 0.022 * S],
        [L.rCol * 1.76, L.baseH - 0.022 * S],
        [L.rCol * 1.82, L.baseH - 0.008 * S],
        [L.rCol * 1.66, L.baseH + 0.006 * S],
        [L.rCol * 1.30, L.baseH + 0.006 * S],
        [L.rCol * 1.30, L.baseH - 0.022 * S]
    ], segCol);
    const baseTrim = markNamedPart(makeMesh('bar_base_trim_ring', bakeConvexEdgeHighlight(baseTrimGeo), matTrim));
    animGroup.add(baseTrim);

    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rGlide, 0],
        [L.rGlide * 0.94, L.glideH + 0.010 * S],
        [0, L.glideH + 0.010 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const gx = Math.cos(ang) * (L.rBase - L.rGlide * 1.35);
        const gz = Math.sin(ang) * (L.rBase - L.rGlide * 1.35);
        const glide = markNamedPart(makeMesh(`bar_base_foot_${i}`, glideGeo, matAccent));
        glide.position.set(gx, 0, gz);
        animGroup.add(glide);

        const ribAng = ang + Math.PI * 0.25;
        makeStrutBetween(
            `bar_base_rib_${i}`,
            [Math.cos(ribAng) * (L.rCol * 1.42), L.baseH - 0.012 * S, Math.sin(ribAng) * (L.rCol * 1.42)],
            [Math.cos(ribAng) * (L.rBase * 0.90), L.glideH + 0.028 * S, Math.sin(ribAng) * (L.rBase * 0.90)],
            [0.014 * S, 0.018 * S],
            matBase,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );
    }
    glideGeo.dispose();

    // 5. Optional Circular Brass/Steel Footrest Ring & Radial Spokes
    if (hasFootRing) {
        const hubGeo = makeLatheProfile([
            [L.rCol * 0.90, L.footRingY - 0.026 * S],
            [L.rCol * 1.48, L.footRingY - 0.026 * S],
            [L.rCol * 1.56, L.footRingY],
            [L.rCol * 1.48, L.footRingY + 0.026 * S],
            [L.rCol * 0.90, L.footRingY + 0.026 * S],
            [L.rCol * 0.90, L.footRingY - 0.026 * S]
        ], segCol);
        const footHub = markNamedPart(makeMesh('bar_footrest_hub', bakeConvexEdgeHighlight(hubGeo), matBase));
        animGroup.add(footHub);

        const ringGeo = new THREE.TorusGeometry(L.rFootRing, L.rFootTube, 10, lodSeg(28, 18));
        ringGeo.rotateX(Math.PI * 0.5);
        const footRing = markNamedPart(makeMesh('bar_footrest_ring', ringGeo, matTrim));
        footRing.position.set(0, L.footRingY, 0);
        animGroup.add(footRing);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, L.smooth));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const cA = Math.cos(ang), sA = Math.sin(ang);
            makeStrutBetween(
                `bar_footrest_spoke_${i}`,
                [cA * (L.rCol * 1.35), L.footRingY, sA * (L.rCol * 1.35)],
                [cA * (L.rFootRing - L.rFootTube * 0.5), L.footRingY, sA * (L.rFootRing - L.rFootTube * 0.5)],
                0.011 * S,
                matBase,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
            const cuff = makeMesh(`bar_footrest_clamp_${i}`, clampGeo, matTrim);
            cuff.position.set(cA * L.rFootRing, L.footRingY, sA * L.rFootRing);
            cuff.rotation.y = -ang;
            animGroup.add(cuff);
        }
        clampGeo.dispose();
    }

    // 6. Optional Tabletop Bistro Props (Lantern, Leather Coasters, A-Frame Menu Tent)
    if (hasTableProps) {
        const propsGroup = makeGroup('bar_table_props');
        animGroup.add(propsGroup);

        // 6a. Rechargeable Bistro Lantern (asymmetric rear-left focal accent)
        const lx = -L.rTop * 0.34;
        const lz = -L.rTop * 0.24;
        const lanternGroup = makeGroup('bar_lantern_group');
        lanternGroup.position.set(lx, L.tableH - 0.004 * S, lz);
        propsGroup.add(lanternGroup);

        const lBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.84, 0],
            [L.rLantern * 0.78, 0.022 * S],
            [L.rLantern * 0.58, 0.034 * S],
            [0, 0.034 * S]
        ], 14);
        const lBase = markNamedPart(makeMesh('bar_lantern_base', bakeConvexEdgeHighlight(lBaseGeo), matTrim));

        const lGlassGeo = makeLatheProfile([
            [0, 0.028 * S],
            [L.rLantern * 0.56, 0.028 * S],
            [L.rLantern * 0.54, L.lanternH * 0.68],
            [0, L.lanternH * 0.68]
        ], 14);
        const lGlass = makeMesh('bar_lantern_glass', lGlassGeo, matGlass, false);

        const lCoreGeo = makeLatheProfile([
            [0, 0.032 * S],
            [L.rLantern * 0.24, 0.032 * S],
            [L.rLantern * 0.22, L.lanternH * 0.56],
            [0, L.lanternH * 0.60]
        ], 10);
        const lCore = markNamedPart(makeMesh('bar_lantern_core', lCoreGeo, matGlow, false));

        const lCapGeo = makeLatheProfile([
            [0, L.lanternH * 0.64],
            [L.rLantern * 1.12, L.lanternH * 0.64],
            [L.rLantern * 1.08, L.lanternH * 0.74],
            [L.rLantern * 0.72, L.lanternH * 0.90],
            [L.rLantern * 0.24, L.lanternH * 0.96],
            [0, L.lanternH * 0.96]
        ], 16);
        const lCap = markNamedPart(makeMesh('bar_lantern_cap', bakeConvexEdgeHighlight(lCapGeo), matTrim));

        const lFinial = makeMesh('bar_lantern_finial', new THREE.SphereGeometry(0.011 * S, 8, 6), matBase);
        lFinial.position.set(0, L.lanternH * 0.99, 0);
        lanternGroup.add(lBase, lGlass, lCore, lCap, lFinial);

        // 6b. Folded A-Frame Bistro Menu Tent with 256px Decal
        const menuGroup = makeGroup('bar_menu_tent');
        menuGroup.position.set(L.rTop * 0.34, L.tableH - 0.004 * S, -L.rTop * 0.26);
        menuGroup.rotation.y = -0.38 + (rand() - 0.5) * 0.12;
        propsGroup.add(menuGroup);

        const tilt = 0.23;
        const boardThick = 0.008 * S;
        const halfSpread = Math.sin(tilt) * L.menuH * 0.5;
        const midY = Math.cos(tilt) * L.menuH * 0.5;
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.menuW, L.menuH, boardThick, 0.003 * S, 1, L.smooth));
        const menuFront = markNamedPart(makeMesh('bar_menu_frame_f', boardGeo, matAccent));
        menuFront.position.set(0, midY, halfSpread);
        menuFront.rotation.x = -tilt;
        const menuBack = makeMesh('bar_menu_frame_b', boardGeo, matAccent);
        menuBack.position.set(0, midY, -halfSpread);
        menuBack.rotation.x = tilt;
        const menuHinge = makeMesh('bar_menu_hinge', makeRoundedBox(L.menuW + 0.008 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, L.smooth), matTrim);
        menuHinge.position.set(0, L.menuH * Math.cos(tilt) - 0.004 * S, 0);
        menuGroup.add(menuFront, menuBack, menuHinge);
        boardGeo.dispose();

        const matMenuDecal = makeCanvasDecal('mat_bar_menu_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.card;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = 8;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = pal.cardInk;
            ctx.textAlign = 'center';
            ctx.font = 'bold 28px Georgia, serif';
            ctx.fillText('BISTRO BAR', w * 0.5, 62, w - 48);
            ctx.fillStyle = pal.trim;
            ctx.fillRect(48, 76, w - 96, 4);
            ctx.fillStyle = pal.cardInk;
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('CRAFT COCKTAILS', w * 0.5, 112, w - 52);
            ctx.font = '15px sans-serif';
            ctx.fillText('Old Fashioned   14', w * 0.5, 148, w - 52);
            ctx.fillText('Espresso Martini 15', w * 0.5, 176, w - 52);
            ctx.fillText('House Negroni   13', w * 0.5, 204, w - 52);
            ctx.fillStyle = pal.trim;
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText('HAPPY HOUR 5-7 PM', w * 0.5, 234, w - 52);
        }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });
        mountSurfaceDecal('bar_menu_decal', menuFront, matMenuDecal, [L.menuW * 0.86, L.menuH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // 6c. Pair of Stitched Leather Coasters (front-right)
        const coasterGeo = makeLatheProfile([
            [0, 0],
            [L.rCoaster, 0],
            [L.rCoaster, 0.006 * S],
            [L.rCoaster - 0.003 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 16);
        const coaster1 = markNamedPart(makeMesh('bar_coaster_1', coasterGeo, matAccent));
        coaster1.position.set(L.rTop * 0.36, L.tableH - 0.001 * S, L.rTop * 0.36);
        const coaster2 = makeMesh('bar_coaster_2', coasterGeo, matAccent);
        coaster2.position.set(L.rTop * 0.36 - 0.012 * S, L.tableH + 0.007 * S, L.rTop * 0.36 + 0.009 * S);
        coaster2.rotation.y = 0.35 + (rand() - 0.5) * 0.2;
        propsGroup.add(coaster1, coaster2);
        coasterGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', animGroup, [L.rTop * 0.36, L.tableH + (hasTableProps ? 0.015 * S : 0), L.rTop * 0.36], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([topMesh, rimBand], { name: 'col_bar_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([basePlinth, colMain], { name: 'col_bar_table_pedestal', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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
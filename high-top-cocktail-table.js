// Asset: high_top_cocktail_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted bistro/lounge high-top pedestal table with brass rim, footrest ring, purse hooks, and tabletop bar accents.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'high_top_cocktail_table',
    name: 'High Top Cocktail Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cocktail_table', 'surface_placement', 'standing_dining'],
    sceneTags: ['table', 'cocktail', 'bistro', 'bar', 'furniture', 'interior', 'lounge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'carrara_chrome', 'espresso_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        topDiameter: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.06 },
        hasFootrestRing: { type: 'boolean', group: 'structure', default: true },
        hasTabletopProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Brass Lounge', values: { colorway: 'walnut_brass', accentColor: '', topDiameter: 0.68, hasFootrestRing: true, hasTabletopProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bistro Stand', values: { colorway: 'carrara_chrome', accentColor: '', topDiameter: 0.56, hasFootrestRing: false, hasTabletopProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cocktail Bar', values: { colorway: 'espresso_copper', accentColor: '', topDiameter: 0.82, hasFootrestRing: true, hasTabletopProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Cocktail Hour', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', topDiameter: 0.74, hasFootrestRing: true, hasTabletopProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Chrome High-Top', values: { colorway: 'carrara_chrome', accentColor: '#00E5FF', topDiameter: 0.62, hasFootrestRing: true, hasTabletopProps: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bistro_bar_stool', 'velvet_lounge_chair', 'brass_bar_cart', 'pendant_bar_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'carrara_chrome', 'espresso_copper'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topDiameter = clamp(options.topDiameter, 0.56, 0.82, 0.68);
    const hasFootrestRing = options.hasFootrestRing !== undefined ? Boolean(options.hasFootrestRing) : true;
    const hasTabletopProps = options.hasTabletopProps !== undefined ? Boolean(options.hasTabletopProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, topDiameter, hasFootrestRing, hasTabletopProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        walnut_brass: { top: '#7E502C', base: '#2D323B', trim: '#D4A24C', cork: '#9A6F47', liquid: '#C93B4B', glow: '#FF9E2C' },
        carrara_chrome: { top: '#ECEAE4', base: '#343A44', trim: '#C6D1DC', cork: '#4B5563', liquid: '#2F6FD6', glow: '#FFF0B8' },
        espresso_copper: { top: '#4A3122', base: '#23262C', trim: '#C87849', cork: '#6D4C38', liquid: '#D97724', glow: '#FF8C3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableH: 1.06 * S,
        rTop: topDiameter * 0.5 * S,
        topThick: 0.046 * S,
        rFlange: Math.min(0.16 * S, topDiameter * 0.25 * S),
        flangeH: 0.042 * S,
        rColTop: 0.042 * S,
        rColMid: 0.052 * S,
        rColBot: 0.068 * S,
        rBase: Math.max(0.24 * S, topDiameter * 0.36 * S),
        baseH: 0.115 * S,
        footrestY: 0.29 * S,
        rFootRing: Math.max(0.18 * S, topDiameter * 0.28 * S),
        hasFootrestRing,
        hasTabletopProps
    });

    const isStoneTop = colorway === 'carrara_chrome';
    const matTop = makeMat('mat_table_top', isStoneTop ? 'stone_mineral' : 'wood_natural', {
        color: pal.top,
        roughness: isStoneTop ? 0.42 : 0.70,
        metalness: 0.02,
        microKind: isStoneTop ? 'stone' : 'wood'
    });
    const matBase = makeMat('mat_table_base', 'metal_hardware', {
        color: pal.base, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matTrim = makeMat('mat_table_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCork = makeMat('mat_table_cork', 'secondary_trim', {
        color: pal.cork, roughness: 0.86, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquid = makeMat('mat_table_liquid', 'cloth_accent', {
        color: pal.liquid, roughness: 0.14, metalness: 0.06
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_base) matByName.mat_table_base.color.set(p.base);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_cork) matByName.mat_table_cork.color.set(p.cork);
        if (matByName.mat_table_liquid) matByName.mat_table_liquid.color.set(p.liquid);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.30);
            setNightEmissive(matByName.mat_table_glow, g, 1.65);
        }
    });

    const segRound = lodSeg(24, 14);
    const segCol = lodSeg(16, 10);

    // 1. Primary Tabletop Slab & Stepped Metallic Rim Band
    const yTopBot = L.tableH - L.topThick;
    const bev = 0.008 * S;
    const topGeo = makeLatheProfile([
        [0, yTopBot],
        [L.rTop - bev, yTopBot],
        [L.rTop, yTopBot + bev],
        [L.rTop, L.tableH - bev],
        [L.rTop - bev, L.tableH],
        [0, L.tableH]
    ], segRound);
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matTop));
    animGroup.add(topMesh);
    topGeo.dispose();

    const yRim0 = yTopBot + 0.006 * S;
    const yRim1 = L.tableH - 0.006 * S;
    const rRimIn = L.rTop - 0.004 * S;
    const rRimOut = L.rTop + 0.009 * S;
    const rimGeo = makeLatheProfile([
        [rRimIn, yRim0],
        [rRimOut - 0.003 * S, yRim0],
        [rRimOut, yRim0 + 0.004 * S],
        [rRimOut, yRim1 - 0.004 * S],
        [rRimOut - 0.003 * S, yRim1],
        [rRimIn, yRim1],
        [rRimIn, yRim0]
    ], segRound);
    const rimMesh = markNamedPart(makeMesh('table_rim_band', rimGeo, matTrim));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const yRivet = (yRim0 + yRim1) * 0.5;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rivet = makeMesh(`table_rim_rivet_${i}`, rivetGeo, matTrim, false);
        rivet.position.set(Math.cos(ang) * (rRimOut + 0.0015 * S), yRivet, Math.sin(ang) * (rRimOut + 0.0015 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 2. Under-Table Spider Flange & 4 Brass Purse/Coat Hooks
    const yFlangeBot = yTopBot - L.flangeH;
    const flangeGeo = makeLatheProfile([
        [0, yFlangeBot],
        [L.rColTop * 1.45, yFlangeBot],
        [L.rFlange * 0.86, yFlangeBot + L.flangeH * 0.45],
        [L.rFlange, yTopBot + 0.008 * S],
        [0, yTopBot + 0.008 * S]
    ], segCol);
    const flangeMesh = markNamedPart(makeMesh('table_under_flange', flangeGeo, matBase));
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const rHookMount = L.rFlange * 0.78;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const yH0 = yTopBot + 0.006 * S;
        const hookPts = [
            [c * rHookMount, yH0, s * rHookMount],
            [c * rHookMount, yTopBot - 0.032 * S, s * rHookMount],
            [c * (rHookMount + 0.022 * S), yTopBot - 0.044 * S, s * (rHookMount + 0.022 * S)],
            [c * (rHookMount + 0.036 * S), yTopBot - 0.034 * S, s * (rHookMount + 0.036 * S)],
            [c * (rHookMount + 0.032 * S), yTopBot - 0.022 * S, s * (rHookMount + 0.032 * S)]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.007 * S, 0.006 * S, 0.0055 * S, 0.005 * S, 0.0065 * S], 12, 8);
        const hookMesh = makeMesh(`table_purse_hook_${i}`, hookGeo, matTrim);
        animGroup.add(hookMesh);
        hookGeo.dispose();
    }

    // 3. Turned Pedestal Column & Decorative Brass Collars
    const yColBot = L.baseH - 0.015 * S;
    const yColMid = L.tableH * 0.54;
    const yColTop = yFlangeBot + 0.012 * S;
    const colLowerGeo = makeLatheProfile([
        [0, yColBot],
        [L.rColBot, yColBot],
        [L.rColBot * 0.86, yColBot + 0.09 * S],
        [L.rColMid, yColMid - 0.03 * S],
        [L.rColMid * 0.90, yColMid],
        [0, yColMid]
    ], segCol);
    const colLowerMesh = markNamedPart(makeMesh('table_column_lower', colLowerGeo, matBase));
    animGroup.add(colLowerMesh);
    colLowerGeo.dispose();

    const colUpperGeo = makeLatheProfile([
        [0, yColMid - 0.008 * S],
        [L.rColMid * 0.88, yColMid - 0.008 * S],
        [L.rColTop * 1.06, yColMid + 0.06 * S],
        [L.rColTop, yColTop - 0.04 * S],
        [L.rColTop * 1.18, yColTop],
        [0, yColTop]
    ], segCol);
    const colUpperMesh = markNamedPart(makeMesh('table_column_upper', colUpperGeo, matBase));
    animGroup.add(colUpperMesh);
    colUpperGeo.dispose();

    const midCollarGeo = makeLatheProfile([
        [L.rColMid * 0.80, yColMid - 0.026 * S],
        [L.rColMid * 1.24, yColMid - 0.014 * S],
        [L.rColMid * 1.32, yColMid],
        [L.rColMid * 1.24, yColMid + 0.014 * S],
        [L.rColMid * 0.80, yColMid + 0.026 * S],
        [L.rColMid * 0.80, yColMid - 0.026 * S]
    ], segCol);
    const midCollar = markNamedPart(makeMesh('table_column_collar_mid', midCollarGeo, matTrim));
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const topCollarGeo = makeLatheProfile([
        [L.rColTop * 0.86, yFlangeBot - 0.022 * S],
        [L.rColTop * 1.34, yFlangeBot - 0.012 * S],
        [L.rColTop * 1.38, yFlangeBot],
        [L.rColTop * 1.30, yFlangeBot + 0.012 * S],
        [L.rColTop * 0.86, yFlangeBot + 0.016 * S],
        [L.rColTop * 0.86, yFlangeBot - 0.022 * S]
    ], segCol);
    const topCollar = markNamedPart(makeMesh('table_column_collar_top', topCollarGeo, matTrim));
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    // 4. Heavy Stepped Cast-Iron Pedestal Base, Trim Ring, Radial Ribs & Floor Glides
    const yPlinthBot = 0.010 * S;
    const baseGeo = makeLatheProfile([
        [0, yPlinthBot],
        [L.rBase, yPlinthBot],
        [L.rBase, yPlinthBot + 0.022 * S],
        [L.rBase * 0.90, yPlinthBot + 0.036 * S],
        [L.rBase * 0.72, yPlinthBot + 0.064 * S],
        [L.rColBot * 1.42, L.baseH],
        [L.rColBot * 1.08, L.baseH + 0.014 * S],
        [0, L.baseH + 0.014 * S]
    ], segRound);
    const baseMesh = markNamedPart(makeMesh('table_base_plinth', baseGeo, matBase));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const baseTrimGeo = makeLatheProfile([
        [L.rBase * 0.96, yPlinthBot + 0.005 * S],
        [L.rBase + 0.008 * S, yPlinthBot + 0.005 * S],
        [L.rBase + 0.008 * S, yPlinthBot + 0.020 * S],
        [L.rBase * 0.96, yPlinthBot + 0.020 * S],
        [L.rBase * 0.96, yPlinthBot + 0.005 * S]
    ], segRound);
    const baseTrimMesh = markNamedPart(makeMesh('table_base_trim_ring', baseTrimGeo, matTrim));
    animGroup.add(baseTrimMesh);
    baseTrimGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.050 * S, L.rBase * 0.84, 0.008 * S, 2, smoothVal));
    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.010 * S],
        [0.018 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rib = makeMesh(`table_base_rib_${i}`, ribGeo, matBase);
        rib.position.set(c * (L.rBase * 0.44), yPlinthBot + 0.036 * S, s * (L.rBase * 0.44));
        rib.rotation.y = Math.atan2(c, s);
        const glide = makeMesh(`table_floor_glide_${i}`, glideGeo, matTrim);
        glide.position.set(c * (L.rBase * 0.82), 0, s * (L.rBase * 0.82));
        animGroup.add(rib, glide);
    }
    ribGeo.dispose();
    glideGeo.dispose();

    // 5. Optional Brass Footrest Ring & Radial Spokes (Structure Knob #1)
    if (L.hasFootrestRing) {
        const ringPts = [];
        const ringSegs = 20;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rFootRing, L.footrestY, Math.sin(a) * L.rFootRing]);
        }
        const footRingGeo = makeTaperedTube(ringPts, 0.016 * S, lodSeg(32, 18), lodSeg(10, 6), { closed: true });
        const footRingMesh = markNamedPart(makeMesh('table_footrest_ring', footRingGeo, matTrim));
        animGroup.add(footRingMesh);
        footRingGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, L.footrestY - 0.028 * S],
            [L.rColBot * 1.18, L.footrestY - 0.024 * S],
            [L.rColBot * 1.24, L.footrestY],
            [L.rColBot * 1.18, L.footrestY + 0.024 * S],
            [0, L.footrestY + 0.028 * S]
        ], segCol);
        const hubMesh = markNamedPart(makeMesh('table_footrest_hub', hubGeo, matTrim));
        animGroup.add(hubMesh);
        hubGeo.dispose();

        const clampGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const c = Math.cos(ang), s = Math.sin(ang);
            makeStrutBetween(
                `table_footrest_spoke_${i}`,
                [c * (L.rColBot * 0.85), L.footrestY, s * (L.rColBot * 0.85)],
                [c * L.rFootRing, L.footrestY, s * L.rFootRing],
                0.011 * S, matBase, { parent: animGroup, embed: 0.010 * S }
            );
            const clampNode = makeMesh(`table_footrest_clamp_${i}`, clampGeo, matTrim);
            clampNode.position.set(c * L.rFootRing, L.footrestY, s * L.rFootRing);
            animGroup.add(clampNode);
        }
        clampGeo.dispose();
    }

    // 6. Optional Tabletop Bar Props: Cordless Lantern, Menu Tent & Cocktail Coupe (Structure Knob #2)
    if (L.hasTabletopProps) {
        const ySurf = L.tableH;

        // 6a. Cordless Brass Bistro Lantern (Asymmetric left-rear placement + localized night glow)
        const lanX = -L.rTop * 0.34, lanZ = -L.rTop * 0.22;
        const lanternGrp = makeGroup('table_lantern_group');
        lanternGrp.position.set(lanX, ySurf - 0.002 * S, lanZ);
        animGroup.add(lanternGrp);

        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.052 * S, 0.016 * S],
            [0.022 * S, 0.030 * S],
            [0.016 * S, 0.095 * S],
            [0.036 * S, 0.108 * S],
            [0, 0.108 * S]
        ], 14);
        const lanBase = markNamedPart(makeMesh('table_lantern_base', lanBaseGeo, matTrim));
        lanternGrp.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0.034 * S, 0.106 * S],
            [0.038 * S, 0.145 * S],
            [0.034 * S, 0.186 * S],
            [0.030 * S, 0.186 * S],
            [0.034 * S, 0.145 * S],
            [0.030 * S, 0.106 * S],
            [0.034 * S, 0.106 * S]
        ], 14);
        const lanGlass = makeMesh('table_lantern_glass', lanGlassGeo, matGlass, false);
        lanternGrp.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCore = markNamedPart(makeMesh('table_lantern_core', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false));
        lanCore.scale.set(0.85, 1.45, 0.85);
        lanCore.position.set(0, 0.142 * S, 0);
        lanternGrp.add(lanCore);

        const lanShadeGeo = makeLatheProfile([
            [0, 0.228 * S],
            [0.026 * S, 0.224 * S],
            [0.072 * S, 0.188 * S],
            [0.080 * S, 0.172 * S],
            [0.068 * S, 0.172 * S],
            [0.032 * S, 0.194 * S],
            [0, 0.196 * S]
        ], 16);
        const lanShade = markNamedPart(makeMesh('table_lantern_shade', lanShadeGeo, matBase));
        lanternGrp.add(lanShade);
        lanShadeGeo.dispose();

        const lanFinial = makeMesh('table_lantern_finial', new THREE.SphereGeometry(0.011 * S, 8, 6), matTrim);
        lanFinial.position.set(0, 0.232 * S, 0);
        lanternGrp.add(lanFinial);

        // 6b. Double-Sided Bistro Menu / Table-Number Stand with 256px Decal (Front + Back 3/4 detail)
        const menuX = L.rTop * 0.36, menuZ = L.rTop * 0.24;
        const menuGrp = makeGroup('table_menu_stand');
        menuGrp.position.set(menuX, ySurf - 0.002 * S, menuZ);
        menuGrp.rotation.y = -0.38;
        animGroup.add(menuGrp);

        const menuBase = makeMesh('table_menu_base', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, smoothVal)), matTrim);
        menuBase.position.set(0, 0.008 * S, 0);
        const menuW = 0.096 * S, menuH = 0.128 * S;
        const menuPlaque = markNamedPart(makeMesh('table_menu_plaque', makeRoundedBox(menuW, menuH, 0.010 * S, 0.004 * S, 1, 2.5), matBase));
        menuPlaque.position.set(0, 0.014 * S + menuH * 0.5, 0);
        menuGrp.add(menuBase, menuPlaque);

        const matMenuDecal = makeCanvasDecal('decal_cocktail_menu', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EFE2';
            ctx2d.fillRect(6, 6, w - 12, h - 12);
            ctx2d.strokeStyle = '#C6923A';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#2B241E';
            ctx2d.textAlign = 'center';
            ctx2d.font = 'bold 26px Georgia, serif';
            ctx2d.fillText('LOUNGE', w * 0.5, 62, w - 48);
            ctx2d.fillStyle = '#C6923A';
            ctx2d.fillRect(w * 0.28, 76, w * 0.44, 4);
            ctx2d.fillStyle = '#2B241E';
            ctx2d.font = 'bold 44px Georgia, serif';
            ctx2d.fillText('07', w * 0.5, 134, w - 48);
            ctx2d.font = 'bold 18px sans-serif';
            ctx2d.fillText('COCKTAILS', w * 0.5, 178, w - 48);
            ctx2d.fillStyle = '#7A5434';
            ctx2d.font = '15px sans-serif';
            ctx2d.fillText('RESERVED', w * 0.5, 212, w - 48);
        }, { width: 256, height: 256, roughness: 0.68, metalness: 0.02 });

        mountSurfaceDecal('decal_menu_front', menuPlaque, matMenuDecal, [menuW * 0.88, menuH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('decal_menu_back', menuPlaque, matMenuDecal, [menuW * 0.88, menuH * 0.88], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // 6c. Cork Coasters & Stylized Cocktail Coupe Glass
        const coasterGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.052 * S, 0.007 * S],
            [0.049 * S, 0.009 * S],
            [0, 0.009 * S]
        ], 14);
        const c1X = L.rTop * 0.20, c1Z = -L.rTop * 0.28;
        const coaster1 = makeMesh('table_coaster_a', coasterGeo, matCork);
        coaster1.position.set(c1X, ySurf - 0.001 * S, c1Z);
        const coaster2 = makeMesh('table_coaster_b', coasterGeo, matCork);
        coaster2.position.set(-L.rTop * 0.18, ySurf - 0.001 * S, L.rTop * 0.34);
        animGroup.add(coaster1, coaster2);
        coasterGeo.dispose();

        const coupeGrp = makeGroup('table_cocktail_coupe');
        coupeGrp.position.set(c1X, ySurf + 0.006 * S, c1Z);
        animGroup.add(coupeGrp);

        const glassGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.032 * S, 0.006 * S],
            [0.0055 * S, 0.012 * S],
            [0.005 * S, 0.088 * S],
            [0.016 * S, 0.096 * S],
            [0.046 * S, 0.118 * S],
            [0.048 * S, 0.144 * S],
            [0.044 * S, 0.144 * S],
            [0.040 * S, 0.118 * S],
            [0.012 * S, 0.100 * S],
            [0, 0.098 * S]
        ], 16);
        const coupeMesh = markNamedPart(makeMesh('table_coupe_glass', glassGeo, matGlass, false));
        coupeGrp.add(coupeMesh);
        glassGeo.dispose();

        const liqGeo = makeLatheProfile([
            [0, 0.102 * S],
            [0.014 * S, 0.104 * S],
            [0.038 * S, 0.122 * S],
            [0.040 * S, 0.132 * S],
            [0, 0.132 * S]
        ], 14);
        const liqMesh = makeMesh('table_coupe_liquid', liqGeo, matLiquid, false);
        coupeGrp.add(liqMesh);
        liqGeo.dispose();

        const garnish = makeMesh('table_coupe_garnish', new THREE.SphereGeometry(0.009 * S, 8, 6), matTrim, false);
        garnish.position.set(0.014 * S, 0.135 * S, 0.006 * S);
        coupeGrp.add(garnish);
    }

    // 7. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.rTop * 0.18, L.tableH + 0.008 * S, L.rTop * 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(topMesh, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_table_pedestal', type: 'capsule', parentNode: animGroup,
        center: [0, (L.tableH - L.topThick) * 0.5, 0],
        radius: L.rBase * 0.68, height: Math.max(0.2 * S, L.tableH - L.topThick),
        axis: 'y', layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
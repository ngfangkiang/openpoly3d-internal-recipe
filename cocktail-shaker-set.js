// Asset: cocktail_shaker_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Artisan Cobbler shaker, recessed walnut bar tray, coupe glass, double jigger & bar spoon.

export const meta = {
    id: 'cocktail_shaker_set',
    name: 'Artisan Cocktail Shaker Set',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'barware_prop', 'culinary_drink'],
    sceneTags: ['cocktail', 'shaker', 'barware', 'drink', 'mixology', 'tray', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_speakeasy', options: ['copper_speakeasy', 'brushed_steel', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shakerHeight: { type: 'number', group: 'proportion', default: 0.27, min: 0.22, max: 0.32, step: 0.02 },
        hasCocktailGlass: { type: 'boolean', group: 'structure', default: true },
        hasBarTools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper Speakeasy Set',
            values: { colorway: 'copper_speakeasy', accentColor: '', shakerHeight: 0.27, hasCocktailGlass: true, hasBarTools: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Steel Shaker',
            values: { colorway: 'brushed_steel', accentColor: '', shakerHeight: 0.22, hasCocktailGlass: false, hasBarTools: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Lounge Set',
            values: { colorway: 'obsidian_gold', accentColor: '', shakerHeight: 0.32, hasCocktailGlass: true, hasBarTools: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Neon Midnight Pour',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', shakerHeight: 0.28, hasCocktailGlass: true, hasBarTools: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Shaker & Coupe Duo',
            values: { colorway: 'brushed_steel', accentColor: '#FF3B6B', shakerHeight: 0.26, hasCocktailGlass: true, hasBarTools: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crystal_whiskey_decanter', 'artisan_espresso_tray', 'vintage_ice_bucket_set', 'neon_bar_coaster_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_speakeasy', 'brushed_steel', 'obsidian_gold'], 'copper_speakeasy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shakerHeight = clamp(options.shakerHeight, 0.22, 0.32, 0.27);
    const hasCocktailGlass = options.hasCocktailGlass !== undefined ? Boolean(options.hasCocktailGlass) : true;
    const hasBarTools = options.hasBarTools !== undefined ? Boolean(options.hasBarTools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shakerHeight, hasCocktailGlass, hasBarTools, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        copper_speakeasy: {
            shaker: '#C97A54', hardware: '#D4A24C', wood: '#6E4726',
            liner: '#473022', liquid: '#FF7B2E', citrus: '#F2B830', cherry: '#B81D38'
        },
        brushed_steel: {
            shaker: '#C4CED8', hardware: '#8F9AA6', wood: '#8C623B',
            liner: '#3A414A', liquid: '#FF4B6E', citrus: '#64C44A', cherry: '#C9243F'
        },
        obsidian_gold: {
            shaker: '#2D323A', hardware: '#E2B44C', wood: '#4B3322',
            liner: '#24272E', liquid: '#E89B2D', citrus: '#F5C443', cherry: '#A81C3A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_speakeasy;
    const drinkHex = resolveHex(accentColor, pal.liquid);

    const trayW = 0.48 * S;
    const trayD = 0.30 * S;
    const trayH = 0.036 * S;
    const trayBorder = 0.022 * S;
    const trayRecess = 0.018 * S;
    const footH = 0.012 * S;
    const trayBaseY = footH - 0.002 * S;
    const trayFloorY = trayBaseY + (trayH - trayRecess);
    const matTopY = trayFloorY + 0.004 * S;

    const L = strictLayout({
        S,
        trayW,
        trayD,
        trayH,
        trayBorder,
        trayRecess,
        innerW: trayW - trayBorder * 2,
        innerD: trayD - trayBorder * 2,
        footH,
        trayBaseY,
        trayFloorY,
        matTopY,
        shakerX: hasCocktailGlass ? -0.105 * S : 0.0,
        shakerZ: hasBarTools ? -0.024 * S : 0.0,
        shakerH: shakerHeight * S,
        rShakerBot: 0.044 * S,
        rShakerMax: 0.056 * S,
        rShakerCap: 0.027 * S,
        glassX: 0.105 * S,
        glassZ: hasBarTools ? -0.024 * S : 0.0,
        rCoaster: 0.054 * S,
        coasterH: 0.007 * S,
        rGlassFoot: 0.042 * S,
        rGlassBowl: 0.060 * S,
        jiggerX: 0.0,
        jiggerZ: -0.042 * S,
        rJigger: 0.024 * S,
        jiggerH: 0.092 * S,
        spoonZ: 0.078 * S,
        spoonHalfLen: 0.148 * S
    });

    const matWood = makeMat('mat_bar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_tray_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.84, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matShaker = makeMat('mat_shaker_metal', 'primary_surface', {
        color: pal.shaker, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHardware = makeMat('mat_bar_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_coupe_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_cocktail_liquid', 'emissive_core', {
        color: drinkHex, roughness: 0.12, metalness: 0.04,
        emissive: drinkHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: drinkHex, dayEmissiveIntensity: 0.25,
        nightEmissive: drinkHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCitrus = makeMat('mat_citrus_garnish', 'organic_skin', {
        color: pal.citrus, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matCherry = makeMat('mat_cherry_garnish', 'organic_skin', {
        color: pal.cherry, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.60, aoMode: 'warm'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_speakeasy;
        const dHex = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
        if (matByName.mat_shaker_metal) matByName.mat_shaker_metal.color.set(p.shaker);
        if (matByName.mat_bar_hardware) matByName.mat_bar_hardware.color.set(p.hardware);
        if (matByName.mat_citrus_garnish) matByName.mat_citrus_garnish.color.set(p.citrus);
        if (matByName.mat_cherry_garnish) matByName.mat_cherry_garnish.color.set(p.cherry);
        if (matByName.mat_cocktail_liquid) {
            matByName.mat_cocktail_liquid.color.set(dHex);
            setDayEmissive(matByName.mat_cocktail_liquid, dHex, 0.25);
            setNightEmissive(matByName.mat_cocktail_liquid, dHex, 1.35);
        }
        if (matByName.mat_tray_plaque_decal) {
            setDayEmissive(matByName.mat_tray_plaque_decal, p.hardware, 0.06);
            setNightEmissive(matByName.mat_tray_plaque_decal, dHex, 1.15);
        }
    });

    // ---- 1. Recessed Wooden Bar Tray, Feet, Handles, Corner Brackets & Plaques ----
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('bar_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayBaseY + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.004 * S, L.innerD - 0.010 * S, 0.002 * S, 2, 2.3);
    const linerMesh = markNamedPart(makeMesh('bar_tray_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.trayFloorY + 0.002 * S, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, L.footH], [0, L.footH]
    ], 12));
    for (const [fx, fz, tag] of [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ]) {
        const foot = makeMesh(`tray_foot_${tag}`, footGeo, matHardware);
        foot.position.set(fx * (L.trayW * 0.42), 0, fz * (L.trayD * 0.39));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.trayH * 0.72, 0.028 * S, 0.004 * S, 2, 2.5));
    for (const [cx, cz, tag] of [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ]) {
        const bracket = makeMesh(`tray_corner_bracket_${tag}`, cornerGeo, matHardware);
        bracket.position.set(
            cx * (L.trayW * 0.5 - 0.009 * S),
            L.trayBaseY + L.trayH * 0.52,
            cz * (L.trayD * 0.5 - 0.009 * S)
        );
        animGroup.add(bracket);
    }
    cornerGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const trayTopY = L.trayBaseY + L.trayH;
    for (const [sx, side] of [[-1, 'l'], [1, 'r']]) {
        const hx = sx * (L.trayW * 0.5 - L.trayBorder * 0.48);
        const handlePts = [
            [hx, trayTopY - 0.005 * S, -0.052 * S],
            [hx + sx * 0.012 * S, trayTopY + 0.018 * S, -0.044 * S],
            [hx + sx * 0.016 * S, trayTopY + 0.026 * S, 0.0],
            [hx + sx * 0.012 * S, trayTopY + 0.018 * S, 0.044 * S],
            [hx, trayTopY - 0.005 * S, 0.052 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 12, 8, { profile: 'strap', widthHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh(`tray_handle_${side}`, handleGeo, matHardware)));
        handleGeo.dispose();

        for (const [sz, endTag] of [[-1, 'b'], [1, 'f']]) {
            const col = makeMesh(`tray_handle_collar_${side}_${endTag}`, collarGeo, matHardware);
            col.position.set(hx, trayTopY - 0.002 * S, sz * 0.052 * S);
            animGroup.add(col);
        }
    }
    collarGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('tray_front_plaque', plaqueBezelGeo, matHardware));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.004 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1512';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7E7C4';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RESERVE BAR • 1924', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 128, roughness: 0.30, metalness: 0.15,
        dayEmissive: pal.hardware, dayEmissiveIntensity: 0.06,
        nightEmissive: drinkHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('tray_front_plaque_face', plaqueBezel, matPlaqueDecal, [0.128 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.008 * S, 0.0025 * S, 2, 2.5));
    const rearBadge = makeMesh('tray_rear_badge', rearBadgeGeo, matHardware);
    mountOnBounds(rearBadge, trayMesh, '-z', 0.003 * S, [0, 0, 0], animGroup);
    rearBadgeGeo.dispose();

    // ---- 2. Hero Art Deco Cobbler Cocktail Shaker ----
    const sBaseY = L.matTopY - 0.001 * S;
    const tinH = L.shakerH * 0.68;
    const domeH = L.shakerH * 0.18;
    const capH = L.shakerH * 0.14;

    const shakerBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShakerBot * 0.96, 0], [L.rShakerBot * 1.03, 0.008 * S],
        [L.rShakerBot * 1.01, 0.018 * S], [0, 0.018 * S]
    ], 18));
    const shakerBase = makeMesh('shaker_base_ring', shakerBaseGeo, matHardware);
    shakerBase.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(shakerBase);
    shakerBaseGeo.dispose();

    const tinGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rShakerBot * 0.98, 0.014 * S],
        [L.rShakerBot * 1.06, tinH * 0.25],
        [L.rShakerMax * 0.96, tinH * 0.72],
        [L.rShakerMax, tinH * 0.94],
        [L.rShakerMax * 0.95, tinH],
        [0, tinH]
    ], 22);
    const shakerTin = markNamedPart(makeMesh('shaker_tin_body', tinGeo, matShaker));
    shakerTin.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(shakerTin);
    tinGeo.dispose();

    const gripBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShakerMax * 0.95, tinH - 0.022 * S],
        [L.rShakerMax * 1.045, tinH - 0.018 * S],
        [L.rShakerMax * 1.045, tinH - 0.003 * S],
        [L.rShakerMax * 0.95, tinH + 0.002 * S]
    ], 20));
    const gripBand = markNamedPart(makeMesh('shaker_grip_band', gripBandGeo, matHardware));
    gripBand.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(gripBand);
    gripBandGeo.dispose();

    const evalTinR = (y) => {
        const u = Math.max(0, Math.min(1, (y - 0.014 * S) / Math.max(0.001, tinH - 0.014 * S)));
        return L.rShakerBot + (L.rShakerMax - L.rShakerBot) * Math.pow(u, 0.78);
    };
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(ang), s = Math.sin(ang);
        const y0 = 0.024 * S;
        const y1 = tinH - 0.026 * S;
        const ribPts = [
            [c * (evalTinR(y0) + 0.0018 * S), y0, s * (evalTinR(y0) + 0.0018 * S)],
            [c * (evalTinR((y0 + y1) * 0.5) + 0.0022 * S), (y0 + y1) * 0.5, s * (evalTinR((y0 + y1) * 0.5) + 0.0022 * S)],
            [c * (evalTinR(y1) + 0.0018 * S), y1, s * (evalTinR(y1) + 0.0018 * S)]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.0028 * S, 6, 6, { profile: 'd_trim' });
        const rib = makeMesh(`shaker_flute_rib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(L.shakerX, sBaseY, L.shakerZ);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const domeGeo = makeLatheProfile([
        [0, tinH - 0.004 * S], [L.rShakerMax * 0.99, tinH - 0.004 * S],
        [L.rShakerMax * 0.94, tinH + domeH * 0.35],
        [L.rShakerMax * 0.72, tinH + domeH * 0.78],
        [L.rShakerCap * 1.05, tinH + domeH],
        [0, tinH + domeH]
    ], 20);
    const shakerDome = markNamedPart(makeMesh('shaker_strainer_dome', domeGeo, matShaker));
    shakerDome.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(shakerDome);
    domeGeo.dispose();

    const capY0 = tinH + domeH - 0.003 * S;
    const capGeo = makeLatheProfile([
        [0, capY0], [L.rShakerCap * 1.06, capY0],
        [L.rShakerCap * 1.02, capY0 + capH * 0.65],
        [L.rShakerCap * 0.92, capY0 + capH * 0.95],
        [0, capY0 + capH]
    ], 18);
    const shakerCap = markNamedPart(makeMesh('shaker_jigger_cap', capGeo, matShaker));
    shakerCap.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(shakerCap);
    capGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capY0 + capH - 0.002 * S], [L.rShakerCap * 0.68, capY0 + capH - 0.002 * S],
        [L.rShakerCap * 0.54, capY0 + capH + 0.008 * S],
        [0, capY0 + capH + 0.011 * S]
    ], 14));
    const shakerFinial = makeMesh('shaker_cap_finial', finialGeo, matHardware);
    shakerFinial.position.set(L.shakerX, sBaseY, L.shakerZ);
    animGroup.add(shakerFinial);
    finialGeo.dispose();

    // ---- 3. Coupe Cocktail Glass, Coaster, Opaque Cocktail Liquid & Garnish ----
    if (hasCocktailGlass) {
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rCoaster, 0], [L.rCoaster, L.coasterH], [0, L.coasterH]
        ], 18);
        const coasterMesh = markNamedPart(makeMesh('cocktail_coaster', coasterGeo, matLiner));
        coasterMesh.position.set(L.glassX, sBaseY, L.glassZ);
        animGroup.add(coasterMesh);
        coasterGeo.dispose();

        const matCoasterDecal = makeCanvasDecal('mat_coaster_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.liner;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hardware;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.05 });
        const coasterDia = L.rCoaster * 2 * 0.88;
        mountSurfaceDecal('cocktail_coaster_emblem', coasterMesh, matCoasterDecal, [coasterDia, coasterDia], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
        });

        const gBaseY = sBaseY + L.coasterH - 0.001 * S;
        const stemTopY = 0.095 * S;
        const bowlTopY = 0.168 * S;

        const coupeGeo = makeLatheProfile([
            [0, 0], [L.rGlassFoot, 0], [L.rGlassFoot * 0.94, 0.006 * S],
            [0.011 * S, 0.014 * S], [0.0065 * S, 0.036 * S],
            [0.0115 * S, 0.054 * S], [0.0065 * S, 0.072 * S],
            [0.010 * S, stemTopY],
            [L.rGlassBowl * 0.68, stemTopY + 0.012 * S],
            [L.rGlassBowl * 0.96, stemTopY + 0.036 * S],
            [L.rGlassBowl, bowlTopY],
            [L.rGlassBowl * 0.94, bowlTopY],
            [L.rGlassBowl * 0.90, stemTopY + 0.036 * S],
            [L.rGlassBowl * 0.58, stemTopY + 0.014 * S],
            [0, stemTopY + 0.009 * S]
        ], 20);
        const coupeMesh = markNamedPart(makeMesh('cocktail_coupe_glass', coupeGeo, matGlass, false));
        coupeMesh.position.set(L.glassX, gBaseY, L.glassZ);
        animGroup.add(coupeMesh);
        coupeGeo.dispose();

        const liqBotY = stemTopY + 0.018 * S;
        const liqTopY = bowlTopY - 0.014 * S;
        const liqGeo = makeLatheProfile([
            [0, liqBotY], [L.rGlassBowl * 0.52, liqBotY + 0.004 * S],
            [L.rGlassBowl * 0.84, liqBotY + 0.022 * S],
            [L.rGlassBowl * 0.88, liqTopY],
            [0, liqTopY - 0.002 * S]
        ], 18);
        const liqMesh = markNamedPart(makeMesh('cocktail_inner_liquid', liqGeo, matLiquid, false));
        liqMesh.position.set(L.glassX, gBaseY, L.glassZ);
        animGroup.add(liqMesh);
        liqGeo.dispose();

        const citrusGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.005 * S], [0, 0.005 * S]
        ], 14);
        const citrusMesh = makeMesh('cocktail_citrus_wheel', citrusGeo, matCitrus);
        citrusMesh.position.set(L.glassX + L.rGlassBowl * 0.88, gBaseY + bowlTopY + 0.002 * S, L.glassZ + 0.014 * S);
        citrusMesh.rotation.set(0.18, 0.35, -1.18);
        animGroup.add(citrusMesh);
        citrusGeo.dispose();

        const pickPts = [
            [L.glassX - L.rGlassBowl * 0.72, gBaseY + bowlTopY - 0.024 * S, L.glassZ - 0.012 * S],
            [L.glassX + L.rGlassBowl * 0.42, gBaseY + bowlTopY + 0.028 * S, L.glassZ + 0.016 * S]
        ];
        const pickGeo = makeTaperedTube(pickPts, [0.0018 * S, 0.0024 * S], 6, 6);
        animGroup.add(makeMesh('cocktail_pick_skewer', pickGeo, matHardware));
        pickGeo.dispose();

        const cherryGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
        const cherry1 = makeMesh('cocktail_cherry_1', cherryGeo, matCherry);
        cherry1.position.set(L.glassX - 0.014 * S, gBaseY + bowlTopY - 0.004 * S, L.glassZ - 0.002 * S);
        const cherry2 = makeMesh('cocktail_cherry_2', cherryGeo, matCherry);
        cherry2.position.set(L.glassX + 0.005 * S, gBaseY + bowlTopY + 0.005 * S, L.glassZ + 0.004 * S);
        animGroup.add(cherry1, cherry2);
        cherryGeo.dispose();

        const pickBeadGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const pickBead = makeMesh('cocktail_pick_finial', pickBeadGeo, matHardware);
        pickBead.position.set(L.glassX + L.rGlassBowl * 0.43, gBaseY + bowlTopY + 0.029 * S, L.glassZ + 0.017 * S);
        animGroup.add(pickBead);
        pickBeadGeo.dispose();
    }

    // ---- 4. Double-Sided Japanese Jigger & Twisted Bar Spoon ----
    if (hasBarTools) {
        const jiggerGeo = makeLatheProfile([
            [0, 0], [L.rJigger * 0.88, 0],
            [L.rJigger * 0.90, 0.004 * S],
            [L.rJigger * 0.42, L.jiggerH * 0.42],
            [L.rJigger * 0.42, L.jiggerH * 0.48],
            [L.rJigger, L.jiggerH - 0.004 * S],
            [L.rJigger * 1.04, L.jiggerH],
            [L.rJigger * 0.86, L.jiggerH],
            [L.rJigger * 0.34, L.jiggerH * 0.50],
            [0, L.jiggerH * 0.50]
        ], 18);
        const jiggerMesh = markNamedPart(makeMesh('bar_double_jigger', jiggerGeo, matShaker));
        jiggerMesh.position.set(L.jiggerX, sBaseY, L.jiggerZ);
        animGroup.add(jiggerMesh);
        jiggerGeo.dispose();

        const jiggerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rJigger * 0.40, L.jiggerH * 0.40],
            [L.rJigger * 0.52, L.jiggerH * 0.42],
            [L.rJigger * 0.52, L.jiggerH * 0.49],
            [L.rJigger * 0.40, L.jiggerH * 0.51]
        ], 14));
        const jiggerBand = makeMesh('bar_jigger_waist_band', jiggerBandGeo, matHardware);
        jiggerBand.position.set(L.jiggerX, sBaseY, L.jiggerZ);
        animGroup.add(jiggerBand);
        jiggerBandGeo.dispose();

        const spoonY = L.matTopY + 0.006 * S;
        const shaftPts = [
            [-L.spoonHalfLen + 0.032 * S, spoonY, L.spoonZ],
            [-L.spoonHalfLen * 0.35, spoonY + 0.002 * S, L.spoonZ],
            [L.spoonHalfLen * 0.35, spoonY + 0.002 * S, L.spoonZ],
            [L.spoonHalfLen - 0.012 * S, spoonY, L.spoonZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, 0.0032 * S, 12, 8, { profile: 'd_trim', twistDeg: 360 });
        animGroup.add(markNamedPart(makeMesh('bar_spoon_shaft', shaftGeo, matHardware)));
        shaftGeo.dispose();

        const bowlGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.022 * S, 0.003 * S, 2, 2.5);
        const spoonBowl = makeMesh('bar_spoon_bowl', bowlGeo, matShaker);
        spoonBowl.position.set(-L.spoonHalfLen + 0.016 * S, spoonY - 0.001 * S, L.spoonZ);
        animGroup.add(spoonBowl);
        bowlGeo.dispose();

        const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.005 * S], [0, 0.005 * S]
        ], 12));
        const spoonDisc = makeMesh('bar_spoon_muddler_disc', discGeo, matShaker);
        spoonDisc.position.set(L.spoonHalfLen - 0.006 * S, spoonY - 0.0025 * S, L.spoonZ);
        animGroup.add(spoonDisc);
        discGeo.dispose();

        const collarRingGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 12);
        for (const [ri, rx] of [[1, -0.055], [2, 0.0], [3, 0.055]]) {
            const ring = makeMesh(`bar_spoon_spiral_ring_${ri}`, collarRingGeo, matShaker);
            ring.rotation.y = Math.PI * 0.5;
            ring.position.set(rx * S, spoonY + 0.0018 * S, L.spoonZ);
            animGroup.add(ring);
        }
        collarRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shakerH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_shaker_set_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
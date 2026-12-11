// Asset: boba_tea_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'boba_tea_cup',
    name: 'Boba Tea Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['boba', 'bubble_tea', 'drink', 'food', 'cafe', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'brown_sugar', options: ['brown_sugar', 'taro_milk', 'matcha_latte', 'strawberry_milk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.50, max: 0.90, step: 0.05 },
        lidStyle: { type: 'select', group: 'structure', default: 'dome_whip', options: ['dome_whip', 'flat_seal'] },
        hasKraftSleeve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brown Sugar Boba', values: { flavor: 'brown_sugar', accentColor: '', fillRatio: 0.78, lidStyle: 'dome_whip', hasKraftSleeve: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Taro Seal Cup', values: { flavor: 'taro_milk', accentColor: '', fillRatio: 0.55, lidStyle: 'flat_seal', hasKraftSleeve: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Matcha Cream', values: { flavor: 'matcha_latte', accentColor: '', fillRatio: 0.88, lidStyle: 'dome_whip', hasKraftSleeve: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Night Boba', values: { flavor: 'taro_milk', accentColor: '#00E5FF', fillRatio: 0.80, lidStyle: 'dome_whip', hasKraftSleeve: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Strawberry Flat Seal', values: { flavor: 'strawberry_milk', accentColor: '#FF3B6B', fillRatio: 0.70, lidStyle: 'flat_seal', hasKraftSleeve: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['matcha_parfait_cup', 'taiyaki_waffle_plate', 'ramen_bowl_pickup', 'iced_coffee_tumbler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['brown_sugar', 'taro_milk', 'matcha_latte', 'strawberry_milk'], 'brown_sugar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.78);
    const lidStyle = pick(options.lidStyle, ['dome_whip', 'flat_seal'], 'dome_whip');
    const hasKraftSleeve = options.hasKraftSleeve !== undefined ? Boolean(options.hasKraftSleeve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, lidStyle, hasKraftSleeve, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        brown_sugar: { tea: '#D8A878', syrup: '#5C2C16', foam: '#FFF4E2', straw: '#C93B4B', glow: '#FF9E2C', badgeBg: '#3B2314', badgeAccent: '#F4C67A', label: 'BROWN SUGAR' },
        taro_milk: { tea: '#C7A6E2', syrup: '#7A4FA3', foam: '#F6EEFF', straw: '#6D3FA8', glow: '#B87BFF', badgeBg: '#37234C', badgeAccent: '#E2C6FF', label: 'TARO MILK' },
        matcha_latte: { tea: '#8EB86B', syrup: '#3E6B2C', foam: '#F2F9E8', straw: '#2E6F40', glow: '#6BFF8A', badgeBg: '#203B24', badgeAccent: '#BFE89C', label: 'UJI MATCHA' },
        strawberry_milk: { tea: '#F5B5C5', syrup: '#C93B5B', foam: '#FFF0F4', straw: '#E04B6E', glow: '#FF5C8A', badgeBg: '#4C1E2B', badgeAccent: '#FFC4D4', label: 'BERRY MILK' }
    };
    const pal = PALETTES[flavor] || PALETTES.brown_sugar;
    const strawHex = resolveHex(accentColor, pal.straw);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coasterH: 0.018 * S,
        rCoaster: 0.128 * S,
        cupBotY: 0.014 * S,
        cupH: 0.255 * S,
        rCupBot: 0.088 * S,
        rCupTop: 0.118 * S,
        domeH: 0.082 * S,
        rStraw: 0.017 * S,
        rPearl: 0.0135 * S
    });

    const evalCupR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBotY) / L.cupH));
        return L.rCupBot + (L.rCupTop - L.rCupBot) * u;
    };

    const matGlass = makeMat('mat_cup_glass', 'glass_clear', {
        color: '#EBF8FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matTea = makeMat('mat_milk_tea', 'organic_skin', {
        color: pal.tea, roughness: 0.18, metalness: 0.04, aoMode: 'warm'
    });
    const matSyrup = makeMat('mat_syrup_drizzle', 'organic_skin', {
        color: pal.syrup, roughness: 0.14, metalness: 0.05, aoMode: 'warm'
    });
    const matPearl = makeMat('mat_tapioca_pearl', 'organic_skin', {
        color: '#2A1710', roughness: 0.10, metalness: 0.06, aoMode: 'warm'
    });
    const matFoam = makeMat('mat_whip_cream', 'organic_skin', {
        color: pal.foam, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matIce = makeMat('mat_ice_cube', 'primary_surface', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.08
    });
    const matSleeve = makeMat('mat_kraft_sleeve', 'cloth_accent', {
        color: '#C79B6D', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCoaster = makeMat('mat_coaster_cork', 'wood_natural', {
        color: '#8D613A', roughness: 0.82, metalness: 0.02, microKind: 'cork'
    });
    const matStraw = makeMat('mat_boba_straw', 'primary_surface', {
        color: strawHex, roughness: 0.28, metalness: 0.06
    });
    const matRimPlastic = makeMat('mat_lid_rim', 'secondary_trim', {
        color: '#FFF6E8', roughness: 0.36, metalness: 0.04
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matNightCore = makeMat('mat_boba_night_accent', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalFrontLogo = makeCanvasDecal('decal_boba_front_logo', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badgeAccent;
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = pal.badgeAccent;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.badgeBg;
        for (const [ox, oy] of [[-0.045, 0.03], [0.045, 0.03], [0, -0.035]]) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + ox), h * (0.36 + oy), w * 0.028, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E8';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOBA HOUSE', w * 0.5, h * 0.65, w * 0.78);
        ctx.fillStyle = pal.badgeAccent;
        ctx.font = `bold ${Math.round(h * 0.095)}px sans-serif`;
        ctx.fillText(pal.label, w * 0.5, h * 0.81, w * 0.78);
    }, { size: 256, roughness: 0.52, metalness: 0.02, transparent: false });

    const decalBackStamp = makeCanvasDecal('decal_boba_back_stamp', (ctx, w, h) => {
        ctx.fillStyle = '#F6EAD7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#3B2314';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDER #08', w * 0.5, h * 0.25, w * 0.78);
        ctx.font = `${Math.round(h * 0.10)}px sans-serif`;
        ctx.fillText('ICE: 70%  SUGAR: 50%', w * 0.5, h * 0.50, w * 0.80);
        ctx.fillStyle = pal.straw;
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('EXTRA PEARLS ★', w * 0.5, h * 0.74, w * 0.78);
    }, { size: 256, roughness: 0.64, metalness: 0.0, transparent: false });

    const decalSealTop = makeCanvasDecal('decal_boba_seal_top', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.straw;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.badgeBg;
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAKE WELL', w * 0.5, h * 0.34, w * 0.68);
        ctx.fillStyle = pal.straw;
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('FRESH BOBA', w * 0.5, h * 0.68, w * 0.68);
    }, { size: 256, roughness: 0.34, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.brown_sugar;
        const sHex = rHex(applied.accentColor, p.straw);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_milk_tea) matByName.mat_milk_tea.color.set(p.tea);
        if (matByName.mat_syrup_drizzle) matByName.mat_syrup_drizzle.color.set(p.syrup);
        if (matByName.mat_whip_cream) matByName.mat_whip_cream.color.set(p.foam);
        if (matByName.mat_boba_straw) matByName.mat_boba_straw.color.set(sHex);
        if (matByName.mat_boba_night_accent) {
            matByName.mat_boba_night_accent.color.set(gHex);
            setDayEmissive(matByName.mat_boba_night_accent, gHex, 0.12);
            setNightEmissive(matByName.mat_boba_night_accent, gHex, 1.45);
        }
    });

    // 1. Cork Coaster Plinth + Brass Side Band
    const coasterGeo = makeLatheProfile([
        [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, 0.004 * S],
        [L.rCoaster, L.coasterH - 0.003 * S], [L.rCoaster * 0.92, L.coasterH],
        [L.rCupBot + 0.008 * S, L.coasterH], [L.rCupBot + 0.006 * S, L.cupBotY],
        [0, L.cupBotY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('boba_coaster_base', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const coasterBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoaster - 0.002 * S, 0.005 * S], [L.rCoaster + 0.003 * S, 0.006 * S],
        [L.rCoaster + 0.003 * S, 0.012 * S], [L.rCoaster - 0.002 * S, 0.013 * S]
    ], 22));
    animGroup.add(makeMesh('boba_coaster_brass_band', coasterBandGeo, matBrass));
    coasterBandGeo.dispose();

    // 2. Outer Clear Cup (FrontSide, depthWrite: false)
    const cupTopY = L.cupBotY + L.cupH;
    const cupGlassGeo = makeLatheProfile([
        [0, L.cupBotY], [L.rCupBot * 0.88, L.cupBotY],
        [L.rCupBot, L.cupBotY + 0.012 * S], [L.rCupTop, cupTopY - 0.010 * S],
        [L.rCupTop * 1.045, cupTopY], [L.rCupTop * 0.94, cupTopY],
        [L.rCupTop * 0.93, cupTopY - 0.012 * S], [L.rCupBot * 0.90, L.cupBotY + 0.014 * S],
        [0, L.cupBotY + 0.014 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('boba_cup_outer_glass', cupGlassGeo, matGlass, false)));
    cupGlassGeo.dispose();

    // 3. Opaque Inner Milk Tea Liquid + Cream Meniscus Foam
    const liqBotY = L.cupBotY + 0.015 * S;
    const liqTopY = liqBotY + (L.cupH - 0.032 * S) * fillRatio;
    const rLiqBot = evalCupR(liqBotY) - 0.009 * S;
    const rLiqTop = evalCupR(liqTopY) - 0.009 * S;

    const liquidGeo = makeLatheProfile([
        [0, liqBotY], [rLiqBot * 0.92, liqBotY],
        [rLiqBot, liqBotY + 0.010 * S], [rLiqTop, liqTopY - 0.006 * S],
        [rLiqTop * 0.96, liqTopY], [0, liqTopY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('boba_milk_tea_liquid', liquidGeo, matTea)));
    liquidGeo.dispose();

    const foamH = 0.016 * S;
    const rFoamTop = evalCupR(liqTopY + foamH) - 0.010 * S;
    const foamGeo = makeLatheProfile([
        [0, liqTopY - 0.003 * S], [rLiqTop * 0.98, liqTopY - 0.003 * S],
        [rFoamTop, liqTopY + foamH * 0.55], [rFoamTop * 0.88, liqTopY + foamH],
        [0, liqTopY + foamH * 0.92]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('boba_cheese_foam_layer', foamGeo, matFoam)));
    foamGeo.dispose();

    // 4. Glossy Tapioca Pearls (2 Staggered Rings at Bottom of Cup)
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.15;
        const yP = liqBotY + L.rPearl * 0.92 + (rand() - 0.5) * 0.004 * S;
        const rOrbit = evalCupR(yP) - L.rPearl - 0.006 * S;
        const pearl = makeMesh(`boba_pearl_low_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(Math.cos(ang) * rOrbit, yP, Math.sin(ang) * rOrbit);
        pearl.scale.set(1.02, 0.92, 1.02);
        animGroup.add(pearl);
    }
    for (let i = 0; i < 6; i++) {
        const ang = ((i + 0.5) / 6) * Math.PI * 2;
        const yP = liqBotY + L.rPearl * 2.35 + (rand() - 0.5) * 0.006 * S;
        const rOrbit = evalCupR(yP) - L.rPearl - 0.007 * S;
        const pearl = makeMesh(`boba_pearl_mid_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(Math.cos(ang) * rOrbit, yP, Math.sin(ang) * rOrbit);
        pearl.scale.set(0.96, 0.94, 0.96);
        animGroup.add(pearl);
    }

    // 5. Tiger-Stripe Syrup Ribbons Inside Cup Wall
    for (let i = 0; i < 3; i++) {
        const baseAng = (i * 2.094) + 0.45;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const y = liqBotY + 0.022 * S + u * Math.max(0.05 * S, liqTopY - liqBotY - 0.032 * S);
            const ang = baseAng + Math.sin(u * Math.PI * 1.8) * 0.42;
            const r = evalCupR(y) - 0.0085 * S;
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        }
        const stripeGeo = makeTaperedTube(pts, [0.004 * S, 0.0075 * S, 0.0055 * S, 0.007 * S, 0.0045 * S], 12, 6);
        animGroup.add(makeMesh(`boba_syrup_stripe_${i + 1}`, stripeGeo, matSyrup));
        stripeGeo.dispose();
    }

    // 6. Chunky Ice Cubes Resting in Foam Layer
    const iceGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.030 * S, 0.006 * S, 2, 2.3);
    for (const [idx, ix, iz, rx, ry, rz] of [
        [1, -0.034, 0.024, 0.16, 0.45, -0.12],
        [2, 0.036, -0.018, -0.14, 1.15, 0.18],
        [3, -0.012, -0.038, 0.10, -0.62, 0.15]
    ]) {
        const ice = makeMesh(`boba_ice_cube_${idx}`, iceGeo, matIce);
        ice.position.set(ix * S, liqTopY + foamH * 0.55, iz * S);
        ice.rotation.set(rx, ry, rz);
        animGroup.add(ice);
    }
    iceGeo.dispose();

    // 7. Rolled Snap-On Lid Collar
    const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupTop * 0.90, cupTopY - 0.010 * S],
        [L.rCupTop * 1.07, cupTopY - 0.010 * S],
        [L.rCupTop * 1.08, cupTopY + 0.004 * S],
        [L.rCupTop * 1.02, cupTopY + 0.012 * S],
        [L.rCupTop * 0.90, cupTopY + 0.010 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('boba_lid_collar', rimCollarGeo, matRimPlastic)));
    rimCollarGeo.dispose();

    // 8. Lid Variant: Dome + Whipped Cream Swirl vs Flat Heat-Seal Lid
    const lidTopY = lidStyle === 'dome_whip' ? cupTopY + L.domeH : cupTopY + 0.014 * S;
    if (lidStyle === 'dome_whip') {
        const domePts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const ang = u * Math.PI * 0.44;
            const r = Math.max(L.rStraw * 1.38, Math.cos(ang) * L.rCupTop * 1.01);
            const y = cupTopY + 0.006 * S + Math.sin(ang) * L.domeH;
            domePts.push([r, y]);
        }
        const domeGeo = makeLatheProfile(domePts, 24);
        animGroup.add(markNamedPart(makeMesh('boba_dome_lid', domeGeo, matGlass, false)));
        domeGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStraw * 1.24, lidTopY - 0.012 * S], [L.rStraw * 1.62, lidTopY - 0.010 * S],
            [L.rStraw * 1.62, lidTopY + 0.004 * S], [L.rStraw * 1.24, lidTopY + 0.004 * S]
        ], 16));
        animGroup.add(makeMesh('boba_dome_straw_grommet', grommetGeo, matRimPlastic));
        grommetGeo.dispose();

        const whipBaseY = Math.max(liqTopY + foamH * 0.5, cupTopY - 0.018 * S);
        const whipSwirlPts = [];
        for (let k = 0; k <= 18; k++) {
            const u = k / 18;
            const theta = u * Math.PI * 4.4;
            const r = (0.068 * (1 - u * 0.78)) * S;
            const y = whipBaseY + u * 0.062 * S;
            whipSwirlPts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
        }
        const whipGeo = makeTaperedTube(whipSwirlPts, [0.022 * S, 0.020 * S, 0.016 * S, 0.011 * S, 0.005 * S], 28, 8);
        animGroup.add(markNamedPart(makeMesh('boba_whipped_cream_swirl', whipGeo, matFoam)));
        whipGeo.dispose();

        const whipCoreGeo = makeSmoothBlob(0.056 * S, { wSeg: 14, hSeg: 10, amp: 0.06, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 17 });
        const whipCore = makeMesh('boba_whipped_cream_core', whipCoreGeo, matFoam);
        whipCore.position.set(0, whipBaseY + 0.016 * S, 0);
        animGroup.add(whipCore);
        whipCoreGeo.dispose();

        const drizzlePts = [];
        for (let k = 0; k <= 12; k++) {
            const u = k / 12;
            const theta = u * Math.PI * 3.2 + 0.6;
            const r = (0.064 * (1 - u * 0.72) + 0.006) * S;
            const y = whipBaseY + 0.010 * S + u * 0.050 * S;
            drizzlePts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
        }
        const drizzleGeo = makeTaperedTube(drizzlePts, 0.0042 * S, 18, 6);
        animGroup.add(makeMesh('boba_whip_syrup_drizzle', drizzleGeo, matSyrup));
        drizzleGeo.dispose();

        for (const [ti, tx, ty, tz] of [
            [1, -0.042, 0.026, 0.036],
            [2, 0.046, 0.022, 0.024],
            [3, -0.016, 0.044, -0.036]
        ]) {
            const topPearl = makeMesh(`boba_topper_pearl_${ti}`, pearlGeo, matPearl);
            topPearl.position.set(tx * S, whipBaseY + ty * S, tz * S);
            topPearl.scale.setScalar(0.82);
            animGroup.add(topPearl);
        }
    } else {
        const sealGeo = makeLatheProfile([
            [0, cupTopY + 0.006 * S], [L.rCupTop * 0.99, cupTopY + 0.006 * S],
            [L.rCupTop * 1.04, cupTopY + 0.012 * S], [L.rCupTop * 0.96, cupTopY + 0.014 * S],
            [0, cupTopY + 0.014 * S]
        ], 24);
        const sealMesh = markNamedPart(makeMesh('boba_flat_seal_lid', sealGeo, matRimPlastic));
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const sealCapDiam = L.rCupTop * 1.72;
        mountSurfaceDecal('boba_seal_top_decal', sealMesh, decalSealTop, [sealCapDiam, sealCapDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        const punctureGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStraw * 1.04, cupTopY + 0.012 * S], [L.rStraw * 1.38, cupTopY + 0.012 * S],
            [L.rStraw * 1.34, cupTopY + 0.022 * S], [L.rStraw * 1.04, cupTopY + 0.022 * S]
        ], 14));
        const puncture = makeMesh('boba_seal_puncture_ring', punctureGeo, matBrass);
        puncture.position.set(0.010 * S, 0, 0.004 * S);
        animGroup.add(puncture);
        punctureGeo.dispose();
    }
    pearlGeo.dispose();

    // 9. Jumbo Angled Boba Straw + Stripes + Night Charm Ring
    const strawGroup = makeGroup('boba_straw_assembly');
    strawGroup.position.set(0.010 * S, L.cupBotY + L.cupH * 0.56, 0.004 * S);
    strawGroup.rotation.set(0.05, 0, -0.15);
    animGroup.add(strawGroup);

    const strawBot = -(L.cupH * 0.46);
    const strawTop = (lidTopY - (L.cupBotY + L.cupH * 0.56)) + 0.115 * S;
    const strawGeo = makeLatheProfile([
        [L.rStraw * 0.78, strawBot], [L.rStraw, strawBot + 0.012 * S],
        [L.rStraw, strawTop], [L.rStraw * 0.78, strawTop],
        [L.rStraw * 0.78, strawBot]
    ], 16);
    strawGroup.add(markNamedPart(makeMesh('boba_straw_shaft', strawGeo, matStraw)));
    strawGeo.dispose();

    for (const [si, yOff] of [[1, strawTop - 0.042 * S], [2, strawTop - 0.022 * S]]) {
        const bandGeo = makeLatheProfile([
            [L.rStraw * 0.99, yOff], [L.rStraw * 1.08, yOff + 0.002 * S],
            [L.rStraw * 1.08, yOff + 0.009 * S], [L.rStraw * 0.99, yOff + 0.011 * S]
        ], 16);
        strawGroup.add(makeMesh(`boba_straw_stripe_${si}`, bandGeo, matRimPlastic));
        bandGeo.dispose();
    }

    const charmY = strawTop - 0.068 * S;
    const charmCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStraw * 0.98, charmY - 0.008 * S], [L.rStraw * 1.24, charmY - 0.006 * S],
        [L.rStraw * 1.24, charmY + 0.006 * S], [L.rStraw * 0.98, charmY + 0.008 * S]
    ], 14));
    strawGroup.add(makeMesh('boba_straw_charm_collar', charmCollarGeo, matBrass));
    charmCollarGeo.dispose();

    const charmGemGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.78, seed: 9 });
    const charmGem = markNamedPart(makeMesh('boba_straw_night_charm', charmGemGeo, matNightCore));
    charmGem.position.set(0, charmY, L.rStraw * 1.36);
    strawGroup.add(charmGem);
    charmGemGeo.dispose();

    // 10. Corrugated Kraft Cup Sleeve + Front & Back Badges (Structure Toggle)
    const sleeveBotY = L.cupBotY + L.cupH * 0.25;
    const sleeveTopY = L.cupBotY + L.cupH * 0.67;
    const sleeveMidY = (sleeveBotY + sleeveTopY) * 0.5;
    const rMid = evalCupR(sleeveMidY);

    if (hasKraftSleeve) {
        const rSlBot = evalCupR(sleeveBotY);
        const rSlTop = evalCupR(sleeveTopY);
        const sleeveGeo = makeLatheProfile([
            [rSlBot + 0.0015 * S, sleeveBotY], [rSlBot + 0.0085 * S, sleeveBotY],
            [rSlTop + 0.0085 * S, sleeveTopY], [rSlTop + 0.0015 * S, sleeveTopY],
            [rSlBot + 0.0015 * S, sleeveBotY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('boba_kraft_sleeve', sleeveGeo, matSleeve)));
        sleeveGeo.dispose();

        for (const [ri, yR, rBase] of [[1, sleeveBotY + 0.004 * S, rSlBot], [2, sleeveTopY - 0.004 * S, rSlTop]]) {
            const seamGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rBase + 0.007 * S, yR - 0.004 * S], [rBase + 0.0115 * S, yR - 0.002 * S],
                [rBase + 0.0115 * S, yR + 0.002 * S], [rBase + 0.007 * S, yR + 0.004 * S]
            ], 24));
            animGroup.add(makeMesh(`boba_sleeve_seam_${ri}`, seamGeo, matSleeve));
            seamGeo.dispose();
        }

        const frontBadgeGeo = makeRoundedBox(0.082 * S, 0.072 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const frontBadge = markNamedPart(makeMesh('boba_sleeve_front_badge', frontBadgeGeo, matBrass));
        frontBadge.position.set(0, sleeveMidY, rMid + 0.011 * S);
        frontBadge.rotation.x = -0.115;
        animGroup.add(frontBadge);
        frontBadgeGeo.dispose();

        mountSurfaceDecal('boba_front_logo_decal', frontBadge, decalFrontLogo, [0.072 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S
        });

        const backBadgeGeo = makeRoundedBox(0.074 * S, 0.062 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const backBadge = markNamedPart(makeMesh('boba_sleeve_back_ticket', backBadgeGeo, matSleeve));
        backBadge.position.set(0, sleeveMidY, -(rMid + 0.010 * S));
        backBadge.rotation.x = 0.115;
        animGroup.add(backBadge);
        backBadgeGeo.dispose();

        mountSurfaceDecal('boba_back_stamp_decal', backBadge, decalBackStamp, [0.066 * S, 0.054 * S], {
            face: '-z', surfaceOffset: 0.0045 * S
        });

        const clipGeo = makeRoundedBox(0.010 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4);
        for (const [ci, sgn] of [['l', 1], ['r', -1]]) {
            const clip = makeMesh(`boba_sleeve_brass_clip_${ci}`, clipGeo, matBrass);
            clip.position.set(sgn * (rMid + 0.010 * S), sleeveMidY, 0);
            clip.rotation.z = sgn * 0.115;
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const glowPinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const glowPin = makeMesh('boba_badge_night_pin', glowPinGeo, matNightCore);
        glowPin.position.set(0, sleeveMidY + 0.036 * S, rMid + 0.019 * S);
        animGroup.add(glowPin);
        glowPinGeo.dispose();
    } else {
        const stickerGeo = makeRoundedBox(0.076 * S, 0.064 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const sticker = markNamedPart(makeMesh('boba_cup_vinyl_badge', stickerGeo, matRimPlastic));
        sticker.position.set(0, sleeveMidY, rMid + 0.004 * S);
        sticker.rotation.x = -0.115;
        animGroup.add(sticker);
        stickerGeo.dispose();

        mountSurfaceDecal('boba_cup_logo_decal', sticker, decalFrontLogo, [0.068 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S
        });
    }

    addSocket('pickup_center', animGroup, [0, L.cupBotY + L.cupH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_boba_cup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
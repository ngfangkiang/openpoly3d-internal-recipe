// Asset: display_shelf | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique multi-tier retail display shelf with recessed lower double-door cabinet, prismatic slide drawer,
// glass-and-wood showcase tiers, under-shelf night LEDs, rear service panel, and optional header signboard.

export const meta = {
    id: 'display_shelf',
    name: 'Boutique Display Shelf',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['display_shelf', 'retail', 'shop', 'cabinet', 'furniture', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_boutique', options: ['oak_boutique', 'espresso_luxe', 'gallery_white'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Boutique Shelf',
            values: { colorway: 'oak_boutique', widthSpan: 1.20, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gallery Rack',
            values: { colorway: 'gallery_white', widthSpan: 0.90, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Espresso Showcase',
            values: { colorway: 'espresso_luxe', widthSpan: 1.50, shelfTiers: 4, hasHeaderSign: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Boutique Glow',
            values: { colorway: 'espresso_luxe', widthSpan: 1.35, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Open Tower',
            values: { colorway: 'gallery_white', widthSpan: 1.05, shelfTiers: 4, hasHeaderSign: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['retail_checkout_counter', 'glass_display_vitrine', 'boutique_clothing_rack', 'shop_promo_signboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_boutique', 'espresso_luxe', 'gallery_white'], 'oak_boutique');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_boutique: {
            wood: '#B07B4B', woodDark: '#7D512C', frame: '#2E343E', brass: '#D4A24C',
            liner: '#3B5C52', ceramicA: '#E8DFD1', ceramicB: '#C95A4B', ceramicC: '#3F6E8C',
            glass: '#A8DFF5', led: '#FFD27D', signBg: '#2A303A', signInk: '#F6E8C8'
        },
        espresso_luxe: {
            wood: '#563925', woodDark: '#3A2518', frame: '#23272F', brass: '#DFB056',
            liner: '#6B2C38', ceramicA: '#F4EDE0', ceramicB: '#D4A24C', ceramicC: '#496E62',
            glass: '#9CD4EC', led: '#FFAE42', signBg: '#1E2128', signInk: '#F2C96B'
        },
        gallery_white: {
            wood: '#E7E3DC', woodDark: '#C6BFAE', frame: '#4A5260', brass: '#C7A052',
            liner: '#365878', ceramicA: '#D97B59', ceramicB: '#4B8378', ceramicC: '#E3B959',
            glass: '#B8E5F8', led: '#FFF2C6', signBg: '#363E4A', signInk: '#FFFFFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_boutique;

    const cabW = widthSpan * S;
    const cabD = 0.44 * S;
    const legH = 0.13 * S;
    const cabH = 0.50 * S;
    const drawerBandH = 0.16 * S;
    const ledgeThick = 0.042 * S;
    const wallT = 0.036 * S;
    const backT = 0.028 * S;
    const tierStep = 0.29 * S;
    const towerH = (shelfTiers * 0.29 + 0.12) * S;
    const crownH = 0.052 * S;

    const baseY = legH;
    const cabCenterY = baseY + cabH * 0.5;
    const drawerCenterY = baseY + cabH + drawerBandH * 0.5;
    const ledgeY = baseY + cabH + drawerBandH + ledgeThick * 0.5;
    const ledgeTopY = ledgeY + ledgeThick * 0.5;
    const towerTopY = ledgeTopY + towerH;
    const crownTopY = towerTopY + crownH;

    const L = strictLayout({
        S, shelfTiers, hasHeaderSign,
        cabW, cabD, legH, cabH, drawerBandH, ledgeThick, wallT, backT,
        innerW: cabW - wallT * 2,
        towerW: cabW - 0.02 * S,
        towerD: cabD - 0.05 * S,
        tierStep, towerH, crownH,
        baseY, cabCenterY, drawerCenterY, ledgeY, ledgeTopY, towerTopY, crownTopY,
        doorW: (cabW - wallT * 2 - 0.012 * S) * 0.5,
        doorH: cabH - 0.024 * S,
        doorThick: 0.024 * S,
        doorHingeX: (cabW - wallT * 2) * 0.5 - 0.004 * S,
        drawerW: cabW - wallT * 2 - 0.016 * S,
        drawerH: drawerBandH - 0.026 * S,
        drawerD: cabD - backT - 0.04 * S,
        drawerStroke: 0.24 * S,
        signW: Math.min(cabW * 0.72, 0.92 * S),
        signH: 0.16 * S,
        topStackY: hasHeaderSign ? crownTopY + 0.24 * S : crownTopY,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shelf_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLiner = makeMat('mat_shelf_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramicA = makeMat('mat_prop_ceramic_a', 'primary_surface', {
        color: pal.ceramicA, roughness: 0.38, metalness: 0.04
    });
    const matCeramicB = makeMat('mat_prop_ceramic_b', 'cloth_accent', {
        color: pal.ceramicB, roughness: 0.42, metalness: 0.04
    });
    const matCeramicC = makeMat('mat_prop_ceramic_c', 'secondary_trim', {
        color: pal.ceramicC, roughness: 0.44, metalness: 0.05
    });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_shelf_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.04,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.55
    });

    const signDecalMat = makeCanvasDecal('decal_shelf_header', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.signInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 44px Georgia, serif';
        ctx.fillText('CURATED GOODS', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 20px sans-serif';
        ctx.fillText('BOUTIQUE COLLECTION', w * 0.5, h * 0.74, w - 72);
    }, {
        width: 512, height: 192, roughness: 0.36, metalness: 0.08,
        transparent: false,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.led, nightEmissiveIntensity: 0.32
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_boutique;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_liner) matByName.mat_shelf_liner.color.set(p.liner);
        if (matByName.mat_prop_ceramic_a) matByName.mat_prop_ceramic_a.color.set(p.ceramicA);
        if (matByName.mat_prop_ceramic_b) matByName.mat_prop_ceramic_b.color.set(p.ceramicB);
        if (matByName.mat_prop_ceramic_c) matByName.mat_prop_ceramic_c.color.set(p.ceramicC);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(p.led);
            setDayEmissive(matByName.mat_shelf_led, p.led, 0.18);
            setNightEmissive(matByName.mat_shelf_led, p.led, 1.55);
        }
    });

    const lowerParts = [];
    const upperParts = [];

    // 1. Turned Floor Legs & Continuous Apron Plinth
    const plinthFrame = markNamedPart(makeMesh('shelf_plinth_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, 0.042 * S, L.cabD - 0.04 * S, 0.008 * S, 2, L.smooth)), matWoodDark));
    plinthFrame.position.set(0, L.baseY - 0.016 * S, 0);
    animGroup.add(plinthFrame);
    lowerParts.push(plinthFrame);

    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.042 * S], [0.030 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.046 * S], [0, 0.046 * S]
    ], 10);
    const legOffX = L.cabW * 0.5 - 0.08 * S;
    const legOffZ = L.cabD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOffX;
            const lz = sz * legOffZ;
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
            lowerParts.push(leg);
        }
        makeStrutBetween(`shelf_leg_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, 0.055 * S, -legOffZ], [sx * legOffX, 0.055 * S, legOffZ],
            0.012 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }
    makeStrutBetween('shelf_leg_stretcher_rear',
        [-legOffX, 0.055 * S, -legOffZ], [legOffX, 0.055 * S, -legOffZ],
        0.012 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Hollow Recessed Cabinet Body + Interior Shelf
    const lowerCab = markNamedPart(makeMesh('shelf_lower_cabinet',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - L.backT, 0.008 * S, { upAxis: '+z' }), matWood));
    lowerCab.position.set(0, L.cabCenterY, 0);
    animGroup.add(lowerCab);
    lowerParts.push(lowerCab);

    const innerShelf = makeMesh('shelf_cabinet_inner_divider',
        makeRoundedBox(L.innerW - 0.006 * S, 0.022 * S, L.cabD - L.backT - 0.03 * S, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, L.cabCenterY, -0.005 * S);
    const innerLiner = makeMesh('shelf_cabinet_floor_liner',
        makeRoundedBox(L.innerW - 0.012 * S, 0.010 * S, L.cabD - L.backT - 0.04 * S, 0.004 * S, 1, 2.5), matLiner);
    innerLiner.position.set(0, L.baseY + L.wallT + 0.005 * S, -0.005 * S);
    animGroup.add(innerShelf, innerLiner);

    // Lower Double Doors (Outward +Z Swing)
    const doorFrontZ = L.cabD * 0.5 + 0.004 * S;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const openAngle = sgn * openAmount * 1.38;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup,
            [sgn * L.doorHingeX, L.cabCenterY, doorFrontZ], {
                role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
            }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });

        const doorPanel = markNamedPart(makeMesh(`shelf_door_${tag}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.042 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(-sgn * L.doorW * 0.5, 0, L.doorThick * 0.5);
        const doorInlay = makeMesh(`shelf_door_inlay_${tag}`,
            makeRoundedBox(L.doorW - 0.095 * S, L.doorH - 0.095 * S, 0.006 * S, 0.003 * S, 1, 2.5), matWoodDark);
        doorInlay.position.set(-sgn * L.doorW * 0.5, 0, L.doorThick - 0.008 * S);

        const pullX = -sgn * (L.doorW - 0.042 * S);
        const doorPull = makeMesh(`shelf_door_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass);
        doorPull.position.set(pullX, 0.02 * S, L.doorThick + 0.012 * S);
        doorOff.add(doorPanel, doorInlay, doorPull);

        for (const hy of [-0.14 * S, 0.14 * S]) {
            const hinge = makeMesh(`shelf_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.016 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
            hinge.position.set(-sgn * 0.006 * S, hy, L.doorThick * 0.35);
            doorOff.add(hinge);
        }
    }

    // 3. Mid-Level Drawer Housing & Prismatic Slide Drawer
    const drawerHousing = markNamedPart(makeMesh('shelf_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerBandH, L.cabD, L.wallT, L.cabD - L.backT, 0.007 * S, { upAxis: '+z' }), matWood));
    drawerHousing.position.set(0, L.drawerCenterY, 0);
    animGroup.add(drawerHousing);
    lowerParts.push(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup,
        [0, L.drawerCenterY, L.cabD * 0.5 - 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_mid_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerVelvet = makeMesh('shelf_drawer_liner',
        makeRoundedBox(L.drawerW - 0.048 * S, 0.008 * S, L.drawerD - 0.048 * S, 0.003 * S, 1, 2.5), matLiner);
    drawerVelvet.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
    const drawerFront = makeMesh('shelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerVelvet, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`shelf_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
        pull.position.set(sgn * L.drawerW * 0.26, 0, 0.028 * S);
        drawerOff.add(pull);
    }

    // Overhanging Mid Counter Ledge
    const midLedge = markNamedPart(makeMesh('shelf_counter_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.040 * S, L.ledgeThick, L.cabD + 0.036 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    midLedge.position.set(0, L.ledgeY, 0.008 * S);
    animGroup.add(midLedge);
    lowerParts.push(midLedge);

    // 4. Upper Multi-Tier Showcase Tower
    const towerZ = -0.025 * S;
    const towerCenterY = L.ledgeTopY + L.towerH * 0.5;
    const towerBack = markNamedPart(makeMesh('shelf_tower_backboard',
        makeRecessedPanel(L.towerW, L.towerH, L.backT + 0.022 * S, 0.048 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    towerBack.position.set(0, towerCenterY, towerZ - L.towerD * 0.5 + (L.backT + 0.022 * S) * 0.5);
    animGroup.add(towerBack);
    upperParts.push(towerBack);

    const stileW = 0.042 * S;
    const stileX = L.towerW * 0.5 - stileW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`shelf_side_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.towerH + 0.012 * S, L.towerD, 0.009 * S, 2, L.smooth)), matWood));
        stile.position.set(sgn * stileX, towerCenterY, towerZ);
        animGroup.add(stile);
        upperParts.push(stile);

        makeStrutBetween(`shelf_front_rod_${tag}`,
            [sgn * (stileX - 0.006 * S), L.ledgeTopY, towerZ + L.towerD * 0.5 - 0.024 * S],
            [sgn * (stileX - 0.006 * S), L.towerTopY, towerZ + L.towerD * 0.5 - 0.024 * S],
            0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }

    // Build Dynamic Shelf Tiers + Under-Shelf LEDs + Curated Merchandising Props
    const deckW = L.towerW - stileW * 2 - 0.004 * S;
    const deckD = L.towerD - 0.068 * S;
    const deckZ = towerZ + 0.014 * S;

    const vaseGeoA = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.056 * S, 0.055 * S], [0.048 * S, 0.115 * S],
        [0.024 * S, 0.150 * S], [0.030 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    const vaseGeoB = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.062 * S, 0.040 * S], [0.050 * S, 0.095 * S],
        [0.032 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.068 * S, 0.034 * S], [0.064 * S, 0.064 * S], [0, 0.064 * S]
    ], 12);

    for (let i = 0; i < L.shelfTiers; i++) {
        const tierY = L.ledgeTopY + (i + 1) * L.tierStep - 0.02 * S;
        const railH = 0.028 * S;

        const frontLip = markNamedPart(makeMesh(`shelf_tier_${i + 1}_front_lip`,
            bakeConvexEdgeHighlight(makeRoundedBox(deckW + 0.016 * S, railH, 0.030 * S, 0.006 * S, 2, 2.5)), matWoodDark));
        frontLip.position.set(0, tierY, deckZ + deckD * 0.5 - 0.015 * S);
        const rearLip = makeMesh(`shelf_tier_${i + 1}_rear_lip`,
            makeRoundedBox(deckW + 0.016 * S, railH, 0.024 * S, 0.005 * S, 1, 2.5), matWoodDark);
        rearLip.position.set(0, tierY, deckZ - deckD * 0.5 + 0.012 * S);

        const glassDeck = markNamedPart(makeMesh(`shelf_tier_${i + 1}_glass`,
            makeRoundedBox(deckW, 0.014 * S, deckD - 0.042 * S, 0.004 * S, 1, 2.6), matGlass, false));
        glassDeck.position.set(0, tierY + 0.004 * S, deckZ);

        const ledStrip = makeMesh(`shelf_tier_${i + 1}_led`,
            makeRoundedBox(deckW * 0.84, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLed, false);
        ledStrip.position.set(0, tierY - railH * 0.5 - 0.003 * S, deckZ + deckD * 0.5 - 0.042 * S);

        const tagHolder = makeMesh(`shelf_tier_${i + 1}_tag`,
            makeRoundedBox(0.09 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.4), matBrass);
        tagHolder.position.set((i % 2 === 0 ? -1 : 1) * deckW * 0.28, tierY, deckZ + deckD * 0.5 + 0.004 * S);

        animGroup.add(frontLip, rearLip, glassDeck, ledStrip, tagHolder);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`shelf_tier_${i + 1}_guard_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (deckW * 0.5 - 0.008 * S), tierY + 0.048 * S, deckZ - deckD * 0.42],
                [sgn * (deckW * 0.5 - 0.008 * S), tierY + 0.048 * S, deckZ + deckD * 0.42],
                0.0055 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        }

        // Curated Boutique Display Items Seated Directly on Shelf Deck
        const deckTopY = tierY + 0.011 * S;
        const propYaw = (rand() - 0.5) * 0.14;
        if (i % 3 === 0) {
            const vase = makeMesh(`shelf_prop_vase_${i + 1}`, vaseGeoA, matCeramicA);
            vase.position.set(-deckW * 0.28, deckTopY - 0.002 * S, deckZ - 0.01 * S);
            const boxA = makeMesh(`shelf_prop_box_${i + 1}_a`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.13 * S, 0.009 * S, 2, 2.5)), matCeramicB);
            boxA.position.set(deckW * 0.22, deckTopY + 0.032 * S, deckZ + 0.01 * S);
            boxA.rotation.y = propYaw;
            const boxB = makeMesh(`shelf_prop_box_${i + 1}_b`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.052 * S, 0.10 * S, 0.008 * S, 2, 2.5)), matCeramicC);
            boxB.position.set(deckW * 0.23, deckTopY + 0.088 * S, deckZ + 0.005 * S);
            boxB.rotation.y = -propYaw * 1.4;
            animGroup.add(vase, boxA, boxB);
        } else if (i % 3 === 1) {
            const bowl = makeMesh(`shelf_prop_bowl_${i + 1}`, bowlGeo, matCeramicC);
            bowl.position.set(deckW * 0.26, deckTopY - 0.002 * S, deckZ);
            for (let b = 0; b < 3; b++) {
                const book = makeMesh(`shelf_prop_book_${i + 1}_${b}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, (0.145 - b * 0.012) * S, 0.13 * S, 0.005 * S, 1, 2.5)),
                    b === 1 ? matCeramicB : matCeramicA);
                book.position.set(-deckW * 0.30 + b * 0.038 * S, deckTopY + (0.072 - b * 0.006) * S, deckZ - 0.01 * S);
                book.rotation.z = b === 2 ? -0.09 : 0;
                animGroup.add(book);
            }
            animGroup.add(bowl);
        } else {
            const jar = makeMesh(`shelf_prop_jar_${i + 1}`, vaseGeoB, matCeramicB);
            jar.position.set(deckW * 0.24, deckTopY - 0.002 * S, deckZ - 0.01 * S);
            const riser = makeMesh(`shelf_prop_riser_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.14 * S, 0.007 * S, 2, 2.5)), matLiner);
            riser.position.set(-deckW * 0.22, deckTopY + 0.016 * S, deckZ);
            const orb = makeMesh(`shelf_prop_orb_${i + 1}`, new THREE.SphereGeometry(0.042 * S, 12, 10), matBrass);
            orb.position.set(-deckW * 0.22, deckTopY + 0.072 * S, deckZ);
            animGroup.add(jar, riser, orb);
        }

        addSocket(`shelf_slot_${i + 1}`, animGroup, [0, deckTopY, deckZ], [0, 0, 0], {
            accepts: ['prop_small', 'pickup', 'tome']
        });
    }
    vaseGeoA.dispose();
    vaseGeoB.dispose();
    bowlGeo.dispose();

    // 5. Stepped Crown Cornice + Top Accent LED
    const crownCap = markNamedPart(makeMesh('shelf_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.crownH, L.towerD + 0.048 * S, 0.013 * S, 2, L.smooth)), matWoodDark));
    crownCap.position.set(0, L.towerTopY + L.crownH * 0.5, towerZ + 0.008 * S);
    const crownLed = makeMesh('shelf_crown_led',
        makeRoundedBox(deckW * 0.84, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLed, false);
    crownLed.position.set(0, L.towerTopY - 0.004 * S, deckZ + deckD * 0.5 - 0.042 * S);
    animGroup.add(crownCap, crownLed);
    upperParts.push(crownCap);

    // Optional Boutique Header Signboard
    if (L.hasHeaderSign) {
        const signY = L.crownTopY + 0.07 * S + L.signH * 0.5;
        const signZ = towerZ + 0.04 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`shelf_sign_stanchion_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.signW * 0.34, L.crownTopY - 0.01 * S, signZ],
                [sgn * L.signW * 0.34, signY - L.signH * 0.42, signZ],
                0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }
        const signFrame = markNamedPart(makeMesh('shelf_header_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.032 * S, L.signH + 0.028 * S, 0.036 * S, 0.009 * S, 2, L.smooth)), matFrame));
        signFrame.position.set(0, signY, signZ);
        const signPlaque = makeMesh('shelf_header_sign_plaque',
            makeRoundedBox(L.signW, L.signH, 0.016 * S, 0.004 * S, 1, 2.5), matWoodDark);
        signPlaque.position.set(0, signY, signZ + 0.016 * S);
        animGroup.add(signFrame, signPlaque);
        upperParts.push(signFrame);

        mountSurfaceDecal('shelf_header_sign_decal', signPlaque, signDecalMat,
            [L.signW * 0.96, L.signH * 0.94], { face: '+z', surfaceOffset: 0.0045 });
    }

    // 6. Rear Architectural Detailing (Back 3/4 Polish: Recessed Panel, Cable Channel, Louvers)
    const rearLowerPanel = markNamedPart(makeMesh('shelf_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.12 * S, L.cabH + L.drawerBandH - 0.08 * S, 0.022 * S, 0.040 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark));
    rearLowerPanel.position.set(0, L.baseY + (L.cabH + L.drawerBandH) * 0.5, -L.cabD * 0.5 - 0.006 * S);
    const rearCableChannel = makeMesh('shelf_rear_cable_channel',
        makeRoundedBox(0.056 * S, L.towerH * 0.86, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
    rearCableChannel.position.set(0, towerCenterY, towerZ - L.towerD * 0.5 - 0.010 * S);
    animGroup.add(rearLowerPanel, rearCableChannel);

    for (const ly of [-0.04 * S, 0.0, 0.04 * S]) {
        const louver = makeMesh(`shelf_rear_louver_${ly < 0 ? 'b' : ly > 0 ? 't' : 'm'}`,
            makeRoundedBox(L.cabW * 0.34, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
        louver.position.set(0, L.baseY + 0.22 * S + ly, -L.cabD * 0.5 - 0.018 * S);
        animGroup.add(louver);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.topStackY, towerZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(lowerParts, { name: 'col_shelf_lower', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperParts, { name: 'col_shelf_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
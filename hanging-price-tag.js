// Asset: hanging_price_tag | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'hanging_price_tag',
    name: 'Hanging Price Tag',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'retail_tag', 'pendulum_swing'],
    sceneTags: ['ecommerce', 'retail', 'price_tag', 'sale', 'discount', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_crimson', options: ['boutique_crimson', 'obsidian_luxe', 'kraft_artisan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.095, min: 0.075, max: 0.135, step: 0.02 },
        hasSecondaryTag: { type: 'boolean', group: 'structure', default: true },
        hasRibbonSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Boutique Sale Tag',
            values: { colorway: 'boutique_crimson', accentColor: '', extrudeDepth: 0.095, hasSecondaryTag: true, hasRibbonSeal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Kraft Label',
            values: { colorway: 'kraft_artisan', accentColor: '', extrudeDepth: 0.075, hasSecondaryTag: false, hasRibbonSeal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Luxe VIP Tag',
            values: { colorway: 'obsidian_luxe', accentColor: '', extrudeDepth: 0.135, hasSecondaryTag: true, hasRibbonSeal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Neon Flash Deal Tag',
            values: { colorway: 'obsidian_luxe', accentColor: '#FF3B6B', extrudeDepth: 0.115, hasSecondaryTag: true, hasRibbonSeal: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Boutique Tag',
            values: { colorway: 'boutique_crimson', accentColor: '#D4A24C', extrudeDepth: 0.095, hasSecondaryTag: false, hasRibbonSeal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['boutique_shopping_bag', 'flash_sale_badge_icon', 'barcode_hand_scanner', 'gift_box_ribbon_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSkinnedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_crimson', 'obsidian_luxe', 'kraft_artisan'], 'boutique_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.075, 0.135, 0.095);
    const hasSecondaryTag = options.hasSecondaryTag !== undefined ? Boolean(options.hasSecondaryTag) : true;
    const hasRibbonSeal = options.hasRibbonSeal !== undefined ? Boolean(options.hasRibbonSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasSecondaryTag, hasRibbonSeal, nightMode, scale: S });

    const PALETTES = {
        boutique_crimson: {
            tag: '#C93B4B',
            miniTag: '#FFF6E5',
            metal: '#D4A24C',
            plinth: '#262B35',
            pad: '#3B4250',
            cord: '#F5E6D3',
            ribbon: '#9E2332',
            seal: '#D4A24C',
            glow: '#FF9E2C',
            cardBg: '#FFF8EE',
            cardInk: '#221C1E',
            cardAccent: '#C93B4B',
            priceText: '$49.99',
            promoText: '-30%'
        },
        obsidian_luxe: {
            tag: '#252A34',
            miniTag: '#D4A24C',
            metal: '#D4A24C',
            plinth: '#1A1E26',
            pad: '#2D3442',
            cord: '#C9B38C',
            ribbon: '#2F6FD6',
            seal: '#B8C4D0',
            glow: '#00E5FF',
            cardBg: '#161B24',
            cardInk: '#F4F7FA',
            cardAccent: '#D4A24C',
            priceText: '$199',
            promoText: 'VIP'
        },
        kraft_artisan: {
            tag: '#C49A6C',
            miniTag: '#3B8C5A',
            metal: '#B88940',
            plinth: '#4A3423',
            pad: '#6E4726',
            cord: '#E8D8BE',
            ribbon: '#3B8C5A',
            seal: '#C93B4B',
            glow: '#FF9E2C',
            cardBg: '#F6EBD8',
            cardInk: '#3A281A',
            cardAccent: '#3B8C5A',
            priceText: '$24.50',
            promoText: 'ECO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.14 * S,
        plinthD: 0.50 * S,
        standZ: -0.15 * S,
        hookPeakY: 1.24 * S,
        hangY: 1.09 * S,
        cordDrop: 0.14 * S,
        tagW: 0.52 * S,
        tagH: 0.74 * S,
        tagD: extrudeDepth * S,
        miniW: 0.25 * S,
        miniH: 0.34 * S,
        miniD: Math.max(0.042, extrudeDepth * 0.56) * S,
        rHook: 0.020 * S,
        rCord: 0.011 * S,
        rGrommet: 0.048 * S,
        rSeal: 0.068 * S,
        rGem: 0.044 * S
    });

    const matTagBody = makeMat('mat_tag_body', 'primary_surface', {
        color: pal.tag, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMiniTag = makeMat('mat_mini_tag', 'primary_surface', {
        color: pal.miniTag, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.40
    });
    const matMetal = makeMat('mat_tag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_tag_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matPad = makeMat('mat_tag_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_tag_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_tag_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.56, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matSeal = makeMat('mat_tag_seal', 'metal_hardware', {
        color: pal.seal, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_tag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tag_body) matByName.mat_tag_body.color.set(p.tag);
        if (matByName.mat_mini_tag) matByName.mat_mini_tag.color.set(p.miniTag);
        if (matByName.mat_tag_metal) matByName.mat_tag_metal.color.set(p.metal);
        if (matByName.mat_tag_plinth) matByName.mat_tag_plinth.color.set(p.plinth);
        if (matByName.mat_tag_pad) matByName.mat_tag_pad.color.set(p.pad);
        if (matByName.mat_tag_cord) matByName.mat_tag_cord.color.set(p.cord);
        if (matByName.mat_tag_ribbon) matByName.mat_tag_ribbon.color.set(p.ribbon);
        if (matByName.mat_tag_seal) matByName.mat_tag_seal.color.set(p.seal);
        if (matByName.mat_tag_glow) {
            matByName.mat_tag_glow.color.set(g);
            setDayEmissive(matByName.mat_tag_glow, g, 0.32);
            setNightEmissive(matByName.mat_tag_glow, g, 1.55);
        }
    });

    // 1. Grounded Showcase Plinth, Feet & Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = makeMesh(
        'showcase_plinth_pad',
        makeRoundedBox(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.80, 0.010 * S, 2, roleProfile.smoothness),
        matPad
    );
    plinthPad.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthPad);

    const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_tag_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPECIAL OFFER', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaqueDecal, [0.27 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted Brass Swan-Neck Display Stand
    const baseCollar = makeMesh(
        'stand_base_collar',
        makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.090 * S, 0.022 * S],
            [0.056 * S, 0.052 * S],
            [0.036 * S, 0.068 * S],
            [0, 0.068 * S]
        ], 18),
        matMetal
    );
    baseCollar.position.set(0, L.plinthH + 0.004 * S, L.standZ);
    animGroup.add(baseCollar);

    const baseRing = makeMesh('stand_base_ring', new THREE.TorusGeometry(0.062 * S, 0.012 * S, 8, 18), matPlinth);
    baseRing.rotation.x = Math.PI * 0.5;
    baseRing.position.set(0, L.plinthH + 0.036 * S, L.standZ);
    animGroup.add(baseRing);

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`stand_base_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        rivet.position.set(sx * 0.068 * S, L.plinthH + 0.026 * S, L.standZ + 0.018 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const hookPts = [
        [0, L.plinthH + 0.02 * S, L.standZ],
        [0, 0.58 * S, L.standZ],
        [0, 1.04 * S, L.standZ],
        [0, L.hookPeakY, L.standZ * 0.42],
        [0, L.hookPeakY + 0.015 * S, 0.018 * S],
        [0, L.hangY + 0.045 * S, 0.036 * S],
        [0, L.hangY, 0],
        [0, L.hangY + 0.022 * S, -0.024 * S]
    ];
    const hookArm = markNamedPart(makeMesh(
        'stand_hook_arm',
        makeTaperedTube(hookPts, [L.rHook * 1.25, L.rHook * 1.12, L.rHook, L.rHook * 0.92, L.rHook * 0.85, L.rHook * 0.82, L.rHook * 0.80, L.rHook * 0.72], 28, 12, { capEnds: true }),
        matMetal
    ));
    animGroup.add(hookArm);

    const midCollar = makeMesh('stand_mid_collar', makeRoundedBox(0.062 * S, 0.048 * S, 0.062 * S, 0.014 * S, 2, 2.5), matPlinth);
    midCollar.position.set(0, 0.56 * S, L.standZ);
    animGroup.add(midCollar);

    const hookFinial = makeMesh('stand_hook_finial', new THREE.SphereGeometry(0.024 * S, 10, 8), matMetal);
    hookFinial.position.set(0, L.hangY + 0.026 * S, -0.026 * S);
    animGroup.add(hookFinial);

    // 3. Zeroed Pendulum Pivot & Hanging Cord Loop
    const tagSwingPivot = markNamedPart(mountPivotAtLocal('tag_swing_pivot', animGroup, [0, L.hangY, 0], {
        role: 'pendulum_swing',
        order: 'XYZ',
        axes: ['z', 'x'],
        limitsDeg: { z: [-28, 28], x: [-18, 18] },
        idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
    }));

    const cordPts = [
        [0, -L.cordDrop + 0.008 * S, L.tagD * 0.42],
        [0.016 * S, -L.cordDrop * 0.52, 0.022 * S],
        [0.012 * S, 0.014 * S, 0.014 * S],
        [0, 0.022 * S, 0],
        [-0.012 * S, 0.014 * S, -0.014 * S],
        [-0.016 * S, -L.cordDrop * 0.52, -0.022 * S],
        [0, -L.cordDrop + 0.008 * S, -L.tagD * 0.42]
    ];
    const cordLoop = markNamedPart(makeMesh(
        'tag_cord_loop',
        makeTaperedTube(cordPts, L.rCord, 24, 10, { capEnds: true }),
        matCord
    ));
    tagSwingPivot.add(cordLoop);

    const cordClasp = makeMesh(
        'tag_cord_clasp',
        makeRoundedBox(0.044 * S, 0.040 * S, 0.056 * S, 0.012 * S, 2, 2.5),
        matMetal
    );
    cordClasp.position.set(0, -L.cordDrop * 0.46, 0);
    tagSwingPivot.add(cordClasp);

    // 4. Hero Price Tag Body (Chamfered Lug Silhouette + Grommet + Dual-Side Recesses)
    const tagCenterY = -L.cordDrop - L.tagH * 0.36;
    const hw = L.tagW * 0.5;
    const hh = L.tagH * 0.5;
    const shoulderY = hh - 0.14 * S;
    const topHalfW = hw * 0.46;
    const tagOutline = [
        [-hw, -hh],
        [hw, -hh],
        [hw, shoulderY],
        [topHalfW, hh],
        [-topHalfW, hh],
        [-hw, shoulderY]
    ];
    const tagGeo = makeBeveledExtrude(tagOutline, L.tagD, 0.018 * S, {
        axis: 'z', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 3
    });
    const tagBody = markNamedPart(makeMesh('tag_body_main', tagGeo, matTagBody));
    tagBody.position.set(0, tagCenterY, 0);
    tagSwingPivot.add(tagBody);

    const grommetY = -L.cordDrop;
    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.016 * S, 10, 20);
    const grommetFront = makeMesh('tag_grommet_front', grommetGeo, matMetal);
    grommetFront.position.set(0, grommetY, L.tagD * 0.5 + 0.005 * S);
    const grommetRear = makeMesh('tag_grommet_rear', grommetGeo, matMetal);
    grommetRear.position.set(0, grommetY, -L.tagD * 0.5 - 0.005 * S);
    grommetGeo.dispose();

    const grommetBore = makeMesh(
        'tag_grommet_bore',
        new THREE.CylinderGeometry(L.rGrommet * 0.88, L.rGrommet * 0.88, L.tagD + 0.014 * S, 16),
        matPlinth
    );
    grommetBore.rotation.x = Math.PI * 0.5;
    grommetBore.position.set(0, grommetY, 0);
    tagSwingPivot.add(grommetFront, grommetRear, grommetBore);

    // Front Recessed Display Frame & 512px Price Card Decal
    const frontRecessY = tagCenterY - 0.045 * S;
    const recessW = L.tagW * 0.80;
    const recessH = L.tagH * 0.62;
    const frontRecess = makeMesh(
        'tag_front_recess',
        makeRecessedPanel(recessW, recessH, 0.032 * S, 0.024 * S, 0.018 * S, 0.006 * S),
        matMetal
    );
    frontRecess.position.set(0, frontRecessY, L.tagD * 0.5 + 0.002 * S);
    tagSwingPivot.add(frontRecess);

    const frontPlate = makeMesh(
        'tag_front_plate',
        makeRoundedBox(recessW * 0.88, recessH * 0.88, 0.012 * S, 0.004 * S, 2, 2.4),
        matPad
    );
    frontPlate.position.set(0, frontRecessY, L.tagD * 0.5 + 0.004 * S);
    tagSwingPivot.add(frontPlate);

    const matPriceFront = makeCanvasDecal('mat_price_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cardBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cardAccent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = pal.cardAccent;
        ctx2d.fillRect(96, 56, w - 192, 74);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SALE', w * 0.5, 95, w - 220);

        ctx2d.fillStyle = pal.cardInk;
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.fillText(pal.priceText, w * 0.5, h * 0.50, w - 80);

        ctx2d.strokeStyle = pal.cardAccent;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(72, h * 0.69);
        ctx2d.lineTo(w - 72, h * 0.69);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.cardInk;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('LIMITED EDITION', w * 0.5, h * 0.81, w - 96);
    }, {
        width: 512, height: 512,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });
    mountSurfaceDecal('tag_front_decal', frontPlate, matPriceFront, [recessW * 0.84, recessH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tagSwingPivot
    });

    // Rear Recessed Barcode Panel (BACK 3/4 Polish)
    const rearRecess = makeMesh(
        'tag_rear_recess',
        makeRecessedPanel(recessW * 0.92, recessH * 0.84, 0.028 * S, 0.022 * S, 0.016 * S, 0.005 * S),
        matMetal
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, frontRecessY, -L.tagD * 0.5 - 0.002 * S);
    tagSwingPivot.add(rearRecess);

    const rearPlate = makeMesh(
        'tag_rear_plate',
        makeRoundedBox(recessW * 0.80, recessH * 0.74, 0.012 * S, 0.004 * S, 2, 2.4),
        matPad
    );
    rearPlate.position.set(0, frontRecessY, -L.tagD * 0.5 - 0.004 * S);
    tagSwingPivot.add(rearPlate);

    const matBarcodeRear = makeCanvasDecal('mat_price_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F3EA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F38';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = '#22262E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AUTHENTIC ITEM', w * 0.5, 74, w - 80);

        const barWidths = [10, 4, 16, 6, 8, 14, 4, 12, 6, 18, 4, 8, 12, 6, 14, 4, 10, 8, 14, 6];
        let bx = 64;
        for (let i = 0; i < barWidths.length; i++) {
            const bw = barWidths[i];
            if (i % 2 === 0) {
                ctx2d.fillStyle = '#181B22';
                ctx2d.fillRect(bx, 132, bw, 230);
            }
            bx += bw + 8;
        }
        ctx2d.fillStyle = '#22262E';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('SKU OP3D-0942', w * 0.5, 424, w - 80);
    }, { width: 512, height: 512, roughness: 0.65 });
    mountSurfaceDecal('tag_rear_decal', rearPlate, matBarcodeRear, [recessW * 0.76, recessH * 0.70], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: tagSwingPivot
    });

    // Bottom Bumper Trim, Corner Studs & Spinning Promo Core Gem
    const bottomTrim = makeMesh(
        'tag_bottom_trim',
        makeRoundedBox(L.tagW * 0.92, 0.036 * S, L.tagD + 0.016 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    bottomTrim.position.set(0, tagCenterY - hh + 0.012 * S, 0);
    tagSwingPivot.add(bottomTrim);

    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`tag_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matMetal);
        stud.position.set(sx * (hw - 0.048 * S), tagCenterY - hh + 0.048 * S, L.tagD * 0.5 + 0.006 * S);
        tagSwingPivot.add(stud);
    }
    studGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tagSwingPivot, [hw * 0.58, tagCenterY + hh - 0.14 * S, L.tagD * 0.5 + 0.034 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('tag_promo_gem', gemGeo, matGlow, false));

    // 5. Optional Structure Knob 1: Layered Secondary Discount Mini-Tag
    if (hasSecondaryTag) {
        const miniOffset = makeOffsetGroup(tagSwingPivot, 'secondary_tag_offset', {
            rot: [0, 0.14, 0.24],
            pos: [0.06 * S, grommetY, L.tagD * 0.5 + L.miniD * 0.5 + 0.024 * S]
        });
        const mhw = L.miniW * 0.5;
        const mhh = L.miniH * 0.5;
        const miniOutline = [
            [-mhw, -mhh],
            [mhw, -mhh],
            [mhw, mhh - 0.065 * S],
            [mhw * 0.45, mhh],
            [-mhw * 0.45, mhh],
            [-mhw, mhh - 0.065 * S]
        ];
        const miniBody = markNamedPart(makeMesh(
            'secondary_mini_tag',
            makeBeveledExtrude(miniOutline, L.miniD, 0.012 * S, { axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2 }),
            matMiniTag
        ));
        miniBody.position.set(0, -mhh - 0.015 * S, 0);
        miniOffset.add(miniBody);

        const miniGrommet = makeMesh('secondary_mini_grommet', new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 16), matMetal);
        miniGrommet.position.set(0, -0.042 * S, L.miniD * 0.5 + 0.004 * S);
        miniOffset.add(miniGrommet);

        const miniCord = makeMesh(
            'secondary_mini_cord',
            makeTaperedTube([
                [-0.06 * S, 0.006 * S, -L.tagD * 0.25],
                [-0.02 * S, 0.004 * S, -0.010 * S],
                [0, -0.036 * S, 0.004 * S]
            ], L.rCord * 0.78, 12, 8, { capEnds: true }),
            matCord
        );
        miniOffset.add(miniCord);

        const matMiniDecal = makeCanvasDecal('mat_mini_promo_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.cardAccent;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 92px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.promoText, w * 0.5, h * 0.54, w - 48);
        }, {
            width: 256, height: 256,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
            nightUseAccent: true
        });
        mountSurfaceDecal('secondary_mini_decal', miniBody, matMiniDecal, [L.miniW * 0.74, L.miniH * 0.56], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.025 * S], parent: miniOffset
        });
    }

    // 6. Optional Structure Knob 2: Embossed Foil Seal & Skinned Satin Ribbon Tail
    if (hasRibbonSeal) {
        const sealX = -hw * 0.58;
        const sealY = tagCenterY - hh + 0.13 * S;
        const sealDisc = markNamedPart(makeMesh(
            'tag_wax_seal_disc',
            makeLatheProfile([
                [0, 0],
                [L.rSeal, 0],
                [L.rSeal * 0.96, 0.016 * S],
                [L.rSeal * 0.78, 0.022 * S],
                [0, 0.020 * S]
            ], 18),
            matSeal
        ));
        sealDisc.rotation.x = Math.PI * 0.5;
        sealDisc.position.set(sealX, sealY, L.tagD * 0.5 + 0.004 * S);
        tagSwingPivot.add(sealDisc);

        const sealRim = makeMesh('tag_wax_seal_rim', new THREE.TorusGeometry(L.rSeal * 0.84, 0.011 * S, 8, 18), matMetal);
        sealRim.position.set(sealX, sealY, L.tagD * 0.5 + 0.020 * S);
        tagSwingPivot.add(sealRim);

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', tagSwingPivot, [sealX, sealY - L.rSeal * 0.55, L.tagD * 0.5 + 0.010 * S], {
            role: 'cloth_chain',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        makeSkinnedTube('tag_ribbon_tail', [
            [0, 0, 0],
            [-0.014 * S, -0.075 * S, 0.010 * S],
            [-0.026 * S, -0.155 * S, 0.004 * S],
            [-0.018 * S, -0.225 * S, -0.006 * S]
        ], [0.020 * S, 0.022 * S, 0.024 * S, 0.016 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
    }

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.hookPeakY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tagBody, { name: 'col_price_tag_main', type: 'box', parentNode: tagSwingPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
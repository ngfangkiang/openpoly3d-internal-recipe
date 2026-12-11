// Asset: shopkeeper_caravan | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Stylized merchant caravan with steerable spoked wheels, fold-out shop awning, interior wares & night lanterns.

export const meta = {
    id: 'shopkeeper_caravan',
    name: 'Shopkeeper Caravan',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'merchant_shop', 'openable_awning', 'openable_doors'],
    sceneTags: ['vehicle', 'caravan', 'wagon', 'merchant', 'shop', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'guild_crimson', options: ['guild_crimson', 'emerald_alchemist', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caravanLength: { type: 'number', group: 'proportion', default: 3.85, min: 3.45, max: 4.35, step: 0.15 },
        hasSideAwning: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Merchant', values: { colorway: 'guild_crimson', accentColor: '', caravanLength: 3.85, hasSideAwning: true, openAmount: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel Wagon', values: { colorway: 'emerald_alchemist', accentColor: '', caravanLength: 3.45, hasSideAwning: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Bazaar Open', values: { colorway: 'royal_cobalt', accentColor: '', caravanLength: 4.35, hasSideAwning: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Alchemist', values: { colorway: 'emerald_alchemist', accentColor: '#00E5FF', caravanLength: 3.95, hasSideAwning: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Closed Caravan', values: { colorway: 'royal_cobalt', accentColor: '#FFBE3B', caravanLength: 4.15, hasSideAwning: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['merchant_pack_mule', 'market_potion_crate', 'roadside_lantern_post', 'cobblestone_trade_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['guild_crimson', 'emerald_alchemist', 'royal_cobalt'], 'guild_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caravanLength = clamp(options.caravanLength, 3.45, 4.35, 3.85);
    const hasSideAwning = options.hasSideAwning !== undefined ? Boolean(options.hasSideAwning) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, caravanLength, hasSideAwning, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        guild_crimson: {
            wood: '#94623B', trim: '#593720', canvas: '#BA3440', stripe: '#F4E8D1',
            brass: '#D4A24C', iron: '#353B44', leather: '#633B22', glow: '#FF9E2C', potionA: '#E63956', potionB: '#2FB5E8'
        },
        emerald_alchemist: {
            wood: '#885835', trim: '#4A2D1A', canvas: '#2D7B52', stripe: '#EFE5CE',
            brass: '#CFA048', iron: '#2E343C', leather: '#52341F', glow: '#00E5FF', potionA: '#3CE68A', potionB: '#B84DFF'
        },
        royal_cobalt: {
            wood: '#9F6E41', trim: '#54341F', canvas: '#2F62AB', stripe: '#F3EDE0',
            brass: '#DCAD52', iron: '#39404A', leather: '#5C3822', glow: '#FFBE3B', potionA: '#4A9EFF', potionB: '#FF6B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.guild_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: caravanLength * S,
        cabinLen: (caravanLength - 1.10) * S,
        cabinW: 1.72 * S,
        cabinHalfW: 0.86 * S,
        deckW: 1.62 * S,
        rWheel: 0.42 * S,
        tireW: 0.14 * S,
        trackHalfW: 0.89 * S,
        undercarriageHalfW: 0.56 * S,
        bedBotY: 0.90 * S,
        bedTopY: 1.00 * S,
        wallH: 1.04 * S,
        eaveY: 2.04 * S,
        roofPeakY: 2.60 * S,
        cabinRearZ: -(caravanLength * 0.5 - 0.18) * S,
        cabinFrontZ: (caravanLength * 0.5 - 0.92) * S,
        deckFrontZ: (caravanLength * 0.5 - 0.04) * S,
        frontAxleZ: (caravanLength * 0.5 - 0.72) * S,
        rearAxleZ: -(caravanLength * 0.5 - 0.82) * S,
        shopWinZ: -(0.16) * S,
        shopWinLen: Math.min(1.38, (caravanLength - 1.10) * 0.52) * S,
        shopSillY: 1.38 * S,
        shopTopY: 1.94 * S,
        rChimney: 0.068 * S,
        rLantern: 0.075 * S
    });

    const matWood = makeMat('mat_caravan_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matTrim = makeMat('mat_caravan_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'wood' });
    const matCanvas = makeMat('mat_caravan_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_caravan_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_caravan_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal' });
    const matIron = makeMat('mat_caravan_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal' });
    const matLeather = makeMat('mat_caravan_leather', 'secondary_trim', { color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_caravan_glass', 'glass_clear', { color: '#9AD8F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matPotionA = makeMat('mat_potion_a', 'primary_surface', { color: pal.potionA, roughness: 0.14, metalness: 0.10 });
    const matPotionB = makeMat('mat_potion_b', 'primary_surface', { color: pal.potionB, roughness: 0.14, metalness: 0.10 });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('decal_merchant_sign', (ctx, w, h) => {
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.20, h * 0.5, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#BA3440';
        ctx.beginPath();
        ctx.arc(w * 0.20, h * 0.54, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F4E8D1';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MERCHANT', w * 0.62, h * 0.38, w * 0.62);
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillStyle = '#E6B85C';
        ctx.fillText('GOODS & POTIONS', w * 0.62, h * 0.68, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: false });

    const crestDecalMat = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.fillStyle = '#2A1B12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F4E8D1';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G', w * 0.5, h * 0.52, w * 0.38);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.22, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.guild_crimson;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_caravan_wood) matByName.mat_caravan_wood.color.set(p.wood);
        if (matByName.mat_caravan_trim) matByName.mat_caravan_trim.color.set(p.trim);
        if (matByName.mat_caravan_canvas) matByName.mat_caravan_canvas.color.set(p.canvas);
        if (matByName.mat_caravan_stripe) matByName.mat_caravan_stripe.color.set(p.stripe);
        if (matByName.mat_caravan_brass) matByName.mat_caravan_brass.color.set(p.brass);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.trim);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_potion_a) matByName.mat_potion_a.color.set(p.potionA);
        if (matByName.mat_potion_b) matByName.mat_potion_b.color.set(p.potionB);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. UNDERCARRIAGE, AXLE BOLSTERS & LEAF SPRINGS
    const railLen = L.length - 0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, railLen, 0.016 * S, 2, 2.4)), matTrim);
        rail.position.set(sgn * L.undercarriageHalfW, L.bedBotY - 0.05 * S, 0);
        chassisPivot.add(rail);
    }
    const deckFloor = markNamedPart(makeMesh('caravan_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.06 * S, 0.11 * S, L.length - 0.08 * S, 0.02 * S, 2, 2.4)), matTrim));
    deckFloor.position.set(0, L.bedBotY + 0.05 * S, 0);
    chassisPivot.add(deckFloor);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.undercarriageHalfW * 2.15, 0.12 * S, 0.16 * S, 0.018 * S, 2, 2.4)), matTrim);
        bolster.position.set(0, L.bedBotY - 0.14 * S, zPos);
        chassisPivot.add(bolster);
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matIron, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const springPts = [
                [sgn * L.undercarriageHalfW, L.bedBotY - 0.08 * S, zPos - 0.34 * S],
                [sgn * L.undercarriageHalfW, L.rWheel + 0.12 * S, zPos],
                [sgn * L.undercarriageHalfW, L.bedBotY - 0.08 * S, zPos + 0.34 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.028 * S, 0.036 * S, 0.028 * S], 10, 6, { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${tag}`, springGeo, matIron));
            springGeo.dispose();
            makeStrutBetween(`axle_u_bolt_${axleTag}${tag}`, [sgn * L.undercarriageHalfW, L.rWheel, zPos], [sgn * L.undercarriageHalfW, L.rWheel + 0.18 * S, zPos], 0.026 * S, matIron, { parent: chassisPivot });
        }
    }

    // 2. SPOKED WOODEN CARAVAN WHEELS (RADIAL_X AO, ZERO CLIP)
    const buildSpokedWheel = (wheelName, parentNode) => {
        const wGroup = makeGroup(`${wheelName}_grp`);
        const outerIronGeo = new THREE.TorusGeometry(L.rWheel - 0.014 * S, 0.018 * S, 8, 22);
        outerIronGeo.rotateY(Math.PI * 0.5);
        const ironBand = makeMesh(`${wheelName}_tire`, outerIronGeo, matWheelIron);
        outerIronGeo.dispose();

        const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.052 * S, 0.036 * S, 8, 22);
        felloeGeo.rotateY(Math.PI * 0.5);
        const felloe = makeMesh(`${wheelName}_felloe`, felloeGeo, matWheelWood);
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -L.tireW * 0.56], [0.072 * S, -L.tireW * 0.56], [0.095 * S, -L.tireW * 0.25],
            [0.095 * S, L.tireW * 0.25], [0.078 * S, L.tireW * 0.54], [0.048 * S, L.tireW * 0.68], [0, L.tireW * 0.68]
        ], 12);
        hubGeo.rotateZ(-Math.PI * 0.5);
        const hub = makeMesh(`${wheelName}_hub`, hubGeo, matWheelBrass);
        hubGeo.dispose();

        wGroup.add(ironBand, felloe, hub);
        const spokeCount = 8;
        const spokeLen = L.rWheel - 0.07 * S;
        const spokeGeo = makeRoundedBox(0.034 * S, spokeLen, 0.034 * S, 0.008 * S, 1, 2.2);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${wheelName}_spoke_${i}`, spokeGeo, matWheelWood);
            spoke.rotation.x = ang;
            spoke.position.set(0, Math.cos(ang) * (spokeLen * 0.5), Math.sin(ang) * (spokeLen * 0.5));
            wGroup.add(spoke);
        }
        spokeGeo.dispose();
        parentNode.add(wGroup);
        return wGroup;
    };

    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.028 * S, 6, 14, Math.PI * 0.65);
    fenderGeo.rotateY(Math.PI * 0.5);
    fenderGeo.rotateX(Math.PI * 0.175);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fender = makeMesh(`wheel_fender_${axleTag}${side}`, fenderGeo, matIron);
            fender.position.set(sgn * (L.trackHalfW - 0.02 * S), L.rWheel, zPos);
            chassisPivot.add(fender);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot);
        }
    }
    fenderGeo.dispose();

    // 3. CARAVAN CABIN WALLS, CORNER POSTS & RECESSED SHOP BAY
    const cabinCenterZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const wallMidY = L.bedTopY + L.wallH * 0.5;
    const cabinBody = markNamedPart(makeMesh('caravan_cabin_core', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.06 * S, L.wallH, L.cabinLen, 0.028 * S, 2, 2.4)), matWood));
    cabinBody.position.set(0, wallMidY, cabinCenterZ);
    chassisPivot.add(cabinBody);

    // Lower wainscoting trim band stepped proud of wall
    const wainscot = makeMesh('cabin_wainscot_band', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.02 * S, 0.34 * S, L.cabinLen + 0.04 * S, 0.018 * S, 2, 2.4)), matTrim);
    wainscot.position.set(0, L.bedTopY + 0.17 * S, cabinCenterZ);
    chassisPivot.add(wainscot);

    // 4 Chunky Corner Posts + Brass Corner Brackets
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pX = sx * (L.cabinHalfW - 0.01 * S);
            const pZ = sz > 0 ? L.cabinFrontZ : L.cabinRearZ;
            const post = makeMesh(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.wallH + 0.06 * S, 0.11 * S, 0.018 * S, 2, 2.3)), matTrim);
            post.position.set(pX, wallMidY + 0.01 * S, pZ);
            chassisPivot.add(post);
            const bracket = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.13 * S, 0.10 * S, 0.13 * S, 0.012 * S, 1, 2.4), matBrass);
            bracket.position.set(pX, L.eaveY - 0.08 * S, pZ);
            chassisPivot.add(bracket);
        }
    }

    // Hero +X Recessed Shop Window Bay & Interior Display Wares
    const shopBayH = L.shopTopY - L.shopSillY;
    const shopBayMidY = (L.shopTopY + L.shopSillY) * 0.5;
    const shopBay = markNamedPart(makeMesh('shop_window_bay', makeRecessedPanel(0.24 * S, shopBayH + 0.08 * S, L.shopWinLen + 0.10 * S, 0.055 * S, 0.18 * S, 0.012 * S, { upAxis: '+x' }), matTrim));
    shopBay.position.set(L.cabinHalfW - 0.08 * S, shopBayMidY, L.shopWinZ);
    chassisPivot.add(shopBay);

    const shopInteriorBackdrop = makeMesh('shop_interior_glow', makeRoundedBox(0.02 * S, shopBayH - 0.06 * S, L.shopWinLen - 0.06 * S, 0.004 * S, 1, 2.2), matGlow, false);
    shopInteriorBackdrop.position.set(L.cabinHalfW - 0.17 * S, shopBayMidY + 0.02 * S, L.shopWinZ);
    chassisPivot.add(shopInteriorBackdrop);

    const interiorShelf = makeMesh('shop_interior_shelf', makeRoundedBox(0.18 * S, 0.045 * S, L.shopWinLen - 0.02 * S, 0.01 * S, 1, 2.4), matWood);
    interiorShelf.position.set(L.cabinHalfW - 0.05 * S, L.shopSillY + 0.04 * S, L.shopWinZ);
    chassisPivot.add(interiorShelf);

    // Display Wares on Shop Sill: 3 Watertight Potion Bottles + Spice Crate + Gold Coin Stack
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.058 * S, 0.04 * S], [0.052 * S, 0.10 * S],
        [0.022 * S, 0.13 * S], [0.024 * S, 0.17 * S], [0.032 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const potionConfigs = [
        { zOff: -0.34 * S, mat: matPotionA, sc: 1.0 },
        { zOff: -0.18 * S, mat: matPotionB, sc: 0.88 },
        { zOff: -0.02 * S, mat: matPotionA, sc: 1.08 }
    ];
    potionConfigs.forEach((cfg, idx) => {
        const bottle = makeMesh(`shop_potion_${idx}`, bottleGeo, cfg.mat);
        bottle.scale.setScalar(cfg.sc);
        bottle.position.set(L.cabinHalfW - 0.02 * S, L.shopSillY + 0.06 * S, L.shopWinZ + cfg.zOff);
        chassisPivot.add(bottle);
    });
    bottleGeo.dispose();

    const spiceCrate = makeMesh('shop_spice_crate', makeRoundedBox(0.16 * S, 0.16 * S, 0.24 * S, 0.012 * S, 1, 2.4), matWood);
    spiceCrate.position.set(L.cabinHalfW - 0.03 * S, L.shopSillY + 0.14 * S, L.shopWinZ + 0.28 * S);
    spiceCrate.rotation.y = 0.06;
    const coinStackGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 10);
    const coinStack = makeMesh('shop_coin_stack', coinStackGeo, matBrass);
    coinStack.position.set(L.cabinHalfW + 0.00 * S, L.shopSillY + 0.06 * S, L.shopWinZ + 0.11 * S);
    coinStackGeo.dispose();
    chassisPivot.add(spiceCrate, coinStack);

    // Articulated +X Shop Shutter & Optional Striped Awning (shutter_pivot)
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', chassisPivot, [L.cabinHalfW + 0.03 * S, L.shopTopY + 0.02 * S, L.shopWinZ], {
        role: 'shop_shutter', axes: ['z'], limitsDeg: { z: [0, 82] }
    }));
    const shutterHost = makeOffsetGroup(shutterPivot, 'shutter_offset', { rot: [0, 0, openAmount * 1.28] });
    const shutterPanel = makeMesh('shop_shutter_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, shopBayH + 0.04 * S, L.shopWinLen + 0.08 * S, 0.012 * S, 2, 2.4)), matTrim);
    shutterPanel.position.set(0, -(shopBayH * 0.5 + 0.01 * S), 0);
    shutterHost.add(shutterPanel);

    if (hasSideAwning) {
        const stripeCount = 5;
        const stripeW = (L.shopWinLen + 0.14 * S) / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const zStripe = -(L.shopWinLen + 0.14 * S) * 0.5 + stripeW * (i + 0.5);
            const matSt = i % 2 === 0 ? matCanvas : matStripe;
            const strip = makeMesh(`awning_stripe_${i}`, makeRoundedBox(0.032 * S, shopBayH + 0.14 * S, stripeW - 0.006 * S, 0.008 * S, 1, 2.4), matSt);
            strip.position.set(0.038 * S, -(shopBayH * 0.5 + 0.04 * S), zStripe);
            shutterHost.add(strip);

            const valance = makeMesh(`awning_valance_${i}`, makeRoundedBox(0.11 * S, 0.032 * S, stripeW - 0.008 * S, 0.010 * S, 1, 2.5), matSt);
            valance.position.set(-0.02 * S, -(shopBayH + 0.11 * S), zStripe);
            shutterHost.add(valance);
        }
    }

    // Articulated +X Fold-Down Customer Counter Ledge (counter_pivot)
    const counterPivot = markNamedPart(mountPivotAtLocal('counter_pivot', chassisPivot, [L.cabinHalfW + 0.03 * S, L.shopSillY - 0.02 * S, L.shopWinZ], {
        role: 'shop_counter', axes: ['z'], limitsDeg: { z: [-92, 0] }
    }));
    const counterHost = makeOffsetGroup(counterPivot, 'counter_offset', { rot: [0, 0, -openAmount * Math.PI * 0.48] });
    const counterLedge = makeMesh('shop_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.28 * S, L.shopWinLen + 0.06 * S, 0.012 * S, 2, 2.4)), matWood);
    counterLedge.position.set(0.02 * S, 0.14 * S, 0);
    counterHost.add(counterLedge);

    // -X Side: Recessed Side Window + Asymmetric Stove Chimney + Strapped Supply Barrel
    const leftWin = makeMesh('left_side_window', makeRecessedPanel(0.12 * S, 0.46 * S, 0.58 * S, 0.045 * S, 0.075 * S, 0.01 * S, { upAxis: '-x' }), matTrim);
    leftWin.position.set(-L.cabinHalfW + 0.02 * S, shopBayMidY, cabinCenterZ + 0.22 * S);
    const leftWinGlass = makeMesh('left_window_glass', makeRoundedBox(0.02 * S, 0.36 * S, 0.48 * S, 0.004 * S, 1, 2.2), matGlass, false);
    leftWinGlass.position.set(-L.cabinHalfW - 0.005 * S, shopBayMidY, cabinCenterZ + 0.22 * S);
    chassisPivot.add(leftWin, leftWinGlass);

    const chimZ = cabinCenterZ - 0.62 * S;
    const chimPts = [
        [-L.cabinHalfW + 0.04 * S, L.bedTopY + 0.52 * S, chimZ],
        [-L.cabinHalfW - 0.11 * S, L.bedTopY + 0.58 * S, chimZ],
        [-L.cabinHalfW - 0.12 * S, L.roofPeakY + 0.28 * S, chimZ]
    ];
    const chimGeo = makeTaperedTube(chimPts, [L.rChimney, L.rChimney * 0.94, L.rChimney * 0.88], 14, 10);
    chassisPivot.add(markNamedPart(makeMesh('stove_chimney_pipe', chimGeo, matIron)));
    chimGeo.dispose();

    const chimCapGeo = makeLatheProfile([[0, 0], [L.rChimney * 1.85, 0], [L.rChimney * 0.6, 0.10 * S], [0, 0.12 * S]], 10);
    const chimCap = makeMesh('stove_chimney_cap', chimCapGeo, matBrass);
    chimCap.position.set(-L.cabinHalfW - 0.12 * S, L.roofPeakY + 0.34 * S, chimZ);
    chimCapGeo.dispose();
    chassisPivot.add(chimCap);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.20 * S, 0.14 * S], [0.21 * S, 0.26 * S],
        [0.20 * S, 0.38 * S], [0.16 * S, 0.50 * S], [0, 0.50 * S]
    ], 12);
    const sideBarrel = makeMesh('side_supply_barrel', barrelGeo, matWood);
    sideBarrel.position.set(-L.cabinHalfW - 0.18 * S, L.bedTopY + 0.06 * S, L.cabinRearZ + 0.32 * S);
    barrelGeo.dispose();
    const barrelHoopGeo = new THREE.TorusGeometry(0.205 * S, 0.014 * S, 6, 14);
    barrelHoopGeo.rotateX(Math.PI * 0.5);
    const barrelHoop = makeMesh('side_barrel_hoop', barrelHoopGeo, matIron);
    barrelHoop.position.set(-L.cabinHalfW - 0.18 * S, L.bedTopY + 0.31 * S, L.cabinRearZ + 0.32 * S);
    barrelHoopGeo.dispose();
    chassisPivot.add(sideBarrel, barrelHoop);

    // 4. REAR WALL (-Z): RECESSED DOORWAY, ARTICULATED DOOR, STEPS & SPARE WHEEL
    const doorW = 0.68 * S;
    const doorH = 0.92 * S;
    const rearAlcove = makeMesh('rear_door_alcove', makeRecessedPanel(doorW + 0.12 * S, doorH + 0.08 * S, 0.20 * S, 0.055 * S, 0.16 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    rearAlcove.position.set(-0.22 * S, L.bedTopY + doorH * 0.5 + 0.02 * S, L.cabinRearZ + 0.06 * S);
    chassisPivot.add(rearAlcove);

    const doorRearPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', chassisPivot, [-0.22 * S - doorW * 0.5, L.bedTopY + doorH * 0.5 + 0.02 * S, L.cabinRearZ - 0.03 * S], {
        role: 'rear_door', axes: ['y'], limitsDeg: { y: [0, 110] }
    }));
    const doorRearHost = makeOffsetGroup(doorRearPivot, 'door_rear_offset', { rot: [0, openAmount * 0.55, 0] });
    const rearDoorPanel = makeMesh('rear_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.055 * S, 0.014 * S, 2, 2.4)), matWood);
    rearDoorPanel.position.set(doorW * 0.5, 0, -0.02 * S);
    const rearDoorKnob = makeMesh('rear_door_knob', makeRoundedBox(0.05 * S, 0.05 * S, 0.06 * S, 0.016 * S, 1, 2.6), matBrass);
    rearDoorKnob.position.set(doorW - 0.10 * S, 0, -0.06 * S);
    doorRearHost.add(rearDoorPanel, rearDoorKnob);

    mountSurfaceDecal('decal_rear_guild_crest', rearDoorPanel, crestDecalMat, [0.34 * S, 0.34 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.14 * S], parent: doorRearHost
    });

    // Rear Wooden Entry Step & Spare Wheel on Rear-Left (+X)
    const rearStep = makeMesh('rear_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.06 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matTrim);
    rearStep.position.set(-0.22 * S, L.bedBotY - 0.18 * S, L.cabinRearZ - 0.18 * S);
    makeStrutBetween('rear_step_bracket_l', [-0.52 * S, L.bedBotY - 0.02 * S, L.cabinRearZ - 0.02 * S], [-0.52 * S, L.bedBotY - 0.18 * S, L.cabinRearZ - 0.20 * S], 0.022 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('rear_step_bracket_r', [0.08 * S, L.bedBotY - 0.02 * S, L.cabinRearZ - 0.02 * S], [0.08 * S, L.bedBotY - 0.18 * S, L.cabinRearZ - 0.20 * S], 0.022 * S, matIron, { parent: chassisPivot });
    chassisPivot.add(rearStep);

    const spareHost = makeGroup('spare_wheel_mount');
    spareHost.position.set(0.46 * S, L.bedTopY + 0.44 * S, L.cabinRearZ - 0.09 * S);
    spareHost.rotation.y = Math.PI * 0.5;
    spareHost.scale.setScalar(0.76);
    buildSpokedWheel('spare_wheel', spareHost);
    chassisPivot.add(spareHost);

    // 5. BARREL-VAULTED CANVAS ROOF, EXTERNAL OAK RIBS & ROOFTOP CARGO
    const archPts = [];
    const archHalfW = L.cabinHalfW + 0.10 * S;
    const archH = L.roofPeakY - L.eaveY;
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const u = i / archSegs;
        const ang = u * Math.PI;
        archPts.push([Math.cos(ang) * archHalfW, Math.sin(ang) * archH]);
    }
    archPts.push([-archHalfW, -0.05 * S], [archHalfW, -0.05 * S]);

    const roofLen = L.cabinLen + 0.34 * S;
    const roofZ0 = L.cabinRearZ - 0.16 * S;
    const roofZ1 = L.cabinFrontZ + 0.18 * S;
    const roofGeo = makeLoftSurface(
        [[0, L.eaveY, roofZ0], [0, L.eaveY, cabinCenterZ], [0, L.eaveY, roofZ1]],
        [
            { t: 0.0, profile: archPts, scaleX: 1.02, scaleY: 1.02 },
            { t: 0.5, profile: archPts, scaleX: 1.0, scaleY: 1.0 },
            { t: 1.0, profile: archPts, scaleX: 1.04, scaleY: 1.04 }
        ],
        { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    chassisPivot.add(markNamedPart(makeMesh('caravan_vaulted_roof', roofGeo, matCanvas)));
    roofGeo.dispose();

    // 5 External Oak Roof Ribs + Brass Ridge Rail
    const ribArcPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (i / 10) * Math.PI;
        ribArcPts.push([Math.cos(ang) * (archHalfW + 0.025 * S), L.eaveY + Math.sin(ang) * (archH + 0.025 * S), 0]);
    }
    const ribGeo = makeTaperedTube(ribArcPts, 0.032 * S, 14, 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 0, 1] });
    for (let i = 0; i < 5; i++) {
        const zRib = roofZ0 + 0.10 * S + (i / 4) * (roofLen - 0.20 * S);
        const rib = makeMesh(`roof_rib_${i}`, ribGeo, matTrim);
        rib.position.set(0, 0, zRib);
        chassisPivot.add(rib);
    }
    ribGeo.dispose();

    const ridgeRail = makeMesh('roof_ridge_rail', makeRoundedBox(0.075 * S, 0.065 * S, roofLen + 0.10 * S, 0.016 * S, 1, 2.4), matBrass);
    ridgeRail.position.set(0, L.roofPeakY + 0.03 * S, cabinCenterZ + 0.01 * S);
    chassisPivot.add(ridgeRail);

    // Rooftop Cargo Rack, Strapped Chest & Rolled Rug (Top-Down & Back-3/4 Polish)
    const rackZ = cabinCenterZ - 0.34 * S;
    const rackBase = makeMesh('roof_cargo_rack', makeRoundedBox(0.92 * S, 0.055 * S, 0.84 * S, 0.012 * S, 1, 2.4), matTrim);
    rackBase.position.set(0.08 * S, L.roofPeakY + 0.02 * S, rackZ);
    const roofChest = makeMesh('roof_travel_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.56 * S, 0.024 * S, 2, 2.4)), matLeather);
    roofChest.position.set(0.22 * S, L.roofPeakY + 0.18 * S, rackZ + 0.04 * S);
    roofChest.rotation.y = 0.05 * (rand() - 0.5);
    const chestClasp = makeMesh('roof_chest_clasp', makeRoundedBox(0.48 * S, 0.06 * S, 0.09 * S, 0.008 * S, 1, 2.4), matBrass);
    chestClasp.position.set(0.22 * S, L.roofPeakY + 0.20 * S, rackZ + 0.04 * S);

    const rugGeo = makeLatheProfile([[0, -0.34 * S], [0.105 * S, -0.34 * S], [0.105 * S, 0.34 * S], [0, 0.34 * S]], 10);
    rugGeo.rotateX(Math.PI * 0.5);
    const roofRug = makeMesh('roof_rolled_rug', rugGeo, matStripe);
    roofRug.position.set(-0.22 * S, L.roofPeakY + 0.14 * S, rackZ - 0.02 * S);
    rugGeo.dispose();
    chassisPivot.add(rackBase, roofChest, chestClasp, roofRug);

    // 6. FRONT DRIVER'S BENCH (+Z), COACH LANTERNS, HANGING SIGN & HITCH SHAFTS
    const benchZ = L.cabinFrontZ + 0.34 * S;
    const benchBase = makeMesh('driver_bench_base', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.32 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matWood);
    benchBase.position.set(0, L.bedTopY + 0.16 * S, benchZ);
    const benchCushion = makeMesh('driver_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(1.20 * S, 0.11 * S, 0.44 * S, 0.032 * S, 2, 2.5)), matLeather);
    benchCushion.position.set(0, L.bedTopY + 0.36 * S, benchZ);
    const footBoard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.24 * S, 0.07 * S, 0.016 * S, 2, 2.4)), matTrim);
    footBoard.position.set(0, L.bedTopY + 0.14 * S, L.deckFrontZ - 0.05 * S);
    footBoard.rotation.x = 0.24;
    chassisPivot.add(benchBase, benchCushion, footBoard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRail = makeMesh(`driver_armrail_${tag}`, makeRoundedBox(0.055 * S, 0.22 * S, 0.44 * S, 0.014 * S, 1, 2.4), matIron);
        armRail.position.set(sgn * 0.64 * S, L.bedTopY + 0.44 * S, benchZ);
        chassisPivot.add(armRail);
    }

    // Twin Front Brass Coach Lanterns + Rear Tail Lantern
    const buildCoachLantern = (lName, pos) => {
        const lGrp = makeGroup(`${lName}_grp`);
        lGrp.position.set(pos[0], pos[1], pos[2]);
        const capGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.42, 0.09 * S], [0, 0.11 * S]], 8);
        const cap = makeMesh(`${lName}_cap`, capGeo, matBrass);
        cap.position.set(0, 0.10 * S, 0);
        capGeo.dispose();
        const core = makeMesh(`${lName}_glow`, makeRoundedBox(L.rLantern * 1.35, 0.18 * S, L.rLantern * 1.35, 0.02 * S, 1, 2.4), matGlow, false);
        const base = makeMesh(`${lName}_base`, makeRoundedBox(L.rLantern * 1.65, 0.045 * S, L.rLantern * 1.65, 0.01 * S, 1, 2.4), matBrass);
        base.position.set(0, -0.10 * S, 0);
        lGrp.add(cap, core, base);
        chassisPivot.add(lGrp);
    };

    buildCoachLantern('front_lantern_l', [L.cabinHalfW + 0.08 * S, L.eaveY - 0.16 * S, L.cabinFrontZ + 0.12 * S]);
    buildCoachLantern('front_lantern_r', [-L.cabinHalfW - 0.08 * S, L.eaveY - 0.16 * S, L.cabinFrontZ + 0.12 * S]);
    buildCoachLantern('rear_lantern', [0.54 * S, L.eaveY - 0.14 * S, L.cabinRearZ - 0.10 * S]);

    // Swinging Merchant Signboard on Front +X Corner (sign_pivot)
    const signBracketZ = L.cabinFrontZ - 0.08 * S;
    makeStrutBetween('sign_bracket_arm', [L.cabinHalfW - 0.04 * S, L.eaveY - 0.04 * S, signBracketZ], [L.cabinHalfW + 0.46 * S, L.eaveY - 0.04 * S, signBracketZ], 0.022 * S, matIron, { parent: chassisPivot });
    const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', chassisPivot, [L.cabinHalfW + 0.28 * S, L.eaveY - 0.05 * S, signBracketZ], {
        role: 'hanging_sign', axes: ['z'], limitsDeg: { z: [-18, 18] }, idleMotion: { swayAmpDeg: 6, swayHz: 0.45 }
    }));
    const signBoard = makeMesh('merchant_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.28 * S, 0.48 * S, 0.01 * S, 2, 2.4)), matTrim);
    signBoard.position.set(0, -0.19 * S, 0);
    signPivot.add(signBoard);
    mountSurfaceDecal('decal_sign_front', signBoard, signDecalMat, [0.44 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: signPivot });
    mountSurfaceDecal('decal_sign_back', signBoard, signDecalMat, [0.44 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: signPivot });

    // Front Wooden Horse Hitch Shafts & Iron Singletree
    const hitchTipZ = L.deckFrontZ + 1.05 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * 0.46 * S, L.bedBotY - 0.04 * S, L.deckFrontZ - 0.14 * S],
            [sgn * 0.42 * S, L.bedBotY + 0.06 * S, L.deckFrontZ + 0.45 * S],
            [sgn * 0.36 * S, L.bedBotY + 0.12 * S, hitchTipZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.042 * S, 0.036 * S, 0.030 * S], 10, 8);
        chassisPivot.add(makeMesh(`hitch_shaft_${tag}`, shaftGeo, matWood));
        shaftGeo.dispose();
    }
    makeStrutBetween('hitch_singletree', [-0.46 * S, L.bedBotY + 0.04 * S, L.deckFrontZ + 0.34 * S], [0.46 * S, L.bedBotY + 0.04 * S, L.deckFrontZ + 0.34 * S], 0.028 * S, matIron, { parent: chassisPivot });

    // 7. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('driver_seat', chassisPivot, [0, L.bedTopY + 0.42 * S, benchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('shop_counter', chassisPivot, [L.cabinHalfW + 0.16 * S, L.shopSillY + 0.04 * S, L.shopWinZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('hitch_front', chassisPivot, [0, L.bedBotY + 0.10 * S, hitchTipZ], [0, 0, 0], { accepts: ['reins_anchor', 'character_rider'] });

    addCollider({
        name: 'col_caravan_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.roofPeakY * 0.52, cabinCenterZ + 0.14 * S],
        halfExtents: [L.trackHalfW + 0.08 * S, L.roofPeakY * 0.52, L.length * 0.5]
    });
    addCollider({
        name: 'col_caravan_hitch', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.bedBotY + 0.05 * S, L.deckFrontZ + 0.52 * S],
        halfExtents: [0.48 * S, 0.18 * S, 0.56 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
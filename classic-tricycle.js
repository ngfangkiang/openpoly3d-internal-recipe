// Asset: classic_tricycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Classic stylized 3-wheel vinyl tricycle with steerable front fork, direct-drive pedals, rear step deck, optional wicker basket & parent push handle.

export const meta = {
    id: 'classic_tricycle',
    name: 'Classic Vinyl Tricycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_handlebars', 'rear_cargo_deck'],
    sceneTags: ['vehicle', 'tricycle', 'trike', 'kids_ride', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_crimson', options: ['retro_crimson', 'mint_pastel', 'sunny_bumble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        hasPushHandle: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Crimson', values: { colorway: 'retro_crimson', accentColor: '', wheelbaseScale: 1.0, hasFrontBasket: true, hasPushHandle: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Cruiser', values: { colorway: 'mint_pastel', accentColor: '', wheelbaseScale: 0.88, hasFrontBasket: false, hasPushHandle: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Touring Push Trike', values: { colorway: 'retro_crimson', accentColor: '', wheelbaseScale: 1.15, hasFrontBasket: true, hasPushHandle: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Bumble Night', values: { colorway: 'sunny_bumble', accentColor: '#FF9E2C', wheelbaseScale: 1.05, hasFrontBasket: true, hasPushHandle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Push Edition', values: { colorway: 'mint_pastel', accentColor: '#00E5FF', wheelbaseScale: 0.95, hasFrontBasket: false, hasPushHandle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kids_balance_bike', 'wooden_pull_wagon', 'park_asphalt_path', 'vinyl_scooter_rider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_crimson', 'mint_pastel', 'sunny_bumble'], 'retro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseScale = clamp(options.wheelbaseScale, 0.85, 1.18, 1.0);
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const hasPushHandle = options.hasPushHandle !== undefined ? Boolean(options.hasPushHandle) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseScale, hasFrontBasket, hasPushHandle, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_crimson: { body: '#C93B4B', accent: '#FFF6E5', saddle: '#6E4726', basket: '#C89B63', rim: '#EEF5FB', caliper: '#D4A24C', light: '#FFBE55', flag: '#FF3B6B' },
        mint_pastel: { body: '#4DB6AC', accent: '#FFF6E5', saddle: '#7A5230', basket: '#D2A673', rim: '#F2F6FA', caliper: '#FF8A80', light: '#00E5FF', flag: '#FF8A80' },
        sunny_bumble: { body: '#F4B400', accent: '#252A34', saddle: '#4E3422', basket: '#BA8B52', rim: '#EEF5FB', caliper: '#C93B4B', light: '#FF9E2C', flag: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rFrontWheel: 0.23 * S,
        frontTireW: 0.068 * S,
        rRearWheel: 0.165 * S,
        rearTireW: 0.062 * S,
        frontAxleZ: 0.40 * wheelbaseScale * S,
        rearAxleZ: -0.34 * wheelbaseScale * S,
        rearTrackHalfW: 0.285 * S,
        headTubeBotY: 0.44 * S,
        headTubeTopY: 0.61 * S,
        rHeadTube: 0.028 * S,
        rFrameTube: 0.021 * S,
        forkHalfW: 0.064 * S,
        barHeightY: 0.77 * S,
        barHalfW: 0.265 * S,
        saddleY: 0.47 * S,
        saddleZ: -0.09 * wheelbaseScale * S,
        deckY: 0.205 * S,
        deckW: 0.41 * S,
        deckD: 0.20 * S,
        hasFrontBasket,
        hasPushHandle
    });

    const matBody = makeMat('mat_trike_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.80 });
    const matTrim = makeMat('mat_trike_trim', 'secondary_trim', { color: '#282D36', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_trike_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_trike_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_trike_rotor', 'metal_hardware', { color: '#78828E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_trike_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_trike_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_trike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSaddle = makeMat('mat_trike_saddle', 'cloth_accent', { color: pal.saddle, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matBasket = makeMat('mat_trike_basket', 'wood_natural', { color: pal.basket, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matFlag = makeMat('mat_trike_flag', 'cloth_accent', { color: pal.flag, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_trike_glass', 'glass_clear', { color: '#C5EBFF', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHeadLight = makeMat('mat_trike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalBadge = makeCanvasDecal('decal_trike_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('T-01', cx, cy + w * 0.02, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.15 });

    const decalPlate = makeCanvasDecal('decal_trike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 24, w - 48, h * 0.24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLAYLAND', w * 0.5, 24 + h * 0.12, w - 70);
        ctx.fillStyle = '#252A34';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('TRIKE-88', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, transparent: false, roughness: 0.32, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_trike_body) matByName.mat_trike_body.color.set(p.body);
        if (matByName.mat_trike_saddle) matByName.mat_trike_saddle.color.set(p.saddle);
        if (matByName.mat_trike_basket) matByName.mat_trike_basket.color.set(p.basket);
        if (matByName.mat_trike_rim) matByName.mat_trike_rim.color.set(p.rim);
        if (matByName.mat_trike_caliper) matByName.mat_trike_caliper.color.set(p.caliper);
        if (matByName.mat_trike_flag) matByName.mat_trike_flag.color.set(p.flag);
        if (matByName.mat_trike_headlight) {
            matByName.mat_trike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_trike_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_trike_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // Head tube housing + upper/lower chrome bearing cups
    const headTubeH = L.headTubeTopY - L.headTubeBotY;
    const headTubeGeo = makeLatheProfile([
        [0, 0], [L.rHeadTube * 1.16, 0], [L.rHeadTube * 1.16, 0.016 * S],
        [L.rHeadTube, 0.022 * S], [L.rHeadTube, headTubeH - 0.022 * S],
        [L.rHeadTube * 1.16, headTubeH - 0.016 * S], [L.rHeadTube * 1.16, headTubeH], [0, headTubeH]
    ], 14);
    const headTubeMesh = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matBody));
    headTubeMesh.position.set(0, L.headTubeBotY, L.frontAxleZ);
    chassisPivot.add(headTubeMesh);
    headTubeGeo.dispose();

    const cupGeo = new THREE.TorusGeometry(L.rHeadTube * 1.08, 0.008 * S, 8, 16);
    cupGeo.rotateX(Math.PI * 0.5);
    const cupTop = makeMesh('headset_cup_top', cupGeo, matChrome);
    cupTop.position.set(0, L.headTubeTopY + 0.004 * S, L.frontAxleZ);
    const cupBot = makeMesh('headset_cup_bot', cupGeo, matChrome);
    cupBot.position.set(0, L.headTubeBotY - 0.004 * S, L.frontAxleZ);
    chassisPivot.add(cupTop, cupBot);
    cupGeo.dispose();

    mountSurfaceDecal('head_badge_decal', headTubeMesh, decalBadge, [0.048 * S, 0.048 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Swan-neck main tubular steel backbone
    const spinePts = [
        [0, L.headTubeBotY + headTubeH * 0.62, L.frontAxleZ - 0.006 * S],
        [0, L.headTubeBotY + headTubeH * 0.34, L.frontAxleZ - 0.14 * wheelbaseScale * S],
        [0, L.deckY + 0.135 * S, L.saddleZ + 0.07 * S],
        [0, L.deckY + 0.025 * S, L.saddleZ - 0.06 * S],
        [0, L.rRearWheel + 0.012 * S, L.rearAxleZ + 0.01 * S]
    ];
    const spineGeo = makeTaperedTube(spinePts, [L.rFrameTube * 1.15, L.rFrameTube * 1.08, L.rFrameTube, L.rFrameTube * 0.96, L.rFrameTube * 0.92], 18, 12);
    chassisPivot.add(markNamedPart(makeMesh('frame_swan_backbone', spineGeo, matBody)));
    spineGeo.dispose();

    // Lower reinforcing down-tube strut
    makeStrutBetween('frame_down_brace', [0, L.headTubeBotY + 0.03 * S, L.frontAxleZ - 0.01 * S], [0, L.deckY + 0.06 * S, L.saddleZ + 0.04 * S], 0.013 * S, matBody, { embed: 0.014 * S, parent: chassisPivot });

    // Rear axle housing + twin triangulated stays
    makeStrutBetween('rear_axle_housing', [-L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], 0.018 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_stay_${tag}`, [0, L.deckY + 0.095 * S, L.saddleZ], [sgn * (L.rearTrackHalfW - 0.055 * S), L.rRearWheel + 0.008 * S, L.rearAxleZ], 0.014 * S, matBody, { embed: 0.016 * S, parent: chassisPivot });
        makeStrutBetween(`rear_lower_stay_${tag}`, [0, L.rRearWheel + 0.012 * S, L.rearAxleZ + 0.055 * S], [sgn * (L.rearTrackHalfW - 0.06 * S), L.rRearWheel, L.rearAxleZ], 0.012 * S, matBody, { embed: 0.014 * S, parent: chassisPivot });
    }

    // ---- 2. Sculpted Seat Post & Contoured Vinyl Saddle ----
    const seatPostBaseY = L.deckY + 0.075 * S;
    makeStrutBetween('seat_post_tube', [0, seatPostBaseY, L.saddleZ], [0, L.saddleY - 0.025 * S, L.saddleZ], 0.014 * S, matChrome, { embed: 0.016 * S, parent: chassisPivot });
    const seatCollarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const seatCollar = makeMesh('seat_clamp_collar', seatCollarGeo, matBrass);
    seatCollar.position.set(0, seatPostBaseY + 0.048 * S, L.saddleZ);
    chassisPivot.add(seatCollar);
    seatCollarGeo.dispose();

    const clampLever = makeMesh('seat_clamp_lever', makeRoundedBox(0.048 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matChrome);
    clampLever.position.set(0.028 * S, seatPostBaseY + 0.064 * S, L.saddleZ);
    chassisPivot.add(clampLever);

    // Contoured vintage pan saddle (wide rounded rear, narrow nose)
    const saddleOutline = [
        [0, 0.125 * S], [0.038 * S, 0.105 * S], [0.064 * S, 0.035 * S],
        [0.105 * S, -0.025 * S], [0.115 * S, -0.085 * S], [0.078 * S, -0.118 * S],
        [0, -0.125 * S], [-0.078 * S, -0.118 * S], [-0.115 * S, -0.085 * S],
        [-0.105 * S, -0.025 * S], [-0.064 * S, 0.035 * S], [-0.038 * S, 0.105 * S]
    ];
    const saddleGeo = makeBeveledExtrude(saddleOutline, 0.036 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 3 });
    const saddleMesh = markNamedPart(makeMesh('trike_saddle_pan', bakeConvexEdgeHighlight(saddleGeo), matSaddle));
    saddleMesh.position.set(0, L.saddleY, L.saddleZ);
    chassisPivot.add(saddleMesh);

    // Twin coil springs under rear of saddle + brass rear rivets
    const springGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.015 * S, 0.012 * S], [0.019 * S, 0.024 * S],
        [0.015 * S, 0.036 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spr = makeMesh(`saddle_spring_${tag}`, springGeo, matChrome);
        spr.position.set(sgn * 0.056 * S, L.saddleY - 0.052 * S, L.saddleZ - 0.062 * S);
        chassisPivot.add(spr);
        makeStrutBetween(`saddle_rail_${tag}`, [0, L.saddleY - 0.055 * S, L.saddleZ + 0.01 * S], [sgn * 0.056 * S, L.saddleY - 0.048 * S, L.saddleZ - 0.062 * S], 0.007 * S, matChrome, { embed: 0.008 * S, parent: chassisPivot });
    }
    for (const [idx, xOff] of [-0.068, -0.025, 0.025, 0.068].entries()) {
        const riv = makeMesh(`saddle_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(xOff * S, L.saddleY + 0.024 * S, L.saddleZ - 0.095 * S + Math.abs(xOff) * 0.12 * S);
        chassisPivot.add(riv);
    }
    springGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Rear Standing Step Deck, Fenders, Tail Lamp & License Plate ----
    const rearDeck = markNamedPart(makeMesh('rear_step_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.028 * S, L.deckD, 0.010 * S, 2, 2.5)), matBody));
    rearDeck.position.set(0, L.deckY, L.rearAxleZ);
    chassisPivot.add(rearDeck);

    // Non-slip stepped rubber tread pads (proud by +0.010*S, zero Z-fighting)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`rear_step_pad_${tag}`, makeRoundedBox(L.deckW * 0.36, 0.012 * S, L.deckD * 0.72, 0.004 * S, 1, 2.5), matTrim);
        pad.position.set(sgn * L.deckW * 0.24, L.deckY + 0.019 * S, L.rearAxleZ);
        chassisPivot.add(pad);
    }

    // Rear fender arches + chrome stays
    const rearFenderGeo = new THREE.TorusGeometry(L.rRearWheel + 0.026 * S, 0.022 * S, 8, 16, Math.PI * 0.88);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(Math.PI * 0.06);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(`rear_fender_${tag}`, rearFenderGeo, matChrome);
        fender.position.set(sgn * L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ);
        chassisPivot.add(fender);
        makeStrutBetween(`rear_fender_stay_${tag}`, [sgn * (L.deckW * 0.45), L.deckY, L.rearAxleZ], [sgn * L.rearTrackHalfW, L.rRearWheel + L.rRearWheel + 0.022 * S, L.rearAxleZ], 0.007 * S, matChrome, { embed: 0.010 * S, parent: chassisPivot });
    }
    rearFenderGeo.dispose();

    // Rear safety tail lamp + license plate mount
    const tailHousingGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 12);
    tailHousingGeo.rotateX(-Math.PI * 0.5);
    const tailHousing = makeMesh('rear_taillamp_housing', tailHousingGeo, matChrome);
    tailHousing.position.set(0.115 * S, L.deckY + 0.036 * S, L.rearAxleZ - L.deckD * 0.48);
    const tailLens = makeMesh('rear_taillamp_lens', makeRoundedBox(0.034 * S, 0.034 * S, 0.014 * S, 0.010 * S, 1, 2.8), matTailLight, false);
    tailLens.position.set(0.115 * S, L.deckY + 0.036 * S, L.rearAxleZ - L.deckD * 0.48 - 0.022 * S);
    chassisPivot.add(tailHousing, tailLens);
    tailHousingGeo.dispose();

    const plateHost = makeMesh('rear_license_plate', makeRoundedBox(0.145 * S, 0.072 * S, 0.012 * S, 0.003 * S, 1, 2.6), matChrome);
    plateHost.position.set(-0.045 * S, L.deckY + 0.044 * S, L.rearAxleZ - L.deckD * 0.49);
    chassisPivot.add(plateHost);
    mountSurfaceDecal('rear_plate_decal', plateHost, decalPlate, [0.132 * S, 0.062 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // ---- 4. Rear Wheels (Parented under chassis_pivot) ----
    const hubCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.014 * S], [0.024 * S, 0.022 * S], [0, 0.024 * S]], 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        const cap = makeMesh(`rear_hubcap_${side}`, hubCapGeo, matChrome);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.rearTireW * 0.48), 0, 0);
        wPivot.add(cap);
    }
    hubCapGeo.dispose();

    // ---- 5. Optional Rear Parent Push Handle (Structure Knob) ----
    if (L.hasPushHandle) {
        const pushCollar = makeMesh('push_mount_collar', makeRoundedBox(0.11 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5), matTrim);
        pushCollar.position.set(0, L.deckY + 0.022 * S, L.rearAxleZ - 0.02 * S);
        chassisPivot.add(pushCollar);

        const pushTopY = 0.96 * S;
        const pushTopZ = L.rearAxleZ - 0.24 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`push_strut_${tag}`, [sgn * 0.036 * S, L.deckY + 0.022 * S, L.rearAxleZ - 0.02 * S], [sgn * 0.135 * S, pushTopY, pushTopZ], 0.011 * S, matChrome, { embed: 0.012 * S, parent: chassisPivot });
        }
        makeStrutBetween('push_crossbar', [-0.15 * S, pushTopY, pushTopZ], [0.15 * S, pushTopY, pushTopZ], 0.013 * S, matChrome, { embed: 0.008 * S, parent: chassisPivot });
        const foamGrip = makeMesh('push_foam_grip', makeRoundedBox(0.24 * S, 0.034 * S, 0.034 * S, 0.014 * S, 2, 2.5), matTrim);
        foamGrip.position.set(0, pushTopY, pushTopZ);
        chassisPivot.add(foamGrip);

        // Asymmetric safety pennant flag on right push upright
        makeStrutBetween('safety_flag_mast', [-0.135 * S, pushTopY - 0.02 * S, pushTopZ], [-0.145 * S, pushTopY + 0.26 * S, pushTopZ - 0.02 * S], 0.0045 * S, matChrome, { embed: 0.010 * S, parent: chassisPivot });
        const pennantGeo = makeBeveledExtrude([[0, 0.045 * S], [-0.14 * S, 0.005 * S], [0, -0.045 * S]], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 });
        const pennant = makeMesh('safety_flag_pennant', pennantGeo, matFlag);
        pennant.position.set(-0.145 * S, pushTopY + 0.21 * S, pushTopZ - 0.02 * S);
        chassisPivot.add(pennant);
        pennantGeo.dispose();
    }

    // ---- 6. Steerable Front Fork, Handlebars, Bell, Headlamp & Front Wheel ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeBotY, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));

    const localWheelY = L.rFrontWheel - L.headTubeBotY;

    // Fork crown + twin chrome fork blades
    const forkCrown = makeMesh('front_fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.25, 0.034 * S, 0.046 * S, 0.010 * S, 2, 2.5)), matBody);
    forkCrown.position.set(0, -0.012 * S, 0);
    steerPivot.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_blade_${tag}`, [sgn * L.forkHalfW, -0.012 * S, 0], [sgn * L.forkHalfW, localWheelY, 0], 0.013 * S, matChrome, { embed: 0.014 * S, parent: steerPivot });
    }

    // Front fender arch with safe tire clearance (>= 0.025*S)
    const frontFenderGeo = new THREE.TorusGeometry(L.rFrontWheel + 0.028 * S, 0.024 * S, 8, 18, Math.PI * 0.72);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(Math.PI * 0.14);
    const frontFender = makeMesh('front_fender_arch', frontFenderGeo, matBody);
    frontFender.position.set(0, localWheelY, 0);
    steerPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Handlebar stem + swept cruiser handlebar spline
    const localBarY = L.barHeightY - L.headTubeBotY;
    makeStrutBetween('handlebar_stem', [0, headTubeH - 0.01 * S, 0], [0, localBarY, 0], 0.014 * S, matChrome, { embed: 0.016 * S, parent: steerPivot });
    const stemClamp = makeMesh('handlebar_stem_clamp', makeRoundedBox(0.052 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.5), matBrass);
    stemClamp.position.set(0, localBarY, 0);
    steerPivot.add(stemClamp);

    const barPts = [
        [-L.barHalfW, localBarY + 0.025 * S, -0.105 * S],
        [-L.barHalfW * 0.72, localBarY + 0.032 * S, -0.042 * S],
        [-L.barHalfW * 0.34, localBarY + 0.012 * S, 0.005 * S],
        [0, localBarY, 0],
        [L.barHalfW * 0.34, localBarY + 0.012 * S, 0.005 * S],
        [L.barHalfW * 0.72, localBarY + 0.032 * S, -0.042 * S],
        [L.barHalfW, localBarY + 0.025 * S, -0.105 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.0125 * S, 20, 10);
    steerPivot.add(markNamedPart(makeMesh('cruiser_handlebars', barGeo, matChrome)));
    barGeo.dispose();

    // Ribbed rubber grips + chunky vinyl end-caps
    const gripGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.018 * S, 0.016 * S],
        [0.019 * S, 0.088 * S], [0.023 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.position.set(sgn * (L.barHalfW - 0.048 * S), localBarY + 0.029 * S, -0.068 * S);
        grip.rotation.set(Math.PI * 0.5, 0, sgn * -0.62);
        steerPivot.add(grip);
    }
    gripGeo.dispose();

    // Asymmetric Hero Focal Accent: Classic brass handlebar bell on Left (+X)
    const bellDomeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.027 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.025 * S]], 12);
    const bellDome = makeMesh('handlebar_bell_dome', bellDomeGeo, matBrass);
    bellDome.position.set(L.barHalfW * 0.44, localBarY + 0.024 * S, -0.008 * S);
    const bellStriker = makeMesh('handlebar_bell_striker', makeRoundedBox(0.024 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4), matChrome);
    bellStriker.position.set(L.barHalfW * 0.44 - 0.022 * S, localBarY + 0.028 * S, -0.026 * S);
    steerPivot.add(bellDome, bellStriker);
    bellDomeGeo.dispose();

    // Retro Chrome Bullet Headlamp
    const lampY = localBarY - 0.032 * S;
    const lampZ = 0.068 * S;
    makeStrutBetween('headlamp_bracket', [0, localBarY - 0.025 * S, 0.01 * S], [0, lampY, lampZ - 0.025 * S], 0.008 * S, matChrome, { embed: 0.010 * S, parent: steerPivot });
    const lampBodyGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.005 * S], [0.036 * S, 0.028 * S],
        [0.042 * S, 0.058 * S], [0.038 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    lampBodyGeo.rotateX(Math.PI * 0.5);
    const lampBody = markNamedPart(makeMesh('retro_headlamp_housing', lampBodyGeo, matChrome));
    lampBody.position.set(0, lampY, lampZ - 0.036 * S);
    const lampCore = makeMesh('retro_headlamp_core', new THREE.SphereGeometry(0.032 * S, 12, 8), matHeadLight, false);
    lampCore.scale.set(1, 1, 0.45);
    lampCore.position.set(0, lampY, lampZ + 0.032 * S);
    const lampGlass = makeMesh('retro_headlamp_glass', new THREE.SphereGeometry(0.037 * S, 12, 8), matGlass, false);
    lampGlass.scale.set(1, 1, 0.42);
    lampGlass.position.set(0, lampY, lampZ + 0.038 * S);
    steerPivot.add(lampBody, lampCore, lampGlass);
    lampBodyGeo.dispose();

    // Optional Front Woven Wicker Basket (Structure Knob)
    if (L.hasFrontBasket) {
        const bW = 0.25 * S, bH = 0.165 * S, bD = 0.175 * S;
        const bY = localBarY - 0.125 * S;
        const bZ = 0.135 * S;
        const basketGeo = makeRecessedPanel(bW, bH, bD, 0.022 * S, bH * 0.72, 0.008 * S, { upAxis: '+y' });
        const basketMesh = markNamedPart(makeMesh('front_wicker_basket', basketGeo, matBasket));
        basketMesh.position.set(0, bY, bZ);
        steerPivot.add(basketMesh);
        basketGeo.dispose();

        const rimBand = makeMesh('basket_top_rim', makeRoundedBox(bW + 0.014 * S, 0.022 * S, bD + 0.014 * S, 0.008 * S, 2, 2.5), matBasket);
        rimBand.position.set(0, bY + bH * 0.46, bZ);
        steerPivot.add(rimBand);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`basket_support_strut_${tag}`, [sgn * 0.055 * S, 0.015 * S, 0.015 * S], [sgn * 0.068 * S, bY - bH * 0.42, bZ - 0.02 * S], 0.007 * S, matChrome, { embed: 0.012 * S, parent: steerPivot });
            const strap = makeMesh(`basket_strap_${tag}`, makeRoundedBox(0.022 * S, 0.068 * S, 0.038 * S, 0.004 * S, 1, 2.4), matSaddle);
            strap.position.set(sgn * 0.072 * S, localBarY - 0.015 * S, 0.032 * S);
            const buckle = makeMesh(`basket_buckle_${tag}`, makeRoundedBox(0.028 * S, 0.020 * S, 0.012 * S, 0.002 * S, 1, 2.4), matBrass);
            buckle.position.set(sgn * 0.072 * S, localBarY - 0.022 * S, 0.052 * S);
            steerPivot.add(strap, buckle);
        }

        // Playful wooden toy parcel tucked inside the open basket
        const parcel = makeMesh('basket_parcel_block', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.088 * S, 0.095 * S, 0.012 * S, 2, 2.4)), matBody);
        parcel.position.set(-0.025 * S, bY + 0.022 * S, bZ + 0.005 * S);
        parcel.rotation.y = 0.24;
        steerPivot.add(parcel);

        addSocket('cargo_slot_1', steerPivot, [0, bY + 0.02 * S, bZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // Front Wheel + Direct-Drive Crank Arms & Grooved Pedals
    const frontWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, localWheelY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', frontWheelPivot, {
        scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    makeStrutBetween('front_axle_spindle', [-(L.forkHalfW + 0.024 * S), 0, 0], [L.forkHalfW + 0.024 * S, 0, 0], 0.011 * S, matChrome, { embed: 0.006 * S, parent: frontWheelPivot });
    const crankLen = 0.095 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crankX = sgn * (L.forkHalfW + 0.024 * S);
        const dirZ = sgn;
        makeStrutBetween(`pedal_crank_${tag}`, [crankX, 0, 0], [crankX, 0, dirZ * crankLen], 0.009 * S, matChrome, { embed: 0.008 * S, parent: frontWheelPivot });
        makeStrutBetween(`pedal_spindle_${tag}`, [crankX, 0, dirZ * crankLen], [crankX + sgn * 0.068 * S, 0, dirZ * crankLen], 0.007 * S, matChrome, { embed: 0.008 * S, parent: frontWheelPivot });
        const pedal = makeMesh(`pedal_block_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.052 * S, 0.006 * S, 2, 2.5)), matTrim);
        pedal.position.set(crankX + sgn * 0.042 * S, 0, dirZ * crankLen);
        frontWheelPivot.add(pedal);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.036 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_tricycle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rFrontWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
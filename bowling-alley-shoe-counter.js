// Asset: bowling_alley_shoe_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Retro-modern bowling alley shoe rental counter with POS terminal, shoe cubbies, and articulated rear drawer/door.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'bowling_alley_shoe_counter',
    name: 'Bowling Alley Shoe Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'shoe_rental_station', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['bowling', 'shoe_counter', 'retail', 'retro', 'furniture', 'neon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_teal', options: ['retro_teal', 'classic_maple', 'cosmic_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasNeonSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Teal Rental Counter', values: { colorway: 'retro_teal', accentColor: '', widthSpan: 1.80, hasNeonSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alley Desk', values: { colorway: 'classic_maple', accentColor: '', widthSpan: 1.50, hasNeonSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Service Desk', values: { colorway: 'retro_teal', accentColor: '', widthSpan: 2.10, hasNeonSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cosmic Bowling Night', values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', widthSpan: 1.95, hasNeonSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Maple Counter', values: { colorway: 'classic_maple', accentColor: '#FF9E2C', widthSpan: 1.65, hasNeonSign: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bowling_ball_return_rack', 'retro_bowling_seating_booth', 'bowling_lane_scoring_console', 'arcade_prize_display_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_teal', 'classic_maple', 'cosmic_neon'], 'retro_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasNeonSign = options.hasNeonSign !== undefined ? Boolean(options.hasNeonSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasNeonSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_teal: { body: '#2B8A8A', top: '#F4ECD8', wood: '#C58B4B', accent: '#D63E4B', chrome: '#C2CDD8', dark: '#2E343E', glow: '#FF9E2C', shoeA: '#C93B4B', shoeB: '#2F6FD6' },
        classic_maple: { body: '#2C466B', top: '#F6F0E4', wood: '#B97C3E', accent: '#C93B4B', chrome: '#D4A24C', dark: '#2B2F36', glow: '#FFB347', shoeA: '#C93B4B', shoeB: '#3B8C5A' },
        cosmic_neon: { body: '#3C2D63', top: '#2E3342', wood: '#6E4726', accent: '#FF3B6B', chrome: '#B8C4D0', dark: '#1E222B', glow: '#00E5FF', shoeA: '#FF3B6B', shoeB: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        counterW: widthSpan * S,
        counterD: 0.74 * S,
        kickH: 0.09 * S,
        workY: 0.82 * S,
        topThick: 0.052 * S,
        ledgeY: 0.96 * S,
        ledgeD: 0.24 * S,
        ledgeZ: 0.27 * S,
        bodyH: 0.68 * S,
        drawerW: 0.46 * S,
        drawerH: 0.13 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.30 * S,
        doorW: 0.46 * S,
        doorH: 0.48 * S,
        signY: 1.56 * S,
        signW: Math.min(1.18, widthSpan * 0.64) * S,
        signH: 0.26 * S,
        rPin: 0.044 * S,
        rBall: 0.072 * S,
        rPost: 0.016 * S,
        rBottle: 0.032 * S,
        hasNeonSign: hasNeonSign ? 1 : 0
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matBody = makeMat('mat_counter_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.05 });
    const matTop = makeMat('mat_counter_top', 'secondary_trim', { color: pal.top, roughness: 0.36, metalness: 0.04 });
    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matAccent = makeMat('mat_counter_accent', 'cloth_accent', { color: pal.accent, roughness: 0.56, metalness: 0.04, microKind: 'leather' });
    const matChrome = makeMat('mat_counter_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_counter_dark', 'secondary_trim', { color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matCream = makeMat('mat_shoe_cream', 'secondary_trim', { color: '#FFF6E5', roughness: 0.62, metalness: 0.02, microKind: 'leather' });
    const matShoeA = makeMat('mat_shoe_red', 'cloth_accent', { color: pal.shoeA, roughness: 0.64, metalness: 0.03, microKind: 'leather' });
    const matShoeB = makeMat('mat_shoe_blue', 'cloth_accent', { color: pal.shoeB, roughness: 0.64, metalness: 0.03, microKind: 'leather' });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_front_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.body;
        ctx.fillRect(32, 32, w - 64, 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRIKE ZONE LANES', w * 0.5, 56, w - 88);
        ctx.fillStyle = '#242933';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('SHOE RENTAL', w * 0.5, h * 0.56, w - 72);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SIZES 4 - 14  •  SANITIZED DAILY', w * 0.5, h * 0.80, w - 80);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.02 });

    const posScreenMat = makeCanvasDecal('decal_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141B29';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2D44';
        ctx.fillRect(14, 14, w - 28, 44);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LANE POS  |  SHOE DESK', 26, 36, w - 52);
        const rows = ['L01  ACTIVE  SZ 9,10', 'L02  OPEN    READY', 'L03  ACTIVE  SZ 7,8', 'L04  WAIT    SZ 11'];
        rows.forEach((txt, idx) => {
            const ry = 76 + idx * 42;
            ctx.fillStyle = idx % 2 === 0 ? '#1C283B' : '#182233';
            ctx.fillRect(18, ry, w - 36, 34);
            ctx.fillStyle = idx === 1 ? '#56A846' : '#E8F2FF';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(txt, 28, ry + 17, w - 56);
        });
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08,
        emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.25, nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.95
    });

    const marqueeDecalMat = makeCanvasDecal('decal_marquee_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2230';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOWLING SHOES', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.28, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.70 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_accent) matByName.mat_counter_accent.color.set(p.accent);
        if (matByName.mat_counter_chrome) matByName.mat_counter_chrome.color.set(p.chrome);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.dark);
        if (matByName.mat_shoe_red) matByName.mat_shoe_red.color.set(p.shoeA);
        if (matByName.mat_shoe_blue) matByName.mat_shoe_blue.color.set(p.shoeB);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.30);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
        if (matByName.decal_marquee_sign) {
            setDayEmissive(matByName.decal_marquee_sign, g, 0.12);
            setNightEmissive(matByName.decal_marquee_sign, g, 0.70);
        }
    });

    const addShoePair = (prefix, parent, cx, baseY, cz, yaw, matPrimary, tiltSign = 1) => {
        for (const sgn of [-1, 1]) {
            const sx = cx + sgn * 0.052 * S;
            const shoeGrp = new THREE.Group();
            shoeGrp.position.set(sx, baseY, cz);
            shoeGrp.rotation.y = yaw + sgn * 0.08 * tiltSign;

            const sole = makeMesh(`${prefix}_sole_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.078 * S, 0.018 * S, 0.21 * S, 0.008 * S, 1, 2.4), matDark);
            sole.position.set(0, 0.009 * S, 0);
            const upper = makeMesh(`${prefix}_upper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.048 * S, 0.185 * S, 0.018 * S, 2, 2.3), matPrimary);
            upper.position.set(0, 0.038 * S, -0.006 * S);
            const toe = makeMesh(`${prefix}_toe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.034 * S, 0.066 * S, 0.016 * S, 2, 2.2), matCream);
            toe.position.set(0, 0.032 * S, 0.068 * S);
            const collar = makeMesh(`${prefix}_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.064 * S, 0.022 * S, 0.062 * S, 0.010 * S, 1, 2.4), matCream);
            collar.position.set(0, 0.064 * S, -0.056 * S);
            shoeGrp.add(sole, upper, toe, collar);
            parent.add(shoeGrp);
        }
    };

    const kickPlinth = markNamedPart(makeMesh('counter_kick_plinth', makeRoundedBox(L.counterW - 0.06 * S, L.kickH, L.counterD - 0.08 * S, 0.012 * S, 2, smooth), matDark));
    kickPlinth.position.set(0, L.kickH * 0.5, 0);
    animGroup.add(kickPlinth);

    const bodyCenterY = L.kickH + L.bodyH * 0.5;
    const frontWallThick = 0.08 * S;
    const frontWall = markNamedPart(makeMesh('counter_front_wall', makeRoundedBox(L.counterW - 0.04 * S, L.bodyH, frontWallThick, 0.014 * S, 2, smooth), matBody));
    frontWall.position.set(0, bodyCenterY, L.counterD * 0.5 - frontWallThick * 0.5 - 0.02 * S);
    animGroup.add(frontWall);

    const sideThick = 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(`counter_side_${tag}`, makeRoundedBox(sideThick, L.bodyH, L.counterD - 0.04 * S, 0.012 * S, 2, smooth), matWood));
        sidePanel.position.set(sgn * (L.counterW * 0.5 - sideThick * 0.5 - 0.02 * S), bodyCenterY, 0);
        const sideTrim = makeMesh(`counter_side_trim_${tag}`, makeRoundedBox(0.016 * S, 0.036 * S, L.counterD - 0.08 * S, 0.006 * S, 1, 2.5), matChrome);
        sideTrim.position.set(sgn * (L.counterW * 0.5 - 0.016 * S), bodyCenterY + 0.14 * S, 0);
        animGroup.add(sidePanel, sideTrim);
    }

    const innerFloor = makeMesh('counter_inner_floor', makeRoundedBox(L.counterW - 0.14 * S, 0.036 * S, L.counterD - 0.14 * S, 0.008 * S, 1, 2.5), matWood);
    innerFloor.position.set(0, L.kickH + 0.018 * S, -0.02 * S);
    animGroup.add(innerFloor);

    const frontFaceZ = L.counterD * 0.5 - 0.02 * S;
    const bayW = (L.counterW - 0.24 * S) * 0.46;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = makeMesh(`counter_front_bay_${tag}`, makeRecessedPanel(bayW, L.bodyH - 0.14 * S, 0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, { face: '+z' }), matBody);
        bay.position.set(sgn * (bayW * 0.5 + 0.045 * S), bodyCenterY, frontFaceZ + 0.012 * S);
        animGroup.add(bay);
    }

    for (const sgn of [-1, 0, 1]) {
        const px = sgn === 0 ? 0 : sgn * (L.counterW * 0.5 - 0.055 * S);
        const pilaster = makeMesh(`counter_pilaster_${sgn + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH + 0.01 * S, 0.042 * S, 0.010 * S, 2, 2.5)), matWood);
        pilaster.position.set(px, bodyCenterY, frontFaceZ + 0.010 * S);
        animGroup.add(pilaster);
    }

    for (const [idx, sy] of [L.kickH + 0.06 * S, L.workY - 0.085 * S].entries()) {
        const rail = makeMesh(`counter_front_chrome_rail_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.03 * S, 0.026 * S, 0.024 * S, 0.008 * S, 1, 2.6)), matChrome);
        rail.position.set(0, sy, frontFaceZ + 0.026 * S);
        animGroup.add(rail);
    }

    const underGlow = makeMesh('counter_underglow_strip', makeRoundedBox(L.counterW - 0.16 * S, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.4), matGlow, false);
    underGlow.position.set(0, L.workY - L.topThick - 0.012 * S, frontFaceZ + 0.016 * S);
    animGroup.add(underGlow);

    const plaqueFrame = markNamedPart(makeMesh('counter_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.024 * S, 0.010 * S, 2, 2.5)), matWood));
    mountOnBounds(plaqueFrame, frontWall, '+z', -0.028 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('counter_front_plaque_decal', plaqueFrame, plaqueDecalMat, [0.51 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const worktop = markNamedPart(makeMesh('counter_worktop', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.04 * S, L.topThick, L.counterD + 0.04 * S, 0.018 * S, 2, smooth)), matTop));
    worktop.position.set(0, L.workY - L.topThick * 0.5, 0);
    animGroup.add(worktop);

    const topLip = makeMesh('counter_worktop_trim', makeRoundedBox(L.counterW + 0.056 * S, 0.022 * S, L.counterD + 0.056 * S, 0.008 * S, 1, 2.5), matChrome);
    topLip.position.set(0, L.workY - L.topThick * 0.5, 0);
    animGroup.add(topLip);

    const frontLedge = markNamedPart(makeMesh('counter_transaction_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.08 * S, 0.044 * S, L.ledgeD, 0.014 * S, 2, smooth)), matWood));
    frontLedge.position.set(0, L.ledgeY - 0.022 * S, L.ledgeZ);
    animGroup.add(frontLedge);

    const riserW = L.counterW - 0.16 * S;
    const riserPanel = makeMesh('counter_ledge_riser', makeRoundedBox(riserW, L.ledgeY - L.workY, 0.036 * S, 0.008 * S, 1, 2.5), matBody);
    riserPanel.position.set(0, (L.workY + L.ledgeY) * 0.5 - 0.01 * S, L.ledgeZ - L.ledgeD * 0.28);
    animGroup.add(riserPanel);

    for (const bx of [-riserW * 0.44, 0, riserW * 0.44]) {
        makeStrutBetween(`counter_ledge_bracket_${Math.round((bx + 2) * 10)}`, [bx, L.workY - 0.005 * S, L.ledgeZ + 0.04 * S], [bx, L.ledgeY - 0.03 * S, L.ledgeZ + 0.06 * S], 0.012 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    }

    const cubbyW = L.counterW - L.doorW - 0.24 * S;
    const cubbyX = L.doorW * 0.5 + 0.03 * S;
    const rearCubby = markNamedPart(makeMesh('counter_rear_shoe_cubby', makeRecessedPanel(cubbyW, L.bodyH - 0.06 * S, 0.44 * S, 0.028 * S, 0.38 * S, 0.006 * S, { face: '-z' }), matWood));
    rearCubby.position.set(cubbyX, bodyCenterY, -L.counterD * 0.5 + 0.24 * S);
    animGroup.add(rearCubby);

    const midShelfY = L.kickH + 0.31 * S;
    const cubbyShelf = makeMesh('counter_cubby_shelf', makeRoundedBox(cubbyW - 0.06 * S, 0.028 * S, 0.36 * S, 0.006 * S, 1, 2.5), matWood);
    cubbyShelf.position.set(cubbyX, midShelfY, -L.counterD * 0.5 + 0.22 * S);
    animGroup.add(cubbyShelf);

    const cubbyDiv = makeMesh('counter_cubby_divider', makeRoundedBox(0.026 * S, L.bodyH - 0.10 * S, 0.35 * S, 0.006 * S, 1, 2.5), matWood);
    cubbyDiv.position.set(cubbyX, bodyCenterY, -L.counterD * 0.5 + 0.22 * S);
    animGroup.add(cubbyDiv);

    const slotOffset = cubbyW * 0.24;
    addShoePair('cubby_shoe_lo_l', animGroup, cubbyX - slotOffset, L.kickH + 0.048 * S, -L.counterD * 0.5 + 0.20 * S, Math.PI, matShoeA, 1);
    addShoePair('cubby_shoe_lo_r', animGroup, cubbyX + slotOffset, L.kickH + 0.048 * S, -L.counterD * 0.5 + 0.20 * S, Math.PI, matShoeB, -1);
    addShoePair('cubby_shoe_hi_l', animGroup, cubbyX - slotOffset, midShelfY + 0.014 * S, -L.counterD * 0.5 + 0.20 * S, Math.PI, matShoeB, 1);
    addShoePair('cubby_shoe_hi_r', animGroup, cubbyX + slotOffset, midShelfY + 0.014 * S, -L.counterD * 0.5 + 0.20 * S, Math.PI, matShoeA, -1);

    const rightBayX = -L.counterW * 0.5 + L.doorW * 0.5 + 0.09 * S;
    const doorBayY = L.kickH + L.doorH * 0.5 + 0.01 * S;
    const rearServiceCavity = markNamedPart(makeMesh('counter_rear_service_cavity', makeRecessedPanel(L.doorW, L.doorH, 0.42 * S, 0.024 * S, 0.36 * S, 0.005 * S, { face: '-z' }), matWood));
    rearServiceCavity.position.set(rightBayX, doorBayY, -L.counterD * 0.5 + 0.23 * S);
    animGroup.add(rearServiceCavity);

    const cavShelf = makeMesh('counter_service_inner_shelf', makeRoundedBox(L.doorW - 0.05 * S, 0.024 * S, 0.32 * S, 0.005 * S, 1, 2.5), matTop);
    cavShelf.position.set(rightBayX, doorBayY, -L.counterD * 0.5 + 0.22 * S);
    animGroup.add(cavShelf);

    const doorHingeX = rightBayX - L.doorW * 0.5 + 0.006 * S;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, doorBayY, -L.counterD * 0.5 + 0.016 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.45, 0] });
    const doorPanel = markNamedPart(makeMesh('counter_rear_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.012 * S, L.doorH - 0.012 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matBody));
    doorPanel.position.set((L.doorW - 0.012 * S) * 0.5, 0, -0.012 * S);
    const doorHandle = makeMesh('counter_rear_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matChrome);
    doorHandle.position.set(L.doorW - 0.052 * S, 0.04 * S, -0.032 * S);
    doorROff.add(doorPanel, doorHandle);

    const drawerY = L.workY - L.topThick - L.drawerH * 0.5 - 0.018 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [rightBayX, drawerY, -L.counterD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('counter_cash_drawer_box', makeRecessedPanel(L.drawerW - 0.02 * S, L.drawerH - 0.01 * S, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('counter_cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, 2.5)), matAccent);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('counter_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matChrome);
    drawerPull.position.set(0, 0, -0.028 * S);
    for (let i = 0; i < 3; i++) {
        const tagChip = makeMesh(`drawer_shoe_tag_${i}`, makeRoundedBox(0.065 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.4), i === 1 ? matAccent : matCream);
        tagChip.position.set((-0.11 + i * 0.11) * S, -L.drawerH * 0.24, 0.16 * S + (rand() - 0.5) * 0.03 * S);
        tagChip.rotation.y = (rand() - 0.5) * 0.14;
        drawerOff.add(tagChip);
    }
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const posX = -L.counterW * 0.28;
    const posZ = -0.10 * S;
    const posBase = markNamedPart(makeMesh('counter_pos_stand', makeRoundedBox(0.18 * S, 0.032 * S, 0.16 * S, 0.010 * S, 2, 2.5), matDark));
    posBase.position.set(posX, L.workY + 0.014 * S, posZ);
    const posNeck = makeMesh('counter_pos_neck', makeRoundedBox(0.052 * S, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.5), matChrome);
    posNeck.position.set(posX, L.workY + 0.095 * S, posZ + 0.01 * S);
    posNeck.rotation.x = 0.22;
    const posHead = markNamedPart(makeMesh('counter_pos_monitor', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matDark));
    posHead.position.set(posX, L.workY + 0.205 * S, posZ - 0.01 * S);
    posHead.rotation.x = -0.34;
    animGroup.add(posBase, posNeck, posHead);
    mountSurfaceDecal('counter_pos_screen_decal', posHead, posScreenMat, [0.275 * S, 0.155 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const matRubberPad = makeMesh('counter_return_mat', makeRoundedBox(0.36 * S, 0.010 * S, 0.26 * S, 0.005 * S, 1, 2.5), matDark);
    matRubberPad.position.set(L.counterW * 0.20, L.workY + 0.004 * S, -0.06 * S);
    animGroup.add(matRubberPad);
    addShoePair('counter_top_shoe', animGroup, L.counterW * 0.20, L.workY + 0.008 * S, -0.06 * S, 0.22, matShoeA, 1);

    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle * 1.06, 0.095 * S], [L.rBottle * 0.55, 0.145 * S], [L.rBottle * 0.45, 0.175 * S], [0, 0.175 * S]
    ], 12);
    const sprayX = L.counterW * 0.38;
    const sprayZ = -0.14 * S;
    const sprayBottle = markNamedPart(makeMesh('counter_sanitizer_bottle', bottleGeo, matCream));
    sprayBottle.position.set(sprayX, L.workY - 0.002 * S, sprayZ);
    const sprayNozzle = makeMesh('counter_sanitizer_nozzle', makeRoundedBox(0.034 * S, 0.032 * S, 0.072 * S, 0.008 * S, 1, 2.4), matAccent);
    sprayNozzle.position.set(sprayX, L.workY + 0.186 * S, sprayZ + 0.014 * S);
    animGroup.add(sprayBottle, sprayNozzle);
    bottleGeo.dispose();

    const sizerBase = markNamedPart(makeMesh('counter_shoe_sizer_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.28 * S, 0.006 * S, 1, 2.5)), matChrome));
    sizerBase.position.set(-L.counterW * 0.28, L.ledgeY + 0.004 * S, L.ledgeZ);
    sizerBase.rotation.y = 0.35;
    const sizerHeel = makeMesh('counter_shoe_sizer_heel', makeRoundedBox(0.088 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAccent);
    sizerHeel.position.set(-L.counterW * 0.28 - 0.036 * S, L.ledgeY + 0.022 * S, L.ledgeZ - 0.10 * S);
    sizerHeel.rotation.y = 0.35;
    animGroup.add(sizerBase, sizerHeel);

    const pinGeo = makeLatheProfile([
        [0, 0], [L.rPin * 0.62, 0], [L.rPin, 0.075 * S], [L.rPin * 1.04, 0.135 * S],
        [L.rPin * 0.48, 0.215 * S], [L.rPin * 0.44, 0.255 * S], [L.rPin * 0.62, 0.295 * S],
        [L.rPin * 0.48, 0.335 * S], [0, 0.345 * S]
    ], 12);
    const stripeGeo = makeLatheProfile([
        [0, 0.218 * S], [L.rPin * 0.50, 0.218 * S], [L.rPin * 0.48, 0.244 * S], [0, 0.244 * S]
    ], 12);
    const deskPinX = L.counterW * 0.34;
    const deskPin = markNamedPart(makeMesh('counter_decor_pin', pinGeo, matCream));
    deskPin.position.set(deskPinX, L.ledgeY - 0.002 * S, L.ledgeZ);
    const deskPinStripe = makeMesh('counter_decor_pin_stripe', stripeGeo, matAccent);
    deskPinStripe.position.set(deskPinX, L.ledgeY - 0.002 * S, L.ledgeZ);
    const deskBall = markNamedPart(makeMesh('counter_decor_ball', new THREE.SphereGeometry(L.rBall, 14, 12), matShoeB));
    deskBall.position.set(deskPinX - 0.13 * S, L.ledgeY + L.rBall - 0.008 * S, L.ledgeZ);
    animGroup.add(deskPin, deskPinStripe, deskBall);

    if (hasNeonSign) {
        const postX = L.signW * 0.44;
        const postZ = L.ledgeZ - 0.02 * S;
        const postBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.018 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flange = makeMesh(`sign_post_flange_${tag}`, postBaseGeo, matChrome);
            flange.position.set(sgn * postX, L.ledgeY - 0.002 * S, postZ);
            animGroup.add(flange);
            makeStrutBetween(`sign_post_${tag}`, [sgn * postX, L.ledgeY, postZ], [sgn * postX, L.signY - L.signH * 0.40, postZ], L.rPost, matChrome, { parent: animGroup, embed: 0.02 * S });
        }
        postBaseGeo.dispose();

        const signBody = markNamedPart(makeMesh('counter_marquee_box', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.088 * S, 0.026 * S, 2, smooth)), matBody));
        signBody.position.set(0, L.signY, postZ);
        animGroup.add(signBody);

        for (const [idx, ny] of [L.signY + L.signH * 0.5 + 0.012 * S, L.signY - L.signH * 0.5 - 0.012 * S].entries()) {
            const neonBar = makeMesh(`counter_marquee_neon_${idx}`, makeRoundedBox(L.signW - 0.06 * S, 0.020 * S, 0.026 * S, 0.008 * S, 1, 2.4), matGlow, false);
            neonBar.position.set(0, ny, postZ + 0.036 * S);
            animGroup.add(neonBar);
        }

        mountSurfaceDecal('counter_marquee_front_decal', signBody, marqueeDecalMat, [L.signW - 0.08 * S, L.signH - 0.05 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('counter_marquee_back_decal', signBody, marqueeDecalMat, [L.signW - 0.08 * S, L.signH - 0.05 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const crestPin = makeMesh('marquee_crest_pin', pinGeo, matCream);
        crestPin.position.set(L.signW * 0.36, L.signY + L.signH * 0.44, postZ);
        crestPin.rotation.z = -0.22;
        const crestStripe = makeMesh('marquee_crest_stripe', stripeGeo, matAccent);
        crestStripe.position.copy(crestPin.position);
        crestStripe.rotation.copy(crestPin.rotation);
        animGroup.add(crestPin, crestStripe);
    }

    pinGeo.dispose();
    stripeGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.workY, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.ledgeY, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bowling_shoe_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: built_in_fireplace | Pack: interior | OpenPoly3D V1.0 Recipe
// Built-in architectural hearth with recessed firebrick box, hinged glass firescreen doors, sliding ash drawer, and optional chimney breast.

export const meta = {
    id: 'built_in_fireplace',
    name: 'Built-In Fireplace',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['built_in_fireplace', 'openable_firescreen', 'mantel_display', 'warm_light_source'],
    sceneTags: ['fireplace', 'hearth', 'interior', 'furniture', 'chimney', 'cozy', 'living_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'craftsman_brick', options: ['craftsman_brick', 'nordic_limestone', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasChimneyBreast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Craftsman Brick Hearth', values: { colorway: 'craftsman_brick', accentColor: '', widthSpan: 1.55, hasChimneyBreast: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low Mantel', values: { colorway: 'nordic_limestone', accentColor: '', widthSpan: 1.25, hasChimneyBreast: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Estate Hearth', values: { colorway: 'modern_slate', accentColor: '', widthSpan: 1.85, hasChimneyBreast: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Fireside Evening', values: { colorway: 'craftsman_brick', accentColor: '#FF8C24', widthSpan: 1.50, hasChimneyBreast: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Shelf Fireplace', values: { colorway: 'nordic_limestone', accentColor: '#FFAD42', widthSpan: 1.65, hasChimneyBreast: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_armchair_ottoman', 'firewood_log_rack', 'living_room_coffee_table', 'framed_wall_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['craftsman_brick', 'nordic_limestone', 'modern_slate'], 'craftsman_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.85, 1.55);
    const hasChimneyBreast = options.hasChimneyBreast !== undefined ? Boolean(options.hasChimneyBreast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasChimneyBreast, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        craftsman_brick: {
            stone: '#9A5A46', hearth: '#686D76', wood: '#7C4F2B',
            iron: '#2E333B', brass: '#D4A24C', firebrick: '#3D3532',
            ceramic: '#3B6E68', cream: '#FFF3DF', glow: '#FF8C24'
        },
        nordic_limestone: {
            stone: '#DDD6C8', hearth: '#9AA0A8', wood: '#C89F72',
            iron: '#3A414A', brass: '#C8A45D', firebrick: '#45423E',
            ceramic: '#4B728E', cream: '#FFF8EC', glow: '#FF9E2C'
        },
        modern_slate: {
            stone: '#525964', hearth: '#383E48', wood: '#5A3A22',
            iron: '#22262E', brass: '#B8C4D0', firebrick: '#2E2B2A',
            ceramic: '#C94A3E', cream: '#F6EFE6', glow: '#FF7A1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.craftsman_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = widthSpan * S;
    const bodyD = 0.54 * S;
    const hearthH = 0.14 * S;
    const surroundH = 1.06 * S;
    const mantelH = 0.095 * S;
    const fireW = Math.min(bodyW * 0.56, 0.90 * S);
    const fireH = 0.66 * S;
    const fireD = 0.36 * S;

    const L = strictLayout({
        S,
        bodyW,
        bodyD,
        zBack: -bodyD * 0.5,
        zFront: bodyD * 0.5,
        hearthH,
        hearthW: bodyW + 0.18 * S,
        hearthD: bodyD + 0.24 * S,
        surroundH,
        mantelY: hearthH + surroundH,
        mantelH,
        mantelTopY: hearthH + surroundH + mantelH,
        mantelW: bodyW + 0.20 * S,
        mantelD: bodyD + 0.14 * S,
        chimneyW: bodyW * 0.80,
        chimneyH: 0.76 * S,
        chimneyD: bodyD * 0.80,
        fireW,
        fireH,
        fireD,
        fireCenterY: hearthH + fireH * 0.5 + 0.02 * S,
        ashStroke: 0.20 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_fp_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matHearth = makeMat('mat_fp_hearth', 'stone_mineral', { color: pal.hearth, roughness: 0.84, metalness: 0.03 });
    const matFirebrick = makeMat('mat_fp_firebrick', 'stone_mineral', { color: pal.firebrick, roughness: 0.92, metalness: 0.0 });
    const matWood = makeMat('mat_fp_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matBark = makeMat('mat_fp_bark', 'wood_natural', { color: '#5A3A22', roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_fp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_fp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCeramic = makeMat('mat_fp_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matCream = makeMat('mat_fp_cream', 'secondary_trim', { color: pal.cream, roughness: 0.48, metalness: 0.02 });
    const matGlass = makeMat('mat_fp_glass', 'glass_clear', {
        color: '#C8E4F0', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_fp_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlame = makeMat('mat_fp_flame', 'emissive_core', {
        color: '#FFD26A', roughness: 0.12, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    const decalClock = makeCanvasDecal('decal_fp_clock', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
            const r1 = rad * 0.89;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.strokeStyle = '#22262E';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.034;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.36, cy - rad * 0.28);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.48, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.08)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('XII', cx, cy - rad * 0.50, rad * 0.6);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.craftsman_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fp_stone) matByName.mat_fp_stone.color.set(p.stone);
        if (matByName.mat_fp_hearth) matByName.mat_fp_hearth.color.set(p.hearth);
        if (matByName.mat_fp_firebrick) matByName.mat_fp_firebrick.color.set(p.firebrick);
        if (matByName.mat_fp_wood) matByName.mat_fp_wood.color.set(p.wood);
        if (matByName.mat_fp_iron) matByName.mat_fp_iron.color.set(p.iron);
        if (matByName.mat_fp_brass) matByName.mat_fp_brass.color.set(p.brass);
        if (matByName.mat_fp_ceramic) matByName.mat_fp_ceramic.color.set(p.ceramic);
        if (matByName.mat_fp_cream) matByName.mat_fp_cream.color.set(p.cream);
        if (matByName.mat_fp_ember) {
            matByName.mat_fp_ember.color.set(g);
            setDayEmissive(matByName.mat_fp_ember, g, 0.45);
            setNightEmissive(matByName.mat_fp_ember, g, 1.65);
        }
        if (matByName.mat_fp_flame) {
            setDayEmissive(matByName.mat_fp_flame, g, 0.55);
            setNightEmissive(matByName.mat_fp_flame, g, 1.80);
        }
    });

    // 1. Stepped Hearth Plinth
    const hearthZ = L.zBack + L.hearthD * 0.5;
    const hearthBase = markNamedPart(makeMesh('fireplace_hearth_base', makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.016 * S, 2, L.smooth), matHearth));
    hearthBase.position.set(0, L.hearthH * 0.5, hearthZ);
    const hearthTrim = makeMesh('fireplace_hearth_cap', makeRoundedBox(L.hearthW + 0.024 * S, 0.026 * S, L.hearthD + 0.020 * S, 0.010 * S, 2, L.smooth), matHearth);
    hearthTrim.position.set(0, L.hearthH - 0.013 * S, hearthZ + 0.004 * S);
    animGroup.add(hearthBase, hearthTrim);

    // Sliding Ash-Pan Drawer in Hearth Front
    const ashW = 0.34 * S, ashH = 0.072 * S, ashD = 0.24 * S;
    const ashPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.hearthH * 0.46, L.zBack + L.hearthD + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.ashStroke] }, defaultOpenRatio: openAmount * 0.5
    }));
    const ashOff = makeOffsetGroup(ashPivot, 'drawer_ash_offset', { pos: [0, 0, openAmount * 0.5 * L.ashStroke] });
    const ashBox = makeMesh('fireplace_ash_tray', makeRecessedPanel(ashW, ashH, ashD, 0.016 * S, ashH * 0.72, 0.004 * S, { upAxis: '+y' }), matIron);
    ashBox.position.set(0, 0, -ashD * 0.5);
    const ashFront = makeMesh('fireplace_ash_front', bakeConvexEdgeHighlight(makeRoundedBox(ashW + 0.016 * S, ashH + 0.010 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matIron);
    ashFront.position.set(0, 0, 0.006 * S);
    const ashPull = makeMesh('fireplace_ash_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matBrass);
    ashPull.position.set(0, 0, 0.020 * S);
    ashOff.add(ashBox, ashFront, ashPull);

    // 2. Recessed Firebox Liner & Masonry Surround (True Hollow Cavity, Zero Z-Fighting)
    const linerBorder = 0.036 * S;
    const fireboxLiner = markNamedPart(makeMesh(
        'fireplace_firebox_liner',
        makeRecessedPanel(L.fireW + linerBorder * 2, L.fireH + linerBorder * 2, L.fireD, linerBorder, L.fireD - 0.048 * S, 0.006 * S, { upAxis: '+z' }),
        matFirebrick
    ));
    fireboxLiner.position.set(0, L.fireCenterY, L.zFront - L.fireD * 0.5 - 0.008 * S);
    animGroup.add(fireboxLiner);

    const pierW = (L.bodyW - L.fireW) * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bodyW * 0.5 - pierW * 0.5);
        const pier = markNamedPart(makeMesh(`fireplace_pier_${tag}`, makeRoundedBox(pierW, L.surroundH, L.bodyD, 0.014 * S, 2, L.smooth), matStone));
        pier.position.set(px, L.hearthH + L.surroundH * 0.5 - 0.006 * S, 0);
        const pilaster = makeMesh(`fireplace_pilaster_${tag}`, makeRoundedBox(pierW * 0.62, L.surroundH - 0.08 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matWood);
        pilaster.position.set(px, L.hearthH + L.surroundH * 0.5 - 0.006 * S, L.zFront + 0.012 * S);
        const capBlock = makeMesh(`fireplace_pilaster_cap_${tag}`, makeRoundedBox(pierW * 0.76, 0.055 * S, 0.048 * S, 0.008 * S, 2, L.smooth), matWood);
        capBlock.position.set(px, L.mantelY - 0.034 * S, L.zFront + 0.018 * S);
        animGroup.add(pier, pilaster, capBlock);
    }

    const lintelH = L.surroundH - L.fireH - 0.04 * S;
    const lintel = markNamedPart(makeMesh('fireplace_lintel', makeRoundedBox(L.fireW + 0.036 * S, lintelH, L.bodyD, 0.012 * S, 2, L.smooth), matStone));
    lintel.position.set(0, L.mantelY - lintelH * 0.5, 0);
    const keystoneGeo = makeBeveledExtrude([[-0.068 * S, 0.072 * S], [0.068 * S, 0.072 * S], [0.048 * S, -0.068 * S], [-0.048 * S, -0.068 * S]], 0.038 * S, 0.008 * S);
    const keystone = makeMesh('fireplace_keystone', keystoneGeo, matHearth);
    keystone.position.set(0, L.mantelY - lintelH * 0.54, L.zFront + 0.014 * S);
    keystoneGeo.dispose();
    animGroup.add(lintel, keystone);

    // Rear Masonry Backplate & Service Cleanout Hatch (Back 3/4 Polish)
    const rearD = L.bodyD - L.fireD + 0.02 * S;
    const rearWall = makeMesh('fireplace_rear_housing', makeRoundedBox(L.fireW + 0.036 * S, L.fireH + 0.06 * S, rearD, 0.010 * S, 2, L.smooth), matStone);
    rearWall.position.set(0, L.fireCenterY, L.zBack + rearD * 0.5);
    const rearHatch = markNamedPart(makeMesh('fireplace_rear_cleanout', makeRecessedPanel(0.36 * S, 0.34 * S, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matIron));
    rearHatch.position.set(0, L.hearthH + 0.28 * S, L.zBack - 0.010 * S);
    const rearLatch = makeMesh('fireplace_rear_latch', makeRoundedBox(0.055 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
    rearLatch.position.set(0.11 * S, L.hearthH + 0.28 * S, L.zBack - 0.026 * S);
    animGroup.add(rearWall, rearHatch, rearLatch);

    // Cast-Iron Surround Frame & Grate + Firewood + Embers
    const frameThick = 0.030 * S;
    const frameTop = makeMesh('fireplace_frame_top', makeRoundedBox(L.fireW + frameThick * 2, frameThick, 0.032 * S, 0.006 * S, 1, 2.5), matIron);
    frameTop.position.set(0, L.fireCenterY + L.fireH * 0.5 + frameThick * 0.35, L.zFront + 0.006 * S);
    const frameBot = makeMesh('fireplace_frame_bot', makeRoundedBox(L.fireW + frameThick * 2, frameThick * 0.8, 0.034 * S, 0.006 * S, 1, 2.5), matIron);
    frameBot.position.set(0, L.hearthH + frameThick * 0.4, L.zFront + 0.006 * S);
    animGroup.add(frameTop, frameBot);
    for (const sgn of [-1, 1]) {
        const frameSide = makeMesh(`fireplace_frame_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(frameThick, L.fireH + frameThick, 0.032 * S, 0.006 * S, 1, 2.5), matIron);
        frameSide.position.set(sgn * (L.fireW * 0.5 + frameThick * 0.4), L.fireCenterY, L.zFront + 0.006 * S);
        animGroup.add(frameSide);
    }

    const grateZ = L.zFront - L.fireD * 0.48;
    const grateY = L.hearthH + 0.055 * S;
    const grateW = L.fireW * 0.68;
    for (let i = -2; i <= 2; i++) {
        const bx = (i / 2.2) * (grateW * 0.5);
        makeStrutBetween(`fireplace_grate_bar_${i + 2}`, [bx, grateY, grateZ - 0.11 * S], [bx, grateY, grateZ + 0.11 * S], 0.008 * S, matIron, { parent: animGroup });
        makeStrutBetween(`fireplace_grate_prong_${i + 2}`, [bx, grateY, grateZ + 0.105 * S], [bx, grateY + 0.085 * S, grateZ + 0.12 * S], 0.007 * S, matIron, { parent: animGroup });
    }
    makeStrutBetween('fireplace_grate_cross_f', [-grateW * 0.52, grateY, grateZ + 0.08 * S], [grateW * 0.52, grateY, grateZ + 0.08 * S], 0.009 * S, matIron, { parent: animGroup });
    makeStrutBetween('fireplace_grate_cross_b', [-grateW * 0.52, grateY, grateZ - 0.08 * S], [grateW * 0.52, grateY, grateZ - 0.08 * S], 0.009 * S, matIron, { parent: animGroup });

    const rLog = 0.036 * S;
    const logGeo = makeLatheProfile([[0, -0.17 * S], [rLog * 0.92, -0.17 * S], [rLog, -0.06 * S], [rLog * 0.96, 0.08 * S], [rLog * 0.88, 0.17 * S], [0, 0.17 * S]], 10);
    const logConfigs = [
        { pos: [-0.04 * S, grateY + 0.042 * S, grateZ + 0.01 * S], rot: [0.06, 0.14, Math.PI * 0.5 + 0.05] },
        { pos: [0.05 * S, grateY + 0.044 * S, grateZ - 0.035 * S], rot: [-0.08, -0.22, Math.PI * 0.5 - 0.04] },
        { pos: [0.0, grateY + 0.095 * S, grateZ - 0.008 * S], rot: [0.12, 0.36, Math.PI * 0.5 + 0.18] }
    ];
    logConfigs.forEach((cfg, idx) => {
        const logMesh = makeMesh(`fireplace_log_${idx}`, logGeo, matBark);
        logMesh.position.set(...cfg.pos);
        logMesh.rotation.set(...cfg.rot);
        animGroup.add(logMesh);
    });
    logGeo.dispose();

    const emberBed = markNamedPart(makeMesh('fireplace_ember_bed', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.85, scaleY: 0.32, scaleZ: 0.92, seed: 11 }), matEmber, false));
    emberBed.position.set(0, grateY + 0.018 * S, grateZ);
    animGroup.add(emberBed);

    const flameSpecs = [
        { x: 0.0, z: grateZ - 0.01 * S, h: 0.24 * S, r: 0.044 * S, lean: 0.02 * S },
        { x: -0.085 * S, z: grateZ + 0.01 * S, h: 0.17 * S, r: 0.032 * S, lean: -0.025 * S },
        { x: 0.08 * S, z: grateZ + 0.005 * S, h: 0.19 * S, r: 0.034 * S, lean: 0.022 * S }
    ];
    flameSpecs.forEach((f, idx) => {
        const fGeo = makeTaperedTube(
            [[0, 0, 0], [f.lean * 0.5, f.h * 0.45, 0.01 * S], [-f.lean * 0.3, f.h * 0.80, -0.008 * S], [f.lean * 0.6, f.h, 0]],
            [f.r, f.r * 0.85, f.r * 0.42, 0.004 * S],
            10, 8, { capEnds: true }
        );
        const fMesh = makeMesh(`fireplace_flame_${idx}`, fGeo, matFlame, false);
        fMesh.position.set(f.x, grateY + 0.085 * S, f.z);
        animGroup.add(fMesh);
    });

    // 3. Articulated Twin Glass Firescreen Doors (Hinged at ±fireW/2, Swing Outward toward +Z)
    const doorW = L.fireW * 0.5 - 0.008 * S;
    const doorH = L.fireH - 0.016 * S;
    const barW = 0.026 * S;
    const doorD = 0.020 * S;
    const maxDoorRad = (105 * Math.PI) / 180;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.fireW * 0.5 + 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.fireCenterY, L.zFront + 0.018 * S], {
            role: 'firescreen_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * maxDoorRad, 0] });
        const inward = -sgn;
        const midX = inward * doorW * 0.5;

        const topRail = makeMesh(`door_${tag}_top`, makeRoundedBox(doorW, barW, doorD, 0.005 * S, 1, 2.5), matIron);
        topRail.position.set(midX, doorH * 0.5 - barW * 0.5, 0);
        const botRail = makeMesh(`door_${tag}_bot`, makeRoundedBox(doorW, barW, doorD, 0.005 * S, 1, 2.5), matIron);
        botRail.position.set(midX, -doorH * 0.5 + barW * 0.5, 0);
        const outerStile = makeMesh(`door_${tag}_stile_out`, makeRoundedBox(barW, doorH, doorD, 0.005 * S, 1, 2.5), matIron);
        outerStile.position.set(inward * barW * 0.5, 0, 0);
        const innerStile = makeMesh(`door_${tag}_stile_in`, makeRoundedBox(barW, doorH, doorD, 0.005 * S, 1, 2.5), matIron);
        innerStile.position.set(inward * (doorW - barW * 0.5), 0, 0);
        const mullionV = makeMesh(`door_${tag}_mullion`, makeRoundedBox(0.012 * S, doorH - barW * 1.6, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
        mullionV.position.set(midX, 0, 0);
        const glassPane = makeMesh(`door_${tag}_glass`, makeRoundedBox(doorW - barW * 1.7, doorH - barW * 1.7, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        glassPane.position.set(midX, 0, 0);
        const knob = makeMesh(`door_${tag}_knob`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
        knob.position.set(inward * (doorW - barW * 0.55), 0, 0.018 * S);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const knuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
            knuckle.position.set(0, hy, -0.006 * S);
            doorOff.add(knuckle);
        }
        doorOff.add(topRail, botRail, outerStile, innerStile, mullionV, glassPane, knob);
    }

    // 4. Sculpted Mantel Shelf & Corbels
    const mantelZ = L.zBack + L.mantelD * 0.5;
    const mantelShelf = markNamedPart(makeMesh('fireplace_mantel_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelH, L.mantelD, 0.016 * S, 2, L.smooth)), matWood));
    mantelShelf.position.set(0, L.mantelY + L.mantelH * 0.5, mantelZ);
    const mantelTrim = makeMesh('fireplace_mantel_trim', makeRoundedBox(L.mantelW - 0.05 * S, 0.032 * S, L.mantelD - 0.04 * S, 0.008 * S, 2, L.smooth), matWood);
    mantelTrim.position.set(0, L.mantelY - 0.014 * S, mantelZ - 0.008 * S);
    animGroup.add(mantelShelf, mantelTrim);

    const corbelGeo = makeBeveledExtrude([[0, 0], [0.09 * S, 0], [0.09 * S, -0.05 * S], [0.025 * S, -0.14 * S], [0, -0.14 * S]], 0.058 * S, 0.008 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const corbel = makeMesh(`fireplace_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
        corbel.position.set(sgn * (L.bodyW * 0.5 - pierW * 0.5), L.mantelY + 0.004 * S, L.zFront + 0.004 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 5. Optional Overmantel Chimney Breast + Mantel Clock Plaque + Crown Cornice
    if (hasChimneyBreast) {
        const chZ = L.zBack + L.chimneyD * 0.5;
        const chCenterY = L.mantelTopY + L.chimneyH * 0.5 - 0.008 * S;
        const chimneyBody = markNamedPart(makeMesh('fireplace_chimney_breast', makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyD, 0.016 * S, 2, L.smooth), matStone));
        chimneyBody.position.set(0, chCenterY, chZ);

        const overPanel = makeMesh('fireplace_overmantel_panel', makeRecessedPanel(L.chimneyW * 0.72, L.chimneyH * 0.62, 0.034 * S, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood);
        overPanel.position.set(0, chCenterY - 0.01 * S, chZ + L.chimneyD * 0.5 + 0.008 * S);

        const rClock = 0.135 * S;
        const clockCaseGeo = makeLatheProfile([[0, 0], [rClock * 1.06, 0], [rClock * 1.08, 0.026 * S], [rClock * 0.96, 0.042 * S], [0, 0.042 * S]], 18);
        clockCaseGeo.rotateX(Math.PI * 0.5);
        const clockCase = markNamedPart(makeMesh('fireplace_mantel_clock', clockCaseGeo, matBrass));
        mountOnBounds(clockCase, overPanel, '+z', 0.004 * S);
        mountSurfaceDecal('fireplace_clock_face', clockCase, decalClock, [rClock * 1.78, rClock * 1.78], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
        clockCaseGeo.dispose();

        const crown = makeMesh('fireplace_crown_molding', makeRoundedBox(L.chimneyW + 0.08 * S, 0.068 * S, L.chimneyD + 0.07 * S, 0.012 * S, 2, L.smooth), matWood);
        crown.position.set(0, L.mantelTopY + L.chimneyH - 0.034 * S, chZ + 0.015 * S);

        const rFlue = 0.11 * S;
        const flueGeo = makeLatheProfile([[0, 0], [rFlue * 1.25, 0], [rFlue * 1.25, 0.025 * S], [rFlue, 0.030 * S], [rFlue, 0.085 * S], [rFlue * 0.86, 0.085 * S], [rFlue * 0.86, 0.030 * S], [0, 0.030 * S]], 14);
        const flueCollar = makeMesh('fireplace_flue_collar', flueGeo, matIron);
        flueCollar.position.set(0, L.mantelTopY + L.chimneyH - 0.006 * S, chZ);
        flueGeo.dispose();

        animGroup.add(chimneyBody, overPanel, crown, flueCollar);
    }

    // 6. Cozy Asymmetric Mantel & Hearth Props (Candlesticks, Books, Ceramic Vase, Tool Stand)
    const rCandle = 0.034 * S;
    const holderGeo = makeLatheProfile([[0, 0], [rCandle * 1.3, 0], [rCandle * 1.1, 0.018 * S], [rCandle * 0.42, 0.032 * S], [rCandle * 0.36, 0.095 * S], [rCandle * 0.95, 0.11 * S], [0, 0.11 * S]], 12);
    const waxGeo = makeLatheProfile([[0, 0], [rCandle * 0.56, 0], [rCandle * 0.54, 0.085 * S], [0, 0.085 * S]], 10);
    for (const [idx, dx, hScale] of [[0, L.mantelW * 0.37, 1.0], [1, L.mantelW * 0.29, 0.78]]) {
        const holder = makeMesh(`fireplace_candlestick_${idx}`, holderGeo, matBrass);
        holder.position.set(dx, L.mantelTopY - 0.004 * S, L.zFront + 0.025 * S);
        holder.scale.set(1, hScale, 1);
        const wax = makeMesh(`fireplace_candle_wax_${idx}`, waxGeo, matCream);
        wax.position.set(dx, L.mantelTopY + 0.105 * S * hScale - 0.004 * S, L.zFront + 0.025 * S);
        const wick = makeMesh(`fireplace_candle_flame_${idx}`, new THREE.SphereGeometry(0.010 * S, 6, 6), matFlame, false);
        wick.position.set(dx, L.mantelTopY + 0.105 * S * hScale + 0.092 * S, L.zFront + 0.025 * S);
        wick.scale.set(0.7, 1.5, 0.7);
        animGroup.add(holder, wax, wick);
    }
    holderGeo.dispose();
    waxGeo.dispose();

    const rVase = 0.056 * S;
    const vaseGeo = makeLatheProfile([[0, 0], [rVase * 0.72, 0], [rVase, 0.075 * S], [rVase * 0.92, 0.14 * S], [rVase * 0.46, 0.185 * S], [rVase * 0.54, 0.22 * S], [rVase * 0.38, 0.22 * S], [0, 0.19 * S]], 14);
    const vase = makeMesh('fireplace_mantel_vase', vaseGeo, matCeramic);
    vase.position.set(-L.mantelW * 0.35, L.mantelTopY - 0.004 * S, L.zFront + 0.020 * S);
    animGroup.add(vase);
    vaseGeo.dispose();

    const bookColors = [matCeramic, matWood, matStone];
    for (let b = 0; b < 3; b++) {
        const book = makeMesh(`fireplace_mantel_book_${b}`, makeRoundedBox(0.15 * S, 0.026 * S, 0.11 * S, 0.004 * S, 1, 2.4), bookColors[b]);
        book.position.set(-L.mantelW * 0.21, L.mantelTopY + 0.013 * S + b * 0.026 * S - 0.003 * S, L.zFront + 0.016 * S);
        book.rotation.y = (rand() - 0.5) * 0.18;
        animGroup.add(book);
    }

    // Hearth Fireside Tool Stand (Right Side)
    const toolX = -L.hearthW * 0.41;
    const toolZ = L.zFront + 0.12 * S;
    const toolBase = markNamedPart(makeMesh('fireplace_tool_stand_base', makeRoundedBox(0.13 * S, 0.022 * S, 0.13 * S, 0.010 * S, 2, 2.5), matIron));
    toolBase.position.set(toolX, L.hearthH + 0.010 * S, toolZ);
    animGroup.add(toolBase);
    makeStrutBetween('fireplace_tool_post', [toolX, L.hearthH + 0.015 * S, toolZ], [toolX, L.hearthH + 0.54 * S, toolZ], 0.009 * S, matIron, { parent: animGroup });
    makeStrutBetween('fireplace_tool_crossbar', [toolX - 0.055 * S, L.hearthH + 0.51 * S, toolZ], [toolX + 0.055 * S, L.hearthH + 0.51 * S, toolZ], 0.007 * S, matBrass, { parent: animGroup });
    makeStrutBetween('fireplace_poker_shaft', [toolX - 0.036 * S, L.hearthH + 0.50 * S, toolZ + 0.008 * S], [toolX - 0.036 * S, L.hearthH + 0.07 * S, toolZ + 0.008 * S], 0.006 * S, matIron, { parent: animGroup });
    makeStrutBetween('fireplace_shovel_shaft', [toolX + 0.036 * S, L.hearthH + 0.50 * S, toolZ + 0.008 * S], [toolX + 0.036 * S, L.hearthH + 0.10 * S, toolZ + 0.008 * S], 0.006 * S, matIron, { parent: animGroup });
    const shovelBlade = makeMesh('fireplace_shovel_blade', makeRoundedBox(0.055 * S, 0.075 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
    shovelBlade.position.set(toolX + 0.036 * S, L.hearthH + 0.072 * S, toolZ + 0.008 * S);
    animGroup.add(shovelBlade);

    // Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.mantelTopY, L.zFront + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, grateY + 0.08 * S, grateZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasChimneyBreast ? L.mantelTopY + L.chimneyH : L.mantelTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_fireplace_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
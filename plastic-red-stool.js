// Asset: plastic_red_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'plastic_red_stool',
    name: 'Plastic Red Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'stackable_prop', 'surface_placement'],
    sceneTags: ['stool', 'plastic', 'red', 'furniture', 'interior', 'seating', 'diner', 'kopitiam', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kopitiam_red', options: ['kopitiam_red', 'hawker_blue', 'retro_jade', 'cream_diner'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.45, min: 0.40, max: 0.50, step: 0.02 },
        hasFootrestRungs: { type: 'boolean', group: 'structure', default: true },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Classic Red Stool', values: { colorway: 'kopitiam_red', accentColor: '', seatHeight: 0.45, hasFootrestRungs: true, hasSeatCushion: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Nesting Stool', values: { colorway: 'kopitiam_red', accentColor: '', seatHeight: 0.42, hasFootrestRungs: false, hasSeatCushion: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Tall Padded Jade', values: { colorway: 'retro_jade', accentColor: '', seatHeight: 0.48, hasFootrestRungs: true, hasSeatCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Stall Stool', values: { colorway: 'kopitiam_red', accentColor: '#FF9E2C', seatHeight: 0.44, hasFootrestRungs: true, hasSeatCushion: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blue Cushioned Stool', values: { colorway: 'hawker_blue', accentColor: '#00E5FF', seatHeight: 0.46, hasFootrestRungs: false, hasSeatCushion: true, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['folding_diner_table', 'plastic_crate_stack', 'retro_ceiling_fan', 'kopitiam_coffee_cup_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kopitiam_red', 'hawker_blue', 'retro_jade', 'cream_diner'], 'kopitiam_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.40, 0.50, 0.45);
    const hasFootrestRungs = options.hasFootrestRungs !== undefined ? Boolean(options.hasFootrestRungs) : true;
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasFootrestRungs, hasSeatCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kopitiam_red: { primary: '#D92B2B', trim: '#AD1E20', rubber: '#282C34', cushion: '#F2E5C9', hardware: '#D0D6DE', glow: '#FF9E2C' },
        hawker_blue: { primary: '#2569C9', trim: '#1B4F9A', rubber: '#262B33', cushion: '#F4EFE4', hardware: '#C8D2DC', glow: '#00E5FF' },
        retro_jade: { primary: '#2E8F6B', trim: '#216B50', rubber: '#282D34', cushion: '#F6E6C4', hardware: '#D4A24C', glow: '#FF9E2C' },
        cream_diner: { primary: '#EDE3CE', trim: '#CFC0A2', rubber: '#32363E', cushion: '#C93B4B', hardware: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.kopitiam_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatH: seatHeight * S,
        seatW: 0.31 * S,
        seatD: 0.31 * S,
        seatThick: 0.036 * S,
        lipH: 0.024 * S,
        apronH: 0.048 * S,
        apronThick: 0.016 * S,
        topLegX: 0.118 * S,
        topLegZ: 0.118 * S,
        botLegX: 0.174 * S,
        botLegZ: 0.174 * S,
        rLegTop: 0.023 * S,
        rLegMid: 0.0185 * S,
        rLegBot: 0.0145 * S,
        footPadH: 0.024 * S,
        rFootTop: 0.0175 * S,
        rFootBot: 0.021 * S,
        rHoleOuter: 0.032 * S,
        rHoleInner: 0.018 * S,
        rungY: seatHeight * S * 0.31,
        cushionH: 0.042 * S,
        hasFootrestRungs: hasFootrestRungs ? 1 : 0,
        hasSeatCushion: hasSeatCushion ? 1 : 0
    });

    const seatSmooth = Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.35));

    const matPlastic = makeMat('mat_stool_plastic', 'primary_surface', {
        color: pal.primary, roughness: 0.32, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.24, surfaceFinish: 'glossy',
        weathering: 'subtle', aoMode: 'warm'
    });
    const matPlasticTrim = makeMat('mat_stool_plastic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.04,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_stool_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_stool_front_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F2E8';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#9E1B1E';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#9E1B1E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLY-88', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HEAVY DUTY PP', w * 0.5, h * 0.76, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.04, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_stool_rear_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6EFE0';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PP-05  MAX 150KG', w * 0.5, h * 0.50, w - 32);
    }, { width: 256, height: 96, roughness: 0.44, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kopitiam_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_plastic) matByName.mat_stool_plastic.color.set(p.primary);
        if (matByName.mat_stool_plastic_trim) matByName.mat_stool_plastic_trim.color.set(p.trim);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_hardware) matByName.mat_stool_hardware.color.set(p.hardware);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.08);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    const seatTop = markNamedPart(makeMesh(
        'stool_seat_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.026 * S, 2, seatSmooth)),
        matPlastic
    ));
    seatTop.position.set(0, L.seatH - L.seatThick * 0.5, 0);
    animGroup.add(seatTop);

    const seatLip = markNamedPart(makeMesh(
        'stool_seat_lip_rim',
        makeRoundedBox(L.seatW - 0.018 * S, L.lipH, L.seatD - 0.018 * S, 0.014 * S, 2, 2.35),
        matPlasticTrim
    ));
    seatLip.position.set(0, L.seatH - L.seatThick - L.lipH * 0.5 + 0.008 * S, 0);
    animGroup.add(seatLip);

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rHoleOuter, -0.018 * S],
        [L.rHoleOuter, 0.002 * S],
        [L.rHoleOuter - 0.004 * S, 0.005 * S],
        [L.rHoleInner + 0.003 * S, 0.005 * S],
        [L.rHoleInner, 0.001 * S],
        [L.rHoleInner, -0.014 * S],
        [0, -0.014 * S]
    ], 16);
    const holeCollar = markNamedPart(makeMesh('stool_finger_hole_collar', collarGeo, matPlasticTrim));
    holeCollar.position.set(0, L.seatH, 0);
    animGroup.add(holeCollar);
    collarGeo.dispose();

    const wellGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rHoleInner - 0.002 * S, -0.018 * S],
        [L.rHoleInner - 0.002 * S, -0.003 * S],
        [0, -0.003 * S]
    ], 14);
    const holeWell = makeMesh('stool_finger_hole_well', wellGeo, matRubber);
    holeWell.position.set(0, L.seatH, 0);
    animGroup.add(holeWell);
    wellGeo.dispose();

    const apronY = L.seatH - L.seatThick - L.apronH * 0.5 + 0.006 * S;
    const apronSpanX = L.topLegX * 2 - 0.010 * S;
    const apronSpanZ = L.topLegZ * 2 - 0.022 * S;

    const apronF = markNamedPart(makeMesh(
        'stool_apron_f',
        makeRoundedBox(apronSpanX, L.apronH, L.apronThick, 0.006 * S, 1, 2.4),
        matPlastic
    ));
    apronF.position.set(0, apronY, L.topLegZ);

    const apronB = markNamedPart(makeMesh(
        'stool_apron_b',
        makeRoundedBox(apronSpanX, L.apronH, L.apronThick, 0.006 * S, 1, 2.4),
        matPlastic
    ));
    apronB.position.set(0, apronY, -L.topLegZ);

    const apronL = markNamedPart(makeMesh(
        'stool_apron_l',
        makeRoundedBox(L.apronThick, L.apronH - 0.008 * S, apronSpanZ, 0.005 * S, 1, 2.4),
        matPlastic
    ));
    apronL.position.set(L.topLegX, apronY + 0.004 * S, 0);

    const apronR = markNamedPart(makeMesh(
        'stool_apron_r',
        makeRoundedBox(L.apronThick, L.apronH - 0.008 * S, apronSpanZ, 0.005 * S, 1, 2.4),
        matPlastic
    ));
    apronR.position.set(-L.topLegX, apronY + 0.004 * S, 0);
    animGroup.add(apronF, apronB, apronL, apronR);

    const underHubGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.042 * S, 0.030 * S],
        [0, 0.030 * S]
    ], 12);
    const underHub = makeMesh('stool_under_hub', underHubGeo, matPlasticTrim);
    underHub.position.set(0, L.seatH - L.seatThick - 0.026 * S, 0);
    animGroup.add(underHub);
    underHubGeo.dispose();

    const ribBaseY = L.seatH - L.seatThick - 0.012 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'f' : 'b';
        const ribX = makeMesh(
            `stool_rib_x_${tag}`,
            makeRoundedBox(L.topLegX * 1.92, 0.018 * S, 0.009 * S, 0.003 * S, 1, 2.4),
            matPlasticTrim
        );
        ribX.position.set(0, ribBaseY, sgn * 0.056 * S);

        const ribZ = makeMesh(
            `stool_rib_z_${idx === 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.009 * S, 0.016 * S, L.topLegZ * 1.92, 0.003 * S, 1, 2.4),
            matPlasticTrim
        );
        ribZ.position.set(sgn * 0.056 * S, ribBaseY - 0.008 * S, 0);
        animGroup.add(ribX, ribZ);
    }

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFootBot, 0],
        [L.rFootBot, L.footPadH * 0.55],
        [L.rFootTop, L.footPadH],
        [0, L.footPadH]
    ], 12);
    const gussetGeo = makeRoundedBox(0.046 * S, 0.056 * S, 0.046 * S, 0.012 * S, 1, 2.3);

    const legTopY = L.seatH - L.seatThick * 0.45;
    const legBotY = L.footPadH * 0.55;
    const legMidY = (legTopY + legBotY) * 0.5;
    const legMidX = (L.topLegX + L.botLegX) * 0.5;
    const legMidZ = (L.topLegZ + L.botLegZ) * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const pTop = [sx * L.topLegX, legTopY, sz * L.topLegZ];
            const pMid = [sx * legMidX, legMidY, sz * legMidZ];
            const pBot = [sx * L.botLegX, legBotY, sz * L.botLegZ];

            const legGeo = makeTaperedTube(
                [pTop, pMid, pBot],
                [L.rLegTop, L.rLegMid, L.rLegBot],
                10,
                8,
                { profile: 'rect', squareness: 0.42, capEnds: true }
            );
            const legMesh = markNamedPart(makeMesh(`stool_leg_${tag}`, legGeo, matPlastic));
            animGroup.add(legMesh);

            const gusset = makeMesh(`stool_gusset_${tag}`, gussetGeo, matPlasticTrim);
            gusset.position.set(sx * (L.topLegX - 0.004 * S), apronY + 0.006 * S, sz * (L.topLegZ - 0.004 * S));
            animGroup.add(gusset);

            makeStrutBetween(
                `stool_leg_rib_${tag}`,
                [sx * (L.topLegX + 0.012 * S), apronY - 0.014 * S, sz * (L.topLegZ + 0.012 * S)],
                [sx * (L.botLegX + 0.006 * S), L.footPadH + 0.018 * S, sz * (L.botLegZ + 0.006 * S)],
                [0.0075 * S, 0.005 * S],
                matPlasticTrim,
                { parent: animGroup, embed: 0.010 * S }
            );

            const footPad = markNamedPart(makeMesh(`stool_foot_pad_${tag}`, footPadGeo, matRubber));
            footPad.position.set(sx * L.botLegX, 0, sz * L.botLegZ);
            animGroup.add(footPad);
        }
    }
    footPadGeo.dispose();
    gussetGeo.dispose();

    if (hasFootrestRungs) {
        const tRung = (L.rungY - legBotY) / (legTopY - legBotY);
        const rx = L.botLegX + (L.topLegX - L.botLegX) * tRung;
        const rz = L.botLegZ + (L.topLegZ - L.botLegZ) * tRung;

        makeStrutBetween('stool_rung_f', [-rx, L.rungY, rz], [rx, L.rungY, rz], 0.0115 * S, matPlastic, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('stool_rung_b', [-rx, L.rungY, -rz], [rx, L.rungY, -rz], 0.0115 * S, matPlastic, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('stool_rung_l', [rx, L.rungY + 0.004 * S, -rz], [rx, L.rungY + 0.004 * S, rz], 0.011 * S, matPlastic, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('stool_rung_r', [-rx, L.rungY + 0.004 * S, -rz], [-rx, L.rungY + 0.004 * S, rz], 0.011 * S, matPlastic, { parent: animGroup, embed: 0.014 * S });

        const bossGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.009 * S, 1, 2.3);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const boss = makeMesh(`stool_rung_boss_${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`, bossGeo, matPlasticTrim);
                boss.position.set(sx * rx, L.rungY + 0.002 * S, sz * rz);
                animGroup.add(boss);
            }
        }
        bossGeo.dispose();
    }

    if (hasSeatCushion) {
        const cushion = markNamedPart(makeMesh(
            'stool_seat_cushion',
            makeRoundedBox(L.seatW * 0.90, L.cushionH, L.seatD * 0.90, 0.020 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, L.seatH + L.cushionH * 0.5 - 0.005 * S, 0);

        const piping = makeMesh(
            'stool_cushion_piping',
            makeRoundedBox(L.seatW * 0.92, 0.010 * S, L.seatD * 0.92, 0.005 * S, 1, 2.4),
            matPlasticTrim
        );
        piping.position.set(0, L.seatH + 0.006 * S, 0);
        animGroup.add(cushion, piping);

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(
                `stool_cushion_strap_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.020 * S, 0.036 * S, L.seatD * 0.94, 0.006 * S, 1, 2.4),
                matRubber
            );
            strap.position.set(sgn * L.seatW * 0.34, L.seatH - 0.006 * S, 0);
            animGroup.add(strap);
        }
    }

    const frontBadgePlate = makeMesh(
        'stool_front_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.038 * S, 0.010 * S, 0.004 * S, 1, 2.4)),
        matHardware
    );
    mountOnBounds(frontBadgePlate, apronF, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('stool_front_badge_decal', frontBadgePlate, matFrontDecal, [0.086 * S, 0.030 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearBadgePlate = makeMesh(
        'stool_rear_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.4)),
        matHardware
    );
    mountOnBounds(rearBadgePlate, apronB, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('stool_rear_badge_decal', rearBadgePlate, matRearDecal, [0.072 * S, 0.024 * S], { face: '-z', surfaceOffset: 0.0045 });

    const trimF = makeMesh('stool_night_trim_f', makeRoundedBox(0.11 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    trimF.position.set(0, apronY - L.apronH * 0.5 - 0.002 * S, L.topLegZ + 0.004 * S);
    const trimB = makeMesh('stool_night_trim_b', makeRoundedBox(0.11 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    trimB.position.set(0, apronY - L.apronH * 0.5 - 0.002 * S, -L.topLegZ - 0.004 * S);
    animGroup.add(trimF, trimB);

    const seatTopSurfaceY = L.seatH + (hasSeatCushion ? L.cushionH - 0.005 * S : 0);
    addSocket('seat_point', animGroup, [0, seatTopSurfaceY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, seatTopSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
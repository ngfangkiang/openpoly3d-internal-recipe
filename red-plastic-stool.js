// Asset: red_plastic_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Iconic molded polypropylene hawker/kopitiam stackable stool with splayed ribbed legs, center finger-grip slot, arched aprons, rubber feet, and optional footrest rail & tufted cushion.

export const meta = {
    id: 'red_plastic_stool',
    name: 'Red Plastic Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'stackable_furniture', 'surface_placement'],
    sceneTags: ['stool', 'plastic', 'red', 'kopitiam', 'hawker', 'seating', 'furniture', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hawker_red', options: ['hawker_red', 'kopitiam_blue', 'pasar_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.45, min: 0.40, max: 0.50, step: 0.02 },
        hasFootrestRail: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Hawker Red Stool', values: { colorway: 'hawker_red', accentColor: '', seatHeight: 0.45, hasFootrestRail: true, hasCushion: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Compact Stool', values: { colorway: 'hawker_red', accentColor: '', seatHeight: 0.42, hasFootrestRail: false, hasCushion: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Tall Cushioned Bar Stool', values: { colorway: 'kopitiam_blue', accentColor: '', seatHeight: 0.48, hasFootrestRail: true, hasCushion: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Night Stall Stool', values: { colorway: 'hawker_red', accentColor: '#FF9E2C', seatHeight: 0.45, hasFootrestRail: false, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Cafe Cushioned Stool', values: { colorway: 'pasar_jade', accentColor: '#FFF2A6', seatHeight: 0.46, hasFootrestRail: true, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kopitiam_marble_table', 'plastic_stacking_chair', 'hawker_condiment_caddy', 'vintage_ceiling_fan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hawker_red', 'kopitiam_blue', 'pasar_jade'], 'hawker_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.40, 0.50, 0.45);
    const hasFootrestRail = options.hasFootrestRail !== undefined ? Boolean(options.hasFootrestRail) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasFootrestRail, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hawker_red: { plastic: '#D62828', trim: '#A61C24', dark: '#2A2D34', cushion: '#FFF4E0', piping: '#8F1D24', metal: '#B8C4D0', glow: '#FF9E2C' },
        kopitiam_blue: { plastic: '#1E6BB8', trim: '#144D8A', dark: '#252B36', cushion: '#F4E8D1', piping: '#D4A24C', metal: '#C2CDD8', glow: '#00E5FF' },
        pasar_jade: { plastic: '#2A9D6F', trim: '#1D7452', dark: '#242E2B', cushion: '#FFF6E5', piping: '#D4A24C', metal: '#C6CED6', glow: '#FFF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.hawker_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseSeatTopY = seatHeight * S;
    const cushionH = 0.036 * S;
    const L = strictLayout({
        S,
        seatTopY: baseSeatTopY,
        seatSurfaceY: hasCushion ? baseSeatTopY + cushionH : baseSeatTopY + 0.008 * S,
        seatW: 0.30 * S,
        seatD: 0.30 * S,
        seatThick: 0.032 * S,
        skirtH: 0.022 * S,
        padH: 0.008 * S,
        apronH: 0.068 * S,
        apronThick: 0.014 * S,
        legTopHalf: 0.118 * S,
        legBotHalf: 0.168 * S,
        rLegTop: 0.020 * S,
        rLegBot: 0.015 * S,
        footH: 0.022 * S,
        rFootTop: 0.018 * S,
        rFootBot: 0.021 * S,
        railFrac: 0.35,
        rRail: 0.010 * S,
        cushionH,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matPlastic = makeMat('mat_stool_plastic', 'primary_surface', {
        color: pal.plastic, roughness: 0.34, metalness: 0.02,
        clearcoat: 0.24, clearcoatRoughness: 0.32, hdrClearcoat: 0.36,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stool_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_stool_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const frontBadgeDecal = makeCanvasDecal('decal_stool_brand', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#A61C24';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#A61C24';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KOPI 88', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#3A414A';
        ctx.fillText('HEAVY DUTY PP', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 128, roughness: 0.48, transparent: false });

    const rearSpecDecal = makeCanvasDecal('decal_stool_spec', (ctx, w, h) => {
        ctx.fillStyle = '#2A2D34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PP-05  MAX 150KG', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('STACKABLE GRADE A', w * 0.5, h * 0.75, w - 40);
    }, { width: 256, height: 128, roughness: 0.54, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hawker_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_plastic) matByName.mat_stool_plastic.color.set(p.plastic);
        if (matByName.mat_stool_trim) matByName.mat_stool_trim.color.set(p.trim);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_metal) matByName.mat_stool_metal.color.set(p.metal);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.18);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // 1. Molded Square-Rounded Seat Deck, Lower Drip Skirt & Anti-Slip Top Pad
    const seatBody = markNamedPart(makeMesh(
        'stool_seat_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.026 * S, 2, L.smoothness)),
        matPlastic
    ));
    seatBody.position.set(0, L.seatTopY - L.seatThick * 0.5, 0);
    animGroup.add(seatBody);

    const seatSkirt = markNamedPart(makeMesh(
        'stool_seat_rim_skirt',
        makeRoundedBox(L.seatW + 0.016 * S, L.skirtH, L.seatD + 0.016 * S, 0.012 * S, 2, 2.5),
        matTrim
    ));
    seatSkirt.position.set(0, L.seatTopY - L.seatThick - L.skirtH * 0.5 + 0.008 * S, 0);
    animGroup.add(seatSkirt);

    const seatPad = markNamedPart(makeMesh(
        'stool_seat_top_pad',
        makeRoundedBox(L.seatW - 0.040 * S, L.padH, L.seatD - 0.040 * S, 0.014 * S, 2, 2.5),
        matPlastic
    ));
    seatPad.position.set(0, L.seatTopY + L.padH * 0.5 - 0.001 * S, 0);
    animGroup.add(seatPad);

    // Signature Center Finger-Grip Slot (beveled rim + recessed dark cavity)
    const gripRimPts = [
        [-0.048 * S, -0.018 * S], [0.048 * S, -0.018 * S],
        [0.056 * S, 0], [0.048 * S, 0.018 * S],
        [-0.048 * S, 0.018 * S], [-0.056 * S, 0]
    ];
    const gripRimGeo = makeBeveledExtrude(gripRimPts, 0.008 * S, 0.003 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
    const gripRim = markNamedPart(makeMesh('stool_grip_rim', gripRimGeo, matTrim));
    gripRim.rotation.x = -Math.PI * 0.5;
    gripRim.position.set(0, L.seatTopY + L.padH + 0.002 * S, 0);
    const gripSlot = makeMesh('stool_grip_slot', makeRoundedBox(0.072 * S, 0.006 * S, 0.020 * S, 0.006 * S, 1, 2.5), matRubber);
    gripSlot.position.set(0, L.seatTopY + L.padH + 0.004 * S, 0);
    animGroup.add(gripRim, gripSlot);

    // 4 Corner Anti-Slip Molded Dimple Bosses on Seat Top
    const bossGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.006 * S], [0, 0.007 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const boss = makeMesh(`stool_corner_boss_${tag}`, bossGeo, matTrim);
            boss.position.set(sx * (L.seatW * 0.34), L.seatTopY + L.padH - 0.002 * S, sz * (L.seatD * 0.34));
            animGroup.add(boss);
        }
    }
    bossGeo.dispose();

    // 2. Arched Molded Under-Seat Aprons (4 sides) + Structural Underside Cross-Ribs
    const apronSpan = L.legTopHalf * 2.04;
    const apronHalf = apronSpan * 0.5;
    const archPts = [
        [-apronHalf, 0],
        [-apronHalf * 0.62, 0],
        [-apronHalf * 0.35, L.apronH * 0.34],
        [0, L.apronH * 0.42],
        [apronHalf * 0.35, L.apronH * 0.34],
        [apronHalf * 0.62, 0],
        [apronHalf, 0],
        [apronHalf, L.apronH],
        [-apronHalf, L.apronH]
    ];
    const apronGeo = makeBeveledExtrude(archPts, L.apronThick, 0.003 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
    const apronBotY = L.seatTopY - L.seatThick - L.apronH + 0.008 * S;
    const apronOffset = L.legTopHalf - 0.002 * S;

    const apronF = markNamedPart(makeMesh('stool_apron_f', apronGeo, matPlastic));
    apronF.position.set(0, apronBotY, apronOffset);
    const apronB = markNamedPart(makeMesh('stool_apron_b', apronGeo, matPlastic));
    apronB.rotation.y = Math.PI;
    apronB.position.set(0, apronBotY, -apronOffset);
    const apronL = markNamedPart(makeMesh('stool_apron_l', apronGeo, matPlastic));
    apronL.rotation.y = Math.PI * 0.5;
    apronL.position.set(apronOffset, apronBotY, 0);
    const apronR = markNamedPart(makeMesh('stool_apron_r', apronGeo, matPlastic));
    apronR.rotation.y = -Math.PI * 0.5;
    apronR.position.set(-apronOffset, apronBotY, 0);
    animGroup.add(apronF, apronB, apronL, apronR);

    const underRibY = L.seatTopY - L.seatThick - 0.022 * S;
    const underRibX = makeMesh('stool_under_rib_x', makeRoundedBox(apronSpan * 0.96, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    underRibX.position.set(0, underRibY, 0);
    const underRibZ = makeMesh('stool_under_rib_z', makeRoundedBox(0.012 * S, 0.030 * S, apronSpan * 0.96, 0.004 * S, 1, 2.5), matTrim);
    underRibZ.position.set(0, underRibY + 0.003 * S, 0);
    const underHubGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.030 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const underHub = makeMesh('stool_under_hub', underHubGeo, matTrim);
    underHub.position.set(0, underRibY - 0.018 * S, 0);
    animGroup.add(underRibX, underRibZ, underHub);
    underHubGeo.dispose();

    // Front Brand Plaque (+Z) & Rear Spec Plaque (-Z) + Night Reflective Markers
    const frontPlate = markNamedPart(makeMesh('stool_front_badge_plate', makeRoundedBox(0.118 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim));
    frontPlate.position.set(0, apronBotY + L.apronH * 0.68, apronOffset + L.apronThick * 0.5 + 0.006 * S);
    animGroup.add(frontPlate);
    mountSurfaceDecal('stool_front_badge_decal', frontPlate, frontBadgeDecal, [0.106 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rearPlate = markNamedPart(makeMesh('stool_rear_spec_plate', makeRoundedBox(0.118 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim));
    rearPlate.position.set(0, apronBotY + L.apronH * 0.68, -(apronOffset + L.apronThick * 0.5 + 0.006 * S));
    animGroup.add(rearPlate);
    mountSurfaceDecal('stool_rear_spec_decal', rearPlate, rearSpecDecal, [0.106 * S, 0.034 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const nightStripF = makeMesh('stool_night_marker_f', makeRoundedBox(0.084 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    nightStripF.position.set(0, L.seatTopY - L.seatThick - L.skirtH * 0.5 + 0.008 * S, L.seatD * 0.5 + 0.010 * S);
    const nightStripB = makeMesh('stool_night_marker_b', makeRoundedBox(0.084 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    nightStripB.position.set(0, L.seatTopY - L.seatThick - L.skirtH * 0.5 + 0.008 * S, -(L.seatD * 0.5 + 0.010 * S));
    animGroup.add(nightStripF, nightStripB);

    // Asymmetric Side Bag Hook on +X Apron
    const hookBase = markNamedPart(makeMesh('stool_side_bag_hook', makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5), matMetal));
    hookBase.position.set(apronOffset + L.apronThick * 0.5 + 0.010 * S, apronBotY + L.apronH * 0.55, 0.032 * S);
    const hookTip = makeMesh('stool_side_bag_hook_tip', makeRoundedBox(0.012 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    hookTip.position.set(apronOffset + L.apronThick * 0.5 + 0.020 * S, apronBotY + L.apronH * 0.55 + 0.010 * S, 0.032 * S);
    animGroup.add(hookBase, hookTip);

    // 3. Four Splayed Molded Legs, Outer Stiffening Ribs, Stacking Lugs & Non-Slip Rubber Feet
    const legTopY = L.seatTopY - L.seatThick * 0.55;
    const footCapGeo = makeLatheProfile([
        [0, 0], [L.rFootBot, 0], [L.rFootBot, 0.006 * S],
        [L.rFootTop, L.footH], [0, L.footH]
    ], 10);
    const lugGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const tx = sx * L.legTopHalf;
            const tz = sz * L.legTopHalf;
            const bx = sx * L.legBotHalf;
            const bz = sz * L.legBotHalf;

            const leg = markNamedPart(makeStrutBetween(
                `stool_leg_${tag}`,
                [bx, L.footH * 0.55, bz],
                [tx, legTopY, tz],
                [L.rLegBot, L.rLegTop],
                matPlastic,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
            ));
            leg.userData.partRole = 'stool_leg';

            // Outer molded stiffening flange spine
            const ribOut = 0.011 * S;
            makeStrutBetween(
                `stool_leg_rib_${tag}`,
                [bx + sx * ribOut, L.footH + 0.018 * S, bz + sz * ribOut],
                [tx + sx * ribOut, legTopY - 0.022 * S, tz + sz * ribOut],
                [0.007 * S, 0.012 * S],
                matTrim,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
            );

            // Non-slip matte rubber foot cap seated flat on y = 0
            const foot = markNamedPart(makeMesh(`stool_foot_${tag}`, footCapGeo, matRubber));
            foot.position.set(bx, 0, bz);
            animGroup.add(foot);

            // Anti-jam molded stacking lug near upper inner leg corner
            const lugU = 0.84;
            const lx = bx + (tx - bx) * lugU - sx * 0.014 * S;
            const ly = L.footH * 0.55 + (legTopY - L.footH * 0.55) * lugU;
            const lz = bz + (tz - bz) * lugU - sz * 0.014 * S;
            const lug = makeMesh(`stool_stack_lug_${tag}`, lugGeo, matTrim);
            lug.position.set(lx, ly, lz);
            animGroup.add(lug);
        }
    }
    footCapGeo.dispose();
    lugGeo.dispose();

    // 4. Optional Structure: 4-Sided Mid-Height Footrest Rail Ring + Stainless Scuff Sleeves
    if (hasFootrestRail) {
        const railY = L.footH * 0.55 + (legTopY - L.footH * 0.55) * L.railFrac;
        const railHalf = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * L.railFrac;
        const railSpecs = [
            { tag: 'f', a: [-railHalf, railY, railHalf], b: [railHalf, railY, railHalf], scA: [-railHalf * 0.42, railY, railHalf], scB: [railHalf * 0.42, railY, railHalf] },
            { tag: 'b', a: [-railHalf, railY, -railHalf], b: [railHalf, railY, -railHalf], scA: [-railHalf * 0.42, railY, -railHalf], scB: [railHalf * 0.42, railY, -railHalf] },
            { tag: 'l', a: [railHalf, railY, -railHalf], b: [railHalf, railY, railHalf], scA: [railHalf, railY, -railHalf * 0.42], scB: [railHalf, railY, railHalf * 0.42] },
            { tag: 'r', a: [-railHalf, railY, -railHalf], b: [-railHalf, railY, railHalf], scA: [-railHalf, railY, -railHalf * 0.42], scB: [-railHalf, railY, railHalf * 0.42] }
        ];
        for (const r of railSpecs) {
            markNamedPart(makeStrutBetween(`stool_footrest_${r.tag}`, r.a, r.b, L.rRail, matPlastic, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }));
            makeStrutBetween(`stool_scuff_sleeve_${r.tag}`, r.scA, r.scB, L.rRail + 0.003 * S, matMetal, { parent: animGroup, embed: 0.004 * S, radialSeg: 10 });
        }
        const collarGeo = makeLatheProfile([[0, 0], [0.023 * S, 0], [0.025 * S, 0.016 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const collar = makeMesh(`stool_rail_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
                collar.position.set(sx * railHalf, railY - 0.016 * S, sz * railHalf);
                animGroup.add(collar);
            }
        }
        collarGeo.dispose();
    }

    // 5. Optional Structure: Plump Quilted Vinyl Seat Cushion + Piping + Center Button + Side Straps
    if (hasCushion) {
        const cushW = L.seatW * 0.94;
        const cushD = L.seatD * 0.94;
        const cushY = L.seatTopY + L.cushionH * 0.5 + 0.004 * S;
        const cushion = markNamedPart(makeMesh(
            'stool_cushion_body',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.016 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, cushY, 0);

        const piping = makeMesh(
            'stool_cushion_piping',
            makeRoundedBox(cushW + 0.012 * S, 0.010 * S, cushD + 0.012 * S, 0.005 * S, 2, 2.4),
            matPiping
        );
        piping.position.set(0, cushY - L.cushionH * 0.22, 0);

        const btnGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.016 * S, 0.006 * S], [0.010 * S, 0.010 * S], [0, 0.011 * S]], 10);
        const btn = makeMesh('stool_cushion_button', btnGeo, matPiping);
        btn.position.set(0, L.seatTopY + L.cushionH + 0.002 * S, 0);
        btnGeo.dispose();

        const strapL = makeMesh('stool_cushion_strap_l', makeRoundedBox(0.010 * S, L.seatThick + L.cushionH * 0.55, 0.026 * S, 0.003 * S, 1, 2.5), matRubber);
        strapL.position.set(L.seatW * 0.5 + 0.003 * S, L.seatTopY - L.seatThick * 0.35 + L.cushionH * 0.2, 0);
        const strapR = makeMesh('stool_cushion_strap_r', makeRoundedBox(0.010 * S, L.seatThick + L.cushionH * 0.55, 0.026 * S, 0.003 * S, 1, 2.5), matRubber);
        strapR.position.set(-(L.seatW * 0.5 + 0.003 * S), L.seatTopY - L.seatThick * 0.35 + L.cushionH * 0.2, 0);

        animGroup.add(cushion, piping, btn, strapL, strapR);
    }

    // 6. Standard Sockets & Analytical Physics Collider
    addSocket('seat_point', animGroup, [0, L.seatSurfaceY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('side_hook', animGroup, [apronOffset + L.apronThick * 0.5 + 0.022 * S, apronBotY + L.apronH * 0.55, 0.032 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
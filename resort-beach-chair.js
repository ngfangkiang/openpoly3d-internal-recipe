// Asset: resort_beach_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted teak & striped canvas reclining beach lounger with notched ratchet rack, slide-out drink tray, sun canopy & resort lantern.
export const meta = {
    id: 'resort_beach_chair',
    name: 'Resort Beach Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'cup_holder_tray'],
    sceneTags: ['beach_chair', 'lounger', 'chair', 'furniture', 'resort', 'seating', 'wood', 'canvas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_stripe', options: ['riviera_stripe', 'coral_sunset', 'palm_cabana'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.66, min: 0.56, max: 0.78, step: 0.06 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Resort Lounger', values: { colorway: 'riviera_stripe', accentColor: '', seatWidth: 0.66, hasSunCanopy: true, reclineAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sun Sling', values: { colorway: 'palm_cabana', accentColor: '', seatWidth: 0.56, hasSunCanopy: false, reclineAmount: 0.15, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cabana Lounger', values: { colorway: 'coral_sunset', accentColor: '', seatWidth: 0.78, hasSunCanopy: true, reclineAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Twilight Lantern Lounge', values: { colorway: 'riviera_stripe', accentColor: '#FF9E2C', seatWidth: 0.68, hasSunCanopy: true, reclineAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Sky Coral Chair', values: { colorway: 'coral_sunset', accentColor: '#00E5FF', seatWidth: 0.72, hasSunCanopy: false, reclineAmount: 0.60, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['resort_beach_umbrella', 'tropical_tiki_bar_stool', 'poolside_rattan_table', 'coastal_surfboard_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_stripe', 'coral_sunset', 'palm_cabana'], 'riviera_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.56, 0.78, 0.66);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSunCanopy, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const PALETTES = {
        riviera_stripe: { wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#FFF6E5', stripe: '#2F6FD6', towel: '#FF8A80', brass: '#D4A24C', rubber: '#3A414A', drink: '#4DD0E1', glow: '#FF9E2C' },
        coral_sunset: { wood: '#B07B4B', woodDark: '#7C512B', canvas: '#FFF3E0', stripe: '#D94E4E', towel: '#F4C44E', brass: '#D8A952', rubber: '#3D424A', drink: '#FF7043', glow: '#FFB74D' },
        palm_cabana: { wood: '#8A5D36', woodDark: '#5C3B1F', canvas: '#F7F3E6', stripe: '#3B8C5A', towel: '#2F6FD6', brass: '#C99B48', rubber: '#353C44', drink: '#81C784', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_stripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frameW: seatWidth * S,
        halfW: seatWidth * 0.5 * S,
        seatY: 0.41 * S,
        railH: 0.048 * S,
        railW: 0.036 * S,
        zRear: -0.34 * S,
        zFront: 0.62 * S,
        seatLen: 0.96 * S,
        seatThick: 0.068 * S,
        backLen: 0.78 * S,
        backThick: 0.062 * S,
        armY: 0.60 * S,
        armW: 0.056 * S,
        armThick: 0.026 * S,
        trayW: 0.20 * S,
        trayD: 0.24 * S,
        trayStroke: 0.14 * S,
        reclineRad: -(0.22 + reclineAmount * 0.62)
    });

    const matWood = makeMat('mat_chair_teak', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_chair_teak_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_chair_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matTowel = makeMat('mat_chair_towel', 'cloth_accent', { color: pal.towel, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matDrink = makeMat('mat_chair_drink', 'primary_surface', { color: pal.drink, roughness: 0.18, metalness: 0.05 });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#D6F3FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chair_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStripeDecal = makeCanvasDecal('decal_canvas_stripes', (ctx, w, h) => {
        ctx.fillStyle = pal.canvas;
        ctx.fillRect(0, 0, w, h);
        const stripes = 5;
        const step = w / (stripes * 2 + 1);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < stripes; i++) {
            ctx.fillRect((i * 2 + 1) * step, 0, step * 0.96, h);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.38)';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_stripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_teak) matByName.mat_chair_teak.color.set(p.wood);
        if (matByName.mat_chair_teak_dark) matByName.mat_chair_teak_dark.color.set(p.woodDark);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_stripe) matByName.mat_chair_stripe.color.set(p.stripe);
        if (matByName.mat_chair_towel) matByName.mat_chair_towel.color.set(p.towel);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_drink) matByName.mat_chair_drink.color.set(p.drink);
        if (matByName.mat_chair_lantern_glow) {
            matByName.mat_chair_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Teak Frame, Legs, Stretchers & Under-Seat Slats ----
    const railY = L.seatY - L.railH * 0.5;
    const legH = railY + 0.018 * S;
    const legGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.020 * S, 0.045 * S], [0.026 * S, legH], [0, legH]], 10);
    const capGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.013 * S], [0, 0.013 * S]], 8);

    const zLegFront = L.zFront - 0.12 * S;
    const zLegRear = L.zRear - 0.16 * S;
    const railFullLen = (L.zFront + 0.04 * S) - (zLegRear - 0.05 * S);
    const railCenterZ = ((L.zFront + 0.04 * S) + (zLegRear - 0.05 * S)) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfW;

        const sideRail = markNamedPart(makeMesh(`chair_side_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, railFullLen, 0.010 * S, 2, smoothVal)), matWood));
        sideRail.position.set(rx, railY, railCenterZ);
        animGroup.add(sideRail);

        const legF = markNamedPart(makeMesh(`chair_leg_${tag}_f`, legGeo, matWood));
        legF.position.set(rx, 0, zLegFront);
        const capF = makeMesh(`chair_foot_cap_${tag}_f`, capGeo, matRubber);
        capF.position.set(rx, 0, zLegFront);

        const legB = markNamedPart(makeMesh(`chair_leg_${tag}_b`, legGeo, matWood));
        legB.position.set(rx, 0, zLegRear);
        const capB = makeMesh(`chair_foot_cap_${tag}_b`, capGeo, matRubber);
        capB.position.set(rx, 0, zLegRear);
        animGroup.add(legF, capF, legB, capB);

        makeStrutBetween(`chair_side_brace_${tag}`, [rx, 0.14 * S, zLegRear], [rx, 0.14 * S, zLegFront], 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });

        const armPostF = makeMesh(`chair_arm_post_${tag}_f`, makeRoundedBox(0.030 * S, L.armY - railY + 0.012 * S, 0.036 * S, 0.008 * S, 2, smoothVal), matWood);
        armPostF.position.set(rx, (L.armY + railY) * 0.5, zLegFront - 0.08 * S);
        const armPostB = makeMesh(`chair_arm_post_${tag}_b`, makeRoundedBox(0.030 * S, L.armY - railY + 0.012 * S, 0.036 * S, 0.008 * S, 2, smoothVal), matWood);
        armPostB.position.set(rx, (L.armY + railY) * 0.5, L.zRear + 0.04 * S);
        const armLen = (zLegFront - 0.08 * S) - (L.zRear + 0.04 * S) + 0.16 * S;
        const armZ = ((zLegFront - 0.08 * S) + (L.zRear + 0.04 * S)) * 0.5 + 0.015 * S;
        const armrest = markNamedPart(makeMesh(`chair_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, armLen, 0.010 * S, 2, smoothVal)), matWood));
        armrest.position.set(rx, L.armY, armZ);
        animGroup.add(armPostF, armPostB, armrest);

        for (const bz of [zLegFront, L.zRear, zLegRear]) {
            const bolt = makeMesh(`chair_bolt_${tag}_${bz > 0 ? 'f' : (bz > -0.4 * S ? 'm' : 'b')}`, boltGeo, matBrass);
            bolt.position.set(rx + sgn * (L.railW * 0.5 - 0.002 * S), railY, bz);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);
        }

        // Rear ratchet notched rack (Back 3/4 craftsmanship)
        const rackLen = Math.abs(L.zRear - zLegRear) + 0.04 * S;
        const rackZ = (L.zRear + zLegRear) * 0.5;
        const ratchetRail = makeMesh(`chair_ratchet_rail_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, rackLen, 0.006 * S, 1, smoothVal), matWoodDark);
        ratchetRail.position.set(rx - sgn * 0.026 * S, railY + 0.026 * S, rackZ);
        animGroup.add(ratchetRail);

        for (let n = 0; n < 3; n++) {
            const tz = L.zRear - (0.045 + n * 0.048) * S;
            const tooth = makeMesh(`chair_ratchet_tooth_${tag}_${n}`, makeRoundedBox(0.020 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
            tooth.position.set(rx - sgn * 0.026 * S, railY + 0.042 * S, tz);
            animGroup.add(tooth);
        }
    }
    legGeo.dispose(); capGeo.dispose(); boltGeo.dispose();

    makeStrutBetween('chair_stretcher_front', [-L.halfW, 0.14 * S, zLegFront], [L.halfW, 0.14 * S, zLegFront], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('chair_stretcher_rear', [-L.halfW, 0.14 * S, zLegRear], [L.halfW, 0.14 * S, zLegRear], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('chair_front_apron', [-L.halfW, railY, L.zFront], [L.halfW, railY, L.zFront], 0.018 * S, matWood, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('chair_rear_apron', [-L.halfW, railY, zLegRear], [L.halfW, railY, zLegRear], 0.018 * S, matWood, { parent: animGroup, embed: 0.018 * S });

    const innerSpan = L.frameW - L.railW * 0.8;
    for (let i = 0; i < 6; i++) {
        const sz = L.zRear + 0.06 * S + i * ((L.seatLen - 0.14 * S) / 5);
        const slat = makeMesh(`chair_slat_${i}`, makeRoundedBox(innerSpan, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.5), matWoodDark);
        slat.position.set(0, railY + 0.008 * S, sz);
        animGroup.add(slat);
    }

    // ---- 2. Plump Sculpted Seat Cushion & Folded Beach Towel ----
    const cushionW = L.frameW - L.railW * 1.15;
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(cushionW, L.seatThick, L.seatLen - 0.04 * S, 0.028 * S, 3, 2.2), matCanvas));
    seatCushion.position.set(0, L.seatY + L.seatThick * 0.42, (L.zFront + L.zRear) * 0.5 + 0.01 * S);
    animGroup.add(seatCushion);
    mountSurfaceDecal('decal_seat_stripes', seatCushion, matStripeDecal, [cushionW * 0.88, (L.seatLen - 0.08 * S) * 0.88], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const towelX = L.halfW * 0.34;
    const towelTop = markNamedPart(makeMesh('chair_beach_towel_top', makeRoundedBox(cushionW * 0.44, 0.032 * S, 0.22 * S, 0.014 * S, 2, 2.2), matTowel));
    towelTop.position.set(towelX, L.seatY + L.seatThick * 0.88, L.zFront - 0.10 * S);
    towelTop.rotation.y = (rand() - 0.5) * 0.08;
    const towelDrape = makeMesh('chair_beach_towel_drape', makeRoundedBox(cushionW * 0.43, 0.22 * S, 0.030 * S, 0.012 * S, 2, 2.2), matTowel);
    towelDrape.position.set(towelX, L.seatY - 0.03 * S, L.zFront + 0.018 * S);
    towelDrape.rotation.set(0.06, towelTop.rotation.y, 0);
    animGroup.add(towelTop, towelDrape);

    // ---- 3. Articulated Reclining Backrest (`lid_pivot` Zeroed Rest Pose) ----
    const backPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatY + 0.01 * S, L.zRear], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 10] }, defaultOpenRatio: reclineAmount
    }));
    const backOff = makeOffsetGroup(backPivot, 'backrest_recline_offset', { rot: [L.reclineRad, 0, 0] });

    const stileX = L.halfW - L.railW * 0.92;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`back_stile_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.backLen, 0.036 * S, 0.009 * S, 2, smoothVal)), matWood));
        stile.position.set(sgn * stileX, L.backLen * 0.5, 0);
        const knuckle = makeMesh(`back_hinge_knuckle_${tag}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, 2.4), matBrass);
        knuckle.position.set(sgn * (stileX + 0.016 * S), 0.008 * S, 0);
        backOff.add(stile, knuckle);
    }

    const backTopRail = makeMesh('back_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(stileX * 2 + 0.032 * S, 0.044 * S, 0.038 * S, 0.010 * S, 2, smoothVal)), matWood);
    backTopRail.position.set(0, L.backLen - 0.018 * S, 0);
    const backBotRail = makeMesh('back_bot_rail', makeRoundedBox(stileX * 2, 0.032 * S, 0.032 * S, 0.008 * S, 1, smoothVal), matWoodDark);
    backBotRail.position.set(0, 0.032 * S, 0);
    backOff.add(backTopRail, backBotRail);

    // Rear backrest slats + prop-bar assembly (Back 3/4 view detail)
    for (let i = 0; i < 3; i++) {
        const by = (0.18 + i * 0.20) * S;
        const bSlat = makeMesh(`back_rear_slat_${i}`, makeRoundedBox(stileX * 1.96, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWoodDark);
        bSlat.position.set(0, by, -0.014 * S);
        backOff.add(bSlat);
    }
    const propPivotY = 0.34 * S;
    const propFootZ = -0.20 * S;
    const propFootY = -0.06 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`back_prop_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * (stileX - 0.02 * S), propPivotY, -0.018 * S], [sgn * (stileX - 0.02 * S), propFootY, propFootZ], 0.011 * S, matBrass, { parent: backOff, embed: 0.014 * S });
    }
    makeStrutBetween('back_prop_crossbar', [-(stileX - 0.02 * S), propFootY, propFootZ], [stileX - 0.02 * S, propFootY, propFootZ], 0.012 * S, matWoodDark, { parent: backOff, embed: 0.014 * S });

    const backCushionW = stileX * 1.88;
    const backCushion = markNamedPart(makeMesh('chair_back_cushion', makeRoundedBox(backCushionW, L.backLen - 0.08 * S, L.backThick, 0.026 * S, 3, 2.2), matCanvas));
    backCushion.position.set(0, L.backLen * 0.49, 0.028 * S);
    backOff.add(backCushion);
    mountSurfaceDecal('decal_back_front_stripes', backCushion, matStripeDecal, [backCushionW * 0.88, (L.backLen - 0.14 * S) * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: backOff
    });
    mountSurfaceDecal('decal_back_rear_stripes', backCushion, matStripeDecal, [backCushionW * 0.82, (L.backLen - 0.18 * S) * 0.80], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: backOff
    });

    // Plump Bolster Headrest Pillow + Straps
    const rPillow = 0.054 * S;
    const pillowLen = backCushionW * 0.68;
    const pillowGeo = makeLatheProfile([
        [0, -pillowLen * 0.5], [rPillow * 0.55, -pillowLen * 0.48], [rPillow, -pillowLen * 0.34],
        [rPillow * 1.06, 0], [rPillow, pillowLen * 0.34], [rPillow * 0.55, pillowLen * 0.48], [0, pillowLen * 0.5]
    ], 14);
    const headrest = markNamedPart(makeMesh('chair_headrest_pillow', pillowGeo, matStripe));
    headrest.rotation.z = Math.PI * 0.5;
    headrest.position.set(0, L.backLen - 0.14 * S, L.backThick * 0.88);
    backOff.add(headrest);
    pillowGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`headrest_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.11 * S, 0.005 * S, 1, 2.5), matCanvas);
        strap.position.set(sgn * (pillowLen * 0.34), L.backLen - 0.14 * S, 0.026 * S);
        backOff.add(strap);
    }

    // ---- 4. Optional Hinged Overhead Sun Canopy (`hasSunCanopy`) ----
    if (hasSunCanopy) {
        const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', backOff, [0, L.backLen - 0.02 * S, 0], {
            role: 'sun_canopy_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-35, 35] }, defaultOpenRatio: 0.5
        }));
        const canopyOff = makeOffsetGroup(canopyPivot, 'canopy_tilt_offset', { rot: [-L.reclineRad * 0.85, 0, 0] });
        const canopyDepth = 0.50 * S;
        const canopySpan = stileX * 2 + 0.04 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hoopGeo = makeTaperedTube([
                [sgn * (stileX + 0.016 * S), 0, 0],
                [sgn * (stileX + 0.016 * S), 0.16 * S, 0.05 * S],
                [sgn * (stileX + 0.016 * S), 0.19 * S, canopyDepth * 0.55],
                [sgn * (stileX + 0.016 * S), 0.16 * S, canopyDepth]
            ], 0.010 * S, 10, 8);
            const hoop = makeMesh(`canopy_hoop_${tag}`, hoopGeo, matBrass);
            const knob = makeMesh(`canopy_knob_${tag}`, makeRoundedBox(0.026 * S, 0.030 * S, 0.030 * S, 0.010 * S, 2, 2.3), matBrass);
            knob.position.set(sgn * (stileX + 0.026 * S), 0, 0);
            canopyOff.add(hoop, knob);
            hoopGeo.dispose();
        }
        makeStrutBetween('canopy_front_bar', [-(stileX + 0.016 * S), 0.16 * S, canopyDepth], [stileX + 0.016 * S, 0.16 * S, canopyDepth], 0.010 * S, matBrass, { parent: canopyOff, embed: 0.010 * S });

        const canopyFabric = markNamedPart(makeMesh('canopy_shade_fabric', makeCurvedPatch(canopySpan, canopyDepth, 0.016 * S, 0.04 * S, 0.06 * S, { segX: 10, segY: 8 }), matStripe));
        canopyFabric.rotation.x = Math.PI * 0.5;
        canopyFabric.position.set(0, 0.19 * S, canopyDepth * 0.50);
        const valance = makeMesh('canopy_front_valance', makeRoundedBox(canopySpan, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.5), matCanvas);
        valance.position.set(0, 0.138 * S, canopyDepth + 0.002 * S);
        canopyOff.add(canopyFabric, valance);
        mountSurfaceDecal('decal_canopy_stripes', canopyFabric, matStripeDecal, [canopySpan * 0.90, canopyDepth * 0.88], {
            face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: canopyOff
        });
    }

    // ---- 5. Slide-Out Side Drink Tray (`prismatic_slide`) + Resort Beverage + Solar Lantern ----
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [-L.halfW, railY + 0.02 * S, 0.22 * S], {
        role: 'tray_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.trayStroke, 0] }, defaultOpenRatio: 0.72
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [-L.trayStroke * 0.72, 0, 0] });

    const trayDeck = markNamedPart(makeMesh('tray_slide_deck', makeRecessedPanel(L.trayW, 0.028 * S, L.trayD, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }), matWood));
    trayDeck.position.set(-L.trayW * 0.34, 0, 0);
    const traySlideRail = makeMesh('tray_slide_runner', makeRoundedBox(L.trayW * 0.85, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
    traySlideRail.position.set(0.02 * S, -0.014 * S, 0);
    trayOff.add(trayDeck, traySlideRail);

    const cupGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.034 * S, 0.105 * S], [0, 0.105 * S]], 12);
    const cupMesh = makeMesh('resort_beverage_cup', cupGeo, matDrink);
    cupMesh.position.set(-L.trayW * 0.34, 0.002 * S, 0.01 * S);
    const cupLid = makeMesh('resort_beverage_lid', makeRoundedBox(0.072 * S, 0.012 * S, 0.072 * S, 0.005 * S, 1, 2.4), matCanvas);
    cupLid.position.set(-L.trayW * 0.34, 0.108 * S, 0.01 * S);
    const strawGeo = makeTaperedTube([[0, 0, 0], [0, 0.048 * S, 0], [0.022 * S, 0.068 * S, 0.012 * S]], 0.004 * S, 6, 6);
    const strawMesh = makeMesh('resort_beverage_straw', strawGeo, matTowel);
    strawMesh.position.set(-L.trayW * 0.34, 0.108 * S, 0.01 * S);
    trayOff.add(cupMesh, cupLid, strawMesh);
    cupGeo.dispose(); strawGeo.dispose();

    // Clip-on Brass Solar Resort Lantern on Left Arm Post (Night Accent <= 10% surface area)
    const lanX = L.halfW + 0.044 * S;
    const lanY = L.armY - 0.06 * S;
    const lanZ = zLegFront - 0.08 * S;
    makeStrutBetween('lantern_bracket', [L.halfW, lanY + 0.04 * S, lanZ], [lanX, lanY + 0.04 * S, lanZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    const lanCap = makeMesh('resort_lantern_cap', makeRoundedBox(0.076 * S, 0.018 * S, 0.076 * S, 0.006 * S, 2, 2.4), matBrass);
    lanCap.position.set(lanX, lanY + 0.036 * S, lanZ);
    const lanBase = makeMesh('resort_lantern_base', makeRoundedBox(0.074 * S, 0.016 * S, 0.074 * S, 0.006 * S, 2, 2.4), matBrass);
    lanBase.position.set(lanX, lanY - 0.044 * S, lanZ);
    const lanGlass = makeMesh('resort_lantern_glass', makeRoundedBox(0.062 * S, 0.070 * S, 0.062 * S, 0.012 * S, 2, 2.3), matGlass, false);
    lanGlass.position.set(lanX, lanY - 0.004 * S, lanZ);
    const lanCore = markNamedPart(makeMesh('resort_lantern_core', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false));
    lanCore.position.set(lanX, lanY - 0.004 * S, lanZ);
    animGroup.add(lanCap, lanBase, lanGlass, lanCore);

    // ---- 6. Standard Sockets & Analytical Collider ----
    addSocket('seat_point', animGroup, [0, L.seatY + 0.05 * S, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('cup_slot', trayOff, [-L.trayW * 0.34, 0.014 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backOff, [0, L.backLen * 0.55, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_beach_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
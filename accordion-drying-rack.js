// Asset: accordion_drying_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Folding multi-tier wooden scissor drying rack with hinged top flat-dry wing, slide-out peg caddy, and draped linens.
export const meta = {
    id: 'accordion_drying_rack',
    name: 'Accordion Drying Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['folding_rack', 'laundry_drying', 'openable_hinge', 'openable_drawer'],
    sceneTags: ['drying_rack', 'accordion', 'laundry', 'folding', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'natural_beech', options: ['natural_beech', 'walnut_brass', 'nordic_white'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.60, max: 1.00, step: 0.10 },
        tierLevels: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasDrapedLinens: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.15, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural Beech Hero', values: { colorway: 'natural_beech', widthSpan: 0.78, tierLevels: 3, hasDrapedLinens: true, openAmount: 0.85, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folded 2-Tier', values: { colorway: 'nordic_white', widthSpan: 0.60, tierLevels: 2, hasDrapedLinens: false, openAmount: 0.25, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Walnut Full-Open', values: { colorway: 'walnut_brass', widthSpan: 1.00, tierLevels: 3, hasDrapedLinens: true, openAmount: 1.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Laundry Care', values: { colorway: 'walnut_brass', widthSpan: 0.80, tierLevels: 3, hasDrapedLinens: true, openAmount: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Low-Profile', values: { colorway: 'nordic_white', widthSpan: 0.88, tierLevels: 2, hasDrapedLinens: true, openAmount: 0.70, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woven_laundry_hamper', 'folding_ironing_board', 'laundry_utility_cabinet', 'wooden_clothes_valet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['natural_beech', 'walnut_brass', 'nordic_white'], 'natural_beech');
    const widthSpan = clamp(options.widthSpan, 0.60, 1.00, 0.78);
    const tierLevels = clampInt(options.tierLevels, 2, 3, 3);
    const hasDrapedLinens = options.hasDrapedLinens !== undefined ? Boolean(options.hasDrapedLinens) : true;
    const openAmount = clamp(options.openAmount, 0.15, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, tierLevels, hasDrapedLinens, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        natural_beech: { wood: '#C99A6B', woodDark: '#9A6C42', brass: '#D4A24C', rubber: '#3A414A', linenA: '#E8EEF2', linenB: '#5B8EA8', trimStripe: '#C95A4B', glow: '#FF9E2C' },
        walnut_brass: { wood: '#7A4F2B', woodDark: '#55341A', brass: '#DCA94E', rubber: '#2C3138', linenA: '#F5EAD6', linenB: '#4A7C6A', trimStripe: '#B87A3A', glow: '#FF9E2C' },
        nordic_white: { wood: '#ECE7DF', woodDark: '#C8B9A6', brass: '#B8C4D0', rubber: '#4E5661', linenA: '#DCE7F3', linenB: '#D98A7C', trimStripe: '#3F6EA8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.natural_beech;

    const armLen = 0.48 * S;
    const spanZ = (0.14 + 0.24 * openAmount) * S;
    const tierH = Math.sqrt(Math.max(0.04 * S * S, armLen * armLen - spanZ * spanZ));
    const footH = 0.055 * S;
    const topY = footH + tierLevels * tierH;
    const halfW = widthSpan * 0.5 * S;
    const halfZ = spanZ * 0.5;
    const slatThick = 0.016 * S;
    const slatWidth = 0.032 * S;
    const slatStepX = slatThick * 0.58;
    const trayW = Math.min(widthSpan * 0.62, 0.48) * S;
    const trayD = Math.min(spanZ * 0.72, 0.24 * S);
    const trayH = 0.072 * S;
    const trayStroke = 0.16 * S;

    const L = strictLayout({
        S, tierLevels, halfW, halfZ, spanZ, armLen, tierH, footH, topY,
        slatThick, slatWidth, slatStepX,
        rDowel: 0.0115 * S, rPin: 0.012 * S, rFoot: 0.022 * S, rPod: 0.032 * S,
        trayW, trayD, trayH, trayStroke,
        caddyY: footH + 0.055 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matLinenA = makeMat('mat_rack_linen_a', 'cloth_accent', { color: pal.linenA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matLinenB = makeMat('mat_rack_linen_b', 'cloth_accent', { color: pal.linenB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_rack_stripe', 'cloth_accent', { color: pal.trimStripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15, nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matBadge = makeCanvasDecal('mat_rack_badge', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BD6B';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F7E3B5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER DRY', w * 0.5, h * 0.44, w - 56);
        ctx.font = '600 26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('FOLDING CRAFT · NO. 04', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.natural_beech;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_linen_a) matByName.mat_rack_linen_a.color.set(p.linenA);
        if (matByName.mat_rack_linen_b) matByName.mat_rack_linen_b.color.set(p.linenB);
        if (matByName.mat_rack_stripe) matByName.mat_rack_stripe.color.set(p.trimStripe);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.15);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.45);
        }
    });

    const segLathe = lodSeg(10, 6);
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.12, 0.016 * S],
        [L.rFoot * 0.88, 0.024 * S], [0, 0.024 * S]
    ], segLathe);
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rPin * 0.85, 0], [L.rPin * 1.05, 0.004 * S],
        [L.rPin * 0.95, 0.010 * S], [L.rPin * 0.45, 0.013 * S], [0, 0.014 * S]
    ], lodSeg(10, 6));
    const dowelCapGeo = makeLatheProfile([
        [0, 0], [L.rDowel * 1.25, 0], [L.rDowel * 1.22, 0.008 * S],
        [L.rDowel * 0.72, 0.015 * S], [0, 0.016 * S]
    ], lodSeg(10, 6));

    // 1. Primary Base Feet, Rubber Pads & Stabilizer Rails
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const fx = sx * L.halfW;
            const fz = sz * L.halfZ;
            const pad = makeMesh(`rack_foot_pad_${sTag}_${zTag}`, footPadGeo, matRubber);
            pad.position.set(fx, 0, fz);
            const shoe = markNamedPart(makeMesh(`rack_foot_shoe_${sTag}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.slatThick * 2.5, L.footH * 0.76, 0.056 * S, 0.010 * S, 2, L.smooth)), matWoodDark));
            shoe.position.set(fx, 0.018 * S + L.footH * 0.36, fz);
            animGroup.add(pad, shoe);
        }
    }

    const frontRail = markNamedPart(makeMesh('rack_base_rail_f', bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2.04, 0.030 * S, 0.026 * S, 0.007 * S, 2, L.smooth)), matWood));
    frontRail.position.set(0, L.footH, L.halfZ);
    const rearRail = markNamedPart(makeMesh('rack_base_rail_b', bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2.04, 0.030 * S, 0.026 * S, 0.007 * S, 2, L.smooth)), matWood));
    rearRail.position.set(0, L.footH, -L.halfZ);
    animGroup.add(frontRail, rearRail);

    // Front Maker's Brass Plaque via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = makeMesh('rack_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, frontRail, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_badge_decal', plaqueFrame, matBadge, [0.104 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0035, conformToSurface: false });

    // 2. Accordion Scissor Linkage Arms, Pivot Rivets & Multi-Tier Drying Dowels
    const tiltRad = Math.atan2(L.spanZ, L.tierH);
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatThick, L.armLen + 0.036 * S, L.slatWidth, 0.005 * S, 2, L.smooth));

    for (let t = 0; t < L.tierLevels; t++) {
        const yBot = L.footH + t * L.tierH;
        const yMid = yBot + L.tierH * 0.5;
        const yTop = yBot + L.tierH;

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const xOuter = sx * (L.halfW + L.slatStepX);
            const xInner = sx * (L.halfW - L.slatStepX);

            const armA = markNamedPart(makeMesh(`scissor_arm_a_${t}_${sTag}`, armGeo, matWood));
            armA.position.set(xOuter, yMid, 0);
            armA.rotation.x = tiltRad;

            const armB = markNamedPart(makeMesh(`scissor_arm_b_${t}_${sTag}`, armGeo, matWood));
            armB.position.set(xInner, yMid, 0);
            armB.rotation.x = -tiltRad;

            // Brass spacer & outer domed rivet at scissor midpoint
            const midPin = makeMesh(`scissor_rivet_mid_${t}_${sTag}`, rivetGeo, matBrass);
            midPin.position.set(xOuter + sx * L.slatThick * 0.48, yMid, 0);
            midPin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

            animGroup.add(armA, armB, midPin);

            // End-joint rivets at front and rear apexes
            for (const sz of [-1, 1]) {
                const zTag = sz > 0 ? 'f' : 'b';
                const cap = makeMesh(`dowel_cap_${t}_${sTag}_${zTag}`, dowelCapGeo, matBrass);
                cap.position.set(xOuter + sx * L.slatThick * 0.45, yTop, sz * L.halfZ);
                cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(cap);
            }
        }

        // Center-crossing drying dowel
        makeStrutBetween(`drying_dowel_mid_${t}`, [-L.halfW - L.slatStepX, yMid, 0], [L.halfW + L.slatStepX, yMid, 0], L.rDowel, matWoodDark, { parent: animGroup, embed: 0.008 * S, radialSeg: lodSeg(10, 6) });
        // Front & Rear apex drying dowels
        makeStrutBetween(`drying_dowel_f_${t}`, [-L.halfW - L.slatStepX, yTop, L.halfZ], [L.halfW + L.slatStepX, yTop, L.halfZ], L.rDowel, matWood, { parent: animGroup, embed: 0.008 * S, radialSeg: lodSeg(10, 6) });
        makeStrutBetween(`drying_dowel_b_${t}`, [-L.halfW - L.slatStepX, yTop, -L.halfZ], [L.halfW + L.slatStepX, yTop, -L.halfZ], L.rDowel, matWood, { parent: animGroup, embed: 0.008 * S, radialSeg: lodSeg(10, 6) });
    }

    // 3. Articulated Top Flat-Dry Extension Wing (`lid_pivot` at upper-rear rail Z <= 0)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY + 0.016 * S, -L.halfZ], {
        role: 'top_wing_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const wingTilt = -(1.0 - openAmount) * 0.92;
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [wingTilt, 0, 0] });
    const wingW = L.halfW * 1.84;
    const wingD = Math.max(0.24 * S, L.spanZ * 0.96);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const wingRail = markNamedPart(makeMesh(`top_wing_rail_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, wingD, 0.006 * S, 2, L.smooth)), matWoodDark));
        wingRail.position.set(sx * (wingW * 0.5 - 0.014 * S), 0.011 * S, wingD * 0.5);
        const hingeStrap = makeMesh(`top_wing_hinge_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.036 * S, 0.005 * S, 1, 2.5)), matBrass);
        hingeStrap.position.set(sx * (wingW * 0.5 - 0.014 * S), 0.004 * S, 0.006 * S);
        lidOff.add(wingRail, hingeStrap);
    }

    const wingSlats = 4;
    for (let i = 0; i < wingSlats; i++) {
        const u = (i + 0.5) / wingSlats;
        const wz = 0.025 * S + u * (wingD - 0.05 * S);
        const wSlat = makeMesh(`top_wing_slat_${i}`, makeRoundedBox(wingW - 0.028 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, L.smooth), matWood);
        wSlat.position.set(0, 0.012 * S, wz);
        lidOff.add(wSlat);
    }

    // 4. Articulated Brass Height-Lock Ratchet Lever (`lever_pivot`)
    const lockY = L.footH + L.tierH * 0.5;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.halfW + L.slatStepX * 2.1, lockY, 0], {
        role: 'height_lock_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 0.55, 0, 0] });
    const leverHub = makeMesh('lock_lever_hub', rivetGeo, matBrass);
    leverHub.rotation.z = -Math.PI * 0.5;
    const leverArm = makeMesh('lock_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.085 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
    leverArm.position.set(0.010 * S, 0.032 * S, 0);
    const leverGrip = makeMesh('lock_lever_grip', makeRoundedBox(0.024 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4), matWoodDark);
    leverGrip.position.set(0.012 * S, 0.072 * S, 0);
    leverOff.add(leverHub, leverArm, leverGrip);

    // 5. Slide-Out Lower Clothespin & Delicates Caddy Tray (`drawer_tray_pivot`, prismatic_slide)
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const slideRail = makeMesh(`caddy_slide_rail_${sTag}`, makeRoundedBox(0.018 * S, 0.020 * S, L.spanZ + 0.012 * S, 0.004 * S, 1, L.smooth), matWoodDark);
        slideRail.position.set(sx * (L.trayW * 0.5 + 0.014 * S), L.caddyY - 0.012 * S, 0);
        animGroup.add(slideRail);
    }

    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.caddyY, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount > 0.7 ? 0.35 : 0.0
    }));
    const traySlide = openAmount > 0.7 ? L.trayStroke * 0.35 : 0.0;
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, traySlide] });
    const trayBox = markNamedPart(makeMesh('caddy_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }), matWood));
    trayBox.position.set(0, L.trayH * 0.35, 0);
    const trayPull = makeMesh('caddy_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
    trayPull.position.set(0, L.trayH * 0.38, L.trayD * 0.5 + 0.010 * S);
    trayOff.add(trayBox, trayPull);

    // Clothespins nestled inside the recessed caddy tray
    const pegGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.068 * S, 0.003 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const px = (-0.32 + p * 0.21) * L.trayW;
        const pz = ((p % 2) * 2 - 1) * L.trayD * 0.14;
        const peg = makeMesh(`caddy_peg_${p}`, pegGeo, p % 2 === 0 ? matWoodDark : matWood);
        peg.position.set(px, L.trayH * 0.18, pz);
        peg.rotation.set(0.08 * (rand() - 0.5), 0.35 + (rand() - 0.5) * 0.7, 0.06 * (rand() - 0.5));
        trayOff.add(peg);
    }

    // 6. Draped Linens & Clothespins (`hasDrapedLinens` structure knob)
    if (hasDrapedLinens) {
        const towelW = Math.min(0.32 * S, L.halfW * 0.82);
        const towelH = Math.min(0.36 * S, L.tierH * 1.15);
        const towelX = -L.halfW * 0.36;
        const towelY = L.topY;
        const towelZ = L.halfZ;

        // Top rounded fold cap over front-top dowel
        const towelCrest = markNamedPart(makeMesh('draped_towel_crest', makeRoundedBox(towelW, 0.028 * S, 0.036 * S, 0.012 * S, 2, 2.2), matLinenA));
        towelCrest.position.set(towelX, towelY + 0.006 * S, towelZ);

        // Front & back hanging linen panels with subtle wave pleats
        const sheetFrontGeo = makeSubdividedSheet(towelW, towelH, 0.010 * S, {
            segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
            curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const towelFront = markNamedPart(makeMesh('draped_towel_front', sheetFrontGeo, matLinenA));
        towelFront.position.set(towelX, towelY + 0.004 * S, towelZ + 0.015 * S);

        const sheetBackGeo = makeSubdividedSheet(towelW, towelH * 0.76, 0.010 * S, {
            segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.03,
            curveZ: -0.014 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
        });
        const towelBack = makeMesh('draped_towel_back', sheetBackGeo, matLinenA);
        towelBack.position.set(towelX, towelY + 0.004 * S, towelZ - 0.015 * S);

        // Decorative woven stripe band near towel hem
        const towelStripe = makeMesh('draped_towel_stripe', makeRoundedBox(towelW * 1.01, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4), matStripe);
        towelStripe.position.set(towelX, towelY - towelH * 0.78, towelZ + 0.024 * S);
        animGroup.add(towelCrest, towelFront, towelBack, towelStripe);

        // Twin chunky clothespins clipped on top of draped towel
        for (const [idx, pxOff] of [-towelW * 0.32, towelW * 0.32].entries()) {
            const clip = makeMesh(`towel_clip_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.024 * S, 0.004 * S, 1, 2.5)), matWoodDark);
            clip.position.set(towelX + pxOff, towelY + 0.032 * S, towelZ);
            clip.rotation.z = (idx === 0 ? 0.08 : -0.06);
            const spring = makeMesh(`towel_clip_spring_${idx}`, makeRoundedBox(0.022 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.5), matBrass);
            spring.position.set(towelX + pxOff, towelY + 0.028 * S, towelZ);
            animGroup.add(clip, spring);
        }

        // Secondary folded hand towel draped over mid-rear dowel (back-3/4 focal accent)
        const rearTierY = L.footH + (L.tierLevels - 1) * L.tierH;
        const handW = Math.min(0.24 * S, L.halfW * 0.65);
        const handH = Math.min(0.26 * S, L.tierH * 0.85);
        const handX = L.halfW * 0.34;
        const handCrest = makeMesh('hand_towel_crest', makeRoundedBox(handW, 0.024 * S, 0.034 * S, 0.010 * S, 2, 2.2), matLinenB);
        handCrest.position.set(handX, rearTierY + 0.005 * S, -L.halfZ);
        const handSheetGeo = makeSubdividedSheet(handW, handH, 0.009 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
            curveZ: -0.014 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
        });
        const handBack = markNamedPart(makeMesh('hand_towel_drape', handSheetGeo, matLinenB));
        handBack.position.set(handX, rearTierY + 0.003 * S, -L.halfZ - 0.014 * S);
        const handInner = makeMesh('hand_towel_inner', makeRoundedBox(handW, handH * 0.68, 0.010 * S, 0.004 * S, 1, 2.3), matLinenB);
        handInner.position.set(handX, rearTierY - handH * 0.34, -L.halfZ + 0.014 * S);
        animGroup.add(handCrest, handBack, handInner);
    }

    // 7. Localized Clip-On Humidity & Aroma Care Pod (Night Mode accent <= 2% area)
    const podX = L.halfW - 0.06 * S;
    const podY = L.topY + 0.020 * S;
    const podZ = L.halfZ;
    const podBody = markNamedPart(makeMesh('care_pod_body', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.042 * S, 0.014 * S, 2, 2.4)), matRubber));
    podBody.position.set(podX, podY, podZ);
    const podBezel = makeMesh('care_pod_bezel', makeRoundedBox(0.036 * S, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    podBezel.position.set(podX, podY, podZ + 0.020 * S);
    const podLed = makeMesh('care_pod_led', makeRoundedBox(0.026 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    podLed.position.set(podX, podY, podZ + 0.023 * S);
    animGroup.add(podBody, podBezel, podLed);

    footPadGeo.dispose();
    rivetGeo.dispose();
    dowelCapGeo.dispose();
    armGeo.dispose();
    pegGeo.dispose();

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('top_stack', lidOff, [0, 0.022 * S, wingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, L.trayH * 0.25, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.halfW * 0.25, L.topY + L.rDowel, L.halfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.halfW * 0.25, L.footH + (L.tierLevels - 1) * L.tierH + L.rDowel, -L.halfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_top_wing', type: 'box', parentNode: lidOff, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_caddy_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: steampunk_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Victorian steampunk clockwork armchair with reclining backrest, under-seat tool drawer, brass pressure gauge, and rear escapement boiler rig.
// Controls: colorway, accentColor, seatWidth, backStyle (wingback_boiler | highback_brass | low_atelier), openAmount, nightMode, scale.

export const meta = {
    id: 'steampunk_chair',
    name: 'Steampunk Clockwork Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'reclining_backrest', 'openable_drawer', 'clockwork_prop'],
    sceneTags: ['chair', 'armchair', 'steampunk', 'furniture', 'interior', 'brass', 'leather', 'clockwork', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_brass', options: ['oxblood_brass', 'emerald_copper', 'cognac_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.76, step: 0.04 },
        backStyle: { type: 'select', group: 'structure', default: 'wingback_boiler', options: ['wingback_boiler', 'highback_brass', 'low_atelier'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxblood Boiler Throne', values: { colorway: 'oxblood_brass', accentColor: '', seatWidth: 0.64, backStyle: 'wingback_boiler', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Atelier Chair', values: { colorway: 'cognac_iron', accentColor: '', seatWidth: 0.54, backStyle: 'low_atelier', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Reclined Emerald', values: { colorway: 'emerald_copper', accentColor: '', seatWidth: 0.76, backStyle: 'wingback_boiler', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Aether Study', values: { colorway: 'oxblood_brass', accentColor: '#FF9E2C', seatWidth: 0.66, backStyle: 'wingback_boiler', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Highback Brass Club', values: { colorway: 'emerald_copper', accentColor: '#00E5FF', seatWidth: 0.62, backStyle: 'highback_brass', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_clockwork_desk', 'steampunk_brass_lamp', 'steampunk_orrery_table', 'steampunk_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_brass', 'emerald_copper', 'cognac_iron'], 'oxblood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.76, 0.64);
    const backStyle = pick(options.backStyle, ['wingback_boiler', 'highback_brass', 'low_atelier'], 'wingback_boiler');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, backStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_brass: { leather: '#6E2B2B', wood: '#6A4226', brass: '#D4A24C', iron: '#363B42', copper: '#B86B43', glass: '#A8DFF2', glow: '#FF9E2C' },
        emerald_copper: { leather: '#245240', wood: '#532D1E', brass: '#D8AE5A', iron: '#2D323A', copper: '#C87A4E', glass: '#B5ECE6', glow: '#00E5FF' },
        cognac_iron: { leather: '#8E5128', wood: '#4D392B', brass: '#C9963E', iron: '#2B3038', copper: '#9F6A4A', glass: '#BFD9E8', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isBoiler = backStyle === 'wingback_boiler';
    const isLow = backStyle === 'low_atelier';
    const backHBase = isLow ? 0.44 : (isBoiler ? 0.66 : 0.60);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.58 * S,
        apronH: 0.125 * S,
        legH: 0.34 * S,
        cushionH: 0.125 * S,
        seatDeckY: 0.34 * S,
        seatTopY: 0.465 * S,
        armH: 0.21 * S,
        armW: 0.082 * S,
        armX: (seatWidth * 0.5 + 0.025) * S,
        armTopY: 0.65 * S,
        backH: backHBase * S,
        backW: (seatWidth - 0.04) * S,
        backThick: 0.088 * S,
        backPivotY: 0.43 * S,
        backPivotZ: -0.24 * S,
        reclineRad: openAmount * (22 * Math.PI / 180),
        drawerW: (seatWidth - 0.14) * S,
        drawerH: 0.095 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.24 * S,
        rLegTop: 0.032 * S,
        rLegBot: 0.019 * S,
        rGauge: 0.034 * S,
        rGearMain: 0.105 * S,
        rGearSub: 0.058 * S,
        rPipe: 0.014 * S,
        rLantern: 0.036 * S
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'leather', normalScale: 0.45,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.35
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.20
    });
    const matIron = makeMat('mat_chair_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85,
        microTexture: true, microKind: 'metal', normalScale: 0.25
    });
    const matCopper = makeMat('mat_chair_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_chair_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F4E8CE';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2B1C';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const r0 = rad * (i % 2 === 0 ? 0.68 : 0.78);
            const r1 = rad * 0.88;
            ctx.strokeStyle = i >= 8 ? '#B8332A' : '#2A2118';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2A2118';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.48, rad * 0.9);
        ctx.strokeStyle = '#B8332A';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * rad * 0.66, cy + Math.sin(-0.65) * rad * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_copper) matByName.mat_chair_copper.color.set(p.copper);
        if (matByName.mat_chair_glass) matByName.mat_chair_glass.color.set(p.glass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // ---- 1. Turned Legs, Brass Ferrules & Continuous Cross-Stretchers ----
    const legSeg = lodSeg(12, 8);
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.045 * S], [L.rLegBot * 0.92, 0.075 * S],
        [L.rLegTop * 0.96, 0.22 * S], [L.rLegTop * 1.15, 0.26 * S], [L.rLegTop, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], legSeg);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.24, 0], [L.rLegBot * 1.26, 0.048 * S], [L.rLegBot * 1.04, 0.062 * S], [0, 0.062 * S]
    ], legSeg);

    const legX = L.seatW * 0.5 - 0.055 * S;
    const legZ = L.seatD * 0.5 - 0.055 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.125 * S, -legZ], [sx * legX, 0.125 * S, legZ],
            0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('chair_stretcher_cross', [-legX, 0.125 * S, -0.02 * S], [legX, 0.125 * S, -0.02 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    const hubCog = makeMesh(
        'chair_stretcher_cog',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.055 * S, 0.040 * S, 0.45), 0.018 * S, 0.003 * S, { axis: 'y' })),
        matBrass
    );
    hubCog.position.set(0, 0.125 * S, -0.02 * S);
    animGroup.add(hubCog);

    // ---- 2. Seat Apron Frame & Under-Seat Recessed Tool Drawer ----
    const apronY = L.seatDeckY - L.apronH * 0.5 + 0.015 * S;
    const seatDeck = markNamedPart(makeMesh('chair_seat_deck', makeRoundedBox(L.seatW + 0.02 * S, 0.036 * S, L.seatD + 0.02 * S, 0.012 * S, 2, 2.5), matWood));
    seatDeck.position.set(0, L.seatDeckY, 0);
    animGroup.add(seatDeck);

    const apronBack = makeMesh('chair_apron_back', makeRecessedPanel(L.seatW - 0.04 * S, L.apronH, 0.036 * S, 0.020 * S, 0.014 * S, 0.005 * S), matWood);
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.seatD * 0.5 + 0.04 * S);
    animGroup.add(apronBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.042 * S, L.apronH, L.seatD - 0.06 * S, 0.008 * S, 1, 2.5), matWood);
        sideApron.position.set(sx * (L.seatW * 0.5 - 0.045 * S), apronY, 0);
        const cornerBracket = makeMesh(`chair_corner_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.apronH * 0.72, 0.052 * S, 0.006 * S, 1, 2.5)), matBrass);
        cornerBracket.position.set(sx * (L.seatW * 0.5 - 0.032 * S), apronY, L.seatD * 0.5 - 0.032 * S);
        animGroup.add(sideApron, cornerBracket);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_seat_pivot', animGroup, [0, apronY, L.seatD * 0.5 - 0.035 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('chair_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const drawerCogProp = makeMesh(
        'chair_drawer_spare_cog',
        makeBeveledExtrude(makeCogPoints(8, 0.036 * S, 0.024 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'y' }),
        matBrass
    );
    drawerCogProp.position.set(-0.06 * S, -0.022 * S, -L.drawerD * 0.46);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerCogProp);

    // ---- 3. Plump Tufted Seat Cushion ----
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW - 0.02 * S, L.cushionH, L.seatD - 0.02 * S, 0.056 * S, 3, 2.25),
        matLeather
    ));
    seatCushion.position.set(0, L.seatDeckY + L.cushionH * 0.5 + 0.004 * S, 0.01 * S);
    animGroup.add(seatCushion);

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 0, 1]) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`chair_seat_stud_${sx + 1}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass, false);
            stud.position.set(sx * (L.seatW * 0.24), L.seatTopY - 0.003 * S, sz * (L.seatD * 0.18) + 0.01 * S);
            stud.scale.set(1, 0.55, 1);
            animGroup.add(stud);
        }
    }

    // ---- 4. Armrests, Pressure Gauge (Right), Valve & Conduit (Left), Recline Lever ----
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.019 * S, 0.06 * S], [0.026 * S, 0.14 * S], [0.020 * S, L.armH], [0, L.armH]
    ], lodSeg(10, 8));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * L.armX;
        const postF = markNamedPart(makeMesh(`chair_arm_post_f_${tag}`, armPostGeo, matBrass));
        postF.position.set(ax, L.seatDeckY + 0.008 * S, L.seatD * 0.34);
        const postB = makeMesh(`chair_arm_post_b_${tag}`, armPostGeo, matIron);
        postB.position.set(ax, L.seatDeckY + 0.008 * S, -L.seatD * 0.26);
        const armFrame = markNamedPart(makeMesh(`chair_arm_frame_${tag}`, makeRoundedBox(L.armW, 0.036 * S, L.seatD * 0.88, 0.010 * S, 2, 2.5), matWood));
        armFrame.position.set(ax, L.armTopY - 0.032 * S, 0.04 * S);
        const armPad = makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(L.armW - 0.010 * S, 0.046 * S, L.seatD * 0.66, 0.022 * S, 2, 2.3), matLeather);
        armPad.position.set(ax, L.armTopY + 0.002 * S, -0.02 * S);
        animGroup.add(postF, postB, armFrame, armPad);
        makeStrutBetween(`chair_arm_brace_${tag}`, [ax, L.seatDeckY + 0.04 * S, 0.02 * S], [ax, L.armTopY - 0.04 * S, L.seatD * 0.30], 0.011 * S, matCopper, { parent: animGroup });
    }
    armPostGeo.dispose();

    // Right armrest (-X): Brass Pressure Gauge & Articulated Recline Lever
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.72, 0], [L.rGauge, 0.014 * S], [L.rGauge, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10));
    const gaugeBody = markNamedPart(makeMesh('chair_arm_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-L.armX, L.armTopY - 0.018 * S, L.seatD * 0.34);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('chair_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });
    const gaugeGlass = makeMesh('chair_gauge_glass', new THREE.SphereGeometry(L.rGauge * 0.88, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
    gaugeGlass.position.set(-L.armX, L.armTopY + 0.010 * S, L.seatD * 0.34);
    gaugeGlass.scale.set(1, 0.45, 1);
    animGroup.add(gaugeGlass);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.armX - L.armW * 0.52, L.armTopY - 0.055 * S, 0.04 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-40, 25] }, defaultOpenRatio: openAmount
    }));
    const leverQuadrant = makeMesh('chair_lever_quadrant', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.075 * S, 0.14 * S, 0.006 * S, 1, 2.5)), matBrass);
    leverQuadrant.position.set(0.004 * S, 0.01 * S, 0);
    animGroup.add(leverQuadrant);
    leverQuadrant.position.add(leverPivot.position);

    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.55, 0, 0] });
    const leverArm = makeMesh('chair_lever_arm', makeRoundedBox(0.012 * S, 0.13 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
    leverArm.position.set(-0.010 * S, 0.06 * S, 0);
    const leverKnob = makeMesh('chair_lever_knob', new THREE.SphereGeometry(0.020 * S, 10, 8), matWood);
    leverKnob.position.set(-0.010 * S, 0.13 * S, 0);
    leverOff.add(leverArm, leverKnob);

    // Left armrest (+X): Copper Steam Conduit & Brass Handwheel Valve
    const leftPipe = makeMesh('chair_arm_conduit_l', makeTaperedTube([
        [L.armX, L.seatDeckY + 0.02 * S, -0.18 * S],
        [L.armX + 0.048 * S, L.seatDeckY + 0.08 * S, -0.10 * S],
        [L.armX + 0.048 * S, L.armTopY - 0.06 * S, 0.06 * S],
        [L.armX + 0.01 * S, L.armTopY - 0.04 * S, 0.14 * S]
    ], L.rPipe, 14, 8), matCopper);
    animGroup.add(leftPipe);

    const valveWheel = markNamedPart(makeMesh(
        'chair_arm_valve_l',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(6, 0.042 * S, 0.032 * S, 0.35), 0.014 * S, 0.003 * S, { axis: 'x' })),
        matBrass
    ));
    valveWheel.position.set(L.armX + 0.058 * S, L.armTopY - 0.055 * S, 0.04 * S);
    animGroup.add(valveWheel);

    // ---- 5. Articulated High-Back Tufted Backrest & Rear Clockwork Boiler Rig ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.backPivotY, L.backPivotZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`chair_recline_knuckle_${tag}`, makeRoundedBox(0.038 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2, 2.5), matBrass);
        hingeKnuckle.position.set(sx * (L.backW * 0.5 - 0.01 * S), 0, 0);
        const stile = makeMesh(`chair_back_stile_${tag}`, makeRoundedBox(0.048 * S, L.backH, L.backThick, 0.012 * S, 2, 2.5), matWood);
        stile.position.set(sx * (L.backW * 0.5 - 0.024 * S), L.backH * 0.5, 0);
        backrestOff.add(hingeKnuckle, stile);
    }

    const crownH = isLow ? 0.065 * S : 0.095 * S;
    const crownPts = [
        [-L.backW * 0.5, 0], [L.backW * 0.5, 0],
        [L.backW * 0.44, crownH * 0.65], [L.backW * 0.18, crownH],
        [-L.backW * 0.18, crownH], [-L.backW * 0.44, crownH * 0.65]
    ];
    const crownRail = markNamedPart(makeMesh(
        'chair_back_crown',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.backThick, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S })),
        matWood
    ));
    crownRail.position.set(0, L.backH - 0.015 * S, 0);
    backrestOff.add(crownRail);

    const backCushion = markNamedPart(makeMesh(
        'chair_back_cushion',
        makeRoundedBox(L.backW - 0.08 * S, L.backH - 0.04 * S, L.backThick + 0.032 * S, 0.042 * S, 3, 2.25),
        matLeather
    ));
    backCushion.position.set(0, L.backH * 0.5, 0.014 * S);
    backrestOff.add(backCushion);

    const studRows = isLow ? 2 : 3;
    for (let r = 0; r < studRows; r++) {
        const sy = (0.22 + (r / Math.max(1, studRows - 1)) * 0.56) * L.backH;
        for (const sx of [-1, 1]) {
            const bStud = makeMesh(`chair_back_stud_${r}_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass, false);
            bStud.position.set(sx * (L.backW * 0.22), sy, L.backThick * 0.5 + 0.028 * S);
            bStud.scale.set(1, 1, 0.55);
            backrestOff.add(bStud);
        }
    }
    studGeo.dispose();

    // Recessed Rear Mahogany Panel (Ensures Rich BACK 3/4 Detail)
    const rearPanel = markNamedPart(makeMesh(
        'chair_back_rear_panel',
        makeRecessedPanel(L.backW - 0.08 * S, L.backH - 0.08 * S, 0.032 * S, 0.028 * S, 0.016 * S, 0.005 * S),
        matWood
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.backH * 0.5, -L.backThick * 0.5 - 0.006 * S);
    backrestOff.add(rearPanel);

    // Spinning Rear Brass Escapement Cog
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_back_pivot', backrestOff, [0, L.backH * 0.48, -L.backThick * 0.5 - 0.028 * S], {
        role: 'clockwork_gear', kind: 'rigid_pivot', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }));
    const mainCog = makeMesh(
        'chair_back_gear_main',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGearMain, L.rGearMain * 0.76, 0.44), 0.020 * S, 0.003 * S, { axis: 'z' })),
        matBrass
    );
    const mainCogHub = makeMesh('chair_back_gear_hub', makeRoundedBox(0.038 * S, 0.038 * S, 0.030 * S, 0.012 * S, 2, 2.5), matIron);
    gearPivot.add(mainCog, mainCogHub);

    const subCog = makeMesh(
        'chair_back_gear_sub',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rGearSub, L.rGearSub * 0.72, 0.46), 0.018 * S, 0.003 * S, { axis: 'z' })),
        matCopper
    );
    subCog.position.set(L.rGearMain * 0.92, L.rGearMain * 0.72, -L.backThick * 0.5 - 0.026 * S);
    backrestOff.add(subCog);

    // Structural Silhouette Variants: Wingback Bolsters + Rear Steam Boiler & Aether Lantern
    if (isBoiler) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`chair_wing_bolster_${tag}`, makeRoundedBox(0.068 * S, L.backH * 0.44, 0.16 * S, 0.028 * S, 2, 2.3), matLeather));
            wing.position.set(sx * (L.backW * 0.5 + 0.008 * S), L.backH * 0.70, 0.055 * S);
            wing.rotation.y = -sx * 0.24;
            const wingStrap = makeMesh(`chair_wing_strap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.032 * S, 0.14 * S, 0.006 * S, 1, 2.5)), matBrass);
            wingStrap.position.set(sx * (L.backW * 0.5 + 0.008 * S), L.backH * 0.56, 0.045 * S);
            wingStrap.rotation.y = -sx * 0.24;
            backrestOff.add(wing, wingStrap);

            const boilerPipe = makeMesh(`chair_boiler_pipe_${tag}`, makeTaperedTube([
                [sx * (L.backW * 0.30), 0.06 * S, -L.backThick * 0.5 - 0.042 * S],
                [sx * (L.backW * 0.34), L.backH * 0.52, -L.backThick * 0.5 - 0.058 * S],
                [sx * (L.backW * 0.26), L.backH * 0.94, -L.backThick * 0.5 - 0.042 * S],
                [sx * (L.backW * 0.18), L.backH + 0.075 * S, -0.02 * S]
            ], L.rPipe * 1.15, 16, 8), matCopper);
            const pipeFlange = makeMesh(`chair_pipe_flange_${tag}`, makeLatheProfile([
                [0, 0], [L.rPipe * 1.75, 0], [L.rPipe * 1.75, 0.022 * S], [0, 0.022 * S]
            ], 10), matBrass);
            pipeFlange.position.set(sx * (L.backW * 0.18), L.backH + 0.055 * S, -0.02 * S);
            backrestOff.add(boilerPipe, pipeFlange);
        }

        const lanternBase = makeMesh('chair_lantern_base', makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.95, 0.035 * S], [0, 0.035 * S]
        ], 12), matBrass);
        lanternBase.position.set(0, L.backH + crownH - 0.015 * S, -0.01 * S);
        const lanternGlass = makeMesh('chair_lantern_glass', makeLatheProfile([
            [0, 0], [L.rLantern, 0], [L.rLantern * 1.08, 0.045 * S], [L.rLantern * 0.85, 0.090 * S], [0, 0.090 * S]
        ], 12), matGlass, false);
        lanternGlass.position.set(0, L.backH + crownH + 0.018 * S, -0.01 * S);
        const lanternCore = markNamedPart(makeMesh('chair_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.55, 10, 8), matGlow, false));
        lanternCore.position.set(0, L.backH + crownH + 0.062 * S, -0.01 * S);
        const lanternCap = makeMesh('chair_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 0.55, 0.042 * S], [0, 0.055 * S]
        ], 12), matBrass);
        lanternCap.position.set(0, L.backH + crownH + 0.102 * S, -0.01 * S);
        backrestOff.add(lanternBase, lanternGlass, lanternCore, lanternCap);
    } else if (!isLow) {
        const crestFinial = makeMesh('chair_crown_finial', makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.022 * S, 0.032 * S], [0.030 * S, 0.068 * S], [0, 0.095 * S]
        ], 12), matBrass);
        crestFinial.position.set(0, L.backH + crownH - 0.012 * S, 0);
        const crestJewel = makeMesh('chair_crown_glow', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
        crestJewel.position.set(0, L.backH + crownH * 0.42, L.backThick * 0.5 + 0.006 * S);
        backrestOff.add(crestFinial, crestJewel);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.armX, L.armTopY - 0.014 * S, L.seatD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
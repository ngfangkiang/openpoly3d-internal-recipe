// Asset: studio_director_chair | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated studio director chair with X-scissor legs, fold-out side tray, script caddy, and clip lamp.

export const meta = {
    id: 'studio_director_chair',
    name: 'Studio Director Chair',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'foldable_side_tray', 'studio_furniture'],
    sceneTags: ['chair', 'director', 'furniture', 'studio', 'cinema', 'seating', 'wood', 'canvas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_hollywood', options: ['classic_hollywood', 'studio_walnut', 'indie_canvas'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.66, step: 0.06 },
        studioKit: { type: 'select', group: 'structure', default: 'full_kit', options: ['full_kit', 'pouch_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Hollywood Director', values: { colorway: 'classic_hollywood', accentColor: '', seatWidth: 0.56, studioKit: 'full_kit', openAmount: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folded Chair', values: { colorway: 'indie_canvas', accentColor: '', seatWidth: 0.48, studioKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Walnut Executive', values: { colorway: 'studio_walnut', accentColor: '', seatWidth: 0.66, studioKit: 'full_kit', openAmount: 1.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shoot Reading Lamp', values: { colorway: 'classic_hollywood', accentColor: '#FF9E2C', seatWidth: 0.56, studioKit: 'full_kit', openAmount: 1.0, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Walnut Script Caddy', values: { colorway: 'studio_walnut', accentColor: '#2F6FD6', seatWidth: 0.60, studioKit: 'pouch_only', openAmount: 0.4, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['cinema_camera_rig', 'studio_clapperboard', 'studio_softbox_light', 'producer_gear_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_hollywood', 'studio_walnut', 'indie_canvas'], 'classic_hollywood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.66, 0.56);
    const studioKit = pick(options.studioKit, ['full_kit', 'pouch_only', 'minimal'], 'full_kit');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, studioKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_hollywood: {
            wood: '#3E2B22', canvas: '#272C35', metal: '#D4A24C',
            rubber: '#1F232A', accent: '#C93B4B', ink: '#FFF5E1',
            paper: '#F4EBD6', glow: '#FF9E2C'
        },
        studio_walnut: {
            wood: '#8A5934', canvas: '#EAE0CC', metal: '#B8C4D0',
            rubber: '#2A2E36', accent: '#2F6FD6', ink: '#2B221C',
            paper: '#FFF9ED', glow: '#FFE59E'
        },
        indie_canvas: {
            wood: '#C29660', canvas: '#33664A', metal: '#3E4652',
            rubber: '#22262D', accent: '#D4A24C', ink: '#FFF6E5',
            paper: '#F5EEDB', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_hollywood;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const reclineRad = 0.11;
    const seatH = 0.46 * S;
    const armH = 0.66 * S;
    const backH = 0.88 * S;
    const seatD = 0.45 * S;
    const halfZ = seatD * 0.5;
    const backBaseZ = -halfZ + 0.022 * S;
    const backTopZ = backBaseZ - Math.sin(reclineRad) * (backH - seatH);
    const backMidY = (armH + backH) * 0.5 + 0.015 * S;
    const backMidZ = backBaseZ - Math.sin(reclineRad) * (backMidY - seatH);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        seatW: seatWidth * S,
        halfX: seatWidth * 0.5 * S,
        seatD,
        halfZ,
        seatH,
        armH,
        backH,
        railT: 0.032 * S,
        legStepX: 0.018 * S,
        crossY: seatH * 0.5 + 0.004 * S,
        stretcherY: 0.128 * S,
        stretcherZ: halfZ * 0.52,
        reclineRad,
        backBaseZ,
        backTopZ,
        backMidY,
        backMidZ,
        backBannerH: 0.195 * S,
        armW: 0.056 * S,
        armThick: 0.028 * S,
        trayW: 0.24 * S,
        trayD: 0.30 * S,
        trayThick: 0.022 * S,
        hasPouch: studioKit !== 'minimal',
        hasLamp: studioKit === 'full_kit'
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_chair_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.42, metalness: 0.06
    });
    const matPaper = makeMat('mat_chair_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.80, metalness: 0.01
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_decal_director_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIRECTOR', w * 0.5, h * 0.52, w * 0.78);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(54, h * 0.52, 8, 0, Math.PI * 2);
        ctx.arc(w - 54, h * 0.52, 8, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });

    const matDecalBack = makeCanvasDecal('mat_decal_director_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(40, 44);
        ctx.lineTo(w - 40, 44);
        ctx.moveTo(40, h - 44);
        ctx.lineTo(w - 40, h - 44);
        ctx.stroke();
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDIO 01', w * 0.5, h * 0.42, w * 0.76);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRODUCTION CREW', w * 0.5, h * 0.67, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_hollywood;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(aHex);
        if (matByName.mat_chair_paper) matByName.mat_chair_paper.color.set(p.paper);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(gHex);
            setDayEmissive(matByName.mat_chair_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_chair_glow, gHex, 1.65);
        }
    });

    // ---- 1. X-Scissor Folding Legs, Floor Glides, Pivot Hardware & Stretchers ----
    const glideGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.008 * S],
        [0.018 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const pivotBoltGeo = makeLatheProfile([
        [0, -0.028 * S], [0.014 * S, -0.028 * S], [0.017 * S, -0.021 * S],
        [0.012 * S, -0.018 * S], [0.012 * S, 0.018 * S],
        [0.017 * S, 0.021 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const washerGeo = makeLatheProfile([
        [0, -0.004 * S], [0.024 * S, -0.004 * S], [0.024 * S, 0.004 * S], [0, 0.004 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const xOuter = sx * (L.halfX + L.legStepX * 0.5);
        const xInner = sx * (L.halfX - L.legStepX * 0.5);

        makeStrutBetween(`leg_outer_${sideTag}`, [xOuter, 0.018 * S, L.halfZ], [xOuter, L.seatH - 0.014 * S, -L.halfZ], 0.015 * S, matWood, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween(`leg_inner_${sideTag}`, [xInner, 0.018 * S, -L.halfZ], [xInner, L.seatH - 0.014 * S, L.halfZ], 0.015 * S, matWood, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });

        const glideF = makeMesh(`floor_glide_f_${sideTag}`, glideGeo, matRubber);
        glideF.position.set(xOuter, 0, L.halfZ);
        const glideB = makeMesh(`floor_glide_b_${sideTag}`, glideGeo, matRubber);
        glideB.position.set(xInner, 0, -L.halfZ);
        animGroup.add(glideF, glideB);

        const bolt = markNamedPart(makeMesh(`scissor_bolt_${sideTag}`, pivotBoltGeo, matMetal));
        bolt.position.set(sx * L.halfX, L.crossY, 0);
        bolt.rotation.z = Math.PI * 0.5;
        const washer = makeMesh(`scissor_washer_${sideTag}`, washerGeo, matMetal);
        washer.position.set(sx * L.halfX, L.crossY, 0);
        washer.rotation.z = Math.PI * 0.5;
        animGroup.add(bolt, washer);
    }
    glideGeo.dispose();
    pivotBoltGeo.dispose();
    washerGeo.dispose();

    const frontFootBar = markNamedPart(makeMesh('chair_front_footrest', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.036 * S, 0.026 * S, 0.034 * S, 0.008 * S, 2, L.smooth)), matWood));
    frontFootBar.position.set(0, L.stretcherY, L.stretcherZ);
    const frontTreadStrip = makeMesh('chair_footrest_tread', makeRoundedBox(L.seatW * 0.78, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5), matRubber);
    frontTreadStrip.position.set(0, L.stretcherY + 0.014 * S, L.stretcherZ);
    const rearStretcher = makeMesh('chair_rear_stretcher', makeRoundedBox(L.seatW + 0.036 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, L.smooth), matWood);
    rearStretcher.position.set(0, L.stretcherY, -L.stretcherZ);
    const centerCrossbar = makeMesh('chair_center_crossbar', makeRoundedBox(L.seatW - 0.01 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.5), matMetal);
    centerCrossbar.position.set(0, L.crossY, 0);
    animGroup.add(frontFootBar, frontTreadStrip, rearStretcher, centerCrossbar);

    // ---- 2. Seat Frame, Tensioned Canvas Seat & Corner Hardware ----
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.044 * S, 0.007 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const seatRail = markNamedPart(makeMesh(`seat_rail_${sideTag}`, makeRoundedBox(L.railT * 1.15, L.railT * 1.05, L.seatD + 0.036 * S, 0.008 * S, 2, L.smooth), matWood));
        seatRail.position.set(sx * L.halfX, L.seatH - L.railT * 0.5, 0);
        const sleeve = makeMesh(`seat_sleeve_${sideTag}`, makeRoundedBox(L.railT * 1.38, L.railT * 1.24, L.seatD - 0.05 * S, 0.009 * S, 2, 2.3), matCanvas);
        sleeve.position.set(sx * L.halfX, L.seatH - L.railT * 0.45, 0);
        animGroup.add(seatRail, sleeve);

        for (const sz of [-1, 1]) {
            const bkt = makeMesh(`seat_bracket_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matMetal);
            bkt.position.set(sx * L.halfX, L.seatH - L.railT * 0.55, sz * (L.halfZ - 0.016 * S));
            animGroup.add(bkt);
        }
    }
    bracketGeo.dispose();

    const frontSeatBar = makeMesh('seat_front_bar', makeRoundedBox(L.seatW - 0.01 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matWood);
    frontSeatBar.position.set(0, L.seatH - 0.034 * S, L.halfZ - 0.03 * S);
    const rearSeatBar = makeMesh('seat_rear_bar', makeRoundedBox(L.seatW - 0.01 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matWood);
    rearSeatBar.position.set(0, L.seatH - 0.034 * S, -L.halfZ + 0.03 * S);
    const seatCanvas = markNamedPart(makeMesh('chair_seat_canvas', makeCurvedPatch(L.seatW - 0.012 * S, L.seatD - 0.05 * S, 0.016 * S, 0.0, 0.14, { segX: 10, segY: 8 }), matCanvas));
    seatCanvas.rotation.x = -Math.PI * 0.5;
    seatCanvas.position.set(0, L.seatH - 0.006 * S, 0);
    animGroup.add(frontSeatBar, rearSeatBar, seatCanvas);

    // ---- 3. Armrests, Upright Posts & Reclined Backrest Banner ----
    const finialGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.014 * S],
        [0.016 * S, 0.034 * S], [0.008 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const frontPost = makeMesh(`arm_post_front_${sideTag}`, makeRoundedBox(L.railT, L.armH - L.seatH + 0.02 * S, L.railT, 0.008 * S, 2, L.smooth), matWood);
        frontPost.position.set(sx * L.halfX, (L.seatH + L.armH) * 0.5 - 0.005 * S, L.halfZ - 0.024 * S);
        animGroup.add(frontPost);

        makeStrutBetween(`back_post_${sideTag}`, [sx * L.halfX, L.seatH - 0.018 * S, L.backBaseZ], [sx * L.halfX, L.backH, L.backTopZ], 0.017 * S, matWood, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 });

        const collar = makeMesh(`back_post_collar_${sideTag}`, collarGeo, matMetal);
        collar.position.set(sx * L.halfX, L.backH - 0.012 * S, L.backTopZ);
        collar.rotation.x = -L.reclineRad;
        const finial = makeMesh(`back_post_finial_${sideTag}`, finialGeo, matWood);
        finial.position.set(sx * L.halfX, L.backH, L.backTopZ);
        finial.rotation.x = -L.reclineRad;

        const armRest = markNamedPart(makeMesh(`chair_armrest_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, L.seatD + 0.065 * S, 0.011 * S, 2, L.smooth)), matWood));
        armRest.position.set(sx * L.halfX, L.armH, 0.004 * S);
        animGroup.add(collar, finial, armRest);
    }
    finialGeo.dispose();
    collarGeo.dispose();

    const backGroup = makeGroup('backrest_assembly');
    backGroup.position.set(0, L.backMidY, L.backMidZ);
    backGroup.rotation.x = -L.reclineRad;
    animGroup.add(backGroup);

    const bannerW = L.seatW - 0.012 * S;
    const backBanner = markNamedPart(makeMesh('chair_backrest_canvas', makeRoundedBox(bannerW, L.backBannerH, 0.018 * S, 0.006 * S, 2, 2.4), matCanvas));
    backGroup.add(backBanner);

    for (const sx of [-1, 1]) {
        const backSleeve = makeMesh(`backrest_sleeve_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, L.backBannerH + 0.006 * S, 0.044 * S, 0.010 * S, 2, 2.3), matCanvas);
        backSleeve.position.set(sx * L.halfX, 0, 0);
        backGroup.add(backSleeve);
    }
    for (const sy of [-1, 1]) {
        const trimBand = makeMesh(`backrest_trim_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(bannerW + 0.02 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5), matAccent);
        trimBand.position.set(0, sy * (L.backBannerH * 0.5 - 0.012 * S), 0);
        backGroup.add(trimBand);
    }

    mountSurfaceDecal('director_front_decal', backBanner, matDecalFront, [bannerW * 0.84, L.backBannerH * 0.72], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: backGroup
    });
    mountSurfaceDecal('director_back_decal', backBanner, matDecalBack, [bannerW * 0.78, L.backBannerH * 0.68], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: backGroup
    });

    // ---- 4. Articulated Fold-Out Side Tray (`side_leaf_pivot`, Right -X Armrest) ----
    const hingeX = -(L.halfX + L.armW * 0.5 + 0.006 * S);
    const sideLeafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [hingeX, L.armH, 0.01 * S], {
        role: 'hinge_leaf', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [0, 86] }, defaultOpenRatio: openAmount
    }));

    const hingePinGeo = makeLatheProfile([
        [0, -0.022 * S], [0.008 * S, -0.022 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);
    for (const sz of [-1, 1]) {
        const pin = makeMesh(`side_tray_hinge_${sz > 0 ? 'f' : 'b'}`, hingePinGeo, matMetal);
        pin.position.set(hingeX, L.armH + 0.002 * S, 0.01 * S + sz * 0.085 * S);
        pin.rotation.x = Math.PI * 0.5;
        animGroup.add(pin);
    }
    hingePinGeo.dispose();

    const foldRad = (1.0 - openAmount) * (85 * Math.PI / 180);
    const trayOff = makeOffsetGroup(sideLeafPivot, 'side_leaf_offset', { rot: [0, 0, foldRad] });

    const trayBody = markNamedPart(makeMesh('side_tray_body', makeRecessedPanel(L.trayW, L.trayThick, L.trayD, 0.016 * S, 0.011 * S, 0.005 * S, { upAxis: '+y' }), matWood));
    trayBody.position.set(-L.trayW * 0.5 - 0.006 * S, -0.002 * S, 0);
    trayOff.add(trayBody);

    const cupX = -L.trayW * 0.52;
    const cupZ = 0.072 * S;
    const cupRingGeo = makeLatheProfile([
        [0.036 * S, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S],
        [0.036 * S, 0.016 * S], [0.036 * S, 0]
    ], 14);
    const cupRing = makeMesh('side_tray_cup_ring', cupRingGeo, matMetal);
    cupRing.position.set(cupX, 0.001 * S, cupZ);
    const pencil = makeMesh('side_tray_pencil', makeRoundedBox(0.010 * S, 0.009 * S, 0.13 * S, 0.003 * S, 1, 2.4), matAccent);
    pencil.position.set(-L.trayW * 0.34, 0.005 * S, -0.055 * S);
    pencil.rotation.y = 0.14 + (rand() - 0.5) * 0.06;
    trayOff.add(cupRing, pencil);
    cupRingGeo.dispose();

    // ---- 5. Left Armrest Canvas Script & Clapperboard Caddy (`studioKit !== 'minimal'`) ----
    if (L.hasPouch) {
        const pouchX = L.halfX + L.armW * 0.5 + 0.010 * S;
        const drape = makeMesh('caddy_arm_drape', makeRoundedBox(L.armW + 0.018 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.4), matCanvas);
        drape.position.set(L.halfX, L.armH + L.armThick * 0.5 + 0.005 * S, 0.01 * S);
        const pouchBody = markNamedPart(makeMesh('caddy_pouch_body', makeRoundedBox(0.042 * S, 0.19 * S, 0.24 * S, 0.010 * S, 2, 2.3), matCanvas));
        pouchBody.position.set(pouchX + 0.012 * S, L.armH - 0.105 * S, 0.01 * S);
        const pouchTrim = makeMesh('caddy_pouch_trim', makeRoundedBox(0.048 * S, 0.014 * S, 0.246 * S, 0.004 * S, 1, 2.5), matAccent);
        pouchTrim.position.set(pouchX + 0.012 * S, L.armH - 0.022 * S, 0.01 * S);
        animGroup.add(drape, pouchBody, pouchTrim);

        const snapGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const sz of [-0.075 * S, 0.075 * S]) {
            const snap = makeMesh(`caddy_snap_${sz > 0 ? 'f' : 'b'}`, snapGeo, matMetal);
            snap.position.set(pouchX + 0.034 * S, L.armH - 0.045 * S, 0.01 * S + sz);
            animGroup.add(snap);
        }
        snapGeo.dispose();

        const matSlateDecal = makeCanvasDecal('mat_decal_mini_slate', (ctx, w, h) => {
            ctx.fillStyle = '#1E222A';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#F5F7FA';
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(i * 56, 0);
                ctx.lineTo(i * 56 + 28, 0);
                ctx.lineTo(i * 56 + 10, 42);
                ctx.lineTo(i * 56 - 18, 42);
                ctx.closePath();
                ctx.fill();
            }
            ctx.strokeStyle = '#D8E0EA';
            ctx.lineWidth = 4;
            ctx.strokeRect(12, 54, w - 24, h - 66);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('SCENE 01', w * 0.5, 118, w * 0.78);
            ctx.fillStyle = accentHex;
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText('TAKE 04', w * 0.5, 168, w * 0.76);
        }, { width: 256, height: 210, roughness: 0.45, metalness: 0.04, transparent: false });

        const clapperGroup = makeGroup('caddy_clapperboard');
        clapperGroup.position.set(pouchX + 0.016 * S, L.armH - 0.012 * S, 0.048 * S);
        clapperGroup.rotation.set(0.05, 0.08, -0.06);
        const slate = markNamedPart(makeMesh('mini_clapper_slate', makeRoundedBox(0.014 * S, 0.115 * S, 0.135 * S, 0.004 * S, 1, 2.5), matRubber));
        const clapperStick = makeMesh('mini_clapper_stick', makeRoundedBox(0.016 * S, 0.018 * S, 0.138 * S, 0.003 * S, 1, 2.5), matAccent);
        clapperStick.position.set(0, 0.066 * S, -0.004 * S);
        clapperStick.rotation.x = 0.14;
        clapperGroup.add(slate, clapperStick);
        mountSurfaceDecal('mini_clapper_face', slate, matSlateDecal, [0.12 * S, 0.098 * S], {
            face: '+x', surfaceOffset: 0.0035 * S, parent: clapperGroup
        });
        animGroup.add(clapperGroup);

        const scrollGeo = makeLatheProfile([
            [0.010 * S, 0], [0.018 * S, 0], [0.019 * S, 0.14 * S], [0.011 * S, 0.14 * S], [0.010 * S, 0]
        ], 10);
        const scriptRoll = makeMesh('caddy_script_scroll', scrollGeo, matPaper);
        scriptRoll.position.set(pouchX + 0.014 * S, L.armH - 0.08 * S, -0.065 * S);
        scriptRoll.rotation.set(-0.10, 0, -0.05);
        const bandGeo = makeLatheProfile([
            [0.019 * S, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.019 * S, 0.014 * S]
        ], 10);
        const scriptBand = makeMesh('caddy_script_band', bandGeo, matAccent);
        scriptBand.position.set(pouchX + 0.016 * S, L.armH - 0.01 * S, -0.072 * S);
        scriptBand.rotation.set(-0.10, 0, -0.05);
        animGroup.add(scriptRoll, scriptBand);
        scrollGeo.dispose();
        bandGeo.dispose();
    }

    // ---- 6. Studio Clip-On Reading Lamp (`studioKit === 'full_kit'`) ----
    if (L.hasLamp) {
        const lampAnchorY = L.backH - 0.048 * S;
        const lampAnchorZ = L.backBaseZ - Math.sin(L.reclineRad) * (lampAnchorY - L.seatH);
        const lampClamp = markNamedPart(makeMesh('clip_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.058 * S, 0.009 * S, 2, 2.5)), matMetal));
        lampClamp.position.set(L.halfX, lampAnchorY, lampAnchorZ);
        lampClamp.rotation.x = -L.reclineRad;
        animGroup.add(lampClamp);

        const neckPts = [
            [L.halfX, lampAnchorY + 0.012 * S, lampAnchorZ],
            [L.halfX + 0.028 * S, lampAnchorY + 0.105 * S, lampAnchorZ - 0.012 * S],
            [L.halfX - 0.018 * S, lampAnchorY + 0.165 * S, lampAnchorZ + 0.055 * S],
            [L.halfX - 0.085 * S, lampAnchorY + 0.155 * S, lampAnchorZ + 0.115 * S]
        ];
        const lampNeck = makeMesh('clip_lamp_gooseneck', makeTaperedTube(neckPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 8), matMetal);
        animGroup.add(lampNeck);

        const headPos = neckPts[3];
        const shadeGeo = makeLatheProfile([
            [0, 0.055 * S], [0.018 * S, 0.052 * S], [0.048 * S, 0],
            [0.041 * S, 0], [0.014 * S, 0.046 * S], [0, 0.046 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('clip_lamp_shade', shadeGeo, matRubber));
        lampShade.position.set(headPos[0] - 0.014 * S, headPos[1] - 0.036 * S, headPos[2] + 0.024 * S);
        lampShade.rotation.set(0.55, 0, -0.35);
        const lampRing = makeMesh('clip_lamp_trim_ring', makeLatheProfile([
            [0.044 * S, 0], [0.050 * S, 0], [0.050 * S, 0.010 * S], [0.044 * S, 0.010 * S]
        ], 14), matMetal);
        lampRing.position.copy(lampShade.position);
        lampRing.rotation.copy(lampShade.rotation);
        const rBulb = 0.022 * S;
        const lampBulb = makeMesh('clip_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(headPos[0] - 0.018 * S, headPos[1] - 0.026 * S, headPos[2] + 0.028 * S);
        animGroup.add(lampShade, lampRing, lampBulb);
        shadeGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('cup_slot', trayOff, [cupX, 0.008 * S, cupZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.backH, L.backTopZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_chair_side_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
// Asset: canvas_director_chair | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'canvas_director_chair',
    name: 'Canvas Director Chair',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'fold_out_side_tray', 'studio_prop_storage'],
    sceneTags: ['chair', 'director', 'canvas', 'studio', 'film', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hollywood_noir', options: ['hollywood_noir', 'safari_khaki', 'regatta_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.62, step: 0.02 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full_director', options: ['full_director', 'caddy_only', 'minimal_chair'] },
        openAmount: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Hollywood Director', values: { colorway: 'hollywood_noir', accentColor: '', seatWidth: 0.54, accessoryKit: 'full_director', openAmount: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Field Chair', values: { colorway: 'safari_khaki', accentColor: '', seatWidth: 0.48, accessoryKit: 'minimal_chair', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Studio Throne', values: { colorway: 'regatta_navy', accentColor: '', seatWidth: 0.62, accessoryKit: 'full_director', openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shoot Reading', values: { colorway: 'hollywood_noir', accentColor: '#FF9E2C', seatWidth: 0.56, accessoryKit: 'full_director', openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Location Scout Caddy', values: { colorway: 'safari_khaki', accentColor: '#00E5FF', seatWidth: 0.52, accessoryKit: 'caddy_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_softbox_light', 'cinema_camera_tripod', 'director_clapperboard', 'studio_production_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hollywood_noir', 'safari_khaki', 'regatta_navy'], 'hollywood_noir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.62, 0.54);
    const accessoryKit = pick(options.accessoryKit, ['full_director', 'caddy_only', 'minimal_chair'], 'full_director');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hollywood_noir: {
            wood: '#8A5A32',
            woodDark: '#633E20',
            canvas: '#2C3038',
            canvasLight: '#3B414C',
            hardware: '#D4A24C',
            rubber: '#23262B',
            lettering: '#FFF6E5',
            accent: '#C93B4B',
            glow: '#FF9E2C'
        },
        safari_khaki: {
            wood: '#6E4726',
            woodDark: '#4E3118',
            canvas: '#D6C096',
            canvasLight: '#E3D1AE',
            hardware: '#C89B4B',
            rubber: '#2E2A25',
            lettering: '#3A2B1E',
            accent: '#3B8C5A',
            glow: '#FFE082'
        },
        regatta_navy: {
            wood: '#CFAF86',
            woodDark: '#A8865C',
            canvas: '#24477A',
            canvasLight: '#315B96',
            hardware: '#B8C4D0',
            rubber: '#28303A',
            lettering: '#FFF6E5',
            accent: '#E86A33',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hollywood_noir;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCaddy = accessoryKit === 'full_director' || accessoryKit === 'caddy_only';
    const hasLamp = accessoryKit === 'full_director';
    const hasMug = accessoryKit === 'full_director' && openAmount >= 0.75;

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.44 * S,
        seatH: 0.46 * S,
        armH: 0.66 * S,
        backTopH: 0.89 * S,
        frameHalfW: seatWidth * 0.5 * S,
        frontZ: 0.20 * S,
        rearZ: -0.20 * S,
        legFootX: (seatWidth * 0.5 + 0.025) * S,
        footH: 0.024 * S,
        crossY: 0.24 * S,
        legThick: 0.030 * S,
        legZSep: 0.016 * S,
        railW: 0.032 * S,
        railH: 0.034 * S,
        postW: 0.032 * S,
        armW: 0.056 * S,
        armThick: 0.026 * S,
        backH: 0.19 * S,
        trayW: 0.22 * S,
        trayD: 0.34 * S,
        trayThick: 0.026 * S,
        caddyW: 0.032 * S,
        caddyH: 0.24 * S,
        caddyD: 0.28 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCanvasTrim = makeMat('mat_chair_canvas_trim', 'cloth_accent', {
        color: pal.canvasLight, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_chair_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.42, metalness: 0.04
    });
    const matMug = makeMat('mat_studio_mug', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const drawDirectorBanner = (ctx2d, w, h, textColor, stripeColor) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = textColor;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 18, w - 32, h - 36);
        ctx2d.strokeStyle = stripeColor;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 28, w - 52, h - 56);
        ctx2d.fillStyle = textColor;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DIRECTOR', w * 0.5, h * 0.52, w - 84);
    };

    const matBannerDecal = makeCanvasDecal('mat_director_banner_decal', (ctx2d, w, h) => {
        drawDirectorBanner(ctx2d, w, h, pal.lettering, pal.accent);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.01 });

    const matClapperDecal = makeCanvasDecal('mat_clapper_slate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        for (let i = 0; i < 6; i += 1) {
            ctx2d.beginPath();
            const x0 = 14 + i * 42;
            ctx2d.moveTo(x0, 14);
            ctx2d.lineTo(x0 + 22, 14);
            ctx2d.lineTo(x0 + 8, 54);
            ctx2d.lineTo(x0 - 14, 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillRect(14, 56, w - 28, 4);
        ctx2d.fillRect(14, 128, w - 28, 3);
        ctx2d.fillRect(w * 0.5, 60, 3, 68);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SCENE 01', w * 0.27, 94, w * 0.42);
        ctx2d.fillText('TAKE 04', w * 0.73, 94, w * 0.42);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('STUDIO A', w * 0.5, 178, w - 44);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hollywood_noir;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_canvas_trim) matByName.mat_chair_canvas_trim.color.set(p.canvasLight);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(p.accent);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    const boltGeo = makeLatheProfile([
        [0, -0.028 * S], [0.014 * S, -0.028 * S], [0.015 * S, -0.020 * S],
        [0.010 * S, -0.018 * S], [0.010 * S, 0.018 * S],
        [0.015 * S, 0.020 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const footGeo = makeRoundedBox(0.042 * S, L.footH, 0.042 * S, 0.008 * S, 2, 2.4);
    const rLeg = L.legThick * 0.52;

    for (const [zTag, zBase] of [['front', L.frontZ], ['rear', L.rearZ]]) {
        const zA = zBase + L.legZSep;
        const zB = zBase - L.legZSep;
        markNamedPart(makeStrutBetween(
            `scissor_leg_${zTag}_a`,
            [L.legFootX, L.footH * 0.5, zA],
            [-L.frameHalfW, L.seatH - 0.016 * S, zA],
            rLeg, matWood, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
        ));
        markNamedPart(makeStrutBetween(
            `scissor_leg_${zTag}_b`,
            [-L.legFootX, L.footH * 0.5, zB],
            [L.frameHalfW, L.seatH - 0.016 * S, zB],
            rLeg, matWood, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
        ));
        const footL = makeMesh(`rubber_foot_${zTag}_l`, footGeo, matRubber);
        footL.position.set(L.legFootX, L.footH * 0.5, zA);
        const footR = makeMesh(`rubber_foot_${zTag}_r`, footGeo, matRubber);
        footR.position.set(-L.legFootX, L.footH * 0.5, zB);
        const bolt = markNamedPart(makeMesh(`scissor_pivot_bolt_${zTag}`, boltGeo, matHardware));
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(0, L.crossY, zBase);
        animGroup.add(footL, footR, bolt);
    }
    boltGeo.dispose();
    footGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.006 * S, 1, 2.5));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.010 * S],
        [0.014 * S, 0.024 * S], [0.006 * S, 0.032 * S], [0, 0.034 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * L.frameHalfW;
        const lowX = sgn * (L.legFootX - 0.035 * S);

        makeStrutBetween(
            `lower_stretcher_${tag}`,
            [lowX, 0.105 * S, L.rearZ],
            [lowX, 0.105 * S, L.frontZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );

        const seatRail = markNamedPart(makeMesh(
            `seat_side_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.seatD + 0.02 * S, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        seatRail.position.set(railX, L.seatH - L.railH * 0.5, 0);
        animGroup.add(seatRail);

        for (const [zTag, zPos] of [['f', L.frontZ], ['b', L.rearZ]]) {
            const brk = makeMesh(`rail_bracket_${tag}_${zTag}`, bracketGeo, matHardware);
            brk.position.set(railX, L.seatH - L.railH * 0.55, zPos);
            animGroup.add(brk);
        }

        const frontPostH = L.armH - L.seatH + 0.03 * S;
        const frontPost = markNamedPart(makeMesh(
            `arm_post_front_${tag}`,
            makeRoundedBox(L.postW, frontPostH, L.postW, 0.008 * S, 2, L.smooth),
            matWood
        ));
        frontPost.position.set(railX, L.seatH - 0.015 * S + frontPostH * 0.5, L.frontZ);

        const rearPostH = L.backTopH - L.seatH + 0.03 * S;
        const rearPost = markNamedPart(makeMesh(
            `backrest_post_${tag}`,
            makeRoundedBox(L.postW, rearPostH, L.postW, 0.008 * S, 2, L.smooth),
            matWood
        ));
        rearPost.position.set(railX, L.seatH - 0.015 * S + rearPostH * 0.5, L.rearZ);

        const finial = makeMesh(`backrest_finial_${tag}`, finialGeo, matHardware);
        finial.position.set(railX, L.backTopH + 0.010 * S, L.rearZ);

        const armLen = L.seatD + 0.075 * S;
        const armrest = markNamedPart(makeMesh(
            `armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, armLen, 0.010 * S, 2, 2.25)),
            matWood
        ));
        armrest.position.set(railX, L.armH + L.armThick * 0.35, 0.018 * S);

        animGroup.add(frontPost, rearPost, finial, armrest);
    }
    bracketGeo.dispose();
    finialGeo.dispose();

    const seatCanvasGeo = makeCurvedPatch(L.seatW - 0.028 * S, L.seatD - 0.036 * S, 0.014 * S, 0.022 * S, 0.004 * S, { segX: 10, segY: 8 });
    const seatCanvas = markNamedPart(makeMesh('canvas_seat_sling', seatCanvasGeo, matCanvas));
    seatCanvas.rotation.x = Math.PI * 0.5;
    seatCanvas.position.set(0, L.seatH + 0.003 * S, 0);
    animGroup.add(seatCanvas);

    const seatHemGeo = makeRoundedBox(0.022 * S, 0.020 * S, L.seatD - 0.032 * S, 0.007 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const hem = makeMesh(`canvas_seat_hem_${sgn > 0 ? 'l' : 'r'}`, seatHemGeo, matCanvasTrim);
        hem.position.set(sgn * (L.frameHalfW - 0.010 * S), L.seatH + 0.004 * S, 0);
        animGroup.add(hem);
    }
    seatHemGeo.dispose();

    const backY = L.backTopH - L.backH * 0.5 - 0.030 * S;
    const backCanvasGeo = makeCurvedPatch(L.seatW - 0.020 * S, L.backH, 0.016 * S, 0.018 * S, 0.004 * S, { segX: 12, segY: 6 });
    const backCanvas = markNamedPart(makeMesh('canvas_backrest_banner', backCanvasGeo, matCanvas));
    backCanvas.position.set(0, backY, L.rearZ);
    animGroup.add(backCanvas);

    const backSleeveGeo = makeRoundedBox(0.044 * S, L.backH + 0.008 * S, 0.044 * S, 0.010 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const sleeve = makeMesh(`canvas_backrest_sleeve_${sgn > 0 ? 'l' : 'r'}`, backSleeveGeo, matCanvasTrim);
        sleeve.position.set(sgn * L.frameHalfW, backY, L.rearZ);
        animGroup.add(sleeve);
    }
    backSleeveGeo.dispose();

    mountSurfaceDecal('decal_director_back', backCanvas, matBannerDecal, [(L.seatW - 0.08 * S), L.backH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_director_front', backCanvas, matBannerDecal, [(L.seatW - 0.08 * S), L.backH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot', animGroup,
        [0, L.seatH - 0.056 * S, L.rearZ + 0.04 * S],
        { role: 'frame_lock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 0] }, defaultOpenRatio: openAmount }
    ));
    const leverAngle = -(1 - openAmount) * (32 * Math.PI / 180);
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAngle, 0, 0] });
    const lockBarLen = L.seatD * 0.62;
    const lockBar = makeMesh('frame_lock_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, lockBarLen, 0.004 * S, 1, 2.5)), matHardware);
    lockBar.position.set(0, 0, lockBarLen * 0.5);
    const lockKnob = makeMesh('frame_lock_knob', makeRoundedBox(0.048 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.3), matAccent);
    lockKnob.position.set(0, -0.004 * S, lockBarLen);
    leverOff.add(lockBar, lockKnob);

    const trayHingeX = -(L.frameHalfW + L.armW * 0.5 + 0.008 * S);
    const trayHingeY = L.armH - 0.012 * S;
    const sideLeafPivot = markNamedPart(mountPivotAtLocal(
        'side_leaf_pivot', animGroup,
        [trayHingeX, trayHingeY, 0.015 * S],
        { role: 'fold_side_tray', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 88] }, defaultOpenRatio: openAmount }
    ));
    const trayFoldRad = (1 - openAmount) * (86 * Math.PI / 180);
    const sideLeafOff = makeOffsetGroup(sideLeafPivot, 'side_leaf_offset', { rot: [0, 0, trayFoldRad] });

    const trayCenterX = -(L.trayW * 0.5 + 0.008 * S);
    const trayMesh = markNamedPart(makeMesh(
        'side_tray_table',
        makeRecessedPanel(L.trayW, L.trayThick, L.trayD, 0.016 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    trayMesh.position.set(trayCenterX, 0, 0);
    sideLeafOff.add(trayMesh);

    const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.028 * S, 0.002 * S, 1, 2.5));
    for (const [hTag, hz] of [['f', L.trayD * 0.30], ['b', -L.trayD * 0.30]]) {
        const strap = makeMesh(`tray_strap_hinge_${hTag}`, strapHingeGeo, matHardware);
        strap.position.set(-0.008 * S, L.trayThick * 0.5 + 0.002 * S, hz);
        sideLeafOff.add(strap);
    }
    strapHingeGeo.dispose();

    const rCupOuter = 0.046 * S;
    const rCupInner = 0.038 * S;
    const cupRingGeo = makeLatheProfile([
        [rCupInner, 0], [rCupOuter, 0], [rCupOuter, 0.014 * S],
        [rCupInner, 0.014 * S], [rCupInner, 0]
    ], 16);
    const cupRing = markNamedPart(makeMesh('side_tray_cup_ring', cupRingGeo, matHardware));
    cupRing.position.set(trayCenterX, L.trayThick * 0.5 - 0.004 * S, L.trayD * 0.24);
    sideLeafOff.add(cupRing);
    cupRingGeo.dispose();

    if (hasMug) {
        const mugGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.033 * S, 0.012 * S],
            [0.034 * S, 0.088 * S], [0.030 * S, 0.090 * S],
            [0.028 * S, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const mugMesh = markNamedPart(makeMesh('studio_coffee_mug', mugGeo, matMug));
        mugMesh.position.set(trayCenterX, L.trayThick * 0.5 - 0.002 * S, L.trayD * 0.24);
        const mugHandleGeo = makeTaperedTube([
            [-0.030 * S, 0.070 * S, 0],
            [-0.052 * S, 0.064 * S, 0],
            [-0.052 * S, 0.028 * S, 0],
            [-0.030 * S, 0.024 * S, 0]
        ], 0.006 * S, 10, 8);
        const mugHandle = makeMesh('studio_coffee_mug_handle', mugHandleGeo, matAccent);
        mugHandle.position.copy(mugMesh.position);
        sideLeafOff.add(mugMesh, mugHandle);
        mugGeo.dispose();
    }

    if (hasCaddy) {
        const caddyX = L.frameHalfW + L.armW * 0.5 + 0.012 * S;
        const caddyTopY = L.armH - 0.01 * S;
        const caddyY = caddyTopY - L.caddyH * 0.5;
        const caddyStrapGeo = makeRoundedBox(L.armW + 0.022 * S, 0.012 * S, L.caddyD * 0.82, 0.004 * S, 1, 2.3);
        const caddyStrap = makeMesh('caddy_arm_drape', caddyStrapGeo, matCanvasTrim);
        caddyStrap.position.set(L.frameHalfW + 0.004 * S, L.armH + L.armThick * 0.85, 0.01 * S);

        const caddyPocket = markNamedPart(makeMesh(
            'side_canvas_caddy',
            makeRecessedPanel(L.caddyW + 0.018 * S, L.caddyH, L.caddyD, 0.010 * S, L.caddyH * 0.72, 0.005 * S, { upAxis: '+y' }),
            matCanvas
        ));
        caddyPocket.position.set(caddyX, caddyY, 0.01 * S);

        const caddyBand = makeMesh('caddy_accent_band', makeRoundedBox(0.008 * S, 0.028 * S, L.caddyD - 0.016 * S, 0.003 * S, 1, 2.4), matAccent);
        caddyBand.position.set(caddyX + L.caddyW * 0.5 + 0.008 * S, caddyY + 0.03 * S, 0.01 * S);

        const snapGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
        for (const [sTag, sz] of [['f', 0.075 * S], ['b', -0.055 * S]]) {
            const snap = makeMesh(`caddy_snap_${sTag}`, snapGeo, matHardware);
            snap.rotation.z = Math.PI * 0.5;
            snap.position.set(caddyX + L.caddyW * 0.5 + 0.012 * S, caddyY + 0.03 * S, sz);
            animGroup.add(snap);
        }
        snapGeo.dispose();

        const clapperSlate = markNamedPart(makeMesh(
            'caddy_mini_clapperboard',
            makeRoundedBox(0.012 * S, 0.145 * S, 0.165 * S, 0.003 * S, 1, 2.5),
            matRubber
        ));
        clapperSlate.position.set(caddyX + 0.002 * S, caddyTopY - 0.015 * S, 0.01 * S);
        clapperSlate.rotation.set(0.06, 0, -0.05);
        animGroup.add(caddyStrap, caddyPocket, caddyBand, clapperSlate);

        mountSurfaceDecal('decal_clapper_slate', clapperSlate, matClapperDecal, [0.145 * S, 0.125 * S], {
            face: '+x', surfaceOffset: 0.0035, parent: clapperSlate
        });
    }

    if (hasLamp) {
        const lampX = L.frameHalfW;
        const lampY = L.backTopH - 0.055 * S;
        const lampZ = L.rearZ;
        const clampBox = markNamedPart(makeMesh(
            'script_lamp_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.052 * S, 0.008 * S, 2, 2.4)),
            matHardware
        ));
        clampBox.position.set(lampX, lampY, lampZ);

        const neckPts = [
            [lampX + 0.016 * S, lampY + 0.016 * S, lampZ],
            [lampX + 0.045 * S, lampY + 0.125 * S, lampZ + 0.025 * S],
            [lampX + 0.012 * S, lampY + 0.175 * S, lampZ + 0.125 * S],
            [lampX - 0.045 * S, lampY + 0.145 * S, lampZ + 0.185 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.009 * S, 0.007 * S, 0.007 * S, 0.008 * S], 14, 8);
        const neckMesh = markNamedPart(makeMesh('script_lamp_gooseneck', neckGeo, matHardware));

        const hoodGeo = makeLatheProfile([
            [0, 0.068 * S], [0.024 * S, 0.066 * S], [0.046 * S, 0.004 * S],
            [0.042 * S, 0], [0.038 * S, 0.004 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const hoodMesh = markNamedPart(makeMesh('script_lamp_hood', hoodGeo, matRubber));
        hoodMesh.position.set(lampX - 0.052 * S, lampY + 0.115 * S, lampZ + 0.205 * S);
        hoodMesh.rotation.set(0.45, -0.35, 0.28);

        const bulbMesh = makeMesh('script_lamp_bulb', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        bulbMesh.position.set(lampX - 0.058 * S, lampY + 0.122 * S, lampZ + 0.215 * S);

        animGroup.add(clampBox, neckMesh, hoodMesh, bulbMesh);
        hoodGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatH + 0.010 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('cup_slot', sideLeafOff, [trayCenterX, L.trayThick * 0.5, L.trayD * 0.24], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', sideLeafOff, [trayCenterX, L.trayThick * 0.5, -L.trayD * 0.14], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(sideLeafOff, { name: 'col_chair_side_tray', type: 'box', parentNode: sideLeafOff, layer: 'prop' });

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
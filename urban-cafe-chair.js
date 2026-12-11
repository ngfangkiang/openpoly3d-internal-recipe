// Asset: urban_cafe_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Sculpted urban bistro cafe chair with bentwood seat, curved backrest, brass ferrules, and optional cushion/armrests.

export const meta = {
    id: 'urban_cafe_chair',
    name: 'Urban Cafe Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'cafe_furniture', 'indoor_outdoor_bistro'],
    sceneTags: ['chair', 'cafe', 'bistro', 'urban', 'furniture', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_brass', options: ['espresso_brass', 'sage_bistro', 'terracotta_loft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Espresso Brass Bistro', values: { colorway: 'espresso_brass', accentColor: '', seatWidth: 0.46, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Side Chair', values: { colorway: 'sage_bistro', accentColor: '', seatWidth: 0.40, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Loft Lounge Armchair', values: { colorway: 'terracotta_loft', accentColor: '', seatWidth: 0.54, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Patio Glow', values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', seatWidth: 0.48, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Sage Cafe', values: { colorway: 'sage_bistro', accentColor: '#00E5FF', seatWidth: 0.44, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_cafe_table', 'espresso_bar_counter', 'cafe_menu_chalkboard', 'patio_string_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_brass', 'sage_bistro', 'terracotta_loft'], 'espresso_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_brass: { wood: '#7B4B2A', frame: '#2B3038', cushion: '#5A3A22', brass: '#D4A24C', rubber: '#22252A', glow: '#FF9E2C' },
        sage_bistro: { wood: '#C89E6B', frame: '#3C5949', cushion: '#E8DFCF', brass: '#D6AE5E', rubber: '#262A2C', glow: '#FFF0A8' },
        terracotta_loft: { wood: '#9C6B3F', frame: '#3A3E46', cushion: '#B9523B', brass: '#CFA04E', rubber: '#23252A', glow: '#FF8A4C' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.45 * S;
    const seatH = 0.45 * S;
    const seatThick = 0.036 * S;
    const cushionH = 0.044 * S;
    const seatTopY = seatH + (hasCushion ? cushionH * 0.84 : 0);
    const backH = 0.22 * S;
    const backCenterY = seatH + 0.30 * S;
    const backZ = -seatD * 0.48 - 0.038 * S;

    const L = strictLayout({
        S,
        seatW,
        seatD,
        seatH,
        seatThick,
        cushionH,
        seatTopY,
        apronH: 0.042 * S,
        apronY: seatH - seatThick - 0.014 * S,
        legTopX: seatW * 0.41,
        legTopZf: seatD * 0.39,
        legTopZb: -seatD * 0.39,
        legBotX: seatW * 0.47,
        legBotZf: seatD * 0.46,
        legBotZb: -seatD * 0.47,
        stretcherY: 0.16 * S,
        backW: seatW * 0.94,
        backH,
        backThick: 0.024 * S,
        backCenterY,
        backZ,
        backPostX: seatW * 0.38,
        armY: seatH + 0.21 * S,
        rLegTop: 0.017 * S,
        rLegBot: 0.012 * S,
        rTube: 0.013 * S,
        rArmTube: 0.011 * S,
        rStretcher: 0.0095 * S,
        rBadge: 0.042 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cafe_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_cafe_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'leather', normalScale: 0.45
    });
    const matRubber = makeMat('mat_cafe_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.35
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_cafe_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2118';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE', cx, cy - h * 0.14, w * 0.64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `800 ${Math.round(w * 0.26)}px sans-serif`;
        ctx.fillText('04', cx, cy + h * 0.13, w * 0.60);
    }, { size: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_frame) matByName.mat_cafe_frame.color.set(p.frame);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_cushion) matByName.mat_cafe_cushion.color.set(p.cushion);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_glow, g, 0.18);
            setNightEmissive(matByName.mat_cafe_glow, g, 1.45);
        }
    });

    // Primary: Contoured bentwood seat pan
    const seatPan = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, { segments: 3, smoothness: L.smoothness })),
        matWood
    ));
    seatPan.position.set(0, L.seatH - L.seatThick * 0.5, 0);
    animGroup.add(seatPan);

    // Secondary: Continuous under-seat steel apron rails
    const apronFront = makeMesh('chair_apron_front', makeRoundedBox(L.legTopX * 2 + 0.02 * S, L.apronH, 0.024 * S, 0.006 * S, 2, 2.5), matFrame);
    apronFront.position.set(0, L.apronY, L.legTopZf);
    const apronBack = makeMesh('chair_apron_back', makeRoundedBox(L.legTopX * 2 + 0.02 * S, L.apronH, 0.024 * S, 0.006 * S, 2, 2.5), matFrame);
    apronBack.position.set(0, L.apronY, L.legTopZb);
    animGroup.add(apronFront, apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronSide = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.024 * S, L.apronH, L.legTopZf - L.legTopZb - 0.012 * S, 0.006 * S, 2, 2.5), matFrame);
        apronSide.position.set(sgn * L.legTopX, L.apronY, 0);
        animGroup.add(apronSide);
    }

    // Primary: 4 splayed tapered legs with brass ferrules, rubber floor glides, and corner gussets
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.18, 0],
        [L.rLegBot * 1.24, 0.014 * S],
        [L.rLegBot * 1.05, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
        [0, 0.014 * S],
        [L.rLegBot * 1.16, 0.014 * S],
        [L.rLegBot * 1.32, 0.068 * S],
        [0, 0.068 * S]
    ], lodSeg(12, 8));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    const legConfigs = [
        { tag: 'l_f', sx: 1, sz: 1, topX: L.legTopX, topZ: L.legTopZf, botX: L.legBotX, botZ: L.legBotZf },
        { tag: 'r_f', sx: -1, sz: 1, topX: -L.legTopX, topZ: L.legTopZf, botX: -L.legBotX, botZ: L.legBotZf },
        { tag: 'l_b', sx: 1, sz: -1, topX: L.legTopX, topZ: L.legTopZb, botX: L.legBotX, botZ: L.legBotZb },
        { tag: 'r_b', sx: -1, sz: -1, topX: -L.legTopX, topZ: L.legTopZb, botX: -L.legBotX, botZ: L.legBotZb }
    ];

    const legMidPts = {};
    for (const cfg of legConfigs) {
        const legMesh = markNamedPart(makeStrutBetween(
            `chair_leg_${cfg.tag}`,
            [cfg.botX, 0.018 * S, cfg.botZ],
            [cfg.topX, L.seatH - L.seatThick * 0.45, cfg.topZ],
            [L.rLegBot, L.rLegTop],
            matWood,
            { embedA: 0.006 * S, embedB: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
        ));
        void legMesh;

        const glide = makeMesh(`chair_glide_${cfg.tag}`, glideGeo, matRubber);
        glide.position.set(cfg.botX, 0, cfg.botZ);
        const ferrule = makeMesh(`chair_ferrule_${cfg.tag}`, ferruleGeo, matBrass);
        ferrule.position.set(cfg.botX, 0, cfg.botZ);
        animGroup.add(glide, ferrule);

        const gusset = makeMesh(`chair_gusset_${cfg.tag}`, makeRoundedBox(0.044 * S, 0.046 * S, 0.044 * S, 0.008 * S, 1, 2.5), matFrame);
        gusset.position.set(cfg.topX - cfg.sx * 0.012 * S, L.apronY - 0.004 * S, cfg.topZ - cfg.sz * 0.012 * S);
        const rivet = makeMesh(`chair_rivet_${cfg.tag}`, rivetGeo, matBrass);
        rivet.position.set(cfg.topX + cfg.sx * 0.010 * S, L.apronY, cfg.topZ + cfg.sz * 0.008 * S);
        animGroup.add(gusset, rivet);

        const tMid = L.stretcherY / (L.seatH - L.seatThick * 0.5);
        legMidPts[cfg.tag] = [
            cfg.botX + (cfg.topX - cfg.botX) * tMid,
            L.stretcherY,
            cfg.botZ + (cfg.topZ - cfg.botZ) * tMid
        ];
    }
    glideGeo.dispose();
    ferruleGeo.dispose();

    // Secondary: Side stretchers, cross-brace & bentwood footrest ring
    makeStrutBetween('chair_stretcher_l', legMidPts.l_f, legMidPts.l_b, L.rStretcher, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('chair_stretcher_r', legMidPts.r_f, legMidPts.r_b, L.rStretcher, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(
        'chair_stretcher_center',
        [legMidPts.l_f[0], L.stretcherY, 0],
        [legMidPts.r_f[0], L.stretcherY, 0],
        L.rStretcher * 0.95,
        matFrame,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const hoopPts = [];
    const hoopSegs = 20;
    const hoopRx = L.legTopX * 0.86;
    const hoopRz = L.legTopZf * 0.84;
    for (let i = 0; i < hoopSegs; i++) {
        const ang = (i / hoopSegs) * Math.PI * 2;
        hoopPts.push([Math.cos(ang) * hoopRx, L.stretcherY + 0.014 * S, Math.sin(ang) * hoopRz]);
    }
    const footHoop = markNamedPart(makeMesh(
        'chair_footrest_hoop',
        makeTaperedTube(hoopPts, L.rStretcher * 0.92, { closed: true, tubularSeg: lodSeg(24, 16), radialSeg: 8 }),
        matWood
    ));
    animGroup.add(footHoop);

    // Primary: Sweeping tubular rear uprights & curved ergonomic bentwood backrest
    const postTopY = L.backCenterY + L.backH * 0.34;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.backPostX;
        const uprightPts = [
            [sgn * L.legTopX, L.apronY - 0.010 * S, L.legTopZb],
            [px, L.seatH + 0.03 * S, L.legTopZb - 0.012 * S],
            [px, L.seatH + 0.16 * S, L.backZ + 0.008 * S],
            [px * 0.97, L.backCenterY, L.backZ - 0.008 * S],
            [px * 0.94, postTopY, L.backZ - 0.016 * S]
        ];
        const upright = markNamedPart(makeMesh(
            `chair_back_upright_${tag}`,
            makeTaperedTube(uprightPts, [L.rTube * 1.12, L.rTube, L.rTube * 0.96, L.rTube * 0.92, L.rTube * 0.82], { tubularSeg: lodSeg(16, 10), radialSeg: 8 }),
            matFrame
        ));
        animGroup.add(upright);

        const cap = makeMesh(`chair_upright_cap_${tag}`, rivetGeo, matBrass);
        cap.scale.set(1.5, 1.5, 1.5);
        cap.position.set(px * 0.94, postTopY, L.backZ - 0.016 * S);
        animGroup.add(cap);
    }

    const backrest = markNamedPart(makeMesh(
        'chair_backrest_panel',
        bakeConvexEdgeHighlight(makeCurvedPatch(L.backW, L.backH, L.backThick, 1.25, 0.16, { segX: lodSeg(14, 10), segY: 6, oval: 0.22 })),
        matWood
    ));
    backrest.position.set(0, L.backCenterY, L.backZ + 0.016 * S);
    backrest.rotation.x = -0.10;
    animGroup.add(backrest);

    // Back 3/4 Polish: Rear X-brace struts, cast brass cafe medallion + 256px decal, night halo & asymmetric bag hook
    makeStrutBetween(
        'chair_back_brace_a',
        [L.backPostX, L.seatH + 0.04 * S, L.legTopZb - 0.014 * S],
        [-L.backPostX * 0.96, L.backCenterY - 0.02 * S, L.backZ - 0.010 * S],
        0.0075 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'chair_back_brace_b',
        [-L.backPostX, L.seatH + 0.04 * S, L.legTopZb - 0.014 * S],
        [L.backPostX * 0.96, L.backCenterY - 0.02 * S, L.backZ - 0.010 * S],
        0.0075 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const badgeGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rBadge * 1.08, -0.006 * S],
        [L.rBadge * 1.02, 0.008 * S],
        [0, 0.008 * S]
    ], lodSeg(16, 12));
    const backBadge = markNamedPart(makeMesh('chair_rear_medallion', badgeGeo, matBrass));
    backBadge.rotation.x = -Math.PI * 0.5 - 0.10;
    backBadge.position.set(0, L.backCenterY, L.backZ - 0.004 * S);
    animGroup.add(backBadge);
    badgeGeo.dispose();

    mountSurfaceDecal('chair_rear_badge_decal', backBadge, matBadgeDecal, [L.rBadge * 1.76, L.rBadge * 1.76], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const glowRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * L.rBadge * 1.12, L.backCenterY + Math.sin(a) * L.rBadge * 1.12, L.backZ - 0.006 * S]);
    }
    const nightHalo = makeMesh(
        'chair_rear_glow_ring',
        makeTaperedTube(glowRingPts, 0.0038 * S, { closed: true, tubularSeg: 16, radialSeg: 6 }),
        matGlow,
        false
    );
    animGroup.add(nightHalo);

    const hookPts = [
        [L.backPostX * 0.86, L.seatH + 0.08 * S, L.legTopZb - 0.010 * S],
        [L.backPostX * 0.86, L.seatH + 0.065 * S, L.legTopZb - 0.044 * S],
        [L.backPostX * 0.86, L.seatH + 0.095 * S, L.legTopZb - 0.052 * S]
    ];
    const bagHook = markNamedPart(makeMesh(
        'chair_rear_bag_hook',
        makeTaperedTube(hookPts, [0.0065 * S, 0.0058 * S, 0.0048 * S], { tubularSeg: 10, radialSeg: 6 }),
        matBrass
    ));
    animGroup.add(bagHook);

    // Optional Structure 1: Plump leather seat cushion with perimeter welt piping and tufted buttons
    if (hasCushion) {
        const cushW = L.seatW * 0.88;
        const cushD = L.seatD * 0.85;
        const cushY = L.seatH + L.cushionH * 0.42;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.020 * S, { segments: 3, smoothness: 2.20 }),
            matCushion
        ));
        cushion.position.set(0, cushY, 0.008 * S);
        animGroup.add(cushion);

        const weltPts = [
            [-cushW * 0.46, cushY + L.cushionH * 0.16, -cushD * 0.44 + 0.008 * S],
            [cushW * 0.46, cushY + L.cushionH * 0.16, -cushD * 0.44 + 0.008 * S],
            [cushW * 0.46, cushY + L.cushionH * 0.16, cushD * 0.44 + 0.008 * S],
            [-cushW * 0.46, cushY + L.cushionH * 0.16, cushD * 0.44 + 0.008 * S]
        ];
        const welt = makeMesh(
            'chair_cushion_welt',
            makeTaperedTube(weltPts, 0.0055 * S, { closed: true, tubularSeg: 20, radialSeg: 6 }),
            matWood
        );
        animGroup.add(welt);

        for (const sgn of [-1, 1]) {
            const btn = makeMesh(`chair_cushion_button_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            btn.scale.set(1.4, 0.65, 1.4);
            btn.position.set(sgn * cushW * 0.22, cushY + L.cushionH * 0.47, 0.008 * S);
            animGroup.add(btn);
        }
    }

    // Optional Structure 2: Sweeping bent-steel armrests with warm wooden arm pads
    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.seatW * 0.5 + 0.016 * S);
            const armPts = [
                [sgn * L.backPostX, L.armY + 0.01 * S, L.backZ + 0.005 * S],
                [armX, L.armY + 0.01 * S, -L.seatD * 0.26],
                [armX, L.armY, L.seatD * 0.26],
                [armX, L.armY - 0.055 * S, L.seatD * 0.36],
                [sgn * L.legTopX, L.apronY + 0.006 * S, L.legTopZf * 0.88]
            ];
            const armTube = markNamedPart(makeMesh(
                `chair_armrest_tube_${tag}`,
                makeTaperedTube(armPts, L.rArmTube, { tubularSeg: lodSeg(18, 12), radialSeg: 8 }),
                matFrame
            ));
            const armPad = markNamedPart(makeMesh(
                `chair_armrest_pad_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, L.seatD * 0.56, 0.008 * S, 2, 2.35)),
                matWood
            ));
            armPad.position.set(armX, L.armY + 0.014 * S, 0.01 * S);

            const armCollar = makeMesh(`chair_armrest_collar_${tag}`, rivetGeo, matBrass);
            armCollar.scale.set(2.0, 1.8, 2.0);
            armCollar.position.set(sgn * L.legTopX, L.apronY + 0.008 * S, L.legTopZf * 0.88);
            animGroup.add(armTube, armPad, armCollar);
        }
    }
    rivetGeo.dispose();

    // Sockets & L-shaped physics colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.01 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });

    addCollider({
        name: 'col_chair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.seatW * 0.52 + (hasArmrests ? 0.03 * S : 0), L.seatTopY * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backCenterY, L.backZ],
        halfExtents: [L.backW * 0.52, L.backH * 0.65, 0.045 * S],
        layer: 'prop'
    });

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
// Asset: cafe_bistro_chair | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cafe_bistro_chair',
    name: 'Parisian Cafe Bistro Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'cafe_furniture', 'surface_placement'],
    sceneTags: ['chair', 'bistro', 'cafe', 'furniture', 'interior', 'wood', 'rattan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_walnut', options: ['parisian_walnut', 'ivory_rattan', 'emerald_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestStyle: { type: 'select', group: 'structure', default: 'bentwood_hoop', options: ['bentwood_hoop', 'x_crossback', 'slatted_fan'] },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: true },
        backHeight: { type: 'number', group: 'proportion', default: 0.86, min: 0.78, max: 0.94, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Walnut Hoop', values: { colorway: 'parisian_walnut', accentColor: '', backrestStyle: 'bentwood_hoop', hasSeatCushion: true, backHeight: 0.86, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ivory Crossback', values: { colorway: 'ivory_rattan', accentColor: '', backrestStyle: 'x_crossback', hasSeatCushion: false, backHeight: 0.78, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Fanback', values: { colorway: 'emerald_bistro', accentColor: '', backrestStyle: 'slatted_fan', hasSeatCushion: true, backHeight: 0.94, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bistro Terrace', values: { colorway: 'parisian_walnut', accentColor: '#FF9E2C', backrestStyle: 'x_crossback', hasSeatCushion: true, backHeight: 0.86, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Bare Cane Hoop', values: { colorway: 'emerald_bistro', accentColor: '#FFD166', backrestStyle: 'bentwood_hoop', hasSeatCushion: false, backHeight: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['parisian_bistro_table', 'cafe_espresso_bar', 'vintage_cafe_menu_board', 'potted_olive_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_walnut', 'ivory_rattan', 'emerald_bistro'], 'parisian_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestStyle = pick(options.backrestStyle, ['bentwood_hoop', 'x_crossback', 'slatted_fan'], 'bentwood_hoop');
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : true;
    const backHeight = clamp(options.backHeight, 0.78, 0.94, 0.86);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestStyle, hasSeatCushion, backHeight, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_walnut: { wood: '#7A4B2A', cane: '#D7B57E', cushion: '#B63E4A', piping: '#F4E6CE', brass: '#D4A24C', rubber: '#2F343C', glow: '#FF9E2C' },
        ivory_rattan: { wood: '#EFE4D2', cane: '#CFA76E', cushion: '#3B6E5C', piping: '#FFF6E5', brass: '#CFA052', rubber: '#464C56', glow: '#FFD166' },
        emerald_bistro: { wood: '#265645', cane: '#D9BA82', cushion: '#E9DCC3', piping: '#C93B4B', brass: '#DFB057', rubber: '#282D34', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatY: 0.45 * S,
        backH: backHeight * S,
        rSeat: 0.222 * S,
        seatThick: 0.036 * S,
        rLegBase: 0.015 * S,
        rLegTop: 0.019 * S,
        rRail: 0.0135 * S,
        stretcherY: 0.165 * S,
        frontTopX: 0.158 * S,
        frontTopZ: 0.148 * S,
        frontBotX: 0.198 * S,
        frontBotZ: 0.190 * S,
        rearTopX: 0.162 * S,
        rearTopZ: -0.165 * S,
        rearBotX: 0.196 * S,
        rearBotZ: -0.214 * S,
        crestHalfW: 0.184 * S,
        crestZ: -0.224 * S,
        cushionThick: 0.044 * S,
        seatPointY: 0.45 * S + (hasSeatCushion ? 0.036 * S : 0.004 * S)
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_chair_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle' });
    const matCane = makeMat('mat_chair_cane', 'secondary_trim', { color: pal.cane, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matPiping = makeMat('mat_chair_piping', 'cloth_accent', { color: pal.piping, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bistro_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2819';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE70';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7E2AE';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO PARIS', w * 0.5, h * 0.44, w - 32);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#DFB057';
        ctx.fillText('NO. 14 · EST. 1894', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_cane) matByName.mat_chair_cane.color.set(p.cane);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_piping) matByName.mat_chair_piping.color.set(p.piping);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // Primary: Rounded Bentwood Seat Rim + Recessed Woven Cane Seat
    const rimGeo = makeLatheProfile([
        [0, 0],
        [L.rSeat - 0.022 * S, 0],
        [L.rSeat - 0.006 * S, 0.004 * S],
        [L.rSeat, 0.014 * S],
        [L.rSeat, L.seatThick - 0.010 * S],
        [L.rSeat - 0.008 * S, L.seatThick],
        [L.rSeat - 0.036 * S, L.seatThick],
        [L.rSeat - 0.044 * S, L.seatThick - 0.008 * S],
        [0, L.seatThick - 0.008 * S]
    ], 24, [1.0, 1.0, 1.03]);
    const seatRim = markNamedPart(makeMesh('bistro_seat_rim', bakeConvexEdgeHighlight(rimGeo, 0.14), matWood));
    seatRim.position.set(0, L.seatY - L.seatThick, 0);
    animGroup.add(seatRim);
    rimGeo.dispose();

    const caneGeo = makeLatheProfile([
        [0, 0],
        [L.rSeat - 0.038 * S, 0],
        [L.rSeat - 0.038 * S, 0.014 * S],
        [L.rSeat - 0.048 * S, 0.018 * S],
        [0, 0.020 * S]
    ], 20, [1.0, 1.0, 1.03]);
    const seatCane = markNamedPart(makeMesh('bistro_seat_cane', caneGeo, matCane));
    seatCane.position.set(0, L.seatY - 0.015 * S, 0);
    animGroup.add(seatCane);
    caneGeo.dispose();

    // Under-seat Bentwood Support Ring & Corner Gussets
    const underRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        underRingPts.push([Math.cos(a) * (L.rSeat - 0.052 * S), L.seatY - L.seatThick - 0.012 * S, Math.sin(a) * (L.rSeat - 0.048 * S)]);
    }
    const underRing = markNamedPart(makeMesh('bistro_under_apron_ring', makeTaperedTube(underRingPts, 0.013 * S, 28, 8, { closed: true }), matWood));
    animGroup.add(underRing);

    // 4 Legs: Front Splayed Bentwood Legs + Continuous Rear Bentwood Stiles
    const ferruleGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rLegBase * 1.12, 0.006 * S],
        [L.rLegBase * 1.16, 0.052 * S],
        [L.rLegBase * 1.05, 0.058 * S],
        [0, 0.058 * S]
    ], 10);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase * 1.06, 0],
        [L.rLegBase * 1.08, 0.010 * S],
        [0, 0.010 * S]
    ], 10);
    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Front leg
        const fPts = [
            [sgn * L.frontBotX, 0.006 * S, L.frontBotZ],
            [sgn * (L.frontBotX * 0.55 + L.frontTopX * 0.45), L.stretcherY, L.frontBotZ * 0.55 + L.frontTopZ * 0.45],
            [sgn * L.frontTopX, L.seatY - 0.014 * S, L.frontTopZ]
        ];
        const frontLeg = markNamedPart(makeMesh(`bistro_leg_f_${tag}`, makeTaperedTube(fPts, [L.rLegBase, L.rLegBase * 1.15, L.rLegTop], 14, 10, { capEnds: true }), matWood));
        animGroup.add(frontLeg);

        const fFer = makeMesh(`bistro_ferrule_f_${tag}`, ferruleGeo, matBrass);
        fFer.position.set(sgn * L.frontBotX, 0, L.frontBotZ);
        const fGlide = makeMesh(`bistro_glide_f_${tag}`, glideGeo, matRubber);
        fGlide.position.set(sgn * L.frontBotX, 0, L.frontBotZ);
        animGroup.add(fFer, fGlide);

        // Front under-seat brass bracket gusset + bolt
        makeStrutBetween(
            `bistro_gusset_f_${tag}`,
            [sgn * (L.frontTopX * 0.98), L.seatY - 0.085 * S, L.frontTopZ * 0.98],
            [sgn * (L.frontTopX * 0.62), L.seatY - 0.020 * S, L.frontTopZ * 0.62],
            0.0085 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
        const fBolt = makeMesh(`bistro_bolt_f_${tag}`, boltGeo, matBrass);
        fBolt.position.set(sgn * L.frontTopX, L.seatY - 0.052 * S, L.frontTopZ + 0.012 * S);
        fBolt.rotation.x = Math.PI * 0.5;
        animGroup.add(fBolt);

        // Continuous Rear Leg -> Backrest Stile
        const midBackY = L.seatY + (L.backH - L.seatY) * 0.52;
        const rPts = [
            [sgn * L.rearBotX, 0.006 * S, L.rearBotZ],
            [sgn * (L.rearBotX * 0.58 + L.rearTopX * 0.42), L.stretcherY, L.rearBotZ * 0.58 + L.rearTopZ * 0.42],
            [sgn * L.rearTopX, L.seatY - 0.008 * S, L.rearTopZ],
            [sgn * (L.rearTopX * 0.45 + L.crestHalfW * 0.55), midBackY, L.rearTopZ * 0.35 + L.crestZ * 0.65],
            [sgn * L.crestHalfW, L.backH - 0.032 * S, L.crestZ]
        ];
        const rearStile = markNamedPart(makeMesh(`bistro_stile_b_${tag}`, makeTaperedTube(rPts, [L.rLegBase, L.rLegBase * 1.15, L.rLegTop, L.rRail * 1.15, L.rRail], 24, 10, { capEnds: true }), matWood));
        animGroup.add(rearStile);

        const rFer = makeMesh(`bistro_ferrule_b_${tag}`, ferruleGeo, matBrass);
        rFer.position.set(sgn * L.rearBotX, 0, L.rearBotZ);
        const rGlide = makeMesh(`bistro_glide_b_${tag}`, glideGeo, matRubber);
        rGlide.position.set(sgn * L.rearBotX, 0, L.rearBotZ);
        animGroup.add(rFer, rGlide);

        makeStrutBetween(
            `bistro_gusset_b_${tag}`,
            [sgn * (L.rearTopX * 0.98), L.seatY - 0.085 * S, L.rearTopZ * 0.98],
            [sgn * (L.rearTopX * 0.62), L.seatY - 0.020 * S, L.rearTopZ * 0.62],
            0.0085 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
        const rBolt = makeMesh(`bistro_bolt_b_${tag}`, boltGeo, matBrass);
        rBolt.position.set(sgn * L.rearTopX, L.seatY - 0.052 * S, L.rearTopZ - 0.012 * S);
        rBolt.rotation.x = Math.PI * 0.5;
        animGroup.add(rBolt);
    }

    // Continuous Bentwood Circular Stretcher Ring + 4 Brass Leg Clamps
    const rStretcherX = (L.frontBotX * 0.55 + L.frontTopX * 0.45) * 0.96;
    const rStretcherZ = (Math.abs(L.frontBotZ * 0.55 + L.frontTopZ * 0.45) + Math.abs(L.rearBotZ * 0.58 + L.rearTopZ * 0.42)) * 0.48;
    const stretcherPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        stretcherPts.push([Math.cos(a) * rStretcherX, L.stretcherY, Math.sin(a) * rStretcherZ - 0.008 * S]);
    }
    const stretcherRing = markNamedPart(makeMesh('bistro_stretcher_ring', makeTaperedTube(stretcherPts, 0.0115 * S, 32, 8, { closed: true }), matWood));
    animGroup.add(stretcherRing);

    const clampGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.026 * S, 10);
    const clampPositions = [
        ['f_l', L.frontBotX * 0.55 + L.frontTopX * 0.45, L.frontBotZ * 0.55 + L.frontTopZ * 0.45],
        ['f_r', -(L.frontBotX * 0.55 + L.frontTopX * 0.45), L.frontBotZ * 0.55 + L.frontTopZ * 0.45],
        ['b_l', L.rearBotX * 0.58 + L.rearTopX * 0.42, L.rearBotZ * 0.58 + L.rearTopZ * 0.42],
        ['b_r', -(L.rearBotX * 0.58 + L.rearTopX * 0.42), L.rearBotZ * 0.58 + L.rearTopZ * 0.42]
    ];
    for (const [cTag, cx, cz] of clampPositions) {
        const clampMesh = makeMesh(`bistro_stretcher_clamp_${cTag}`, clampGeo, matBrass);
        clampMesh.position.set(cx, L.stretcherY, cz);
        animGroup.add(clampMesh);
    }

    // Top Crest Arch / Rail + Style-Specific Backrest Structure
    const crestArchPts = [
        [-L.crestHalfW, L.backH - 0.036 * S, L.crestZ],
        [-L.crestHalfW * 0.62, L.backH - 0.004 * S, L.crestZ - 0.016 * S],
        [0, L.backH + 0.008 * S, L.crestZ - 0.022 * S],
        [L.crestHalfW * 0.62, L.backH - 0.004 * S, L.crestZ - 0.016 * S],
        [L.crestHalfW, L.backH - 0.036 * S, L.crestZ]
    ];
    const crestArch = markNamedPart(makeMesh('bistro_crest_arch', makeTaperedTube(crestArchPts, [L.rRail, L.rRail * 1.08, L.rRail * 1.15, L.rRail * 1.08, L.rRail], 22, 10, { capEnds: true }), matWood));
    animGroup.add(crestArch);

    const lumbarY = L.seatY + (L.backH - L.seatY) * 0.30;
    const lumbarZ = L.rearTopZ * 0.62 + L.crestZ * 0.38;
    const lumbarHalfW = L.rearTopX * 0.68 + L.crestHalfW * 0.32;
    const lumbarPts = [
        [-lumbarHalfW, lumbarY, lumbarZ],
        [-lumbarHalfW * 0.5, lumbarY - 0.004 * S, lumbarZ - 0.014 * S],
        [0, lumbarY - 0.006 * S, lumbarZ - 0.018 * S],
        [lumbarHalfW * 0.5, lumbarY - 0.004 * S, lumbarZ - 0.014 * S],
        [lumbarHalfW, lumbarY, lumbarZ]
    ];
    const lumbarRail = markNamedPart(makeMesh('bistro_lumbar_rail', makeTaperedTube(lumbarPts, 0.011 * S, 16, 8, { capEnds: true }), matWood));
    animGroup.add(lumbarRail);

    if (backrestStyle === 'bentwood_hoop') {
        const innerHoopPts = [
            [-0.105 * S, L.seatY - 0.010 * S, L.rearTopZ - 0.004 * S],
            [-0.122 * S, L.seatY + (L.backH - L.seatY) * 0.42, lumbarZ - 0.010 * S],
            [-0.088 * S, L.backH - 0.068 * S, L.crestZ - 0.014 * S],
            [0, L.backH - 0.044 * S, L.crestZ - 0.018 * S],
            [0.088 * S, L.backH - 0.068 * S, L.crestZ - 0.014 * S],
            [0.122 * S, L.seatY + (L.backH - L.seatY) * 0.42, lumbarZ - 0.010 * S],
            [0.105 * S, L.seatY - 0.010 * S, L.rearTopZ - 0.004 * S]
        ];
        const innerHoop = markNamedPart(makeMesh('bistro_inner_hoop', makeTaperedTube(innerHoopPts, 0.0115 * S, 28, 8, { capEnds: true }), matWood));
        const saddleClip = makeMesh('bistro_crest_saddle_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.036 * S, 0.008 * S, 2, smoothVal)), matBrass);
        saddleClip.position.set(0, L.backH - 0.018 * S, L.crestZ - 0.019 * S);
        animGroup.add(innerHoop, saddleClip);
    } else if (backrestStyle === 'x_crossback') {
        const xBotY = lumbarY + 0.002 * S;
        const xTopY = L.backH - 0.038 * S;
        const xMidY = (xBotY + xTopY) * 0.5;
        const xMidZ = (lumbarZ + L.crestZ) * 0.5 - 0.016 * S;
        const strutA = markNamedPart(makeMesh('bistro_cross_strut_a', makeTaperedTube([
            [-lumbarHalfW * 0.92, xBotY, lumbarZ - 0.004 * S],
            [0, xMidY, xMidZ + 0.007 * S],
            [L.crestHalfW * 0.90, xTopY, L.crestZ - 0.006 * S]
        ], 0.0105 * S, 16, 8, { capEnds: true }), matWood));
        const strutB = markNamedPart(makeMesh('bistro_cross_strut_b', makeTaperedTube([
            [lumbarHalfW * 0.92, xBotY, lumbarZ - 0.004 * S],
            [0, xMidY, xMidZ - 0.007 * S],
            [-L.crestHalfW * 0.90, xTopY, L.crestZ - 0.006 * S]
        ], 0.0105 * S, 16, 8, { capEnds: true }), matWood));
        const rosetteGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.024 * S]], 12);
        const rosetteFront = makeMesh('bistro_cross_rosette_f', rosetteGeo, matBrass);
        rosetteFront.rotation.x = Math.PI * 0.5;
        rosetteFront.position.set(0, xMidY, xMidZ + 0.004 * S);
        const rosetteBack = makeMesh('bistro_cross_rosette_b', rosetteGeo, matBrass);
        rosetteBack.rotation.x = -Math.PI * 0.5;
        rosetteBack.position.set(0, xMidY, xMidZ - 0.004 * S);
        animGroup.add(strutA, strutB, rosetteFront, rosetteBack);
        rosetteGeo.dispose();
    } else {
        const spindleCount = 5;
        for (let i = 0; i < spindleCount; i++) {
            const frac = (i / (spindleCount - 1)) * 2 - 1;
            const bx = frac * 0.095 * S;
            const tx = frac * (L.crestHalfW * 0.78);
            const ty = L.backH - 0.008 * S - frac * frac * 0.024 * S;
            const tz = L.crestZ - (1 - frac * frac) * 0.018 * S;
            const spindle = markNamedPart(makeMesh(`bistro_fan_spindle_${i + 1}`, makeTaperedTube([
                [bx, L.seatY - 0.010 * S, L.rearTopZ - 0.006 * S],
                [(bx + tx) * 0.5, (L.seatY + ty) * 0.5, (L.rearTopZ + tz) * 0.5 - 0.010 * S],
                [tx, ty, tz]
            ], [0.008 * S, 0.0095 * S, 0.0075 * S], 14, 8, { capEnds: true }), matWood));
            animGroup.add(spindle);
        }
        const midTieY = L.seatY + (L.backH - L.seatY) * 0.64;
        const midTieZ = L.rearTopZ * 0.30 + L.crestZ * 0.70 - 0.012 * S;
        const midTie = makeMesh('bistro_fan_mid_bar', makeTaperedTube([
            [-L.crestHalfW * 0.88, midTieY, midTieZ + 0.010 * S],
            [0, midTieY + 0.004 * S, midTieZ - 0.008 * S],
            [L.crestHalfW * 0.88, midTieY, midTieZ + 0.010 * S]
        ], 0.009 * S, 16, 8, { capEnds: true }), matWood);
        animGroup.add(midTie);
    }

    // Back-View Crest Plaque + Localized Warm Bistro Accent Pip
    const plaqueFrame = markNamedPart(makeMesh('bistro_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, smoothVal)), matBrass));
    plaqueFrame.position.set(0, L.backH - 0.002 * S, L.crestZ - 0.032 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('bistro_plaque_face', plaqueFrame, matPlaqueDecal, [0.102 * S, 0.044 * S], { face: '-z', surfaceOffset: 0.0045 });

    const accentBezel = makeMesh('bistro_crest_accent_bezel', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]], 10), matBrass);
    accentBezel.rotation.x = Math.PI * 0.5;
    accentBezel.position.set(0, L.backH + 0.006 * S, L.crestZ - 0.016 * S);
    const accentPip = markNamedPart(makeMesh('bistro_crest_accent_glow', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false));
    accentPip.position.set(0, L.backH + 0.006 * S, L.crestZ - 0.006 * S);
    animGroup.add(accentBezel, accentPip);

    // Subtle Asymmetric Detail: Brass Cafe Purse/Bag Hook on Right Rim (-X)
    const hookPts = [
        [-(L.rSeat - 0.006 * S), L.seatY - 0.022 * S, 0.04 * S],
        [-(L.rSeat + 0.022 * S), L.seatY - 0.026 * S, 0.04 * S],
        [-(L.rSeat + 0.030 * S), L.seatY - 0.048 * S, 0.04 * S],
        [-(L.rSeat + 0.016 * S), L.seatY - 0.056 * S, 0.04 * S]
    ];
    const purseHook = markNamedPart(makeMesh('bistro_purse_hook_r', makeTaperedTube(hookPts, [0.0065 * S, 0.006 * S, 0.0055 * S, 0.007 * S], 12, 8, { capEnds: true }), matBrass));
    animGroup.add(purseHook);

    // Optional Plump Quilted Bistro Seat Cushion + Piping + Rear Tie-Back Bows
    if (hasSeatCushion) {
        const cushionW = (L.rSeat - 0.026 * S) * 1.88;
        const cushionD = (L.rSeat - 0.022 * S) * 1.90;
        const cushionMesh = markNamedPart(makeMesh('bistro_seat_cushion', makeRoundedBox(cushionW, L.cushionThick, cushionD, 0.036 * S, 3, 2.2), matCushion));
        cushionMesh.position.set(0, L.seatY + L.cushionThick * 0.42, 0.006 * S);
        animGroup.add(cushionMesh);

        const pipePts = [];
        const rPipeX = cushionW * 0.49;
        const rPipeZ = cushionD * 0.49;
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const sx = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.78);
            const sz = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.78);
            pipePts.push([sx * rPipeX, L.seatY + L.cushionThick * 0.46, sz * rPipeZ + 0.006 * S]);
        }
        const pipingMesh = makeMesh('bistro_cushion_piping', makeTaperedTube(pipePts, 0.0055 * S, 32, 6, { closed: true }), matPiping);
        animGroup.add(pipingMesh);

        const buttonGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const tuftOffsets = [[0, 0.068 * S], [0, -0.062 * S], [0.068 * S, 0.004 * S], [-0.068 * S, 0.004 * S]];
        for (let i = 0; i < tuftOffsets.length; i++) {
            const btn = makeMesh(`bistro_cushion_button_${i + 1}`, buttonGeo, matPiping);
            btn.scale.set(1.0, 0.45, 1.0);
            btn.position.set(tuftOffsets[i][0], L.seatY + L.cushionThick * 0.90, tuftOffsets[i][1]);
            animGroup.add(btn);
        }
        buttonGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tieLoop = makeMesh(`bistro_cushion_tie_${tag}`, makeTaperedTube([
                [sgn * (L.rearTopX - 0.025 * S), L.seatY + 0.022 * S, L.rearTopZ + 0.026 * S],
                [sgn * (L.rearTopX + 0.018 * S), L.seatY + 0.020 * S, L.rearTopZ - 0.006 * S],
                [sgn * (L.rearTopX - 0.008 * S), L.seatY + 0.016 * S, L.rearTopZ - 0.032 * S],
                [sgn * (L.rearTopX - 0.034 * S), L.seatY + 0.004 * S, L.rearTopZ - 0.044 * S]
            ], 0.0055 * S, 14, 6, { profile: 'strap', aspect: 1.8, capEnds: true }), matPiping);
            animGroup.add(tieLoop);
        }
    }

    ferruleGeo.dispose();
    glideGeo.dispose();
    boltGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.01 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('custom_bag_hook', animGroup, [-(L.rSeat + 0.028 * S), L.seatY - 0.045 * S, 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['backpack', 'prop_small'] });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, (L.seatY + 0.03 * S) * 0.5, -0.01 * S],
        halfExtents: [L.rSeat + 0.01 * S, (L.seatY + 0.03 * S) * 0.5, L.rSeat + 0.02 * S]
    });
    addCollider({
        name: 'col_chair_back', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, (L.seatY + L.backH) * 0.5, L.crestZ * 0.92],
        halfExtents: [L.crestHalfW + 0.015 * S, (L.backH - L.seatY) * 0.5, 0.045 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
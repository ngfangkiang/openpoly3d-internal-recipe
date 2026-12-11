// Asset: upholstered_dining_chair | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'upholstered_dining_chair',
    name: 'Upholstered Dining Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'surface_placement'],
    sceneTags: ['chair', 'dining', 'furniture', 'seating', 'interior', 'upholstered', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_velvet', options: ['walnut_velvet', 'oak_linen', 'espresso_leather'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.90, min: 0.80, max: 1.02, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        backStyle: { type: 'select', group: 'structure', default: 'tufted_solid', options: ['tufted_solid', 'winged_rail', 'curved_slat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Velvet Armchair', values: { colorway: 'walnut_velvet', accentColor: '', backHeight: 0.90, hasArmrests: true, backStyle: 'tufted_solid', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nordic Bistro Side Chair', values: { colorway: 'oak_linen', accentColor: '', backHeight: 0.80, hasArmrests: false, backStyle: 'curved_slat', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Espresso Wingback Host', values: { colorway: 'espresso_leather', accentColor: '', backHeight: 1.02, hasArmrests: true, backStyle: 'winged_rail', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Dining Chair', values: { colorway: 'walnut_velvet', accentColor: '#FF9E2C', backHeight: 0.94, hasArmrests: true, backStyle: 'tufted_solid', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Winged Side Chair', values: { colorway: 'oak_linen', accentColor: '#D4A24C', backHeight: 0.86, hasArmrests: false, backStyle: 'winged_rail', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_table', 'wooden_sideboard_cabinet', 'brass_pendant_chandelier', 'ceramic_tableware_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_velvet', 'oak_linen', 'espresso_leather'], 'walnut_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.80, 1.02, 0.90);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const backStyle = pick(options.backStyle, ['tufted_solid', 'winged_rail', 'curved_slat'], 'tufted_solid');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasArmrests, backStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_velvet: { wood: '#7A4E2D', fabric: '#3B6356', piping: '#D8C7A8', brass: '#D4A24C', glide: '#2A2D34', glow: '#FF9E2C', isLeather: false },
        oak_linen: { wood: '#C8A474', fabric: '#DFD6C5', piping: '#8F7A62', brass: '#C6A35B', glide: '#3A3E46', glow: '#FFF0B8', isLeather: false },
        espresso_leather: { wood: '#4A2F1D', fabric: '#7C4327', piping: '#4A2817', brass: '#D9A74A', glide: '#23262C', glow: '#FF9E2C', isLeather: true }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_velvet;
    const brassHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatY = 0.45 * S;
    const cushionH = 0.082 * S;
    const apronH = 0.068 * S;
    const apronY = seatY - cushionH - apronH * 0.5 + 0.012 * S;
    const backH = backHeight * S;

    const L = strictLayout({
        S,
        seatY,
        seatW: 0.49 * S,
        seatD: 0.47 * S,
        cushionH,
        apronW: 0.43 * S,
        apronD: 0.41 * S,
        apronH,
        apronY,
        legTopY: apronY + apronH * 0.35,
        legFrontX: 0.195 * S,
        legFrontZ: 0.185 * S,
        legRearX: 0.185 * S,
        legRearZ: -0.185 * S,
        stretcherY: 0.155 * S,
        backH,
        backBaseY: seatY - 0.02 * S,
        backPadH: Math.max(0.28 * S, backH - seatY - 0.06 * S),
        backW: 0.44 * S,
        backRakeZ: -0.072 * S,
        armY: seatY + 0.205 * S,
        armX: 0.242 * S,
        rLegBot: 0.015 * S,
        rLegTop: 0.025 * S,
        rStile: 0.019 * S,
        rPiping: 0.0075 * S,
        rArmPost: 0.015 * S,
        rTuft: 0.014 * S
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: pal.isLeather ? 0.62 : 0.86, metalness: 0.02,
        microKind: pal.isLeather ? 'leather' : 'cloth_fold'
    });
    const matPiping = makeMat('mat_chair_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: brassHex, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlide = makeMat('mat_chair_glide', 'secondary_trim', {
        color: pal.glide, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matEmblem = makeMat('mat_chair_emblem', 'emissive_core', {
        color: brassHex, roughness: 0.18, metalness: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_chair_maker_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3A281A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5BE70';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C99B45';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD', cx, cy - h * 0.02, w * 0.58);
        ctx.font = `600 ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText('ATELIER', cx, cy + h * 0.22, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_velvet;
        const bHex = rHex(applied.accentColor, p.brass);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_fabric) {
            matByName.mat_chair_fabric.color.set(p.fabric);
            matByName.mat_chair_fabric.roughness = p.isLeather ? 0.62 : 0.86;
        }
        if (matByName.mat_chair_piping) matByName.mat_chair_piping.color.set(p.piping);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(bHex);
        if (matByName.mat_chair_glide) matByName.mat_chair_glide.color.set(p.glide);
        if (matByName.mat_chair_emblem) {
            matByName.mat_chair_emblem.color.set(bHex);
            setDayEmissive(matByName.mat_chair_emblem, gHex, 0.0);
            setNightEmissive(matByName.mat_chair_emblem, gHex, 0.65);
        }
    });

    const frameGroup = makeGroup('chair_frame_group');
    const seatGroup = makeGroup('chair_seat_group');
    const backGroup = makeGroup('chair_back_group');
    animGroup.add(frameGroup, seatGroup, backGroup);

    // 1. Turned Splayed Legs + Brass Ferrules + Rubber Glides
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.055 * S],
        [L.rLegBot * 1.45, L.legTopY * 0.55], [L.rLegTop, L.legTopY], [0, L.legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rLegBot * 1.06, 0.008 * S], [L.rLegBot * 1.22, 0.068 * S],
        [L.rLegBot * 1.15, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 0.96, 0], [L.rLegBot * 1.02, 0.011 * S], [0, 0.011 * S]
    ], 10);

    const legConfigs = [
        { tag: 'l_f', sx: 1, sz: 1, tx: L.legFrontX, tz: L.legFrontZ, bx: L.legFrontX + 0.028 * S, bz: L.legFrontZ + 0.032 * S },
        { tag: 'r_f', sx: -1, sz: 1, tx: -L.legFrontX, tz: L.legFrontZ, bx: -(L.legFrontX + 0.028 * S), bz: L.legFrontZ + 0.032 * S },
        { tag: 'l_b', sx: 1, sz: -1, tx: L.legRearX, tz: L.legRearZ, bx: L.legRearX + 0.024 * S, bz: L.legRearZ - 0.044 * S },
        { tag: 'r_b', sx: -1, sz: -1, tx: -L.legRearX, tz: L.legRearZ, bx: -(L.legRearX + 0.024 * S), bz: L.legRearZ - 0.044 * S }
    ];

    const stretcherPts = {};
    for (const cfg of legConfigs) {
        const dx = cfg.tx - cfg.bx;
        const dy = L.legTopY;
        const dz = cfg.tz - cfg.bz;
        const len = Math.hypot(dx, dy, dz);
        const legUnit = makeGroup(`chair_leg_unit_${cfg.tag}`);
        legUnit.position.set(cfg.bx, 0, cfg.bz);
        const dir = new THREE.Vector3(dx, dy, dz).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        legUnit.quaternion.copy(quat);

        const legMesh = markNamedPart(makeMesh(`chair_leg_${cfg.tag}`, legGeo, matWood));
        legMesh.scale.set(1, len / L.legTopY, 1);
        const ferruleMesh = makeMesh(`chair_ferrule_${cfg.tag}`, ferruleGeo, matBrass);
        const glideMesh = makeMesh(`chair_glide_${cfg.tag}`, glideGeo, matGlide);
        legUnit.add(legMesh, ferruleMesh, glideMesh);
        frameGroup.add(legUnit);

        const tS = L.stretcherY / L.legTopY;
        stretcherPts[cfg.tag] = [cfg.bx + dx * tS, L.stretcherY, cfg.bz + dz * tS];
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // H-Frame Stretcher Rails
    makeStrutBetween('chair_stretcher_l', stretcherPts.l_b, stretcherPts.l_f, [0.013 * S, 0.013 * S], matWood, { parent: frameGroup, embed: 0.014 * S });
    makeStrutBetween('chair_stretcher_r', stretcherPts.r_b, stretcherPts.r_f, [0.013 * S, 0.013 * S], matWood, { parent: frameGroup, embed: 0.014 * S });
    const midL = [
        (stretcherPts.l_b[0] + stretcherPts.l_f[0]) * 0.5,
        L.stretcherY,
        (stretcherPts.l_b[2] + stretcherPts.l_f[2]) * 0.5 - 0.01 * S
    ];
    const midR = [
        (stretcherPts.r_b[0] + stretcherPts.r_f[0]) * 0.5,
        L.stretcherY,
        (stretcherPts.r_b[2] + stretcherPts.r_f[2]) * 0.5 - 0.01 * S
    ];
    makeStrutBetween('chair_stretcher_cross', midL, midR, [0.012 * S, 0.012 * S], matWood, { parent: frameGroup, embed: 0.015 * S });

    // 2. Sculpted Wood Apron Box + Under-Seat Dust Cover + Corner Brass Accents
    const apronFront = markNamedPart(makeMesh('chair_apron_front', makeRoundedBox(L.apronW, L.apronH, 0.032 * S, 0.009 * S, 2, smoothVal), matWood));
    apronFront.position.set(0, L.apronY, L.apronD * 0.5 - 0.016 * S);
    const apronBack = makeMesh('chair_apron_back', makeRoundedBox(L.apronW, L.apronH, 0.032 * S, 0.009 * S, 2, smoothVal), matWood);
    apronBack.position.set(0, L.apronY, -L.apronD * 0.5 + 0.016 * S);
    const underPan = makeMesh('chair_under_pan', makeRoundedBox(L.apronW - 0.04 * S, 0.018 * S, L.apronD - 0.04 * S, 0.006 * S, 1, 2.5), matGlide);
    underPan.position.set(0, L.apronY - L.apronH * 0.25, 0);
    frameGroup.add(apronFront, apronBack, underPan);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.032 * S, L.apronH, L.apronD - 0.03 * S, 0.009 * S, 2, smoothVal), matWood);
        sideRail.position.set(sgn * (L.apronW * 0.5 - 0.016 * S), L.apronY, 0);
        const cornerBlockF = makeMesh(`chair_corner_bracket_${tag}_f`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.apronH * 0.72, 0.044 * S, 0.008 * S, 2, 2.5)), matBrass);
        cornerBlockF.position.set(sgn * (L.apronW * 0.5 - 0.018 * S), L.apronY - 0.004 * S, L.apronD * 0.5 - 0.018 * S);
        frameGroup.add(sideRail, cornerBlockF);
    }

    // 3. Plump Upholstered Seat Cushion + Welted Piping Loop
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.cushionH, L.seatD, 0.036 * S, 3, 2.2), matFabric));
    seatCushion.position.set(0, L.seatY - L.cushionH * 0.5, 0.012 * S);
    seatGroup.add(seatCushion);

    const hw = L.seatW * 0.465;
    const hd = L.seatD * 0.465;
    const cz = 0.012 * S;
    const pipeY = L.seatY - L.cushionH * 0.22;
    const pipingPts = [
        [-hw * 0.85, pipeY, cz + hd],
        [hw * 0.85, pipeY, cz + hd],
        [hw, pipeY, cz + hd * 0.82],
        [hw, pipeY, cz - hd * 0.82],
        [hw * 0.85, pipeY, cz - hd],
        [-hw * 0.85, pipeY, cz - hd],
        [-hw, pipeY, cz - hd * 0.82],
        [-hw, pipeY, cz + hd * 0.82]
    ];
    const seatPiping = makeMesh('chair_seat_piping', makeTaperedTube(pipingPts, L.rPiping, 32, 8, { closed: true }), matPiping);
    seatGroup.add(seatPiping);

    // 4. Swept Rear Backrest Stiles (Embedded into Rear Apron Corners)
    const stileTopY = L.backH - 0.025 * S;
    const stileTopZ = L.legRearZ + L.backRakeZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.legRearX;
        const topX = sgn * (L.backW * 0.48);
        const stilePts = [
            [sx, L.apronY - 0.01 * S, L.legRearZ],
            [sx, L.seatY + 0.06 * S, L.legRearZ - 0.014 * S],
            [(sx + topX) * 0.5, (L.seatY + stileTopY) * 0.52, L.legRearZ + L.backRakeZ * 0.56],
            [topX, stileTopY, stileTopZ]
        ];
        const stileMesh = markNamedPart(makeMesh(`chair_back_stile_${tag}`, makeTaperedTube(stilePts, [L.rStile * 1.18, L.rStile * 1.06, L.rStile * 0.96, L.rStile * 0.88], 16, 10), matWood));
        backGroup.add(stileMesh);

        const finialCap = makeMesh(`chair_stile_cap_${tag}`, makeRoundedBox(L.rStile * 2.1, 0.022 * S, L.rStile * 2.1, 0.008 * S, 2, 2.4), matBrass);
        finialCap.position.set(topX, stileTopY + 0.006 * S, stileTopZ);
        backGroup.add(finialCap);
    }

    // 5. Ergonomic Backrest Variants (`tufted_solid` | `winged_rail` | `curved_slat`)
    const backMidY = L.seatY + 0.065 * S + L.backPadH * 0.5;
    const backMidZ = L.legRearZ + L.backRakeZ * 0.55 + 0.018 * S;
    const backTiltX = -0.155;

    if (backStyle === 'curved_slat') {
        const crestW = L.backW + 0.03 * S;
        const crestRail = markNamedPart(makeMesh('chair_crest_rail', makeCurvedPatch(crestW, 0.072 * S, 0.034 * S, 0.24, 0.04, { segX: 12, segY: 6, oval: 0.12 }), matWood));
        crestRail.position.set(0, stileTopY - 0.02 * S, stileTopZ + 0.012 * S);
        crestRail.rotation.x = backTiltX;

        const lumbarPad = markNamedPart(makeMesh('chair_lumbar_cushion', makeCurvedPatch(L.backW * 0.92, L.backPadH * 0.46, 0.064 * S, 0.22, 0.08, { segX: 12, segY: 8, oval: 0.20 }), matFabric));
        lumbarPad.position.set(0, backMidY - 0.01 * S, backMidZ + 0.014 * S);
        lumbarPad.rotation.x = backTiltX;

        const lumbarBackWood = makeMesh('chair_lumbar_wood_back', makeCurvedPatch(L.backW * 0.94, L.backPadH * 0.42, 0.024 * S, 0.20, 0.05, { segX: 10, segY: 6, oval: 0.14 }), matWood);
        lumbarBackWood.position.set(0, backMidY - 0.01 * S, backMidZ - 0.022 * S);
        lumbarBackWood.rotation.x = backTiltX;

        const lowerRail = makeMesh('chair_lower_back_rail', makeCurvedPatch(L.backW * 0.92, 0.042 * S, 0.028 * S, 0.22, 0.02, { segX: 10, segY: 4, oval: 0.08 }), matWood);
        lowerRail.position.set(0, L.seatY + 0.06 * S, L.legRearZ - 0.008 * S);
        lowerRail.rotation.x = backTiltX;

        backGroup.add(crestRail, lumbarPad, lumbarBackWood, lowerRail);

        const crestMedallion = makeMesh('chair_rear_crest_medallion', makeLatheProfile([
            [0, -0.006 * S], [0.026 * S, -0.006 * S], [0.028 * S, 0.006 * S], [0, 0.006 * S]
        ], 16), matBrass);
        crestMedallion.rotation.x = Math.PI * 0.5 + backTiltX;
        crestMedallion.position.set(0, stileTopY - 0.02 * S, stileTopZ - 0.014 * S);
        backGroup.add(crestMedallion);
        mountSurfaceDecal('chair_rear_crest_decal', crestMedallion, crestDecalMat, [0.046 * S, 0.046 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });
    } else {
        const backCushion = markNamedPart(makeMesh('chair_back_cushion', makeCurvedPatch(L.backW, L.backPadH, 0.068 * S, 0.24, 0.06, { segX: 14, segY: 10, oval: 0.18 }), matFabric));
        backCushion.position.set(0, backMidY, backMidZ + 0.012 * S);
        backCushion.rotation.x = backTiltX;
        backGroup.add(backCushion);

        // Rear sculpted walnut back shell + vertical spine molding (polished back_34 view)
        const rearShell = markNamedPart(makeMesh('chair_back_rear_shell', makeCurvedPatch(L.backW * 0.95, L.backPadH * 0.94, 0.024 * S, 0.22, 0.05, { segX: 12, segY: 8, oval: 0.16 }), matWood));
        rearShell.position.set(0, backMidY, backMidZ - 0.028 * S);
        rearShell.rotation.x = backTiltX;
        const rearSpine = makeMesh('chair_back_rear_spine', makeRoundedBox(0.036 * S, L.backPadH * 0.80, 0.018 * S, 0.007 * S, 2, 2.4), matWood);
        rearSpine.position.set(0, backMidY, backMidZ - 0.042 * S);
        rearSpine.rotation.x = backTiltX;
        backGroup.add(rearShell, rearSpine);

        // Localized artisan rear brass medallion + subtle nightMode jewel
        const plaqueHost = makeMesh('chair_rear_medallion', makeRoundedBox(0.062 * S, 0.062 * S, 0.016 * S, 0.024 * S, 2, 2.4), matBrass);
        plaqueHost.position.set(0, backMidY + L.backPadH * 0.24, backMidZ - 0.048 * S);
        plaqueHost.rotation.x = backTiltX;
        backGroup.add(plaqueHost);
        mountSurfaceDecal('chair_rear_medallion_decal', plaqueHost, crestDecalMat, [0.050 * S, 0.050 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

        const emblemJewel = makeMesh('chair_rear_emblem_jewel', new THREE.SphereGeometry(0.011 * S, 10, 8), matEmblem);
        emblemJewel.position.set(0, backMidY - L.backPadH * 0.22, backMidZ - 0.052 * S);
        backGroup.add(emblemJewel);

        if (backStyle === 'tufted_solid') {
            const tuftCoords = [
                [-0.105 * S, 0.085 * S], [0.0, 0.095 * S], [0.105 * S, 0.085 * S],
                [-0.075 * S, -0.055 * S], [0.075 * S, -0.055 * S]
            ];
            const tuftGeo = new THREE.SphereGeometry(L.rTuft, 10, 8);
            tuftGeo.scale(1, 1, 0.55);
            for (const [idx, [tx, ty]] of tuftCoords.entries()) {
                const curveZ = -0.24 * (tx * tx) * 1.4;
                const btn = makeMesh(`chair_tuft_btn_${idx + 1}`, tuftGeo, matPiping);
                btn.position.set(tx, backMidY + ty, backMidZ + 0.044 * S + curveZ - ty * Math.sin(-backTiltX));
                btn.rotation.x = backTiltX;
                backGroup.add(btn);
            }
            tuftGeo.dispose();

            const bw = L.backW * 0.47;
            const bh = L.backPadH * 0.47;
            const bPipePts = [
                [-bw * 0.84, backMidY + bh, backMidZ + 0.022 * S - bh * 0.15],
                [bw * 0.84, backMidY + bh, backMidZ + 0.022 * S - bh * 0.15],
                [bw, backMidY, backMidZ + 0.012 * S],
                [bw * 0.84, backMidY - bh, backMidZ + 0.022 * S + bh * 0.15],
                [-bw * 0.84, backMidY - bh, backMidZ + 0.022 * S + bh * 0.15],
                [-bw, backMidY, backMidZ + 0.012 * S]
            ];
            const backPiping = makeMesh('chair_back_piping', makeTaperedTube(bPipePts, L.rPiping * 0.95, 28, 8, { closed: true }), matPiping);
            backGroup.add(backPiping);
        } else if (backStyle === 'winged_rail') {
            const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const wing = markNamedPart(makeMesh(`chair_back_wing_${tag}`, makeRoundedBox(0.056 * S, L.backPadH * 0.86, 0.115 * S, 0.022 * S, 2, 2.2), matFabric));
                wing.position.set(sgn * (L.backW * 0.48), backMidY + 0.01 * S, backMidZ + 0.036 * S);
                wing.rotation.set(backTiltX, sgn * -0.34, 0);
                backGroup.add(wing);

                for (let k = 0; k < 4; k++) {
                    const fy = -0.32 + k * 0.21;
                    const stud = makeMesh(`chair_wing_stud_${tag}_${k + 1}`, studGeo, matBrass);
                    stud.position.set(sgn * (L.backW * 0.51), backMidY + fy * L.backPadH, backMidZ + 0.072 * S - fy * L.backPadH * 0.15);
                    backGroup.add(stud);
                }
            }
            studGeo.dispose();
        }
    }

    // 6. Optional Sculpted Armrests + Turned Front Posts + Upholstered Arm Pads
    if (hasArmrests) {
        const postBotY = L.apronY + L.apronH * 0.2;
        const postH = L.armY - postBotY;
        const postGeo = makeLatheProfile([
            [0, 0], [L.rArmPost * 1.15, 0], [L.rArmPost * 0.92, postH * 0.55],
            [L.rArmPost * 1.08, postH], [0, postH]
        ], 10);
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rArmPost * 1.32, 0], [L.rArmPost * 1.32, 0.018 * S], [0, 0.018 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.apronW * 0.5 - 0.008 * S);
            const postZ = L.apronD * 0.5 - 0.045 * S;
            const postMesh = markNamedPart(makeMesh(`chair_arm_post_${tag}`, postGeo, matWood));
            postMesh.position.set(postX, postBotY, postZ);
            const collarMesh = makeMesh(`chair_arm_collar_${tag}`, collarGeo, matBrass);
            collarMesh.position.set(postX, L.seatY - 0.012 * S, postZ);

            const armPts = [
                [sgn * (L.backW * 0.45), L.armY + 0.012 * S, L.legRearZ - 0.018 * S],
                [sgn * L.armX, L.armY + 0.008 * S, -0.02 * S],
                [postX, L.armY, postZ + 0.028 * S]
            ];
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, [0.019 * S, 0.022 * S, 0.020 * S], 14, 10, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.72 }), matWood));
            const armPad = makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.21 * S, 0.010 * S, 2, 2.2), matFabric);
            armPad.position.set(sgn * (L.armX - 0.008 * S), L.armY + 0.014 * S, -0.01 * S);
            frameGroup.add(postMesh, collarMesh, armRail, armPad);
        }
        postGeo.dispose();
        collarGeo.dispose();
    }

    // 7. Standard Ergonomic Socket & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addAutoCollider([frameGroup, seatGroup], { name: 'col_chair_base_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
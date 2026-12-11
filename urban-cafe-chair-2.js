// Asset: urban_cafe_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Style: vinyl_chibi
// Silhouette: Splayed bentwood & wrought-iron bistro chair with optional tufted cushion, swept armrests & rear cafe emblem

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
    affordances: ['seating', 'cafe_bistro', 'interior_prop'],
    sceneTags: ['chair', 'cafe', 'bistro', 'urban', 'furniture', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_brass', options: ['espresso_brass', 'parisian_sage', 'terracotta_roast', 'midnight_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Bistro Hero', values: { colorway: 'espresso_brass', accentColor: '', seatWidth: 0.48, hasCushion: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sidewalk Bistro', values: { colorway: 'parisian_sage', accentColor: '', seatWidth: 0.42, hasCushion: false, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Lounge Cafe', values: { colorway: 'terracotta_roast', accentColor: '', seatWidth: 0.56, hasCushion: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Patio Glow', values: { colorway: 'midnight_bistro', accentColor: '#FF9E2C', seatWidth: 0.50, hasCushion: true, hasArmrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Sage Cushion', values: { colorway: 'parisian_sage', accentColor: '#00E5FF', seatWidth: 0.46, hasCushion: true, hasArmrests: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bistro_table', 'espresso_bar_counter', 'cafe_chalkboard_menu', 'patio_string_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_brass', 'parisian_sage', 'terracotta_roast', 'midnight_bistro'], 'espresso_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCushion, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_brass: { wood: '#7D4E2D', cushion: '#C95B42', piping: '#FFF6E5', frame: '#2E333B', brass: '#D4A24C', glow: '#FF9E2C' },
        parisian_sage: { wood: '#A87C4F', cushion: '#4C7A67', piping: '#F2E7D3', frame: '#3A414A', brass: '#D8B268', glow: '#FFE08A' },
        terracotta_roast: { wood: '#6E4726', cushion: '#B84A39', piping: '#E6CFA8', frame: '#333840', brass: '#CFA052', glow: '#FF9E2C' },
        midnight_bistro: { wood: '#4D3628', cushion: '#2F486E', piping: '#B8C4D0', frame: '#232830', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.45 * S,
        seatPanY: 0.45 * S,
        seatPanThick: 0.034 * S,
        apronH: 0.044 * S,
        apronY: 0.402 * S,
        cushionThick: 0.042 * S,
        seatPointY: (hasCushion ? 0.465 : 0.45) * S,
        backTopY: 0.855 * S,
        lumbarY: 0.565 * S,
        splatY: 0.72 * S,
        stretcherY: 0.155 * S,
        rLegTop: 0.017 * S,
        rLegBot: 0.0125 * S,
        rStile: 0.0155 * S,
        rRail: 0.0145 * S,
        rSpindle: 0.0085 * S,
        rArm: 0.0135 * S,
        rPlaque: 0.046 * S,
        backTiltRad: -0.16,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_chair_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cafe_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE', cx, cy - h * 0.13, w * 0.68);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.22)}px serif`;
        ctx.fillText('NO. 08', cx, cy + h * 0.14, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_piping) matByName.mat_chair_piping.color.set(p.piping);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    const baseColliderNodes = [];

    // 1. Under-Seat Structural Apron Frame & Sculpted Bistro Seat Pan
    const apronW = L.seatW - 0.056 * S;
    const apronD = L.seatD - 0.052 * S;
    const apronMesh = markNamedPart(makeMesh(
        'chair_seat_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(apronW, L.apronH, apronD, 0.014 * S, 2, L.smooth)),
        matFrame
    ));
    apronMesh.position.set(0, L.apronY, -0.005 * S);
    animGroup.add(apronMesh);
    baseColliderNodes.push(apronMesh);

    const seatPan = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatPanThick, L.seatD, 0.016 * S, 2, 2.25)),
        matWood
    ));
    seatPan.position.set(0, L.seatPanY - L.seatPanThick * 0.5, 0);
    animGroup.add(seatPan);
    baseColliderNodes.push(seatPan);

    const seatRimPts = [];
    const rimSegs = 24;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const cx = Math.cos(a), cz = Math.sin(a);
        const sx = Math.sign(cx) * Math.pow(Math.abs(cx), 0.72) * (L.seatW * 0.495);
        const sz = Math.sign(cz) * Math.pow(Math.abs(cz), 0.72) * (L.seatD * 0.495);
        seatRimPts.push([sx, L.seatPanY - L.seatPanThick * 0.48, sz]);
    }
    const seatRim = makeMesh(
        'chair_seat_rim',
        makeTaperedTube(seatRimPts, 0.0085 * S, 24, 8, { closed: true }),
        matBrass
    );
    animGroup.add(seatRim);

    // 2. Four Splayed Bistro Legs, Brass Ferrules, Rubber Glides & Continuous Stretchers
    const legAnchors = {};
    const ferruleGeo = makeLatheProfile([[0, 0], [0.0135 * S, 0], [0.0155 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const glideGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topX = sx * (L.seatW * 0.40);
            const topZ = sz > 0 ? L.seatD * 0.39 : -L.seatD * 0.40;
            const botX = sx * (L.seatW * 0.475);
            const botZ = sz > 0 ? L.seatD * 0.455 : -L.seatD * 0.485;
            const topY = L.apronY + 0.012 * S;
            const botY = 0.010 * S;

            const legPts = [
                [botX, botY, botZ],
                [(botX + topX) * 0.5, (botY + topY) * 0.5, (botZ + topZ) * 0.5],
                [topX, topY, topZ]
            ];
            const legMesh = markNamedPart(makeMesh(
                `chair_leg_${tag}`,
                makeTaperedTube(legPts, [L.rLegBot, (L.rLegBot + L.rLegTop) * 0.5, L.rLegTop], 10, 10, { capEnds: true }),
                matWood
            ));
            animGroup.add(legMesh);
            baseColliderNodes.push(legMesh);

            const dx = topX - botX, dy = topY - botY, dz = topZ - botZ;
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(botX, botY, botZ);
            ferrule.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize());
            const glide = makeMesh(`chair_glide_${tag}`, glideGeo, matRubber);
            glide.position.set(botX, 0, botZ);
            animGroup.add(ferrule, glide);

            const gusset = makeMesh(
                `chair_gusset_${tag}`,
                makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.5),
                matFrame
            );
            gusset.position.set(topX - sx * 0.012 * S, L.apronY - 0.012 * S, topZ - sz * 0.012 * S);
            animGroup.add(gusset);

            const tStr = (L.stretcherY - botY) / (topY - botY);
            legAnchors[tag] = [botX + dx * tStr, L.stretcherY, botZ + dz * tStr];
        }
    }
    ferruleGeo.dispose();
    glideGeo.dispose();

    makeStrutBetween('chair_stretcher_l', legAnchors.l_b, legAnchors.l_f, 0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('chair_stretcher_r', legAnchors.r_b, legAnchors.r_f, 0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('chair_stretcher_f', legAnchors.r_f, legAnchors.l_f, 0.0095 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('chair_stretcher_b', legAnchors.r_b, legAnchors.l_b, 0.0095 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    const ringPts = [];
    const ringR = Math.min(L.seatW, L.seatD) * 0.34;
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ringPts.push([Math.cos(a) * ringR, L.stretcherY + 0.010 * S, Math.sin(a) * ringR - 0.008 * S]);
    }
    const stretcherRing = markNamedPart(makeMesh(
        'chair_stretcher_ring',
        makeTaperedTube(ringPts, 0.0085 * S, 20, 8, { closed: true }),
        matBrass
    ));
    animGroup.add(stretcherRing);

    // 3. Asymmetric Urban Cafe Detail: Right-Side Under-Seat Bag Hook
    const hookPlate = makeMesh(
        'chair_bag_hook_plate',
        makeRoundedBox(0.014 * S, 0.032 * S, 0.044 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    hookPlate.position.set(-L.seatW * 0.5 + 0.022 * S, L.apronY, 0.08 * S);
    const hookPts = [
        [-L.seatW * 0.5 + 0.016 * S, L.apronY, 0.08 * S],
        [-L.seatW * 0.5 - 0.020 * S, L.apronY - 0.006 * S, 0.08 * S],
        [-L.seatW * 0.5 - 0.028 * S, L.apronY - 0.030 * S, 0.08 * S],
        [-L.seatW * 0.5 - 0.012 * S, L.apronY - 0.038 * S, 0.08 * S],
        [-L.seatW * 0.5 - 0.004 * S, L.apronY - 0.024 * S, 0.08 * S]
    ];
    const bagHook = markNamedPart(makeMesh(
        'chair_bag_hook_r',
        makeTaperedTube(hookPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.005 * S, 0.0065 * S], 12, 8, { capEnds: true }),
        matBrass
    ));
    animGroup.add(hookPlate, bagHook);

    // 4. Swept Bentwood Backrest Stiles, Top Arch Rail, Spindles & Curved Lumbar Splat
    const stileBaseZ = -L.seatD * 0.40;
    const stileTopZ = -L.seatD * 0.545;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.seatW * 0.40);
        const tx = sx * (L.seatW * 0.425);
        const stilePts = [
            [bx, L.apronY, stileBaseZ],
            [bx + sx * 0.006 * S, L.lumbarY, stileBaseZ - 0.028 * S],
            [tx - sx * 0.004 * S, L.splatY, stileTopZ + 0.032 * S],
            [tx, L.backTopY - 0.025 * S, stileTopZ]
        ];
        const stile = markNamedPart(makeMesh(
            `chair_stile_${tag}`,
            makeTaperedTube(stilePts, [L.rStile * 1.05, L.rStile, L.rStile * 0.95, L.rStile * 0.9], 14, 10, { capEnds: true }),
            matWood
        ));
        const collar = makeMesh(
            `chair_stile_collar_${tag}`,
            makeRoundedBox(0.038 * S, 0.028 * S, 0.038 * S, 0.007 * S, 1, 2.5),
            matBrass
        );
        collar.position.set(bx, L.seatPanY + 0.004 * S, stileBaseZ);
        animGroup.add(stile, collar);
    }

    const archPts = [
        [-L.seatW * 0.425, L.backTopY - 0.030 * S, stileTopZ],
        [-L.seatW * 0.24, L.backTopY + 0.022 * S, stileTopZ - 0.024 * S],
        [0, L.backTopY + 0.038 * S, stileTopZ - 0.032 * S],
        [L.seatW * 0.24, L.backTopY + 0.022 * S, stileTopZ - 0.024 * S],
        [L.seatW * 0.425, L.backTopY - 0.030 * S, stileTopZ]
    ];
    const backArch = markNamedPart(makeMesh(
        'chair_back_arch',
        makeTaperedTube(archPts, [L.rRail * 0.95, L.rRail * 1.08, L.rRail * 1.15, L.rRail * 1.08, L.rRail * 0.95], 16, 10, { capEnds: true }),
        matWood
    ));
    animGroup.add(backArch);

    const lumbarZ = stileBaseZ - 0.028 * S;
    const lumbarPts = [
        [-L.seatW * 0.408, L.lumbarY, lumbarZ],
        [0, L.lumbarY, lumbarZ - 0.018 * S],
        [L.seatW * 0.408, L.lumbarY, lumbarZ]
    ];
    const lumbarRail = markNamedPart(makeMesh(
        'chair_back_lumbar_rail',
        makeTaperedTube(lumbarPts, L.rRail * 0.88, 12, 8, { capEnds: true }),
        matFrame
    ));
    animGroup.add(lumbarRail);

    const splatW = L.seatW * 0.81;
    const splatH = 0.145 * S;
    const splatZ = stileTopZ + 0.022 * S;
    const backSplat = markNamedPart(makeMesh(
        'chair_back_splat',
        bakeConvexEdgeHighlight(makeCurvedPatch(splatW, splatH, 0.022 * S, -0.52, -0.10, { segX: 12, segY: 6, oval: 0.22 })),
        matWood
    ));
    backSplat.position.set(0, L.splatY, splatZ);
    backSplat.rotation.x = L.backTiltRad;
    animGroup.add(backSplat);

    for (let i = -1; i <= 1; i++) {
        const spX = i * (L.seatW * 0.20);
        const spPts = [
            [spX, L.seatPanY - 0.012 * S, stileBaseZ + 0.008 * S],
            [spX, L.lumbarY, lumbarZ - (i === 0 ? 0.015 * S : 0.008 * S)],
            [spX, L.splatY - splatH * 0.42, splatZ + 0.004 * S]
        ];
        const spindle = makeMesh(
            `chair_spindle_${i + 2}`,
            makeTaperedTube(spPts, [L.rSpindle, L.rSpindle * 0.9, L.rSpindle], 10, 8, { capEnds: true }),
            matFrame
        );
        animGroup.add(spindle);
    }

    // 5. Rear Backrest Brass Cafe Emblem & Subtle Night Patio Halo (Detail for BACK 3/4 & Night)
    const plaqueCenterY = L.splatY + 0.004 * S;
    const plaqueCenterZ = splatZ - 0.016 * S;
    const plaqueBezelGeo = makeLatheProfile([
        [0, 0], [L.rPlaque * 1.12, 0], [L.rPlaque * 1.16, 0.008 * S],
        [L.rPlaque * 1.02, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const plaqueBezel = markNamedPart(makeMesh('chair_rear_plaque_bezel', plaqueBezelGeo, matBrass));
    plaqueBezel.position.set(0, plaqueCenterY, plaqueCenterZ);
    plaqueBezel.rotation.set(-Math.PI * 0.5 + L.backTiltRad, 0, 0);
    animGroup.add(plaqueBezel);
    plaqueBezelGeo.dispose();

    const plaqueDisc = makeMesh(
        'chair_rear_plaque_disc',
        makeRoundedBox(L.rPlaque * 1.78, L.rPlaque * 1.78, 0.008 * S, 0.003 * S, 1, 2.5),
        matFrame
    );
    plaqueDisc.position.set(0, plaqueCenterY, plaqueCenterZ - 0.011 * S);
    plaqueDisc.rotation.x = L.backTiltRad;
    animGroup.add(plaqueDisc);

    mountSurfaceDecal(
        'chair_rear_plaque_decal',
        plaqueDisc,
        matPlaqueDecal,
        [L.rPlaque * 1.66, L.rPlaque * 1.66],
        { face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' }
    );

    const glowRingPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        glowRingPts.push([
            Math.cos(a) * (L.rPlaque * 0.96),
            plaqueCenterY + Math.sin(a) * (L.rPlaque * 0.96) * Math.cos(L.backTiltRad),
            plaqueCenterZ - 0.014 * S - Math.sin(a) * (L.rPlaque * 0.96) * Math.sin(L.backTiltRad)
        ]);
    }
    const rearGlowRing = makeMesh(
        'chair_rear_glow_ring',
        makeTaperedTube(glowRingPts, 0.0038 * S, 18, 6, { closed: true }),
        matGlow,
        false
    );
    animGroup.add(rearGlowRing);

    // Decorative 1.5x Brass Hardware Rivets on Backrest Splat Corners
    const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const rivet = makeMesh(`chair_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(sx * (splatW * 0.42), L.splatY + sy * (splatH * 0.28), splatZ - 0.008 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    // 6. Optional Structure Knob 1: Plump Tufted Bistro Seat Cushion + Piping + Ties
    if (hasCushion) {
        const cushW = L.seatW * 0.88;
        const cushD = L.seatD * 0.84;
        const cushY = L.seatPanY + L.cushionThick * 0.46;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushW, L.cushionThick, cushD, 0.020 * S, 3, 2.15),
            matCushion
        ));
        cushion.position.set(0, cushY, 0.010 * S);
        animGroup.add(cushion);

        const pipPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const cx = Math.cos(a), cz = Math.sin(a);
            pipPts.push([
                Math.sign(cx) * Math.pow(Math.abs(cx), 0.72) * (cushW * 0.48),
                cushY + L.cushionThick * 0.34,
                0.010 * S + Math.sign(cz) * Math.pow(Math.abs(cz), 0.72) * (cushD * 0.48)
            ]);
        }
        const piping = makeMesh('chair_cushion_piping', makeTaperedTube(pipPts, 0.0055 * S, 20, 6, { closed: true }), matPiping);
        const tuftBtn = makeMesh('chair_cushion_tuft_btn', makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.005 * S, 2, 2.2), matPiping);
        tuftBtn.position.set(0, cushY + L.cushionThick * 0.48, 0.010 * S);
        animGroup.add(piping, tuftBtn);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tiePts = [
                [sx * (cushW * 0.42), cushY, -cushD * 0.42],
                [sx * (L.seatW * 0.405), cushY + 0.006 * S, stileBaseZ - 0.006 * S],
                [sx * (L.seatW * 0.42), cushY - 0.016 * S, stileBaseZ - 0.024 * S]
            ];
            const tie = makeMesh(
                `chair_cushion_tie_${tag}`,
                makeTaperedTube(tiePts, [0.006 * S, 0.0065 * S, 0.005 * S], 8, 6, { profile: 'strap', aspect: 1.8, capEnds: true }),
                matPiping
            );
            animGroup.add(tie);
        }
    }

    // 7. Optional Structure Knob 2: Swept Bentwood Cafe Armrests + Sculpted Arm Pads
    if (hasArmrests) {
        const armY = L.seatPanY + 0.185 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armX = sx * (L.seatW * 0.455);
            const armPts = [
                [sx * (L.seatW * 0.415), armY + 0.022 * S, stileBaseZ - 0.045 * S],
                [armX, armY + 0.012 * S, -L.seatD * 0.14],
                [armX, armY, L.seatD * 0.24],
                [armX - sx * 0.008 * S, armY - 0.075 * S, L.seatD * 0.34],
                [sx * (L.seatW * 0.41), L.seatPanY - 0.010 * S, L.seatD * 0.34]
            ];
            const armTube = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                makeTaperedTube(armPts, [L.rArm, L.rArm * 1.05, L.rArm * 1.05, L.rArm * 0.95, L.rArm], 16, 10, { capEnds: true }),
                matFrame
            ));
            const armPad = makeMesh(
                `chair_arm_pad_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.020 * S, 0.21 * S, 0.008 * S, 2, 2.3)),
                matWood
            );
            armPad.position.set(armX, armY + 0.014 * S, 0.03 * S);
            const armCollar = makeMesh(
                `chair_arm_collar_${tag}`,
                makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5),
                matBrass
            );
            armCollar.position.set(sx * (L.seatW * 0.41), L.seatPanY + 0.004 * S, L.seatD * 0.34);
            animGroup.add(armTube, armPad, armCollar);
        }
    }

    // 8. Standard Seating Socket & Dual Analytical Colliders (L-Shaped Seat + Angled Backrest)
    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addAutoCollider(baseColliderNodes, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_chair_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatPanY + L.backTopY) * 0.5, (stileBaseZ + stileTopZ) * 0.5],
        rot: [L.backTiltRad, 0, 0],
        halfExtents: [L.seatW * 0.46, (L.backTopY - L.seatPanY) * 0.52, 0.045 * S],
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
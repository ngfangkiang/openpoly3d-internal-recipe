// Asset: armchair_leather_tufted | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'armchair_leather_tufted',
    name: 'Tufted Leather Armchair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'living_room', 'study_chair'],
    sceneTags: ['armchair', 'chair', 'leather', 'tufted', 'chesterfield', 'furniture', 'interior', 'lounge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cognac_leather', options: ['cognac_leather', 'oxblood_chesterfield', 'emerald_club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.84, max: 1.12, step: 0.04 },
        hasWingback: { type: 'boolean', group: 'structure', default: true },
        hasThrowPillow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cognac Wingback Club', values: { colorway: 'cognac_leather', accentColor: '', seatWidth: 0.96, hasWingback: true, hasThrowPillow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oxblood Tub', values: { colorway: 'oxblood_chesterfield', accentColor: '', seatWidth: 0.84, hasWingback: false, hasThrowPillow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Emerald Chesterfield', values: { colorway: 'emerald_club', accentColor: '', seatWidth: 1.12, hasWingback: true, hasThrowPillow: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Fireside Lounge Night', values: { colorway: 'oxblood_chesterfield', accentColor: '#FF9E2C', seatWidth: 1.00, hasWingback: true, hasThrowPillow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Back Emerald Lounge', values: { colorway: 'emerald_club', accentColor: '#FFD166', seatWidth: 0.92, hasWingback: false, hasThrowPillow: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ottoman_leather_tufted', 'side_table_walnut_brass', 'floor_lamp_reading_brass', 'bookshelf_mahogany_study'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cognac_leather', 'oxblood_chesterfield', 'emerald_club'], 'cognac_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.84, 1.12, 0.96);
    const hasWingback = options.hasWingback !== undefined ? Boolean(options.hasWingback) : true;
    const hasThrowPillow = options.hasThrowPillow !== undefined ? Boolean(options.hasThrowPillow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasWingback, hasThrowPillow, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cognac_leather: { leather: '#8C4A27', leatherDark: '#633118', wood: '#5A361E', brass: '#D4A24C', fabric: '#E5D5BE', throwCloth: '#3B5949', glow: '#FF9E2C' },
        oxblood_chesterfield: { leather: '#6B242B', leatherDark: '#47151A', wood: '#3D2418', brass: '#D6AA56', fabric: '#D9C5A7', throwCloth: '#5B4636', glow: '#FF8A3D' },
        emerald_club: { leather: '#245243', leatherDark: '#17382D', wood: '#523420', brass: '#DCBA64', fabric: '#E8DFCF', throwCloth: '#A86234', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.cognac_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chairW: seatWidth * S,
        chairD: 0.88 * S,
        legH: 0.17 * S,
        baseFrameH: 0.11 * S,
        seatDeckH: 0.04 * S,
        cushionH: 0.145 * S,
        seatTopY: 0.45 * S,
        armW: 0.165 * S,
        armScrollY: 0.605 * S,
        rScroll: 0.092 * S,
        armScrollLen: 0.72 * S,
        backH: (hasWingback ? 0.56 : 0.48) * S,
        backThick: 0.165 * S,
        rCrest: 0.072 * S,
        rLegTop: 0.036 * S,
        rLegBot: 0.019 * S,
        rStud: 0.0085 * S,
        rTuft: 0.016 * S,
        rPiping: 0.009 * S
    });

    const innerW = L.chairW - L.armW * 2 + 0.02 * S;
    const frameW = L.chairW - 0.04 * S;
    const frameD = L.chairD - 0.08 * S;
    const baseFrameY = L.legH + L.baseFrameH * 0.5;
    const seatDeckY = L.legH + L.baseFrameH + L.seatDeckH * 0.5 - 0.008 * S;
    const seatCushionY = L.seatTopY - L.cushionH * 0.5;
    const smoothVal = roleProfile.smoothness || 2.3;

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'leather', normalScale: 0.55,
        clearcoat: 0.14, clearcoatRoughness: 0.46, aoMode: 'warm'
    });
    const matLeatherDark = makeMat('mat_chair_leather_dark', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'leather', normalScale: 0.50, aoMode: 'warm'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFabric = makeMat('mat_chair_pillow', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.60, aoMode: 'warm'
    });
    const matThrow = makeMat('mat_chair_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B862';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D07E';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHESTERFIELD', w * 0.5, h * 0.42, w - 34);
        ctx.font = '15px sans-serif';
        ctx.fillStyle = '#D4A857';
        ctx.fillText('HAND-TUFTED · EST. 1892', w * 0.5, h * 0.72, w - 34);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cognac_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_leather_dark) matByName.mat_chair_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.fabric);
        if (matByName.mat_chair_throw) matByName.mat_chair_throw.color.set(p.throwCloth);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.12);
            setNightEmissive(matByName.mat_chair_glow, g, 1.40);
        }
    });

    // 1. Hardwood Base Frame, Turned Legs, Brass Ferrules & Stretchers
    const baseFrame = markNamedPart(makeMesh(
        'chair_base_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(frameW, L.baseFrameH, frameD, 0.018 * S, 2, smoothVal)),
        matWood
    ));
    baseFrame.position.set(0, baseFrameY, 0);
    animGroup.add(baseFrame);

    const baseTrimFront = makeMesh('chair_base_trim_front', makeRoundedBox(frameW - 0.06 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    baseTrimFront.position.set(0, L.legH + 0.022 * S, frameD * 0.5 + 0.003 * S);
    const baseTrimBack = makeMesh('chair_base_trim_back', makeRoundedBox(frameW - 0.06 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    baseTrimBack.position.set(0, L.legH + 0.022 * S, -frameD * 0.5 - 0.003 * S);
    const ambientStrip = markNamedPart(makeMesh('chair_ambient_strip', makeRoundedBox(frameW * 0.62, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false));
    ambientStrip.position.set(0, L.legH - 0.002 * S, frameD * 0.5 - 0.04 * S);
    animGroup.add(baseTrimFront, baseTrimBack, ambientStrip);

    const legProfile = [
        [0, 0],
        [L.rLegBot * 0.92, 0],
        [L.rLegBot, 0.032 * S],
        [L.rLegBot * 1.18, 0.055 * S],
        [L.rLegTop * 0.82, 0.085 * S],
        [L.rLegTop * 1.08, 0.125 * S],
        [L.rLegTop, L.legH + 0.024 * S],
        [0, L.legH + 0.024 * S]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.96, 0],
        [L.rLegBot * 1.06, 0.038 * S],
        [L.rLegBot * 1.12, 0.046 * S],
        [0, 0.046 * S]
    ], 12);

    const legOffX = frameW * 0.5 - 0.075 * S;
    const legOffZ = frameD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOffX;
            const lz = sz * legOffZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `chair_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, 0.082 * S, -legOffZ],
            [sx * legOffX, 0.082 * S, legOffZ],
            0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_center',
        [-legOffX, 0.082 * S, -0.02 * S],
        [legOffX, 0.082 * S, -0.02 * S],
        0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Upholstered Seat Deck, Plump Seat Cushion & Leather Piping
    const seatDeck = markNamedPart(makeMesh(
        'chair_seat_deck',
        makeRoundedBox(frameW - 0.02 * S, L.seatDeckH, frameD - 0.02 * S, 0.016 * S, 2, smoothVal),
        matLeatherDark
    ));
    seatDeck.position.set(0, seatDeckY, 0.01 * S);
    animGroup.add(seatDeck);

    const cushionD = L.chairD - 0.22 * S;
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(innerW, L.cushionH, cushionD, 0.062 * S, 3, 2.2),
        matLeather
    ));
    seatCushion.position.set(0, seatCushionY, 0.08 * S);
    animGroup.add(seatCushion);

    const pipeHw = innerW * 0.475;
    const pipeHd = cushionD * 0.465;
    const pipeLoop = [
        [-pipeHw, 0, -pipeHd], [0, 0, -pipeHd - 0.008 * S], [pipeHw, 0, -pipeHd],
        [pipeHw + 0.006 * S, 0, 0], [pipeHw, 0, pipeHd],
        [0, 0, pipeHd + 0.010 * S], [-pipeHw, 0, pipeHd], [-pipeHw - 0.006 * S, 0, 0]
    ];
    const seatPipeTop = makeMesh('chair_seat_piping_top', makeTaperedTube(pipeLoop, L.rPiping, 24, 6, { closed: true }), matLeatherDark);
    seatPipeTop.position.set(0, L.seatTopY - 0.016 * S, 0.08 * S);
    const seatPipeBot = makeMesh('chair_seat_piping_bot', makeTaperedTube(pipeLoop, L.rPiping, 24, 6, { closed: true }), matLeatherDark);
    seatPipeBot.position.set(0, seatCushionY - L.cushionH * 0.36, 0.08 * S);
    animGroup.add(seatPipeTop, seatPipeBot);

    // 3. Sculpted Chesterfield Rolled Armrests & Brass Nailhead Studs
    const armBodyH = L.armScrollY - (L.legH + L.baseFrameH) + 0.018 * S;
    const armBodyY = (L.legH + L.baseFrameH - 0.012 * S) + armBodyH * 0.5;
    const armScrollGeo = makeLatheProfile([
        [0, -L.armScrollLen * 0.5],
        [L.rScroll * 0.88, -L.armScrollLen * 0.5],
        [L.rScroll, -L.armScrollLen * 0.42],
        [L.rScroll * 1.03, 0],
        [L.rScroll, L.armScrollLen * 0.42],
        [L.rScroll * 0.88, L.armScrollLen * 0.5],
        [0, L.armScrollLen * 0.5]
    ], 14);
    const armCapGeo = makeLatheProfile([
        [0, 0],
        [L.rScroll * 0.84, 0],
        [L.rScroll * 0.86, 0.014 * S],
        [L.rScroll * 0.65, 0.022 * S],
        [0, 0.024 * S]
    ], 14);
    const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.chairW * 0.5 - L.armW * 0.5);
        const scrollX = sgn * (L.chairW * 0.5 - L.armW * 0.44);

        const armBody = markNamedPart(makeMesh(
            `chair_arm_body_${tag}`,
            makeRoundedBox(L.armW, armBodyH, L.armScrollLen - 0.02 * S, 0.036 * S, 2, smoothVal),
            matLeather
        ));
        armBody.position.set(armX, armBodyY, 0.02 * S);

        const armScroll = markNamedPart(makeMesh(`chair_arm_scroll_${tag}`, armScrollGeo, matLeather));
        armScroll.rotation.x = Math.PI * 0.5;
        armScroll.position.set(scrollX, L.armScrollY, 0.02 * S);

        const armCap = makeMesh(`chair_arm_front_cap_${tag}`, armCapGeo, matLeatherDark);
        armCap.rotation.x = Math.PI * 0.5;
        armCap.position.set(scrollX, L.armScrollY, 0.02 * S + L.armScrollLen * 0.5 - 0.008 * S);

        const armFrontPanel = makeMesh(
            `chair_arm_front_trim_${tag}`,
            makeRoundedBox(L.armW * 0.78, armBodyH * 0.86, 0.026 * S, 0.010 * S, 2, 2.4),
            matLeatherDark
        );
        armFrontPanel.position.set(armX, armBodyY - 0.008 * S, 0.02 * S + (L.armScrollLen - 0.02 * S) * 0.5 - 0.006 * S);
        animGroup.add(armBody, armScroll, armCap, armFrontPanel);

        // 5 brass nailhead studs curving along the front of each rolled scroll
        for (let i = 0; i < 5; i++) {
            const ang = (-0.55 + i * 0.275) * Math.PI;
            const st = makeMesh(`chair_stud_${tag}_${i}`, studGeo, matBrass, false);
            st.position.set(
                scrollX + Math.sin(ang) * L.rScroll * 0.72,
                L.armScrollY + Math.cos(ang) * L.rScroll * 0.72,
                0.02 * S + L.armScrollLen * 0.5 + 0.009 * S
            );
            animGroup.add(st);
        }
    }
    armScrollGeo.dispose();
    armCapGeo.dispose();

    // 4. Reclined Diamond-Tufted Backrest, Crest Roll, Rear Panel & Brass Plaque
    const backGroup = makeGroup('chair_backrest_group');
    backGroup.position.set(0, L.seatTopY - 0.08 * S, -L.chairD * 0.5 + 0.145 * S);
    backGroup.rotation.x = -0.16;
    animGroup.add(backGroup);

    const backW = L.chairW - 0.06 * S;
    const backFrame = markNamedPart(makeMesh(
        'chair_back_frame',
        makeRoundedBox(backW, L.backH, L.backThick, 0.056 * S, 3, 2.2),
        matLeather
    ));
    backFrame.position.set(0, L.backH * 0.5, 0);
    backGroup.add(backFrame);

    const crestHalfW = backW * 0.49;
    const crestGeo = makeLatheProfile([
        [0, -crestHalfW],
        [L.rCrest * 0.85, -crestHalfW],
        [L.rCrest, -crestHalfW * 0.86],
        [L.rCrest * 1.12, 0],
        [L.rCrest, crestHalfW * 0.86],
        [L.rCrest * 0.85, crestHalfW],
        [0, crestHalfW]
    ], 14);
    const crestRoll = markNamedPart(makeMesh('chair_back_crest_roll', crestGeo, matLeather));
    crestRoll.rotation.z = -Math.PI * 0.5;
    crestRoll.position.set(0, L.backH - 0.01 * S, 0.012 * S);
    backGroup.add(crestRoll);
    crestGeo.dispose();

    // Diamond-tufted backrest buttons (3-2-2 stagger) + sculpted diamond pleat cords
    const tuftGeo = makeLatheProfile([
        [0, 0], [L.rTuft, 0.004 * S], [L.rTuft * 0.92, 0.015 * S], [0, 0.019 * S]
    ], 10);
    const tuftZ = L.backThick * 0.5 - 0.006 * S;
    const rowYTop = L.backH * 0.74;
    const rowYMid = L.backH * 0.52;
    const rowYBot = L.backH * 0.30;
    const tuftSpanX = backW * 0.28;
    const tuftCoords = [
        [-tuftSpanX, rowYTop], [0, rowYTop], [tuftSpanX, rowYTop],
        [-tuftSpanX * 0.5, rowYMid], [tuftSpanX * 0.5, rowYMid],
        [-tuftSpanX, rowYBot], [tuftSpanX, rowYBot]
    ];
    for (const [idx, [tx, ty]] of tuftCoords.entries()) {
        const btn = makeMesh(`chair_tuft_btn_${idx}`, tuftGeo, matLeatherDark);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(tx, ty, tuftZ);
        backGroup.add(btn);
    }
    tuftGeo.dispose();

    const pleatPairs = [
        [0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [4, 6]
    ];
    for (const [idx, [a, b]] of pleatPairs.entries()) {
        const [ax, ay] = tuftCoords[a];
        const [bx, by] = tuftCoords[b];
        const mx = (ax + bx) * 0.5;
        const my = (ay + by) * 0.5;
        const pleat = makeMesh(
            `chair_tuft_pleat_${idx}`,
            makeTaperedTube([[ax, ay, tuftZ + 0.002 * S], [mx, my, tuftZ + 0.007 * S], [bx, by, tuftZ + 0.002 * S]], 0.006 * S, 8, 5),
            matLeatherDark, false
        );
        backGroup.add(pleat);
    }

    // Recessed rear upholstery panel + brass maker's plaque (eliminates blank back view)
    const backRearPanel = markNamedPart(makeMesh(
        'chair_back_rear_panel',
        makeRecessedPanel(backW - 0.12 * S, L.backH - 0.14 * S, 0.036 * S, 0.030 * S, 0.016 * S, 0.008 * S, { face: '-z' }),
        matLeatherDark
    ));
    backRearPanel.position.set(0, L.backH * 0.48, -L.backThick * 0.5 + 0.008 * S);
    backGroup.add(backRearPanel);

    const rearPlaque = markNamedPart(makeMesh(
        'chair_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(rearPlaque, backRearPanel, '-z', 0.002 * S, [0, L.backH * 0.28, 0], backGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.132 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    // 5. Optional Sculpted Wingback Side Cheeks
    if (hasWingback) {
        const wingPts = [
            [0.01 * S, L.backH * 0.18],
            [0.14 * S, L.backH * 0.24],
            [0.19 * S, L.backH * 0.52],
            [0.16 * S, L.backH * 0.82],
            [0.08 * S, L.backH * 0.96],
            [-0.02 * S, L.backH * 0.94],
            [-0.02 * S, L.backH * 0.18]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.058 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingX = sgn * (backW * 0.5 - 0.026 * S);
            const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matLeather));
            wing.position.set(wingX, 0, L.backThick * 0.28);
            backGroup.add(wing);

            for (let i = 0; i < 3; i++) {
                const t = i / 2;
                const st = makeMesh(`chair_wing_stud_${tag}_${i}`, studGeo, matBrass, false);
                st.position.set(
                    wingX + sgn * 0.010 * S,
                    L.backH * (0.36 + t * 0.42),
                    L.backThick * 0.28 + (0.175 - t * 0.03) * S
                );
                backGroup.add(st);
            }
        }
        wingGeo.dispose();
    }
    studGeo.dispose();

    // 6. Optional Cozy Asymmetric Throw Pillow & Draped Armrest Blanket
    if (hasThrowPillow) {
        const pillowGroup = makeGroup('chair_throw_pillow_group');
        pillowGroup.position.set(-innerW * 0.21, L.seatTopY + 0.132 * S, -0.05 * S);
        pillowGroup.rotation.set(-0.28, 0.34, 0.09);
        animGroup.add(pillowGroup);

        const pillow = markNamedPart(makeMesh(
            'chair_throw_pillow',
            makeRoundedBox(0.32 * S, 0.28 * S, 0.105 * S, 0.048 * S, 3, 2.2),
            matFabric
        ));
        const pBtn = makeMesh('chair_pillow_button', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
        pBtn.scale.set(1, 1, 0.55);
        pBtn.position.set(0, 0, 0.048 * S);
        pillowGroup.add(pillow, pBtn);

        // Conformed woven throw draped cleanly over the left rolled armrest
        const scrollX = L.chairW * 0.5 - L.armW * 0.44;
        const rDrape = L.rScroll + 0.012 * S;
        const drapePts = [
            [scrollX - rDrape * 0.92, L.armScrollY - 0.12 * S, 0.04 * S],
            [scrollX - rDrape * 0.88, L.armScrollY + 0.02 * S, 0.04 * S],
            [scrollX - rDrape * 0.55, L.armScrollY + rDrape * 0.88, 0.04 * S],
            [scrollX, L.armScrollY + rDrape * 1.02, 0.04 * S],
            [scrollX + rDrape * 0.55, L.armScrollY + rDrape * 0.88, 0.04 * S],
            [scrollX + rDrape * 0.96, L.armScrollY - 0.02 * S, 0.04 * S],
            [scrollX + rDrape * 1.02, L.armScrollY - 0.22 * S, 0.04 * S]
        ];
        const drapedThrow = markNamedPart(makeMesh(
            'chair_draped_throw',
            makeTaperedTube(drapePts, 0.016 * S, 20, 8, { profile: 'strap', aspect: 11.5, widthHint: [0, 0, 1] }),
            matThrow
        ));
        animGroup.add(drapedThrow);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.06 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-(L.chairW * 0.5 - L.armW * 0.44), L.armScrollY + L.rScroll, 0.20 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([baseFrame, seatDeck, seatCushion], { name: 'col_chair_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
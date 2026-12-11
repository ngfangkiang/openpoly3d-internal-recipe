// Asset: card_stone_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m modular card-kingdom stone wall with recessed heraldic card-suit plaque,
// 3-tier dado/shaft/cornice masonry, rear stonework detail, and optional wall lanterns.

export const meta = {
    id: 'card_stone_wall',
    name: 'Card Stone Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'heraldic_card_motif'],
    sceneTags: ['card', 'stone', 'wall', 'modular', 'dungeon', 'castle', 'heraldry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_spade', options: ['royal_spade', 'crimson_heart', 'gilded_diamond', 'emerald_club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'coping_flat', 'gothic_finial'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Spade Battlement', values: { colorway: 'royal_spade', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Coping Wall', values: { colorway: 'royal_spade', accentColor: '', wallHeight: 2.4, topTrimStyle: 'coping_flat', hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Gilded Spire Wall', values: { colorway: 'gilded_diamond', accentColor: '', wallHeight: 3.6, topTrimStyle: 'gothic_finial', hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Crimson Heart Night', values: { colorway: 'crimson_heart', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'battlement', hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Club Finial', values: { colorway: 'emerald_club', accentColor: '#3FB950', wallHeight: 2.8, topTrimStyle: 'gothic_finial', hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['card_arch_gate_wall', 'card_corner_pillar', 'card_stone_floor_tile', 'card_banner_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_spade', 'crimson_heart', 'gilded_diamond', 'emerald_club'], 'royal_spade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'coping_flat', 'gothic_finial'], 'battlement');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_spade: { stone: '#767E8A', trim: '#4F5763', plaque: '#F5EFE2', suit: '#262C36', brass: '#D4A24C', iron: '#353C46', glow: '#FF9E2C', suitGlyph: '\u2660', rank: 'A' },
        crimson_heart: { stone: '#8A7B78', trim: '#5B4E4C', plaque: '#FFF5EA', suit: '#C93B4B', brass: '#D8A64E', iron: '#383840', glow: '#FF9E2C', suitGlyph: '\u2665', rank: 'Q' },
        gilded_diamond: { stone: '#B9A484', trim: '#877358', plaque: '#FFF7E8', suit: '#C93B4B', brass: '#E0B256', iron: '#3D3B38', glow: '#FFD166', suitGlyph: '\u2666', rank: 'K' },
        emerald_club: { stone: '#68766E', trim: '#46524B', plaque: '#F2F4EC', suit: '#263830', brass: '#CFA254', iron: '#2F363B', glow: '#3FB950', suitGlyph: '\u2663', rank: 'J' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_spade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        shaftH: wallHeight - 0.44 - 0.22,
        pilasterX: 0.82,
        pilasterW: 0.18,
        pilasterD: 0.40,
        nicheW: 0.96,
        nicheH: Math.min(1.52, (wallHeight - 0.44 - 0.22) * 0.70),
        nicheY: 0.44 + (wallHeight - 0.44 - 0.22) * 0.50,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matPlaque = makeMat('mat_card_plaque', 'secondary_trim', {
        color: pal.plaque, roughness: 0.56, metalness: 0.04
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const cardDecalMat = makeCanvasDecal('mat_card_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 22;
        ctx.fillStyle = pal.plaque;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);

        ctx.strokeStyle = pal.suit;
        ctx.lineWidth = 4;
        ctx.strokeRect(pad + 26, pad + 26, w - (pad + 26) * 2, h - (pad + 26) * 2);

        ctx.fillStyle = pal.suit;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 210px Georgia, serif';
        ctx.fillText(pal.suitGlyph, w * 0.5, h * 0.52, w * 0.62);

        ctx.font = 'bold 64px Georgia, serif';
        ctx.fillText(pal.rank, pad + 64, pad + 76, 80);
        ctx.fillText(pal.rank, w - pad - 64, h - pad - 74, 80);

        ctx.font = 'bold 48px Georgia, serif';
        ctx.fillText(pal.suitGlyph, pad + 64, pad + 132, 70);
        ctx.fillText(pal.suitGlyph, w - pad - 64, h - pad - 130, 70);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_spade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_card_plaque) matByName.mat_card_plaque.color.set(p.plaque);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Massing (Flat X mating faces, zero overlap)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.048, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Subtle front & back plinth molding lips (inset strictly within |x| <= 0.996)
    const lipGeo = makeRoundedBox(L.wallW - 0.012, 0.06, 0.028, 0.008, 1, L.smooth);
    for (const [tag, zSgn] of [['f', 1], ['b', -1]]) {
        const lip = makeMesh(`wall_plinth_lip_${tag}`, lipGeo, matStone);
        lip.position.set(0, L.dadoH + 0.03, zSgn * (L.wallD * 0.5 + 0.010));
        animGroup.add(lip);
    }
    lipGeo.dispose();

    // 2. Flanking Architectural Pilasters (inboard of x = ±0.91m for seamless 2m tiling)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.12, L.pilasterD, 0.014, 2, L.smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.06, L.pilasterD + 0.032, 0.010, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pil);

        const capTop = makeMesh(`pilaster_cap_${tag}`, pilasterCapGeo, matStone);
        capTop.position.set(px, L.wallH - L.corniceH - 0.03, 0);
        animGroup.add(capTop);

        const capBot = makeMesh(`pilaster_base_${tag}`, pilasterCapGeo, matStone);
        capBot.position.set(px, L.dadoH + 0.03, 0);
        animGroup.add(capBot);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // 3. Front Recessed Card-Crest Niche, Heraldic Plaque & Decal
    const nicheFrameD = 0.088;
    const nicheFrameF = markNamedPart(makeMesh(
        'card_niche_frame_f',
        makeRecessedPanel(L.nicheW, L.nicheH, nicheFrameD, 0.075, 0.048, 0.010),
        matTrim
    ));
    nicheFrameF.position.set(0, L.nicheY, L.wallD * 0.5 + nicheFrameD * 0.5 - 0.012);
    animGroup.add(nicheFrameF);

    const cardW = L.nicheW - 0.22;
    const cardH = L.nicheH - 0.20;
    const cardPlaqueF = markNamedPart(makeMesh(
        'card_plaque_slab_f',
        bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, 0.036, 0.012, 2, L.smooth)),
        matPlaque
    ));
    cardPlaqueF.position.set(0, L.nicheY, L.wallD * 0.5 + 0.040);
    animGroup.add(cardPlaqueF);

    mountSurfaceDecal('card_emblem_decal_f', cardPlaqueF, cardDecalMat, [cardW * 0.90, cardH * 0.92], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Brass corner rivets on front card plaque
    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [
        [-cardW * 0.42, cardH * 0.43], [cardW * 0.42, cardH * 0.43],
        [-cardW * 0.42, -cardH * 0.43], [cardW * 0.42, -cardH * 0.43]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`card_brass_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetCoords[i][0], L.nicheY + rivetCoords[i][1], L.wallD * 0.5 + 0.062);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Sculpted keystone crown above front & rear niches
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.065, -0.09], [-0.065, -0.09]],
        0.092, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystoneF = markNamedPart(makeMesh('card_keystone_f', keystoneGeo, matBrass));
    keystoneF.position.set(0, L.nicheY + L.nicheH * 0.5 + 0.02, L.wallD * 0.5 + 0.044);
    animGroup.add(keystoneF);

    // 4. Rear Architectural Relief (Intentional back_34 polish)
    const rearNicheB = markNamedPart(makeMesh(
        'rear_niche_frame_b',
        makeRecessedPanel(L.nicheW * 0.92, L.nicheH * 0.88, 0.068, 0.070, 0.036, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearNicheB.position.set(0, L.nicheY, -(L.wallD * 0.5 + 0.022));
    animGroup.add(rearNicheB);

    const keystoneB = makeMesh('rear_keystone_b', keystoneGeo, matStone);
    keystoneB.position.set(0, L.nicheY + L.nicheH * 0.44 + 0.02, -(L.wallD * 0.5 + 0.032));
    animGroup.add(keystoneB);
    keystoneGeo.dispose();

    // 5. Anti-Tiling Protruding Ashlar Stone Blocks (front & back, strictly inboard of x = ±0.85m)
    const ashlarSpecs = [
        [-0.60, L.dadoH + L.shaftH * 0.22, 1, 0.22, 0.13],
        [0.58, L.dadoH + L.shaftH * 0.78, 1, 0.24, 0.12],
        [-0.58, L.dadoH + L.shaftH * 0.74, 1, 0.18, 0.11],
        [0.60, L.dadoH + L.shaftH * 0.28, 1, 0.20, 0.12],
        [-0.56, L.dadoH + L.shaftH * 0.30, -1, 0.24, 0.13],
        [0.56, L.dadoH + L.shaftH * 0.70, -1, 0.22, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.032, 0.008, 1, L.smooth)),
            i % 2 === 0 ? matTrim : matStone
        );
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.008));
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }

    // 6. Top Crown / Battlement / Gothic Finial Structure Knob
    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, L.wallD + 0.028, 0.016, 2, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.06, L.wallD + 0.056, 0.012, 1, L.smooth));
        for (const [idx, mx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const m = markNamedPart(makeMesh(`wall_merlon_${idx}`, merlonGeo, matStone));
            m.position.set(mx, L.wallH + 0.14, 0);
            const mc = makeMesh(`wall_merlon_cap_${idx}`, merlonCapGeo, matTrim);
            mc.position.set(mx, L.wallH + 0.30, 0);
            animGroup.add(m, mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'gothic_finial') {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.10, L.wallD + 0.044, 0.014, 1, L.smooth));
        const coping = markNamedPart(makeMesh('wall_gothic_coping', copingGeo, matStone));
        coping.position.set(0, L.wallH + 0.05, 0);
        animGroup.add(coping);
        copingGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.34], [0.11, 0.08], [0.08, 0], [-0.08, 0], [-0.11, 0.08]],
            0.14, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(0.055, 0));
        for (const [idx, fx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
            const spire = markNamedPart(makeMesh(`wall_finial_spire_${idx}`, spireGeo, matTrim));
            spire.position.set(fx, L.wallH + 0.09, 0);
            const orb = makeMesh(`wall_finial_orb_${idx}`, orbGeo, matBrass);
            orb.position.set(fx, L.wallH + 0.45, 0);
            animGroup.add(spire, orb);
        }
        spireGeo.dispose();
        orbGeo.dispose();
    } else {
        const flatCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60, 0.09, L.wallD + 0.036, 0.014, 1, L.smooth));
        for (const [idx, cx] of [[1, -0.64], [2, 0.0], [3, 0.64]]) {
            const slab = markNamedPart(makeMesh(`wall_coping_slab_${idx}`, flatCopingGeo, matStone));
            slab.position.set(cx, L.wallH + 0.045, 0);
            animGroup.add(slab);
        }
        flatCopingGeo.dispose();
    }

    // 7. Optional Twin Wrought-Iron Wall Lanterns (Structure Toggle)
    if (hasLanterns) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.20, 0.028, 0.008, 1, L.smooth));
        const armGeo = makeRoundedBox(0.036, 0.036, 0.16, 0.006, 1, L.smooth);
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.088, 0.09, 4)));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, L.smooth));

        const lanternY = L.dadoH + L.shaftH * 0.64;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.pilasterX;
            const zFace = L.pilasterD * 0.5;

            const plate = makeMesh(`lantern_plate_${tag}`, plateGeo, matIron);
            plate.position.set(lx, lanternY, zFace + 0.008);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, lanternY + 0.05, zFace + 0.082);

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            cap.position.set(lx, lanternY + 0.01, zFace + 0.145);
            cap.rotation.y = Math.PI * 0.25;

            const glow = markNamedPart(makeMesh(`lantern_glow_${tag}`, coreGeo, matGlow, false));
            glow.position.set(lx, lanternY - 0.075, zFace + 0.145);

            const base = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            base.position.set(lx, lanternY - 0.135, zFace + 0.145);

            animGroup.add(plate, arm, cap, glow, base);
        }
        plateGeo.dispose();
        armGeo.dispose();
        capGeo.dispose();
        coreGeo.dispose();
        baseGeo.dispose();
    }

    // 8. Modular 2.000m Snap Sockets & Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheY, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_card_stone_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
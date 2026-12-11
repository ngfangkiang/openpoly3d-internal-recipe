// Asset: museum_gallery_bench | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Sculpted museum gallery bench with wainscoted plinth, tufted upholstery, optional bolster divider & cove lighting

export const meta = {
    id: 'museum_gallery_bench',
    name: 'Museum Gallery Bench',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'gallery_fixture', 'surface_placement'],
    sceneTags: ['bench', 'museum', 'gallery', 'furniture', 'seating', 'royal_curator_gilded', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_velvet', options: ['mahogany_velvet', 'marble_obsidian', 'oak_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.30, max: 2.30, step: 0.25 },
        hasBolsterDivider: { type: 'boolean', group: 'structure', default: true },
        hasFloorLighting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Mahogany Velvet',
            values: { colorway: 'mahogany_velvet', accentColor: '', widthSpan: 1.80, hasBolsterDivider: true, hasFloorLighting: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oak Gallery',
            values: { colorway: 'oak_linen', accentColor: '', widthSpan: 1.30, hasBolsterDivider: false, hasFloorLighting: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Marble Obsidian',
            values: { colorway: 'marble_obsidian', accentColor: '', widthSpan: 2.30, hasBolsterDivider: true, hasFloorLighting: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Cove Glow',
            values: { colorway: 'mahogany_velvet', accentColor: '#FF9E2C', widthSpan: 1.80, hasBolsterDivider: false, hasFloorLighting: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Daylight Linen Wing',
            values: { colorway: 'oak_linen', accentColor: '#7CE2FF', widthSpan: 2.05, hasBolsterDivider: true, hasFloorLighting: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['museum_vitrine_case', 'gallery_velvet_stanchion', 'curator_info_kiosk', 'classical_marble_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_velvet', 'marble_obsidian', 'oak_linen'], 'mahogany_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.30, 1.80);
    const hasBolsterDivider = options.hasBolsterDivider !== undefined ? Boolean(options.hasBolsterDivider) : true;
    const hasFloorLighting = options.hasFloorLighting !== undefined ? Boolean(options.hasFloorLighting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBolsterDivider, hasFloorLighting, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_velvet: {
            wood: '#6A3A22', trim: '#D4A24C', frame: '#2E2A28',
            cushion: '#7C2434', cushionAccent: '#5B1824', plaqueBg: '#231C16',
            glow: '#FF9E2C', microCushion: 'cloth_fold'
        },
        marble_obsidian: {
            wood: '#D6CFC2', trim: '#C9B07A', frame: '#363432',
            cushion: '#2B2E36', cushionAccent: '#1E2027', plaqueBg: '#1D1E22',
            glow: '#FFD27A', microCushion: 'leather'
        },
        oak_linen: {
            wood: '#A67A4E', trim: '#B4C0CC', frame: '#373D46',
            cushion: '#CFC5B2', cushionAccent: '#AFA48F', plaqueBg: '#262B32',
            glow: '#7CE2FF', microCushion: 'cloth_fold'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterSupport = widthSpan >= 2.00;
    const tuftCols = widthSpan >= 2.00 ? 5 : (widthSpan >= 1.55 ? 4 : 3);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.62 * S,
        seatTopY: 0.45 * S,
        cushionH: 0.115 * S,
        deckThick: 0.036 * S,
        apronH: 0.135 * S,
        apronThick: 0.044 * S,
        legInsetX: 0.11 * S,
        legInsetZ: 0.095 * S,
        stretcherY: 0.125 * S,
        rLegFoot: 0.024 * S,
        rLegTop: 0.038 * S,
        plaqueW: 0.24 * S,
        plaqueH: 0.072 * S,
        plaqueD: 0.014 * S,
        rBolster: 0.088 * S,
        bolsterLen: 0.46 * S,
        seatSlotX: widthSpan * 0.27 * S,
        hasCenterSupport: hasCenterSupport ? 1 : 0,
        tuftCols
    });

    const deckTopY = L.seatTopY - L.cushionH + 0.012 * S;
    const deckCenterY = deckTopY - L.deckThick * 0.5;
    const apronTopY = deckTopY - L.deckThick + 0.008 * S;
    const apronCenterY = apronTopY - L.apronH * 0.5;
    const legTopY = apronTopY - 0.012 * S;
    const legHalfX = L.benchW * 0.5 - L.legInsetX;
    const legHalfZ = L.benchD * 0.5 - L.legInsetZ;
    const apronSpanW = Math.max(0.40 * S, L.benchW - L.legInsetX * 2 - 0.04 * S);
    const apronSpanD = Math.max(0.24 * S, L.benchD - L.legInsetZ * 2 - 0.04 * S);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matWood = makeMat('mat_bench_wood', colorway === 'marble_obsidian' ? 'stone_mineral' : 'wood_natural', {
        color: pal.wood,
        roughness: colorway === 'marble_obsidian' ? 0.66 : 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: colorway === 'marble_obsidian' ? 'stone' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: pal.microCushion
    });
    const matCushionTrim = makeMat('mat_bench_cushion_trim', 'secondary_trim', {
        color: pal.cushionAccent,
        roughness: 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: pal.microCushion
    });
    const matGlow = makeMat('mat_bench_cove_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.max(6, Math.round(h * 0.045));
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        for (const rx of [36, w - 36]) {
            for (const ry of [36, h - 36]) {
                ctx.fillStyle = pal.trim;
                ctx.beginPath();
                ctx.arc(rx, ry, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = pal.trim;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.28)}px Georgia, serif`;
        ctx.fillText('GALLERY IV', w * 0.5, h * 0.40, w - 96);
        ctx.fillStyle = '#EAE0CC';
        ctx.font = `${Math.round(h * 0.14)}px Georgia, serif`;
        ctx.fillText('PERMANENT COLLECTION', w * 0.5, h * 0.68, w - 104);
    }, {
        width: 512, height: 256, roughness: 0.26, metalness: 0.45,
        transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.trim);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_cushion_trim) matByName.mat_bench_cushion_trim.color.set(p.cushionAccent);
        if (matByName.mat_bench_cove_glow) {
            matByName.mat_bench_cove_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_cove_glow, g, 0.20);
            setNightEmissive(matByName.mat_bench_cove_glow, g, 1.45);
        }
        if (matByName.mat_bench_plaque_decal) {
            setNightEmissive(matByName.mat_bench_plaque_decal, g, 0.35);
        }
    });

    // 1. Molded Seat Deck & Brass Perimeter Inlay
    const seatDeck = markNamedPart(makeMesh(
        'bench_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.deckThick, L.benchD, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    seatDeck.position.set(0, deckCenterY, 0);
    animGroup.add(seatDeck);

    const inlayThick = 0.010 * S;
    const inlayH = 0.012 * S;
    for (const sz of [-1, 1]) {
        const inlayFB = makeMesh(
            `bench_brass_inlay_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.benchW - 0.03 * S, inlayH, inlayThick, 0.003 * S, 1, 2.5),
            matBrass
        );
        inlayFB.position.set(0, deckCenterY, sz * (L.benchD * 0.5 - 0.002 * S));
        animGroup.add(inlayFB);
    }
    for (const sx of [-1, 1]) {
        const inlayLR = makeMesh(
            `bench_brass_inlay_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(inlayThick, inlayH, L.benchD - 0.03 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        inlayLR.position.set(sx * (L.benchW * 0.5 - 0.002 * S), deckCenterY, 0);
        animGroup.add(inlayLR);
    }

    // 2. Wainscoted 4-Sided Apron Frame (Front, Rear, Left, Right)
    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    apronFront.position.set(0, apronCenterY, legHalfZ);
    animGroup.add(apronFront);

    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, apronCenterY, -legHalfZ);
    animGroup.add(apronBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `bench_apron_side_${tag}`,
            makeRecessedPanel(L.apronThick, L.apronH, apronSpanD, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * legHalfX, apronCenterY, 0);
        animGroup.add(sideApron);
    }

    // 3. Turned Neoclassical Gallery Legs, Brass Sabot Ferrules & Corner Capitals
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot, 0],
        [L.rLegFoot * 1.08, 0.045 * S],
        [L.rLegFoot * 0.92, 0.065 * S],
        [L.rLegTop * 0.92, legTopY - 0.065 * S],
        [L.rLegTop * 1.12, legTopY - 0.042 * S],
        [L.rLegTop * 0.98, legTopY - 0.020 * S],
        [L.rLegTop, legTopY],
        [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot * 1.06, 0],
        [L.rLegFoot * 1.14, 0.052 * S],
        [L.rLegFoot * 0.98, 0.060 * S],
        [0, 0.060 * S]
    ], 12);
    const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.apronH + 0.012 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const brassCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop * 1.18, 0],
        [L.rLegTop * 1.24, 0.014 * S],
        [L.rLegTop * 1.18, 0.028 * S],
        [0, 0.028 * S]
    ], 12);

    const legXCoords = hasCenterSupport ? [-legHalfX, 0, legHalfX] : [-legHalfX, legHalfX];
    for (const [ix, lx] of legXCoords.entries()) {
        const xTag = hasCenterSupport ? (ix === 0 ? 'r' : (ix === 1 ? 'c' : 'l')) : (ix === 0 ? 'r' : 'l');
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * legHalfZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${xTag}_${zTag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bench_ferrule_${xTag}_${zTag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const collar = makeMesh(`bench_leg_collar_${xTag}_${zTag}`, brassCollarGeo, matBrass);
            collar.position.set(lx, legTopY - 0.058 * S, lz);
            animGroup.add(leg, fer, collar);

            if (xTag !== 'c') {
                const cap = makeMesh(`bench_corner_block_${xTag}_${zTag}`, capBlockGeo, matWood);
                cap.position.set(lx, apronCenterY, lz);
                animGroup.add(cap);
            }
        }
        makeStrutBetween(
            `bench_stretcher_side_${xTag}`,
            [lx, L.stretcherY, -legHalfZ],
            [lx, L.stretcherY, legHalfZ],
            0.017 * S,
            matFrame,
            { parent: animGroup, embed: 0.018 * S }
        );
    }

    // Continuous Longitudinal Center Stretcher & Decorative Brass Hub
    makeStrutBetween(
        'bench_stretcher_center',
        [-legHalfX, L.stretcherY, 0],
        [legHalfX, L.stretcherY, 0],
        0.019 * S,
        matFrame,
        { parent: animGroup, embed: 0.018 * S }
    );
    const hubGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.032 * S, -0.020 * S],
        [0.038 * S, 0],
        [0.032 * S, 0.020 * S],
        [0, 0.026 * S]
    ], 12);
    const hub = makeMesh('bench_stretcher_hub', hubGeo, matBrass);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(0, L.stretcherY, 0);
    animGroup.add(hub);

    legGeo.dispose();
    ferruleGeo.dispose();
    capBlockGeo.dispose();
    brassCollarGeo.dispose();
    hubGeo.dispose();

    // 4. Plump Tufted Velvet / Leather Cushion & Piping Trim
    const cushionW = L.benchW - 0.04 * S;
    const cushionD = L.benchD - 0.04 * S;
    const cushionCenterY = L.seatTopY - L.cushionH * 0.5;
    const cushion = markNamedPart(makeMesh(
        'bench_cushion_main',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.046 * S, 3, 2.2),
        matCushion
    ));
    cushion.position.set(0, cushionCenterY, 0);
    animGroup.add(cushion);

    const pipingBase = makeMesh(
        'bench_cushion_piping',
        makeRoundedBox(cushionW + 0.012 * S, 0.020 * S, cushionD + 0.012 * S, 0.010 * S, 2, 2.3),
        matCushionTrim
    );
    pipingBase.position.set(0, deckTopY + 0.008 * S, 0);
    animGroup.add(pipingBase);

    // Tufting Buttons (2 rows x tuftCols)
    const rTuft = 0.015 * S;
    const tuftGeo = makeLatheProfile([
        [0, 0],
        [rTuft * 1.12, 0.002 * S],
        [rTuft, 0.010 * S],
        [0, 0.014 * S]
    ], 10);
    const tuftRingGeo = makeLatheProfile([
        [0, 0],
        [rTuft * 1.38, 0],
        [rTuft * 1.28, 0.006 * S],
        [0, 0.006 * S]
    ], 10);
    const tuftSpanX = cushionW * 0.72;
    const tuftOffsetZ = cushionD * 0.22;
    for (let ci = 0; ci < tuftCols; ci++) {
        const u = tuftCols === 1 ? 0 : (ci / (tuftCols - 1) - 0.5);
        const tx = u * tuftSpanX;
        if (hasBolsterDivider && Math.abs(tx) < L.rBolster * 1.25) continue;
        for (const sz of [-1, 1]) {
            const tz = sz * tuftOffsetZ;
            const ring = makeMesh(`bench_tuft_ring_${ci}_${sz > 0 ? 'f' : 'b'}`, tuftRingGeo, matCushionTrim);
            ring.position.set(tx, L.seatTopY - 0.005 * S, tz);
            const btn = makeMesh(`bench_tuft_btn_${ci}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
            btn.position.set(tx, L.seatTopY - 0.003 * S, tz);
            animGroup.add(ring, btn);
        }
    }
    tuftGeo.dispose();
    tuftRingGeo.dispose();

    // 5. Optional Structure Knob: Sculpted Center Bolster Divider
    if (hasBolsterDivider) {
        const bolsterY = L.seatTopY + L.rBolster * 0.78;
        const halfBolster = L.bolsterLen * 0.5;
        const bolsterGeo = makeLatheProfile([
            [0, -halfBolster],
            [L.rBolster * 0.74, -halfBolster],
            [L.rBolster * 0.96, -halfBolster + 0.035 * S],
            [L.rBolster, -halfBolster * 0.35],
            [L.rBolster * 0.98, 0],
            [L.rBolster, halfBolster * 0.35],
            [L.rBolster * 0.96, halfBolster - 0.035 * S],
            [L.rBolster * 0.74, halfBolster],
            [0, halfBolster]
        ], 14);
        const bolster = markNamedPart(makeMesh('bench_bolster_divider', bolsterGeo, matCushion));
        bolster.rotation.x = Math.PI * 0.5;
        bolster.position.set(0, bolsterY, 0);
        animGroup.add(bolster);
        bolsterGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rBolster * 0.54, 0],
            [L.rBolster * 0.48, 0.014 * S],
            [0, 0.018 * S]
        ], 12);
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBolster * 1.45, 0.075 * S, 0.034 * S, 0.008 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const endCap = makeMesh(`bench_bolster_cap_${tag}`, capGeo, matBrass);
            endCap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            endCap.position.set(0, bolsterY, sz * (halfBolster - 0.003 * S));
            const cradle = makeMesh(`bench_bolster_cradle_${tag}`, cradleGeo, matBrass);
            cradle.position.set(0, L.seatTopY + 0.012 * S, sz * (halfBolster * 0.62));
            animGroup.add(endCap, cradle);
        }
        capGeo.dispose();
        cradleGeo.dispose();

        const centerBand = makeMesh(
            'bench_bolster_band',
            makeRoundedBox(L.rBolster * 2.04, L.rBolster * 1.92, 0.036 * S, 0.016 * S, 2, 2.2),
            matCushionTrim
        );
        centerBand.position.set(0, bolsterY, 0);
        animGroup.add(centerBand);
    }

    // 6. Optional Structure Knob: Under-Apron Architectural Cove Lighting & Brass Floor Guides
    if (hasFloorLighting) {
        const coveY = apronCenterY - L.apronH * 0.5 - 0.010 * S;
        const coveW = apronSpanW * 0.82;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const coveHousing = markNamedPart(makeMesh(
                `bench_cove_housing_${tag}`,
                makeRoundedBox(coveW, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.6),
                matFrame
            ));
            coveHousing.position.set(0, coveY, sz * (legHalfZ - 0.022 * S));
            const coveLed = makeMesh(
                `bench_cove_led_${tag}`,
                makeRoundedBox(coveW - 0.04 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6),
                matGlow,
                false
            );
            coveLed.position.set(0, coveY - 0.009 * S, sz * (legHalfZ - 0.022 * S));
            animGroup.add(coveHousing, coveLed);
        }

        const floorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, L.benchD - 0.08 * S, 0.004 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const plate = makeMesh(`bench_floor_guide_${sx > 0 ? 'l' : 'r'}`, floorPlateGeo, matFrame);
            plate.position.set(sx * legHalfX, 0.005 * S, 0);
            animGroup.add(plate);
        }
        floorPlateGeo.dispose();
    }

    // 7. Front Curator Brass Gallery Plaque (+Z) & Rear Inventory Tag (-Z)
    const plaqueFrame = markNamedPart(makeMesh(
        'bench_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal(
        'bench_plaque_decal',
        plaqueFrame,
        matPlaqueDecal,
        [L.plaqueW * 0.88, L.plaqueH * 0.80],
        { face: '+z', surfaceOffset: 0.0045, parent: animGroup }
    );

    const rearTag = makeMesh(
        'bench_rear_inventory_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(rearTag, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);

    // 8. Seating Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.seatSlotX, L.seatTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.seatSlotX, L.seatTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
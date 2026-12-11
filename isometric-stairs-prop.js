// Asset: isometric_stairs_prop | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked isometric modular staircase with stepped timber treads,
//            recessed rear alcove, optional balustrade & asymmetric landing lantern.

export const meta = {
    id: 'isometric_stairs_prop',
    name: 'Isometric Stairs Prop',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'traversable_stairs', 'isometric_diorama'],
    sceneTags: ['isometric', 'stairs', 'modular', 'architecture', 'diorama', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cozy_oak_stone', options: ['cozy_oak_stone', 'minimal_marble', 'dungeon_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasBalustrade: { type: 'boolean', group: 'structure', default: true },
        hasLandingLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cozy Diorama Stairs', values: { colorway: 'cozy_oak_stone', accentColor: '', stairHeight: 1.6, stepCount: 6, hasBalustrade: true, hasLandingLantern: true, nightMode: false } },
        compact_min: { label: 'Low Open Steps', values: { colorway: 'cozy_oak_stone', accentColor: '', stairHeight: 1.2, stepCount: 4, hasBalustrade: false, hasLandingLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Marble Flight', values: { colorway: 'minimal_marble', accentColor: '', stairHeight: 2.0, stepCount: 8, hasBalustrade: true, hasLandingLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Slate Night', values: { colorway: 'dungeon_slate', accentColor: '#FF9E2C', stairHeight: 1.8, stepCount: 7, hasBalustrade: true, hasLandingLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Minimal Rail Flight', values: { colorway: 'minimal_marble', accentColor: '#00E5FF', stairHeight: 1.4, stepCount: 5, hasBalustrade: true, hasLandingLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_landing_balcony', 'isometric_stone_archway', 'isometric_wall_pillar_2m', 'isometric_corner_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cozy_oak_stone', 'minimal_marble', 'dungeon_slate'], 'cozy_oak_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.2, 2.0, 1.6);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const hasBalustrade = options.hasBalustrade !== undefined ? Boolean(options.hasBalustrade) : true;
    const hasLandingLantern = options.hasLandingLantern !== undefined ? Boolean(options.hasLandingLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, hasBalustrade, hasLandingLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cozy_oak_stone: { stone: '#8B9098', trim: '#636A75', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        minimal_marble: { stone: '#E6E2DA', trim: '#B8B3A8', wood: '#B98C62', woodDark: '#7C5A3B', iron: '#464E59', brass: '#D9B15F', glow: '#00E5FF' },
        dungeon_slate: { stone: '#5F6773', trim: '#434A54', wood: '#6B4930', woodDark: '#473020', iron: '#2F353E', brass: '#C49244', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cozy_oak_stone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        landingD: 0.56,
        runD: 1.44,
        cheekW: 0.18,
        flightW: 1.64,
        plinthH: 0.18,
        treadThick: 0.048,
        treadOverhang: 0.026,
        railH: 0.72,
        postW: 0.145,
        postX: 0.895,
        totalH: stairHeight + (hasBalustrade ? 0.82 : 0.12) + (hasLandingLantern ? 0.34 : 0)
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH] });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', { color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.totalH] });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_stair_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_stair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cozy_oak_stone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_wood_dark) matByName.mat_stair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_glow) {
            matByName.mat_stair_glow.color.set(g);
            setDayEmissive(matByName.mat_stair_glow, g, 0.32);
            setNightEmissive(matByName.mat_stair_glow, g, 1.55);
        }
    });

    const stepH = L.stairH / L.stepCount;
    const stepD = L.runD / L.stepCount;
    const zLandingFront = -L.tileD * 0.5 + L.landingD;

    // 1. Primary 2.000m Grid-Locked Mating Plinth & Outer Cheek Walls (flatAxes: ['x'])
    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const cheekProfile = [
        [-L.tileD * 0.5, L.plinthH],
        [zLandingFront, L.plinthH],
        [L.tileD * 0.5, L.plinthH],
        [L.tileD * 0.5, Math.max(L.plinthH + 0.08, stepH + 0.08)],
        [zLandingFront + 0.04, L.stairH + 0.06],
        [-L.tileD * 0.5, L.stairH + 0.06]
    ];
    const cheekExtrudeW = L.cheekW - 0.016;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, cheekExtrudeW, 0.008, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`stair_cheek_${tag}`, cheekGeo, matStone));
        cheek.position.set(sgn * (L.tileW * 0.5 - L.cheekW * 0.5), 0, 0);
        animGroup.add(cheek);

        const matingPier = markNamedPart(makeMesh(
            `stair_mating_pier_${tag}`,
            makeRoundedBox(L.cheekW, L.stairH - L.plinthH, L.landingD - 0.02, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        matingPier.position.set(sgn * (L.tileW * 0.5 - L.cheekW * 0.5), L.plinthH + (L.stairH - L.plinthH) * 0.5, -L.tileD * 0.5 + L.landingD * 0.5);
        animGroup.add(matingPier);

        const sideTrim = makeMesh(
            `stair_side_trim_${tag}`,
            makeRoundedBox(0.018, 0.12, L.tileD * 0.62, 0.006, 1, smooth),
            matTrim
        );
        sideTrim.position.set(sgn * (L.tileW * 0.5 - 0.018), L.plinthH + 0.16, -0.18);
        animGroup.add(sideTrim);
    }
    cheekGeo.dispose();

    // 2. Top Landing Deck, Rear Piers & Recessed Under-Stair Alcove (Back-3/4 Polish)
    const landingSlabH = 0.16;
    const landingSlab = markNamedPart(makeMesh(
        'stair_landing_deck',
        makeRoundedBox(L.flightW + 0.012, landingSlabH, L.landingD, 0.014, 2, smooth),
        matStone
    ));
    landingSlab.position.set(0, L.stairH - landingSlabH * 0.5, -L.tileD * 0.5 + L.landingD * 0.5);
    animGroup.add(landingSlab);

    const landingCap = markNamedPart(makeMesh(
        'stair_landing_inlay',
        makeRoundedBox(L.flightW - 0.16, 0.022, L.landingD - 0.12, 0.008, 1, smooth),
        matWood
    ));
    landingCap.position.set(0, L.stairH + 0.004, -L.tileD * 0.5 + L.landingD * 0.5);
    animGroup.add(landingCap);

    const alcoveH = Math.max(0.55, L.stairH - landingSlabH - L.plinthH - 0.04);
    const alcoveW = 0.96;
    const rearPierW = (L.flightW - alcoveW) * 0.5;
    const rearPierGeo = makeRoundedBox(rearPierW, alcoveH + 0.04, L.landingD - 0.06, 0.010, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rp = makeMesh(`stair_rear_pier_${tag}`, rearPierGeo, matStone);
        rp.position.set(sgn * (alcoveW * 0.5 + rearPierW * 0.5), L.plinthH + (alcoveH + 0.04) * 0.5, -L.tileD * 0.5 + L.landingD * 0.5);
        animGroup.add(rp);
    }
    rearPierGeo.dispose();

    const rearAlcove = markNamedPart(makeMesh(
        'stair_rear_alcove',
        makeRecessedPanel(alcoveW - 0.02, alcoveH, 0.28, 0.07, 0.20, 0.010, { face: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, L.plinthH + alcoveH * 0.5, -L.tileD * 0.5 + 0.15);
    rearAlcove.userData.aoOccluder = false;
    animGroup.add(rearAlcove);

    const rearKeystone = makeMesh(
        'stair_rear_keystone',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.09, 0.09], [0.09, 0.09], [0.06, -0.09], [-0.06, -0.09]], 0.06, 0.008, { axis: 'z', cornerRadius: 0.008 })),
        matTrim
    );
    rearKeystone.position.set(0, L.plinthH + alcoveH - 0.02, -L.tileD * 0.5 + 0.02);
    animGroup.add(rearKeystone);

    const rearCrate = makeMesh(
        'stair_alcove_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.30, 0.24, 0.014, 2, smooth)),
        matWoodDark
    );
    rearCrate.position.set(-0.14, L.plinthH + 0.15, -L.tileD * 0.5 + 0.18);
    rearCrate.rotation.y = 0.14;
    animGroup.add(rearCrate);

    // 3. Stepped Risers, Chunky Timber Treads & Brass Nosing Strips
    const treadW = L.flightW - 0.014;
    const riserW = L.flightW - 0.028;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, L.treadThick, stepD + L.treadOverhang, 0.012, 2, smooth));
    const nosingGeo = makeRoundedBox(treadW - 0.08, 0.014, 0.024, 0.004, 1, 2.6);
    const stepGlowGeo = makeRoundedBox(treadW - 0.28, 0.014, 0.014, 0.003, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const yTop = (i + 1) * stepH;
        const zFront = L.tileD * 0.5 - i * stepD;
        const zBack = zFront - stepD;
        const zMid = (zFront + zBack) * 0.5;
        const carcassH = Math.max(0.06, yTop - L.treadThick - L.plinthH);

        if (carcassH > 0.06) {
            const riser = makeMesh(
                `stair_riser_${i + 1}`,
                makeRoundedBox(riserW, carcassH + 0.01, stepD - 0.006, 0.008, 1, smooth),
                i % 2 === 0 ? matStone : matTrim
            );
            riser.position.set(0, L.plinthH + carcassH * 0.5, zMid);
            animGroup.add(riser);
        }

        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matWood));
        tread.position.set(0, yTop - L.treadThick * 0.5, zMid + L.treadOverhang * 0.5);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matBrass);
        nosing.position.set(0, yTop + 0.002, zFront + L.treadOverhang - 0.022);
        animGroup.add(nosing);

        if (hasLandingLantern && i % 2 === 1) {
            const glowStrip = makeMesh(`stair_step_glow_${i + 1}`, stepGlowGeo, matGlow, false);
            glowStrip.position.set(0, yTop - L.treadThick - 0.012, zFront - 0.008);
            animGroup.add(glowStrip);
        }
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    stepGlowGeo.dispose();

    // 4. Top-Down Inlaid Medallion Decal
    const decalMat = makeCanvasDecal('decal_landing_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#5A4A3A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8D5B5';
        ctx.lineWidth = 5;
        for (let k = 0; k < 8; k++) {
            const ang = (k * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.12, cy + Math.sin(ang) * h * 0.12);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.36, cy + Math.sin(ang) * h * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });
    mountSurfaceDecal('landing_medallion_decal', landingCap, decalMat, [0.34, 0.34], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Optional Balustrade, Turned Newels & Sloped Handrails (Inset Strictly |x| <= 0.97)
    const zPostBot = L.tileD * 0.5 - 0.12;
    const zPostMid = zLandingFront + 0.02;
    const zPostTop = -L.tileD * 0.5 + 0.12;
    const yPostBotBase = Math.max(L.plinthH + 0.04, stepH);
    const yPostBotTop = yPostBotBase + L.railH;
    const yPostTopBase = L.stairH;
    const yPostTopTop = yPostTopBase + L.railH;

    if (hasBalustrade) {
        const capGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.076, 0.022], [0.052, 0.048], [0.058, 0.088], [0.026, 0.118], [0, 0.126]
        ], 14);
        const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            const botPost = markNamedPart(makeMesh(
                `stair_newel_bot_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.06, L.postW, 0.014, 2, smooth)),
                matWoodDark
            ));
            botPost.position.set(px, yPostBotBase + L.railH * 0.5, zPostBot);
            animGroup.add(botPost);

            const botCap = makeMesh(`stair_newel_bot_cap_${tag}`, capGeo, matBrass);
            botCap.position.set(px, yPostBotTop + 0.022, zPostBot);
            animGroup.add(botCap);

            const topPost = markNamedPart(makeMesh(
                `stair_newel_top_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.06, L.postW, 0.014, 2, smooth)),
                matWoodDark
            ));
            topPost.position.set(px, yPostTopBase + L.railH * 0.5, zPostTop);
            animGroup.add(topPost);

            if (!(hasLandingLantern && sgn > 0)) {
                const topCap = makeMesh(`stair_newel_top_cap_${tag}`, capGeo, matBrass);
                topCap.position.set(px, yPostTopTop + 0.022, zPostTop);
                animGroup.add(topCap);
            }

            const midPost = makeMesh(
                `stair_newel_mid_${tag}`,
                makeRoundedBox(L.postW * 0.86, L.railH + 0.04, L.postW * 0.86, 0.012, 1, smooth),
                matWoodDark
            );
            midPost.position.set(px, yPostTopBase + L.railH * 0.5, zPostMid);
            animGroup.add(midPost);

            makeStrutBetween(
                `stair_handrail_slope_${tag}`,
                [px, yPostBotTop - 0.05, zPostBot],
                [px, yPostTopTop - 0.05, zPostMid],
                [0.036, 0.036],
                matWood,
                { embed: 0.025, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `stair_handrail_top_${tag}`,
                [px, yPostTopTop - 0.05, zPostMid],
                [px, yPostTopTop - 0.05, zPostTop],
                [0.036, 0.036],
                matWood,
                { embed: 0.025, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `stair_subrail_slope_${tag}`,
                [px, yPostBotBase + 0.14, zPostBot],
                [px, yPostTopBase + 0.14, zPostMid],
                [0.018, 0.018],
                matIron,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );

            const balusterCount = Math.max(3, L.stepCount - 1);
            for (let b = 1; b <= balusterCount; b++) {
                const t = b / (balusterCount + 1);
                const bz = zPostBot + (zPostMid - zPostBot) * t;
                const byBot = yPostBotBase + (yPostTopBase - yPostBotBase) * t + 0.02;
                const byTop = yPostBotTop + (yPostTopTop - yPostBotTop) * t - 0.05;
                makeStrutBetween(
                    `stair_baluster_${tag}_${b}`,
                    [px, byBot, bz],
                    [px, byTop, bz],
                    [0.016, 0.016],
                    matIron,
                    { embed: 0.02, radialSeg: 8, parent: animGroup }
                );
            }

            const rivet = makeMesh(`stair_newel_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(px, yPostBotBase + L.railH * 0.52, zPostBot + L.postW * 0.5 + 0.004);
            animGroup.add(rivet);
        }
        capGeo.dispose();
        rivetGeo.dispose();
    }

    // 6. Optional Asymmetric Hero Landing Lantern (Top-Left +X Newel or Corner Plinth)
    if (hasLandingLantern) {
        const lx = L.postX;
        const lz = zPostTop;
        const lyBase = hasBalustrade ? (yPostTopTop + 0.025) : (L.stairH + 0.05);

        const lanternCollar = markNamedPart(makeMesh(
            'landing_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.045, 0.15, 0.008, 1, smooth)),
            matIron
        ));
        lanternCollar.position.set(lx, lyBase + 0.022, lz);
        animGroup.add(lanternCollar);

        const lanternCore = markNamedPart(makeMesh(
            'landing_lantern_core',
            makeFaceted(new THREE.OctahedronGeometry(0.062, 0)),
            matGlow,
            false
        ));
        lanternCore.position.set(lx, lyBase + 0.145, lz);
        animGroup.add(lanternCore);

        const cageH = 0.21;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_cage_bar_${sx > 0 ? 'p' : 'n'}${sz > 0 ? 'p' : 'n'}`,
                    [lx + sx * 0.058, lyBase + 0.03, lz + sz * 0.058],
                    [lx + sx * 0.058, lyBase + 0.03 + cageH, lz + sz * 0.058],
                    [0.009, 0.009],
                    matIron,
                    { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }
        }

        const lanternRoof = markNamedPart(makeMesh(
            'landing_lantern_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.095, 0.19, 0.012, { segments: 1, smoothness: 2.3, taper: 0.36 })),
            matIron
        ));
        lanternRoof.position.set(lx, lyBase + 0.03 + cageH + 0.045, lz);
        animGroup.add(lanternRoof);

        const lanternFinial = makeMesh('landing_lantern_finial', new THREE.SphereGeometry(0.022, 8, 6), matBrass);
        lanternFinial.position.set(lx, lyBase + 0.03 + cageH + 0.105, lz);
        animGroup.add(lanternFinial);
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical OBB Ramp Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.stairH, -L.tileD * 0.5 + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });

    const slopePitch = Math.atan2(L.stairH, L.runD);
    const rampLen = Math.hypot(L.stairH, L.runD);
    addCollider({
        name: 'col_landing_block',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -L.tileD * 0.5 + L.landingD * 0.5],
        halfExtents: [L.tileW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.44, zLandingFront + L.runD * 0.5],
        rot: [slopePitch, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.16, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_base_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.plinthH * 0.5, L.tileD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
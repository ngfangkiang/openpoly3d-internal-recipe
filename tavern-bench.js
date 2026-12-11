// Asset: tavern_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy oak medieval tavern bench with trestle legs, through-tenon stretcher,
// forged iron brackets, optional arched backrest & tufted cushion, and side candle lantern.

export const meta = {
    id: 'tavern_bench',
    name: 'Tavern Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'tavern_furniture'],
    sceneTags: ['tavern', 'bench', 'medieval', 'furniture', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_oak', options: ['hearth_oak', 'dark_alehouse', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.10, max: 1.90, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Tavern Bench', values: { colorway: 'hearth_oak', accentColor: '', widthSpan: 1.50, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pub Form', values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 1.10, hasBackrest: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Alehouse Bench', values: { colorway: 'dark_alehouse', accentColor: '', widthSpan: 1.90, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Tavern Night', values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasBackrest: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Cushioned Bench', values: { colorway: 'dark_alehouse', accentColor: '#FFB84D', widthSpan: 1.40, hasBackrest: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tavern_oak_table', 'tavern_bar_stool', 'wooden_ale_barrel', 'hanging_tavern_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_oak', 'dark_alehouse', 'nordic_pine'], 'hearth_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.90, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hearth_oak: { wood: '#9C6B3F', darkWood: '#6E4726', cushion: '#9B353E', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        dark_alehouse: { wood: '#6B4628', darkWood: '#472D19', cushion: '#2E5B47', leather: '#3F2718', iron: '#2F343C', brass: '#C9963E', glow: '#FFB84D' },
        nordic_pine: { wood: '#C49A6C', darkWood: '#8E663E', cushion: '#2F5E8E', leather: '#6C472A', iron: '#434B56', brass: '#D8B05C', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatH: 0.45 * S,
        seatD: 0.42 * S,
        seatThick: 0.056 * S,
        cleatW: 0.082 * S,
        apronH: 0.092 * S,
        legX: (widthSpan * 0.5 - 0.21) * S,
        legThick: 0.068 * S,
        footW: 0.112 * S,
        footH: 0.056 * S,
        footD: 0.44 * S,
        stretcherY: 0.165 * S,
        stretcherH: 0.068 * S,
        stretcherD: 0.052 * S,
        cushionH: 0.058 * S,
        backH: 0.44 * S,
        backTiltRad: -0.13,
        lanternShelfW: 0.145 * S,
        lanternShelfD: 0.145 * S,
        lanternH: 0.165 * S,
        hasBackrest,
        hasCushion
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_bench_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWax = makeMat('mat_candle_wax', 'primary_surface', { color: '#FFF4DE', roughness: 0.52, metalness: 0.0 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFECC8', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tavern_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.roundRect(w * 0.43, h * 0.26, w * 0.14, h * 0.48, 6);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.58, h * 0.50, h * 0.14, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.47, h * 0.25, h * 0.08, 0, Math.PI * 2);
        ctx.arc(w * 0.53, h * 0.25, h * 0.08, 0, Math.PI * 2);
        ctx.fill();
        for (const sgn of [-1, 1]) {
            ctx.strokeStyle = '#E5B95C';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sgn * w * 0.16, h * 0.68);
            ctx.quadraticCurveTo(w * 0.5 + sgn * w * 0.26, h * 0.50, w * 0.5 + sgn * w * 0.34, h * 0.30);
            ctx.stroke();
        }
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_dark_wood) matByName.mat_bench_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(g);
            setDayEmissive(matByName.mat_lantern_flame, g, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, g, 1.85);
        }
    });

    const baseGroup = makeGroup('bench_base_group');
    animGroup.add(baseGroup);

    // 1. Primary Seat Planks & Breadboard End Cleats
    const plankW = L.benchW - 2 * L.cleatW + 0.016 * S;
    const plankD = (L.seatD - 0.010 * S) * 0.5;
    const seatCenterY = L.seatH - L.seatThick * 0.5;

    const plankF = markNamedPart(makeMesh('bench_seat_plank_f', bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.seatThick, plankD, 0.014 * S, 2, smooth)), matWood));
    plankF.position.set(0, seatCenterY, plankD * 0.5 + 0.005 * S);
    plankF.rotation.x = 0.008;

    const plankR = markNamedPart(makeMesh('bench_seat_plank_r', bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.seatThick, plankD, 0.014 * S, 2, smooth)), matWood));
    plankR.position.set(0, seatCenterY, -(plankD * 0.5 + 0.005 * S));
    plankR.rotation.x = -0.008;
    baseGroup.add(plankF, plankR);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.seatThick + 0.008 * S, L.seatD + 0.010 * S, 0.014 * S, 2, smooth));
    let cleatR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = markNamedPart(makeMesh(`bench_cleat_${tag}`, cleatGeo, matDarkWood));
        cleat.position.set(sgn * (L.benchW * 0.5 - L.cleatW * 0.5), seatCenterY, 0);
        baseGroup.add(cleat);
        if (sgn < 0) cleatR = cleat;
    }
    cleatGeo.dispose();

    // 2. Continuous Under-Seat Aprons (Front & Rear) + Front Tavern Crest Plaque
    const apronY = L.seatH - L.seatThick - L.apronH * 0.5 + 0.014 * S;
    const apronSpan = L.legX * 2 + 0.024 * S;
    const apronF = markNamedPart(makeMesh('bench_apron_f', makeRoundedBox(apronSpan, L.apronH, 0.032 * S, 0.008 * S, 2, smooth), matDarkWood));
    apronF.position.set(0, apronY, L.seatD * 0.34);
    const apronR = markNamedPart(makeMesh('bench_apron_r', makeRoundedBox(apronSpan, L.apronH, 0.032 * S, 0.008 * S, 2, smooth), matDarkWood));
    apronR.position.set(0, apronY, -L.seatD * 0.34);
    baseGroup.add(apronF, apronR);

    const crestPlaque = markNamedPart(makeMesh('bench_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.5)), matIron));
    mountOnBounds(crestPlaque, apronF, '+z', 0.003 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('bench_crest_decal', crestPlaque, matCrestDecal, [0.16 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Heavy Sculpted Trestle Legs, Splayed Foot Runners, Iron Shoes & Bolster Corbels
    const legBotY = L.footH * 0.65;
    const legTopY = L.seatH - L.seatThick + 0.014 * S;
    const legMidY = (legBotY + legTopY) * 0.52;
    const trestleProfile = [
        [-0.175 * S, legBotY],
        [0.175 * S, legBotY],
        [0.145 * S, legBotY + 0.055 * S],
        [0.112 * S, legMidY],
        [0.158 * S, legTopY],
        [-0.158 * S, legTopY],
        [-0.112 * S, legMidY],
        [-0.145 * S, legBotY + 0.055 * S]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trestleProfile, L.legThick, 0.009 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, L.footH + 0.008 * S, 0.056 * S, 0.008 * S, 1, 2.5));
    const corbelGeo = makeRoundedBox(L.footW + 0.010 * S, 0.044 * S, L.seatD - 0.04 * S, 0.009 * S, 2, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;

        const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matWood));
        leg.position.set(lx, 0, 0);
        const foot = markNamedPart(makeMesh(`bench_foot_bar_${tag}`, footGeo, matDarkWood));
        foot.position.set(lx, L.footH * 0.5, 0);
        const corbel = markNamedPart(makeMesh(`bench_corbel_${tag}`, corbelGeo, matDarkWood));
        corbel.position.set(lx, L.seatH - L.seatThick - 0.016 * S, 0);
        baseGroup.add(leg, foot, corbel);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'r';
            const shoe = makeMesh(`bench_foot_shoe_${tag}_${zTag}`, shoeGeo, matIron);
            shoe.position.set(lx, (L.footH + 0.008 * S) * 0.5, sz * (L.footD * 0.5 - 0.026 * S));
            baseGroup.add(shoe);
        }
    }
    legGeo.dispose(); footGeo.dispose(); shoeGeo.dispose(); corbelGeo.dispose();

    // 4. Through-Tenon Stretcher Beam, Tusk Wedges & Diagonal Knee Braces
    const stretcherLen = L.legX * 2 + L.legThick + 0.16 * S;
    const stretcher = markNamedPart(makeMesh('bench_stretcher_main', bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.010 * S, 2, smooth)), matDarkWood));
    stretcher.position.set(0, L.stretcherY, 0);
    baseGroup.add(stretcher);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.135 * S, 0.026 * S, 0.005 * S, 1, 2.5, 0.68));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = markNamedPart(makeMesh(`bench_tenon_wedge_${tag}`, wedgeGeo, matWood));
        wedge.position.set(sgn * (L.legX + L.legThick * 0.5 + 0.036 * S), L.stretcherY + 0.006 * S, 0);
        wedge.rotation.z = -sgn * 0.11;
        baseGroup.add(wedge);

        makeStrutBetween(`bench_knee_brace_${tag}`,
            [sgn * (L.legX * 0.42), L.stretcherY, 0],
            [sgn * (L.legX * 0.94), L.seatH - L.seatThick - 0.012 * S, 0],
            0.024 * S, matDarkWood, { parent: baseGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    wedgeGeo.dispose();

    // 5. Forged Iron Corner Straps & 1.5x Chunky Dome Rivets
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.seatThick + 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.5));
    const rRivet = 0.011 * S;
    const rivetGeo = makeLatheProfile([[0, 0], [rRivet, 0], [rRivet * 0.86, rRivet * 0.55], [0, rRivet * 0.85]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`;
            const sxPos = sx * (L.benchW * 0.5 - 0.056 * S);
            const szPos = sz * (L.seatD * 0.5 + 0.004 * S);
            const strap = makeMesh(`bench_iron_strap_${tag}`, strapGeo, matIron);
            strap.position.set(sxPos, seatCenterY, szPos);
            baseGroup.add(strap);

            for (const dx of [-0.028 * S, 0.028 * S]) {
                const riv = makeMesh(`bench_rivet_${tag}_${dx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sxPos + dx, seatCenterY, szPos + sz * 0.011 * S);
                riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                baseGroup.add(riv);
            }
        }
    }
    strapGeo.dispose();

    // 6. Optional Arched Tavern Backrest (Front + Back 3/4 Detailed)
    let backrestGroup = null;
    if (L.hasBackrest) {
        backrestGroup = makeGroup('bench_backrest_group');
        backrestGroup.position.set(0, L.seatH - 0.012 * S, -L.seatD * 0.41);
        backrestGroup.rotation.x = L.backTiltRad;
        animGroup.add(backrestGroup);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.backH + 0.06 * S, 0.056 * S, 0.012 * S, 2, smooth));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.095 * S, 0.070 * S, 0.008 * S, 1, 2.5));
        const finialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.025 * S], [0.022 * S, 0.055 * S], [0, 0.068 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.legX;
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matDarkWood));
            post.position.set(px, L.backH * 0.5 - 0.015 * S, 0);
            const brk = makeMesh(`bench_back_bracket_${tag}`, bracketGeo, matIron);
            brk.position.set(px, 0.028 * S, 0);
            const fin = makeMesh(`bench_back_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(px, L.backH + 0.012 * S, 0);
            backrestGroup.add(post, brk, fin);
        }
        postGeo.dispose(); bracketGeo.dispose(); finialGeo.dispose();

        // Gently arched top crest rail
        const railHalfW = L.legX + 0.05 * S;
        const crestPts = [
            [-railHalfW, 0],
            [railHalfW, 0],
            [railHalfW, 0.088 * S],
            [railHalfW * 0.48, 0.118 * S],
            [0, 0.132 * S],
            [-railHalfW * 0.48, 0.118 * S],
            [-railHalfW, 0.088 * S]
        ];
        const crestRail = markNamedPart(makeMesh('bench_back_rail_top', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044 * S, 0.008 * S, {
            axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
        })), matWood));
        crestRail.position.set(0, L.backH - 0.115 * S, 0);
        backrestGroup.add(crestRail);

        const lowRail = markNamedPart(makeMesh('bench_back_rail_bot', makeRoundedBox(railHalfW * 1.94, 0.058 * S, 0.036 * S, 0.009 * S, 2, smooth), matDarkWood));
        lowRail.position.set(0, 0.105 * S, 0);
        backrestGroup.add(lowRail);

        // Center recessed medallion slat + flanking slats (detailed on both +Z and -Z)
        const slatH = L.backH - 0.21 * S;
        const slatY = 0.115 * S + slatH * 0.5;
        const centerSlat = markNamedPart(makeMesh('bench_back_slat_center', makeRecessedPanel(0.24 * S, slatH, 0.030 * S, 0.028 * S, 0.012 * S, 0.005 * S), matWood));
        centerSlat.position.set(0, slatY, 0);
        backrestGroup.add(centerSlat);

        const sideSlatGeo = makeRoundedBox(0.11 * S, slatH, 0.026 * S, 0.008 * S, 2, smooth);
        for (const sgn of [-1, 1]) {
            const slat = makeMesh(`bench_back_slat_${sgn > 0 ? 'l' : 'r'}`, sideSlatGeo, matWood);
            slat.position.set(sgn * (L.legX * 0.52), slatY, 0);
            backrestGroup.add(slat);
        }
        sideSlatGeo.dispose();

        // Rear iron reinforcement bar & rivets for Back 3/4 polish
        const rearIronBar = makeMesh('bench_back_rear_strap', bakeConvexEdgeHighlight(makeRoundedBox(railHalfW * 1.88, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matIron);
        rearIronBar.position.set(0, L.backH - 0.072 * S, -0.024 * S);
        backrestGroup.add(rearIronBar);
        for (const rx of [-L.legX, 0, L.legX]) {
            const rRiv = makeMesh(`bench_back_rear_rivet_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rRiv.position.set(rx, L.backH - 0.072 * S, -0.031 * S);
            rRiv.rotation.x = -Math.PI * 0.5;
            backrestGroup.add(rRiv);
        }
    }
    rivetGeo.dispose();

    // 7. Optional Plump Tufted Seat Cushion & Leather Cinch Straps
    const seatTopSurfaceY = L.hasCushion ? L.seatH + L.cushionH - 0.006 * S : L.seatH;
    if (L.hasCushion) {
        const cushW = L.benchW - 0.24 * S;
        const cushD = L.seatD - 0.07 * S;
        const cushY = L.seatH + L.cushionH * 0.5 - 0.006 * S;
        const cushion = markNamedPart(makeMesh('bench_cushion_pad', makeRoundedBox(cushW, L.cushionH, cushD, 0.026 * S, 3, 2.2), matCushion));
        cushion.position.set(0, cushY, 0.012 * S);
        animGroup.add(cushion);

        const tuftGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.008 * S], [0, 0.012 * S]], 8);
        for (let i = -1; i <= 1; i++) {
            const tuft = makeMesh(`bench_cushion_tuft_${i + 1}`, tuftGeo, matLeather);
            tuft.position.set(i * (cushW * 0.28), L.seatH + L.cushionH - 0.009 * S, 0.012 * S);
            animGroup.add(tuft);
        }
        tuftGeo.dispose();

        const cinchGeo = makeRoundedBox(0.036 * S, L.cushionH + 0.012 * S, cushD + 0.016 * S, 0.006 * S, 1, 2.5);
        const buckleGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (cushW * 0.38);
            const cinch = makeMesh(`bench_cushion_strap_${tag}`, cinchGeo, matLeather);
            cinch.position.set(cx, cushY, 0.012 * S);
            const buck = makeMesh(`bench_cushion_buckle_${tag}`, buckleGeo, matBrass);
            buck.position.set(cx, cushY, 0.012 * S + cushD * 0.5 + 0.008 * S);
            animGroup.add(cinch, buck);
        }
        cinchGeo.dispose(); buckleGeo.dispose();
    }

    // 8. Asymmetric Forged-Iron Side Shelf & Cozy Tavern Candle Lantern (Right -X End)
    const shelfX = -(L.benchW * 0.5 + L.lanternShelfW * 0.5 - 0.012 * S);
    const shelfY = L.seatH - 0.016 * S;
    const lanternGroup = makeGroup('bench_lantern_assembly');
    animGroup.add(lanternGroup);

    const shelf = markNamedPart(makeMesh('bench_lantern_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.lanternShelfW, 0.022 * S, L.lanternShelfD, 0.006 * S, 1, 2.5)), matIron));
    shelf.position.set(shelfX, shelfY, 0.02 * S);
    lanternGroup.add(shelf);
    if (cleatR) {
        makeStrutBetween('bench_lantern_brace',
            [-(L.benchW * 0.5 - 0.015 * S), shelfY - 0.095 * S, 0.02 * S],
            [shelfX - 0.025 * S, shelfY - 0.005 * S, 0.02 * S],
            0.012 * S, matIron, { parent: lanternGroup, embed: 0.016 * S, radialSeg: 8 }
        );
    }

    const lanBaseY = shelfY + 0.011 * S;
    const lanZ = 0.02 * S;
    const rLantern = 0.048 * S;
    const rCandle = 0.016 * S;
    const rFlame = 0.011 * S;

    const lanBaseGeo = makeLatheProfile([[0, 0], [rLantern, 0], [rLantern * 0.92, 0.018 * S], [rLantern * 0.78, 0.024 * S], [0, 0.024 * S]], 8);
    const lanBase = markNamedPart(makeMesh('bench_lantern_base', lanBaseGeo, matIron));
    lanBase.position.set(shelfX, lanBaseY, lanZ);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([[rLantern * 0.72, 0.022 * S], [rLantern * 0.76, 0.068 * S], [rLantern * 0.70, 0.112 * S]], 10);
    const lanGlass = makeMesh('bench_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(shelfX, lanBaseY, lanZ);
    lanGlassGeo.dispose();

    const candleGeo = makeLatheProfile([[0, 0.020 * S], [rCandle, 0.020 * S], [rCandle * 0.92, 0.068 * S], [0, 0.066 * S]], 8);
    const candle = makeMesh('bench_lantern_candle', candleGeo, matWax);
    candle.position.set(shelfX, lanBaseY, lanZ);
    candleGeo.dispose();

    const flameGeo = makeLatheProfile([[0, 0.064 * S], [rFlame, 0.078 * S], [rFlame * 0.55, 0.098 * S], [0, 0.108 * S]], 8);
    const flame = markNamedPart(makeMesh('bench_lantern_flame', flameGeo, matFlame, false));
    flame.position.set(shelfX, lanBaseY, lanZ);
    flameGeo.dispose();

    const lanCapGeo = makeLatheProfile([[0, 0.110 * S], [rLantern * 0.96, 0.110 * S], [rLantern * 0.65, 0.136 * S], [rLantern * 0.30, 0.152 * S], [0, 0.158 * S]], 8);
    const lanCap = markNamedPart(makeMesh('bench_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(shelfX, lanBaseY, lanZ);
    lanCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
    const lanRing = makeMesh('bench_lantern_ring', ringGeo, matIron);
    lanRing.position.set(shelfX, lanBaseY + 0.166 * S, lanZ);
    ringGeo.dispose();

    lanternGroup.add(lanBase, lanGlass, candle, flame, lanCap, lanRing);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = shelfX + Math.cos(ang) * rLantern * 0.82;
        const cz = lanZ + Math.sin(ang) * rLantern * 0.82;
        makeStrutBetween(`bench_lantern_cage_${i}`,
            [cx, lanBaseY + 0.018 * S, cz],
            [cx, lanBaseY + 0.114 * S, cz],
            0.0045 * S, matIron, { parent: lanternGroup, embed: 0.006 * S, radialSeg: 6 }
        );
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, seatTopSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.26, seatTopSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.26, seatTopSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [L.benchW * 0.42, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backrestGroup) {
        addAutoCollider(backrestGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
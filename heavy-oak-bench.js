// Asset: heavy_oak_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'heavy_oak_bench',
    name: 'Heavy Oak Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement'],
    sceneTags: ['bench', 'oak', 'heavy_wood', 'furniture', 'interior', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'dark_walnut', 'weathered_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Hall Bench', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 1.60, hasBackrest: true, hasCushion: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Bench', values: { colorway: 'weathered_ash', accentColor: '', widthSpan: 1.20, hasBackrest: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Bench', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 2.00, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Hearth Bench', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', widthSpan: 1.70, hasBackrest: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Cushioned Bench', values: { colorway: 'weathered_ash', accentColor: '#00E5FF', widthSpan: 1.50, hasBackrest: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_oak_dining_table', 'forged_iron_coat_rack', 'woven_hallway_rug', 'brass_hearth_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'dark_walnut', 'weathered_ash'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: { oak: '#9C6B3F', oakDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cushion: '#5A3A22', glow: '#FF9E2C' },
        dark_walnut: { oak: '#6B4426', oakDark: '#472B17', iron: '#2C3138', brass: '#C9963E', cushion: '#7A2E34', glow: '#FF9E2C' },
        weathered_ash: { oak: '#B9A48A', oakDark: '#7F6F5B', iron: '#434B54', brass: '#B8C4D0', cushion: '#3B5C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatY: 0.45 * S,
        seatD: 0.48 * S,
        seatThick: 0.068 * S,
        cleatW: 0.072 * S,
        apronH: 0.088 * S,
        apronInsetX: 0.14 * S,
        apronInsetZ: 0.055 * S,
        legW: 0.088 * S,
        legD: 0.088 * S,
        footH: 0.052 * S,
        footD: 0.46 * S,
        stretcherY: 0.155 * S,
        stretcherH: 0.068 * S,
        stretcherD: 0.054 * S,
        backH: 0.43 * S,
        backTiltRad: -0.13,
        cushionH: 0.064 * S,
        rRivet: 0.0085 * S,
        hasBackrest,
        hasCushion
    });

    const legX = L.benchW * 0.5 - L.apronInsetX;
    const legZ = L.seatD * 0.5 - L.apronInsetZ - L.legD * 0.5;
    const seatBotY = L.seatY - L.seatThick;
    const apronY = seatBotY - L.apronH * 0.5 + 0.012 * S;
    const legH = seatBotY + 0.014 * S;

    const matOak = makeMat('mat_bench_oak', 'wood_natural', {
        color: pal.oak, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matOakDark = makeMat('mat_bench_oak_dark', 'secondary_trim', {
        color: pal.oakDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OAK GUILD', w * 0.5, h * 0.38, w - 44);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_oak) matByName.mat_bench_oak.color.set(p.oak);
        if (matByName.mat_bench_oak_dark) matByName.mat_bench_oak_dark.color.set(p.oakDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.08);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    // 1. Primary Heavy Oak Timber Seat Planks + Breadboard End Cleats
    const innerPlankW = L.benchW - L.cleatW * 2 + 0.012 * S;
    const plankCount = 3;
    const plankGap = 0.008 * S;
    const plankD = (L.seatD - plankGap * (plankCount - 1)) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.seatD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(
            `bench_seat_plank_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerPlankW, L.seatThick, plankD, 0.014 * S, 2, smooth)),
            matOak
        ));
        plank.position.set(0, L.seatY - L.seatThick * 0.5, pz);
        plank.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.benchW * 0.5 - L.cleatW * 0.5);
        const cleat = markNamedPart(makeMesh(
            `bench_seat_cleat_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.seatThick + 0.006 * S, L.seatD + 0.008 * S, 0.014 * S, 2, smooth)),
            matOakDark
        ));
        cleat.position.set(cx, L.seatY - L.seatThick * 0.5, 0);
        animGroup.add(cleat);

        const endBand = makeMesh(
            `bench_cleat_iron_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW + 0.010 * S, L.seatThick * 0.46, L.seatD + 0.018 * S, 0.006 * S, 1, 2.5)),
            matIron
        );
        endBand.position.set(cx, L.seatY - L.seatThick * 0.5, 0);
        animGroup.add(endBand);

        for (const sz of [-1, 1]) {
            const rv = makeMesh(`bench_cleat_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            rv.position.set(sgn * (L.benchW * 0.5 + 0.004 * S), L.seatY - L.seatThick * 0.5, sz * (L.seatD * 0.34));
            animGroup.add(rv);
        }
    }

    // 2. Continuous Front, Rear & Side Recessed Apron Rails
    const apronSpanW = legX * 2 - L.legW + 0.024 * S;
    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.018 * S, 0.012 * S, 0.005 * S),
        matOak
    ));
    apronFront.position.set(0, apronY, legZ);
    animGroup.add(apronFront);

    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.018 * S, 0.012 * S, 0.005 * S),
        matOak
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -legZ);
    animGroup.add(apronBack);

    const sideApronD = legZ * 2 - L.legD + 0.024 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bench_apron_side_${tag}`,
            makeRoundedBox(0.038 * S, L.apronH, sideApronD, 0.008 * S, 1, smooth),
            matOakDark
        );
        sideApron.position.set(sgn * legX, apronY, 0);
        animGroup.add(sideApron);
    }

    // Brass Maker's Plaque Mounted Proud on Front Apron
    const plaqueFrame = markNamedPart(makeMesh(
        'bench_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, plaqueDecalMat, [0.122 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Localized Recessed Under-Apron Warm Ambient Strip (<= 10% Night Accent)
    const lightHousing = makeMesh(
        'bench_light_housing',
        makeRoundedBox(apronSpanW * 0.56, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.5),
        matIron
    );
    lightHousing.position.set(0, apronY - L.apronH * 0.5 - 0.006 * S, 0);
    const lightBar = makeMesh(
        'bench_ambient_strip',
        makeRoundedBox(apronSpanW * 0.52, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    lightBar.position.set(0, apronY - L.apronH * 0.5 - 0.014 * S, 0);
    animGroup.add(lightHousing, lightBar);

    // 3. Heavy Timber Trestle Legs, Sled Foot Runners & Forged Iron Corner Brackets
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legD, 0.014 * S, 2, smooth, 0.90));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.028 * S, L.footH, L.footD, 0.014 * S, 2, smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, 0.056 * S, L.legD + 0.016 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const lx = sx * legX;

        const footRunner = markNamedPart(makeMesh(`bench_foot_runner_${xTag}`, footGeo, matOakDark));
        footRunner.position.set(lx, L.footH * 0.5, 0);
        animGroup.add(footRunner);

        const sideRail = makeMesh(
            `bench_side_stretcher_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.stretcherH, legZ * 2, 0.010 * S, 1, smooth)),
            matOak
        );
        sideRail.position.set(lx, L.stretcherY, 0);
        animGroup.add(sideRail);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${xTag}_${zTag}`, legGeo, matOak));
            leg.position.set(lx, legH * 0.5, lz);
            animGroup.add(leg);

            const collarTop = makeMesh(`bench_iron_collar_top_${xTag}_${zTag}`, bracketGeo, matIron);
            collarTop.position.set(lx, apronY, lz);
            const collarBot = makeMesh(`bench_iron_collar_bot_${xTag}_${zTag}`, bracketGeo, matIron);
            collarBot.position.set(lx, L.footH + 0.022 * S, lz);
            animGroup.add(collarTop, collarBot);
        }

        // Diagonal Forged Iron Knee Braces (Front-to-Center & Rear Structural Continuity)
        makeStrutBetween(
            `bench_iron_brace_${xTag}`,
            [lx, L.stretcherY + 0.015 * S, 0],
            [lx - sx * 0.22 * S, apronY - 0.010 * S, 0],
            0.014 * S,
            matIron,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    footGeo.dispose();
    bracketGeo.dispose();

    // 4. Through-Tenon Central Stretcher Beam + Wedged Tenons + Under-Seat Slatted Shelf
    const mainStretcherW = legX * 2 + L.legW + 0.08 * S;
    const mainStretcher = markNamedPart(makeMesh(
        'bench_stretcher_main',
        bakeConvexEdgeHighlight(makeRoundedBox(mainStretcherW, L.stretcherH, L.stretcherD, 0.012 * S, 2, smooth)),
        matOakDark
    ));
    mainStretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(mainStretcher);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = makeMesh(
            `bench_tenon_wedge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.stretcherH * 1.42, 0.024 * S, 0.005 * S, 1, 2.5, 0.75)),
            matOak
        );
        wedge.position.set(sgn * (legX + L.legW * 0.5 + 0.024 * S), L.stretcherY, 0);
        wedge.rotation.z = sgn * 0.14;
        animGroup.add(wedge);

        const strap = makeMesh(
            `bench_stretcher_band_${tag}`,
            makeRoundedBox(0.032 * S, L.stretcherH + 0.014 * S, L.stretcherD + 0.014 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        strap.position.set(sgn * (legX * 0.45), L.stretcherY, 0);
        animGroup.add(strap);
    }

    // Lower Slatted Storage Shelf
    const shelfSlatW = legX * 2 - L.legW * 0.7;
    const shelfZOffsets = [-0.115 * S, 0.115 * S];
    for (let i = 0; i < shelfZOffsets.length; i++) {
        const slat = makeMesh(
            `bench_shelf_slat_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(shelfSlatW, 0.026 * S, 0.095 * S, 0.008 * S, 1, smooth)),
            matOak
        );
        slat.position.set(0, L.stretcherY + L.stretcherH * 0.5 + 0.008 * S, shelfZOffsets[i]);
        animGroup.add(slat);
    }

    // 5. Optional Slatted Heavy Oak Backrest (Structure Knob 1)
    let backMeshForCol = null;
    if (L.hasBackrest) {
        const backRootZ = -legZ;
        const postH = L.backH + L.seatThick + 0.05 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, postH, 0.058 * S, 0.012 * S, 2, smooth, 0.88));
        const postPositions = [-legX, legX];
        for (let i = 0; i < postPositions.length; i++) {
            const tag = i === 0 ? 'r' : 'l';
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matOakDark));
            post.position.set(postPositions[i], L.seatY + L.backH * 0.46, backRootZ - 0.028 * S);
            post.rotation.x = L.backTiltRad;
            animGroup.add(post);

            const cap = makeMesh(`bench_back_finial_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.028 * S, 0.066 * S, 0.008 * S, 1, 2.5)), matBrass);
            cap.position.set(postPositions[i], L.seatY + L.backH + 0.010 * S, backRootZ - 0.056 * S);
            cap.rotation.x = L.backTiltRad;
            animGroup.add(cap);

            // Rear Forged Iron Gusset Brackets (Back-3/4 Detail)
            const rearBracket = makeMesh(
                `bench_back_iron_gusset_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.14 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
                matIron
            );
            rearBracket.position.set(postPositions[i], L.seatY + 0.03 * S, backRootZ - 0.056 * S);
            rearBracket.rotation.x = L.backTiltRad;
            animGroup.add(rearBracket);
        }
        postGeo.dispose();

        // Top & Mid Horizontal Oak Back Rails
        const railSpanW = legX * 2 + 0.02 * S;
        const topRail = markNamedPart(makeMesh(
            'bench_back_rail_top',
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.115 * S, 0.042 * S, 0.012 * S, 2, smooth)),
            matOak
        ));
        topRail.position.set(0, L.seatY + L.backH - 0.065 * S, backRootZ - 0.046 * S);
        topRail.rotation.x = L.backTiltRad;
        animGroup.add(topRail);
        backMeshForCol = topRail;

        const lowRail = makeMesh(
            'bench_back_rail_low',
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.082 * S, 0.038 * S, 0.010 * S, 2, smooth)),
            matOak
        );
        lowRail.position.set(0, L.seatY + 0.145 * S, backRootZ - 0.018 * S);
        lowRail.rotation.x = L.backTiltRad;
        animGroup.add(lowRail);

        // Vertical Center Splats + Rear Forged Iron Medallion Accent
        const splatCount = widthSpan >= 1.75 ? 3 : 2;
        for (let i = 0; i < splatCount; i++) {
            const frac = splatCount === 1 ? 0 : (i / (splatCount - 1) - 0.5) * 1.1;
            const sxPos = frac * (legX * 0.95);
            const splat = makeMesh(
                `bench_back_splat_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.backH - 0.14 * S, 0.028 * S, 0.008 * S, 1, smooth)),
                matOakDark
            );
            splat.position.set(sxPos, L.seatY + L.backH * 0.56, backRootZ - 0.032 * S);
            splat.rotation.x = L.backTiltRad;
            animGroup.add(splat);

            const esc = makeMesh(
                `bench_back_iron_escutcheon_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.038 * S, 0.006 * S, 1, 2.5)),
                matIron
            );
            esc.position.set(sxPos, L.seatY + L.backH * 0.56, backRootZ - 0.032 * S);
            esc.rotation.set(L.backTiltRad, 0, Math.PI * 0.25);
            animGroup.add(esc);
        }
    }

    // 6. Optional Plump Tufted Leather Cushion (Structure Knob 2)
    if (L.hasCushion) {
        const cushW = L.benchW - 0.10 * S;
        const cushD = L.seatD - 0.05 * S;
        const cushion = markNamedPart(makeMesh(
            'bench_seat_cushion',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.028 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, L.seatY + L.cushionH * 0.44, 0.005 * S);
        animGroup.add(cushion);

        const tuftCount = widthSpan >= 1.75 ? 4 : 3;
        const btnGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < tuftCount; i++) {
            const tx = ((i + 0.5) / tuftCount - 0.5) * (cushW * 0.78);
            const btn = makeMesh(`bench_cushion_tuft_${i}`, btnGeo, matBrass, false);
            btn.scale.set(1.0, 0.45, 1.0);
            btn.position.set(tx, L.seatY + L.cushionH * 0.90, 0.005 * S);
            animGroup.add(btn);
        }
        btnGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(
                `bench_cushion_strap_${tag}`,
                makeRoundedBox(0.032 * S, L.cushionH + L.seatThick + 0.012 * S, L.seatD + 0.016 * S, 0.006 * S, 1, 2.5),
                matOakDark
            );
            strap.position.set(sgn * (cushW * 0.36), L.seatY + (L.cushionH - L.seatThick) * 0.46, 0.002 * S);
            animGroup.add(strap);
        }
    }

    rivetGeo.dispose();

    // 7. Standard Ergonomic Furniture Sockets & Colliders
    const seatSurfaceY = L.seatY + (L.hasCushion ? L.cushionH * 0.72 : 0);
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [0, seatSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backMeshForCol) {
        addAutoCollider(backMeshForCol, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
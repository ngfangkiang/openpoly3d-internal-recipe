// Asset: long_oak_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Cozy artisan solid-oak long bench with turned legs, lower slatted shelf, optional spindle backrest & tufted cushion

export const meta = {
    id: 'long_oak_bench',
    name: 'Long Oak Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'hallway_rest'],
    sceneTags: ['bench', 'oak', 'wood', 'furniture', 'seating', 'interior', 'hallway', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'smoked_oak', 'honey_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.10, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Hall Bench', values: { colorway: 'warm_oak', accentColor: '', benchLength: 1.65, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Backless Bench', values: { colorway: 'honey_ash', accentColor: '', benchLength: 1.25, hasBackrest: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Smoked Oak Bench', values: { colorway: 'smoked_oak', accentColor: '', benchLength: 2.10, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Entryway Glow', values: { colorway: 'smoked_oak', accentColor: '#FF9E2C', benchLength: 1.65, hasBackrest: true, hasCushion: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cushioned Gallery Bench', values: { colorway: 'honey_ash', accentColor: '#3B8C5A', benchLength: 1.80, hasBackrest: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_entryway_coat_rack', 'artisan_oak_dining_table', 'woven_hallway_shoe_basket', 'brass_wall_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'smoked_oak', 'honey_ash'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.25, 2.10, 1.65);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { oak: '#9C6B3F', oakDark: '#6E4726', cushion: '#E7DCC8', leather: '#5A3A22', brass: '#D4A24C', iron: '#3A414A', accent: '#C93B4B', glow: '#FF9E2C' },
        smoked_oak: { oak: '#6A492E', oakDark: '#47301E', cushion: '#4C565E', leather: '#3C2718', brass: '#C89B4B', iron: '#2C323B', accent: '#D4A24C', glow: '#FF9E2C' },
        honey_ash: { oak: '#C69C6D', oakDark: '#8F6840', cushion: '#EFE8D8', leather: '#6D492C', brass: '#B8C4D0', iron: '#4A5260', accent: '#3B8C5A', glow: '#FFF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushionH = hasCushion ? 0.056 * S : 0;
    const L = strictLayout({
        S,
        benchW: benchLength * S,
        benchD: 0.46 * S,
        seatDeckY: (hasCushion ? 0.415 : 0.45) * S,
        seatTopY: (hasCushion ? 0.415 + 0.056 : 0.45) * S,
        plankThick: 0.044 * S,
        breadboardW: 0.072 * S,
        apronH: 0.092 * S,
        apronThick: 0.032 * S,
        legInsetX: 0.11 * S,
        legInsetZ: 0.075 * S,
        stretcherY: 0.145 * S,
        backH: 0.42 * S,
        backLeanZ: -0.075 * S,
        armH: 0.20 * S,
        cushionH,
        smooth: roleProfile.smoothness || 2.35
    });

    const matOak = makeMat('mat_oak_primary', 'wood_natural', {
        color: pal.oak, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matOakDark = makeMat('mat_oak_dark', 'wood_natural', {
        color: pal.oakDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_cushion_fabric', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBolster = makeMat('mat_bolster_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_courtesy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_oak_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3112';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E1E0A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLID OAK', w * 0.5, h * 0.40, w - 36);
        ctx.font = '600 20px Georgia, serif';
        ctx.fillText('WORKSHOP · 1924', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_primary) matByName.mat_oak_primary.color.set(p.oak);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.oakDark);
        if (matByName.mat_cushion_fabric) matByName.mat_cushion_fabric.color.set(p.cushion);
        if (matByName.mat_bolster_accent) matByName.mat_bolster_accent.color.set(aHex);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
        if (matByName.mat_courtesy_glow) {
            matByName.mat_courtesy_glow.color.set(gHex);
            setDayEmissive(matByName.mat_courtesy_glow, gHex, 0.14);
            setNightEmissive(matByName.mat_courtesy_glow, gHex, 1.45);
        }
    });

    // 1. Primary Seat Deck: 3 thick chamfered oak planks + 2 breadboard end cleats
    const innerPlankW = L.benchW - L.breadboardW * 2 + 0.012 * S;
    const plankGap = 0.008 * S;
    const plankD = (L.benchD - plankGap * 2) / 3;
    const seatCenterY = L.seatDeckY - L.plankThick * 0.5;
    for (let i = 0; i < 3; i++) {
        const pz = (i - 1) * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(
            `bench_seat_plank_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerPlankW, L.plankThick, plankD, 0.012 * S, 2, L.smooth)),
            matOak
        ));
        plank.position.set(0, seatCenterY, pz);
        plank.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = markNamedPart(makeMesh(
            `bench_breadboard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.breadboardW, L.plankThick + 0.004 * S, L.benchD + 0.004 * S, 0.013 * S, 2, L.smooth)),
            matOakDark
        ));
        cleat.position.set(sgn * (L.benchW * 0.5 - L.breadboardW * 0.5), seatCenterY - 0.001 * S, 0);
        animGroup.add(cleat);
    }

    // 2. Continuous Structural Apron Frame (front, recessed rear panel, and side aprons)
    const apronY = L.seatDeckY - L.plankThick - L.apronH * 0.5 + 0.012 * S;
    const legSpanX = L.benchW * 0.5 - L.legInsetX;
    const legSpanZ = L.benchD * 0.5 - L.legInsetZ;

    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        bakeConvexEdgeHighlight(makeRoundedBox(legSpanX * 2 + 0.03 * S, L.apronH, L.apronThick, 0.008 * S, 2, L.smooth)),
        matOak
    ));
    apronFront.position.set(0, apronY, legSpanZ);

    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(legSpanX * 2 + 0.03 * S, L.apronH, L.apronThick + 0.008 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matOak
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -legSpanZ);
    animGroup.add(apronFront, apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bench_apron_side_${tag}`,
            makeRoundedBox(L.apronThick, L.apronH, legSpanZ * 2 + 0.02 * S, 0.008 * S, 1, 2.5),
            matOakDark
        );
        sideApron.position.set(sgn * legSpanX, apronY, 0);
        animGroup.add(sideApron);
    }

    // 3. Turned Oak Legs + Brushed Brass Ferrules (watertight lathe profiles embedded into apron)
    const legTopY = L.seatDeckY - L.plankThick + 0.018 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.045 * S], [0.021 * S, 0.11 * S],
        [0.030 * S, 0.17 * S], [0.024 * S, 0.24 * S], [0.034 * S, legTopY - 0.04 * S],
        [0.036 * S, legTopY], [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.0255 * S, 0.048 * S], [0.024 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.005 * S, 0.011 * S], [0, 0.011 * S]
    ], 8);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legSpanX;
            const lz = sz * legSpanZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matOakDark));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);

            const bracket = makeMesh(
                `bench_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.052 * S, 0.006 * S, 1, 2.5)),
                matIron
            );
            bracket.position.set(lx - sx * 0.024 * S, apronY - L.apronH * 0.34, lz - sz * 0.018 * S);

            const rivet = makeMesh(`bench_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(lx, apronY, lz + sz * (L.apronThick * 0.5 + 0.002 * S));
            rivet.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;

            animGroup.add(leg, ferrule, bracket, rivet);
        }
        makeStrutBetween(
            `bench_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legSpanX, L.stretcherY, -legSpanZ],
            [sx * legSpanX, L.stretcherY, legSpanZ],
            0.020 * S, matOakDark, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // 4. Central H-Stretcher Beam, Mortise Wedges & 3-Slat Lower Storage Shelf
    const centerBeam = markNamedPart(makeMesh(
        'bench_stretcher_center',
        bakeConvexEdgeHighlight(makeRoundedBox(legSpanX * 2 + 0.08 * S, 0.036 * S, 0.044 * S, 0.007 * S, 2, 2.5)),
        matOakDark
    ));
    centerBeam.position.set(0, L.stretcherY - 0.004 * S, 0);
    animGroup.add(centerBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = makeMesh(
            `bench_tenon_wedge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.062 * S, 0.022 * S, 0.004 * S, 1, 2.4)),
            matBrass
        );
        wedge.position.set(sgn * (legSpanX + 0.030 * S), L.stretcherY - 0.002 * S, 0);
        wedge.rotation.z = sgn * -0.14;
        animGroup.add(wedge);
    }

    const slatLen = legSpanX * 2 - 0.03 * S;
    for (let i = 0; i < 3; i++) {
        const sz = (i - 1) * (legSpanZ * 0.62);
        const slat = makeMesh(
            `bench_shelf_slat_${i}`,
            makeRoundedBox(slatLen, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.5),
            matOak
        );
        slat.position.set(0, L.stretcherY + 0.020 * S, sz);
        animGroup.add(slat);
    }

    // 5. Front Artisan Maker Plaque & Under-Apron Courtesy Night Light Bar
    const plaqueFrame = markNamedPart(makeMesh(
        'bench_maker_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.6)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_maker_plaque_decal', plaqueFrame, plaqueDecalMat, [0.104 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const lightHousing = makeMesh(
        'bench_light_housing',
        makeRoundedBox(L.benchW * 0.44, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5),
        matIron
    );
    lightHousing.position.set(0, apronY - L.apronH * 0.5 - 0.004 * S, legSpanZ - 0.020 * S);
    const lightBar = markNamedPart(makeMesh(
        'bench_light_bar',
        makeRoundedBox(L.benchW * 0.40, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4),
        matGlow, false
    ));
    lightBar.position.set(0, apronY - L.apronH * 0.5 - 0.010 * S, legSpanZ - 0.020 * S);
    animGroup.add(lightHousing, lightBar);

    // 6. Optional Sculpted Spindle Backrest & Turned Armrests
    const backBaseZ = -L.benchD * 0.5 + 0.044 * S;
    const backTopY = L.seatDeckY + L.backH;
    const backTopZ = backBaseZ + L.backLeanZ;

    if (hasBackrest) {
        const postSpanX = L.benchW * 0.5 - 0.068 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postGeo = makeTaperedTube([
                [sgn * postSpanX, L.seatDeckY - L.plankThick * 0.7, backBaseZ],
                [sgn * postSpanX, L.seatDeckY + L.backH * 0.45, backBaseZ + L.backLeanZ * 0.42],
                [sgn * postSpanX, backTopY, backTopZ]
            ], [0.025 * S, 0.022 * S, 0.024 * S], 10, 10);
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matOakDark));
            animGroup.add(post);

            const finialGeo = makeLatheProfile([
                [0, 0], [0.020 * S, 0], [0.026 * S, 0.022 * S], [0.018 * S, 0.044 * S], [0, 0.050 * S]
            ], 10);
            const finial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sgn * postSpanX, backTopY - 0.005 * S, backTopZ);
            animGroup.add(finial);
            finialGeo.dispose();

            // Turned front armrest post + sculpted armrest
            const armFrontZ = L.benchD * 0.5 - 0.075 * S;
            const armY = L.seatDeckY + L.armH;
            const armPostGeo = makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.017 * S, L.armH * 0.48], [0.022 * S, L.armH + 0.015 * S], [0, L.armH + 0.015 * S]
            ], 10);
            const armPost = makeMesh(`bench_arm_post_${tag}`, armPostGeo, matOakDark);
            armPost.position.set(sgn * postSpanX, L.seatDeckY - 0.015 * S, armFrontZ);
            animGroup.add(armPost);
            armPostGeo.dispose();

            const armRail = markNamedPart(makeMesh(
                `bench_arm_rail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, L.benchD - 0.06 * S, 0.011 * S, 2, L.smooth)),
                matOak
            ));
            armRail.position.set(sgn * postSpanX, armY, -0.015 * S);
            animGroup.add(armRail);
        }

        const crestRail = markNamedPart(makeMesh(
            'bench_back_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(postSpanX * 2 + 0.06 * S, 0.072 * S, 0.038 * S, 0.012 * S, 2, L.smooth)),
            matOak
        ));
        crestRail.position.set(0, backTopY - 0.036 * S, backTopZ);
        crestRail.rotation.x = -0.17;

        const lowerRail = makeMesh(
            'bench_back_rail_low',
            makeRoundedBox(postSpanX * 2, 0.042 * S, 0.030 * S, 0.008 * S, 1, 2.5),
            matOakDark
        );
        lowerRail.position.set(0, L.seatDeckY + 0.088 * S, backBaseZ + L.backLeanZ * 0.22);
        lowerRail.rotation.x = -0.17;

        // Carved central back splat (detailed from both front and back 3/4 views)
        const splatH = L.backH - 0.14 * S;
        const splatY = L.seatDeckY + 0.09 * S + splatH * 0.5;
        const splatZ = backBaseZ + L.backLeanZ * 0.58;
        const splatFront = markNamedPart(makeMesh(
            'bench_back_splat_front',
            makeRecessedPanel(0.24 * S, splatH, 0.022 * S, 0.028 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
            matOak
        ));
        splatFront.position.set(0, splatY, splatZ + 0.006 * S);
        splatFront.rotation.x = -0.17;
        const splatBack = makeMesh(
            'bench_back_splat_back',
            makeRecessedPanel(0.24 * S, splatH, 0.022 * S, 0.028 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
            matOakDark
        );
        splatBack.position.set(0, splatY, splatZ - 0.006 * S);
        splatBack.rotation.set(0.17, Math.PI, 0);
        animGroup.add(crestRail, lowerRail, splatFront, splatBack);

        // Turned spindles flanking the central splat
        const sidePairs = Math.max(2, Math.round((benchLength - 0.75) * 2.6));
        const spindleH = L.backH - 0.12 * S;
        const spindleGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.015 * S, spindleH * 0.35],
            [0.012 * S, spindleH * 0.65], [0.014 * S, spindleH * 0.85],
            [0.011 * S, spindleH], [0, spindleH]
        ], 8);
        const usableSideSpan = postSpanX - 0.18 * S;
        for (const sgn of [-1, 1]) {
            for (let k = 0; k < sidePairs; k++) {
                const frac = (k + 0.5) / sidePairs;
                const sx = sgn * (0.16 * S + frac * usableSideSpan);
                const spindle = makeMesh(`bench_back_spindle_${sgn > 0 ? 'l' : 'r'}_${k}`, spindleGeo, matOak);
                spindle.position.set(sx, L.seatDeckY + 0.082 * S, backBaseZ + L.backLeanZ * 0.22);
                spindle.rotation.x = -0.17;
                animGroup.add(spindle);
            }
        }
        spindleGeo.dispose();
    }

    // 7. Optional Plump Tufted Seat Cushion, Tie Straps & Asymmetric Accent Bolster
    if (hasCushion) {
        const cushW = L.benchW - (hasBackrest ? 0.16 * S : 0.08 * S);
        const cushD = L.benchD - (hasBackrest ? 0.08 * S : 0.04 * S);
        const cushZ = hasBackrest ? 0.025 * S : 0;
        const cushY = L.seatDeckY + L.cushionH * 0.5 - 0.004 * S;

        const cushion = markNamedPart(makeMesh(
            'bench_seat_cushion',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.026 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, cushY, cushZ);
        animGroup.add(cushion);

        const tuftCount = Math.max(3, Math.round(benchLength * 2.4));
        const buttonGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.015 * S, 0.007 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        for (let i = 0; i < tuftCount; i++) {
            const tx = ((i + 0.5) / tuftCount - 0.5) * (cushW - 0.18 * S);
            const btn = makeMesh(`bench_cushion_tuft_${i}`, buttonGeo, matLeather);
            btn.position.set(tx, L.seatDeckY + L.cushionH - 0.007 * S, cushZ);
            animGroup.add(btn);
        }
        buttonGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(
                `bench_cushion_strap_${tag}`,
                makeRoundedBox(0.030 * S, L.cushionH + 0.008 * S, cushD + 0.012 * S, 0.006 * S, 1, 2.5),
                matLeather
            );
            strap.position.set(sgn * (cushW * 0.38), cushY, cushZ);
            const buckle = makeMesh(
                `bench_cushion_buckle_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
                matBrass
            );
            buckle.position.set(sgn * (cushW * 0.38), cushY, cushZ + cushD * 0.5 + 0.006 * S);
            animGroup.add(strap, buckle);
        }

        // Cozy asymmetric bolster pillow on the left (+X) end
        const rBolster = 0.072 * S;
        const bolsterLen = cushD * 0.78;
        const bolsterGeo = makeLatheProfile([
            [0, -bolsterLen * 0.5], [rBolster * 0.65, -bolsterLen * 0.48],
            [rBolster, -bolsterLen * 0.32], [rBolster * 1.04, 0],
            [rBolster, bolsterLen * 0.32], [rBolster * 0.65, bolsterLen * 0.48],
            [0, bolsterLen * 0.5]
        ], 14);
        const bolster = markNamedPart(makeMesh('bench_bolster_pillow', bolsterGeo, matBolster));
        bolster.rotation.set(Math.PI * 0.5 + 0.05, 0.16, -0.06);
        bolster.position.set(cushW * 0.38, L.seatDeckY + L.cushionH + rBolster * 0.78, cushZ - 0.01 * S);
        animGroup.add(bolster);
        bolsterGeo.dispose();
    }

    legGeo.dispose();
    ferruleGeo.dispose();
    rivetGeo.dispose();

    // 8. Standard Ergonomic Seating & Surface Sockets + Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.28, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [L.benchW * 0.28, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
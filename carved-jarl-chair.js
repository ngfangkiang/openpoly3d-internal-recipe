// Asset: carved_jarl_chair | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// High-backed Nordic Jarl throne chair with carved knotwork panels, forged iron braces, optional dragon finials & draped fur pelt.

export const meta = {
    id: 'carved_jarl_chair',
    name: 'Carved Jarl Chair',
    pack: 'viking_nordic',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'surface_placement'],
    sceneTags: ['chair', 'throne', 'viking', 'nordic', 'jarl', 'wood', 'carved', 'mead_hall', 'furniture', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'charred_ash', 'royal_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.84, min: 0.74, max: 0.96, step: 0.04 },
        backHeight: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.76, step: 0.08 },
        hasFurPelt: { type: 'boolean', group: 'structure', default: true },
        hasDragonFinials: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jarl High Seat',
            values: { colorway: 'aged_oak', accentColor: '', seatWidth: 0.84, backHeight: 1.56, hasFurPelt: true, hasDragonFinials: true, nightMode: false }
        },
        compact_min: {
            label: 'Austere Hall Chair',
            values: { colorway: 'aged_oak', accentColor: '', seatWidth: 0.74, backHeight: 1.32, hasFurPelt: false, hasDragonFinials: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Konung Throne',
            values: { colorway: 'royal_walnut', accentColor: '', seatWidth: 0.96, backHeight: 1.76, hasFurPelt: true, hasDragonFinials: true, nightMode: false }
        },
        night_or_state: {
            label: 'Hearthlight Rune Seat',
            values: { colorway: 'charred_ash', accentColor: '#FF9E2C', seatWidth: 0.88, backHeight: 1.64, hasFurPelt: true, hasDragonFinials: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Pelt Chieftain',
            values: { colorway: 'charred_ash', accentColor: '#00E5FF', seatWidth: 0.80, backHeight: 1.48, hasFurPelt: true, hasDragonFinials: false, nightMode: false }
        }
    },
    relatedAssets: ['viking_mead_table', 'nordic_hearth_brazier', 'carved_runestone_pillar', 'viking_longhall_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, cloneGeoSafe,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'charred_ash', 'royal_walnut'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.74, 0.96, 0.84);
    const backHeight = clamp(options.backHeight, 1.32, 1.76, 1.56);
    const hasFurPelt = options.hasFurPelt !== undefined ? Boolean(options.hasFurPelt) : true;
    const hasDragonFinials = options.hasDragonFinials !== undefined ? Boolean(options.hasDragonFinials) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, seatWidth, backHeight, hasFurPelt, hasDragonFinials, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: {
            woodMain: '#8C5B34', woodDark: '#59361C', carvingInk: '#3D2311',
            iron: '#363D46', bronze: '#D4A24C', leather: '#5A3422',
            fur: '#CFC4B4', glow: '#FF9E2C'
        },
        charred_ash: {
            woodMain: '#4E433B', woodDark: '#2E2723', carvingInk: '#1D1815',
            iron: '#2C323A', bronze: '#C79B52', leather: '#3F2820',
            fur: '#B8BDC4', glow: '#00E5FF'
        },
        royal_walnut: {
            woodMain: '#6E3F24', woodDark: '#472514', carvingInk: '#2B140A',
            iron: '#323842', bronze: '#DFB054', leather: '#7A282D',
            fur: '#DFD2BE', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        seatW: seatWidth,
        seatD: 0.64,
        seatY: 0.46,
        deckTopY: 0.425,
        deckThick: 0.056,
        apronH: 0.105,
        stretcherY: 0.145,
        armY: 0.71,
        backH: backHeight,
        postW: 0.092,
        postD: 0.092,
        frontPostX: seatWidth * 0.5 - 0.052,
        rearPostX: seatWidth * 0.5 - 0.056,
        frontZ: 0.255,
        rearZ: -0.255,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35),
        hasFurPelt,
        hasDragonFinials
    });

    const matWoodMain = makeMat('mat_jarl_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_jarl_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_jarl_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_jarl_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_jarl_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather'
    });
    const matFur = makeMat('mat_jarl_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRuneGlow = makeMat('mat_jarl_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFrontCarving = makeCanvasDecal('mat_jarl_knotwork_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.07;
        ctx.strokeStyle = pal.carvingInk;
        ctx.lineWidth = w * 0.034;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.014;
        ctx.strokeRect(pad * 1.45, pad * 1.45, w - pad * 2.9, h - pad * 2.9);

        const cx = w * 0.5, cy = h * 0.5;
        const rOuter = Math.min(w, h) * 0.31;
        ctx.strokeStyle = pal.carvingInk;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const x1 = cx + Math.cos(ang) * rOuter * 0.24;
            const y1 = cy + Math.sin(ang) * rOuter * 0.24;
            const x2 = cx + Math.cos(ang) * rOuter * 0.96;
            const y2 = cy + Math.sin(ang) * rOuter * 0.96;
            ctx.strokeStyle = i % 2 === 0 ? pal.bronze : pal.carvingInk;
            ctx.lineWidth = w * 0.022;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            const lx = cx + Math.cos(ang + Math.PI / 8) * rOuter * 0.58;
            const ly = cy + Math.sin(ang + Math.PI / 8) * rOuter * 0.58;
            ctx.strokeStyle = pal.carvingInk;
            ctx.lineWidth = w * 0.018;
            ctx.beginPath();
            ctx.arc(lx, ly, rOuter * 0.16, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = pal.bronze;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.carvingInk;
        ctx.lineWidth = w * 0.016;
        ctx.stroke();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const kx = cx + sx * (w * 0.30);
                const ky = cy + sy * (h * 0.34);
                ctx.strokeStyle = pal.carvingInk;
                ctx.lineWidth = w * 0.020;
                ctx.beginPath();
                ctx.arc(kx, ky, w * 0.055, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
    }, { width: 512, height: 512, roughness: 0.66, metalness: 0.12 });

    const matRearShield = makeCanvasDecal('mat_jarl_rear_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = pal.woodDark;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.carvingInk;
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bronze;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jarl_wood_main) matByName.mat_jarl_wood_main.color.set(p.woodMain);
        if (matByName.mat_jarl_wood_dark) matByName.mat_jarl_wood_dark.color.set(p.woodDark);
        if (matByName.mat_jarl_iron) matByName.mat_jarl_iron.color.set(p.iron);
        if (matByName.mat_jarl_bronze) matByName.mat_jarl_bronze.color.set(p.bronze);
        if (matByName.mat_jarl_leather) matByName.mat_jarl_leather.color.set(p.leather);
        if (matByName.mat_jarl_fur) matByName.mat_jarl_fur.color.set(p.fur);
        if (matByName.mat_jarl_rune_glow) {
            matByName.mat_jarl_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_jarl_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_jarl_rune_glow, g, 1.55);
        }
    });

    const addRivet = (name, pos, radius, mat) => {
        const geo = makeLatheProfile([[0, 0], [radius, 0], [radius * 0.92, radius * 0.45], [radius * 0.45, radius * 0.82], [0, radius * 0.92]], 8);
        const m = makeMesh(name, geo, mat, false);
        m.position.set(pos[0], pos[1], pos[2]);
        return m;
    };

    // 1. Rear Tall Throne Stile Posts & Carved Floor Plinths
    const footPlinthGeo = makeLatheProfile([
        [0, 0], [0.060, 0], [0.064, 0.025], [0.052, 0.062], [0.058, 0.088], [0.048, 0.115], [0, 0.115]
    ], 12);
    const frontLegGeo = makeLatheProfile([
        [0, 0], [0.052, 0], [0.056, 0.026], [0.040, 0.068], [0.048, 0.115],
        [0.036, 0.175], [0.044, 0.255], [0.042, L.deckTopY - L.deckThick], [0, L.deckTopY - L.deckThick]
    ], 12);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';

        const rearPlinth = makeMesh(`throne_rear_plinth_${side}`, cloneGeoSafe(footPlinthGeo), matWoodDark);
        rearPlinth.position.set(sx * L.rearPostX, 0, L.rearZ);
        animGroup.add(rearPlinth);

        const postH = L.backH - 0.085;
        const rearPost = markNamedPart(makeMesh(
            `throne_rear_post_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016, 2, L.smooth)),
            matWoodDark
        ));
        rearPost.position.set(sx * L.rearPostX, 0.085 + postH * 0.5, L.rearZ);
        animGroup.add(rearPost);

        for (const [bi, by] of [L.seatY - 0.04, L.armY + 0.02, L.backH - 0.16].entries()) {
            const band = makeMesh(
                `throne_post_band_${side}_${bi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.036, L.postD + 0.016, 0.008, 1, 2.6)),
                matIron
            );
            band.position.set(sx * L.rearPostX, by, L.rearZ);
            animGroup.add(band);

            const studF = addRivet(`throne_post_stud_f_${side}_${bi}`, [sx * L.rearPostX, by, L.rearZ + L.postD * 0.5 + 0.007], 0.010, matBronze);
            studF.rotation.x = Math.PI * 0.5;
            const studB = addRivet(`throne_post_stud_b_${side}_${bi}`, [sx * L.rearPostX, by, L.rearZ - L.postD * 0.5 - 0.007], 0.010, matBronze);
            studB.rotation.x = -Math.PI * 0.5;
            animGroup.add(studF, studB);
        }

        // Front carved turned leg + upper armrest post
        const frontLeg = markNamedPart(makeMesh(`throne_front_leg_${side}`, cloneGeoSafe(frontLegGeo), matWoodDark));
        frontLeg.position.set(sx * L.frontPostX, 0, L.frontZ);
        animGroup.add(frontLeg);

        const upperPostH = L.armY - (L.deckTopY - L.deckThick) + 0.02;
        const frontUpperPost = makeMesh(
            `throne_arm_post_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.078, upperPostH, 0.078, 0.014, 2, L.smooth)),
            matWoodDark
        );
        frontUpperPost.position.set(sx * L.frontPostX, (L.deckTopY - L.deckThick) + upperPostH * 0.5 - 0.01, L.frontZ);
        animGroup.add(frontUpperPost);

        const armCollar = makeMesh(
            `throne_arm_collar_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.032, 0.092, 0.007, 1, 2.6)),
            matIron
        );
        armCollar.position.set(sx * L.frontPostX, L.armY - 0.06, L.frontZ);
        animGroup.add(armCollar);
    }
    footPlinthGeo.dispose();
    frontLegGeo.dispose();

    // 2. Continuous Apron Box Frame & Lower H-Stretchers
    const apronY = L.deckTopY - L.deckThick - L.apronH * 0.5 + 0.012;
    const innerSpanX = L.rearPostX * 2 - L.postW + 0.02;
    const innerSpanZ = L.frontZ - L.rearZ - 0.06;

    const apronFront = markNamedPart(makeMesh(
        'throne_apron_front',
        makeRecessedPanel(innerSpanX, L.apronH, 0.048, 0.020, 0.016, 0.006, { face: '+z' }),
        matWoodMain
    ));
    apronFront.position.set(0, apronY, L.frontZ - 0.01);

    const apronBack = makeMesh(
        'throne_apron_back',
        makeRecessedPanel(innerSpanX, L.apronH, 0.048, 0.020, 0.016, 0.006, { face: '-z' }),
        matWoodMain
    );
    apronBack.position.set(0, apronY, L.rearZ + 0.01);
    animGroup.add(apronFront, apronBack);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const apronSide = makeMesh(
            `throne_apron_side_${side}`,
            makeRoundedBox(0.046, L.apronH, innerSpanZ, 0.009, 1, 2.5),
            matWoodMain
        );
        apronSide.position.set(sx * (L.frontPostX - 0.004), apronY, 0);
        animGroup.add(apronSide);

        makeStrutBetween(
            `throne_stretcher_side_${side}`,
            [sx * L.frontPostX, L.stretcherY, L.frontZ],
            [sx * L.rearPostX, L.stretcherY, L.rearZ],
            0.024, matWoodDark, { parent: animGroup, embed: 0.022 }
        );
    }

    makeStrutBetween(
        'throne_stretcher_center',
        [-L.frontPostX, L.stretcherY, 0.02],
        [L.frontPostX, L.stretcherY, 0.02],
        0.022, matWoodDark, { parent: animGroup, embed: 0.022 }
    );
    makeStrutBetween(
        'throne_stretcher_rear',
        [-L.rearPostX, L.stretcherY + 0.015, L.rearZ],
        [L.rearPostX, L.stretcherY + 0.015, L.rearZ],
        0.024, matWoodDark, { parent: animGroup, embed: 0.022 }
    );

    const frontBoss = addRivet('throne_apron_boss', [0, apronY, L.frontZ + 0.016], 0.024, matBronze);
    frontBoss.rotation.x = Math.PI * 0.5;
    animGroup.add(frontBoss);

    // 3. Thick Planked Seat Deck & Cushion / Carved Seat Pad
    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.04, L.deckThick, L.seatD, 0.018, 2, L.smooth)),
        matWoodMain
    ));
    seatDeck.position.set(0, L.deckTopY - L.deckThick * 0.5, 0.015);
    animGroup.add(seatDeck);

    if (L.hasFurPelt) {
        const cushion = markNamedPart(makeMesh(
            'throne_leather_cushion',
            makeRoundedBox(L.seatW - 0.17, 0.068, L.seatD - 0.13, 0.026, 3, 2.2),
            matLeather
        ));
        cushion.position.set(0, L.deckTopY + 0.026, 0.025);
        animGroup.add(cushion);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const strap = makeMesh(
                `throne_cushion_strap_${side}`,
                makeRoundedBox(0.032, 0.074, 0.042, 0.006, 1, 2.5),
                matWoodDark
            );
            strap.position.set(sx * (L.seatW * 0.5 - 0.13), L.deckTopY + 0.024, L.frontZ - 0.05);
            const buckle = makeMesh(
                `throne_cushion_buckle_${side}`,
                makeRoundedBox(0.040, 0.026, 0.016, 0.004, 1, 2.6),
                matBronze
            );
            buckle.position.set(sx * (L.seatW * 0.5 - 0.13), L.deckTopY + 0.024, L.frontZ - 0.025);
            animGroup.add(strap, buckle);
        }
    } else {
        const woodPad = markNamedPart(makeMesh(
            'throne_seat_inlay',
            makeRecessedPanel(L.seatW - 0.19, 0.036, L.seatD - 0.15, 0.032, 0.012, 0.006, { upAxis: '+y' }),
            matWoodDark
        ));
        woodPad.position.set(0, L.deckTopY + 0.014, 0.02);
        animGroup.add(woodPad);
    }

    // 4. Sculpted Armrests & Carved Side Balustrade Panels
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.016, 0.05], [0.026, 0.12], [0.015, 0.19], [0.022, 0.24], [0, 0.24]
    ], 10);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const armX = sx * (L.frontPostX + 0.006);
        const armLen = (L.frontZ - L.rearZ) + 0.14;

        const armrest = markNamedPart(makeMesh(
            `throne_armrest_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.054, armLen, 0.018, 2, L.smooth)),
            matWoodMain
        ));
        armrest.position.set(armX, L.armY, 0.035);
        animGroup.add(armrest);

        const sideRailLow = makeMesh(
            `throne_side_rail_low_${side}`,
            makeRoundedBox(0.052, 0.046, innerSpanZ, 0.009, 1, 2.5),
            matWoodDark
        );
        sideRailLow.position.set(sx * L.frontPostX, L.deckTopY + 0.026, 0);
        animGroup.add(sideRailLow);

        for (let si = 0; si < 3; si++) {
            const sz = -0.14 + si * 0.14;
            const spindle = makeMesh(`throne_side_spindle_${side}_${si}`, cloneGeoSafe(spindleGeo), matWoodMain);
            spindle.position.set(sx * L.frontPostX, L.deckTopY + 0.042, sz);
            animGroup.add(spindle);
        }

        if (L.hasDragonFinials) {
            const scrollPts = [
                [-0.04, -0.025], [0.045, -0.025], [0.072, -0.005], [0.068, 0.032],
                [0.036, 0.048], [-0.012, 0.036], [-0.04, 0.025]
            ];
            const armScroll = makeMesh(
                `throne_arm_scroll_${side}`,
                bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.092, 0.010, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 })),
                matWoodDark
            );
            armScroll.position.set(armX, L.armY + 0.005, L.frontZ + 0.095);
            animGroup.add(armScroll);

            const bossSide = addRivet(`throne_arm_boss_${side}`, [armX + sx * 0.056, L.armY + 0.005, L.frontZ + 0.11], 0.016, matBronze);
            bossSide.rotation.z = -sx * Math.PI * 0.5;
            animGroup.add(bossSide);
        }
    }
    spindleGeo.dispose();

    // 5. High Carved Backrest, Arched Crown Pediment & Front/Rear Knotwork Panels
    const backSpanW = L.rearPostX * 2 - L.postW + 0.024;
    const backPanelBotY = L.deckTopY + 0.05;
    const backPanelTopY = L.backH - 0.24;
    const backPanelH = backPanelTopY - backPanelBotY;
    const backPanelMidY = (backPanelBotY + backPanelTopY) * 0.5;

    const backFrame = markNamedPart(makeMesh(
        'throne_back_frame',
        makeRecessedPanel(backSpanW, backPanelH, 0.076, 0.056, 0.022, 0.008, { face: '+z' }),
        matWoodMain
    ));
    backFrame.position.set(0, backPanelMidY, L.rearZ);
    animGroup.add(backFrame);

    const plaqueW = backSpanW - 0.145;
    const plaqueH = backPanelH - 0.145;
    const frontPlaque = markNamedPart(makeMesh(
        'throne_front_carving_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020, 0.008, 2, 2.5)),
        matWoodDark
    ));
    frontPlaque.position.set(0, backPanelMidY, L.rearZ + 0.026);
    animGroup.add(frontPlaque);

    mountSurfaceDecal('decal_jarl_front_knotwork', frontPlaque, matFrontCarving, [plaqueW * 0.90, Math.min(plaqueW * 0.90, plaqueH * 0.90)], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Rear Backrest Detail (Prevents blank back_34)
    const rearRecess = markNamedPart(makeMesh(
        'throne_back_rear_panel',
        makeRecessedPanel(backSpanW - 0.04, backPanelH - 0.06, 0.028, 0.042, 0.012, 0.006, { face: '-z' }),
        matWoodDark
    ));
    rearRecess.position.set(0, backPanelMidY, L.rearZ - 0.036);
    animGroup.add(rearRecess);

    const braceHalfW = backSpanW * 0.42;
    const braceHalfH = backPanelH * 0.38;
    makeStrutBetween(
        'throne_rear_iron_brace_a',
        [-braceHalfW, backPanelMidY - braceHalfH, L.rearZ - 0.046],
        [braceHalfW, backPanelMidY + braceHalfH, L.rearZ - 0.046],
        0.014, matIron, { parent: animGroup, embed: 0.008 }
    );
    makeStrutBetween(
        'throne_rear_iron_brace_b',
        [braceHalfW, backPanelMidY - braceHalfH, L.rearZ - 0.046],
        [-braceHalfW, backPanelMidY + braceHalfH, L.rearZ - 0.046],
        0.014, matIron, { parent: animGroup, embed: 0.008 }
    );

    const rearDiscGeo = makeLatheProfile([
        [0, 0], [0.115, 0], [0.118, 0.014], [0.104, 0.024], [0, 0.024]
    ], 16);
    const rearMedallion = markNamedPart(makeMesh('throne_rear_medallion', rearDiscGeo, matBronze));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, backPanelMidY, L.rearZ - 0.052);
    animGroup.add(rearMedallion);
    rearDiscGeo.dispose();

    mountSurfaceDecal('decal_jarl_rear_shield', rearMedallion, matRearShield, [0.19, 0.19], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Arched Nordic Crown Pediment & Glowing Rune Crest
    const halfArchW = backSpanW * 0.52;
    const archPts = [
        [-halfArchW, 0],
        [halfArchW, 0],
        [halfArchW, 0.11],
        [halfArchW * 0.62, 0.21],
        [halfArchW * 0.22, 0.275],
        [0, 0.305],
        [-halfArchW * 0.22, 0.275],
        [-halfArchW * 0.62, 0.21],
        [-halfArchW, 0.11]
    ];
    const crownArch = markNamedPart(makeMesh(
        'throne_crown_pediment',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.082, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 })),
        matWoodDark
    ));
    crownArch.position.set(0, backPanelTopY - 0.02, L.rearZ);
    animGroup.add(crownArch);

    const runeRingGeo = makeLatheProfile([
        [0, 0], [0.068, 0], [0.072, 0.016], [0.056, 0.024], [0, 0.024]
    ], 16);
    const runeBezel = markNamedPart(makeMesh('throne_crest_bezel', runeRingGeo, matBronze));
    runeBezel.rotation.x = Math.PI * 0.5;
    runeBezel.position.set(0, backPanelTopY + 0.125, L.rearZ + 0.036);
    animGroup.add(runeBezel);
    runeRingGeo.dispose();

    const runeCoreGeo = makeLatheProfile([
        [0, 0], [0.046, 0], [0.044, 0.010], [0.024, 0.016], [0, 0.018]
    ], 12);
    const runeCore = makeMesh('throne_crest_rune_core', runeCoreGeo, matRuneGlow, false);
    runeCore.rotation.x = Math.PI * 0.5;
    runeCore.position.set(0, backPanelTopY + 0.125, L.rearZ + 0.052);
    animGroup.add(runeCore);
    runeCoreGeo.dispose();

    // 6. Structure Option: Carved Viking Dragon-Head Finials vs Stepped Timber Caps
    if (L.hasDragonFinials) {
        const dragonPts = [
            [-0.042, 0], [0.042, 0], [0.048, 0.08], [0.065, 0.15],
            [0.095, 0.195], [0.088, 0.235], [0.045, 0.255], [0.018, 0.225],
            [0.022, 0.285], [-0.018, 0.305], [-0.046, 0.245], [-0.056, 0.14]
        ];
        const dragonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dragonPts, 0.062, 0.010, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 }));

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const finial = markNamedPart(makeMesh(`throne_dragon_finial_${side}`, cloneGeoSafe(dragonGeo), matWoodMain));
            finial.position.set(sx * L.rearPostX, L.backH - 0.015, L.rearZ);
            finial.rotation.y = sx * 0.18;
            animGroup.add(finial);

            const eyeGeo = new THREE.SphereGeometry(0.011, 8, 6);
            const eye = makeMesh(`throne_dragon_eye_${side}`, eyeGeo, matRuneGlow, false);
            eye.position.set(sx * (L.rearPostX + 0.028), L.backH + 0.195, L.rearZ + 0.046);
            animGroup.add(eye);
            eyeGeo.dispose();
        }
        dragonGeo.dispose();
    } else {
        const capGeo = makeLatheProfile([
            [0, 0], [0.066, 0], [0.068, 0.032], [0.048, 0.068], [0.022, 0.098], [0, 0.112]
        ], 8);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`throne_post_cap_${side}`, cloneGeoSafe(capGeo), matWoodDark));
            cap.position.set(sx * L.rearPostX, L.backH - 0.01, L.rearZ);
            cap.rotation.y = Math.PI * 0.25;
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    // 7. Structure Option: Asymmetric Draped Wolf/Bear Fur Pelt (Hero Focal Asymmetry)
    if (L.hasFurPelt) {
        const peltX = L.seatW * 0.24;
        const peltBack = markNamedPart(makeMesh(
            'throne_fur_pelt_drape',
            makeSubdividedSheet(0.32, 0.56, 0.034, {
                segX: 8, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.15,
                curveZ: 0.045, slopeZ: 0.05, wrapCurvX: 1.2, pleatAmp: 0.014, pleatCount: 3, centered: true
            }),
            matFur
        ));
        peltBack.position.set(peltX, backPanelTopY - 0.24, L.rearZ + 0.062);
        peltBack.rotation.set(0.08, -0.14, -0.12 + (rand() - 0.5) * 0.04);
        animGroup.add(peltBack);

        const peltShoulder = makeMesh(
            'throne_fur_pelt_crest',
            makeSmoothBlob(0.115, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.8, scaleX: 1.45, scaleY: 0.65, scaleZ: 1.15, seed: 17 }),
            matFur
        );
        peltShoulder.position.set(peltX + 0.02, backPanelTopY - 0.01, L.rearZ + 0.025);
        peltShoulder.rotation.set(0.12, -0.18, -0.15);
        animGroup.add(peltShoulder);

        const peltSeatFold = makeMesh(
            'throne_fur_pelt_lap',
            makeSmoothBlob(0.12, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.4, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.35, seed: 31 }),
            matFur
        );
        peltSeatFold.position.set(peltX - 0.02, L.deckTopY + 0.052, L.rearZ + 0.19);
        peltSeatFold.rotation.set(0.05, 0.22, 0.04);
        animGroup.add(peltSeatFold);
    }

    // 8. Ergonomic Sockets & Analytical Physics Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.03], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-(L.frontPostX + 0.006), L.armY + 0.027, L.frontZ - 0.04], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_jarl_chair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.armY * 0.5, 0.01],
        halfExtents: [L.seatW * 0.52, L.armY * 0.5, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_jarl_chair_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatY + L.backH) * 0.5, L.rearZ],
        halfExtents: [L.seatW * 0.5, (L.backH - L.seatY) * 0.5 + 0.12, 0.09],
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
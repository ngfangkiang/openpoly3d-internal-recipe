// Asset: floating_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'floating_shelf',
    name: 'Artisan Floating Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_storage', 'display_shelf', 'surface_placement'],
    sceneTags: ['shelf', 'floating_shelf', 'furniture', 'interior', 'wood', 'decor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.75, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasDecorProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Shelf', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.10, shelfTiers: 1, hasDecorProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Oak', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.75, shelfTiers: 1, hasDecorProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Double Tier Gallery', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.45, shelfTiers: 2, hasDecorProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Espresso Night Glow', values: { colorway: 'matte_espresso', accentColor: '#FF9E2C', widthSpan: 1.15, shelfTiers: 2, hasDecorProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Twin Oak', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.25, shelfTiers: 2, hasDecorProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'cozy_reading_armchair', 'ceramic_table_lamp', 'wall_framed_triptych'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_espresso'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.75, 1.45, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 1, 2, 1);
    const hasDecorProps = options.hasDecorProps !== undefined ? Boolean(options.hasDecorProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasDecorProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#8B5A32', woodDark: '#6A4121', brass: '#D4A24C', iron: '#353B44',
            ceramic: '#C96A4B', ceramicAlt: '#F2E7D8', foliage: '#4F8F5B',
            bookA: '#2E6A6F', bookB: '#C93B4B', bookC: '#495D7A', pages: '#FFF5E1',
            glow: '#FF9E2C', artBg: '#F6EEDF', artAccent: '#C96A4B'
        },
        nordic_oak: {
            wood: '#D6B485', woodDark: '#B38E5D', brass: '#B8C4D0', iron: '#4A5260',
            ceramic: '#F2EAE0', ceramicAlt: '#D9C7B4', foliage: '#5B9A76',
            bookA: '#2F5B9E', bookB: '#D48A4C', bookC: '#3B7A68', pages: '#FAF6EE',
            glow: '#FFE49E', artBg: '#F4F7FA', artAccent: '#2F5B9E'
        },
        matte_espresso: {
            wood: '#4A3425', woodDark: '#312117', brass: '#CFA86A', iron: '#242830',
            ceramic: '#3D434D', ceramicAlt: '#E6DDD0', foliage: '#5A8C4A',
            bookA: '#B83B48', bookB: '#3A586B', bookC: '#7A6348', pages: '#F5EAD6',
            glow: '#00E5FF', artBg: '#EFEAE2', artAccent: '#3A586B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sm = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.26 * S,
        plankH: 0.048 * S,
        bracketH: 0.15 * S,
        tierGap: 0.36 * S,
        tier1BotY: 0.15 * S,
        tier1MidY: 0.15 * S + 0.024 * S,
        tier1TopY: 0.15 * S + 0.048 * S,
        tier2BotY: 0.15 * S + 0.048 * S + 0.36 * S,
        tier2MidY: 0.15 * S + 0.048 * S + 0.36 * S + 0.024 * S,
        tier2TopY: 0.15 * S + 0.048 * S + 0.36 * S + 0.048 * S,
        backZ: -0.13 * S,
        frontZ: 0.13 * S,
        bracketX: widthSpan * 0.34 * S,
        shelfTiers,
        hasDecorProps,
        sm
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_decor_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.04
    });
    const matCeramicAlt = makeMat('mat_decor_ceramic_alt', 'primary_surface', {
        color: pal.ceramicAlt, roughness: 0.44, metalness: 0.04
    });
    const matFoliage = makeMat('mat_decor_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.58, metalness: 0.02
    });
    const matSoil = makeMat('mat_decor_soil', 'stone_mineral', {
        color: '#4A3628', roughness: 0.90, metalness: 0.0
    });
    const matBookA = makeMat('mat_decor_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_decor_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_decor_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_decor_pages', 'secondary_trim', {
        color: pal.pages, roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_shelf_maker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1C0E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO.04', w * 0.5, h * 0.42, w - 36);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MAX LOAD 25 KG', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: true });

    const matArtDecal = makeCanvasDecal('decal_shelf_art_print', (ctx, w, h) => {
        ctx.fillStyle = pal.artBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.artAccent;
        ctx.beginPath();
        ctx.arc(w * 0.62, h * 0.32, w * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3E5C54';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.84);
        ctx.lineTo(w * 0.38, h * 0.44);
        ctx.lineTo(w * 0.66, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2A3E3A';
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.84);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.94, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#6E5A44';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_decor_ceramic) matByName.mat_decor_ceramic.color.set(p.ceramic);
        if (matByName.mat_decor_ceramic_alt) matByName.mat_decor_ceramic_alt.color.set(p.ceramicAlt);
        if (matByName.mat_decor_foliage) matByName.mat_decor_foliage.color.set(p.foliage);
        if (matByName.mat_decor_book_a) matByName.mat_decor_book_a.color.set(p.bookA);
        if (matByName.mat_decor_book_b) matByName.mat_decor_book_b.color.set(p.bookB);
        if (matByName.mat_decor_book_c) matByName.mat_decor_book_c.color.set(p.bookC);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(g);
            setDayEmissive(matByName.mat_shelf_glow, g, 0.18);
            setNightEmissive(matByName.mat_shelf_glow, g, 1.45);
        }
    });

    const boltGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.008 * S], [0.005 * S, 0.011 * S], [0, 0.011 * S]
    ], 6);
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.006 * S, 0.004 * S], [0.003 * S, 0.006 * S], [0, 0.006 * S]
    ], 8);

    const buildShelfTier = (tierIdx, botY, midY) => {
        const tTag = `t${tierIdx}`;
        const plank = markNamedPart(makeMesh(
            `shelf_plank_${tTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.plankH, L.shelfD, 0.012 * S, 2, L.sm)),
            matWood
        ));
        plank.position.set(0, midY, 0);
        animGroup.add(plank);

        const frontTrim = makeMesh(
            `shelf_front_trim_${tTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.06 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        frontTrim.position.set(0, midY, L.frontZ + 0.002 * S);
        animGroup.add(frontTrim);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const endCap = makeMesh(
                `shelf_end_cap_${sideTag}_${tTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.plankH - 0.016 * S, L.shelfD - 0.044 * S, 0.003 * S, 1, 2.5)),
                matBrass
            );
            endCap.position.set(sgn * (L.shelfW * 0.5 + 0.002 * S), midY, 0);
            animGroup.add(endCap);
        }

        const ledHousing = makeMesh(
            `shelf_led_housing_${tTag}`,
            makeRecessedPanel(L.shelfW * 0.72, 0.018 * S, 0.036 * S, 0.006 * S, 0.010 * S, 0.002 * S, { upAxis: '-y' }),
            matIron
        );
        ledHousing.position.set(0, botY - 0.004 * S, -0.02 * S);
        const ledBar = makeMesh(
            `shelf_led_diffuser_${tTag}`,
            makeRoundedBox(L.shelfW * 0.66, 0.008 * S, 0.020 * S, 0.002 * S, 1, 2.4),
            matGlow,
            false
        );
        ledBar.position.set(0, botY - 0.009 * S, -0.02 * S);
        animGroup.add(ledHousing, ledBar);

        const rearCleat = markNamedPart(makeMesh(
            `shelf_rear_cleat_${tTag}`,
            makeRecessedPanel(L.shelfW - 0.08 * S, L.plankH - 0.010 * S, 0.024 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
            matWoodDark
        ));
        rearCleat.position.set(0, midY, L.backZ - 0.006 * S);
        animGroup.add(rearCleat);

        const cableCh = makeMesh(
            `shelf_cable_channel_${tTag}`,
            makeRoundedBox(L.shelfW * 0.44, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5),
            matIron
        );
        cableCh.position.set(0, botY + 0.004 * S, L.backZ - 0.022 * S);
        animGroup.add(cableCh);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const kx = sgn * L.bracketX;
            const plate = makeMesh(
                `shelf_keyhole_plate_${sideTag}_${tTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.5)),
                matBrass
            );
            plate.position.set(kx, midY, L.backZ - 0.019 * S);
            const bolt = makeMesh(`shelf_anchor_bolt_${sideTag}_${tTag}`, boltGeo, matIron);
            bolt.rotation.x = -Math.PI * 0.5;
            bolt.position.set(kx, midY, L.backZ - 0.022 * S);
            animGroup.add(plate, bolt);
        }

        if (tierIdx === 1) {
            const rearPlaque = makeMesh(
                'shelf_rear_plaque',
                bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.5)),
                matBrass
            );
            rearPlaque.position.set(0, midY + 0.002 * S, L.backZ - 0.020 * S);
            animGroup.add(rearPlaque);
            mountSurfaceDecal('shelf_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.082 * S, 0.022 * S], {
                face: '-z', surfaceOffset: 0.0045
            });
        }
    };

    buildShelfTier(1, L.tier1BotY, L.tier1MidY);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.bracketX;

        const wallFlange = markNamedPart(makeMesh(
            `shelf_bracket_flange_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bracketH + 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
            matIron
        ));
        wallFlange.position.set(bx, L.bracketH * 0.5 + 0.006 * S, L.backZ + 0.016 * S);

        const cradleArm = markNamedPart(makeMesh(
            `shelf_bracket_arm_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, L.shelfD * 0.72, 0.004 * S, 1, 2.5)),
            matIron
        ));
        cradleArm.position.set(bx, L.tier1BotY - 0.006 * S, -L.shelfD * 0.08);
        animGroup.add(wallFlange, cradleArm);

        makeStrutBetween(
            `shelf_bracket_brace_${sideTag}`,
            [bx, 0.026 * S, L.backZ + 0.022 * S],
            [bx, L.tier1BotY - 0.008 * S, L.shelfD * 0.20],
            0.009 * S,
            matBrass,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );

        for (const [ri, ry] of [0.032 * S, L.bracketH - 0.034 * S].entries()) {
            const rv = makeMesh(`shelf_bracket_rivet_${sideTag}_${ri + 1}`, rivetGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(bx, ry, L.backZ + 0.024 * S);
            animGroup.add(rv);
        }
    }

    if (L.shelfTiers === 2) {
        buildShelfTier(2, L.tier2BotY, L.tier2MidY);
        const railH = L.tier2TopY - L.tier1BotY + 0.04 * S;
        const railMidY = (L.tier1BotY + L.tier2TopY) * 0.5;
        const finialGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.bracketX;
            const rail = markNamedPart(makeMesh(
                `shelf_vertical_rail_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, railH, 0.020 * S, 0.004 * S, 1, 2.5)),
                matIron
            ));
            rail.position.set(rx, railMidY, L.backZ - 0.006 * S);
            const capTop = makeMesh(`shelf_rail_finial_top_${sideTag}`, finialGeo, matBrass);
            capTop.position.set(rx, railMidY + railH * 0.5 - 0.004 * S, L.backZ - 0.006 * S);
            const capBot = makeMesh(`shelf_rail_finial_bot_${sideTag}`, finialGeo, matBrass);
            capBot.rotation.x = Math.PI;
            capBot.position.set(rx, railMidY - railH * 0.5 + 0.004 * S, L.backZ - 0.006 * S);
            animGroup.add(rail, capTop, capBot);
        }
        finialGeo.dispose();
    }

    if (L.hasDecorProps) {
        const y1 = L.tier1TopY;

        const bookGroup = makeGroup('decor_book_cluster');
        bookGroup.position.set(-L.shelfW * 0.31, y1, 0.01 * S);
        const bookendBase = makeMesh('decor_bookend_base', makeRoundedBox(0.068 * S, 0.008 * S, 0.12 * S, 0.002 * S, 1, 2.5), matBrass);
        bookendBase.position.set(-0.028 * S, 0.002 * S, 0);
        const bookendWall = makeMesh('decor_bookend_wall', makeRoundedBox(0.010 * S, 0.13 * S, 0.12 * S, 0.003 * S, 1, 2.5), matBrass);
        bookendWall.position.set(-0.058 * S, 0.063 * S, 0);
        bookGroup.add(bookendBase, bookendWall);

        const bookSpecs = [
            { name: 'book_1', x: -0.036 * S, h: 0.165 * S, t: 0.028 * S, d: 0.135 * S, tiltZ: 0, mat: matBookA },
            { name: 'book_2', x: -0.004 * S, h: 0.148 * S, t: 0.026 * S, d: 0.126 * S, tiltZ: 0.02, mat: matBookB },
            { name: 'book_3', x: 0.038 * S, h: 0.156 * S, t: 0.024 * S, d: 0.130 * S, tiltZ: 0.22, mat: matBookC }
        ];
        for (const b of bookSpecs) {
            const bHolder = makeGroup(`decor_${b.name}_holder`);
            bHolder.position.set(b.x, -0.002 * S, (rand() - 0.5) * 0.012 * S);
            bHolder.rotation.z = b.tiltZ;
            const cover = markNamedPart(makeMesh(`decor_${b.name}_cover`, makeRoundedBox(b.t, b.h, b.d, 0.004 * S, 1, 2.4), b.mat));
            cover.position.set(0, b.h * 0.5, 0);
            const pages = makeMesh(`decor_${b.name}_pages`, makeRoundedBox(b.t - 0.008 * S, b.h - 0.012 * S, b.d - 0.008 * S, 0.002 * S, 1, 2.5), matPages);
            pages.position.set(0, b.h * 0.5, -0.006 * S);
            bHolder.add(cover, pages);
            bookGroup.add(bHolder);
        }
        animGroup.add(bookGroup);

        const frameGroup = makeGroup('decor_art_frame_group');
        frameGroup.position.set(-L.shelfW * 0.02, y1, -0.015 * S);
        frameGroup.rotation.y = 0.06;
        const frameOuter = markNamedPart(makeMesh(
            'decor_art_frame',
            makeRecessedPanel(0.15 * S, 0.19 * S, 0.022 * S, 0.016 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
            matWoodDark
        ));
        frameOuter.position.set(0, 0.092 * S, 0);
        frameOuter.rotation.x = -0.18;
        frameGroup.add(frameOuter);
        mountSurfaceDecal('decor_art_print_decal', frameOuter, matArtDecal, [0.114 * S, 0.154 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.0045
        });
        makeStrutBetween(
            'decor_art_kickstand',
            [0, 0.10 * S, -0.014 * S],
            [0, -0.004 * S, -0.072 * S],
            0.0055 * S,
            matBrass,
            { parent: frameGroup, embed: 0.008 * S, radialSeg: 6 }
        );
        animGroup.add(frameGroup);

        const candleX = L.shelfW * 0.17;
        const candleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.042 * S, 0.076 * S],
            [0.038 * S, 0.084 * S], [0, 0.084 * S]
        ], 14);
        const candleJar = markNamedPart(makeMesh('decor_candle_jar', candleGeo, matCeramicAlt));
        candleJar.position.set(candleX, y1 - 0.004 * S, 0.022 * S);
        const candleCollarGeo = makeLatheProfile([
            [0, 0], [0.043 * S, 0], [0.043 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const candleCollar = makeMesh('decor_candle_collar', candleCollarGeo, matBrass);
        candleCollar.position.set(candleX, y1 + 0.066 * S, 0.022 * S);
        const candleGlow = makeMesh('decor_candle_flame', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.4, seed: 11 }), matGlow, false);
        candleGlow.position.set(candleX, y1 + 0.090 * S, 0.022 * S);
        animGroup.add(candleJar, candleCollar, candleGlow);
        candleGeo.dispose();
        candleCollarGeo.dispose();

        const potX = L.shelfW * 0.34;
        const potGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.058 * S, 0.036 * S], [0.062 * S, 0.096 * S],
            [0.066 * S, 0.112 * S], [0.056 * S, 0.116 * S], [0, 0.116 * S]
        ], 16);
        const potMesh = markNamedPart(makeMesh('decor_plant_pot', potGeo, matCeramic));
        potMesh.position.set(potX, y1 - 0.004 * S, 0.006 * S);
        const soilGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.012 * S], [0, 0.016 * S]], 12);
        const soilMesh = makeMesh('decor_plant_soil', soilGeo, matSoil);
        soilMesh.position.set(potX, y1 + 0.106 * S, 0.006 * S);
        animGroup.add(potMesh, soilMesh);
        potGeo.dispose();
        soilGeo.dispose();

        const leafGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.72, scaleY: 0.42, scaleZ: 1.65, seed: 23 });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.25;
            const leaf = makeMesh(`decor_succulent_leaf_${i + 1}`, leafGeo, matFoliage);
            leaf.position.set(potX + Math.sin(ang) * 0.028 * S, y1 + 0.124 * S, 0.006 * S + Math.cos(ang) * 0.028 * S);
            leaf.rotation.set(-0.38, ang, 0);
            animGroup.add(leaf);
        }
        const leafCore = makeMesh('decor_succulent_core', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.25, seed: 31 }), matFoliage);
        leafCore.position.set(potX, y1 + 0.132 * S, 0.006 * S);
        animGroup.add(leafCore);
        leafGeo.dispose();

        if (L.shelfTiers === 2) {
            const y2 = L.tier2TopY;
            const flatBookA = makeMesh('decor_t2_book_a', makeRoundedBox(0.18 * S, 0.026 * S, 0.14 * S, 0.004 * S, 1, 2.4), matBookC);
            flatBookA.position.set(-L.shelfW * 0.24, y2 + 0.011 * S, 0.005 * S);
            flatBookA.rotation.y = 0.04;
            const flatBookB = makeMesh('decor_t2_book_b', makeRoundedBox(0.15 * S, 0.022 * S, 0.12 * S, 0.004 * S, 1, 2.4), matBookA);
            flatBookB.position.set(-L.shelfW * 0.23, y2 + 0.034 * S, 0.008 * S);
            flatBookB.rotation.y = -0.07;
            const orb = makeMesh('decor_t2_brass_orb', makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.0, seed: 5 }), matBrass);
            orb.position.set(-L.shelfW * 0.22, y2 + 0.066 * S, 0.008 * S);
            animGroup.add(flatBookA, flatBookB, orb);

            const vaseGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.052 * S, 0.042 * S], [0.046 * S, 0.095 * S],
                [0.022 * S, 0.138 * S], [0.028 * S, 0.158 * S], [0, 0.158 * S]
            ], 14);
            const vase = markNamedPart(makeMesh('decor_t2_vase', vaseGeo, matCeramicAlt));
            vase.position.set(L.shelfW * 0.24, y2 - 0.004 * S, 0.002 * S);
            animGroup.add(vase);
            vaseGeo.dispose();

            makeStrutBetween(
                'decor_t2_stem_1',
                [L.shelfW * 0.24, y2 + 0.13 * S, 0.002 * S],
                [L.shelfW * 0.27, y2 + 0.23 * S, 0.014 * S],
                0.004 * S,
                matBrass,
                { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                'decor_t2_stem_2',
                [L.shelfW * 0.24, y2 + 0.13 * S, 0.002 * S],
                [L.shelfW * 0.21, y2 + 0.21 * S, -0.010 * S],
                0.004 * S,
                matBrass,
                { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
    }

    boltGeo.dispose();
    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tier1TopY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_1', animGroup, [-L.shelfW * 0.28, L.tier1TopY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_2', animGroup, [L.shelfW * 0.28, L.tier1TopY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (L.shelfTiers === 2) {
        addSocket('shelf_slot_3', animGroup, [0, L.tier2TopY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_floating_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
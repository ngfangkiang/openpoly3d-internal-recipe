// Asset: floating_wall_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Floating Wall Shelf (ergonomic_furniture / static_diorama / vinyl_chibi)
// Tiers: 1-3 rounded wood planks, concealed steel cleats & brass L-brackets, under-shelf LED strip, optional curated decor

export const meta = {
    id: 'floating_wall_shelf',
    name: 'Floating Wall Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'wall_storage', 'display_shelf'],
    sceneTags: ['shelf', 'wall_shelf', 'floating_shelf', 'furniture', 'interior', 'wood', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.00, min: 0.65, max: 1.35, step: 0.10 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasDecorProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Double Floating Shelf', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.00, tierCount: 2, hasDecorProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Ledge', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.65, tierCount: 1, hasDecorProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Gallery Shelf', values: { colorway: 'matte_espresso', accentColor: '', widthSpan: 1.35, tierCount: 3, hasDecorProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Warm Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.10, tierCount: 2, hasDecorProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist 3-Tier Rack', values: { colorway: 'nordic_oak', accentColor: '#FFF2A6', widthSpan: 1.25, tierCount: 3, hasDecorProps: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wall_mounted_bookcase', 'modern_credenza_sideboard', 'ceramic_planter_trio', 'nordic_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_espresso'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.65, 1.35, 1.00);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasDecorProps = options.hasDecorProps !== undefined ? Boolean(options.hasDecorProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, hasDecorProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#8A5A34', woodLip: '#6E4726', steel: '#363C45', brass: '#D4A24C',
            ceramic: '#F2E8D8', bookA: '#3B6E5C', bookB: '#B84A3E', foliage: '#4F9A58', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#D6B484', woodLip: '#B89362', steel: '#4A5260', brass: '#C8A86B',
            ceramic: '#EEF3F7', bookA: '#2F6FD6', bookB: '#D98A4E', foliage: '#56A846', glow: '#FFF2A6'
        },
        matte_espresso: {
            wood: '#4B3629', woodLip: '#37261C', steel: '#252930', brass: '#C49A48',
            ceramic: '#DFD7CE', bookA: '#C93B4B', bookB: '#3E5C76', foliage: '#3B8C5A', glow: '#FFAD42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierCount,
        hasDecorProps: hasDecorProps ? 1 : 0,
        shelfW: widthSpan * S,
        shelfD: 0.25 * S,
        plankH: 0.046 * S,
        tierStepY: 0.34 * S,
        bracketDropH: 0.11 * S,
        cleatThick: 0.018 * S,
        cleatH: 0.040 * S,
        lipH: 0.022 * S,
        lipD: 0.024 * S,
        basePlankY: 0.125 * S,
        rearWallZ: 0
    });

    const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.38) : 2.38;

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matWoodLip = makeMat('mat_shelf_wood_lip', 'wood_natural', {
        color: pal.woodLip, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matSteel = makeMat('mat_shelf_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_shelf_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.38, metalness: 0.04
    });
    const matBookA = makeMat('mat_book_primary', 'cloth_accent', {
        color: pal.bookA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_secondary', 'secondary_trim', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.88, metalness: 0.0
    });
    const matFoliage = makeMat('mat_shelf_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matSoil = makeMat('mat_shelf_soil', 'stone_mineral', {
        color: '#4A3B31', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
        color: '#CFE8F6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_shelf_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matArtDecal = makeCanvasDecal('mat_art_print_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F0E3';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D97B4A';
        ctx.beginPath();
        ctx.arc(w * 0.56, h * 0.34, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2F4858';
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.88);
        ctx.lineTo(w * 0.44, h * 0.44);
        ctx.lineTo(w * 0.74, h * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#567D6B';
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.88);
        ctx.lineTo(w * 0.68, h * 0.54);
        ctx.lineTo(w * 0.90, h * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#C9A15B';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
    }, { width: 256, height: 256, transparent: false, roughness: 0.76, metalness: 0.02 });

    const matClockDecal = makeCanvasDecal('mat_clock_face_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#363C45';
        ctx.lineWidth = Math.max(3, w * 0.022);
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.72 : r * 0.80;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.92, cy + Math.sin(ang) * r * 0.92);
            ctx.stroke();
        }
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.24);
        ctx.stroke();
        ctx.lineWidth = Math.max(3, w * 0.022);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_lip) matByName.mat_shelf_wood_lip.color.set(p.woodLip);
        if (matByName.mat_shelf_steel) matByName.mat_shelf_steel.color.set(p.steel);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
        if (matByName.mat_book_primary) matByName.mat_book_primary.color.set(p.bookA);
        if (matByName.mat_book_secondary) matByName.mat_book_secondary.color.set(p.bookB);
        if (matByName.mat_shelf_foliage) matByName.mat_shelf_foliage.color.set(p.foliage);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(g);
            setDayEmissive(matByName.mat_shelf_led, g, 0.18);
            setNightEmissive(matByName.mat_shelf_led, g, 1.55);
        }
    });

    const bracketSpanX = Math.max(0.20 * S, L.shelfW * 0.34);
    const shelfCenterZ = L.cleatThick + L.shelfD * 0.5 - 0.008 * S;

    const rBolt = 0.009 * S;
    const boltGeo = makeLatheProfile([
        [0, 0], [rBolt, 0], [rBolt, 0.007 * S], [rBolt * 0.62, 0.012 * S], [0, 0.012 * S]
    ], 8);
    const setScrewGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.006 * S], [0.005 * S, 0.009 * S], [0, 0.009 * S]
    ], 8);
    const gussetPts = [
        [0, 0],
        [L.shelfD * 0.66, 0],
        [L.shelfD * 0.66, -0.022 * S],
        [0.026 * S, -L.bracketDropH],
        [0, -L.bracketDropH]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }));

    const tierTopYs = [];

    for (let t = 0; t < L.tierCount; t++) {
        const plankY = L.basePlankY + t * L.tierStepY;
        const plankTopY = plankY + L.plankH * 0.5;
        const plankBotY = plankY - L.plankH * 0.5;
        tierTopYs.push(plankTopY);

        const plank = markNamedPart(makeMesh(
            `shelf_plank_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.plankH, L.shelfD, 0.012 * S, 2, smooth)),
            matWood
        ));
        plank.position.set(0, plankY, shelfCenterZ);
        animGroup.add(plank);

        const rearLip = makeMesh(
            `shelf_rear_lip_${t}`,
            makeRoundedBox(L.shelfW - 0.024 * S, L.lipH, L.lipD, 0.006 * S, 2, smooth),
            matWoodLip
        );
        rearLip.position.set(0, plankTopY + L.lipH * 0.5 - 0.008 * S, L.cleatThick + L.lipD * 0.5 + 0.002 * S);
        animGroup.add(rearLip);

        const brassInlay = markNamedPart(makeMesh(
            `shelf_brass_inlay_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
            matBrass
        ));
        brassInlay.position.set(0, plankY, shelfCenterZ + L.shelfD * 0.5 + 0.001 * S);
        animGroup.add(brassInlay);

        const ledChannelW = L.shelfW * 0.78;
        const ledChannel = makeMesh(
            `shelf_led_channel_${t}`,
            makeRecessedPanel(ledChannelW, 0.014 * S, 0.028 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-y' }),
            matSteel
        );
        ledChannel.position.set(0, plankBotY - 0.003 * S, shelfCenterZ - 0.028 * S);
        const ledStrip = markNamedPart(makeMesh(
            `shelf_led_strip_${t}`,
            makeRoundedBox(ledChannelW - 0.016 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.5),
            matLed, false
        ));
        ledStrip.position.set(0, plankBotY - 0.005 * S, shelfCenterZ - 0.028 * S);
        animGroup.add(ledChannel, ledStrip);

        const cleatBar = markNamedPart(makeMesh(
            `shelf_cleat_bar_${t}`,
            makeRecessedPanel(L.shelfW - 0.06 * S, L.cleatH, L.cleatThick, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }),
            matSteel
        ));
        cleatBar.position.set(0, plankY, L.cleatThick * 0.5);
        animGroup.add(cleatBar);

        const rearBadge = makeMesh(
            `shelf_rear_badge_${t}`,
            makeRoundedBox(0.058 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        rearBadge.position.set(0, plankY, 0.002 * S);
        animGroup.add(rearBadge);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * bracketSpanX;

            const gusset = markNamedPart(makeMesh(`shelf_bracket_${tag}_${t}`, gussetGeo, matBrass));
            gusset.position.set(bx, plankBotY + 0.008 * S, L.cleatThick - 0.004 * S);
            animGroup.add(gusset);

            const wallPlate = makeMesh(
                `shelf_wall_plate_${tag}_${t}`,
                makeRoundedBox(0.042 * S, L.bracketDropH + 0.024 * S, L.cleatThick + 0.004 * S, 0.005 * S, 1, 2.5),
                matSteel
            );
            wallPlate.position.set(bx, plankBotY - L.bracketDropH * 0.5 + 0.004 * S, L.cleatThick * 0.5);
            animGroup.add(wallPlate);

            const boltTop = makeMesh(`shelf_bolt_top_${tag}_${t}`, boltGeo, matBrass);
            boltTop.rotation.x = -Math.PI * 0.5;
            boltTop.position.set(bx, plankBotY - 0.020 * S, 0.002 * S);
            const boltBot = makeMesh(`shelf_bolt_bot_${tag}_${t}`, boltGeo, matBrass);
            boltBot.rotation.x = -Math.PI * 0.5;
            boltBot.position.set(bx, plankBotY - L.bracketDropH + 0.016 * S, 0.002 * S);
            animGroup.add(boltTop, boltBot);

            const endCap = makeMesh(
                `shelf_endcap_${tag}_${t}`,
                makeRoundedBox(0.010 * S, L.plankH * 0.42, L.shelfD * 0.72, 0.003 * S, 1, 2.5),
                matBrass
            );
            endCap.position.set(sgn * (L.shelfW * 0.5 + 0.001 * S), plankY, shelfCenterZ);
            animGroup.add(endCap);

            const setScrew = makeMesh(`shelf_setscrew_${tag}_${t}`, setScrewGeo, matSteel);
            setScrew.rotation.x = Math.PI;
            setScrew.position.set(bx, plankBotY + 0.002 * S, shelfCenterZ + 0.032 * S);
            animGroup.add(setScrew);

            const cableClip = makeMesh(
                `shelf_cable_clip_${tag}_${t}`,
                makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5),
                matSteel
            );
            cableClip.position.set(sgn * (bracketSpanX * 0.48), plankBotY - 0.006 * S, L.cleatThick * 0.5);
            animGroup.add(cableClip);
        }
    }

    if (L.tierCount >= 2) {
        const yBot = L.basePlankY - L.bracketDropH * 0.65;
        const yTop = L.basePlankY + (L.tierCount - 1) * L.tierStepY + L.plankH * 0.25;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * bracketSpanX;
            makeStrutBetween(
                `shelf_spine_rail_${tag}`,
                [bx, yBot, L.cleatThick * 0.55],
                [bx, yTop, L.cleatThick * 0.55],
                0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    if (hasDecorProps) {
        const y0 = tierTopYs[0];
        const bookOriginX = -L.shelfW * 0.28;
        const bookSpecs = [
            { w: 0.034 * S, h: 0.185 * S, d: 0.145 * S, mat: matBookA, tilt: (rand() - 0.5) * 0.04 },
            { w: 0.028 * S, h: 0.165 * S, d: 0.138 * S, mat: matBookB, tilt: (rand() - 0.5) * 0.05 },
            { w: 0.032 * S, h: 0.175 * S, d: 0.142 * S, mat: matBookA, tilt: 0.075 }
        ];
        let curX = bookOriginX;
        bookSpecs.forEach((b, idx) => {
            const bx = curX + b.w * 0.5;
            const bookCover = markNamedPart(makeMesh(
                `decor_book_cover_${idx}`,
                makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.4),
                b.mat
            ));
            bookCover.position.set(bx, y0 + b.h * 0.5 - 0.006 * S, shelfCenterZ + 0.012 * S);
            bookCover.rotation.z = b.tilt;
            const bookPages = makeMesh(
                `decor_book_pages_${idx}`,
                makeRoundedBox(b.w * 0.72, b.h - 0.016 * S, b.d - 0.014 * S, 0.002 * S, 1, 2.5),
                matPages
            );
            bookPages.position.set(bx, y0 + b.h * 0.5 - 0.006 * S, shelfCenterZ + 0.018 * S);
            bookPages.rotation.z = b.tilt;
            animGroup.add(bookCover, bookPages);
            curX += b.w + 0.005 * S;
        });

        const bookendBase = makeMesh(
            'decor_bookend_base',
            makeRoundedBox(0.068 * S, 0.010 * S, 0.11 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        bookendBase.position.set(curX + 0.034 * S, y0 + 0.002 * S, shelfCenterZ + 0.012 * S);
        const bookendArchPts = [
            [-0.042 * S, 0], [0.042 * S, 0], [0.042 * S, 0.095 * S],
            [0.022 * S, 0.125 * S], [-0.022 * S, 0.125 * S], [-0.042 * S, 0.095 * S]
        ];
        const bookendArch = markNamedPart(makeMesh(
            'decor_bookend_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(bookendArchPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 })),
            matBrass
        ));
        bookendArch.position.set(curX + 0.014 * S, y0 - 0.002 * S, shelfCenterZ + 0.012 * S);
        animGroup.add(bookendBase, bookendArch);

        const potX = L.shelfW * 0.27;
        const potZ = shelfCenterZ + 0.008 * S;
        const rPotTop = 0.056 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.054 * S, 0.035 * S],
            [rPotTop, 0.092 * S], [0.052 * S, 0.098 * S], [0, 0.098 * S]
        ], 14);
        const planterPot = markNamedPart(makeMesh('decor_planter_pot', potGeo, matCeramic));
        planterPot.position.set(potX, y0 - 0.006 * S, potZ);
        const soilGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.048 * S, 0.012 * S], [0, 0.014 * S]
        ], 12);
        const planterSoil = makeMesh('decor_planter_soil', soilGeo, matSoil);
        planterSoil.position.set(potX, y0 + 0.084 * S, potZ);
        animGroup.add(planterPot, planterSoil);
        potGeo.dispose();
        soilGeo.dispose();

        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2 + 0.3;
            const petal = makeMesh(
                `decor_succulent_petal_${p}`,
                makeSmoothBlob(0.024 * S, { scaleX: 0.72, scaleY: 1.15, scaleZ: 0.55, amp: 0.08, seed: 11 + p }),
                matFoliage
            );
            petal.position.set(
                potX + Math.cos(ang) * 0.022 * S,
                y0 + 0.106 * S,
                potZ + Math.sin(ang) * 0.022 * S
            );
            petal.rotation.set(Math.sin(ang) * 0.45, -ang, -Math.cos(ang) * 0.45);
            animGroup.add(petal);
        }

        if (L.tierCount >= 2) {
            const y1 = tierTopYs[1];
            const frameW = 0.17 * S, frameH = 0.21 * S, frameD = 0.022 * S;
            const frameX = -L.shelfW * 0.18;
            const frameZ = L.cleatThick + L.lipD + 0.032 * S;
            const frameBody = markNamedPart(makeMesh(
                'decor_art_frame',
                makeRecessedPanel(frameW, frameH, frameD, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
                matWoodLip
            ));
            frameBody.position.set(frameX, y1 + frameH * 0.5 - 0.006 * S, frameZ);
            frameBody.rotation.x = -0.10;
            animGroup.add(frameBody);

            const frameBack = makeMesh(
                'decor_art_backing',
                makeRoundedBox(frameW - 0.034 * S, frameH - 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.5),
                matCeramic
            );
            frameBack.position.set(0, 0, 0.002 * S);
            frameBody.add(frameBack);
            mountSurfaceDecal('decor_art_print', frameBack, matArtDecal, [frameW - 0.038 * S, frameH - 0.038 * S], {
                face: '+z', surfaceOffset: 0.0042, parent: frameBody
            });

            const frameGlass = makeMesh(
                'decor_art_glass',
                makeRoundedBox(frameW - 0.034 * S, frameH - 0.034 * S, 0.004 * S, 0.001 * S, 1, 2.5),
                matGlass, false
            );
            frameGlass.position.set(0, 0, 0.009 * S);
            frameBody.add(frameGlass);

            const vaseX = L.shelfW * 0.22;
            const vaseGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.052 * S, 0.055 * S], [0.044 * S, 0.115 * S],
                [0.024 * S, 0.155 * S], [0.030 * S, 0.182 * S], [0, 0.182 * S]
            ], 14);
            const vaseMesh = markNamedPart(makeMesh('decor_ceramic_vase', vaseGeo, matCeramic));
            vaseMesh.position.set(vaseX, y1 - 0.006 * S, shelfCenterZ + 0.008 * S);
            const vaseCollarGeo = makeLatheProfile([
                [0, 0], [0.029 * S, 0], [0.029 * S, 0.016 * S], [0, 0.016 * S]
            ], 12);
            const vaseCollar = makeMesh('decor_vase_collar', vaseCollarGeo, matBrass);
            vaseCollar.position.set(vaseX, y1 + 0.148 * S, shelfCenterZ + 0.008 * S);
            animGroup.add(vaseMesh, vaseCollar);
            vaseGeo.dispose();
            vaseCollarGeo.dispose();
        }

        if (L.tierCount >= 3) {
            const y2 = tierTopYs[2];
            const clockX = -L.shelfW * 0.22;
            const rClock = 0.058 * S;
            const clockGeo = makeLatheProfile([
                [0, 0], [rClock, 0], [rClock, 0.042 * S], [rClock * 0.92, 0.048 * S], [0, 0.048 * S]
            ], 16);
            const clockBody = markNamedPart(makeMesh('decor_table_clock', clockGeo, matBrass));
            clockBody.rotation.x = Math.PI * 0.5;
            clockBody.position.set(clockX, y2 + rClock - 0.006 * S, shelfCenterZ - 0.012 * S);
            animGroup.add(clockBody);
            mountSurfaceDecal('decor_clock_face', clockBody, matClockDecal, [rClock * 1.66, rClock * 1.66], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
            clockGeo.dispose();

            const clockFoot = makeMesh(
                'decor_clock_stand',
                makeRoundedBox(0.088 * S, 0.016 * S, 0.054 * S, 0.005 * S, 1, 2.5),
                matSteel
            );
            clockFoot.position.set(clockX, y2 + 0.003 * S, shelfCenterZ + 0.012 * S);
            animGroup.add(clockFoot);

            const bowlX = L.shelfW * 0.24;
            const bowlGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0], [0.072 * S, 0.028 * S], [0.078 * S, 0.058 * S], [0, 0.058 * S]
            ], 14);
            const decorBowl = markNamedPart(makeMesh('decor_ceramic_bowl', bowlGeo, matCeramic));
            decorBowl.position.set(bowlX, y2 - 0.006 * S, shelfCenterZ + 0.008 * S);
            animGroup.add(decorBowl);
            bowlGeo.dispose();
        }
    }

    boltGeo.dispose();
    setScrewGeo.dispose();
    gussetGeo.dispose();

    const midHeightY = tierTopYs[0] + ((L.tierCount - 1) * L.tierStepY) * 0.5;
    addSocket('tabletop_center', animGroup, [0, tierTopYs[0], shelfCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, midHeightY, L.rearWallZ], [0, 0, 0], { provides: 'prop_small' });
    for (let t = 0; t < L.tierCount; t++) {
        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, tierTopYs[t], shelfCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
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
// Asset: artisan_wall_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: wall-back

export const meta = {
    id: 'artisan_wall_shelf',
    name: 'Artisan Wall Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_storage', 'display_shelf', 'surface_placement', 'coat_hooks'],
    sceneTags: ['wall_shelf', 'shelf', 'furniture', 'interior', 'wood', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'atelier_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.75, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasDecorProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Shelf', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.10, shelfTiers: 2, hasDecorProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Ledge', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.75, shelfTiers: 1, hasDecorProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 3-Tier Gallery', values: { colorway: 'atelier_slate', accentColor: '', widthSpan: 1.45, shelfTiers: 3, hasDecorProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Evening Accent', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.15, shelfTiers: 2, hasDecorProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal 3-Tier Nordic', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.25, shelfTiers: 3, hasDecorProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_reading_chair', 'nordic_coffee_table', 'ceramic_table_lamp', 'woven_storage_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeSmoothBlob, makeCurvedPatch,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'atelier_slate'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.75, 1.45, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasDecorProps = options.hasDecorProps !== undefined ? Boolean(options.hasDecorProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasDecorProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A32', woodDark: '#5E3A1E', metal: '#363C45', brass: '#D4A24C', ceramic: '#FFF4E4', cloth: '#C93B4B', clothAlt: '#2F6FD6', leaf: '#4D9652', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68B', woodDark: '#A88459', metal: '#47505C', brass: '#CFA052', ceramic: '#F2EFEA', cloth: '#3B8C5A', clothAlt: '#D97B48', leaf: '#56A846', glow: '#FFE8A3' },
        atelier_slate: { wood: '#464E5A', woodDark: '#2E343E', metal: '#242930', brass: '#B8C4D0', ceramic: '#E8EEF2', cloth: '#C93B4B', clothAlt: '#D4A24C', leaf: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierGap = 0.34 * S;
    const pegZoneH = 0.14 * S;
    const boardH = (shelfTiers * tierGap) + pegZoneH + 0.14 * S;
    const cleatD = 0.016 * S;
    const backD = 0.032 * S;

    const L = strictLayout({
        S,
        shelfTiers,
        hasDecorProps: hasDecorProps ? 1 : 0,
        boardW: widthSpan * S,
        boardH,
        cleatD,
        backD,
        boardFrontZ: cleatD - 0.002 * S + backD,
        crownH: 0.036 * S,
        apronH: 0.034 * S,
        pilasterW: 0.038 * S,
        shelfW: (widthSpan - 0.04) * S,
        shelfD: 0.24 * S,
        shelfThick: 0.034 * S,
        tierGap,
        pegZoneH,
        bracketW: 0.024 * S,
        bracketH: 0.145 * S,
        bracketD: 0.195 * S,
        railH: 0.038 * S,
        rRail: 0.006 * S,
        rRivet: 0.0085 * S,
        rPeg: 0.013 * S,
        pegLen: 0.068 * S,
        pegCount: widthSpan >= 1.25 ? 5 : (widthSpan >= 0.95 ? 4 : 3),
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCeramic = makeMat('mat_shelf_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.04 });
    const matCloth = makeMat('mat_shelf_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothAlt = makeMat('mat_shelf_cloth_alt', 'cloth_accent', { color: pal.clothAlt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_shelf_basket', 'secondary_trim', { color: '#C8A16E', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matLeaf = makeMat('mat_shelf_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.66, metalness: 0.02 });
    const matSoil = makeMat('mat_shelf_soil', 'stone_mineral', { color: '#4B382A', roughness: 0.90, metalness: 0.0 });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', { color: '#B5E4F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_shelf_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matArtDecal = makeCanvasDecal('mat_shelf_art_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9B896';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E8D8BE';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B6E4C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.78);
        ctx.quadraticCurveTo(w * 0.46, h * 0.50, w * 0.52, h * 0.24);
        ctx.stroke();
        ctx.fillStyle = '#4E8C5B';
        const leaves = [[0.42, 0.58, -0.6], [0.59, 0.52, 0.6], [0.43, 0.40, -0.5], [0.58, 0.35, 0.5]];
        for (const [lx, ly, rot] of leaves) {
            ctx.save();
            ctx.translate(w * lx, h * ly);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.09, h * 0.042, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#5B4A38';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOTANICA NO. 04', w * 0.5, h * 0.89, w - 64);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.02, transparent: false });

    const matBadgeDecal = makeCanvasDecal('mat_shelf_maker_badge', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3A1E';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1B0E';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.58, w - 48);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.metal);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
        if (matByName.mat_shelf_cloth) matByName.mat_shelf_cloth.color.set(p.cloth);
        if (matByName.mat_shelf_cloth_alt) matByName.mat_shelf_cloth_alt.color.set(p.clothAlt);
        if (matByName.mat_shelf_leaf) matByName.mat_shelf_leaf.color.set(p.leaf);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(g);
            setDayEmissive(matByName.mat_shelf_led, g, 0.15);
            setNightEmissive(matByName.mat_shelf_led, g, 1.45);
        }
    });

    // Primary: Recessed Wainscoted Backboard & Rear French Cleat (Back-3/4 Polish)
    const backCleat = markNamedPart(makeMesh('shelf_rear_cleat', makeRoundedBox(L.boardW - 0.10 * S, 0.085 * S, L.cleatD, 0.004 * S, 1, L.smooth), matWoodDark));
    backCleat.position.set(0, L.boardH * 0.24, L.cleatD * 0.5);
    animGroup.add(backCleat);
    mountSurfaceDecal('decal_maker_stamp', backCleat, matBadgeDecal, [0.18 * S, 0.052 * S], { face: '-z', surfaceOffset: 0.003 * S });

    const backPanel = markNamedPart(makeMesh('shelf_backboard', makeRecessedPanel(L.boardW, L.boardH, L.backD, 0.048 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    backPanel.position.set(0, 0, L.boardFrontZ - L.backD * 0.5);
    animGroup.add(backPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const keyhole = makeMesh(`shelf_rear_mount_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matMetal);
        keyhole.position.set(sgn * (L.boardW * 0.34), L.boardH * 0.24, L.cleatD * 0.5 - 0.006 * S);
        animGroup.add(keyhole);

        const pilaster = makeMesh(`shelf_pilaster_${tag}`, makeRoundedBox(L.pilasterW, L.boardH - 0.016 * S, 0.020 * S, 0.007 * S, 2, L.smooth), matWoodDark);
        pilaster.position.set(sgn * (L.boardW * 0.5 - L.pilasterW * 0.5 - 0.008 * S), 0, L.boardFrontZ + 0.002 * S);
        animGroup.add(pilaster);
    }

    const crownCap = markNamedPart(makeMesh('shelf_crown_cap', makeRoundedBox(L.boardW + 0.032 * S, L.crownH, L.backD + 0.022 * S, 0.010 * S, 2, L.smooth), matWoodDark));
    crownCap.position.set(0, L.boardH * 0.5 + L.crownH * 0.5 - 0.006 * S, L.boardFrontZ - L.backD * 0.5 + 0.012 * S);
    const apronRail = markNamedPart(makeMesh('shelf_bottom_apron', makeRoundedBox(L.boardW + 0.020 * S, L.apronH, L.backD + 0.016 * S, 0.009 * S, 2, L.smooth), matWoodDark));
    apronRail.position.set(0, -L.boardH * 0.5 - L.apronH * 0.5 + 0.006 * S, L.boardFrontZ - L.backD * 0.5 + 0.009 * S);
    animGroup.add(crownCap, apronRail);

    // Lower Peg Rail & Turned Brass Coat/Mug Pegs
    const pegRailY = -L.boardH * 0.5 + L.pegZoneH * 0.52;
    const pegBatten = markNamedPart(makeMesh('shelf_peg_rail', makeRoundedBox(L.boardW - 0.11 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, L.smooth), matWoodDark));
    pegBatten.position.set(0, pegRailY, L.boardFrontZ + 0.005 * S);
    animGroup.add(pegBatten);

    const pegGeo = makeLatheProfile([
        [0, 0],
        [L.rPeg * 1.18, 0],
        [L.rPeg * 1.18, 0.009 * S],
        [L.rPeg * 0.68, 0.016 * S],
        [L.rPeg * 0.78, L.pegLen * 0.76],
        [L.rPeg * 1.24, L.pegLen * 0.88],
        [L.rPeg * 1.10, L.pegLen * 0.97],
        [0, L.pegLen]
    ], 12);
    const pegSpan = L.boardW - 0.28 * S;
    for (let i = 0; i < L.pegCount; i++) {
        const u = L.pegCount === 1 ? 0 : (i / (L.pegCount - 1) - 0.5);
        const peg = makeMesh(`shelf_brass_peg_${i + 1}`, pegGeo, matBrass);
        peg.rotation.x = Math.PI * 0.5;
        peg.position.set(u * pegSpan, pegRailY, L.boardFrontZ + 0.010 * S);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // Sculpted L-Bracket Extrusion Profile (axis: 'x' maps 2D u->+Z, v->+Y)
    const bracketPts = [
        [0, 0],
        [L.bracketD, 0],
        [L.bracketD, -0.024 * S],
        [0.032 * S, -0.032 * S],
        [0.024 * S, -L.bracketH],
        [0, -L.bracketH]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, L.bracketW, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const shelfTopYs = [];

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfCenterY = -L.boardH * 0.5 + L.pegZoneH + 0.11 * S + t * L.tierGap;
        const shelfTopY = shelfCenterY + L.shelfThick * 0.5;
        const shelfBotY = shelfCenterY - L.shelfThick * 0.5;
        shelfTopYs.push(shelfTopY);

        const plank = markNamedPart(makeMesh(`shelf_plank_${t + 1}`, makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD + 0.010 * S, 0.011 * S, 2, L.smooth), matWood));
        plank.position.set(0, shelfCenterY, L.boardFrontZ + L.shelfD * 0.5 - 0.005 * S);
        animGroup.add(plank);

        // Front Brass Gallery Rail + End Stanchions
        const railZ = L.boardFrontZ + L.shelfD - 0.018 * S;
        const railBar = makeMesh(`shelf_rail_bar_${t + 1}`, makeRoundedBox(L.shelfW - 0.08 * S, L.rRail * 2, L.rRail * 2, L.rRail * 0.85, 1, 2.4), matBrass);
        railBar.position.set(0, shelfTopY + L.railH, railZ);
        animGroup.add(railBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.shelfW * 0.5 - 0.045 * S);
            const stanchion = makeMesh(`shelf_rail_post_${t + 1}_${tag}`, makeRoundedBox(0.016 * S, L.railH + 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.4), matBrass);
            stanchion.position.set(postX, shelfTopY + L.railH * 0.5, railZ);
            animGroup.add(stanchion);
        }

        // Recessed Under-Shelf LED Diffuser Strip (Localized Night Accent <= 5%)
        const ledW = L.shelfW * 0.62;
        const ledChannel = makeMesh(`shelf_led_housing_${t + 1}`, makeRoundedBox(ledW, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.5), matMetal);
        ledChannel.position.set(0, shelfBotY - 0.004 * S, L.boardFrontZ + L.shelfD * 0.58);
        const ledLens = makeMesh(`shelf_led_strip_${t + 1}`, makeRoundedBox(ledW - 0.016 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4), matGlow, false);
        ledLens.position.set(0, shelfBotY - 0.008 * S, L.boardFrontZ + L.shelfD * 0.58);
        animGroup.add(ledChannel, ledLens);

        // Twin Forged Iron L-Brackets, Diagonal Struts & Chunky Brass Rivets
        const bracketX = L.shelfW * 0.36;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * bracketX;
            const br = markNamedPart(makeMesh(`shelf_bracket_${t + 1}_${tag}`, bracketGeo, matMetal));
            br.position.set(bx, shelfBotY + 0.008 * S, L.boardFrontZ - 0.008 * S);
            animGroup.add(br);

            makeStrutBetween(
                `shelf_brace_${t + 1}_${tag}`,
                [bx, shelfBotY - L.bracketH * 0.78, L.boardFrontZ + 0.010 * S],
                [bx, shelfBotY - 0.012 * S, L.boardFrontZ + L.bracketD * 0.80],
                0.0085 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
            );

            const revWall = makeMesh(`shelf_rivet_wall_${t + 1}_${tag}`, rivetGeo, matBrass);
            revWall.position.set(bx, shelfBotY - L.bracketH * 0.62, L.boardFrontZ + 0.018 * S);
            const revFront = makeMesh(`shelf_rivet_front_${t + 1}_${tag}`, rivetGeo, matBrass);
            revFront.position.set(bx, shelfBotY - 0.014 * S, L.boardFrontZ + L.bracketD * 0.86);
            animGroup.add(revWall, revFront);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, shelfTopY, L.boardFrontZ + L.shelfD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Curated Cozy Decor Props (Toggled by hasDecorProps)
    if (hasDecorProps) {
        const shelfMidZ = L.boardFrontZ + L.shelfD * 0.48;

        // Tier 0: Stylized Hardcover Books + Brass Bookend + Ceramic Mug
        const y0 = shelfTopYs[0];
        const bookSpecs = [
            { x: -L.shelfW * 0.33, w: 0.036 * S, h: 0.195 * S, d: 0.145 * S, mat: matCloth, tiltZ: 0.02 },
            { x: -L.shelfW * 0.33 + 0.040 * S, w: 0.032 * S, h: 0.175 * S, d: 0.138 * S, mat: matClothAlt, tiltZ: -0.015 },
            { x: -L.shelfW * 0.33 + 0.078 * S, w: 0.030 * S, h: 0.185 * S, d: 0.142 * S, mat: matWoodDark, tiltZ: 0.04 + (rand() - 0.5) * 0.03 }
        ];
        for (let b = 0; b < bookSpecs.length; b++) {
            const bs = bookSpecs[b];
            const book = makeMesh(`shelf_book_${b + 1}`, makeRoundedBox(bs.w, bs.h, bs.d, 0.005 * S, 1, 2.5), bs.mat);
            book.position.set(bs.x, y0 + bs.h * 0.5 - 0.003 * S, shelfMidZ - 0.010 * S);
            book.rotation.z = bs.tiltZ;
            animGroup.add(book);
        }
        const bookend = makeMesh('shelf_brass_bookend', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.115 * S, 0.105 * S, 0.004 * S, 1, 2.5)), matBrass);
        bookend.position.set(-L.shelfW * 0.33 + 0.112 * S, y0 + 0.056 * S, shelfMidZ - 0.010 * S);
        animGroup.add(bookend);

        const mugX = L.shelfW * 0.26;
        const mugGeo = makeLatheProfile([
            [0, 0],
            [0.038 * S, 0],
            [0.044 * S, 0.022 * S],
            [0.042 * S, 0.088 * S],
            [0.035 * S, 0.092 * S],
            [0.032 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 14);
        const mug = makeMesh('shelf_ceramic_mug', mugGeo, matCeramic);
        mug.position.set(mugX, y0 - 0.002 * S, shelfMidZ + 0.008 * S);
        const mugHandleGeo = makeTaperedTube([
            [mugX + 0.036 * S, y0 + 0.070 * S, shelfMidZ + 0.008 * S],
            [mugX + 0.068 * S, y0 + 0.064 * S, shelfMidZ + 0.008 * S],
            [mugX + 0.066 * S, y0 + 0.028 * S, shelfMidZ + 0.008 * S],
            [mugX + 0.036 * S, y0 + 0.024 * S, shelfMidZ + 0.008 * S]
        ], 0.0065 * S, 10, 8, { profile: 'round' });
        const mugHandle = makeMesh('shelf_mug_handle', mugHandleGeo, matCeramic);
        animGroup.add(mug, mugHandle);
        mugGeo.dispose();
        mugHandleGeo.dispose();

        // Tier 1 (if >= 2 tiers): Ribbed Ceramic Planter + Botanical Frame + Glass Jar
        if (L.shelfTiers >= 2) {
            const y1 = shelfTopYs[1];
            const potX = -L.shelfW * 0.28;
            const potGeo = makeLatheProfile([
                [0, 0],
                [0.046 * S, 0],
                [0.062 * S, 0.035 * S],
                [0.058 * S, 0.095 * S],
                [0.064 * S, 0.112 * S],
                [0.052 * S, 0.112 * S],
                [0.048 * S, 0.088 * S],
                [0, 0.088 * S]
            ], 14);
            const planter = markNamedPart(makeMesh('shelf_planter_pot', potGeo, matCeramic));
            planter.position.set(potX, y1 - 0.002 * S, shelfMidZ);
            const soil = makeMesh('shelf_planter_soil', makeSmoothBlob(0.048 * S, { scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, amp: 0.08 }), matSoil);
            soil.position.set(potX, y1 + 0.092 * S, shelfMidZ);
            animGroup.add(planter, soil);
            potGeo.dispose();

            for (let k = 0; k < 5; k++) {
                const ang = (k / 5) * Math.PI * 2 + 0.3;
                const leaf = makeMesh(`shelf_plant_leaf_${k + 1}`, makeCurvedPatch(0.036 * S, 0.085 * S, 0.007 * S, 0.4, 0.5, { oval: 0.85 }), matLeaf);
                leaf.position.set(potX + Math.cos(ang) * 0.030 * S, y1 + 0.125 * S, shelfMidZ + Math.sin(ang) * 0.030 * S);
                leaf.rotation.set(0.55, -ang + Math.PI * 0.5, 0.15);
                animGroup.add(leaf);
            }

            // Mini Framed Botanical Print (Mount Decal on Dedicated Backing Behind Glass)
            const frameW = 0.16 * S, frameH = 0.195 * S, frameD = 0.022 * S;
            const frameX = L.shelfW * 0.04;
            const artFrame = markNamedPart(makeMesh('shelf_art_frame', makeRecessedPanel(frameW, frameH, frameD, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matWoodDark));
            artFrame.position.set(frameX, y1 + frameH * 0.5 - 0.003 * S, shelfMidZ - 0.028 * S);
            artFrame.rotation.x = -0.10;
            const artBack = makeMesh('shelf_art_backing', makeRoundedBox(frameW - 0.034 * S, frameH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.4), matCeramic);
            artBack.position.set(0, 0, 0.001 * S);
            artFrame.add(artBack);
            mountSurfaceDecal('decal_botanical_art', artBack, matArtDecal, [frameW - 0.038 * S, frameH - 0.038 * S], { face: '+z', surfaceOffset: 0.0025 * S, parent: artFrame });
            const artGlass = makeMesh('shelf_art_glass', makeRoundedBox(frameW - 0.034 * S, frameH - 0.034 * S, 0.003 * S, 0.001 * S, 1, 2.4), matGlass, false);
            artGlass.position.set(0, 0, 0.008 * S);
            artFrame.add(artGlass);
            animGroup.add(artFrame);

            // Glass Apothecary Jar with Brass Lid
            const jarX = L.shelfW * 0.30;
            const jarGeo = makeLatheProfile([
                [0, 0],
                [0.036 * S, 0],
                [0.042 * S, 0.016 * S],
                [0.042 * S, 0.095 * S],
                [0.028 * S, 0.115 * S],
                [0.030 * S, 0.130 * S],
                [0, 0.130 * S]
            ], 12);
            const jar = makeMesh('shelf_glass_jar', jarGeo, matGlass, false);
            jar.position.set(jarX, y1 - 0.002 * S, shelfMidZ + 0.012 * S);
            const lidGeo = makeLatheProfile([
                [0, 0],
                [0.032 * S, 0],
                [0.032 * S, 0.018 * S],
                [0.014 * S, 0.022 * S],
                [0.018 * S, 0.034 * S],
                [0, 0.036 * S]
            ], 10);
            const jarLid = makeMesh('shelf_jar_lid', lidGeo, matBrass);
            jarLid.position.set(jarX, y1 + 0.124 * S, shelfMidZ + 0.012 * S);
            animGroup.add(jar, jarLid);
            jarGeo.dispose();
            lidGeo.dispose();
        }

        // Tier 2 (if === 3 tiers): Woven Storage Basket + Turned Brass Ornament
        if (L.shelfTiers >= 3) {
            const y2 = shelfTopYs[2];
            const bskW = 0.24 * S, bskH = 0.135 * S, bskD = 0.165 * S;
            const bskX = -L.shelfW * 0.22;
            const basket = markNamedPart(makeMesh('shelf_woven_basket', makeRecessedPanel(bskW, bskH, bskD, 0.018 * S, bskH * 0.72, 0.008 * S, { upAxis: '+y' }), matBasket));
            basket.position.set(bskX, y2 + bskH * 0.5 - 0.003 * S, shelfMidZ);
            const bskHandle = makeMesh('shelf_basket_handle', makeRoundedBox(0.068 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
            bskHandle.position.set(bskX, y2 + bskH * 0.68, shelfMidZ + bskD * 0.5 + 0.006 * S);
            animGroup.add(basket, bskHandle);

            const ornX = L.shelfW * 0.24;
            const ornGeo = makeLatheProfile([
                [0, 0],
                [0.036 * S, 0],
                [0.032 * S, 0.016 * S],
                [0.012 * S, 0.072 * S],
                [0.030 * S, 0.128 * S],
                [0.036 * S, 0.144 * S],
                [0, 0.144 * S]
            ], 12);
            const ornament = makeMesh('shelf_brass_ornament', ornGeo, matBrass);
            ornament.position.set(ornX, y2 - 0.002 * S, shelfMidZ);
            animGroup.add(ornament);
            ornGeo.dispose();
        }
    }

    addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wall_mount' });
    addSocket('top_stack', animGroup, [0, L.boardH * 0.5 + L.crownH - 0.006 * S, L.boardFrontZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wall_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'wall-back', rigMetrics: {}
    });
}
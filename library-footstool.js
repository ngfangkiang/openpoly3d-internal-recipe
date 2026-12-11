// Asset: library_footstool | Pack: interior | OpenPoly3D V1.0 Recipe
// Heirloom library footstool with hinged tufted leather cushion lid, recessed storage bay, brass bail handles & optional slatted book shelf.

export const meta = {
    id: 'library_footstool',
    name: 'Library Footstool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_footrest', 'openable_storage', 'surface_placement'],
    sceneTags: ['footstool', 'ottoman', 'library', 'furniture', 'study', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_oxblood', options: ['mahogany_oxblood', 'walnut_emerald', 'oak_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.06 },
        hasBookShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Oxblood', values: { colorway: 'mahogany_oxblood', accentColor: '', widthSpan: 0.56, hasBookShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Stool', values: { colorway: 'oak_navy', accentColor: '', widthSpan: 0.46, hasBookShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Emerald', values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 0.68, hasBookShelf: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Nook', values: { colorway: 'mahogany_oxblood', accentColor: '#FF9E2C', widthSpan: 0.60, hasBookShelf: true, openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Open-Frame Stool', values: { colorway: 'walnut_emerald', accentColor: '#FFD166', widthSpan: 0.56, hasBookShelf: false, openAmount: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['library_wingback_chair', 'library_rolling_ladder', 'library_reading_desk', 'library_book_trolley'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_oxblood', 'walnut_emerald', 'oak_navy'], 'mahogany_oxblood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.46, 0.68, 0.56);
    const hasBookShelf = options.hasBookShelf !== undefined ? Boolean(options.hasBookShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBookShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_oxblood: { wood: '#6E3B26', woodDark: '#4D2819', leather: '#7A232D', lining: '#E8D8BE', brass: '#D4A24C', bookA: '#2E5E4E', bookB: '#2D436E', glow: '#FF9E2C' },
        walnut_emerald: { wood: '#7A5130', woodDark: '#55361E', leather: '#245B46', lining: '#EFE4CE', brass: '#DCAD56', bookA: '#8B2E38', bookB: '#3A4A6B', glow: '#FFB84D' },
        oak_navy: { wood: '#B48857', woodDark: '#876038', leather: '#28406B', lining: '#F3EBDC', brass: '#C8A355', bookA: '#7F343D', bookB: '#33634B', glow: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_oxblood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boxW = widthSpan * S;
    const boxD = 0.39 * S;
    const boxH = 0.135 * S;
    const legH = 0.185 * S;
    const frameBotY = legH - 0.018 * S;
    const frameTopY = frameBotY + boxH;
    const lidPlinthH = 0.028 * S;
    const cushionH = 0.105 * S;
    const stoolH = frameTopY + lidPlinthH + cushionH - 0.008 * S;

    const L = strictLayout({
        S,
        boxW, boxD, boxH,
        wallT: 0.026 * S,
        legH,
        frameBotY,
        frameTopY,
        stretcherY: 0.072 * S,
        lidW: boxW + 0.024 * S,
        lidD: boxD + 0.024 * S,
        lidPlinthH,
        cushionW: boxW + 0.008 * S,
        cushionD: boxD + 0.008 * S,
        cushionH,
        stoolH,
        legInsetX: boxW * 0.5 - 0.048 * S,
        legInsetZ: boxD * 0.5 - 0.048 * S,
        hingeZ: -boxD * 0.5 + 0.014 * S,
        lidCenterZ: boxD * 0.5 - 0.014 * S,
        hasBookShelf: hasBookShelf ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_stool_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_stool_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matLeather = makeMat('mat_stool_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm' });
    const matLining = makeMat('mat_stool_lining', 'secondary_trim', { color: pal.lining, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matBookA = makeMat('mat_stool_book_a', 'primary_surface', { color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matBookB = makeMat('mat_stool_book_b', 'primary_surface', { color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_ex_libris_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B88738';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2F10';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#3B230B';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.42, w - 90);
        ctx.font = '600 28px Georgia, serif';
        ctx.fillText('READING ROOM · NO. IV', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_oxblood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_wood_dark) matByName.mat_stool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_lining) matByName.mat_stool_lining.color.set(p.lining);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_book_a) matByName.mat_stool_book_a.color.set(p.bookA);
        if (matByName.mat_stool_book_b) matByName.mat_stool_book_b.color.set(p.bookB);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.10);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // 1. Turned baluster legs with brass caster cups & floor glides
    const legGeo = makeLatheProfile([
        [0, 0.016 * S],
        [0.015 * S, 0.016 * S],
        [0.018 * S, 0.056 * S],
        [0.025 * S, 0.088 * S],
        [0.029 * S, 0.122 * S],
        [0.023 * S, 0.150 * S],
        [0.028 * S, 0.168 * S],
        [0.026 * S, L.legH + 0.018 * S],
        [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.018 * S, 0.016 * S],
        [0.021 * S, 0.052 * S],
        [0.017 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`footstool_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`footstool_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Continuous perimeter stretcher rails tying all 4 legs
    const rStretcher = 0.011 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `footstool_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            rStretcher, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `footstool_stretcher_cross_${sz > 0 ? 'f' : 'b'}`,
            [-L.legInsetX, L.stretcherY - 0.008 * S, sz * L.legInsetZ],
            [L.legInsetX, L.stretcherY - 0.008 * S, sz * L.legInsetZ],
            rStretcher * 0.92, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }

    // Optional lower slatted book-rest shelf + tilted hardcover books
    if (hasBookShelf) {
        const slatCount = 4;
        const slatSpanZ = (L.legInsetZ * 2) - 0.06 * S;
        const slatW = (L.legInsetX * 2) + 0.006 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`footstool_shelf_slat_${i}`, makeRoundedBox(slatW, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matWood);
            slat.position.set(0, L.stretcherY + 0.012 * S, u * slatSpanZ);
            animGroup.add(slat);
        }

        const shelfTopY = L.stretcherY + 0.018 * S;
        const bookSpecs = [
            { id: 'a', x: -L.boxW * 0.14, z: 0.012 * S, w: 0.155 * S, h: 0.028 * S, d: 0.215 * S, rotY: 0.06 + (rand() - 0.5) * 0.04, mat: matBookA },
            { id: 'b', x: -L.boxW * 0.13, z: 0.004 * S, w: 0.138 * S, h: 0.024 * S, d: 0.195 * S, rotY: -0.09 + (rand() - 0.5) * 0.04, mat: matBookB }
        ];
        let stackY = shelfTopY;
        for (const b of bookSpecs) {
            const cover = markNamedPart(makeMesh(`footstool_book_cover_${b.id}`, makeRoundedBox(b.w, b.h, b.d, 0.004 * S, 1, 2.5), b.mat));
            cover.position.set(b.x, stackY + b.h * 0.5 - 0.002 * S, b.z);
            cover.rotation.y = b.rotY;
            const pages = makeMesh(`footstool_book_pages_${b.id}`, makeRoundedBox(b.w - 0.010 * S, b.h - 0.008 * S, b.d - 0.010 * S, 0.002 * S, 1, 2.6), matLining);
            pages.position.set(0.005 * S, 0, 0);
            cover.add(pages);
            animGroup.add(cover);
            stackY += b.h - 0.002 * S;
        }

        const bookend = makeMesh('footstool_brass_bookend', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.048 * S, 0.075 * S, 0.008 * S, 2, 2.4)), matBrass);
        bookend.position.set(L.boxW * 0.20, shelfTopY + 0.022 * S, 0);
        animGroup.add(bookend);
    }

    // 2. Recessed apron storage box (true +Y hollow cavity)
    const apronBox = markNamedPart(makeMesh(
        'footstool_apron_box',
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.76, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    apronBox.position.set(0, L.frameBotY + L.boxH * 0.5, 0);
    animGroup.add(apronBox);

    // Interior velvet liner & tucked reading journal
    const innerW = L.boxW - L.wallT * 2 - 0.010 * S;
    const innerD = L.boxD - L.wallT * 2 - 0.010 * S;
    const cavityFloorY = L.frameTopY - L.boxH * 0.76;
    const liner = makeMesh('footstool_interior_liner', makeRoundedBox(innerW, 0.010 * S, innerD, 0.003 * S, 1, 2.6), matLining);
    liner.position.set(0, cavityFloorY + 0.004 * S, 0);
    const journal = markNamedPart(makeMesh('footstool_tucked_journal', makeRoundedBox(innerW * 0.44, 0.022 * S, innerD * 0.58, 0.004 * S, 1, 2.5), matBookA));
    journal.position.set(-innerW * 0.14, cavityFloorY + 0.018 * S, 0.012 * S);
    journal.rotation.y = 0.14;
    const bookmark = makeMesh('footstool_journal_ribbon', makeRoundedBox(0.014 * S, 0.004 * S, innerD * 0.66, 0.0015 * S, 1, 2.6), matBrass);
    bookmark.position.set(0.02 * S, 0.011 * S, 0.015 * S);
    journal.add(bookmark);
    animGroup.add(liner, journal);

    // Recessed interior front courtesy LED bar & front brass cabochons
    const courtesyBar = makeMesh('footstool_courtesy_light', makeRoundedBox(innerW * 0.52, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    courtesyBar.position.set(0, L.frameTopY - 0.020 * S, innerD * 0.5 - 0.002 * S);
    animGroup.add(courtesyBar);

    // Front brass plaque mounted cleanly in front of apron +Z face
    const plaqueW = Math.min(0.16 * S, L.boxW * 0.34);
    const plaqueH = 0.068 * S;
    const plaqueFrame = markNamedPart(makeMesh('footstool_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, apronBox, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('footstool_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    const rCabochon = 0.010 * S;
    const cabGeo = new THREE.SphereGeometry(rCabochon, 10, 8);
    const bezelGeo = makeLatheProfile([[0, 0], [rCabochon * 1.45, 0], [rCabochon * 1.35, 0.008 * S], [0, 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
        const cx = sx * (plaqueW * 0.5 + 0.048 * S);
        const cz = L.boxD * 0.5;
        const bezel = makeMesh(`footstool_cabochon_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(cx, L.frameBotY + L.boxH * 0.5, cz - 0.001 * S);
        const cab = makeMesh(`footstool_cabochon_gem_${sx > 0 ? 'l' : 'r'}`, cabGeo, matGlow, false);
        cab.scale.set(1, 1, 0.55);
        cab.position.set(cx, L.frameBotY + L.boxH * 0.5, cz + 0.005 * S);
        animGroup.add(bezel, cab);
    }
    cabGeo.dispose();
    bezelGeo.dispose();

    // Rear (-Z) decorative wainscoting trim panels & twin forged brass barrel hinges
    const rearPanelW = L.boxW * 0.36;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearTrim = makeMesh(`footstool_rear_panel_${tag}`, makeRecessedPanel(rearPanelW, L.boxH * 0.64, 0.014 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }), matWoodDark);
        rearTrim.position.set(sx * (L.boxW * 0.22), L.frameBotY + L.boxH * 0.5, -L.boxD * 0.5 - 0.003 * S);
        const hingeKnuckle = markNamedPart(makeMesh(`footstool_rear_hinge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4)), matBrass));
        hingeKnuckle.position.set(sx * (L.boxW * 0.28), L.frameTopY, -L.boxD * 0.5 - 0.004 * S);
        animGroup.add(rearTrim, hingeKnuckle);
    }

    // Corner brass L-brackets & side forged brass bail carry handles
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.boxH * 0.72, 0.032 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bracket = makeMesh(`footstool_corner_brace_${tag}`, cornerGeo, matBrass);
            bracket.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.frameBotY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.010 * S));
            animGroup.add(bracket);
        }
        const tag = sx > 0 ? 'l' : 'r';
        const plate = markNamedPart(makeMesh(`footstool_handle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.052 * S, 0.115 * S, 0.005 * S, 2, 2.5)), matBrass));
        plate.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.frameBotY + L.boxH * 0.52, 0);
        const bailPts = [
            [0, 0.008 * S, -0.038 * S],
            [sx * 0.018 * S, -0.012 * S, -0.036 * S],
            [sx * 0.022 * S, -0.026 * S, 0],
            [sx * 0.018 * S, -0.012 * S, 0.036 * S],
            [0, 0.008 * S, 0.038 * S]
        ];
        const bail = makeMesh(`footstool_handle_bail_${tag}`, makeTaperedTube(bailPts, 0.0065 * S, 14, 8), matBrass);
        bail.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.frameBotY + L.boxH * 0.52, 0);
        animGroup.add(plate, bail);
    }
    cornerGeo.dispose();

    // 3. Hinged tufted leather cushion lid (Zeroed lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.frameTopY, L.hingeZ], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-92, 0] },
        defaultOpenRatio: openAmount
    }));
    const openRad = -openAmount * (Math.PI * 0.46);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openRad, 0, 0], pos: [0, 0, 0] });

    const lidPlinth = markNamedPart(makeMesh('footstool_lid_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidPlinthH, L.lidD, 0.009 * S, 2, smooth)), matWoodDark));
    lidPlinth.position.set(0, L.lidPlinthH * 0.5 - 0.002 * S, L.lidCenterZ);

    const lidUnderLip = makeMesh('footstool_lid_under_lip', makeRoundedBox(innerW - 0.010 * S, 0.012 * S, innerD - 0.010 * S, 0.004 * S, 1, 2.5), matWood);
    lidUnderLip.position.set(0, -0.004 * S, L.lidCenterZ);

    const cushion = markNamedPart(makeMesh('footstool_cushion_main', makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.036 * S, 3, 2.2), matLeather));
    cushion.position.set(0, L.lidPlinthH + L.cushionH * 0.5 - 0.008 * S, L.lidCenterZ);
    lidOff.add(lidPlinth, lidUnderLip, cushion);

    // Welted piping loop around cushion base seam
    const pw = L.cushionW * 0.5 - 0.006 * S;
    const pd = L.cushionD * 0.5 - 0.006 * S;
    const pCorner = 0.028 * S;
    const pipingY = L.lidPlinthH + 0.002 * S;
    const pipingPts = [
        [-pw + pCorner, pipingY, L.lidCenterZ + pd],
        [pw - pCorner, pipingY, L.lidCenterZ + pd],
        [pw, pipingY, L.lidCenterZ + pd - pCorner],
        [pw, pipingY, L.lidCenterZ - pd + pCorner],
        [pw - pCorner, pipingY, L.lidCenterZ - pd],
        [-pw + pCorner, pipingY, L.lidCenterZ - pd],
        [-pw, pipingY, L.lidCenterZ - pd + pCorner],
        [-pw, pipingY, L.lidCenterZ + pd - pCorner]
    ];
    const piping = makeMesh('footstool_cushion_piping', makeTaperedTube(pipingPts, 0.0075 * S, 28, 8, { closed: true }), matLeather);
    lidOff.add(piping);

    // 3x2 diamond-tufted top cushion buttons (top_down focal detail)
    const rTuft = 0.012 * S;
    const tuftGeo = new THREE.SphereGeometry(rTuft, 10, 8);
    const tuftRingGeo = makeLatheProfile([[0, 0], [rTuft * 1.35, 0], [rTuft * 1.25, 0.005 * S], [0, 0.005 * S]], 10);
    const tuftTopY = L.lidPlinthH + L.cushionH - 0.012 * S;
    let tuftIdx = 0;
    for (const tx of [-L.cushionW * 0.26, 0, L.cushionW * 0.26]) {
        for (const tz of [-L.cushionD * 0.20, L.cushionD * 0.20]) {
            const ring = makeMesh(`footstool_tuft_ring_${tuftIdx}`, tuftRingGeo, matBrass);
            ring.position.set(tx, tuftTopY - 0.002 * S, L.lidCenterZ + tz);
            const btn = makeMesh(`footstool_tuft_btn_${tuftIdx}`, tuftGeo, matLeather);
            btn.scale.set(1, 0.45, 1);
            btn.position.set(tx, tuftTopY + 0.002 * S, L.lidCenterZ + tz);
            lidOff.add(ring, btn);
            tuftIdx++;
        }
    }
    tuftGeo.dispose();
    tuftRingGeo.dispose();

    // Chunky brass upholstery tack studs along front lid plinth
    const rTack = 0.0065 * S;
    const tackGeo = new THREE.SphereGeometry(rTack, 8, 6);
    const tackCount = 6;
    for (let i = 0; i < tackCount; i++) {
        const u = i / (tackCount - 1) - 0.5;
        const tack = makeMesh(`footstool_lid_tack_${i}`, tackGeo, matBrass);
        tack.scale.set(1, 1, 0.6);
        tack.position.set(u * (L.lidW - 0.08 * S), L.lidPlinthH * 0.5 - 0.002 * S, L.lidCenterZ + L.lidD * 0.5 + 0.001 * S);
        lidOff.add(tack);
    }
    tackGeo.dispose();

    // 4. Strongly-bound sockets & analytical colliders
    addSocket('seat_point', animGroup, [0, L.stoolH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidPlinthH + L.cushionH - 0.008 * S, L.lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_footstool_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_footstool_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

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
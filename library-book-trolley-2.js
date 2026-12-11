// Asset: library_book_trolley | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden library book trolley with brass push-handles, swivel casters,
// tiered book shelves, sliding checkout drawer (prismatic_slide), and optional clip-on reading lamp.

export const meta = {
    id: 'library_book_trolley',
    name: 'Library Book Trolley',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['book_transport', 'openable_drawer', 'shelf_storage', 'surface_placement'],
    sceneTags: ['library', 'trolley', 'cart', 'books', 'school', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'heritage_walnut', 'campus_sage'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.08 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Campus Trolley', values: { colorway: 'oak_brass', widthSpan: 0.94, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folio Cart', values: { colorway: 'campus_sage', widthSpan: 0.78, shelfTiers: 2, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Cart', values: { colorway: 'heritage_walnut', widthSpan: 1.12, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Returns', values: { colorway: 'heritage_walnut', widthSpan: 1.02, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Two-Tier Folio Trolley', values: { colorway: 'campus_sage', widthSpan: 0.86, shelfTiers: 2, hasReadingLamp: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'campus_card_catalog', 'study_carrel_desk', 'librarian_check_in_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'heritage_walnut', 'campus_sage'], 'oak_brass');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.12, 0.94);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_brass: {
            wood: '#9E6E42', woodDark: '#6B4626', brass: '#D4A24C', iron: '#3A414A',
            rubber: '#2B3038', shade: '#2D6B4F', glow: '#FF9E2C',
            bookA: '#B83A44', bookB: '#2E5E9E', bookC: '#3B7A57', bookD: '#C48A3B', pages: '#F5EBD6'
        },
        heritage_walnut: {
            wood: '#684327', woodDark: '#472B17', brass: '#CFA049', iron: '#2D323A',
            rubber: '#242830', shade: '#1F5C46', glow: '#FFB347',
            bookA: '#9E2B38', bookB: '#2A4B7C', bookC: '#4C6B42', bookD: '#9E6B30', pages: '#EFE3CA'
        },
        campus_sage: {
            wood: '#627D6B', woodDark: '#455B4D', brass: '#C8B89A', iron: '#3E4652',
            rubber: '#2D323B', shade: '#D4A24C', glow: '#FFF0A8',
            bookA: '#C94B4B', bookB: '#3A6EA5', bookC: '#D69F4C', bookD: '#6E5285', pages: '#FAF3E3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;

    const L = strictLayout({
        S,
        cartW: widthSpan * S,
        cartD: 0.48 * S,
        casterH: 0.115 * S,
        rCaster: 0.044 * S,
        casterW: 0.028 * S,
        botShelfY: 0.136 * S,
        botShelfThick: 0.042 * S,
        botShelfTopY: 0.157 * S,
        midShelfY: 0.440 * S,
        midShelfThick: 0.032 * S,
        midShelfTopY: 0.456 * S,
        apronBotY: 0.710 * S,
        apronH: 0.105 * S,
        apronMidY: 0.7625 * S,
        topDeckY: 0.840 * S,
        topTrayH: 0.052 * S,
        topTrayFloorY: 0.838 * S,
        handlePeakY: 0.968 * S,
        postW: 0.042 * S,
        rHandle: 0.015 * S,
        drawerW: Math.min(0.42, widthSpan * 0.48) * S,
        drawerH: 0.088 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        shelfTiers,
        hasReadingLamp
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matWood = makeMat('mat_trolley_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_trolley_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_trolley_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_trolley_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_trolley_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
        color: pal.shade, roughness: 0.14, metalness: 0.12
    });
    const matGlow = makeMat('mat_trolley_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBookA = makeMat('mat_book_red', 'cloth_accent', { color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_blue', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_book_green', 'cloth_accent', { color: pal.bookC, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookD = makeMat('mat_book_ochre', 'cloth_accent', { color: pal.bookD, roughness: 0.79, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: pal.pages, roughness: 0.86, metalness: 0.0, microKind: 'cork' });

    const decalFrontSign = makeCanvasDecal('decal_front_returns', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5EBD6';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK RETURNS', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 144, roughness: 0.34, metalness: 0.22, transparent: false });

    const decalSideDewey = makeCanvasDecal('decal_side_dewey', (ctx, w, h) => {
        ctx.fillStyle = '#F6EDD9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4626';
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B241E';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAMPUS LIBRARY', w * 0.5, h * 0.30, w - 44);
        ctx.fillStyle = '#B83A44';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('800 - 899', w * 0.5, h * 0.62, w - 44);
        ctx.fillStyle = '#4A433C';
        ctx.font = '24px sans-serif';
        ctx.fillText('LITERATURE & FOLIOS', w * 0.5, h * 0.84, w - 44);
    }, { width: 384, height: 256, roughness: 0.65, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        if (matByName.mat_trolley_wood) matByName.mat_trolley_wood.color.set(p.wood);
        if (matByName.mat_trolley_wood_dark) matByName.mat_trolley_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trolley_brass) matByName.mat_trolley_brass.color.set(p.brass);
        if (matByName.mat_trolley_iron) matByName.mat_trolley_iron.color.set(p.iron);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_trolley_glow) {
            matByName.mat_trolley_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_trolley_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_trolley_glow, p.glow, 1.55);
        }
    });

    // 1. Primary Chassis: Bottom Plinth, Top Recessed Tray, and 4 Corner Posts
    const botShelf = markNamedPart(makeMesh(
        'trolley_bottom_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.botShelfThick, L.cartD, 0.014 * S, 2, smooth)),
        matWood
    ));
    botShelf.position.set(0, L.botShelfY, 0);
    animGroup.add(botShelf);

    const topTray = markNamedPart(makeMesh(
        'trolley_top_tray',
        makeRecessedPanel(L.cartW + 0.016 * S, L.topTrayH, L.cartD + 0.016 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    topTray.position.set(0, L.topDeckY, 0);
    animGroup.add(topTray);

    const postX = L.cartW * 0.5 - L.postW * 0.5 - 0.018 * S;
    const postZ = L.cartD * 0.5 - L.postW * 0.5 - 0.018 * S;
    const postBotY = L.botShelfY;
    const postTopY = L.topDeckY;
    const postH = postTopY - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.010 * S, 2, smooth));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`trolley_post_${tag}`, postGeo, matWoodDark));
            post.position.set(sx * postX, postBotY + postH * 0.5, sz * postZ);
            animGroup.add(post);

            // Protective rubber corner bumper on bottom plinth
            const bumper = makeMesh(
                `trolley_bumper_${tag}`,
                makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.014 * S, 2, 2.2),
                matRubber
            );
            bumper.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.botShelfY, sz * (L.cartD * 0.5 - 0.012 * S));
            animGroup.add(bumper);
        }

        // Sculpted curved brass push-handle at +X and -X ends
        const sTag = sx > 0 ? 'l' : 'r';
        const hx = sx * postX;
        const hOut = sx * (L.cartW * 0.5 + 0.045 * S);
        const handlePts = [
            [hx, postTopY - 0.012 * S, -postZ],
            [hx + sx * 0.025 * S, L.handlePeakY - 0.015 * S, -postZ * 0.92],
            [hOut, L.handlePeakY, -postZ * 0.52],
            [hOut, L.handlePeakY, postZ * 0.52],
            [hx + sx * 0.025 * S, L.handlePeakY - 0.015 * S, postZ * 0.92],
            [hx, postTopY - 0.012 * S, postZ]
        ];
        const handleMesh = markNamedPart(makeMesh(
            `trolley_push_handle_${sTag}`,
            makeTaperedTube(handlePts, L.rHandle, 20, 10, { capEnds: true }),
            matBrass
        ));
        const gripMesh = makeMesh(
            `trolley_handle_grip_${sTag}`,
            makeTaperedTube(
                [[hOut, L.handlePeakY, -postZ * 0.42], [hOut, L.handlePeakY, postZ * 0.42]],
                L.rHandle * 1.32, 6, 10, { capEnds: true }
            ),
            matRubber
        );
        animGroup.add(handleMesh, gripMesh);

        // Recessed wood end panel between front and rear posts
        const panelH = postH - 0.06 * S;
        const panelD = postZ * 2 - L.postW * 0.85;
        const endPanel = markNamedPart(makeMesh(
            `trolley_end_panel_${sTag}`,
            makeRecessedPanel(0.030 * S, panelH, panelD, 0.034 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        endPanel.position.set(sx * postX, postBotY + postH * 0.5, 0);
        animGroup.add(endPanel);

        // Mount Dewey Decimal signage plaque strictly proud of +X end panel
        if (sx > 0) {
            const sidePlaque = markNamedPart(makeMesh(
                'trolley_dewey_plaque',
                bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.16 * S, 0.24 * S, 0.005 * S, 2, 2.5)),
                matBrass
            ));
            mountOnBounds(sidePlaque, endPanel, '+x', 0.002 * S, [0, 0.04 * S, 0], animGroup);
            mountSurfaceDecal('trolley_dewey_decal', sidePlaque, decalSideDewey, [0.21 * S, 0.135 * S], {
                face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }
    postGeo.dispose();

    // 2. Four Heavy-Duty Swivel Casters & Under-Chassis Cross Struts
    const wheelProfile = [
        [0, -L.casterW * 0.5],
        [L.rCaster * 0.86, -L.casterW * 0.5],
        [L.rCaster, -L.casterW * 0.32],
        [L.rCaster, L.casterW * 0.32],
        [L.rCaster * 0.86, L.casterW * 0.5],
        [0, L.casterW * 0.5]
    ];
    const casterWheelGeo = makeLatheProfile(wheelProfile, 14);
    casterWheelGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.casterW * 0.58],
        [L.rCaster * 0.42, -L.casterW * 0.58],
        [L.rCaster * 0.42, L.casterW * 0.58],
        [0, L.casterW * 0.58]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);

    const plateGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.4);
    const yokeArmGeo = makeRoundedBox(0.010 * S, 0.072 * S, 0.030 * S, 0.003 * S, 1, 2.4);

    const cX = L.cartW * 0.5 - 0.088 * S;
    const cZ = L.cartD * 0.5 - 0.082 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * cX;
            const cz = sz * cZ;
            const plate = makeMesh(`trolley_caster_plate_${tag}`, plateGeo, matIron);
            plate.position.set(cx, L.casterH - 0.004 * S, cz);
            const wheel = markNamedPart(makeMesh(`trolley_caster_wheel_${tag}`, casterWheelGeo, matRubber));
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`trolley_caster_hub_${tag}`, hubGeo, matBrass);
            hub.position.set(cx, L.rCaster, cz);
            const forkL = makeMesh(`trolley_caster_fork_l_${tag}`, yokeArmGeo, matBrass);
            forkL.position.set(cx + L.casterW * 0.62, L.rCaster + 0.032 * S, cz);
            const forkR = makeMesh(`trolley_caster_fork_r_${tag}`, yokeArmGeo, matBrass);
            forkR.position.set(cx - L.casterW * 0.62, L.rCaster + 0.032 * S, cz);
            animGroup.add(plate, wheel, hub, forkL, forkR);
        }
        makeStrutBetween(
            `trolley_under_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * cX, L.casterH - 0.006 * S, -cZ],
            [sx * cX, L.casterH - 0.006 * S, cZ],
            0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween('trolley_under_cross_f', [-cX, L.casterH - 0.006 * S, cZ], [cX, L.casterH - 0.006 * S, cZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('trolley_under_cross_b', [-cX, L.casterH - 0.006 * S, -cZ], [cX, L.casterH - 0.006 * S, -cZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    casterWheelGeo.dispose();
    hubGeo.dispose();
    plateGeo.dispose();
    yokeArmGeo.dispose();

    // 3. Under-Top Apron Bay, Rear Service Panel (-Z), and Sliding Checkout Drawer (prismatic_slide)
    const innerSpanW = postX * 2 - L.postW * 0.80;
    const apronBack = markNamedPart(makeMesh(
        'trolley_apron_rear_panel',
        makeRecessedPanel(innerSpanW, L.apronH, 0.032 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, L.apronMidY, -postZ + 0.006 * S);
    animGroup.add(apronBack);

    // Rear lower guard rails & slatted back-panel detail so BACK 3/4 view is rich
    const rearRailYs = L.shelfTiers === 3 ? [L.botShelfTopY + 0.075 * S, L.midShelfTopY + 0.075 * S] : [L.botShelfTopY + 0.095 * S, L.botShelfTopY + 0.24 * S];
    for (const [idx, ry] of rearRailYs.entries()) {
        const rearGuard = makeMesh(
            `trolley_rear_guard_${idx + 1}`,
            makeRoundedBox(innerSpanW + 0.02 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        rearGuard.position.set(0, ry, -postZ);
        animGroup.add(rearGuard);
    }

    // Rear hanging librarian's clipboard on -Z apron
    const clipBoard = markNamedPart(makeMesh(
        'trolley_rear_clipboard',
        makeRoundedBox(0.18 * S, 0.24 * S, 0.012 * S, 0.005 * S, 1, 2.4),
        matWoodDark
    ));
    clipBoard.position.set(-L.cartW * 0.22, L.apronBotY - 0.08 * S, -postZ - 0.016 * S);
    const clipPaper = makeMesh(
        'trolley_rear_clip_paper',
        makeRoundedBox(0.15 * S, 0.20 * S, 0.006 * S, 0.002 * S, 1, 2.4),
        matPages
    );
    clipPaper.position.set(-L.cartW * 0.22, L.apronBotY - 0.088 * S, -postZ - 0.024 * S);
    const clipMetal = makeMesh(
        'trolley_rear_clip_clasp',
        makeRoundedBox(0.065 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matBrass
    );
    clipMetal.position.set(-L.cartW * 0.22, L.apronBotY + 0.022 * S, -postZ - 0.026 * S);
    animGroup.add(clipBoard, clipPaper, clipMetal);

    // Front apron side cheeks framing the centered checkout drawer
    const cheekW = Math.max(0.04 * S, (innerSpanW - L.drawerW - 0.024 * S) * 0.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(
            `trolley_apron_cheek_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(cheekW, L.apronH, 0.028 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        cheek.position.set(sx * (L.drawerW * 0.5 + cheekW * 0.5 + 0.010 * S), L.apronMidY, postZ - 0.004 * S);
        animGroup.add(cheek);
    }

    // Drawer cavity underside shelf so drawer rests in a true enclosed housing
    const drawerFloor = makeMesh(
        'trolley_drawer_housing_floor',
        makeRoundedBox(innerSpanW + 0.01 * S, 0.020 * S, L.cartD - 0.07 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    drawerFloor.position.set(0, L.apronBotY + 0.006 * S, 0);
    animGroup.add(drawerFloor);

    // Front brass "BOOK RETURNS" signboard mounted proud of top tray front rim
    const frontPlaque = markNamedPart(makeMesh(
        'trolley_front_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(frontPlaque, topTray, '+z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
    mountSurfaceDecal('trolley_front_sign_decal', frontPlaque, decalFrontSign, [0.29 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Articulated Sliding Checkout Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronMidY + 0.006 * S, postZ - 0.002 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'trolley_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'trolley_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'trolley_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    // Inside-drawer librarian props (checkout slips & date-stamp block)
    const slipStack = makeMesh(
        'trolley_drawer_slips',
        makeRoundedBox(0.11 * S, 0.024 * S, 0.14 * S, 0.003 * S, 1, 2.4),
        matPages
    );
    slipStack.position.set(-L.drawerW * 0.22, -L.drawerH * 0.18, -L.drawerD * 0.42);
    const stampBase = makeMesh(
        'trolley_drawer_stamp',
        makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.005 * S, 1, 2.4),
        matWoodDark
    );
    stampBase.position.set(L.drawerW * 0.20, -L.drawerH * 0.16, -L.drawerD * 0.36);
    drawerOff.add(drawerBox, drawerFront, drawerPull, slipStack, stampBase);

    // 4. Optional Middle Shelf (when shelfTiers === 3) & Front Shelf Lip Rails
    if (L.shelfTiers === 3) {
        const midShelf = markNamedPart(makeMesh(
            'trolley_middle_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.02 * S, L.midShelfThick, L.cartD - 0.04 * S, 0.010 * S, 2, smooth)),
            matWood
        ));
        midShelf.position.set(0, L.midShelfY, 0);
        animGroup.add(midShelf);

        const midLip = makeMesh(
            'trolley_mid_front_lip',
            makeRoundedBox(innerSpanW + 0.01 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        midLip.position.set(0, L.midShelfTopY + 0.006 * S, postZ - 0.008 * S);
        animGroup.add(midLip);
    }

    const botLip = makeMesh(
        'trolley_bot_front_lip',
        makeRoundedBox(innerSpanW + 0.01 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    botLip.position.set(0, L.botShelfTopY + 0.006 * S, postZ - 0.008 * S);
    animGroup.add(botLip);

    // 5. Curated Hardcover Book Rows & Brass Bookends
    const bookMats = [matBookA, matBookB, matBookC, matBookD];
    const addBookRow = (rowTag, shelfTopY, startX, count, maxBookH, bookDepth) => {
        let curX = startX;
        for (let i = 0; i < count; i++) {
            const bThick = (0.032 + rand() * 0.018) * S;
            const bHeight = (maxBookH * (0.76 + rand() * 0.22));
            const bDepth = bookDepth * (0.86 + rand() * 0.14);
            const bMat = bookMats[(i + (rowTag === 'mid' ? 2 : 0)) % bookMats.length];
            const bCenterX = curX + bThick * 0.5;
            const tiltZ = (rand() - 0.5) * 0.045;

            const cover = makeMesh(
                `trolley_book_${rowTag}_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(bThick, bHeight, bDepth, 0.004 * S, 1, 2.4)),
                bMat
            );
            cover.position.set(bCenterX, shelfTopY + bHeight * 0.5 - 0.003 * S, (rand() - 0.5) * 0.018 * S);
            cover.rotation.z = tiltZ;
            animGroup.add(cover);

            // Cream page block inset slightly on top edge
            const pages = makeMesh(
                `trolley_book_pages_${rowTag}_${i + 1}`,
                makeRoundedBox(bThick * 0.72, 0.008 * S, bDepth * 0.88, 0.002 * S, 1, 2.4),
                matPages
            );
            pages.position.set(bCenterX, shelfTopY + bHeight - 0.004 * S, cover.position.z - 0.006 * S);
            pages.rotation.z = tiltZ;
            animGroup.add(pages);

            curX += bThick + 0.006 * S;
        }

        // Brass L-bookend supporting the end of the row
        const endVert = makeMesh(
            `trolley_bookend_${rowTag}`,
            makeRoundedBox(0.010 * S, maxBookH * 0.62, bookDepth * 0.64, 0.003 * S, 1, 2.4),
            matBrass
        );
        endVert.position.set(curX + 0.008 * S, shelfTopY + maxBookH * 0.31 - 0.002 * S, 0);
        const endFoot = makeMesh(
            `trolley_bookend_foot_${rowTag}`,
            makeRoundedBox(0.062 * S, 0.008 * S, bookDepth * 0.64, 0.002 * S, 1, 2.4),
            matBrass
        );
        endFoot.position.set(curX + 0.036 * S, shelfTopY + 0.003 * S, 0);
        animGroup.add(endVert, endFoot);
    };

    const rowStartX = -innerSpanW * 0.45;
    const botBookCount = Math.max(6, Math.floor((innerSpanW * 0.68) / (0.048 * S)));
    const botMaxH = L.shelfTiers === 3 ? 0.22 * S : 0.31 * S;
    addBookRow('bot', L.botShelfTopY, rowStartX, botBookCount, botMaxH, 0.24 * S);

    if (L.shelfTiers === 3) {
        const midBookCount = Math.max(5, Math.floor((innerSpanW * 0.58) / (0.048 * S)));
        addBookRow('mid', L.midShelfTopY, rowStartX + 0.02 * S, midBookCount, 0.20 * S, 0.22 * S);
    }

    // Top tray storytelling props: neat horizontal stack of 3 leather folios on +X side + brass library bell
    const stackX = L.cartW * 0.22;
    const stackSpecs = [
        { w: 0.22 * S, h: 0.032 * S, d: 0.17 * S, yaw: 0.04, mat: matBookB },
        { w: 0.20 * S, h: 0.028 * S, d: 0.155 * S, yaw: -0.07, mat: matBookA },
        { w: 0.18 * S, h: 0.024 * S, d: 0.14 * S, yaw: 0.09, mat: matBookC }
    ];
    let stackY = L.topTrayFloorY;
    for (const [idx, st] of stackSpecs.entries()) {
        const tome = makeMesh(
            `trolley_top_folio_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(st.w, st.h, st.d, 0.005 * S, 2, 2.4)),
            st.mat
        );
        tome.position.set(stackX, stackY + st.h * 0.5 - 0.002 * S, 0.01 * S);
        tome.rotation.y = st.yaw;
        animGroup.add(tome);
        stackY += st.h - 0.002 * S;
    }

    // Small brass counter bell on top tray (-X side)
    const bellGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S],
        [0.032 * S, 0.014 * S], [0.024 * S, 0.030 * S],
        [0.008 * S, 0.038 * S], [0.008 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('trolley_brass_bell', bellGeo, matBrass));
    bellMesh.position.set(-L.cartW * 0.26, L.topTrayFloorY - 0.002 * S, 0.06 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // 6. Optional Clip-On Artisan Reading Lamp (Structure Knob)
    if (L.hasReadingLamp) {
        const lampX = -L.cartW * 0.34;
        const lampZ = -L.cartD * 0.5 + 0.022 * S;
        const clampMesh = markNamedPart(makeMesh(
            'trolley_lamp_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.062 * S, 0.054 * S, 0.008 * S, 2, 2.4)),
            matIron
        ));
        clampMesh.position.set(lampX, L.topDeckY + 0.010 * S, lampZ);
        animGroup.add(clampMesh);

        const neckPts = [
            [lampX, L.topDeckY + 0.032 * S, lampZ],
            [lampX - 0.025 * S, L.topDeckY + 0.19 * S, lampZ - 0.025 * S],
            [lampX + 0.045 * S, L.topDeckY + 0.28 * S, lampZ + 0.055 * S],
            [lampX + 0.095 * S, L.topDeckY + 0.245 * S, lampZ + 0.115 * S]
        ];
        const lampNeck = makeMesh(
            'trolley_lamp_gooseneck',
            makeTaperedTube(neckPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.009 * S], 14, 8, { capEnds: true }),
            matBrass
        );
        const shadeGeo = makeLatheProfile([
            [0, 0.088 * S], [0.024 * S, 0.084 * S], [0.072 * S, 0.008 * S],
            [0.076 * S, 0], [0.066 * S, 0], [0.018 * S, 0.074 * S], [0, 0.076 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('trolley_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lampX + 0.105 * S, L.topDeckY + 0.175 * S, lampZ + 0.130 * S);
        lampShade.rotation.set(0.28, 0, -0.32);

        const bulbMesh = makeMesh('trolley_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        bulbMesh.position.set(lampX + 0.112 * S, L.topDeckY + 0.195 * S, lampZ + 0.136 * S);
        animGroup.add(lampNeck, lampShade, bulbMesh);
        shadeGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.topTrayFloorY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.cartW * 0.24, L.botShelfTopY, 0], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_trolley_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
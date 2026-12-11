// Asset: open_office_shelf | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'open_office_shelf',
    name: 'Open Office Shelf',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelf', 'openable_drawer', 'surface_placement', 'office_display'],
    sceneTags: ['shelf', 'bookcase', 'office', 'storage', 'furniture', 'organizer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'birch_matte', options: ['birch_matte', 'walnut_steel', 'slate_studio'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.35, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDecorProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Birch Minimal Shelf', values: { colorway: 'birch_matte', widthSpan: 1.10, shelfTiers: 4, hasDecorProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Tier Rack', values: { colorway: 'walnut_steel', widthSpan: 0.85, shelfTiers: 3, hasDecorProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall 5-Tier Studio', values: { colorway: 'slate_studio', widthSpan: 1.35, shelfTiers: 5, hasDecorProps: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Task Glow', values: { colorway: 'walnut_steel', widthSpan: 1.15, shelfTiers: 4, hasDecorProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low Credenza', values: { colorway: 'birch_matte', widthSpan: 1.25, shelfTiers: 3, hasDecorProps: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['modern_standing_desk', 'ergonomic_mesh_chair', 'modular_office_divider', 'desktop_smart_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['birch_matte', 'walnut_steel', 'slate_studio'], 'birch_matte');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.35, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasDecorProps = options.hasDecorProps !== undefined ? Boolean(options.hasDecorProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasDecorProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        birch_matte: {
            wood: '#D8BA8E', frame: '#E5E8EC', metal: '#C69D53', fabric: '#606B78',
            rubber: '#2C313A', ceramic: '#F6F3EC', plant: '#4F9A52',
            bookA: '#2F6FD6', bookB: '#C94B4B', bookC: '#3B8C5A', glow: '#FFF0C2'
        },
        walnut_steel: {
            wood: '#7E5230', frame: '#2E343E', metal: '#D4A24C', fabric: '#4A5550',
            rubber: '#1F2329', ceramic: '#E8DFD1', plant: '#3E8A4A',
            bookA: '#C93B4B', bookB: '#D4A24C', bookC: '#2F5E8C', glow: '#FF9E2C'
        },
        slate_studio: {
            wood: '#4B5360', frame: '#232830', metal: '#B8C4D0', fabric: '#39424E',
            rubber: '#181B20', ceramic: '#DCE4EC', plant: '#469C68',
            bookA: '#2F6FD6', bookB: '#E07A38', bookC: '#7C5AC2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.birch_matte;

    const frameTube = 0.028 * S;
    const boardThick = 0.028 * S;
    const shelfW = widthSpan * S;
    const shelfD = 0.38 * S;
    const footH = 0.062 * S;
    const basePlinthY = footH + 0.022 * S;
    const tierPitch = 0.34 * S;
    const totalH = basePlinthY + shelfTiers * tierPitch + 0.036 * S;
    const innerSpanW = shelfW - frameTube * 2.4;
    const drawerW = Math.min(0.46 * S, innerSpanW * 0.46);
    const drawerH = tierPitch - boardThick - 0.036 * S;
    const drawerD = shelfD - 0.068 * S;
    const drawerStroke = 0.22 * S;

    const L = strictLayout({
        S, shelfW, shelfD, frameTube, boardThick, footH, basePlinthY, tierPitch, totalH,
        innerSpanW, shelfTiers, hasDecorProps: hasDecorProps ? 1 : 0,
        drawerW, drawerH, drawerD, drawerStroke,
        uprightX: shelfW * 0.5 - frameTube * 0.5,
        uprightZ: shelfD * 0.5 - frameTube * 0.5,
        smooth: roleProfile.smoothness || 2.5
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFrame = makeMat('mat_shelf_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matFabric = makeMat('mat_shelf_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matRubber = makeMat('mat_shelf_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCeramic = makeMat('mat_shelf_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.06 });
    const matPlant = makeMat('mat_shelf_plant', 'primary_surface', { color: pal.plant, roughness: 0.54, metalness: 0.02 });
    const matBookA = makeMat('mat_shelf_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_shelf_book_b', 'secondary_trim', { color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_shelf_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_shelf_paper', 'primary_surface', { color: '#F2ECE0', roughness: 0.84, metalness: 0.01 });
    const matLed = makeMat('mat_shelf_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.16,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C69D53';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B313B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE · 01', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.65, transparent: false });

    const matClockDecal = makeCanvasDecal('mat_clock_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3B4E';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#6CE6FF';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09:42', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#8FA7BD';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AIR OK · 22C', w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 160, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#6CE6FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#6CE6FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#6CE6FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.birch_matte;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.metal);
        if (matByName.mat_shelf_fabric) matByName.mat_shelf_fabric.color.set(p.fabric);
        if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
        if (matByName.mat_shelf_plant) matByName.mat_shelf_plant.color.set(p.plant);
        if (matByName.mat_shelf_book_a) matByName.mat_shelf_book_a.color.set(p.bookA);
        if (matByName.mat_shelf_book_b) matByName.mat_shelf_book_b.color.set(p.bookB);
        if (matByName.mat_shelf_book_c) matByName.mat_shelf_book_c.color.set(p.bookC);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_led, p.glow, 0.16);
            setNightEmissive(matByName.mat_shelf_led, p.glow, 1.50);
        }
    });

    // 1. Turned leveling feet + 4 continuous vertical steel uprights + base perimeter rails
    const footPadGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const footCollarGeo = makeLatheProfile([[0, 0.015 * S], [0.016 * S, 0.015 * S], [0.012 * S, 0.036 * S], [0.017 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
    const uprightH = L.totalH - L.footH;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameTube, uprightH, L.frameTube, 0.007 * S, 2, L.smooth));
    const capGeo = makeRoundedBox(L.frameTube + 0.005 * S, 0.012 * S, L.frameTube + 0.005 * S, 0.004 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ux = sx * L.uprightX;
            const uz = sz * L.uprightZ;
            const pad = makeMesh(`shelf_foot_pad_${tag}`, footPadGeo, matRubber);
            pad.position.set(ux, 0, uz);
            const col = makeMesh(`shelf_foot_collar_${tag}`, footCollarGeo, matBrass);
            col.position.set(ux, 0, uz);
            const post = markNamedPart(makeMesh(`shelf_upright_${tag}`, uprightGeo, matFrame));
            post.position.set(ux, L.footH + uprightH * 0.5, uz);
            const cap = makeMesh(`shelf_post_cap_${tag}`, capGeo, matBrass);
            cap.position.set(ux, L.totalH + 0.004 * S, uz);
            animGroup.add(pad, col, post, cap);
        }
    }
    footPadGeo.dispose(); footCollarGeo.dispose(); uprightGeo.dispose(); capGeo.dispose();

    const baseRailY = L.basePlinthY - L.boardThick * 0.5 - 0.008 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(`shelf_base_rail_${sz > 0 ? 'f' : 'b'}`, [-L.uprightX, baseRailY, sz * L.uprightZ], [L.uprightX, baseRailY, sz * L.uprightZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }
    for (const sx of [-1, 1]) {
        makeStrutBetween(`shelf_base_rail_${sx > 0 ? 'l' : 'r'}`, [sx * L.uprightX, baseRailY, -L.uprightZ], [sx * L.uprightX, baseRailY, L.uprightZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }

    // 2. Tiered shelf planks + side retainer rails + under-shelf LED diffuser bars
    const plankW = L.shelfW - L.frameTube * 0.35;
    const plankD = L.shelfD - L.frameTube * 0.35;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.boardThick, plankD, 0.008 * S, 2, 2.5));
    const tierTopYs = [];

    for (let t = 0; t <= L.shelfTiers; t++) {
        const yCenter = L.basePlinthY + t * L.tierPitch;
        const topY = yCenter + L.boardThick * 0.5;
        tierTopYs.push(topY);
        const plank = markNamedPart(makeMesh(`shelf_plank_${t}`, plankGeo, matWood));
        plank.position.set(0, yCenter, 0);
        animGroup.add(plank);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`shelf_tier_${t}_support_${sideTag}`, [sx * L.uprightX, yCenter - L.boardThick * 0.45, -L.uprightZ], [sx * L.uprightX, yCenter - L.boardThick * 0.45, L.uprightZ], 0.008 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
            if (t < L.shelfTiers) {
                makeStrutBetween(`shelf_tier_${t}_guard_${sideTag}`, [sx * L.uprightX, topY + 0.075 * S, -L.uprightZ], [sx * L.uprightX, topY + 0.075 * S, L.uprightZ], 0.0065 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
            }
        }

        if (t >= L.shelfTiers - 1) {
            const housing = makeMesh(`shelf_led_housing_${t}`, makeRoundedBox(L.innerSpanW * 0.84, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matFrame);
            housing.position.set(0, yCenter - L.boardThick * 0.5 - 0.003 * S, -L.shelfD * 0.24);
            const strip = makeMesh(`shelf_led_strip_${t}`, makeRoundedBox(L.innerSpanW * 0.80, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4), matLed, false);
            strip.position.set(0, yCenter - L.boardThick * 0.5 - 0.008 * S, -L.shelfD * 0.24);
            animGroup.add(housing, strip);
        }
    }
    plankGeo.dispose();

    // 3. Rear X-brace, central boss & vertical cable routing spine (BACK 3/4 polish)
    const braceBotY = tierTopYs[1];
    const braceTopY = tierTopYs[Math.min(L.shelfTiers - 1, 3)];
    const braceZ1 = -L.uprightZ + 0.004 * S;
    const braceZ2 = -L.uprightZ - 0.008 * S;
    makeStrutBetween('shelf_rear_xbrace_a', [-L.uprightX, braceBotY, braceZ1], [L.uprightX, braceTopY, braceZ1], 0.007 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('shelf_rear_xbrace_b', [L.uprightX, braceBotY, braceZ2], [-L.uprightX, braceTopY, braceZ2], 0.007 * S, matFrame, { parent: animGroup, embed: 0.014 * S });

    const bossGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const boss = makeMesh('shelf_rear_xbrace_boss', bossGeo, matBrass);
    boss.rotation.x = -Math.PI * 0.5;
    boss.position.set(0, (braceBotY + braceTopY) * 0.5, braceZ1 + 0.004 * S);
    animGroup.add(boss);
    bossGeo.dispose();

    const spineH = tierTopYs[L.shelfTiers] - tierTopYs[0] - 0.04 * S;
    const cableSpine = markNamedPart(makeMesh('shelf_rear_cable_spine', makeRecessedPanel(0.068 * S, spineH, 0.028 * S, 0.012 * S, 0.016 * S, 0.004 * S), matFrame));
    cableSpine.rotation.y = Math.PI;
    cableSpine.position.set(-L.uprightX * 0.52, (tierTopYs[0] + tierTopYs[L.shelfTiers]) * 0.5, -L.uprightZ - 0.010 * S);
    animGroup.add(cableSpine);

    // 4. Lower-right recessed cubby housing + articulated sliding organizer drawer (prismatic_slide)
    const cubbyW = L.drawerW + 0.042 * S;
    const cubbyH = L.tierPitch - L.boardThick - 0.006 * S;
    const cubbyD = L.shelfD - 0.036 * S;
    const cubbyX = L.uprightX - cubbyW * 0.5 - L.frameTube * 0.72;
    const cubbyY = tierTopYs[0] + cubbyH * 0.5 - 0.002 * S;
    const cubbyMesh = markNamedPart(makeMesh('shelf_lower_cubby_bay', makeRecessedPanel(cubbyW, cubbyH, cubbyD, 0.018 * S, cubbyD - 0.024 * S, 0.005 * S, { upAxis: '+z' }), matWood));
    cubbyMesh.position.set(cubbyX, cubbyY, -0.006 * S);
    animGroup.add(cubbyMesh);

    const drawerFrontZ = cubbyD * 0.5 - 0.012 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [cubbyX, cubbyY - 0.006 * S, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('shelf_drawer_bin', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }), matFabric));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFascia = makeMesh('shelf_drawer_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.006 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matFabric);
    drawerFascia.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('shelf_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, L.drawerH * 0.22, 0.022 * S);
    const labelPlate = makeMesh('shelf_drawer_label_plate', makeRoundedBox(0.125 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    labelPlate.position.set(0, -L.drawerH * 0.14, 0.017 * S);
    drawerOff.add(drawerBox, drawerFascia, drawerPull, labelPlate);
    mountSurfaceDecal('shelf_drawer_label_decal', labelPlate, matTagDecal, [0.108 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045, parent: drawerOff });

    // Curated folders inside drawer cavity (visible when openAmount > 0)
    const folderMats = [matBookA, matPaper, matBookC];
    for (let f = 0; f < 3; f++) {
        const folder = makeMesh(`shelf_drawer_folder_${f}`, makeRoundedBox(L.drawerW * 0.80, L.drawerH * 0.62, 0.018 * S, 0.004 * S, 1, 2.4), folderMats[f]);
        folder.position.set(0, -0.01 * S, -L.drawerD * (0.28 + f * 0.20));
        folder.rotation.x = -0.10;
        drawerOff.add(folder);
    }

    // 5. Curated Office Display Props (toggled by hasDecorProps)
    if (hasDecorProps) {
        // Tier 0 Left: Upright ring binders with brass pull rings
        const binderBaseX = -L.uprightX + 0.12 * S;
        const binderMats = [matBookA, matBookB, matBookC];
        const ringGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0, 0.006 * S]], 10);
        for (let b = 0; b < 3; b++) {
            const bH = (0.25 - b * 0.012) * S;
            const bW = 0.052 * S;
            const bD = 0.24 * S;
            const bx = binderBaseX + b * (bW + 0.010 * S);
            const binder = makeMesh(`shelf_binder_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(bW, bH, bD, 0.006 * S, 1, 2.5)), binderMats[b]);
            binder.position.set(bx, tierTopYs[0] + bH * 0.5 - 0.002 * S, 0.01 * S);
            binder.rotation.y = (rand() - 0.5) * 0.05;
            const ring = makeMesh(`shelf_binder_ring_${b}`, ringGeo, matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(bx, tierTopYs[0] + bH * 0.36, bD * 0.5 + 0.012 * S);
            animGroup.add(binder, ring);
        }
        ringGeo.dispose();

        // Tier 1: Tilted hardcover book row + metal bookend + ceramic succulent planter
        const t1Y = tierTopYs[1];
        const bookSpecs = [
            { w: 0.036 * S, h: 0.21 * S, d: 0.17 * S, mat: matBookB, tilt: 0 },
            { w: 0.042 * S, h: 0.23 * S, d: 0.18 * S, mat: matBookA, tilt: 0.02 },
            { w: 0.032 * S, h: 0.19 * S, d: 0.16 * S, mat: matPaper, tilt: -0.02 },
            { w: 0.038 * S, h: 0.22 * S, d: 0.17 * S, mat: matBookC, tilt: -0.18 }
        ];
        let curX = -L.uprightX + 0.095 * S;
        for (let i = 0; i < bookSpecs.length; i++) {
            const bk = bookSpecs[i];
            const mesh = makeMesh(`shelf_book_${i}`, makeRoundedBox(bk.w, bk.h, bk.d, 0.005 * S, 1, 2.5), bk.mat);
            const xPos = curX + bk.w * 0.5 + (i === 3 ? 0.024 * S : 0);
            mesh.position.set(xPos, t1Y + bk.h * 0.5 - 0.002 * S, 0.005 * S);
            mesh.rotation.z = bk.tilt;
            animGroup.add(mesh);
            curX += bk.w + 0.006 * S;
        }
        const bookend = makeMesh('shelf_bookend_l', makeRoundedBox(0.014 * S, 0.15 * S, 0.13 * S, 0.004 * S, 1, 2.5), matBrass);
        bookend.position.set(-L.uprightX + 0.082 * S, t1Y + 0.074 * S, 0.005 * S);
        animGroup.add(bookend);

        // Ceramic succulent planter on Tier 1 right
        const potX = L.uprightX * 0.44;
        const potGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.068 * S, 0.065 * S], [0.062 * S, 0.115 * S], [0.054 * S, 0.115 * S], [0.050 * S, 0.095 * S], [0, 0.095 * S]], 14);
        const pot = markNamedPart(makeMesh('shelf_planter_pot', potGeo, matCeramic));
        pot.position.set(potX, t1Y - 0.002 * S, 0.01 * S);
        const soil = makeMesh('shelf_planter_soil', makeLatheProfile([[0, 0.088 * S], [0.051 * S, 0.092 * S], [0, 0.102 * S]], 10), matRubber);
        soil.position.set(potX, t1Y - 0.002 * S, 0.01 * S);
        animGroup.add(pot, soil);
        potGeo.dispose();

        const leafGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.52, seed: 17 });
        for (let lf = 0; lf < 6; lf++) {
            const ang = (lf / 6) * Math.PI * 2;
            const leaf = makeMesh(`shelf_succulent_leaf_${lf}`, leafGeo, matPlant);
            leaf.position.set(potX + Math.cos(ang) * 0.022 * S, t1Y + 0.125 * S, 0.01 * S + Math.sin(ang) * 0.022 * S);
            leaf.rotation.set(Math.sin(ang) * 0.48, -ang, -Math.cos(ang) * 0.48);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Tier 2: Smart OLED desk clock + archival storage box
        const t2Y = tierTopYs[2];
        const clockX = -L.uprightX * 0.36;
        const clockBody = markNamedPart(makeMesh('shelf_smart_clock', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.065 * S, 0.012 * S, 2, 2.5)), matFrame));
        clockBody.position.set(clockX, t2Y + 0.053 * S, 0.02 * S);
        clockBody.rotation.y = 0.14;
        animGroup.add(clockBody);
        mountSurfaceDecal('shelf_smart_clock_screen', clockBody, matClockDecal, [0.148 * S, 0.084 * S], { face: '+z', surfaceOffset: 0.0045, parent: clockBody });

        const boxX = L.uprightX * 0.34;
        const archBox = makeMesh('shelf_archive_box', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.15 * S, 0.25 * S, 0.010 * S, 2, 2.5)), matFabric);
        archBox.position.set(boxX, t2Y + 0.074 * S, 0);
        const archLid = makeMesh('shelf_archive_lid', makeRoundedBox(0.314 * S, 0.030 * S, 0.264 * S, 0.008 * S, 2, 2.5), matWood);
        archLid.position.set(boxX, t2Y + 0.152 * S, 0);
        const archPull = makeMesh('shelf_archive_pull', makeRoundedBox(0.068 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        archPull.position.set(boxX, t2Y + 0.082 * S, 0.130 * S);
        animGroup.add(archBox, archLid, archPull);

        // Top shelf (TOP_DOWN polish): Sculptural desk globe/orb + recessed catch-all tray
        const topY = tierTopYs[L.shelfTiers];
        const tray = makeMesh('shelf_top_catchall_tray', makeRecessedPanel(0.34 * S, 0.032 * S, 0.22 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matWood);
        tray.position.set(-L.uprightX * 0.34, topY + 0.014 * S, 0.01 * S);
        const orbStand = makeMesh('shelf_top_orb_stand', makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.008 * S, 2, 2.5), matFrame);
        orbStand.position.set(L.uprightX * 0.38, topY + 0.012 * S, -0.01 * S);
        const orbMesh = makeMesh('shelf_top_orb', new THREE.SphereGeometry(0.056 * S, 14, 10), matBrass);
        orbMesh.position.set(L.uprightX * 0.38, topY + 0.078 * S, -0.01 * S);
        animGroup.add(tray, orbStand, orbMesh);
    }

    // 6. Standard Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, tierTopYs[L.shelfTiers], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_1', animGroup, [-L.uprightX * 0.35, tierTopYs[0], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('shelf_slot_2', animGroup, [0, tierTopYs[1], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('shelf_slot_3', animGroup, [0, tierTopYs[2], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_open_office_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
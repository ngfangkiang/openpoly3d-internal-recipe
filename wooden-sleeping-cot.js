// Asset: wooden_sleeping_cot | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Cozy Artisan Timber Cot
export const meta = {
    id: 'wooden_sleeping_cot',
    name: 'Wooden Sleeping Cot',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_cot', 'seating_surface', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cot', 'bed', 'wooden', 'sleeping', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_linen', options: ['warm_oak_linen', 'camp_pine_olive', 'walnut_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cotLength: { type: 'number', group: 'proportion', default: 1.90, min: 1.70, max: 2.10, step: 0.10 },
        beddingStyle: { type: 'select', group: 'structure', default: 'full_cozy', options: ['full_cozy', 'camp_roll', 'bare_frame'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Oak Linen Cot', values: { colorway: 'warm_oak_linen', accentColor: '', cotLength: 1.90, beddingStyle: 'full_cozy', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Camp Cot', values: { colorway: 'camp_pine_olive', accentColor: '', cotLength: 1.70, beddingStyle: 'bare_frame', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Long Walnut Guest Cot', values: { colorway: 'walnut_burgundy', accentColor: '', cotLength: 2.10, beddingStyle: 'full_cozy', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lantern Night Rest', values: { colorway: 'warm_oak_linen', accentColor: '#FF9E2C', cotLength: 1.90, beddingStyle: 'camp_roll', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Expedition Bedroll Cot', values: { colorway: 'camp_pine_olive', accentColor: '#00E5FF', cotLength: 2.00, beddingStyle: 'camp_roll', openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wooden_bedside_nightstand', 'woven_blanket_chest', 'artisan_reading_chair', 'brass_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_linen', 'camp_pine_olive', 'walnut_burgundy'], 'warm_oak_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cotLength = clamp(options.cotLength, 1.70, 2.10, 1.90);
    const beddingStyle = pick(options.beddingStyle, ['full_cozy', 'camp_roll', 'bare_frame'], 'full_cozy');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cotLength, beddingStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak_linen: {
            wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#EFE5D1',
            blanket: '#3B6E8C', pillow: '#FFF6E5', leather: '#6B4226',
            brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
        },
        camp_pine_olive: {
            wood: '#B88B58', woodDark: '#7C5733', canvas: '#DDD6C0',
            blanket: '#4A6B49', pillow: '#EAE3CE', leather: '#5A3A22',
            brass: '#C99A49', iron: '#343B42', glow: '#FFB84D'
        },
        walnut_burgundy: {
            wood: '#6D4529', woodDark: '#4A2D19', canvas: '#F2E7D8',
            blanket: '#8F323E', pillow: '#F7EFE4', leather: '#4D2C1B',
            brass: '#DFAF58', iron: '#2C313A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const mattH = beddingStyle === 'full_cozy' ? 0.105 * S : (beddingStyle === 'camp_roll' ? 0.072 * S : 0.028 * S);
    const L = strictLayout({
        S,
        cotW: cotLength * S,
        cotD: 0.86 * S,
        postInset: 0.052 * S,
        rPost: 0.036 * S,
        headPostH: 0.84 * S,
        footPostH: 0.60 * S,
        railBotY: 0.28 * S,
        railH: 0.105 * S,
        railThick: 0.044 * S,
        slatY: 0.348 * S,
        slatH: 0.022 * S,
        mattBaseY: 0.370 * S,
        mattH,
        mattTopY: 0.370 * S + mattH,
        drawerW: cotLength * 0.56 * S,
        drawerH: 0.165 * S,
        drawerD: 0.70 * S,
        drawerY: 0.155 * S,
        drawerRestZ: 0.86 * 0.5 * S - 0.055 * S,
        drawerStroke: 0.34 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_cot_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_cot_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_cot_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_cot_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_cot_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_cot_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_cot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_cot_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_cot_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLabelDecal = makeCanvasDecal('mat_cot_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COT-04', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('LINEN STORAGE', w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cot_wood) matByName.mat_cot_wood.color.set(p.wood);
        if (matByName.mat_cot_wood_dark) matByName.mat_cot_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cot_canvas) matByName.mat_cot_canvas.color.set(p.canvas);
        if (matByName.mat_cot_blanket) matByName.mat_cot_blanket.color.set(p.blanket);
        if (matByName.mat_cot_pillow) matByName.mat_cot_pillow.color.set(p.pillow);
        if (matByName.mat_cot_leather) matByName.mat_cot_leather.color.set(p.leather);
        if (matByName.mat_cot_brass) matByName.mat_cot_brass.color.set(p.brass);
        if (matByName.mat_cot_iron) matByName.mat_cot_iron.color.set(p.iron);
        if (matByName.mat_cot_glow) {
            matByName.mat_cot_glow.color.set(g);
            setDayEmissive(matByName.mat_cot_glow, g, 0.25);
            setNightEmissive(matByName.mat_cot_glow, g, 1.55);
        }
    });

    const headX = -L.cotW * 0.5 + L.postInset;
    const footX = L.cotW * 0.5 - L.postInset;
    const frontZ = L.cotD * 0.5 - L.postInset;
    const backZ = -L.cotD * 0.5 + L.postInset;
    const railMidY = L.railBotY + L.railH * 0.5;

    // 1. Turned corner posts & brass ferrules
    const buildPostGeo = (h) => makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.028 * S, 0.05 * S],
        [L.rPost, 0.26 * S],
        [L.rPost * 1.04, h - 0.11 * S],
        [L.rPost * 0.78, h - 0.075 * S],
        [L.rPost * 1.12, h - 0.042 * S],
        [L.rPost * 0.72, h - 0.012 * S],
        [0, h]
    ], 12);
    const headPostGeo = buildPostGeo(L.headPostH);
    const footPostGeo = buildPostGeo(L.footPostH);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0255 * S, 0],
        [0.0295 * S, 0.052 * S],
        [0.026 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 12);

    const postSpecs = [
        { tag: 'hl', x: headX, z: frontZ, geo: headPostGeo, isHead: true },
        { tag: 'hr', x: headX, z: backZ, geo: headPostGeo, isHead: true },
        { tag: 'fl', x: footX, z: frontZ, geo: footPostGeo, isHead: false },
        { tag: 'fr', x: footX, z: backZ, geo: footPostGeo, isHead: false }
    ];
    for (const ps of postSpecs) {
        const post = markNamedPart(makeMesh(`cot_post_${ps.tag}`, ps.geo, matWood));
        post.position.set(ps.x, 0, ps.z);
        const fer = makeMesh(`cot_ferrule_${ps.tag}`, ferruleGeo, matBrass);
        fer.position.set(ps.x, 0, ps.z);
        animGroup.add(post, fer);
    }
    headPostGeo.dispose();
    footPostGeo.dispose();
    ferruleGeo.dispose();

    // 2. Perimeter rails, stretchers, rear detail panel & brass corner brackets
    const sideRailLen = (footX - headX) + 0.015 * S;
    const endRailLen = (frontZ - backZ) + 0.015 * S;
    const frontRail = markNamedPart(makeMesh('cot_rail_front', bakeConvexEdgeHighlight(makeRoundedBox(sideRailLen, L.railH, L.railThick, 0.010 * S, 2, L.smoothness)), matWood));
    frontRail.position.set(0, railMidY, frontZ);
    const backRail = markNamedPart(makeMesh('cot_rail_back', bakeConvexEdgeHighlight(makeRoundedBox(sideRailLen, L.railH, L.railThick, 0.010 * S, 2, L.smoothness)), matWood));
    backRail.position.set(0, railMidY, backZ);

    const rearTrimPanel = markNamedPart(makeMesh('cot_rear_wainscot', makeRecessedPanel(sideRailLen - 0.18 * S, L.railH * 0.72, 0.026 * S, 0.018 * S, 0.012 * S, 0.005 * S), matWoodDark));
    rearTrimPanel.rotation.y = Math.PI;
    rearTrimPanel.position.set(0, railMidY, backZ - L.railThick * 0.5 - 0.006 * S);
    animGroup.add(frontRail, backRail, rearTrimPanel);

    const headRailLow = makeMesh('cot_rail_head_low', bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, endRailLen, 0.010 * S, 2, L.smoothness)), matWood);
    headRailLow.position.set(headX, railMidY, 0);
    const footRailLow = makeMesh('cot_rail_foot_low', bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, endRailLen, 0.010 * S, 2, L.smoothness)), matWood);
    footRailLow.position.set(footX, railMidY, 0);
    animGroup.add(headRailLow, footRailLow);

    // Lower bracing stretchers (end stretchers + rear stretcher, leaving front +Z open for drawer)
    makeStrutBetween('cot_stretcher_head', [headX, 0.14 * S, backZ], [headX, 0.14 * S, frontZ], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('cot_stretcher_foot', [footX, 0.14 * S, backZ], [footX, 0.14 * S, frontZ], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('cot_stretcher_rear', [headX, 0.14 * S, backZ], [footX, 0.14 * S, backZ], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });

    // Chunky brass corner brackets & rivets on all 4 corners
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'h' : 'f'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx < 0 ? headX : footX;
            const pz = sz > 0 ? frontZ : backZ;
            const brk = makeMesh(`cot_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
            brk.position.set(px - sx * 0.048 * S, railMidY, pz + sz * (L.railThick * 0.5 + 0.005 * S));
            const riv1 = makeMesh(`cot_rivet_${tag}_a`, rivetGeo, matIron, false);
            riv1.position.set(px - sx * 0.025 * S, railMidY + 0.015 * S, pz + sz * (L.railThick * 0.5 + 0.012 * S));
            const riv2 = makeMesh(`cot_rivet_${tag}_b`, rivetGeo, matIron, false);
            riv2.position.set(px - sx * 0.068 * S, railMidY - 0.015 * S, pz + sz * (L.railThick * 0.5 + 0.012 * S));
            animGroup.add(brk, riv1, riv2);
        }
    }
    rivetGeo.dispose();

    // 3. Headboard (-X) & Footboard (+X) crests, recessed panels & turned balusters
    const headCrestY = L.headPostH - 0.13 * S;
    const headCrest = markNamedPart(makeMesh('cot_headboard_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, endRailLen + 0.02 * S, 0.014 * S, 2, 2.3)), matWood));
    headCrest.position.set(headX, headCrestY, 0);
    const headPanel = markNamedPart(makeMesh('cot_headboard_panel', makeRecessedPanel(0.036 * S, 0.24 * S, endRailLen - 0.08 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }), matWoodDark));
    headPanel.position.set(headX, (railMidY + headCrestY) * 0.5 + 0.01 * S, 0);
    const headPanelBack = makeMesh('cot_headboard_back_plaque', makeRecessedPanel(0.022 * S, 0.20 * S, endRailLen - 0.16 * S, 0.022 * S, 0.010 * S, 0.005 * S, { upAxis: '-x' }), matWood);
    headPanelBack.position.set(headX - 0.016 * S, (railMidY + headCrestY) * 0.5 + 0.01 * S, 0);
    animGroup.add(headCrest, headPanel, headPanelBack);

    const footCrestY = L.footPostH - 0.10 * S;
    const footCrest = markNamedPart(makeMesh('cot_footboard_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, endRailLen + 0.016 * S, 0.012 * S, 2, 2.3)), matWood));
    footCrest.position.set(footX, footCrestY, 0);
    animGroup.add(footCrest);

    const rSpindle = 0.012 * S;
    for (let i = 0; i < 5; i++) {
        const fz = backZ + 0.11 * S + (i / 4) * (frontZ - backZ - 0.22 * S);
        makeStrutBetween(`cot_foot_spindle_${i + 1}`, [footX, railMidY + 0.03 * S, fz], [footX, footCrestY - 0.01 * S, fz], rSpindle, matWoodDark, { parent: animGroup, embed: 0.012 * S });
    }

    // 4. Timber bed slats & inner cleat ledges
    const slatCount = 8;
    const slatSpanZ = (frontZ - backZ) - L.railThick + 0.01 * S;
    const slatW = 0.085 * S;
    for (let i = 0; i < slatCount; i++) {
        const t = (i + 0.5) / slatCount;
        const sx = (headX + 0.06 * S) + t * (footX - headX - 0.12 * S);
        const slat = makeMesh(`cot_slat_${i + 1}`, makeRoundedBox(slatW, L.slatH, slatSpanZ, 0.005 * S, 1, 2.5), matWoodDark);
        slat.position.set(sx, L.slatY, 0);
        slat.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(slat);
    }

    // 5. Under-cot wooden runner rails & prismatic sliding storage drawer
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.drawerW * 0.5 + 0.024 * S);
        const runner = makeMesh(`cot_drawer_runner_${tag}`, makeRoundedBox(0.028 * S, 0.036 * S, L.cotD - 0.12 * S, 0.005 * S, 1, 2.5), matWoodDark);
        runner.position.set(rx, L.drawerY + L.drawerH * 0.5 + 0.018 * S, 0);
        const hanger = makeMesh(`cot_runner_hanger_${tag}`, makeRoundedBox(0.028 * S, 0.065 * S, 0.032 * S, 0.004 * S, 1, 2.5), matIron);
        hanger.position.set(rx, L.railBotY - 0.015 * S, backZ + 0.08 * S);
        const hangerF = makeMesh(`cot_runner_hanger_f_${tag}`, makeRoundedBox(0.028 * S, 0.065 * S, 0.032 * S, 0.004 * S, 1, 2.5), matIron);
        hangerF.position.set(rx, L.railBotY - 0.015 * S, frontZ - 0.08 * S);
        animGroup.add(runner, hanger, hangerF);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('cot_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh('cot_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matWood));
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    // Folded spare linen inside drawer cavity
    const spareLinen = makeMesh('cot_drawer_spare_linen', makeRoundedBox(L.drawerW * 0.42, 0.075 * S, L.drawerD * 0.55, 0.022 * S, 2, 2.2), matBlanket);
    spareLinen.position.set(-L.drawerW * 0.18, -0.018 * S, -L.drawerD * 0.48);
    spareLinen.rotation.y = 0.06;
    const spareParcel = makeMesh('cot_drawer_spare_pillow', makeRoundedBox(L.drawerW * 0.34, 0.062 * S, L.drawerD * 0.44, 0.020 * S, 2, 2.2), matPillow);
    spareParcel.position.set(L.drawerW * 0.22, -0.024 * S, -L.drawerD * 0.46);
    spareParcel.rotation.y = -0.08;
    drawerOff.add(spareLinen, spareParcel);

    // Twin brass drawer cup pulls & mounted brass label plaque with decal
    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`cot_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.5)), matBrass);
        pull.position.set(sgn * L.drawerW * 0.30, 0.004 * S, 0.030 * S);
        drawerOff.add(pull);
    }
    const plaqueW = 0.16 * S, plaqueH = 0.074 * S;
    const plaqueFrame = makeMesh('cot_drawer_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass);
    mountOnBounds(plaqueFrame, drawerFront, '+z', 0.002 * S, [0, 0.004 * S, 0], drawerOff);
    mountSurfaceDecal('cot_drawer_label_decal', plaqueFrame, matLabelDecal, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, parent: drawerOff
    });

    // 6. Sleeping surface & structural beddingStyle variants
    const innerW = (footX - headX) - 0.045 * S;
    const innerD = (frontZ - backZ) - 0.042 * S;

    if (beddingStyle === 'bare_frame') {
        const canvasDeck = markNamedPart(makeMesh('cot_canvas_deck', makeRoundedBox(innerW, L.mattH, innerD, 0.012 * S, 2, 2.3), matCanvas));
        canvasDeck.position.set(0, L.mattBaseY + L.mattH * 0.5, 0);
        animGroup.add(canvasDeck);
        // Leather tie-down straps wrapping side rails
        for (let i = 0; i < 4; i++) {
            const tx = -innerW * 0.36 + (i / 3) * (innerW * 0.72);
            const strap = makeMesh(`cot_canvas_strap_${i + 1}`, makeRoundedBox(0.036 * S, L.mattH + 0.012 * S, innerD + 0.04 * S, 0.005 * S, 1, 2.5), matLeather);
            strap.position.set(tx, L.mattBaseY + L.mattH * 0.5, 0);
            animGroup.add(strap);
        }
    } else {
        const mattress = markNamedPart(makeMesh('cot_mattress_pad', makeRoundedBox(innerW, L.mattH, innerD, 0.036 * S, 3, 2.2), matCanvas));
        mattress.position.set(0, L.mattBaseY + L.mattH * 0.5, 0);
        animGroup.add(mattress);

        // Quilted tufts across mattress top
        const tuftGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);
        for (const tx of [-innerW * 0.28, 0, innerW * 0.28]) {
            for (const tz of [-innerD * 0.22, innerD * 0.22]) {
                const tuft = makeMesh(`cot_tuft_${tx > 0 ? 'f' : (tx < 0 ? 'h' : 'm')}_${tz > 0 ? 'l' : 'r'}`, tuftGeo, matWoodDark, false);
                tuft.scale.set(1.0, 0.45, 1.0);
                tuft.position.set(tx, L.mattTopY - 0.002 * S, tz);
                animGroup.add(tuft);
            }
        }
        tuftGeo.dispose();

        // Plump head pillow leaning snugly against headboard
        const pillowW = 0.34 * S, pillowH = 0.115 * S, pillowD = innerD * 0.74;
        const pillow = markNamedPart(makeMesh('cot_head_pillow', makeRoundedBox(pillowW, pillowH, pillowD, 0.046 * S, 3, 2.15), matPillow));
        pillow.position.set(headX + 0.22 * S, L.mattTopY + pillowH * 0.42, (rand() - 0.5) * 0.018 * S);
        pillow.rotation.set(0, (rand() - 0.5) * 0.06, -0.14);
        const pillowTrim = makeMesh('cot_pillow_piping', makeRoundedBox(pillowW * 0.96, 0.014 * S, pillowD + 0.008 * S, 0.006 * S, 1, 2.4), matBlanket);
        pillowTrim.position.copy(pillow.position);
        pillowTrim.rotation.copy(pillow.rotation);
        animGroup.add(pillow, pillowTrim);

        if (beddingStyle === 'full_cozy') {
            // Folded quilted blanket draped over footboard half with stepped side flaps
            const blkW = innerW * 0.42, blkH = 0.042 * S, blkD = innerD + 0.036 * S;
            const blkX = footX - blkW * 0.5 - 0.05 * S;
            const blanketTop = markNamedPart(makeMesh('cot_folded_blanket', makeRoundedBox(blkW, blkH, blkD, 0.018 * S, 2, 2.2), matBlanket));
            blanketTop.position.set(blkX, L.mattTopY + blkH * 0.36, 0);
            const blanketFold = makeMesh('cot_blanket_cuff', makeRoundedBox(0.11 * S, blkH + 0.012 * S, blkD + 0.010 * S, 0.018 * S, 2, 2.2), matPillow);
            blanketFold.position.set(blkX - blkW * 0.5 + 0.045 * S, L.mattTopY + blkH * 0.42, 0);
            animGroup.add(blanketTop, blanketFold);

            for (const sgn of [-1, 1]) {
                const flap = makeMesh(`cot_blanket_drape_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(blkW - 0.01 * S, 0.14 * S, 0.028 * S, 0.010 * S, 2, 2.25), matBlanket);
                flap.position.set(blkX, L.mattTopY - 0.048 * S, sgn * (blkD * 0.5 - 0.008 * S));
                animGroup.add(flap);
            }
        } else {
            // camp_roll: Strapped cylindrical bedroll at footboard end
            const rRoll = 0.095 * S;
            const rollLen = innerD * 0.84;
            const rollGeo = makeLatheProfile([
                [0, -rollLen * 0.5],
                [rRoll * 0.88, -rollLen * 0.5],
                [rRoll, -rollLen * 0.42],
                [rRoll, rollLen * 0.42],
                [rRoll * 0.88, rollLen * 0.5],
                [0, rollLen * 0.5]
            ], 14);
            const bedroll = markNamedPart(makeMesh('cot_camp_bedroll', rollGeo, matBlanket));
            bedroll.rotation.x = Math.PI * 0.5;
            bedroll.position.set(footX - 0.18 * S, L.mattTopY + rRoll * 0.84, 0);
            animGroup.add(bedroll);
            rollGeo.dispose();

            const strapGeo = makeLatheProfile([
                [rRoll + 0.002 * S, -0.016 * S],
                [rRoll + 0.011 * S, -0.014 * S],
                [rRoll + 0.011 * S, 0.014 * S],
                [rRoll + 0.002 * S, 0.016 * S]
            ], 14);
            for (const sgn of [-1, 1]) {
                const strap = makeMesh(`cot_bedroll_strap_${sgn > 0 ? 'f' : 'b'}`, strapGeo, matLeather);
                strap.rotation.x = Math.PI * 0.5;
                strap.position.set(footX - 0.18 * S, L.mattTopY + rRoll * 0.84, sgn * rollLen * 0.28);
                const buckle = makeMesh(`cot_bedroll_buckle_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.036 * S, 0.004 * S, 1, 2.5), matBrass);
                buckle.position.set(footX - 0.18 * S, L.mattTopY + rRoll * 1.85, sgn * rollLen * 0.28);
                animGroup.add(strap, buckle);
            }
            strapGeo.dispose();
        }

        // Cozy leather bedside caddy pouch hung on front headboard rail (hero asymmetry)
        const pouch = markNamedPart(makeMesh('cot_side_caddy_pouch', makeRoundedBox(0.22 * S, 0.14 * S, 0.048 * S, 0.014 * S, 2, 2.25), matLeather));
        pouch.position.set(headX + 0.24 * S, railMidY - 0.02 * S, frontZ + L.railThick * 0.5 + 0.026 * S);
        const pouchFlap = makeMesh('cot_side_caddy_flap', makeRoundedBox(0.225 * S, 0.045 * S, 0.056 * S, 0.010 * S, 1, 2.3), matLeather);
        pouchFlap.position.set(headX + 0.24 * S, railMidY + 0.038 * S, frontZ + L.railThick * 0.5 + 0.028 * S);
        const pouchClasp = makeMesh('cot_side_caddy_clasp', makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        pouchClasp.position.set(headX + 0.24 * S, railMidY + 0.014 * S, frontZ + L.railThick * 0.5 + 0.058 * S);
        animGroup.add(pouch, pouchFlap, pouchClasp);

        // Hanging brass bedside lantern on front-left headboard post (localized <= 10% night emissive)
        const lanX = headX - 0.11 * S;
        const lanZ = frontZ + 0.06 * S;
        const lanTopY = L.headPostH - 0.06 * S;
        makeStrutBetween('cot_lantern_arm', [headX, lanTopY - 0.05 * S, frontZ], [lanX, lanTopY + 0.03 * S, lanZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('cot_lantern_drop', [lanX, lanTopY + 0.03 * S, lanZ], [lanX, lanTopY - 0.035 * S, lanZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

        const lanCapGeo = makeLatheProfile([[0, 0.042 * S], [0.022 * S, 0.036 * S], [0.048 * S, 0], [0, 0]], 10);
        const lanCap = markNamedPart(makeMesh('cot_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.072 * S, lanZ);
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.024 * S], [0, 0.024 * S]], 10);
        const lanBase = makeMesh('cot_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanTopY - 0.192 * S, lanZ);
        const lanGlobeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.048 * S], [0.034 * S, 0.098 * S], [0, 0.098 * S]], 12);
        const lanGlobe = makeMesh('cot_lantern_globe', lanGlobeGeo, matGlass, false);
        lanGlobe.position.set(lanX, lanTopY - 0.168 * S, lanZ);
        const lanCore = makeMesh('cot_lantern_core', new THREE.SphereGeometry(0.020 * S, 8, 6), matGlow, false);
        lanCore.scale.set(0.85, 1.35, 0.85);
        lanCore.position.set(lanX, lanTopY - 0.125 * S, lanZ);
        animGroup.add(lanCap, lanBase, lanGlobe, lanCore);
        lanCapGeo.dispose();
        lanBaseGeo.dispose();
        lanGlobeGeo.dispose();
    }

    // 7. Standard sockets & analytical colliders
    addSocket('seat_point', animGroup, [0, L.mattTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.cotW * 0.22, L.mattTopY + (beddingStyle === 'full_cozy' ? 0.035 * S : 0.005 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_cot_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_cot_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
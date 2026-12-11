// Asset: wooden_rope_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan 4-poster woven hemp rope bed with turned posts, tension pegs, bed key & sliding trundle drawer.
// Supports half-revealed bedding, full quilted bedding, bare rope lattice, and warm bedside post lantern.

export const meta = {
    id: 'wooden_rope_bed',
    name: 'Artisan Rope Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_rest', 'openable_drawer', 'surface_placement', 'light_source'],
    sceneTags: ['bed', 'rope_bed', 'furniture', 'interior', 'wood', 'artisan', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'homestead_oak', options: ['homestead_oak', 'nordic_pine', 'tavern_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.45, step: 0.10 },
        beddingMode: { type: 'select', group: 'structure', default: 'half_reveal', options: ['half_reveal', 'full_made', 'bare_rope'] },
        hasBedsideLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Homestead Rope Bed', values: { colorway: 'homestead_oak', widthSpan: 1.15, beddingMode: 'half_reveal', hasBedsideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pine Frame', values: { colorway: 'nordic_pine', widthSpan: 0.95, beddingMode: 'bare_rope', hasBedsideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Suite', values: { colorway: 'tavern_walnut', widthSpan: 1.45, beddingMode: 'full_made', hasBedsideLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lanternlit Night', values: { colorway: 'tavern_walnut', widthSpan: 1.25, beddingMode: 'half_reveal', hasBedsideLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Craftsman Rope Lattice', values: { colorway: 'nordic_pine', widthSpan: 1.15, beddingMode: 'bare_rope', hasBedsideLantern: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rustic_oak_nightstand', 'woven_blanket_chest', 'artisan_wood_stool', 'brass_oil_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['homestead_oak', 'nordic_pine', 'tavern_walnut'], 'homestead_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.15);
    const beddingMode = pick(options.beddingMode, ['half_reveal', 'full_made', 'bare_rope'], 'half_reveal');
    const hasBedsideLantern = options.hasBedsideLantern !== undefined ? Boolean(options.hasBedsideLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, beddingMode, hasBedsideLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        homestead_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', rope: '#C9A978',
            mattress: '#EFE5D1', quilt: '#B84A39', pillow: '#F7F1E3',
            brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
        },
        nordic_pine: {
            wood: '#D4B082', woodDark: '#9A7449', rope: '#D6BE96',
            mattress: '#F4F1EA', quilt: '#3E6E8C', pillow: '#FAF8F2',
            brass: '#C4B38A', iron: '#4B535E', glow: '#FFD27D'
        },
        tavern_walnut: {
            wood: '#6B4427', woodDark: '#472C18', rope: '#B89462',
            mattress: '#E8DEC8', quilt: '#3B6E52', pillow: '#F2EBD9',
            brass: '#D8A648', iron: '#2D323A', glow: '#FF9428'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.homestead_oak;

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 1.92 * S,
        halfW: widthSpan * 0.5 * S,
        halfL: 0.96 * S,
        rPost: 0.044 * S,
        headPostH: 1.16 * S,
        footPostH: 0.72 * S,
        railY: 0.34 * S,
        railH: 0.095 * S,
        railThick: 0.056 * S,
        ropeY: 0.365 * S,
        mattressH: 0.125 * S,
        mattressTopY: 0.48 * S,
        headPanelH: 0.52 * S,
        drawerW: 0.88 * S,
        drawerH: 0.19 * S,
        drawerD: Math.min(widthSpan * 0.72, 0.82) * S,
        drawerStroke: 0.42 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matRope = makeMat('mat_bed_rope', 'secondary_trim', {
        color: pal.rope, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matMattress = makeMat('mat_bed_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matQuilt = makeMat('mat_bed_quilt', 'primary_surface', {
        color: pal.quilt, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bed_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D086';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROPE GUILD · 1842', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.homestead_oak;
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_rope) matByName.mat_bed_rope.color.set(p.rope);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_quilt) matByName.mat_bed_quilt.color.set(p.quilt);
        if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.65);
        }
    });

    // ---- 1. Turned 4-Poster Corner Posts & Brass Ferrules ----
    const postX = L.halfW - L.rPost;
    const postZ = L.halfL - L.rPost;

    const makePostProfile = (totalH) => [
        [0, 0],
        [L.rPost * 0.72, 0],
        [L.rPost * 0.85, 0.06 * S],
        [L.rPost * 0.78, 0.14 * S],
        [L.rPost * 1.02, 0.24 * S],
        [L.rPost * 1.04, 0.44 * S],
        [L.rPost * 0.82, 0.52 * S],
        [L.rPost * 0.94, totalH - 0.16 * S],
        [L.rPost * 0.62, totalH - 0.11 * S],
        [L.rPost * 1.12, totalH - 0.055 * S],
        [L.rPost * 0.88, totalH - 0.015 * S],
        [0, totalH]
    ];

    const headPostGeo = makeLatheProfile(makePostProfile(L.headPostH), 12);
    const footPostGeo = makeLatheProfile(makePostProfile(L.footPostH), 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rPost * 0.76, 0], [L.rPost * 0.88, 0.062 * S], [0, 0.062 * S]
    ], 12);

    const postCoords = [
        { tag: 'hl', sx: 1, sz: -1, geo: headPostGeo },
        { tag: 'hr', sx: -1, sz: -1, geo: headPostGeo },
        { tag: 'fl', sx: 1, sz: 1, geo: footPostGeo },
        { tag: 'fr', sx: -1, sz: 1, geo: footPostGeo }
    ];
    for (const p of postCoords) {
        const px = p.sx * postX;
        const pz = p.sz * postZ;
        const post = markNamedPart(makeMesh(`bed_post_${p.tag}`, p.geo, matWood));
        post.position.set(px, 0, pz);
        const fer = makeMesh(`bed_ferrule_${p.tag}`, ferruleGeo, matBrass);
        fer.position.set(px, 0, pz);
        animGroup.add(post, fer);
    }
    headPostGeo.dispose();
    footPostGeo.dispose();
    ferruleGeo.dispose();

    // ---- 2. Heavy Side, Head & Foot Rails + Forged Iron Corner Brackets ----
    const sideRailLen = L.bedL - L.rPost * 1.3;
    const endRailLen = L.bedW - L.rPost * 1.3;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, sideRailLen, 0.014 * S, 2, L.smoothness));
    const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(endRailLen, L.railH, L.railThick, 0.014 * S, 2, L.smoothness));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.railH * 0.78, 0.11 * S, 0.005 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sRail = markNamedPart(makeMesh(`bed_rail_side_${tag}`, sideRailGeo, matWood));
        sRail.position.set(sgn * postX, L.railY, 0);
        animGroup.add(sRail);

        for (const sz of [-1, 1]) {
            const bTag = `${tag}_${sz > 0 ? 'f' : 'h'}`;
            const brk = makeMesh(`bed_corner_bracket_${bTag}`, bracketGeo, matIron);
            brk.position.set(sgn * (postX + L.railThick * 0.44), L.railY, sz * (postZ - 0.075 * S));
            animGroup.add(brk);
        }
    }

    const headRail = markNamedPart(makeMesh('bed_rail_head', endRailGeo, matWood));
    headRail.position.set(0, L.railY, -postZ);
    const footRail = markNamedPart(makeMesh('bed_rail_foot', endRailGeo, matWood));
    footRail.position.set(0, L.railY, postZ);
    animGroup.add(headRail, footRail);
    sideRailGeo.dispose();
    endRailGeo.dispose();
    bracketGeo.dispose();

    // ---- 3. Sculpted Headboard (Front Wainscoting + Rear Detail + Brass Maker Plaque) ----
    const headPanelW = L.bedW - L.rPost * 1.5;
    const headPanelY = L.railY + L.railH * 0.5 + L.headPanelH * 0.5 - 0.015 * S;
    const headPanel = markNamedPart(makeMesh(
        'bed_headboard_panel',
        makeRecessedPanel(headPanelW, L.headPanelH, 0.044 * S, 0.055 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }),
        matWood
    ));
    headPanel.position.set(0, headPanelY, -postZ);
    animGroup.add(headPanel);

    const crestHalfW = headPanelW * 0.52;
    const crestPts = [
        [-crestHalfW, 0],
        [crestHalfW, 0],
        [crestHalfW, 0.06 * S],
        [crestHalfW * 0.58, 0.11 * S],
        [crestHalfW * 0.22, 0.155 * S],
        [0, 0.175 * S],
        [-crestHalfW * 0.22, 0.155 * S],
        [-crestHalfW * 0.58, 0.11 * S],
        [-crestHalfW, 0.06 * S]
    ];
    const headCrest = markNamedPart(makeMesh(
        'bed_headboard_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.052 * S, 0.010 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 })),
        matWoodDark
    ));
    headCrest.position.set(0, headPanelY + L.headPanelH * 0.5 - 0.012 * S, -postZ);
    animGroup.add(headCrest);

    // Back-3/4 headboard craftsmanship: recessed rear stiles & horizontal battens on -Z
    const rearBattenGeo = makeRoundedBox(headPanelW - 0.04 * S, 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (const [idx, by] of [headPanelY - L.headPanelH * 0.28, headPanelY + L.headPanelH * 0.26].entries()) {
        const batten = makeMesh(`bed_head_rear_batten_${idx + 1}`, rearBattenGeo, matWoodDark);
        batten.position.set(0, by, -postZ - 0.026 * S);
        animGroup.add(batten);
    }
    rearBattenGeo.dispose();

    const plaqueFrame = makeMesh('bed_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, headCrest, '+z', 0.002 * S, [0, 0.068 * S, 0], animGroup);
    mountSurfaceDecal('bed_maker_plaque_decal', plaqueFrame, plaqueDecalMat, [0.155 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 4. Footboard Arched Rail & Turned Spindles ----
    const footTopY = L.footPostH - 0.16 * S;
    const footArchPts = [
        [-crestHalfW, 0],
        [crestHalfW, 0],
        [crestHalfW, 0.045 * S],
        [crestHalfW * 0.45, 0.072 * S],
        [0, 0.082 * S],
        [-crestHalfW * 0.45, 0.072 * S],
        [-crestHalfW, 0.045 * S]
    ];
    const footTopRail = markNamedPart(makeMesh(
        'bed_footboard_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(footArchPts, 0.046 * S, 0.008 * S, { cornerRadius: 0.014 * S, bevelSegments: 2 })),
        matWoodDark
    ));
    footTopRail.position.set(0, footTopY - 0.035 * S, postZ);
    animGroup.add(footTopRail);

    const spindleH = footTopY - (L.railY + L.railH * 0.35) + 0.015 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, spindleH * 0.22],
        [0.011 * S, spindleH * 0.50], [0.017 * S, spindleH * 0.76],
        [0.014 * S, spindleH], [0, spindleH]
    ], 8);
    const spindleCount = 5;
    for (let i = 0; i < spindleCount; i++) {
        const u = (i / (spindleCount - 1)) * 2 - 1;
        const sp = makeMesh(`bed_foot_spindle_${i + 1}`, spindleGeo, matWood);
        sp.position.set(u * (headPanelW * 0.39), L.railY + L.railH * 0.32, postZ);
        animGroup.add(sp);
    }
    spindleGeo.dispose();

    // ---- 5. Signature Crisscrossed Hemp Rope Lattice & Wooden Tension Pegs ----
    const innerHalfW = postX - L.railThick * 0.32;
    const innerHalfL = postZ - L.railThick * 0.32;
    const rRope = 0.0095 * S;
    const ropeXCount = 7;
    const ropeZCount = 5;

    // Cross ropes (span X, positioned at y = ropeY + 0.008*S)
    for (let i = 0; i < ropeXCount; i++) {
        const t = (i + 0.5) / ropeXCount;
        const rz = -innerHalfL + t * (innerHalfL * 2);
        const sag = 0.018 * S * Math.sin(t * Math.PI);
        const pts = [
            [-postX - L.railThick * 0.35, L.ropeY + 0.008 * S, rz],
            [-innerHalfW * 0.5, L.ropeY + 0.006 * S - sag * 0.7, rz],
            [0, L.ropeY + 0.006 * S - sag, rz],
            [innerHalfW * 0.5, L.ropeY + 0.006 * S - sag * 0.7, rz],
            [postX + L.railThick * 0.35, L.ropeY + 0.008 * S, rz]
        ];
        const ropeGeo = makeTaperedTube(pts, rRope, 8, 6);
        const ropeMesh = makeMesh(`bed_rope_cross_${i + 1}`, ropeGeo, matRope);
        animGroup.add(ropeMesh);
    }

    // Longitudinal ropes (span Z, offset -0.016*S below cross ropes -> zero Z-fighting)
    for (let j = 0; j < ropeZCount; j++) {
        const t = (j + 0.5) / ropeZCount;
        const rx = -innerHalfW + t * (innerHalfW * 2);
        const sag = 0.016 * S * Math.sin(t * Math.PI);
        const pts = [
            [rx, L.ropeY - 0.008 * S, -postZ - L.railThick * 0.35],
            [rx, L.ropeY - 0.010 * S - sag * 0.7, -innerHalfL * 0.5],
            [rx, L.ropeY - 0.010 * S - sag, 0],
            [rx, L.ropeY - 0.010 * S - sag * 0.7, innerHalfL * 0.5],
            [rx, L.ropeY - 0.008 * S, postZ + L.railThick * 0.35]
        ];
        const ropeGeo = makeTaperedTube(pts, rRope, 10, 6);
        const ropeMesh = makeMesh(`bed_rope_length_${j + 1}`, ropeGeo, matRope);
        animGroup.add(ropeMesh);
    }

    // Wooden rope tension pegs along outer faces of both side rails
    const pegGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.011 * S, 0.022 * S], [0.015 * S, 0.032 * S], [0, 0.036 * S]
    ], 7);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < ropeXCount; i++) {
            const t = (i + 0.5) / ropeXCount;
            const rz = -innerHalfL + t * (innerHalfL * 2);
            const peg = makeMesh(`bed_rope_peg_${tag}_${i + 1}`, pegGeo, matWoodDark);
            peg.position.set(sgn * (postX + L.railThick * 0.44), L.ropeY + 0.005 * S, rz);
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(peg);
        }
    }
    pegGeo.dispose();

    // Hanging wooden rope-tightening bed key on the front-left post (asymmetric storytelling accent)
    const keyHook = makeMesh('bed_key_hook', makeRoundedBox(0.028 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
    keyHook.position.set(postX + L.rPost * 0.92, L.railY + 0.14 * S, postZ);
    const keyShaft = makeMesh('bed_key_shaft', makeRoundedBox(0.018 * S, 0.20 * S, 0.024 * S, 0.006 * S, 1, 2.5), matWoodDark);
    keyShaft.position.set(postX + L.rPost * 1.12, L.railY + 0.05 * S, postZ);
    keyShaft.rotation.x = 0.05;
    const keyCross = makeMesh('bed_key_handle', makeRoundedBox(0.020 * S, 0.024 * S, 0.13 * S, 0.007 * S, 1, 2.5), matWoodDark);
    keyCross.position.set(postX + L.rPost * 1.12, L.railY + 0.135 * S, postZ);
    animGroup.add(keyHook, keyShaft, keyCross);

    // ---- 6. Under-Bed Sliding Trundle Storage Drawer (Prismatic Slide along +X) ----
    const runnerY = L.railY - L.railH * 0.5 - 0.012 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `bed_drawer_runner_${sz > 0 ? 'f' : 'b'}`,
            [-postX + 0.02 * S, runnerY, sz * (L.drawerW * 0.5 + 0.02 * S)],
            [postX - 0.02 * S, runnerY, sz * (L.drawerW * 0.5 + 0.02 * S)],
            0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const drawerY = L.drawerH * 0.5 + 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_trundle_pivot', animGroup, [postX - 0.03 * S, drawerY, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_trundle_offset', { pos: [openAmount * L.drawerStroke, 0, 0] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_trundle_box',
        makeRecessedPanel(L.drawerD, L.drawerH, L.drawerW, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(-L.drawerD * 0.5, 0, 0);

    const drawerFront = makeMesh(
        'bed_trundle_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH + 0.014 * S, L.drawerW + 0.022 * S, 0.008 * S, 2, 2.5)),
        matWoodDark
    );
    drawerFront.position.set(0.008 * S, 0, 0);

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
        const pull = makeMesh(`bed_trundle_pull_${sz > 0 ? 'f' : 'b'}`, pullGeo, matBrass);
        pull.position.set(0.026 * S, 0.01 * S, sz * (L.drawerW * 0.26));
        drawerOff.add(pull);
    }
    pullGeo.dispose();

    const spareLinen = makeMesh('bed_trundle_spare_linen', makeRoundedBox(L.drawerD * 0.68, 0.075 * S, L.drawerW * 0.72, 0.024 * S, 2, 2.2), matPillow);
    spareLinen.position.set(-L.drawerD * 0.5, -0.02 * S, 0);
    spareLinen.rotation.y = (rand() - 0.5) * 0.05;
    drawerOff.add(drawerBox, drawerFront, spareLinen);

    // ---- 7. Configurable Bedding (half_reveal | full_made | bare_rope) ----
    if (beddingMode !== 'bare_rope') {
        const matW = L.bedW - L.rPost * 2.25;
        const isFull = beddingMode === 'full_made';
        const matLen = isFull ? (L.bedL - L.rPost * 2.4) : (L.bedL * 0.56);
        const matCenterZ = isFull ? 0 : (-innerHalfL + matLen * 0.5 + 0.02 * S);
        const matBaseY = L.ropeY + 0.006 * S;

        const mattress = markNamedPart(makeMesh(
            'bed_straw_mattress',
            makeRoundedBox(matW, L.mattressH, matLen, 0.042 * S, 3, 2.2),
            matMattress
        ));
        mattress.position.set(0, matBaseY + L.mattressH * 0.5, matCenterZ);
        animGroup.add(mattress);

        // Quilted blanket / rolled-back fold
        if (isFull) {
            const quiltLen = matLen * 0.68;
            const quilt = markNamedPart(makeMesh(
                'bed_patchwork_quilt',
                makeRoundedBox(matW + 0.025 * S, 0.036 * S, quiltLen, 0.016 * S, 2, 2.25),
                matQuilt
            ));
            quilt.position.set(0, matBaseY + L.mattressH + 0.008 * S, matCenterZ + matLen * 0.16);
            animGroup.add(quilt);

            const cuff = makeMesh('bed_quilt_fold_cuff', makeRoundedBox(matW + 0.032 * S, 0.044 * S, 0.16 * S, 0.020 * S, 2, 2.2), matPillow);
            cuff.position.set(0, matBaseY + L.mattressH + 0.014 * S, matCenterZ - matLen * 0.14);
            animGroup.add(cuff);
        } else {
            const rollZ = matCenterZ + matLen * 0.5 - 0.06 * S;
            const rollGeo = makeTaperedTube([
                [-matW * 0.48, matBaseY + L.mattressH + 0.042 * S, rollZ],
                [0, matBaseY + L.mattressH + 0.052 * S, rollZ + 0.012 * S],
                [matW * 0.48, matBaseY + L.mattressH + 0.042 * S, rollZ]
            ], 0.068 * S, 10, 10);
            const rolledQuilt = markNamedPart(makeMesh('bed_rolled_quilt', rollGeo, matQuilt));
            animGroup.add(rolledQuilt);

            // Leather cinch straps around the rolled quilt
            for (const sx of [-1, 1]) {
                const strapGeo = makeLatheProfile([
                    [0.066 * S, -0.012 * S], [0.074 * S, -0.012 * S],
                    [0.074 * S, 0.012 * S], [0.066 * S, 0.012 * S]
                ], 10);
                const strap = makeMesh(`bed_quilt_tie_${sx > 0 ? 'l' : 'r'}`, strapGeo, matWoodDark);
                strap.position.set(sx * matW * 0.28, matBaseY + L.mattressH + 0.046 * S, rollZ + 0.006 * S);
                strap.rotation.z = Math.PI * 0.5;
                animGroup.add(strap);
                strapGeo.dispose();
            }
        }

        // Plump vinyl-chibi pillows against headboard
        const pillowCount = widthSpan >= 1.25 ? 2 : 1;
        const pillowW = pillowCount === 2 ? matW * 0.43 : matW * 0.62;
        const pillowGeo = makeRoundedBox(pillowW, 0.115 * S, 0.28 * S, 0.048 * S, 3, 2.2);
        for (let p = 0; p < pillowCount; p++) {
            const px = pillowCount === 2 ? (p === 0 ? -matW * 0.24 : matW * 0.24) : 0;
            const pil = markNamedPart(makeMesh(`bed_pillow_${p + 1}`, pillowGeo, matPillow));
            pil.position.set(px, matBaseY + L.mattressH + 0.052 * S, -innerHalfL + 0.20 * S);
            pil.rotation.set(0.24, (p === 0 ? 0.04 : -0.05), 0);
            animGroup.add(pil);
        }
        pillowGeo.dispose();
    }

    // ---- 8. Optional Bedside Post Lantern (Asymmetric Focal Accent & Night Emissive) ----
    if (hasBedsideLantern) {
        const lanX = postX + 0.16 * S;
        const lanTopY = L.headPostH - 0.19 * S;
        const lanZ = -postZ + 0.02 * S;

        const armBase = makeMesh('bed_lantern_mount', makeRoundedBox(0.036 * S, 0.075 * S, 0.048 * S, 0.006 * S, 1, 2.5), matIron);
        armBase.position.set(postX + L.rPost * 0.85, lanTopY, lanZ);
        animGroup.add(armBase);

        makeStrutBetween('bed_lantern_arm', [postX + L.rPost * 0.85, lanTopY + 0.02 * S, lanZ], [lanX, lanTopY + 0.02 * S, lanZ], 0.009 * S, matIron, { parent: animGroup });
        makeStrutBetween('bed_lantern_brace', [postX + L.rPost * 0.85, lanTopY - 0.04 * S, lanZ], [lanX - 0.04 * S, lanTopY + 0.015 * S, lanZ], 0.007 * S, matIron, { parent: animGroup });
        makeStrutBetween('bed_lantern_chain', [lanX, lanTopY + 0.02 * S, lanZ], [lanX, lanTopY - 0.05 * S, lanZ], 0.005 * S, matBrass, { parent: animGroup });

        const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.052 * S, 0.032 * S], [0.018 * S, 0.052 * S], [0, 0.058 * S]], 10);
        const cap = markNamedPart(makeMesh('bed_lantern_cap', capGeo, matBrass));
        cap.position.set(lanX, lanTopY - 0.105 * S, lanZ);

        const baseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.062 * S, 0.022 * S], [0, 0.024 * S]], 10);
        const lBase = makeMesh('bed_lantern_base', baseGeo, matBrass);
        lBase.position.set(lanX, lanTopY - 0.225 * S, lanZ);

        const glassGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.054 * S, 0.052 * S], [0.046 * S, 0.102 * S], [0, 0.102 * S]], 10);
        const lGlass = makeMesh('bed_lantern_glass', glassGeo, matGlass, false);
        lGlass.position.set(lanX, lanTopY - 0.205 * S, lanZ);

        const flameGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.012 * S], [0.018 * S, 0.032 * S], [0, 0.056 * S]], 8);
        const flame = makeMesh('bed_lantern_flame', flameGeo, matGlow, false);
        flame.position.set(lanX, lanTopY - 0.185 * S, lanZ);

        animGroup.add(cap, lBase, lGlass, flame);
        capGeo.dispose(); baseGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    const seatY = beddingMode === 'bare_rope' ? (L.ropeY + 0.015 * S) : L.mattressTopY;
    addSocket('seat_point', animGroup, [0, seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, seatY, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [-L.drawerD * 0.5, 0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_trundle_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
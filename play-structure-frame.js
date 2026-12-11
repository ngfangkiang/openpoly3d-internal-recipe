// Asset: play_structure_frame | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Campus playground play structure frame: 4-post timber/steel tower, wave slide, climbing ladder, rear rock wall,
// hinged Dutch play gate, optional A-frame swing bay with articulated swing_pivot, and optional flared canopy roof.

export const meta = {
    id: 'play_structure_frame',
    name: 'Play Structure Frame',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['campus_playground', 'climbing_frame', 'articulated_swing', 'openable_gate', 'surface_placement'],
    sceneTags: ['playground', 'play_structure', 'climbing_frame', 'school_campus', 'slide', 'swing', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_primary', options: ['cedar_primary', 'nordic_pastel', 'park_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasSwingBay: { type: 'boolean', group: 'structure', default: true },
        hasCanopyRoof: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Campus Playset',
            values: { colorway: 'cedar_primary', accentColor: '', widthSpan: 1.45, hasSwingBay: true, hasCanopyRoof: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Climbing Tower',
            values: { colorway: 'nordic_pastel', accentColor: '', widthSpan: 1.20, hasSwingBay: false, hasCanopyRoof: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Park Play Frame',
            values: { colorway: 'park_emerald', accentColor: '', widthSpan: 1.70, hasSwingBay: true, hasCanopyRoof: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Courtyard Swing',
            values: { colorway: 'cedar_primary', accentColor: '#FF9E2C', widthSpan: 1.45, hasSwingBay: true, hasCanopyRoof: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Pastel Canopy Playhouse',
            values: { colorway: 'nordic_pastel', accentColor: '#00E5FF', widthSpan: 1.55, hasSwingBay: false, hasCanopyRoof: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['campus_park_bench', 'playground_seesaw_rig', 'school_bike_rack', 'campus_notice_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_primary', 'nordic_pastel', 'park_emerald'], 'cedar_primary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasSwingBay = options.hasSwingBay !== undefined ? Boolean(options.hasSwingBay) : true;
    const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSwingBay, hasCanopyRoof, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_primary: {
            wood: '#A66F42', woodDark: '#754A28', slide: '#D9434E', canopy: '#2F6FD6',
            metal: '#3C4654', brass: '#D8A64A', rubber: '#323842', gripA: '#F0B429', gripB: '#3B9E62', glow: '#FF9E2C'
        },
        nordic_pastel: {
            wood: '#D9BC96', woodDark: '#A88964', slide: '#4AA8D8', canopy: '#E87A64',
            metal: '#536070', brass: '#D6B15E', rubber: '#47505E', gripA: '#F4C95D', gripB: '#5BB88A', glow: '#FFF0A8'
        },
        park_emerald: {
            wood: '#8E623C', woodDark: '#5E3D22', slide: '#E69F28', canopy: '#2F7D4C',
            metal: '#2F3A44', brass: '#CFA04B', rubber: '#2B3139', gripA: '#D94B57', gripB: '#3A82D6', glow: '#66F0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_primary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        towerW: widthSpan * S,
        towerD: 1.24 * S,
        postW: 0.11 * S,
        postTopY: (hasCanopyRoof ? 2.26 : 2.04) * S,
        deckY: 1.12 * S,
        deckThick: 0.042 * S,
        joistH: 0.11 * S,
        railTopY: 1.84 * S,
        railMidY: 1.48 * S,
        benchY: 0.44 * S,
        roofPitchH: 0.56 * S,
        roofOverhang: 0.18 * S,
        roofPeakY: 2.26 * S + 0.56 * S,
        slideW: 0.48 * S,
        slideLen: 1.36 * S,
        ladderOutX: 0.56 * S,
        swingBayW: 1.44 * S,
        swingBeamY: 2.12 * S,
        swingPivotY: 2.05 * S,
        swingDrop: 1.59 * S,
        swingHalfSpreadZ: 0.68 * S,
        gateW: Math.max(0.46, widthSpan * 0.38) * S,
        gateH: 0.78 * S,
        hasSwingBay,
        hasCanopyRoof
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_frame_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_frame_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matSlide = makeMat('mat_play_slide', 'primary_surface', { color: pal.slide, roughness: 0.26, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22 });
    const matCanopy = makeMat('mat_play_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_frame_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_frame_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_play_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matGripA = makeMat('mat_climb_grip_a', 'secondary_trim', { color: pal.gripA, roughness: 0.62, metalness: 0.02, microKind: 'rubber' });
    const matGripB = makeMat('mat_climb_grip_b', 'secondary_trim', { color: pal.gripB, roughness: 0.62, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.canopy;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.slide;
        ctx.beginPath();
        ctx.arc(62, h * 0.5, 22, 0, Math.PI * 2);
        ctx.arc(w - 62, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B3340';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLAY ZONE', w * 0.5, h * 0.52, w - 165);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.02 });

    const matBoardDecal = makeCanvasDecal('mat_activity_board', (ctx, w, h) => {
        ctx.fillStyle = '#263834';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        for (let i = 1; i <= 2; i++) {
            const x = (w * 0.12) + i * (w * 0.25);
            const y = (h * 0.14) + i * (h * 0.24);
            ctx.beginPath(); ctx.moveTo(x, h * 0.14); ctx.lineTo(x, h * 0.86); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w * 0.12, y); ctx.lineTo(w * 0.88, y); ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(w * 0.245, h * 0.26, 28, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.755, h * 0.74, 28, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#66E0FF';
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.44); ctx.lineTo(w * 0.56, h * 0.56);
        ctx.moveTo(w * 0.56, h * 0.44); ctx.lineTo(w * 0.44, h * 0.56);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_primary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
        if (matByName.mat_frame_wood_dark) matByName.mat_frame_wood_dark.color.set(p.woodDark);
        if (matByName.mat_play_slide) matByName.mat_play_slide.color.set(p.slide);
        if (matByName.mat_play_canopy) matByName.mat_play_canopy.color.set(p.canopy);
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.metal);
        if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
        if (matByName.mat_climb_grip_a) matByName.mat_climb_grip_a.color.set(p.gripA);
        if (matByName.mat_climb_grip_b) matByName.mat_climb_grip_b.color.set(p.gripB);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Primary 4-Post Tower Frame, Ground Shoes & Bolted Hardware ----
    const postHalfX = L.towerW * 0.5 - L.postW * 0.5;
    const postHalfZ = L.towerD * 0.5 - L.postW * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postTopY, L.postW, 0.022 * S, 2, smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.14 * S, L.postW + 0.026 * S, 0.012 * S, 2, 2.5));
    const capGeo = makeLatheProfile([[0, 0], [L.postW * 0.66, 0], [L.postW * 0.64, 0.032 * S], [0.022 * S, 0.068 * S], [0, 0.072 * S]], 8);
    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postHalfX;
            const pz = sz * postHalfZ;
            const post = markNamedPart(makeMesh(`tower_post_${tag}`, postGeo, matWood));
            post.position.set(px, L.postTopY * 0.5, pz);
            const shoe = makeMesh(`tower_shoe_${tag}`, shoeGeo, matMetal);
            shoe.position.set(px, 0.07 * S, pz);
            const bolt = makeMesh(`tower_shoe_bolt_${tag}`, boltGeo, matBrass, false);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(px, 0.07 * S, pz + sz * (L.postW * 0.5 + 0.016 * S));
            animGroup.add(post, shoe, bolt);
            if (!L.hasCanopyRoof) {
                const cap = makeMesh(`tower_post_cap_${tag}`, capGeo, matBrass);
                cap.position.set(px, L.postTopY - 0.008 * S, pz);
                animGroup.add(cap);
            }
        }
    }
    postGeo.dispose(); shoeGeo.dispose(); capGeo.dispose(); boltGeo.dispose();

    // ---- 2. Deck Joists, Slatted Platform Deck & Under-Deck Bench ----
    const joistY = L.deckY - L.joistH * 0.5;
    const joistThick = L.postW - 0.022 * S;
    const spanX = L.towerW - L.postW * 2 + 0.02 * S;
    const spanZ = L.towerD - L.postW * 2 + 0.02 * S;
    const joistFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX, L.joistH, joistThick, 0.012 * S, 2, smooth));
    const joistLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(joistThick, L.joistH, spanZ, 0.012 * S, 2, smooth));
    for (const sz of [-1, 1]) {
        const j = makeMesh(`deck_joist_${sz > 0 ? 'f' : 'b'}`, joistFBGeo, matWoodDark);
        j.position.set(0, joistY, sz * postHalfZ);
        animGroup.add(j);
    }
    for (const sx of [-1, 1]) {
        const j = makeMesh(`deck_joist_${sx > 0 ? 'l' : 'r'}`, joistLRGeo, matWoodDark);
        j.position.set(sx * postHalfX, joistY, 0);
        animGroup.add(j);
    }
    joistFBGeo.dispose(); joistLRGeo.dispose();

    // Slatted timber deck planks (inset cleanly inside posts so zero coplanar overlaps)
    const plankCount = 7;
    const deckInnerW = L.towerW - L.postW * 2 - 0.016 * S;
    const deckInnerD = L.towerD - 0.08 * S;
    const plankD = (deckInnerD / plankCount) - 0.012 * S;
    const plankGeo = makeRoundedBox(deckInnerW, L.deckThick, plankD, 0.008 * S, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const pz = -deckInnerD * 0.5 + (i + 0.5) * (deckInnerD / plankCount);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.deckY + L.deckThick * 0.5 - 0.004 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Under-deck rear play bench at y = 0.44m (ergonomic seat_point)
    const benchW = L.towerW - L.postW * 2 - 0.04 * S;
    const benchD = 0.34 * S;
    const benchZ = -postHalfZ + L.postW * 0.5 + benchD * 0.5 - 0.01 * S;
    const benchSeat = markNamedPart(makeMesh('under_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.046 * S, benchD, 0.012 * S, 2, smooth)), matWood));
    benchSeat.position.set(0, L.benchY - 0.023 * S, benchZ);
    animGroup.add(benchSeat);
    for (const sx of [-1, 1]) {
        const bx = sx * (benchW * 0.5 - 0.06 * S);
        makeStrutBetween(`under_bench_leg_${sx > 0 ? 'l' : 'r'}`, [bx, 0, benchZ], [bx, L.benchY - 0.03 * S, benchZ], 0.024 * S, matMetal, { parent: animGroup, embedA: 0, embedB: 0.018 * S });
        makeStrutBetween(`under_bench_brace_${sx > 0 ? 'l' : 'r'}`, [bx, 0.14 * S, benchZ], [sx * postHalfX, 0.28 * S, -postHalfZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }

    // ---- 3. Upper Safety Guardrails & Front Fascia Signboard ----
    const railThick = 0.056 * S;
    const picketW = 0.032 * S;
    const railSpanX = L.towerW - L.postW * 2 + 0.02 * S;
    const railSpanZ = L.towerD - L.postW * 2 + 0.02 * S;
    const backRailGeo = makeRoundedBox(railSpanX, 0.062 * S, railThick, 0.010 * S, 1, 2.5);
    const sideRailGeo = makeRoundedBox(railThick, 0.062 * S, railSpanZ, 0.010 * S, 1, 2.5);
    const picketH = L.railTopY - L.deckY - 0.02 * S;
    const picketGeo = makeRoundedBox(picketW, picketH, picketW, 0.006 * S, 1, 2.5);

    // Rear (-Z) upper safety railing
    for (const ry of [L.railMidY, L.railTopY]) {
        const rBack = makeMesh(`rail_back_${ry > 1.6 ? 'top' : 'mid'}`, backRailGeo, matWood);
        rBack.position.set(0, ry, -postHalfZ);
        const rRight = makeMesh(`rail_right_${ry > 1.6 ? 'top' : 'mid'}`, sideRailGeo, matWood);
        rRight.position.set(-postHalfX, ry, 0);
        animGroup.add(rBack, rRight);
    }
    const backPickets = 5;
    for (let i = 0; i < backPickets; i++) {
        const px = -railSpanX * 0.40 + (i / (backPickets - 1)) * (railSpanX * 0.80);
        const p = makeMesh(`picket_back_${i}`, picketGeo, i % 2 === 0 ? matWoodDark : matWood);
        p.position.set(px, L.deckY + picketH * 0.5 + 0.01 * S, -postHalfZ);
        animGroup.add(p);
    }
    const sidePickets = 4;
    for (let i = 0; i < sidePickets; i++) {
        const pz = -railSpanZ * 0.36 + (i / (sidePickets - 1)) * (railSpanZ * 0.72);
        const p = makeMesh(`picket_right_${i}`, picketGeo, i % 2 === 0 ? matWoodDark : matWood);
        p.position.set(-postHalfX, L.deckY + picketH * 0.5 + 0.01 * S, pz);
        animGroup.add(p);
    }
    backRailGeo.dispose(); sideRailGeo.dispose();

    // Front (+Z) partial safety rail on +X side (leaving -X opening for the wave slide)
    const slideX = -L.towerW * 0.21;
    const frontRailStart = slideX + L.slideW * 0.5 + 0.05 * S;
    const frontRailEnd = postHalfX - L.postW * 0.5 + 0.01 * S;
    const frontRailLen = Math.max(0.28 * S, frontRailEnd - frontRailStart);
    const frontRailCx = (frontRailStart + frontRailEnd) * 0.5;
    for (const ry of [L.railMidY, L.railTopY]) {
        const rFront = makeMesh(`rail_front_${ry > 1.6 ? 'top' : 'mid'}`, makeRoundedBox(frontRailLen, 0.062 * S, railThick, 0.010 * S, 1, 2.5), matWood);
        rFront.position.set(frontRailCx, ry, postHalfZ);
        animGroup.add(rFront);
    }
    const frontDividerPost = makeMesh('rail_front_divider', makeRoundedBox(0.064 * S, picketH + 0.08 * S, 0.064 * S, 0.010 * S, 1, 2.5), matWoodDark);
    frontDividerPost.position.set(frontRailStart, L.deckY + (picketH + 0.08 * S) * 0.5, postHalfZ);
    animGroup.add(frontDividerPost);
    for (let i = 0; i < 2; i++) {
        const px = frontRailStart + (i + 1) * (frontRailLen / 3);
        const p = makeMesh(`picket_front_${i}`, picketGeo, matWoodDark);
        p.position.set(px, L.deckY + picketH * 0.5 + 0.01 * S, postHalfZ);
        animGroup.add(p);
    }
    picketGeo.dispose();

    // Front upper fascia beam & "PLAY ZONE" signboard (mounted cleanly proud via mountOnBounds + mountSurfaceDecal)
    const fasciaBeam = markNamedPart(makeMesh('tower_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - L.postW * 0.6, 0.14 * S, 0.064 * S, 0.012 * S, 2, smooth)), matWoodDark));
    fasciaBeam.position.set(0, L.postTopY - 0.14 * S, postHalfZ + L.postW * 0.5 + 0.022 * S);
    animGroup.add(fasciaBeam);

    const signPlaque = makeMesh('play_zone_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.18 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matCanopy);
    mountOnBounds(signPlaque, fasciaBeam, '+z', 0.004 * S, [0, 0.01 * S, 0], animGroup);
    mountSurfaceDecal('play_zone_sign_decal', signPlaque, matSignDecal, [0.62 * S, 0.145 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Hanging solar lantern under front fascia (localized night accent <= 10%)
    const lanternX = postHalfX - 0.18 * S;
    const lanternTopY = L.postTopY - 0.21 * S;
    makeStrutBetween('lantern_chain', [lanternX, lanternTopY + 0.02 * S, postHalfZ + 0.07 * S], [lanternX, lanternTopY - 0.12 * S, postHalfZ + 0.07 * S], 0.008 * S, matBrass, { parent: animGroup });
    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0.05 * S], [0.068 * S, 0], [0, 0]], 10), matMetal);
    lanternCap.position.set(lanternX, lanternTopY - 0.15 * S, postHalfZ + 0.07 * S);
    const lanternBulb = makeMesh('lantern_bulb', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    lanternBulb.position.set(lanternX, lanternTopY - 0.18 * S, postHalfZ + 0.07 * S);
    animGroup.add(lanternCap, lanternBulb);

    // ---- 4. Lower Front Hinged Dutch Play Gate (`door_l_pivot`) & Side Activity Board ----
    const gateHingeX = postHalfX - L.postW * 0.5;
    const gateZ = postHalfZ + 0.012 * S;
    const gatePivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [gateHingeX, 0.08 * S, gateZ], {
        role: 'play_gate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'door_l_open_offset', { rot: [0, openAmount * 1.35, 0] });
    const gatePanel = markNamedPart(makeMesh('play_gate_panel', makeRecessedPanel(L.gateW, L.gateH, 0.044 * S, 0.055 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    gatePanel.position.set(-L.gateW * 0.5, L.gateH * 0.5, 0);
    const gateKnob = makeMesh('play_gate_knob', new THREE.SphereGeometry(0.028 * S, 10, 8), matBrass);
    gateKnob.position.set(-L.gateW + 0.06 * S, L.gateH * 0.52, 0.036 * S);
    const gateHingeTop = makeMesh('play_gate_hinge_top', makeRoundedBox(0.065 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal);
    gateHingeTop.position.set(-0.025 * S, L.gateH * 0.80, 0);
    const gateHingeBot = makeMesh('play_gate_hinge_bot', makeRoundedBox(0.065 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal);
    gateHingeBot.position.set(-0.025 * S, L.gateH * 0.20, 0);
    gateOff.add(gatePanel, gateKnob, gateHingeTop, gateHingeBot);

    // Lower -X side recessed chalkboard activity panel
    const boardW = L.towerD - L.postW * 2 - 0.08 * S;
    const boardH = 0.68 * S;
    const actPanel = markNamedPart(makeMesh('side_activity_panel', makeRecessedPanel(0.054 * S, boardH, boardW, 0.055 * S, 0.020 * S, 0.008 * S, { upAxis: '-x' }), matWoodDark));
    actPanel.position.set(-postHalfX, 0.56 * S, 0);
    animGroup.add(actPanel);
    const boardInsert = makeMesh('side_activity_insert', makeRoundedBox(0.016 * S, boardH - 0.13 * S, boardW - 0.13 * S, 0.004 * S, 1, 2.5), matRubber);
    boardInsert.position.set(-postHalfX - 0.014 * S, 0.56 * S, 0);
    animGroup.add(boardInsert);
    mountSurfaceDecal('side_activity_decal', boardInsert, matBoardDecal, [boardW - 0.17 * S, boardH - 0.17 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // ---- 5. Front Molded Wave Slide (+Z, -X half of tower) ----
    const slideStartZ = postHalfZ + 0.02 * S;
    const slideEndZ = slideStartZ + L.slideLen;
    const slidePath = [
        [slideX, L.deckY + 0.02 * S, slideStartZ - 0.06 * S],
        [slideX, L.deckY - 0.08 * S, slideStartZ + L.slideLen * 0.18],
        [slideX, L.deckY * 0.58, slideStartZ + L.slideLen * 0.48],
        [slideX, 0.28 * S, slideStartZ + L.slideLen * 0.78],
        [slideX, 0.14 * S, slideEndZ]
    ];
    const hw = L.slideW * 0.5;
    const slideProfile = [
        [-hw, -0.028 * S],
        [hw, -0.028 * S],
        [hw + 0.032 * S, 0.11 * S],
        [hw - 0.012 * S, 0.12 * S],
        [hw - 0.042 * S, 0.016 * S],
        [-hw + 0.042 * S, 0.016 * S],
        [-hw + 0.012 * S, 0.12 * S],
        [-hw - 0.032 * S, 0.11 * S]
    ];
    const slideStations = slidePath.map((_, idx) => ({ t: idx / (slidePath.length - 1), profile: slideProfile, scaleX: 1, scaleY: 1 }));
    const slideGeo = makeLoftSurface(slidePath, slideStations, { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const slideMesh = markNamedPart(makeMesh('play_wave_slide', slideGeo, matSlide));
    animGroup.add(slideMesh);

    // Slide exit support pedestal grounded cleanly at y = 0
    const slideFoot = makeMesh('slide_exit_support', bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.78, 0.15 * S, 0.18 * S, 0.016 * S, 2, 2.4)), matMetal);
    slideFoot.position.set(slideX, 0.075 * S, slideEndZ - 0.12 * S);
    animGroup.add(slideFoot);
    // Slide entry grab handles
    for (const sx of [-1, 1]) {
        const gx = slideX + sx * (hw + 0.01 * S);
        const grabPts = [
            [gx, L.deckY + 0.04 * S, slideStartZ - 0.02 * S],
            [gx, L.deckY + 0.32 * S, slideStartZ - 0.02 * S],
            [gx, L.deckY + 0.30 * S, slideStartZ + 0.18 * S],
            [gx, L.deckY - 0.02 * S, slideStartZ + 0.22 * S]
        ];
        const grabMesh = makeMesh(`slide_grab_handle_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(grabPts, 0.018 * S, 12, 8), matBrass);
        animGroup.add(grabMesh);
    }

    // ---- 6. Side Climbing Ladder (+X side) ----
    const ladderBotX = postHalfX + L.ladderOutX;
    const ladderTopX = postHalfX + 0.02 * S;
    const ladderHalfZ = 0.26 * S;
    for (const sz of [-1, 1]) {
        const lz = sz * ladderHalfZ;
        makeStrutBetween(`ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladderBotX, 0.02 * S, lz], [ladderTopX, L.deckY + 0.06 * S, lz], 0.032 * S, matWoodDark, { parent: animGroup, embedA: 0.02 * S, embedB: 0.03 * S });
        const lShoe = makeMesh(`ladder_shoe_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.012 * S, 1, 2.5), matMetal);
        lShoe.position.set(ladderBotX, 0.03 * S, lz);
        animGroup.add(lShoe);
    }
    const rungCount = 5;
    for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.7) / (rungCount + 0.4);
        const rx = ladderBotX + (ladderTopX - ladderBotX) * t;
        const ry = 0.02 * S + (L.deckY + 0.04 * S) * t;
        makeStrutBetween(`ladder_rung_${i}`, [rx, ry, -ladderHalfZ], [rx, ry, ladderHalfZ], 0.018 * S, i % 2 === 0 ? matSlide : matBrass, { parent: animGroup, embed: 0.022 * S });
    }
    // Overhead ladder grab-arch
    const archPts = [
        [postHalfX, L.deckY + 0.05 * S, -ladderHalfZ],
        [postHalfX + 0.06 * S, L.railTopY + 0.08 * S, -ladderHalfZ],
        [postHalfX + 0.06 * S, L.railTopY + 0.16 * S, 0],
        [postHalfX + 0.06 * S, L.railTopY + 0.08 * S, ladderHalfZ],
        [postHalfX, L.deckY + 0.05 * S, ladderHalfZ]
    ];
    const ladderArch = markNamedPart(makeMesh('ladder_entry_arch', makeTaperedTube(archPts, 0.020 * S, 16, 8), matMetal));
    animGroup.add(ladderArch);

    // ---- 7. Back-3/4 Detail: Slanted Rock-Climbing Wall & Colorful Grips (-Z face) ----
    const rockW = 0.62 * S;
    const rockH = L.deckY + 0.04 * S;
    const rockBoard = markNamedPart(makeMesh('rear_climbing_wall', bakeConvexEdgeHighlight(makeRoundedBox(rockW, rockH, 0.048 * S, 0.012 * S, 2, smooth)), matWood));
    rockBoard.position.set(0.16 * S, rockH * 0.47, -postHalfZ - 0.19 * S);
    rockBoard.rotation.x = 0.24;
    animGroup.add(rockBoard);
    const gripCoords = [
        [-0.16, 0.24], [0.14, 0.34], [-0.10, 0.52], [0.18, 0.64], [-0.15, 0.80], [0.10, 0.92]
    ];
    for (let i = 0; i < gripCoords.length; i++) {
        const [gx, gy] = gripCoords[i];
        const gripGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.72, seed: 31 + i * 7 });
        const grip = makeMesh(`rear_climb_grip_${i}`, gripGeo, i % 3 === 0 ? matSlide : (i % 3 === 1 ? matGripA : matGripB));
        const zOff = -postHalfZ - 0.33 * S + gy * Math.sin(0.24) + 0.025 * S;
        grip.position.set(0.16 * S + gx * S, gy * S, zOff);
        animGroup.add(grip);
    }

    // ---- 8. Optional Flared Canopy Roof (`hasCanopyRoof`) ----
    if (L.hasCanopyRoof) {
        const roofW = L.towerW + L.roofOverhang * 2;
        const roofD = L.towerD + L.roofOverhang * 2;
        const roofMesh = markNamedPart(makeMesh('canopy_flared_roof', makeFlaredRoof(roofW, L.roofPitchH, roofD, 0.052 * S, 0.10 * S, { ridgeAxis: 'x' }), matCanopy));
        roofMesh.position.set(0, L.postTopY - 0.03 * S, 0);
        animGroup.add(roofMesh);

        // Ridge beam & asymmetric decorative pennant flag finial (macro hero asymmetry)
        const ridgeBeam = makeMesh('canopy_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.04 * S, 0.075 * S, 0.078 * S, 0.016 * S, 2, 2.4)), matWoodDark);
        const ridgeY = L.postTopY - 0.03 * S + evalFlaredRoofY(0, 0, roofW, L.roofPitchH, roofD, 0.10 * S, 'x') + 0.012 * S;
        ridgeBeam.position.set(0, ridgeY, 0);
        animGroup.add(ridgeBeam);

        const poleX = L.towerW * 0.28;
        makeStrutBetween('canopy_flag_pole', [poleX, ridgeY - 0.02 * S, 0], [poleX, ridgeY + 0.42 * S, 0], 0.012 * S, matBrass, { parent: animGroup });
        const flagFinial = makeMesh('canopy_flag_orb', new THREE.SphereGeometry(0.028 * S, 10, 8), matBrass);
        flagFinial.position.set(poleX, ridgeY + 0.43 * S, 0);
        const flagPts = [
            [poleX, ridgeY + 0.36 * S, 0],
            [poleX + 0.14 * S, ridgeY + 0.35 * S, 0.02 * S],
            [poleX + 0.28 * S, ridgeY + 0.31 * S, -0.02 * S]
        ];
        const flagMesh = markNamedPart(makeMesh('canopy_pennant_flag', makeTaperedTube(flagPts, [0.065 * S, 0.042 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.18, normalHint: [0, 0, 1] }), matSlide));
        animGroup.add(flagFinial, flagMesh);
    }

    // ---- 9. Optional A-Frame Swing Bay & Articulated Swing Seat (`hasSwingBay`) ----
    let swingOff = null;
    if (L.hasSwingBay) {
        const beamStartX = -postHalfX + 0.02 * S;
        const beamEndX = -postHalfX - L.swingBayW;
        const beamLen = L.swingBayW + 0.14 * S;
        const beamCx = (beamStartX + beamEndX) * 0.5 - 0.03 * S;

        // Tower-side cross-header between -X posts so swing beam anchors solidly
        const sideHeader = makeMesh('swing_tower_header', bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.016 * S, 0.11 * S, L.towerD - L.postW * 2 + 0.02 * S, 0.012 * S, 2, smooth)), matWoodDark);
        sideHeader.position.set(-postHalfX, L.swingBeamY - 0.10 * S, 0);
        animGroup.add(sideHeader);

        const swingBeam = markNamedPart(makeMesh('swing_overhead_beam', bakeConvexEdgeHighlight(makeRoundedBox(beamLen, 0.11 * S, 0.11 * S, 0.020 * S, 2, smooth)), matWood));
        swingBeam.position.set(beamCx, L.swingBeamY, 0);
        const apexBracket = makeMesh('swing_apex_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.15 * S, 0.014 * S, 2, 2.5)), matMetal);
        apexBracket.position.set(beamEndX, L.swingBeamY - 0.01 * S, 0);
        const towerBracket = makeMesh('swing_tower_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.15 * S, 0.014 * S, 2, 2.5)), matMetal);
        towerBracket.position.set(-postHalfX, L.swingBeamY - 0.01 * S, 0);
        animGroup.add(swingBeam, apexBracket, towerBracket);

        // Splayed A-frame outer legs + horizontal tie bar + ground shoes
        const aFootX = beamEndX - 0.18 * S;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`swing_aframe_leg_${tag}`, [aFootX, 0.03 * S, sz * L.swingHalfSpreadZ], [beamEndX, L.swingBeamY - 0.02 * S, sz * 0.04 * S], 0.048 * S, matWoodDark, { parent: animGroup, embedA: 0.03 * S, embedB: 0.04 * S });
            const aShoe = makeMesh(`swing_aframe_shoe_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.014 * S, 1, 2.5), matMetal);
            aShoe.position.set(aFootX, 0.05 * S, sz * L.swingHalfSpreadZ);
            animGroup.add(aShoe);
        }
        const tieY = 0.88 * S;
        const tieFrac = tieY / L.swingBeamY;
        const tieX = aFootX + (beamEndX - aFootX) * tieFrac;
        const tieHalfZ = L.swingHalfSpreadZ * (1 - tieFrac) + 0.04 * S * tieFrac;
        makeStrutBetween('swing_aframe_tie', [tieX, tieY, -tieHalfZ], [tieX, tieY, tieHalfZ], 0.028 * S, matMetal, { parent: animGroup, embed: 0.025 * S });

        // Articulated Swing Pivot & Hanging Seat (y = 0.46m rest height)
        const swingCenterX = -postHalfX - L.swingBayW * 0.52;
        const swingPivot = markNamedPart(mountPivotAtLocal('swing_pivot', animGroup, [swingCenterX, L.swingPivotY, 0], {
            role: 'swing_pendulum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-42, 42] }, defaultOpenRatio: openAmount
        }));
        swingOff = makeOffsetGroup(swingPivot, 'swing_offset', { rot: [-openAmount * 0.44, 0, 0] });

        const seatHalfW = 0.24 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const hanger = makeMesh(`swing_hanger_${tag}`, makeRoundedBox(0.055 * S, 0.065 * S, 0.065 * S, 0.010 * S, 1, 2.5), matBrass);
            hanger.position.set(sx * seatHalfW, 0.01 * S, 0);
            swingOff.add(hanger);
            makeStrutBetween(`swing_rod_${tag}`, [sx * seatHalfW, -0.01 * S, 0], [sx * seatHalfW, -L.swingDrop + 0.02 * S, 0], 0.011 * S, matMetal, { parent: swingOff, embed: 0.018 * S });
        }
        const seatMesh = markNamedPart(makeMesh('swing_rubber_seat', bakeConvexEdgeHighlight(makeRoundedBox(seatHalfW * 2 + 0.08 * S, 0.048 * S, 0.22 * S, 0.018 * S, 2, 2.2)), matRubber));
        seatMesh.position.set(0, -L.swingDrop, 0);
        swingOff.add(seatMesh);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.benchY, benchZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.deckY + L.deckThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.hasCanopyRoof ? L.roofPeakY : L.postTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (swingOff) {
        addSocket('seat_point_2', swingOff, [0, -L.swingDrop + 0.026 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    }

    addCollider({
        name: 'col_tower_main', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.postTopY * 0.5, 0],
        halfExtents: [L.towerW * 0.52, L.postTopY * 0.5, L.towerD * 0.52]
    });
    addCollider({
        name: 'col_slide_chute', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [slideX, L.deckY * 0.52, slideStartZ + L.slideLen * 0.5],
        rot: [0.62, 0, 0],
        halfExtents: [L.slideW * 0.55, 0.14 * S, L.slideLen * 0.55]
    });
    addCollider({
        name: 'col_ladder_side', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [postHalfX + L.ladderOutX * 0.5, L.deckY * 0.5, 0],
        halfExtents: [L.ladderOutX * 0.52, L.deckY * 0.52, 0.30 * S]
    });
    if (L.hasSwingBay) {
        addCollider({
            name: 'col_swing_bay', type: 'box', parentNode: animGroup, layer: 'prop',
            center: [-postHalfX - L.swingBayW * 0.56, L.swingBeamY * 0.5, 0],
            halfExtents: [L.swingBayW * 0.58, L.swingBeamY * 0.5, L.swingHalfSpreadZ * 0.95]
        });
    } else {
        addAutoCollider(rockBoard, { name: 'col_rear_climb', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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
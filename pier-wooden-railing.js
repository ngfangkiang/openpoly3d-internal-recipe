// Asset: pier_wooden_railing | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m dockside wooden railing with mooring bollards, harbor lantern, rope drape & lifebuoy.
export const meta = {
    id: 'pier_wooden_railing',
    name: 'Pier Wooden Railing',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'waterfront_barrier', 'tiling_fence'],
    sceneTags: ['pier', 'dock', 'harbor', 'wooden', 'railing', 'fence', 'maritime', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_cedar', options: ['sunlit_cedar', 'weathered_driftwood', 'harbor_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.30, step: 0.10 },
        picketCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_post', options: ['chamfer_cap', 'rope_bollard', 'lantern_post'] },
        hasMarineGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Lantern Pier',
            values: { colorway: 'sunlit_cedar', accentColor: '', railHeight: 1.10, picketCount: 5, topTrimStyle: 'lantern_post', hasMarineGear: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Dock Rail',
            values: { colorway: 'weathered_driftwood', accentColor: '', railHeight: 0.90, picketCount: 3, topTrimStyle: 'chamfer_cap', hasMarineGear: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Boardwalk Rail',
            values: { colorway: 'harbor_pine', accentColor: '', railHeight: 1.30, picketCount: 7, topTrimStyle: 'lantern_post', hasMarineGear: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Harbor Glow',
            values: { colorway: 'harbor_pine', accentColor: '#FF9E2C', railHeight: 1.20, picketCount: 4, topTrimStyle: 'lantern_post', hasMarineGear: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mooring Bollard Rail',
            values: { colorway: 'weathered_driftwood', accentColor: '#2F6FD6', railHeight: 1.00, picketCount: 6, topTrimStyle: 'rope_bollard', hasMarineGear: true, nightMode: false }
        }
    },
    relatedAssets: ['wooden_pier_deck_2m', 'harbor_mooring_bollard', 'dockside_cargo_crate', 'wooden_pier_gate_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_cedar', 'weathered_driftwood', 'harbor_pine'], 'sunlit_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.30, 1.10);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['chamfer_cap', 'rope_bollard', 'lantern_post'], 'lantern_post');
    const hasMarineGear = options.hasMarineGear !== undefined ? Boolean(options.hasMarineGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, picketCount, topTrimStyle, hasMarineGear, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunlit_cedar: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            iron: '#3A414A',
            brass: '#D4A24C',
            rope: '#C9B28A',
            buoyAccent: '#C93B4B',
            cream: '#FFF6E5',
            glass: '#8FD3F4',
            flame: '#FF9E2C'
        },
        weathered_driftwood: {
            woodMain: '#8C847A',
            woodDark: '#5C564E',
            iron: '#343B44',
            brass: '#C29A52',
            rope: '#B8A88A',
            buoyAccent: '#2F6FD6',
            cream: '#F2ECE1',
            glass: '#8FD3F4',
            flame: '#FF9E2C'
        },
        harbor_pine: {
            woodMain: '#7D5C3E',
            woodDark: '#4D3826',
            iron: '#2E343D',
            brass: '#D9AA52',
            rope: '#D1BC94',
            buoyAccent: '#D9533B',
            cream: '#FFF6E5',
            glass: '#9ADAF7',
            flame: '#FFAE3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_cedar;
    const accentHex = resolveHex(accentColor, pal.buoyAccent);
    const flameHex = resolveHex(accentColor, pal.flame);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const postTopY = railHeight + 0.085;
    const L = strictLayout({
        tileW: 2.0,
        railHeight,
        postTopY,
        curbH: 0.12,
        curbD: 0.22,
        scupperH: 0.045,
        curbBotY: 0.040,
        postX: 0.85,
        postW: 0.15,
        postD: 0.15,
        handrailH: 0.072,
        handrailD: 0.132,
        handrailY: railHeight - 0.036,
        midRailH: 0.056,
        midRailD: 0.074,
        midRailY: 0.16 + (railHeight - 0.26) * 0.52,
        botRailH: 0.064,
        botRailD: 0.086,
        botRailY: 0.24,
        picketW: 0.068,
        picketD: 0.042,
        rRope: 0.020,
        rBuoy: 0.21,
        rBuoyTube: 0.056,
        rLantern: 0.082,
        rBolt: 0.014,
        picketCount,
        hasMarineGear
    });

    const aoRange = [0, L.postTopY + 0.34];
    const matWoodMain = makeMat('mat_pier_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02, aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', microTexture: true
    });
    const matBuoyAccent = makeMat('mat_pier_buoy_accent', 'primary_surface', {
        color: accentHex, roughness: 0.46, metalness: 0.04
    });
    const matBuoyCream = makeMat('mat_pier_buoy_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.48, metalness: 0.02
    });
    const matGlass = makeMat('mat_pier_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matFlame = makeMat('mat_pier_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_pier_berth', (ctx, w, h) => {
        ctx.fillStyle = '#2B3642';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        drawCivilizationMotif(ctx, Math.floor(w * 0.34), h, 'maritime_anchor', {
            bgColor: '#2B3642', primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', Math.floor(w * 0.34), Math.floor(h * 0.42), Math.floor(w * 0.58));
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HARBOR NORTH', Math.floor(w * 0.34), Math.floor(h * 0.72), Math.floor(w * 0.58));
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_cedar;
        const acc = rHex(applied.accentColor, p.buoyAccent);
        const flm = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pier_wood_main) matByName.mat_pier_wood_main.color.set(p.woodMain);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_buoy_accent) matByName.mat_pier_buoy_accent.color.set(acc);
        if (matByName.mat_pier_buoy_cream) matByName.mat_pier_buoy_cream.color.set(p.cream);
        if (matByName.mat_pier_lantern_flame) {
            matByName.mat_pier_lantern_flame.color.set(flm);
            setDayEmissive(matByName.mat_pier_lantern_flame, flm, 0.28);
            setNightEmissive(matByName.mat_pier_lantern_flame, flm, 1.65);
        }
    });

    // 1. Base Pier Curb Beam & Drainage Scupper Chocks (Exact 2.000m flush mating on X)
    const scupperGeo = makeRoundedBox(0.18, L.scupperH, L.curbD - 0.02, 0.008, 1, smooth);
    for (const [si, sx] of [-0.62, 0.0, 0.62].entries()) {
        const scupper = makeMesh(`curb_scupper_${si + 1}`, scupperGeo, matWoodDark);
        scupper.position.set(sx, L.scupperH * 0.5, 0);
        animGroup.add(scupper);
    }
    scupperGeo.dispose();

    const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const curbBeam = markNamedPart(makeMesh('pier_curb_beam', curbGeo, matWoodDark));
    curbBeam.position.set(0, L.curbBotY + L.curbH * 0.5, 0);
    animGroup.add(curbBeam);
    curbGeo.dispose();

    // 2. Continuous Horizontal Rails (Exact 2.000m flush mating on X)
    const handrailGeo = makeRoundedBox(L.tileW, L.handrailH, L.handrailD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const handrail = markNamedPart(makeMesh('handrail_top', handrailGeo, matWoodMain));
    handrail.position.set(0, L.handrailY, 0);
    animGroup.add(handrail);
    handrailGeo.dispose();

    const midRailGeo = makeRoundedBox(L.tileW, L.midRailH, L.midRailD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const midRail = markNamedPart(makeMesh('rail_mid', midRailGeo, matWoodMain));
    midRail.position.set(0, L.midRailY, 0);
    animGroup.add(midRail);
    midRailGeo.dispose();

    const botRailGeo = makeRoundedBox(L.tileW, L.botRailH, L.botRailD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const botRail = markNamedPart(makeMesh('rail_bottom', botRailGeo, matWoodMain));
    botRail.position.set(0, L.botRailY, 0);
    animGroup.add(botRail);
    botRailGeo.dispose();

    // 3. Left & Right Pier Newel Posts, Base Plinths, Iron Shoes & Caps (strictly |x| <= 0.96m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postTopY, L.postD, 0.018, 2, smooth));
    const plinthGeo = makeRoundedBox(L.postW + 0.042, 0.088, L.postD + 0.042, 0.012, 1, smooth);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.068, L.postD + 0.024, 0.008, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.046, L.midRailD + 0.024, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`post_${tag}`, postGeo, matWoodMain));
        post.position.set(px, L.postTopY * 0.5, 0);
        animGroup.add(post);

        const plinth = makeMesh(`post_plinth_${tag}`, plinthGeo, matWoodDark);
        plinth.position.set(px, L.curbBotY + L.curbH + 0.036, 0);
        animGroup.add(plinth);

        const shoe = makeMesh(`post_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.curbBotY + L.curbH + 0.106, 0);
        animGroup.add(shoe);

        // Rail-to-post forged iron brackets
        for (const [bi, by] of [[1, L.midRailY], [2, L.handrailY - 0.046]]) {
            const brk = makeMesh(`rail_bracket_${tag}_${bi}`, bracketGeo, matIron);
            brk.position.set(px - sgn * (L.postW * 0.5 + 0.036), by, 0);
            animGroup.add(brk);
        }

        // Front & back hex carriage bolts on post shoes
        for (const zSgn of [-1, 1]) {
            const bolt = makeMesh(`post_bolt_${tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(px, L.curbBotY + L.curbH + 0.106, zSgn * (L.postD * 0.5 + 0.015));
            animGroup.add(bolt);
        }

        // Post top cap styling
        if (topTrimStyle === 'rope_bollard') {
            const bollardGeo = makeLatheProfile([
                [0, 0],
                [0.072, 0],
                [0.068, 0.03],
                [0.056, 0.09],
                [0.076, 0.14],
                [0.078, 0.17],
                [0.054, 0.195],
                [0, 0.20]
            ], 14);
            const bollard = markNamedPart(makeMesh(`post_bollard_${tag}`, bollardGeo, matIron));
            bollard.position.set(px, L.postTopY - 0.010, 0);
            animGroup.add(bollard);
            bollardGeo.dispose();

            const collarGeo = new THREE.TorusGeometry(0.064, 0.016, 8, 16);
            const collar = makeMesh(`bollard_rope_turn_${tag}`, collarGeo, matRope);
            collar.rotation.x = Math.PI * 0.5;
            collar.position.set(px, L.postTopY + 0.072, 0);
            animGroup.add(collar);
            collarGeo.dispose();
        } else {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.046, 0.052, L.postD + 0.046, 0.012, 2, smooth, 0.78));
            const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodDark));
            cap.position.set(px, L.postTopY + 0.018, 0);
            animGroup.add(cap);
            capGeo.dispose();
        }
    }
    postGeo.dispose();
    plinthGeo.dispose();
    shoeGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();

    // 4. Vertical Pickets with subtle organic micro-variation
    const innerSpan = (L.postX - L.postW * 0.5) * 2.0;
    const picketSpanH = (L.handrailY - L.botRailY) + 0.020;
    const picketCenterY = (L.handrailY + L.botRailY) * 0.5;
    const picketGeo = makeRoundedBox(L.picketW, picketSpanH, L.picketD, 0.008, 1, smooth);
    for (let i = 0; i < L.picketCount; i++) {
        const u = (i + 1) / (L.picketCount + 1);
        const px = -innerSpan * 0.5 + u * innerSpan;
        const picket = makeMesh(`picket_${i + 1}`, picketGeo, matWoodMain);
        picket.position.set(px, picketCenterY, 0);
        picket.rotation.z = (rand() - 0.5) * 0.032;
        picket.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(picket);
    }
    picketGeo.dispose();

    // 5. Harbor Berth Plaque & Canvas Decal (Front +Z mid-rail)
    const plaqueW = 0.34;
    const plaqueH = 0.145;
    const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.024, 0.006, 1, 2.6);
    const plaque = markNamedPart(makeMesh('berth_plaque_board', plaqueGeo, matWoodDark));
    plaque.position.set(-0.34, L.midRailY, L.midRailD * 0.5 + 0.010);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('berth_plaque_decal', plaque, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Asymmetric Harbor Brass Lantern on Left Post (topTrimStyle === 'lantern_post')
    if (topTrimStyle === 'lantern_post') {
        const lx = -L.postX;
        const lyBase = L.postTopY + 0.040;
        const baseGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.064, 0.022], [0.048, 0.044], [0, 0.046]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('harbor_lantern_base', baseGeo, matBrass));
        lanternBase.position.set(lx, lyBase, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [0.048, 0], [0.060, 0.075], [0.054, 0.15], [0, 0.155]
        ], 12);
        const lanternGlass = makeMesh('harbor_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, lyBase + 0.042, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const lanternFlame = markNamedPart(makeMesh('harbor_lantern_flame', flameGeo, matFlame, false));
        lanternFlame.position.set(lx, lyBase + 0.115, 0);
        animGroup.add(lanternFlame);
        flameGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0], [L.rLantern, 0], [0.074, 0.026], [0.036, 0.068], [0.018, 0.095], [0, 0.105]
        ], 12);
        const lanternRoof = markNamedPart(makeMesh('harbor_lantern_roof', roofGeo, matBrass));
        lanternRoof.position.set(lx, lyBase + 0.190, 0);
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const barGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.165, 6);
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const bar = makeMesh(`lantern_cage_bar_${ci + 1}`, barGeo, matIron);
            bar.position.set(lx + Math.cos(ang) * 0.058, lyBase + 0.118, Math.sin(ang) * 0.058);
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    // 7. Marine Gear Pack: Catenary Mooring Rope, Horned Cleat & Hung Lifebuoy (hasMarineGear)
    if (L.hasMarineGear) {
        const ropeY = L.handrailY - 0.14;
        const ropeZ = L.postD * 0.5 + 0.014;
        const sagY = ropeY - 0.22;
        const ropePts = [
            [-L.postX + 0.04, ropeY, ropeZ],
            [-0.42, sagY + 0.05, ropeZ + 0.025],
            [0.0, sagY, ropeZ + 0.032],
            [0.42, sagY + 0.05, ropeZ + 0.025],
            [L.postX - 0.04, ropeY, ropeZ]
        ];
        const ropeGeo = makeTaperedTube(ropePts, L.rRope, 18, 8);
        const ropeSwag = markNamedPart(makeMesh('mooring_rope_swag', ropeGeo, matRope));
        animGroup.add(ropeSwag);
        ropeGeo.dispose();

        // Rope lashing loops around both posts
        const lashGeo = new THREE.TorusGeometry(L.postW * 0.54, L.rRope * 0.85, 7, 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const lash = makeMesh(`rope_lashing_${tag}`, lashGeo, matRope);
            lash.rotation.x = Math.PI * 0.5;
            lash.position.set(sgn * L.postX, ropeY, 0);
            animGroup.add(lash);
        }
        lashGeo.dispose();

        // Horned mooring cleat bolted to right side of pier curb (+Z face)
        const cleatBase = markNamedPart(makeMesh('mooring_cleat_base', makeRoundedBox(0.14, 0.036, 0.056, 0.008, 1, 2.6), matIron));
        cleatBase.position.set(0.46, L.curbBotY + L.curbH + 0.012, 0.02);
        animGroup.add(cleatBase);

        const cleatHorn = makeMesh('mooring_cleat_horn', makeRoundedBox(0.24, 0.030, 0.038, 0.010, 1, 2.6), matIron);
        cleatHorn.position.set(0.46, L.curbBotY + L.curbH + 0.042, 0.02);
        animGroup.add(cleatHorn);

        // Lifebuoy hung on brass hook on right-center front rail (+Z)
        const buoyX = 0.34;
        const buoyY = L.midRailY + 0.04;
        const buoyZ = L.midRailD * 0.5 + L.rBuoyTube + 0.016;

        const hook = makeMesh('lifebuoy_brass_hook', makeRoundedBox(0.034, 0.078, 0.072, 0.008, 1, 2.6), matBrass);
        hook.position.set(buoyX, buoyY + L.rBuoy - 0.02, L.midRailD * 0.5 + 0.026);
        animGroup.add(hook);

        const buoyGeo = new THREE.TorusGeometry(L.rBuoy, L.rBuoyTube, 10, 20);
        const lifebuoy = markNamedPart(makeMesh('lifebuoy_ring', buoyGeo, matBuoyAccent));
        lifebuoy.position.set(buoyX, buoyY, buoyZ);
        lifebuoy.rotation.x = -0.06;
        animGroup.add(lifebuoy);
        buoyGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rBuoyTube + 0.004, 0.014, 6, 12);
        for (let bi = 0; bi < 4; bi++) {
            const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
            const band = makeMesh(`lifebuoy_strap_${bi + 1}`, bandGeo, matBuoyCream);
            band.position.set(buoyX + Math.cos(ang) * L.rBuoy, buoyY + Math.sin(ang) * L.rBuoy, buoyZ);
            band.rotation.z = ang;
            band.rotation.x = Math.PI * 0.5;
            animGroup.add(band);
        }
        bandGeo.dispose();
    }

    // 8. Standard Modular 2m Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_post_r', animGroup, [L.postX, L.postTopY + 0.044, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pier_railing_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
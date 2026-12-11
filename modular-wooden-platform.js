// Asset: modular_wooden_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular timber platform (y=0 top walking deck, flat +/-1.0m mating girders, optional truss & lantern guardrail).

export const meta = {
    id: 'modular_wooden_platform',
    name: 'Modular Wooden Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_platform'],
    sceneTags: ['platform', 'wooden', 'modular', 'platformer', 'bridge', 'scaffolding', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'mine_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        deckThickness: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.52, step: 0.06 },
        railStyle: { type: 'select', group: 'structure', default: 'rear_guardrail', options: ['rear_guardrail', 'none', 'lantern_posts'] },
        hasUnderTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Guardrail Deck', values: { colorway: 'warm_oak', accentColor: '', deckDepth: 1.6, deckThickness: 0.38, railStyle: 'rear_guardrail', hasUnderTruss: true, nightMode: false } },
        compact_min: { label: 'Slim Catwalk Plank', values: { colorway: 'weathered_pine', accentColor: '', deckDepth: 1.2, deckThickness: 0.28, railStyle: 'none', hasUnderTruss: false, nightMode: false } },
        grand_max: { label: 'Wide Lantern Pier', values: { colorway: 'warm_oak', accentColor: '', deckDepth: 2.0, deckThickness: 0.52, railStyle: 'lantern_posts', hasUnderTruss: true, nightMode: false } },
        night_or_state: { label: 'Lit Mine Platform', values: { colorway: 'mine_timber', accentColor: '#FF9E2C', deckDepth: 1.6, deckThickness: 0.44, railStyle: 'lantern_posts', hasUnderTruss: true, nightMode: true } },
        alt_silhouette: { label: 'Pine Balcony Ledge', values: { colorway: 'weathered_pine', accentColor: '#00E5FF', deckDepth: 1.4, deckThickness: 0.34, railStyle: 'rear_guardrail', hasUnderTruss: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_bridge', 'modular_mine_cart_track', 'platformer_spring_pad', 'hanging_rope_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'mine_timber'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 1.2, 2.0, 1.6);
    const deckThickness = clamp(options.deckThickness, 0.28, 0.52, 0.38);
    const railStyle = pick(options.railStyle, ['rear_guardrail', 'none', 'lantern_posts'], 'rear_guardrail');
    const hasUnderTruss = options.hasUnderTruss !== undefined ? Boolean(options.hasUnderTruss) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, deckThickness, railStyle, hasUnderTruss, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { plank: '#9C6B3F', darkWood: '#6E4726', trimWood: '#B58352', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A97E', glow: '#FF9E2C' },
        weathered_pine: { plank: '#8F7B64', darkWood: '#5D4F40', trimWood: '#A8947C', iron: '#363E47', brass: '#C49A52', rope: '#BFB198', glow: '#00E5FF' },
        mine_timber: { plank: '#754C2E', darkWood: '#4A2F1C', trimWood: '#8D5E3B', iron: '#2F353D', brass: '#D9A441', rope: '#B89B72', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        deckDepth,
        deckThickness,
        plankH: 0.068,
        plankCount: 7,
        girderH: Math.max(0.14, deckThickness * 0.46),
        girderD: 0.16,
        joistH: Math.max(0.11, deckThickness * 0.36),
        joistW: 0.13,
        trussDrop: hasUnderTruss ? deckThickness + 0.18 : deckThickness,
        railH: railStyle === 'lantern_posts' ? 1.18 : (railStyle === 'rear_guardrail' ? 0.88 : 0.0),
        postW: 0.11,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.trussDrop, Math.max(0.15, L.railH)];
    const matWoodPlank = makeMat('mat_plat_wood_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_plat_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', aoYRange: aoRange
    });
    const matWoodTrim = makeMat('mat_plat_wood_trim', 'secondary_trim', {
        color: pal.trimWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoYRange: aoRange
    });
    const matIron = makeMat('mat_plat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_plat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_plat_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_plat_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_plat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_plat_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2DFC0';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK 02', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(40, h * 0.68, w - 80, 10);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_wood_plank) matByName.mat_plat_wood_plank.color.set(p.plank);
        if (matByName.mat_plat_wood_dark) matByName.mat_plat_wood_dark.color.set(p.darkWood);
        if (matByName.mat_plat_wood_trim) matByName.mat_plat_wood_trim.color.set(p.trimWood);
        if (matByName.mat_plat_iron) matByName.mat_plat_iron.color.set(p.iron);
        if (matByName.mat_plat_brass) matByName.mat_plat_brass.color.set(p.brass);
        if (matByName.mat_plat_rope) matByName.mat_plat_rope.color.set(p.rope);
        if (matByName.mat_plat_glow) {
            matByName.mat_plat_glow.color.set(g);
            setDayEmissive(matByName.mat_plat_glow, g, 0.28);
            setNightEmissive(matByName.mat_plat_glow, g, 1.65);
        }
    });

    const deckColliderNodes = [];
    const railColliderNodes = [];

    // 1. Primary: Flat-ended 2.000m front & rear mating girders + continuous sub-deck runner
    const girderY = -L.plankH - L.girderH * 0.5 + 0.012;
    const girderZ = L.deckDepth * 0.5 - L.girderD * 0.5 - 0.04;
    const girderGeo = makeRoundedBox(L.tileW, L.girderH, L.girderD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const frontGirder = markNamedPart(makeMesh('platform_girder_front', girderGeo, matWoodDark));
    frontGirder.position.set(0, girderY, girderZ);
    const rearGirder = markNamedPart(makeMesh('platform_girder_rear', girderGeo, matWoodDark));
    rearGirder.position.set(0, girderY, -girderZ);
    animGroup.add(frontGirder, rearGirder);
    deckColliderNodes.push(frontGirder, rearGirder);
    girderGeo.dispose();

    const subDeckH = 0.036;
    const subDeck = markNamedPart(makeMesh(
        'platform_sub_deck',
        makeRoundedBox(L.tileW, subDeckH, L.deckDepth - 0.14, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWoodDark
    ));
    subDeck.position.set(0, -L.plankH - subDeckH * 0.5 + 0.014, 0);
    animGroup.add(subDeck);
    deckColliderNodes.push(subDeck);

    // 2. Primary: 7 individually beveled wooden deck planks (top surface at y = 0, inset to |x| <= 0.996m)
    const plankSpanW = 1.992;
    const plankStep = plankSpanW / L.plankCount;
    const plankW = plankStep - 0.014;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankH, L.deckDepth, 0.012, { segments: 2, smoothness: L.smoothness }));
    for (let i = 0; i < L.plankCount; i++) {
        const px = -plankSpanW * 0.5 + plankStep * (i + 0.5);
        const tiltZ = (rand() - 0.5) * 0.022;
        const microY = (rand() - 0.5) * 0.004;
        const plankMat = i % 3 === 1 ? matWoodTrim : matWoodPlank;
        const plank = markNamedPart(makeMesh(`deck_plank_${i + 1}`, plankGeo, plankMat));
        plank.position.set(px, -L.plankH * 0.5 + microY, 0);
        plank.rotation.z = tiltZ;
        animGroup.add(plank);
        deckColliderNodes.push(plank);
    }
    plankGeo.dispose();

    // 3. Secondary: 3 transverse cross-joists with beveled protruding ends (+Z / -Z)
    const joistXs = [-0.82, 0.0, 0.82];
    const joistY = -L.plankH - L.girderH * 0.55 - 0.01;
    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.joistW, L.joistH, L.deckDepth + 0.08, 0.014, { segments: 1, smoothness: L.smoothness }));
    for (let i = 0; i < joistXs.length; i++) {
        const joist = markNamedPart(makeMesh(`cross_joist_${i + 1}`, joistGeo, matWoodDark));
        joist.position.set(joistXs[i], joistY, 0);
        animGroup.add(joist);
        deckColliderNodes.push(joist);
    }
    joistGeo.dispose();

    // 4. Secondary: Forged iron U-brackets & chunky hex bolts on front & rear girders
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.girderH + 0.022, L.girderD + 0.028, 0.008, { segments: 1, smoothness: 2.6 }));
    const rBolt = 0.018;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < joistXs.length; i++) {
        const bx = joistXs[i];
        const bFront = makeMesh(`iron_bracket_f_${i + 1}`, bracketGeo, matIron);
        bFront.position.set(bx, girderY, girderZ);
        const bRear = makeMesh(`iron_bracket_b_${i + 1}`, bracketGeo, matIron);
        bRear.position.set(bx, girderY, -girderZ);
        animGroup.add(bFront, bRear);

        for (const dy of [-L.girderH * 0.24, L.girderH * 0.24]) {
            const boltF = makeMesh(`girder_bolt_f_${i + 1}_${dy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
            boltF.position.set(bx, girderY + dy, girderZ + L.girderD * 0.5 + 0.016);
            animGroup.add(boltF);
        }
    }
    bracketGeo.dispose();
    boltGeo.dispose();

    // 5. Optional Under-Deck Truss (keel beam, 4 diagonal knee-braces, 2 iron gusset plates)
    if (hasUnderTruss) {
        const keelY = -L.trussDrop + 0.055;
        const keelBeam = markNamedPart(makeMesh(
            'truss_keel_beam',
            makeRoundedBox(1.992, 0.11, 0.14, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matWoodDark
        ));
        keelBeam.position.set(0, keelY, 0);
        animGroup.add(keelBeam);
        deckColliderNodes.push(keelBeam);

        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.13, 0.16, 0.008, { segments: 1, smoothness: 2.6 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`truss_gusset_${tag}`, gussetGeo, matIron);
            gusset.position.set(sgn * 0.56, keelY, 0);
            animGroup.add(gusset);

            makeStrutBetween(
                `truss_brace_f_${tag}`,
                [sgn * 0.56, keelY + 0.02, 0.0],
                [sgn * 0.82, girderY - 0.02, girderZ - 0.02],
                [0.042, 0.042],
                matWoodTrim,
                { embed: 0.024, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `truss_brace_b_${tag}`,
                [sgn * 0.56, keelY + 0.02, 0.0],
                [sgn * 0.82, girderY - 0.02, -girderZ + 0.02],
                [0.042, 0.042],
                matWoodTrim,
                { embed: 0.024, radialSeg: 6, parent: animGroup }
            );
        }
        gussetGeo.dispose();
    }

    // 6. Optional Rear Guardrail or Lantern Posts (strictly inset |x| <= 0.996m, rear -Z edge)
    const railZ = -L.deckDepth * 0.5 + 0.095;
    if (railStyle === 'rear_guardrail') {
        const postXs = [-0.82, 0.0, 0.82];
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.04, L.postW, 0.012, { segments: 1, smoothness: L.smoothness }));
        const shoeGeo = makeRoundedBox(L.postW + 0.032, 0.08, L.postW + 0.032, 0.008, { segments: 1, smoothness: 2.5 });
        const capGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.068, 0.024], [0.032, 0.058], [0, 0.066]], 4);
        capGeo.rotateY(Math.PI * 0.25);

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const post = markNamedPart(makeMesh(`guardrail_post_${i + 1}`, postGeo, matWoodDark));
            post.position.set(px, L.railH * 0.5 - 0.02, railZ);
            const shoe = makeMesh(`guardrail_shoe_${i + 1}`, shoeGeo, matIron);
            shoe.position.set(px, 0.026, railZ);
            const cap = makeMesh(`guardrail_cap_${i + 1}`, capGeo, matWoodTrim);
            cap.position.set(px, L.railH - 0.005, railZ);
            animGroup.add(post, shoe, cap);
            railColliderNodes.push(post);
        }
        postGeo.dispose();
        shoeGeo.dispose();
        capGeo.dispose();

        const topRail = markNamedPart(makeMesh(
            'guardrail_top_bar',
            makeRoundedBox(1.992, 0.074, 0.068, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matWoodPlank
        ));
        topRail.position.set(0, L.railH - 0.10, railZ + 0.038);
        const midRail = markNamedPart(makeMesh(
            'guardrail_mid_bar',
            makeRoundedBox(1.992, 0.062, 0.056, 0.009, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matWoodTrim
        ));
        midRail.position.set(0, L.railH * 0.48, railZ + 0.034);
        animGroup.add(topRail, midRail);
        railColliderNodes.push(topRail);
    } else if (railStyle === 'lantern_posts') {
        const postXs = [-0.82, 0.82];
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.04, L.postW, 0.012, { segments: 1, smoothness: L.smoothness }));
        const shoeGeo = makeRoundedBox(L.postW + 0.036, 0.09, L.postW + 0.036, 0.008, { segments: 1, smoothness: 2.5 });
        const capGeo = makeLatheProfile([[0, 0], [0.076, 0], [0.072, 0.026], [0.028, 0.072], [0, 0.08]], 4);
        capGeo.rotateY(Math.PI * 0.25);

        const rLantern = 0.068;
        const lanternTopGeo = makeLatheProfile([[0, 0], [rLantern + 0.018, 0], [rLantern * 0.85, 0.032], [0.022, 0.062], [0, 0.072]], 6);
        const lanternBotGeo = makeLatheProfile([[0, 0], [0.034, 0.012], [rLantern + 0.008, 0.034], [0, 0.038]], 6);
        const lanternGlassGeo = new THREE.CylinderGeometry(rLantern * 0.92, rLantern * 0.78, 0.13, 6);
        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const tag = px > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`lantern_post_${tag}`, postGeo, matWoodDark));
            post.position.set(px, L.railH * 0.5 - 0.02, railZ);
            const shoe = makeMesh(`lantern_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(px, 0.03, railZ);
            const cap = makeMesh(`lantern_post_cap_${tag}`, capGeo, matBrass);
            cap.position.set(px, L.railH - 0.004, railZ);
            animGroup.add(post, shoe, cap);
            railColliderNodes.push(post);

            const armPts = [
                [px, L.railH - 0.12, railZ + 0.02],
                [px, L.railH - 0.06, railZ + 0.14],
                [px, L.railH - 0.11, railZ + 0.24]
            ];
            const armGeo = makeTaperedTube(armPts, [0.018, 0.015, 0.012], 8, 6);
            const armMesh = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            animGroup.add(armMesh);
            armGeo.dispose();

            const lx = px;
            const ly = L.railH - 0.24;
            const lz = railZ + 0.24;
            const lTop = makeMesh(`lantern_hood_${tag}`, lanternTopGeo, matIron);
            lTop.position.set(lx, ly + 0.062, lz);
            const lBot = makeMesh(`lantern_base_${tag}`, lanternBotGeo, matBrass);
            lBot.position.set(lx, ly - 0.098, lz);
            const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, ly, lz);
            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(lx, ly, lz);
            animGroup.add(lTop, lBot, lGlass, lCore);
        }
        postGeo.dispose();
        shoeGeo.dispose();
        capGeo.dispose();
        lanternTopGeo.dispose();
        lanternBotGeo.dispose();
        lanternGlassGeo.dispose();
        lanternCoreGeo.dispose();

        const lowRail = markNamedPart(makeMesh(
            'lantern_rear_rail',
            makeRoundedBox(1.992, 0.068, 0.058, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matWoodPlank
        ));
        lowRail.position.set(0, 0.56, railZ + 0.036);
        const curbBeam = makeMesh(
            'lantern_rear_curb',
            makeRoundedBox(1.992, 0.075, 0.072, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matWoodTrim
        );
        curbBeam.position.set(0, 0.032, railZ + 0.02);
        animGroup.add(lowRail, curbBeam);
        railColliderNodes.push(lowRail);
    }

    // 7. Tertiary & Hero Asymmetry: Front ledge brass/glow studs, moored rope coil on left, stencil decal on front-right girder
    const rStud = 0.020;
    const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.014, 8);
    for (let i = 0; i < 4; i++) {
        const sx = -0.66 + i * 0.44;
        const stud = makeMesh(`ledge_marker_${i + 1}`, studGeo, nightMode ? matGlow : matBrass, false);
        stud.position.set(sx, 0.004, L.deckDepth * 0.5 - 0.048);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const cleatX = -0.74;
    const cleatZ = L.deckDepth * 0.5 - 0.18;
    const cleatBase = markNamedPart(makeMesh(
        'mooring_cleat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.046, 0.009, { segments: 1, smoothness: 2.5 })),
        matIron
    ));
    cleatBase.position.set(cleatX, 0.016, cleatZ);
    animGroup.add(cleatBase);

    const ropePts = [];
    const rRope = 0.018;
    for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const ang = t * Math.PI * 3.6;
        const rad = 0.055 + t * 0.075;
        ropePts.push([cleatX + 0.14 + Math.cos(ang) * rad, 0.014 + Math.floor(t * 1.8) * 0.016, cleatZ - 0.06 + Math.sin(ang) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropePts, rRope, 26, 6);
    const ropeMesh = markNamedPart(makeMesh('deck_rope_coil', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    mountSurfaceDecal('deck_stencil_decal', frontGirder, matStencilDecal, [0.34, L.girderH * 0.72], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [0.40, 0.0],
        conformToSurface: 'auto'
    });

    // 8. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_platform', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_platform', 'modular_wall'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckColliderNodes, { name: 'col_platform_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (railColliderNodes.length > 0) {
        addAutoCollider(railColliderNodes, { name: 'col_rear_guardrail', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
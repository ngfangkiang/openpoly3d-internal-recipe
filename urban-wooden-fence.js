// Asset: urban_wooden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m urban timber & concrete boundary fence with seamless snap rails,
// configurable top trim silhouette, rear structural bracing, and solar post lanterns.

export const meta = {
    id: 'urban_wooden_fence',
    name: 'Urban Wooden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_boundary'],
    sceneTags: ['urban', 'fence', 'wood', 'modular', 'city', 'courtyard', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_urban', options: ['cedar_urban', 'charcoal_modern', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        picketCount: { type: 'integer', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'flat_cap', options: ['flat_cap', 'lattice_top', 'pointed_picket'] },
        hasUrbanFixture: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Urban Privacy',
            values: { colorway: 'cedar_urban', accentColor: '', wallHeight: 1.8, picketCount: 9, topTrimStyle: 'flat_cap', hasUrbanFixture: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Oak Panel',
            values: { colorway: 'weathered_oak', accentColor: '', wallHeight: 1.4, picketCount: 7, topTrimStyle: 'flat_cap', hasUrbanFixture: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cedar Lattice',
            values: { colorway: 'cedar_urban', accentColor: '', wallHeight: 2.2, picketCount: 11, topTrimStyle: 'lattice_top', hasUrbanFixture: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charcoal Night Lanterns',
            values: { colorway: 'charcoal_modern', accentColor: '#FF9E2C', wallHeight: 1.8, picketCount: 9, topTrimStyle: 'lattice_top', hasUrbanFixture: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Pointed Pickets',
            values: { colorway: 'weathered_oak', accentColor: '#00E5FF', wallHeight: 1.6, picketCount: 9, topTrimStyle: 'pointed_picket', hasUrbanFixture: true, nightMode: false }
        }
    },
    relatedAssets: ['urban_wooden_fence_gate', 'urban_wooden_fence_corner', 'concrete_sidewalk_curb', 'urban_street_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_urban', 'charcoal_modern', 'weathered_oak'], 'cedar_urban');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const picketCount = clampInt(options.picketCount, 7, 11, 9);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cap', 'lattice_top', 'pointed_picket'], 'flat_cap');
    const hasUrbanFixture = options.hasUrbanFixture !== undefined ? Boolean(options.hasUrbanFixture) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasUrbanFixture, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_urban: { wood: '#9C6B3F', woodDark: '#6E4726', concrete: '#8B929B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        charcoal_modern: { wood: '#5B5651', woodDark: '#3B3835', concrete: '#7A828E', iron: '#2A2F36', brass: '#C8A45D', glow: '#FF9E2C' },
        weathered_oak: { wood: '#A68B6B', woodDark: '#735E48', concrete: '#969B9E', iron: '#434A52', brass: '#C49A48', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_urban;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLattice = topTrimStyle === 'lattice_top';
    const hasPointed = topTrimStyle === 'pointed_picket';
    const latticeH = hasLattice ? 0.34 : 0.0;
    const capH = hasPointed ? 0.0 : 0.056;
    const curbH = 0.18;
    const postX = 0.90;
    const postW = 0.124;
    const clearSpanW = (postX - postW * 0.5) * 2.0;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH,
        curbD: 0.24,
        postX,
        postW,
        postCapW: 0.152,
        clearSpanW,
        picketCount,
        latticeH,
        capH,
        railBotY: curbH + 0.24,
        railTopY: wallHeight - capH - latticeH - (hasPointed ? 0.28 : 0.20),
        picketBotY: curbH + 0.04,
        picketTopY: wallHeight - capH - latticeH - (hasPointed ? 0.02 : 0.015),
        railD: 0.048,
        railZ: -0.012,
        picketD: 0.026,
        picketZ: 0.016,
        smooth: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_address_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.04));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5EFE6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLK 04 · 18', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CEDAR WALK', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_urban;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_lantern_glow) {
            matByName.mat_fence_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_fence_lantern_glow, g, 1.65);
        }
    });

    // 1. Seamless 2.000m precast concrete sidewalk curb
    const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const jointBandGeo = makeRoundedBox(0.036, L.curbH + 0.008, L.curbD + 0.008, 0.006, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const band = makeMesh(`curb_joint_band_${tag}`, jointBandGeo, matIron);
        band.position.set(sgn * 0.50, (L.curbH + 0.008) * 0.5, 0);
        animGroup.add(band);
    }
    jointBandGeo.dispose();

    // 2. Left & right structural timber posts, steel post shoes, bolts, and caps (strictly inset |x| <= 0.976m)
    const postH = L.wallH - L.curbH - (hasPointed ? 0.09 : L.capH) + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012, 2, L.smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.11, L.postW + 0.024, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, L.postW + 0.044, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    let postCapGeo;
    if (hasPointed) {
        postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.postCapW * 0.66, 0], [L.postCapW * 0.66, 0.028], [L.postCapW * 0.52, 0.048], [0, 0.095]
        ], 4));
        postCapGeo.rotateY(Math.PI * 0.25);
    } else {
        postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, 0.036, L.postCapW, 0.009, 1, L.smooth));
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const shoe = markNamedPart(makeMesh(`post_steel_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(px, L.curbH + 0.04, 0);
        animGroup.add(shoe);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.curbH - 0.01 + postH * 0.5, 0);
        animGroup.add(post);

        for (const [bi, by] of [[1, L.curbH + 0.03], [2, L.curbH + 0.072]]) {
            const bolt = makeMesh(`post_shoe_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(px, by, 0);
            animGroup.add(bolt);
        }

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, postCapGeo, hasPointed ? matWoodDark : matIron));
        if (hasPointed) {
            cap.position.set(px, L.curbH - 0.01 + postH - 0.008, 0);
        } else {
            cap.position.set(px, L.wallH - L.capH + 0.012, 0);
        }
        animGroup.add(cap);
    }
    postGeo.dispose();
    shoeGeo.dispose();
    boltGeo.dispose();
    postCapGeo.dispose();

    // 3. Seamless 2.000m horizontal stringer rails + steel L-brackets
    const railYs = L.wallH >= 2.0 && !hasLattice
        ? [L.railBotY, (L.railBotY + L.railTopY) * 0.5, L.railTopY]
        : [L.railBotY, L.railTopY];
    const railGeo = makeRoundedBox(L.wallW, 0.072, L.railD, 0.009, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const bracketGeo = makeRoundedBox(0.056, 0.052, 0.022, 0.005, 1, 2.6);

    for (let ri = 0; ri < railYs.length; ri++) {
        const ry = railYs[ri];
        const rail = markNamedPart(makeMesh(`fence_stringer_rail_${ri + 1}`, railGeo, matWoodDark));
        rail.position.set(0, ry, L.railZ);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brk = makeMesh(`rail_bracket_${ri + 1}_${tag}`, bracketGeo, matIron);
            brk.position.set(sgn * (L.postX - L.postW * 0.5 - 0.022), ry, L.railZ - L.railD * 0.5 - 0.006);
            animGroup.add(brk);
        }
    }
    railGeo.dispose();
    bracketGeo.dispose();

    // 4. Vertical wooden pickets / slats with deterministic organic micro-variation
    const pitch = L.clearSpanW / L.picketCount;
    const picketW = pitch * 0.84;
    const picketH = L.picketTopY - L.picketBotY;
    let picketGeo;
    if (hasPointed) {
        const hw = picketW * 0.5;
        const hh = picketH * 0.5;
        const tipDrop = Math.min(0.11, picketW * 0.65);
        picketGeo = makeBeveledExtrude([
            [-hw, -hh],
            [hw, -hh],
            [hw, hh - tipDrop],
            [0, hh],
            [-hw, hh - tipDrop]
        ], L.picketD, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    } else {
        picketGeo = makeRoundedBox(picketW, picketH, L.picketD, 0.006, 1, L.smooth);
    }

    const rivetGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.012, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.picketCount; i++) {
        const px = -L.clearSpanW * 0.5 + (i + 0.5) * pitch;
        const zJitter = (rand() - 0.5) * 0.006;
        const yJitter = (rand() - 0.5) * 0.008;
        const tiltZ = (rand() - 0.5) * 0.026;
        const matSlot = i % 3 === 1 ? matWoodDark : matWood;
        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matSlot);
        picket.position.set(px, L.picketBotY + picketH * 0.5 + yJitter, L.picketZ + zJitter);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);

        if (i % 2 === 0) {
            const nail = makeMesh(`picket_nail_${i + 1}`, rivetGeo, matIron);
            nail.position.set(px, L.railTopY, L.picketZ + L.picketD * 0.5 + 0.003 + zJitter);
            animGroup.add(nail);
        }
    }
    picketGeo.dispose();
    rivetGeo.dispose();

    // 5. Back-3/4 carpentry detail: rear diagonal structural timber brace
    const brace = markNamedPart(makeStrutBetween(
        'fence_rear_brace',
        [-L.postX + L.postW * 0.45, L.railBotY, L.railZ - 0.036],
        [L.postX - L.postW * 0.45, L.railTopY, L.railZ - 0.036],
        0.026,
        matWoodDark,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
    ));
    brace.userData.aoOccluder = false;

    // 6. Configurable top trim silhouette (flat_cap | lattice_top | pointed_picket)
    if (hasLattice) {
        const bayBotY = L.wallH - L.capH - L.latticeH;
        const bayTopY = L.wallH - L.capH;
        const frameRailGeo = makeRoundedBox(L.wallW, 0.044, 0.076, 0.007, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        const latBotRail = markNamedPart(makeMesh('lattice_bottom_rail', frameRailGeo, matWoodDark));
        latBotRail.position.set(0, bayBotY + 0.022, 0);
        animGroup.add(latBotRail);
        frameRailGeo.dispose();

        const slatLen = Math.hypot(L.latticeH - 0.02, L.latticeH - 0.02);
        const slatGeo = makeRoundedBox(0.024, slatLen, 0.010, 0.003, 1, 2.3);
        const slatCols = 5;
        const bayMidY = (bayBotY + bayTopY) * 0.5;
        for (let ci = 0; ci < slatCols; ci++) {
            const sx = -0.68 + (ci / (slatCols - 1)) * 1.36;
            const slatF = makeMesh(`lattice_slat_fwd_${ci + 1}`, slatGeo, matWood);
            slatF.position.set(sx, bayMidY, 0.008);
            slatF.rotation.z = Math.PI * 0.25;
            const slatB = makeMesh(`lattice_slat_bwd_${ci + 1}`, slatGeo, matWood);
            slatB.position.set(sx, bayMidY, -0.008);
            slatB.rotation.z = -Math.PI * 0.25;
            animGroup.add(slatF, slatB);
        }
        slatGeo.dispose();
    }

    if (!hasPointed) {
        const capBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.capH, 0.148, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }));
        const capBeam = markNamedPart(makeMesh('fence_top_cap_beam', capBeamGeo, matWoodDark));
        capBeam.position.set(0, L.wallH - L.capH * 0.5, 0);
        animGroup.add(capBeam);
        capBeamGeo.dispose();

        const fasciaGeo = makeRoundedBox(L.wallW - 0.016, 0.026, 0.108, 0.006, 1, L.smooth);
        const fascia = makeMesh('fence_top_fascia', fasciaGeo, matIron);
        fascia.position.set(0, L.wallH - L.capH - 0.012, 0);
        animGroup.add(fascia);
        fasciaGeo.dispose();
    }

    // 7. Urban fixtures: post-mounted solar lanterns + asymmetric street address plaque
    if (hasUrbanFixture) {
        const armGeo = makeRoundedBox(0.044, 0.036, 0.095, 0.006, 1, 2.6);
        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.056, 0], [0.058, 0.016], [0.036, 0.038], [0, 0.044]
        ], 8));
        const baseGeo = makeLatheProfile([
            [0, 0], [0.046, 0], [0.050, 0.016], [0.038, 0.024], [0, 0.024]
        ], 8);
        const glassGeo = new THREE.CylinderGeometry(0.042, 0.038, 0.105, 10);
        const coreGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, 8);

        const lanternY = Math.min(L.wallH - 0.28, L.railTopY + 0.06);
        const lanternZ = L.postW * 0.5 + 0.068;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(px, lanternY + 0.055, L.postW * 0.5 + 0.034);
            const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
            hood.position.set(px, lanternY + 0.052, lanternZ);
            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matIron);
            lBase.position.set(px, lanternY - 0.072, lanternZ);
            const lGlass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            lGlass.position.set(px, lanternY, lanternZ);
            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
            lCore.position.set(px, lanternY, lanternZ);

            animGroup.add(arm, hood, lBase, lGlass, lCore);
        }
        armGeo.dispose();
        hoodGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        coreGeo.dispose();

        // Asymmetric street address plaque on front left-of-center bay
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.018, 0.005, 1, 2.6));
        const plaque = markNamedPart(makeMesh('urban_address_plaque', plaqueGeo, matIron));
        plaque.position.set(-0.42, Math.max(L.curbH + 0.65, L.railTopY - 0.16), L.picketZ + L.picketD * 0.5 + 0.008);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        mountSurfaceDecal('urban_address_decal', plaque, matPlaqueDecal, [0.29, 0.135], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // 8. Modular 2.000m snap sockets & analytical physics collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.railTopY - 0.16, L.picketZ + L.picketD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
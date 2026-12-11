// Asset: modular_wood_ramp | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular timber ramp with heavy under-truss framing, anti-slip cleats, optional handrails & wrought-iron lanterns.

export const meta = {
    id: 'modular_wood_ramp',
    name: 'Modular Wood Ramp',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'tiling_deck'],
    sceneTags: ['wood', 'ramp', 'modular', 'timber', 'walkway', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_timber', options: ['oak_timber', 'pine_crate', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.1 },
        plankCount: { type: 'integer', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        railStyle: { type: 'select', group: 'structure', default: 'single_rail', options: ['none', 'single_rail', 'double_rail'] },
        hasSideLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Timber Ramp', values: { colorway: 'oak_timber', accentColor: '', rampHeight: 1.0, plankCount: 9, railStyle: 'single_rail', hasSideLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Bare Ramp', values: { colorway: 'oak_timber', accentColor: '', rampHeight: 0.7, plankCount: 6, railStyle: 'none', hasSideLanterns: false, nightMode: false } },
        grand_max: { label: 'Tall Double-Rail Ramp', values: { colorway: 'pine_crate', accentColor: '', rampHeight: 1.3, plankCount: 12, railStyle: 'double_rail', hasSideLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night Ramp', values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', rampHeight: 1.0, plankCount: 10, railStyle: 'single_rail', hasSideLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Charred Guarded Ramp', values: { colorway: 'charred_cedar', accentColor: '#00E5FF', rampHeight: 1.2, plankCount: 8, railStyle: 'double_rail', hasSideLanterns: false, nightMode: false } }
    },
    relatedAssets: ['modular_wood_platform', 'modular_wood_stairs', 'modular_wood_railing', 'modular_wood_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_timber', 'pine_crate', 'charred_cedar'], 'oak_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 0.7, 1.3, 1.0);
    const plankCount = clampInt(options.plankCount, 6, 12, 9);
    const railStyle = pick(options.railStyle, ['none', 'single_rail', 'double_rail'], 'single_rail');
    const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, plankCount, railStyle, hasSideLanterns, nightMode });

    const role = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_timber: { wood: '#9C6B3F', darkWood: '#6E4726', cleat: '#7E5430', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        pine_crate: { wood: '#C59A62', darkWood: '#8A6338', cleat: '#A67C49', iron: '#434A54', brass: '#D8AC56', glow: '#FFAE42' },
        charred_cedar: { wood: '#5E4534', darkWood: '#3D2B20', cleat: '#4C3628', iron: '#2F353D', brass: '#C79240', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const entryLipH = 0.055;
    const rampD = 2.0;
    const riseH = rampHeight - entryLipH;
    const slopeLen = Math.hypot(rampD, riseH);
    const slopeAngle = Math.atan2(riseH, rampD);
    const railH = 0.86;
    const maxAoY = rampHeight + (railStyle !== 'none' ? railH : (hasSideLanterns ? 0.62 : 0.08));

    const L = strictLayout({
        rampW: 2.0,
        halfW: 1.0,
        rampD,
        halfD: 1.0,
        rampH: rampHeight,
        entryLipH,
        riseH,
        slopeLen,
        slopeAngle,
        plankThick: 0.056,
        cleatH: 0.022,
        stringerW: 0.11,
        postW: 0.115,
        sillH: 0.078,
        railH,
        railX: 0.905,
        railPostW: 0.076,
        maxAoY
    });

    const evalDeckTopY = (z) => L.entryLipH + L.riseH * ((L.halfD - z) / L.rampD);

    const matWood = makeMat('mat_ramp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        aoYRange: [0, L.maxAoY], weathering: role.weatheringPreset
    });
    const matDarkWood = makeMat('mat_ramp_frame', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03,
        aoYRange: [0, L.maxAoY], weathering: role.weatheringPreset
    });
    const matCleat = makeMat('mat_ramp_cleat', 'secondary_trim', {
        color: pal.cleat, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.maxAoY]
    });
    const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ramp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DA', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matLoadDecal = makeCanvasDecal('mat_ramp_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 244, 224, 0.86)';
        ctx.fillStyle = 'rgba(255, 244, 224, 0.86)';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.64);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.78, h * 0.64);
        ctx.stroke();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2M RAMP', w * 0.5, h * 0.80, w - 64);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_wood) matByName.mat_ramp_wood.color.set(p.wood);
        if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.darkWood);
        if (matByName.mat_ramp_cleat) matByName.mat_ramp_cleat.color.set(p.cleat);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
        if (matByName.mat_ramp_brass) matByName.mat_ramp_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Heavy Sloped Timber Stringers (Left, Center, Right)
    const stringerProfile = [
        [-0.96, L.rampH - 0.03],
        [0.88, L.entryLipH + 0.015],
        [0.88, 0.012],
        [0.54, 0.012],
        [-0.96, L.rampH - 0.22]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerProfile, L.stringerW, 0.008, { axis: 'x', cornerRadius: 0.010 }));
    const stringerSpecs = [[-0.84, 'r'], [0.0, 'c'], [0.84, 'l']];
    let leftStringerMesh = null;
    for (const [sx, tag] of stringerSpecs) {
        const st = markNamedPart(makeMesh(`ramp_stringer_${tag}`, stringerGeo, matDarkWood));
        st.position.set(sx, 0, 0);
        animGroup.add(st);
        if (tag === 'l') leftStringerMesh = st;
    }
    stringerGeo.dispose();

    // 2. Ground Sleeper Sills & Rear Top Header
    const sillGeo = makeRoundedBox(1.92, L.sillH, 0.13, 0.012, 1, role.smoothness);
    for (const [tag, sz] of [['rear', -0.89], ['mid', 0.0], ['front', 0.84]]) {
        const sill = markNamedPart(makeMesh(`ground_sill_${tag}`, sillGeo, matDarkWood));
        sill.position.set(0, L.sillH * 0.5, sz);
        animGroup.add(sill);
    }
    sillGeo.dispose();

    const rearHeaderH = 0.14;
    const rearHeader = markNamedPart(makeMesh('rear_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(1.94, rearHeaderH, 0.14, 0.012, 1, role.smoothness)), matDarkWood));
    rearHeader.position.set(0, L.rampH - rearHeaderH * 0.5 - 0.032, -0.89);
    animGroup.add(rearHeader);

    // 3. Vertical Rear & Mid Support Posts
    const rearPostH = L.rampH - 0.05;
    const rearPostGeo = makeRoundedBox(L.postW, rearPostH, L.postW, 0.012, 1, role.smoothness);
    for (const [px, tag] of [[-0.84, 'r'], [0.0, 'c'], [0.84, 'l']]) {
        const post = markNamedPart(makeMesh(`rear_post_${tag}`, rearPostGeo, matDarkWood));
        post.position.set(px, rearPostH * 0.5 + 0.01, -0.89);
        animGroup.add(post);
    }
    rearPostGeo.dispose();

    const midPostH = Math.max(0.22, evalDeckTopY(0.0) - 0.06);
    const midPostGeo = makeRoundedBox(L.postW * 0.92, midPostH, L.postW * 0.92, 0.010, 1, role.smoothness);
    for (const [px, tag] of [[-0.84, 'r'], [0.84, 'l']]) {
        const mPost = markNamedPart(makeMesh(`mid_post_${tag}`, midPostGeo, matDarkWood));
        mPost.position.set(px, midPostH * 0.5 + 0.01, 0.0);
        animGroup.add(mPost);
    }
    midPostGeo.dispose();

    // 4. Rear Cross X-Braces (Z-offset by ±0.022m to prevent crossing Z-fighting) & Side Knee Braces
    makeStrutBetween('rear_xbrace_a', [-0.82, 0.06, -0.912], [0.82, L.rampH - 0.14, -0.912], 0.036, matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rear_xbrace_b', [0.82, 0.06, -0.868], [-0.82, L.rampH - 0.14, -0.868], 0.036, matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.84;
        makeStrutBetween(`side_brace_${tag}_rear`, [bx, 0.06, -0.04], [bx, L.rampH - 0.22, -0.86], 0.034, matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`side_brace_${tag}_front`, [bx, 0.06, 0.72], [bx, evalDeckTopY(0.02) - 0.14, 0.02], 0.030, matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup });
    }

    // 5. Full-Width 2.000m Flat-Mating Entry Threshold Wedge & Sloped Deck Planks
    const wedgeProfile = [[0.84, 0.0], [1.0, 0.0], [1.0, 0.014], [0.84, L.entryLipH + 0.026]];
    const entryWedge = markNamedPart(makeMesh('entry_threshold_lip', makeBeveledExtrude(wedgeProfile, L.rampW, 0, { axis: 'x' }), matIron));
    animGroup.add(entryWedge);

    const spanSlope = L.slopeLen - 0.16;
    const plankStep = spanSlope / plankCount;
    const plankD = plankStep * 0.90;
    const plankGeo = makeRoundedBox(L.rampW, L.plankThick, plankD, 0.008, { segments: 1, smoothness: role.smoothness, flatAxes: ['x'] });
    const cleatGeo = makeRoundedBox(L.rampW - 0.12, L.cleatH, 0.032, 0.005, 1, 2.4);

    for (let i = 0; i < plankCount; i++) {
        const t = (i + 0.5) / plankCount;
        const zPos = -0.98 + t * 1.84;
        const yPos = evalDeckTopY(zPos) - L.plankThick * 0.5;
        const jitterY = (rand() - 0.5) * 0.004;
        const jitterRx = (rand() - 0.5) * 0.012;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 3 === 1 ? matCleat : matWood);
        plank.position.set(0, yPos + jitterY, zPos);
        plank.rotation.set(L.slopeAngle + jitterRx, 0, 0);
        if (i === 0 || i === plankCount - 1) markNamedPart(plank);
        animGroup.add(plank);

        if (i < plankCount - 1) {
            const zCleat = -0.98 + ((i + 1) / plankCount) * 1.84;
            const yCleat = evalDeckTopY(zCleat) + L.cleatH * 0.35;
            const cleat = makeMesh(`traction_cleat_${i + 1}`, cleatGeo, matDarkWood);
            cleat.position.set(0, yCleat, zCleat);
            cleat.rotation.set(L.slopeAngle, 0, 0);
            animGroup.add(cleat);
        }
    }
    plankGeo.dispose();
    cleatGeo.dispose();

    // 6. Forged Iron Gusset Plates & Chunky 1.5x Hardware Bolts (strictly inset inside |x| <= 0.96)
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.18, 0.18, 0.005, 1, 2.6));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.016, 0.016, 0.024, 6));
    boltGeo.rotateZ(Math.PI * 0.5);
    let boltIdx = 1;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (0.84 + L.stringerW * 0.5 + 0.006);
        const rearGusset = makeMesh(`iron_gusset_${tag}_rear`, gussetGeo, matIron);
        rearGusset.position.set(gx, L.rampH - 0.15, -0.89);
        animGroup.add(rearGusset);

        const midGusset = makeMesh(`iron_gusset_${tag}_mid`, gussetGeo, matIron);
        midGusset.position.set(gx, evalDeckTopY(0.0) - 0.15, 0.0);
        animGroup.add(midGusset);

        for (const [by, bz] of [[L.rampH - 0.10, -0.93], [L.rampH - 0.20, -0.85], [evalDeckTopY(0.0) - 0.11, -0.04], [evalDeckTopY(0.0) - 0.19, 0.04]]) {
            const bolt = makeMesh(`iron_bolt_${boltIdx++}`, boltGeo, matBrass);
            bolt.position.set(gx + sgn * 0.010, by, bz);
            animGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    // 7. Optional Side Handrails (strictly inside |x| <= 0.96 to preserve 2.000m lock)
    if (railStyle !== 'none') {
        const postStations = [['rear', -0.88], ['mid', -0.04], ['front', 0.78]];
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railPostW + 0.022, 0.032, L.railPostW + 0.022, 0.008, 1, 2.5));
        const shoeGeo = makeRoundedBox(L.railPostW + 0.028, 0.085, L.railPostW + 0.028, 0.006, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railX;
            for (const [pTag, pz] of postStations) {
                const deckY = evalDeckTopY(pz);
                const stH = L.railH + 0.10;
                const stanchion = makeMesh(`rail_post_${sideTag}_${pTag}`, makeRoundedBox(L.railPostW, stH, L.railPostW, 0.010, 1, role.smoothness), matDarkWood);
                stanchion.position.set(rx, deckY + L.railH * 0.5 - 0.04, pz);
                if (pTag === 'rear') markNamedPart(stanchion);
                animGroup.add(stanchion);

                const cap = makeMesh(`rail_cap_${sideTag}_${pTag}`, capGeo, matIron);
                cap.position.set(rx, deckY + L.railH + 0.018, pz);
                animGroup.add(cap);

                const shoe = makeMesh(`rail_shoe_${sideTag}_${pTag}`, shoeGeo, matIron);
                shoe.position.set(rx, deckY + 0.025, pz);
                animGroup.add(shoe);
            }

            const topRailLen = Math.hypot(1.74, evalDeckTopY(-0.91) - evalDeckTopY(0.83));
            const topRail = markNamedPart(makeMesh(`handrail_top_${sideTag}`, makeRoundedBox(0.084, 0.056, topRailLen, 0.012, 1, role.smoothness), matWood));
            topRail.position.set(rx, (evalDeckTopY(-0.91) + evalDeckTopY(0.83)) * 0.5 + L.railH - 0.04, -0.04);
            topRail.rotation.set(L.slopeAngle, 0, 0);
            animGroup.add(topRail);

            if (railStyle === 'double_rail') {
                const midRail = markNamedPart(makeMesh(`handrail_mid_${sideTag}`, makeRoundedBox(0.058, 0.044, topRailLen - 0.06, 0.008, 1, role.smoothness), matCleat));
                midRail.position.set(rx, (evalDeckTopY(-0.91) + evalDeckTopY(0.83)) * 0.5 + L.railH * 0.50, -0.04);
                midRail.rotation.set(L.slopeAngle, 0, 0);
                animGroup.add(midRail);
            }
        }
        capGeo.dispose();
        shoeGeo.dispose();
    }

    // 8. Optional Corner Wrought-Iron Lanterns (mounted on rail posts or dedicated short bollards)
    if (hasSideLanterns) {
        const cageGeo = makeRoundedBox(0.11, 0.15, 0.11, 0.012, 1, 2.4);
        const capLanGeo = makeFaceted(new THREE.ConeGeometry(0.088, 0.065, 6));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.railX - 0.04);
            const lz = -0.88;
            let mountY = L.rampH + L.railH - 0.06;

            if (railStyle === 'none') {
                const bollardH = 0.52;
                const bollard = makeMesh(`lantern_bollard_${sideTag}`, makeRoundedBox(0.086, bollardH, 0.086, 0.012, 1, role.smoothness), matDarkWood);
                bollard.position.set(sgn * L.railX, L.rampH + bollardH * 0.5 - 0.06, lz);
                animGroup.add(bollard);
                mountY = L.rampH + bollardH - 0.10;
            }

            const arm = makeMesh(`lantern_bracket_${sideTag}`, makeRoundedBox(0.12, 0.032, 0.032, 0.006, 1, 2.4), matIron);
            arm.position.set(sgn * (L.railX - 0.04), mountY, lz);
            animGroup.add(arm);

            const lanternGlass = markNamedPart(makeMesh(`lantern_glass_${sideTag}`, cageGeo, matGlass, false));
            lanternGlass.position.set(lx - sgn * 0.04, mountY - 0.095, lz);
            animGroup.add(lanternGlass);

            const lanternCap = makeMesh(`lantern_cap_${sideTag}`, capLanGeo, matIron);
            lanternCap.position.set(lx - sgn * 0.04, mountY - 0.005, lz);
            animGroup.add(lanternCap);

            const lanternCore = makeMesh(`lantern_core_${sideTag}`, coreGeo, matGlow, false);
            lanternCore.position.set(lx - sgn * 0.04, mountY - 0.095, lz);
            animGroup.add(lanternCore);
        }
        cageGeo.dispose();
        capLanGeo.dispose();
        coreGeo.dispose();
    }

    // 9. Surface Stencil Decals (Rear Header & Side Stringer)
    mountSurfaceDecal('decal_rear_stencil', rearHeader, matLoadDecal, [0.16, 0.12], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    if (leftStringerMesh) {
        mountSurfaceDecal('decal_side_stencil', leftStringerMesh, matLoadDecal, [0.16, 0.12], {
            face: '+x', offsetUV: [-0.32, 0.08], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 10. Modular 2m Snap Sockets & OBB Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.rampH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_ramp_deck_obb',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.rampH + L.entryLipH) * 0.5 - 0.05, 0],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.065, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_underframe',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rampH * 0.38, -0.46],
        halfExtents: [0.94, L.rampH * 0.38, 0.50],
        layer: 'architecture'
    });
    if (railStyle !== 'none') {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_rail_${sideTag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.railX, (evalDeckTopY(-0.88) + evalDeckTopY(0.78)) * 0.5 + L.railH * 0.5, -0.05],
                rot: [L.slopeAngle, 0, 0],
                halfExtents: [0.05, L.railH * 0.5, 0.90],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
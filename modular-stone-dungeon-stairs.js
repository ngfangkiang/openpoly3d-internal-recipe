// Asset: modular_stone_dungeon_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m x 2.000m stone dungeon staircase with rear arched undercroft, configurable balustrades, and torch braziers.

export const meta = {
    id: 'modular_stone_dungeon_stairs',
    name: 'Modular Stone Dungeon Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'traversable_stairs', 'dungeon_elevation'],
    sceneTags: ['dungeon', 'stairs', 'stone', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'mossy_ruin', 'sandstone_keep', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'stone_parapet', options: ['stone_parapet', 'iron_rail', 'open_steps'] },
        hasTorchBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Parapet Stairs',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'stone_parapet', hasTorchBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Crypt Steps',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.0, stepCount: 4, balustradeStyle: 'open_steps', hasTorchBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Keep Ascent',
            values: { colorway: 'sandstone_keep', accentColor: '', stairHeight: 2.0, stepCount: 8, balustradeStyle: 'stone_parapet', hasTorchBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Iron Rail',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'iron_rail', hasTorchBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Iron Steps',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stairHeight: 1.75, stepCount: 7, balustradeStyle: 'iron_rail', hasTorchBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_corridor_floor', 'dungeon_arch_wall_gate', 'dungeon_corner_pillar_tile', 'dungeon_wall_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'mossy_ruin', 'sandstone_keep', 'obsidian_citadel'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const balustradeStyle = pick(options.balustradeStyle, ['stone_parapet', 'iron_rail', 'open_steps'], 'stone_parapet');
    const hasTorchBraziers = options.hasTorchBraziers !== undefined ? Boolean(options.hasTorchBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, balustradeStyle, hasTorchBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6A7380', trim: '#4B525F', tread: '#7A8390', iron: '#343A44', brass: '#C89B48', rune: '#3C434E', flame: '#FF9E2C', ember: '#E0521E' },
        mossy_ruin: { stone: '#5F6E64', trim: '#434F47', tread: '#6F7D72', iron: '#2F353C', brass: '#A98A4D', rune: '#354039', flame: '#3FB950', ember: '#2B8A3E' },
        sandstone_keep: { stone: '#C2A67C', trim: '#8F7552', tread: '#D1B891', iron: '#3A3E46', brass: '#D4A24C', rune: '#725B3E', flame: '#FF9E2C', ember: '#D9531E' },
        obsidian_citadel: { stone: '#3E424D', trim: '#292C36', tread: '#4C515E', iron: '#22262E', brass: '#C78E40', rune: '#1F222A', flame: '#FF3B6B', ember: '#B81D4E' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const emberHex = resolveHex(accentColor, pal.ember);

    const landingD = 0.38;
    const runD = 2.0 - landingD;
    const stepH = stairHeight / stepCount;
    const stepD = runD / stepCount;
    const hasSideWalls = balustradeStyle !== 'open_steps';
    const parapetH = balustradeStyle === 'stone_parapet' ? 0.62 : (balustradeStyle === 'iron_rail' ? 0.68 : 0.08);
    const totalH = stairHeight + parapetH + (hasTorchBraziers ? 0.16 : 0.06);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        stepH,
        stepD,
        landingD,
        runD,
        basePlinthH: 0.075,
        treadH: 0.056,
        landingSlabH: 0.072,
        stringerW: 0.19,
        stringerCenterX: 0.895,
        stepClearW: hasSideWalls ? 1.59 : 1.94,
        parapetH,
        newelW: 0.20,
        newelCenterX: 0.885,
        newelFrontZ: 0.87,
        newelRearZ: -0.82,
        totalH,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_stair_tread', 'primary_surface', {
        color: pal.tread, roughness: 0.80, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_stair_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
        color: emberHex, roughness: 0.36, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('mat_decal_dungeon_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(22, 25, 30, 0.78)';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.moveTo(w * 0.34, h * 0.42);
        ctx.lineTo(w * 0.66, h * 0.42);
        ctx.stroke();
        ctx.fillStyle = 'rgba(212, 162, 76, 0.72)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const fHex = rHex(applied.accentColor, p.flame);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_brazier_ember) {
            matByName.mat_brazier_ember.color.set(eHex);
            setDayEmissive(matByName.mat_brazier_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_brazier_ember, eHex, 1.15);
        }
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(fHex);
            setDayEmissive(matByName.mat_brazier_flame, fHex, 0.35);
            setNightEmissive(matByName.mat_brazier_flame, fHex, 1.65);
        }
    });

    // 1. Primary: Exact 2.000m flush foundation plinth & rear top landing slab (flat X mating faces)
    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.tileW, L.basePlinthH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.basePlinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const topLanding = markNamedPart(makeMesh(
        'stair_top_landing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.landingSlabH, L.landingD + 0.02, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] })),
        matTread
    ));
    topLanding.position.set(0, L.stairH - L.landingSlabH * 0.5, -1.0 + (L.landingD + 0.02) * 0.5);
    animGroup.add(topLanding);

    // 2. Rear Undercroft Archway & Drainage Grate (back_34 architectural polish)
    const rearPierW = 0.46;
    const rearBodyH = L.stairH - L.landingSlabH - L.basePlinthH + 0.02;
    const rearPierGeo = makeRoundedBox(rearPierW, rearBodyH, L.landingD - 0.01, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`undercroft_pier_${tag}`, rearPierGeo, matStone));
        pier.position.set(sgn * (L.tileW * 0.5 - rearPierW * 0.5), L.basePlinthH - 0.01 + rearBodyH * 0.5, -1.0 + (L.landingD - 0.01) * 0.5);
        animGroup.add(pier);
    }
    rearPierGeo.dispose();

    const archSpanW = L.tileW - rearPierW * 2;
    const undercroftRecessH = Math.max(0.46, rearBodyH - 0.16);
    const undercroftAlcove = markNamedPart(makeMesh(
        'undercroft_alcove',
        makeRecessedPanel(archSpanW + 0.02, undercroftRecessH, 0.24, 0.055, 0.17, 0.010, { face: '-z' }),
        matTrim
    ));
    undercroftAlcove.position.set(0, L.basePlinthH + undercroftRecessH * 0.5 - 0.005, -1.0 + 0.13);
    undercroftAlcove.userData.aoOccluder = false;
    animGroup.add(undercroftAlcove);

    const archLintelH = Math.max(0.14, rearBodyH - undercroftRecessH + 0.02);
    const archLintel = markNamedPart(makeMesh(
        'undercroft_arch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(archSpanW + 0.04, archLintelH, L.landingD - 0.02, 0.012, 1, L.smoothness)),
        matTrim
    ));
    archLintel.position.set(0, L.stairH - L.landingSlabH - archLintelH * 0.5 + 0.005, -1.0 + (L.landingD - 0.02) * 0.5);
    animGroup.add(archLintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.068, -0.11], [-0.068, -0.11]],
        0.075, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const rearKeystone = markNamedPart(makeMesh('undercroft_keystone', keystoneGeo, matTread));
    rearKeystone.position.set(0, L.stairH - L.landingSlabH - archLintelH * 0.5 + 0.005, -0.975);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    // Forged iron drainage grate inside rear undercroft (Z-offset crossing bars for zero Z-fighting)
    const grateBarH = undercroftRecessH - 0.12;
    const vBarGeo = new THREE.CylinderGeometry(0.014, 0.014, grateBarH, 6);
    for (let gi = -2; gi <= 2; gi++) {
        const bar = makeMesh(`undercroft_grate_v_${gi + 3}`, vBarGeo, matIron);
        bar.position.set(gi * 0.18, L.basePlinthH + undercroftRecessH * 0.5, -0.945);
        animGroup.add(bar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(archSpanW - 0.10, 0.026, 0.024, 0.005, 1, 2.4);
    const hBarY = [L.basePlinthH + undercroftRecessH * 0.30, L.basePlinthH + undercroftRecessH * 0.70];
    for (let hi = 0; hi < hBarY.length; hi++) {
        const hBar = makeMesh(`undercroft_grate_h_${hi + 1}`, hBarGeo, matIron);
        hBar.position.set(0, hBarY[hi], -0.922);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    // 3. Monolithic Chiseled Stone Stair Risers & Bullnose Treads
    const riserBaseW = L.stepClearW - 0.028;
    for (let i = 0; i < L.stepCount; i++) {
        const topY = (i + 1) * L.stepH;
        const zFront = 1.0 - i * L.stepD;
        const zBack = 1.0 - (i + 1) * L.stepD;
        const riserTopY = topY - L.treadH + 0.012;
        const riserBotY = L.basePlinthH - 0.012;
        const riserH = Math.max(0.06, riserTopY - riserBotY);
        const riserDepth = (zFront - 0.016) - (zBack - 0.016);

        const riser = makeMesh(
            `stair_riser_${i + 1}`,
            makeRoundedBox(riserBaseW, riserH, riserDepth, 0.010, 1, L.smoothness),
            matStone
        );
        riser.position.set(0, riserBotY + riserH * 0.5, (zFront - 0.016) - riserDepth * 0.5);
        animGroup.add(riser);

        const wearZ = (rand() - 0.5) * 0.008;
        const wearTilt = (rand() - 0.5) * 0.008;
        const treadDepth = L.stepD + 0.024;
        const tread = markNamedPart(makeMesh(
            `stair_tread_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stepClearW, L.treadH, treadDepth, 0.014, 2, L.smoothness)),
            matTread
        ));
        tread.position.set(0, topY - L.treadH * 0.5, zFront - L.stepD * 0.5 + 0.008 + wearZ);
        tread.rotation.z = wearTilt;
        animGroup.add(tread);

        // Chiseled iron edge brackets on alternate hero treads
        if (i % 2 === 0 && L.stepClearW > 1.4) {
            const clipGeo = makeRoundedBox(0.055, 0.022, 0.044, 0.005, 1, 2.5);
            for (const sgn of [-1, 1]) {
                const clip = makeMesh(`tread_iron_clip_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matIron);
                clip.position.set(sgn * (L.stepClearW * 0.5 - 0.08), topY - 0.010, zFront + 0.004);
                animGroup.add(clip);
            }
            clipGeo.dispose();
        }
    }

    // 4. Side Stringers, Stepped Stone Parapets, or Forged Iron Railings
    const newelTopYFront = L.stepH + (balustradeStyle === 'open_steps' ? 0.14 : L.parapetH + 0.08);
    const newelTopYRear = L.stairH + (balustradeStyle === 'open_steps' ? 0.14 : L.parapetH + 0.08);
    let heroNewelFrontL = null;

    if (balustradeStyle === 'stone_parapet' || balustradeStyle === 'iron_rail') {
        const stringerSegs = Math.min(L.stepCount, 6);
        const segRunD = L.runD / stringerSegs;
        const wallAboveTread = balustradeStyle === 'stone_parapet' ? L.parapetH : 0.14;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';

            // Stepped masonry stringer / parapet courses (strictly inset within |x| <= 0.990m)
            for (let si = 0; si < stringerSegs; si++) {
                const segTopY = ((si + 1) / stringerSegs) * L.stairH + wallAboveTread;
                const segH = segTopY - L.basePlinthH + 0.015;
                const segZFront = 1.0 - si * segRunD - 0.04;
                const segZBack = 1.0 - (si + 1) * segRunD - 0.04;
                const segD = Math.abs(segZFront - segZBack) + 0.018;

                const course = makeMesh(
                    `side_stringer_${tag}_${si + 1}`,
                    makeRoundedBox(L.stringerW - 0.010, segH, segD, 0.012, 1, L.smoothness),
                    matStone
                );
                course.position.set(sgn * L.stringerCenterX, L.basePlinthH - 0.015 + segH * 0.5, (segZFront + segZBack) * 0.5);
                animGroup.add(course);

                const cap = makeMesh(
                    `side_coping_${tag}_${si + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW + 0.008, 0.052, segD + 0.016, 0.010, 1, L.smoothness)),
                    matTrim
                );
                cap.position.set(sgn * L.stringerCenterX, segTopY + 0.022, (segZFront + segZBack) * 0.5);
                animGroup.add(cap);
            }

            // Bottom & Top Newel Posts with beveled pyramid finials & iron banding
            const newelSpecs = [
                { key: 'front', z: L.newelFrontZ, topY: newelTopYFront },
                { key: 'rear', z: L.newelRearZ, topY: newelTopYRear }
            ];
            for (const ns of newelSpecs) {
                const nH = ns.topY - L.basePlinthH + 0.02;
                const post = markNamedPart(makeMesh(
                    `newel_post_${ns.key}_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, nH, L.newelW, 0.014, 1, L.smoothness)),
                    matTrim
                ));
                post.position.set(sgn * L.newelCenterX, L.basePlinthH - 0.02 + nH * 0.5, ns.z);
                animGroup.add(post);
                if (ns.key === 'front' && sgn > 0) heroNewelFrontL = post;

                const finialH = 0.072;
                const finial = makeMesh(
                    `newel_finial_${ns.key}_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.012, finialH, L.newelW + 0.012, 0.012, { segments: 1, smoothness: 2.3, taper: 0.62 })),
                    matTread
                );
                finial.position.set(sgn * L.newelCenterX, ns.topY + finialH * 0.5 - 0.008, ns.z);
                animGroup.add(finial);

                // Chunky forged iron collar strap around upper newel
                const collar = makeMesh(
                    `newel_collar_${ns.key}_${tag}`,
                    makeRoundedBox(L.newelW + 0.018, 0.048, L.newelW + 0.018, 0.006, 1, 2.6),
                    matIron
                );
                collar.position.set(sgn * L.newelCenterX, ns.topY - 0.11, ns.z);
                animGroup.add(collar);

                // Brass corner rivet bosses on front/inner faces
                const rivetGeo = new THREE.SphereGeometry(0.015, 6, 5);
                const rFront = makeMesh(`newel_rivet_${ns.key}_${tag}`, rivetGeo, matBrass);
                rFront.position.set(sgn * L.newelCenterX, ns.topY - 0.11, ns.z + (ns.key === 'front' ? L.newelW * 0.5 + 0.010 : -L.newelW * 0.5 - 0.010));
                animGroup.add(rFront);
                rivetGeo.dispose();
            }

            // Forged iron railing bars & balusters when iron_rail is active
            if (balustradeStyle === 'iron_rail') {
                const pBotTop = [sgn * L.newelCenterX, newelTopYFront - 0.08, L.newelFrontZ];
                const pTopTop = [sgn * L.newelCenterX, newelTopYRear - 0.08, L.newelRearZ];
                makeStrutBetween(`iron_handrail_top_${tag}`, pBotTop, pTopTop, 0.026, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup });

                const pBotMid = [sgn * L.newelCenterX, newelTopYFront - 0.32, L.newelFrontZ];
                const pTopMid = [sgn * L.newelCenterX, newelTopYRear - 0.32, L.newelRearZ];
                makeStrutBetween(`iron_handrail_mid_${tag}`, pBotMid, pTopMid, 0.016, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });

                const balusterCount = 4;
                const bossGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
                for (let bi = 1; bi <= balusterCount; bi++) {
                    const t = bi / (balusterCount + 1);
                    const bz = L.newelFrontZ + (L.newelRearZ - L.newelFrontZ) * t;
                    const byTop = (newelTopYFront - 0.08) + (newelTopYRear - newelTopYFront) * t;
                    const byBot = byTop - 0.56;
                    makeStrutBetween(`iron_baluster_${tag}_${bi}`, [sgn * L.newelCenterX, byBot, bz], [sgn * L.newelCenterX, byTop, bz], 0.013, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });

                    const boss = makeMesh(`iron_baluster_boss_${tag}_${bi}`, bossGeo, matBrass);
                    boss.position.set(sgn * L.newelCenterX, (byBot + byTop) * 0.5 + 0.04, bz);
                    animGroup.add(boss);
                }
                bossGeo.dispose();
            }
        }
    } else {
        // Open steps: sleek low beveled curb trim strictly inboard of |x| <= 0.992m
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const curb = markNamedPart(makeMesh(
                `open_side_curb_${tag}`,
                makeRoundedBox(0.068, 0.095, L.tileD - 0.04, 0.010, 1, L.smoothness),
                matTrim
            ));
            curb.position.set(sgn * 0.955, L.basePlinthH + 0.038, 0);
            animGroup.add(curb);
        }
    }

    // 5. Mounted Iron Torch Braziers (Front Left & Right)
    if (hasTorchBraziers) {
        const brazierY = balustradeStyle === 'open_steps' ? (L.stepH + 0.24) : (newelTopYFront + 0.068);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.newelCenterX;
            const bz = L.newelFrontZ;

            if (balustradeStyle === 'open_steps') {
                const pedH = brazierY - L.basePlinthH + 0.02;
                const ped = makeMesh(`brazier_pedestal_${tag}`, makeRoundedBox(0.18, pedH, 0.18, 0.012, 1, L.smoothness), matTrim);
                ped.position.set(bx, L.basePlinthH - 0.02 + pedH * 0.5, bz);
                animGroup.add(ped);
            }

            const bowlBase = markNamedPart(makeMesh(
                `brazier_bowl_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.095, 0.16, 0.014, { segments: 1, smoothness: 2.3, taper: 1.32 })),
                matIron
            ));
            bowlBase.position.set(bx, brazierY + 0.045, bz);
            animGroup.add(bowlBase);

            const rimRing = makeMesh(`brazier_rim_${tag}`, makeRoundedBox(0.205, 0.026, 0.205, 0.006, 1, 2.5), matBrass);
            rimRing.position.set(bx, brazierY + 0.088, bz);
            animGroup.add(rimRing);

            const emberBed = makeMesh(`brazier_ember_${tag}`, makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)), matEmber, false);
            emberBed.scale.set(1.05, 0.55, 1.05);
            emberBed.position.set(bx, brazierY + 0.095, bz);
            animGroup.add(emberBed);

            const flameCore = markNamedPart(makeMesh(`brazier_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.062, 0)), matFlame, false));
            flameCore.scale.set(0.85, 1.65, 0.85);
            flameCore.position.set(bx, brazierY + 0.175, bz);
            animGroup.add(flameCore);
        }
    }

    // 6. Tertiary Masonry Relief Ashlars & Carved Rune Decal
    const ashlarSpecs = [
        [-0.78, L.basePlinthH + 0.22, -0.992, 0.24, 0.13, 0.020],
        [0.76, L.basePlinthH + 0.42, -0.992, 0.22, 0.12, 0.020],
        [-0.74, L.stairH - 0.28, -0.992, 0.20, 0.11, 0.020],
        [0.75, L.stairH - 0.34, -0.992, 0.24, 0.12, 0.020]
    ];
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const [ax, ay, az, aw, ah, ad] = ashlarSpecs[ai];
        if (ay < L.stairH - 0.12) {
            const ash = makeMesh(`rear_ashlar_${ai + 1}`, makeRoundedBox(aw, ah, ad, 0.006, 1, 2.4), matTrim);
            ash.position.set(ax, ay, az);
            animGroup.add(ash);
        }
    }

    if (heroNewelFrontL) {
        mountSurfaceDecal('decal_newel_rune_l', heroNewelFrontL, decalRuneMat, [0.13, 0.13], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    mountSurfaceDecal('decal_rear_keystone_rune', rearKeystone, decalRuneMat, [0.11, 0.11], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Standard Modular 2m Sockets & Analytical OBB Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'prop_small'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'modular_wall'] });

    const slopePitch = Math.atan2(L.stairH, L.runD);
    const rampLen = Math.hypot(L.runD, L.stairH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.04, 1.0 - L.runD * 0.5],
        rot: [slopePitch, 0, 0],
        halfExtents: [L.stepClearW * 0.5, 0.08, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_top_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -1.0 + L.landingD * 0.5],
        halfExtents: [1.0, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    if (hasSideWalls) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_balustrade_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.stringerCenterX, (L.stairH + L.parapetH) * 0.5, 0],
                halfExtents: [L.stringerW * 0.55, (L.stairH + L.parapetH) * 0.5, 1.0],
                layer: 'architecture'
            });
        }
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
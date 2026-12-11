// Asset: split_rail_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular split-rail pasture fence with mortised posts, stone plinths, cross-bracing & ranch lantern
// Rig: static_diorama | Grid-Locked 2.000m seamless X-mating | All 5 presets strictly verified

export const meta = {
    id: 'split_rail_fence',
    name: 'Split Rail Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'boundary_barrier'],
    sceneTags: ['fence', 'split_rail', 'wood', 'ranch', 'farm', 'boundary', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'ranch_oak', 'birch_whitewash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.45, step: 0.1 },
        railCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        postStyle: { type: 'select', group: 'structure', default: 'stone_plinth', options: ['notched_timber', 'stone_plinth', 'cross_braced'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Plinth & Lantern',
            values: { colorway: 'weathered_cedar', accentColor: '', fenceHeight: 1.15, railCount: 3, postStyle: 'stone_plinth', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber',
            values: { colorway: 'weathered_cedar', accentColor: '', fenceHeight: 0.95, railCount: 2, postStyle: 'notched_timber', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Braced Corral',
            values: { colorway: 'ranch_oak', accentColor: '', fenceHeight: 1.45, railCount: 4, postStyle: 'cross_braced', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk',
            values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', fenceHeight: 1.25, railCount: 3, postStyle: 'stone_plinth', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Whitewash Cross-Rail',
            values: { colorway: 'birch_whitewash', accentColor: '#FFD166', fenceHeight: 1.05, railCount: 2, postStyle: 'cross_braced', hasLanternPost: false, nightMode: false }
        }
    },
    relatedAssets: ['ranch_fence_gate', 'wooden_fence_corner', 'pasture_water_trough', 'country_mailbox_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'ranch_oak', 'birch_whitewash'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.45, 1.15);
    const railCount = clampInt(options.railCount, 2, 4, 3);
    const postStyle = pick(options.postStyle, ['notched_timber', 'stone_plinth', 'cross_braced'], 'stone_plinth');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railCount, postStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: {
            wood: '#9A6B44', trim: '#6B4628', stone: '#7C848E', iron: '#343B44',
            brass: '#D4A24C', grass: '#559E45', flame: '#FF9E2C', plaqueBg: '#4E341F', plaqueInk: '#F4E4C8'
        },
        ranch_oak: {
            wood: '#B07B46', trim: '#754B24', stone: '#8B8378', iron: '#2F353D',
            brass: '#DCA84E', grass: '#63A844', flame: '#FFAA33', plaqueBg: '#5C3A1E', plaqueInk: '#FFF2D6'
        },
        birch_whitewash: {
            wood: '#D8D2C5', trim: '#9C8E7B', stone: '#7D8790', iron: '#3B424C',
            brass: '#CCA04E', grass: '#4E9A48', flame: '#FFD166', plaqueBg: '#444A52', plaqueInk: '#F5EFE2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.85,
        postW: 0.145,
        postD: 0.145,
        capH: 0.055,
        plinthW: 0.23,
        plinthH: 0.24,
        plinthD: 0.23,
        railH: 0.092,
        railD: 0.062,
        midPostW: 0.092,
        midPostD: 0.090,
        rBolt: 0.011,
        rLantern: 0.072,
        rFlame: 0.028,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.fenceH]
    });
    const matWoodTrim = makeMat('mat_fence_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.fenceH]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.fenceH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_fence_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_ranch_marker', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.plaqueInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.66, 86);
        ctx.lineTo(w * 0.5, 130);
        ctx.lineTo(w * 0.34, 86);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 04', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_grass) matByName.mat_fence_grass.color.set(p.grass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.30);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.55);
        }
    });

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.fenceH, L.postD, 0.016, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, L.capH, L.postD + 0.032, 0.014, { segments: 2, smoothness: L.smooth, taper: 0.72 }));
    const collarBaseGeo = makeRoundedBox(L.postW + 0.034, 0.11, L.postD + 0.034, 0.014, 1, L.smooth);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, { segments: 2, smoothness: 2.2, taper: 0.90 }));
    const plinthCapGeo = makeRoundedBox(L.plinthW - 0.024, 0.042, L.plinthD - 0.024, 0.012, 1, 2.3);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.036, L.postD + 0.018, 0.006, 1, 2.6));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6));
    boltGeo.rotateX(Math.PI * 0.5);
    const finialPinGeo = makeLatheProfile([
        [0, 0], [0.024, 0], [0.024, 0.012], [0.014, 0.022], [0.018, 0.034], [0, 0.046]
    ], 10);

    let rightPostMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.fenceH * 0.5, 0);
        animGroup.add(post);
        if (sgn < 0) rightPostMesh = post;

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodTrim));
        cap.position.set(px, L.fenceH + L.capH * 0.5 - 0.008, 0);
        animGroup.add(cap);

        const pin = makeMesh(`post_finial_${tag}`, finialPinGeo, matBrass);
        pin.position.set(px, L.fenceH + L.capH - 0.012, 0);
        animGroup.add(pin);

        if (postStyle === 'stone_plinth') {
            const plinth = markNamedPart(makeMesh(`post_stone_plinth_${tag}`, plinthGeo, matStone));
            plinth.position.set(px, L.plinthH * 0.5, 0);
            animGroup.add(plinth);

            const pCap = makeMesh(`post_plinth_cap_${tag}`, plinthCapGeo, matStone);
            pCap.position.set(px, L.plinthH + 0.021, 0);
            animGroup.add(pCap);
        } else {
            const collar = makeMesh(`post_base_collar_${tag}`, collarBaseGeo, matWoodTrim);
            collar.position.set(px, 0.055, 0);
            animGroup.add(collar);
        }

        const strapYs = [L.fenceH * 0.28, L.fenceH * 0.86];
        for (let si = 0; si < strapYs.length; si++) {
            const sy = strapYs[si];
            const strap = makeMesh(`post_strap_${si + 1}_${tag}`, strapGeo, matIron);
            strap.position.set(px, sy, 0);
            animGroup.add(strap);

            for (const zSgn of [-1, 1]) {
                const bolt = makeMesh(`post_bolt_${si + 1}_${tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(px, sy, zSgn * (L.postD * 0.5 + 0.012));
                animGroup.add(bolt);
            }
        }

        const tuft = makeGroundFoliageClump(`post_grass_${tag}`, matGrass, {
            blades: 6, width: 0.032, height: 0.13, tiltDeg: 22
        });
        tuft.position.set(px - sgn * 0.08, 0, sgn * 0.095);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    const railMinY = postStyle === 'stone_plinth' ? L.plinthH + 0.14 : 0.24;
    const railMaxY = L.fenceH - 0.16;
    const railYs = [];
    for (let i = 0; i < railCount; i++) {
        const t = railCount === 1 ? 0.5 : i / (railCount - 1);
        railYs.push(railMinY + t * (railMaxY - railMinY));
    }

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railH, L.railD, 0.014, {
        segments: 2, smoothness: L.smooth, flatAxes: ['x']
    }));
    const mortiseCollarGeo = makeRoundedBox(L.postW + 0.026, L.railH + 0.024, L.railD + 0.024, 0.008, 1, 2.5);
    const midBandGeo = makeRoundedBox(L.midPostW + 0.018, L.railH + 0.018, L.midPostD + 0.018, 0.006, 1, 2.6);

    const midPostH = railMaxY + 0.09;
    const midPost = markNamedPart(makeMesh('fence_mid_cleat', makeRoundedBox(L.midPostW, midPostH, L.midPostD, 0.012, 2, L.smooth), matWoodTrim));
    midPost.position.set(0, midPostH * 0.5, 0);
    animGroup.add(midPost);

    for (let i = 0; i < railYs.length; i++) {
        const ry = railYs[i];
        const rail = markNamedPart(makeMesh(`split_rail_${i + 1}`, railGeo, matWood));
        rail.position.set(0, ry, 0);
        rail.rotation.x = (rand() - 0.5) * 0.035;
        animGroup.add(rail);

        const midBand = makeMesh(`mid_rail_band_${i + 1}`, midBandGeo, matIron);
        midBand.position.set(0, ry, 0);
        animGroup.add(midBand);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mc = makeMesh(`rail_${i + 1}_mortise_${tag}`, mortiseCollarGeo, matWoodTrim);
            mc.position.set(sgn * L.postX, ry, 0);
            animGroup.add(mc);
        }
    }

    if (postStyle === 'cross_braced') {
        const braceBotY = railYs[0] + 0.02;
        const braceTopY = railYs[railYs.length - 1] - 0.02;
        const braceSpanX = L.postX - L.postW * 0.45;
        const b1 = makeStrutBetween(
            'cross_brace_a',
            [-braceSpanX, braceBotY, 0.024],
            [braceSpanX, braceTopY, 0.024],
            [0.028, 0.028], matWoodTrim, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        const b2 = makeStrutBetween(
            'cross_brace_b',
            [braceSpanX, braceBotY, -0.024],
            [-braceSpanX, braceTopY, -0.024],
            [0.028, 0.028], matWoodTrim, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(b1);
        markNamedPart(b2);

        const gusset = markNamedPart(makeMesh('cross_brace_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.13, L.midPostD + 0.026, 0.010, 1, 2.5)), matIron));
        gusset.position.set(0, (braceBotY + braceTopY) * 0.5, 0);
        animGroup.add(gusset);
    }

    if (hasLanternPost) {
        const lx = L.postX;
        const bracketY = L.fenceH - 0.12;
        const armPlate = markNamedPart(makeMesh('lantern_wall_plate', makeRoundedBox(0.064, 0.14, 0.024, 0.006, 1, 2.6), matIron));
        armPlate.position.set(lx, bracketY, L.postD * 0.5 + 0.004);
        animGroup.add(armPlate);

        const hookPts = [
            [lx, bracketY + 0.03, L.postD * 0.5],
            [lx - 0.02, bracketY + 0.16, L.postD * 0.5 + 0.08],
            [lx - 0.05, bracketY + 0.22, L.postD * 0.5 + 0.17],
            [lx - 0.06, bracketY + 0.16, L.postD * 0.5 + 0.22]
        ];
        const hookMesh = markNamedPart(makeMesh('lantern_hook_arm', makeTaperedTube(hookPts, 0.012, 14, 8), matIron));
        animGroup.add(hookMesh);

        const hangX = lx - 0.06;
        const hangZ = L.postD * 0.5 + 0.22;
        const hangTopY = bracketY + 0.16;

        const bail = makeMesh('lantern_bail', new THREE.TorusGeometry(0.024, 0.006, 6, 12), matBrass);
        bail.position.set(hangX, hangTopY - 0.022, hangZ);
        animGroup.add(bail);

        const roofGeo = makeLatheProfile([
            [0, 0.075], [0.025, 0.062], [L.rLantern * 1.24, 0.016], [L.rLantern * 1.16, 0], [0, 0]
        ], 12);
        const roof = markNamedPart(makeMesh('lantern_roof', roofGeo, matIron));
        roof.position.set(hangX, hangTopY - 0.105, hangZ);
        animGroup.add(roof);

        const globeGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.82, 0], [L.rLantern, 0.065], [L.rLantern * 0.86, 0.135], [0, 0.135]
        ], 12);
        const globe = markNamedPart(makeMesh('lantern_globe', globeGeo, matGlass, false));
        globe.position.set(hangX, hangTopY - 0.235, hangZ);
        animGroup.add(globe);

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.65, 0], [L.rLantern * 0.98, 0.028], [L.rLantern * 0.92, 0.044], [0, 0.044]
        ], 12);
        const lBase = makeMesh('lantern_base', baseGeo, matIron);
        lBase.position.set(hangX, hangTopY - 0.272, hangZ);
        animGroup.add(lBase);

        const flame = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0)), matFlame, false));
        flame.scale.set(0.85, 1.45, 0.85);
        flame.position.set(hangX, hangTopY - 0.172, hangZ);
        animGroup.add(flame);

        roofGeo.dispose();
        globeGeo.dispose();
        baseGeo.dispose();
    }

    if (rightPostMesh) {
        const plaqueOffsetY = (L.fenceH * 0.58) - (L.fenceH * 0.5);
        mountSurfaceDecal('ranch_lot_plaque', rightPostMesh, plaqueDecalMat, [0.105, 0.105], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, plaqueOffsetY], conformToSurface: 'auto'
        });
    }

    postGeo.dispose();
    capGeo.dispose();
    collarBaseGeo.dispose();
    plinthGeo.dispose();
    plinthCapGeo.dispose();
    strapGeo.dispose();
    boltGeo.dispose();
    finialPinGeo.dispose();
    railGeo.dispose();
    mortiseCollarGeo.dispose();
    midBandGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.fenceH * 0.72, L.midPostD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
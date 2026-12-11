// Asset: timber_mine_support | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2.0m cave/mine timber support arch with iron gussets, overhead lagging, cribbing, and mine lantern.

export const meta = {
    id: 'timber_mine_support',
    name: 'Timber Mine Support',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'passable_tunnel_arch', 'mine_lighting'],
    sceneTags: ['mine', 'cave', 'timber', 'support', 'tunnel', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'charred_pine', 'ironbark_deep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'standard_knee', options: ['minimal_frame', 'standard_knee', 'heavy_crib'] },
        hasMineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Mine Arch', values: { colorway: 'weathered_oak', accentColor: '', frameHeight: 2.8, braceStyle: 'standard_knee', hasMineLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Timber Frame', values: { colorway: 'weathered_oak', accentColor: '', frameHeight: 2.4, braceStyle: 'minimal_frame', hasMineLantern: false, nightMode: false } },
        grand_max: { label: 'Deep Shaft Heavy Crib', values: { colorway: 'ironbark_deep', accentColor: '', frameHeight: 3.2, braceStyle: 'heavy_crib', hasMineLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Tunnel', values: { colorway: 'charred_pine', accentColor: '#FF9E2C', frameHeight: 3.0, braceStyle: 'heavy_crib', hasMineLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Reinforced Crib Drift', values: { colorway: 'charred_pine', accentColor: '#00E5FF', frameHeight: 2.6, braceStyle: 'heavy_crib', hasMineLantern: false, nightMode: false } }
    },
    relatedAssets: ['mine_cart_rails', 'ore_vein_rock', 'mining_pickaxe_prop', 'mine_tunnel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'charred_pine', 'ironbark_deep'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 2.4, 3.2, 2.8);
    const braceStyle = pick(options.braceStyle, ['minimal_frame', 'standard_knee', 'heavy_crib'], 'standard_knee');
    const hasMineLantern = options.hasMineLantern !== undefined ? Boolean(options.hasMineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameHeight, braceStyle, hasMineLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { wood: '#8F623B', woodDark: '#634124', stone: '#6E747D', iron: '#3A4048', brass: '#CFA049', flame: '#FF9E2C', hazard: '#E5A924' },
        charred_pine: { wood: '#5C4433', woodDark: '#3E2D22', stone: '#545A63', iron: '#2D3239', brass: '#B88940', flame: '#FF9E2C', hazard: '#D98A1C' },
        ironbark_deep: { wood: '#754B34', woodDark: '#4D3020', stone: '#61666F', iron: '#353C45', brass: '#D6A852', flame: '#FFB347', hazard: '#E09F1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const isHeavyCrib = braceStyle === 'heavy_crib';
    const isMinimal = braceStyle === 'minimal_frame';

    const L = strictLayout({
        spanW: 2.0,
        frameH: frameHeight,
        postW: 0.24,
        postD: 0.26,
        postX: 0.84,
        plinthH: 0.28,
        plinthW: 0.31,
        plinthD: 0.34,
        capH: 0.24,
        capD: 0.28,
        laggingH: 0.065,
        laggingD: 0.56,
        cribAddH: isHeavyCrib ? 0.14 : 0.0,
        capTopY: frameHeight - 0.065 - (isHeavyCrib ? 0.14 : 0.0),
        capBotY: frameHeight - 0.065 - (isHeavyCrib ? 0.14 : 0.0) - 0.24,
        kneeDropY: isMinimal ? 0.44 : 0.58,
        kneeSpanX: isMinimal ? 0.38 : 0.50,
        rBolt: 0.018,
        rLantern: 0.072
    });

    const matWood = makeMat('mat_mine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.frameH]
    });
    const matWoodDark = makeMat('mat_mine_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.frameH]
    });
    const matStone = makeMat('mat_mine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.frameH]
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matFlame = makeMat('mat_mine_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_mine_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#24272B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D2024';
        ctx.fillRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx.beginPath();
            ctx.moveTo(sx, 22);
            ctx.lineTo(sx + 24, 22);
            ctx.lineTo(sx - 8, 66);
            ctx.lineTo(sx - 32, 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT B-04', w * 0.5, h * 0.52, w - 72);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('TIMBER SUPPORT', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_mine_wood) matByName.mat_mine_wood.color.set(p.wood);
        if (matByName.mat_mine_wood_dark) matByName.mat_mine_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mine_stone) matByName.mat_mine_stone.color.set(p.stone);
        if (matByName.mat_mine_iron) matByName.mat_mine_iron.color.set(p.iron);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_mine_flame) {
            matByName.mat_mine_flame.color.set(f);
            setDayEmissive(matByName.mat_mine_flame, f, 0.32);
            setNightEmissive(matByName.mat_mine_flame, f, 1.65);
        }
    });

    // 1. Primary Structure: Stone Plinths, Timber Posts, and 2.000m Grid-Locked Cap Beam
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020, { segments: 2, smoothness: smooth, taper: 0.90 }));
    const collarGeo = makeRoundedBox(L.plinthW - 0.036, 0.06, L.plinthD - 0.036, 0.012, 1, smooth);
    const postH = L.capBotY - L.plinthH + 0.04;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018, 2, smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.14, L.postD + 0.032, 0.010, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);

    const leftColNodes = [];
    const rightColNodes = [];
    let postLeftMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinth = markNamedPart(makeMesh(`plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const collar = makeMesh(`plinth_collar_${tag}`, collarGeo, matStone);
        collar.position.set(px, L.plinthH + 0.018, 0);
        animGroup.add(collar);

        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.plinthH - 0.02 + postH * 0.5, 0);
        animGroup.add(post);
        if (sgn > 0) postLeftMesh = post;

        const shoe = markNamedPart(makeMesh(`iron_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(px, L.plinthH + 0.09, 0);
        animGroup.add(shoe);

        for (const zSgn of [-1, 1]) {
            const shoeBolt = makeMesh(`shoe_bolt_${tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            shoeBolt.rotation.x = Math.PI * 0.5;
            shoeBolt.position.set(px, L.plinthH + 0.09, zSgn * (L.postD * 0.5 + 0.018));
            animGroup.add(shoeBolt);
        }

        // Ground rubble chunks tucked inboard of |x| <= 0.992m
        const rockGeo = makeFaceted(makeSmoothBlob(0.11, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.4, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.05, seed: sgn > 0 ? 17 : 31 }));
        const rock = makeMesh(`base_rubble_${tag}`, rockGeo, matStone);
        rock.position.set(sgn * (L.postX - 0.16), 0.055, sgn * 0.14);
        rock.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(rock);
        rockGeo.dispose();

        if (sgn > 0) leftColNodes.push(plinth, post);
        else rightColNodes.push(plinth, post);
    }
    plinthGeo.dispose();
    collarGeo.dispose();
    postGeo.dispose();
    shoeGeo.dispose();

    // Horizontal Cap Beam: strictly 2.000m wide with flatAxes: ['x'] for seamless modular tiling
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.capH, L.capD, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'] }));
    const capBeam = markNamedPart(makeMesh('cap_beam_main', capGeo, matWood));
    capBeam.position.set(0, L.capBotY + L.capH * 0.5, 0);
    animGroup.add(capBeam);
    capGeo.dispose();

    // 2. Diagonal Knee Braces & Forged Iron Gusset Brackets (Front & Back)
    const gussetPts = [
        [-0.14, -0.22],
        [0.14, -0.22],
        [0.14, 0.04],
        [0.34, 0.04],
        [0.34, 0.22],
        [-0.14, 0.22]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026, 0.005, { axis: 'z', cornerRadius: 0.012, bevelSegments: 1 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const brace = markNamedPart(makeStrutBetween(
            `knee_brace_${tag}`,
            [px - sgn * (L.postW * 0.35), L.capBotY - L.kneeDropY, 0],
            [px - sgn * L.kneeSpanX, L.capBotY + 0.02, 0],
            [0.088, 0.088],
            matWoodDark,
            { embed: 0.032, radialSeg: 8, parent: animGroup }
        ));
        if (sgn > 0) leftColNodes.push(brace);
        else rightColNodes.push(brace);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const gusset = makeMesh(`iron_gusset_${tag}_${zTag}`, gussetGeo, matIron);
            gusset.position.set(px, L.capBotY + 0.02, zSgn * (L.capD * 0.5 + 0.014));
            if (sgn > 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);

            const bOffsets = [[0, -0.14], [-sgn * 0.22, 0.13], [0, 0.13]];
            for (let bi = 0; bi < bOffsets.length; bi++) {
                const bolt = makeMesh(`gusset_bolt_${tag}_${zTag}_${bi + 1}`, boltGeo, matBrass);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(px + bOffsets[bi][0], L.capBotY + 0.02 + bOffsets[bi][1], zSgn * (L.capD * 0.5 + 0.028));
                animGroup.add(bolt);
            }
        }
    }
    gussetGeo.dispose();

    // 3. Overhead Roof Lagging Planks & Tightening Wedges (Strictly inboard |x| <= 0.992m)
    const laggingCount = isMinimal ? 3 : (isHeavyCrib ? 5 : 4);
    const laggingW = 0.26;
    const laggingGeo = makeRoundedBox(laggingW, L.laggingH, L.laggingD, 0.010, 1, smooth);
    const topNodes = [capBeam];

    for (let i = 0; i < laggingCount; i++) {
        const t = laggingCount > 1 ? i / (laggingCount - 1) : 0.5;
        const lx = -0.82 + t * 1.64;
        const plank = makeMesh(`lagging_plank_${i + 1}`, laggingGeo, i % 2 === 0 ? matWoodDark : matWood);
        plank.position.set(lx, L.capTopY + L.laggingH * 0.5 - 0.008, (rand() - 0.5) * 0.03);
        plank.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(plank);
        topNodes.push(plank);
    }
    laggingGeo.dispose();

    const wedgeGeo = makeBeveledExtrude([[-0.08, -0.02], [0.08, -0.02], [0.06, 0.024], [-0.08, 0.012]], 0.12, 0.004, { axis: 'z', cornerRadius: 0.004 });
    for (const sgn of [-1, 1]) {
        const wedge = makeMesh(`timber_wedge_${sgn > 0 ? 'l' : 'r'}`, wedgeGeo, matWoodDark);
        wedge.position.set(sgn * 0.54, L.capTopY + 0.012, 0);
        if (sgn < 0) wedge.rotation.y = Math.PI;
        animGroup.add(wedge);
    }
    wedgeGeo.dispose();

    // 4. Structure Variation: Heavy Cribbing & Side Wall Lagging Planks
    if (isHeavyCrib) {
        const cribCrossGeo = makeRoundedBox(1.88, 0.075, 0.11, 0.010, 1, smooth);
        for (const [ci, cz] of [[1, -0.18], [2, 0.18]]) {
            const cribBar = markNamedPart(makeMesh(`crib_upper_beam_${ci}`, cribCrossGeo, matWood));
            cribBar.position.set(0, L.capTopY + L.laggingH + 0.032, cz);
            animGroup.add(cribBar);
            topNodes.push(cribBar);
        }
        cribCrossGeo.dispose();

        const cribBlockGeo = makeRoundedBox(0.14, 0.072, 0.44, 0.010, 1, smooth);
        for (const [bi, bx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const blk = makeMesh(`crib_chock_${bi}`, cribBlockGeo, matWoodDark);
            blk.position.set(bx, L.capTopY + L.laggingH + 0.095, 0);
            animGroup.add(blk);
            topNodes.push(blk);
        }
        cribBlockGeo.dispose();

        const sideLagGeo = makeRoundedBox(0.052, 0.18, 0.48, 0.008, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let row = 0; row < 3; row++) {
                const ry = L.plinthH + 0.42 + row * 0.56;
                if (ry > L.capBotY - 0.24) continue;
                const slat = makeMesh(`side_lagging_${tag}_${row + 1}`, sideLagGeo, row % 2 === 0 ? matWoodDark : matWood);
                slat.position.set(sgn * (L.postX + L.postW * 0.5 + 0.018), ry, (rand() - 0.5) * 0.02);
                animGroup.add(slat);
            }
        }
        sideLagGeo.dispose();
    } else if (!isMinimal) {
        // Standard knee: mid-height iron tie-bands on posts
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.068, L.postD + 0.026, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const band = makeMesh(`post_iron_band_${sgn > 0 ? 'l' : 'r'}`, bandGeo, matIron);
            band.position.set(sgn * L.postX, L.plinthH + postH * 0.48, 0);
            animGroup.add(band);
        }
        bandGeo.dispose();
    }

    // 5. Tertiary Focal Detail: Mine Shaft Caution Plaque (Left Post Front Face)
    if (postLeftMesh) {
        const plaqueFrame = makeMesh('sign_plaque_frame', makeRoundedBox(0.22, 0.13, 0.022, 0.006, 1, 2.6), matIron);
        plaqueFrame.position.set(L.postX, Math.min(1.52, L.capBotY - 0.42), L.postD * 0.5 + 0.008);
        animGroup.add(plaqueFrame);
        mountSurfaceDecal('sign_plaque_decal', plaqueFrame, matSignDecal, [0.20, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 6. Optional Hero Asymmetry: Hanging Brass & Iron Mine Lantern (Right Post Inner-Front)
    if (hasMineLantern) {
        const hookY = Math.min(2.02, L.capBotY - 0.24);
        const hookX = -L.postX + L.postW * 0.5;
        const lanX = hookX + 0.22;
        const lanTopY = hookY - 0.12;

        const wallPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.026, 0.18, 0.09, 0.006, 1, 2.6), matIron);
        wallPlate.position.set(hookX + 0.006, hookY, 0.04);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_arm_top', [hookX - 0.01, hookY + 0.04, 0.04], [lanX, hookY + 0.04, 0.04], [0.014, 0.012], matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [hookX - 0.01, hookY - 0.06, 0.04], [hookX + 0.14, hookY + 0.04, 0.04], [0.011, 0.011], matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });

        const chainRingGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 10);
        for (let ci = 0; ci < 3; ci++) {
            const link = makeMesh(`lantern_chain_${ci + 1}`, chainRingGeo, matIron);
            link.position.set(lanX, hookY + 0.012 - ci * 0.036, 0.04);
            link.rotation.y = (ci % 2) * (Math.PI * 0.5);
            animGroup.add(link);
        }
        chainRingGeo.dispose();

        const capLathe = makeLatheProfile([
            [0.0, 0.065], [0.018, 0.062], [0.036, 0.042], [0.088, 0.014],
            [0.092, 0.0], [0.068, -0.008], [0.0, -0.008]
        ], 14);
        const lanCap = markNamedPart(makeMesh('lantern_brass_cap', capLathe, matBrass));
        lanCap.position.set(lanX, lanTopY, 0.04);
        animGroup.add(lanCap);
        capLathe.dispose();

        const baseLathe = makeLatheProfile([
            [0.0, 0.018], [0.068, 0.018], [0.084, 0.0], [0.082, -0.048],
            [0.064, -0.062], [0.0, -0.062]
        ], 14);
        const lanBase = markNamedPart(makeMesh('lantern_oil_base', baseLathe, matBrass));
        lanBase.position.set(lanX, lanTopY - 0.165, 0.04);
        animGroup.add(lanBase);
        baseLathe.dispose();

        const globeLathe = makeLatheProfile([
            [0.0, 0.075], [0.056, 0.075], [L.rLantern, 0.028], [L.rLantern, -0.028],
            [0.056, -0.075], [0.0, -0.075]
        ], 14);
        const lanGlobe = markNamedPart(makeMesh('lantern_glass_globe', globeLathe, matGlass, false));
        lanGlobe.position.set(lanX, lanTopY - 0.082, 0.04);
        animGroup.add(lanGlobe);
        globeLathe.dispose();

        const flameGeo = makeFaceted(makeSmoothBlob(0.028, { wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.0, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 7 }));
        const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
        lanFlame.position.set(lanX, lanTopY - 0.088, 0.04);
        animGroup.add(lanFlame);
        flameGeo.dispose();

        for (let guardIdx = 0; guardIdx < 4; guardIdx++) {
            const ang = (guardIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gx = lanX + Math.cos(ang) * (L.rLantern + 0.008);
            const gz = 0.04 + Math.sin(ang) * (L.rLantern + 0.008);
            makeStrutBetween(
                `lantern_guard_${guardIdx + 1}`,
                [gx, lanTopY - 0.004, gz],
                [gx, lanTopY - 0.162, gz],
                [0.005, 0.005],
                matIron,
                { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }
    boltGeo.dispose();

    // 7. Standard 2m Modular Snap Sockets & Passable Arch Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.postX, 1.55, L.postD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(leftColNodes, { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColNodes, { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topNodes, { name: 'col_cap_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
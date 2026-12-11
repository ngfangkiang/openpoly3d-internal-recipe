// Asset: modular_wooden_beam | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Timber Post-and-Beam Module with Optional Truss, Iron Hardware & Lantern
// Static Diorama Rig | Seamless X=±1.000m Mating Faces | World-Height Continuous AO

export const meta = {
    id: 'modular_wooden_beam',
    name: 'Modular Wooden Beam',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_beam', 'stackable_timber'],
    sceneTags: ['modular', 'wooden', 'beam', 'timber', 'building', 'architecture', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_pine', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'knee_braces', options: ['knee_braces', 'double_truss', 'clean_lintel'] },
        hasIronHardware: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Knee-Brace Beam', values: { colorway: 'warm_oak', accentColor: '', beamHeight: 2.8, braceStyle: 'knee_braces', hasIronHardware: true, nightMode: false } },
        compact_min: { label: 'Low Clean Pine Lintel', values: { colorway: 'aged_pine', accentColor: '', beamHeight: 2.4, braceStyle: 'clean_lintel', hasIronHardware: false, nightMode: false } },
        grand_max: { label: 'Tall Double-Truss Frame', values: { colorway: 'warm_oak', accentColor: '', beamHeight: 3.2, braceStyle: 'double_truss', hasIronHardware: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Cedar Beam', values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', beamHeight: 3.0, braceStyle: 'knee_braces', hasIronHardware: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Cedar Truss', values: { colorway: 'charred_cedar', accentColor: '#00E5FF', beamHeight: 2.6, braceStyle: 'double_truss', hasIronHardware: false, nightMode: false } }
    },
    relatedAssets: ['modular_timber_wall', 'modular_wooden_floor', 'modular_timber_stairs', 'modular_stone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_pine', 'charred_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamHeight = clamp(options.beamHeight, 2.4, 3.2, 2.8);
    const braceStyle = pick(options.braceStyle, ['knee_braces', 'double_truss', 'clean_lintel'], 'knee_braces');
    const hasIronHardware = options.hasIronHardware !== undefined ? Boolean(options.hasIronHardware) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, beamHeight, braceStyle, hasIronHardware, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
        aged_pine: { wood: '#B68D5B', woodDark: '#7F5D37', stone: '#8B9096', iron: '#434B54', brass: '#C89B4B', flame: '#FF9E2C' },
        charred_cedar: { wood: '#5C4332', woodDark: '#3E2C20', stone: '#5E6570', iron: '#2B3038', brass: '#C49142', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        spanW: 2.0,
        beamTopY: beamHeight,
        beamH: 0.28,
        beamD: 0.28,
        beamBottomY: beamHeight - 0.28,
        beamCenterY: beamHeight - 0.14,
        capH: 0.055,
        capD: 0.33,
        plinthW: 0.28,
        plinthH: 0.22,
        plinthD: 0.34,
        postW: 0.22,
        postD: 0.24,
        postCenterX: 0.85,
        joistW: 0.13,
        joistH: 0.11,
        joistD: 0.44,
        collarY: beamHeight - 0.84,
        collarH: 0.16,
        collarD: 0.18,
        rPeg: 0.018,
        rRivet: 0.014,
        rLantern: 0.085
    });

    const aoRange = [0, L.beamTopY + L.capH];
    const matWood = makeMat('mat_beam_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_beam_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matStone = makeMat('mat_beam_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matIron = makeMat('mat_beam_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: aoRange
    });
    const matBrass = makeMat('mat_beam_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_beam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_beam_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_beam_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2514';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.68, h * 0.62);
        ctx.lineTo(w * 0.32, h * 0.62);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#3B2514';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD 2M', w * 0.5, h * 0.78, w - 64);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.04, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
        if (matByName.mat_beam_wood_dark) matByName.mat_beam_wood_dark.color.set(p.woodDark);
        if (matByName.mat_beam_stone) matByName.mat_beam_stone.color.set(p.stone);
        if (matByName.mat_beam_iron) matByName.mat_beam_iron.color.set(p.iron);
        if (matByName.mat_beam_brass) matByName.mat_beam_brass.color.set(p.brass);
        if (matByName.mat_beam_flame) {
            matByName.mat_beam_flame.color.set(f);
            setDayEmissive(matByName.mat_beam_flame, f, 0.30);
            setNightEmissive(matByName.mat_beam_flame, f, 1.65);
        }
    });

    // Primary 2.000m Horizontal Timber Beam (flat X mating faces for seamless 2m tiling)
    const mainBeamGeo = makeRoundedBox(L.spanW, L.beamH, L.beamD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const mainBeam = markNamedPart(makeMesh('beam_main_lintel', mainBeamGeo, matWood));
    mainBeam.position.set(0, L.beamCenterY, 0);
    animGroup.add(mainBeam);
    mainBeamGeo.dispose();

    // Upper Cap Timber Plank (flat X mating faces, stepped wider in Z)
    const topCapGeo = makeRoundedBox(L.spanW, L.capH, L.capD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const topCap = markNamedPart(makeMesh('beam_top_cap', topCapGeo, matWoodDark));
    topCap.position.set(0, L.beamTopY + L.capH * 0.5 - 0.012, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    // Front & Back Relief Chamfer Moldings (strictly inset from X=±1.000)
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.052, 0.036, 0.008, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const flange = makeMesh(`beam_flange_${tag}`, flangeGeo, matWoodDark);
        flange.position.set(0, L.beamBottomY + 0.044, sgn * (L.beamD * 0.5 + 0.008));
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Transverse Roof Joist Tails seated on top of the main lintel (top-down & back-3/4 detail)
    const joistGeo = makeRoundedBox(L.joistW, L.joistH, L.joistD, 0.012, 2, smooth);
    for (const [ji, jx] of [-0.62, 0, 0.62].entries()) {
        const joist = markNamedPart(makeMesh(`beam_joist_tail_${ji + 1}`, joistGeo, matWoodDark));
        joist.position.set(jx, L.beamTopY + L.capH * 0.5 + L.joistH * 0.5 - 0.018, 0);
        joist.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // Twin Vertical Support Posts, Stone Plinths, Corbel Capitals & Mortise Tenon Plates
    const postH = L.beamBottomY - L.plinthH + 0.04;
    const postCenterY = L.plinthH + (L.beamBottomY - L.plinthH) * 0.5;
    const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, smooth);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016, 2, smooth));
    const plinthCollarGeo = makeRoundedBox(L.postW + 0.036, 0.048, L.postD + 0.036, 0.010, 1, smooth);
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048, 0.10, L.postD + 0.056, 0.012, 2, smooth));
    const tenonGeo = makeRoundedBox(0.08, 0.09, L.beamD + 0.044, 0.008, 1, smooth);
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.beamD + 0.052, 8);
    pegGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postCenterX;

        const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const collar = makeMesh(`post_plinth_collar_${tag}`, plinthCollarGeo, matWoodDark);
        collar.position.set(px, L.plinthH + 0.016, 0);
        animGroup.add(collar);

        const post = markNamedPart(makeMesh(`beam_post_${tag}`, postGeo, matWood));
        post.position.set(px, postCenterY, 0);
        post.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(post);

        const capital = markNamedPart(makeMesh(`post_capital_${tag}`, capitalGeo, matWoodDark));
        capital.position.set(px, L.beamBottomY - 0.042, 0);
        animGroup.add(capital);

        const tenon = makeMesh(`mortise_tenon_${tag}`, tenonGeo, matWoodDark);
        tenon.position.set(px, L.beamCenterY, 0);
        animGroup.add(tenon);

        for (const [pi, dy] of [-0.055, 0.055].entries()) {
            const peg = makeMesh(`wood_peg_${tag}_${pi + 1}`, pegGeo, matWoodDark);
            peg.position.set(px - sgn * 0.045, L.beamCenterY + dy, 0);
            animGroup.add(peg);
        }
    }
    postGeo.dispose();
    plinthGeo.dispose();
    plinthCollarGeo.dispose();
    capitalGeo.dispose();
    tenonGeo.dispose();
    pegGeo.dispose();

    // Structural Bracing Variants (braceStyle: knee_braces | double_truss | clean_lintel)
    if (braceStyle === 'knee_braces') {
        const pegSmallGeo = new THREE.CylinderGeometry(L.rPeg * 0.85, L.rPeg * 0.85, 0.19, 8);
        pegSmallGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pA = [sgn * (L.postCenterX - L.postW * 0.35), L.beamBottomY - 0.56, 0];
            const pB = [sgn * (L.postCenterX - 0.54), L.beamBottomY + 0.02, 0];
            const brace = markNamedPart(makeStrutBetween(`knee_brace_${tag}`, pA, pB, 0.072, matWoodDark, { embed: 0.03, radialSeg: 8 }));
            animGroup.add(brace);

            const pegBot = makeMesh(`brace_peg_bot_${tag}`, pegSmallGeo, matWood);
            pegBot.position.set(sgn * (L.postCenterX - 0.12), L.beamBottomY - 0.48, 0);
            const pegTop = makeMesh(`brace_peg_top_${tag}`, pegSmallGeo, matWood);
            pegTop.position.set(sgn * (L.postCenterX - 0.46), L.beamBottomY - 0.06, 0);
            animGroup.add(pegBot, pegTop);
        }
        pegSmallGeo.dispose();
    } else if (braceStyle === 'double_truss') {
        const innerSpan = (L.postCenterX - L.postW * 0.5) * 2 + 0.05;
        const collarBeamGeo = makeRoundedBox(innerSpan, L.collarH, L.collarD, 0.012, 2, smooth);
        const collarBeam = markNamedPart(makeMesh('truss_collar_beam', collarBeamGeo, matWood));
        collarBeam.position.set(0, L.collarY, 0);
        animGroup.add(collarBeam);
        collarBeamGeo.dispose();

        const kingH = L.beamBottomY - L.collarY + 0.04;
        const kingGeo = makeRoundedBox(0.16, kingH, 0.20, 0.012, 2, smooth);
        const kingPost = markNamedPart(makeMesh('truss_king_post', kingGeo, matWoodDark));
        kingPost.position.set(0, L.collarY + (L.beamBottomY - L.collarY) * 0.5, 0);
        animGroup.add(kingPost);
        kingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strut = markNamedPart(makeStrutBetween(
                `truss_web_strut_${tag}`,
                [sgn * 0.06, L.collarY + 0.04, 0],
                [sgn * 0.62, L.beamBottomY + 0.02, 0],
                0.056, matWoodDark, { embed: 0.03, radialSeg: 8 }
            ));
            animGroup.add(strut);

            const subBrace = makeStrutBetween(
                `truss_lower_brace_${tag}`,
                [sgn * (L.postCenterX - 0.08), L.collarY - 0.34, 0],
                [sgn * (L.postCenterX - 0.42), L.collarY, 0],
                0.052, matWoodDark, { embed: 0.025, radialSeg: 8 }
            );
            animGroup.add(subBrace);
        }
    }

    // Optional Forged Iron Hardware Bands, Chunky Rivets & Hanging Artisan Lantern
    if (hasIronHardware) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.beamH + 0.024, L.beamD + 0.024, 0.008, 1, 2.6));
        const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.072, L.postD + 0.026, 0.008, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.018, 8);
        rivetGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.56;
            const band = markNamedPart(makeMesh(`iron_beam_strap_${tag}`, bandGeo, matIron));
            band.position.set(bx, L.beamCenterY, 0);
            animGroup.add(band);

            const pBand = makeMesh(`iron_post_band_${tag}`, postBandGeo, matIron);
            pBand.position.set(sgn * L.postCenterX, L.plinthH + 0.42, 0);
            animGroup.add(pBand);

            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                for (const [ri, ry] of [-0.07, 0.07].entries()) {
                    const rivet = makeMesh(`iron_rivet_${tag}_${zTag}_${ri + 1}`, rivetGeo, matBrass);
                    rivet.position.set(bx, L.beamCenterY + ry, zSgn * (L.beamD * 0.5 + 0.016));
                    animGroup.add(rivet);
                }
            }
        }
        bandGeo.dispose();
        postBandGeo.dispose();
        rivetGeo.dispose();

        // Hanging Wrought-Iron Hook & Lantern mounted off-center (subtle hero asymmetry)
        const lx = 0.28;
        const hookAnchorY = braceStyle === 'double_truss' ? L.collarY - L.collarH * 0.5 : L.beamBottomY;
        const hookStem = makeMesh('lantern_hook_stem', makeRoundedBox(0.032, 0.14, 0.032, 0.006, 1, 2.5), matIron);
        hookStem.position.set(lx, hookAnchorY - 0.05, 0);
        animGroup.add(hookStem);

        const lanternTopY = hookAnchorY - 0.12;
        const capGeo = makeLatheProfile([
            [0, 0.07], [0.025, 0.065], [0.088, 0.018], [0.105, 0], [0, 0]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanternCap.position.set(lx, lanternTopY - 0.07, 0);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0.15], [L.rLantern * 0.88, 0.15], [L.rLantern, 0.075], [L.rLantern * 0.78, 0], [0, 0]
        ], 10);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, lanternTopY - 0.215, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
        lanternFlame.position.set(lx, lanternTopY - 0.145, 0);
        animGroup.add(lanternFlame);
        flameGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0.038], [0.082, 0.038], [0.064, 0.012], [0.018, 0], [0, 0]
        ], 10);
        const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
        lanternBase.position.set(lx, lanternTopY - 0.252, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();
    }

    // Carpenter's Guild Stamp Decal on front face of the main lintel
    mountSurfaceDecal('beam_guild_decal', mainBeam, matGuildDecal, [0.24, 0.18], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.28, 0], conformToSurface: 'auto'
    });

    // Standard Modular 2m Snap & Stack Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.beamTopY + L.capH - 0.012, 0], [0, 0, 0], { accepts: ['prop_small'] });

    // Analytical Physics Colliders (walkable archway between posts)
    addCollider({
        name: 'col_beam_lintel', type: 'box', parentNode: animGroup,
        center: [0, L.beamCenterY + 0.02, 0],
        halfExtents: [L.spanW * 0.5, (L.beamH + L.capH) * 0.5, L.capD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_post_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.postCenterX, L.beamBottomY * 0.5, 0],
            halfExtents: [L.plinthW * 0.5, L.beamBottomY * 0.5, L.plinthD * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
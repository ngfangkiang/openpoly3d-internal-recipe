// Asset: arena_wood_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arena_wood_fence',
    name: 'Arena Wood Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arena_barrier', 'tiling_fence'],
    sceneTags: ['arena', 'fence', 'wood', 'palisade', 'gladiator', 'modular', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gladiator_oak', options: ['gladiator_oak', 'weathered_pine', 'ironwood_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spiked_iron', options: ['spiked_iron', 'flat_cap', 'banner_pennant'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spiked Oak Palisade', values: { colorway: 'gladiator_oak', accentColor: '', fenceHeight: 1.6, picketCount: 5, topTrimStyle: 'spiked_iron', nightMode: false } },
        compact_min: { label: 'Low Capped Pine Fence', values: { colorway: 'weathered_pine', accentColor: '', fenceHeight: 1.2, picketCount: 4, topTrimStyle: 'flat_cap', nightMode: false } },
        grand_max: { label: 'Tall Ironwood Barrier', values: { colorway: 'ironwood_crimson', accentColor: '', fenceHeight: 2.0, picketCount: 7, topTrimStyle: 'spiked_iron', nightMode: false } },
        night_or_state: { label: 'Lit Arena Night', values: { colorway: 'gladiator_oak', accentColor: '#FF9E2C', fenceHeight: 1.6, picketCount: 6, topTrimStyle: 'banner_pennant', nightMode: true } },
        alt_silhouette: { label: 'Crimson Pennant Fence', values: { colorway: 'ironwood_crimson', accentColor: '#C93B4B', fenceHeight: 1.8, picketCount: 5, topTrimStyle: 'banner_pennant', nightMode: false } }
    },
    relatedAssets: ['arena_wood_gate', 'arena_corner_post', 'arena_weapon_rack', 'arena_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gladiator_oak', 'weathered_pine', 'ironwood_crimson'], 'gladiator_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.2, 2.0, 1.6);
    const picketCount = clampInt(options.picketCount, 4, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['spiked_iron', 'flat_cap', 'banner_pennant'], 'spiked_iron');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gladiator_oak: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', ember: '#FF9E2C' },
        weathered_pine: { wood: '#B48D61', woodDark: '#7C5D3B', stone: '#868A8F', iron: '#434A54', brass: '#C79B52', cloth: '#2F6FD6', ember: '#FF9E2C' },
        ironwood_crimson: { wood: '#704932', woodDark: '#4D301E', stone: '#636B76', iron: '#2F353D', brass: '#D8A648', cloth: '#A82838', ember: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.12,
        curbD: 0.24,
        postX: 0.875,
        postW: 0.17,
        postD: 0.20,
        postH: fenceHeight + 0.08,
        plinthH: 0.10,
        plinthW: 0.22,
        capW: 0.215,
        capH: 0.09,
        railH: 0.105,
        railD: 0.052,
        railZ: 0.046,
        railLowY: 0.36,
        railHighY: fenceHeight - 0.34,
        picketD: 0.064,
        picketCount,
        innerSpan: 1.54,
        rShield: 0.155
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoYRange: [0, L.postH + L.capH]
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.postH + L.capH]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.postH + L.capH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_fence_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_fence_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_arena_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.72);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.moveTo(w * 0.72, h * 0.72);
        ctx.lineTo(w * 0.28, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
        const cHex = rHex(applied.accentColor, p.cloth);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_cloth) matByName.mat_fence_cloth.color.set(cHex);
        if (matByName.mat_fence_ember) {
            matByName.mat_fence_ember.color.set(eHex);
            setDayEmissive(matByName.mat_fence_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_fence_ember, eHex, 1.55);
        }
    });

    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_stone_curb', curbGeo, matStone));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.curbH + 0.02, L.postD, 0.018, 2, smooth));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.014, 1, smooth, 0.90));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.016, 2, smooth, 0.70));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.056, L.postD + 0.024, 0.008, 1, 2.8));
    const rivetGeo = new THREE.CylinderGeometry(0.015, 0.017, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const spikeProfile = [
        [0, 0], [0.024, 0], [0.024, 0.022], [0.018, 0.036], [0.004, 0.145], [0, 0.158]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikeProfile, 8));
    const studGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.042, 0.022], [0.024, 0.044], [0, 0.050]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.curbH + (L.postH - L.curbH) * 0.5 - 0.01, 0);
        animGroup.add(post);

        const plinth = makeMesh(`post_plinth_${tag}`, plinthGeo, matStone);
        plinth.position.set(px, L.curbH + L.plinthH * 0.5 - 0.008, 0);
        animGroup.add(plinth);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWood));
        cap.position.set(px, L.postH + L.capH * 0.5 - 0.012, 0);
        animGroup.add(cap);

        for (const [bi, by] of [['bot', L.railLowY], ['top', L.railHighY]]) {
            const band = makeMesh(`post_band_${bi}_${tag}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            for (const fz of [-1, 1]) {
                const rv = makeMesh(`post_rivet_${bi}_${tag}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rv.position.set(px, by, fz * (L.postD * 0.5 + 0.014));
                animGroup.add(rv);
            }
        }

        if (topTrimStyle === 'spiked_iron') {
            const finial = makeMesh(`post_finial_${tag}`, finialGeo, matIron);
            finial.position.set(px, L.postH + L.capH - 0.022, 0);
            animGroup.add(finial);
        } else if (topTrimStyle === 'flat_cap') {
            const stud = makeMesh(`post_stud_${tag}`, studGeo, matBrass);
            stud.position.set(px, L.postH + L.capH - 0.018, 0);
            animGroup.add(stud);
        }

        const sconceY = Math.min(L.postH - 0.24, L.railHighY + 0.06);
        const sconceArm = makeMesh(`sconce_arm_${tag}`, makeRoundedBox(0.044, 0.044, 0.13, 0.008, 1, 2.6), matIron);
        sconceArm.position.set(px, sconceY, L.postD * 0.5 + 0.052);
        const sconceCage = makeMesh(`sconce_cage_${tag}`, makeRoundedBox(0.095, 0.135, 0.095, 0.014, 1, 2.6), matIron);
        sconceCage.position.set(px, sconceY + 0.072, L.postD * 0.5 + 0.098);
        const emberCore = makeMesh(`sconce_ember_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matEmber, false);
        emberCore.position.set(px, sconceY + 0.078, L.postD * 0.5 + 0.098);
        animGroup.add(sconceArm, sconceCage, emberCore);
    }
    postGeo.dispose();
    plinthGeo.dispose();
    capGeo.dispose();
    bandGeo.dispose();
    studGeo.dispose();

    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const [ryTag, ry] of [['lower', L.railLowY], ['upper', L.railHighY]]) {
        for (const [rzTag, rzSgn] of [['f', 1], ['b', -1]]) {
            const rail = markNamedPart(makeMesh(`fence_rail_${ryTag}_${rzTag}`, railGeo, matWoodDark));
            rail.position.set(0, ry, rzSgn * L.railZ);
            animGroup.add(rail);
        }
    }
    railGeo.dispose();

    const picketGap = 0.034;
    const picketW = Math.min(0.24, (L.innerSpan - picketGap * (L.picketCount + 1)) / L.picketCount);
    const picketBodyH = L.fenceH - L.curbH - 0.02;
    const tipDrop = topTrimStyle === 'flat_cap' ? 0.015 : 0.13;
    const hw = picketW * 0.5;
    const picketPts = [
        [-hw, 0], [hw, 0], [hw, picketBodyH - tipDrop], [0, picketBodyH], [-hw, picketBodyH - tipDrop]
    ];
    const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketPts, L.picketD, 0.008, { axis: 'z', cornerRadius: 0.008 }));

    for (let i = 0; i < L.picketCount; i++) {
        const u = L.picketCount === 1 ? 0 : (i / (L.picketCount - 1)) - 0.5;
        const px = u * (L.innerSpan - picketW - 0.04);
        const hJitter = (rand() - 0.5) * 0.035;
        const tiltZ = (rand() - 0.5) * 0.045;
        const pMesh = markNamedPart(makeMesh(`fence_picket_${i + 1}`, picketGeo, i % 2 === 0 ? matWood : matWoodDark));
        pMesh.position.set(px, L.curbH - 0.012 + hJitter, 0);
        pMesh.rotation.z = tiltZ;
        animGroup.add(pMesh);

        for (const rzSgn of [-1, 1]) {
            const bolt = makeMesh(`picket_bolt_${i + 1}_${rzSgn > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            bolt.position.set(px, L.railHighY, rzSgn * (L.railZ + L.railD * 0.5 + 0.004));
            animGroup.add(bolt);
        }

        if (topTrimStyle === 'spiked_iron') {
            const pSpike = makeMesh(`picket_spike_${i + 1}`, finialGeo, matIron);
            pSpike.position.set(px, L.curbH + picketBodyH - 0.035 + hJitter, 0);
            pSpike.scale.set(0.75, 0.85, 0.75);
            animGroup.add(pSpike);
        }
    }
    picketGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();

    const braceF = makeStrutBetween(
        'fence_brace_front',
        [-L.postX + 0.08, L.railLowY, L.railZ + 0.006],
        [L.postX - 0.08, L.railHighY, L.railZ + 0.006],
        [0.034, 0.034], matWood, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(braceF);
    const braceB = makeStrutBetween(
        'fence_brace_back',
        [L.postX - 0.08, L.railLowY, -L.railZ - 0.006],
        [-L.postX + 0.08, L.railHighY, -L.railZ - 0.006],
        [0.034, 0.034], matWood, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(braceB);

    const shieldY = (L.railLowY + L.railHighY) * 0.5;
    const shieldGeo = makeLatheProfile([
        [0, -0.022], [L.rShield, -0.022], [L.rShield + 0.012, -0.006],
        [L.rShield, 0.018], [L.rShield * 0.82, 0.024], [0, 0.024]
    ], 16);
    shieldGeo.rotateX(Math.PI * 0.5);

    for (const [sTag, sSgn] of [['f', 1], ['b', -1]]) {
        const shield = markNamedPart(makeMesh(`arena_crest_shield_${sTag}`, shieldGeo, matBrass));
        shield.position.set(0, shieldY, sSgn * (L.railZ + 0.036));
        if (sSgn < 0) shield.rotation.y = Math.PI;
        animGroup.add(shield);

        const decalSize = L.rShield * 1.54;
        mountSurfaceDecal(`arena_crest_decal_${sTag}`, shield, decalCrestMat, [decalSize, decalSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: shield
        });
    }
    shieldGeo.dispose();

    if (topTrimStyle === 'flat_cap') {
        const copingGeo = makeRoundedBox(L.spanW, 0.072, L.picketD + 0.068, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const coping = markNamedPart(makeMesh('fence_top_coping', copingGeo, matWoodDark));
        coping.position.set(0, L.fenceH - 0.01, 0);
        animGroup.add(coping);
        copingGeo.dispose();
    } else if (topTrimStyle === 'banner_pennant') {
        const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.38, 8);
        rodGeo.rotateZ(Math.PI * 0.5);
        const pennantGeo = makeSubdividedSheet(0.32, 0.52, 0.012, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
            curveZ: 0.035, pleatAmp: 0.012, pleatCount: 2, centered: false
        });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.44;
            const by = L.railHighY + 0.05;
            const rod = makeMesh(`banner_rod_${tag}`, rodGeo, matIron);
            rod.position.set(bx, by, L.railZ + 0.044);
            const pennant = markNamedPart(makeMesh(`arena_pennant_${tag}`, pennantGeo, matCloth));
            pennant.position.set(bx, by - 0.01, L.railZ + 0.050);
            animGroup.add(rod, pennant);
        }
        rodGeo.dispose();
        pennantGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, shieldY, L.railZ + 0.065], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
    addAutoCollider(animGroup, { name: 'col_arena_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
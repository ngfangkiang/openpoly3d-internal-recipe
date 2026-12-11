// Asset: wooden_structural_block | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m stackable timber structural block with flat X mating faces, diagonal bracing, iron brackets & corner lantern.

export const meta = {
    id: 'wooden_structural_block',
    name: 'Wooden Structural Block',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stackable_block', 'structural_timber'],
    sceneTags: ['wood', 'timber', 'block', 'structural', 'modular', 'building', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'weathered_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'x_brace', options: ['x_brace', 'k_brace', 'none'] },
        hasIronBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak X-Brace Block', values: { colorway: 'warm_oak', accentColor: '', blockHeight: 2.0, braceStyle: 'x_brace', hasIronBrackets: true, nightMode: false } },
        compact_min: { label: 'Low Bare Timber Cube', values: { colorway: 'warm_oak', accentColor: '', blockHeight: 1.6, braceStyle: 'none', hasIronBrackets: false, nightMode: false } },
        grand_max: { label: 'Tall Walnut Fort Block', values: { colorway: 'dark_walnut', accentColor: '', blockHeight: 2.4, braceStyle: 'x_brace', hasIronBrackets: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Watch Block', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', blockHeight: 2.0, braceStyle: 'k_brace', hasIronBrackets: true, nightMode: true } },
        alt_silhouette: { label: 'Cedar K-Brace Module', values: { colorway: 'weathered_cedar', accentColor: '#00E5FF', blockHeight: 2.2, braceStyle: 'k_brace', hasIronBrackets: false, nightMode: false } }
    },
    relatedAssets: ['wooden_corner_pillar', 'timber_deck_floor_2m', 'wooden_fort_gate_2m', 'oak_railing_fence_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'weathered_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockHeight = clamp(options.blockHeight, 1.6, 2.4, 2.0);
    const braceStyle = pick(options.braceStyle, ['x_brace', 'k_brace', 'none'], 'x_brace');
    const hasIronBrackets = options.hasIronBrackets !== undefined ? Boolean(options.hasIronBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, blockHeight, braceStyle, hasIronBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodFrame: '#6E4726', woodPlank: '#B07D4B', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', stamp: '#3A2414' },
        dark_walnut: { woodMain: '#634129', woodFrame: '#452B19', woodPlank: '#785134', stone: '#5E6570', iron: '#2F353D', brass: '#C9963E', glow: '#FF9E2C', stamp: '#26170D' },
        weathered_cedar: { woodMain: '#8A6F5A', woodFrame: '#5C4A3D', woodPlank: '#9D826B', stone: '#727A82', iron: '#3D464F', brass: '#C4A05A', glow: '#00E5FF', stamp: '#2E251E' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        blockW: 2.0,
        blockH: blockHeight,
        sillH: 0.24,
        capH: 0.22,
        midH: blockHeight - 0.46,
        sillD: 1.92,
        coreD: 1.80,
        postW: 0.22,
        postD: 0.20,
        postX: 0.87,
        postZ: 0.88,
        bayW: 1.52,
        plankCount: 4,
        smoothness: Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.4))
    });

    const matWoodMain = makeMat('mat_block_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.blockH]
    });
    const matWoodFrame = makeMat('mat_block_wood_frame', 'secondary_trim', {
        color: pal.woodFrame, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.blockH]
    });
    const matWoodPlank = makeMat('mat_block_wood_plank', 'primary_surface', {
        color: pal.woodPlank, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.blockH]
    });
    const matStonePad = makeMat('mat_block_stone_pad', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.blockH]
    });
    const matIron = makeMat('mat_block_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlass = makeMat('mat_block_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLanternCore = makeMat('mat_block_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_block_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(42, 24, 12, 0.88)';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = 'rgba(42, 24, 12, 0.92)';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TIMBER · 2M', w * 0.5, h * 0.40, w - 64);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOAD GRADE A-1', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.82, metalness: 0.02, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_block_wood_main) matByName.mat_block_wood_main.color.set(p.woodMain);
        if (matByName.mat_block_wood_frame) matByName.mat_block_wood_frame.color.set(p.woodFrame);
        if (matByName.mat_block_wood_plank) matByName.mat_block_wood_plank.color.set(p.woodPlank);
        if (matByName.mat_block_stone_pad) matByName.mat_block_stone_pad.color.set(p.stone);
        if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
        if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
        if (matByName.mat_block_lantern_core) {
            matByName.mat_block_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_block_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_block_lantern_core, g, 1.55);
        }
    });

    const sillGeo = makeRoundedBox(L.blockW, L.sillH, L.sillD, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const sillMesh = markNamedPart(makeMesh('block_sill_base', sillGeo, matWoodFrame));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const coreGeo = makeRoundedBox(L.blockW, L.midH, L.coreD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const coreMesh = markNamedPart(makeMesh('block_core_body', coreGeo, matWoodMain));
    coreMesh.position.set(0, L.sillH + L.midH * 0.5, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const capGeo = makeRoundedBox(L.blockW, L.capH, L.sillD, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const capMesh = markNamedPart(makeMesh('block_top_cap', capGeo, matWoodFrame));
    capMesh.position.set(0, L.blockH - L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.midH + 0.02, L.postD, 0.018, 2, L.smoothness));
    const padGeo = makeRoundedBox(L.postW + 0.024, 0.08, L.postD + 0.024, 0.012, 1, 2.5);
    const corners = [
        ['fl', 1, 1],
        ['fr', -1, 1],
        ['bl', 1, -1],
        ['br', -1, -1]
    ];
    for (const [tag, sgnX, sgnZ] of corners) {
        const post = markNamedPart(makeMesh(`corner_post_${tag}`, postGeo, matWoodFrame));
        post.position.set(sgnX * L.postX, L.sillH + L.midH * 0.5, sgnZ * L.postZ);
        animGroup.add(post);

        const pad = makeMesh(`corner_stone_pad_${tag}`, padGeo, matStonePad);
        pad.position.set(sgnX * L.postX, 0.04, sgnZ * L.postZ);
        animGroup.add(pad);
    }
    postGeo.dispose();
    padGeo.dispose();

    const plankStep = L.midH / L.plankCount;
    const plankH = plankStep - 0.014;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, plankH, 0.056, 0.010, 1, L.smoothness));
    for (const [fTag, sgnZ] of [['f', 1], ['b', -1]]) {
        for (let i = 0; i < L.plankCount; i++) {
            const pMesh = makeMesh(`wall_plank_${fTag}_${i + 1}`, plankGeo, matWoodPlank);
            const yCenter = L.sillH + plankStep * (i + 0.5);
            const depthJitter = (rand() - 0.5) * 0.008;
            pMesh.position.set(0, yCenter, sgnZ * (L.coreD * 0.5 + 0.016 + depthJitter));
            pMesh.rotation.z = (rand() - 0.5) * 0.014;
            animGroup.add(pMesh);
        }
    }
    plankGeo.dispose();

    if (braceStyle === 'x_brace') {
        const spanW = L.bayW - 0.08;
        const spanH = L.midH - 0.08;
        const diagLen = Math.hypot(spanW, spanH);
        const diagAng = Math.atan2(spanH, spanW);
        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagLen, 0.11, 0.042, 0.010, 1, L.smoothness));
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.028, 0.010, 1, 2.6));
        const bossPinGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.036, 8);
        for (const [fTag, sgnZ] of [['f', 1], ['b', -1]]) {
            const b1 = markNamedPart(makeMesh(`x_brace_a_${fTag}`, braceGeo, matWoodFrame));
            b1.position.set(0, L.sillH + L.midH * 0.5, sgnZ * 0.946);
            b1.rotation.z = diagAng;
            animGroup.add(b1);

            const b2 = makeMesh(`x_brace_b_${fTag}`, braceGeo, matWoodFrame);
            b2.position.set(0, L.sillH + L.midH * 0.5, sgnZ * 0.964);
            b2.rotation.z = -diagAng;
            animGroup.add(b2);

            const boss = makeMesh(`x_brace_boss_${fTag}`, bossGeo, matIron);
            boss.position.set(0, L.sillH + L.midH * 0.5, sgnZ * 0.980);
            animGroup.add(boss);

            const pin = makeMesh(`x_brace_pin_${fTag}`, bossPinGeo, matBrass);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(0, L.sillH + L.midH * 0.5, sgnZ * 0.986);
            animGroup.add(pin);
        }
        braceGeo.dispose();
        bossGeo.dispose();
        bossPinGeo.dispose();
    } else if (braceStyle === 'k_brace') {
        const halfSpanW = (L.bayW - 0.10) * 0.5;
        const spanH = L.midH - 0.10;
        const kLen = Math.hypot(halfSpanW, spanH);
        const kAng = Math.atan2(spanH, halfSpanW);
        const kGeo = bakeConvexEdgeHighlight(makeRoundedBox(kLen, 0.11, 0.048, 0.010, 1, L.smoothness));
        const midPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.midH - 0.02, 0.056, 0.010, 1, L.smoothness));
        for (const [fTag, sgnZ] of [['f', 1], ['b', -1]]) {
            const centerStud = markNamedPart(makeMesh(`k_brace_stud_${fTag}`, midPostGeo, matWoodFrame));
            centerStud.position.set(0, L.sillH + L.midH * 0.5, sgnZ * 0.950);
            animGroup.add(centerStud);

            for (const sgnX of [-1, 1]) {
                const sTag = sgnX > 0 ? 'l' : 'r';
                const strut = makeMesh(`k_brace_arm_${fTag}_${sTag}`, kGeo, matWoodFrame);
                strut.position.set(sgnX * halfSpanW * 0.5, L.sillH + L.midH * 0.5, sgnZ * 0.958);
                strut.rotation.z = sgnX * kAng;
                animGroup.add(strut);
            }
        }
        kGeo.dispose();
        midPostGeo.dispose();
    }

    if (hasIronBrackets) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.13, L.postD + 0.028, 0.010, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.024, 8);
        const yBands = [L.sillH + 0.12, L.blockH - L.capH - 0.12];
        for (const [tag, sgnX, sgnZ] of corners) {
            for (let bi = 0; bi < yBands.length; bi++) {
                const yB = yBands[bi];
                const strap = makeMesh(`iron_bracket_${tag}_${bi + 1}`, strapGeo, matIron);
                strap.position.set(sgnX * L.postX, yB, sgnZ * L.postZ);
                animGroup.add(strap);

                const rivet = makeMesh(`iron_rivet_${tag}_${bi + 1}`, rivetGeo, matBrass);
                rivet.rotation.x = Math.PI * 0.5;
                rivet.position.set(sgnX * L.postX, yB, sgnZ * (L.postZ + L.postD * 0.5 + 0.016));
                animGroup.add(rivet);
            }
        }
        strapGeo.dispose();
        rivetGeo.dispose();
    }

    const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.032, 0.34, 0.008, 1, L.smoothness));
    for (let i = 0; i < 4; i++) {
        const zP = -0.57 + i * 0.38;
        const dp = makeMesh(`top_deck_plank_${i + 1}`, deckPlankGeo, matWoodPlank);
        dp.position.set(0, L.blockH + 0.006, zP);
        animGroup.add(dp);
    }
    deckPlankGeo.dispose();

    const edgeLipGeo = makeRoundedBox(1.94, 0.038, 0.11, 0.009, 1, L.smoothness);
    for (const [tag, sgnZ] of [['f', 1], ['b', -1]]) {
        const lip = makeMesh(`top_edge_lip_${tag}`, edgeLipGeo, matWoodFrame);
        lip.position.set(0, L.blockH + 0.009, sgnZ * 0.85);
        animGroup.add(lip);
    }
    edgeLipGeo.dispose();

    const hoistBaseGeo = new THREE.CylinderGeometry(0.056, 0.068, 0.032, 8);
    const hoistRingGeo = new THREE.TorusGeometry(0.064, 0.015, 6, 14);
    for (const [tag, px, pz] of [['fl', 0.72, 0.72], ['br', -0.72, -0.72]]) {
        const hBase = markNamedPart(makeMesh(`hoist_base_${tag}`, hoistBaseGeo, matIron));
        hBase.position.set(px, L.blockH + 0.018, pz);
        animGroup.add(hBase);

        const hRing = makeMesh(`hoist_ring_${tag}`, hoistRingGeo, matBrass);
        hRing.position.set(px, L.blockH + 0.052, pz);
        hRing.rotation.x = Math.PI * 0.35;
        hRing.rotation.z = tag === 'fl' ? 0.45 : -0.45;
        animGroup.add(hRing);
    }
    hoistBaseGeo.dispose();
    hoistRingGeo.dispose();

    const pegGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.036, 8);
    for (const [fTag, sgnZ] of [['f', 1], ['b', -1]]) {
        for (const [pi, px] of [[-0.58, -0.58], [0.58, 0.58]].entries()) {
            const pBot = makeMesh(`dowel_sill_${fTag}_${pi + 1}`, pegGeo, matWoodMain);
            pBot.rotation.x = Math.PI * 0.5;
            pBot.position.set(px[0], L.sillH * 0.5, sgnZ * (L.sillD * 0.5 + 0.008));
            animGroup.add(pBot);

            const pTop = makeMesh(`dowel_cap_${fTag}_${pi + 1}`, pegGeo, matWoodMain);
            pTop.rotation.x = Math.PI * 0.5;
            pTop.position.set(px[0], L.blockH - L.capH * 0.5, sgnZ * (L.sillD * 0.5 + 0.008));
            animGroup.add(pTop);
        }
    }
    pegGeo.dispose();

    const lanX = 0.64;
    const lanY = L.blockH - L.capH - 0.22;
    const lanZ = 0.945;
    const lanArmGeo = makeRoundedBox(0.16, 0.038, 0.042, 0.008, 1, 2.5);
    const lanArm = markNamedPart(makeMesh('lantern_bracket_arm', lanArmGeo, matIron));
    lanArm.position.set(lanX + 0.07, lanY + 0.09, lanZ - 0.01);
    animGroup.add(lanArm);
    lanArmGeo.dispose();

    const lanCapGeo = new THREE.CylinderGeometry(0.036, 0.068, 0.048, 8);
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanY + 0.062, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = new THREE.CylinderGeometry(0.058, 0.052, 0.032, 8);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanY - 0.068, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.048, 0.044, 0.11, 8);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matLanternGlass, false);
    lanGlass.position.set(lanX, lanY - 0.004, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
    const lanCore = makeMesh('lantern_core', lanCoreGeo, matLanternCore, false);
    lanCore.position.set(lanX, lanY - 0.004, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    mountSurfaceDecal('block_grade_decal', sillMesh, matStencilDecal, [0.44, 0.15], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [-0.28, 0],
        conformToSurface: 'auto'
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.blockH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_block_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
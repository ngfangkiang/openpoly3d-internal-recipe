// Asset: modular_canyon_mesa_wall | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.000m seamless modular red-rock canyon mesa cliff wall with stepped strata, petroglyph alcove, timber trail ledge, and desert flora.

export const meta = {
    id: 'modular_canyon_mesa_wall',
    name: 'Modular Canyon Mesa Wall',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ledge_platform'],
    sceneTags: ['canyon', 'mesa', 'wall', 'cliff', 'desert', 'modular', 'platformer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_rock', options: ['red_rock', 'ochre_badlands', 'twilight_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        strataTiers: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasTimberLedge: { type: 'boolean', group: 'structure', default: true },
        hasDesertFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Red Rock Trail Mesa',
            values: { colorway: 'red_rock', accentColor: '', wallHeight: 3.0, strataTiers: 4, hasTimberLedge: true, hasDesertFlora: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Mesa Cliff',
            values: { colorway: 'red_rock', accentColor: '', wallHeight: 2.6, strataTiers: 3, hasTimberLedge: false, hasDesertFlora: false, nightMode: false }
        },
        grand_max: {
            label: 'High Badlands Overlook',
            values: { colorway: 'ochre_badlands', accentColor: '', wallHeight: 3.4, strataTiers: 5, hasTimberLedge: true, hasDesertFlora: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Canyon Night',
            values: { colorway: 'twilight_canyon', accentColor: '#FF9E2C', wallHeight: 3.0, strataTiers: 4, hasTimberLedge: true, hasDesertFlora: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Lush Flora Cliffside',
            values: { colorway: 'ochre_badlands', accentColor: '#56A846', wallHeight: 3.2, strataTiers: 4, hasTimberLedge: false, hasDesertFlora: true, nightMode: false }
        }
    },
    relatedAssets: ['canyon_mesa_corner_wall', 'canyon_wooden_rope_bridge', 'desert_canyon_arch_gate', 'stylized_saguaro_cactus_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        makeGroundFoliageClump, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_rock', 'ochre_badlands', 'twilight_canyon'], 'red_rock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const strataTiers = clampInt(options.strataTiers, 3, 5, 4);
    const hasTimberLedge = options.hasTimberLedge !== undefined ? Boolean(options.hasTimberLedge) : true;
    const hasDesertFlora = options.hasDesertFlora !== undefined ? Boolean(options.hasDesertFlora) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, strataTiers, hasTimberLedge, hasDesertFlora, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_rock: {
            primary: '#C45B3E',
            strata: '#D97B48',
            cap: '#E09A5E',
            dark: '#8C3B2B',
            wood: '#8F5F38',
            rope: '#C9A875',
            iron: '#3A414A',
            flora: '#4F9A47',
            glow: '#FF9E2C'
        },
        ochre_badlands: {
            primary: '#C98A4B',
            strata: '#DFAB68',
            cap: '#E8C58E',
            dark: '#8A5B32',
            wood: '#7E5432',
            rope: '#D4B788',
            iron: '#42474F',
            flora: '#5E9E4A',
            glow: '#FFB347'
        },
        twilight_canyon: {
            primary: '#8B4A52',
            strata: '#A65E58',
            cap: '#C27A68',
            dark: '#572D39',
            wood: '#6B4834',
            rope: '#B89B7A',
            iron: '#2F3540',
            flora: '#3E7A56',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_rock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        baseH: 0.44,
        baseD: 0.56,
        coreD: 0.44,
        capH: 0.34,
        capD: 0.60,
        strataTiers,
        alcoveW: 0.72,
        alcoveH: 0.66,
        alcoveD: 0.14,
        alcoveY: wallHeight * 0.44,
        ledgeY: wallHeight * 0.64,
        ledgeW: 1.06,
        ledgeD: 0.42
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.4);

    const matPrimary = makeMat('mat_mesa_primary', 'stone_mineral', {
        color: pal.primary, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStrata = makeMat('mat_mesa_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.87, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matCap = makeMat('mat_mesa_cap', 'stone_mineral', {
        color: pal.cap, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_mesa_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mesa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matRope = makeMat('mat_mesa_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_mesa_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlora = makeMat('mat_mesa_flora', 'organic_skin', {
        color: pal.flora, roughness: 0.46, metalness: 0.02
    });
    const matGlow = makeMat('mat_mesa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPetroglyph = makeCanvasDecal('mat_mesa_petroglyph', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            primaryColor: '#FFF0D6',
            accentColor: '#F2B866',
            transparentBg: true
        });
        ctx.strokeStyle = 'rgba(255, 240, 214, 0.85)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_rock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mesa_primary) matByName.mat_mesa_primary.color.set(p.primary);
        if (matByName.mat_mesa_strata) matByName.mat_mesa_strata.color.set(p.strata);
        if (matByName.mat_mesa_cap) matByName.mat_mesa_cap.color.set(p.cap);
        if (matByName.mat_mesa_dark) matByName.mat_mesa_dark.color.set(p.dark);
        if (matByName.mat_mesa_wood) matByName.mat_mesa_wood.color.set(p.wood);
        if (matByName.mat_mesa_flora) matByName.mat_mesa_flora.color.set(p.flora);
        if (matByName.mat_mesa_glow) {
            matByName.mat_mesa_glow.color.set(g);
            setDayEmissive(matByName.mat_mesa_glow, g, 0.30);
            setNightEmissive(matByName.mat_mesa_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: Seamless 2.000m Flat-X Sedimentary Strata Wall
    const basePlinth = markNamedPart(makeMesh(
        'mesa_base_plinth',
        makeRoundedBox(L.wallW, L.baseH, L.baseD, 0.018, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matDark
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const midZoneH = L.wallH - L.baseH - L.capH;
    const tierH = midZoneH / L.strataTiers;
    const strataDepthOffsets = [0.05, 0.0, 0.03, -0.02, 0.04];
    const strataMats = [matPrimary, matStrata, matPrimary, matDark, matStrata];

    for (let i = 0; i < L.strataTiers; i++) {
        const tierD = L.coreD + strataDepthOffsets[i % strataDepthOffsets.length];
        const tierMat = strataMats[i % strataMats.length];
        const tierMesh = markNamedPart(makeMesh(
            `mesa_strata_${i + 1}`,
            makeRoundedBox(L.wallW, tierH, tierD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
            tierMat
        ));
        tierMesh.position.set(0, L.baseH + tierH * (i + 0.5), 0);
        animGroup.add(tierMesh);
    }

    const caprockSlab = markNamedPart(makeMesh(
        'mesa_caprock_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.capH, L.capD, 0.022, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] })),
        matCap
    ));
    caprockSlab.position.set(0, L.wallH - L.capH * 0.5, 0.02);
    animGroup.add(caprockSlab);

    // 2. Secondary Massing: Sculpted Buttresses, Recessed Petroglyph Alcove & Back Strata
    const buttressSpecs = [
        { tag: 'l', x: 0.72, w: 0.36, h: L.wallH * 0.72, d: 0.16, z: L.coreD * 0.5 + 0.05, mat: matPrimary },
        { tag: 'r', x: -0.74, w: 0.32, h: L.wallH * 0.58, d: 0.14, z: L.coreD * 0.5 + 0.04, mat: matDark }
    ];
    for (const b of buttressSpecs) {
        const buttress = markNamedPart(makeMesh(
            `mesa_buttress_${b.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(b.w, b.h, b.d, 0.02, { segments: 2, smoothness: smoothVal, taper: 0.84 })),
            b.mat
        ));
        buttress.position.set(b.x, b.h * 0.5 + 0.04, b.z);
        animGroup.add(buttress);
    }

    const alcoveZ = L.coreD * 0.5 + 0.055;
    const alcoveFrame = markNamedPart(makeMesh(
        'mesa_recessed_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, 0.085, 0.012),
        matDark
    ));
    alcoveFrame.position.set(-0.22, L.alcoveY, alcoveZ);
    animGroup.add(alcoveFrame);

    const tabletMesh = markNamedPart(makeMesh(
        'mesa_petroglyph_tablet',
        makeRoundedBox(L.alcoveW - 0.18, L.alcoveH - 0.18, 0.032, 0.008, 1, 2.5),
        matCap
    ));
    tabletMesh.position.set(-0.22, L.alcoveY, alcoveZ - 0.005);
    animGroup.add(tabletMesh);
    mountSurfaceDecal('mesa_petroglyph_decal', tabletMesh, matPetroglyph, [0.42, 0.38], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Embedded Glowing Canyon Quartz Crystals inside Alcove Sill
    const crystalCoords = [
        { x: -0.40, y: L.alcoveY - 0.21, z: alcoveZ + 0.025, r: 0.036, h: 0.11, rz: 0.26 },
        { x: -0.34, y: L.alcoveY - 0.20, z: alcoveZ + 0.032, r: 0.044, h: 0.15, rz: -0.14 },
        { x: -0.28, y: L.alcoveY - 0.22, z: alcoveZ + 0.022, r: 0.030, h: 0.09, rz: -0.35 }
    ];
    for (let i = 0; i < crystalCoords.length; i++) {
        const c = crystalCoords[i];
        const cGeo = makeFaceted(new THREE.ConeGeometry(c.r, c.h, 5));
        const cMesh = makeMesh(`mesa_crystal_${i + 1}`, cGeo, matGlow, false);
        cMesh.position.set(c.x, c.y, c.z);
        cMesh.rotation.set(0.18, i * 0.9, c.rz);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // Protruding Front Chiseled Sandstone Ledge Blocks (inboard of |x| <= 0.88m)
    const frontBlocks = [
        { x: 0.26, y: 0.68, z: L.coreD * 0.5 + 0.055, w: 0.42, h: 0.18, d: 0.13, mat: matStrata },
        { x: -0.58, y: L.wallH * 0.72, z: L.coreD * 0.5 + 0.05, w: 0.44, h: 0.16, d: 0.12, mat: matCap },
        { x: 0.54, y: L.wallH - L.capH - 0.14, z: L.coreD * 0.5 + 0.06, w: 0.46, h: 0.20, d: 0.14, mat: matStrata },
        { x: -0.08, y: 0.58, z: L.baseD * 0.5 + 0.02, w: 0.48, h: 0.18, d: 0.12, mat: matPrimary }
    ];
    for (let i = 0; i < frontBlocks.length; i++) {
        const fb = frontBlocks[i];
        const block = makeMesh(
            `mesa_front_ledge_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fb.w, fb.h, fb.d, 0.016, 1, 2.4)),
            fb.mat
        );
        block.position.set(fb.x, fb.y, fb.z);
        block.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
        animGroup.add(block);
    }

    // Back-3/4 Sculpted Rock Ribs & Stepped Rear Ledges (all inboard of |x| <= 0.88m)
    const backFeatures = [
        { name: 'mesa_back_rib_1', x: -0.52, y: L.wallH * 0.44, z: -L.coreD * 0.5 - 0.045, w: 0.44, h: L.wallH * 0.56, d: 0.14, mat: matDark },
        { name: 'mesa_back_rib_2', x: 0.48, y: L.wallH * 0.36, z: -L.coreD * 0.5 - 0.05, w: 0.48, h: L.wallH * 0.44, d: 0.15, mat: matPrimary },
        { name: 'mesa_back_ledge_1', x: 0.0, y: L.wallH * 0.66, z: -L.coreD * 0.5 - 0.045, w: 0.86, h: 0.18, d: 0.13, mat: matStrata },
        { name: 'mesa_back_ledge_2', x: -0.26, y: 0.62, z: -L.baseD * 0.5 - 0.02, w: 0.54, h: 0.22, d: 0.12, mat: matCap },
        { name: 'mesa_back_ledge_3', x: 0.42, y: L.wallH - L.capH - 0.12, z: -L.coreD * 0.5 - 0.04, w: 0.52, h: 0.16, d: 0.12, mat: matCap }
    ];
    for (const bf of backFeatures) {
        const mesh = makeMesh(bf.name, bakeConvexEdgeHighlight(makeRoundedBox(bf.w, bf.h, bf.d, 0.018, 1, 2.4)), bf.mat);
        mesh.position.set(bf.x, bf.y, bf.z);
        animGroup.add(mesh);
    }

    // Top-Down Mesa Plateau Cap Slabs & Embedded Pebbles
    const topSlabs = [
        { name: 'mesa_top_slab_1', x: -0.44, z: 0.02, w: 0.72, h: 0.08, d: 0.38, mat: matStrata },
        { name: 'mesa_top_slab_2', x: 0.42, z: -0.02, w: 0.68, h: 0.10, d: 0.36, mat: matCap },
        { name: 'mesa_top_slab_3', x: 0.04, z: 0.08, w: 0.44, h: 0.07, d: 0.26, mat: matPrimary }
    ];
    for (const ts of topSlabs) {
        const slab = makeMesh(ts.name, makeRoundedBox(ts.w, ts.h, ts.d, 0.016, 1, 2.4), ts.mat);
        slab.position.set(ts.x, L.wallH + ts.h * 0.5 - 0.02, ts.z);
        slab.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(slab);
    }

    const topPebbles = [
        { x: -0.68, z: 0.12, r: 0.065, mat: matDark },
        { x: 0.66, z: -0.10, r: 0.058, mat: matPrimary }
    ];
    for (let i = 0; i < topPebbles.length; i++) {
        const tp = topPebbles[i];
        const pGeo = makeFaceted(makeSmoothBlob(tp.r, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.3, scaleY: 0.6, scaleZ: 1.1, seed: i + 11 }));
        const pMesh = makeMesh(`mesa_top_pebble_${i + 1}`, pGeo, tp.mat);
        pMesh.position.set(tp.x, L.wallH + tp.r * 0.25, tp.z);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // Grounded Base Talus Rocks (always present to break base silhouette)
    const baseRocks = [
        { x: -0.66, z: L.baseD * 0.5 + 0.05, r: 0.15, mat: matPrimary },
        { x: 0.58, z: L.baseD * 0.5 + 0.06, r: 0.17, mat: matStrata },
        { x: 0.18, z: -L.baseD * 0.5 - 0.05, r: 0.14, mat: matDark }
    ];
    for (let i = 0; i < baseRocks.length; i++) {
        const br = baseRocks[i];
        const rGeo = makeFaceted(makeSmoothBlob(br.r, { wSeg: 7, hSeg: 6, amp: 0.20, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: i + 27 }));
        const rMesh = makeMesh(`mesa_base_rock_${i + 1}`, rGeo, br.mat);
        rMesh.position.set(br.x, br.r * 0.58, br.z);
        rMesh.rotation.y = rand() * Math.PI;
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // 3. Optional Structure: Cantilevered Canyon Timber Trail Ledge & Lantern
    const ledgeMeshes = [];
    if (hasTimberLedge) {
        const ledgeCx = 0.34;
        const ledgeFrontZ = L.coreD * 0.5 + 0.06;
        const plankW = L.ledgeW;
        const plankD = 0.115;

        for (let p = 0; p < 3; p++) {
            const plank = markNamedPart(makeMesh(
                `trail_ledge_plank_${p + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(plankW - (p === 2 ? 0.06 : 0), 0.056, plankD, 0.010, 1, 2.5)),
                matWood
            ));
            plank.position.set(ledgeCx, L.ledgeY, ledgeFrontZ + 0.08 + p * (plankD + 0.016));
            plank.rotation.z = (rand() - 0.5) * 0.018;
            animGroup.add(plank);
            ledgeMeshes.push(plank);
        }

        const crossBeamGeo = makeRoundedBox(0.085, 0.085, L.ledgeD + 0.08, 0.010, 1, 2.5);
        for (const [bi, bx] of [[1, ledgeCx - 0.36], [2, ledgeCx + 0.36]]) {
            const beam = makeMesh(`trail_cross_beam_${bi}`, crossBeamGeo, matWood);
            beam.position.set(bx, L.ledgeY - 0.065, ledgeFrontZ + L.ledgeD * 0.42);
            animGroup.add(beam);
            ledgeMeshes.push(beam);

            const strut = makeStrutBetween(
                `trail_knee_strut_${bi}`,
                [bx, L.ledgeY - 0.44, L.coreD * 0.5 - 0.02],
                [bx, L.ledgeY - 0.06, ledgeFrontZ + L.ledgeD - 0.06],
                [0.042, 0.038],
                matWood,
                { embed: 0.025, parent: animGroup }
            );
            ledgeMeshes.push(strut);

            const cleat = makeMesh(`trail_iron_cleat_${bi}`, makeRoundedBox(0.11, 0.12, 0.05, 0.008, 1, 2.6), matIron);
            cleat.position.set(bx, L.ledgeY - 0.44, L.coreD * 0.5 + 0.025);
            animGroup.add(cleat);

            const lashing = makeMesh(`trail_rope_lash_${bi}`, new THREE.TorusGeometry(0.058, 0.014, 6, 12), matRope);
            lashing.position.set(bx, L.ledgeY - 0.07, ledgeFrontZ + L.ledgeD - 0.09);
            lashing.rotation.y = Math.PI * 0.5;
            animGroup.add(lashing);
        }
        crossBeamGeo.dispose();

        // Trail Lantern mounted on right timber post
        const postX = ledgeCx + 0.42;
        const postZ = ledgeFrontZ + L.ledgeD - 0.06;
        const postMesh = markNamedPart(makeMesh('trail_lantern_post', makeRoundedBox(0.075, 0.58, 0.075, 0.012, 1, 2.5), matWood));
        postMesh.position.set(postX, L.ledgeY + 0.28, postZ);
        animGroup.add(postMesh);
        ledgeMeshes.push(postMesh);

        const armMesh = makeMesh('trail_lantern_arm', makeRoundedBox(0.045, 0.045, 0.22, 0.008, 1, 2.6), matIron);
        armMesh.position.set(postX, L.ledgeY + 0.52, postZ + 0.09);
        animGroup.add(armMesh);

        const lanZ = postZ + 0.17;
        const lanY = L.ledgeY + 0.38;
        const lanCapGeo = makeBeveledExtrude([[-0.07, 0], [0.07, 0], [0.04, 0.05], [-0.04, 0.05]], 0.14, 0.008, { axis: 'z', cornerRadius: 0.008 });
        const lanCap = makeMesh('trail_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(postX, lanY + 0.07, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanCore = markNamedPart(makeMesh('trail_lantern_core', makeRoundedBox(0.095, 0.13, 0.095, 0.014, 1, 2.5), matGlow, false));
        lanCore.position.set(postX, lanY, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('trail_lantern_base', makeRoundedBox(0.115, 0.036, 0.115, 0.008, 1, 2.6), matIron);
        lanBase.position.set(postX, lanY - 0.08, lanZ);
        animGroup.add(lanBase);
    }

    // 4. Optional Structure: Desert Agave Rosettes, Barrel Cactus & Extra Talus
    if (hasDesertFlora) {
        const agave1 = markNamedPart(makeGroundFoliageClump('mesa_top_agave_l', matFlora, {
            blades: 7, width: 0.085, height: 0.28, tiltDeg: 38
        }));
        agave1.position.set(-0.52, L.wallH + 0.04, 0.08);
        animGroup.add(agave1);

        const agave2 = makeGroundFoliageClump('mesa_top_agave_r', matFlora, {
            blades: 6, width: 0.072, height: 0.22, tiltDeg: 34
        });
        agave2.position.set(0.58, L.wallH + 0.06, -0.04);
        agave2.rotation.y = 0.8;
        animGroup.add(agave2);

        const rearScrub = makeGroundFoliageClump('mesa_rear_scrub', matFlora, {
            blades: 5, width: 0.065, height: 0.20, tiltDeg: 42
        });
        rearScrub.position.set(-0.24, 0.72, -L.baseD * 0.5 - 0.02);
        animGroup.add(rearScrub);

        const cactusSpecs = [
            { name: 'mesa_barrel_cactus_main', x: -0.76, y: 0.20, z: L.baseD * 0.5 + 0.09, r: 0.12, sy: 1.25 },
            { name: 'mesa_barrel_cactus_pup', x: -0.62, y: 0.14, z: L.baseD * 0.5 + 0.13, r: 0.075, sy: 1.15 }
        ];
        for (const cs of cactusSpecs) {
            const cGeo = makeSmoothBlob(cs.r, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 6, scaleX: 1.0, scaleY: cs.sy, scaleZ: 1.0, seed: 41 });
            const cMesh = makeMesh(cs.name, cGeo, matFlora);
            cMesh.position.set(cs.x, cs.y, cs.z);
            animGroup.add(cMesh);
            cGeo.dispose();
        }

        const extraRocks = [
            { x: 0.78, z: L.baseD * 0.5 + 0.08, r: 0.11, mat: matCap },
            { x: -0.32, z: L.baseD * 0.5 + 0.07, r: 0.12, mat: matDark }
        ];
        for (let i = 0; i < extraRocks.length; i++) {
            const er = extraRocks[i];
            const erGeo = makeFaceted(makeSmoothBlob(er.r, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.3, scaleY: 0.7, scaleZ: 1.1, seed: i + 55 }));
            const erMesh = makeMesh(`mesa_extra_talus_${i + 1}`, erGeo, er.mat);
            erMesh.position.set(er.x, er.r * 0.52, er.z);
            animGroup.add(erMesh);
            erGeo.dispose();
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_mesa_wall', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (ledgeMeshes.length > 0) {
        addAutoCollider(ledgeMeshes, { name: 'col_timber_ledge', type: 'box', parentNode: animGroup, layer: 'architecture' });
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
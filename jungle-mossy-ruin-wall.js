// Asset: jungle_mossy_ruin_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked overgrown jungle ruin wall with 3-tier stepped masonry, recessed temple shrine, strangler roots, and mossy coping.
export const meta = {
    id: 'jungle_mossy_ruin_wall',
    name: 'Jungle Mossy Ruin Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ruin_cover'],
    sceneTags: ['jungle', 'moss', 'ruin', 'wall', 'temple', 'modular', 'ancient', 'overgrown'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overgrown_limestone', options: ['overgrown_limestone', 'obsidian_temple', 'sunlit_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mossDensity: { type: 'select', group: 'structure', default: 'lush', options: ['light', 'lush', 'overgrown'] },
        hasTempleRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lush Jungle Shrine Wall', values: { colorway: 'overgrown_limestone', accentColor: '', wallHeight: 3.0, mossDensity: 'lush', hasTempleRelic: true, nightMode: false } },
        compact_min: { label: 'Low Bare Ruin Wall', values: { colorway: 'overgrown_limestone', accentColor: '', wallHeight: 2.6, mossDensity: 'light', hasTempleRelic: false, nightMode: false } },
        grand_max: { label: 'Tall Overgrown Temple Wall', values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 3.4, mossDensity: 'overgrown', hasTempleRelic: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Jade Shrine', values: { colorway: 'obsidian_temple', accentColor: '#00E5A0', wallHeight: 3.0, mossDensity: 'overgrown', hasTempleRelic: true, nightMode: true } },
        alt_silhouette: { label: 'Sunlit Carved Parapet', values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, mossDensity: 'light', hasTempleRelic: true, nightMode: false } }
    },
    relatedAssets: ['jungle_ruin_corner_pillar', 'overgrown_temple_archway', 'mossy_stone_altar_prop', 'jungle_hanging_vine_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeGroundFoliageClump, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overgrown_limestone', 'obsidian_temple', 'sunlit_sandstone'], 'overgrown_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mossDensity = pick(options.mossDensity, ['light', 'lush', 'overgrown'], 'lush');
    const hasTempleRelic = options.hasTempleRelic !== undefined ? Boolean(options.hasTempleRelic) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mossDensity, hasTempleRelic, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        overgrown_limestone: {
            stone: '#7C8478', trim: '#596357', moss: '#4C8B40', leaf: '#3A7D38',
            vine: '#6A4D32', bronze: '#B88D48', rune: '#2EE59D', decalBg: '#4E584C'
        },
        obsidian_temple: {
            stone: '#4E565E', trim: '#353C44', moss: '#3B7A46', leaf: '#2E6942',
            vine: '#523B29', bronze: '#C79B4B', rune: '#00E5FF', decalBg: '#2C333B'
        },
        sunlit_sandstone: {
            stone: '#B9A37C', trim: '#8E7855', moss: '#5A9442', leaf: '#458338',
            vine: '#755333', bronze: '#D4A24C', rune: '#FF9E2C', decalBg: '#7E6949'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.overgrown_limestone;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.48,
        corniceH: 0.24,
        copingH: 0.09,
        pilasterW: 0.22,
        pilasterX: 0.82,
        nicheW: 0.94,
        nicheH: clamp(wallHeight * 0.44, 1.12, 1.48, 1.32),
        nicheD: 0.14,
        nicheRecess: 0.09,
        nicheCenterY: 0.48 + (wallHeight - 0.48 - 0.33) * 0.52,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH - L.copingH;
    const shaftCenterY = L.dadoH + shaftH * 0.5;
    const corniceCenterY = L.wallH - L.copingH - L.corniceH * 0.5;
    const copingCenterY = L.wallH - L.copingH * 0.5;
    const frontZ = L.wallD * 0.5;
    const backZ = -L.wallD * 0.5;

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoYRange: [0, L.wallH]
    });
    const matLeaf = makeMat('mat_ruin_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.46, metalness: 0.02, doubleSide: true
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRune = makeMat('mat_ruin_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matReliefDecal = makeCanvasDecal('mat_ruin_relief_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.decalBg, primaryColor: pal.stone, accentColor: pal.bronze, transparentBg: false
        });
        ctx.strokeStyle = '#2A3029';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overgrown_limestone;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_leaf) matByName.mat_ruin_leaf.color.set(p.leaf);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_rune) {
            matByName.mat_ruin_rune.color.set(r);
            setDayEmissive(matByName.mat_ruin_rune, r, 0.25);
            setNightEmissive(matByName.mat_ruin_rune, r, 1.55);
        }
    });

    // Primary 3-Tier Seamless 2.000m Masonry Body (flatAxes: ['x'] at x = ±1.000m)
    const dadoMesh = markNamedPart(makeMesh('ruin_dado_base', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh('ruin_wall_shaft', makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    shaftMesh.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh('ruin_cornice_band', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, corniceCenterY, 0);
    animGroup.add(corniceMesh);

    const copingMesh = markNamedPart(makeMesh('ruin_coping_slab', makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.03, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    copingMesh.position.set(0, copingCenterY, 0);
    animGroup.add(copingMesh);

    // Secondary Architectural Framing: Inset Pilasters (strictly |x| <= 0.96m) & Rear Buttresses
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH - 0.04, L.wallD + 0.05, 0.014, 1, L.smooth));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.04, 0.14, L.wallD + 0.09, 0.012, 1, L.smooth);
    const pilCapGeo = makeRoundedBox(L.pilasterW + 0.05, 0.12, L.wallD + 0.10, 0.012, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pil = markNamedPart(makeMesh(`ruin_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, shaftCenterY, 0);
        const pBase = makeMesh(`ruin_pilaster_base_${tag}`, pilBaseGeo, matTrim);
        pBase.position.set(px, L.dadoH + 0.07, 0);
        const pCap = makeMesh(`ruin_pilaster_cap_${tag}`, pilCapGeo, matTrim);
        pCap.position.set(px, L.dadoH + shaftH - 0.06, 0);
        animGroup.add(pil, pBase, pCap);
    }
    pilasterGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    // Rear Facade Detailing (Back-3/4 Polish): Stepped Buttresses & Carved Lintel
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.08, 0], [0.08, 0], [0.06, shaftH * 0.86], [-0.06, shaftH * 0.86]], 0.11, 0.012, { axis: 'z', cornerRadius: 0.01 }));
    for (const [bi, bx] of [[-0.44, -0.44], [0.44, 0.44]].entries()) {
        const b = makeMesh(`ruin_rear_buttress_${bi + 1}`, buttressGeo, matTrim);
        b.position.set(bx[0], L.dadoH - 0.01, backZ - 0.04);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const rearLintel = makeMesh('ruin_rear_lintel', makeRoundedBox(1.16, 0.16, 0.05, 0.01, 1, L.smooth), matTrim);
    rearLintel.position.set(0, L.dadoH + shaftH * 0.72, backZ - 0.018);
    animGroup.add(rearLintel);

    // Deterministic Protruding Ashlar Stones (Anti-Tiling Rhythm on Front & Back)
    const ashlarSpecs = [
        [-0.52, L.dadoH + 0.36, frontZ + 0.008, 0.30, 0.15],
        [0.48, L.dadoH + shaftH * 0.78, frontZ + 0.010, 0.28, 0.14],
        [-0.56, L.dadoH + shaftH * 0.62, frontZ + 0.008, 0.24, 0.16],
        [0.02, L.dadoH + 0.24, backZ - 0.009, 0.34, 0.15],
        [-0.08, L.dadoH + shaftH * 0.44, backZ - 0.009, 0.28, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`ruin_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.036, 0.010, 1, 2.4), i % 2 === 0 ? matTrim : matStone);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(block);
    }

    // Top-Down Parapet Coping Stones (Weathered Ruin Crown, strictly |x| <= 0.94m)
    const capStones = [
        [-0.68, 0.36, 0.06], [-0.22, 0.32, 0.05], [0.24, 0.34, 0.065], [0.68, 0.34, 0.055]
    ];
    for (let i = 0; i < capStones.length; i++) {
        const [cx, cw, ch] = capStones[i];
        const stone = makeMesh(`ruin_cap_stone_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, L.wallD - 0.02, 0.012, 1, 2.4)), i % 2 === 0 ? matStone : matTrim);
        stone.position.set(cx, L.wallH - ch * 0.32, (rand() - 0.5) * 0.016);
        stone.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(stone);
    }

    // Structure Knob 1: Central Recessed Temple Relic Shrine, Bronze Hardware & Localized Jade Runes
    if (hasTempleRelic) {
        const nicheZ = frontZ + L.nicheD * 0.5 - 0.015;
        const niche = markNamedPart(makeMesh('ruin_temple_niche', makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.085, L.nicheRecess, 0.012), matTrim));
        niche.position.set(0, L.nicheCenterY, nicheZ);
        animGroup.add(niche);

        mountSurfaceDecal('ruin_temple_relief', niche, matReliefDecal, [L.nicheW - 0.22, L.nicheH - 0.22], {
            face: '+z', insideRecess: true, recessDepth: L.nicheRecess, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.15, 0.14], [0.15, 0.14], [0.10, -0.14], [-0.10, -0.14]], 0.09, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const keystone = markNamedPart(makeMesh('ruin_shrine_keystone', keystoneGeo, matTrim));
        keystone.position.set(0, L.nicheCenterY + L.nicheH * 0.5 + 0.02, frontZ + 0.055);
        animGroup.add(keystone);
        keystoneGeo.dispose();

        const shelf = makeMesh('ruin_shrine_sill', makeRoundedBox(L.nicheW + 0.12, 0.08, 0.16, 0.012, 1, L.smooth), matTrim);
        shelf.position.set(0, L.nicheCenterY - L.nicheH * 0.5 - 0.02, frontZ + 0.055);
        animGroup.add(shelf);

        const ringGeo = new THREE.TorusGeometry(0.055, 0.012, 6, 12);
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.nicheW * 0.5 + 0.14);
            const bracket = makeMesh(`ruin_bronze_bracket_${tag}`, makeRoundedBox(0.07, 0.18, 0.11, 0.010, 1, 2.5), matBronze);
            bracket.position.set(bx, L.nicheCenterY + 0.16, frontZ + 0.04);
            const ring = makeMesh(`ruin_bronze_ring_${tag}`, ringGeo, matBronze);
            ring.position.set(bx, L.nicheCenterY + 0.05, frontZ + 0.082);
            const crystal = makeMesh(`ruin_jade_crystal_${tag}`, crystalGeo, matRune, false);
            crystal.position.set(bx, L.nicheCenterY + 0.30, frontZ + 0.065);
            animGroup.add(bracket, ring, crystal);
        }
        ringGeo.dispose();
        crystalGeo.dispose();
    }

    // Structure Knob 2: Moss Cushions, Strangler Roots, Hanging Vines & Tropical Ferns (strictly |x| <= 0.94m)
    const mossCount = mossDensity === 'overgrown' ? 9 : (mossDensity === 'lush' ? 6 : 3);
    const mossSpots = [
        [-0.64, L.wallH - 0.02, 0.06, 0.24, 0.11, 0.20],
        [0.58, L.dadoH + 0.01, frontZ + 0.03, 0.22, 0.09, 0.13],
        [-0.46, L.dadoH + 0.01, backZ - 0.03, 0.20, 0.08, 0.12],
        [0.42, L.wallH - 0.02, -0.05, 0.26, 0.12, 0.21],
        [-0.78, L.dadoH + shaftH * 0.45, frontZ + 0.03, 0.16, 0.14, 0.09],
        [0.74, corniceCenterY + 0.04, frontZ + 0.05, 0.19, 0.11, 0.10],
        [-0.18, L.wallH - 0.01, 0.08, 0.23, 0.10, 0.18],
        [0.18, L.dadoH + 0.02, frontZ + 0.03, 0.20, 0.08, 0.11],
        [0.72, L.dadoH + shaftH * 0.56, backZ - 0.03, 0.18, 0.12, 0.09]
    ];
    for (let i = 0; i < mossCount; i++) {
        const [mx, my, mz, sx, sy, sz] = mossSpots[i];
        const padGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.18, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17 });
        const pad = makeMesh(`ruin_moss_pad_${i + 1}`, padGeo, matMoss);
        pad.position.set(mx, my, mz);
        animGroup.add(pad);
        padGeo.dispose();
    }

    // Hanging Vines (Always >= 2, more in lush/overgrown)
    const vineSpecs = [
        [[-0.68, L.wallH - 0.04, frontZ + 0.02], [-0.72, L.wallH - 0.52, frontZ + 0.045], [-0.66, L.wallH - 1.05, frontZ + 0.035], [-0.70, L.wallH - 1.48, frontZ + 0.04]],
        [[0.58, L.wallH - 0.04, backZ - 0.02], [0.54, L.wallH - 0.58, backZ - 0.042], [0.60, L.wallH - 1.12, backZ - 0.032]],
        [[0.70, L.wallH - 0.03, frontZ + 0.025], [0.66, L.wallH - 0.62, frontZ + 0.05], [0.74, L.wallH - 1.28, frontZ + 0.038], [0.68, L.dadoH + 0.24, frontZ + 0.042]],
        [[-0.36, L.wallH - 0.03, backZ - 0.02], [-0.32, L.wallH - 0.72, backZ - 0.045], [-0.38, L.dadoH + 0.38, backZ - 0.03]]
    ];
    const vineCount = mossDensity === 'overgrown' ? 4 : (mossDensity === 'lush' ? 3 : 2);
    for (let i = 0; i < vineCount; i++) {
        const pts = vineSpecs[i];
        const vineGeo = makeTaperedTube(pts, [0.026, 0.021, 0.015, 0.008].slice(0, pts.length), 14, 7);
        const vine = markNamedPart(makeMesh(`ruin_hanging_vine_${i + 1}`, vineGeo, matVine));
        animGroup.add(vine);
        vineGeo.dispose();
    }

    // Gnarled Strangler-Fig Root Climbing Asymmetric Left Side (lush & overgrown)
    if (mossDensity !== 'light') {
        const rootPts = [
            [-0.86, 0.01, frontZ + 0.06],
            [-0.82, L.dadoH + 0.14, frontZ + 0.045],
            [-0.76, L.dadoH + shaftH * 0.46, frontZ + 0.038],
            [-0.84, L.dadoH + shaftH * 0.82, frontZ + 0.048],
            [-0.72, L.wallH - 0.06, 0.04]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.062, 0.048, 0.038, 0.028, 0.020], 18, 8);
        const stranglerRoot = markNamedPart(makeMesh('ruin_strangler_root', rootGeo, matVine));
        animGroup.add(stranglerRoot);
        rootGeo.dispose();
    }

    // Tropical Ground & Parapet Fern Clumps
    const fernSpots = [
        [-0.76, 0.0, frontZ + 0.08, 0.34, 0.32],
        [0.64, L.wallH - 0.04, 0.02, 0.28, 0.24],
        [0.74, 0.0, backZ - 0.08, 0.30, 0.28]
    ];
    const fernCount = mossDensity === 'overgrown' ? 3 : (mossDensity === 'lush' ? 2 : 1);
    for (let i = 0; i < fernCount; i++) {
        const [fx, fy, fz, fw, fh] = fernSpots[i];
        const fern = makeGroundFoliageClump(`ruin_fern_clump_${i + 1}`, matLeaf, { blades: 7, width: fw, height: fh, tiltDeg: 38 });
        fern.position.set(fx, fy, fz);
        animGroup.add(fern);
    }

    // Standard 2m Modular Snap Sockets & Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheCenterY + 0.1, frontZ + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ruin_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
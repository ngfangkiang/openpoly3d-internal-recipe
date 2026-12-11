// Asset: modular_jungle_ruin_step | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m Jungle Ruin Step with optional alfarda cheek walls, overgrowth, braziers & carved glyphs.

export const meta = {
    id: 'modular_jungle_ruin_step',
    name: 'Modular Jungle Ruin Step',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_step'],
    sceneTags: ['jungle', 'ruin', 'temple', 'stairs', 'step', 'modular', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'obsidian_temple', 'sun_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasSideCheeks: { type: 'boolean', group: 'structure', default: true },
        overgrowthLevel: { type: 'select', group: 'structure', default: 'mossy', options: ['clean', 'mossy', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Temple Steps', values: { colorway: 'mossy_limestone', accentColor: '', stepHeight: 1.0, stepCount: 4, hasSideCheeks: true, overgrowthLevel: 'mossy', nightMode: false } },
        compact_min: { label: 'Low Bare Ruin Steps', values: { colorway: 'sun_sandstone', accentColor: '', stepHeight: 0.8, stepCount: 3, hasSideCheeks: false, overgrowthLevel: 'clean', nightMode: false } },
        grand_max: { label: 'Grand Overgrown Ascent', values: { colorway: 'obsidian_temple', accentColor: '#FF9E2C', stepHeight: 1.4, stepCount: 5, hasSideCheeks: true, overgrowthLevel: 'overgrown', nightMode: false } },
        night_or_state: { label: 'Lit Sanctum Night', values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', stepHeight: 1.2, stepCount: 4, hasSideCheeks: true, overgrowthLevel: 'mossy', nightMode: true } },
        alt_silhouette: { label: 'Wide Overgrown Flight', values: { colorway: 'sun_sandstone', accentColor: '#FF9E2C', stepHeight: 1.0, stepCount: 5, hasSideCheeks: false, overgrowthLevel: 'overgrown', nightMode: false } }
    },
    relatedAssets: ['modular_jungle_ruin_wall', 'modular_jungle_ruin_corner', 'jungle_temple_pillar', 'ancient_jungle_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'obsidian_temple', 'sun_sandstone'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepHeight = clamp(options.stepHeight, 0.8, 1.4, 1.0);
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const hasSideCheeks = options.hasSideCheeks !== undefined ? Boolean(options.hasSideCheeks) : true;
    const overgrowthLevel = pick(options.overgrowthLevel, ['clean', 'mossy', 'overgrown'], 'mossy');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stepHeight, stepCount, hasSideCheeks, overgrowthLevel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#7C857A', trim: '#5B645A', darkStone: '#444B44',
            moss: '#4D7D3A', leafTip: '#76A84E', vine: '#4F5C36',
            bronze: '#C49246', ember: '#FF9E2C', glyphBg: '#525B51', glyphInk: '#D4A857'
        },
        obsidian_temple: {
            stone: '#484E57', trim: '#323740', darkStone: '#252930',
            moss: '#3A6B46', leafTip: '#5C9662', vine: '#3B4A38',
            bronze: '#CFA052', ember: '#00E5FF', glyphBg: '#2B3038', glyphInk: '#6CE5F0'
        },
        sun_sandstone: {
            stone: '#C4A67A', trim: '#9C7E54', darkStone: '#785E3B',
            moss: '#5C8238', leafTip: '#89AB52', vine: '#5E5934',
            bronze: '#D4A24C', ember: '#FF9E2C', glyphBg: '#8C6E46', glyphInk: '#F0CFA0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const emberHex = resolveHex(accentColor, pal.ember);

    const stepRise = stepHeight / stepCount;
    const stepRun = 2.0 / stepCount;
    const cheekW = 0.22;
    const cheekCenterX = 0.85;
    const topPlinthH = stepHeight + (hasSideCheeks ? 0.22 : 0.14);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        halfW: 1.0,
        halfD: 1.0,
        stepHeight,
        stepCount,
        stepRise,
        stepRun,
        treadH: Math.min(0.068, stepRise * 0.28),
        treadNosing: 0.024,
        cheekW,
        cheekCenterX,
        innerTreadW: hasSideCheeks ? (cheekCenterX - cheekW * 0.5) * 2.0 - 0.02 : 1.984,
        topPlinthH,
        totalH: topPlinthH + 0.34,
        frontCheekH: Math.max(0.28, stepRise * 1.15),
        rBrazierBase: 0.095,
        rEmber: 0.056
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.totalH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.totalH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_ruin_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.91, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.0,
        microKind: 'bark', aoYRange: [0, L.totalH]
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02,
        microKind: 'bark'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.6 : 0.38,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.moss, tipColor: pal.leafTip
    });
    const matFern = makeMat('mat_ruin_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.0
    });

    const matGlyphFront = makeCanvasDecal('mat_ruin_glyph_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.glyphInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 4;
        const cols = 4;
        const cellW = (w - 48) / cols;
        for (let i = 0; i < cols; i++) {
            const cx = 24 + cellW * (i + 0.5);
            const cy = h * 0.5;
            ctx.strokeRect(cx - cellW * 0.36, cy - h * 0.26, cellW * 0.72, h * 0.52);
            ctx.beginPath();
            ctx.moveTo(cx - cellW * 0.2, cy);
            ctx.lineTo(cx, cy - h * 0.14);
            ctx.lineTo(cx + cellW * 0.2, cy);
            ctx.lineTo(cx, cy + h * 0.14);
            ctx.closePath();
            ctx.stroke();
        }
    }, { width: 512, height: 128, roughness: 0.86, metalness: 0.05 });

    const matGlyphRear = makeCanvasDecal('mat_ruin_glyph_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.glyphInk;
        ctx.lineWidth = 7;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.12, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r0 = Math.min(w, h) * 0.30;
            const r1 = Math.min(w, h) * 0.42;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * r0, h * 0.5 + Math.sin(a) * r0);
            ctx.lineTo(w * 0.5 + Math.cos(a) * r1, h * 0.5 + Math.sin(a) * r1);
            ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_dark) matByName.mat_ruin_dark.color.set(p.darkStone);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_ember, eHex, 0.38);
            setNightEmissive(matByName.mat_ruin_ember, eHex, 1.6);
        }
    });

    // 1. Primary Structural Steps (Non-overlapping Z slices, flatAxes: ['x'] for exact 2.000m seamless tiling)
    let firstRiserMesh = null;
    let lastRiserMesh = null;
    for (let i = 0; i < L.stepCount; i++) {
        const zFront = L.halfD - i * L.stepRun;
        const zRear = zFront - L.stepRun;
        const zMid = (zFront + zRear) * 0.5;
        const yTop = (i + 1) * L.stepRise;
        const riserH = Math.max(0.06, yTop - L.treadH);

        const riserGeo = makeRoundedBox(L.tileW, riserH, L.stepRun, 0.010, {
            segments: 1, smoothness: smooth, flatAxes: ['x']
        });
        const riser = markNamedPart(makeMesh(`step_riser_${i + 1}`, riserGeo, matStone));
        riser.position.set(0, riserH * 0.5, zMid);
        animGroup.add(riser);
        riserGeo.dispose();
        if (i === 0) firstRiserMesh = riser;
        if (i === L.stepCount - 1) lastRiserMesh = riser;

        const nosing = i === 0 ? 0.0 : L.treadNosing;
        const treadD = L.stepRun + nosing - 0.004;
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerTreadW, L.treadH, treadD, 0.014, 2, smooth));
        const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matTrim));
        tread.position.set(0, yTop - L.treadH * 0.5, zMid + nosing * 0.5);
        animGroup.add(tread);
        treadGeo.dispose();

        // Subtle protruding ashlar relief stones inboard of cheek/mating faces
        const ashlarCount = 2;
        for (let j = 0; j < ashlarCount; j++) {
            const ax = (j === 0 ? -1 : 1) * (0.28 + rand() * 0.24);
            const aw = 0.22 + rand() * 0.08;
            const ah = Math.min(0.11, L.stepRise * 0.42);
            const ashlarGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, smooth);
            const ashlar = makeMesh(`step_ashlar_${i + 1}_${j + 1}`, ashlarGeo, matDarkStone);
            ashlar.position.set(ax, yTop - L.treadH - ah * 0.55, zFront + 0.008);
            ashlar.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(ashlar);
            ashlarGeo.dispose();
        }
    }

    // Bronze temple inlay strips along top landing & front step threshold
    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerTreadW * 0.72, 0.014, 0.032, 0.005, 1, 2.6));
    for (const [idx, iy, iz] of [
        [1, L.stepRise + 0.004, L.halfD - L.stepRun * 0.42],
        [2, L.stepHeight + 0.004, -L.halfD + L.stepRun * 0.28],
        [3, L.stepHeight + 0.004, -L.halfD + L.stepRun * 0.72]
    ]) {
        const inlay = makeMesh(`step_bronze_inlay_${idx}`, inlayGeo, matBronze);
        inlay.position.set(0, iy, iz);
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    // 2. Rear Back-Wall Architectural Relief (Back-3/4 Polish)
    const rearBandH = Math.max(0.32, L.stepHeight - L.treadH - 0.08);
    const rearPanelGeo = makeRoundedBox(1.18, rearBandH * 0.78, 0.042, 0.010, 1, smooth);
    const rearPanel = markNamedPart(makeMesh('rear_frieze_frame', rearPanelGeo, matDarkStone));
    rearPanel.position.set(0, rearBandH * 0.5 + 0.03, -L.halfD + 0.012);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, rearBandH * 0.92, 0.068, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(sgn * 0.68, rearBandH * 0.46, -L.halfD + 0.022);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // 3. Optional Alfarda Side Cheek Walls & Carved Finials (Strictly inside |x| <= 0.972m)
    if (hasSideCheeks) {
        const cheekPts = [
            [0.95, 0.012],
            [0.95, L.frontCheekH],
            [-0.56, L.topPlinthH],
            [-0.95, L.topPlinthH],
            [-0.95, 0.012]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012, {
            axis: 'x', cornerRadius: 0.016, bevelSegments: 2
        }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.03, 0.064, 0.44, 0.012, 2, smooth));
        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.02, 0.16, 0.24, 0.016, 2, smooth));
        const crestGeo = makeRoundedBox(L.cheekW * 0.55, 0.065, 0.16, 0.010, 1, smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`ruin_cheek_${tag}`, cheekGeo, matTrim));
            cheek.position.set(sgn * L.cheekCenterX, 0, 0);
            animGroup.add(cheek);

            const cap = makeMesh(`cheek_top_cap_${tag}`, capGeo, matDarkStone);
            cap.position.set(sgn * L.cheekCenterX, L.topPlinthH + 0.024, -0.75);
            animGroup.add(cap);

            const finial = markNamedPart(makeMesh(`cheek_front_finial_${tag}`, finialGeo, matStone));
            finial.position.set(sgn * L.cheekCenterX, L.frontCheekH + 0.065, 0.82);
            animGroup.add(finial);

            const crest = makeMesh(`cheek_finial_crest_${tag}`, crestGeo, matBronze);
            crest.position.set(sgn * L.cheekCenterX, L.frontCheekH + 0.165, 0.80);
            animGroup.add(crest);
        }
        cheekGeo.dispose();
        capGeo.dispose();
        finialGeo.dispose();
        crestGeo.dispose();
    }

    // 4. Sculpted Temple Braziers on Rear Upper Corners (Watertight Lathe Bowls + Localized Ember Core)
    const brazierPts = [
        [0, 0],
        [L.rBrazierBase, 0],
        [L.rBrazierBase * 1.06, 0.035],
        [L.rBrazierBase * 0.68, 0.075],
        [L.rBrazierBase * 0.76, 0.115],
        [L.rBrazierBase * 1.42, 0.165],
        [L.rBrazierBase * 1.50, 0.215],
        [L.rBrazierBase * 1.24, 0.225],
        [L.rBrazierBase * 0.96, 0.175],
        [0, 0.165]
    ];
    const bowlGeo = makeLatheProfile(brazierPts, 14);
    const ringGeo = new THREE.TorusGeometry(L.rBrazierBase * 1.44, 0.012, 6, 16);
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));
    const plinthGeo = makeRoundedBox(0.24, 0.14, 0.24, 0.012, 1, smooth);

    const brazierBaseY = hasSideCheeks ? L.topPlinthH + 0.048 : L.stepHeight + 0.125;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (hasSideCheeks ? L.cheekCenterX : 0.80);
        const bz = -0.76;

        if (!hasSideCheeks) {
            const plinth = makeMesh(`brazier_plinth_${tag}`, plinthGeo, matDarkStone);
            plinth.position.set(bx, L.stepHeight + 0.065, bz);
            animGroup.add(plinth);
        }

        const bowl = markNamedPart(makeMesh(`temple_brazier_${tag}`, bowlGeo, matDarkStone));
        bowl.position.set(bx, brazierBaseY - 0.008, bz);
        animGroup.add(bowl);

        const ring = makeMesh(`brazier_bronze_ring_${tag}`, ringGeo, matBronze);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(bx, brazierBaseY + 0.185, bz);
        animGroup.add(ring);

        const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false));
        ember.position.set(bx, brazierBaseY + 0.225, bz);
        ember.rotation.set(0.25, sgn * 0.4, 0.15);
        animGroup.add(ember);
    }
    bowlGeo.dispose();
    ringGeo.dispose();
    emberGeo.dispose();
    plinthGeo.dispose();

    // 5. Carved Ancient Glyph Decals (Unobstructed Front & Rear Faces)
    if (firstRiserMesh) {
        const frontGlyphH = Math.min(0.14, (L.stepRise - L.treadH) * 0.72);
        mountSurfaceDecal('decal_front_glyph', firstRiserMesh, matGlyphFront, [Math.min(1.15, L.innerTreadW * 0.74), frontGlyphH], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    if (lastRiserMesh) {
        const rearGlyphSize = Math.min(0.42, rearBandH * 0.64);
        mountSurfaceDecal('decal_rear_glyph', lastRiserMesh, matGlyphRear, [rearGlyphSize, rearGlyphSize], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 6. Overgrowth: Moss Cushions, Jungle Ferns, Draped Vines & Fallen Rubble
    if (overgrowthLevel !== 'clean') {
        const mossSpots = [
            [-0.64, L.stepRise, L.halfD - L.stepRun * 0.32, 0.14, 0.045, 0.12],
            [0.58, L.stepRise * 2, L.halfD - L.stepRun * 1.45, 0.16, 0.050, 0.13],
            [-0.56, L.stepHeight, -L.halfD + L.stepRun * 0.35, 0.18, 0.052, 0.14],
            [0.62, L.stepHeight, -L.halfD + L.stepRun * 0.65, 0.15, 0.046, 0.12]
        ];
        if (hasSideCheeks) {
            mossSpots.push(
                [-L.cheekCenterX, L.frontCheekH + 0.14, 0.80, 0.10, 0.042, 0.11],
                [L.cheekCenterX, L.topPlinthH + 0.055, -0.60, 0.11, 0.044, 0.12]
            );
        }
        for (let m = 0; m < mossSpots.length; m++) {
            const [mx, my, mz, rx, ry, rz] = mossSpots[m];
            const blobGeo = makeSmoothBlob(1.0, {
                wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2,
                scaleX: rx, scaleY: ry, scaleZ: rz, seed: 100 + m * 7
            });
            const moss = makeMesh(`ruin_moss_${m + 1}`, blobGeo, matMoss);
            moss.position.set(mx, my + ry * 0.32, mz);
            moss.rotation.y = rand() * Math.PI;
            animGroup.add(moss);
            blobGeo.dispose();
        }

        const fernSpots = [
            [-0.66, L.stepRise - 0.01, L.halfD - L.stepRun * 0.25, 0.24, 0.22],
            [0.64, L.stepRise * 2 - 0.01, L.halfD - L.stepRun * 1.38, 0.26, 0.24],
            [-0.60, L.stepHeight - 0.01, -L.halfD + L.stepRun * 0.42, 0.28, 0.26]
        ];
        for (let f = 0; f < fernSpots.length; f++) {
            const [fx, fy, fz, fw, fh] = fernSpots[f];
            const fern = makeGroundFoliageClump(`jungle_fern_${f + 1}`, matFern, {
                blades: 5, width: fw, height: fh, tiltDeg: 32, shadow: true
            });
            fern.position.set(fx, fy, fz);
            fern.rotation.y = f * 1.1 + 0.3;
            animGroup.add(fern);
        }
    }

    if (overgrowthLevel === 'overgrown') {
        // Draped jungle root/vine tendrils hugging the left and right edges
        const vinePaths = [
            [
                [-0.78, L.stepHeight + 0.04, -0.78],
                [-0.70, L.stepHeight - 0.08, -0.35],
                [-0.68, L.stepHeight * 0.56, 0.18],
                [-0.66, L.stepRise + 0.02, 0.66],
                [-0.62, 0.02, 0.92]
            ],
            [
                [0.76, L.stepHeight + 0.04, -0.72],
                [0.68, L.stepHeight * 0.72, -0.18],
                [0.64, L.stepHeight * 0.38, 0.38],
                [0.68, 0.02, 0.88]
            ]
        ];
        for (let v = 0; v < vinePaths.length; v++) {
            const vineGeo = makeTaperedTube(vinePaths[v], [0.028, 0.024, 0.020, 0.016, 0.012], 14, 7, { capEnds: true });
            const vine = markNamedPart(makeMesh(`jungle_vine_${v + 1}`, vineGeo, matVine));
            animGroup.add(vine);
            vineGeo.dispose();
        }

        // Extra overgrown fern clumps + seated fallen ruin stones
        const extraFerns = [
            [0.64, L.stepRise - 0.01, L.halfD - L.stepRun * 0.35, 0.28, 0.25],
            [0.58, L.stepHeight - 0.01, -L.halfD + L.stepRun * 0.62, 0.30, 0.28]
        ];
        for (let ef = 0; ef < extraFerns.length; ef++) {
            const [fx, fy, fz, fw, fh] = extraFerns[ef];
            const fern = makeGroundFoliageClump(`jungle_fern_extra_${ef + 1}`, matFern, {
                blades: 6, width: fw, height: fh, tiltDeg: 36, shadow: true
            });
            fern.position.set(fx, fy, fz);
            fern.rotation.y = ef * 1.7 + 0.6;
            animGroup.add(fern);
        }

        const rubbleCoords = [
            [0.54, L.stepRise, L.halfD - L.stepRun * 0.45, 0.14, 0.08, 0.11],
            [-0.48, L.stepRise * 2, L.halfD - L.stepRun * 1.55, 0.12, 0.07, 0.10]
        ];
        for (let r = 0; r < rubbleCoords.length; r++) {
            const [rx, ry, rz, rw, rh, rd] = rubbleCoords[r];
            const rubGeo = makeFaceted(makeRoundedBox(rw, rh, rd, 0.015, 1, 2.2));
            const rub = makeMesh(`fallen_rubble_${r + 1}`, rubGeo, matStone);
            rub.position.set(rx, ry + rh * 0.5 - 0.010, rz);
            rub.rotation.set(0.06, r * 0.9 + 0.4, -0.05);
            animGroup.add(rub);
            rubGeo.dispose();
        }
    }

    // 7. Standard Modular 2m Snap Sockets & Sloped OBB Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeAngle = Math.atan2(L.stepHeight, L.tileD);
    const slopeLen = Math.hypot(L.tileD, L.stepHeight);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stepHeight * 0.5 - 0.06, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [1.0, 0.12, slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stepHeight * 0.35, -0.35],
        halfExtents: [1.0, L.stepHeight * 0.35, 0.65],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: dungeon_cracked_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (architectural_wall_arch) | Rig: static_diorama | Grid: 2.000m locked
export const meta = {
    id: 'dungeon_cracked_wall',
    name: 'Dungeon Cracked Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'breakable_wall_cue', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'cracked', 'modular', 'ruin', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        crackSeverity: { type: 'select', group: 'structure', default: 'fractured', options: ['hairline', 'fractured', 'breached'] },
        hasIronBrace: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fractured Crypt Wall', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, crackSeverity: 'fractured', hasIronBrace: true, nightMode: false } },
        compact_min: { label: 'Low Hairline Wall', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, crackSeverity: 'hairline', hasIronBrace: false, nightMode: false } },
        grand_max: { label: 'Tall Breached Keep', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, crackSeverity: 'breached', hasIronBrace: true, nightMode: false } },
        night_or_state: { label: 'Arcane Breach Night', values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, crackSeverity: 'breached', hasIronBrace: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Wall', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, crackSeverity: 'fractured', hasIronBrace: false, nightMode: false } }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_arch_gate', 'dungeon_rubble_pile', 'dungeon_wall_torch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const crackSeverity = pick(options.crackSeverity, ['hairline', 'fractured', 'breached'], 'fractured');
    const hasIronBrace = options.hasIronBrace !== undefined ? Boolean(options.hasIronBrace) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crackSeverity, hasIronBrace, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7784', trim: '#505865', mortar: '#363C46', moss: '#4A6E4E', wood: '#6E4726', iron: '#383F49', brass: '#C89B4B', rune: '#FF9E2C' },
        sandstone_keep: { stone: '#C5A97F', trim: '#967C58', mortar: '#66533B', moss: '#6B7D48', wood: '#7A502C', iron: '#3E424A', brass: '#D4A24C', rune: '#FF9E2C' },
        mossy_ruin: { stone: '#647269', trim: '#48544D', mortar: '#313A35', moss: '#3F8649', wood: '#573D28', iron: '#32383F', brass: '#B69452', rune: '#3FB950' },
        obsidian_vault: { stone: '#454A58', trim: '#313642', mortar: '#222630', moss: '#3B5C5A', wood: '#4A362C', iron: '#2A303A', brass: '#B89048', rune: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const halfGapMap = { hairline: 0.018, fractured: 0.048, breached: 0.095 };
    const halfGap = halfGapMap[crackSeverity];
    const dadoH = 0.42;
    const dadoCapH = 0.06;
    const friezeH = 0.14;
    const crownH = 0.08;
    const corniceH = friezeH + crownH;
    const shaftBotY = dadoH + dadoCapH;
    const shaftTopY = wallHeight - corniceH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoCapH,
        friezeH,
        crownH,
        corniceH,
        shaftBotY,
        shaftTopY,
        shaftH: shaftTopY - shaftBotY,
        endPierW: 0.34,
        bayHalfW: 0.66,
        bayDepth: 0.316,
        halfGap,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const matStone = makeMat('mat_cw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_cw_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMortar = makeMat('mat_cw_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_cw_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_cw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_cw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_cw_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_cw_glyph_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 20, w - 52, h - 40);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.74, h * 0.5);
        ctx.lineTo(w * 0.5, h - 42);
        ctx.lineTo(w * 0.26, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w * 0.5, h - 62);
        ctx.moveTo(w * 0.34, h * 0.36);
        ctx.lineTo(w * 0.66, h * 0.36);
        ctx.moveTo(w * 0.34, h * 0.64);
        ctx.lineTo(w * 0.66, h * 0.64);
        ctx.stroke();
    }, {
        width: 256, height: 256, roughness: 0.78, metalness: 0.05, alphaTest: 0.2,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_cw_stone) matByName.mat_cw_stone.color.set(p.stone);
        if (matByName.mat_cw_trim) matByName.mat_cw_trim.color.set(p.trim);
        if (matByName.mat_cw_mortar) matByName.mat_cw_mortar.color.set(p.mortar);
        if (matByName.mat_cw_moss) matByName.mat_cw_moss.color.set(p.moss);
        if (matByName.mat_cw_wood) matByName.mat_cw_wood.color.set(p.wood);
        if (matByName.mat_cw_iron) matByName.mat_cw_iron.color.set(p.iron);
        if (matByName.mat_cw_brass) matByName.mat_cw_brass.color.set(p.brass);
        if (matByName.mat_cw_rune) {
            matByName.mat_cw_rune.color.set(r);
            setDayEmissive(matByName.mat_cw_rune, r, 0.25);
            setNightEmissive(matByName.mat_cw_rune, r, 1.50);
        }
        if (matByName.mat_cw_glyph_decal) {
            setDayEmissive(matByName.mat_cw_glyph_decal, r, 0.12);
            setNightEmissive(matByName.mat_cw_glyph_decal, r, 0.95);
        }
    });

    // 1. Primary 3-Tier Modular Frame (Flat X = ±1.000m Mating Faces)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.wallD + 0.068, 0.010, 1, L.smooth)),
        matTrim
    ));
    dadoLedge.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoLedge);

    const pierGeo = makeRoundedBox(L.endPierW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH - 0.02, L.wallD + 0.028, 0.012, 1, L.smooth));
    let pilasterLeftMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_end_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.endPierW * 0.5), L.shaftBotY + L.shaftH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * 0.74, L.shaftBotY + L.shaftH * 0.5, 0);
        animGroup.add(pilaster);
        if (sgn < 0) pilasterLeftMesh = pilaster;
    }
    pierGeo.dispose();
    pilasterGeo.dispose();

    const corniceFrieze = markNamedPart(makeMesh(
        'wall_cornice_frieze',
        makeRoundedBox(L.wallW - 0.008, L.friezeH, L.wallD + 0.052, 0.010, 1, L.smooth),
        matTrim
    ));
    corniceFrieze.position.set(0, L.shaftTopY + L.friezeH * 0.5, 0);
    animGroup.add(corniceFrieze);

    const corniceCrown = markNamedPart(makeMesh(
        'wall_cornice_crown',
        makeRoundedBox(L.wallW, L.crownH, L.wallD + 0.088, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCrown.position.set(0, L.wallH - L.crownH * 0.5, 0);
    animGroup.add(corniceCrown);

    // 2. Sculpted 3D Jagged Crack Halves + Recessed Inner Mortar Core
    const crackSpine = [
        [-0.08, 0.0],
        [0.05, 0.18],
        [-0.06, 0.36],
        [0.09, 0.55],
        [-0.04, 0.74],
        [0.06, 0.90],
        [-0.02, 1.0]
    ];
    const leftPts = [[-L.bayHalfW - 0.008, 0]];
    for (let i = 0; i < crackSpine.length; i++) {
        const [cx, fracY] = crackSpine[i];
        const taper = (i === 0 || i === crackSpine.length - 1) ? 0.65 : 1.0;
        leftPts.push([cx - L.halfGap * taper, fracY * L.shaftH]);
    }
    leftPts.push([-L.bayHalfW - 0.008, L.shaftH]);

    const rightPts = [
        [crackSpine[0][0] + L.halfGap * 0.65, 0],
        [L.bayHalfW + 0.008, 0],
        [L.bayHalfW + 0.008, L.shaftH]
    ];
    for (let i = crackSpine.length - 1; i >= 0; i--) {
        const [cx, fracY] = crackSpine[i];
        const taper = (i === 0 || i === crackSpine.length - 1) ? 0.65 : 1.0;
        if (i === 0) break;
        rightPts.push([cx + L.halfGap * taper, fracY * L.shaftH]);
    }

    const crackLeftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leftPts, L.bayDepth, 0.008, { axis: 'z', cornerRadius: 0.005 }));
    const crackLeft = markNamedPart(makeMesh('wall_shaft_cracked_l', crackLeftGeo, matStone));
    crackLeft.position.set(0, L.shaftBotY, 0);
    animGroup.add(crackLeft);
    crackLeftGeo.dispose();

    const crackRightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rightPts, L.bayDepth, 0.008, { axis: 'z', cornerRadius: 0.005 }));
    const crackRight = markNamedPart(makeMesh('wall_shaft_cracked_r', crackRightGeo, matStone));
    crackRight.position.set(0, L.shaftBotY, 0);
    animGroup.add(crackRight);
    crackRightGeo.dispose();

    const coreDepth = crackSeverity === 'breached' ? L.bayDepth - 0.19 : L.bayDepth - 0.13;
    const coreH = crackSeverity === 'breached' ? L.shaftH * 0.42 : L.shaftH - 0.04;
    const fissureCore = markNamedPart(makeMesh(
        'wall_fissure_core',
        makeRoundedBox(0.38, coreH, coreDepth, 0.008, 1, 2.4),
        matMortar
    ));
    fissureCore.position.set(0.01, L.shaftBotY + coreH * 0.5 + 0.02, 0);
    animGroup.add(fissureCore);

    if (crackSeverity === 'breached') {
        const upperCore = makeMesh('wall_fissure_core_top', makeRoundedBox(0.36, L.shaftH * 0.28, coreDepth, 0.008, 1, 2.4), matMortar);
        upperCore.position.set(-0.01, L.shaftTopY - L.shaftH * 0.14 - 0.02, 0);
        animGroup.add(upperCore);
    }

    // 3. Localized Arcane Crystal Veins inside Fissure (<= 10% Night Emissive Accent)
    const veinGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    const veinSpecs = [
        [0.01, L.shaftBotY + L.shaftH * 0.34, 0.0, 0.7, 2.2, 0.7],
        [0.03, L.shaftBotY + L.shaftH * 0.64, 0.0, 0.65, 2.0, 0.65]
    ];
    if (crackSeverity === 'breached') {
        veinSpecs.push([-0.02, L.shaftBotY + L.shaftH * 0.49, 0.0, 0.85, 2.6, 0.85]);
    }
    for (let i = 0; i < veinSpecs.length; i++) {
        const [vx, vy, vz, sx, sy, sz] = veinSpecs[i];
        const vein = markNamedPart(makeMesh(`wall_fissure_vein_${i + 1}`, veinGeo, matRune, false));
        vein.position.set(vx, vy, vz);
        vein.scale.set(sx, sy, sz);
        vein.rotation.set(0.15 * (i - 1), i * 0.7, (i % 2 === 0 ? 1 : -1) * 0.22);
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // 4. Anti-Tiling Ashlar Relief Stones (Front + Back, Inboard of |x| <= 0.85)
    const ashlarSpecs = [
        [-0.44, L.shaftBotY + L.shaftH * 0.18, L.bayDepth * 0.5 + 0.006, 0.24, 0.14],
        [0.42, L.shaftBotY + L.shaftH * 0.32, L.bayDepth * 0.5 + 0.006, 0.26, 0.15],
        [-0.38, L.shaftBotY + L.shaftH * 0.62, L.bayDepth * 0.5 + 0.006, 0.22, 0.14],
        [0.44, L.shaftBotY + L.shaftH * 0.78, L.bayDepth * 0.5 + 0.006, 0.25, 0.13],
        [-0.42, L.shaftBotY + L.shaftH * 0.26, -(L.bayDepth * 0.5 + 0.006), 0.24, 0.14],
        [0.40, L.shaftBotY + L.shaftH * 0.48, -(L.bayDepth * 0.5 + 0.006), 0.26, 0.15],
        [-0.40, L.shaftBotY + L.shaftH * 0.74, -(L.bayDepth * 0.5 + 0.006), 0.23, 0.14],
        [0.46, L.shaftBotY + L.shaftH * 0.16, -(L.bayDepth * 0.5 + 0.006), 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.026, 0.007, 1, 2.4));
        const stone = makeMesh(`wall_ashlar_${i + 1}`, geo, i % 3 === 0 ? matTrim : matStone);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.055;
        animGroup.add(stone);
        geo.dispose();
    }

    // 5. Displaced Crack-Edge Stones & Timber Shoring (Severity-Driven Structure)
    if (crackSeverity !== 'hairline') {
        const wedgeSpecs = [
            [-0.14, L.shaftBotY + L.shaftH * 0.45, L.bayDepth * 0.5 + 0.012, 0.14, 0.11, 0.18],
            [0.16, L.shaftBotY + L.shaftH * 0.70, -(L.bayDepth * 0.5 + 0.012), 0.15, 0.10, -0.16]
        ];
        for (let i = 0; i < wedgeSpecs.length; i++) {
            const [wx, wy, wz, ww, wh, rotZ] = wedgeSpecs[i];
            const wGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ww, wh, 0.048, 0.008, 1, 2.3)));
            const wedge = makeMesh(`wall_displaced_stone_${i + 1}`, wGeo, matTrim);
            wedge.position.set(wx, wy, wz);
            wedge.rotation.set(0.08 * (i === 0 ? 1 : -1), 0.12, rotZ);
            animGroup.add(wedge);
            wGeo.dispose();
        }
    }

    if (crackSeverity === 'breached') {
        const beam = markNamedPart(makeStrutBetween(
            'wall_timber_shoring',
            [-0.46, L.shaftBotY + L.shaftH * 0.28, L.bayDepth * 0.5 + 0.028],
            [0.44, L.shaftBotY + L.shaftH * 0.56, L.bayDepth * 0.5 + 0.028],
            [0.042, 0.038],
            matWood,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        ));
        beam.rotation.z += 0.0;
        const braceBack = makeStrutBetween(
            'wall_timber_shoring_back',
            [0.42, L.shaftBotY + L.shaftH * 0.24, -(L.bayDepth * 0.5 + 0.028)],
            [-0.44, L.shaftBotY + L.shaftH * 0.50, -(L.bayDepth * 0.5 + 0.028)],
            [0.038, 0.036],
            matWood,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        braceBack.rotation.z += 0.0;
    }

    // 6. Optional Riveted Iron Repair Straps & Hanging Shackle (Structure Toggle)
    if (hasIronBrace) {
        const strapHeights = [L.shaftBotY + L.shaftH * 0.24, L.shaftBotY + L.shaftH * 0.72];
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.068, 0.022, 0.006, 1, 2.6));
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.028, 0.008, 1, 2.5));
        const rivetGeo = new THREE.CylinderGeometry(0.013, 0.015, 0.016, 8);
        rivetGeo.rotateX(Math.PI * 0.5);

        for (let si = 0; si < strapHeights.length; si++) {
            const sy = strapHeights[si];
            for (const fz of [1, -1]) {
                const sideTag = fz > 0 ? 'f' : 'b';
                const zSurf = fz * (L.bayDepth * 0.5 + 0.016);
                const strap = markNamedPart(makeMesh(`iron_brace_strap_${si + 1}_${sideTag}`, strapGeo, matIron));
                strap.position.set(0, sy, zSurf);
                animGroup.add(strap);

                for (const rx of [-0.30, 0.30]) {
                    const rTag = rx < 0 ? 'l' : 'r';
                    const rivet = makeMesh(`iron_rivet_${si + 1}_${sideTag}_${rTag}`, rivetGeo, matBrass);
                    rivet.position.set(rx, sy, zSurf + fz * 0.011);
                    animGroup.add(rivet);
                }
            }
        }

        const anchorPlate = markNamedPart(makeMesh('iron_shackle_plate', plateGeo, matIron));
        anchorPlate.position.set(0.46, L.shaftBotY + L.shaftH * 0.50, L.bayDepth * 0.5 + 0.014);
        animGroup.add(anchorPlate);

        const rShackle = 0.056;
        const shackleGeo = new THREE.TorusGeometry(rShackle, 0.012, 6, 12);
        const shackleRing = markNamedPart(makeMesh('iron_shackle_ring', shackleGeo, matIron));
        shackleRing.position.set(0.46, L.shaftBotY + L.shaftH * 0.50 - 0.052, L.bayDepth * 0.5 + 0.030);
        shackleRing.rotation.x = 0.12;
        animGroup.add(shackleRing);

        strapGeo.dispose();
        plateGeo.dispose();
        rivetGeo.dispose();
        shackleGeo.dispose();
    }

    // 7. Grounded Rubble Chunks & Crevice Moss Clusters (Front, Back & Top Detail)
    const rubbleCount = crackSeverity === 'hairline' ? 4 : (crackSeverity === 'fractured' ? 6 : 8);
    const rubblePresets = [
        [-0.22, 0.25, 0.095, 0.62],
        [0.14, 0.28, 0.115, 0.56],
        [-0.06, -0.25, 0.090, 0.60],
        [0.26, -0.23, 0.082, 0.64],
        [0.02, 0.34, 0.075, 0.58],
        [-0.36, 0.24, 0.072, 0.66],
        [0.34, 0.26, 0.088, 0.55],
        [-0.24, -0.27, 0.085, 0.58]
    ];
    for (let i = 0; i < rubbleCount; i++) {
        const [rx, rz, rRad, scaleY] = rubblePresets[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
            wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.1, scaleX: 1.15, scaleY, scaleZ: 0.95, seed: 41 + i * 13
        })));
        const chunk = makeMesh(`wall_rubble_${i + 1}`, rGeo, i % 2 === 0 ? matStone : matTrim);
        chunk.position.set(rx, rRad * scaleY * 0.62, rz);
        chunk.rotation.y = rand() * Math.PI * 2;
        animGroup.add(chunk);
        rGeo.dispose();
    }

    const mossSpecs = [
        [-0.12, L.dadoH + L.dadoCapH + 0.015, L.bayDepth * 0.5 + 0.018, 0.078],
        [0.16, L.wallH - 0.012, 0.04, 0.072]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mRad] = mossSpecs[i];
        const mGeo = makeSmoothBlob(mRad, { wSeg: 7, hSeg: 6, amp: 0.18, freq: 2.5, scaleX: 1.4, scaleY: 0.52, scaleZ: 0.9, seed: 77 + i * 19 });
        const moss = makeMesh(`wall_moss_tuft_${i + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
        mGeo.dispose();
    }

    // 8. Chiseled Dungeon Rune Decal on Unobstructed Outer Left Pilaster
    if (pilasterLeftMesh) {
        mountSurfaceDecal('wall_glyph_decal', pilasterLeftMesh, matGlyphDecal, [0.11, 0.20], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.24], conformToSurface: 'auto'
        });
    }

    // 9. Standard 2m Modular Snap Sockets & Wall Mount + Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.74, L.shaftBotY + L.shaftH * 0.58, L.wallD * 0.5 + 0.016], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
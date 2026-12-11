// Asset: arena_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched stone arena bridge with vaulted masonry span, crenellated parapets, and wrought-iron fire braziers.
// Archetype: #13 road_track_bridge | Rig: static_diorama | Grid-Locked 6.0m

export const meta = {
    id: 'arena_stone_bridge',
    name: 'Arena Stone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'arena', 'stone', 'arch', 'colosseum', 'medieval', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_arena', options: ['travertine_arena', 'obsidian_colosseum', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        parapetPillarCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Imperial Travertine Span', values: { colorway: 'travertine_arena', accentColor: '', archHeight: 1.35, parapetPillarCount: 3, hasBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Bare Arena Arch', values: { colorway: 'travertine_arena', accentColor: '', archHeight: 0.95, parapetPillarCount: 2, hasBraziers: false, nightMode: false } },
        grand_max: { label: 'Grand Citadel Viaduct', values: { colorway: 'mossy_citadel', accentColor: '', archHeight: 1.85, parapetPillarCount: 4, hasBraziers: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Torchlit Span', values: { colorway: 'obsidian_colosseum', accentColor: '#FF6B2C', archHeight: 1.50, parapetPillarCount: 3, hasBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Battlement Bridge', values: { colorway: 'mossy_citadel', accentColor: '#00E5FF', archHeight: 1.20, parapetPillarCount: 4, hasBraziers: false, nightMode: false } }
    },
    relatedAssets: ['arena_gate_portcullis', 'arena_stone_pillar', 'arena_brazier_stand', 'arena_cobble_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_arena', 'obsidian_colosseum', 'mossy_citadel'], 'travertine_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.85, 1.35);
    const parapetPillarCount = clampInt(options.parapetPillarCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetPillarCount, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_arena: {
            stone: '#C6B79E', trim: '#A8967B', paver: '#938672',
            iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', ember: '#FF8C2B'
        },
        obsidian_colosseum: {
            stone: '#484D56', trim: '#666D7A', paver: '#353A42',
            iron: '#262B32', brass: '#D4A24C', cloth: '#8E2434', ember: '#FF5A2C'
        },
        mossy_citadel: {
            stone: '#7C857E', trim: '#9AA396', paver: '#626B64',
            iron: '#373F47', brass: '#BFA054', cloth: '#2F6F4E', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_arena;
    const emberHex = resolveHex(accentColor, pal.ember);

    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);
    const deckBaseY = archHeight + 0.34;
    const deckH = 0.24;
    const deckTopY = deckBaseY + deckH;
    const curbH = 0.14;
    const parapetH = 0.72;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.0,
        curbW: 0.42,
        parapetW: 0.44,
        spandrelThick: 0.54,
        totalW: 4.88,
        archH: archHeight,
        archHalfSpan: 1.92,
        deckBaseY,
        deckH,
        deckTopY,
        curbH,
        parapetH,
        parapetTopY: deckTopY + curbH + parapetH,
        pillarCount: parapetPillarCount
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45,
        weathering: roleProfile?.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.35,
        weathering: roleProfile?.weatheringPreset || 'subtle'
    });
    const matPaver = makeMat('mat_bridge_paver', 'primary_surface', {
        color: pal.paver, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.40,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_bridge_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_bridge_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_arena_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5DFAA';
        ctx.lineWidth = w * 0.024;
        for (let i = -3; i <= 3; i++) {
            const ang = (i * 0.24) - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rOuter * 0.48, cy + Math.sin(ang) * rOuter * 0.48, w * 0.042, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#F5DFAA';
        ctx.font = `bold ${Math.round(w * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', cx, cy + h * 0.03, w * 0.55);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.35 });

    const decalRoadSigil = makeCanvasDecal('decal_arena_road_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.78)';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(212, 162, 76, 0.72)';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r1 = w * 0.14;
            const r2 = w * 0.30;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.lineTo(cx + Math.cos(a + 0.14) * r1, cy + Math.sin(a + 0.14) * r1);
            ctx.lineTo(cx + Math.cos(a - 0.14) * r1, cy + Math.sin(a - 0.14) * r1);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 512, clipCircle: true, transparent: true, polygonOffset: true, roughness: 0.64, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_arena;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_paver) matByName.mat_bridge_paver.color.set(p.paver);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_cloth) matByName.mat_bridge_cloth.color.set(p.cloth);
        if (matByName.mat_bridge_ember) {
            matByName.mat_bridge_ember.color.set(eHex);
            setDayEmissive(matByName.mat_bridge_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_bridge_ember, eHex, 1.65);
        }
    });

    // --- 1. Primary Masonry Arch Spandrels & Central Barrel Vault ---
    const archBevel = 0.024;
    const uMax = L.halfSnap - archBevel;
    const archSegs = lodSeg(18, 12);
    const spandrelPts = [
        [-uMax, 0],
        [-uMax, L.deckBaseY + 0.04],
        [uMax, L.deckBaseY + 0.04],
        [uMax, 0],
        [L.archHalfSpan, 0]
    ];
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        const u = Math.cos(theta) * L.archHalfSpan;
        const v = Math.sin(theta) * L.archH;
        spandrelPts.push([u, v]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelThick, archBevel, { axis: 'x', bevelSegments: 2 });

    const vaultThick = 0.28;
    const vaultPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        vaultPts.push([Math.cos(theta) * (L.archHalfSpan + vaultThick), Math.sin(theta) * (L.archH + vaultThick)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const theta = (i / archSegs) * Math.PI;
        vaultPts.push([Math.cos(theta) * L.archHalfSpan, Math.sin(theta) * L.archH]);
    }
    const vaultSpanW = L.totalW - L.spandrelThick * 2 + 0.12;
    const vaultGeo = makeBeveledExtrude(vaultPts, vaultSpanW, 0.014, { axis: 'x', bevelSegments: 1 });
    const barrelVault = markNamedPart(makeMesh('bridge_vault_barrel', vaultGeo, matTrim));
    barrelVault.position.set(0, 0, 0);
    animGroup.add(barrelVault);

    const abutmentW = L.totalW - L.spandrelThick * 2 + 0.14;
    const abutmentD = L.halfSnap - L.archHalfSpan + 0.08;
    const abutmentGeo = makeRoundedBox(abutmentW, L.deckBaseY + 0.04, abutmentD, 0.02, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'rear';
        const abut = markNamedPart(makeMesh(`bridge_abutment_core_${zTag}`, abutmentGeo, matTrim));
        abut.position.set(0, (L.deckBaseY + 0.04) * 0.5, zSgn * (L.halfSnap - abutmentD * 0.5));
        animGroup.add(abut);
    }
    abutmentGeo.dispose();

    // --- 2. Roadway Deck, Flagstone Runner, Expansion Joints & Recessed Drains ---
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matPaver
    ));
    roadDeck.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const medRadius = 0.72;
    const medSlabGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [medRadius, 0], [medRadius, 0.018], [medRadius - 0.03, 0.024], [0, 0.024]
    ], lodSeg(16, 12)));
    const centerMedallion = markNamedPart(makeMesh('bridge_center_medallion', medSlabGeo, matTrim));
    centerMedallion.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(centerMedallion);
    mountSurfaceDecal('decal_center_sigil', centerMedallion, decalRoadSigil, [medRadius * 1.65, medRadius * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const paverBlockGeo = makeRoundedBox(0.86, 0.018, 0.62, 0.006, 1, smoothVal);
    for (const pz of [-2.32, -1.48, 1.48, 2.32]) {
        const paver = makeMesh(`bridge_runner_flagstone_${pz > 0 ? 'f' : 'r'}_${Math.abs(Math.round(pz * 10))}`, paverBlockGeo, matTrim);
        paver.position.set(0, L.deckTopY + 0.007, pz);
        animGroup.add(paver);
    }
    paverBlockGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.24, 0.018, 0.08, 0.004, 1, 2.6));
    for (const ez of [-2.84, 2.84]) {
        const ej = makeMesh(`bridge_expansion_joint_${ez > 0 ? 'f' : 'r'}`, expJointGeo, matIron);
        ej.position.set(0, L.deckTopY + 0.006, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.38, 0.06, 0.54, 0.045, 0.040, 0.006, { upAxis: '+y' });
    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, 0.18, 0.016, 1, smoothVal));
    const pierFootGeo = makeRoundedBox(L.spandrelThick + 0.18, 0.26, 0.96, 0.022, 1, smoothVal);
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spandrelThick + 0.08, 0.20, 0.26, 0.016, 1, smoothVal));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spandrelThick + 0.18, 0.34, 0.36, 0.022, { segments: 1, smoothness: smoothVal, taper: 1.22 }));
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const curbGeo = makeRoundedBox(L.curbW, L.deckH + L.curbH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const parapetWallGeo = makeRoundedBox(L.parapetW - 0.08, L.parapetH - 0.10, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const parapetCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.06, 0.12, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.16, L.parapetH + 0.16, 0.58, 0.020, 1, smoothVal));
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.26, 0.14, 0.68, 0.020, { segments: 1, smoothness: smoothVal, taper: 0.90 }));
    const pillarFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.32, 0.018, { segments: 1, smoothness: smoothVal, taper: 0.72 }));
    const stepLanternGeo = makeRoundedBox(0.05, 0.09, 0.16, 0.008, 1, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.024, 6);
    const ringGeo = new THREE.TorusGeometry(0.11, 0.022, 6, 10);

    // Brazier shared geometries (watertight lathe + ember mound)
    const brazierBaseGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.15, 0.05], [0.09, 0.10], [0.08, 0.22], [0.13, 0.28], [0, 0.28]
    ], lodSeg(10, 8));
    const brazierBowlGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.22, 0.08], [0.27, 0.19], [0.24, 0.21], [0.18, 0.12], [0, 0.10]
    ], lodSeg(12, 8));
    const emberBlobGeo = makeSmoothBlob(0.17, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 17 });

    // --- 3. Symmetric Left/Right Arch Walls, Parapets, Piers & Braziers ---
    const parapetWalls = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrelX = sgn * (L.totalW * 0.5 - L.spandrelThick * 0.5);

        const spandrel = markNamedPart(makeMesh(`bridge_arch_wall_${tag}`, spandrelGeo, matStone));
        spandrel.position.set(spandrelX, 0, 0);
        animGroup.add(spandrel);

        for (const fz of [-2.46, 2.46]) {
            const foot = makeMesh(`bridge_abutment_plinth_${tag}_${fz > 0 ? 'f' : 'r'}`, pierFootGeo, matTrim);
            foot.position.set(spandrelX + sgn * 0.03, 0.13, fz);
            animGroup.add(foot);
        }

        // Radial voussoir arch ring blocks
        const voussoirAngles = [0.28, 0.62, 0.96, 1.30, 1.84, 2.18, 2.52, 2.86];
        for (let vi = 0; vi < voussoirAngles.length; vi++) {
            const a = voussoirAngles[vi];
            const vz = Math.cos(a) * (L.archHalfSpan + 0.08);
            const vy = Math.sin(a) * (L.archH + 0.08);
            const vb = makeMesh(`bridge_voussoir_${tag}_${vi + 1}`, voussoirGeo, matTrim);
            vb.position.set(spandrelX + sgn * 0.02, vy, vz);
            vb.rotation.x = Math.PI * 0.5 - a;
            animGroup.add(vb);
        }

        // Hero central keystone with arena crest medallion
        const keystone = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
        keystone.position.set(spandrelX + sgn * 0.05, L.archH + 0.12, 0);
        animGroup.add(keystone);
        mountSurfaceDecal(`decal_keystone_crest_${tag}`, keystone, decalCrest, [0.28, 0.28], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        // Cornice molding & water spouts
        const cornice = markNamedPart(makeMesh(`bridge_cornice_${tag}`, corniceGeo, matTrim));
        cornice.position.set(sgn * (L.totalW * 0.5 + 0.04), L.deckBaseY + L.deckH * 0.5, 0);
        animGroup.add(cornice);

        for (const sz of [-1.45, 1.45]) {
            const spout = makeMesh(`bridge_waterspout_${tag}_${sz > 0 ? 'f' : 'r'}`, spoutGeo, matTrim);
            spout.position.set(sgn * (L.totalW * 0.5 + 0.16), L.deckBaseY + 0.06, sz);
            animGroup.add(spout);
        }

        // Curb & recessed storm drain
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckBaseY + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(curb);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckTopY - 0.022, sgn * 1.40);
        animGroup.add(drain);

        // Parapet wall & coping
        const parapetX = sgn * (L.totalW * 0.5 - L.parapetW * 0.5);
        const wallY = L.deckTopY + L.curbH + (L.parapetH - 0.10) * 0.5;
        const pWall = markNamedPart(makeMesh(`bridge_parapet_wall_${tag}`, parapetWallGeo, matStone));
        pWall.position.set(parapetX, wallY, 0);
        animGroup.add(pWall);
        parapetWalls.push(pWall);

        const coping = makeMesh(`bridge_parapet_coping_${tag}`, parapetCopingGeo, matTrim);
        coping.position.set(parapetX, L.parapetTopY - 0.06, 0);
        animGroup.add(coping);

        // Recessed decorative arena niche on outer parapet midpoint
        const outerNicheGeo = makeRecessedPanel(0.14, 0.34, 1.10, 0.06, 0.065, 0.010, { upAxis: sgn > 0 ? '+x' : '-x' });
        const outerNiche = makeMesh(`bridge_parapet_niche_${tag}`, outerNicheGeo, matTrim);
        outerNiche.position.set(parapetX + sgn * (L.parapetW * 0.5 - 0.02), wallY + 0.02, 0);
        animGroup.add(outerNiche);
        outerNicheGeo.dispose();

        // Parapet piers & optional wrought-iron fire braziers
        const zSpan = L.snap - 1.12;
        for (let pi = 0; pi < L.pillarCount; pi++) {
            const t = L.pillarCount === 1 ? 0.5 : pi / (L.pillarCount - 1);
            const pz = -zSpan * 0.5 + t * zSpan;
            const shaftY = L.deckTopY + L.curbH + (L.parapetH + 0.16) * 0.5;

            const pier = markNamedPart(makeMesh(`parapet_pier_${tag}_${pi + 1}`, pillarShaftGeo, matStone));
            pier.position.set(parapetX, shaftY, pz);
            animGroup.add(pier);

            const capTopY = L.deckTopY + L.curbH + L.parapetH + 0.24;
            const cap = makeMesh(`parapet_cap_${tag}_${pi + 1}`, pillarCapGeo, matTrim);
            cap.position.set(parapetX, capTopY - 0.07, pz);
            animGroup.add(cap);

            // Recessed inner curb-side step marker glow
            const lantern = makeMesh(`parapet_step_lantern_${tag}_${pi + 1}`, stepLanternGeo, matEmber, false);
            lantern.position.set(parapetX - sgn * (L.parapetW * 0.5 + 0.07), L.deckTopY + L.curbH + 0.20, pz);
            animGroup.add(lantern);

            // Outer wrought-iron mooring ring & brass stud
            const ring = makeMesh(`parapet_iron_ring_${tag}_${pi + 1}`, ringGeo, matIron);
            ring.position.set(parapetX + sgn * (L.parapetW * 0.5 + 0.09), shaftY - 0.06, pz);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);

            const stud = makeMesh(`parapet_brass_stud_${tag}_${pi + 1}`, rivetGeo, matBrass, false);
            stud.position.set(parapetX + sgn * (L.parapetW * 0.5 + 0.08), shaftY + 0.05, pz);
            stud.rotation.z = Math.PI * 0.5;
            animGroup.add(stud);

            if (hasBraziers) {
                const bBase = makeMesh(`brazier_pedestal_${tag}_${pi + 1}`, brazierBaseGeo, matIron);
                bBase.position.set(parapetX, capTopY - 0.015, pz);
                animGroup.add(bBase);

                const bBowl = markNamedPart(makeMesh(`brazier_bowl_${tag}_${pi + 1}`, brazierBowlGeo, matIron));
                bBowl.position.set(parapetX, capTopY + 0.24, pz);
                animGroup.add(bBowl);

                const bEmber = makeMesh(`brazier_ember_${tag}_${pi + 1}`, emberBlobGeo, matEmber, false);
                bEmber.position.set(parapetX, capTopY + 0.42, pz);
                bEmber.rotation.y = rand() * Math.PI * 2;
                animGroup.add(bEmber);

                const bTrim = makeMesh(`brazier_brass_band_${tag}_${pi + 1}`, new THREE.TorusGeometry(0.245, 0.018, 6, 12), matBrass, false);
                bTrim.position.set(parapetX, capTopY + 0.42, pz);
                bTrim.rotation.x = Math.PI * 0.5;
                animGroup.add(bTrim);
            } else {
                const finial = makeMesh(`parapet_finial_${tag}_${pi + 1}`, pillarFinialGeo, matTrim);
                finial.position.set(parapetX, capTopY + 0.05, pz);
                animGroup.add(finial);
            }
        }
    }

    // --- 4. Hero Asymmetry: Left Arena Banner Standard & Right Stone Milestone ---
    const bannerX = L.totalW * 0.5 + 0.08;
    const bannerBaseY = L.deckBaseY + L.deckH + 0.04;
    const poleGeo = makeLatheProfile([
        [0, 0], [0.042, 0], [0.036, 1.55], [0.068, 1.62], [0.022, 1.78], [0, 1.82]
    ], 8);
    const bannerPole = markNamedPart(makeMesh('arena_banner_pole_l', poleGeo, matBrass));
    bannerPole.position.set(bannerX, bannerBaseY, -0.58);
    animGroup.add(bannerPole);

    const crossbarGeo = makeRoundedBox(0.05, 0.05, 0.56, 0.012, 1, 2.5);
    const crossbar = makeMesh('arena_banner_crossbar_l', crossbarGeo, matIron);
    crossbar.position.set(bannerX + 0.04, bannerBaseY + 1.46, -0.58);
    animGroup.add(crossbar);

    const pennantGeo = makeSubdividedSheet(0.46, 0.96, 0.016, {
        segX: 5, segY: 7, topWidthRatio: 1.0, bottomWidthRatio: 0.45,
        curveZ: 0.08, pleatAmp: 0.024, pleatCount: 3, centered: false
    });
    const bannerCloth = markNamedPart(makeMesh('arena_banner_pennant_l', pennantGeo, matCloth));
    bannerCloth.position.set(bannerX + 0.05, bannerBaseY + 1.45, -0.58);
    bannerCloth.rotation.y = Math.PI * 0.5;
    bannerCloth.receiveShadow = false;
    animGroup.add(bannerCloth);

    // Opposite-side weathered stone milestone tucked beside right curb entry
    const milestoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.46, 0.22, 0.035, { segments: 1, smoothness: 2.3, taper: 0.84 }));
    const milestone = markNamedPart(makeMesh('arena_stone_milestone_r', milestoneGeo, matTrim));
    milestone.position.set(-(L.roadW * 0.5 - 0.16), L.deckTopY + 0.21, 2.15);
    milestone.rotation.set((rand() - 0.5) * 0.04, 0.14, (rand() - 0.5) * 0.05);
    animGroup.add(milestone);

    // Cleanup shared temporary geometries
    spandrelGeo.dispose(); drainGeo.dispose(); spoutGeo.dispose(); pierFootGeo.dispose();
    voussoirGeo.dispose(); keystoneGeo.dispose(); corniceGeo.dispose(); curbGeo.dispose();
    parapetWallGeo.dispose(); parapetCopingGeo.dispose(); pillarShaftGeo.dispose();
    pillarCapGeo.dispose(); pillarFinialGeo.dispose(); stepLanternGeo.dispose();
    rivetGeo.dispose(); ringGeo.dispose(); brazierBaseGeo.dispose(); brazierBowlGeo.dispose();
    emberBlobGeo.dispose();

    // --- 5. Standard Modular Sockets & Analytical Colliders ---
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetWalls[0], { name: 'col_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetWalls[1], { name: 'col_parapet_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_abutment_rear', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, -(L.halfSnap - abutmentD * 0.5)],
        halfExtents: [L.totalW * 0.5, L.deckBaseY * 0.5, abutmentD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_front', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, L.halfSnap - abutmentD * 0.5],
        halfExtents: [L.totalW * 0.5, L.deckBaseY * 0.5, abutmentD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
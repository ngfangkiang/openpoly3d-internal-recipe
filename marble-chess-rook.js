// Asset: marble_chess_rook | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'marble_chess_rook',
    name: 'Marble Chess Rook',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_prop'],
    sceneTags: ['chess', 'rook', 'marble', 'boardgame', 'tabletop', 'castle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_white', options: ['carrara_white', 'nero_obsidian', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        merlonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasGildedInlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Carrara Rook', values: { colorway: 'carrara_white', accentColor: '', towerHeight: 0.44, merlonCount: 6, hasGildedInlay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Pocket Rook', values: { colorway: 'nero_obsidian', accentColor: '', towerHeight: 0.34, merlonCount: 4, hasGildedInlay: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grandmaster Citadel Rook', values: { colorway: 'emerald_jade', accentColor: '', towerHeight: 0.56, merlonCount: 8, hasGildedInlay: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Runed Rook', values: { colorway: 'nero_obsidian', accentColor: '#00E5FF', towerHeight: 0.46, merlonCount: 6, hasGildedInlay: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Monolith Rook', values: { colorway: 'carrara_white', accentColor: '#D4A24C', towerHeight: 0.48, merlonCount: 4, hasGildedInlay: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['marble_chess_knight', 'marble_chess_queen', 'inlaid_wooden_chessboard', 'antique_chess_clock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_white', 'nero_obsidian', 'emerald_jade'], 'carrara_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.34, 0.56, 0.44);
    const merlonCount = clampInt(options.merlonCount, 4, 8, 6);
    const hasGildedInlay = options.hasGildedInlay !== undefined ? Boolean(options.hasGildedInlay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, merlonCount, hasGildedInlay, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        carrara_white: { marble: '#F3EFE6', trim: '#D6CFC2', recess: '#7B808A', felt: '#2E6F40', brass: '#D4A24C', core: '#2F6FD6' },
        nero_obsidian: { marble: '#343A44', trim: '#525964', recess: '#1E232B', felt: '#9E2A3B', brass: '#E2B45A', core: '#FF9E2C' },
        emerald_jade: { marble: '#2D6A54', trim: '#4A8E74', recess: '#1B4033', felt: '#6E2B3A', brass: '#D9A94E', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_white;
    const coreHex = resolveHex(accentColor, pal.core);

    const H = towerHeight * S;
    const L = strictLayout({
        S,
        totalH: H,
        feltH: 0.012 * S,
        plinthTopY: H * 0.21,
        shaftTopY: H * 0.68,
        neckTopY: H * 0.77,
        parapetTopY: H * 0.89,
        wellFloorY: H * 0.81,
        merlonH: H * 0.11,
        merlonTopY: H,
        rBase: 0.132 * S,
        rPlinthNeck: 0.094 * S,
        rShaftBot: 0.088 * S,
        rShaftMid: 0.078 * S,
        rShaftTop: 0.068 * S,
        rNeck: 0.074 * S,
        rCrown: 0.104 * S,
        rWell: 0.064 * S,
        rCore: 0.026 * S
    });

    const matMarble = makeMat('mat_rook_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.28, metalness: 0.04,
        clearcoat: 0.42, clearcoatRoughness: 0.18,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rook_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRecess = makeMat('mat_rook_recess', 'stone_mineral', {
        color: pal.recess, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool'
    });
    const matFelt = makeMat('mat_rook_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_rook_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_rook_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_rook_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A36';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        const bw = w * 0.34, bh = h * 0.30;
        ctx.fillRect(cx - bw * 0.5, cy - bh * 0.15, bw, bh);
        const tw = bw * 0.24, th = h * 0.14;
        for (const ox of [-bw * 0.38, 0, bw * 0.38]) {
            ctx.fillRect(cx + ox - tw * 0.5, cy - bh * 0.15 - th, tw, th + 2);
        }
        ctx.fillStyle = '#E6B84C';
        ctx.fillRect(cx - bw * 0.62, cy + bh * 0.80, bw * 1.24, h * 0.07);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_white;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_rook_marble) matByName.mat_rook_marble.color.set(p.marble);
        if (matByName.mat_rook_trim) matByName.mat_rook_trim.color.set(p.trim);
        if (matByName.mat_rook_recess) matByName.mat_rook_recess.color.set(p.recess);
        if (matByName.mat_rook_felt) matByName.mat_rook_felt.color.set(p.felt);
        if (matByName.mat_rook_brass) matByName.mat_rook_brass.color.set(p.brass);
        if (matByName.mat_rook_core) {
            matByName.mat_rook_core.color.set(g);
            setDayEmissive(matByName.mat_rook_core, g, 0.28);
            setNightEmissive(matByName.mat_rook_core, g, 1.45);
        }
    });

    const evalShaftR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.plinthTopY) / (L.shaftTopY - L.plinthTopY)));
        const baseLerp = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u;
        return baseLerp + Math.sin(u * Math.PI) * 0.005 * S;
    };

    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH * 0.65],
        [L.rBase * 0.92, L.feltH + 0.004 * S], [0, L.feltH + 0.004 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('rook_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH],
        [L.rBase * 0.98, L.feltH],
        [L.rBase, L.feltH + 0.014 * S],
        [L.rBase * 0.97, L.feltH + 0.028 * S],
        [L.rBase * 0.88, L.feltH + 0.036 * S],
        [L.rBase * 0.91, L.feltH + 0.052 * S],
        [L.rBase * 0.80, L.plinthTopY - 0.016 * S],
        [L.rPlinthNeck, L.plinthTopY],
        [0, L.plinthTopY]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('rook_plinth_base', plinthGeo, matMarble)));
    plinthGeo.dispose();

    const shaftPts = [[0, L.plinthTopY - 0.008 * S]];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const y = L.plinthTopY - 0.004 * S + u * (L.shaftTopY - L.plinthTopY + 0.012 * S);
        shaftPts.push([evalShaftR(y), y]);
    }
    shaftPts.push([0, L.shaftTopY + 0.008 * S]);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPts, 28));
    animGroup.add(markNamedPart(makeMesh('rook_tower_shaft', shaftGeo, matMarble)));
    shaftGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.006 * S],
        [L.rShaftTop * 1.04, L.shaftTopY - 0.006 * S],
        [L.rNeck * 1.12, L.shaftTopY + 0.010 * S],
        [L.rNeck * 0.96, L.shaftTopY + 0.024 * S],
        [L.rCrown * 0.95, L.neckTopY],
        [0, L.neckTopY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('rook_neck_collar', neckGeo, matTrim)));
    neckGeo.dispose();

    const parapetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckTopY - 0.006 * S],
        [L.rCrown * 0.94, L.neckTopY - 0.006 * S],
        [L.rCrown, L.neckTopY + 0.012 * S],
        [L.rCrown * 1.03, L.parapetTopY - 0.010 * S],
        [L.rCrown * 0.98, L.parapetTopY],
        [L.rWell, L.parapetTopY],
        [L.rWell * 0.96, L.wellFloorY],
        [0, L.wellFloorY]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('rook_parapet_drum', parapetGeo, matMarble)));
    parapetGeo.dispose();

    const wellFloorGeo = makeLatheProfile([
        [0, L.wellFloorY - 0.004 * S], [L.rWell * 0.92, L.wellFloorY - 0.004 * S],
        [L.rWell * 0.90, L.wellFloorY + 0.006 * S], [0, L.wellFloorY + 0.006 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('rook_well_floor_slab', wellFloorGeo, matRecess)));
    wellFloorGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.85, L.wellFloorY + 0.004 * S], [L.rCore * 1.38, L.wellFloorY + 0.004 * S],
        [L.rCore * 1.30, L.wellFloorY + 0.016 * S], [L.rCore * 0.85, L.wellFloorY + 0.016 * S]
    ], 16));
    animGroup.add(makeMesh('rook_core_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.wellFloorY + 0.022 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(1.0, 1.25, 1.0);
    corePivot.add(markNamedPart(makeMesh('rook_crown_core', coreGeo, matCore)));
    coreGeo.dispose();

    const merlonArcW = Math.min(0.056 * S, (2 * Math.PI * L.rCrown * 0.86) / (merlonCount * 1.55));
    const merlonD = (L.rCrown - L.rWell) * 0.96;
    const merlonR = (L.rCrown + L.rWell) * 0.5;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonArcW, L.merlonH * 0.86, merlonD, 0.006 * S, 2, 2.3));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonArcW + 0.008 * S, L.merlonH * 0.24, merlonD + 0.008 * S, 0.005 * S, 2, 2.2));
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.024 * S, 0.005 * S, 2, 2.3, 1.32));

    for (let i = 0; i < merlonCount; i++) {
        const ang = (i / merlonCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);

        const merlon = makeMesh(`rook_merlon_${i + 1}`, merlonGeo, matMarble);
        merlon.position.set(s * merlonR, L.parapetTopY + L.merlonH * 0.34, c * merlonR);
        merlon.rotation.y = ang;
        animGroup.add(i === 0 ? markNamedPart(merlon) : merlon);

        const cap = makeMesh(`rook_merlon_cap_${i + 1}`, capGeo, matTrim);
        cap.position.set(s * merlonR, L.parapetTopY + L.merlonH * 0.88, c * merlonR);
        cap.rotation.y = ang;
        animGroup.add(cap);

        const corbelR = L.rNeck + 0.009 * S;
        const corbel = makeMesh(`rook_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(s * corbelR, L.neckTopY - 0.016 * S, c * corbelR);
        corbel.rotation.y = ang;
        animGroup.add(corbel);
    }
    merlonGeo.dispose();
    capGeo.dispose();
    corbelGeo.dispose();

    const slitY = L.plinthTopY + (L.shaftTopY - L.plinthTopY) * 0.64;
    const slitR = evalShaftR(slitY);
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const innerSlitGeo = makeRoundedBox(0.011 * S, 0.048 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);

        const frame = makeMesh(`rook_embrasure_frame_${i + 1}`, frameGeo, matTrim);
        frame.position.set(s * (slitR - 0.002 * S), slitY, c * (slitR - 0.002 * S));
        frame.rotation.y = ang;
        animGroup.add(i === 0 ? markNamedPart(frame) : frame);

        const inner = makeMesh(`rook_embrasure_slit_${i + 1}`, innerSlitGeo, matRecess);
        inner.position.set(s * (slitR + 0.004 * S), slitY, c * (slitR + 0.004 * S));
        inner.rotation.y = ang;
        animGroup.add(inner);
    }
    frameGeo.dispose();
    innerSlitGeo.dispose();

    if (hasGildedInlay) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.85, L.feltH + 0.032 * S], [L.rBase * 0.945, L.feltH + 0.035 * S],
            [L.rBase * 0.945, L.feltH + 0.048 * S], [L.rBase * 0.85, L.feltH + 0.050 * S]
        ], 26));
        animGroup.add(markNamedPart(makeMesh('rook_base_brass_ring', baseRingGeo, matBrass)));
        baseRingGeo.dispose();

        const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rShaftTop * 0.98, L.shaftTopY + 0.004 * S], [L.rNeck * 1.15, L.shaftTopY + 0.008 * S],
            [L.rNeck * 1.15, L.shaftTopY + 0.018 * S], [L.rShaftTop * 0.98, L.shaftTopY + 0.021 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('rook_neck_brass_ring', neckRingGeo, matBrass)));
        neckRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = L.plinthTopY + 0.006 * S + (k / 6) * (L.shaftTopY - L.plinthTopY - 0.010 * S);
                const r = evalShaftR(y) + 0.003 * S;
                ribPts.push([s * r, y, c * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`rook_flute_band_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < merlonCount; i++) {
            const ang = ((i + 0.5) / merlonCount) * Math.PI * 2;
            const stud = makeMesh(`rook_parapet_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.sin(ang) * (L.rCrown + 0.002 * S), L.neckTopY + 0.024 * S, Math.cos(ang) * (L.rCrown + 0.002 * S));
            animGroup.add(stud);
        }
        studGeo.dispose();

        const crestY = L.plinthTopY + (L.shaftTopY - L.plinthTopY) * 0.26;
        const crestR = evalShaftR(crestY);
        const crestSize = 0.052 * S;
        const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestSize, crestSize, 0.014 * S, crestSize * 0.42, 2, 2.2));
        const crestPlate = markNamedPart(makeMesh('rook_crest_medallion', crestPlateGeo, matBrass));
        crestPlate.position.set(0, crestY, crestR + 0.001 * S);
        animGroup.add(crestPlate);
        crestPlateGeo.dispose();

        mountSurfaceDecal('rook_crest_decal', crestPlate, matCrest, [crestSize * 0.86, crestSize * 0.86], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.merlonTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rook_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
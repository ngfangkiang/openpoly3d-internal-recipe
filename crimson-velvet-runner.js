// Asset: crimson_velvet_runner | Pack: interior | OpenPoly3D V1.0 Recipe
// Ceremonial plush crimson velvet carpet runner with woven gold brocade trim, fringed tassels, brass anchor rods & stanchions.
export const meta = {
    id: 'crimson_velvet_runner',
    name: 'Crimson Velvet Runner',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_runner', 'surface_placement', 'royal_walkway', 'ceremonial_decor'],
    sceneTags: ['runner', 'carpet', 'rug', 'velvet', 'crimson', 'palace', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'royal_sapphire', 'emerald_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        runnerLength: { type: 'number', group: 'proportion', default: 2.60, min: 1.80, max: 3.40, step: 0.20 },
        hasStanchions: { type: 'boolean', group: 'structure', default: true },
        hasBrassRods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Palace Runner', values: { colorway: 'imperial_crimson', accentColor: '', runnerLength: 2.60, hasStanchions: true, hasBrassRods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hallway Runner', values: { colorway: 'imperial_crimson', accentColor: '', runnerLength: 1.80, hasStanchions: false, hasBrassRods: true, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Coronation Walkway', values: { colorway: 'imperial_crimson', accentColor: '#FF9E2C', runnerLength: 3.40, hasStanchions: true, hasBrassRods: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gala Sapphire', values: { colorway: 'royal_sapphire', accentColor: '#FF9E2C', runnerLength: 2.60, hasStanchions: true, hasBrassRods: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Salon Carpet', values: { colorway: 'emerald_velvet', accentColor: '#00E5FF', runnerLength: 2.80, hasStanchions: false, hasBrassRods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gilded_velvet_throne', 'palace_marble_pedestal', 'ornate_brass_candelabra', 'royal_tapestry_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'royal_sapphire', 'emerald_velvet'], 'imperial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const runnerLength = clamp(options.runnerLength, 1.80, 3.40, 2.60);
    const hasStanchions = options.hasStanchions !== undefined ? Boolean(options.hasStanchions) : true;
    const hasBrassRods = options.hasBrassRods !== undefined ? Boolean(options.hasBrassRods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, runnerLength, hasStanchions, hasBrassRods, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_crimson: { velvet: '#9E1B32', velvetDeep: '#691021', gold: '#E0B24C', brass: '#D4A24C', marble: '#2D2830', underlay: '#2A2226', glow: '#FF9E2C' },
        royal_sapphire: { velvet: '#1F4B8F', velvetDeep: '#132E59', gold: '#D8C080', brass: '#C5D0DC', marble: '#262C38', underlay: '#1D222C', glow: '#7FD8FF' },
        emerald_velvet: { velvet: '#1E6B4B', velvetDeep: '#11422E', gold: '#E2B857', brass: '#D4A24C', marble: '#242D28', underlay: '#1B241F', glow: '#FFE07A' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const runnerWVal = 1.18 * S;
    const runnerLenVal = runnerLength * S;
    const underlayHVal = 0.010 * S;
    const velvetHVal = 0.028 * S;
    const velvetTopYVal = underlayHVal + velvetHVal - 0.002 * S;
    const borderWVal = 0.095 * S;

    const L = strictLayout({
        S,
        runnerW: runnerWVal,
        runnerLen: runnerLenVal,
        underlayH: underlayHVal,
        velvetH: velvetHVal,
        velvetTopY: velvetTopYVal,
        borderW: borderWVal,
        borderH: 0.010 * S,
        innerW: runnerWVal - borderWVal * 2.0 - 0.04 * S,
        innerLen: runnerLenVal - borderWVal * 2.0 - 0.04 * S,
        rTassel: 0.016 * S,
        tasselLen: 0.125 * S,
        rRod: 0.014 * S,
        rRodFinial: 0.026 * S,
        stanchionX: runnerWVal * 0.5 + 0.24 * S,
        stanchionH: 0.92 * S,
        rPostBase: 0.135 * S,
        rPostCol: 0.026 * S,
        rFinial: 0.056 * S,
        rRope: 0.022 * S,
        ropeAttachY: 0.77 * S,
        decalW: runnerWVal - borderWVal * 2.4,
        decalL: runnerLenVal - borderWVal * 2.4
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matVelvet = makeMat('mat_runner_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.85
    });
    const matVelvetDeep = makeMat('mat_runner_velvet_deep', 'cloth_accent', {
        color: pal.velvetDeep, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.75
    });
    const matGoldTrim = makeMat('mat_runner_gold_trim', 'secondary_trim', {
        color: pal.gold, roughness: 0.54, metalness: 0.30, hdrMetalness: 0.52, microKind: 'cloth', normalScale: 0.65
    });
    const matBrass = makeMat('mat_runner_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMarble = makeMat('mat_runner_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.05
    });
    const matUnderlay = makeMat('mat_runner_underlay', 'secondary_trim', {
        color: pal.underlay, roughness: 0.90, metalness: 0.0, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_runner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBrocade = makeCanvasDecal('mat_runner_brocade', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 18;
        ctx.strokeStyle = 'rgba(235, 194, 96, 0.82)';
        ctx.lineWidth = 10;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = 'rgba(255, 232, 168, 0.55)';
        ctx.lineWidth = 4;
        ctx.strokeRect(pad + 18, pad + 18, w - (pad + 18) * 2, h - (pad + 18) * 2);

        const drawDiamondMedallion = (cx, cy, rx, ry) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.fillStyle = 'rgba(115, 18, 36, 0.42)';
            ctx.beginPath();
            ctx.moveTo(0, -ry);
            ctx.lineTo(rx, 0);
            ctx.lineTo(0, ry);
            ctx.lineTo(-rx, 0);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(238, 198, 102, 0.88)';
            ctx.lineWidth = 6;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, -ry * 0.58);
            ctx.lineTo(rx * 0.58, 0);
            ctx.lineTo(0, ry * 0.58);
            ctx.lineTo(-rx * 0.58, 0);
            ctx.closePath();
            ctx.strokeStyle = 'rgba(255, 236, 178, 0.72)';
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = 'rgba(238, 198, 102, 0.85)';
            ctx.beginPath();
            ctx.arc(0, 0, rx * 0.14, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        };

        drawDiamondMedallion(w * 0.5, h * 0.5, w * 0.25, h * 0.16);
        drawDiamondMedallion(w * 0.5, h * 0.20, w * 0.18, h * 0.10);
        drawDiamondMedallion(w * 0.5, h * 0.80, w * 0.18, h * 0.10);

        for (let i = 0; i < 4; i++) {
            const sx = i % 2 === 0 ? pad + 34 : w - pad - 34;
            const sy = i < 2 ? pad + 34 : h - pad - 34;
            ctx.fillStyle = 'rgba(238, 198, 102, 0.80)';
            ctx.beginPath();
            ctx.arc(sx, sy, 10, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.62, metalness: 0.24, transparent: true, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_runner_velvet) matByName.mat_runner_velvet.color.set(p.velvet);
        if (matByName.mat_runner_velvet_deep) matByName.mat_runner_velvet_deep.color.set(p.velvetDeep);
        if (matByName.mat_runner_gold_trim) matByName.mat_runner_gold_trim.color.set(p.gold);
        if (matByName.mat_runner_brass) matByName.mat_runner_brass.color.set(p.brass);
        if (matByName.mat_runner_marble) matByName.mat_runner_marble.color.set(p.marble);
        if (matByName.mat_runner_underlay) matByName.mat_runner_underlay.color.set(p.underlay);
        if (matByName.mat_runner_glow) {
            matByName.mat_runner_glow.color.set(g);
            setDayEmissive(matByName.mat_runner_glow, g, 0.22);
            setNightEmissive(matByName.mat_runner_glow, g, 1.55);
        }
    });

    // Primary Massing: Non-slip felt underlay + plush G2-rounded velvet runner body
    const underlayMesh = markNamedPart(makeMesh(
        'runner_underlay_pad',
        makeRoundedBox(L.runnerW - 0.03 * S, L.underlayH, L.runnerLen - 0.03 * S, 0.004 * S, 1, 2.5),
        matUnderlay
    ));
    underlayMesh.position.set(0, L.underlayH * 0.5, 0);
    animGroup.add(underlayMesh);

    const velvetMesh = markNamedPart(makeMesh(
        'runner_velvet_body',
        makeRoundedBox(L.runnerW, L.velvetH, L.runnerLen, 0.012 * S, 2, smoothVal),
        matVelvet
    ));
    velvetMesh.position.set(0, L.underlayH + L.velvetH * 0.5 - 0.002 * S, 0);
    animGroup.add(velvetMesh);

    // Woven brocade centerpiece decal on top face
    mountSurfaceDecal('runner_brocade_decal', velvetMesh, matBrocade, [L.decalW, L.decalL], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Secondary Massing: Raised gold-brocade side/end borders + dark velvet inner pinstripes
    const borderY = L.velvetTopY + L.borderH * 0.30;
    const borderX = L.runnerW * 0.5 - L.borderW * 0.5 - 0.032 * S;
    const borderZ = L.runnerLen * 0.5 - L.borderW * 0.5 - 0.032 * S;
    const sideBorderLen = L.runnerLen - 0.064 * S;
    const endBorderSpan = L.runnerW - L.borderW * 2.0 - 0.072 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBorder = markNamedPart(makeMesh(
            `runner_border_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.borderH, sideBorderLen, 0.004 * S, 2, 2.4)),
            matGoldTrim
        ));
        sideBorder.position.set(sgn * borderX, borderY, 0);
        animGroup.add(sideBorder);

        const innerFillet = makeMesh(
            `runner_inner_fillet_${tag}`,
            makeRoundedBox(0.022 * S, 0.007 * S, L.innerLen, 0.003 * S, 1, 2.5),
            matVelvetDeep
        );
        innerFillet.position.set(sgn * (borderX - L.borderW * 0.5 - 0.016 * S), L.velvetTopY + 0.002 * S, 0);
        animGroup.add(innerFillet);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const endBorder = markNamedPart(makeMesh(
            `runner_border_end_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(endBorderSpan, L.borderH, L.borderW, 0.004 * S, 2, 2.4)),
            matGoldTrim
        ));
        endBorder.position.set(0, borderY, sgn * borderZ);
        animGroup.add(endBorder);

        const endHem = makeMesh(
            `runner_end_hem_${tag}`,
            makeRoundedBox(L.runnerW - 0.016 * S, L.velvetH * 0.85, 0.030 * S, 0.009 * S, 2, 2.3),
            matVelvetDeep
        );
        endHem.position.set(0, L.underlayH + L.velvetH * 0.42, sgn * (L.runnerLen * 0.5 + 0.004 * S));
        animGroup.add(endHem);
    }

    // 4 Corner embroidered gold/brass corner medallions
    const rosetteSeg = lodSeg(10, 8);
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.007 * S], [0.026 * S, 0.013 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]
    ], rosetteSeg);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const rosette = makeMesh(`runner_corner_medallion_${tag}`, rosetteGeo, matBrass);
            rosette.position.set(sx * borderX, L.velvetTopY + L.borderH * 0.55, sz * borderZ);
            animGroup.add(rosette);
        }
    }
    rosetteGeo.dispose();

    // Tertiary Detail: Sculpted golden fringe tassels along front (+Z) and rear (-Z) hems
    const tasselSeg = lodSeg(8, 6);
    const tasselGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0.006 * S], [0.014 * S, 0.022 * S], [0.008 * S, 0.034 * S],
        [L.rTassel, 0.055 * S], [L.rTassel * 0.92, L.tasselLen * 0.85], [L.rTassel * 0.55, L.tasselLen], [0, L.tasselLen]
    ], tasselSeg);
    const tasselCount = 7;
    const tasselSpan = L.runnerW - 0.14 * S;
    for (const sz of [-1, 1]) {
        const endTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < tasselCount; i++) {
            const u = tasselCount > 1 ? (i / (tasselCount - 1)) - 0.5 : 0;
            const tx = u * tasselSpan;
            const tassel = makeMesh(`runner_fringe_${endTag}_${i}`, tasselGeo, matGoldTrim);
            tassel.position.set(tx, L.rTassel * 0.92, sz * (L.runnerLen * 0.5 + 0.008 * S));
            tassel.rotation.set(sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, (rand() - 0.5) * 0.08, 0);
            animGroup.add(tassel);
        }
    }
    tasselGeo.dispose();

    // Optional Structure 1: Ornate Brass Carpet Anchor Rods + Bracket Clamps + Turned Finials
    if (hasBrassRods) {
        const rodZs = runnerLength >= 2.60
            ? [-(L.runnerLen * 0.5 - 0.24 * S), 0, L.runnerLen * 0.5 - 0.24 * S]
            : [-(L.runnerLen * 0.5 - 0.24 * S), L.runnerLen * 0.5 - 0.24 * S];
        const rodSpan = L.runnerW + 0.06 * S;
        const rodY = L.velvetTopY + L.rRod * 0.72;
        const rodSeg = lodSeg(10, 8);
        const rodGeo = makeLatheProfile([
            [0, -rodSpan * 0.5], [L.rRod, -rodSpan * 0.5], [L.rRod, rodSpan * 0.5], [0, rodSpan * 0.5]
        ], rodSeg);
        const rodFinialGeo = makeLatheProfile([
            [0, 0], [L.rRod * 1.35, 0], [L.rRod * 1.45, 0.012 * S], [L.rRod * 0.90, 0.024 * S],
            [L.rRodFinial, 0.044 * S], [L.rRodFinial * 0.85, 0.066 * S], [0.008 * S, 0.082 * S], [0, 0.086 * S]
        ], rodSeg);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rRod * 2.1, 0.044 * S, 0.006 * S, 1, 2.5));

        rodZs.forEach((rz, idx) => {
            const rod = markNamedPart(makeMesh(`runner_brass_rod_${idx}`, rodGeo, matBrass));
            rod.rotation.z = -Math.PI * 0.5;
            rod.position.set(0, rodY, rz);
            animGroup.add(rod);

            for (const sx of [-1, 1]) {
                const sideTag = sx > 0 ? 'l' : 'r';
                const clampMesh = makeMesh(`runner_rod_clamp_${idx}_${sideTag}`, clampGeo, matBrass);
                clampMesh.position.set(sx * (L.runnerW * 0.5 - 0.048 * S), rodY - 0.004 * S, rz);
                const finial = makeMesh(`runner_rod_finial_${idx}_${sideTag}`, rodFinialGeo, matBrass);
                finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                finial.position.set(sx * (rodSpan * 0.5 - 0.004 * S), rodY, rz);
                animGroup.add(clampMesh, finial);
            }
        });
        rodGeo.dispose();
        rodFinialGeo.dispose();
        clampGeo.dispose();
    }

    // Optional Structure 2: Ceremonial Brass Stanchion Posts + Draped Velvet Barrier Ropes
    const stanchionNodesL = [];
    const stanchionNodesR = [];
    if (hasStanchions) {
        const postSeg = lodSeg(12, 8);
        const baseGeo = makeLatheProfile([
            [0, 0], [L.rPostBase, 0], [L.rPostBase, 0.022 * S], [L.rPostBase * 0.88, 0.042 * S],
            [L.rPostBase * 0.55, 0.068 * S], [L.rPostCol * 1.55, 0.085 * S], [0, 0.085 * S]
        ], postSeg);
        const colGeo = makeLatheProfile([
            [0, 0.075 * S], [L.rPostCol * 1.4, 0.075 * S], [L.rPostCol * 1.15, 0.14 * S],
            [L.rPostCol, 0.45 * S], [L.rPostCol * 1.12, 0.72 * S], [L.rPostCol * 1.65, L.ropeAttachY],
            [L.rPostCol * 1.25, L.ropeAttachY + 0.035 * S], [0, L.ropeAttachY + 0.035 * S]
        ], postSeg);
        const finialGeo = makeLatheProfile([
            [0, 0], [L.rPostCol * 1.2, 0], [L.rFinial, 0.042 * S], [L.rFinial * 0.92, 0.082 * S],
            [L.rFinial * 0.40, 0.112 * S], [0.012 * S, 0.128 * S], [0, 0.132 * S]
        ], postSeg);
        const glowRingGeo = makeLatheProfile([
            [0, 0], [L.rPostCol * 1.58, 0], [L.rPostCol * 1.68, 0.014 * S], [L.rPostCol * 1.58, 0.028 * S], [0, 0.028 * S]
        ], postSeg);
        const claspGeo = makeLatheProfile([
            [0, 0], [L.rRope * 1.25, 0], [L.rRope * 1.20, 0.045 * S], [L.rRope * 0.85, 0.062 * S], [0, 0.062 * S]
        ], lodSeg(8, 6));

        const postHalfZ = L.runnerLen * 0.5 - 0.22 * S;
        const postZs = runnerLength >= 3.00 ? [-postHalfZ, 0, postHalfZ] : [-postHalfZ, postHalfZ];

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bucket = sx > 0 ? stanchionNodesL : stanchionNodesR;
            const px = sx * L.stanchionX;

            postZs.forEach((pz, pIdx) => {
                const base = markNamedPart(makeMesh(`stanchion_base_${sideTag}_${pIdx}`, baseGeo, matMarble));
                base.position.set(px, 0, pz);
                const col = makeMesh(`stanchion_post_${sideTag}_${pIdx}`, colGeo, matBrass);
                col.position.set(px, 0, pz);
                const glowBand = makeMesh(`stanchion_lantern_${sideTag}_${pIdx}`, glowRingGeo, matGlow, false);
                glowBand.position.set(px, L.ropeAttachY + 0.024 * S, pz);
                const finial = makeMesh(`stanchion_finial_${sideTag}_${pIdx}`, finialGeo, matBrass);
                finial.position.set(px, L.ropeAttachY + 0.048 * S, pz);
                animGroup.add(base, col, glowBand, finial);
                bucket.push(base, col, finial);
            });

            // Draped velvet barrier ropes between consecutive stanchions
            for (let sIdx = 0; sIdx < postZs.length - 1; sIdx++) {
                const zA = postZs[sIdx];
                const zB = postZs[sIdx + 1];
                const spanZ = Math.abs(zB - zA);
                const sag = Math.min(0.28 * S, spanZ * 0.16);
                const pts = [];
                const samples = 9;
                for (let k = 0; k <= samples; k++) {
                    const t = k / samples;
                    const z = zA + (zB - zA) * t;
                    const y = L.ropeAttachY - Math.sin(t * Math.PI) * sag;
                    pts.push([px, y, z]);
                }
                const rope = markNamedPart(makeMesh(
                    `stanchion_velvet_rope_${sideTag}_${sIdx}`,
                    makeTaperedTube(pts, L.rRope, lodSeg(14, 10), lodSeg(8, 6)),
                    matVelvetDeep
                ));
                animGroup.add(rope);
                bucket.push(rope);

                const claspA = makeMesh(`rope_clasp_${sideTag}_${sIdx}_a`, claspGeo, matBrass);
                claspA.position.set(px, L.ropeAttachY - 0.008 * S, zA + 0.025 * S);
                claspA.rotation.x = Math.PI * 0.5 + 0.28;
                const claspB = makeMesh(`rope_clasp_${sideTag}_${sIdx}_b`, claspGeo, matBrass);
                claspB.position.set(px, L.ropeAttachY - 0.008 * S, zB - 0.025 * S);
                claspB.rotation.x = -Math.PI * 0.5 - 0.28;
                animGroup.add(claspA, claspB);
            }
        }

        baseGeo.dispose();
        colGeo.dispose();
        finialGeo.dispose();
        glowRingGeo.dispose();
        claspGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.velvetTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, L.velvetTopY, L.runnerLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider([underlayMesh, velvetMesh], { name: 'col_runner_floor', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasStanchions && stanchionNodesL.length > 0 && stanchionNodesR.length > 0) {
        addAutoCollider(stanchionNodesL, { name: 'col_stanchions_l', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(stanchionNodesR, { name: 'col_stanchions_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
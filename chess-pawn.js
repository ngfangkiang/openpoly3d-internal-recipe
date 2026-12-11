// Asset: chess_pawn | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Stylized Staunton Chess Pawn

export const meta = {
    id: 'chess_pawn',
    name: 'Chess Pawn',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'pawn', 'boardgame', 'tabletop', 'staunton', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory', options: ['ivory', 'obsidian', 'royal_wood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.54, step: 0.02 },
        hasCrownCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Staunton Pawn', values: { colorway: 'ivory', accentColor: '', bodyHeight: 0.42, hasCrownCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Travel Pawn', values: { colorway: 'royal_wood', accentColor: '', bodyHeight: 0.38, hasCrownCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tournament Pawn', values: { colorway: 'obsidian', accentColor: '', bodyHeight: 0.52, hasCrownCollar: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Runic Pawn', values: { colorway: 'obsidian', accentColor: '#00E5FF', bodyHeight: 0.44, hasCrownCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Sleek Pawn', values: { colorway: 'ivory', accentColor: '#D4A24C', bodyHeight: 0.40, hasCrownCollar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chess_rook', 'chess_knight', 'chess_king', 'chess_board_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory', 'obsidian', 'royal_wood'], 'ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.54, 0.42);
    const hasCrownCollar = options.hasCrownCollar !== undefined ? Boolean(options.hasCrownCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasCrownCollar, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ivory: { body: '#F5ECD7', trim: '#8B6843', metal: '#D4A24C', felt: '#2E6F40', glow: '#FF9E2C', bodyRough: 0.36 },
        obsidian: { body: '#2E3440', trim: '#4C566A', metal: '#C4CDD8', felt: '#9E2A3B', glow: '#00E5FF', bodyRough: 0.28 },
        royal_wood: { body: '#8C5332', trim: '#5B341E', metal: '#D4A24C', felt: '#2B4E8A', glow: '#FF9E2C', bodyRough: 0.56 }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = bodyHeight * S;
    const L = strictLayout({
        S,
        totalH,
        feltH: totalH * 0.032,
        rBase: totalH * 0.265,
        baseTopY: totalH * 0.24,
        neckY: totalH * 0.61,
        collarH: totalH * 0.075,
        collarTopY: totalH * 0.685,
        rNeck: totalH * 0.095,
        rCollar: totalH * 0.165,
        rHead: totalH * 0.158,
        headCenterY: totalH * 0.815,
        headTopY: totalH * 0.973
    });

    const matBody = makeMat('mat_pawn_body', colorway === 'royal_wood' ? 'wood_natural' : 'primary_surface', {
        color: pal.body,
        roughness: pal.bodyRough,
        metalness: 0.04,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'none',
        ...(colorway === 'royal_wood' ? { microKind: 'wood' } : {})
    });
    const matTrim = makeMat('mat_pawn_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.06,
        aoMode: 'warm',
        microKind: 'wood'
    });
    const matMetal = makeMat('mat_pawn_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matEmissive = makeMat('mat_pawn_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pawn_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2A221B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.15, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.15, cy + h * 0.22);
        ctx.quadraticCurveTo(cx - w * 0.06, cy - h * 0.02, cx, cy - h * 0.02);
        ctx.quadraticCurveTo(cx + w * 0.06, cy - h * 0.02, cx + w * 0.15, cy + h * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6B84C';
        ctx.fillRect(cx - w * 0.18, cy + h * 0.20, w * 0.36, h * 0.06);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy + h * 0.34, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pawn_body) {
            matByName.mat_pawn_body.color.set(p.body);
            matByName.mat_pawn_body.roughness = p.bodyRough;
        }
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trim);
        if (matByName.mat_pawn_metal) matByName.mat_pawn_metal.color.set(p.metal);
        if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.felt);
        if (matByName.mat_pawn_emissive) {
            matByName.mat_pawn_emissive.color.set(g);
            setDayEmissive(matByName.mat_pawn_emissive, g, 0.25);
            setNightEmissive(matByName.mat_pawn_emissive, g, 1.45);
        }
    });

    const evalStemR = (u) => L.rNeck + (L.rBase * 0.66 - L.rNeck) * Math.pow(1 - u, 1.65);

    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH * 0.55],
        [L.rBase * 0.93, L.feltH], [0, L.feltH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, L.feltH - 0.002 * S],
        [L.rBase * 0.96, L.feltH - 0.002 * S],
        [L.rBase, L.feltH + L.totalH * 0.032],
        [L.rBase * 0.99, L.feltH + L.totalH * 0.068],
        [L.rBase * 0.90, L.feltH + L.totalH * 0.092],
        [L.rBase * 0.85, L.feltH + L.totalH * 0.135],
        [L.rBase * 0.78, L.feltH + L.totalH * 0.175],
        [L.rBase * 0.68, L.baseTopY],
        [0, L.baseTopY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pawn_plinth_base', plinthGeo, matBody)));
    plinthGeo.dispose();

    const plinthTrimY0 = L.feltH + L.totalH * 0.082;
    const plinthTrimY1 = L.feltH + L.totalH * 0.106;
    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, plinthTrimY0],
        [L.rBase * 0.94, plinthTrimY0 + 0.003 * S],
        [L.rBase * 0.94, plinthTrimY1 - 0.003 * S],
        [L.rBase * 0.84, plinthTrimY1],
        [L.rBase * 0.84, plinthTrimY0]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_plinth_trim_ring', plinthTrimGeo, matMetal)));
    plinthTrimGeo.dispose();

    const stemPts = [[0, L.baseTopY - 0.006 * S]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const y = L.baseTopY + u * (L.neckY - L.baseTopY);
        stemPts.push([evalStemR(u), y]);
    }
    stemPts.push([0, L.neckY + 0.006 * S]);
    const stemGeo = makeLatheProfile(stemPts, 24);
    animGroup.add(markNamedPart(makeMesh('pawn_stem_column', stemGeo, matBody)));
    stemGeo.dispose();

    const waistU = 0.24;
    const waistY = L.baseTopY + waistU * (L.neckY - L.baseTopY);
    const rWaist = evalStemR(waistU);
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rWaist - 0.004 * S, waistY - 0.011 * S],
        [rWaist + 0.009 * S, waistY - 0.005 * S],
        [rWaist + 0.011 * S, waistY],
        [rWaist + 0.009 * S, waistY + 0.005 * S],
        [rWaist - 0.004 * S, waistY + 0.011 * S],
        [rWaist - 0.004 * S, waistY - 0.011 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_waist_band', waistBandGeo, matTrim)));
    waistBandGeo.dispose();

    const runeBandGeo = makeLatheProfile([
        [L.rNeck - 0.002 * S, L.neckY - 0.012 * S],
        [L.rNeck + 0.008 * S, L.neckY - 0.007 * S],
        [L.rNeck + 0.008 * S, L.neckY + 0.005 * S],
        [L.rNeck - 0.002 * S, L.neckY + 0.009 * S],
        [L.rNeck - 0.002 * S, L.neckY - 0.012 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('pawn_rune_band', runeBandGeo, matEmissive, false)));
    runeBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckY + 0.002 * S],
        [L.rNeck * 1.12, L.neckY + 0.002 * S],
        [L.rCollar, L.neckY + L.collarH * 0.42],
        [L.rCollar * 1.02, L.neckY + L.collarH * 0.65],
        [L.rCollar * 0.82, L.collarTopY],
        [0, L.collarTopY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_neck_collar_base', collarGeo, matTrim)));
    collarGeo.dispose();

    const headPts = [];
    for (let i = 0; i <= 16; i++) {
        const phi = -Math.PI * 0.44 + (i / 16) * (Math.PI * 0.94);
        const r = Math.max(0, Math.cos(phi) * L.rHead);
        const y = L.headCenterY + Math.sin(phi) * L.rHead;
        headPts.push([r, y]);
    }
    headPts[0] = [0, headPts[0][1]];
    headPts[headPts.length - 1] = [0, L.headTopY];
    const headGeo = makeLatheProfile(headPts, 24);
    animGroup.add(markNamedPart(makeMesh('pawn_head_orb', headGeo, matBody)));
    headGeo.dispose();

    const crownPhi = 0.56;
    const rCrownBand = Math.cos(crownPhi) * L.rHead;
    const crownBandY = L.headCenterY + Math.sin(crownPhi) * L.rHead;
    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rCrownBand - 0.004 * S, crownBandY - 0.007 * S],
        [rCrownBand + 0.006 * S, crownBandY - 0.003 * S],
        [rCrownBand + 0.006 * S, crownBandY + 0.005 * S],
        [rCrownBand - 0.004 * S, crownBandY + 0.008 * S],
        [rCrownBand - 0.004 * S, crownBandY - 0.007 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_head_crown_ring', crownRingGeo, matMetal)));
    crownRingGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headTopY - 0.008 * S],
        [L.rHead * 0.36, L.headTopY - 0.008 * S],
        [L.rHead * 0.32, L.headTopY + 0.006 * S],
        [L.rHead * 0.22, L.headTopY + 0.011 * S],
        [0, L.headTopY + 0.011 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('pawn_top_medallion', topCapGeo, matMetal)));
    topCapGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.headTopY + 0.014 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.16, 0)));
    const gemMesh = markNamedPart(makeMesh('pawn_core_gem', gemGeo, matEmissive, false));
    gemMesh.scale.set(1.0, 0.85, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const crestW = L.rBase * 0.42;
    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestW, crestW, 0.014 * S, 0.004 * S, 2, 2.3));
    const crestBezel = markNamedPart(makeMesh('pawn_crest_bezel', crestGeo, matMetal));
    crestBezel.position.set(0, L.baseTopY * 0.62, L.rBase * 0.84);
    crestBezel.rotation.x = -0.22;
    animGroup.add(crestBezel);
    crestGeo.dispose();

    mountSurfaceDecal('pawn_crest_decal', crestBezel, matCrestDecal, [crestW * 0.78, crestW * 0.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBase * 0.34, L.rBase * 0.18, 0.012 * S, 0.003 * S, 2, 2.4));
    const hallmarkMesh = markNamedPart(makeMesh('pawn_back_hallmark', hallmarkGeo, matMetal));
    hallmarkMesh.position.set(0, L.baseTopY * 0.60, -L.rBase * 0.84);
    hallmarkMesh.rotation.x = 0.22;
    animGroup.add(hallmarkMesh);
    hallmarkGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`pawn_base_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(
            Math.cos(ang) * L.rBase * 0.93,
            (plinthTrimY0 + plinthTrimY1) * 0.5,
            Math.sin(ang) * L.rBase * 0.93
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasCrownCollar) {
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = 0.05 + (k / 6) * 0.88;
                const y = L.baseTopY + u * (L.neckY - L.baseTopY);
                const r = evalStemR(u) + 0.004 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 10, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`pawn_flute_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const lug = makeMesh(`pawn_collar_petal_${i + 1}`, lugGeo, matMetal);
            lug.position.set(
                Math.cos(ang) * (L.rCollar - 0.002 * S),
                L.neckY + L.collarH * 0.54,
                Math.sin(ang) * (L.rCollar - 0.002 * S)
            );
            lug.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const crownStudGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const cStud = makeMesh(`pawn_head_stud_${i + 1}`, crownStudGeo, matMetal);
            cStud.position.set(
                Math.cos(ang) * (rCrownBand + 0.005 * S),
                crownBandY + 0.001 * S,
                Math.sin(ang) * (rCrownBand + 0.005 * S)
            );
            animGroup.add(cStud);
        }
        crownStudGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHead * 0.16, L.headTopY + 0.008 * S],
            [L.rHead * 0.26, L.headTopY + 0.011 * S],
            [L.rHead * 0.22, L.headTopY + 0.020 * S],
            [L.rHead * 0.15, L.headTopY + 0.018 * S],
            [L.rHead * 0.16, L.headTopY + 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('pawn_finial_spire', finialGeo, matMetal));
        finialGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chess_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
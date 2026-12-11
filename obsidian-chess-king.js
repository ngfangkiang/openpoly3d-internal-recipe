// Asset: obsidian_chess_king | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted volcanic obsidian Staunton-Imperial chess king with fluted basalt shaft,
// gilded brass harness, royal crest medallion decal, and articulated arcane core_pivot.

export const meta = {
    id: 'obsidian_chess_king',
    name: 'Obsidian Chess King',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'king', 'obsidian', 'boardgame', 'royal', 'relic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        crownStyle: { type: 'select', group: 'structure', default: 'imperial_cross', options: ['imperial_cross', 'faceted_orb'] },
        hasGildedCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Sovereign',
            values: { rarity: 'epic', accentColor: '', bodyHeight: 0.44, crownStyle: 'imperial_cross', hasGildedCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Tournament King',
            values: { rarity: 'rare', accentColor: '', bodyHeight: 0.34, crownStyle: 'imperial_cross', hasGildedCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Monarch',
            values: { rarity: 'legendary', accentColor: '', bodyHeight: 0.52, crownStyle: 'imperial_cross', hasGildedCollar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runic Night King',
            values: { rarity: 'epic', accentColor: '#00E5FF', bodyHeight: 0.46, crownStyle: 'faceted_orb', hasGildedCollar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Volcanic Orb',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', bodyHeight: 0.40, crownStyle: 'faceted_orb', hasGildedCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ivory_chess_queen', 'obsidian_chess_knight', 'inlaid_chessboard_tray', 'gilded_hourglass_timer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.54, 0.44);
    const crownStyle = pick(options.crownStyle, ['imperial_cross', 'faceted_orb'], 'imperial_cross');
    const hasGildedCollar = options.hasGildedCollar !== undefined ? Boolean(options.hasGildedCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bodyHeight, crownStyle, hasGildedCollar, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', glow: '#00E5FF', felt: '#235A42', obsidian: '#1E242E' },
        epic: { metal: '#D4A24C', glow: '#A371F7', felt: '#7A2033', obsidian: '#1C2029' },
        legendary: { metal: '#E5B25D', glow: '#FF3B6B', felt: '#1D3E78', obsidian: '#191D24' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.glow);

    const totalH = bodyHeight * S;
    const L = strictLayout({
        S,
        totalH,
        rBase: 0.088 * S,
        padH: 0.012 * S,
        plinthTopY: totalH * 0.22,
        waistTopY: totalH * 0.27,
        collarY: totalH * 0.64,
        collarTopY: totalH * 0.695,
        crownRimY: totalH * 0.825,
        crownDomeY: totalH * 0.855,
        rShaftBot: 0.062 * S,
        rShaftNeck: 0.036 * S,
        rCollar: 0.064 * S,
        rCrownTop: 0.062 * S,
        rCore: 0.018 * S,
        rOrb: 0.030 * S,
        finialH: totalH * 0.145,
        rBoss: 0.024 * S
    });

    const matObsidian = makeMat('mat_obsidian_body', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12,
        aoMode: 'cool', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasalt = makeMat('mat_obsidian_matte', 'stone_mineral', {
        color: '#2B313D', roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_royal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.92, microKind: 'metal'
    });
    const matFelt = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestFront = makeCanvasDecal('mat_crest_front', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#191D26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.46, cy + r * 0.30);
        ctx.lineTo(cx - r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.22, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.46, cy + r * 0.30);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.12, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const matCrestBack = makeCanvasDecal('mat_crest_back', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1B202A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.38)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K', cx, cy + h * 0.03, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obsidian_body) matByName.mat_obsidian_body.color.set(p.obsidian);
        if (matByName.mat_royal_metal) matByName.mat_royal_metal.color.set(p.metal);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.felt);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(g);
            setDayEmissive(matByName.mat_arcane_core, g, 0.35);
            setNightEmissive(matByName.mat_arcane_core, g, 1.45);
        }
    });

    const evalShaftR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.waistTopY) / (L.collarY - L.waistTopY)));
        const curve = Math.pow(1 - u, 1.55);
        return L.rShaftNeck + (L.rShaftBot - L.rShaftNeck) * curve;
    };

    // 1. Weighted Velvet Baize Pad
    const padGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.padH * 0.55],
        [L.rBase * 0.93, L.padH], [0, L.padH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('king_velvet_pad', padGeo, matFelt)));
    padGeo.dispose();

    // 2. Sculpted Obsidian Plinth Base
    const plinthY0 = L.padH - 0.002 * S;
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, plinthY0],
        [L.rBase, plinthY0],
        [L.rBase, plinthY0 + (L.plinthTopY - plinthY0) * 0.24],
        [L.rBase * 0.92, plinthY0 + (L.plinthTopY - plinthY0) * 0.36],
        [L.rBase * 0.96, plinthY0 + (L.plinthTopY - plinthY0) * 0.50],
        [L.rBase * 0.84, plinthY0 + (L.plinthTopY - plinthY0) * 0.72],
        [L.rBase * 0.76, L.plinthTopY],
        [0, L.plinthTopY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('king_plinth_base', plinthGeo, matObsidian)));
    plinthGeo.dispose();

    // 3. Matte Basalt Recessed Waist Ring
    const waistGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.004 * S],
        [L.rBase * 0.71, L.plinthTopY - 0.004 * S],
        [L.rShaftBot * 0.95, (L.plinthTopY + L.waistTopY) * 0.5],
        [L.rShaftBot * 1.04, L.waistTopY + 0.004 * S],
        [0, L.waistTopY + 0.004 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('king_waist_ring', waistGeo, matBasalt)));
    waistGeo.dispose();

    // 4. Tapered Obsidian Shaft
    const shaftPts = [[0, L.waistTopY - 0.004 * S]];
    for (let i = 0; i <= 10; i++) {
        const y = L.waistTopY + (L.collarY - L.waistTopY) * (i / 10);
        shaftPts.push([evalShaftR(y), y]);
    }
    shaftPts.push([0, L.collarY + 0.006 * S]);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPts, 24));
    animGroup.add(markNamedPart(makeMesh('king_obsidian_shaft', shaftGeo, matObsidian)));
    shaftGeo.dispose();

    // 5. Eight Carved Basalt Architectural Flutes
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const fPts = [];
        const fRads = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const y = L.waistTopY + 0.008 * S + (L.collarY - L.waistTopY - 0.016 * S) * u;
            const r = evalShaftR(y) - 0.001 * S;
            fPts.push([c * r, y, s * r]);
            fRads.push((0.0065 - 0.0022 * u) * S);
        }
        const fluteGeo = makeTaperedTube(fPts, fRads, 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`king_flute_rib_${i + 1}`, fluteGeo, matBasalt));
        fluteGeo.dispose();
    }

    // 6. Imperial Neck Collar & Gilded Bezel
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.004 * S],
        [L.rShaftNeck * 1.15, L.collarY - 0.004 * S],
        [L.rCollar, L.collarY + (L.collarTopY - L.collarY) * 0.42],
        [L.rCollar * 0.96, L.collarY + (L.collarTopY - L.collarY) * 0.72],
        [L.rShaftNeck * 1.18, L.collarTopY],
        [0, L.collarTopY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('king_neck_collar', collarGeo, matObsidian)));
    collarGeo.dispose();

    const collarBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShaftNeck * 1.05, L.collarTopY - 0.002 * S],
        [L.rCollar * 0.88, L.collarTopY + 0.002 * S],
        [L.rCollar * 0.84, L.collarTopY + 0.011 * S],
        [L.rShaftNeck * 1.02, L.collarTopY + 0.011 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('king_collar_bezel', collarBezelGeo, matMetal)));
    collarBezelGeo.dispose();

    // 7. Flared Royal Crown Cup & Inner Dome
    const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarTopY + 0.006 * S],
        [L.rShaftNeck * 1.08, L.collarTopY + 0.006 * S],
        [L.rCrownTop * 0.82, L.collarTopY + (L.crownRimY - L.collarTopY) * 0.45],
        [L.rCrownTop, L.crownRimY - 0.006 * S],
        [L.rCrownTop * 0.94, L.crownRimY],
        [L.rCrownTop * 0.76, L.crownRimY - 0.008 * S],
        [0, L.crownRimY - 0.010 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('king_crown_cup', crownCupGeo, matObsidian)));
    crownCupGeo.dispose();

    const crownDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownRimY - 0.014 * S],
        [L.rCrownTop * 0.74, L.crownRimY - 0.014 * S],
        [L.rCrownTop * 0.62, L.crownRimY + 0.008 * S],
        [L.rCrownTop * 0.34, L.crownDomeY],
        [0, L.crownDomeY + 0.004 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('king_crown_dome', crownDomeGeo, matBasalt)));
    crownDomeGeo.dispose();

    // 8. Six Sculpted Crown Battlement Prongs + Finial Beads
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.3, 0.78));
    const beadGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rP = L.rCrownTop * 0.88;
        const px = Math.sin(ang) * rP;
        const pz = Math.cos(ang) * rP;
        const prong = makeMesh(`king_crown_prong_${i + 1}`, prongGeo, matMetal);
        prong.position.set(px, L.crownRimY + 0.006 * S, pz);
        prong.rotation.y = ang;
        animGroup.add(prong);

        const bead = makeMesh(`king_crown_bead_${i + 1}`, beadGeo, matCore, false);
        bead.position.set(px, L.crownRimY + 0.025 * S, pz);
        animGroup.add(bead);
    }
    prongGeo.dispose();
    beadGeo.dispose();

    // 9. Energy Core Pivot (Hardware Contract: role 'energy_core')
    const coreY = L.crownDomeY + L.rCore * 0.55;
    const coreColletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownDomeY - 0.004 * S],
        [L.rCore * 1.28, L.crownDomeY - 0.004 * S],
        [L.rCore * 1.15, L.crownDomeY + 0.010 * S],
        [L.rCore * 0.85, L.crownDomeY + 0.012 * S],
        [0, L.crownDomeY + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('king_core_collet', coreColletGeo, matMetal));
    coreColletGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.85 }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('king_core_gem', coreGemGeo, matCore, false)));
    coreGemGeo.dispose();

    // 10. Crown Finial (Structure Knob: 'imperial_cross' vs 'faceted_orb')
    const finialBaseY = L.crownDomeY + L.rCore * 1.35;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, finialBaseY - 0.012 * S],
        [0.016 * S, finialBaseY - 0.012 * S],
        [0.012 * S, finialBaseY + 0.008 * S],
        [0.015 * S, finialBaseY + 0.016 * S],
        [0, finialBaseY + 0.016 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('king_finial_pedestal', pedGeo, matMetal)));
    pedGeo.dispose();

    if (crownStyle === 'imperial_cross') {
        const cH = L.finialH * 0.88;
        const cW = cH * 0.78;
        const vPts = [
            [-0.008 * S, 0], [0.008 * S, 0],
            [0.006 * S, cH * 0.42], [0.013 * S, cH],
            [-0.013 * S, cH], [-0.006 * S, cH * 0.42]
        ];
        const crossVGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, 0.014 * S, 0.0025 * S, { bevelSegments: 2 }));
        const crossV = makeMesh('king_cross_vertical', crossVGeo, matMetal);
        crossV.position.set(0, finialBaseY + 0.010 * S, 0);
        animGroup.add(markNamedPart(crossV));
        crossVGeo.dispose();

        const hPts = [
            [-cW * 0.5, -0.011 * S], [-cW * 0.16, -0.006 * S],
            [cW * 0.16, -0.006 * S], [cW * 0.5, -0.011 * S],
            [cW * 0.5, 0.011 * S], [cW * 0.16, 0.006 * S],
            [-cW * 0.16, 0.006 * S], [-cW * 0.5, 0.011 * S]
        ];
        const crossHGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hPts, 0.022 * S, 0.0025 * S, { bevelSegments: 2 }));
        const crossH = makeMesh('king_cross_horizontal', crossHGeo, matMetal);
        crossH.position.set(0, finialBaseY + 0.010 * S + cH * 0.56, 0);
        animGroup.add(markNamedPart(crossH));
        crossHGeo.dispose();

        const cGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0));
        for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
            const cGem = makeMesh(`king_cross_gem_${tag}`, cGemGeo, matCore, false);
            cGem.position.set(0, finialBaseY + 0.010 * S + cH * 0.56, zSign * 0.012 * S);
            animGroup.add(cGem);
        }
        cGemGeo.dispose();
    } else {
        const orbCenterY = finialBaseY + 0.012 * S + L.rOrb;
        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)));
        const orbMesh = makeMesh('king_orb_sphere', orbGeo, matObsidian);
        orbMesh.position.set(0, orbCenterY, 0);
        animGroup.add(markNamedPart(orbMesh));
        orbGeo.dispose();

        const eqGeo = new THREE.TorusGeometry(L.rOrb + 0.003 * S, 0.004 * S, 8, 24);
        const eqBand = makeMesh('king_orb_equator_band', eqGeo, matMetal);
        eqBand.position.set(0, orbCenterY, 0);
        eqBand.rotation.x = Math.PI * 0.5;
        animGroup.add(eqBand);

        const merBand = makeMesh('king_orb_meridian_band', eqGeo, matMetal);
        merBand.position.set(0, orbCenterY, 0);
        merBand.scale.setScalar(1.06);
        animGroup.add(merBand);
        eqGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.010 * S, 0.036 * S, 6)));
        const spireMesh = makeMesh('king_orb_spire', spireGeo, matMetal);
        spireMesh.position.set(0, orbCenterY + L.rOrb + 0.014 * S, 0);
        animGroup.add(markNamedPart(spireMesh));
        spireGeo.dispose();
    }

    // 11. Optional Gilded Royal Harness & Crest Medallions (Structure Knob)
    if (hasGildedCollar) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.88, plinthY0 + 0.002 * S],
            [L.rBase * 1.045, plinthY0 + 0.004 * S],
            [L.rBase * 1.045, plinthY0 + 0.020 * S],
            [L.rBase * 0.96, plinthY0 + 0.024 * S],
            [L.rBase * 0.86, plinthY0 + 0.020 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('king_base_brass_ring', baseRingGeo, matMetal)));
        baseRingGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25 + Math.PI * 0.125;
            const riv = makeMesh(`king_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
            riv.position.set(Math.sin(a) * L.rBase * 1.04, plinthY0 + 0.012 * S, Math.cos(a) * L.rBase * 1.04);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const bPts = [];
            for (let k = 0; k <= 7; k++) {
                const u = k / 7;
                const y = L.plinthTopY - 0.006 * S + (L.collarY - L.plinthTopY + 0.010 * S) * u;
                const r = evalShaftR(Math.max(L.waistTopY, Math.min(L.collarY, y))) + 0.006 * S;
                bPts.push([c * r, y, s * r]);
            }
            const buttressGeo = makeTaperedTube(bPts, 0.0055 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`king_buttress_rib_${i + 1}`, buttressGeo, matMetal));
            buttressGeo.dispose();
        }

        const bossY = L.waistTopY + (L.collarY - L.waistTopY) * 0.26;
        const bossZ = evalShaftR(bossY) + 0.004 * S;
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoss * 2.0, L.rBoss * 2.0, 0.014 * S, 0.005 * S, 2, 2.4));

        const frontBoss = makeMesh('king_crest_boss_front', bossGeo, matMetal);
        frontBoss.position.set(0, bossY, bossZ);
        animGroup.add(markNamedPart(frontBoss));
        mountSurfaceDecal('king_crest_decal_front', frontBoss, matCrestFront, [L.rBoss * 1.72, L.rBoss * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const backBoss = makeMesh('king_crest_boss_back', bossGeo, matMetal);
        backBoss.position.set(0, bossY, -bossZ);
        animGroup.add(markNamedPart(backBoss));
        mountSurfaceDecal('king_crest_decal_back', backBoss, matCrestBack, [L.rBoss * 1.72, L.rBoss * 1.72], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });
        bossGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chess_king_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
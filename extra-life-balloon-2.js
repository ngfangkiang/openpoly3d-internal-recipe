// Asset: extra_life_balloon | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'extra_life_balloon',
    name: 'Extra Life Balloon',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'extra_life_powerup', 'floating_pickup'],
    sceneTags: ['balloon', 'extra_life', '1up', 'powerup', 'pickup', 'arcade', 'platformer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_1up', options: ['ruby_1up', 'emerald_2up', 'gold_3up', 'cosmic_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        balloonPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHaloAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic 1-UP Balloon', values: { colorway: 'ruby_1up', accentColor: '', balloonPlumpness: 1.0, hasHaloAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini 2-UP Balloon', values: { colorway: 'emerald_2up', accentColor: '', balloonPlumpness: 0.85, hasHaloAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand 3-UP Celebration', values: { colorway: 'gold_3up', accentColor: '', balloonPlumpness: 1.15, hasHaloAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Glow Balloon', values: { colorway: 'cosmic_violet', accentColor: '#00E5FF', balloonPlumpness: 1.05, hasHaloAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Heart Balloon', values: { colorway: 'ruby_1up', accentColor: '#FF3B6B', balloonPlumpness: 1.10, hasHaloAndTag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_star_coin', 'invincibility_star_orb', 'heart_health_crystal', 'speed_boost_winged_boot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeSkinnedTube,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_1up', 'emerald_2up', 'gold_3up', 'cosmic_violet'], 'ruby_1up');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const balloonPlumpness = clamp(options.balloonPlumpness, 0.85, 1.2, 1.0);
    const hasHaloAndTag = options.hasHaloAndTag !== undefined ? Boolean(options.hasHaloAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, balloonPlumpness, hasHaloAndTag, nightMode, scale: S });

    const RARITY_BY_COLORWAY = { ruby_1up: 'rare', emerald_2up: 'epic', gold_3up: 'legendary', cosmic_violet: 'epic' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: RARITY_BY_COLORWAY[colorway] || 'rare'
    });

    const PALETTES = {
        ruby_1up: { vinyl: '#D93848', trim: '#FFF6E5', ribbon: '#C93B4B', brass: '#D4A24C', core: '#FF3B6B', badgeText: '1-UP', badgeBg: '#FFF6E5', badgeInk: '#C92A3E' },
        emerald_2up: { vinyl: '#38A85C', trim: '#FFF8E8', ribbon: '#2E7D4A', brass: '#D4A24C', core: '#38F28A', badgeText: '2-UP', badgeBg: '#F4FFF6', badgeInk: '#1F7A3E' },
        gold_3up: { vinyl: '#E6A82E', trim: '#FFF9EC', ribbon: '#C93B4B', brass: '#E6B84C', core: '#FFD54F', badgeText: '3-UP', badgeBg: '#FFFDF2', badgeInk: '#B86E0A' },
        cosmic_violet: { vinyl: '#7B4CE2', trim: '#EEF5FB', ribbon: '#2F6FD6', brass: '#B8C4D0', core: '#00E5FF', badgeText: '1-UP', badgeBg: '#F2EEFF', badgeInk: '#5529B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_1up;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBase: 0.082 * S,
        baseH: 0.048 * S,
        tetherBotY: 0.044 * S,
        knotY: 0.215 * S,
        balloonBotY: 0.236 * S,
        balloonH: 0.315 * S,
        balloonMidY: 0.236 * S + 0.315 * S * 0.56,
        balloonTopY: 0.236 * S + 0.315 * S,
        rBalloonX: 0.140 * S * balloonPlumpness,
        rBalloonZ: 0.126 * S * balloonPlumpness,
        rKnot: 0.022 * S,
        rString: 0.0055 * S,
        rMedallion: 0.068 * S,
        medallionDepth: 0.016 * S,
        wingSpan: 0.048 * S,
        coreY: 0.236 * S + 0.315 * S + 0.036 * S,
        rCore: 0.028 * S,
        rHalo: 0.140 * S * balloonPlumpness + 0.048 * S + 0.034 * S,
        hasHaloAndTag
    });

    const matVinyl = makeMat('mat_balloon_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matTrim = makeMat('mat_balloon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.02,
        aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_balloon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'uniform'
    });
    const matRubber = makeMat('mat_weight_rubber', 'stone_mineral', {
        color: '#2E333B', roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matRibbon = makeMat('mat_balloon_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.72, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_life_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.40,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const drawHeart2D = (ctx2d, cx, cy, r) => {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + r * 0.85);
        ctx2d.bezierCurveTo(cx - r * 1.25, cy + r * 0.15, cx - r * 1.15, cy - r * 0.85, cx, cy - r * 0.22);
        ctx2d.bezierCurveTo(cx + r * 1.15, cy - r * 0.85, cx + r * 1.25, cy + r * 0.15, cx, cy + r * 0.85);
        ctx2d.closePath();
    };

    const matDecalFront = makeCanvasDecal('mat_balloon_1up_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.badgeInk;
        drawHeart2D(ctx2d, cx, cy - h * 0.16, w * 0.15);
        ctx2d.fill();

        ctx2d.fillStyle = pal.badgeInk;
        ctx2d.font = `900 ${Math.round(h * 0.27)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.badgeText, cx, cy + h * 0.18, w * 0.72);
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_balloon_back_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.badgeInk;
        drawHeart2D(ctx2d, cx, cy, w * 0.24);
        ctx2d.fill();

        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx - w * 0.07, cy - h * 0.07, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_1up;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_balloon_vinyl) matByName.mat_balloon_vinyl.color.set(p.vinyl);
        if (matByName.mat_balloon_trim) matByName.mat_balloon_trim.color.set(p.trim);
        if (matByName.mat_balloon_ribbon) matByName.mat_balloon_ribbon.color.set(p.ribbon);
        if (matByName.mat_balloon_brass) matByName.mat_balloon_brass.color.set(p.brass);
        if (matByName.mat_life_core) {
            matByName.mat_life_core.color.set(g);
            setDayEmissive(matByName.mat_life_core, g, 0.40);
            setNightEmissive(matByName.mat_life_core, g, 1.45);
        }
        if (matByName.mat_balloon_1up_decal) {
            setNightEmissive(matByName.mat_balloon_1up_decal, g, 0.55);
        }
    });

    // 1. Weighted Floor Anchor Base (y = 0)
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.98, 0.008 * S], [L.rBase * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('balloon_weight_foot_pad', footPadGeo, matRubber)));
    footPadGeo.dispose();

    const weightBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S], [L.rBase, 0.010 * S], [L.rBase * 1.03, 0.022 * S],
        [L.rBase * 0.92, L.baseH * 0.84], [L.rBase * 0.72, L.baseH], [0, L.baseH]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('balloon_weight_base', weightBaseGeo, matBrass)));
    weightBaseGeo.dispose();

    const weightRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.006 * S], [L.rBase * 0.62, L.baseH - 0.006 * S],
        [L.rBase * 0.66, L.baseH + 0.008 * S], [L.rBase * 0.48, L.baseH + 0.012 * S], [0, L.baseH + 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('balloon_weight_rim', weightRimGeo, matTrim));
    weightRimGeo.dispose();

    const eyeletPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        eyeletPts.push([Math.cos(a) * 0.015 * S, L.baseH + 0.016 * S + Math.sin(a) * 0.014 * S, 0]);
    }
    const eyeletGeo = makeTaperedTube(eyeletPts, 0.0048 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('balloon_weight_eyelet', eyeletGeo, matBrass));
    eyeletGeo.dispose();

    // 2. Sculpted S-Curved Braided Tether String
    const tetherPts = [
        [0, L.tetherBotY, 0],
        [0.012 * S, L.tetherBotY + 0.045 * S, 0.008 * S],
        [-0.014 * S, L.tetherBotY + 0.105 * S, -0.006 * S],
        [0.006 * S, L.knotY - 0.022 * S, 0.004 * S],
        [0, L.knotY + 0.008 * S, 0]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, L.rString, 16, 8);
    animGroup.add(markNamedPart(makeMesh('balloon_tether_string', tetherGeo, matTrim)));
    tetherGeo.dispose();

    // 3. Balloon Tie-Off Lip, Knot Collar, Bow & Skinned Ribbon Tail
    const tieLipGeo = makeLatheProfile([
        [0, L.knotY - 0.014 * S], [L.rKnot * 1.15, L.knotY - 0.012 * S],
        [L.rKnot * 0.56, L.knotY + 0.006 * S], [L.rKnot * 0.85, L.balloonBotY + 0.016 * S], [0, L.balloonBotY + 0.016 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('balloon_tie_lip', tieLipGeo, matVinyl)));
    tieLipGeo.dispose();

    const knotCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knotY - 0.002 * S], [L.rKnot * 0.92, L.knotY - 0.002 * S],
        [L.rKnot * 1.06, L.knotY + 0.008 * S], [L.rKnot * 0.92, L.knotY + 0.018 * S], [0, L.knotY + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('balloon_knot_collar', knotCollarGeo, matBrass)));
    knotCollarGeo.dispose();

    const bowCenterGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    const bowCenter = makeMesh('balloon_bow_knot', bowCenterGeo, matRibbon);
    bowCenter.position.set(0, L.knotY + 0.007 * S, L.rKnot * 0.96);
    animGroup.add(bowCenter);
    bowCenterGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const loopPts = [
            [0, L.knotY + 0.007 * S, L.rKnot * 0.95],
            [sgn * 0.026 * S, L.knotY + 0.020 * S, L.rKnot * 1.15],
            [sgn * 0.044 * S, L.knotY + 0.004 * S, L.rKnot * 1.05],
            [sgn * 0.024 * S, L.knotY - 0.012 * S, L.rKnot * 0.92],
            [0, L.knotY + 0.004 * S, L.rKnot * 0.92]
        ];
        const loopGeo = makeTaperedTube(loopPts, [0.004 * S, 0.0085 * S, 0.0095 * S, 0.0075 * S, 0.004 * S], 14, 6, {
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`balloon_bow_loop_${side}`, loopGeo, matRibbon));
        loopGeo.dispose();
    }

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [-0.012 * S, L.knotY + 0.002 * S, -0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0],
        [-0.018 * S, -0.038 * S, -0.014 * S],
        [-0.036 * S, -0.082 * S, -0.006 * S],
        [-0.022 * S, -0.124 * S, -0.018 * S]
    ];
    makeSkinnedTube('balloon_ribbon_tail', tailPts, [0.006 * S, 0.008 * S, 0.009 * S, 0.005 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
        profile: 'ribbon', aspect: 2.5, normalHint: [0, 0, 1]
    });

    // 4. Hero Plump Vinyl Teardrop Balloon Body
    const evalBalloonNormR = (u) => {
        if (u <= 0) return 0;
        if (u >= 1) return 0;
        return Math.pow(Math.sin(Math.pow(u, 0.78) * Math.PI), 0.86);
    };
    const balloonPairs = [[0, L.balloonBotY]];
    const bSteps = 16;
    for (let i = 1; i < bSteps; i++) {
        const u = i / bSteps;
        balloonPairs.push([evalBalloonNormR(u), L.balloonBotY + u * L.balloonH]);
    }
    balloonPairs.push([0, L.balloonTopY]);

    const balloonGeo = makeLatheProfile(balloonPairs, 24, [L.rBalloonX, 1.0, L.rBalloonZ]);
    animGroup.add(markNamedPart(makeMesh('balloon_body', balloonGeo, matVinyl)));
    balloonGeo.dispose();

    // 5. Front & Back Framed Emblem Medallions + 512px Decals
    const circlePts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        circlePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(circlePts, L.medallionDepth, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    }));

    const bezelRingPts = [];
    for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        bezelRingPts.push([Math.cos(a) * (L.rMedallion + 0.004 * S), Math.sin(a) * (L.rMedallion + 0.004 * S), 0]);
    }
    const bezelGeo = makeTaperedTube(bezelRingPts, 0.0065 * S, 24, 8, { closed: true });

    const frontMedZ = L.rBalloonZ * 0.96;
    const frontMed = markNamedPart(makeMesh('balloon_front_medallion', medGeo, matTrim));
    frontMed.position.set(0, L.balloonMidY, frontMedZ);
    animGroup.add(frontMed);

    const frontBezel = makeMesh('balloon_front_bezel', bezelGeo, matBrass);
    frontBezel.position.set(0, L.balloonMidY, frontMedZ + 0.002 * S);
    animGroup.add(frontBezel);

    const decalD = L.rMedallion * 1.76;
    mountSurfaceDecal('balloon_1up_decal', frontMed, matDecalFront, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backMed = markNamedPart(makeMesh('balloon_back_medallion', medGeo, matTrim));
    backMed.position.set(0, L.balloonMidY, -frontMedZ);
    animGroup.add(backMed);

    const backBezel = makeMesh('balloon_back_bezel', bezelGeo, matBrass);
    backBezel.position.set(0, L.balloonMidY, -frontMedZ - 0.002 * S);
    animGroup.add(backBezel);

    mountSurfaceDecal('balloon_back_decal', backMed, matDecalBack, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    medGeo.dispose();
    bezelGeo.dispose();

    // 6. Side Sculpted Chibi Winglets (±X)
    const wingPts = [
        [0, -0.018 * S],
        [0.018 * S, -0.022 * S],
        [0.036 * S, -0.012 * S],
        [L.wingSpan, 0.006 * S],
        [L.wingSpan * 0.92, 0.024 * S],
        [0.026 * S, 0.032 * S],
        [0.006 * S, 0.022 * S],
        [-0.008 * S, 0.006 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    }));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wing = makeMesh(`balloon_winglet_${side}`, wingGeo, matTrim);
        wing.position.set(sgn * (L.rBalloonX * 0.90), L.balloonMidY + 0.010 * S, -0.006 * S);
        wing.rotation.y = sgn > 0 ? -0.18 : Math.PI + 0.18;
        wing.rotation.z = sgn * 0.14;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    // 7. Crown Finial Collar + Core Pivot 3D Faceted Heart Crystal
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.balloonTopY - 0.010 * S], [0.032 * S, L.balloonTopY - 0.010 * S],
        [0.036 * S, L.balloonTopY + 0.004 * S], [0.022 * S, L.balloonTopY + 0.014 * S], [0, L.balloonTopY + 0.014 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('balloon_crown_collar', crownCollarGeo, matBrass)));
    crownCollarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 1.1 }
    });

    const heartPts = [];
    for (let i = 0; i < 16; i++) {
        const t = (i / 16) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        heartPts.push([(hx / 16) * L.rCore, ((hy + 2.0) / 16) * L.rCore]);
    }
    const heartCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(heartPts, 0.016 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 1
    })));
    const heartCore = markNamedPart(makeMesh('balloon_crown_heart_core', heartCoreGeo, matCore));
    corePivot.add(heartCore);
    heartCoreGeo.dispose();

    // 8. Optional Orbiting Star Halo Ring & Hanging Brass Tag (Structure Knob)
    if (hasHaloAndTag) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.balloonMidY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 18, spinAxis: 'y', bobAmpMeters: 0.010, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.26, 0, 0.14] });

        const haloPts = [];
        for (let i = 0; i <= 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0055 * S, 32, 6, { closed: true });
        const haloMesh = markNamedPart(makeMesh('balloon_halo_ring', haloGeo, matBrass, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
            const rStar = i % 2 === 0 ? 0.017 * S : 0.0075 * S;
            starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, {
            axis: 'z', bevelSegments: 1
        })));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const star = makeMesh(`balloon_halo_star_${i + 1}`, starGeo, matCore, false);
            star.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            star.rotation.y = -a + Math.PI * 0.5;
            star.userData.allowFloat = true;
            ringOffset.add(star);
        }
        starGeo.dispose();

        // Hanging Brass Charm Tag off the Knot Collar (cleared outside tether & base)
        const tagCordPts = [
            [0.016 * S, L.knotY + 0.004 * S, 0.012 * S],
            [0.036 * S, L.knotY - 0.022 * S, 0.026 * S],
            [0.044 * S, L.knotY - 0.056 * S, 0.034 * S]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('balloon_tag_cord', tagCordGeo, matBrass));
        tagCordGeo.dispose();

        const tagPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.046 * S, 0.008 * S, 0.004 * S, 2, 2.4));
        const tagPlaque = markNamedPart(makeMesh('balloon_tag_plaque', tagPlaqueGeo, matBrass));
        tagPlaque.position.set(0.046 * S, L.knotY - 0.074 * S, 0.036 * S);
        tagPlaque.rotation.set(0.08, 0.55, 0.12);
        animGroup.add(tagPlaque);
        tagPlaqueGeo.dispose();

        const tagRivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const tagRivet = makeMesh('balloon_tag_rivet', tagRivetGeo, matCore);
        tagRivet.position.set(0.046 * S, L.knotY - 0.074 * S, 0.036 * S);
        tagRivet.translateZ(0.0045 * S);
        animGroup.add(tagRivet);
        tagRivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.balloonMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_balloon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
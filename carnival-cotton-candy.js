// Asset: carnival_cotton_candy | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi spun-sugar cloud on striped carnival paper cone with satin bow, swirled sugar ribbons, and glossy candy toppings.

export const meta = {
    id: 'carnival_cotton_candy',
    name: 'Carnival Cotton Candy',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cotton_candy', 'candy', 'carnival', 'dessert', 'food', 'sweet', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry_pink', options: ['strawberry_pink', 'blue_raspberry', 'rainbow_carnival', 'matcha_sakura'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cloudTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        cloudWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCandyToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Carnival Cloud', values: { flavor: 'strawberry_pink', accentColor: '', cloudTiers: 3, cloudWidth: 1.0, hasCandyToppings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Blue Puff', values: { flavor: 'blue_raspberry', accentColor: '', cloudTiers: 2, cloudWidth: 0.85, hasCandyToppings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Rainbow Tower', values: { flavor: 'rainbow_carnival', accentColor: '', cloudTiers: 4, cloudWidth: 1.18, hasCandyToppings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow-Stick Fairground', values: { flavor: 'blue_raspberry', accentColor: '#00E5FF', cloudTiers: 3, cloudWidth: 1.05, hasCandyToppings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Matcha Sakura Bare', values: { flavor: 'matcha_sakura', accentColor: '#FF8A80', cloudTiers: 3, cloudWidth: 0.92, hasCandyToppings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['carnival_popcorn_bucket', 'swirl_soft_serve_cone', 'caramel_candy_apple', 'glazed_berry_donut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
        makeRoundedBox, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry_pink', 'blue_raspberry', 'rainbow_carnival', 'matcha_sakura'], 'strawberry_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cloudTiers = clampInt(options.cloudTiers, 2, 4, 3);
    const cloudWidth = clamp(options.cloudWidth, 0.85, 1.2, 1.0);
    const hasCandyToppings = options.hasCandyToppings !== undefined ? Boolean(options.hasCandyToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, cloudTiers, cloudWidth, hasCandyToppings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry_pink: { primary: '#FF94B8', swirl: '#80DBFF', ribbon: '#E84A7F', candy: '#FFD166', paper: '#FFF6E5', wood: '#9C6B3F', glow: '#FF6EA8' },
        blue_raspberry: { primary: '#6BD0FF', swirl: '#C7A2FF', ribbon: '#2F6FD6', candy: '#FF85B3', paper: '#F7FBFF', wood: '#8F6440', glow: '#00E5FF' },
        rainbow_carnival: { primary: '#FF8AB8', swirl: '#FFE066', ribbon: '#FF5C8A', candy: '#72E5B0', paper: '#FFF8EC', wood: '#9C6B3F', glow: '#FF9E2C' },
        matcha_sakura: { primary: '#92D68E', swirl: '#FFB7C9', ribbon: '#3B8C5A', candy: '#FFF0A5', paper: '#FBF4E4', wood: '#7D5836', glow: '#FF8A80' }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coneH: 0.21 * S,
        rFoot: 0.036 * S,
        rConeBot: 0.028 * S,
        rConeTop: 0.058 * S,
        ribbonY: 0.138 * S,
        collarY: 0.205 * S,
        cloudBaseY: 0.202 * S,
        cloudW: 0.116 * S * cloudWidth,
        tierStepY: 0.056 * S,
        cloudTiers,
        hasCandyToppings
    });

    const matCloudPrimary = makeMat('mat_cotton_primary', 'organic_skin', {
        color: pal.primary, roughness: 0.86, metalness: 0.0, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
    });
    const matCloudSwirl = makeMat('mat_cotton_swirl', 'organic_skin', {
        color: pal.swirl, roughness: 0.82, metalness: 0.0, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.04
    });
    const matPaperCone = makeMat('mat_cone_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.76, metalness: 0.0, microKind: 'cloth'
    });
    const matRibbon = makeMat('mat_cone_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.42, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stick_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCandyGloss = makeMat('mat_candy_gloss', 'secondary_trim', {
        color: pal.candy, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matStarGlow = makeMat('mat_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_carnival_badge', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E84A7F';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.28 : w * 0.13;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET', w * 0.5, h * 0.52, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cotton_primary) matByName.mat_cotton_primary.color.set(p.primary);
        if (matByName.mat_cotton_swirl) matByName.mat_cotton_swirl.color.set(p.swirl);
        if (matByName.mat_cone_paper) matByName.mat_cone_paper.color.set(p.paper);
        if (matByName.mat_cone_ribbon) matByName.mat_cone_ribbon.color.set(p.ribbon);
        if (matByName.mat_stick_wood) matByName.mat_stick_wood.color.set(p.wood);
        if (matByName.mat_candy_gloss) matByName.mat_candy_gloss.color.set(p.candy);
        if (matByName.mat_star_glow) {
            matByName.mat_star_glow.color.set(g);
            setDayEmissive(matByName.mat_star_glow, g, 0.25);
            setNightEmissive(matByName.mat_star_glow, g, 1.35);
        }
    });

    const evalConeR = (y) => {
        const u = Math.max(0, Math.min(1, (y - 0.018 * S) / (L.coneH - 0.018 * S)));
        return L.rConeBot + (L.rConeTop - L.rConeBot) * u;
    };

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, 0.010 * S],
        [L.rConeBot * 1.12, 0.024 * S], [L.rConeBot * 0.96, 0.028 * S], [0, 0.028 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('cotton_cone_foot', footGeo, matWood)));
    footGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.018 * S], [L.rConeBot * 1.16, 0.018 * S],
        [L.rConeBot * 1.18, 0.030 * S], [L.rConeBot * 1.02, 0.032 * S], [0, 0.032 * S]
    ], 16));
    animGroup.add(makeMesh('cotton_foot_brass_ring', footRingGeo, matBrass));
    footRingGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, 0.022 * S], [L.rConeBot, 0.022 * S],
        [L.rConeTop, L.coneH], [L.rConeTop * 0.88, L.coneH + 0.004 * S], [0, L.coneH - 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cotton_paper_cone', coneGeo, matPaperCone)));
    coneGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const stripeGeo = wrapRibbonOnSurface(evalConeR, 0.034 * S, L.coneH - 0.012 * S, {
            turns: 1.35, samples: 28, thickness: 0.004 * S, width: 0.014 * S,
            embed: 0.0012 * S, startDeg: i * 180, profile: 'strap'
        });
        animGroup.add(makeMesh(`cotton_cone_stripe_${i + 1}`, stripeGeo, matRibbon));
        stripeGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0, L.collarY - 0.018 * S], [L.rConeTop * 0.94, L.collarY - 0.018 * S],
        [L.rConeTop * 1.32, L.collarY + 0.006 * S], [L.rConeTop * 1.24, L.collarY + 0.020 * S],
        [L.rConeTop * 0.88, L.collarY + 0.006 * S], [0, L.collarY + 0.004 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cotton_paper_collar', collarGeo, matPaperCone)));
    collarGeo.dispose();

    const rRibbon = evalConeR(L.ribbonY);
    const ribbonBandGeo = makeLatheProfile([
        [rRibbon * 0.94, L.ribbonY - 0.011 * S], [rRibbon + 0.0065 * S, L.ribbonY - 0.009 * S],
        [rRibbon + 0.0070 * S, L.ribbonY + 0.009 * S], [rRibbon * 0.94, L.ribbonY + 0.011 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('cotton_ribbon_band', ribbonBandGeo, matRibbon)));
    ribbonBandGeo.dispose();

    const bowKnotGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.3);
    const bowKnot = makeMesh('cotton_bow_knot', bowKnotGeo, matRibbon);
    bowKnot.position.set(0, L.ribbonY, rRibbon + 0.008 * S);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (const [sgn, side] of [[-1, 'r'], [1, 'l']]) {
        const loopPts = [
            [sgn * 0.004 * S, L.ribbonY, rRibbon + 0.008 * S],
            [sgn * 0.030 * S, L.ribbonY + 0.020 * S, rRibbon + 0.014 * S],
            [sgn * 0.046 * S, L.ribbonY + 0.004 * S, rRibbon + 0.006 * S],
            [sgn * 0.030 * S, L.ribbonY - 0.016 * S, rRibbon + 0.010 * S],
            [sgn * 0.004 * S, L.ribbonY - 0.002 * S, rRibbon + 0.008 * S]
        ];
        const loopGeo = makeTaperedTube(loopPts, [0.005 * S, 0.009 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 8, { profile: 'ribbon', aspect: 1.5 });
        animGroup.add(makeMesh(`cotton_bow_loop_${side}`, loopGeo, matRibbon));
        loopGeo.dispose();

        const tailPts = [
            [sgn * 0.005 * S, L.ribbonY - 0.004 * S, rRibbon + 0.009 * S],
            [sgn * 0.016 * S, L.ribbonY - 0.028 * S, evalConeR(L.ribbonY - 0.028 * S) + 0.014 * S],
            [sgn * 0.024 * S, L.ribbonY - 0.056 * S, evalConeR(L.ribbonY - 0.056 * S) + 0.012 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.006 * S, 0.008 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 1.6 });
        animGroup.add(makeMesh(`cotton_bow_tail_${side}`, tailGeo, matRibbon));
        tailGeo.dispose();
    }

    const rMedallion = 0.018 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [rMedallion, -0.004 * S], [rMedallion * 1.04, 0],
        [rMedallion, 0.0045 * S], [0, 0.0045 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = makeMesh('cotton_front_medallion', medGeo, matBrass);
    medMesh.position.set(0, L.ribbonY, rRibbon + 0.017 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('cotton_badge_decal', medMesh, matBadgeDecal, [rMedallion * 1.66, rMedallion * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const stickGeo = makeLatheProfile([
        [0, 0.028 * S], [0.010 * S, 0.028 * S],
        [0.010 * S, L.cloudBaseY + 0.08 * S], [0, L.cloudBaseY + 0.085 * S]
    ], 10);
    animGroup.add(makeMesh('cotton_stick_core', stickGeo, matWood));
    stickGeo.dispose();

    const puffSpecs = [];
    const basePuffGeo = makeSmoothBlob(L.cloudW * 0.76, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.06, scaleY: 0.78, scaleZ: 1.04, seed: 11
    });
    const basePuff = markNamedPart(makeMesh('cotton_cloud_base_puff', basePuffGeo, matCloudPrimary));
    basePuff.position.set(0, L.cloudBaseY + 0.026 * S, 0);
    animGroup.add(basePuff);
    basePuffGeo.dispose();

    let cloudTopY = L.cloudBaseY + 0.04 * S;
    for (let t = 0; t < cloudTiers; t++) {
        const tierY = L.cloudBaseY + 0.044 * S + t * L.tierStepY;
        const rTier = L.cloudW * (1.0 - t * 0.16);
        const tierMat = t % 2 === 1 && flavor === 'rainbow_carnival' ? matCloudSwirl : matCloudPrimary;
        const tierGeo = makeSmoothBlob(rTier, {
            wSeg: 16, hSeg: 12, amp: 0.16, freq: 2.8, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.02, seed: 23 + t * 17
        });
        const tierMesh = markNamedPart(makeMesh(`cotton_cloud_tier_${t + 1}`, tierGeo, tierMat));
        const ox = (t % 2 === 0 ? 1 : -1) * 0.006 * S;
        const oz = (t % 2 === 0 ? 1 : -1) * 0.004 * S;
        tierMesh.position.set(ox, tierY, oz);
        tierMesh.rotation.set((rand() - 0.5) * 0.10, t * 1.15, (rand() - 0.5) * 0.10);
        animGroup.add(tierMesh);
        tierGeo.dispose();
        puffSpecs.push({ cx: ox, cy: tierY, cz: oz, r: rTier });
        cloudTopY = Math.max(cloudTopY, tierY + rTier * 0.84);
    }

    const sideAngles = [0.35, 1.92, 3.45, 5.05];
    for (let i = 0; i < sideAngles.length; i++) {
        const a = sideAngles[i];
        const tierRef = puffSpecs[i % puffSpecs.length];
        const rSub = tierRef.r * (0.56 + (i % 2) * 0.08);
        const dist = tierRef.r * 0.58;
        const px = tierRef.cx + Math.cos(a) * dist;
        const py = tierRef.cy + (i % 2 === 0 ? -0.012 : 0.014) * S;
        const pz = tierRef.cz + Math.sin(a) * dist;
        const subGeo = makeSmoothBlob(rSub, {
            wSeg: 12, hSeg: 10, amp: 0.15, freq: 3.0, scaleX: 1.05, scaleY: 0.90, scaleZ: 1.02, seed: 71 + i * 19
        });
        const subMat = i % 2 === 0 ? matCloudSwirl : matCloudPrimary;
        const subMesh = makeMesh(`cotton_cloud_lobe_${i + 1}`, subGeo, subMat);
        subMesh.position.set(px, py, pz);
        subMesh.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
        animGroup.add(subMesh);
        subGeo.dispose();
    }

    for (let sIdx = 0; sIdx < 2; sIdx++) {
        const swirlPts = [];
        const swirlR = [];
        const steps = 18;
        const yBot = L.cloudBaseY + 0.028 * S;
        const ySpan = Math.max(0.08 * S, cloudTopY - yBot - 0.015 * S);
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const ang = sIdx * Math.PI + u * Math.PI * 3.1;
            const y = yBot + u * ySpan;
            const envR = L.cloudW * (0.94 - u * 0.42) * (0.92 + 0.12 * Math.sin(u * Math.PI));
            swirlPts.push([Math.cos(ang) * envR, y, Math.sin(ang) * envR]);
            swirlR.push((0.022 - u * 0.010) * S * cloudWidth);
        }
        const swirlGeo = makeTaperedTube(swirlPts, swirlR, 26, 8, { profile: 'round' });
        animGroup.add(makeMesh(`cotton_sugar_swirl_${sIdx + 1}`, swirlGeo, matCloudSwirl));
        swirlGeo.dispose();
    }

    const whispPts = [
        [0, cloudTopY - 0.024 * S, 0],
        [0.014 * S, cloudTopY + 0.008 * S, 0.008 * S],
        [0.004 * S, cloudTopY + 0.030 * S, -0.004 * S],
        [-0.010 * S, cloudTopY + 0.024 * S, -0.008 * S]
    ];
    const whispGeo = makeTaperedTube(whispPts, [0.024 * S, 0.016 * S, 0.009 * S, 0.003 * S], 12, 8);
    animGroup.add(makeMesh('cotton_crown_whisp', whispGeo, matCloudPrimary));
    whispGeo.dispose();

    const makeStarPts = (rOuter, rInner) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, cloudTopY + 0.016 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.9 }
    });
    const crownStarGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(makeStarPts(0.022 * S, 0.010 * S), 0.009 * S, 0.0025 * S, { bevelSegments: 1 })
    ));
    const crownStar = markNamedPart(makeMesh('cotton_crown_star', crownStarGeo, matStarGlow));
    crownStar.position.set(0, 0, 0);
    corePivot.add(crownStar);
    crownStarGeo.dispose();

    if (hasCandyToppings) {
        const topTier = puffSpecs[puffSpecs.length - 1];
        const lolliBase = [topTier.cx - topTier.r * 0.42, topTier.cy + topTier.r * 0.15, topTier.cz + topTier.r * 0.18];
        const lolliDir = [-0.52, 0.78, 0.34];
        const lolliStickPts = [
            lolliBase,
            [lolliBase[0] + lolliDir[0] * 0.075 * S, lolliBase[1] + lolliDir[1] * 0.075 * S, lolliBase[2] + lolliDir[2] * 0.075 * S]
        ];
        const lolliStickGeo = makeTaperedTube(lolliStickPts, 0.0042 * S, 6, 8);
        animGroup.add(makeMesh('cotton_lollipop_stick', lolliStickGeo, matPaperCone));
        lolliStickGeo.dispose();

        const rLolli = 0.026 * S;
        const lolliHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.007 * S], [rLolli * 0.92, -0.007 * S], [rLolli, 0],
            [rLolli * 0.92, 0.007 * S], [0, 0.007 * S]
        ], 16));
        lolliHeadGeo.rotateX(Math.PI * 0.5);
        const lolliHead = markNamedPart(makeMesh('cotton_lollipop_head', lolliHeadGeo, matCandyGloss));
        lolliHead.position.set(
            lolliStickPts[1][0] + lolliDir[0] * rLolli * 0.75,
            lolliStickPts[1][1] + lolliDir[1] * rLolli * 0.75,
            lolliStickPts[1][2] + lolliDir[2] * rLolli * 0.75
        );
        lolliHead.rotation.set(-0.22, -0.35, 0.48);
        animGroup.add(lolliHead);
        lolliHeadGeo.dispose();

        const lolliRingGeo = makeLatheProfile([
            [rLolli * 0.48, -0.0085 * S], [rLolli * 0.74, -0.0085 * S],
            [rLolli * 0.74, 0.0085 * S], [rLolli * 0.48, 0.0085 * S]
        ], 16);
        lolliRingGeo.rotateX(Math.PI * 0.5);
        const lolliRing = makeMesh('cotton_lollipop_swirl', lolliRingGeo, matRibbon);
        lolliRing.position.copy(lolliHead.position);
        lolliRing.rotation.copy(lolliHead.rotation);
        animGroup.add(lolliRing);
        lolliRingGeo.dispose();

        const sprinkleStarGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeBeveledExtrude(makeStarPts(0.013 * S, 0.006 * S), 0.006 * S, 0.0018 * S, { bevelSegments: 1 })
        ));
        const starPlacements = [
            [0, 0.55, 0.25], [1, 2.15, 0.35], [0, 3.85, 0.20], [1, 5.20, 0.30]
        ];
        for (let i = 0; i < starPlacements.length; i++) {
            const [tIdx, az, el] = starPlacements[i];
            const host = puffSpecs[Math.min(tIdx, puffSpecs.length - 1)];
            const rad = host.r * 0.90;
            const nx = Math.cos(az) * Math.cos(el);
            const ny = Math.sin(el);
            const nz = Math.sin(az) * Math.cos(el);
            const sp = makeMesh(`cotton_star_sprinkle_${i + 1}`, sprinkleStarGeo, i % 2 === 0 ? matStarGlow : matCandyGloss);
            sp.position.set(host.cx + nx * rad, host.cy + ny * rad * 0.85, host.cz + nz * rad);
            sp.lookAt(host.cx + nx * (rad + 0.1), host.cy + ny * (rad + 0.1), host.cz + nz * (rad + 0.1));
            animGroup.add(sp);
        }
        sprinkleStarGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
        const pearlAngles = [0.15, 1.25, 2.65, 3.50, 4.45, 5.65];
        for (let i = 0; i < pearlAngles.length; i++) {
            const host = puffSpecs[i % puffSpecs.length];
            const az = pearlAngles[i];
            const el = i % 2 === 0 ? -0.10 : 0.24;
            const rad = host.r * 0.92;
            const pearl = makeMesh(`cotton_sugar_pearl_${i + 1}`, pearlGeo, i % 3 === 0 ? matBrass : matCandyGloss);
            pearl.position.set(
                host.cx + Math.cos(az) * Math.cos(el) * rad,
                host.cy + Math.sin(el) * rad * 0.85,
                host.cz + Math.sin(az) * Math.cos(el) * rad
            );
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, (L.cloudBaseY + cloudTopY) * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cotton_candy_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: watermelon_slice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Vinyl Chibi Diorama
export const meta = {
    id: 'watermelon_slice',
    name: 'Juicy Watermelon Slice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['watermelon', 'fruit', 'food', 'summer', 'picnic', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'crimson_classic', options: ['crimson_classic', 'golden_sunburst', 'chilled_melon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Juicy Picnic Slice', values: { variety: 'crimson_classic', accentColor: '', sliceThickness: 1.0, hasServingBoard: true, hasGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Grab-and-Go Wedge', values: { variety: 'crimson_classic', accentColor: '', sliceThickness: 0.8, hasServingBoard: false, hasGarnish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jumbo Feast Platter', values: { variety: 'golden_sunburst', accentColor: '', sliceThickness: 1.3, hasServingBoard: true, hasGarnish: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Market Frost', values: { variety: 'chilled_melon', accentColor: '#00E5FF', sliceThickness: 1.05, hasServingBoard: true, hasGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Handheld Skewer Cut', values: { variety: 'golden_sunburst', accentColor: '#FF9E2C', sliceThickness: 1.15, hasServingBoard: false, hasGarnish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chilled_pineapple_cup', 'artisan_picnic_basket', 'summer_berry_tart', 'striped_beach_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['crimson_classic', 'golden_sunburst', 'chilled_melon'], 'crimson_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceThickness = clamp(options.sliceThickness, 0.75, 1.35, 1.0);
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, sliceThickness, hasServingBoard, hasGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_classic: {
            flesh: '#E83B4A', pith: '#F4F1DE', rind: '#2D6A3E', stripe: '#1B4327',
            board: '#A47148', boardDark: '#6E4726', charm: '#FF9E2C', lime: '#6BBF3B'
        },
        golden_sunburst: {
            flesh: '#F4C430', pith: '#FAF5E4', rind: '#3B8C4A', stripe: '#215732',
            board: '#C48F56', boardDark: '#7C5329', charm: '#FF5E5B', lime: '#7ED957'
        },
        chilled_melon: {
            flesh: '#FF5C77', pith: '#E8F6EE', rind: '#287A68', stripe: '#164D44',
            board: '#6E4A32', boardDark: '#472E1E', charm: '#00E5FF', lime: '#5AD28C'
        }
    };
    const pal = PALETTES[variety] || PALETTES.crimson_classic;
    const charmHex = resolveHex(accentColor, pal.charm);

    const boardH = 0.036 * S;
    const L = strictLayout({
        S,
        sliceThickness,
        hasServingBoard,
        hasGarnish,
        rOuter: 0.24 * S,
        rPith: 0.212 * S,
        rFlesh: 0.194 * S,
        halfArc: 0.96,
        sliceD: 0.088 * sliceThickness * S,
        boardW: 0.46 * S,
        boardH,
        boardD: 0.26 * S,
        baseY: hasServingBoard ? boardH - 0.004 * S : 0,
        rSeed: 0.0075 * S,
        rDew: 0.0068 * S,
        rLime: 0.056 * S,
        rPick: 0.0048 * S
    });

    const matFlesh = makeMat('mat_flesh_juicy', 'organic_skin', {
        color: pal.flesh, roughness: 0.22, metalness: 0.02, clearcoat: 0.35, clearcoatRoughness: 0.18,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matPith = makeMat('mat_pith_cream', 'organic_skin', {
        color: pal.pith, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matRind = makeMat('mat_rind_green', 'primary_surface', {
        color: pal.rind, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matStripe = makeMat('mat_rind_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.48, metalness: 0.02
    });
    const matSeed = makeMat('mat_seed_gloss', 'secondary_trim', {
        color: '#231F20', roughness: 0.12, metalness: 0.08
    });
    const matDew = makeMat('mat_dew_drop', 'glass_clear', {
        color: '#EEF9FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBoard = makeMat('mat_board_wood', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.0, microKind: 'wood', weathering: 'subtle'
    });
    const matBoardDark = makeMat('mat_board_inlay', 'wood_natural', {
        color: pal.boardDark, roughness: 0.74, metalness: 0.0, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMint = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3CA35B', roughness: 0.68, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLimeRind = makeMat('mat_lime_rind', 'primary_surface', {
        color: pal.lime, roughness: 0.46, metalness: 0.02
    });
    const matPickWood = makeMat('mat_pick_bamboo', 'wood_natural', {
        color: '#D8B57C', roughness: 0.76, metalness: 0.0, microKind: 'wood'
    });
    const matCharmGlow = makeMat('mat_charm_glow', 'emissive_core', {
        color: charmHex, roughness: 0.18, metalness: 0.12,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.18,
        nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_board_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5B371A';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5B371A';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.42, w * 0.62);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CUT', w * 0.5, h * 0.64, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.0 });

    const matLimeDecal = makeCanvasDecal('mat_lime_face_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#F3FBE3';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
            const a0 = (i / 8) * Math.PI * 2 + 0.08;
            const a1 = ((i + 1) / 8) * Math.PI * 2 - 0.08;
            ctx.fillStyle = '#8FE352';
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos((a0 + a1) * 0.5) * w * 0.06, cy + Math.sin((a0 + a1) * 0.5) * w * 0.06);
            ctx.arc(cx, cy, w * 0.40, a0, a1);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.crimson_classic;
        const g = rHex(applied.accentColor, p.charm);
        if (matByName.mat_flesh_juicy) matByName.mat_flesh_juicy.color.set(p.flesh);
        if (matByName.mat_pith_cream) matByName.mat_pith_cream.color.set(p.pith);
        if (matByName.mat_rind_green) matByName.mat_rind_green.color.set(p.rind);
        if (matByName.mat_rind_stripe) matByName.mat_rind_stripe.color.set(p.stripe);
        if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.board);
        if (matByName.mat_board_inlay) matByName.mat_board_inlay.color.set(p.boardDark);
        if (matByName.mat_lime_rind) matByName.mat_lime_rind.color.set(p.lime);
        if (matByName.mat_charm_glow) {
            matByName.mat_charm_glow.color.set(g);
            setDayEmissive(matByName.mat_charm_glow, g, 0.18);
            setNightEmissive(matByName.mat_charm_glow, g, 1.35);
        }
    });

    const evalArcPt = (r, ang) => [r * Math.sin(ang), L.rOuter - r * Math.cos(ang)];

    const buildArcBandPts = (rIn, rOut, halfA, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = -halfA + (2 * halfA * i) / segs;
            pts.push(evalArcPt(rOut, a));
        }
        for (let i = segs; i >= 0; i--) {
            const a = -halfA + (2 * halfA * i) / segs;
            pts.push(evalArcPt(rIn, a));
        }
        return pts;
    };

    const buildFleshPts = (rArc, halfA, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = -halfA + (2 * halfA * i) / segs;
            pts.push(evalArcPt(rArc, a));
        }
        pts.push([0.016 * S, L.rOuter - 0.015 * S]);
        pts.push([0, L.rOuter - 0.006 * S]);
        pts.push([-0.016 * S, L.rOuter - 0.015 * S]);
        return pts;
    };

    let boardMesh = null;
    if (L.hasServingBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.3));
        boardMesh = markNamedPart(makeMesh('serving_board_body', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.boardH * 0.82, 0.088 * S, 0.012 * S, 2, 2.3));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - 0.036 * S, L.boardH * 0.5, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, -0.016 * S], [0.019 * S, -0.016 * S], [0.021 * S, -0.011 * S],
            [0.021 * S, 0.011 * S], [0.019 * S, 0.016 * S], [0.010 * S, 0.016 * S], [0.010 * S, -0.016 * S]
        ], 14));
        const grommet = makeMesh('serving_board_grommet', grommetGeo, matBrass);
        grommet.position.set(-L.boardW * 0.5 - 0.056 * S, L.boardH * 0.5, 0);
        animGroup.add(grommet);
        grommetGeo.dispose();

        const inlayGeo = makeRoundedBox(L.boardW * 0.78, 0.005 * S, 0.014 * S, 0.002 * S, 1, 2.2);
        const inlayFront = makeMesh('serving_board_inlay_front', inlayGeo, matBoardDark);
        inlayFront.position.set(0.015 * S, L.boardH + 0.001 * S, L.boardD * 0.39);
        animGroup.add(inlayFront);
        const inlayBack = makeMesh('serving_board_inlay_back', inlayGeo, matBoardDark);
        inlayBack.position.set(0.015 * S, L.boardH + 0.001 * S, -L.boardD * 0.39);
        animGroup.add(inlayBack);
        inlayGeo.dispose();

        mountSurfaceDecal('serving_board_brand_decal', boardMesh, matBrandDecal, [0.068 * S, 0.068 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [L.boardW * 0.34, -L.boardD * 0.25]
        });
    }

    const sliceGroup = makeGroup('watermelon_slice_group');
    sliceGroup.position.set(0, L.baseY, 0);
    animGroup.add(sliceGroup);

    const rindBevel = 0.010 * S;
    const pithBevel = 0.010 * S;
    const fleshBevel = 0.012 * S;
    const fleshDepth = L.sliceD + 0.014 * S;
    const fleshFaceZ = fleshDepth * 0.5 + fleshBevel;

    const rindGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildArcBandPts(L.rPith - 0.008 * S, L.rOuter, L.halfArc, 18),
        L.sliceD, rindBevel, { bevelDepth: rindBevel, bevelSegments: 3, smoothBevel: true }
    ));
    sliceGroup.add(markNamedPart(makeMesh('slice_outer_rind', rindGeo, matRind)));
    rindGeo.dispose();

    const pithGeo = makeBeveledExtrude(
        buildArcBandPts(L.rFlesh - 0.008 * S, L.rPith + 0.004 * S, L.halfArc * 0.992, 18),
        L.sliceD + 0.006 * S, pithBevel, { bevelDepth: pithBevel, bevelSegments: 2, smoothBevel: true }
    );
    sliceGroup.add(markNamedPart(makeMesh('slice_pith_ring', pithGeo, matPith)));
    pithGeo.dispose();

    const fleshGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildFleshPts(L.rFlesh + 0.003 * S, L.halfArc * 0.985, 18),
        fleshDepth, fleshBevel, { bevelDepth: fleshBevel, bevelSegments: 3, smoothBevel: true }
    ));
    sliceGroup.add(markNamedPart(makeMesh('slice_flesh_core', fleshGeo, matFlesh)));
    fleshGeo.dispose();

    const rStripeSurface = L.rOuter + rindBevel - 0.0015 * S;
    const stripeAngles = [-0.78, -0.52, -0.26, 0.0, 0.26, 0.52, 0.78];
    for (let i = 0; i < stripeAngles.length; i++) {
        const baseA = stripeAngles[i] * L.halfArc;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = -1 + (2 * k) / 6;
            const z = u * (L.sliceD * 0.5 + rindBevel * 0.35);
            const waveA = baseA + Math.sin(u * Math.PI * 1.4 + i) * 0.032;
            const [sx, sy] = evalArcPt(rStripeSurface, waveA);
            pts.push([sx, sy, z]);
        }
        const stripeGeo = makeTaperedTube(pts, [0.006 * S, 0.0095 * S, 0.006 * S], 8, 6, {
            profile: 'strap', aspect: 0.42
        });
        sliceGroup.add(makeMesh(`rind_tiger_stripe_${i + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    const seedGeo = makeLatheProfile([
        [0, -L.rSeed * 1.35],
        [L.rSeed * 0.95, -L.rSeed * 0.55],
        [L.rSeed * 0.72, L.rSeed * 0.45],
        [0, L.rSeed * 1.55]
    ], 10, [1.0, 1.0, 0.46]);

    const seedLayoutFront = [
        [0.64, -0.66], [0.68, -0.24], [0.66, 0.22], [0.64, 0.65],
        [0.42, -0.46], [0.44, 0.04], [0.41, 0.48]
    ];
    for (let i = 0; i < seedLayoutFront.length; i++) {
        const [rFrac, aFrac] = seedLayoutFront[i];
        const ang = aFrac * L.halfArc;
        const [sx, sy] = evalArcPt(L.rFlesh * rFrac, ang);
        const seed = makeMesh(`slice_seed_front_${i + 1}`, seedGeo, matSeed);
        seed.position.set(sx, sy, fleshFaceZ - 0.0005 * S);
        seed.rotation.set(0, 0, ang + (rand() - 0.5) * 0.14);
        sliceGroup.add(seed);
    }

    const seedLayoutBack = [
        [0.65, -0.58], [0.67, -0.05], [0.64, 0.54],
        [0.43, -0.36], [0.40, 0.34], [0.28, -0.02]
    ];
    for (let i = 0; i < seedLayoutBack.length; i++) {
        const [rFrac, aFrac] = seedLayoutBack[i];
        const ang = aFrac * L.halfArc;
        const [sx, sy] = evalArcPt(L.rFlesh * rFrac, ang);
        const seed = makeMesh(`slice_seed_back_${i + 1}`, seedGeo, matSeed);
        seed.position.set(sx, sy, -(fleshFaceZ - 0.0005 * S));
        seed.rotation.set(0, Math.PI, -ang + (rand() - 0.5) * 0.14);
        sliceGroup.add(seed);
    }
    seedGeo.dispose();

    const dewGeo = makeLatheProfile([
        [0, -L.rDew * 0.9], [L.rDew * 0.95, -L.rDew * 0.3],
        [L.rDew * 0.78, L.rDew * 0.55], [0, L.rDew * 1.15]
    ], 10, [1.0, 1.0, 0.62]);

    const dewSpots = [
        [0.78, -0.40, 1, 1.05], [0.54, 0.34, 1, 0.85], [0.30, -0.18, 1, 0.92],
        [0.74, 0.44, -1, 0.95], [0.50, -0.26, -1, 0.88], [0.32, 0.14, -1, 0.80]
    ];
    for (let i = 0; i < dewSpots.length; i++) {
        const [rFrac, aFrac, sideZ, sc] = dewSpots[i];
        const [dx, dy] = evalArcPt(L.rFlesh * rFrac, aFrac * L.halfArc);
        const drop = makeMesh(`slice_dew_drop_${i + 1}`, dewGeo, matDew, false);
        drop.position.set(dx, dy, sideZ * (fleshFaceZ + 0.0005 * S));
        drop.scale.setScalar(sc);
        sliceGroup.add(drop);
    }
    dewGeo.dispose();

    if (L.hasGarnish) {
        const pickAnchor = evalArcPt(L.rFlesh * 0.34, -L.halfArc * 0.82);
        const pickOffset = makeGroup('fruit_pick_offset');
        pickOffset.position.set(pickAnchor[0], pickAnchor[1], 0);
        pickOffset.rotation.set(0.06, 0, 0.48);
        sliceGroup.add(pickOffset);

        const skewerGeo = makeLatheProfile([
            [0, -0.048 * S], [L.rPick * 0.55, -0.036 * S],
            [L.rPick, 0.0], [L.rPick * 1.05, 0.118 * S], [0, 0.124 * S]
        ], 10);
        pickOffset.add(markNamedPart(makeMesh('fruit_pick_skewer', skewerGeo, matPickWood)));
        skewerGeo.dispose();

        const pickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.114 * S], [L.rPick * 2.1, 0.114 * S], [L.rPick * 2.1, 0.124 * S], [0, 0.124 * S]
        ], 12));
        pickOffset.add(makeMesh('fruit_pick_collar', pickCollarGeo, matBrass));
        pickCollarGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', pickOffset, [0, 0.140 * S, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
            const rr = i % 2 === 0 ? 0.028 * S : 0.013 * S;
            starPts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.004 * S, {
            bevelDepth: 0.004 * S, bevelSegments: 2, smoothBevel: true
        }));
        corePivot.add(markNamedPart(makeMesh('fruit_pick_star_charm', starGeo, matCharmGlow)));
        starGeo.dispose();

        const mintAnchor = evalArcPt(L.rPith * 0.96, L.halfArc * 0.78);
        const mintGroup = makeGroup('mint_sprig_group');
        mintGroup.position.set(mintAnchor[0], mintAnchor[1], fleshFaceZ * 0.42);
        sliceGroup.add(mintGroup);

        const stemGeo = makeTaperedTube([
            [-0.014 * S, -0.012 * S, -0.014 * S],
            [0.008 * S, 0.010 * S, 0.010 * S],
            [0.032 * S, 0.028 * S, 0.020 * S]
        ], [0.0045 * S, 0.0038 * S, 0.0025 * S], 8, 6);
        mintGroup.add(makeMesh('mint_sprig_stem', stemGeo, matMint));
        stemGeo.dispose();

        const leafGeo = makeCurvedPatch(0.038 * S, 0.062 * S, 0.005 * S, 0.007 * S, 0.010 * S, { segX: 5, segY: 6, oval: 0.92 });
        const leafSpecs = [
            [[0.026 * S, 0.034 * S, 0.024 * S], [-0.55, 0.45, -0.52], 1.05],
            [[0.004 * S, 0.036 * S, 0.020 * S], [-0.35, -0.25, 0.35], 0.90],
            [[0.036 * S, 0.012 * S, 0.024 * S], [0.22, 0.65, -1.05], 0.85]
        ];
        for (let i = 0; i < leafSpecs.length; i++) {
            const [lp, lr, ls] = leafSpecs[i];
            const leaf = makeMesh(`mint_leaf_${i + 1}`, leafGeo, matMint);
            leaf.position.set(lp[0], lp[1], lp[2]);
            leaf.rotation.set(lr[0] + (rand() - 0.5) * 0.08, lr[1], lr[2] + (rand() - 0.5) * 0.08);
            leaf.scale.setScalar(ls);
            mintGroup.add(leaf);
        }
        leafGeo.dispose();

        const limeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLime * 0.94, 0], [L.rLime, 0.004 * S],
            [L.rLime, 0.014 * S], [L.rLime * 0.94, 0.018 * S], [0, 0.018 * S]
        ], 18));
        const limeMesh = markNamedPart(makeMesh('garnish_lime_wheel', limeGeo, matLimeRind));
        if (L.hasServingBoard) {
            limeMesh.position.set(-L.boardW * 0.30, L.boardH - 0.002 * S, L.boardD * 0.24);
            animGroup.add(limeMesh);
        } else {
            const limeShoulder = evalArcPt(L.rPith * 0.98, L.halfArc * 0.68);
            limeMesh.position.set(limeShoulder[0] + 0.006 * S, limeShoulder[1] + 0.006 * S, -fleshFaceZ * 0.48);
            limeMesh.rotation.set(0.35, 0.22, -0.82);
            sliceGroup.add(limeMesh);
        }
        limeGeo.dispose();

        mountSurfaceDecal('garnish_lime_face_decal', limeMesh, matLimeDecal, [L.rLime * 1.74, L.rLime * 1.74], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.rOuter * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_watermelon_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
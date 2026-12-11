// Asset: cucumber | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi garden cucumber pickup with ribbed lofted body, vine leaf, blossom, cut slices & optional oak board
// Archetype: #6 loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'cucumber',
    name: 'Garden Cucumber',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cucumber', 'vegetable', 'food', 'produce', 'kitchen', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'garden', options: ['garden', 'persian', 'heirloom_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curvature: { type: 'number', group: 'proportion', default: 0.28, min: 0.08, max: 0.50, step: 0.06 },
        sliceCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Garden Harvest', values: { variety: 'garden', accentColor: '', curvature: 0.28, sliceCount: 3, hasBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Persian Cucumber', values: { variety: 'persian', accentColor: '', curvature: 0.14, sliceCount: 0, hasBoard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chef Harvest Platter', values: { variety: 'garden', accentColor: '', curvature: 0.44, sliceCount: 4, hasBoard: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Dew Cucumber', values: { variety: 'persian', accentColor: '#7CFFB2', curvature: 0.32, sliceCount: 3, hasBoard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Heirloom Golden Sliced', values: { variety: 'heirloom_gold', accentColor: '#FFD54F', curvature: 0.20, sliceCount: 2, hasBoard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heirloom_tomato', 'wooden_cutting_board', 'garden_carrot_bundle', 'artisan_salad_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['garden', 'persian', 'heirloom_gold'], 'garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curvature = clamp(options.curvature, 0.08, 0.50, 0.28);
    const sliceCount = clampInt(options.sliceCount, 0, 4, 3);
    const hasBoard = options.hasBoard !== undefined ? Boolean(options.hasBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, curvature, sliceCount, hasBoard, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'common'
    });

    const PALETTES = {
        garden: {
            skin: '#2E7D32',
            ridge: '#1F5C24',
            leaf: '#43A047',
            stem: '#5C6F34',
            scar: '#B9A46E',
            flesh: '#DFF4C8',
            seedCore: '#C5E6A6',
            blossom: '#FFD54F',
            glow: '#9EFFB8',
            board: '#9C6B3F',
            brass: '#D4A24C'
        },
        persian: {
            skin: '#439A46',
            ridge: '#2C7231',
            leaf: '#56B357',
            stem: '#687E3C',
            scar: '#C4B179',
            flesh: '#E8F9D4',
            seedCore: '#CFEBAE',
            blossom: '#FFE066',
            glow: '#7CFFB2',
            board: '#B58450',
            brass: '#D4A24C'
        },
        heirloom_gold: {
            skin: '#C8A52E',
            ridge: '#8F731D',
            leaf: '#4E8C3B',
            stem: '#6D6530',
            scar: '#A68854',
            flesh: '#FFF3C4',
            seedCore: '#F4DF94',
            blossom: '#FF9E2C',
            glow: '#FFD54F',
            board: '#6E4726',
            brass: '#D4A24C'
        }
    };
    const pal = PALETTES[variety] || PALETTES.garden;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: 0.42 * S,
        boardD: 0.27 * S,
        boardH: 0.024 * S,
        handleLen: 0.095 * S,
        handleW: 0.088 * S,
        rHole: 0.015 * S,
        cucLen: 0.35 * S,
        rCuc: 0.043 * S,
        curveAmp: curvature * 0.092 * S,
        cucZ0: (hasBoard || sliceCount > 0) ? -0.036 * S : 0,
        rSlice: 0.040 * S,
        sliceH: 0.017 * S,
        rStem: 0.0085 * S,
        rDew: 0.0068 * S,
        sliceCount,
        hasBoard
    });

    const matSkin = makeMat('mat_cucumber_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.30, metalness: 0.02, aoMode: 'warm', microKind: 'hide_wrinkle', normalScale: 0.28
    });
    const matTubercle = makeMat('mat_cucumber_tubercle', 'organic_skin', {
        color: pal.ridge, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_cucumber_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.66, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold', normalScale: 0.35
    });
    const matStem = makeMat('mat_cucumber_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.84, metalness: 0.0, microKind: 'bark', normalScale: 0.45
    });
    const matScar = makeMat('mat_cucumber_scar', 'wood_natural', {
        color: pal.scar, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matBlossom = makeMat('mat_cucumber_blossom', 'organic_skin', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matDewCore = makeMat('mat_cucumber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBoard = makeMat('mat_board_wood', 'wood_natural', {
        color: pal.board, roughness: 0.76, metalness: 0.02, microKind: 'wood', normalScale: 0.42
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTwine = makeMat('mat_board_twine', 'cloth_accent', {
        color: '#D8C29D', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });

    const sliceDecalMat = makeCanvasDecal('mat_cucumber_slice_face', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0.0, pal.seedCore);
        grad.addColorStop(0.56, pal.flesh);
        grad.addColorStop(0.88, pal.flesh);
        grad.addColorStop(1.0, pal.skin);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(46, 125, 50, 0.26)';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
        ctx.stroke();

        for (let c = 0; c < 3; c++) {
            const baseA = (c * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.strokeStyle = 'rgba(130, 175, 95, 0.42)';
            ctx.lineWidth = w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(baseA) * r * 0.54, cy + Math.sin(baseA) * r * 0.54);
            ctx.stroke();

            for (const side of [-0.34, 0.34]) {
                const sa = baseA + side;
                const sx = cx + Math.cos(sa) * r * 0.31;
                const sy = cy + Math.sin(sa) * r * 0.31;
                ctx.save();
                ctx.translate(sx, sy);
                ctx.rotate(sa);
                ctx.fillStyle = '#FFFCE8';
                ctx.strokeStyle = 'rgba(150, 165, 90, 0.65)';
                ctx.lineWidth = w * 0.008;
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.11, r * 0.055, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.beginPath();
        ctx.arc(cx - r * 0.26, cy - r * 0.28, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.14, metalness: 0.04, clipCircle: true });

    const boardStampMat = makeCanvasDecal('mat_board_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#53331A';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#53331A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.42, w * 0.66);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FARM', w * 0.5, h * 0.63, w * 0.62);
    }, { size: 256, roughness: 0.82, metalness: 0.0, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.garden;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cucumber_skin) matByName.mat_cucumber_skin.color.set(p.skin);
        if (matByName.mat_cucumber_tubercle) matByName.mat_cucumber_tubercle.color.set(p.ridge);
        if (matByName.mat_cucumber_leaf) matByName.mat_cucumber_leaf.color.set(p.leaf);
        if (matByName.mat_cucumber_stem) matByName.mat_cucumber_stem.color.set(p.stem);
        if (matByName.mat_cucumber_scar) matByName.mat_cucumber_scar.color.set(p.scar);
        if (matByName.mat_cucumber_blossom) matByName.mat_cucumber_blossom.color.set(p.blossom);
        if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.board);
        if (matByName.mat_cucumber_glow) {
            matByName.mat_cucumber_glow.color.set(g);
            setDayEmissive(matByName.mat_cucumber_glow, g, 0.08);
            setNightEmissive(matByName.mat_cucumber_glow, g, 1.35);
        }
    });

    let baseY = 0;
    if (L.hasBoard) {
        const hw = L.boardW * 0.5, hd = L.boardD * 0.5, hlw = L.handleW * 0.5;
        const boardPts = [
            [-hw - L.handleLen, -hlw],
            [-hw, -hlw],
            [-hw, -hd],
            [hw, -hd],
            [hw, hd],
            [-hw, hd],
            [-hw, hlw],
            [-hw - L.handleLen, hlw]
        ];
        const holeCx = -hw - L.handleLen * 0.58;
        const holePts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            holePts.push([holeCx + Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
        }
        const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, L.boardH * 0.72, 0.004 * S, {
            axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 4, bevelSegments: 2, holes: [holePts]
        }));
        boardGeo.computeBoundingBox();
        const minY = boardGeo.boundingBox.min.y;
        const maxY = boardGeo.boundingBox.max.y;
        boardGeo.translate(0, -minY, 0);
        baseY = maxY - minY;

        const boardMesh = markNamedPart(makeMesh('cutting_board_base', boardGeo, matBoard));
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHole * 0.96, 0.001 * S],
            [L.rHole * 1.34, 0.001 * S],
            [L.rHole * 1.38, baseY * 0.5],
            [L.rHole * 1.34, baseY + 0.002 * S],
            [L.rHole * 0.96, baseY + 0.002 * S],
            [L.rHole * 0.96, 0.001 * S]
        ], 14));
        const gromMesh = makeMesh('board_handle_grommet', gromGeo, matBrass);
        gromMesh.position.set(holeCx, 0, 0);
        animGroup.add(gromMesh);
        gromGeo.dispose();

        const twinePts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            twinePts.push([
                holeCx - 0.022 * S + Math.cos(a) * 0.026 * S,
                baseY * 0.52 + Math.sin(a * 2) * 0.003 * S,
                Math.sin(a) * 0.016 * S
            ]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0045 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('board_handle_twine', twineGeo, matTwine));
        twineGeo.dispose();

        mountSurfaceDecal('board_farm_stamp', boardMesh, boardStampMat, [0.064 * S, 0.064 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [-L.boardW * 0.34, -L.boardD * 0.28]
        });
    }

    const evalRadiusScale = (t) => {
        if (t <= 0.08) return 0.24 + (t / 0.08) * 0.62;
        if (t >= 0.92) return 0.20 + ((1 - t) / 0.08) * 0.64;
        const mid = Math.sin(((t - 0.08) / 0.84) * Math.PI);
        return 0.86 + 0.16 * mid;
    };

    const evalSpine = (t) => {
        const x = (t - 0.5) * L.cucLen;
        const z = L.cucZ0 + (Math.sin(t * Math.PI) - 0.48) * L.curveAmp;
        const r = L.rCuc * evalRadiusScale(t);
        const endLift = Math.pow(Math.abs(t - 0.5) * 2, 2.2) * (0.014 * S);
        const y = baseY + L.rCuc * 0.95 + endLift;
        return { x, y, z, r };
    };

    const flutedProfile = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rad = 1.0 + 0.048 * Math.cos(a * 8);
        flutedProfile.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }

    const spinePts = [];
    const stations = [];
    const stSteps = 12;
    for (let i = 0; i <= stSteps; i++) {
        const t = i / stSteps;
        const pt = evalSpine(t);
        spinePts.push([pt.x, pt.y, pt.z]);
        stations.push({
            t,
            profile: flutedProfile,
            scaleX: pt.r * 0.97,
            scaleY: pt.r * 1.03
        });
    }

    const bodyGeo = makeLoftSurface(spinePts, stations, {
        tubularSeg: 22, radialSeg: 16,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh('cucumber_body', bodyGeo, matSkin));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const tipPt = evalSpine(1.0);
    const prevTip = evalSpine(0.94);
    const tipYaw = Math.atan2(-(tipPt.z - prevTip.z), tipPt.x - prevTip.x);
    const scarGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.001 * S], [0.009 * S, 0.007 * S], [0, 0.009 * S]
    ], 10);
    const scarMesh = markNamedPart(makeMesh('cucumber_blossom_scar', scarGeo, matScar));
    scarMesh.position.set(tipPt.x - 0.004 * S, tipPt.y, tipPt.z);
    scarMesh.rotation.set(0, tipYaw, -Math.PI * 0.5);
    animGroup.add(scarMesh);
    scarGeo.dispose();

    const stemBase = evalSpine(0.0);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rStem * 1.75, 0], [L.rStem * 1.45, 0.011 * S], [L.rStem * 0.95, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const collarMesh = makeMesh('cucumber_stem_collar', collarGeo, matStem);
    collarMesh.position.set(stemBase.x + 0.008 * S, stemBase.y, stemBase.z);
    collarMesh.rotation.set(0, 0, Math.PI * 0.5);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const stemPts = [
        [stemBase.x + 0.014 * S, stemBase.y, stemBase.z],
        [stemBase.x - 0.014 * S, stemBase.y + 0.010 * S, stemBase.z - 0.004 * S],
        [stemBase.x - 0.036 * S, stemBase.y + 0.026 * S, stemBase.z - 0.008 * S],
        [stemBase.x - 0.048 * S, stemBase.y + 0.044 * S, stemBase.z - 0.004 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.88, L.rStem * 0.72, L.rStem * 0.62], 12, 8);
    animGroup.add(markNamedPart(makeMesh('cucumber_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const tendrilPts = [];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const ang = u * Math.PI * 3.1;
        const rad = (0.016 - u * 0.008) * S;
        tendrilPts.push([
            stemBase.x - 0.024 * S - u * 0.032 * S + Math.cos(ang) * rad * 0.45,
            stemBase.y + 0.020 * S + u * 0.032 * S + Math.sin(ang) * rad,
            stemBase.z - 0.006 * S + Math.cos(ang) * rad
        ]);
    }
    const tendrilGeo = makeTaperedTube(tendrilPts, [0.0042 * S, 0.0032 * S, 0.0022 * S], 18, 6);
    animGroup.add(makeMesh('cucumber_vine_tendril', tendrilGeo, matLeaf));
    tendrilGeo.dispose();

    const leafPts = [
        [0, 0], [0.026 * S, 0.010 * S], [0.044 * S, 0.032 * S],
        [0.034 * S, 0.062 * S], [0, 0.078 * S],
        [-0.034 * S, 0.062 * S], [-0.044 * S, 0.032 * S], [-0.026 * S, 0.010 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, {
        axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const leafMain = markNamedPart(makeMesh('cucumber_leaf_main', leafGeo, matLeaf));
    leafMain.position.set(stemBase.x - 0.016 * S, stemBase.y + 0.024 * S, stemBase.z - 0.006 * S);
    leafMain.rotation.set(-0.32, 0.58, 0.24);
    animGroup.add(leafMain);

    const leafSmall = makeMesh('cucumber_leaf_small', leafGeo, matLeaf);
    leafSmall.position.set(stemBase.x - 0.008 * S, stemBase.y + 0.020 * S, stemBase.z + 0.004 * S);
    leafSmall.rotation.set(0.35, -0.75, -0.22);
    leafSmall.scale.setScalar(0.62);
    animGroup.add(leafSmall);
    leafGeo.dispose();

    const blossomAnchor = [stemBase.x - 0.002 * S, stemBase.y + 0.028 * S, stemBase.z + 0.018 * S];
    const coreGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const blossomCore = markNamedPart(makeMesh('cucumber_blossom_core', coreGeo, matDewCore));
    blossomCore.position.set(blossomAnchor[0], blossomAnchor[1], blossomAnchor[2]);
    animGroup.add(blossomCore);
    coreGeo.dispose();

    const petalGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.34, scaleZ: 1.45, seed: 31 });
    for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 + 0.2;
        const pet = makeMesh(`cucumber_blossom_petal_${i + 1}`, petalGeo, matBlossom);
        pet.position.set(
            blossomAnchor[0] + Math.cos(a) * 0.013 * S,
            blossomAnchor[1] + 0.001 * S,
            blossomAnchor[2] + Math.sin(a) * 0.013 * S
        );
        pet.rotation.set(0.18, -a + Math.PI * 0.5, 0);
        animGroup.add(pet);
    }
    petalGeo.dispose();

    const bumpGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const bumpSpecs = [
        [0.18, 0.35], [0.24, 1.35], [0.32, -0.55], [0.39, 0.80], [0.46, 2.15],
        [0.54, 0.15], [0.62, 1.25], [0.70, -0.45], [0.77, 0.92], [0.84, 2.05]
    ];
    for (let i = 0; i < bumpSpecs.length; i++) {
        const [bt, bang] = bumpSpecs[i];
        const sp = evalSpine(bt);
        const rSurf = sp.r * 0.96;
        const bump = makeMesh(`cucumber_tubercle_${i + 1}`, bumpGeo, matTubercle);
        bump.position.set(
            sp.x + (rand() - 0.5) * 0.006 * S,
            sp.y + Math.sin(bang) * rSurf,
            sp.z + Math.cos(bang) * rSurf
        );
        bump.scale.set(1.0 + rand() * 0.25, 0.65, 1.0 + rand() * 0.25);
        animGroup.add(bump);
    }
    bumpGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    const dewSpecs = [
        [0.29, 0.95, 1.05],
        [0.51, 0.55, 0.92],
        [0.66, 1.15, 1.10],
        [0.80, 0.65, 0.85]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [dt, dang, ds] = dewSpecs[i];
        const sp = evalSpine(dt);
        const rSurf = sp.r * 0.99;
        const dew = makeMesh(`cucumber_dewdrop_${i + 1}`, dewGeo, matDewCore, false);
        dew.position.set(sp.x, sp.y + Math.sin(dang) * rSurf, sp.z + Math.cos(dang) * rSurf);
        dew.scale.set(ds, ds * 0.72, ds);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    if (L.sliceCount > 0) {
        const sliceGeo = makeLatheProfile([
            [0, 0],
            [L.rSlice * 0.94, 0],
            [L.rSlice, L.sliceH * 0.22],
            [L.rSlice, L.sliceH * 0.78],
            [L.rSlice * 0.94, L.sliceH],
            [0, L.sliceH]
        ], 16);

        const slicePlacements = [
            [-0.086 * S, baseY, 0.074 * S, 0.22],
            [0.006 * S, baseY, 0.080 * S, -0.35],
            [0.098 * S, baseY, 0.074 * S, 0.52],
            [0.052 * S, baseY + L.sliceH - 0.0015 * S, 0.077 * S, -0.18]
        ];

        for (let i = 0; i < L.sliceCount; i++) {
            const [sx, sy, sz, sRotY] = slicePlacements[i];
            const sliceMesh = markNamedPart(makeMesh(`cucumber_slice_${i + 1}`, sliceGeo, matSkin));
            sliceMesh.position.set(sx, sy, sz);
            sliceMesh.rotation.set(0, sRotY, 0);
            animGroup.add(sliceMesh);

            mountSurfaceDecal(`cucumber_slice_flesh_${i + 1}`, sliceMesh, sliceDecalMat, [L.rSlice * 1.68, L.rSlice * 1.68], {
                face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
            });
        }
        sliceGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, baseY + L.rCuc * 0.95, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cucumber_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
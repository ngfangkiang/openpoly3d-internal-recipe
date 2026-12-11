// Asset: butter_stick | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary food pickup: sculpted creamery butter stick in peeled parchment wrapper with optional sliced pats, artisan wood board, and spreader knife.

export const meta = {
    id: 'butter_stick',
    name: 'Creamy Butter Stick',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['butter', 'dairy', 'food', 'cooking', 'baking', 'kitchen', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'salted_classic', options: ['salted_classic', 'unsalted_sweet', 'herb_garlic', 'honey_whipped'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        stickLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasBoardAndKnife: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Salted Creamery Stick',
            values: { flavor: 'salted_classic', accentColor: '', sliceCount: 2, stickLength: 1.0, hasBoardAndKnife: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unwrapped Half Stick',
            values: { flavor: 'unsalted_sweet', accentColor: '', sliceCount: 0, stickLength: 0.80, hasBoardAndKnife: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Honey Butter Platter',
            values: { flavor: 'honey_whipped', accentColor: '', sliceCount: 3, stickLength: 1.25, hasBoardAndKnife: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Cozy Midnight Kitchen',
            values: { flavor: 'salted_classic', accentColor: '#FF9E2C', sliceCount: 2, stickLength: 1.05, hasBoardAndKnife: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Herb Garlic Sliced Roll',
            values: { flavor: 'herb_garlic', accentColor: '', sliceCount: 3, stickLength: 0.95, hasBoardAndKnife: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_sourdough_loaf', 'honey_butter_pancakes', 'ceramic_milk_pitcher', 'country_jam_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['salted_classic', 'unsalted_sweet', 'herb_garlic', 'honey_whipped'], 'salted_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceCount = clampInt(options.sliceCount, 0, 3, 2);
    const stickLength = clamp(options.stickLength, 0.80, 1.25, 1.0);
    const hasBoardAndKnife = options.hasBoardAndKnife !== undefined ? Boolean(options.hasBoardAndKnife) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, sliceCount, stickLength, hasBoardAndKnife, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        salted_classic: {
            butter: '#F6D56E',
            butterEdge: '#FCE494',
            wrapper: '#FBF5E6',
            band: '#2F6FD6',
            seal: '#D4A24C',
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            glow: '#FF9E2C',
            label: 'SALTED BUTTER'
        },
        unsalted_sweet: {
            butter: '#FAF0C8',
            butterEdge: '#FFF7DB',
            wrapper: '#FFF9F0',
            band: '#C93B4B',
            seal: '#E0AE54',
            wood: '#A97849',
            woodDark: '#754C29',
            glow: '#FFB84D',
            label: 'SWEET CREAM'
        },
        herb_garlic: {
            butter: '#EED67C',
            butterEdge: '#D8C468',
            wrapper: '#F4F0E0',
            band: '#3B8C5A',
            seal: '#C89B42',
            wood: '#8D5E34',
            woodDark: '#5E3C1E',
            glow: '#88E070',
            label: 'HERB & GARLIC'
        },
        honey_whipped: {
            butter: '#F2BC52',
            butterEdge: '#F9CF78',
            wrapper: '#FDF2DC',
            band: '#C86D24',
            seal: '#E8B84B',
            wood: '#946135',
            woodDark: '#633D1E',
            glow: '#FFAE38',
            label: 'HONEY BUTTER'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.salted_classic;
    const bandHex = resolveHex(accentColor, pal.band);
    const glowHex = resolveHex(accentColor, pal.glow);

    const stickW = 0.245 * stickLength * S;
    const stickH = 0.082 * S;
    const stickD = 0.086 * S;
    const patThick = 0.020 * S;
    const patStep = 0.032 * S;
    const wrapThick = 0.0055 * S;
    const wrapCoverLen = stickW * 0.62;
    const footH = 0.008 * S;
    const boardH = 0.028 * S;
    const boardRecess = 0.009 * S;
    const boardBorder = 0.020 * S;
    const sliceSpan = sliceCount * patStep;
    const totalFoodW = stickW + sliceSpan + 0.036 * S;
    const boardW = Math.max(0.40 * S, totalFoodW + boardBorder * 2 + 0.052 * S);
    const boardD = 0.28 * S;
    const innerW = boardW - boardBorder * 2;
    const innerD = boardD - boardBorder * 2;
    const deckY = hasBoardAndKnife ? (footH + boardH - 0.002 * S - boardRecess) : 0;
    const stickBaseY = deckY + wrapThick - 0.001 * S;
    const stickCenterY = stickBaseY + stickH * 0.5 - 0.002 * S;
    const stickTopY = stickBaseY + stickH - 0.002 * S;
    const stickCenterX = -sliceSpan * 0.45;
    const stickLeftX = stickCenterX - stickW * 0.5;
    const stickRightX = stickCenterX + stickW * 0.5;
    const stickZ = hasBoardAndKnife ? -innerD * 0.14 : 0;
    const wrapEndX = stickLeftX + wrapCoverLen;
    const wrapCenterX = stickLeftX + wrapCoverLen * 0.5;
    const knifeZ = innerD * 0.29;
    const knifeLen = Math.min(innerW * 0.78, 0.275 * S);

    const L = strictLayout({
        S,
        stickW,
        stickH,
        stickD,
        patThick,
        patStep,
        wrapThick,
        wrapCoverLen,
        footH,
        boardH,
        boardRecess,
        boardBorder,
        boardW,
        boardD,
        innerW,
        innerD,
        deckY,
        stickBaseY,
        stickCenterY,
        stickTopY,
        stickCenterX,
        stickLeftX,
        stickRightX,
        stickZ,
        wrapEndX,
        wrapCenterX,
        knifeZ,
        knifeLen,
        rSeal: 0.019 * S,
        rRing: 0.017 * S,
        rRivet: 0.0045 * S
    });

    const matButter = makeMat('mat_butter_body', 'organic_skin', {
        color: pal.butter,
        roughness: 0.24,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.84,
        aoTop: 1.03,
        clearcoat: 0.28,
        clearcoatRoughness: 0.24
    });
    const matButterCut = makeMat('mat_butter_cut', 'organic_skin', {
        color: pal.butterEdge,
        roughness: 0.18,
        metalness: 0.02,
        aoMode: 'warm',
        clearcoat: 0.35,
        clearcoatRoughness: 0.18
    });
    const matWrapper = makeMat('mat_wrapper_paper', 'cloth_accent', {
        color: pal.wrapper,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth',
        weathering: roleProfile.weatheringPreset
    });
    const matBand = makeMat('mat_wrapper_band', 'secondary_trim', {
        color: bandHex,
        roughness: 0.44,
        metalness: 0.06
    });
    const matSeal = makeMat('mat_wrapper_seal', 'emissive_core', {
        color: pal.seal,
        roughness: 0.24,
        metalness: 0.50,
        hdrMetalness: 0.86,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matBoard = makeMat('mat_butter_board', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matHandleWood = makeMat('mat_knife_handle', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matRubber = makeMat('mat_board_foot', 'secondary_trim', {
        color: '#3A414A',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'rubber'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_knife_blade', 'metal_hardware', {
        color: '#C2CED9',
        roughness: 0.19,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    const topMeasureDecal = makeCanvasDecal('decal_butter_measure', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wrapper;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = bandHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = bandHex;
        ctx.lineWidth = 4;
        for (let i = 1; i <= 4; i++) {
            const x = (w / 5) * i;
            ctx.beginPath();
            ctx.moveTo(x, 14);
            ctx.lineTo(x, h * 0.42);
            ctx.stroke();
            ctx.fillStyle = bandHex;
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${i}`, x, h * 0.62, 54);
        }
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TABLESPOONS · CREAMERY', w * 0.5, h * 0.86, w - 40);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0, transparent: true });

    const frontLabelDecal = makeCanvasDecal('decal_butter_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bandHex;
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.strokeRect(24, 34, w - 48, h - 68);
        ctx.fillStyle = '#F6D56E';
        ctx.beginPath();
        ctx.arc(82, h * 0.5, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.label, w * 0.56, h * 0.52, w - 140);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('GRADE AA · FARMHOUSE', w * 0.56, h * 0.73, w - 140);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04, transparent: true });

    const backInfoDecal = makeCanvasDecal('decal_butter_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NET WT 4 OZ (113g)', w * 0.5, h * 0.42, w - 56);
        for (let i = 0; i < 16; i++) {
            const bx = 64 + i * 24;
            ctx.fillRect(bx, h * 0.56, i % 3 === 0 ? 10 : 5, h * 0.24);
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0, transparent: true });

    const sealDecal = makeCanvasDecal('decal_butter_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AA', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.salted_classic;
        const bHex = rHex(applied.accentColor, p.band);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_butter_body) matByName.mat_butter_body.color.set(p.butter);
        if (matByName.mat_butter_cut) matByName.mat_butter_cut.color.set(p.butterEdge);
        if (matByName.mat_wrapper_paper) matByName.mat_wrapper_paper.color.set(p.wrapper);
        if (matByName.mat_wrapper_band) matByName.mat_wrapper_band.color.set(bHex);
        if (matByName.mat_butter_board) matByName.mat_butter_board.color.set(p.wood);
        if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.woodDark);
        if (matByName.mat_wrapper_seal) {
            matByName.mat_wrapper_seal.color.set(p.seal);
            setDayEmissive(matByName.mat_wrapper_seal, gHex, 0.0);
            setNightEmissive(matByName.mat_wrapper_seal, gHex, 1.15);
        }
    });

    if (hasBoardAndKnife) {
        const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.boardW, L.boardH, L.boardD, L.boardBorder, L.boardRecess, 0.005 * S, { upAxis: '+y' }
        ));
        const boardMesh = makeMesh('butter_board_base', boardGeo, matBoard);
        boardMesh.position.set(0, L.footH + L.boardH * 0.5 - 0.002 * S, 0);
        animGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const footGeo = makeRoundedBox(0.036 * S, L.footH, 0.036 * S, 0.004 * S, 1, 2.4);
        const fx = L.boardW * 0.5 - 0.038 * S;
        const fz = L.boardD * 0.5 - 0.036 * S;
        let footIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`butter_board_foot_${footIdx++}`, footGeo, matRubber);
                foot.position.set(sx * fx, L.footH * 0.5, sz * fz);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const handleLen = 0.068 * S;
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleLen, L.boardH * 0.72, 0.072 * S, 0.012 * S, 2, 2.4));
        const handleMesh = makeMesh('butter_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - handleLen * 0.38, L.footH + L.boardH * 0.44, 0);
        animGroup.add(markNamedPart(handleMesh));
        handleGeo.dispose();

        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([
                -L.boardW * 0.5 - handleLen * 0.86 + Math.cos(a) * L.rRing,
                L.footH + L.boardH * 0.44,
                Math.sin(a) * L.rRing
            ]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0045 * S, 14, 6, { closed: true }));
        animGroup.add(makeMesh('butter_board_hang_ring', ringGeo, matBrass));
        ringGeo.dispose();
    }

    const wrapSheetW = L.stickW + sliceCount * L.patStep + 0.044 * S;
    const wrapSheetD = L.stickD + 0.056 * S;
    const wrapSheetCenterX = L.stickLeftX + wrapSheetW * 0.5 - 0.014 * S;
    const bottomSheetGeo = makeRoundedBox(wrapSheetW, L.wrapThick, wrapSheetD, 0.002 * S, 1, 2.2);
    const bottomSheet = makeMesh('wrapper_bottom_sheet', bottomSheetGeo, matWrapper);
    bottomSheet.position.set(wrapSheetCenterX, L.deckY + L.wrapThick * 0.5 - 0.001 * S, L.stickZ);
    animGroup.add(markNamedPart(bottomSheet));
    bottomSheetGeo.dispose();

    const stickGeo = makeRoundedBox(L.stickW, L.stickH, L.stickD, 0.010 * S, 2, 2.35);
    const stickMesh = makeMesh('butter_stick_core', stickGeo, matButter);
    stickMesh.position.set(L.stickCenterX, L.stickCenterY, L.stickZ);
    animGroup.add(markNamedPart(stickMesh));
    stickGeo.dispose();

    const cutFaceGeo = makeRoundedBox(0.010 * S, L.stickH * 0.90, L.stickD * 0.90, 0.003 * S, 1, 2.2);
    const cutFace = makeMesh('butter_cut_end_face', cutFaceGeo, matButterCut);
    cutFace.position.set(L.stickRightX - 0.002 * S, L.stickCenterY, L.stickZ);
    animGroup.add(cutFace);
    cutFaceGeo.dispose();

    const curlPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = t * Math.PI * 1.65;
        const rCurl = (0.018 - t * 0.009) * S;
        curlPts.push([
            L.stickRightX - 0.042 * S + Math.cos(ang) * rCurl,
            L.stickTopY + 0.013 * S + Math.sin(ang) * rCurl * 0.85,
            L.stickZ + (t - 0.5) * 0.018 * S
        ]);
    }
    const curlGeo = makeTaperedTube(curlPts, [0.006 * S, 0.009 * S, 0.005 * S], 12, 6, {
        profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('butter_top_curl', curlGeo, matButterCut)));
    curlGeo.dispose();

    const wrapWallH = L.stickH + 0.002 * S;
    const frontWallGeo = makeRoundedBox(L.wrapCoverLen, wrapWallH, L.wrapThick, 0.002 * S, 1, 2.2);
    const frontWall = makeMesh('wrapper_front_wall', frontWallGeo, matWrapper);
    frontWall.position.set(L.wrapCenterX, L.stickCenterY, L.stickZ + L.stickD * 0.5 + L.wrapThick * 0.5 + 0.002 * S);
    animGroup.add(markNamedPart(frontWall));

    const backWall = makeMesh('wrapper_back_wall', frontWallGeo, matWrapper);
    backWall.position.set(L.wrapCenterX, L.stickCenterY, L.stickZ - L.stickD * 0.5 - L.wrapThick * 0.5 - 0.002 * S);
    animGroup.add(markNamedPart(backWall));
    frontWallGeo.dispose();

    const topCoverD = L.stickD + L.wrapThick * 2 + 0.006 * S;
    const topCoverGeo = makeRoundedBox(L.wrapCoverLen + 0.004 * S, L.wrapThick, topCoverD, 0.002 * S, 1, 2.2);
    const topCover = makeMesh('wrapper_top_cover', topCoverGeo, matWrapper);
    topCover.position.set(L.wrapCenterX - 0.002 * S, L.stickTopY + L.wrapThick * 0.5 + 0.002 * S, L.stickZ);
    animGroup.add(markNamedPart(topCover));
    topCoverGeo.dispose();

    const leftCapGeo = makeRoundedBox(L.wrapThick, L.stickH - 0.004 * S, L.stickD - 0.004 * S, 0.002 * S, 1, 2.2);
    const leftCap = makeMesh('wrapper_left_cap', leftCapGeo, matWrapper);
    leftCap.position.set(L.stickLeftX - L.wrapThick * 0.5 - 0.002 * S, L.stickCenterY, L.stickZ);
    animGroup.add(leftCap);
    leftCapGeo.dispose();

    const pleatGeo = makeRoundedBox(0.0045 * S, L.stickH * 0.42, L.stickD * 0.72, 0.0015 * S, 1, 2.2);
    const pleatTop = makeMesh('wrapper_left_pleat_top', pleatGeo, matWrapper);
    pleatTop.position.set(L.stickLeftX - L.wrapThick - 0.0045 * S, L.stickCenterY + L.stickH * 0.16, L.stickZ);
    pleatTop.rotation.z = -0.14;
    animGroup.add(pleatTop);

    const pleatBot = makeMesh('wrapper_left_pleat_bot', pleatGeo, matWrapper);
    pleatBot.position.set(L.stickLeftX - L.wrapThick - 0.0045 * S, L.stickCenterY - L.stickH * 0.16, L.stickZ);
    pleatBot.rotation.z = 0.14;
    animGroup.add(pleatBot);
    pleatGeo.dispose();

    const peelTopGeo = makeCurvedPatch(0.056 * S, L.stickD * 0.96, 0.0045 * S, 0.28, 0.06, { segX: 8, segY: 4 });
    const peelTop = makeMesh('wrapper_peel_flap_top', peelTopGeo, matWrapper);
    peelTop.position.set(L.wrapEndX - 0.016 * S, L.stickTopY + 0.022 * S, L.stickZ);
    peelTop.rotation.set(Math.PI * 0.5, 0.42, 0);
    animGroup.add(markNamedPart(peelTop));
    peelTopGeo.dispose();

    const peelSideGeo = makeCurvedPatch(0.052 * S, L.stickH * 0.88, 0.0045 * S, 0.30, 0.04, { segX: 8, segY: 4 });
    const peelFront = makeMesh('wrapper_peel_flap_front', peelSideGeo, matWrapper);
    peelFront.position.set(L.wrapEndX - 0.014 * S, L.stickCenterY, L.stickZ + L.stickD * 0.5 + 0.018 * S);
    peelFront.rotation.set(0, -0.52, 0);
    animGroup.add(peelFront);

    const peelBack = makeMesh('wrapper_peel_flap_back', peelSideGeo, matWrapper);
    peelBack.position.set(L.wrapEndX - 0.014 * S, L.stickCenterY, L.stickZ - L.stickD * 0.5 - 0.018 * S);
    peelBack.rotation.set(0, Math.PI + 0.52, 0);
    animGroup.add(peelBack);
    peelSideGeo.dispose();

    const bandH = L.stickH + L.wrapThick * 2 + 0.010 * S;
    const bandD = L.stickD + L.wrapThick * 2 + 0.012 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, bandH, bandD, 0.004 * S, 2, 2.3));
    const bandMesh = makeMesh('wrapper_seal_band', bandGeo, matBand);
    bandMesh.position.set(L.stickLeftX + L.wrapCoverLen * 0.34, L.stickCenterY + 0.002 * S, L.stickZ);
    animGroup.add(markNamedPart(bandMesh));
    bandGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 0.94, 0.007 * S], [0, 0.008 * S]
    ], 16));
    const sealMesh = makeMesh('wrapper_wax_seal', sealGeo, matSeal);
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(L.stickLeftX + L.wrapCoverLen * 0.34, L.stickCenterY + 0.004 * S, L.stickZ + bandD * 0.5 + 0.001 * S);
    animGroup.add(markNamedPart(sealMesh));
    sealGeo.dispose();

    mountSurfaceDecal('wrapper_top_measure_decal', topCover, topMeasureDecal, [L.wrapCoverLen * 0.84, L.stickD * 0.78], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.010 * S, 0]
    });
    mountSurfaceDecal('wrapper_front_label_decal', frontWall, frontLabelDecal, [L.wrapCoverLen * 0.54, L.stickH * 0.74], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.022 * S, 0]
    });
    mountSurfaceDecal('wrapper_back_info_decal', backWall, backInfoDecal, [L.wrapCoverLen * 0.54, L.stickH * 0.72], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.020 * S, 0]
    });
    mountSurfaceDecal('wrapper_seal_emblem_decal', sealMesh, sealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    if (sliceCount > 0) {
        const patGeo = makeRoundedBox(L.patThick, L.stickH * 0.94, L.stickD * 0.95, 0.005 * S, 2, 2.35);
        for (let i = 0; i < sliceCount; i++) {
            const pat = makeMesh(`butter_pat_slice_${i + 1}`, patGeo, i % 2 === 0 ? matButter : matButterCut);
            const px = L.stickRightX + 0.018 * S + i * L.patStep;
            const pz = L.stickZ + (rand() - 0.5) * 0.014 * S;
            pat.position.set(px, L.stickBaseY + L.stickH * 0.47 - 0.002 * S, pz);
            pat.rotation.set(0, (rand() - 0.5) * 0.16, -(0.04 + i * 0.045));
            animGroup.add(markNamedPart(pat));
        }
        patGeo.dispose();
    }

    if (hasBoardAndKnife) {
        const knifeGroup = new THREE.Group();
        knifeGroup.name = 'butter_knife_assembly';
        knifeGroup.position.set(0.012 * S, L.deckY + 0.010 * S, L.knifeZ);
        knifeGroup.rotation.y = 0.09;
        animGroup.add(knifeGroup);

        const kHandleLen = L.knifeLen * 0.42;
        const kBladeLen = L.knifeLen * 0.54;
        const kBolsterLen = L.knifeLen * 0.07;

        const kHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(kHandleLen, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.4));
        const kHandle = makeMesh('butter_knife_handle', kHandleGeo, matHandleWood);
        kHandle.position.set(-L.knifeLen * 0.5 + kHandleLen * 0.5, 0, 0);
        knifeGroup.add(markNamedPart(kHandle));
        kHandleGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let ri = 0; ri < 2; ri++) {
            const rx = -L.knifeLen * 0.5 + kHandleLen * (0.30 + ri * 0.40);
            const rivet = makeMesh(`butter_knife_rivet_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(rx, 0.009 * S, 0);
            knifeGroup.add(rivet);
        }
        rivetGeo.dispose();

        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(kBolsterLen, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.4));
        const bolster = makeMesh('butter_knife_bolster', bolsterGeo, matBrass);
        bolster.position.set(-L.knifeLen * 0.5 + kHandleLen + kBolsterLen * 0.35, 0, 0);
        knifeGroup.add(bolster);
        bolsterGeo.dispose();

        const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(kBladeLen, 0.005 * S, 0.028 * S, 0.002 * S, 2, 2.2));
        const blade = makeMesh('butter_knife_blade', bladeGeo, matSteel);
        blade.position.set(-L.knifeLen * 0.5 + kHandleLen + kBolsterLen * 0.7 + kBladeLen * 0.48, -0.002 * S, 0.002 * S);
        knifeGroup.add(markNamedPart(blade));
        bladeGeo.dispose();

        const dabGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.95, seed: 17 });
        const dab = makeMesh('butter_knife_dab', dabGeo, matButterCut);
        dab.position.set(L.knifeLen * 0.36, 0.004 * S, 0.003 * S);
        knifeGroup.add(dab);
        dabGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.stickCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_butter_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
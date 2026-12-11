// Asset: artisan_bread_loaf | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'artisan_bread_loaf',
    name: 'Artisan Bread Loaf',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['bread', 'loaf', 'bakery', 'food', 'sourdough', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'golden_sourdough', options: ['golden_sourdough', 'honey_brioche', 'rustic_rye'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loafLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        sliceCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPlatterAndKnife: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Sourdough', values: { bakeStyle: 'golden_sourdough', accentColor: '', loafLength: 1.0, sliceCount: 2, hasPlatterAndKnife: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Country Boule', values: { bakeStyle: 'golden_sourdough', accentColor: '', loafLength: 0.78, sliceCount: 0, hasPlatterAndKnife: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Feast Bakery Platter', values: { bakeStyle: 'honey_brioche', accentColor: '', loafLength: 1.24, sliceCount: 3, hasPlatterAndKnife: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Warm Hearth Loaf', values: { bakeStyle: 'golden_sourdough', accentColor: '#FF9E2C', loafLength: 1.06, sliceCount: 2, hasPlatterAndKnife: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic Rye Batard', values: { bakeStyle: 'rustic_rye', accentColor: '#3B8C5A', loafLength: 1.18, sliceCount: 1, hasPlatterAndKnife: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_croissant_basket', 'cozy_butter_crock', 'artisan_cheese_wheel', 'hearth_soup_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['golden_sourdough', 'honey_brioche', 'rustic_rye'], 'golden_sourdough');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loafLength = clamp(options.loafLength, 0.78, 1.24, 1.0);
    const sliceCount = clampInt(options.sliceCount, 0, 3, 2);
    const hasPlatterAndKnife = options.hasPlatterAndKnife !== undefined ? Boolean(options.hasPlatterAndKnife) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, loafLength, sliceCount, hasPlatterAndKnife, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_sourdough: {
            crust: '#C97E3A',
            crustDark: '#8A481D',
            crumb: '#F6E2B8',
            butter: '#FFD95A',
            napkin: '#C93B4B',
            seal: '#D4A24C',
            seed: '#E6CFA0',
            glow: '#FF9E2C'
        },
        honey_brioche: {
            crust: '#D98B2B',
            crustDark: '#9A5418',
            crumb: '#FFF0C2',
            butter: '#FFE066',
            napkin: '#2F6FD6',
            seal: '#E2B455',
            seed: '#F2DDA8',
            glow: '#FFB347'
        },
        rustic_rye: {
            crust: '#7A4C2E',
            crustDark: '#4D2D19',
            crumb: '#D6B892',
            butter: '#F7D052',
            napkin: '#3B8C5A',
            seal: '#C99642',
            seed: '#CBB896',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.golden_sourdough;
    const accentHex = resolveHex(accentColor, pal.napkin);
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardH = hasPlatterAndKnife ? 0.026 * S : 0;
    const loafLen = 0.25 * S * loafLength;
    const loafW = 0.148 * S;
    const loafH = 0.118 * S;
    const sliceThick = 0.022 * S;
    const sliceGap = 0.010 * S;
    const sliceSpanX = sliceCount > 0 ? sliceCount * (sliceThick + sliceGap) + 0.014 * S : 0;
    const loafCenterX = sliceCount > 0 ? -sliceSpanX * 0.42 : 0;
    const loafCenterZ = hasPlatterAndKnife ? -0.018 * S : 0;

    const L = strictLayout({
        S,
        loafLength,
        sliceCount,
        hasPlatterAndKnife,
        boardH,
        boardW: Math.max(0.42 * S, loafLen + sliceSpanX + 0.13 * S),
        boardD: 0.285 * S,
        surfaceY: boardH,
        loafLen,
        loafHalfL: loafLen * 0.5,
        loafW,
        loafHalfW: loafW * 0.5,
        loafH,
        loafCenterX,
        loafCenterZ,
        sliceThick,
        sliceGap,
        rSeal: 0.018 * S,
        rTwine: 0.0042 * S,
        rGrommet: 0.014 * S
    });

    const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
        color: pal.crust,
        roughness: 0.76,
        metalness: 0.0,
        aoMode: 'warm',
        aoAxis: 'y',
        weathering: roleProfile.weatheringPreset
    });
    const matCrustDark = makeMat('mat_bread_crust_dark', 'organic_skin', {
        color: pal.crustDark,
        roughness: 0.64,
        metalness: 0.02,
        aoMode: 'warm',
        aoAxis: 'y'
    });
    const matCrumb = makeMat('mat_bread_crumb', 'organic_skin', {
        color: pal.crumb,
        roughness: 0.86,
        metalness: 0.0,
        aoMode: 'warm',
        microKind: 'cork',
        normalScale: 0.55
    });
    const matButter = makeMat('mat_butter_glaze', 'organic_skin', {
        color: pal.butter,
        roughness: 0.14,
        metalness: 0.02,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12,
        aoMode: 'warm',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });
    const matParchment = makeMat('mat_parchment_paper', 'cloth_accent', {
        color: '#EFE2C6',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.35
    });
    const matTwine = makeMat('mat_bakery_twine', 'cloth_accent', {
        color: '#B89B72',
        roughness: 0.88,
        metalness: 0.0
    });
    const matSeal = makeMat('mat_bakery_seal', 'metal_hardware', {
        color: pal.seal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matSeed = makeMat('mat_toasted_seed', 'organic_skin', {
        color: pal.seed,
        roughness: 0.36,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matHerb = makeMat('mat_rosemary_herb', 'organic_skin', {
        color: '#3B7A47',
        roughness: 0.40,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matBoard = makeMat('mat_cutting_board', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        normalScale: 0.50
    });
    const matBoardDark = makeMat('mat_cutting_board_trim', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.68,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matKnifeBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: '#C4D0DC',
        roughness: 0.20,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matNapkin = makeMat('mat_napkin_cloth', 'cloth_accent', {
        color: accentHex,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.45
    });

    const decalFlourMat = makeCanvasDecal('decal_flour_dust', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.46);
        grad.addColorStop(0, 'rgba(255, 250, 238, 0.78)');
        grad.addColorStop(0.55, 'rgba(255, 246, 228, 0.38)');
        grad.addColorStop(1, 'rgba(255, 246, 228, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 252, 244, 0.85)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.5);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
            const px = w * (0.30 + i * 0.10);
            ctx.fillStyle = 'rgba(255, 252, 244, 0.80)';
            ctx.beginPath();
            ctx.ellipse(px, h * 0.40, 9, 5, -0.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(px, h * 0.60, 9, 5, 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.92, metalness: 0.0, transparent: true });

    const decalSealMat = makeCanvasDecal('decal_bakery_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#B8832E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF4D2';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF4D2';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B', w * 0.5, h * 0.52, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45, transparent: true });

    const decalNapkinMat = makeCanvasDecal('decal_napkin_gingham', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 248, 236, 0.85)';
        ctx.fillRect(0, 0, w, h);
        const step = w / 8;
        ctx.fillStyle = 'rgba(180, 42, 56, 0.35)';
        for (let i = 0; i < 8; i += 2) {
            ctx.fillRect(i * step, 0, step, h);
            ctx.fillRect(0, i * step, w, step);
        }
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.9)';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { size: 256, roughness: 0.88, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.golden_sourdough;
        const aHex = rHex(applied.accentColor, p.napkin);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
        if (matByName.mat_bread_crust_dark) matByName.mat_bread_crust_dark.color.set(p.crustDark);
        if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(p.crumb);
        if (matByName.mat_butter_glaze) {
            matByName.mat_butter_glaze.color.set(p.butter);
            setDayEmissive(matByName.mat_butter_glaze, '#000000', 0.0);
            setNightEmissive(matByName.mat_butter_glaze, gHex, 0.35);
        }
        if (matByName.mat_bakery_seal) {
            matByName.mat_bakery_seal.color.set(p.seal);
            setDayEmissive(matByName.mat_bakery_seal, '#000000', 0.0);
            setNightEmissive(matByName.mat_bakery_seal, gHex, 1.15);
        }
        if (matByName.mat_toasted_seed) matByName.mat_toasted_seed.color.set(p.seed);
        if (matByName.mat_napkin_cloth) matByName.mat_napkin_cloth.color.set(aHex);
    });

    // Shared flat-bottom domed artisan loaf cross-section (u -> +Y, v -> +Z)
    const loafProfile = [];
    const profilePts = 16;
    for (let i = 0; i < profilePts; i++) {
        const a = (i / profilePts) * Math.PI * 2;
        const sv = Math.sin(a);
        const cu = Math.cos(a);
        const uRaw = cu >= 0 ? Math.pow(cu, 0.85) * 0.62 : -Math.pow(-cu, 0.55) * 0.38;
        const vBulge = cu >= -0.15 ? 1.0 : 0.84;
        loafProfile.push([uRaw, sv * 0.5 * vBulge]);
    }

    const evalLoafScale = (t) => {
        const isCutEnd = L.sliceCount > 0;
        const leftEnd = Math.pow(Math.min(1, t / 0.24), 0.52);
        const rightEnd = isCutEnd ? (t > 0.94 ? 0.94 : 1.0) : Math.pow(Math.min(1, (1 - t) / 0.24), 0.52);
        const midSwell = 1.0 + 0.08 * Math.sin(t * Math.PI);
        const sy = Math.max(0.28, leftEnd * rightEnd) * midSwell;
        const sz = Math.max(0.32, leftEnd * rightEnd) * (1.0 + 0.05 * Math.sin(t * Math.PI));
        return { sy, sz };
    };

    const loafMidY = L.surfaceY + L.loafH * 0.39;
    const evalLoafCrown = (t, zNorm, offsetY = 0) => {
        const { sy, sz } = evalLoafScale(t);
        const x = L.loafCenterX - L.loafHalfL + t * L.loafLen;
        const zClamped = Math.max(-0.85, Math.min(0.85, zNorm));
        const z = L.loafCenterZ + zClamped * (L.loafHalfW * sz);
        const domeFrac = Math.sqrt(Math.max(0.08, 1 - zClamped * zClamped));
        const y = loafMidY + Math.pow(domeFrac, 0.85) * 0.62 * (L.loafH * sy) + offsetY;
        return [x, y, z];
    };

    // 1. Optional Cutting Board Platter, Gingham Napkin & Bread Knife
    if (L.hasPlatterAndKnife) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.018 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('platter_cutting_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const grooveGeo = makeRecessedPanel(L.boardW * 0.88, 0.008 * S, L.boardD * 0.84, 0.016 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' });
        const grooveMesh = makeMesh('platter_recess_rim', grooveGeo, matBoardDark);
        grooveMesh.position.set(0, L.boardH + 0.001 * S, 0);
        animGroup.add(grooveMesh);
        grooveGeo.dispose();

        const handlePts = [
            [0.012 * S, -0.026 * S],
            [-0.068 * S, -0.020 * S],
            [-0.076 * S, 0],
            [-0.068 * S, 0.020 * S],
            [0.012 * S, 0.026 * S]
        ];
        const holePts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            holePts.push([-0.052 * S + Math.cos(a) * L.rGrommet * 0.72, Math.sin(a) * L.rGrommet * 0.72]);
        }
        const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.boardH * 0.78, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, holes: [holePts] }));
        const handleMesh = makeMesh('platter_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 + 0.006 * S, L.boardH * 0.5, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.68, 0],
            [L.rGrommet * 1.05, 0],
            [L.rGrommet * 1.05, L.boardH * 0.82],
            [L.rGrommet * 0.68, L.boardH * 0.82],
            [L.rGrommet * 0.68, 0]
        ], 14));
        const grommetMesh = makeMesh('platter_handle_grommet', grommetGeo, matSeal);
        grommetMesh.position.set(-L.boardW * 0.5 - 0.046 * S, L.boardH * 0.09, 0);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        // Folded gingham cloth napkin resting cleanly on top of board
        const napkinGeo = makeRoundedBox(L.boardW * 0.42, 0.007 * S, L.boardD * 0.46, 0.003 * S, 1, 2.2);
        const napkinMesh = markNamedPart(makeMesh('platter_napkin_cloth', napkinGeo, matNapkin));
        napkinMesh.position.set(-L.boardW * 0.18, L.surfaceY + 0.0035 * S, -L.boardD * 0.14);
        napkinMesh.rotation.y = 0.08;
        animGroup.add(napkinMesh);
        napkinGeo.dispose();

        mountSurfaceDecal('platter_napkin_pattern', napkinMesh, decalNapkinMat, [L.boardW * 0.38, L.boardD * 0.42], {
            face: '+y', surfaceOffset: 0.0025
        });

        // Stylized serrated bread knife resting on front edge of cutting board
        const knifeGroup = new THREE.Group();
        knifeGroup.name = 'bread_knife_assembly';
        knifeGroup.position.set(L.boardW * 0.08, L.surfaceY + 0.009 * S, L.boardD * 0.30);
        knifeGroup.rotation.y = -0.14;
        animGroup.add(knifeGroup);

        const bladePts = [
            [-0.085 * S, -0.011 * S],
            [0.055 * S, -0.011 * S],
            [0.082 * S, -0.004 * S],
            [0.088 * S, 0.005 * S],
            [0.055 * S, 0.012 * S],
            [-0.085 * S, 0.011 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0035 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.002 * S }));
        const bladeMesh = markNamedPart(makeMesh('bread_knife_blade', bladeGeo, matKnifeBlade));
        bladeMesh.position.set(0.032 * S, 0, 0);
        knifeGroup.add(bladeMesh);
        bladeGeo.dispose();

        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.015 * S, 0.022 * S, 0.003 * S, 1, 2.4));
        const bolsterMesh = makeMesh('bread_knife_bolster', bolsterGeo, matSeal);
        bolsterMesh.position.set(-0.056 * S, 0, 0);
        knifeGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const kHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.016 * S, 0.021 * S, 0.006 * S, 2, 2.4));
        const kHandleMesh = makeMesh('bread_knife_handle', kHandleGeo, matBoardDark);
        kHandleMesh.position.set(-0.098 * S, 0, 0);
        knifeGroup.add(kHandleMesh);
        kHandleGeo.dispose();

        const rivetGeo = makeLatheProfile([[0, 0], [0.0035 * S, 0], [0.0035 * S, 0.018 * S], [0, 0.018 * S]], 8);
        for (const [ri, rx] of [-0.082, -0.114].entries()) {
            const riv = makeMesh(`bread_knife_rivet_${ri + 1}`, rivetGeo, matSeal);
            riv.position.set(rx * S, -0.009 * S, 0);
            knifeGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    // 2. Hero Sculpted Artisan Bread Loaf Body
    const loafPath = [];
    const loafStations = [];
    const stationCount = 9;
    for (let i = 0; i < stationCount; i++) {
        const t = i / (stationCount - 1);
        const { sy, sz } = evalLoafScale(t);
        loafPath.push([L.loafCenterX - L.loafHalfL + t * L.loafLen, loafMidY, L.loafCenterZ]);
        loafStations.push({
            t,
            profile: loafProfile,
            scaleX: L.loafH * sy,
            scaleY: L.loafW * sz
        });
    }
    const loafGeo = makeLoftSurface(loafPath, loafStations, {
        tubularSeg: 18,
        radialSeg: 16,
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothStep: true,
        smoothCapNormals: true
    });
    const loafMesh = markNamedPart(makeMesh('loaf_main_body', loafGeo, matCrust));
    animGroup.add(loafMesh);
    loafGeo.dispose();

    // Toasted hearth bottom crust rim embedded into lower base
    const baseCrustGeo = makeRoundedBox(L.loafLen * 0.86, 0.020 * S, L.loafW * 0.84, 0.008 * S, 2, 2.3);
    const baseCrustMesh = makeMesh('loaf_hearth_base', baseCrustGeo, matCrustDark);
    baseCrustMesh.position.set(L.loafCenterX - (L.sliceCount > 0 ? 0.008 * S : 0), L.surfaceY + 0.010 * S, L.loafCenterZ);
    animGroup.add(baseCrustMesh);
    baseCrustGeo.dispose();

    // Exposed porous crumb face on the sliced +X end when slices are cut
    if (L.sliceCount > 0) {
        const { sy: endSy, sz: endSz } = evalLoafScale(0.95);
        const endCrumbPts = loafProfile.map(([u, v]) => [v * L.loafW * endSz * 0.86, u * L.loafH * endSy * 0.86]);
        const endCrumbGeo = makeBeveledExtrude(endCrumbPts, 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S });
        const endCrumbMesh = markNamedPart(makeMesh('loaf_cut_crumb_face', endCrumbGeo, matCrumb));
        endCrumbMesh.position.set(L.loafCenterX + L.loafHalfL + 0.002 * S, loafMidY, L.loafCenterZ);
        animGroup.add(endCrumbMesh);
        endCrumbGeo.dispose();
    }

    // Flour-dusted wheat stencil decal on top crown
    mountSurfaceDecal('loaf_flour_crown_decal', loafMesh, decalFlourMat, [L.loafLen * 0.62, L.loafW * 0.56], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 3. Sculpted Diagonal Bakery Score Ears ("Grigne") & Split-Crumb Blisters
    const scoreTs = [0.24, 0.52, 0.78];
    for (let i = 0; i < scoreTs.length; i++) {
        const tMid = scoreTs[i];
        const earPts = [];
        const crumbPts = [];
        for (let k = 0; k <= 4; k++) {
            const f = k / 4;
            const tk = Math.max(0.08, Math.min(0.92, tMid + (f - 0.5) * 0.16));
            const zk = -0.56 + f * 1.12;
            earPts.push(evalLoafCrown(tk, zk, 0.003 * S));
            crumbPts.push(evalLoafCrown(Math.min(0.93, tk + 0.032), zk * 0.92, 0.001 * S));
        }
        const earGeo = makeTaperedTube(earPts, [0.005 * S, 0.009 * S, 0.011 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'd_trim', aspect: 0.58, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`loaf_score_ear_${i + 1}`, earGeo, matCrustDark));
        earGeo.dispose();

        const crumbScoreGeo = makeTaperedTube(crumbPts, [0.003 * S, 0.006 * S, 0.007 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`loaf_score_crumb_${i + 1}`, crumbScoreGeo, matCrumb));
        crumbScoreGeo.dispose();
    }

    // 4. Chunky Toasted Oat / Pumpkin Seeds Embedded on Crown
    const seedSpecs = [
        [0.18, 0.25], [0.34, -0.32], [0.46, 0.36],
        [0.64, -0.26], [0.74, 0.30], [0.85, -0.18]
    ];
    for (let i = 0; i < seedSpecs.length; i++) {
        const [st, sz] = seedSpecs[i];
        const pos = evalLoafCrown(st, sz, 0.001 * S);
        const seedGeo = makeSmoothBlob(0.0085 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.78, seed: 31 + i * 7 });
        const seedMesh = makeMesh(`loaf_toasted_seed_${i + 1}`, seedGeo, matSeed);
        seedMesh.position.set(pos[0], pos[1], pos[2]);
        seedMesh.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 2.2, (rand() - 0.5) * 0.25);
        animGroup.add(seedMesh);
        seedGeo.dispose();
    }

    // 5. Rustic Parchment Belly-Band, Butcher's Twine, Brass Bakery Seal & Rosemary Sprig
    const bandT0 = 0.33;
    const bandT1 = 0.51;
    const bandStations = [];
    const bandPath = [];
    for (let k = 0; k <= 2; k++) {
        const tk = bandT0 + (k / 2) * (bandT1 - bandT0);
        const { sy, sz } = evalLoafScale(tk);
        bandPath.push([L.loafCenterX - L.loafHalfL + tk * L.loafLen, loafMidY, L.loafCenterZ]);
        bandStations.push({
            t: k / 2,
            profile: loafProfile,
            scaleX: L.loafH * sy + 0.011 * S,
            scaleY: L.loafW * sz + 0.011 * S
        });
    }
    const bandGeo = makeLoftSurface(bandPath, bandStations, {
        tubularSeg: 6,
        radialSeg: 16,
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: false
    });
    animGroup.add(markNamedPart(makeMesh('loaf_parchment_band', bandGeo, matParchment)));
    bandGeo.dispose();

    const twineCenterT = 0.42;
    const { sy: twSy, sz: twSz } = evalLoafScale(twineCenterT);
    for (const [ti, dt] of [-0.018, 0.018].entries()) {
        const tx = L.loafCenterX - L.loafHalfL + (twineCenterT + dt) * L.loafLen;
        const loopPts = loafProfile.map(([u, v]) => [
            tx,
            loafMidY + u * (L.loafH * twSy + 0.016 * S),
            L.loafCenterZ + v * (L.loafW * twSz + 0.016 * S)
        ]);
        const twineGeo = makeTaperedTube(loopPts, L.rTwine, 18, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`loaf_twine_strand_${ti + 1}`, twineGeo, matTwine));
        twineGeo.dispose();
    }

    const knotX = L.loafCenterX - L.loafHalfL + twineCenterT * L.loafLen;
    const knotY = loafMidY + 0.010 * S;
    const knotZ = L.loafCenterZ + (L.loafW * twSz + 0.016 * S) * 0.5;
    const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.8, seed: 88 });
    const knotMesh = makeMesh('loaf_twine_knot', knotGeo, matTwine);
    knotMesh.position.set(knotX, knotY, knotZ + 0.002 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 1.05, 0.006 * S], [L.rSeal * 0.88, 0.009 * S], [0, 0.009 * S]
    ], 14));
    const sealMesh = markNamedPart(makeMesh('loaf_bakery_seal', sealGeo, matSeal));
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(knotX, knotY - 0.004 * S, knotZ + 0.004 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('loaf_seal_emblem', sealMesh, decalSealMat, [L.rSeal * 1.65, L.rSeal * 1.65], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0025
    });

    // Asymmetric fresh rosemary sprig tucked under the twine knot
    const stemPts = [
        [knotX - 0.006 * S, knotY + 0.002 * S, knotZ - 0.002 * S],
        [knotX - 0.022 * S, knotY + 0.024 * S, knotZ + 0.006 * S],
        [knotX - 0.042 * S, knotY + 0.044 * S, knotZ + 0.002 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.003 * S, 0.0024 * S, 0.0016 * S], 6, 5);
    animGroup.add(makeMesh('loaf_rosemary_stem', stemGeo, matHerb));
    stemGeo.dispose();

    const leafSpecs = [
        [-0.016, 0.018, 0.006, 0.55, 0.35],
        [-0.028, 0.030, 0.007, -0.45, -0.30],
        [-0.038, 0.040, 0.004, 0.40, 0.25]
    ];
    for (let i = 0; i < leafSpecs.length; i++) {
        const [lx, ly, lz, ry, rz] = leafSpecs[i];
        const leafGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 2.1, scaleY: 0.38, scaleZ: 0.65, seed: 50 + i });
        const leafMesh = makeMesh(`loaf_rosemary_leaf_${i + 1}`, leafGeo, matHerb);
        leafMesh.position.set(knotX + lx * S, knotY + ly * S, knotZ + lz * S);
        leafMesh.rotation.set(0.2, ry, rz);
        animGroup.add(leafMesh);
        leafGeo.dispose();
    }

    // 6. Freshly Cut Bread Slices & Glossy Melting Butter Pat
    if (L.sliceCount > 0) {
        const { sy: sSy, sz: sSz } = evalLoafScale(0.92);
        const sliceOuterPts = loafProfile.map(([u, v]) => [v * L.loafW * sSz * 0.96, u * L.loafH * sSy * 0.96]);
        const sliceCrumbPts = loafProfile.map(([u, v]) => [v * L.loafW * sSz * 0.84, u * L.loafH * sSy * 0.84]);
        const sliceBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sliceOuterPts, L.sliceThick, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S }));
        const sliceCrumbGeo = makeBeveledExtrude(sliceCrumbPts, L.sliceThick + 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.004 * S });

        for (let i = 0; i < L.sliceCount; i++) {
            const sx = L.loafCenterX + L.loafHalfL + 0.018 * S + i * (L.sliceThick + L.sliceGap);
            const sz = L.loafCenterZ + (i - (L.sliceCount - 1) * 0.5) * 0.012 * S;
            const sGroup = new THREE.Group();
            sGroup.name = `bread_slice_group_${i + 1}`;
            sGroup.position.set(sx, loafMidY, sz);
            sGroup.rotation.y = (i - 0.5) * 0.10;
            animGroup.add(sGroup);

            sGroup.add(markNamedPart(makeMesh(`loaf_slice_crust_${i + 1}`, sliceBaseGeo, matCrust)));
            sGroup.add(makeMesh(`loaf_slice_crumb_${i + 1}`, sliceCrumbGeo, matCrumb));

            if (i === L.sliceCount - 1) {
                const patGeo = makeRoundedBox(0.010 * S, 0.028 * S, 0.028 * S, 0.004 * S, 2, 2.4);
                const patMesh = markNamedPart(makeMesh('loaf_butter_pat', patGeo, matButter));
                patMesh.position.set(L.sliceThick * 0.5 + 0.004 * S, 0.012 * S, 0.004 * S);
                patMesh.rotation.set(0.18, 0.06, -0.05);
                sGroup.add(patMesh);
                patGeo.dispose();

                const meltGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.25, scaleY: 1.45, scaleZ: 1.15, seed: 91 });
                const meltMesh = makeMesh('loaf_butter_melt', meltGeo, matButter);
                meltMesh.position.set(L.sliceThick * 0.5 + 0.002 * S, -0.004 * S, 0.005 * S);
                sGroup.add(meltMesh);
                meltGeo.dispose();
            }
        }
        sliceBaseGeo.dispose();
        sliceCrumbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.surfaceY + L.loafH * 0.5, L.loafCenterZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bread_loaf_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
// Asset: colosseum_arch | Pack: greco_roman | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'colosseum_arch',
    name: 'Colosseum Arch',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'archway_passage', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['greco_roman', 'colosseum', 'arch', 'monument', 'ruin', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'imperial_marble', 'weathered_tufa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        archWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasBrazierAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Two-Tier Arch',
            values: { colorway: 'travertine_gold', accentColor: '', tierCount: 2, archWidth: 5.2, hasBrazierAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Roman Arcade',
            values: { colorway: 'weathered_tufa', accentColor: '', tierCount: 1, archWidth: 4.4, hasBrazierAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Three-Tier Colosseum',
            values: { colorway: 'imperial_marble', accentColor: '', tierCount: 3, archWidth: 6.0, hasBrazierAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Arena Gate',
            values: { colorway: 'travertine_gold', accentColor: '#FF9E2C', tierCount: 2, archWidth: 5.6, hasBrazierAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Tufa Ruin Arch',
            values: { colorway: 'weathered_tufa', accentColor: '#E6B84C', tierCount: 2, archWidth: 4.8, hasBrazierAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['roman_marble_column', 'gladiator_arena_brazier', 'roman_triumphal_chariot', 'mediterranean_cypress_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'imperial_marble', 'weathered_tufa'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const archWidth = clamp(options.archWidth, 4.4, 6.0, 5.2);
    const hasBrazierAndBanner = options.hasBrazierAndBanner !== undefined ? Boolean(options.hasBrazierAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, archWidth, hasBrazierAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#DFC7A2', stoneDark: '#8E7A62', marble: '#F3EBDC', bronze: '#C9963E', banner: '#A82E3A', foliage: '#4E8C46', glow: '#FF9E2C' },
        imperial_marble: { stone: '#EBE5D8', stoneDark: '#7C7A76', marble: '#FAF6EE', bronze: '#D4A84E', banner: '#7C2948', foliage: '#437C42', glow: '#FFB84D' },
        weathered_tufa: { stone: '#B99874', stoneDark: '#695848', marble: '#D9C7AE', bronze: '#9E7842', banner: '#8C3B2B', foliage: '#577E3D', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierHVal = 2.65 * S;
    const entabHVal = 0.44 * S;
    const plinthBaseHVal = 0.24 * S;
    const plinthTopHVal = 0.16 * S;
    const plinthTotalHVal = plinthBaseHVal + plinthTopHVal;

    const L = strictLayout({
        S,
        tierCount,
        hasBrazierAndBanner,
        plinthW: (archWidth + 1.55) * S,
        plinthD: 3.45 * S,
        plinthBaseH: plinthBaseHVal,
        plinthTopH: plinthTopHVal,
        plinthH: plinthTotalHVal,
        archW: archWidth * S,
        wallD: 1.55 * S,
        tierH: tierHVal,
        entabH: entabHVal,
        tierStepH: tierHVal + entabHVal,
        openHalfW: archWidth * 0.21 * S,
        springH: 1.24 * S,
        atticH: 0.92 * S
    });

    const matStone = makeMat('mat_col_travertine', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_col_tufa_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: 'subtle'
    });
    const matMarble = makeMat('mat_col_marble_trim', 'secondary_trim', {
        color: pal.marble, roughness: 0.56, metalness: 0.04, microKind: 'stone'
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBanner = makeMat('mat_col_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_col_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_col_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_travertine) matByName.mat_col_travertine.color.set(p.stone);
        if (matByName.mat_col_tufa_dark) matByName.mat_col_tufa_dark.color.set(p.stoneDark);
        if (matByName.mat_col_marble_trim) matByName.mat_col_marble_trim.color.set(p.marble);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_banner) matByName.mat_col_banner.color.set(p.banner);
        if (matByName.mat_col_foliage) matByName.mat_col_foliage.color.set(p.foliage);
        if (matByName.mat_col_ember_glow) {
            matByName.mat_col_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_col_ember_glow, g, 0.30);
            setNightEmissive(matByName.mat_col_ember_glow, g, 1.65);
        }
    });

    // Stepped miniature diorama plinth & Roman flagstone passage
    const plinthBase = markNamedPart(makeMesh('colosseum_plinth_base', makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.07 * S, 2, 2.45), matStoneDark));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh('colosseum_plinth_top', makeRoundedBox(L.plinthW - 0.28 * S, L.plinthTopH, L.plinthD - 0.28 * S, 0.05 * S, 2, 2.45), matStone));
    plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthTop);

    const stepW = L.openHalfW * 2.35;
    const stepGeo1 = makeRoundedBox(stepW, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    const stepGeo2 = makeRoundedBox(stepW + 0.24 * S, 0.12 * S, 0.32 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const st1 = makeMesh(`colosseum_step_upper_${tag}`, stepGeo1, matMarble);
        st1.position.set(0, L.plinthBaseH + 0.07 * S, sz * (L.plinthD * 0.5 - 0.18 * S));
        const st2 = makeMesh(`colosseum_step_lower_${tag}`, stepGeo2, matStoneDark);
        st2.position.set(0, 0.06 * S, sz * (L.plinthD * 0.5 + 0.06 * S));
        animGroup.add(st1, st2);
    }
    stepGeo1.dispose();
    stepGeo2.dispose();

    const cobbleGeo = makeRoundedBox(L.openHalfW * 0.78, 0.05 * S, 0.44 * S, 0.018 * S, 1, 2.4);
    for (let ci = 0; ci < 5; ci++) {
        const cz = (-1.10 + ci * 0.55) * S;
        const cx = ((ci % 2 === 0 ? -1 : 1) * 0.18 + (rand() - 0.5) * 0.08) * S;
        const slab = makeMesh(`colosseum_flagstone_${ci + 1}`, cobbleGeo, ci % 2 === 0 ? matMarble : matStoneDark);
        slab.position.set(cx, L.plinthH + 0.015 * S, cz);
        slab.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(slab);
    }
    cobbleGeo.dispose();

    // Multi-tier Roman Colosseum arcade loop
    const baseWallY = L.plinthH - 0.02 * S;
    let firstFriezeMesh = null;
    let topCorniceY = baseWallY;

    for (let ti = 0; ti < L.tierCount; ti++) {
        const shrink = 1 - ti * 0.055;
        const tw = L.archW * shrink;
        const td = L.wallD * (1 - ti * 0.065);
        const th = L.tierH * (1 - ti * 0.06);
        const halfOpen = L.openHalfW * (1 - ti * 0.08);
        const springY = Math.min(L.springH * (1 - ti * 0.05), th - halfOpen - 0.36 * S);
        const tierY = topCorniceY - (ti === 0 ? 0 : 0.02 * S);

        // Open arched facade polygon (CCW)
        const archPts = [
            [-tw * 0.5, 0],
            [-halfOpen, 0],
            [-halfOpen, springY]
        ];
        const archSegs = 12;
        for (let k = 1; k < archSegs; k++) {
            const ang = Math.PI * (1 - k / archSegs);
            archPts.push([Math.cos(ang) * halfOpen, springY + Math.sin(ang) * halfOpen]);
        }
        archPts.push(
            [halfOpen, springY],
            [halfOpen, 0],
            [tw * 0.5, 0],
            [tw * 0.5, th],
            [-tw * 0.5, th]
        );

        const tierWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, td, 0.045 * S, {
            axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2, smoothBevel: true
        }));
        const tierWall = markNamedPart(makeMesh(`colosseum_tier_${ti + 1}_wall`, tierWallGeo, matStone));
        tierWall.position.set(0, tierY, 0);
        animGroup.add(tierWall);

        // Pier impost moldings at arch springing height
        const pierW = tw * 0.5 - halfOpen;
        const impGeo = makeRoundedBox(pierW + 0.14 * S, 0.14 * S, td + 0.12 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const imp = makeMesh(`colosseum_tier_${ti + 1}_impost_${sx > 0 ? 'l' : 'r'}`, impGeo, matMarble);
            imp.position.set(sx * (halfOpen + pierW * 0.5), tierY + springY, 0);
            animGroup.add(imp);
        }
        impGeo.dispose();

        // Radial voussoirs + proud keystone on front (+Z) and back (-Z)
        const vCount = 7;
        const rArchMid = halfOpen + 0.11 * S;
        const vousGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5);
        const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.36 * S, 0.20 * S, 0.035 * S, 2, 2.45, 1.18));
        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            for (let vi = 0; vi < vCount; vi++) {
                const ang = Math.PI * (0.12 + (vi / (vCount - 1)) * 0.76);
                const isKey = vi === Math.floor(vCount * 0.5);
                const vx = Math.cos(ang) * (isKey ? rArchMid + 0.04 * S : rArchMid);
                const vy = tierY + springY + Math.sin(ang) * (isKey ? rArchMid + 0.04 * S : rArchMid);
                const vMesh = makeMesh(`colosseum_tier_${ti + 1}_${isKey ? 'keystone' : `voussoir_${vi + 1}`}_${fTag}`, isKey ? keyGeo : vousGeo, matMarble);
                vMesh.position.set(vx, vy, sz * (td * 0.5 + (isKey ? 0.05 * S : 0.02 * S)));
                vMesh.rotation.z = ang - Math.PI * 0.5;
                animGroup.add(vMesh);
            }
        }
        vousGeo.dispose();
        keyGeo.dispose();

        // Engaged classical columns (Tuscan -> Ionic -> Corinthian proportions) on front & back
        const colH = th - 0.18 * S;
        const rColBase = (0.21 - ti * 0.015) * S;
        const rColTop = rColBase * 0.82;
        const colGeo = makeLatheProfile([
            [0, 0],
            [rColBase * 1.38, 0],
            [rColBase * 1.38, 0.12 * S],
            [rColBase * 1.16, 0.22 * S],
            [rColBase, 0.30 * S],
            [rColBase * 0.96, colH * 0.45],
            [rColTop, colH - 0.28 * S],
            [rColTop * 1.18, colH - 0.16 * S],
            [rColBase * 1.36, colH - 0.08 * S],
            [rColBase * 1.36, colH],
            [0, colH]
        ], 10);
        const colPlinthGeo = makeRoundedBox(rColBase * 2.9, 0.22 * S, rColBase * 2.9, 0.03 * S, 1, 2.5);
        const colAbacusGeo = makeRoundedBox(rColBase * 3.0, 0.14 * S, rColBase * 3.0, 0.025 * S, 1, 2.5);
        const colXOuter = tw * 0.5 - 0.36 * S;
        const colXInner = halfOpen + Math.min(pierW * 0.48, 0.52 * S);
        const colXPositions = pierW > 1.25 * S ? [-colXOuter, -colXInner, colXInner, colXOuter] : [-colXInner, colXInner];

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            for (let ci = 0; ci < colXPositions.length; ci++) {
                const cx = colXPositions[ci];
                const cz = sz * (td * 0.5 + rColBase * 0.35);
                const col = makeMesh(`colosseum_tier_${ti + 1}_col_${ci + 1}_${fTag}`, colGeo, matMarble);
                col.position.set(cx, tierY + 0.14 * S, cz);
                const cBase = makeMesh(`colosseum_tier_${ti + 1}_colbase_${ci + 1}_${fTag}`, colPlinthGeo, matStoneDark);
                cBase.position.set(cx, tierY + 0.11 * S, cz);
                const cCap = makeMesh(`colosseum_tier_${ti + 1}_colcap_${ci + 1}_${fTag}`, colAbacusGeo, matMarble);
                cCap.position.set(cx, tierY + colH + 0.14 * S, cz);
                animGroup.add(col, cBase, cCap);
            }
        }
        colGeo.dispose();
        colPlinthGeo.dispose();
        colAbacusGeo.dispose();

        // Recessed side niches on outer pier flanks for 360-degree sculptural depth
        if (pierW > 0.95 * S) {
            const sideNicheGeo = makeRecessedPanel(0.22 * S, th * 0.58, td * 0.62, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' });
            const sideNicheGeoNeg = makeRecessedPanel(0.22 * S, th * 0.58, td * 0.62, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' });
            const nL = makeMesh(`colosseum_tier_${ti + 1}_flank_l`, sideNicheGeo, matStoneDark);
            nL.position.set(tw * 0.5 + 0.02 * S, tierY + th * 0.48, 0);
            const nR = makeMesh(`colosseum_tier_${ti + 1}_flank_r`, sideNicheGeoNeg, matStoneDark);
            nR.position.set(-(tw * 0.5 + 0.02 * S), tierY + th * 0.48, 0);
            animGroup.add(nL, nR);
            sideNicheGeo.dispose();
            sideNicheGeoNeg.dispose();
        }

        // Continuous entablature frieze + bold projecting cornice + dentils
        const friezeH = L.entabH * 0.54;
        const corniceH = L.entabH * 0.46;
        const friezeY = tierY + th + friezeH * 0.5 - 0.02 * S;
        const friezeMesh = markNamedPart(makeMesh(
            `colosseum_tier_${ti + 1}_frieze`,
            makeRoundedBox(tw + 0.18 * S, friezeH, td + 0.18 * S, 0.03 * S, 2, 2.5),
            matStoneDark
        ));
        friezeMesh.position.set(0, friezeY, 0);
        animGroup.add(friezeMesh);
        if (ti === 0) firstFriezeMesh = friezeMesh;

        const corniceY = tierY + th + friezeH + corniceH * 0.5 - 0.03 * S;
        const corniceMesh = markNamedPart(makeMesh(
            `colosseum_tier_${ti + 1}_cornice`,
            bakeConvexEdgeHighlight(makeRoundedBox(tw + 0.46 * S, corniceH, td + 0.44 * S, 0.04 * S, 2, 2.5)),
            matMarble
        ));
        corniceMesh.position.set(0, corniceY, 0);
        animGroup.add(corniceMesh);

        const dentilCount = 7;
        const dentilGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            for (let di = 0; di < dentilCount; di++) {
                const dx = -tw * 0.44 + (di / (dentilCount - 1)) * tw * 0.88;
                const dMesh = makeMesh(`colosseum_tier_${ti + 1}_dentil_${di + 1}_${fTag}`, dentilGeo, matMarble);
                dMesh.position.set(dx, tierY + th + friezeH - 0.05 * S, sz * (td * 0.5 + 0.14 * S));
                animGroup.add(dMesh);
            }
        }
        dentilGeo.dispose();

        topCorniceY = corniceY + corniceH * 0.5;
    }

    // 512px SPQR Roman Imperial carved frieze plaque on tier 1 entablature
    if (firstFriezeMesh) {
        const matSpqrPlaque = makeCanvasDecal('mat_col_spqr_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.stoneDark;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = pal.marble;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = pal.marble;
            ctx2d.font = 'bold 74px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('S \u00B7 P \u00B7 Q \u00B7 R', w * 0.5, h * 0.52, w - 96);
        }, { width: 512, height: 144, roughness: 0.55, metalness: 0.12 });
        mountSurfaceDecal('colosseum_spqr_plaque', firstFriezeMesh, matSpqrPlaque, [1.55 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.015 * S, parent: animGroup
        });
    }

    // Asymmetric Roman Colosseum broken attic parapet & velarium corbels
    const topShrink = 1 - (L.tierCount - 1) * 0.055;
    const atticFullW = L.archW * topShrink * 0.96;
    const atticD = L.wallD * (1 - (L.tierCount - 1) * 0.065) * 0.84;
    const atticMainW = atticFullW * 0.64;
    const atticMainX = atticFullW * 0.18;

    const atticWall = markNamedPart(makeMesh('colosseum_attic_parapet', makeRoundedBox(atticMainW, L.atticH, atticD, 0.045 * S, 2, 2.45, 0.96), matStone));
    atticWall.position.set(atticMainX, topCorniceY + L.atticH * 0.5 - 0.02 * S, 0);
    animGroup.add(atticWall);

    const atticCap = makeMesh('colosseum_attic_coping', makeRoundedBox(atticMainW + 0.18 * S, 0.16 * S, atticD + 0.18 * S, 0.03 * S, 2, 2.5), matMarble);
    atticCap.position.set(atticMainX, topCorniceY + L.atticH + 0.04 * S, 0);
    animGroup.add(atticCap);

    // Bronze Imperial shield clipeus medallion on attic face
    const shieldGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.05 * S], [0.16 * S, 0.10 * S], [0, 0.12 * S]
    ], 12);
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('colosseum_attic_clipeus', shieldGeo, matBronze));
    shieldMesh.position.set(atticMainX, topCorniceY + L.atticH * 0.50, atticD * 0.5 + 0.01 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    // Velarium mast corbels along attic front & back
    const corbelGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.18 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        for (let ki = 0; ki < 3; ki++) {
            const kx = atticMainX - atticMainW * 0.34 + ki * (atticMainW * 0.34);
            const corb = makeMesh(`colosseum_velarium_corbel_${ki + 1}_${fTag}`, corbelGeo, matMarble);
            corb.position.set(kx, topCorniceY + L.atticH * 0.72, sz * (atticD * 0.5 + 0.06 * S));
            animGroup.add(corb);
        }
    }
    corbelGeo.dispose();

    // Broken stepped travertine ruin blocks on right (-X) attic crown for iconic Colosseum silhouette
    const ruinBlockSpecs = [
        [-(atticFullW * 0.20), 0.56 * S, 0.68 * S, atticD * 0.88, 0.02],
        [-(atticFullW * 0.36), 0.34 * S, 0.58 * S, atticD * 0.80, -0.04],
        [-(atticFullW * 0.44), 0.18 * S, 0.36 * S, atticD * 0.62, 0.05]
    ];
    for (let ri = 0; ri < ruinBlockSpecs.length; ri++) {
        const [rx, rh, rw, rd, rzTilt] = ruinBlockSpecs[ri];
        const rBlock = makeMesh(`colosseum_ruin_block_${ri + 1}`, makeRoundedBox(rw, rh, rd, 0.035 * S, 2, 2.4), ri % 2 === 0 ? matStone : matStoneDark);
        rBlock.position.set(rx, topCorniceY + rh * 0.5 - 0.02 * S, (rand() - 0.5) * 0.06 * S);
        rBlock.rotation.z = rzTilt;
        animGroup.add(rBlock);
    }

    // Optional Bronze Tripod Braziers, Imperial Banner, Archway Sconces & Olive Foliage
    if (L.hasBrazierAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.30 * S, 0.14 * S], [0.34 * S, 0.24 * S],
            [0.27 * S, 0.24 * S], [0.22 * S, 0.12 * S], [0, 0.08 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05 });
        const flameGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const brazGroup = new THREE.Group();
            brazGroup.name = `colosseum_brazier_${sideTag}`;

            const ped = makeMesh(`colosseum_brazier_ped_${sideTag}`, makeRoundedBox(0.58 * S, 0.32 * S, 0.58 * S, 0.04 * S, 1, 2.5), matStoneDark);
            ped.position.set(0, 0.16 * S, 0);
            brazGroup.add(ped);

            const bowlY = 0.72 * S;
            const bowl = makeMesh(`colosseum_brazier_bowl_${sideTag}`, bowlGeo, matBronze);
            bowl.position.set(0, bowlY, 0);
            brazGroup.add(bowl);

            for (let li = 0; li < 3; li++) {
                const a = (li / 3) * Math.PI * 2 + Math.PI / 6;
                makeStrutBetween(
                    `colosseum_brazier_leg_${sideTag}_${li + 1}`,
                    [Math.cos(a) * 0.20 * S, 0.30 * S, Math.sin(a) * 0.20 * S],
                    [Math.cos(a) * 0.16 * S, bowlY + 0.08 * S, Math.sin(a) * 0.16 * S],
                    0.028 * S, matBronze, { parent: brazGroup, embed: 0.02 * S }
                );
            }

            const ember = makeMesh(`colosseum_brazier_ember_${sideTag}`, emberGeo, matGlow, false);
            ember.position.set(0, bowlY + 0.20 * S, 0);
            const flame = makeMesh(`colosseum_brazier_flame_${sideTag}`, flameGeo, matGlow, false);
            flame.position.set(0, bowlY + 0.34 * S, 0);
            brazGroup.add(ember, flame);

            placeOnPlinth(brazGroup, plinthTop, { xRatio: sx * 0.78, zRatio: 0.66, margin: 0.34 * S, embed: 0.02 * S });
            animGroup.add(brazGroup);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();

        // Asymmetric Imperial Roman Standard Banner mounted on left (+X) pier
        const banX = L.openHalfW + (L.archW * 0.5 - L.openHalfW) * 0.52;
        const banY = baseWallY + L.tierH * 0.76;
        const banZ = L.wallD * 0.5 + 0.32 * S;
        makeStrutBetween('colosseum_banner_bracket', [banX, banY, L.wallD * 0.5 - 0.06 * S], [banX, banY, banZ + 0.08 * S], 0.032 * S, matBronze, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('colosseum_banner_crossbar', [banX - 0.38 * S, banY, banZ], [banX + 0.38 * S, banY, banZ], 0.026 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        const finialGeo = new THREE.SphereGeometry(0.06 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`colosseum_banner_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBronze);
            fin.position.set(banX + sgn * 0.39 * S, banY, banZ);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const bannerGeo = makeSubdividedSheet(0.66 * S, 1.32 * S, 0.028 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('colosseum_imperial_banner', bannerGeo, matBanner));
        bannerMesh.position.set(banX, banY - 0.02 * S, banZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        // Warm archway inner sconce lanterns on both jambs
        const sconceBodyGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5);
        const sconceCoreGeo = new THREE.SphereGeometry(0.07 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (L.openHalfW - 0.07 * S);
            const syPos = baseWallY + L.springH * 0.86;
            const sconce = makeMesh(`colosseum_arch_sconce_${sTag}`, sconceBodyGeo, matBronze);
            sconce.position.set(sxPos, syPos, 0);
            const core = makeMesh(`colosseum_arch_sconce_glow_${sTag}`, sconceCoreGeo, matGlow, false);
            core.position.set(sxPos - sx * 0.04 * S, syPos + 0.14 * S, 0);
            animGroup.add(sconce, core);
        }
        sconceBodyGeo.dispose();
        sconceCoreGeo.dispose();

        // Asymmetric Mediterranean olive shrub tufts on rear-right plinth & broken attic ledge
        const shrubGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.15 });
        const shrubMain = makeMesh('colosseum_olive_shrub_base', shrubGeo, matFoliage);
        placeOnPlinth(shrubMain, plinthTop, { xRatio: -0.76, zRatio: -0.68, margin: 0.36 * S, embed: 0.08 * S });
        const shrubSub = makeMesh('colosseum_olive_shrub_sub', shrubGeo, matFoliage);
        shrubSub.scale.setScalar(0.68);
        placeOnPlinth(shrubSub, plinthTop, { xRatio: -0.60, zRatio: -0.78, margin: 0.28 * S, embed: 0.06 * S });
        const shrubRuin = makeMesh('colosseum_attic_vine_puff', shrubGeo, matFoliage);
        shrubRuin.scale.set(0.75, 0.55, 0.72);
        shrubRuin.position.set(-(atticFullW * 0.32), topCorniceY + 0.36 * S, 0.06 * S);
        animGroup.add(shrubMain, shrubSub, shrubRuin);
        shrubGeo.dispose();
    }

    // Mandatory architectural sockets (Building Bounded-Autonomy Protocol)
    const archTopY = topCorniceY + L.atticH + 0.12 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [atticMainX, archTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-(L.openHalfW + (L.archW * 0.5 - L.openHalfW) * 0.5), baseWallY + L.tierH * 0.62, L.wallD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // 4 Analytical Box Colliders preserving the open walkthrough archway
    const pierColW = L.archW * 0.5 - L.openHalfW;
    addCollider({
        name: 'col_colosseum_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sx of [-1, 1]) {
        addCollider({
            name: `col_colosseum_pier_${sx > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sx * (L.openHalfW + pierColW * 0.5), baseWallY + L.tierH * 0.5, 0],
            halfExtents: [pierColW * 0.5, L.tierH * 0.5, L.wallD * 0.55],
            layer: 'architecture'
        });
    }
    const upperStartY = baseWallY + L.springH + L.openHalfW;
    const upperH = Math.max(0.4 * S, archTopY - upperStartY);
    addCollider({
        name: 'col_colosseum_upper_arcade', type: 'box', parentNode: animGroup,
        center: [0, upperStartY + upperH * 0.5, 0],
        halfExtents: [L.archW * 0.5, upperH * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
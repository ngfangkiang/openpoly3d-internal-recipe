// Asset: candy_fountain | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi multi-tiered fairytale candy fountain with glossy syrup cascades,
// scalloped frosting rims, spinning swirl-lollipop crown, and asymmetric peppermint lantern.

export const meta = {
    id: 'candy_fountain',
    name: 'Candy Fountain',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_centerpiece', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fountain', 'candy', 'fairytale', 'plaza', 'sweet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_soda'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        tiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCandyArchAndLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Cream Plaza', values: { colorway: 'strawberry_cream', accentColor: '', basinRadius: 1.85, tiers: 2, hasCandyArchAndLamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Cupcake Basin', values: { colorway: 'strawberry_cream', accentColor: '', basinRadius: 1.55, tiers: 1, hasCandyArchAndLamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mint Choco Spire', values: { colorway: 'mint_choco', accentColor: '', basinRadius: 2.15, tiers: 3, hasCandyArchAndLamp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blueberry Soda Glow', values: { colorway: 'blueberry_soda', accentColor: '#FF5CA8', basinRadius: 1.85, tiers: 3, hasCandyArchAndLamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Mint Courtyard', values: { colorway: 'mint_choco', accentColor: '#FFD166', basinRadius: 2.0, tiers: 2, hasCandyArchAndLamp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_streetlamp', 'wafer_garden_bridge', 'gummy_bear_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_soda'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.55, 2.15, 1.85);
    const tiers = clampInt(options.tiers, 1, 3, 2);
    const hasCandyArchAndLamp = options.hasCandyArchAndLamp !== undefined ? Boolean(options.hasCandyArchAndLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tiers, hasCandyArchAndLamp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            biscuit: '#E2B486', wafer: '#BE8252', frosting: '#FFF6EC', glaze: '#F26B8A',
            syrup: '#FF4B7D', trimA: '#63D2B4', trimB: '#FFD166', brass: '#D9A441', glow: '#FF85B3'
        },
        mint_choco: {
            biscuit: '#D8AA7E', wafer: '#5E3824', frosting: '#F3FFF9', glaze: '#4EC9A4',
            syrup: '#5C2E19', trimA: '#FF7FA3', trimB: '#FFE082', brass: '#D9A441', glow: '#66FFE0'
        },
        blueberry_soda: {
            biscuit: '#DFC5A8', wafer: '#7D628C', frosting: '#F4F7FF', glaze: '#5B8DEF',
            syrup: '#3B6AE0', trimA: '#FF74A4', trimB: '#FFE27A', brass: '#D4A84F', glow: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlinth = rBasin + 0.56 * S;
    const plinthH = 0.24 * S;
    const basinBaseY = plinthH - 0.02 * S;
    const basinH = 0.78 * S;
    const poolY = basinBaseY + basinH * 0.72;
    const tierStepH = 0.76 * S;
    const topBowlY = basinBaseY + basinH + tiers * tierStepH;
    const crownBaseY = topBowlY + 0.26 * S;
    const rLolli = 0.44 * S;
    const crownTopY = crownBaseY + 0.42 * S + rLolli * 2.0;

    const L = strictLayout({
        S, tiers, hasCandyArchAndLamp,
        rPlinth, plinthH, rBasin, basinBaseY, basinH, poolY,
        rColBase: 0.36 * S, rColTop: 0.22 * S,
        tierStepH, topBowlY, crownBaseY, rLolli, crownTopY
    });

    const matBiscuit = makeMat('mat_cf_biscuit', 'stone_mineral', {
        color: pal.biscuit, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWafer = makeMat('mat_cf_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.76, metalness: 0.03, microKind: 'woven_basket'
    });
    const matFrosting = makeMat('mat_cf_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.44, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matGlaze = makeMat('mat_cf_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.26, metalness: 0.06, clearcoat: 0.55, hdrClearcoat: 0.85
    });
    const matSyrup = makeMat('mat_cf_syrup', 'glass_clear', {
        color: pal.syrup, roughness: 0.10, metalness: 0.12, clearcoat: 0.85, hdrClearcoat: 0.95,
        emissive: pal.syrup, emissiveIntensity: 0.08
    });
    const matTrimA = makeMat('mat_cf_trim_a', 'secondary_trim', {
        color: pal.trimA, roughness: 0.34, metalness: 0.04
    });
    const matTrimB = makeMat('mat_cf_trim_b', 'secondary_trim', {
        color: pal.trimB, roughness: 0.36, metalness: 0.04
    });
    const matBrass = makeMat('mat_cf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_cf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cf_biscuit) matByName.mat_cf_biscuit.color.set(p.biscuit);
        if (matByName.mat_cf_wafer) matByName.mat_cf_wafer.color.set(p.wafer);
        if (matByName.mat_cf_frosting) matByName.mat_cf_frosting.color.set(p.frosting);
        if (matByName.mat_cf_glaze) matByName.mat_cf_glaze.color.set(p.glaze);
        if (matByName.mat_cf_syrup) {
            matByName.mat_cf_syrup.color.set(p.syrup);
            matByName.mat_cf_syrup.emissive.set(p.syrup);
        }
        if (matByName.mat_cf_trim_a) matByName.mat_cf_trim_a.color.set(p.trimA);
        if (matByName.mat_cf_trim_b) matByName.mat_cf_trim_b.color.set(p.trimB);
        if (matByName.mat_cf_glow) {
            matByName.mat_cf_glow.color.set(g);
            setDayEmissive(matByName.mat_cf_glow, g, 0.22);
            setNightEmissive(matByName.mat_cf_glow, g, 1.45);
        }
    });

    const segRadial = lodSeg(24, 16);

    // 1. Stepped Biscuit Plinth & Wafer Pavers
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.45],
        [L.rPlinth - 0.06 * S, L.plinthH * 0.56],
        [L.rPlinth - 0.14 * S, L.plinthH * 0.56],
        [L.rPlinth - 0.14 * S, L.plinthH * 0.92],
        [L.rPlinth - 0.20 * S, L.plinthH],
        [0, L.plinthH]
    ], segRadial, null, 38);
    const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matBiscuit));
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rBasin + 0.16 * S, L.plinthH - 0.01 * S],
        [L.rBasin + 0.16 * S, L.plinthH + 0.07 * S],
        [L.rBasin + 0.10 * S, L.plinthH + 0.11 * S],
        [0, L.plinthH + 0.11 * S]
    ], segRadial, null, 36);
    animGroup.add(makeMesh('fountain_plinth_collar', collarGeo, matWafer));

    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.07 * S, 0.26 * S, 0.025 * S, 2, 2.45));
    const rPaverRing = L.rBasin + 0.28 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const paver = makeMesh(`wafer_paver_${i + 1}`, paverGeo, i % 2 === 0 ? matWafer : matBiscuit);
        paver.position.set(Math.sin(ang) * rPaverRing, L.plinthH + 0.02 * S, Math.cos(ang) * rPaverRing);
        paver.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // 2. Main Lower Candy Basin, Buttresses, Frosting Rim & Syrup Pool
    const rPool = L.rBasin - 0.20 * S;
    const basinGeo = makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasin - 0.10 * S, L.basinBaseY],
        [L.rBasin - 0.04 * S, L.basinBaseY + L.basinH * 0.18],
        [L.rBasin, L.basinBaseY + L.basinH * 0.66],
        [L.rBasin + 0.08 * S, L.basinBaseY + L.basinH * 0.88],
        [L.rBasin + 0.04 * S, L.basinBaseY + L.basinH],
        [rPool + 0.04 * S, L.basinBaseY + L.basinH],
        [rPool, L.basinBaseY + L.basinH * 0.86],
        [rPool - 0.04 * S, L.basinBaseY + L.basinH * 0.24],
        [0, L.basinBaseY + L.basinH * 0.24]
    ], segRadial, null, 34);
    const basinMesh = markNamedPart(makeMesh('fountain_lower_basin', basinGeo, matGlaze));
    animGroup.add(basinMesh);

    const poolGeo = makeLatheProfile([
        [0, L.poolY - 0.08 * S],
        [rPool + 0.01 * S, L.poolY - 0.08 * S],
        [rPool + 0.01 * S, L.poolY],
        [rPool * 0.72, L.poolY + 0.018 * S],
        [rPool * 0.48, L.poolY - 0.006 * S],
        [rPool * 0.28, L.poolY + 0.015 * S],
        [0, L.poolY + 0.008 * S]
    ], segRadial, null, 28);
    const lowerPool = markNamedPart(makeMesh('fountain_syrup_pool', poolGeo, matSyrup));
    animGroup.add(lowerPool);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinH * 0.86, 0.22 * S, 0.045 * S, 2, 2.4, 0.90));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const b = makeMesh(`basin_buttress_${i + 1}`, buttressGeo, matWafer);
        b.position.set(Math.sin(ang) * (L.rBasin - 0.02 * S), L.basinBaseY + L.basinH * 0.44, Math.cos(ang) * (L.rBasin - 0.02 * S));
        b.rotation.y = ang;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const puffGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.86, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const puff = makeMesh(`rim_frosting_${i + 1}`, puffGeo, matFrosting);
        puff.position.set(
            Math.sin(ang) * (L.rBasin + 0.02 * S),
            L.basinBaseY + L.basinH - 0.01 * S,
            Math.cos(ang) * (L.rBasin + 0.02 * S)
        );
        puff.rotation.set(0, ang, (rand() - 0.5) * 0.08);
        animGroup.add(puff);
    }
    puffGeo.dispose();

    const mallowGeo = makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.065 * S, 2, 2.5);
    const gumGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 23 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const rFloat = rPool * 0.64;
        const item = makeMesh(
            `pool_candy_${i + 1}`,
            i % 2 === 0 ? mallowGeo : gumGeo,
            i % 2 === 0 ? matFrosting : (i === 1 ? matTrimA : matTrimB)
        );
        item.position.set(Math.sin(ang) * rFloat, L.poolY + 0.03 * S, Math.cos(ang) * rFloat);
        item.rotation.set((rand() - 0.5) * 0.16, ang, (rand() - 0.5) * 0.16);
        animGroup.add(item);
    }
    mallowGeo.dispose();
    gumGeo.dispose();

    // Front Fairytale Crest Plaque + 512px Decal
    const plaqueFrame = markNamedPart(makeMesh('fountain_crest_plaque', makeRecessedPanel(0.68 * S, 0.54 * S, 0.16 * S, 0.07 * S, 0.07 * S, 0.02 * S), matBrass));
    plaqueFrame.position.set(0, L.basinBaseY + L.basinH * 0.48, L.rBasin + 0.03 * S);
    animGroup.add(plaqueFrame);

    const plaqueDecalMat = makeCanvasDecal('mat_cf_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frosting;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.glaze;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.frosting;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        for (let a = 0; a < Math.PI * 5; a += 0.12) {
            const rr = (a / (Math.PI * 5)) * w * 0.24;
            const px = w * 0.5 + Math.cos(a) * rr;
            const py = h * 0.52 + Math.sin(a) * rr;
            if (a === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.24);
        ctx2d.lineTo(w * 0.40, h * 0.10);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.60, h * 0.10);
        ctx2d.lineTo(w * 0.66, h * 0.24);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.14 });
    mountSurfaceDecal('fountain_crest_decal', plaqueFrame, plaqueDecalMat, [0.50 * S, 0.38 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Central Peppermint Spire Column & Helical Candy Ribbon
    const colY0 = L.basinBaseY + L.basinH * 0.20;
    const colY1 = L.crownBaseY + 0.06 * S;
    const colGeo = makeLatheProfile([
        [0, colY0],
        [L.rColBase * 1.38, colY0],
        [L.rColBase * 1.32, colY0 + 0.22 * S],
        [L.rColBase, colY0 + 0.44 * S],
        [L.rColTop * 1.12, (colY0 + colY1) * 0.55],
        [L.rColTop, colY1 - 0.16 * S],
        [L.rColTop * 1.24, colY1 - 0.06 * S],
        [L.rColTop * 1.15, colY1],
        [0, colY1]
    ], segRadial, null, 34);
    const colMesh = markNamedPart(makeMesh('fountain_center_column', colGeo, matFrosting));
    animGroup.add(colMesh);

    const ribbonGeo = wrapRibbonOnSurface(
        (_y, t) => L.rColBase * (1 - t) + L.rColTop * t + 0.018 * S,
        colY0 + 0.42 * S,
        colY1 - 0.18 * S,
        { turns: 2.2 + L.tiers * 0.6, samples: 40, thickness: 0.036 * S, width: 0.10 * S, embed: 0.012 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('fountain_candy_stripe', ribbonGeo, matGlaze));

    // 4. Multi-Tier Bowls, Syrup Pools, Parabolic Cascades & Glowing Sugar Studs
    const studGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 37 });
    let prevPoolY = L.poolY;
    let prevPoolR = rPool * 0.72;

    for (let t = 0; t < L.tiers; t++) {
        const tierFrac = (t + 1) / (L.tiers + 1);
        const rTier = rBasin * (0.64 - t * 0.15);
        const bowlY = L.basinBaseY + L.basinH + (t + 1) * L.tierStepH;
        const bowlDepth = 0.30 * S;
        const rInner = rTier - 0.12 * S;

        const tierBowlGeo = makeLatheProfile([
            [0, bowlY - bowlDepth - 0.10 * S],
            [L.rColTop * 1.38, bowlY - bowlDepth - 0.10 * S],
            [rTier * 0.56, bowlY - bowlDepth],
            [rTier * 0.94, bowlY - bowlDepth * 0.36],
            [rTier + 0.05 * S, bowlY - 0.03 * S],
            [rTier, bowlY],
            [rInner + 0.03 * S, bowlY],
            [rInner, bowlY - bowlDepth * 0.45],
            [0, bowlY - bowlDepth * 0.55]
        ], segRadial, null, 34);
        const tierMat = t % 2 === 0 ? matFrosting : matTrimA;
        animGroup.add(markNamedPart(makeMesh(`fountain_tier_bowl_${t + 1}`, tierBowlGeo, tierMat)));

        const tierPoolY = bowlY - 0.05 * S;
        const tierPoolGeo = makeLatheProfile([
            [0, tierPoolY - 0.06 * S],
            [rInner + 0.01 * S, tierPoolY - 0.06 * S],
            [rInner + 0.01 * S, tierPoolY],
            [rInner * 0.5, tierPoolY + 0.012 * S],
            [0, tierPoolY + 0.005 * S]
        ], segRadial, null, 28);
        animGroup.add(makeMesh(`fountain_tier_syrup_${t + 1}`, tierPoolGeo, matSyrup));

        const underCollarGeo = makeLatheProfile([
            [0, bowlY - bowlDepth - 0.16 * S],
            [L.rColTop * 1.56, bowlY - bowlDepth - 0.12 * S],
            [L.rColTop * 1.48, bowlY - bowlDepth - 0.04 * S],
            [0, bowlY - bowlDepth - 0.04 * S]
        ], segRadial, null, 32);
        animGroup.add(makeMesh(`tier_brass_collar_${t + 1}`, underCollarGeo, matBrass));

        const dropTargetR = Math.min(prevPoolR, rTier + 0.24 * S);
        const phase = t * (Math.PI / 4);
        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2 + phase;
            const ca = Math.sin(ang);
            const cz = Math.cos(ang);
            const r0 = rInner * 0.86;
            const r1 = rTier + 0.06 * S;
            const r2 = (r1 + dropTargetR) * 0.54;
            const r3 = dropTargetR;
            const yMid = (tierPoolY + prevPoolY) * 0.52;
            const pts = [
                [ca * r0, tierPoolY - 0.02 * S, cz * r0],
                [ca * r1, bowlY + 0.02 * S, cz * r1],
                [ca * r2, yMid + 0.08 * S, cz * r2],
                [ca * r3, prevPoolY - 0.04 * S, cz * r3]
            ];
            const cascadeGeo = makeTaperedTube(
                pts,
                [0.055 * S, 0.068 * S, 0.052 * S, 0.062 * S],
                12, 8, { profile: 'round', capEnds: true }
            );
            animGroup.add(makeMesh(`syrup_cascade_t${t + 1}_${c + 1}`, cascadeGeo, matSyrup));

            const studAng = ang + Math.PI / 4;
            const stud = makeMesh(`tier_glow_gem_t${t + 1}_${c + 1}`, studGeo, matGlow);
            stud.position.set(Math.sin(studAng) * (rTier + 0.01 * S), bowlY + 0.02 * S, Math.cos(studAng) * (rTier + 0.01 * S));
            animGroup.add(stud);
        }

        prevPoolY = tierPoolY;
        prevPoolR = rInner * 0.74;
        if (tierFrac < 0) break;
    }
    studGeo.dispose();

    // 5. Spinning Swirl-Lollipop Crown Topper (Optional Engine Idle Spin)
    const crownSpinnerPivot = mountPivotAtLocal('crown_spinner_pivot', animGroup, [0, L.crownBaseY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });

    const swirlBaseGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.34 * S, -0.05 * S],
        [0.36 * S, 0.06 * S],
        [0.28 * S, 0.16 * S],
        [0.30 * S, 0.24 * S],
        [0.20 * S, 0.34 * S],
        [0.12 * S, 0.42 * S],
        [0, 0.46 * S]
    ], segRadial, null, 30);
    crownSpinnerPivot.add(markNamedPart(makeMesh('crown_whipped_swirl', swirlBaseGeo, matFrosting)));

    const stickGeo = makeLatheProfile([
        [0, 0.18 * S],
        [0.055 * S, 0.18 * S],
        [0.055 * S, 0.62 * S],
        [0, 0.62 * S]
    ], 12, null, 30);
    crownSpinnerPivot.add(makeMesh('crown_lollipop_stick', stickGeo, matWafer));

    const lolliPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        lolliPts.push([Math.cos(a) * L.rLolli, Math.sin(a) * L.rLolli]);
    }
    const lolliGeo = makeBeveledExtrude(lolliPts, 0.14 * S, 0.032 * S, { axis: 'z', bevelSegments: 2 });
    const lolliMesh = markNamedPart(makeMesh('crown_hero_lollipop', lolliGeo, matGlaze));
    lolliMesh.position.set(0, 0.46 * S + L.rLolli, 0);
    crownSpinnerPivot.add(lolliMesh);

    const swirlDecalMat = makeCanvasDecal('mat_cf_lolli_swirl', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frosting;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.glaze;
        ctx2d.lineWidth = 34;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let a = 0; a < Math.PI * 6.5; a += 0.1) {
            const rr = (a / (Math.PI * 6.5)) * (w * 0.43);
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (a === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trimB;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.06 });

    const decalDiam = L.rLolli * 1.72;
    mountSurfaceDecal('lollipop_swirl_front', lolliMesh, swirlDecalMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: crownSpinnerPivot
    });
    mountSurfaceDecal('lollipop_swirl_back', lolliMesh, swirlDecalMat, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: crownSpinnerPivot
    });

    const dropGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.3, scaleZ: 0.9, seed: 51 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const drop = makeMesh(`crown_star_drop_${i + 1}`, dropGeo, i % 2 === 0 ? matTrimB : matGlow);
        drop.position.set(Math.sin(ang) * 0.28 * S, 0.14 * S, Math.cos(ang) * 0.28 * S);
        crownSpinnerPivot.add(drop);
    }
    dropGeo.dispose();

    // 6. Hero Asymmetric Accents: Peppermint Lantern Post & Macaron Cluster (Clamped Inside Plinth)
    if (L.hasCandyArchAndLamp) {
        const rClamp = L.rPlinth - 0.30 * S;
        const lampAng = 0.72;
        const lx = Math.sin(lampAng) * rClamp;
        const lz = Math.cos(lampAng) * rClamp;

        const lampBaseGeo = makeLatheProfile([
            [0, L.plinthH - 0.02 * S],
            [0.20 * S, L.plinthH - 0.02 * S],
            [0.18 * S, L.plinthH + 0.14 * S],
            [0.11 * S, L.plinthH + 0.22 * S],
            [0, L.plinthH + 0.22 * S]
        ], 14, null, 34);
        animGroup.add(makeMesh('lamp_pedestal', lampBaseGeo, matBrass));

        const postH = 2.05 * S;
        const hookDirX = -Math.sin(lampAng);
        const hookDirZ = -Math.cos(lampAng);
        const canePts = [
            [lx, L.plinthH + 0.06 * S, lz],
            [lx, L.plinthH + postH * 0.52, lz],
            [lx, L.plinthH + postH * 0.92, lz],
            [lx + hookDirX * 0.16 * S, L.plinthH + postH + 0.14 * S, lz + hookDirZ * 0.16 * S],
            [lx + hookDirX * 0.38 * S, L.plinthH + postH + 0.06 * S, lz + hookDirZ * 0.38 * S],
            [lx + hookDirX * 0.44 * S, L.plinthH + postH - 0.12 * S, lz + hookDirZ * 0.44 * S]
        ];
        const caneGeo = makeTaperedTube(canePts, [0.075 * S, 0.068 * S, 0.062 * S, 0.056 * S, 0.052 * S, 0.045 * S], 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('peppermint_lamp_post', caneGeo, matFrosting)));

        const lampTipX = lx + hookDirX * 0.44 * S;
        const lampTipZ = lz + hookDirZ * 0.44 * S;
        const lampTipY = L.plinthH + postH - 0.12 * S;
        makeStrutBetween('lamp_chain_link', [lampTipX, lampTipY, lampTipZ], [lampTipX, lampTipY - 0.18 * S, lampTipZ], 0.016 * S, matBrass, {
            parent: animGroup, embed: 0.02 * S
        });

        const lanternY = lampTipY - 0.34 * S;
        const lanternCap = makeMesh('lamp_lantern_cap', makeLatheProfile([
            [0, lanternY + 0.11 * S],
            [0.20 * S, lanternY + 0.11 * S],
            [0.14 * S, lanternY + 0.21 * S],
            [0, lanternY + 0.23 * S]
        ], 12, null, 34), matBrass);
        const lanternCore = markNamedPart(makeMesh('lamp_sugar_lantern', makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.05 * S, 2, 2.4), matGlow));
        lanternCore.position.set(lampTipX, lanternY, lampTipZ);
        lanternCap.position.set(lampTipX, 0, lampTipZ);
        const lanternBot = makeMesh('lamp_lantern_base', makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 2, 2.5), matBrass);
        lanternBot.position.set(lampTipX, lanternY - 0.14 * S, lampTipZ);
        animGroup.add(lanternCap, lanternCore, lanternBot);

        // Asymmetric Macaron & Mini-Lollipop Cluster on Back-Left Plinth
        const macAng = -2.35;
        const mx = Math.sin(macAng) * (L.rPlinth - 0.34 * S);
        const mz = Math.cos(macAng) * (L.rPlinth - 0.34 * S);
        const macShellGeo = makeLatheProfile([
            [0, 0],
            [0.28 * S, 0],
            [0.31 * S, 0.05 * S],
            [0.26 * S, 0.11 * S],
            [0, 0.12 * S]
        ], 16, null, 32);
        const macBot = markNamedPart(makeMesh('macaron_bottom', macShellGeo, matTrimA));
        macBot.position.set(mx, L.plinthH - 0.01 * S, mz);
        const macCream = makeMesh('macaron_filling', makeLatheProfile([
            [0, L.plinthH + 0.10 * S],
            [0.29 * S, L.plinthH + 0.10 * S],
            [0.30 * S, L.plinthH + 0.16 * S],
            [0.28 * S, L.plinthH + 0.21 * S],
            [0, L.plinthH + 0.21 * S]
        ], 16, null, 30), matFrosting);
        macCream.position.set(mx, 0, mz);
        const macTop = makeMesh('macaron_top', macShellGeo, matTrimA);
        macTop.position.set(mx, L.plinthH + 0.20 * S, mz);
        animGroup.add(macBot, macCream, macTop);
        macShellGeo.dispose();

        const miniDiscGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.42, seed: 63 });
        for (const [idx, ox, oz, hStick, tiltZ] of [
            [1, -0.22 * S, 0.18 * S, 0.56 * S, 0.10],
            [2, 0.18 * S, -0.20 * S, 0.44 * S, -0.12]
        ]) {
            const sx = mx + ox;
            const sz = mz + oz;
            makeStrutBetween(`mini_lolli_stick_${idx}`, [sx, L.plinthH - 0.02 * S, sz], [sx + tiltZ * 0.28 * S, L.plinthH + hStick, sz], 0.024 * S, matWafer, {
                parent: animGroup, embed: 0.02 * S
            });
            const disc = makeMesh(`mini_lolli_head_${idx}`, miniDiscGeo, idx === 1 ? matTrimB : matGlaze);
            disc.position.set(sx + tiltZ * 0.28 * S, L.plinthH + hStick + 0.10 * S, sz);
            disc.rotation.set(0, macAng + idx * 0.6, tiltZ);
            animGroup.add(disc);
        }
        miniDiscGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rBasin + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', crownSpinnerPivot, [0, 0.46 * S + L.rLolli * 2.0 + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', animGroup, [0, L.topBowlY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthMesh, basinMesh], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_fountain_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.basinBaseY + L.basinH + L.crownTopY) * 0.5, 0],
        radius: L.rBasin * 0.58,
        height: Math.max(0.4 * S, L.crownTopY - (L.basinBaseY + L.basinH)),
        axis: 'y',
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
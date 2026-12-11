// Asset: monument_obelisk | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Sculpted 28m civic obelisk with stepped terrace, recessed portals, helical trim, asymmetric flank monuments, and uplighting.

export const meta = {
    id: 'monument_obelisk',
    name: 'Monumental Obelisk',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_monument'],
    sceneTags: ['landmark', 'monument', 'obelisk', 'tower', 'city', 'plaza', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_gold', options: ['limestone_gold', 'obsidian_cyan', 'red_granite_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Limestone Solar Obelisk', values: { colorway: 'limestone_gold', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Granite Spire', values: { colorway: 'red_granite_bronze', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Imperial Monolith', values: { colorway: 'limestone_gold', accentColor: '', spireRatio: 1.12, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Obsidian Night Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 5, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Basalt Column', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_plaza_fountain', 'city_triumphal_arch', 'city_asphalt_road', 'city_clock_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_gold', 'obsidian_cyan', 'red_granite_bronze'], 'limestone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 6, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_gold: { stone: '#EAE2D3', dark: '#525964', trim: '#D4A24C', cloth: '#C93B4B', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#363E4D', dark: '#222731', trim: '#B8C4D0', cloth: '#2F6FD6', glow: '#00E5FF' },
        red_granite_bronze: { stone: '#B97A66', dark: '#4B3835', trim: '#C68B49', cloth: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        stepW: 10.8 * S,
        stepH: 0.55 * S,
        plinthW: 9.4 * S,
        plinthH: 1.55 * S,
        pedestalW: 7.0 * S,
        pedestalH: 2.40 * S,
        shaftW: 4.25 * S,
        shaftH: 19.4 * S * spireRatio,
        shaftTaper: 0.54,
        capH: 4.30 * S * spireRatio,
        finialH: 0.72 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_obelisk_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.89, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_obelisk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matCloth = makeMat('mat_obelisk_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_obelisk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_obelisk_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_dark) matByName.mat_obelisk_dark.color.set(p.dark);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_banner) matByName.mat_obelisk_banner.color.set(p.cloth);
        if (matByName.mat_obelisk_beacon) {
            matByName.mat_obelisk_beacon.color.set(g);
            setDayEmissive(matByName.mat_obelisk_beacon, g, 0.32);
            setNightEmissive(matByName.mat_obelisk_beacon, g, 1.65);
        }
    });

    const grandStep = markNamedPart(makeMesh('obelisk_grand_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 2, L.smooth), matStone));
    grandStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(grandStep);

    const plinthBaseY = L.stepH - 0.04 * S;
    const plinth = markNamedPart(makeMesh('obelisk_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, L.smooth, 0.96), matDark));
    plinth.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = plinthBaseY + L.plinthH;
    const plinthCap = makeMesh('obelisk_plinth_cap', makeRoundedBox(L.plinthW - 0.32 * S, 0.24 * S, L.plinthW - 0.32 * S, 0.06 * S, 1, L.smooth), matTrim);
    plinthCap.position.set(0, plinthTopY + 0.08 * S, 0);
    animGroup.add(plinthCap);

    const pedestalBaseY = plinthTopY + 0.14 * S;
    const pedestal = markNamedPart(makeMesh('obelisk_pedestal_dado', makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.14 * S, 2, L.smooth, 0.90), matStone));
    pedestal.position.set(0, pedestalBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const pedestalTopY = pedestalBaseY + L.pedestalH;
    const pedestalCornice = markNamedPart(makeMesh('obelisk_pedestal_cornice', makeRoundedBox(L.pedestalW - 0.28 * S, 0.38 * S, L.pedestalW - 0.28 * S, 0.09 * S, 2, L.smooth), matTrim));
    pedestalCornice.position.set(0, pedestalTopY - 0.06 * S, 0);
    animGroup.add(pedestalCornice);

    const entryPortal = markNamedPart(makeMesh('obelisk_entry_portal', makeRecessedPanel(2.35 * S, 1.75 * S, 0.62 * S, 0.26 * S, 0.38 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, pedestalBaseY + 0.88 * S, L.pedestalW * 0.5 + 0.02 * S);
    animGroup.add(entryPortal);

    const rearNiche = markNamedPart(makeMesh('obelisk_rear_niche', makeRecessedPanel(2.10 * S, 1.55 * S, 0.52 * S, 0.24 * S, 0.32 * S, 0.05 * S, { upAxis: '-z' }), matDark));
    rearNiche.position.set(0, pedestalBaseY + 0.82 * S, -(L.pedestalW * 0.5 + 0.02 * S));
    animGroup.add(rearNiche);

    const stepFront1 = makeMesh('obelisk_front_step_1', makeRoundedBox(3.4 * S, 0.42 * S, 1.10 * S, 0.08 * S, 1, L.smooth), matStone);
    stepFront1.position.set(0, L.stepH + 0.18 * S, L.plinthW * 0.5 + 0.35 * S);
    const stepFront2 = makeMesh('obelisk_front_step_2', makeRoundedBox(2.9 * S, 0.42 * S, 0.82 * S, 0.08 * S, 1, L.smooth), matStone);
    stepFront2.position.set(0, L.stepH + 0.58 * S, L.plinthW * 0.5 + 0.16 * S);
    animGroup.add(stepFront1, stepFront2);

    const matPlaque = makeCanvasDecal('mat_obelisk_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: '#222731', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SOLARIS MONOLITH', w * 0.5, h * 0.56, w - 84);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('obelisk_plaque_front', pedestal, matPlaque, [2.55 * S, 0.72 * S], { face: '+z', offsetUV: [0, 0.72 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const matMedallion = makeCanvasDecal('mat_obelisk_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#222731', primaryColor: pal.trim, accentColor: glowHex });
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('obelisk_medallion_rear', pedestal, matMedallion, [1.05 * S, 1.05 * S], { face: '-z', shape: 'circle', offsetUV: [0, 0.74 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const shaftBaseY = pedestalTopY + 0.08 * S;
    const shaft = markNamedPart(makeMesh('obelisk_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, L.smooth, L.shaftTaper)), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const ribbonGeo = wrapRibbonOnSurface((y, t) => (L.shaftW * 0.55) * (1 - (1 - L.shaftTaper) * t) + 0.06 * S, shaftBaseY + 1.4 * S, shaftBaseY + L.shaftH - 1.4 * S, {
        turns: 1.25, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.025 * S
    });
    animGroup.add(markNamedPart(makeMesh('obelisk_helical_ribbon', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    const spireY = shaftBaseY + L.shaftH;
    const collarGeo = makeRoundedBox(L.shaftW * (L.shaftTaper + 0.12), 0.58 * S, L.shaftW * (L.shaftTaper + 0.12), 0.09 * S, 2, L.smooth);
    const shaftCollar = markNamedPart(makeMesh('obelisk_shaft_collar', collarGeo, matTrim));
    shaftCollar.position.set(0, spireY - 0.18 * S, 0);
    animGroup.add(shaftCollar);
    collarGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.shaftW * L.shaftTaper * 0.72, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', capGeo, matTrim));
    pyramidion.position.set(0, spireY + L.capH * 0.5 - 0.08 * S, 0);
    animGroup.add(pyramidion);
    capGeo.dispose();

    const finialBaseY = spireY + L.capH - 0.14 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, 0.18 * S], [0.10 * S, 0.42 * S], [0.16 * S, 0.54 * S], [0, L.finialH]
    ], 12);
    const finialStem = makeMesh('obelisk_finial_stem', finialGeo, matTrim);
    finialStem.position.set(0, finialBaseY, 0);
    animGroup.add(finialStem);
    finialGeo.dispose();

    const beacon = markNamedPart(makeMesh('obelisk_aviation_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false));
    beacon.position.set(0, finialBaseY + L.finialH + 0.12 * S, 0);
    animGroup.add(beacon);

    const crownFinGeo = makeRoundedBox(0.24 * S, 1.45 * S, 0.34 * S, 0.05 * S, 1, L.smooth, 0.65);
    const finOffset = L.shaftW * L.shaftTaper * 0.48;
    for (const [fi, fx, fz, fry] of [
        ['f', 0, finOffset, 0],
        ['b', 0, -finOffset, Math.PI],
        ['l', finOffset, 0, Math.PI * 0.5],
        ['r', -finOffset, 0, -Math.PI * 0.5]
    ]) {
        const fin = makeMesh(`obelisk_crown_fin_${fi}`, crownFinGeo, matTrim);
        fin.position.set(fx, spireY + 0.48 * S, fz);
        fin.rotation.y = fry;
        animGroup.add(fin);
    }
    crownFinGeo.dispose();

    const pilGeo = makeRoundedBox(0.56 * S, L.pedestalH - 0.22 * S, 0.56 * S, 0.08 * S, 1, L.smooth);
    const bolGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, L.smooth, 0.86);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`obelisk_corner_pilaster_${tag}`, pilGeo, matDark);
            pil.position.set(sx * (L.pedestalW * 0.45), pedestalBaseY + L.pedestalH * 0.5 - 0.06 * S, sz * (L.pedestalW * 0.45));
            animGroup.add(pil);

            makeStrutBetween(
                `obelisk_corner_buttress_${tag}`,
                [sx * (L.plinthW * 0.40), plinthTopY + 0.04 * S, sz * (L.plinthW * 0.40)],
                [sx * (L.pedestalW * 0.44), pedestalTopY - 0.42 * S, sz * (L.pedestalW * 0.44)],
                [0.24 * S, 0.18 * S],
                matDark,
                { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
            );

            const bol = makeMesh(`obelisk_plinth_bollard_${tag}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.44), plinthTopY + 0.46 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    const ribGeo = makeRoundedBox(0.32 * S, L.shaftH * 0.88, 0.24 * S, 0.05 * S, 1, L.smooth, L.shaftTaper);
    for (const [ri, rx, rz, ry] of [
        ['f', 0, L.shaftW * 0.40, 0],
        ['b', 0, -L.shaftW * 0.40, Math.PI],
        ['l', L.shaftW * 0.40, 0, Math.PI * 0.5],
        ['r', -L.shaftW * 0.40, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`obelisk_shaft_rib_${ri}`, ribGeo, matDark);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.46, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, L.smooth);
    for (let bi = 1; bi <= L.tierSegments; bi++) {
        const t = bi / (L.tierSegments + 1);
        const bw = L.shaftW * (1 - (1 - L.shaftTaper) * t) + 0.24 * S;
        const band = makeMesh(`obelisk_tier_band_${bi}`, bandGeo, matTrim);
        band.scale.set(bw, 1, bw);
        band.position.set(0, shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const slitGeo = makeRoundedBox(0.38 * S, 1.05 * S, 0.14 * S, 0.04 * S, 1, L.smooth);
    for (let wi = 0; wi < 3; wi++) {
        const frac = 0.22 + wi * 0.26;
        const wy = shaftBaseY + L.shaftH * frac;
        const wd = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * frac) + 0.04 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`obelisk_shaft_slit_${wi + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, wy, sz * wd);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    const mastGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.10 * S, 0.45 * S], [0.06 * S, 4.4 * S], [0, 4.55 * S]], 10);
    const standardMast = markNamedPart(makeMesh('obelisk_standard_mast', mastGeo, matTrim));
    placeOnPlinth(standardMast, plinth, { xRatio: -0.84, zRatio: 0.22, margin: 0.22 * S, embed: 0.05 * S });
    animGroup.add(standardMast);
    mastGeo.dispose();

    const mastTopY = standardMast.position.y + 4.35 * S;
    const crossArm = makeMesh('obelisk_standard_crossarm', makeRoundedBox(1.15 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, L.smooth), matTrim);
    crossArm.position.set(standardMast.position.x - 0.52 * S, mastTopY - 0.35 * S, standardMast.position.z);
    animGroup.add(crossArm);

    const bannerGeo = makeSubdividedSheet(0.88 * S, 2.25 * S, 0.04 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.14 * S, pleatAmp: 0.04 * S, pleatCount: 2, centered: false
    });
    const standardBanner = markNamedPart(makeMesh('obelisk_standard_banner', bannerGeo, matCloth));
    standardBanner.position.set(standardMast.position.x - 0.52 * S, mastTopY - 0.38 * S, standardMast.position.z);
    animGroup.add(standardBanner);
    bannerGeo.dispose();

    const steleGeo = makeRoundedBox(0.92 * S, 1.65 * S, 0.58 * S, 0.08 * S, 1, L.smooth, 0.86);
    const sundialStele = markNamedPart(makeMesh('obelisk_dedication_stele', steleGeo, matStone));
    placeOnPlinth(sundialStele, plinth, { xRatio: 0.84, zRatio: 0.26, margin: 0.24 * S, embed: 0.05 * S });
    animGroup.add(sundialStele);
    steleGeo.dispose();

    const discGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S], [0, 0.09 * S]], 12);
    const sundialDisc = makeMesh('obelisk_sundial_disc', discGeo, matTrim);
    sundialDisc.position.set(sundialStele.position.x, sundialStele.position.y + 0.88 * S, sundialStele.position.z);
    sundialDisc.rotation.x = 0.32;
    animGroup.add(sundialDisc);
    discGeo.dispose();

    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.56 * S, 0.82 * S, 0.56 * S, 0.08 * S, 1, L.smooth, 0.88);
        const headGeo = makeRoundedBox(0.44 * S, 0.28 * S, 0.44 * S, 0.05 * S, 1, L.smooth);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        const domeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        for (const [fx, fz] of [[-0.82, 0.82], [0.82, 0.82], [-0.82, -0.82], [0.82, -0.82]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`obelisk_flood_post_${tag}`, postGeo, matDark);
            placeOnPlinth(post, grandStep, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);

            const head = makeMesh(`obelisk_flood_head_${tag}`, headGeo, matTrim);
            head.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(head);

            const lens = makeMesh(`obelisk_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.64 * S, post.position.z);
            animGroup.add(lens);

            const visor = makeMesh(`obelisk_flood_glass_${tag}`, domeGeo, matGlass, false);
            visor.position.set(post.position.x, post.position.y + 0.60 * S, post.position.z);
            animGroup.add(visor);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
        domeGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.pedestalW * 0.5 + 0.60 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, pedestalBaseY + 1.55 * S, L.pedestalW * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + L.finialH + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([grandStep, plinth, pedestal], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, pyramidion], { name: 'col_obelisk_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
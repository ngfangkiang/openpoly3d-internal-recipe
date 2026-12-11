// Asset: modular_crystal_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Arcane Crystal Archway | 3-Tier Masonry + Faceted Crystal Clusters + Walk-Through Colliders
export const meta = {
    id: 'modular_crystal_archway',
    name: 'Modular Crystal Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_archway', 'tiling_wall', 'crystal_light_source'],
    sceneTags: ['dungeon', 'crystal', 'archway', 'modular', 'arcane', 'fantasy', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_vault', options: ['amethyst_vault', 'aether_quartz', 'emerald_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.07 },
        crystalGrowth: { type: 'select', group: 'structure', default: 'cluster', options: ['minimal', 'cluster', 'overgrown'] },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Vault Arch', values: { colorway: 'amethyst_vault', accentColor: '', wallHeight: 3.0, archSpan: 1.12, crystalGrowth: 'cluster', hasRuneBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Crystal Arch', values: { colorway: 'amethyst_vault', accentColor: '', wallHeight: 2.6, archSpan: 0.96, crystalGrowth: 'minimal', hasRuneBrazier: false, nightMode: false } },
        grand_max: { label: 'Grand Aether Portal', values: { colorway: 'aether_quartz', accentColor: '', wallHeight: 3.4, archSpan: 1.24, crystalGrowth: 'overgrown', hasRuneBrazier: true, nightMode: false } },
        night_or_state: { label: 'Glowing Night Sanctum', values: { colorway: 'amethyst_vault', accentColor: '#00E5FF', wallHeight: 3.0, archSpan: 1.12, crystalGrowth: 'overgrown', hasRuneBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Cavern Arch', values: { colorway: 'emerald_cavern', accentColor: '#3FB950', wallHeight: 3.2, archSpan: 1.03, crystalGrowth: 'cluster', hasRuneBrazier: false, nightMode: false } }
    },
    relatedAssets: ['modular_crystal_wall', 'modular_crystal_corner_pillar', 'crystal_brazier_pedestal', 'arcane_rune_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_vault', 'aether_quartz', 'emerald_cavern'], 'amethyst_vault');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.24, 1.12);
    const crystalGrowth = pick(options.crystalGrowth, ['minimal', 'cluster', 'overgrown'], 'cluster');
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, crystalGrowth, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_vault: { stone: '#636B7A', trim: '#474E5C', brass: '#D4A24C', crystal: '#8E5CE6', core: '#C87CFF' },
        aether_quartz: { stone: '#7C8694', trim: '#586270', brass: '#D9B25F', crystal: '#4CC9F0', core: '#00E5FF' },
        emerald_cavern: { stone: '#586660', trim: '#3E4A45', brass: '#C69749', crystal: '#2EB872', core: '#52F29D' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_vault;
    const coreHex = resolveHex(accentColor, pal.core);

    const corniceH = 0.20;
    const archHalfW = archSpan * 0.5;
    const sidePierW = (2.0 - archSpan) * 0.5;
    const archRise = clamp(archHalfW * 0.72, 0.34, 0.46, 0.40);
    const wallTopY = wallHeight - corniceH;
    const headerClear = clamp(wallHeight * 0.095, 0.24, 0.36, 0.28);
    const archApexY = wallTopY - headerClear;
    const archSpringY = archApexY - archRise;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH,
        wallTopY,
        archSpan,
        archHalfW,
        sidePierW,
        archRise,
        archApexY,
        archSpringY,
        pilasterW: 0.11,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_crystal_body', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.13,
        metalness: 0.18,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.10,
        emissive: pal.crystal,
        emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: pal.crystal,
        dayEmissiveIntensity: 0.04,
        nightEmissive: pal.crystal,
        nightEmissiveIntensity: 0.18
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRuneDecal = makeCanvasDecal('mat_arch_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            primaryColor: pal.brass,
            accentColor: coreHex,
            transparentBg: true
        });
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 256,
        roughness: 0.34,
        metalness: 0.22,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_vault;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_body, p.crystal, 0.04);
            setNightEmissive(matByName.mat_crystal_body, p.crystal, 0.18);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(c);
            setDayEmissive(matByName.mat_crystal_core, c, 0.38);
            setNightEmissive(matByName.mat_crystal_core, c, 1.55);
        }
        if (matByName.mat_arch_rune_decal) {
            setDayEmissive(matByName.mat_arch_rune_decal, c, 0.18);
            setNightEmissive(matByName.mat_arch_rune_decal, c, 0.95);
        }
    });

    const makeCrystalGeo = (rBase, h) => {
        const geo = makeLatheProfile([
            [0, 0],
            [rBase, h * 0.04],
            [rBase * 0.84, h * 0.72],
            [0, h]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(geo), 0.22);
    };

    const evalArchCurve = (u) => {
        const t = Math.abs(u);
        const x = u * L.archHalfW;
        const y = L.archSpringY + L.archRise * Math.pow(1 - t * t, 0.72);
        return [x, y];
    };

    const pierGeo = makeRoundedBox(L.sidePierW, L.wallTopY, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smoothness);
    const pilasterH = L.archSpringY - L.dadoH + 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.048, 0.012, 1, L.smoothness));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, 0.11, L.wallD + 0.072, 0.010, 1, L.smoothness));
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.048, 0.12, L.wallD + 0.084, 0.012, 1, L.smoothness));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.022, 0.042, L.wallD + 0.062, 0.008, 1, 2.8));

    const leftColNodes = [];
    const rightColNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pilasterX = sgn * (L.archHalfW + L.pilasterW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.wallTopY * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + pilasterH * 0.5 - 0.02, 0);
        animGroup.add(pilaster);

        const plinth = makeMesh(`arch_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(pilasterX, L.dadoH + 0.045, 0);
        animGroup.add(plinth);

        const capital = markNamedPart(makeMesh(`arch_capital_${tag}`, capitalGeo, matTrim));
        capital.position.set(pilasterX, L.archSpringY + 0.02, 0);
        animGroup.add(capital);

        const brassCollar = makeMesh(`brass_collar_${tag}`, collarGeo, matBrass);
        brassCollar.position.set(pilasterX, L.archSpringY - 0.065, 0);
        animGroup.add(brassCollar);

        mountSurfaceDecal(`decal_rune_front_${tag}`, dado, matRuneDecal, [0.18, 0.18], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal(`decal_rune_back_${tag}`, dado, matRuneDecal, [0.18, 0.18], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        if (sgn > 0) leftColNodes.push(pier, dado);
        else rightColNodes.push(pier, dado);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    plinthGeo.dispose();
    capitalGeo.dispose();
    collarGeo.dispose();

    const spandrelTopLocal = L.wallTopY - L.archSpringY;
    const spandrelPts = [
        [-L.archHalfW, spandrelTopLocal],
        [-L.archHalfW, 0]
    ];
    for (let i = 1; i <= 9; i++) {
        const u = -1 + (2 * i) / 10;
        const [ax, ay] = evalArchCurve(u);
        spandrelPts.push([ax, ay - L.archSpringY]);
    }
    spandrelPts.push([L.archHalfW, 0], [L.archHalfW, spandrelTopLocal]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.004, { axis: 'z', cornerRadius: 0.004 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, L.archSpringY, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.044, 0.028, 0.008, 1, 2.8));
    for (const [zTag, zSgn] of [['front', 1], ['back', -1]]) {
        const band = makeMesh(`cornice_band_${zTag}`, corniceBandGeo, matBrass);
        band.position.set(0, L.wallH - L.corniceH + 0.028, zSgn * (L.wallD * 0.5 + 0.042));
        animGroup.add(band);
    }
    corniceBandGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.11, L.wallD + 0.064, 0.012, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let vi = 0; vi < 3; vi++) {
            const u0 = sgn * (0.86 - vi * 0.27);
            const u1 = sgn * (0.72 - vi * 0.27);
            const [x0, y0] = evalArchCurve(u0);
            const [x1, y1] = evalArchCurve(u1);
            const vx = (x0 + x1) * 0.5;
            const vy = (y0 + y1) * 0.5 + 0.022;
            const slopeAng = Math.atan2(y1 - y0, x1 - x0);
            const voussoir = makeMesh(`arch_voussoir_${tag}${vi + 1}`, voussoirGeo, matTrim);
            voussoir.position.set(vx, vy, 0);
            voussoir.rotation.z = slopeAng;
            animGroup.add(voussoir);
        }
    }
    voussoirGeo.dispose();

    const keystoneFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.13], [0.12, 0.13], [0.085, -0.12], [-0.085, -0.12]],
        L.wallD + 0.082, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystoneFrame = markNamedPart(makeMesh('arch_keystone_frame', keystoneFrameGeo, matBrass));
    keystoneFrame.position.set(0, L.archApexY + 0.04, 0);
    animGroup.add(keystoneFrame);
    keystoneFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archApexY + 0.03, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const keystoneCrystalGeo = makeCrystalGeo(0.068, 0.22);
    const keystoneCrystal = markNamedPart(makeMesh('crystal_keystone_core', keystoneCrystalGeo, matCore));
    keystoneCrystal.position.set(0, -0.11, 0);
    corePivot.add(keystoneCrystal);
    keystoneCrystalGeo.dispose();

    const ashlarW = Math.min(0.20, L.sidePierW * 0.58);
    const ashlarGeo = makeRoundedBox(ashlarW, 0.12, 0.024, 0.008, 1, 2.5);
    const ashlarX = L.archHalfW + L.sidePierW * 0.52;
    const ashlarSpecs = [
        [-ashlarX, L.dadoH + 0.44, L.wallD * 0.5 + 0.006],
        [ashlarX, L.dadoH + 0.86, L.wallD * 0.5 + 0.006],
        [-ashlarX, L.dadoH + 1.02, -(L.wallD * 0.5 + 0.006)],
        [ashlarX, L.dadoH + 0.52, -(L.wallD * 0.5 + 0.006)]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const baseCrystalGeo = makeCrystalGeo(0.062, 0.34);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const baseX = sgn * (L.archHalfW + Math.min(0.16, L.sidePierW * 0.42));
        const shard = markNamedPart(makeMesh(`crystal_base_${tag}`, baseCrystalGeo, matCrystal));
        shard.position.set(baseX, L.dadoH - 0.03, L.wallD * 0.5 + 0.008);
        shard.rotation.set(0.18, 0, sgn * 0.24);
        animGroup.add(shard);
    }
    baseCrystalGeo.dispose();

    if (crystalGrowth === 'cluster' || crystalGrowth === 'overgrown') {
        const midCrystalGeo = makeCrystalGeo(0.056, 0.30);
        const shoulderCrystalGeo = makeCrystalGeo(0.052, 0.28);
        const crownSideGeo = makeCrystalGeo(0.044, 0.22);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pierCrysX = sgn * (L.archHalfW + Math.min(0.17, L.sidePierW * 0.44));

            const midFront = makeMesh(`crystal_mid_front_${tag}`, midCrystalGeo, matCrystal);
            midFront.position.set(pierCrysX, L.dadoH - 0.02, L.wallD * 0.5 + 0.015);
            midFront.rotation.set(0.32, sgn * 0.25, sgn * 0.14);
            animGroup.add(midFront);

            const midBack = makeMesh(`crystal_mid_back_${tag}`, midCrystalGeo, matCrystal);
            midBack.position.set(pierCrysX, L.dadoH - 0.02, -(L.wallD * 0.5 + 0.012));
            midBack.rotation.set(-0.24, -sgn * 0.2, sgn * 0.22);
            animGroup.add(midBack);

            const shFront = makeMesh(`crystal_shoulder_front_${tag}`, shoulderCrystalGeo, matCrystal);
            shFront.position.set(sgn * (L.archHalfW + 0.06), L.archSpringY + 0.02, L.wallD * 0.5 + 0.012);
            shFront.rotation.set(0.22, 0, sgn * 0.34);
            animGroup.add(shFront);

            const shBack = makeMesh(`crystal_shoulder_back_${tag}`, shoulderCrystalGeo, matCrystal);
            shBack.position.set(sgn * (L.archHalfW + 0.06), L.archSpringY + 0.02, -(L.wallD * 0.5 + 0.012));
            shBack.rotation.set(-0.22, 0, sgn * 0.34);
            animGroup.add(shBack);

            const crownShard = makeMesh(`crystal_crown_${tag}`, crownSideGeo, matCore);
            crownShard.position.set(sgn * 0.11, L.archApexY + 0.02, L.wallD * 0.5 + 0.018);
            crownShard.rotation.set(0.18, 0, -sgn * 0.32);
            animGroup.add(crownShard);
        }
        midCrystalGeo.dispose();
        shoulderCrystalGeo.dispose();
        crownSideGeo.dispose();
    }

    if (crystalGrowth === 'overgrown') {
        const geodeGeo = makeCrystalGeo(0.048, 0.24);
        const crestGeo = makeCrystalGeo(0.058, 0.32);
        const veinGeo = makeCrystalGeo(0.036, 0.20);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const geodeX = sgn * (L.archHalfW + 0.08);
            const g1 = makeMesh(`crystal_geode_front_${tag}`, geodeGeo, matCore);
            g1.position.set(geodeX, 0.02, L.wallD * 0.5 + 0.024);
            g1.rotation.set(0.26, 0, sgn * 0.28);
            animGroup.add(g1);

            const g2 = makeMesh(`crystal_geode_back_${tag}`, geodeGeo, matCrystal);
            g2.position.set(geodeX, 0.02, -(L.wallD * 0.5 + 0.022));
            g2.rotation.set(-0.26, 0, sgn * 0.28);
            animGroup.add(g2);

            const cOuter = makeMesh(`crystal_crest_outer_${tag}`, crestGeo, matCrystal);
            cOuter.position.set(sgn * 0.68, L.wallH - 0.03, 0.02);
            cOuter.rotation.set(0.10, 0, sgn * 0.22);
            animGroup.add(cOuter);

            const cInner = makeMesh(`crystal_crest_inner_${tag}`, geodeGeo, matCore);
            cInner.position.set(sgn * 0.34, L.wallH - 0.03, -0.02);
            cInner.rotation.set(-0.12, 0, sgn * 0.16);
            animGroup.add(cInner);

            const vein = makeMesh(`crystal_vein_${tag}`, veinGeo, matCrystal);
            vein.position.set(sgn * (L.archHalfW * 0.56), L.archApexY - 0.02, L.wallD * 0.5 + 0.008);
            vein.rotation.set(0.24, 0, sgn * 0.42);
            animGroup.add(vein);
        }
        geodeGeo.dispose();
        crestGeo.dispose();
        veinGeo.dispose();
    }

    if (hasRuneBrazier) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.14, 0.13, 0.010, 1, 2.6));
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.048, 0.015], [0.068, 0.075], [0.056, 0.092], [0, 0.072]
        ], 6));
        const brazierCoreGeo = makeCrystalGeo(0.046, 0.17);
        const capRingGeo = new THREE.TorusGeometry(0.054, 0.009, 6, 6);
        const sconceY = clamp(L.archSpringY - 0.36, 1.32, 1.88, 1.62);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.archHalfW + Math.min(0.19, L.sidePierW * 0.48));
            const sz = L.wallD * 0.5 + 0.052;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matBrass));
            bracket.position.set(sx, sconceY, sz);
            animGroup.add(bracket);

            const cup = makeMesh(`brazier_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sconceY + 0.04, sz + 0.042);
            animGroup.add(cup);

            const gem = markNamedPart(makeMesh(`brazier_crystal_${tag}`, brazierCoreGeo, matCore, false));
            gem.position.set(sx, sconceY + 0.088, sz + 0.042);
            animGroup.add(gem);

            const capRing = makeMesh(`brazier_ring_${tag}`, capRingGeo, matBrass);
            capRing.position.set(sx, sconceY + 0.132, sz + 0.042);
            capRing.rotation.x = Math.PI * 0.5;
            animGroup.add(capRing);
        }
        bracketGeo.dispose();
        cupGeo.dispose();
        brazierCoreGeo.dispose();
        capRingGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(leftColNodes, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColNodes, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
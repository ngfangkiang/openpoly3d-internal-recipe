// Asset: decorated_arch_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked ornate walk-through architectural arch frame with 3-tier facade,
// sculpted voussoirs, optional brass lantern sconces, and heraldic crest medallion.

export const meta = {
    id: 'decorated_arch_frame',
    name: 'Decorated Arch Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['arch', 'frame', 'decorated', 'modular', 'royal', 'building', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_limestone', options: ['royal_limestone', 'obsidian_gilded', 'rose_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'pointed_gothic', options: ['semicircular', 'pointed_gothic', 'trefoil_ornate'] },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        hasCrestMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Gothic Arch',
            values: { colorway: 'royal_limestone', accentColor: '', wallHeight: 3.0, archStyle: 'pointed_gothic', hasLanternSconces: true, hasCrestMedallion: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Round Arch',
            values: { colorway: 'royal_limestone', accentColor: '', wallHeight: 2.6, archStyle: 'semicircular', hasLanternSconces: false, hasCrestMedallion: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Obsidian Trefoil',
            values: { colorway: 'obsidian_gilded', accentColor: '#F2C14E', wallHeight: 3.4, archStyle: 'trefoil_ornate', hasLanternSconces: true, hasCrestMedallion: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Hallway Arch',
            values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', wallHeight: 3.0, archStyle: 'pointed_gothic', hasLanternSconces: true, hasCrestMedallion: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rose Marble Crest Arch',
            values: { colorway: 'rose_marble', accentColor: '#38BDF8', wallHeight: 3.2, archStyle: 'semicircular', hasLanternSconces: false, hasCrestMedallion: true, nightMode: false }
        }
    },
    relatedAssets: ['decorated_wall_panel', 'ornate_corner_pillar', 'gilded_double_doorway', 'balustrade_balcony_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_limestone', 'obsidian_gilded', 'rose_marble'], 'royal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['semicircular', 'pointed_gothic', 'trefoil_ornate'], 'pointed_gothic');
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const hasCrestMedallion = options.hasCrestMedallion !== undefined ? Boolean(options.hasCrestMedallion) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, hasLanternSconces, hasCrestMedallion, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_limestone: {
            stone: '#DDD2BE',
            trim: '#B8A88E',
            carved: '#CFC2AA',
            brass: '#D4A24C',
            iron: '#3E4550',
            glass: '#A6DDF5',
            glow: '#FF9E2C',
            crestBg: '#3B2F4A'
        },
        obsidian_gilded: {
            stone: '#3D424D',
            trim: '#2A2E37',
            carved: '#4C5260',
            brass: '#E2B455',
            iron: '#242830',
            glass: '#8ECAE6',
            glow: '#FF9E2C',
            crestBg: '#1E222B'
        },
        rose_marble: {
            stone: '#DEC7C2',
            trim: '#B69690',
            carved: '#CCAFA8',
            brass: '#CFA052',
            iron: '#4A4349',
            glass: '#B8E3FA',
            glow: '#38BDF8',
            crestBg: '#5C374C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archRise = archStyle === 'pointed_gothic' ? 0.66 : (archStyle === 'trefoil_ornate' ? 0.62 : 0.56);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        archSpan: 1.12,
        archHalfSpan: 0.56,
        springY: wallHeight * 0.51,
        archRise,
        archTopY: wallHeight * 0.51 + archRise,
        dadoH: 0.42,
        corniceH: 0.24,
        sidePierW: 0.44,
        rCol: 0.068,
        rCrest: 0.125,
        rLantern: 0.062,
        rRosette: 0.082
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matCarved = makeMat('mat_arch_carved', 'secondary_trim', {
        color: pal.carved,
        roughness: 0.78,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: glowHex,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.44,
        metalness: 0.24,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_carved) matByName.mat_arch_carved.color.set(p.carved);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_glass) matByName.mat_arch_glass.color.set(p.glass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.30);
            setNightEmissive(matByName.mat_arch_glow, g, 1.65);
        }
        if (matByName.mat_arch_crest_decal) {
            setNightEmissive(matByName.mat_arch_crest_decal, g, 0.35);
        }
    });

    const evalArchCurve = (t) => {
        const hs = L.archHalfSpan;
        const rise = L.archRise;
        if (archStyle === 'pointed_gothic') {
            if (t <= 0.5) {
                const u = t * 2.0;
                const a = u * Math.PI * 0.5;
                return [hs * Math.cos(a), rise * Math.pow(Math.sin(a), 0.78)];
            }
            const u = (1.0 - t) * 2.0;
            const a = u * Math.PI * 0.5;
            return [-hs * Math.cos(a), rise * Math.pow(Math.sin(a), 0.78)];
        }
        const ang = t * Math.PI;
        if (archStyle === 'trefoil_ornate') {
            const c1 = Math.exp(-Math.pow((ang - Math.PI / 3.0) / 0.17, 2.0));
            const c2 = Math.exp(-Math.pow((ang - (2.0 * Math.PI) / 3.0) / 0.17, 2.0));
            const pinch = 1.0 - 0.11 * (c1 + c2);
            return [Math.cos(ang) * hs * pinch, Math.sin(ang) * rise * pinch];
        }
        return [Math.cos(ang) * hs, Math.sin(ang) * rise];
    };

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const plinthGeo = makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.056, 0.014, 1, smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, 0.072, L.wallD + 0.076, 0.014, 1, smooth));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.020, 0.036, L.wallD + 0.044, 0.008, 1, 2.6));
    const nicheGeo = makeRecessedPanel(0.24, 0.68, 0.068, 0.036, 0.044, 0.008);

    const colH = L.springY - L.dadoH;
    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.32, 0],
        [L.rCol * 1.32, 0.04],
        [L.rCol * 1.16, 0.075],
        [L.rCol * 1.02, 0.11],
        [L.rCol * 0.96, colH * 0.52],
        [L.rCol * 0.88, colH - 0.15],
        [L.rCol * 1.12, colH - 0.11],
        [L.rCol * 1.02, colH - 0.075],
        [L.rCol * 1.28, colH - 0.035],
        [L.rCol * 1.36, colH],
        [0, colH]
    ], 14);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.9, 0.056, L.wallD + 0.088, 0.010, 1, smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.5, 0.028, L.wallD + 0.072, 0.006, 1, 2.6));

    const pierMeshesL = [];
    const pierMeshesR = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        (sgn > 0 ? pierMeshesL : pierMeshesR).push(pier);

        const plinth = makeMesh(`arch_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(plinth);
        (sgn > 0 ? pierMeshesL : pierMeshesR).push(plinth);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matCarved);
        dadoCap.position.set(pierX - sgn * 0.006, L.dadoH + 0.028, 0);
        animGroup.add(dadoCap);

        const brassBand = makeMesh(`arch_pier_band_${tag}`, bandGeo, matBrass);
        brassBand.position.set(pierX - sgn * 0.006, L.springY - 0.14, 0);
        animGroup.add(brassBand);

        const colX = sgn * (L.archHalfSpan + L.rCol * 0.85);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`arch_pilaster_${zTag}${tag}`, colLatheGeo, matCarved));
            col.position.set(colX, L.dadoH, zSgn * (L.wallD * 0.5 - 0.022));
            animGroup.add(col);

            const niche = makeMesh(`arch_pier_niche_${zTag}${tag}`, nicheGeo, matTrim);
            niche.position.set(sgn * 0.81, L.dadoH + colH * 0.52, zSgn * (L.wallD * 0.5 + 0.012));
            if (zSgn < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);
        }

        const abacus = markNamedPart(makeMesh(`arch_capital_${tag}`, abacusGeo, matTrim));
        abacus.position.set(colX, L.springY + 0.028, 0);
        animGroup.add(abacus);

        const brassCollar = makeMesh(`arch_capital_collar_${tag}`, collarGeo, matBrass);
        brassCollar.position.set(colX, L.springY - 0.024, 0);
        animGroup.add(brassCollar);
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    dadoCapGeo.dispose();
    bandGeo.dispose();
    nicheGeo.dispose();
    colLatheGeo.dispose();
    abacusGeo.dispose();
    collarGeo.dispose();

    const spandrelTopY = pierH;
    const spandrelPts = [
        [-L.archHalfSpan - 0.014, L.springY],
        [-L.archHalfSpan - 0.014, spandrelTopY],
        [L.archHalfSpan + 0.014, spandrelTopY],
        [L.archHalfSpan + 0.014, L.springY]
    ];
    const archSteps = 22;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const [ax, ay] = evalArchCurve(t);
        spandrelPts.push([ax, L.springY + ay]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.008, {
        axis: 'z',
        bevelSegments: 2,
        creaseDeg: 45
    });
    const spandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const voussoirCount = 11;
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.064, -0.048],
        [0.064, -0.048],
        [0.082, 0.072],
        [-0.082, 0.072]
    ], L.wallD + 0.046, 0.009, { axis: 'z', cornerRadius: 0.008 }));

    for (let i = 0; i < voussoirCount; i++) {
        if (i === 5) continue;
        const t = (i + 0.5) / voussoirCount;
        const tPrev = Math.max(0, t - 0.02);
        const tNext = Math.min(1, t + 0.02);
        const [px, py] = evalArchCurve(t);
        const [x0, y0] = evalArchCurve(tPrev);
        const [x1, y1] = evalArchCurve(tNext);
        const tx = x1 - x0;
        const ty = y1 - y0;
        const rotZ = Math.atan2(ty, tx) + Math.PI;
        const nx = -ty;
        const ny = tx;
        const nLen = Math.hypot(nx, ny) || 1;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matCarved : matTrim);
        vMesh.position.set(px + (nx / nLen) * 0.038, L.springY + py + (ny / nLen) * 0.038, 0);
        vMesh.rotation.z = rotZ;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088, -0.115],
        [0.088, -0.115],
        [0.128, 0.135],
        [-0.128, 0.135]
    ], L.wallD + 0.084, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matCarved));
    keystone.position.set(0, L.archTopY + 0.048, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const zSgn of [-1, 1]) {
        const boss = makeMesh(`keystone_boss_${zSgn > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
        boss.position.set(0, L.archTopY + 0.048, zSgn * (L.wallD * 0.5 + 0.048));
        boss.scale.set(0.95, 1.35, 0.55);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const spandrelOrnY = Math.min(L.archTopY - 0.04, spandrelTopY - 0.15);
    if (archStyle === 'trefoil_ornate') {
        const rosetteGeo = new THREE.TorusGeometry(L.rRosette, 0.015, 8, 16);
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        for (const sgn of [-1, 1]) {
            for (const zSgn of [-1, 1]) {
                const tag = `${zSgn > 0 ? 'f' : 'b'}_${sgn > 0 ? 'l' : 'r'}`;
                const ros = makeMesh(`spandrel_rosette_${tag}`, rosetteGeo, matBrass);
                ros.position.set(sgn * 0.42, spandrelOrnY, zSgn * (L.wallD * 0.5 - 0.002));
                const gem = makeMesh(`spandrel_gem_${tag}`, gemGeo, matGlow, false);
                gem.position.set(sgn * 0.42, spandrelOrnY, zSgn * (L.wallD * 0.5 + 0.004));
                gem.scale.set(1, 1, 0.48);
                animGroup.add(ros, gem);
            }
        }
        rosetteGeo.dispose();
        gemGeo.dispose();
    } else if (archStyle === 'pointed_gothic') {
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016],
            [0.068, -0.016],
            [0.074, 0.0],
            [0.056, 0.018],
            [0, 0.018]
        ], 10));
        for (const sgn of [-1, 1]) {
            for (const zSgn of [-1, 1]) {
                const med = makeMesh(`spandrel_medallion_${zSgn > 0 ? 'f' : 'b'}_${sgn > 0 ? 'l' : 'r'}`, medGeo, matTrim);
                med.position.set(sgn * 0.44, spandrelOrnY, zSgn * (L.wallD * 0.5 - 0.002));
                med.rotation.x = Math.PI * 0.5;
                animGroup.add(med);
            }
        }
        medGeo.dispose();
    }

    const architrave = markNamedPart(makeMesh(
        'arch_entablature',
        makeRoundedBox(L.wallW - 0.008, 0.088, L.wallD + 0.064, 0.012, 1, smooth),
        matCarved
    ));
    architrave.position.set(0, pierH + 0.044, 0);
    animGroup.add(architrave);

    const corniceCrown = markNamedPart(makeMesh(
        'arch_cornice_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.116, L.wallD + 0.128, 0.016, 1, smooth)),
        matTrim
    ));
    corniceCrown.position.set(0, L.wallH - 0.078, 0);
    animGroup.add(corniceCrown);

    const crestRail = makeMesh(
        'arch_top_rail',
        makeRoundedBox(L.wallW - 0.04, 0.036, L.wallD + 0.04, 0.010, 1, smooth),
        matBrass
    );
    crestRail.position.set(0, L.wallH - 0.018, 0);
    animGroup.add(crestRail);

    const dentilGeo = makeRoundedBox(0.095, 0.052, 0.036, 0.006, 1, 2.6);
    const dentilCount = 7;
    for (let i = 0; i < dentilCount; i++) {
        const dx = -0.82 + (i / (dentilCount - 1)) * 1.64;
        for (const zSgn of [-1, 1]) {
            const dentil = makeMesh(`cornice_dentil_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matBrass);
            dentil.position.set(dx, pierH + 0.098, zSgn * (L.wallD * 0.5 + 0.046));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    if (hasCrestMedallion) {
        const crestY = L.wallH - 0.12;
        const frameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022],
            [L.rCrest * 1.18, -0.022],
            [L.rCrest * 1.24, 0.0],
            [L.rCrest * 1.12, 0.024],
            [0, 0.024]
        ], 18));
        const discGeo = makeLatheProfile([
            [0, -0.012],
            [L.rCrest * 0.96, -0.012],
            [L.rCrest * 0.96, 0.016],
            [0, 0.016]
        ], 18);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const frame = markNamedPart(makeMesh(`crest_frame_${zTag}`, frameGeo, matBrass));
            frame.position.set(0, crestY, zSgn * (L.wallD * 0.5 + 0.068));
            frame.rotation.x = Math.PI * 0.5;
            animGroup.add(frame);

            const disc = makeMesh(`crest_disc_${zTag}`, discGeo, matIron);
            disc.position.set(0, crestY, zSgn * (L.wallD * 0.5 + 0.080));
            disc.rotation.x = Math.PI * 0.5;
            animGroup.add(disc);

            mountSurfaceDecal(`crest_emblem_${zTag}`, disc, matCrestDecal, [L.rCrest * 1.72, L.rCrest * 1.72], {
                face: zSgn > 0 ? '+z' : '-z',
                shape: 'circle',
                surfaceOffset: 0.005,
                conformToSurface: false
            });
        }
        frameGeo.dispose();
        discGeo.dispose();
    }

    if (hasLanternSconces) {
        const sconceY = Math.min(L.springY + 0.12, pierH - 0.42);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.22, 0.028, 0.010, 1, 2.5));
        const armGeo = makeTaperedTube([
            [0, -0.04, 0.0],
            [0, 0.02, 0.08],
            [0, 0.09, 0.14],
            [0, 0.05, 0.17]
        ], [0.014, 0.012, 0.010, 0.009], 10, 8);
        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [0.016, 0.018],
            [L.rLantern * 0.95, 0.042],
            [L.rLantern * 0.85, 0.058],
            [0, 0.058]
        ], 6);
        const lanCapGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.18, 0.012],
            [L.rLantern * 0.52, 0.068],
            [0.016, 0.105],
            [0, 0.118]
        ], 6);
        const lanGlassGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.78, 0.0],
            [L.rLantern * 0.94, 0.14],
            [0, 0.14]
        ], 6);
        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const sz = L.wallD * 0.5 + 0.012;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sconceY, sz);
            animGroup.add(plate);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            arm.position.set(sx, sconceY, sz);
            animGroup.add(arm);

            const lanZ = sz + 0.168;
            const lanBaseY = sconceY - 0.145;
            const base = makeMesh(`lantern_base_${tag}`, lanBaseGeo, matIron);
            base.position.set(sx, lanBaseY, lanZ);
            animGroup.add(base);

            const glass = makeMesh(`lantern_glass_${tag}`, lanGlassGeo, matGlass, false);
            glass.position.set(sx, lanBaseY + 0.052, lanZ);
            animGroup.add(glass);

            const core = makeMesh(`lantern_core_${tag}`, lanCoreGeo, matGlow, false);
            core.position.set(sx, lanBaseY + 0.12, lanZ);
            core.scale.set(0.85, 1.35, 0.85);
            animGroup.add(core);

            const cap = makeMesh(`lantern_cap_${tag}`, lanCapGeo, matBrass);
            cap.position.set(sx, lanBaseY + 0.188, lanZ);
            animGroup.add(cap);
        }
        plateGeo.dispose();
        armGeo.dispose();
        lanBaseGeo.dispose();
        lanCapGeo.dispose();
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierMeshesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel, architrave, corniceCrown], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
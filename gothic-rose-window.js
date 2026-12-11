// Asset: gothic_rose_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked Gothic cathedral rose window wall module with true pierced circular aperture,
// parametric radial stone tracery, dual-sided stained-glass mandala, and optional buttress hood.

export const meta = {
    id: 'gothic_rose_window',
    name: 'Gothic Rose Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'stained_glass_window'],
    sceneTags: ['gothic', 'cathedral', 'rose_window', 'stained_glass', 'wall', 'modular', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        petalCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasButtressHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Rose Hero', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, petalCount: 12, hasButtressHood: true, nightMode: false } },
        compact_min: { label: 'Compact Cloister Rose', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, petalCount: 8, hasButtressHood: false, nightMode: false } },
        grand_max: { label: 'Grand 16-Petal Nave', values: { colorway: 'sandstone_cloister', accentColor: '#E8A838', wallHeight: 3.6, petalCount: 16, hasButtressHood: true, nightMode: false } },
        night_or_state: { label: 'Abbey Candlelight Vigil', values: { colorway: 'obsidian_abbey', accentColor: '#FF4B6E', wallHeight: 3.2, petalCount: 12, hasButtressHood: false, nightMode: true } },
        alt_silhouette: { label: 'Obsidian Buttress Bay', values: { colorway: 'obsidian_abbey', accentColor: '#2F6FD6', wallHeight: 3.4, petalCount: 8, hasButtressHood: true, nightMode: false } }
    },
    relatedAssets: ['gothic_lancet_arch_wall', 'gothic_flying_buttress_pillar', 'gothic_cathedral_pew', 'gothic_wrought_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const rawPetals = clampInt(options.petalCount, 8, 16, 12);
    const petalCount = rawPetals <= 10 ? 8 : (rawPetals >= 14 ? 16 : 12);
    const hasButtressHood = options.hasButtressHood !== undefined ? Boolean(options.hasButtressHood) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, petalCount, hasButtressHood, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9A9790', trim: '#78746C', darkTrim: '#595650',
            iron: '#343A42', brass: '#D4A24C', glassTint: '#8FD3F4',
            rosePrimary: '#C93B4B', roseSecondary: '#2F6FD6', roseGold: '#E6B24C', flame: '#FF9E2C'
        },
        obsidian_abbey: {
            stone: '#4D525C', trim: '#383C45', darkTrim: '#282C34',
            iron: '#242830', brass: '#C79848', glassTint: '#A3C4F3',
            rosePrimary: '#9E2A5C', roseSecondary: '#3E54AC', roseGold: '#E89F38', flame: '#FF7B29'
        },
        sandstone_cloister: {
            stone: '#C4A87E', trim: '#9B8059', darkTrim: '#755E3F',
            iron: '#3A3E46', brass: '#D9A74A', glassTint: '#9BE0D8',
            rosePrimary: '#C84B31', roseSecondary: '#2D6A6A', roseGold: '#F2C14E', flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const roseAccentHex = resolveHex(accentColor, pal.rosePrimary);
    const flameHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.72;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const rRoseOuter = Math.min(0.64, shaftH * 0.34);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        shaftH,
        sidePierW: 0.22,
        bayW: 1.56,
        roseY: dadoH + shaftH * 0.50,
        rRoseOuter,
        rMidRing: rRoseOuter * 0.56,
        rOculus: rRoseOuter * 0.22,
        petalCount,
        hasButtressHood
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDarkTrim = makeMat('mat_gothic_dark_trim', 'stone_mineral', {
        color: pal.darkTrim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glassTint, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matRoseArt = makeCanvasDecal('mat_rose_stained_glass', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.min(w, h) * 0.49;

        const bgGrad = ctx.createRadialGradient(cx, cy, maxR * 0.08, cx, cy, maxR);
        bgGrad.addColorStop(0.0, pal.roseGold);
        bgGrad.addColorStop(0.28, roseAccentHex);
        bgGrad.addColorStop(0.62, pal.roseSecondary);
        bgGrad.addColorStop(1.0, '#1D2436');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fill();

        const n = L.petalCount;
        for (let i = 0; i < n; i++) {
            const a0 = (i / n) * Math.PI * 2;
            const a1 = ((i + 1) / n) * Math.PI * 2;
            const aMid = (a0 + a1) * 0.5;

            ctx.fillStyle = i % 2 === 0 ? roseAccentHex : pal.roseSecondary;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * maxR * 0.24, cy + Math.sin(a0) * maxR * 0.24);
            ctx.arc(cx, cy, maxR * 0.56, a0, a1);
            ctx.arc(cx, cy, maxR * 0.24, a1, a0, true);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = i % 2 === 0 ? pal.roseSecondary : pal.roseGold;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * maxR * 0.58, cy + Math.sin(a0) * maxR * 0.58);
            ctx.arc(cx, cy, maxR * 0.94, a0, a1);
            ctx.arc(cx, cy, maxR * 0.58, a1, a0, true);
            ctx.closePath();
            ctx.fill();

            const px = cx + Math.cos(aMid) * maxR * 0.76;
            const py = cy + Math.sin(aMid) * maxR * 0.76;
            ctx.fillStyle = i % 2 === 0 ? pal.roseGold : roseAccentHex;
            ctx.beginPath();
            ctx.arc(px, py, maxR * (n >= 16 ? 0.095 : 0.12), 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#1B1E24';
            ctx.lineWidth = Math.max(4, w * 0.014);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * maxR * 0.20, cy + Math.sin(a0) * maxR * 0.20);
            ctx.lineTo(cx + Math.cos(a0) * maxR, cy + Math.sin(a0) * maxR);
            ctx.stroke();

            ctx.strokeStyle = '#1B1E24';
            ctx.lineWidth = Math.max(3, w * 0.010);
            ctx.beginPath();
            ctx.arc(px, py, maxR * (n >= 16 ? 0.095 : 0.12), 0, Math.PI * 2);
            ctx.stroke();
        }

        for (const rFrac of [0.23, 0.57, 0.95]) {
            ctx.strokeStyle = '#1B1E24';
            ctx.lineWidth = Math.max(5, w * 0.018);
            ctx.beginPath();
            ctx.arc(cx, cy, maxR * rFrac, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = pal.roseGold;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = roseAccentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.14,
        metalness: 0.10,
        emissive: roseAccentHex,
        emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: roseAccentHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: roseAccentHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const acc = rHex(applied.accentColor, p.rosePrimary);
        const fl = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_dark_trim) matByName.mat_gothic_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glassTint);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(fl);
            setDayEmissive(matByName.mat_gothic_flame, fl, 0.25);
            setNightEmissive(matByName.mat_gothic_flame, fl, 1.6);
        }
        if (matByName.mat_rose_stained_glass) {
            setDayEmissive(matByName.mat_rose_stained_glass, acc, 0.18);
            setNightEmissive(matByName.mat_rose_stained_glass, acc, 1.15);
        }
    });

    const circlePts = (radius, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    // 1. Tier 1: Dado Base (2.000m flush flat-X mating slab + inset plinth, sill & recessed blind lancets)
    const dadoBody = markNamedPart(makeMesh(
        'wall_dado_body',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    dadoBody.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBody);

    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW - 0.016, 0.20, L.wallD + 0.056, 0.012, 1, 2.5),
        matDarkTrim
    ));
    dadoPlinth.position.set(0, 0.10, 0);
    animGroup.add(dadoPlinth);

    const dadoSill = markNamedPart(makeMesh(
        'wall_dado_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.09, L.wallD + 0.080, 0.012, 1, 2.6)),
        matTrim
    ));
    dadoSill.position.set(0, L.dadoH, 0);
    animGroup.add(dadoSill);

    const dadoPanelGeo = makeRecessedPanel(0.54, 0.34, 0.044, 0.045, 0.028, 0.008);
    for (const faceSgn of [1, -1]) {
        const faceTag = faceSgn > 0 ? 'front' : 'back';
        for (const xSgn of [-1, 1]) {
            const sideTag = xSgn > 0 ? 'l' : 'r';
            const panel = makeMesh(`dado_lancet_${faceTag}_${sideTag}`, dadoPanelGeo, matTrim);
            panel.position.set(xSgn * 0.38, 0.43, faceSgn * (L.wallD * 0.5 + 0.014));
            if (faceSgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }
    }
    dadoPanelGeo.dispose();

    // 2. Tier 2: Side Mating Piers (flush x = ±1.000m) + Pierced Rose Window Bay
    const pierGeo = makeRoundedBox(L.sidePierW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const halfBayW = L.bayW * 0.5;
    const halfShaftH = L.shaftH * 0.5;
    const bayOuterPts = [
        [-halfBayW, -halfShaftH],
        [halfBayW, -halfShaftH],
        [halfBayW, halfShaftH],
        [-halfBayW, halfShaftH]
    ];
    const roseApertureHole = circlePts(L.rRoseOuter, 32, true);
    const piercedBayGeo = makeBeveledExtrude(bayOuterPts, L.wallD - 0.024, 0.008, {
        axis: 'z', holes: [roseApertureHole], bevelSegments: 2
    });
    const piercedBay = markNamedPart(makeMesh('rose_wall_spandrel_bay', piercedBayGeo, matStone));
    piercedBay.position.set(0, L.roseY, 0);
    animGroup.add(piercedBay);
    piercedBayGeo.dispose();

    // 3. Rose Window Stepped Stone Surround Rings, Oculus Hub & Tracery
    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rRoseOuter + 0.072, 32, false),
        L.wallD + 0.024, 0.012,
        { axis: 'z', holes: [circlePts(L.rRoseOuter - 0.016, 32, true)], bevelSegments: 2 }
    ));
    const outerRing = markNamedPart(makeMesh('rose_outer_surround_ring', outerRingGeo, matTrim));
    outerRing.position.set(0, L.roseY, 0);
    animGroup.add(outerRing);
    outerRingGeo.dispose();

    const innerCuspRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rRoseOuter - 0.012, 32, false),
        L.wallD - 0.09, 0.010,
        { axis: 'z', holes: [circlePts(L.rRoseOuter - 0.078, 32, true)], bevelSegments: 2 }
    ));
    const innerCuspRing = markNamedPart(makeMesh('rose_inner_tracery_ring', innerCuspRingGeo, matDarkTrim));
    innerCuspRing.position.set(0, L.roseY, 0);
    animGroup.add(innerCuspRing);
    innerCuspRingGeo.dispose();

    const midRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rMidRing + 0.026, 28, false),
        0.145, 0.008,
        { axis: 'z', holes: [circlePts(L.rMidRing - 0.026, 28, true)], bevelSegments: 2 }
    ));
    const midRing = markNamedPart(makeMesh('rose_mid_wheel_ring', midRingGeo, matTrim));
    midRing.position.set(0, L.roseY, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const oculusGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rOculus + 0.028, 24, false),
        0.165, 0.008,
        { axis: 'z', holes: [circlePts(L.rOculus - 0.022, 24, true)], bevelSegments: 2 }
    ));
    const oculusRing = markNamedPart(makeMesh('rose_oculus_hub', oculusGeo, matTrim));
    oculusRing.position.set(0, L.roseY, 0);
    animGroup.add(oculusRing);
    oculusGeo.dispose();

    // Radial gothic colonnette spokes & outer trefoil rosettes (parametric via petalCount)
    const spokeLen = (L.rRoseOuter - 0.045) - (L.rOculus - 0.005);
    const spokeMidR = (L.rOculus - 0.005) + spokeLen * 0.5;
    const spokeGeo = makeRoundedBox(0.026, spokeLen, 0.115, 0.006, 1, 2.5);
    const rPetal = L.petalCount >= 16 ? 0.056 : (L.petalCount <= 8 ? 0.095 : 0.072);
    const petalTorusGeo = new THREE.TorusGeometry(rPetal, 0.015, 6, 12);
    const petalRingR = L.rRoseOuter * 0.76;

    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2;
        const spoke = makeMesh(`rose_spoke_${i + 1}`, spokeGeo, matTrim);
        spoke.position.set(Math.cos(ang) * spokeMidR, L.roseY + Math.sin(ang) * spokeMidR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(spoke);

        const midAng = ((i + 0.5) / L.petalCount) * Math.PI * 2;
        const petal = makeMesh(`rose_petal_ring_${i + 1}`, petalTorusGeo, matDarkTrim);
        petal.position.set(Math.cos(midAng) * petalRingR, L.roseY + Math.sin(midAng) * petalRingR, 0);
        animGroup.add(petal);
    }
    spokeGeo.dispose();
    petalTorusGeo.dispose();

    // 4. Dual-Sided Stained-Glass Mandala Disc + Clear Glazing Oculus Cabochon
    const glassDiscGeo = makeBeveledExtrude(circlePts(L.rRoseOuter - 0.022, 32, false), 0.018, 0.002, { axis: 'z' });
    const glassBacking = markNamedPart(makeMesh('rose_stained_glass_core', glassDiscGeo, matDarkTrim, false));
    glassBacking.position.set(0, L.roseY, 0);
    animGroup.add(glassBacking);
    glassDiscGeo.dispose();

    const decalDiam = (L.rRoseOuter - 0.028) * 2.0;
    mountSurfaceDecal('rose_glass_decal_front', glassBacking, matRoseArt, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: false
    });
    mountSurfaceDecal('rose_glass_decal_back', glassBacking, matRoseArt, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: false
    });

    const oculusLensGeo = makeFaceted(new THREE.OctahedronGeometry(L.rOculus * 0.65, 1));
    const oculusLens = markNamedPart(makeMesh('rose_oculus_crystal', oculusLensGeo, matGlass, false));
    oculusLens.scale.set(1.0, 1.0, 0.42);
    oculusLens.position.set(0, L.roseY, 0);
    animGroup.add(oculusLens);
    oculusLensGeo.dispose();

    // 5. Upper Spandrel Blind Trefoils & Deterministic Ashlar Relief Stones (Front & Back)
    const spandrelTrefoilGeo = new THREE.TorusGeometry(0.088, 0.018, 6, 12);
    const spandrelY = Math.min(L.wallH - L.corniceH - 0.16, L.roseY + L.rRoseOuter * 0.86);
    for (const faceSgn of [1, -1]) {
        const fTag = faceSgn > 0 ? 'front' : 'back';
        for (const xSgn of [-1, 1]) {
            const sTag = xSgn > 0 ? 'l' : 'r';
            const tref = makeMesh(`spandrel_trefoil_${fTag}_${sTag}`, spandrelTrefoilGeo, matTrim);
            tref.position.set(xSgn * 0.58, spandrelY, faceSgn * (L.wallD * 0.5 - 0.004));
            animGroup.add(tref);
        }
    }
    spandrelTrefoilGeo.dispose();

    const ashlarSpecs = [
        [-0.86, L.dadoH + 0.34, L.wallD * 0.5 + 0.006, 0.16, 0.12],
        [0.86, L.dadoH + 0.92, L.wallD * 0.5 + 0.006, 0.16, 0.14],
        [-0.86, L.dadoH + 1.44, L.wallD * 0.5 + 0.006, 0.15, 0.11],
        [0.86, L.dadoH + 0.42, -(L.wallD * 0.5 + 0.006), 0.16, 0.13],
        [-0.86, L.dadoH + 1.06, -(L.wallD * 0.5 + 0.006), 0.15, 0.12],
        [0.86, L.dadoH + 1.56, -(L.wallD * 0.5 + 0.006), 0.16, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay < L.wallH - L.corniceH - 0.12) {
            const blk = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.018, 0.006, 1, 2.4), matTrim);
            blk.position.set(ax, ay, az);
            animGroup.add(blk);
        }
    }

    // 6. Tier 3: Seamless 2.000m Cornice, Corbel Table & Top Coping Ledge
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const coping = markNamedPart(makeMesh(
        'wall_top_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.020, 0.056, L.wallD + 0.024, 0.010, 1, 2.5)),
        matDarkTrim
    ));
    coping.position.set(0, L.wallH + 0.020, 0);
    animGroup.add(coping);

    const corbelGeo = makeRoundedBox(0.085, 0.13, 0.072, 0.010, 1, 2.4);
    for (const faceSgn of [1, -1]) {
        const fTag = faceSgn > 0 ? 'front' : 'back';
        for (let ci = 0; ci < 4; ci++) {
            const cx = -0.66 + ci * 0.44;
            const corb = makeMesh(`cornice_corbel_${fTag}_${ci + 1}`, corbelGeo, matDarkTrim);
            corb.position.set(cx, L.wallH - L.corniceH - 0.055, faceSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(corb);
        }
    }
    corbelGeo.dispose();

    // 7. Optional Structure: Gothic Side Buttress Pinnacles, Pointed Hood-Molding & Iron Sconces
    if (L.hasButtressHood) {
        const buttressShaftH = L.shaftH + 0.06;
        const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, buttressShaftH, L.wallD + 0.11, 0.014, 1, 2.6));
        const buttressCapGeo = makeRoundedBox(0.19, 0.09, L.wallD + 0.14, 0.012, 1, 2.5);
        const pinnacleGeo = makeFaceted(new THREE.ConeGeometry(0.072, 0.34, 4));
        const finialGeo = new THREE.OctahedronGeometry(0.036, 0);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.87;

            const bShaft = markNamedPart(makeMesh(`gothic_buttress_${tag}`, buttressGeo, matTrim));
            bShaft.position.set(bx, L.dadoH + buttressShaftH * 0.5, 0);
            animGroup.add(bShaft);

            const bCap = makeMesh(`gothic_buttress_cap_${tag}`, buttressCapGeo, matDarkTrim);
            bCap.position.set(bx, L.wallH - L.corniceH + 0.03, 0);
            animGroup.add(bCap);

            const pinn = markNamedPart(makeMesh(`gothic_pinnacle_${tag}`, pinnacleGeo, matTrim));
            pinn.rotation.y = Math.PI * 0.25;
            pinn.position.set(bx, L.wallH + 0.16, 0);
            animGroup.add(pinn);

            const fin = makeMesh(`gothic_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(bx, L.wallH + 0.34, 0);
            animGroup.add(fin);

            const sBracket = makeMesh(`gothic_sconce_arm_${tag}`, makeRoundedBox(0.048, 0.16, 0.12, 0.008, 1, 2.5), matIron);
            sBracket.position.set(bx, L.dadoH + 0.62, L.wallD * 0.5 + 0.095);
            animGroup.add(sBracket);

            const sCup = makeMesh(`gothic_sconce_cup_${tag}`, makeRoundedBox(0.074, 0.046, 0.074, 0.010, 1, 2.5), matBrass);
            sCup.position.set(bx, L.dadoH + 0.71, L.wallD * 0.5 + 0.13);
            animGroup.add(sCup);

            const sFlame = makeMesh(`gothic_sconce_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matFlame, false);
            sFlame.scale.set(0.85, 1.45, 0.85);
            sFlame.position.set(bx, L.dadoH + 0.78, L.wallD * 0.5 + 0.13);
            animGroup.add(sFlame);
        }
        buttressGeo.dispose();
        buttressCapGeo.dispose();
        pinnacleGeo.dispose();
        finialGeo.dispose();

        // Pointed Gothic dripstone hood-molding crowning the rose window (front & back)
        const hoodSpan = L.rRoseOuter + 0.14;
        const hoodApex = Math.min(L.wallH - L.corniceH - L.roseY - 0.04, hoodSpan + 0.18);
        const hoodOuterPts = [
            [-hoodSpan, 0.04],
            [-hoodSpan * 0.84, hoodApex * 0.54],
            [0, hoodApex],
            [hoodSpan * 0.84, hoodApex * 0.54],
            [hoodSpan, 0.04],
            [hoodSpan - 0.075, 0.04],
            [hoodSpan * 0.76, hoodApex * 0.48],
            [0, hoodApex - 0.085],
            [-hoodSpan * 0.76, hoodApex * 0.48],
            [-hoodSpan + 0.075, 0.04]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodOuterPts, 0.056, 0.008, { axis: 'z', bevelSegments: 2 }));
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.072, 0.012, 1, 2.6));

        for (const faceSgn of [1, -1]) {
            const fTag = faceSgn > 0 ? 'front' : 'back';
            const hood = markNamedPart(makeMesh(`gothic_hood_arch_${fTag}`, hoodGeo, matTrim));
            hood.position.set(0, L.roseY, faceSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(hood);

            const boss = makeMesh(`gothic_hood_keystone_${fTag}`, bossGeo, matBrass);
            boss.position.set(0, L.roseY + hoodApex - 0.03, faceSgn * (L.wallD * 0.5 + 0.028));
            animGroup.add(boss);
        }
        hoodGeo.dispose();
        bossGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.dadoH + 0.045, L.wallD * 0.5 + 0.038], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_gothic_rose_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
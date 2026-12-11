// Asset: gothic_rose_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked cathedral wall with hollow Gothic rose window)
// Rig: static_diorama | 4-view polished (front_34, back_34, top_down, night)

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
    affordances: ['modular_2m_snap', 'stained_glass_window', 'tiling_wall', 'night_illuminated'],
    sceneTags: ['gothic', 'cathedral', 'rose_window', 'stained_glass', 'modular', 'wall', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_basilica'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        petalCount: { type: 'select', group: 'structure', default: '12', options: ['8', '12', '16'] },
        hasGargoyleCorbels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Hero',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, petalCount: '12', hasGargoyleCorbels: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact 8-Petal Chapel',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, petalCount: '8', hasGargoyleCorbels: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand 16-Petal Basilica',
            values: { colorway: 'sandstone_basilica', accentColor: '', wallHeight: 3.6, petalCount: '16', hasGargoyleCorbels: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Obsidian Abbey',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF4D7D', wallHeight: 3.4, petalCount: '12', hasGargoyleCorbels: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cloister Spire Window',
            values: { colorway: 'sandstone_basilica', accentColor: '#2F8BFF', wallHeight: 3.0, petalCount: '8', hasGargoyleCorbels: true, nightMode: false }
        }
    },
    relatedAssets: [
        'gothic_pointed_arch_wall',
        'gothic_vaulted_buttress',
        'cathedral_iron_chandelier',
        'medieval_stone_altar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_basilica'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const petalCount = pick(String(options.petalCount ?? '12'), ['8', '12', '16'], '12');
    const hasGargoyleCorbels = options.hasGargoyleCorbels !== undefined ? Boolean(options.hasGargoyleCorbels) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, petalCount, hasGargoyleCorbels, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9A968E', trim: '#78746C', darkStone: '#5B5954',
            iron: '#343A44', brass: '#D4A24C', glass: '#4B82C8',
            accent: '#E04F6E', secondaryGlass: '#2F6FD6', goldGlass: '#F2B94B', flame: '#FF9E2C'
        },
        obsidian_abbey: {
            stone: '#4D525E', trim: '#383D47', darkStone: '#282C35',
            iron: '#242932', brass: '#C89844', glass: '#6A4BB8',
            accent: '#FF4D7D', secondaryGlass: '#4B5FE0', goldGlass: '#E69F3E', flame: '#FF6B4A'
        },
        sandstone_basilica: {
            stone: '#C4A882', trim: '#9B805E', darkStone: '#745E43',
            iron: '#3B3936', brass: '#DDA84F', glass: '#3A94A8',
            accent: '#E88B2E', secondaryGlass: '#2B7A9E', goldGlass: '#F7CC5C', flame: '#FFA630'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const accentHex = resolveHex(accentColor, pal.accent);
    const petalsNum = parseInt(petalCount, 10);

    const dadoH = 0.72;
    const corniceH = 0.24;
    const midWallH = wallHeight - dadoH - corniceH;
    const rRoseOuter = Math.min(0.75, midWallH * 0.41);
    const rRoseInner = rRoseOuter - 0.105;
    const rMidRing = rRoseOuter * 0.56;
    const rOculus = rRoseOuter * 0.23;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        midWallH,
        winCenterY: dadoH + midWallH * 0.51,
        rRoseOuter,
        rRoseInner,
        rMidRing,
        rOculus,
        petals: petalsNum,
        hasCorbels: hasGargoyleCorbels ? 1 : 0,
        pilasterX: 0.885
    });

    const matStone = makeMat('mat_rose_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_rose_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_rose_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_rose_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rose_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matOculusCore = makeMat('mat_rose_oculus_core', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlame = makeMat('mat_rose_flame', 'emissive_core', {
        color: pal.flame, roughness: 0.12, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStainedGlassArt = makeCanvasDecal('mat_rose_stained_art', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.49;

        const bgGrad = ctx.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        bgGrad.addColorStop(0.0, pal.goldGlass);
        bgGrad.addColorStop(0.32, accentHex);
        bgGrad.addColorStop(0.68, pal.secondaryGlass);
        bgGrad.addColorStop(1.0, '#1C2848');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < L.petals; i++) {
            const a0 = (i / L.petals) * Math.PI * 2;
            const a1 = ((i + 1) / L.petals) * Math.PI * 2;
            const aMid = (a0 + a1) * 0.5;

            ctx.fillStyle = i % 2 === 0 ? accentHex : pal.secondaryGlass;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rMax * 0.24, cy + Math.sin(a0) * rMax * 0.24);
            ctx.arc(cx, cy, rMax * 0.58, a0, a1);
            ctx.arc(cx, cy, rMax * 0.24, a1, a0, true);
            ctx.closePath();
            ctx.fill();

            const px = cx + Math.cos(aMid) * rMax * 0.77;
            const py = cy + Math.sin(aMid) * rMax * 0.77;
            const rMed = (Math.PI * rMax * 0.72) / L.petals * 0.62;
            ctx.fillStyle = i % 2 === 0 ? pal.goldGlass : accentHex;
            ctx.beginPath();
            ctx.arc(px, py, rMed, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#181C24';
            ctx.stroke();

            ctx.fillStyle = i % 2 === 0 ? accentHex : '#FFF2CC';
            ctx.beginPath();
            ctx.arc(px, py, rMed * 0.45, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#181C24';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rMax * 0.22, cy + Math.sin(a0) * rMax * 0.22);
            ctx.lineTo(cx + Math.cos(a0) * rMax, cy + Math.sin(a0) * rMax);
            ctx.stroke();
        }

        for (const rFrac of [0.24, 0.58, 0.94]) {
            ctx.strokeStyle = '#181C24';
            ctx.lineWidth = rFrac > 0.8 ? 10 : 8;
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * rFrac, 0, Math.PI * 2);
            ctx.stroke();
        }

        const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rMax * 0.22);
        sunGrad.addColorStop(0, '#FFF7D6');
        sunGrad.addColorStop(0.55, pal.goldGlass);
        sunGrad.addColorStop(1, accentHex);
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.14,
        metalness: 0.08,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 0.92,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
        if (matByName.mat_rose_trim) matByName.mat_rose_trim.color.set(p.trim);
        if (matByName.mat_rose_dark_stone) matByName.mat_rose_dark_stone.color.set(p.darkStone);
        if (matByName.mat_rose_iron) matByName.mat_rose_iron.color.set(p.iron);
        if (matByName.mat_rose_brass) matByName.mat_rose_brass.color.set(p.brass);
        if (matByName.mat_rose_glass) matByName.mat_rose_glass.color.set(p.glass);
        if (matByName.mat_rose_oculus_core) {
            matByName.mat_rose_oculus_core.color.set(aHex);
            setDayEmissive(matByName.mat_rose_oculus_core, aHex, 0.22);
            setNightEmissive(matByName.mat_rose_oculus_core, aHex, 1.45);
        }
        if (matByName.mat_rose_stained_art) {
            setDayEmissive(matByName.mat_rose_stained_art, aHex, 0.12);
            setNightEmissive(matByName.mat_rose_stained_art, aHex, 0.92);
        }
        if (matByName.mat_rose_flame) {
            matByName.mat_rose_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_rose_flame, p.flame, 0.30);
            setNightEmissive(matByName.mat_rose_flame, p.flame, 1.55);
        }
    });

    const makeCirclePts = (r, segs, cx = 0, cy = 0, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const t = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
        }
        return pts;
    };

    // 1. Primary 2.000m Grid-Locked Structural Wall Tiers (flat x = ±1.000 mating faces)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const midWallRect = [[-1.0, L.dadoH], [1.0, L.dadoH], [1.0, L.wallH - L.corniceH], [-1.0, L.wallH - L.corniceH]];
    const roseHole = makeCirclePts(L.rRoseOuter, 32, 0, L.winCenterY, true);
    const midWallGeo = makeBeveledExtrude(midWallRect, L.wallD, 0.0, { axis: 'z', holes: [roseHole], creaseDeg: 40 });
    const midWall = markNamedPart(makeMesh('wall_rose_bay', midWallGeo, matStone));
    animGroup.add(midWall);
    midWallGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 2. Stepped Dado Plinth, Blind Arcade Recesses & Sill Ledge (inset |x| <= 0.994)
    const plinthGeo = makeRoundedBox(1.984, 0.16, L.wallD + 0.072, 0.014, 1, 2.5);
    const plinth = markNamedPart(makeMesh('wall_dado_plinth', plinthGeo, matDarkStone));
    plinth.position.set(0, 0.08, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.095, L.wallD + 0.12, 0.014, 2, 2.5));
    const sillLedge = markNamedPart(makeMesh('window_sill_ledge', sillGeo, matTrim));
    sillLedge.position.set(0, L.dadoH + 0.012, 0);
    animGroup.add(sillLedge);
    sillGeo.dispose();

    const dadoPanelGeoF = makeRecessedPanel(1.36, 0.36, 0.052, 0.065, 0.032, 0.008, { upAxis: '+z' });
    const dadoPanelF = markNamedPart(makeMesh('dado_blind_panel_front', dadoPanelGeoF, matTrim));
    dadoPanelF.position.set(0, 0.41, L.wallD * 0.5 + 0.012);
    animGroup.add(dadoPanelF);
    dadoPanelGeoF.dispose();

    const dadoPanelGeoB = makeRecessedPanel(1.36, 0.36, 0.052, 0.065, 0.032, 0.008, { upAxis: '-z' });
    const dadoPanelB = markNamedPart(makeMesh('dado_blind_panel_back', dadoPanelGeoB, matTrim));
    dadoPanelB.position.set(0, 0.41, -(L.wallD * 0.5 + 0.012));
    animGroup.add(dadoPanelB);
    dadoPanelGeoB.dispose();

    const dividerGeo = makeRoundedBox(0.055, 0.25, L.wallD + 0.048, 0.008, 1, 2.5);
    for (const dx of [-0.34, 0.34]) {
        const div = makeMesh(dx < 0 ? 'dado_mullion_r' : 'dado_mullion_l', dividerGeo, matDarkStone);
        div.position.set(dx, 0.41, 0);
        animGroup.add(div);
    }
    dividerGeo.dispose();

    // 3. Monumental Gothic Rose Window Molding Rings & Tracery
    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rRoseOuter + 0.072, 32, 0, 0, false),
        L.wallD + 0.068,
        0.016,
        { axis: 'z', holes: [makeCirclePts(L.rRoseInner, 32, 0, 0, true)], bevelSegments: 2, creaseDeg: 45 }
    ));
    const outerRing = markNamedPart(makeMesh('rose_outer_surround', outerRingGeo, matTrim));
    outerRing.position.set(0, L.winCenterY, 0);
    animGroup.add(outerRing);
    outerRingGeo.dispose();

    const innerChamferGeo = makeBeveledExtrude(
        makeCirclePts(L.rRoseInner + 0.022, 32, 0, 0, false),
        L.wallD - 0.04,
        0.012,
        { axis: 'z', holes: [makeCirclePts(L.rRoseInner - 0.042, 32, 0, 0, true)], bevelSegments: 1, creaseDeg: 45 }
    );
    const innerChamfer = markNamedPart(makeMesh('rose_inner_splay', innerChamferGeo, matDarkStone));
    innerChamfer.position.set(0, L.winCenterY, 0);
    animGroup.add(innerChamfer);
    innerChamferGeo.dispose();

    const midRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rMidRing + 0.030, 28, 0, 0, false),
        0.135,
        0.009,
        { axis: 'z', holes: [makeCirclePts(L.rMidRing - 0.030, 28, 0, 0, true)], bevelSegments: 1, creaseDeg: 45 }
    ));
    const midRing = markNamedPart(makeMesh('rose_mid_tracery_ring', midRingGeo, matTrim));
    midRing.position.set(0, L.winCenterY, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const oculusRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rOculus + 0.034, 24, 0, 0, false),
        0.155,
        0.010,
        { axis: 'z', holes: [makeCirclePts(L.rOculus - 0.028, 24, 0, 0, true)], bevelSegments: 1, creaseDeg: 45 }
    ));
    const oculusRing = markNamedPart(makeMesh('rose_oculus_ring', oculusRingGeo, matTrim));
    oculusRing.position.set(0, L.winCenterY, 0);
    animGroup.add(oculusRing);
    oculusRingGeo.dispose();

    // Central brass rosette ring & glowing oculus heart
    const oculusBrassGeo = new THREE.TorusGeometry(L.rOculus * 0.56, 0.013, 6, 16);
    const oculusBrassF = makeMesh('rose_oculus_brass_front', oculusBrassGeo, matBrass);
    oculusBrassF.position.set(0, L.winCenterY, 0.028);
    const oculusBrassB = makeMesh('rose_oculus_brass_back', oculusBrassGeo, matBrass);
    oculusBrassB.position.set(0, L.winCenterY, -0.028);
    animGroup.add(oculusBrassF, oculusBrassB);
    oculusBrassGeo.dispose();

    const oculusCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rOculus * 0.42, 1));
    oculusCoreGeo.scale(1, 1, 0.48);
    const oculusCore = markNamedPart(makeMesh('rose_oculus_core', oculusCoreGeo, matOculusCore, false));
    oculusCore.position.set(0, L.winCenterY, 0);
    animGroup.add(oculusCore);
    oculusCoreGeo.dispose();

    // Radial colonnette spokes & outer wheel-foil petal rings
    const rPetalCenter = (L.rMidRing + (L.rRoseInner - 0.03)) * 0.5;
    const rPetalRing = Math.min((L.rRoseInner - 0.03 - L.rMidRing) * 0.44, (Math.PI * rPetalCenter) / L.petals * 0.72);
    const petalRingGeo = new THREE.TorusGeometry(rPetalRing, 0.017, 6, 14);
    const knotGeo = makeRoundedBox(0.044, 0.044, 0.148, 0.012, 1, 2.4);

    for (let i = 0; i < L.petals; i++) {
        const a = (i / L.petals) * Math.PI * 2;
        const aMid = ((i + 0.5) / L.petals) * Math.PI * 2;
        const pA = [Math.cos(a) * (L.rOculus + 0.015), L.winCenterY + Math.sin(a) * (L.rOculus + 0.015), 0];
        const pB = [Math.cos(a) * (L.rRoseInner - 0.015), L.winCenterY + Math.sin(a) * (L.rRoseInner - 0.015), 0];
        const spoke = makeStrutBetween(`rose_spoke_${i + 1}`, pA, pB, [0.018, 0.022], matTrim, {
            embed: 0.016, radialSeg: 6, parent: animGroup
        });
        if (i === 0) markNamedPart(spoke);

        const petalRing = makeMesh(`rose_petal_foil_${i + 1}`, petalRingGeo, matTrim);
        petalRing.position.set(Math.cos(aMid) * rPetalCenter, L.winCenterY + Math.sin(aMid) * rPetalCenter, 0);
        petalRing.scale.set(1, 1, 2.4);
        animGroup.add(petalRing);

        if (i % 2 === 0) {
            const knot = makeMesh(`rose_mid_knot_${i + 1}`, knotGeo, matBrass);
            knot.position.set(Math.cos(a) * L.rMidRing, L.winCenterY + Math.sin(a) * L.rMidRing, 0);
            knot.rotation.z = a;
            animGroup.add(knot);
        }
    }
    petalRingGeo.dispose();
    knotGeo.dispose();

    // Stained-glass disc + double-sided circular leadlight decals
    const rGlassPane = L.rRoseInner - 0.008;
    const glassPaneGeo = new THREE.CylinderGeometry(rGlassPane, rGlassPane, 0.018, 32);
    glassPaneGeo.rotateX(Math.PI * 0.5);
    const glassPane = markNamedPart(makeMesh('rose_glass_pane', glassPaneGeo, matGlass, false));
    glassPane.position.set(0, L.winCenterY, 0);
    animGroup.add(glassPane);
    glassPaneGeo.dispose();

    const dDecal = rGlassPane * 1.94;
    mountSurfaceDecal('rose_stained_glass_front', glassPane, matStainedGlassArt, [dDecal, dDecal], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('rose_stained_glass_back', glassPane, matStainedGlassArt, [dDecal, dDecal], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4. Flanking Gothic Pilasters, Keystone, Iron Tie-Plates & Ashlar Relief
    const pilasterH = L.midWallH - 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, pilasterH, L.wallD + 0.072, 0.016, 1, 2.6));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.11, L.wallD + 0.115, 0.014, 1, 2.5));
    const tieGeo = makeRoundedBox(0.068, 0.18, L.wallD + 0.036, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`gothic_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pilasterX, L.dadoH + 0.02 + pilasterH * 0.5, 0);
        animGroup.add(pil);

        const cap = makeMesh(`pilaster_capital_${tag}`, capGeo, matDarkStone);
        cap.position.set(sgn * L.pilasterX, L.wallH - L.corniceH - 0.055, 0);
        animGroup.add(cap);

        const tie = makeMesh(`iron_tie_anchor_${tag}`, tieGeo, matIron);
        tie.position.set(sgn * 0.68, L.wallH - L.corniceH - 0.24, 0);
        animGroup.add(tie);
    }
    pilasterGeo.dispose();
    capGeo.dispose();
    tieGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.14], [-0.085, -0.14]],
        L.wallD + 0.105,
        0.014,
        { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('rose_crown_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, Math.min(L.wallH - L.corniceH - 0.04, L.winCenterY + L.rRoseOuter + 0.065), 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const ashlarSpecs = [
        [-0.72, L.dadoH + 0.24, L.wallD * 0.5 + 0.008],
        [0.70, L.dadoH + 0.34, L.wallD * 0.5 + 0.008],
        [-0.70, L.dadoH + 0.28, -(L.wallD * 0.5 + 0.008)],
        [0.72, L.wallH - L.corniceH - 0.26, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.022, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const ash = makeMesh(`wall_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        ash.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(ash);
    }
    ashlarGeo.dispose();

    // 5. Optional Gothic Corbels, Pinnacle Spires & Iron Wall Sconces
    if (L.hasCorbels) {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08, 0.12], [0.08, 0.12], [0.08, -0.02], [0.03, -0.14], [-0.03, -0.14], [-0.08, -0.02]],
            L.wallD + 0.145,
            0.010,
            { axis: 'z', cornerRadius: 0.008 }
        ));
        const spireGeo = makeLatheProfile(
            [[0, 0], [0.072, 0], [0.072, 0.04], [0.056, 0.07], [0.038, 0.22], [0.014, 0.34], [0, 0.38]],
            8,
            null,
            35
        );
        const sconceArmGeo = makeRoundedBox(0.045, 0.15, 0.13, 0.009, 1, 2.5);
        const sconceCupGeo = makeLatheProfile(
            [[0, 0], [0.028, 0], [0.048, 0.055], [0.042, 0.075], [0, 0.075]],
            10
        );
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`gothic_corbel_${tag}`, corbelGeo, matDarkStone));
            corbel.position.set(sgn * L.pilasterX, L.dadoH - 0.10, 0);
            animGroup.add(corbel);

            const spire = markNamedPart(makeMesh(`pilaster_pinnacle_${tag}`, spireGeo, matTrim));
            spire.position.set(sgn * L.pilasterX, L.wallH - 0.015, 0);
            animGroup.add(spire);

            const sconceZ = L.wallD * 0.5 + 0.08;
            const arm = makeMesh(`sconce_bracket_${tag}`, sconceArmGeo, matIron);
            arm.position.set(sgn * L.pilasterX, L.dadoH + 0.54, sconceZ);
            const cup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matBrass);
            cup.position.set(sgn * L.pilasterX, L.dadoH + 0.61, sconceZ + 0.032);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sgn * L.pilasterX, L.dadoH + 0.725, sconceZ + 0.032);
            animGroup.add(arm, cup, flame);
        }
        corbelGeo.dispose();
        spireGeo.dispose();
        sconceArmGeo.dispose();
        sconceCupGeo.dispose();
        flameGeo.dispose();
    }

    // 6. Standard Modular 2m Snap Sockets, Window Sill Socket & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.dadoH + 0.06, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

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
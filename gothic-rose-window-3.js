// Asset: gothic_rose_window | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m snap-grid Gothic cathedral wall with pierced circular oculus, radial stone tracery,
// dual-sided leaded stained-glass mandala, optional flank buttresses, and iron sconce lanterns.

export const meta = {
    id: 'gothic_rose_window',
    name: 'Gothic Rose Window',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'stained_glass_window'],
    sceneTags: ['gothic', 'cathedral', 'rose_window', 'stained_glass', 'dungeon', 'modular', 'arch', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_basilica'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        petalCount: { type: 'select', group: 'structure', default: '12', options: ['8', '12', '16'] },
        hasGothicButtress: { type: 'boolean', group: 'structure', default: true },
        hasSconceLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Window',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, petalCount: '12', hasGothicButtress: true, hasSconceLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Cloister Oculus',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, petalCount: '8', hasGothicButtress: false, hasSconceLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Basilica Rose',
            values: { colorway: 'sandstone_basilica', accentColor: '', wallHeight: 3.6, petalCount: '16', hasGothicButtress: true, hasSconceLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Abbey Glow',
            values: { colorway: 'obsidian_abbey', accentColor: '#00E5FF', wallHeight: 3.4, petalCount: '12', hasGothicButtress: true, hasSconceLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Nave Window',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF3B6B', wallHeight: 3.0, petalCount: '16', hasGothicButtress: false, hasSconceLanterns: true, nightMode: false }
        }
    },
    relatedAssets: ['gothic_pointed_arch_wall', 'gothic_rib_vault_ceiling', 'cathedral_stone_altar', 'wrought_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_basilica'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const petalKey = pick(String(options.petalCount ?? '12'), ['8', '12', '16'], '12');
    const petalCount = parseInt(petalKey, 10);
    const hasGothicButtress = options.hasGothicButtress !== undefined ? Boolean(options.hasGothicButtress) : true;
    const hasSconceLanterns = options.hasSconceLanterns !== undefined ? Boolean(options.hasSconceLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, petalCount: petalKey, hasGothicButtress, hasSconceLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#8D8980', trim: '#6B6760', darkStone: '#524F4A',
            iron: '#2E343D', brass: '#D4A24C', glassBase: '#284B7A',
            accent: '#FF9E2C', ruby: '#C93B4B', sapphire: '#2F6FD6', emerald: '#3B8C5A'
        },
        obsidian_abbey: {
            stone: '#58606E', trim: '#3D4450', darkStone: '#2B303A',
            iron: '#242930', brass: '#C79A4B', glassBase: '#3A2866',
            accent: '#FF3B6B', ruby: '#D93B68', sapphire: '#4758D6', emerald: '#2D8A7B'
        },
        sandstone_basilica: {
            stone: '#C4A87E', trim: '#967D5A', darkStone: '#735E42',
            iron: '#363330', brass: '#DEB052', glassBase: '#2C5C78',
            accent: '#FFB347', ruby: '#C9423B', sapphire: '#2E77B8', emerald: '#438F52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const glowHex = resolveHex(accentColor, pal.accent);

    const sidePierW = 0.22;
    const corniceH = 0.22;
    const sillY = 0.92;
    const spandrelH = wallHeight - corniceH - sillY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        sidePierW,
        innerW: 2.0 - sidePierW * 2,
        corniceH,
        plinthH: 0.24,
        sillY,
        spandrelH,
        spandrelD: 0.296,
        dadoD: 0.316,
        roseCenterY: sillY + spandrelH * 0.5,
        rRose: 0.64,
        rMid: 0.345,
        rHub: 0.125,
        rGlass: 0.628,
        petalCount,
        hasGothicButtress,
        hasSconceLanterns
    });

    const stoneRough = clamp(roleProfile.roughnessLadder?.primary, 0.84, 0.92, 0.88);
    const trimRough = clamp(roleProfile.roughnessLadder?.trim, 0.80, 0.88, 0.84);

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: stoneRough, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: trimRough, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_gothic_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glassBase, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.86, depthWrite: false
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStainedDecal = makeCanvasDecal('mat_rose_stained_glass', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.485;

        const bgGrad = ctx.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
        bgGrad.addColorStop(0, '#FFF2C2');
        bgGrad.addColorStop(0.26, glowHex);
        bgGrad.addColorStop(0.62, pal.sapphire);
        bgGrad.addColorStop(1, '#1A2438');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const segColors = [pal.ruby, pal.sapphire, glowHex, pal.emerald];
        for (let i = 0; i < L.petalCount; i++) {
            const a0 = (i / L.petalCount) * Math.PI * 2;
            const a1 = ((i + 1) / L.petalCount) * Math.PI * 2;
            const aMid = (a0 + a1) * 0.5;

            ctx.fillStyle = segColors[i % segColors.length];
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rMax * 0.92, a0, a1);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = i % 2 === 0 ? glowHex : '#FFF0B8';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(aMid) * rMax * 0.74, cy + Math.sin(aMid) * rMax * 0.74, rMax * 0.11, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = segColors[(i + 2) % segColors.length];
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rMax * 0.52, a0, a1);
            ctx.closePath();
            ctx.fill();
        }

        const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rMax * 0.22);
        sunGrad.addColorStop(0, '#FFF8DC');
        sunGrad.addColorStop(0.7, glowHex);
        sunGrad.addColorStop(1, pal.ruby);
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.21, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#14171E';
        ctx.lineWidth = 6;
        for (const frac of [0.21, 0.53, 0.92]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.lineWidth = 5;
        for (let i = 0; i < L.petalCount; i++) {
            const a = (i / L.petalCount) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.21, cy + Math.sin(a) * rMax * 0.21);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.96, cy + Math.sin(a) * rMax * 0.96);
            ctx.stroke();

            const aMid = ((i + 0.5) / L.petalCount) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(aMid) * rMax * 0.74, cy + Math.sin(aMid) * rMax * 0.74, rMax * 0.11, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.30 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_dark) matByName.mat_gothic_dark.color.set(p.darkStone);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glassBase);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(g);
            setDayEmissive(matByName.mat_gothic_flame, g, 0.32);
            setNightEmissive(matByName.mat_gothic_flame, g, 1.55);
        }
        if (matByName.mat_rose_stained_glass) {
            setDayEmissive(matByName.mat_rose_stained_glass, g, 0.22);
            setNightEmissive(matByName.mat_rose_stained_glass, g, 1.30);
        }
    });

    const mainPierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, mainPierH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), mainPierH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const dadoCore = markNamedPart(makeMesh('wall_dado_core', makeRoundedBox(L.innerW, L.sillY, L.dadoD, 0.010, 1, 2.5), matStone));
    dadoCore.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(dadoCore);

    const plinthBand = markNamedPart(makeMesh('wall_plinth_base', makeRoundedBox(L.wallW - 0.008, L.plinthH, L.wallD + 0.048, 0.012, 1, 2.5), matTrim));
    plinthBand.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBand);

    const sillLedge = markNamedPart(makeMesh('window_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.06, 0.11, L.wallD + 0.08, 0.014, 2, 2.4)), matTrim));
    sillLedge.position.set(0, L.sillY, 0);
    animGroup.add(sillLedge);

    const panelH = L.sillY - L.plinthH - 0.16;
    const dadoFaceZ = L.dadoD * 0.5;
    for (const [faceTag, sgn] of [['front', 1], ['back', -1]]) {
        const faceDir = sgn > 0 ? '+z' : '-z';
        const dadoRecess = makeMesh(
            `dado_blind_panel_${faceTag}`,
            makeRecessedPanel(1.22, panelH, 0.056, 0.075, 0.024, 0.008, { face: faceDir }),
            matTrim
        );
        dadoRecess.position.set(0, L.plinthH + 0.08 + panelH * 0.5, sgn * (dadoFaceZ + 0.008));
        animGroup.add(dadoRecess);

        const dadoMullion = makeMesh(`dado_center_mullion_${faceTag}`, makeRoundedBox(0.068, panelH - 0.14, 0.028, 0.008, 1, 2.4), matDarkStone);
        dadoMullion.position.set(0, L.plinthH + 0.08 + panelH * 0.5, sgn * (dadoFaceZ + 0.022));
        animGroup.add(dadoMullion);
    }

    const innerHalfW = L.innerW * 0.5;
    const spandrelHalfH = L.spandrelH * 0.5;
    const spandrelOuter = [
        [-innerHalfW, -spandrelHalfH],
        [innerHalfW, -spandrelHalfH],
        [innerHalfW, spandrelHalfH],
        [-innerHalfW, spandrelHalfH]
    ];
    const holeSegs = 28;
    const oculusHole = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        oculusHole.push([Math.cos(a) * L.rRose, Math.sin(a) * L.rRose]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelOuter, L.spandrelD, 0.008, {
        axis: 'z', holes: [oculusHole], bevelSegments: 2
    });
    const spandrelWall = markNamedPart(makeMesh('rose_spandrel_wall', spandrelGeo, matStone));
    spandrelWall.position.set(0, L.roseCenterY, 0);
    animGroup.add(spandrelWall);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh('wall_top_coping', makeRoundedBox(L.wallW - 0.012, 0.055, L.wallD + 0.018, 0.010, 1, 2.5), matDarkStone);
    copingCap.position.set(0, L.wallH + 0.016, 0);
    animGroup.add(copingCap);

    const dentilGeo = makeRoundedBox(0.085, 0.068, 0.044, 0.006, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const dx = -0.78 + i * 0.26;
        for (const [ft, sgn] of [['f', 1], ['b', -1]]) {
            const dentil = makeMesh(`cornice_dentil_${ft}_${i + 1}`, dentilGeo, matDarkStone);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.026, sgn * (L.wallD * 0.5 + 0.018));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const oculusRingGeo = new THREE.TorusGeometry(L.rRose + 0.018, 0.044, 8, 32);
    for (const [ft, sgn] of [['front', 1], ['back', -1]]) {
        const ring = markNamedPart(makeMesh(`rose_oculus_molding_${ft}`, oculusRingGeo, matTrim));
        ring.position.set(0, L.roseCenterY, sgn * 0.115);
        animGroup.add(ring);
    }
    oculusRingGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rMid, 0.024, 8, 28);
    const midRing = markNamedPart(makeMesh('rose_tracery_mid_ring', midRingGeo, matDarkStone));
    midRing.position.set(0, L.roseCenterY, 0);
    midRing.scale.set(1, 1, 1.35);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rHub, 0.025, 8, 20);
    const hubRing = markNamedPart(makeMesh('rose_tracery_hub_ring', hubRingGeo, matTrim));
    hubRing.position.set(0, L.roseCenterY, 0);
    hubRing.scale.set(1, 1, 1.45);
    animGroup.add(hubRing);
    hubRingGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.074, 0.054, 0.48), 0.020, 0.005, { axis: 'z' }));
    for (const [ft, sgn] of [['front', 1], ['back', -1]]) {
        const boss = makeMesh(`rose_center_boss_${ft}`, bossGeo, matBrass);
        boss.position.set(0, L.roseCenterY, sgn * 0.026);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const rCuspCenter = L.rRose * 0.785;
    const rCusp = Math.min(0.092, (Math.PI * rCuspCenter / L.petalCount) * 0.68);
    const cuspGeo = new THREE.TorusGeometry(rCusp, 0.015, 6, 14);
    const capGeo = new THREE.CylinderGeometry(0.024, 0.020, 0.032, 8);

    for (let i = 0; i < L.petalCount; i++) {
        const a = (i / L.petalCount) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const pA = [ca * L.rHub, L.roseCenterY + sa * L.rHub, 0];
        const pB = [ca * L.rRose, L.roseCenterY + sa * L.rRose, 0];
        makeStrutBetween(`rose_spoke_${i + 1}`, pA, pB, [0.016, 0.018], matTrim, {
            embed: 0.018, radialSeg: 8, parent: animGroup
        });

        const spokeCap = makeMesh(`rose_spoke_capital_${i + 1}`, capGeo, matDarkStone);
        spokeCap.position.set(ca * L.rMid, L.roseCenterY + sa * L.rMid, 0);
        spokeCap.rotation.z = a - Math.PI * 0.5;
        animGroup.add(spokeCap);

        const aMid = ((i + 0.5) / L.petalCount) * Math.PI * 2;
        const cusp = makeMesh(`rose_petal_cusp_${i + 1}`, cuspGeo, matDarkStone);
        cusp.position.set(Math.cos(aMid) * rCuspCenter, L.roseCenterY + Math.sin(aMid) * rCuspCenter, 0);
        cusp.scale.set(1, 1, 1.30);
        animGroup.add(cusp);
    }
    cuspGeo.dispose();
    capGeo.dispose();

    const glassPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        glassPts.push([Math.cos(a) * L.rGlass, Math.sin(a) * L.rGlass]);
    }
    const glassGeo = makeBeveledExtrude(glassPts, 0.014, 0.001, { axis: 'z' });
    const glassPane = markNamedPart(makeMesh('rose_stained_glass_pane', glassGeo, matGlass, false));
    glassPane.position.set(0, L.roseCenterY, 0);
    animGroup.add(glassPane);
    glassGeo.dispose();

    const decalDiam = L.rGlass * 1.94;
    mountSurfaceDecal('rose_glass_art_front', glassPane, matStainedDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('rose_glass_art_back', glassPane, matStainedDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const ashlarSpecs = [
        [-0.88, 0.62, L.wallD * 0.5 + 0.008],
        [0.88, 1.38, L.wallD * 0.5 + 0.008],
        [-0.88, 2.24, L.wallD * 0.5 + 0.008],
        [0.88, 0.72, -(L.wallD * 0.5 + 0.008)],
        [-0.88, 1.92, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.16, 0.13, 0.020, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    if (L.hasGothicButtress) {
        const lowerButtH = L.sillY + 0.28;
        const upperButtH = mainPierH - lowerButtH - 0.14;
        const lowerButtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, lowerButtH, L.wallD + 0.16, 0.012, 2, 2.4));
        const upperButtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, upperButtH, L.wallD + 0.095, 0.010, 2, 2.4));
        const pinnacleGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.068, 0.06], [0.048, 0.24], [0.022, 0.34], [0.032, 0.38], [0, 0.44]
        ], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.855;
            const lowB = markNamedPart(makeMesh(`gothic_buttress_lower_${tag}`, lowerButtGeo, matTrim));
            lowB.position.set(bx, lowerButtH * 0.5, 0);
            animGroup.add(lowB);

            const upB = makeMesh(`gothic_buttress_upper_${tag}`, upperButtGeo, matTrim);
            upB.position.set(bx, lowerButtH + upperButtH * 0.5, 0);
            animGroup.add(upB);

            const pinnacle = markNamedPart(makeMesh(`gothic_pinnacle_${tag}`, pinnacleGeo, matDarkStone));
            pinnacle.position.set(bx, L.wallH - 0.02, 0);
            animGroup.add(pinnacle);
        }
        lowerButtGeo.dispose();
        upperButtGeo.dispose();
        pinnacleGeo.dispose();

        const hoodPts = [];
        const hoodSegs = 14;
        const hoodR = L.rRose + 0.10;
        for (let i = 0; i <= hoodSegs; i++) {
            const u = i / hoodSegs;
            const ang = Math.PI - u * Math.PI;
            const peakLift = Math.sin(u * Math.PI) * 0.14;
            hoodPts.push([Math.cos(ang) * hoodR, L.roseCenterY + Math.sin(ang) * hoodR + peakLift, L.spandrelD * 0.5 + 0.036]);
        }
        const hoodGeo = makeTaperedTube(hoodPts, 0.034, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const hoodArch = markNamedPart(makeMesh('gothic_hood_mold_arch', hoodGeo, matDarkStone));
        animGroup.add(hoodArch);
        hoodGeo.dispose();

        const corbelGeo = makeRoundedBox(0.085, 0.095, 0.075, 0.010, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const corbel = makeMesh(`hood_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matDarkStone);
            corbel.position.set(sgn * hoodR, L.roseCenterY - 0.015, L.spandrelD * 0.5 + 0.024);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    }

    if (L.hasSconceLanterns) {
        const plateGeo = makeRoundedBox(0.072, 0.22, 0.028, 0.008, 1, 2.5);
        const capLanternGeo = makeLatheProfile([
            [0, 0], [0.082, 0], [0.068, 0.04], [0.025, 0.095], [0, 0.125]
        ], 6);
        const baseLanternGeo = makeLatheProfile([
            [0, 0], [0.025, 0.02], [0.066, 0.05], [0.074, 0.07], [0, 0.07]
        ], 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));

        const sconceY = Math.min(L.roseCenterY - 0.12, 1.72);
        const mountZ = L.hasGothicButtress ? (L.wallD * 0.5 + 0.052) : (L.wallD * 0.5 + 0.008);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.855;
            const plate = makeMesh(`sconce_wall_plate_${tag}`, plateGeo, matIron);
            plate.position.set(sx, sconceY, mountZ);
            animGroup.add(plate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sconceY - 0.04, mountZ], [sx, sconceY + 0.02, mountZ + 0.16], 0.014, matIron, {
                embed: 0.015, radialSeg: 6, parent: animGroup
            });

            const lanternZ = mountZ + 0.16;
            const lBase = makeMesh(`sconce_lantern_base_${tag}`, baseLanternGeo, matIron);
            lBase.position.set(sx, sconceY - 0.04, lanternZ);
            animGroup.add(lBase);

            const lCap = makeMesh(`sconce_lantern_cap_${tag}`, capLanternGeo, matIron);
            lCap.position.set(sx, sconceY + 0.14, lanternZ);
            animGroup.add(lCap);

            const lCore = markNamedPart(makeMesh(`sconce_flame_core_${tag}`, flameGeo, matFlame, false));
            lCore.position.set(sx, sconceY + 0.085, lanternZ);
            animGroup.add(lCore);

            for (let b = 0; b < 3; b++) {
                const ba = (b / 3) * Math.PI * 2 + Math.PI * 0.16;
                const bx = sx + Math.cos(ba) * 0.056;
                const bz = lanternZ + Math.sin(ba) * 0.056;
                makeStrutBetween(`sconce_bar_${tag}_${b + 1}`, [bx, sconceY + 0.025, bz], [bx, sconceY + 0.145, bz], 0.007, matBrass, {
                    embed: 0.008, radialSeg: 6, parent: animGroup
                });
            }
        }
        plateGeo.dispose();
        capLanternGeo.dispose();
        baseLanternGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.055, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rose_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
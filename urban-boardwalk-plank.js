// Asset: urban_boardwalk_plank | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m urban waterfront boardwalk promenade with sculpted planks, granite curbs, drainage grates, brass plaque & railings.
export const meta = {
    id: 'urban_boardwalk_plank',
    name: 'Urban Boardwalk Plank',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'pedestrian_promenade'],
    sceneTags: ['boardwalk', 'plank', 'urban', 'promenade', 'waterfront', 'city', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_cedar', options: ['coastal_cedar', 'weathered_teak', 'midnight_pier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.24, step: 0.02 },
        plankCount: { type: 'number', group: 'structure', default: 16, min: 12, max: 20, step: 2 },
        hasRailing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Coastal Cedar Promenade', values: { colorway: 'coastal_cedar', accentColor: '', curbHeight: 0.18, plankCount: 16, hasRailing: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Deck', values: { colorway: 'coastal_cedar', accentColor: '', curbHeight: 0.12, plankCount: 12, hasRailing: false, nightMode: false } },
        grand_max: { label: 'High-Curb Teak Pier', values: { colorway: 'weathered_teak', accentColor: '', curbHeight: 0.24, plankCount: 20, hasRailing: true, nightMode: false } },
        night_or_state: { label: 'Midnight Lit Pier', values: { colorway: 'midnight_pier', accentColor: '#FF9E2C', curbHeight: 0.20, plankCount: 18, hasRailing: true, nightMode: true } },
        alt_silhouette: { label: 'Wide-Plank Open Walk', values: { colorway: 'weathered_teak', accentColor: '#00E5FF', curbHeight: 0.16, plankCount: 14, hasRailing: false, nightMode: false } }
    },
    relatedAssets: ['urban_boardwalk_corner', 'waterfront_lamp_post', 'city_park_bench', 'harbor_mooring_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_cedar', 'weathered_teak', 'midnight_pier'], 'coastal_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.24, 0.18);
    const plankCount = clampInt(options.plankCount, 12, 20, 16);
    const hasRailing = options.hasRailing !== undefined ? Boolean(options.hasRailing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, plankCount, hasRailing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_cedar: { plankA: '#9C6B3F', plankB: '#855832', joist: '#52341C', curb: '#878E99', metal: '#3B434E', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_teak: { plankA: '#7F6A56', plankB: '#6C5947', joist: '#463A2F', curb: '#96928A', metal: '#454C56', brass: '#C79B50', glow: '#FFB74D' },
        midnight_pier: { plankA: '#5C4A3D', plankB: '#4A3B30', joist: '#2D241E', curb: '#4A525E', metal: '#2E3642', brass: '#C49645', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.14;
    const joistH = 0.10;
    const plankH = 0.068;
    const deckTopY = baseH + joistH - 0.015 + plankH - 0.014;
    const curbTopY = deckTopY + curbHeight;
    const copingTopY = curbTopY + 0.036;

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.4,
        curbW: 0.8,
        baseH,
        joistH,
        plankH,
        deckTopY,
        curbH: curbHeight,
        curbTopY,
        copingTopY,
        railPostH: 0.86,
        plankCount
    });

    const matPlankA = makeMat('mat_bw_plank_a', 'wood_natural', {
        color: pal.plankA, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matPlankB = makeMat('mat_bw_plank_b', 'wood_natural', {
        color: pal.plankB, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matJoist = makeMat('mat_bw_joist', 'wood_natural', {
        color: pal.joist, roughness: 0.82, metalness: 0.02
    });
    const matCurb = makeMat('mat_bw_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_bw_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bw_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241C';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F4DFB0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.5, h * 0.36, w - 90);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('BOARDWALK', w * 0.5, h * 0.62, w - 90);
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.80);
        ctx.lineTo(w * 0.50, h * 0.72);
        ctx.lineTo(w * 0.64, h * 0.80);
        ctx.strokeStyle = '#F4DFB0';
        ctx.lineWidth = 7;
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.38, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bw_plank_a) matByName.mat_bw_plank_a.color.set(p.plankA);
        if (matByName.mat_bw_plank_b) matByName.mat_bw_plank_b.color.set(p.plankB);
        if (matByName.mat_bw_joist) matByName.mat_bw_joist.color.set(p.joist);
        if (matByName.mat_bw_curb) matByName.mat_bw_curb.color.set(p.curb);
        if (matByName.mat_bw_metal) matByName.mat_bw_metal.color.set(p.metal);
        if (matByName.mat_bw_brass) matByName.mat_bw_brass.color.set(p.brass);
        if (matByName.mat_bw_glow) {
            matByName.mat_bw_glow.color.set(g);
            setDayEmissive(matByName.mat_bw_glow, g, 0.22);
            setNightEmissive(matByName.mat_bw_glow, g, 1.55);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'boardwalk_sub_base',
        makeRoundedBox(L.deckW + 0.04, L.baseH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matCurb
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subBase);

    const joistGeo = makeRoundedBox(0.18, L.joistH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const joistXs = [-1.72, -0.58, 0.58, 1.72];
    for (let i = 0; i < joistXs.length; i++) {
        const joist = markNamedPart(makeMesh(`boardwalk_joist_${i + 1}`, joistGeo, matJoist));
        joist.position.set(joistXs[i], L.baseH + L.joistH * 0.5 - 0.015, 0);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const pitch = L.snap / L.plankCount;
    const plankGap = 0.022;
    const plankD = Math.max(0.14, pitch - plankGap);
    const plankW = L.deckW - 0.05;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankH, plankD, 0.010, { segments: 1, smoothness: 2.4 }));
    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.snap * 0.5 + (i + 0.5) * pitch;
        const useAlt = (i % 3 === 1) || (rand() > 0.62);
        const plank = makeMesh(`boardwalk_plank_${i + 1}`, plankGeo, useAlt ? matPlankB : matPlankA);
        const dy = (rand() - 0.5) * 0.004;
        const rotZ = (rand() - 0.5) * 0.004;
        plank.position.set(0, L.deckTopY - L.plankH * 0.5 + dy, pz);
        plank.rotation.z = rotZ;
        if (i === 0 || i === Math.floor(L.plankCount * 0.5)) markNamedPart(plank);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.018, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.016, 6);
    const drainGeo = makeRecessedPanel(0.30, 0.046, 0.54, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const stepHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.064, 0.24, 0.008, 1, 2.5));
    const stepLensGeo = makeRoundedBox(0.018, 0.032, 0.17, 0.004, 1, 2.6);

    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.032, 0.16, 0.008, 1, 2.5));
    const postShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.railPostH, 0.088, 0.012, 1, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.038, 0.112, 0.010, 1, 2.5));
    const postLensGeo = makeRoundedBox(0.072, 0.068, 0.072, 0.006, 1, 2.6);
    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, 0.062, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const cableGeo = new THREE.CylinderGeometry(0.011, 0.011, L.snap, 6);
    cableGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const runnerX = sgn * 1.42;
        const runner = markNamedPart(makeMesh(`boardwalk_steel_runner_${tag}`, runnerGeo, matMetal));
        runner.position.set(runnerX, L.deckTopY + 0.005, 0);
        animGroup.add(runner);

        for (let bi = 0; bi < 6; bi++) {
            const bz = -2.5 + bi * 1.0;
            const bolt = makeMesh(`boardwalk_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(runnerX, L.deckTopY + 0.016, bz);
            animGroup.add(bolt);
        }

        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`boardwalk_curb_${tag}`, makeRoundedBox(L.curbW, L.curbTopY, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matCurb));
        curb.position.set(curbX, L.curbTopY * 0.5, 0);
        animGroup.add(curb);

        const copingW = L.curbW - 0.14;
        const copingX = curbX + sgn * 0.04;
        const coping = markNamedPart(makeMesh(`boardwalk_coping_${tag}`, makeRoundedBox(copingW, 0.044, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matCurb));
        coping.position.set(copingX, L.curbTopY + 0.014, 0);
        animGroup.add(coping);

        const drain = markNamedPart(makeMesh(`boardwalk_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.deckW * 0.5 - 0.19), L.deckTopY - 0.014, sgn * 1.35);
        animGroup.add(drain);

        for (const lz of [-1.8, 0, 1.8]) {
            const hMesh = makeMesh(`step_light_housing_${tag}_${lz}`, stepHousingGeo, matBrass);
            hMesh.position.set(sgn * (L.deckW * 0.5 - 0.010), L.deckTopY + L.curbH * 0.48, lz);
            const lMesh = makeMesh(`step_light_lens_${tag}_${lz}`, stepLensGeo, matGlow, false);
            lMesh.position.set(sgn * (L.deckW * 0.5 - 0.030), L.deckTopY + L.curbH * 0.48, lz);
            animGroup.add(hMesh, lMesh);
        }

        if (hasRailing) {
            const railX = sgn * (L.deckW * 0.5 + L.curbW - 0.16);
            for (const pz of [-2.0, 0, 2.0]) {
                const pBase = makeMesh(`railing_base_${tag}_${pz}`, postBaseGeo, matMetal);
                pBase.position.set(railX, L.copingTopY + 0.004, pz);
                const pShaft = makeMesh(`railing_post_${tag}_${pz}`, postShaftGeo, matMetal);
                pShaft.position.set(railX, L.copingTopY + L.railPostH * 0.5, pz);
                const pLens = makeMesh(`railing_lens_${tag}_${pz}`, postLensGeo, matGlow, false);
                pLens.position.set(railX, L.copingTopY + L.railPostH - 0.07, pz);
                const pCap = makeMesh(`railing_cap_${tag}_${pz}`, postCapGeo, matBrass);
                pCap.position.set(railX, L.copingTopY + L.railPostH + 0.012, pz);
                animGroup.add(pBase, pShaft, pLens, pCap);
            }
            const topRail = markNamedPart(makeMesh(`railing_handrail_${tag}`, handrailGeo, matPlankA));
            topRail.position.set(railX, L.copingTopY + L.railPostH + 0.046, 0);
            animGroup.add(topRail);

            for (const [ci, cy] of [[1, 0.34], [2, 0.58]]) {
                const cable = makeMesh(`railing_cable_${tag}_${ci}`, cableGeo, matMetal);
                cable.position.set(railX, L.copingTopY + cy, 0);
                animGroup.add(cable);
            }
        }
    }

    runnerGeo.dispose();
    boltGeo.dispose();
    drainGeo.dispose();
    stepHousingGeo.dispose();
    stepLensGeo.dispose();
    postBaseGeo.dispose();
    postShaftGeo.dispose();
    postCapGeo.dispose();
    postLensGeo.dispose();
    handrailGeo.dispose();
    cableGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'boardwalk_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.022, 0.56, 0.006, 1, 2.6)),
        matBrass
    ));
    plaqueBase.position.set(L.deckW * 0.5 + L.curbW * 0.5 - 0.08, L.copingTopY + 0.008, 1.05);
    animGroup.add(plaqueBase);

    mountSurfaceDecal('boardwalk_plaque_decal', plaqueBase, matPlaqueDecal, [0.34, 0.48], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_boardwalk_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
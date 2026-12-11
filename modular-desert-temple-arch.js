// Asset: modular_desert_temple_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m Desert Temple Archway with carved sandstone piers, lotus pilasters, gilded sun-disc keystone & optional braziers.

export const meta = {
    id: 'modular_desert_temple_arch',
    name: 'Modular Desert Temple Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['desert', 'temple', 'arch', 'modular', 'sandstone', 'egypt', 'ruin', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_sandstone', options: ['sunbaked_sandstone', 'ochre_red_temple', 'moonlit_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.0, max: 1.28, step: 0.04 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cavetto_frieze', options: ['cavetto_frieze', 'crenellated_pylon', 'clean_lintel'] },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunbaked Temple Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 3.0, archWidth: 1.16, topTrimStyle: 'cavetto_frieze', hasBrazierSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Sandstone Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 2.6, archWidth: 1.04, topTrimStyle: 'clean_lintel', hasBrazierSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Red Pylon Arch',
            values: { colorway: 'ochre_red_temple', accentColor: '', wallHeight: 3.4, archWidth: 1.24, topTrimStyle: 'crenellated_pylon', hasBrazierSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Temple Night',
            values: { colorway: 'moonlit_limestone', accentColor: '#00E5FF', wallHeight: 3.2, archWidth: 1.16, topTrimStyle: 'cavetto_frieze', hasBrazierSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Fortified Ochre Gate',
            values: { colorway: 'ochre_red_temple', accentColor: '#FF9E2C', wallHeight: 3.0, archWidth: 1.08, topTrimStyle: 'crenellated_pylon', hasBrazierSconces: false, nightMode: false }
        }
    },
    relatedAssets: [
        'desert_temple_wall_2m',
        'desert_temple_pillar_2m',
        'desert_temple_brazier_prop',
        'desert_temple_obelisk_landmark'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_sandstone', 'ochre_red_temple', 'moonlit_limestone'], 'sunbaked_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archWidth = clamp(options.archWidth, 1.0, 1.28, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['cavetto_frieze', 'crenellated_pylon', 'clean_lintel'], 'cavetto_frieze');
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, topTrimStyle, hasBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunbaked_sandstone: {
            stone: '#D6B684',
            trim: '#B28C5A',
            sand: '#E2C285',
            lapis: '#2A7B88',
            brass: '#D4A24C',
            bronze: '#4D3B2C',
            flame: '#FF9E2C'
        },
        ochre_red_temple: {
            stone: '#C47C56',
            trim: '#915236',
            sand: '#D9A779',
            lapis: '#1F6E7A',
            brass: '#DFAA4E',
            bronze: '#3D2E28',
            flame: '#FF7B29'
        },
        moonlit_limestone: {
            stone: '#C6C3B8',
            trim: '#8D8C86',
            sand: '#D4CEBE',
            lapis: '#28668F',
            brass: '#C9A85C',
            bronze: '#3A414A',
            flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const corniceH = topTrimStyle === 'crenellated_pylon' ? 0.28 : 0.24;
    const entablatureH = 0.28;
    const entablatureBotY = wallHeight - corniceH - entablatureH;
    const archSpringY = Math.min(1.66, Math.max(1.36, entablatureBotY - 0.72));
    const archRiseY = Math.min(archWidth * 0.44, entablatureBotY - archSpringY - 0.16);
    const archApexY = archSpringY + archRiseY;
    const sidePierW = (2.0 - archWidth) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.38,
        dadoCapH: 0.06,
        archW: archWidth,
        archHalfW: archWidth * 0.5,
        sidePierW,
        pilasterW: 0.11,
        archSpringY,
        archRiseY,
        archApexY,
        entablatureH,
        entablatureBotY,
        corniceH,
        corniceBotY: wallHeight - corniceH,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.92,
        metalness: 0.0,
        microKind: 'stone',
        aoYRange: [0, 0.25]
    });
    const matLapis = makeMat('mat_lapis_inlay', 'secondary_trim', {
        color: pal.lapis,
        roughness: 0.34,
        metalness: 0.12
    });
    const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBronze = makeMat('mat_dark_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHieroglyph = makeCanvasDecal('decal_temple_hieroglyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.lapis,
            transparentBg: true
        });
    }, { width: 256, height: 512, roughness: 0.78, metalness: 0.08 });

    const decalSunburst = makeCanvasDecal('decal_temple_sunburst', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.lapis,
            transparentBg: true
        });
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_lapis_inlay) matByName.mat_lapis_inlay.color.set(p.lapis);
        if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
        if (matByName.mat_dark_bronze) matByName.mat_dark_bronze.color.set(p.bronze);
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(f);
            setDayEmissive(matByName.mat_brazier_flame, f, 0.42);
            setNightEmissive(matByName.mat_brazier_flame, f, 1.65);
        }
    });

    // 1. Primary Flush-Mating Side Piers (exact x = +/-1.000m flat mating faces)
    const pierGeo = makeRoundedBox(L.sidePierW, L.entablatureBotY, L.wallD, 0.012, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });

    const dadoW = L.sidePierW - 0.010;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.056, 0.012, 1, L.smoothness);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW - 0.008, L.dadoCapH, L.wallD + 0.036, 0.010, 1, L.smoothness));

    const pilasterH = L.archSpringY - L.dadoH - L.dadoCapH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH + 0.02, L.wallD + 0.048, 0.014, 1, L.smoothness));
    const pilasterBaseGeo = makeRoundedBox(L.pilasterW + 0.036, 0.09, L.wallD + 0.072, 0.012, 1, L.smoothness);

    const capitalPts = [
        [0, 0.0],
        [0.058, 0.0],
        [0.068, 0.035],
        [0.095, 0.11],
        [0.105, 0.155],
        [0.098, 0.18],
        [0, 0.18]
    ];
    const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile(capitalPts, 10, [0.95, 1.0, 1.35], 38));

    const steleOuterSpan = L.sidePierW - L.pilasterW - 0.036;
    const steleW = Math.max(0.14, Math.min(0.24, steleOuterSpan));
    const steleH = Math.min(1.06, L.archSpringY - L.dadoH - 0.24);
    const steleGeo = makeRecessedPanel(steleW, steleH, 0.044, 0.026, 0.018, 0.008, { upAxis: '+z' });
    const backBandGeo = makeRoundedBox(steleW + 0.02, 0.12, 0.028, 0.008, 1, L.smoothness);

    const sandDriftGeo = makeFaceted(makeRoundedBox(L.sidePierW * 0.72, 0.085, 0.12, 0.024, 1, 2.2, 0.45));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierCenterX = sgn * (1.0 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierCenterX, L.entablatureBotY * 0.5, 0);
        animGroup.add(pier);

        const dadoCenterX = sgn * (0.995 - dadoW * 0.5);
        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(dadoCenterX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(dadoCenterX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const pilasterX = sgn * (L.archHalfW + L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + L.dadoCapH + pilasterH * 0.5 - 0.01, 0);
        animGroup.add(pilaster);

        const pilasterBase = makeMesh(`arch_pilaster_base_${tag}`, pilasterBaseGeo, matTrim);
        pilasterBase.position.set(pilasterX, L.dadoH + L.dadoCapH + 0.035, 0);
        animGroup.add(pilasterBase);

        const capital = markNamedPart(makeMesh(`arch_capital_${tag}`, capitalGeo, matBrass));
        capital.position.set(pilasterX, L.archSpringY - 0.16, 0);
        animGroup.add(capital);

        const steleX = sgn * (L.archHalfW + L.pilasterW + 0.018 + steleW * 0.5);
        const steleY = L.dadoH + L.dadoCapH + steleH * 0.5 + 0.12;
        const stele = markNamedPart(makeMesh(`pier_stele_front_${tag}`, steleGeo, matTrim));
        stele.position.set(steleX, steleY, L.wallD * 0.5 + 0.022);
        animGroup.add(stele);

        mountSurfaceDecal(`decal_hieroglyph_${tag}`, stele, decalHieroglyph, [steleW - 0.056, steleH - 0.06], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.018,
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const backBand = makeMesh(`pier_band_back_${tag}`, backBandGeo, matTrim);
        backBand.position.set(steleX, steleY, -(L.wallD * 0.5 + 0.010));
        animGroup.add(backBand);

        const sandDrift = makeMesh(`sand_drift_${tag}`, sandDriftGeo, matSand);
        sandDrift.position.set(sgn * Math.min(0.84, L.archHalfW + L.sidePierW * 0.52), 0.042, L.wallD * 0.5 + 0.05);
        sandDrift.rotation.y = sgn * 0.14;
        animGroup.add(sandDrift);
    }

    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    capitalGeo.dispose();
    steleGeo.dispose();
    backBandGeo.dispose();
    sandDriftGeo.dispose();

    // 2. Sculpted Pointed-Ogee Desert Arch Spandrel & Proud Voussoir Ring
    const archSteps = 14;
    const evalArchY = (u) => {
        const ax = Math.abs(u);
        const circ = Math.sqrt(Math.max(0, 1.0 - ax * ax));
        const point = Math.pow(Math.max(0, 1.0 - ax), 1.35);
        return L.archSpringY + L.archRiseY * (circ * 0.72 + point * 0.28);
    };

    const spandrelPts = [
        [-L.archHalfW, L.archSpringY],
        [-L.archHalfW, L.entablatureBotY],
        [L.archHalfW, L.entablatureBotY],
        [L.archHalfW, L.archSpringY]
    ];
    for (let i = 0; i <= archSteps; i++) {
        const u = 1.0 - (2.0 * i) / archSteps;
        spandrelPts.push([u * L.archHalfW, evalArchY(u)]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.016, 0.006, { axis: 'z', bevelSegments: 2 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const ringThick = 0.092;
    const ringPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const u = -1.0 + (2.0 * i) / archSteps;
        const rx = u * (L.archHalfW + ringThick);
        const ry = evalArchY(u) + ringThick * (0.72 + 0.28 * (1.0 - Math.abs(u)));
        ringPts.push([Math.max(-0.985, Math.min(0.985, rx)), Math.min(L.entablatureBotY - 0.008, ry)]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const u = -1.0 + (2.0 * i) / archSteps;
        ringPts.push([u * L.archHalfW, evalArchY(u)]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, L.wallD + 0.044, 0.010, { axis: 'z', bevelSegments: 2 }));
    const archRing = markNamedPart(makeMesh('arch_voussoir_ring', ringGeo, matTrim));
    animGroup.add(archRing);
    ringGeo.dispose();

    // 3. Hero Gilded Sun-Disc Keystone (Front + Back Relief)
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.135], [0.125, 0.135], [0.078, -0.115], [-0.078, -0.115]],
        L.wallD + 0.074,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archApexY + 0.055, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rSun = 0.072;
    const sunDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016],
        [rSun, -0.016],
        [rSun, 0.008],
        [rSun * 0.82, 0.022],
        [0, 0.022]
    ], 14, null, 35));
    const rGem = 0.036;
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(rGem, 0));

    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const sunDisc = markNamedPart(makeMesh(`arch_sun_disc_${zTag}`, sunDiscGeo, matBrass));
        sunDisc.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        sunDisc.position.set(0, L.archApexY + 0.06, zSgn * (L.wallD * 0.5 + 0.042));
        animGroup.add(sunDisc);

        const gem = makeMesh(`arch_sun_gem_${zTag}`, gemGeo, matLapis);
        gem.scale.set(1.0, 1.0, 0.55);
        gem.position.set(0, L.archApexY + 0.06, zSgn * (L.wallD * 0.5 + 0.062));
        animGroup.add(gem);
    }
    sunDiscGeo.dispose();
    gemGeo.dispose();

    // 4. Upper Entablature, Torus Roll & Sunburst Frieze (Strict 2.000m flush core)
    const entabGeo = makeRoundedBox(L.wallW, L.entablatureH, L.wallD, 0.010, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const entablature = markNamedPart(makeMesh('wall_entablature', entabGeo, matStone));
    entablature.position.set(0, L.entablatureBotY + L.entablatureH * 0.5, 0);
    animGroup.add(entablature);
    entabGeo.dispose();

    const torusRollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, L.wallD + 0.056, 0.022, 2, 2.2));
    const torusRoll = markNamedPart(makeMesh('wall_torus_roll', torusRollGeo, matBrass));
    torusRoll.position.set(0, L.entablatureBotY + 0.014, 0);
    animGroup.add(torusRoll);
    torusRollGeo.dispose();

    mountSurfaceDecal('decal_sunburst_frieze', entablature, decalSunburst, [1.56, L.entablatureH - 0.07], {
        face: '+z',
        offsetUV: [0, 0.015],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 5. Configurable Top Cornice Trim (`topTrimStyle` structure knob)
    if (topTrimStyle === 'cavetto_frieze') {
        const corniceCore = markNamedPart(makeMesh(
            'wall_cornice',
            makeRoundedBox(L.wallW, L.corniceH * 0.62, L.wallD + 0.064, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        corniceCore.position.set(0, L.corniceBotY + L.corniceH * 0.31, 0);
        animGroup.add(corniceCore);

        const cavettoCap = markNamedPart(makeMesh(
            'wall_cavetto_lip',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.corniceH * 0.42, L.wallD + 0.13, 0.016, 1, L.smoothness, 1.12)),
            matTrim
        ));
        cavettoCap.position.set(0, L.wallH - L.corniceH * 0.21, 0);
        animGroup.add(cavettoCap);

        const dentilGeo = makeRoundedBox(0.11, 0.075, L.wallD + 0.10, 0.010, 1, L.smoothness);
        for (let i = 0; i < 7; i++) {
            const dx = -0.78 + i * 0.26;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, i % 2 === 0 ? matLapis : matBrass);
            dentil.position.set(dx, L.corniceBotY + L.corniceH * 0.46, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'crenellated_pylon') {
        const baseBandH = L.corniceH * 0.44;
        const corniceBase = markNamedPart(makeMesh(
            'wall_cornice',
            makeRoundedBox(L.wallW, baseBandH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        corniceBase.position.set(0, L.corniceBotY + baseBandH * 0.5, 0);
        animGroup.add(corniceBase);

        const merlonH = L.corniceH - baseBandH;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, merlonH, L.wallD + 0.056, 0.014, 1, L.smoothness, 0.84));
        const merlonCapGeo = makeRoundedBox(0.16, 0.036, L.wallD + 0.036, 0.008, 1, L.smoothness);
        for (let i = 0; i < 5; i++) {
            const mx = -0.76 + i * 0.38;
            const merlon = makeMesh(`pylon_merlon_${i + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, L.corniceBotY + baseBandH + merlonH * 0.5, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`pylon_merlon_cap_${i + 1}`, merlonCapGeo, matBrass);
            mCap.position.set(mx, L.wallH - 0.018, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const corniceClean = markNamedPart(makeMesh(
            'wall_cornice',
            makeRoundedBox(L.wallW, L.corniceH * 0.72, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        corniceClean.position.set(0, L.corniceBotY + L.corniceH * 0.36, 0);
        animGroup.add(corniceClean);

        const corniceCap = markNamedPart(makeMesh(
            'wall_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.014, L.corniceH * 0.30, L.wallD + 0.092, 0.012, 1, L.smoothness)),
            matStone
        ));
        corniceCap.position.set(0, L.wallH - L.corniceH * 0.15, 0);
        animGroup.add(corniceCap);
    }

    // 6. Top-Down Capstone Slabs & Seed-Driven Ashlar Masonry Relief (4-View Polish)
    const capSlabGeo = makeRoundedBox(0.86, 0.022, L.wallD + 0.016, 0.006, 1, L.smoothness);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slab = makeMesh(`top_capstone_${tag}`, capSlabGeo, matStone);
        slab.position.set(sgn * 0.48, L.wallH - 0.012, 0);
        animGroup.add(slab);
    }
    capSlabGeo.dispose();

    const ashlarSpecs = [
        [-0.80, 0.74, L.wallD * 0.5 + 0.008],
        [0.82, 1.98, L.wallD * 0.5 + 0.008],
        [-0.78, 1.88, -(L.wallD * 0.5 + 0.008)],
        [0.78, 0.88, -(L.wallD * 0.5 + 0.008)],
        [0.0, L.entablatureBotY + L.entablatureH * 0.52, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.11, 0.020, 0.006, 1, L.smoothness);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matStone);
        block.position.set(sp[0], Math.min(L.entablatureBotY + 0.16, sp[1]), sp[2]);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 7. Optional Wall-Mounted Desert Brazier Sconces (`hasBrazierSconces` structure knob)
    if (hasBrazierSconces) {
        const rBowl = 0.082;
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0],
            [0.032, 0.0],
            [0.045, 0.035],
            [rBowl, 0.095],
            [rBowl * 0.94, 0.115],
            [rBowl * 0.65, 0.092],
            [0, 0.088]
        ], 12, null, 36));
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.18, 0.026, 0.010, 1, L.smoothness));
        const flameCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const emberGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.046, 0.024], [0, 0.032]], 10);

        const sconceXAbs = Math.min(0.84, L.archHalfW + L.sidePierW * 0.54);
        const sconceY = Math.min(L.archSpringY + 0.02, 1.72);
        const wallFrontZ = L.wallD * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceXAbs;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, plateGeo, matBronze));
            plate.position.set(sx, sconceY, wallFrontZ + 0.010);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_arm_${tag}`,
                [sx, sconceY - 0.04, wallFrontZ + 0.01],
                [sx, sconceY + 0.04, wallFrontZ + 0.145],
                [0.018, 0.015],
                matBronze,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBrass));
            bowl.position.set(sx, sconceY + 0.025, wallFrontZ + 0.145);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matBronze);
            ember.position.set(sx, sconceY + 0.105, wallFrontZ + 0.145);
            animGroup.add(ember);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameCoreGeo, matFlame, false));
            flame.scale.set(0.85, 1.38, 0.85);
            flame.position.set(sx, sconceY + 0.185, wallFrontZ + 0.145);
            animGroup.add(flame);
        }

        bowlGeo.dispose();
        plateGeo.dispose();
        flameCoreGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Standard 2.0m Modular Snap Sockets & Passable Walk-Through Arch Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_mount', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pier_left',
        type: 'box',
        parentNode: animGroup,
        center: [1.0 - L.sidePierW * 0.5, L.entablatureBotY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.entablatureBotY * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_right',
        type: 'box',
        parentNode: animGroup,
        center: [-(1.0 - L.sidePierW * 0.5), L.entablatureBotY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.entablatureBotY * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });
    const lintelColH = L.wallH - L.archApexY;
    addCollider({
        name: 'col_arch_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archApexY + lintelColH * 0.5, 0],
        halfExtents: [1.0, lintelColH * 0.5, L.wallD * 0.58],
        layer: 'architecture'
    });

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
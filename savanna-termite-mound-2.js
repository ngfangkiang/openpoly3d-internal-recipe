// Asset: savanna_termite_mound | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Cathedral Macrotermes termite mound diorama with buttressed ventilation chimneys,
// sculpted red-earth plinth, optional dwarf acacia scrub, and night fungal glow.

export const meta = {
    id: 'savanna_termite_mound',
    name: 'Savanna Termite Mound',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['natural_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['savanna', 'outback', 'termite_mound', 'nature', 'rock_scatter', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_ochre', options: ['red_ochre', 'sun_terracotta', 'pale_laterite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.2, step: 0.25 },
        spireCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasAcaciaScrub: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Ochre Cathedral',
            values: { colorway: 'red_ochre', accentColor: '', moundHeight: 3.2, spireCount: 3, hasAcaciaScrub: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Laterite Cone',
            values: { colorway: 'pale_laterite', accentColor: '', moundHeight: 2.2, spireCount: 1, hasAcaciaScrub: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Terracotta Citadel',
            values: { colorway: 'sun_terracotta', accentColor: '', moundHeight: 4.2, spireCount: 4, hasAcaciaScrub: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Dusk Spore Vent',
            values: { colorway: 'red_ochre', accentColor: '#FF9E2C', moundHeight: 3.45, spireCount: 3, hasAcaciaScrub: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Spire Sun Mound',
            values: { colorway: 'sun_terracotta', accentColor: '#FFBE42', moundHeight: 3.7, spireCount: 2, hasAcaciaScrub: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_baobab_tree', 'savanna_watering_hole', 'savanna_safari_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeRecessedPanel,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_ochre', 'sun_terracotta', 'pale_laterite'], 'red_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 2.2, 4.2, 3.2);
    const spireCount = clampInt(options.spireCount, 1, 4, 3);
    const hasAcaciaScrub = options.hasAcaciaScrub !== undefined ? Boolean(options.hasAcaciaScrub) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, spireCount, hasAcaciaScrub, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_ochre: {
            clay: '#B85A3A',
            crust: '#8E3E26',
            earth: '#9E5B3B',
            rock: '#7D6A58',
            bark: '#6A4A30',
            canopy: '#7EA044',
            grass: '#C7A24E',
            amber: '#D98A32',
            glow: '#FF9E2C'
        },
        sun_terracotta: {
            clay: '#CE6F42',
            crust: '#9A4828',
            earth: '#B57247',
            rock: '#8B745E',
            bark: '#6E4C2E',
            canopy: '#8AA846',
            grass: '#D4B058',
            amber: '#E59B38',
            glow: '#FFAE38'
        },
        pale_laterite: {
            clay: '#C89B6E',
            crust: '#9B704B',
            earth: '#AE845A',
            rock: '#867A6C',
            bark: '#654D38',
            canopy: '#739447',
            grass: '#BFA25A',
            amber: '#D49A42',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = moundHeight * S;
    const L = strictLayout({
        S,
        plinthH: 0.22 * S,
        rPlinth: 1.72 * S,
        apronH: 0.28 * S,
        rApron: 1.38 * S,
        moundH: baseH,
        rCoreBase: 0.96 * S,
        rChimneyBase: 0.56 * S,
        rChimneyTop: 0.21 * S,
        spireCount,
        hasAcaciaScrub
    });

    const matClay = makeMat('mat_mound_clay', 'primary_surface', {
        color: pal.clay,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.52,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrust = makeMat('mat_mound_crust', 'secondary_trim', {
        color: pal.crust,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.48
    });
    const matEarth = makeMat('mat_savanna_earth', 'stone_mineral', {
        color: pal.earth,
        roughness: 0.91,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.56
    });
    const matRock = makeMat('mat_savanna_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matCavity = makeMat('mat_mound_cavity', 'secondary_trim', {
        color: '#2B1B15',
        roughness: 0.94,
        metalness: 0.0
    });
    const matBark = makeMat('mat_acacia_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matCanopy = makeMat('mat_acacia_canopy', 'primary_surface', {
        color: pal.canopy,
        roughness: 0.48,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.58
    });
    const matAmber = makeMat('mat_resin_nodule', 'metal_hardware', {
        color: pal.amber,
        roughness: 0.16,
        metalness: 0.14,
        hdrClearcoat: 0.65
    });
    const matFungusGlow = makeMat('mat_mound_fungus_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        baseColor: '#8B7034',
        tipColor: pal.grass
    });
    const matGrassClump = makeMat('mat_savanna_grass', 'cloth_accent', {
        color: '#FFFFFF',
        map: grassTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.80,
        metalness: 0.01,
        aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mound_clay) matByName.mat_mound_clay.color.set(p.clay);
        if (matByName.mat_mound_crust) matByName.mat_mound_crust.color.set(p.crust);
        if (matByName.mat_savanna_earth) matByName.mat_savanna_earth.color.set(p.earth);
        if (matByName.mat_savanna_rock) matByName.mat_savanna_rock.color.set(p.rock);
        if (matByName.mat_acacia_bark) matByName.mat_acacia_bark.color.set(p.bark);
        if (matByName.mat_acacia_canopy) matByName.mat_acacia_canopy.color.set(p.canopy);
        if (matByName.mat_resin_nodule) matByName.mat_resin_nodule.color.set(p.amber);
        if (matByName.mat_mound_fungus_glow) {
            matByName.mat_mound_fungus_glow.color.set(g);
            setDayEmissive(matByName.mat_mound_fungus_glow, g, 0.18);
            setNightEmissive(matByName.mat_mound_fungus_glow, g, 1.55);
        }
    });

    // 1. Stepped Savanna Diorama Plinth & Red-Earth Apron (y >= 0)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.38],
        [L.rPlinth * 0.97, L.plinthH * 0.84],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('savanna_plinth_base', makeLatheProfile(plinthPts, 24, [1.04, 1.0, 0.96]), matEarth));
    animGroup.add(plinthMesh);

    const apronBaseY = L.plinthH - 0.02 * S;
    const apronPts = [
        [0, 0],
        [L.rApron, 0],
        [L.rApron * 0.94, L.apronH * 0.45],
        [L.rApron * 0.78, L.apronH * 0.88],
        [L.rApron * 0.66, L.apronH],
        [0, L.apronH]
    ];
    const apronMesh = markNamedPart(makeMesh('mound_earth_apron', makeLatheProfile(apronPts, 22, [1.02, 1.0, 0.94]), matCrust));
    apronMesh.position.set(-0.04 * S, apronBaseY, 0.02 * S);
    animGroup.add(apronMesh);

    const groundY = apronBaseY + L.apronH - 0.05 * S;

    // 2. Primary Organic Mound Core (makeImplicitBlob with buttresses + carved vent pockets)
    const coreH = L.moundH * 0.64;
    const implicitGeo = makeImplicitBlob([
        { op: 'add', a: [0, 0.10 * S, 0], b: [0.04 * S, coreH, -0.02 * S], r: [L.rCoreBase * 0.88, L.rCoreBase * 0.38], k: 0.24 },
        { op: 'add', a: [-0.46 * S, 0.06 * S, 0.24 * S], b: [-0.26 * S, coreH * 0.62, 0.12 * S], r: [0.42 * S, 0.22 * S], k: 0.22 },
        { op: 'add', a: [0.48 * S, 0.06 * S, 0.18 * S], b: [0.24 * S, coreH * 0.56, 0.08 * S], r: [0.40 * S, 0.20 * S], k: 0.22 },
        { op: 'add', a: [0.16 * S, 0.06 * S, -0.48 * S], b: [0.06 * S, coreH * 0.70, -0.24 * S], r: [0.44 * S, 0.24 * S], k: 0.24 },
        { op: 'add', a: [-0.34 * S, 0.06 * S, -0.36 * S], b: [-0.18 * S, coreH * 0.52, -0.18 * S], r: [0.36 * S, 0.18 * S], k: 0.20 },
        { op: 'sub', pos: [0.02 * S, 0.30 * S, 0.78 * S], r: 0.24 * S, k: 0.08 },
        { op: 'sub', pos: [-0.42 * S, coreH * 0.52, -0.34 * S], r: 0.18 * S, k: 0.07 },
        { op: 'sub', pos: [0.44 * S, coreH * 0.44, 0.32 * S], r: 0.16 * S, k: 0.07 }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.028 * S, noiseFreq: 3.4, creaseAO: 0.32, seed: 109 });
    const coreMesh = markNamedPart(makeMesh('termite_mound_core', implicitGeo, matClay));
    coreMesh.position.set(0, groundY - 0.12 * S, 0);
    animGroup.add(coreMesh);

    // 3. Central Cathedral Ventilation Chimney (Watertight Lathe + Top Flue Cavity)
    const chimStartY = groundY + coreH * 0.42;
    const chimH = L.moundH - (chimStartY - groundY);
    const chimPts = [
        [0, 0],
        [L.rChimneyBase, 0],
        [L.rChimneyBase * 0.86, chimH * 0.24],
        [L.rChimneyBase * 0.74, chimH * 0.48],
        [L.rChimneyBase * 0.58, chimH * 0.72],
        [L.rChimneyTop * 1.18, chimH * 0.90],
        [L.rChimneyTop, chimH],
        [0, chimH]
    ];
    const mainChimney = markNamedPart(makeMesh('cathedral_main_chimney', makeLatheProfile(chimPts, 18, [1.06, 1.0, 0.92]), matClay));
    mainChimney.position.set(0.03 * S, chimStartY, -0.02 * S);
    mainChimney.rotation.set(0.03, 0, -0.04);
    animGroup.add(mainChimney);

    const crownY = chimStartY + chimH - 0.03 * S;
    const crownRimPts = [
        [0, 0],
        [L.rChimneyTop * 1.16, 0],
        [L.rChimneyTop * 1.24, 0.07 * S],
        [L.rChimneyTop * 1.06, 0.13 * S],
        [L.rChimneyTop * 0.82, 0.11 * S],
        [0, 0.08 * S]
    ];
    const mainCrownRim = markNamedPart(makeMesh('main_chimney_rim', makeLatheProfile(crownRimPts, 16), matCrust));
    mainCrownRim.position.set(0.03 * S + Math.sin(0.04) * chimH, crownY, -0.02 * S + Math.sin(0.03) * chimH);
    animGroup.add(mainCrownRim);

    const mainFlue = makeMesh('main_chimney_flue', makeLatheProfile([[0, 0], [L.rChimneyTop * 0.68, 0], [L.rChimneyTop * 0.64, 0.06 * S], [0, 0.06 * S]], 12), matCavity);
    mainFlue.position.set(mainCrownRim.position.x, crownY + 0.075 * S, mainCrownRim.position.z);
    animGroup.add(mainFlue);

    const mainSporeCore = makeMesh('main_chimney_spore_glow', makeSmoothBlob(L.rChimneyTop * 0.44, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 0.55 }), matFungusGlow, false);
    mainSporeCore.position.set(mainCrownRim.position.x, crownY + 0.105 * S, mainCrownRim.position.z);
    animGroup.add(mainSporeCore);

    // 4. Sculpted Vertical Clay Buttress Ribs Wrapping Core & Chimney
    const ribConfigs = [
        { ang: 0.35, hFrac: 0.84, rOut: 0.84, rTube: 0.11 },
        { ang: 1.48, hFrac: 0.78, rOut: 0.78, rTube: 0.10 },
        { ang: 2.55, hFrac: 0.88, rOut: 0.82, rTube: 0.12 },
        { ang: 3.72, hFrac: 0.76, rOut: 0.80, rTube: 0.10 },
        { ang: 4.90, hFrac: 0.82, rOut: 0.84, rTube: 0.11 },
        { ang: 5.75, hFrac: 0.70, rOut: 0.76, rTube: 0.095 }
    ];
    for (let i = 0; i < ribConfigs.length; i++) {
        const rc = ribConfigs[i];
        const ca = Math.cos(rc.ang);
        const sa = Math.sin(rc.ang);
        const hRib = L.moundH * rc.hFrac;
        const pts = [
            [ca * rc.rOut * S, groundY - 0.06 * S, sa * rc.rOut * S],
            [ca * rc.rOut * 0.72 * S, groundY + hRib * 0.32, sa * rc.rOut * 0.72 * S],
            [ca * rc.rOut * 0.46 * S, groundY + hRib * 0.68, sa * rc.rOut * 0.46 * S],
            [ca * L.rChimneyTop * 0.92, groundY + hRib, sa * L.rChimneyTop * 0.92]
        ];
        const ribGeo = makeTaperedTube(pts, [rc.rTube * 1.35 * S, rc.rTube * 1.15 * S, rc.rTube * 0.82 * S, rc.rTube * 0.42 * S], 10, 7, { capEnds: true });
        const ribMesh = makeMesh(`mound_buttress_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matCrust : matClay);
        animGroup.add(ribMesh);
    }

    // 5. Flanking Satellite Ventilation Spires (Controlled by spireCount structure knob)
    const spireSpecs = [
        { x: -0.62, z: 0.16, hRatio: 0.68, rBot: 0.34, rTop: 0.13, leanX: -0.06, leanZ: 0.04, hasGlow: true },
        { x: 0.58, z: -0.22, hRatio: 0.58, rBot: 0.30, rTop: 0.12, leanX: 0.05, leanZ: -0.04, hasGlow: true },
        { x: -0.24, z: -0.60, hRatio: 0.74, rBot: 0.32, rTop: 0.125, leanX: -0.03, leanZ: -0.06, hasGlow: false },
        { x: 0.50, z: 0.38, hRatio: 0.48, rBot: 0.27, rTop: 0.105, leanX: 0.05, leanZ: 0.05, hasGlow: false }
    ];
    let perchPos = [0.03 * S, crownY + 0.12 * S, -0.02 * S];
    for (let si = 0; si < L.spireCount; si++) {
        const sp = spireSpecs[si];
        const sH = L.moundH * sp.hRatio;
        const rB = sp.rBot * S;
        const rT = sp.rTop * S;
        const sPts = [
            [0, 0],
            [rB, 0],
            [rB * 0.84, sH * 0.28],
            [rB * 0.64, sH * 0.60],
            [rT * 1.24, sH * 0.86],
            [rT, sH],
            [0, sH]
        ];
        const spireMesh = markNamedPart(makeMesh(`satellite_spire_${si + 1}`, makeLatheProfile(sPts, 14, [1.05, 1.0, 0.94]), si % 2 === 0 ? matClay : matCrust));
        spireMesh.position.set(sp.x * S, groundY - 0.06 * S, sp.z * S);
        spireMesh.rotation.set(sp.leanZ, 0, -sp.leanX);
        animGroup.add(spireMesh);

        const topX = sp.x * S + Math.sin(sp.leanX) * sH;
        const topY = groundY - 0.06 * S + sH;
        const topZ = sp.z * S + Math.sin(sp.leanZ) * sH;
        if (si === 0) perchPos = [topX, topY + 0.06 * S, topZ];

        const collar = makeMesh(`spire_vent_collar_${si + 1}`, makeLatheProfile([
            [0, 0], [rT * 1.22, 0], [rT * 1.26, 0.05 * S], [rT * 0.96, 0.09 * S], [0, 0.07 * S]
        ], 12), matCrust);
        collar.position.set(topX, topY - 0.02 * S, topZ);
        animGroup.add(collar);

        const flue = makeMesh(`spire_vent_flue_${si + 1}`, makeLatheProfile([
            [0, 0], [rT * 0.64, 0], [rT * 0.60, 0.04 * S], [0, 0.04 * S]
        ], 10), matCavity);
        flue.position.set(topX, topY + 0.045 * S, topZ);
        animGroup.add(flue);

        if (sp.hasGlow) {
            const spGlow = makeMesh(`spire_spore_glow_${si + 1}`, makeSmoothBlob(rT * 0.40, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 0.5 }), matFungusGlow, false);
            spGlow.position.set(topX, topY + 0.068 * S, topZ);
            animGroup.add(spGlow);
        }
    }

    // 6. Recessed Basal Foraging Burrow Entrance (+Z Front Focal Point) + Side/Rear Vents
    const burrowArch = markNamedPart(makeMesh('mound_burrow_arch', makeRecessedPanel(0.56 * S, 0.52 * S, 0.28 * S, 0.11 * S, 0.18 * S, 0.03 * S), matCrust));
    burrowArch.position.set(0.02 * S, groundY + 0.22 * S, 0.72 * S);
    burrowArch.rotation.x = -0.14;
    animGroup.add(burrowArch);

    const burrowCavity = makeMesh('mound_burrow_cavity', makeRoundedBox(0.32 * S, 0.30 * S, 0.08 * S, 0.04 * S, 1, 2.4), matCavity);
    burrowCavity.position.set(0.02 * S, groundY + 0.21 * S, 0.77 * S);
    burrowCavity.rotation.x = -0.14;
    animGroup.add(burrowCavity);

    const burrowBrow = makeMesh('mound_burrow_brow', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.85, seed: 42 }), matClay);
    burrowBrow.position.set(0.02 * S, groundY + 0.48 * S, 0.74 * S);
    animGroup.add(burrowBrow);

    const burrowGlow = makeMesh('burrow_fungus_cap', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0 }), matFungusGlow, false);
    burrowGlow.position.set(0.02 * S, groundY + 0.13 * S, 0.81 * S);
    animGroup.add(burrowGlow);

    // Side & Rear Secondary Ventilation Pores (ensures rich back_34 & top_down silhouette)
    const ventPositions = [
        { pos: [-0.66, 0.56, -0.34], rot: [0.18, -2.1, 0], rVent: 0.11 },
        { pos: [0.54, 0.72, -0.44], rot: [0.22, 2.35, 0], rVent: 0.10 },
        { pos: [0.12, 1.12, -0.52], rot: [0.16, Math.PI, 0], rVent: 0.095 }
    ];
    for (let vi = 0; vi < ventPositions.length; vi++) {
        const vp = ventPositions[vi];
        const rV = vp.rVent * S;
        const ventRing = makeMesh(`side_vent_ring_${vi + 1}`, makeLatheProfile([
            [0, 0], [rV * 1.25, 0], [rV * 1.15, 0.08 * S], [0, 0.08 * S]
        ], 10), matCrust);
        ventRing.position.set(vp.pos[0] * S, groundY + vp.pos[1] * S, vp.pos[2] * S);
        ventRing.rotation.set(vp.rot[0] + Math.PI * 0.5, vp.rot[1], vp.rot[2]);
        animGroup.add(ventRing);

        const ventHole = makeMesh(`side_vent_hole_${vi + 1}`, makeLatheProfile([
            [0, 0], [rV * 0.68, 0], [rV * 0.64, 0.04 * S], [0, 0.04 * S]
        ], 8), matCavity);
        ventHole.position.copy(ventRing.position);
        ventHole.rotation.copy(ventRing.rotation);
        ventHole.translateY(0.055 * S);
        animGroup.add(ventHole);
    }

    // 7. Grounded Savanna Stones & Glossy Amber Resin Nodules (Clamped inside plinth)
    const stoneSpecs = [
        { x: -1.04, z: 0.72, rStone: 0.22, sx: 1.32, sy: 0.68, sz: 1.05, seed: 11 },
        { x: 0.96, z: 0.80, rStone: 0.18, sx: 1.20, sy: 0.62, sz: 1.12, seed: 23 },
        { x: 1.08, z: -0.66, rStone: 0.24, sx: 1.28, sy: 0.72, sz: 0.96, seed: 37 },
        { x: -0.92, z: -0.84, rStone: 0.19, sx: 1.18, sy: 0.66, sz: 1.16, seed: 51 }
    ];
    for (let ri = 0; ri < stoneSpecs.length; ri++) {
        const st = stoneSpecs[ri];
        const rockGeo = makeFaceted(makeSmoothBlob(st.rStone * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
        }));
        const rockMesh = makeMesh(`savanna_stone_${ri + 1}`, rockGeo, matRock);
        rockMesh.position.set(st.x * S, L.plinthH + st.rStone * st.sy * 0.42 * S, st.z * S);
        rockMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(rockMesh);
    }

    const noduleSpecs = [
        { x: -0.44, y: 0.26, z: 0.70, rNod: 0.068 },
        { x: 0.42, y: 0.22, z: 0.68, rNod: 0.056 },
        { x: -0.34, y: 0.34, z: -0.66, rNod: 0.062 }
    ];
    for (let ni = 0; ni < noduleSpecs.length; ni++) {
        const nd = noduleSpecs[ni];
        const nodMesh = makeMesh(`amber_resin_nodule_${ni + 1}`, makeSmoothBlob(nd.rNod * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.85, seed: 70 + ni }), matAmber);
        nodMesh.position.set(nd.x * S, groundY + nd.y * S, nd.z * S);
        animGroup.add(nodMesh);
    }

    // 8. Hero Asymmetric Acacia Scrub, Dry Grass Clumps & Sunburst Trail Stone (hasAcaciaScrub knob)
    if (L.hasAcaciaScrub) {
        const treeRes = makeBranchingTree('savanna_dwarf_acacia', matBark, {
            trunkHeight: 1.18 * S,
            baseRadius: 0.11 * S,
            rootFlare: 1.55,
            branchCount: 4,
            subBranches: 2,
            lean: 0.22,
            seed: 88
        });
        treeRes.group.position.set(0.92 * S, L.plinthH - 0.04 * S, 0.26 * S);
        treeRes.group.rotation.y = 0.65;
        markNamedPart(treeRes.group);
        animGroup.add(treeRes.group);

        const canopyPuffs = [
            { pos: [0.06, 1.24, 0.04], rPuff: 0.46, sx: 1.65, sy: 0.46, sz: 1.38, seed: 101 },
            { pos: [0.34, 1.14, 0.20], rPuff: 0.34, sx: 1.52, sy: 0.44, sz: 1.26, seed: 102 },
            { pos: [-0.26, 1.16, -0.14], rPuff: 0.36, sx: 1.48, sy: 0.46, sz: 1.32, seed: 103 },
            { pos: [0.12, 1.36, -0.06], rPuff: 0.30, sx: 1.40, sy: 0.44, sz: 1.24, seed: 104 }
        ];
        for (let ci = 0; ci < canopyPuffs.length; ci++) {
            const cp = canopyPuffs[ci];
            const puffGeo = makeSmoothBlob(cp.rPuff * S, {
                wSeg: 12, hSeg: 9, amp: 0.11, scaleX: cp.sx, scaleY: cp.sy, scaleZ: cp.sz, seed: cp.seed
            });
            const puffMesh = makeMesh(`acacia_canopy_puff_${ci + 1}`, puffGeo, matCanopy);
            puffMesh.position.set(cp.pos[0] * S, cp.pos[1] * S, cp.pos[2] * S);
            treeRes.group.add(puffMesh);
        }

        const grassSpots = [
            [-0.78, 0.94, 0.44, 0.38],
            [0.54, 1.06, 0.40, 0.34],
            [1.16, -0.18, 0.42, 0.36],
            [-1.18, -0.22, 0.46, 0.40],
            [0.14, -1.12, 0.44, 0.38]
        ];
        for (let gi = 0; gi < grassSpots.length; gi++) {
            const [gx, gz, gw, gh] = grassSpots[gi];
            const clump = makeGroundFoliageClump(`savanna_grass_clump_${gi + 1}`, matGrassClump, {
                blades: 5,
                width: gw * S,
                height: gh * S,
                tiltDeg: 18
            });
            clump.position.set(gx * S, L.plinthH - 0.02 * S, gz * S);
            clump.rotation.y = gi * 1.15;
            animGroup.add(clump);
        }

        // Weathered Trail-Marker Stone with 512px Desert Sunburst Motif Decal
        const markerStone = markNamedPart(makeMesh(
            'savanna_trail_marker',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.16 * S, 0.04 * S, 2, 2.3, 0.86)),
            matRock
        ));
        markerStone.position.set(-0.76 * S, L.plinthH + 0.22 * S, 0.96 * S);
        markerStone.rotation.set(-0.06, 0.38, 0.05);
        animGroup.add(markerStone);

        const sunburstMat = makeCanvasDecal('mat_savanna_sunburst_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rock,
                primaryColor: '#E5B24C',
                accentColor: pal.clay,
                transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('trail_marker_glyph', markerStone, sunburstMat, [0.24 * S, 0.24 * S], {
            face: '+z',
            surfaceOffset: 0.006 * S,
            parent: markerStone
        });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.02 * S, groundY + 0.02 * S, 0.96 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [mainCrownRim.position.x, crownY + 0.14 * S, mainCrownRim.position.z], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('perch_point', animGroup, perchPos, [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinthMesh, { name: 'col_mound_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([coreMesh, mainChimney], { name: 'col_mound_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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
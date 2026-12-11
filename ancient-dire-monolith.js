// Asset: ancient_dire_monolith | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama + core_pivot | Pivot: bottom-center

export const meta = {
    id: 'ancient_dire_monolith',
    name: 'Ancient Dire Monolith',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'arcane_altar', 'night_beacon'],
    sceneTags: ['monolith', 'ancient', 'dire', 'obelisk', 'ruin', 'volcanic', 'altar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'basalt_void', 'ash_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziersAndChains: { type: 'boolean', group: 'structure', default: true },
        hasSideAltarAndShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Dire Monolith', values: { colorway: 'obsidian_crimson', accentColor: '', monolithHeight: 1.0, hasBraziersAndChains: true, hasSideAltarAndShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waystone', values: { colorway: 'ash_ember', accentColor: '', monolithHeight: 0.85, hasBraziersAndChains: false, hasSideAltarAndShards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Dread Spire', values: { colorway: 'obsidian_crimson', accentColor: '', monolithHeight: 1.2, hasBraziersAndChains: true, hasSideAltarAndShards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Awakened Monolith', values: { colorway: 'basalt_void', accentColor: '#C43BFF', monolithHeight: 1.05, hasBraziersAndChains: true, hasSideAltarAndShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ash Altar Ruin', values: { colorway: 'ash_ember', accentColor: '#FF9E2C', monolithHeight: 1.1, hasBraziersAndChains: false, hasSideAltarAndShards: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_sacrificial_brazier', 'obsidian_rune_archway', 'molten_basalt_bridge', 'dire_magma_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        mountOnBounds, mountPivotAtLocal, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'basalt_void', 'ash_ember'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 0.85, 1.2, 1.0);
    const hasBraziersAndChains = options.hasBraziersAndChains !== undefined ? Boolean(options.hasBraziersAndChains) : true;
    const hasSideAltarAndShards = options.hasSideAltarAndShards !== undefined ? Boolean(options.hasSideAltarAndShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, hasBraziersAndChains, hasSideAltarAndShards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crimson: { stone: '#3A3E4A', obsidian: '#22252F', bronze: '#B88A44', iron: '#353B46', lichen: '#495443', rune: '#FF3B4E', crystal: '#FF5A36' },
        basalt_void: { stone: '#3E4152', obsidian: '#232434', bronze: '#9AA7BC', iron: '#303444', lichen: '#3E4B52', rune: '#C43BFF', crystal: '#00E5FF' },
        ash_ember: { stone: '#57524D', obsidian: '#332E2B', bronze: '#D4A24C', iron: '#3D3936', lichen: '#5A5B44', rune: '#FF9E2C', crystal: '#FF6B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.rune);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        hMul: monolithHeight,
        plinthW: 5.4 * S,
        plinthH: 0.48 * S,
        plinthD: 5.2 * S,
        tier2W: 3.6 * S,
        tier2H: 0.56 * S,
        tier2D: 3.5 * S,
        pedW: 2.35 * S,
        pedH: 0.62 * S,
        shaftW: 1.72 * S,
        shaftD: 1.54 * S,
        lowerH: 3.55 * S * monolithHeight,
        fissureH: 0.82 * S,
        upperH: 2.15 * S * monolithHeight,
        hornH: 1.12 * S * monolithHeight,
        rCore: 0.36 * S
    });

    const matBasalt = makeMat('mat_mono_basalt', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matObsidian = makeMat('mat_mono_obsidian', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.36,
        metalness: 0.14,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_mono_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mono_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matLichen = makeMat('mat_mono_lichen', 'cloth_accent', {
        color: pal.lichen,
        roughness: 0.86,
        metalness: 0.02
    });
    const matRune = makeMat('mat_mono_rune', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_mono_crystal', 'glass_clear', {
        color: crystalHex,
        roughness: 0.10,
        metalness: 0.22,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matRune, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.rune);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_mono_basalt) matByName.mat_mono_basalt.color.set(p.stone);
        if (matByName.mat_mono_obsidian) matByName.mat_mono_obsidian.color.set(p.obsidian);
        if (matByName.mat_mono_bronze) matByName.mat_mono_bronze.color.set(p.bronze);
        if (matByName.mat_mono_iron) matByName.mat_mono_iron.color.set(p.iron);
        if (matByName.mat_mono_lichen) matByName.mat_mono_lichen.color.set(p.lichen);
        if (matByName.mat_mono_rune) {
            matByName.mat_mono_rune.color.set(g);
            setDayEmissive(matByName.mat_mono_rune, g, 0.42);
            setNightEmissive(matByName.mat_mono_rune, g, 1.65);
        }
        if (matByName.mat_mono_crystal) {
            matByName.mat_mono_crystal.color.set(c);
            setDayEmissive(matByName.mat_mono_crystal, c, 0.30);
            setNightEmissive(matByName.mat_mono_crystal, c, 1.35);
        }
    });

    // ---- 1. Primary Stepped Ritual Plinth & Dais ----
    const plinth = markNamedPart(makeMesh('monolith_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.96), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2BaseY = L.plinthH - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('monolith_dais_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.10 * S, 2, 2.4, 0.93), matBasalt));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const daisTrim = makeMesh('monolith_dais_bronze_trim', makeRoundedBox(L.tier2W + 0.12 * S, 0.10 * S, L.tier2D + 0.12 * S, 0.03 * S, 1, 2.5), matBronze);
    daisTrim.position.set(0, tier2BaseY + L.tier2H - 0.06 * S, 0);
    animGroup.add(daisTrim);

    // Non-overlapping front ritual stair slabs on +Z
    for (let si = 0; si < 3; si++) {
        const sw = (1.96 - si * 0.16) * S;
        const sh = (0.20 + si * 0.18) * S;
        const sd = 0.34 * S;
        const stepMesh = makeMesh(`monolith_front_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.04 * S, 1, 2.4), matBasalt);
        stepMesh.position.set(0, L.plinthH + sh * 0.5 - 0.02 * S, L.tier2D * 0.5 + (0.76 - si * 0.32) * S);
        animGroup.add(stepMesh);
    }

    // ---- 2. Obsidian Pedestal Collar & Corner Clamps ----
    const pedBaseY = tier2BaseY + L.tier2H - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('monolith_obsidian_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW * 0.94, 0.09 * S, 2, 2.4, 0.88)), matObsidian));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.pedH + 0.14 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cl = makeMesh(`monolith_pedestal_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
            cl.position.set(sx * (L.pedW * 0.44), pedBaseY + L.pedH * 0.5 + 0.04 * S, sz * (L.pedW * 0.41));
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // ---- 3. Lower Tapered Monolith Shaft & Flying Buttresses ----
    const lowerBaseY = pedBaseY + L.pedH - 0.04 * S;
    const lowerShaft = markNamedPart(makeMesh(
        'monolith_lower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.lowerH, L.shaftD, 0.11 * S, 2, 2.35, 0.78)),
        matObsidian
    ));
    lowerShaft.position.set(0, lowerBaseY + L.lowerH * 0.5, 0);
    animGroup.add(lowerShaft);

    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        makeStrutBetween(
            `monolith_buttress_${bi}`,
            [sx * (L.tier2W * 0.42), tier2BaseY + L.tier2H - 0.04 * S, sz * (L.tier2D * 0.42)],
            [sx * (L.shaftW * 0.38), lowerBaseY + L.lowerH * 0.36, sz * (L.shaftD * 0.38)],
            [0.18 * S, 0.12 * S],
            matBasalt,
            { parent: animGroup, embed: 0.06 * S, radialSeg: 6 }
        );
    }

    // Horizontal iron binding bands + chunky bronze rivets
    const rivetGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
    for (let ci = 0; ci < 2; ci++) {
        const frac = ci === 0 ? 0.34 : 0.76;
        const bandY = lowerBaseY + L.lowerH * frac;
        const taperAtY = 1 - 0.22 * frac;
        const bw = L.shaftW * taperAtY + 0.16 * S;
        const bd = L.shaftD * taperAtY + 0.16 * S;
        const collar = makeMesh(`monolith_iron_collar_${ci + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.20 * S, bd, 0.04 * S, 1, 2.5)), matIron);
        collar.position.set(0, bandY, 0);
        animGroup.add(collar);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`monolith_collar_rivet_${ci + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
                riv.position.set(sx * (bw * 0.44), bandY, sz * (bd * 0.48));
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // Helical ancient bronze binding ribbon hugging tapered shaft
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (Math.max(L.shaftW, L.shaftD) * 0.56) * (1 - 0.22 * t) + 0.04 * S,
        lowerBaseY + 0.35 * S,
        lowerBaseY + L.lowerH - 0.25 * S,
        { turns: 1.25, samples: 28, thickness: 0.07 * S, width: 0.18 * S, embed: 0.018 * S }
    );
    animGroup.add(markNamedPart(makeMesh('monolith_helical_bronze_band', ribbonGeo, matBronze)));
    ribbonGeo.dispose();

    // ---- 4. Front & Back Recessed Rune Tablets + 512px Arcane Sigil Decals ----
    const matSigilDecal = makeCanvasDecal('mat_mono_sigil_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.obsidian, primaryColor: pal.bronze, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        roughness: 0.26,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const frontTablet = markNamedPart(makeMesh('monolith_front_rune_tablet', makeRecessedPanel(0.92 * S, 1.28 * S, 0.20 * S, 0.10 * S, 0.10 * S, 0.02 * S), matIron));
    mountOnBounds(frontTablet, lowerShaft, '+z', 0.02 * S, [0, -0.18 * S, 0], animGroup);
    mountSurfaceDecal('monolith_front_sigil', frontTablet, matSigilDecal, [0.68 * S, 0.96 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });

    const backTablet = markNamedPart(makeMesh('monolith_back_ward_tablet', makeRecessedPanel(0.84 * S, 1.12 * S, 0.18 * S, 0.09 * S, 0.09 * S, 0.02 * S, { face: '-z' }), matIron));
    mountOnBounds(backTablet, lowerShaft, '-z', 0.02 * S, [0, -0.12 * S, 0], animGroup);
    mountSurfaceDecal('monolith_back_sigil', backTablet, matSigilDecal, [0.62 * S, 0.84 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });

    // Glowing side rune slits on +X and -X faces
    const slitGeo = makeRoundedBox(0.08 * S, L.lowerH * 0.56, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const slit = makeMesh(`monolith_side_rune_slit_${sx > 0 ? 'l' : 'r'}`, slitGeo, matRune, false);
        slit.position.set(sx * (L.shaftW * 0.445), lowerBaseY + L.lowerH * 0.52, 0);
        animGroup.add(slit);
    }
    slitGeo.dispose();

    // ---- 5. Arcane Fissure Core (core_pivot) & Structural Bridge Ribs ----
    const fissureBaseY = lowerBaseY + L.lowerH - 0.04 * S;
    const fissureCenterY = fissureBaseY + L.fissureH * 0.5;
    const upperBaseY = fissureBaseY + L.fissureH - 0.04 * S;

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, fissureCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
    });
    markNamedPart(corePivot);

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.38, 0.82);
    const coreMesh = markNamedPart(makeMesh('monolith_arcane_core_crystal', coreGeo, matRune, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rCore * 1.32, 0.042 * S, 6, 16);
    const haloRing = makeMesh('monolith_core_containment_ring', haloRingGeo, matBronze);
    haloRing.rotation.x = Math.PI * 0.38;
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    // Structural iron & obsidian bridge ribs connecting lower shaft to upper crown
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `monolith_fissure_bridge_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.shaftW * 0.34), fissureBaseY - 0.08 * S, 0],
            [sx * (L.shaftW * 0.30), upperBaseY + 0.14 * S, 0],
            [0.14 * S, 0.12 * S],
            matIron,
            { parent: animGroup, embed: 0.05 * S, radialSeg: 6 }
        );
    }

    // ---- 6. Upper Split-Horn Monolith Crown (Asymmetric Dire Silhouette) ----
    const upperW = L.shaftW * 0.76;
    const upperD = L.shaftD * 0.76;
    const upperCrown = markNamedPart(makeMesh(
        'monolith_upper_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(upperW, L.upperH, upperD, 0.09 * S, 2, 2.35, 0.72)),
        matObsidian
    ));
    upperCrown.position.set(0, upperBaseY + L.upperH * 0.5, 0);
    animGroup.add(upperCrown);

    const crownTopY = upperBaseY + L.upperH - 0.05 * S;
    const crownCollar = makeMesh('monolith_crown_collar', bakeConvexEdgeHighlight(makeRoundedBox(upperW * 0.84, 0.22 * S, upperD * 0.84, 0.04 * S, 1, 2.5)), matBronze);
    crownCollar.position.set(0, crownTopY - 0.14 * S, 0);
    animGroup.add(crownCollar);

    // Twin asymmetric jagged monolith horn peaks
    const leftHornGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(upperW * 0.32, L.hornH * 1.12, 4)));
    leftHornGeo.rotateY(Math.PI * 0.25);
    const leftHorn = markNamedPart(makeMesh('monolith_crown_horn_l', leftHornGeo, matObsidian));
    leftHorn.position.set(upperW * 0.22, crownTopY + L.hornH * 0.52, 0);
    leftHorn.rotation.z = -0.10;
    animGroup.add(leftHorn);
    leftHornGeo.dispose();

    const rightHornGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(upperW * 0.28, L.hornH * 0.86, 4)));
    rightHornGeo.rotateY(Math.PI * 0.25);
    const rightHorn = markNamedPart(makeMesh('monolith_crown_horn_r', rightHornGeo, matObsidian));
    rightHorn.position.set(-upperW * 0.22, crownTopY + L.hornH * 0.40, 0);
    rightHorn.rotation.z = 0.14;
    animGroup.add(rightHorn);
    rightHornGeo.dispose();

    const crownRune = makeMesh('monolith_crown_sigil_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0))), matRune, false);
    crownRune.position.set(0, upperBaseY + L.upperH * 0.54, upperD * 0.46);
    animGroup.add(crownRune);

    // ---- 7. Structure Knob 1: Corner Sacrificial Braziers & Tensioned Anchor Chains ----
    if (hasBraziersAndChains) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.72 * S, 0.46 * S, 0.06 * S, 1, 2.4, 0.86));
        const bowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.26 * S, 0.62 * S, 0.06 * S, 1, 2.35, 1.18));
        const emberGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 });

        const chainAttachY = lowerBaseY + L.lowerH * 0.76;
        const cornerRatios = [
            ['fl', 0.80, 0.80],
            ['fr', -0.80, 0.80],
            ['bl', 0.80, -0.80],
            ['br', -0.80, -0.80]
        ];
        for (const [tag, rx, rz] of cornerRatios) {
            const bPost = makeMesh(`monolith_brazier_post_${tag}`, postGeo, matBasalt);
            placeOnPlinth(bPost, plinth, { xRatio: rx, zRatio: rz, margin: 0.30 * S, embed: 0.03 * S });
            animGroup.add(bPost);

            const bowlY = bPost.position.y + 0.44 * S;
            const bowl = makeMesh(`monolith_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(bPost.position.x, bowlY, bPost.position.z);
            animGroup.add(bowl);

            const ember = makeMesh(`monolith_brazier_ember_${tag}`, emberGeo, matRune, false);
            ember.position.set(bPost.position.x, bowlY + 0.12 * S, bPost.position.z);
            animGroup.add(ember);

            const sx = rx > 0 ? 1 : -1;
            const sz = rz > 0 ? 1 : -1;
            makeStrutBetween(
                `monolith_anchor_chain_${tag}`,
                [bPost.position.x, bPost.position.y + 0.24 * S, bPost.position.z],
                [sx * (L.shaftW * 0.42), chainAttachY, sz * (L.shaftD * 0.42)],
                0.048 * S,
                matIron,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
        }
        postGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 8. Structure Knob 2: Asymmetric Side Altar, Leaning Ward Stele & Volcanic Shards ----
    if (hasSideAltarAndShards) {
        const altarBase = markNamedPart(makeMesh('monolith_side_altar_base', makeRoundedBox(0.86 * S, 0.56 * S, 1.18 * S, 0.06 * S, 1, 2.4, 0.90), matBasalt));
        placeOnPlinth(altarBase, plinth, { xRatio: 0.78, zRatio: 0.06, margin: 0.26 * S, embed: 0.03 * S });
        animGroup.add(altarBase);

        const altarSlab = makeMesh('monolith_side_altar_slab', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.16 * S, 1.32 * S, 0.04 * S, 1, 2.4)), matObsidian);
        altarSlab.position.set(altarBase.position.x, altarBase.position.y + 0.34 * S, altarBase.position.z);
        animGroup.add(altarSlab);

        const altarRelic = makeMesh('monolith_side_altar_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0))), matCrystal, false);
        altarRelic.position.set(altarBase.position.x, altarBase.position.y + 0.56 * S, altarBase.position.z);
        animGroup.add(altarRelic);

        // Leaning ancient ward stele on -X side for silhouette asymmetry
        const stele = markNamedPart(makeMesh('monolith_leaning_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 1.78 * S, 0.68 * S, 0.06 * S, 1, 2.35, 0.76)), matBasalt));
        placeOnPlinth(stele, plinth, { xRatio: -0.78, zRatio: -0.14, margin: 0.26 * S, embed: 0.08 * S });
        stele.rotation.z = 0.13 + (rand() - 0.5) * 0.04;
        stele.rotation.y = 0.22;
        animGroup.add(stele);

        const steleRune = makeMesh('monolith_stele_rune_bar', makeRoundedBox(0.08 * S, 0.72 * S, 0.14 * S, 0.02 * S, 1, 2.5), matRune, false);
        steleRune.position.set(stele.position.x + 0.16 * S, stele.position.y + 0.08 * S, stele.position.z);
        steleRune.rotation.copy(stele.rotation);
        animGroup.add(steleRune);

        // Jagged crystal shard clusters seated cleanly on plinth
        const shardConfigs = [
            [1, 0.42, 0.72, 0.20 * S, 0.92 * S, 0.18, -0.12],
            [2, 0.54, 0.62, 0.14 * S, 0.62 * S, 0.32, -0.24],
            [3, -0.46, 0.68, 0.18 * S, 0.80 * S, -0.22, -0.15],
            [4, -0.58, -0.58, 0.21 * S, 0.96 * S, -0.26, 0.20]
        ];
        for (const [si, rx, rz, rShard, hShard, rotZ, rotX] of shardConfigs) {
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rShard, hShard, 5)));
            const shard = makeMesh(`monolith_crystal_shard_${si}`, sGeo, matCrystal, false);
            placeOnPlinth(shard, plinth, { xRatio: rx, zRatio: rz, margin: 0.22 * S, embed: 0.06 * S });
            shard.rotation.set(rotX, rand() * Math.PI, rotZ);
            animGroup.add(shard);
            sGeo.dispose();
        }
    }

    // ---- 9. Grounded Volcanic Rock Outcrops & Scorched Lichen Accents ----
    const rockConfigs = [
        [1, L.plinthW * 0.46, L.plinthD * 0.28, 0.42 * S, 1.35, 0.72, 1.15],
        [2, -L.plinthW * 0.45, L.plinthD * 0.34, 0.38 * S, 1.25, 0.68, 1.10],
        [3, L.plinthW * 0.38, -L.plinthD * 0.46, 0.44 * S, 1.40, 0.74, 1.20]
    ];
    for (const [ri, bx, bz, rRock, sx, sy, sz] of rockConfigs) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + ri * 17 })));
        const rock = makeMesh(`monolith_volcanic_rock_${ri}`, rockGeo, matBasalt);
        rock.position.set(bx, rRock * sy * 0.62, bz);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.4, scaleY: 0.38, scaleZ: 1.2 });
    for (const [mi, mx, mz] of [[1, -L.tier2W * 0.46, L.tier2D * 0.44], [2, L.tier2W * 0.44, -L.tier2D * 0.45]]) {
        const moss = makeMesh(`monolith_ash_lichen_${mi}`, mossGeo, matLichen);
        moss.position.set(mx, L.plinthH + 0.04 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    const totalTopY = crownTopY + L.hornH * 1.10;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, totalTopY + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('arcane_orb_slot', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider([plinth, tier2], { name: 'col_monolith_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerShaft, upperCrown], { name: 'col_monolith_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
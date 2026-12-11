// Asset: crystal_barrier_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m arcane crystal barrier wall with faceted quartz shards, energy pane, and resonance core.
// Strict 2.000m locked grid, flat X mating faces, shared aoYRange, and 4-view architectural detail.

export const meta = {
    id: 'crystal_barrier_wall',
    name: 'Crystal Barrier Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'protective_barrier', 'tiling_wall', 'arcane_emitter'],
    sceneTags: ['crystal', 'barrier', 'wall', 'fence', 'modular', 'arcane', 'fantasy', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_azure', options: ['aether_azure', 'amethyst_ward', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        crystalTiers: { type: 'select', group: 'structure', default: 'spire_cluster', options: ['low_prism', 'spire_cluster', 'citadel_wall'] },
        hasRunePylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aether Spire Barrier',
            values: { colorway: 'aether_azure', accentColor: '', wallHeight: 2.8, crystalTiers: 'spire_cluster', hasRunePylons: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Prism Wall',
            values: { colorway: 'aether_azure', accentColor: '', wallHeight: 2.2, crystalTiers: 'low_prism', hasRunePylons: false, nightMode: false }
        },
        grand_max: {
            label: 'Emerald Citadel Bastion',
            values: { colorway: 'emerald_bastion', accentColor: '', wallHeight: 3.4, crystalTiers: 'citadel_wall', hasRunePylons: true, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Ward Night',
            values: { colorway: 'amethyst_ward', accentColor: '#00E5FF', wallHeight: 3.0, crystalTiers: 'spire_cluster', hasRunePylons: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Amethyst Open Bastion',
            values: { colorway: 'amethyst_ward', accentColor: '#FF3B6B', wallHeight: 2.6, crystalTiers: 'citadel_wall', hasRunePylons: false, nightMode: false }
        }
    },
    relatedAssets: ['crystal_barrier_corner_post', 'crystal_barrier_gate', 'arcane_ward_pylon', 'runic_mana_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_azure', 'amethyst_ward', 'emerald_bastion'], 'aether_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const crystalTiers = pick(options.crystalTiers, ['low_prism', 'spire_cluster', 'citadel_wall'], 'spire_cluster');
    const hasRunePylons = options.hasRunePylons !== undefined ? Boolean(options.hasRunePylons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crystalTiers, hasRunePylons, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_azure: { stone: '#687382', trim: '#4A5362', iron: '#343B46', brass: '#D4A24C', crystal: '#5CC8FF', glass: '#8FD3F4', glow: '#00E5FF' },
        amethyst_ward: { stone: '#635C6E', trim: '#453F52', iron: '#32303D', brass: '#CFA052', crystal: '#A66BFF', glass: '#C79BFF', glow: '#FF3B6B' },
        emerald_bastion: { stone: '#5F6E67', trim: '#424F49', iron: '#2F3834', brass: '#D6A854', crystal: '#3EC985', glass: '#7CE6B2', glow: '#2EF2A0' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.24,
        plinthD: 0.44,
        dadoH: 0.62,
        dadoD: 0.34,
        sillH: 0.09,
        sillD: 0.25,
        pylonX: 0.84,
        pylonW: 0.28,
        pylonD: 0.38,
        pylonTopY: Math.max(1.55, wallHeight * 0.74),
        coreY: 0.62 + 0.38,
        innerSpanW: 1.40,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_barrier_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_barrier_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_barrier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_barrier_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08,
        aoMode: 'cool', aoYRange: [L.dadoH, L.wallH],
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.24 : 0.05,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.24
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 17,
        colorRamp: [pal.glass, glowHex, '#FFFFFF']
    });
    const matBarrierPane = makeMat('mat_barrier_pane', 'glass_clear', {
        color: pal.glass, map: causticsTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: nightMode ? 0.46 : 0.34,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    registerMaterialEffect(matBarrierPane, {
        scrollUV: [0.0, 0.16], pulseHz: 0.75, pulseAmpRange: [0.28, 0.52]
    });

    const matCoreGlow = makeMat('mat_barrier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matWardDecal = makeCanvasDecal('mat_barrier_ward_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 34);
        ctx2d.lineTo(w * 0.64, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 34);
        ctx2d.lineTo(w * 0.36, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.20, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WARD', w * 0.21, h * 0.5, w * 0.22);
        ctx2d.fillText('2M', w * 0.79, h * 0.5, w * 0.22);
    }, {
        width: 512, height: 256, roughness: 0.45, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barrier_stone) matByName.mat_barrier_stone.color.set(p.stone);
        if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
        if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
        if (matByName.mat_barrier_brass) matByName.mat_barrier_brass.color.set(p.brass);
        if (matByName.mat_barrier_crystal) {
            matByName.mat_barrier_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_barrier_crystal, p.crystal, 0.05);
            setNightEmissive(matByName.mat_barrier_crystal, p.crystal, 0.24);
        }
        if (matByName.mat_barrier_pane) {
            matByName.mat_barrier_pane.color.set(p.glass);
            setDayEmissive(matByName.mat_barrier_pane, g, 0.10);
            setNightEmissive(matByName.mat_barrier_pane, g, 0.42);
        }
        if (matByName.mat_barrier_glow) {
            matByName.mat_barrier_glow.color.set(g);
            setDayEmissive(matByName.mat_barrier_glow, g, 0.36);
            setNightEmissive(matByName.mat_barrier_glow, g, 1.55);
        }
    });

    // Tier 1 & 2: Seamless 2.000m flat-X plinth, stepped dado, and recessed conduit sill
    const plinth = markNamedPart(makeMesh(
        'barrier_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dadoSpanH = L.dadoH - L.plinthH;
    const dado = markNamedPart(makeMesh(
        'barrier_dado',
        makeRoundedBox(L.wallW, dadoSpanH, L.dadoD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dado.position.set(0, L.plinthH + dadoSpanH * 0.5, 0);
    animGroup.add(dado);

    const sill = markNamedPart(makeMesh(
        'conduit_sill',
        makeRoundedBox(L.innerSpanW + 0.04, L.sillH, L.sillD, 0.010, 2, L.smooth),
        matIron
    ));
    sill.position.set(0, L.dadoH + L.sillH * 0.5 - 0.006, 0);
    animGroup.add(sill);

    // Front & back brass anchor clamps on plinth for 4-view detail
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.055, 0.010, 1, 2.6));
    let clampIdx = 0;
    for (const sx of [-0.48, 0.48]) {
        for (const sz of [-1, 1]) {
            clampIdx += 1;
            const cMesh = makeMesh(`plinth_clamp_${clampIdx}`, clampGeo, matBrass);
            cMesh.position.set(sx, L.plinthH * 0.5 + 0.03, sz * (L.plinthD * 0.5 - 0.012));
            animGroup.add(cMesh);
        }
    }
    clampGeo.dispose();

    // Front & back ward decals on unobstructed dado center faces
    mountSurfaceDecal('ward_decal_f', dado, matWardDecal, [0.46, 0.23], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('ward_decal_b', dado, matWardDecal, [0.46, 0.23], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // End Pylons (strictly inset within |x| <= 0.995m to protect 2.000m grid lock)
    const pylonShaftH = L.pylonTopY - L.dadoH;
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.31, 0.11, L.pylonD + 0.03, 0.012, 2, L.smooth));
    const pylonShaftGeo = makeRoundedBox(L.pylonW, pylonShaftH, L.pylonD, 0.014, 2, L.smooth);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.31, 0.12, L.pylonD + 0.03, 0.014, 2, L.smooth));
    const pylonCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.09, L.pylonD - 0.08, 0.012, 2, L.smooth));
    const emitterNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;

        const pBase = makeMesh(`pylon_base_${tag}`, pylonBaseGeo, matTrim);
        pBase.position.set(px, L.dadoH + 0.050, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pylon_shaft_${tag}`, pylonShaftGeo, matStone));
        pShaft.position.set(px, L.dadoH + pylonShaftH * 0.5, 0);
        animGroup.add(pShaft);

        const pCap = markNamedPart(makeMesh(`pylon_cap_${tag}`, pylonCapGeo, matTrim));
        pCap.position.set(px, L.pylonTopY + 0.055, 0);
        animGroup.add(pCap);

        const pCrown = makeMesh(`pylon_crown_${tag}`, pylonCrownGeo, matIron);
        pCrown.position.set(px, L.pylonTopY + 0.145, 0);
        animGroup.add(pCrown);

        // Recessed front/back decorative stone niches on each pylon shaft
        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(
                `pylon_niche_${tag}_${fTag}`,
                makeRecessedPanel(0.16, pylonShaftH * 0.56, 0.05, 0.028, 0.026, 0.006, { upAxis: sz > 0 ? '+z' : '-z' }),
                matTrim
            );
            niche.position.set(px, L.dadoH + pylonShaftH * 0.52, sz * (L.pylonD * 0.5 + 0.010));
            animGroup.add(niche);
        }

        // Inner emitter housing & glowing node directing energy into the barrier span
        const emitterHousing = makeMesh(
            `emitter_housing_${tag}`,
            makeRoundedBox(0.08, 0.22, 0.16, 0.010, 1, 2.6),
            matBrass
        );
        emitterHousing.position.set(px - sgn * (L.pylonW * 0.5 + 0.02), L.dadoH + pylonShaftH * 0.62, 0);
        animGroup.add(emitterHousing);

        const eNode = markNamedPart(makeMesh(`emitter_node_${tag}`, emitterNodeGeo, matCoreGlow, false));
        eNode.position.set(px - sgn * (L.pylonW * 0.5 + 0.065), L.dadoH + pylonShaftH * 0.62, 0);
        animGroup.add(eNode);

        if (hasRunePylons) {
            // Faceted crystal finial crowning each pylon
            const finialH = 0.34;
            const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.068, 0.02], [0.078, finialH * 0.45], [0.045, finialH * 0.80], [0, finialH]
            ], 6)));
            const finial = markNamedPart(makeMesh(`pylon_crystal_finial_${tag}`, finialGeo, matCrystal));
            finial.position.set(px, L.pylonTopY + 0.175, 0);
            finial.rotation.set((rand() - 0.5) * 0.05, sgn * 0.35, -sgn * 0.04);
            animGroup.add(finial);
            finialGeo.dispose();

            // Brass collar framing finial base
            const finialCollar = makeMesh(`pylon_finial_collar_${tag}`, makeRoundedBox(0.16, 0.055, 0.16, 0.008, 1, 2.6), matBrass);
            finialCollar.position.set(px, L.pylonTopY + 0.195, 0);
            animGroup.add(finialCollar);

            // Front & back diagonal iron bracing struts anchoring pylons to plinth
            for (const sz of [-1, 1]) {
                const fTag = sz > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `pylon_buttress_${tag}_${fTag}`,
                    [px, L.plinthH - 0.02, sz * (L.plinthD * 0.5 - 0.03)],
                    [px, L.dadoH + 0.38, sz * (L.pylonD * 0.5 - 0.02)],
                    [0.028, 0.022],
                    matIron,
                    { embed: 0.025, radialSeg: 8, parent: animGroup }
                );
            }
        }
    }
    pylonBaseGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCapGeo.dispose();
    pylonCrownGeo.dispose();
    emitterNodeGeo.dispose();

    // Central Resonance Pedestal & Rotating Core Crystal (core_pivot)
    const pedH = 0.22;
    const pedestal = markNamedPart(makeMesh(
        'center_pedestal',
        makeRoundedBox(0.36, pedH, 0.30, 0.014, 2, L.smooth),
        matTrim
    ));
    pedestal.position.set(0, L.dadoH + pedH * 0.5 - 0.01, 0);
    animGroup.add(pedestal);

    for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const pedRecess = makeMesh(
            `center_recess_${fTag}`,
            makeRecessedPanel(0.24, 0.14, 0.04, 0.024, 0.022, 0.006, { upAxis: sz > 0 ? '+z' : '-z' }),
            matBrass
        );
        pedRecess.position.set(0, L.dadoH + pedH * 0.5, sz * 0.155);
        animGroup.add(pedRecess);
    }

    // 4 sculpted cradle prongs anchoring the resonance zone to the pedestal
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `core_prong_${i + 1}`,
            [Math.cos(ang) * 0.13, L.dadoH + pedH - 0.02, Math.sin(ang) * 0.11],
            [Math.cos(ang) * 0.09, L.coreY - 0.04, Math.sin(ang) * 0.09],
            [0.018, 0.012],
            matBrass,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.7 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14], [0.072, -0.02], [0.072, 0.02], [0, 0.14]
    ], 6)));
    const coreCrystal = markNamedPart(makeMesh('core_crystal', coreGeo, matCoreGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.115, 0.012, 8, 24);
    const coreRing = makeMesh('core_ring', coreRingGeo, matBrass, false);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // Hero Crystal Barrier Shards (staggered hexagonal quartz monoliths)
    const shardSpecs = crystalTiers === 'low_prism'
        ? [
            { x: -0.46, h: L.wallH - L.dadoH - 0.18, r: 0.115, z: 0.01, tiltZ: 0.06, tiltX: 0.03 },
            { x: 0.00, h: L.wallH - L.dadoH - 0.04, r: 0.135, z: -0.02, tiltZ: 0.00, tiltX: -0.02 },
            { x: 0.46, h: L.wallH - L.dadoH - 0.16, r: 0.115, z: 0.01, tiltZ: -0.06, tiltX: 0.03 }
        ]
        : crystalTiers === 'spire_cluster'
            ? [
                { x: -0.56, h: (L.wallH - L.dadoH) * 0.76, r: 0.100, z: 0.02, tiltZ: 0.09, tiltX: 0.03 },
                { x: -0.28, h: (L.wallH - L.dadoH) * 0.92, r: 0.122, z: -0.02, tiltZ: 0.04, tiltX: -0.02 },
                { x: 0.00, h: (L.wallH - L.dadoH) * 1.00, r: 0.142, z: 0.00, tiltZ: 0.00, tiltX: 0.02 },
                { x: 0.28, h: (L.wallH - L.dadoH) * 0.90, r: 0.122, z: 0.02, tiltZ: -0.04, tiltX: -0.03 },
                { x: 0.56, h: (L.wallH - L.dadoH) * 0.78, r: 0.100, z: -0.02, tiltZ: -0.08, tiltX: 0.02 }
            ]
            : [
                { x: -0.60, h: (L.wallH - L.dadoH) * 0.84, r: 0.092, z: 0.02, tiltZ: 0.07, tiltX: 0.02 },
                { x: -0.40, h: (L.wallH - L.dadoH) * 0.93, r: 0.110, z: -0.02, tiltZ: 0.04, tiltX: -0.02 },
                { x: -0.20, h: (L.wallH - L.dadoH) * 0.98, r: 0.118, z: 0.02, tiltZ: 0.02, tiltX: 0.02 },
                { x: 0.00, h: (L.wallH - L.dadoH) * 1.00, r: 0.138, z: 0.00, tiltZ: 0.00, tiltX: -0.01 },
                { x: 0.20, h: (L.wallH - L.dadoH) * 0.96, r: 0.118, z: -0.02, tiltZ: -0.02, tiltX: 0.02 },
                { x: 0.40, h: (L.wallH - L.dadoH) * 0.91, r: 0.110, z: 0.02, tiltZ: -0.04, tiltX: -0.02 },
                { x: 0.60, h: (L.wallH - L.dadoH) * 0.82, r: 0.092, z: -0.02, tiltZ: -0.07, tiltX: 0.02 }
            ];

    for (let i = 0; i < shardSpecs.length; i++) {
        const sp = shardSpecs[i];
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [sp.r * 0.86, 0.02],
            [sp.r * 1.04, sp.h * 0.34],
            [sp.r * 0.94, sp.h * 0.74],
            [sp.r * 0.48, sp.h * 0.90],
            [0, sp.h]
        ], 6)));
        const shard = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, shardGeo, matCrystal));
        shard.position.set(sp.x, L.dadoH + 0.02, sp.z);
        shard.rotation.set(sp.tiltX + (rand() - 0.5) * 0.03, (i * 0.52) + 0.2, sp.tiltZ);
        animGroup.add(shard);
        shardGeo.dispose();
    }

    // Translucent Arcane Energy Barrier Pane spanning between pylons
    const paneH = Math.max(0.95, L.pylonTopY - L.dadoH - 0.08);
    const barrierPane = markNamedPart(makeMesh(
        'barrier_energy_pane',
        makeRoundedBox(L.innerSpanW, paneH, 0.036, 0.008, 1, 2.4),
        matBarrierPane,
        false
    ));
    barrierPane.position.set(0, L.dadoH + L.sillH * 0.5 + paneH * 0.5, 0);
    animGroup.add(barrierPane);

    // Citadel / Spire upper emitter rail bridging the two pylons
    if (crystalTiers !== 'low_prism') {
        const railY = L.pylonTopY - 0.04;
        const topRail = markNamedPart(makeMesh(
            'barrier_top_rail',
            makeRoundedBox(L.innerSpanW + 0.04, 0.075, 0.14, 0.010, 2, L.smooth),
            matIron
        ));
        topRail.position.set(0, railY, 0);
        animGroup.add(topRail);

        const keystonePts = [[-0.14, 0.09], [0.14, 0.09], [0.09, -0.09], [-0.09, -0.09]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.17, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const crest = makeMesh('barrier_rail_crest', crestGeo, matBrass);
        crest.position.set(0, railY, 0);
        animGroup.add(crest);
        crestGeo.dispose();
    }

    // Modular 2.000m Snap Sockets & Resonance VFX Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_barrier_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
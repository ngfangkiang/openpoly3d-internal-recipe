// Asset: modular_lava_bridge_slab | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m volcanic obsidian bridge slab with recessed magma channels, forged iron grates, and configurable parapets.
export const meta = {
    id: 'modular_lava_bridge_slab',
    name: 'Modular Lava Bridge Slab',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_bridge', 'lava_hazard', 'tiling_floor'],
    sceneTags: ['dungeon', 'lava', 'bridge', 'modular', 'volcanic', 'obsidian', 'slab'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_forge', 'ash_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bridgeDepth: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.66, step: 0.08 },
        parapetStyle: { type: 'select', group: 'structure', default: 'spiked_curbs', options: ['bare_slab', 'spiked_curbs', 'chained_pillars'] },
        hasLavaBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Spiked Bridge',
            values: { colorway: 'obsidian_magma', accentColor: '', bridgeDepth: 2.0, slabThickness: 0.48, parapetStyle: 'spiked_curbs', hasLavaBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Narrow Catwalk',
            values: { colorway: 'obsidian_magma', accentColor: '', bridgeDepth: 1.6, slabThickness: 0.34, parapetStyle: 'bare_slab', hasLavaBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Chained Causeway',
            values: { colorway: 'basalt_forge', accentColor: '', bridgeDepth: 2.4, slabThickness: 0.66, parapetStyle: 'chained_pillars', hasLavaBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Magma Night Glow',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5E1A', bridgeDepth: 2.0, slabThickness: 0.48, parapetStyle: 'chained_pillars', hasLavaBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Brimstone Ash Span',
            values: { colorway: 'ash_brimstone', accentColor: '#FFB800', bridgeDepth: 2.2, slabThickness: 0.56, parapetStyle: 'spiked_curbs', hasLavaBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['volcanic_arch_gate', 'obsidian_lava_pillar', 'forged_iron_brazier_stand', 'dungeon_spike_trap_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_forge', 'ash_brimstone'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bridgeDepth = clamp(options.bridgeDepth, 1.6, 2.4, 2.0);
    const slabThickness = clamp(options.slabThickness, 0.34, 0.66, 0.48);
    const parapetStyle = pick(options.parapetStyle, ['bare_slab', 'spiked_curbs', 'chained_pillars'], 'spiked_curbs');
    const hasLavaBraziers = options.hasLavaBraziers !== undefined ? Boolean(options.hasLavaBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bridgeDepth, slabThickness, parapetStyle, hasLavaBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: { stone: '#3E434D', trim: '#292D35', iron: '#343A44', brass: '#C99642', lava: '#FF5E1A', rune: '#FF9E2C' },
        basalt_forge: { stone: '#525864', trim: '#383D47', iron: '#3E4550', brass: '#D4A24C', lava: '#FF7A1A', rune: '#FFB347' },
        ash_brimstone: { stone: '#645E58', trim: '#46413C', iron: '#3A3836', brass: '#D6A848', lava: '#FFB800', rune: '#FFD24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const girderD = 0.22;
    const deckH = slabThickness * 0.50;
    const girderH = deckH + 0.068;
    const topMaxY = parapetStyle === 'chained_pillars' ? 0.68 : (parapetStyle === 'spiked_curbs' ? 0.38 : 0.24);
    const innerDeckD = bridgeDepth - girderD * 2;
    const trenchZ = innerDeckD * 0.5 - 0.14;
    const parapetZ = bridgeDepth * 0.5 - girderD * 0.5;

    const L = strictLayout({
        spanW: 2.0,
        bridgeD: bridgeDepth,
        slabH: slabThickness,
        deckH,
        girderD,
        girderH,
        innerDeckD,
        trenchZ,
        parapetZ,
        topMaxY,
        curbH: 0.20,
        bollardH: 0.52,
        rBollard: 0.095,
        rChain: 0.022,
        rRing: 0.044,
        rRivet: 0.024,
        rEmber: 0.065
    });

    const matStone = makeMat('mat_obsidian_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabH, L.topMaxY]
    });
    const matTrim = makeMat('mat_basalt_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.06,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabH, L.topMaxY]
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLava = makeMat('mat_lava_magma', 'emissive_core', {
        color: lavaHex, roughness: 0.18, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.55,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { scrollUV: [0.08, 0.02], pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const matRuneDecal = makeCanvasDecal('mat_bridge_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(255, 158, 44, 0.88)';
        ctx.lineWidth = w * 0.032;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14);
        ctx.lineTo(w * 0.84, cy);
        ctx.lineTo(cx, h * 0.86);
        ctx.lineTo(w * 0.16, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 110, 30, 0.72)';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - w * 0.14, cy);
        ctx.lineTo(cx + w * 0.14, cy);
        ctx.moveTo(cx, cy - h * 0.14);
        ctx.lineTo(cx, cy + h * 0.14);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.42, metalness: 0.12, transparent: true, alphaTest: 0.12,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.18,
        nightEmissive: lavaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const lv = rHex(applied.accentColor, p.lava);
        if (matByName.mat_obsidian_stone) matByName.mat_obsidian_stone.color.set(p.stone);
        if (matByName.mat_basalt_trim) matByName.mat_basalt_trim.color.set(p.trim);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(lv);
            setDayEmissive(matByName.mat_lava_magma, lv, 0.55);
            setNightEmissive(matByName.mat_lava_magma, lv, 1.65);
        }
        if (matByName.mat_bridge_rune_decal) {
            setDayEmissive(matByName.mat_bridge_rune_decal, p.rune, 0.18);
            setNightEmissive(matByName.mat_bridge_rune_decal, lv, 0.95);
        }
    });

    // Primary mating deck slab (flush at x = ±1.000m, top at y = 0)
    const deckGeo = makeRoundedBox(L.spanW, L.deckH, L.innerDeckD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const deckCore = markNamedPart(makeMesh('bridge_deck_core', deckGeo, matStone));
    deckCore.position.set(0, -L.deckH * 0.5, 0);
    animGroup.add(deckCore);
    deckGeo.dispose();

    // Flush side structural girders along +Z / -Z (stepped in Y, non-overlapping in Z at x = ±1.000m)
    const girderGeo = makeRoundedBox(L.spanW, L.girderH, L.girderD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const girder = markNamedPart(makeMesh(`bridge_girder_${tag}`, girderGeo, matTrim));
        girder.position.set(0, 0.026 - L.girderH * 0.5, sgn * L.parapetZ);
        animGroup.add(girder);
    }
    girderGeo.dispose();

    // Recessed magma channels + glowing lava veins + forged iron grate bars
    const trenchGeo = makeRecessedPanel(1.88, 0.068, 0.16, 0.022, 0.048, 0.008, { upAxis: '+y' });
    const veinGeo = makeRoundedBox(1.82, 0.024, 0.108, 0.006, 1, 2.4);
    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.022, 0.155, 0.005, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const trench = markNamedPart(makeMesh(`lava_trench_${tag}`, trenchGeo, matTrim));
        trench.position.set(0, -0.024, sgn * L.trenchZ);
        animGroup.add(trench);

        const vein = markNamedPart(makeMesh(`lava_vein_${tag}`, veinGeo, matLava, false));
        vein.position.set(0, -0.028, sgn * L.trenchZ);
        animGroup.add(vein);

        for (let g = 0; g < 5; g++) {
            const gx = -0.76 + g * 0.38;
            const bar = makeMesh(`iron_grate_${tag}_${g + 1}`, grateGeo, matIron);
            bar.position.set(gx, 0.003, sgn * L.trenchZ);
            animGroup.add(bar);
        }
    }
    trenchGeo.dispose();
    veinGeo.dispose();
    grateGeo.dispose();

    // Sculpted basalt flagstones across central walkway (top-down richness + subtle deterministic micro-tilts)
    const walkwayD = Math.max(0.56, L.innerDeckD - 0.44);
    const flagSpecs = [
        { name: 'flagstone_center', x: 0.0, z: 0.0, w: 0.62, d: walkwayD * 0.94, h: 0.028 },
        { name: 'flagstone_l1', x: -0.64, z: -walkwayD * 0.22, w: 0.56, d: walkwayD * 0.46, h: 0.026 },
        { name: 'flagstone_l2', x: -0.64, z: walkwayD * 0.24, w: 0.56, d: walkwayD * 0.44, h: 0.024 },
        { name: 'flagstone_r1', x: 0.64, z: -walkwayD * 0.24, w: 0.56, d: walkwayD * 0.44, h: 0.024 },
        { name: 'flagstone_r2', x: 0.64, z: walkwayD * 0.22, w: 0.56, d: walkwayD * 0.46, h: 0.026 },
        { name: 'flagstone_edge_l', x: -0.92, z: 0.0, w: 0.12, d: walkwayD * 0.88, h: 0.022 },
        { name: 'flagstone_edge_r', x: 0.92, z: 0.0, w: 0.12, d: walkwayD * 0.88, h: 0.022 }
    ];
    let centerFlagMesh = null;
    for (let i = 0; i < flagSpecs.length; i++) {
        const fs = flagSpecs[i];
        const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fs.w, fs.h, fs.d, 0.008, 1, 2.3));
        const fMesh = markNamedPart(makeMesh(fs.name, fGeo, i % 2 === 0 ? matStone : matTrim));
        fMesh.position.set(fs.x, fs.h * 0.5 - 0.011, fs.z);
        if (i > 0 && i < 5) {
            fMesh.rotation.set((rand() - 0.5) * 0.022, (rand() - 0.5) * 0.028, (rand() - 0.5) * 0.022);
        }
        animGroup.add(fMesh);
        fGeo.dispose();
        if (fs.name === 'flagstone_center') centerFlagMesh = fMesh;
    }

    if (centerFlagMesh) {
        mountSurfaceDecal('decal_bridge_rune', centerFlagMesh, matRuneDecal, [0.46, Math.min(0.46, walkwayD * 0.78)], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Under-slab volcanic arch spandrels & transverse masonry ribs (clean silhouette from all 4 views)
    const archTopY = -L.deckH + 0.05;
    const archBotY = -L.slabH;
    const archMidY = -L.deckH - (L.slabH - L.deckH) * 0.26;
    const archPts = [
        [-0.985, archTopY], [0.985, archTopY],
        [0.985, archBotY], [0.68, archBotY],
        [0.44, archMidY], [0.0, archMidY + 0.02], [-0.44, archMidY],
        [-0.68, archBotY], [-0.985, archBotY]
    ];
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.16, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const spandrel = markNamedPart(makeMesh(`arch_spandrel_${tag}`, spandrelGeo, matStone));
        spandrel.position.set(0, 0, sgn * (L.bridgeD * 0.5 - 0.11));
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    const ribGeo = makeRoundedBox(0.14, L.slabH - L.deckH + 0.04, L.bridgeD - 0.12, 0.012, 1, 2.5);
    for (const [ri, rx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
        const rib = markNamedPart(makeMesh(`under_rib_${ri}`, ribGeo, matTrim));
        const rScaleY = ri === 2 ? 0.56 : 1.0;
        rib.scale.set(1, rScaleY, 1);
        rib.position.set(rx, -L.deckH - (L.slabH - L.deckH) * 0.5 * rScaleY + 0.02, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Forged iron side tie-plates + chunky brass rivets
    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.girderH * 0.74, 0.036, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.022, 8);
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'f' : 'b';
        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'r' : 'l';
            const tie = makeMesh(`iron_tie_${zTag}_${xTag}`, tieGeo, matIron);
            tie.position.set(sgnX * 0.64, -L.deckH * 0.42, sgnZ * (L.bridgeD * 0.5 + 0.008));
            animGroup.add(tie);

            const rivet = makeMesh(`brass_rivet_${zTag}_${xTag}`, rivetGeo, matBrass);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgnX * 0.64, -L.deckH * 0.42, sgnZ * (L.bridgeD * 0.5 + 0.026));
            animGroup.add(rivet);
        }
    }
    tieGeo.dispose();
    rivetGeo.dispose();

    // Structure knob: Parapets ('bare_slab' | 'spiked_curbs' | 'chained_pillars')
    if (parapetStyle === 'spiked_curbs') {
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, L.curbH, L.girderD - 0.02, 0.014, 1, 2.4));
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.048, 0.14, 6)));
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const curb = markNamedPart(makeMesh(`curb_block_${zTag}_${xTag}`, curbGeo, matStone));
                curb.position.set(sgnX * 0.56, 0.018 + L.curbH * 0.5, sgnZ * L.parapetZ);
                animGroup.add(curb);

                const spike = makeMesh(`curb_spike_${zTag}_${xTag}`, spikeGeo, matIron);
                spike.position.set(sgnX * 0.56, 0.018 + L.curbH + 0.056, sgnZ * L.parapetZ);
                animGroup.add(spike);
            }
        }
        curbGeo.dispose();
        spikeGeo.dispose();
    } else if (parapetStyle === 'chained_pillars') {
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBollard * 2.1, L.bollardH, L.rBollard * 2.1, 0.016, 1, 2.4, 0.86));
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rBollard * 1.48, 0.14, 4)));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 6, 12);
        const bollardX = 0.78;
        const ringY = 0.02 + L.bollardH * 0.68;

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const bollard = markNamedPart(makeMesh(`bollard_${zTag}_${xTag}`, bollardGeo, matStone));
                bollard.position.set(sgnX * bollardX, 0.016 + L.bollardH * 0.5, sgnZ * L.parapetZ);
                animGroup.add(bollard);

                const cap = makeMesh(`bollard_cap_${zTag}_${xTag}`, capGeo, matIron);
                cap.rotation.y = Math.PI * 0.25;
                cap.position.set(sgnX * bollardX, 0.016 + L.bollardH + 0.058, sgnZ * L.parapetZ);
                animGroup.add(cap);

                const ring = makeMesh(`chain_ring_${zTag}_${xTag}`, ringGeo, matBrass);
                ring.rotation.y = Math.PI * 0.5;
                ring.position.set(sgnX * (bollardX - L.rBollard * 1.05), ringY, sgnZ * L.parapetZ);
                animGroup.add(ring);
            }

            const chainPts = [
                [-bollardX + L.rBollard * 0.9, ringY, sgnZ * L.parapetZ],
                [-0.36, ringY - 0.11, sgnZ * L.parapetZ],
                [0.0, ringY - 0.15, sgnZ * L.parapetZ],
                [0.36, ringY - 0.11, sgnZ * L.parapetZ],
                [bollardX - L.rBollard * 0.9, ringY, sgnZ * L.parapetZ]
            ];
            const chainGeo = makeTaperedTube(chainPts, L.rChain, 14, 6, { profile: 'round' });
            const chain = markNamedPart(makeMesh(`guard_chain_${zTag}`, chainGeo, matIron));
            animGroup.add(chain);
            chainGeo.dispose();
        }
        bollardGeo.dispose();
        capGeo.dispose();
        ringGeo.dispose();
    } else {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.058, 0.068, 0.010, 1, 2.5));
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const bumper = makeMesh(`edge_bumper_${zTag}_${xTag}`, bumperGeo, matIron);
                bumper.position.set(sgnX * 0.58, 0.044, sgnZ * L.parapetZ);
                animGroup.add(bumper);
            }
        }
        bumperGeo.dispose();
    }

    // Structure knob: Twin volcanic iron fire-braziers on cantilevered center corbels
    if (hasLavaBraziers) {
        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.16, 0.24, 0.014, 1, 2.4, 1.18));
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0], [0.068, 0.0], [0.095, 0.035], [0.138, 0.11], [0.152, 0.145],
            [0.128, 0.145], [0.105, 0.092], [0.0, 0.075]
        ], 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const bz = sgnZ * (L.bridgeD * 0.5 + 0.04);

            const corbel = markNamedPart(makeMesh(`brazier_corbel_${zTag}`, corbelGeo, matTrim));
            corbel.position.set(0, -0.02, bz);
            animGroup.add(corbel);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${zTag}`, bowlGeo, matIron));
            bowl.position.set(0, 0.048, bz + sgnZ * 0.02);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${zTag}`, emberGeo, matLava, false));
            ember.scale.set(1.15, 0.85, 1.15);
            ember.position.set(0, 0.165, bz + sgnZ * 0.02);
            animGroup.add(ember);
        }
        corbelGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // Standard 2m modular snap sockets & stackable top surface socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, 0.016, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Low-poly analytical colliders
    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.deckH * 0.5, 0],
        halfExtents: [L.spanW * 0.5, L.deckH * 0.5, L.bridgeD * 0.5],
        layer: 'architecture'
    });
    if (parapetStyle !== 'bare_slab') {
        const pColH = parapetStyle === 'chained_pillars' ? L.bollardH : L.curbH;
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            addCollider({
                name: `col_parapet_${zTag}`,
                type: 'box',
                parentNode: animGroup,
                center: [0, pColH * 0.5 + 0.02, sgnZ * L.parapetZ],
                halfExtents: [0.96, pColH * 0.5, L.girderD * 0.5],
                layer: 'architecture'
            });
        }
    }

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
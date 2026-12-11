// Asset: brutalist_concrete_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m brutalist beton-brut concrete pillar bay with coffered shear wings, configurable fluting/corbels, and conduit bulkhead luminaire.

export const meta = {
    id: 'brutalist_concrete_pillar',
    name: 'Modular Brutalist Concrete Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_column', 'tiling_wall', 'industrial_lighting'],
    sceneTags: ['brutalist', 'concrete', 'pillar', 'column', 'modular', 'architecture', 'industrial', 'bunker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_beton', options: ['raw_beton', 'weathered_bunker', 'civic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        fluteStyle: { type: 'select', group: 'structure', default: 'ribbed', options: ['monolith', 'ribbed', 'cantilever_corbel'] },
        hasConduitLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ribbed Beton Pillar', values: { colorway: 'raw_beton', accentColor: '', wallHeight: 3.0, fluteStyle: 'ribbed', hasConduitLight: true, nightMode: false } },
        compact_min: { label: 'Low Bare Monolith', values: { colorway: 'raw_beton', accentColor: '', wallHeight: 2.6, fluteStyle: 'monolith', hasConduitLight: false, nightMode: false } },
        grand_max: { label: 'Tall Corbel Colonnade', values: { colorway: 'civic_slate', accentColor: '', wallHeight: 3.6, fluteStyle: 'cantilever_corbel', hasConduitLight: true, nightMode: false } },
        night_or_state: { label: 'Night Bunker Conduit', values: { colorway: 'weathered_bunker', accentColor: '#FF9E2C', wallHeight: 3.2, fluteStyle: 'ribbed', hasConduitLight: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Corbel Bay', values: { colorway: 'weathered_bunker', accentColor: '#00E5FF', wallHeight: 3.0, fluteStyle: 'cantilever_corbel', hasConduitLight: false, nightMode: false } }
    },
    relatedAssets: ['brutalist_concrete_wall', 'brutalist_blast_door', 'industrial_ceiling_duct', 'concrete_barrier_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_beton', 'weathered_bunker', 'civic_slate'], 'raw_beton');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const fluteStyle = pick(options.fluteStyle, ['monolith', 'ribbed', 'cantilever_corbel'], 'ribbed');
    const hasConduitLight = options.hasConduitLight !== undefined ? Boolean(options.hasConduitLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, fluteStyle, hasConduitLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        raw_beton: { concrete: '#8A8D8F', dark: '#5E6266', trim: '#9DA0A2', steel: '#363B42', brass: '#C89B4B', lamp: '#FF9E2C', stencil: '#2A2D32' },
        weathered_bunker: { concrete: '#777A74', dark: '#4F534E', trim: '#8B8E87', steel: '#2E3338', brass: '#B68A44', lamp: '#FF9E2C', stencil: '#D8A236' },
        civic_slate: { concrete: '#747D88', dark: '#4D5560', trim: '#8C95A0', steel: '#323A44', brass: '#D4A24C', lamp: '#00E5FF', stencil: '#E6ECF2' }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_beton;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.36,
        plinthD: 0.56,
        beamH: 0.34,
        beamD: 0.54,
        shaftH: wallHeight - 0.70,
        pierW: 0.88,
        pierD: 0.62,
        wingW: 0.56,
        wingD: 0.28,
        collarH: 0.22,
        capitalH: 0.26,
        rTiePlug: 0.024,
        rConduit: 0.018,
        rLamp: 0.068
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matConcrete = makeMat('mat_brutalist_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_brutalist_recess', 'secondary_trim', {
        color: pal.dark, roughness: 0.90, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteTrim = makeMat('mat_brutalist_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.84, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_brutalist_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brutalist_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_brutalist_glass', 'glass_clear', {
        color: '#C8E6F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matLampCore = makeMat('mat_brutalist_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalStencil = makeCanvasDecal('mat_brutalist_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.globalAlpha = 0.88;
        ctx.fillRect(16, 18, w - 32, 8);
        ctx.fillRect(16, h - 26, w - 32, 8);
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 24, 38);
            ctx.lineTo(36 + i * 24, 38);
            ctx.lineTo(26 + i * 24, 62);
            ctx.lineTo(12 + i * 24, 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // B2M', 180, 52, w - 196);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOAD 40T · BETON BRUT', 22, h - 54, w - 44);
    }, { width: 512, height: 160, roughness: 0.86, metalness: 0.02, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_beton;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_brutalist_concrete) matByName.mat_brutalist_concrete.color.set(p.concrete);
        if (matByName.mat_brutalist_recess) matByName.mat_brutalist_recess.color.set(p.dark);
        if (matByName.mat_brutalist_trim) matByName.mat_brutalist_trim.color.set(p.trim);
        if (matByName.mat_brutalist_steel) matByName.mat_brutalist_steel.color.set(p.steel);
        if (matByName.mat_brutalist_brass) matByName.mat_brutalist_brass.color.set(p.brass);
        if (matByName.mat_brutalist_lamp_core) {
            matByName.mat_brutalist_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_brutalist_lamp_core, lHex, 0.30);
            setNightEmissive(matByName.mat_brutalist_lamp_core, lHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Massing (Plinth -> Wings & Central Pier -> Top Lintel)
    const plinth = markNamedPart(makeMesh(
        'pillar_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcreteDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lintel = markNamedPart(makeMesh(
        'pillar_top_lintel',
        makeRoundedBox(L.wallW, L.beamH, L.beamD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcreteTrim
    ));
    lintel.position.set(0, L.wallH - L.beamH * 0.5, 0);
    animGroup.add(lintel);

    const shaftMidY = L.plinthH + L.shaftH * 0.5;
    const pillarCore = markNamedPart(makeMesh(
        'pillar_core_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.shaftH, L.pierD, 0.018, 2, smoothVal)),
        matConcrete
    ));
    pillarCore.position.set(0, shaftMidY, 0);
    animGroup.add(pillarCore);

    const pedestalCollar = markNamedPart(makeMesh(
        'pillar_pedestal_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.08, L.collarH, L.pierD + 0.08, 0.014, { segments: 2, smoothness: smoothVal, taper: 0.92, taperAnchor: 'bottom' })),
        matConcreteTrim
    ));
    pedestalCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008, 0);
    animGroup.add(pedestalCollar);

    const capitalBlock = markNamedPart(makeMesh(
        'pillar_capital_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, L.capitalH, L.pierD + 0.06, 0.014, { segments: 2, smoothness: smoothVal, taper: 1.10, taperAnchor: 'bottom' })),
        matConcreteTrim
    ));
    capitalBlock.position.set(0, L.wallH - L.beamH - L.capitalH * 0.5 + 0.008, 0);
    animGroup.add(capitalBlock);

    // 2. Flanking 2m Mating Shear Wings + Front & Back Brutalist Waffle Coffers
    const wingGeo = makeRoundedBox(L.wingW, L.shaftH, L.wingD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const cofferH = Math.min(L.shaftH - 0.36, 1.56);
    const cofferGeo = makeRecessedPanel(L.wingW - 0.14, cofferH, 0.09, 0.055, 0.065, 0.008);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingX = sgn * (L.wallW * 0.5 - L.wingW * 0.5);
        const wing = markNamedPart(makeMesh(`wing_wall_${tag}`, wingGeo, matConcrete));
        wing.position.set(wingX, shaftMidY, 0);
        animGroup.add(wing);

        const cofferFront = makeMesh(`wing_coffer_f_${tag}`, cofferGeo, matConcreteDark);
        cofferFront.position.set(wingX, shaftMidY, L.wingD * 0.5 + 0.042);
        animGroup.add(cofferFront);

        const cofferBack = makeMesh(`wing_coffer_b_${tag}`, cofferGeo, matConcreteDark);
        cofferBack.position.set(wingX, shaftMidY, -(L.wingD * 0.5 + 0.042));
        cofferBack.rotation.y = Math.PI;
        animGroup.add(cofferBack);
    }
    wingGeo.dispose();
    cofferGeo.dispose();

    // 3. Secondary Architectural Trim (Strictly Inboard |x| <= 0.990m to Prevent Inter-Tile Z-Fighting)
    const dripGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.068, 0.036, 0.008, 1, 2.5));
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.11, 0.024, 0.006, 1, 2.6));
    for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
        const drip = makeMesh(`lintel_drip_band_${zTag}`, dripGeo, matConcreteDark);
        drip.position.set(0, L.wallH - L.beamH + 0.052, zSgn * (L.beamD * 0.5 + 0.012));
        animGroup.add(drip);

        const kick = makeMesh(`plinth_kickplate_${zTag}`, kickGeo, matSteel);
        kick.position.set(0, 0.068, zSgn * (L.plinthD * 0.5 + 0.008));
        animGroup.add(kick);
    }
    dripGeo.dispose();
    kickGeo.dispose();

    const roofCap = markNamedPart(makeMesh(
        'roof_expansion_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.048, L.beamD - 0.14, 0.010, 1, 2.5)),
        matConcreteDark
    ));
    roofCap.position.set(0, L.wallH + 0.014, 0);
    animGroup.add(roofCap);

    // 4. Tertiary Brutalist Details: Steel Anchor Plates, Formwork Tie-Rod Plugs & Rear Utility Hatch
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, L.pierD + 0.11, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`steel_anchor_plate_${tag}`, anchorGeo, matSteel);
        plate.position.set(sgn * (L.pierW * 0.5 + 0.02), L.plinthH + 0.09, 0);
        animGroup.add(plate);
    }
    anchorGeo.dispose();

    const tiePlugGeo = makeLatheProfile([
        [0, 0], [L.rTiePlug, 0], [L.rTiePlug, 0.014],
        [L.rTiePlug * 0.55, 0.022], [0, 0.022]
    ], 8);
    const tieYLevels = [L.plinthH + L.collarH + 0.34, L.wallH - L.beamH - L.capitalH - 0.34];
    let tieIdx = 1;
    for (const zSgn of [1, -1]) {
        for (const ty of tieYLevels) {
            for (const tx of [-0.34, 0.34]) {
                const plug = makeMesh(`formwork_tie_plug_${tieIdx++}`, tiePlugGeo, matSteel);
                plug.position.set(tx, ty, zSgn * (L.pierD * 0.5 - 0.004));
                plug.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(plug);
            }
        }
    }
    tiePlugGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'rear_service_hatch',
        makeRecessedPanel(0.38, 0.54, 0.052, 0.036, 0.028, 0.006),
        matSteel
    ));
    rearHatch.position.set(0, L.plinthH + L.collarH + 0.52, -(L.pierD * 0.5 + 0.014));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    const hatchLatch = makeMesh('rear_hatch_latch', makeRoundedBox(0.044, 0.096, 0.032, 0.006, 1, 2.5), matBrass);
    hatchLatch.position.set(0.11, L.plinthH + L.collarH + 0.52, -(L.pierD * 0.5 + 0.042));
    animGroup.add(hatchLatch);

    // Unobstructed Brutalist Stencil Decal on Top Lintel Front Face
    mountSurfaceDecal('stencil_decal_front', lintel, matDecalStencil, [0.68, 0.21], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
    });

    // 5. Structure Knob 1: Flute / Silhouette Style (Monolith vs Ribbed vs Cantilever Corbel)
    const innerShaftH = L.shaftH - L.collarH - L.capitalH + 0.04;
    const innerShaftMidY = L.plinthH + L.collarH - 0.02 + innerShaftH * 0.5;

    if (fluteStyle === 'monolith') {
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, innerShaftH, 0.056, 0.008, 1, 2.6));
        for (const [xTag, xSgn] of [['l', 1], ['r', -1]]) {
            for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
                const guard = makeMesh(`steel_corner_guard_${zTag}${xTag}`, guardGeo, matSteel);
                guard.position.set(xSgn * (L.pierW * 0.5 - 0.004), innerShaftMidY, zSgn * (L.pierD * 0.5 - 0.004));
                animGroup.add(guard);
            }
        }
        guardGeo.dispose();
    } else if (fluteStyle === 'ribbed') {
        const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.042, 0], [0.042, 0], [0.026, 0.068], [-0.026, 0.068]
        ], innerShaftH, 0.008, { axis: 'y', cornerRadius: 0.006 }));
        const ribXs = [-0.32, -0.17, 0.17, 0.32];
        for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
            for (let i = 0; i < ribXs.length; i++) {
                const rib = makeMesh(`pier_flute_${zTag}_${i + 1}`, ribGeo, matConcreteTrim);
                rib.position.set(ribXs[i], innerShaftMidY, zSgn * (L.pierD * 0.5 - 0.008));
                if (zSgn < 0) rib.rotation.y = Math.PI;
                animGroup.add(rib);
            }
        }
        ribGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.04, 0.058, L.pierD + 0.145, 0.008, 1, 2.6));
        const bandY = L.plinthH + L.collarH + innerShaftH * 0.36;
        const tensionBand = markNamedPart(makeMesh('pier_steel_tension_band', bandGeo, matSteel));
        tensionBand.position.set(0, bandY, 0);
        animGroup.add(tensionBand);
        bandGeo.dispose();
    } else if (fluteStyle === 'cantilever_corbel') {
        const corbelH = 0.62;
        const corbelSpan = 0.44;
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [corbelSpan, 0], [corbelSpan, -0.14], [0.10, -corbelH], [0, -corbelH]
        ], L.beamD - 0.08, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        const corbelTopY = L.wallH - L.beamH + 0.012;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`cantilever_corbel_${tag}`, corbelGeo, matConcreteTrim));
            corbel.position.set(sgn * (L.pierW * 0.5 - 0.02), corbelTopY, 0);
            if (sgn < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);

            const strut = makeStrutBetween(
                `corbel_steel_brace_${tag}`,
                [sgn * (L.pierW * 0.5 - 0.02), corbelTopY - corbelH - 0.14, 0],
                [sgn * (L.pierW * 0.5 + corbelSpan - 0.08), corbelTopY - 0.06, 0],
                0.028, matSteel, { embed: 0.03, parent: animGroup }
            );
            markNamedPart(strut);
        }
        corbelGeo.dispose();

        const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH * 0.48, L.pierD + 0.10, 0.012, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const buttress = makeMesh(`pier_side_buttress_${tag}`, buttressGeo, matConcreteDark);
            buttress.position.set(sgn * (L.pierW * 0.5 + 0.04), L.plinthH + L.shaftH * 0.24 - 0.01, 0);
            animGroup.add(buttress);
        }
        buttressGeo.dispose();
    }

    // 6. Structure Knob 2: Galvanized Steel Conduit & Caged Bulkhead Luminaire
    if (hasConduitLight) {
        const lampY = L.wallH - L.beamH - L.capitalH - 0.28;
        const conduitZ = L.pierD * 0.5 + 0.032;
        const conduitPts = [
            [-0.08, L.plinthH + 0.04, conduitZ + 0.025],
            [-0.08, L.plinthH + L.collarH + 0.08, conduitZ],
            [-0.08, lampY - 0.14, conduitZ],
            [0.0, lampY - 0.06, conduitZ]
        ];
        const conduitPipe = markNamedPart(makeMesh(
            'conduit_riser_pipe',
            makeTaperedTube(conduitPts, L.rConduit, 18, 8),
            matSteel
        ));
        animGroup.add(conduitPipe);

        const clampGeo = makeRoundedBox(0.068, 0.032, 0.048, 0.006, 1, 2.6);
        const clampYs = [L.plinthH + L.collarH + 0.28, (L.plinthH + lampY) * 0.52, lampY - 0.24];
        for (let i = 0; i < clampYs.length; i++) {
            const clampMesh = makeMesh(`conduit_brass_clamp_${i + 1}`, clampGeo, matBrass);
            clampMesh.position.set(-0.08, clampYs[i], conduitZ - 0.008);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.072, 0.010, 1, 2.5)),
            matSteel
        ));
        jBox.position.set(-0.08, L.plinthH + L.collarH + 0.56, conduitZ - 0.004);
        animGroup.add(jBox);

        const lampHousing = markNamedPart(makeMesh(
            'bulkhead_lamp_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.26, 0.086, 0.016, 2, 2.5)),
            matSteel
        ));
        lampHousing.position.set(0, lampY, L.pierD * 0.5 + 0.034);
        animGroup.add(lampHousing);

        const lampCore = markNamedPart(makeMesh(
            'bulkhead_lamp_core',
            makeRoundedBox(0.12, 0.17, 0.044, 0.014, 1, 2.4),
            matLampCore, false
        ));
        lampCore.position.set(0, lampY, L.pierD * 0.5 + 0.066);
        animGroup.add(lampCore);

        const lampGlass = makeMesh(
            'bulkhead_lamp_glass',
            makeRoundedBox(0.145, 0.195, 0.056, 0.018, 2, 2.4),
            matGlass, false
        );
        lampGlass.position.set(0, lampY, L.pierD * 0.5 + 0.074);
        animGroup.add(lampGlass);

        const cageBarGeo = makeRoundedBox(0.185, 0.016, 0.022, 0.004, 1, 2.6);
        for (const [ci, cy] of [[1, lampY + 0.048], [2, lampY - 0.048]]) {
            const bar = makeMesh(`bulkhead_cage_bar_${ci}`, cageBarGeo, matBrass);
            bar.position.set(0, cy, L.pierD * 0.5 + 0.104);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();

        const rearBeacon = makeMesh(
            'rear_status_indicator',
            makeRoundedBox(0.084, 0.048, 0.032, 0.008, 1, 2.4),
            matLampCore, false
        );
        rearBeacon.position.set(0, lampY, -(L.pierD * 0.5 + 0.012));
        animGroup.add(rearBeacon);
    }

    // 7. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.50, L.pierD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_modular_bay', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pillarCore, pedestalCollar, capitalBlock], { name: 'col_pillar_core', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
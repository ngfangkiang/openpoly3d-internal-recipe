// Asset: hex_lava_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z volcanic basalt & glowing magma hex tile (1.732m locked grid, -0.40m skirt)

export const meta = {
    id: 'hex_lava_tile',
    name: 'Volcanic Obsidian Lava Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'hazard_terrain'],
    sceneTags: ['hex', 'tile', 'strategy', 'volcanic', 'lava', 'obsidian', 'magma', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_basalt', options: ['molten_basalt', 'crimson_caldera', 'azure_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMagmaBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Molten Basalt Plateau', values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 2, spireCount: 4, hasMagmaBridge: true, nightMode: false } },
        compact_min: { label: 'Low Ash Crust', values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 1, spireCount: 2, hasMagmaBridge: false, nightMode: false } },
        grand_max: { label: 'Crimson Caldera Peak', values: { colorway: 'crimson_caldera', accentColor: '', elevationLevel: 4, spireCount: 6, hasMagmaBridge: true, nightMode: false } },
        night_or_state: { label: 'Azure Brimstone Night', values: { colorway: 'azure_brimstone', accentColor: '#00E5FF', elevationLevel: 3, spireCount: 5, hasMagmaBridge: true, nightMode: true } },
        alt_silhouette: { label: 'Jagged Obsidian Ridge', values: { colorway: 'crimson_caldera', accentColor: '#FF9E2C', elevationLevel: 3, spireCount: 4, hasMagmaBridge: false, nightMode: false } }
    },
    relatedAssets: ['hex_obsidian_fortress', 'hex_ash_wastes_tile', 'volcanic_lava_geyser', 'hex_magma_river_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_basalt', 'crimson_caldera', 'azure_brimstone'], 'molten_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasMagmaBridge = options.hasMagmaBridge !== undefined ? Boolean(options.hasMagmaBridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasMagmaBridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        molten_basalt: { bedrock: '#26242C', crust: '#3B3740', obsidian: '#1A1E28', cinder: '#574640', metal: '#464D56', glow: '#FF6B1A' },
        crimson_caldera: { bedrock: '#2C2024', crust: '#473438', obsidian: '#1E1820', cinder: '#69433E', metal: '#54464A', glow: '#FF3B30' },
        azure_brimstone: { bedrock: '#222832', crust: '#363E4A', obsidian: '#161F2A', cinder: '#4B525E', metal: '#485664', glow: '#00D9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseCapTopY = 0.008;
    const tierH = 0.135;
    const topY = baseCapTopY + (elevationLevel - 1) * tierH;
    const topRadius = elevationLevel === 1 ? 0.84 : 1.0 * (0.80 - (elevationLevel - 2) * 0.13);

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        baseCapTopY,
        tierH,
        topY,
        topRadius,
        elevationLevel,
        spireCount
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock,
        roughness: 0.92,
        metalness: 0.02,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrust = makeMat('mat_hex_crust', 'primary_surface', {
        color: pal.crust,
        roughness: 0.88,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_hex_obsidian', 'secondary_trim', {
        color: pal.obsidian,
        roughness: 0.16,
        metalness: 0.28,
        hdrMetalness: 0.56,
        clearcoat: 0.45,
        clearcoatRoughness: 0.14
    });
    const matCinder = makeMat('mat_hex_cinder', 'stone_mineral', {
        color: pal.cinder,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_hex_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.82
    });
    const matMagma = makeMat('mat_hex_magma', 'emissive_core', {
        color: glowHex,
        roughness: 0.22,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_crust) matByName.mat_hex_crust.color.set(p.crust);
        if (matByName.mat_hex_obsidian) matByName.mat_hex_obsidian.color.set(p.obsidian);
        if (matByName.mat_hex_cinder) matByName.mat_hex_cinder.color.set(p.cinder);
        if (matByName.mat_hex_metal) matByName.mat_hex_metal.color.set(p.metal);
        if (matByName.mat_hex_magma) {
            matByName.mat_hex_magma.color.set(g);
            setDayEmissive(matByName.mat_hex_magma, g, 0.48);
            setNightEmissive(matByName.mat_hex_magma, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.986), 0.056, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_basalt_cap', capGeo, matCrust));
    capMesh.position.set(0, L.baseCapTopY - 0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = L.R * (0.80 - (lv - 1) * 0.13);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.024, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matCrust : matBedrock));
        tMesh.position.set(0, L.baseCapTopY + (lv - 0.5) * L.tierH - 0.012, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const rPool = Math.min(0.16, L.topRadius * 0.25);
    const poolGeo = makeLatheProfile([
        [0, 0],
        [rPool * 0.95, 0],
        [rPool, 0.008],
        [rPool * 0.72, 0.016],
        [0, 0.018]
    ], 14);
    const poolMesh = markNamedPart(makeMesh('hex_caldera_pool', poolGeo, matMagma, false));
    poolMesh.position.set(0.05 * L.topRadius, L.topY - 0.004, -0.04 * L.topRadius);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const fSpan = L.topRadius * 0.64;
    const fissurePts = [
        [-fSpan * 0.85, L.topY + 0.002, -fSpan * 0.36],
        [-fSpan * 0.28, L.topY + 0.004, -fSpan * 0.10],
        [fSpan * 0.14, L.topY + 0.005, 0.02],
        [fSpan * 0.52, L.topY + 0.004, fSpan * 0.22],
        [fSpan * 0.86, L.topY + 0.002, fSpan * 0.44]
    ];
    const fissureRadii = [0.028, 0.052, 0.064, 0.048, 0.026];
    const fissureGeo = makeTaperedTube(fissurePts, fissureRadii, 16, 8, {
        profile: 'd_trim',
        aspect: 0.34,
        normalHint: [0, 1, 0],
        capEnds: true
    });
    const fissureMesh = markNamedPart(makeMesh('hex_magma_fissure', fissureGeo, matMagma, false));
    animGroup.add(fissureMesh);
    fissureGeo.dispose();

    if (L.elevationLevel >= 2) {
        const spillAngle = Math.PI / 6 + 0.18;
        const cX = Math.cos(spillAngle);
        const cZ = Math.sin(spillAngle);
        const rEdgeTop = L.topRadius * 0.78;
        const rEdgeMid = L.topRadius * 0.92;
        const rEdgeFoot = Math.min(0.72, rEdgeTop + 0.16);
        const cascadePts = [
            [cX * rEdgeTop, L.topY + 0.004, cZ * rEdgeTop],
            [cX * rEdgeMid, L.topY - L.tierH * 0.32, cZ * rEdgeMid],
            [cX * (rEdgeMid + 0.05), L.topY - L.tierH * 0.82, cZ * (rEdgeMid + 0.05)],
            [cX * rEdgeFoot, L.topY - L.tierH + 0.008, cZ * rEdgeFoot]
        ];
        const cascadeGeo = makeTaperedTube(cascadePts, [0.032, 0.040, 0.036, 0.026], 12, 8, {
            profile: 'round',
            capEnds: true
        });
        const cascadeMesh = markNamedPart(makeMesh('hex_magma_cascade', cascadeGeo, matMagma, false));
        animGroup.add(cascadeMesh);
        cascadeGeo.dispose();
    }

    const bubbleGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05 });
    const bubbleOffsets = [
        [0.03 * L.topRadius, -0.05 * L.topRadius, 1.1],
        [0.12 * L.topRadius, -0.01 * L.topRadius, 0.85],
        [-0.24 * L.topRadius, -0.09 * L.topRadius, 0.92]
    ];
    for (let b = 0; b < bubbleOffsets.length; b++) {
        const [bx, bz, bs] = bubbleOffsets[b];
        const bMesh = makeMesh(`hex_magma_bubble_${b + 1}`, bubbleGeo, matMagma, false);
        bMesh.position.set(bx, L.topY + 0.008, bz);
        bMesh.scale.set(bs, bs, bs);
        animGroup.add(bMesh);
    }
    bubbleGeo.dispose();

    const spireBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.082, 0],
        [0.074, 0.07],
        [0.052, 0.19],
        [0.026, 0.30],
        [0, 0.36]
    ], 6)));
    for (let s = 0; s < L.spireCount; s++) {
        const ang = (s / L.spireCount) * Math.PI * 2 + 0.55;
        const dist = L.topRadius * (0.48 + (s % 2) * 0.14);
        const sx = Math.cos(ang) * dist;
        const sz = Math.sin(ang) * dist;
        const hScale = 0.78 + (s % 3) * 0.24;
        const wScale = 0.76 + (s % 2) * 0.22;
        const spireMesh = makeMesh(`hex_obsidian_spire_${s + 1}`, spireBaseGeo, matObsidian);
        spireMesh.position.set(sx, L.topY - 0.022, sz);
        spireMesh.scale.set(wScale, hScale, wScale * 0.92);
        spireMesh.rotation.set((rand() - 0.5) * 0.22, ang + 0.4, (rand() - 0.5) * 0.22);
        animGroup.add(spireMesh);
    }
    spireBaseGeo.dispose();

    const colHexPts = makeHexPts(0.062);
    const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colHexPts, 0.16, 0.006, { axis: 'y', bevelSegments: 1 }));
    for (let c = 0; c < 6; c++) {
        const ca = c * (Math.PI / 3) + Math.PI / 6;
        const cd = 0.73;
        const ch = 0.68 + (c % 3) * 0.26;
        const colMesh = makeMesh(`hex_basalt_column_${c + 1}`, colGeo, c % 2 === 0 ? matBedrock : matCrust);
        colMesh.position.set(Math.cos(ca) * cd, L.baseCapTopY + 0.08 * ch - 0.024, Math.sin(ca) * cd);
        colMesh.scale.set(1.0, ch, 1.0);
        colMesh.rotation.y = ca;
        animGroup.add(colMesh);
    }
    colGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.062, 0)));
    for (let p = 0; p < 6; p++) {
        const pa = p * (Math.PI / 3) + Math.PI / 6 + 0.22;
        const pr = 0.66 + (p % 2) * 0.05;
        const rock = makeMesh(`hex_scoria_boulder_${p + 1}`, boulderGeo, p % 2 === 0 ? matCinder : matBedrock);
        rock.position.set(Math.cos(pa) * pr, L.baseCapTopY + 0.016, Math.sin(pa) * pr);
        rock.scale.set(1.18, 0.58 + (p % 2) * 0.18, 0.92);
        rock.rotation.set((rand() - 0.5) * 0.25, pa, (rand() - 0.5) * 0.25);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    if (hasMagmaBridge) {
        const bSpan = Math.min(0.32, L.topRadius * 0.44);
        const bridgeYaw = -0.46;
        const cosB = Math.cos(bridgeYaw);
        const sinB = Math.sin(bridgeYaw);
        const deckPts = [
            [-bSpan * cosB, L.topY + 0.022, -bSpan * sinB],
            [-bSpan * 0.48 * cosB, L.topY + 0.068, -bSpan * 0.48 * sinB],
            [0, L.topY + 0.082, 0],
            [bSpan * 0.48 * cosB, L.topY + 0.068, bSpan * 0.48 * sinB],
            [bSpan * cosB, L.topY + 0.022, bSpan * sinB]
        ];
        const deckGeo = makeTaperedTube(deckPts, [0.068, 0.064, 0.062, 0.064, 0.068], 14, 8, {
            profile: 'rect',
            aspect: 0.42,
            normalHint: [0, 1, 0],
            capEnds: true
        });
        const deckMesh = markNamedPart(makeMesh('hex_bridge_deck', deckGeo, matCinder));
        animGroup.add(deckMesh);
        deckGeo.dispose();

        const abutGeo = makeRoundedBox(0.11, 0.072, 0.14, 0.012, { segments: 2, smoothness: 2.3 });
        const rivetGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.022, 6);
        for (const [idx, sgn] of [[1, -1], [2, 1]]) {
            const ax = sgn * bSpan * 0.96 * cosB;
            const az = sgn * bSpan * 0.96 * sinB;
            const abut = makeMesh(`hex_bridge_abutment_${idx}`, abutGeo, matBedrock);
            abut.position.set(ax, L.topY + 0.012, az);
            abut.rotation.y = -bridgeYaw;
            animGroup.add(abut);

            for (const [rIdx, rSide] of [[1, -1], [2, 1]]) {
                const rx = ax - sinB * rSide * 0.044;
                const rz = az + cosB * rSide * 0.044;
                const rivet = makeMesh(`hex_bridge_rivet_${(idx - 1) * 2 + rIdx}`, rivetGeo, matMetal);
                rivet.position.set(rx, L.topY + 0.048, rz);
                animGroup.add(rivet);
            }
        }
        abutGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
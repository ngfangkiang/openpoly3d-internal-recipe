// Asset: isometric_lava_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: #14 hex_tile | Rig: static_diorama | Grid: 1.732m Pointy-Top (+Z)

export const meta = {
    id: 'isometric_lava_tile',
    name: 'Isometric Lava Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'volcanic_hazard', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'isometric', 'lava', 'volcanic', 'obsidian', 'magma', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'sulfur_caldera', 'aether_cinder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasObsidianBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Rift', values: { colorway: 'obsidian_magma', accentColor: '', elevationLevel: 2, spireCount: 4, hasObsidianBridge: true, nightMode: false } },
        compact_min: { label: 'Low Basalt Crust', values: { colorway: 'obsidian_magma', accentColor: '', elevationLevel: 1, spireCount: 2, hasObsidianBridge: false, nightMode: false } },
        grand_max: { label: 'Sulfur Caldera Peak', values: { colorway: 'sulfur_caldera', accentColor: '', elevationLevel: 4, spireCount: 6, hasObsidianBridge: true, nightMode: false } },
        night_or_state: { label: 'Glowing Night Fissure', values: { colorway: 'obsidian_magma', accentColor: '#FF5E1A', elevationLevel: 3, spireCount: 5, hasObsidianBridge: true, nightMode: true } },
        alt_silhouette: { label: 'Aether Cinder Ridge', values: { colorway: 'aether_cinder', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 4, hasObsidianBridge: false, nightMode: false } }
    },
    relatedAssets: ['volcanic_obsidian_tower_hex', 'molten_forge_citadel_hex', 'ash_wasteland_road_hex', 'magma_crystal_mine_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'sulfur_caldera', 'aether_cinder'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasObsidianBridge = options.hasObsidianBridge !== undefined ? Boolean(options.hasObsidianBridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasObsidianBridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            bedrock: '#282730', basalt: '#3A3944', ash: '#524F5A',
            obsidian: '#1F232C', trimMetal: '#9C7840', sulfur: '#C9963B',
            smoke: '#6A6774', magma: '#FF6B1A', ember: '#FFB338'
        },
        sulfur_caldera: {
            bedrock: '#2D2A26', basalt: '#453F38', ash: '#635B4C',
            obsidian: '#262422', trimMetal: '#B5893C', sulfur: '#D8B746',
            smoke: '#7E786B', magma: '#FF8C1A', ember: '#FFE052'
        },
        aether_cinder: {
            bedrock: '#242333', basalt: '#37354A', ash: '#4F4C68',
            obsidian: '#1B1A2B', trimMetal: '#8F9BB0', sulfur: '#7B5E9E',
            smoke: '#686382', magma: '#FF3B6B', ember: '#FF85A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const emberHex = resolveHex(accentColor, pal.ember);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const topRadius = elevationLevel === 1 ? 0.88 : 1.0 * (0.82 - (elevationLevel - 2) * 0.12);
    const topScale = Math.min(1.0, topRadius / 0.82);
    const socketTopY = hasObsidianBridge ? topY + 0.056 : topY + 0.024;

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.35,
        capDepth: 0.064,
        tierH,
        topY,
        topRadius,
        topScale,
        socketTopY,
        elevationLevel,
        spireCount
    });

    const matBedrock = makeMat('mat_lava_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matBasalt = makeMat('mat_lava_basalt', 'primary_surface', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matAsh = makeMat('mat_lava_ash', 'secondary_trim', {
        color: pal.ash, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'metal_hardware', {
        color: pal.obsidian, roughness: 0.20, metalness: 0.42,
        hdrMetalness: 0.72, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matTrimMetal = makeMat('mat_lava_trim_metal', 'metal_hardware', {
        color: pal.trimMetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.82
    });
    const matSulfur = makeMat('mat_lava_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.76, metalness: 0.04
    });
    const matSmoke = makeMat('mat_lava_smoke', 'cloth_accent', {
        color: pal.smoke, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matMagma = makeMat('mat_lava_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_lava_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_lava_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#26242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter * 0.56;
            const py = cy + Math.sin(a) * rOuter * 0.56;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.12,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_lava_bedrock) matByName.mat_lava_bedrock.color.set(p.bedrock);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_ash) matByName.mat_lava_ash.color.set(p.ash);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_lava_trim_metal) matByName.mat_lava_trim_metal.color.set(p.trimMetal);
        if (matByName.mat_lava_sulfur) matByName.mat_lava_sulfur.color.set(p.sulfur);
        if (matByName.mat_lava_smoke) matByName.mat_lava_smoke.color.set(p.smoke);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(mHex);
            setDayEmissive(matByName.mat_lava_magma, mHex, 0.45);
            setNightEmissive(matByName.mat_lava_magma, mHex, 1.55);
        }
        if (matByName.mat_lava_ember) {
            matByName.mat_lava_ember.color.set(eHex);
            setDayEmissive(matByName.mat_lava_ember, eHex, 0.55);
            setNightEmissive(matByName.mat_lava_ember, eHex, 1.65);
        }
        if (matByName.mat_lava_rune_decal) {
            setDayEmissive(matByName.mat_lava_rune_decal, mHex, 0.35);
            setNightEmissive(matByName.mat_lava_rune_decal, mHex, 1.35);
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

    const clampToHex = (x, z, maxAp = 0.68) => {
        const ap = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
        if (ap <= maxAp || ap < 1e-5) return [x, z];
        const k = maxAp / ap;
        return [x * k, z * k];
    };

    const getSurfaceYAt = (x, z) => {
        const ap = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
        let surfY = 0;
        for (let lv = 1; lv < L.elevationLevel; lv++) {
            const rTier = L.R * (0.82 - (lv - 1) * 0.12);
            if (ap <= rTier * 0.8660254 - 0.045) surfY = lv * L.tierH;
        }
        return surfY;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_basalt_cap', capGeo, matBasalt));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.12);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.024, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matBasalt : matAsh));
        tMesh.position.set(0, lv * L.tierH - (L.tierH + 0.024) * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const sT = L.topScale;
    const channelPts = [
        [-0.14 * sT, -0.54 * sT], [0.05 * sT, -0.50 * sT],
        [0.18 * sT, -0.18 * sT], [0.16 * sT, 0.18 * sT],
        [0.24 * sT, 0.50 * sT], [0.04 * sT, 0.55 * sT],
        [-0.08 * sT, 0.22 * sT], [-0.14 * sT, -0.14 * sT]
    ];
    const channelGeo = makeBeveledExtrude(channelPts, 0.022, 0.004, { axis: 'y', bevelSegments: 1 });
    const channelMesh = markNamedPart(makeMesh('hex_magma_channel', channelGeo, matMagma, false));
    channelMesh.position.set(0, L.topY + 0.004, 0);
    animGroup.add(channelMesh);
    channelGeo.dispose();

    const bankWestPts = [
        [-0.58 * sT, -0.26 * sT], [-0.20 * sT, -0.48 * sT],
        [-0.16 * sT, -0.12 * sT], [-0.12 * sT, 0.22 * sT],
        [-0.24 * sT, 0.48 * sT], [-0.56 * sT, 0.26 * sT]
    ];
    const bankWestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bankWestPts, 0.056, 0.010, { axis: 'y', bevelSegments: 2 }));
    const bankWest = markNamedPart(makeMesh('hex_bank_west', bankWestGeo, matAsh));
    bankWest.position.set(0, L.topY + 0.014, 0);
    animGroup.add(bankWest);
    bankWestGeo.dispose();

    const bankEastPts = [
        [0.14 * sT, -0.46 * sT], [0.54 * sT, -0.26 * sT],
        [0.56 * sT, 0.24 * sT], [0.28 * sT, 0.44 * sT],
        [0.20 * sT, 0.16 * sT], [0.22 * sT, -0.16 * sT]
    ];
    const bankEastGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bankEastPts, 0.056, 0.010, { axis: 'y', bevelSegments: 2 }));
    const bankEast = markNamedPart(makeMesh('hex_bank_east', bankEastGeo, matAsh));
    bankEast.position.set(0, L.topY + 0.014, 0);
    animGroup.add(bankEast);
    bankEastGeo.dispose();

    if (hasObsidianBridge) {
        const bridgeW = 0.46 * sT;
        const bridgeD = 0.22 * sT;
        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.036, bridgeD, 0.008, { segments: 2, smoothness: 2.3 }));
        const deckMesh = markNamedPart(makeMesh('hex_obsidian_bridge_deck', deckGeo, matObsidian));
        deckMesh.position.set(0.02 * sT, L.topY + 0.038, 0.02 * sT);
        animGroup.add(deckMesh);
        deckGeo.dispose();

        const railGeo = makeRoundedBox(bridgeW * 0.94, 0.028, 0.026, 0.006, { segments: 2, smoothness: 2.2 });
        const rivetGeo = new THREE.CylinderGeometry(0.010, 0.012, 0.014, 6);
        for (const [si, sz] of [[1, -1], [2, 1]]) {
            const rail = makeMesh(`hex_bridge_rail_${si}`, railGeo, matBasalt);
            rail.position.set(0.02 * sT, L.topY + 0.062, 0.02 * sT + sz * (bridgeD * 0.44));
            animGroup.add(rail);
            for (const [ri, sx] of [[1, -1], [2, 1]]) {
                const riv = makeMesh(`hex_bridge_rivet_${si}_${ri}`, rivetGeo, matTrimMetal);
                riv.position.set(0.02 * sT + sx * (bridgeW * 0.36), L.topY + 0.076, 0.02 * sT + sz * (bridgeD * 0.44));
                animGroup.add(riv);
            }
        }
        railGeo.dispose();
        rivetGeo.dispose();
    } else {
        const stepPts = makeHexPts(0.11 * sT);
        const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stepPts, 0.032, 0.006, { axis: 'y', bevelSegments: 2 }));
        const stepMesh = markNamedPart(makeMesh('hex_center_stepping_stone', stepGeo, matObsidian));
        stepMesh.position.set(0, L.topY + 0.008, 0);
        animGroup.add(stepMesh);
        stepGeo.dispose();
    }

    const ventX = -0.34 * sT;
    const ventZ = -0.18 * sT;
    const rVentBase = 0.14 * sT;
    const rVentTop = 0.075 * sT;
    const ventH = 0.22 * sT;
    const ventProfile = [
        [0, 0],
        [rVentBase, 0],
        [rVentBase * 0.86, ventH * 0.45],
        [rVentTop, ventH],
        [rVentTop * 0.56, ventH],
        [rVentTop * 0.42, ventH * 0.78],
        [0, ventH * 0.78]
    ];
    const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile(ventProfile, 10, null, 28));
    const ventMesh = markNamedPart(makeMesh('hex_caldera_vent', ventGeo, matBasalt));
    ventMesh.position.set(ventX, L.topY + 0.026, ventZ);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    const throatGeo = makeSmoothBlob(rVentTop * 0.50, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });
    const throatMesh = markNamedPart(makeMesh('hex_caldera_throat', throatGeo, matEmber, false));
    throatMesh.position.set(ventX, L.topY + 0.026 + ventH * 0.84, ventZ);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const puffGeo1 = makeSmoothBlob(0.062 * sT, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.96, seed: 11 });
    const puff1 = markNamedPart(makeMesh('hex_smoke_puff_1', puffGeo1, matSmoke));
    puff1.position.set(ventX + 0.012 * sT, L.topY + 0.026 + ventH + 0.036 * sT, ventZ - 0.008 * sT);
    animGroup.add(puff1);
    puffGeo1.dispose();

    const puffGeo2 = makeSmoothBlob(0.082 * sT, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 29 });
    const puff2 = markNamedPart(makeMesh('hex_smoke_puff_2', puffGeo2, matSmoke));
    puff2.position.set(ventX + 0.034 * sT, L.topY + 0.026 + ventH + 0.118 * sT, ventZ - 0.022 * sT);
    animGroup.add(puff2);
    puffGeo2.dispose();

    const sulfurGeo = makeSmoothBlob(0.055 * sT, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.35, scaleY: 0.38, scaleZ: 1.1 });
    for (const [si, dx, dz] of [[1, 0.11, 0.08], [2, -0.09, 0.10]]) {
        const sulf = makeMesh(`hex_sulfur_crust_${si}`, sulfurGeo, matSulfur);
        sulf.position.set(ventX + dx * sT, L.topY + 0.042, ventZ + dz * sT);
        sulf.rotation.y = si * 1.1;
        animGroup.add(sulf);
    }
    sulfurGeo.dispose();

    const monoX = 0.34 * sT;
    const monoZ = -0.14 * sT;
    const monoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.092 * sT), 0.085, 0.008, { axis: 'y', bevelSegments: 2 }));
    const monoMesh = markNamedPart(makeMesh('hex_rune_monolith', monoGeo, matObsidian));
    monoMesh.position.set(monoX, L.topY + 0.068, monoZ);
    animGroup.add(monoMesh);
    monoGeo.dispose();

    const decalD = 0.125 * sT;
    mountSurfaceDecal('hex_rune_decal', monoMesh, matRuneDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const raftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.052 * sT), 0.018, 0.004, { axis: 'y', bevelSegments: 1 }));
    for (const [ri, rx, rz, rScale] of [[1, -0.02, -0.34, 1.0], [2, 0.06, 0.32, 1.15], [3, 0.08, -0.18, 0.85]]) {
        const raft = makeMesh(`hex_obsidian_raft_${ri}`, raftGeo, matObsidian);
        raft.position.set(rx * sT, L.topY + 0.015, rz * sT);
        raft.scale.set(rScale, 1.0, rScale * 0.82);
        raft.rotation.y = ri * 0.72;
        animGroup.add(raft);
    }
    raftGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.026 * sT, { wSeg: 7, hSeg: 5, amp: 0.08, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [[1, 0.03, -0.44], [2, 0.11, 0.22], [3, -0.04, 0.40]]) {
        const bub = makeMesh(`hex_lava_bubble_${bi}`, bubbleGeo, matEmber, false);
        bub.position.set(bx * sT, L.topY + 0.016, bz * sT);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    if (L.elevationLevel >= 2) {
        const spillStartZ = 0.44 * sT;
        const spillPts = [
            [0.08 * sT, L.topY + 0.008, spillStartZ],
            [0.10 * sT, L.topY - L.tierH * 0.45, spillStartZ + 0.11],
            [0.12 * sT, Math.max(0.006, L.topY - L.tierH * 1.05), spillStartZ + 0.18]
        ];
        const spillGeo = makeTaperedTube(spillPts, [0.046 * sT, 0.038 * sT, 0.052 * sT], 10, 6, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
        });
        const spillMesh = markNamedPart(makeMesh('hex_magma_cascade', spillGeo, matMagma, false));
        animGroup.add(spillMesh);
        spillGeo.dispose();
    }

    const spireBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.032, 0.082, 0.26, 6)));
    const spireCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.034, 0.11, 6)));
    const spireCoords = [
        [0.44, 0.34, 1.15],
        [-0.46, 0.30, 1.05],
        [0.52, -0.32, 0.95],
        [-0.50, -0.34, 0.90],
        [0.36, 0.50, 0.85],
        [-0.30, 0.52, 0.80]
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const [rawX, rawZ, hMul] = spireCoords[i % spireCoords.length];
        const [sx, sz] = clampToHex(rawX, rawZ, 0.64);
        const baseY = getSurfaceYAt(sx, sz);
        const leanX = (rand() - 0.5) * 0.16;
        const leanZ = (rand() - 0.5) * 0.16;
        const spire = makeMesh(`hex_basalt_spire_${i + 1}`, spireBaseGeo, i % 2 === 0 ? matObsidian : matBasalt);
        spire.position.set(sx, baseY + 0.105 * hMul, sz);
        spire.scale.set(0.95, hMul, 0.95);
        spire.rotation.set(leanX, i * 0.85, leanZ);
        animGroup.add(spire);

        const cap = makeMesh(`hex_spire_tip_${i + 1}`, spireCapGeo, i % 2 === 0 ? matObsidian : matAsh);
        cap.position.set(sx + leanZ * -0.14 * hMul, baseY + 0.255 * hMul, sz + leanX * 0.14 * hMul);
        cap.scale.set(0.95, hMul, 0.95);
        cap.rotation.set(leanX, i * 0.85, leanZ);
        animGroup.add(cap);
    }
    spireBaseGeo.dispose();
    spireCapGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.095, 0)));
    const boulderCoords = [
        [-0.36 * sT, 0.26 * sT],
        [0.36 * sT, 0.20 * sT],
        [-0.24 * sT, -0.38 * sT]
    ];
    for (let i = 0; i < boulderCoords.length; i++) {
        const [bx, bz] = clampToHex(boulderCoords[i][0], boulderCoords[i][1], 0.64);
        const by = getSurfaceYAt(bx, bz);
        const bMesh = makeMesh(`hex_volcanic_boulder_${i + 1}`, boulderGeo, i === 0 ? matObsidian : matBasalt);
        bMesh.position.set(bx, by + 0.042, bz);
        bMesh.scale.set(1.15, 0.72, 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.25, i * 1.2, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.055, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const [px, pz] = clampToHex(Math.cos(pa) * 0.62, Math.sin(pa) * 0.62, 0.66);
        const py = getSurfaceYAt(px, pz);
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matAsh : matBedrock);
        peb.position.set(px, py + 0.012, pz);
        peb.scale.set(1.2, 0.52, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.socketTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_isometric_lava_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
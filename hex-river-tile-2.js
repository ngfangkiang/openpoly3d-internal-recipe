// Asset: hex_river_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex River Tile (1.732m flat-to-flat, y=0 mating plane, -0.40m skirt)
// Features recessed flowing river channel, stepped biome banks, optional timber arch bridge & shore lantern

export const meta = {
    id: 'hex_river_tile',
    name: 'Hex River Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road'],
    sceneTags: ['hex', 'tile', 'strategy', 'river', 'water', 'bridge', 'nature', 'coastal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_brook', options: ['emerald_brook', 'autumn_ford', 'arctic_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        riverWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        hasWoodenBridge: { type: 'boolean', group: 'structure', default: true },
        foliageDensity: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Brook Crossing',
            values: { colorway: 'emerald_brook', accentColor: '', elevationLevel: 2, riverWidth: 0.56, hasWoodenBridge: true, foliageDensity: 3, nightMode: false }
        },
        compact_min: {
            label: 'Low Shallow Ford',
            values: { colorway: 'emerald_brook', accentColor: '', elevationLevel: 1, riverWidth: 0.42, hasWoodenBridge: false, foliageDensity: 1, nightMode: false }
        },
        grand_max: {
            label: 'High Autumn Gorge',
            values: { colorway: 'autumn_ford', accentColor: '', elevationLevel: 4, riverWidth: 0.68, hasWoodenBridge: true, foliageDensity: 4, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Arctic Fjord',
            values: { colorway: 'arctic_fjord', accentColor: '#00E5FF', elevationLevel: 2, riverWidth: 0.62, hasWoodenBridge: true, foliageDensity: 2, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Rapid Canyon',
            values: { colorway: 'autumn_ford', accentColor: '#FF9E2C', elevationLevel: 3, riverWidth: 0.72, hasWoodenBridge: false, foliageDensity: 4, nightMode: false }
        }
    },
    relatedAssets: ['hex_stone_bridge_tile', 'hex_pine_forest_tile', 'hex_coastal_harbor_tile', 'hex_mountain_pass_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeSmoothBlob, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_brook', 'autumn_ford', 'arctic_fjord'], 'emerald_brook');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const riverWidth = clamp(options.riverWidth, 0.42, 0.72, 0.56);
    const hasWoodenBridge = options.hasWoodenBridge !== undefined ? Boolean(options.hasWoodenBridge) : true;
    const foliageDensity = clampInt(options.foliageDensity, 0, 4, 3);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, riverWidth, hasWoodenBridge, foliageDensity, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_brook: {
            bedrock: '#4A515B', riverbed: '#6B6256', bankCap: '#56A846', cliff: '#7A828E',
            shore: '#C9B387', water: '#2A93C9', foam: '#DFF6FF', wood: '#9C6B3F',
            woodDark: '#6E4726', foliage: '#2E6F40', reed: '#6EA84F', hardware: '#B8C4D0', glow: '#FF9E2C'
        },
        autumn_ford: {
            bedrock: '#463E3A', riverbed: '#5C4D42', bankCap: '#B97836', cliff: '#786B62',
            shore: '#D6B889', water: '#2F7EA6', foam: '#E5F4FA', wood: '#8A5632',
            woodDark: '#5A361E', foliage: '#C4532D', reed: '#C9963B', hardware: '#C4A052', glow: '#FF9E2C'
        },
        arctic_fjord: {
            bedrock: '#424F5E', riverbed: '#516070', bankCap: '#EEF5FB', cliff: '#7B8C9E',
            shore: '#B6C9DA', water: '#3298C8', foam: '#F0FAFF', wood: '#7D6654',
            woodDark: '#4F3F34', foliage: '#2E665E', reed: '#698C87', hardware: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_brook;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.085;
    const halfW = riverWidth * 0.5;
    const bankTopY = (elevationLevel - 1) * tierH;
    const bridgeDeckW = 0.28;
    const bridgeArchLift = 0.068;
    const bridgeSpanHalfZ = halfW + 0.14;
    const topY = hasWoodenBridge ? bankTopY + bridgeArchLift + 0.016 : 0.014;

    const L = strictLayout({
        rHex: 1.0,
        apothem: 0.8660254,
        skirtDepth: 0.34,
        riverbedY: -0.055,
        waterY: -0.016,
        tierH,
        riverWidth,
        halfW,
        bankTopY,
        bridgeDeckW,
        bridgeArchLift,
        bridgeSpanHalfZ,
        topY,
        elevationLevel,
        foliageDensity,
        hasWoodenBridge: hasWoodenBridge ? 1 : 0
    });

    const rl = roleProfile.roughnessLadder;
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matRiverbed = makeMat('mat_hex_riverbed', 'stone_mineral', {
        color: pal.riverbed, roughness: 0.88, metalness: 0.02
    });
    const matBankCap = makeMat('mat_hex_bank_cap', 'primary_surface', {
        color: pal.bankCap, roughness: 0.85, metalness: 0.02
    });
    const matCliff = makeMat('mat_hex_cliff', 'stone_mineral', {
        color: pal.cliff, roughness: 0.86, metalness: 0.04
    });
    const matShore = makeMat('mat_hex_shore', 'secondary_trim', {
        color: pal.shore, roughness: 0.84, metalness: 0.02
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: Math.min(0.14, rl.waterOrGlass || 0.12), metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matFoam = makeMat('mat_hex_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.24, metalness: 0.06
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_hex_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matFoliage = makeMat('mat_hex_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matReed = makeMat('mat_hex_reed', 'cloth_accent', {
        color: pal.reed, roughness: 0.80, metalness: 0.02
    });
    const matHardware = makeMat('mat_hex_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_hex_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCaustics = makeCanvasDecal('mat_water_caustics', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 252, 255, 0.72)';
        ctx.lineCap = 'round';
        for (let i = 0; i < 7; i++) {
            const yBase = (h * (i + 1)) / 8;
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            for (let s = 0; s <= 16; s++) {
                const u = s / 16;
                const px = u * w;
                const py = yBase + Math.sin(u * Math.PI * 3 + i * 1.1) * 9;
                if (s === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        for (let d = 0; d < 18; d++) {
            const dx = ((d * 47 + 19) % 230) + 12;
            const dy = ((d * 83 + 31) % 210) + 22;
            ctx.beginPath();
            ctx.ellipse(dx, dy, 8 + (d % 4) * 3, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, roughness: 0.16, metalness: 0.05, transparent: true,
        dayEmissive: pal.foam, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_brook;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_riverbed) matByName.mat_hex_riverbed.color.set(p.riverbed);
        if (matByName.mat_hex_bank_cap) matByName.mat_hex_bank_cap.color.set(p.bankCap);
        if (matByName.mat_hex_cliff) matByName.mat_hex_cliff.color.set(p.cliff);
        if (matByName.mat_hex_shore) matByName.mat_hex_shore.color.set(p.shore);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_foam) matByName.mat_hex_foam.color.set(p.foam);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_wood_dark) matByName.mat_hex_wood_dark.color.set(p.woodDark);
        if (matByName.mat_hex_foliage) matByName.mat_hex_foliage.color.set(p.foliage);
        if (matByName.mat_hex_reed) matByName.mat_hex_reed.color.set(p.reed);
        if (matByName.mat_hex_hardware) matByName.mat_hex_hardware.color.set(p.hardware);
        if (matByName.mat_hex_lantern_glow) {
            matByName.mat_hex_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_hex_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_hex_lantern_glow, g, 1.55);
        }
        if (matByName.mat_water_caustics) {
            setDayEmissive(matByName.mat_water_caustics, p.foam, 0.06);
            setNightEmissive(matByName.mat_water_caustics, g, 0.28);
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

    const riverCenterZ = (x) => Math.sin((x / L.apothem) * Math.PI) * 0.055;

    const makeBankPoly = (rad, sideSign, channelHalfW) => {
        const ax = rad * 0.8660254;
        const cornerZ = rad * 0.5;
        const pts = [];
        if (sideSign > 0) {
            pts.push([-ax, cornerZ], [0, rad], [ax, cornerZ]);
            for (let i = 6; i >= 0; i--) {
                const x = -ax + (2 * ax * i) / 6;
                const zShore = Math.min(cornerZ - 0.02, channelHalfW + riverCenterZ(x));
                pts.push([x, zShore]);
            }
        } else {
            pts.push([ax, -cornerZ], [0, -rad], [-ax, -cornerZ]);
            for (let i = 0; i <= 6; i++) {
                const x = -ax + (2 * ax * i) / 6;
                const zShore = Math.max(-cornerZ + 0.02, -channelHalfW + riverCenterZ(x));
                pts.push([x, zShore]);
            }
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const bedGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.996), 0.045, 0.008, { axis: 'y', bevelSegments: 1 });
    const bedMesh = markNamedPart(makeMesh('hex_riverbed_floor', bedGeo, matRiverbed));
    bedMesh.position.set(0, L.riverbedY, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const waterPts = [];
    const wxMax = L.apothem * 0.992;
    for (let i = 0; i <= 6; i++) {
        const x = -wxMax + (2 * wxMax * i) / 6;
        waterPts.push([x, L.halfW + 0.03 + riverCenterZ(x)]);
    }
    for (let i = 6; i >= 0; i--) {
        const x = -wxMax + (2 * wxMax * i) / 6;
        waterPts.push([x, -L.halfW - 0.03 + riverCenterZ(x)]);
    }
    const waterGeo = makeBeveledExtrude(waterPts, 0.024, 0.004, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('hex_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    mountSurfaceDecal('hex_water_caustics_decal', waterMesh, matCaustics, [1.56, L.riverWidth * 0.86], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const [sideTag, sgn] of [['north', 1], ['south', -1]]) {
        const shorePoly = makeBankPoly(L.rHex * 0.994, sgn, L.halfW - 0.012);
        const shoreGeo = makeBeveledExtrude(shorePoly, 0.052, 0.010, { axis: 'y', bevelSegments: 1 });
        const shoreMesh = markNamedPart(makeMesh(`hex_shore_rim_${sideTag}`, shoreGeo, matShore));
        shoreMesh.position.set(0, -0.030, 0);
        animGroup.add(shoreMesh);
        shoreGeo.dispose();

        const capPoly = makeBankPoly(L.rHex * 0.990, sgn, L.halfW + 0.026);
        const capGeo = makeBeveledExtrude(capPoly, 0.048, 0.010, { axis: 'y', bevelSegments: 1 });
        const capMesh = markNamedPart(makeMesh(`hex_bank_${sideTag}`, capGeo, matBankCap));
        capMesh.position.set(0, -0.020, 0);
        animGroup.add(capMesh);
        capGeo.dispose();

        for (let lv = 1; lv < elevationLevel; lv++) {
            const rTier = L.rHex * (0.88 - (lv - 1) * 0.06);
            const tierHalfW = L.halfW + 0.03 + lv * 0.018;
            if (rTier * 0.5 - tierHalfW > 0.06) {
                const tPoly = makeBankPoly(rTier, sgn, tierHalfW);
                const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tPoly, L.tierH + 0.016, 0.011, { axis: 'y', bevelSegments: 1 }));
                const tMesh = markNamedPart(makeMesh(`hex_terrace_${sideTag}_${lv}`, tGeo, lv === elevationLevel - 1 ? matBankCap : matCliff));
                tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
                animGroup.add(tMesh);
                tGeo.dispose();
            }
        }
    }

    const riffleGeo = makeRoundedBox(0.18, 0.010, 0.034, 0.005, { segments: 2, smoothness: 2.3 });
    for (const [ri, rx, rzFrac] of [[1, -0.52, -0.22], [2, -0.18, 0.24], [3, 0.22, -0.18], [4, 0.54, 0.20]]) {
        const riff = makeMesh(`hex_water_riffle_${ri}`, riffleGeo, matFoam, false);
        riff.position.set(rx, -0.003, riverCenterZ(rx) + rzFrac * L.halfW);
        riff.rotation.y = (rand() - 0.5) * 0.22;
        animGroup.add(riff);
    }
    riffleGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const shoreRockCoords = [
        [1, -0.50, L.halfW + 0.04, 1.15, 0.65, 0.95],
        [2, 0.48, -L.halfW - 0.05, 1.05, 0.70, 0.90],
        [3, -0.34, -L.halfW - 0.03, 0.85, 0.55, 0.85],
        [4, 0.36, L.halfW + 0.05, 0.92, 0.60, 0.82]
    ];
    for (const [si, sx, sz, scx, scy, scz] of shoreRockCoords) {
        const rMesh = makeMesh(`hex_river_stone_${si}`, boulderGeo, matCliff);
        rMesh.position.set(sx, L.bankTopY * 0.35 + 0.012, sz);
        rMesh.scale.set(scx, scy, scz);
        rMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(rMesh);
    }

    const fordStoneGeo = makeRoundedBox(0.16, 0.042, 0.14, 0.018, { segments: 2, smoothness: 2.2 });
    const centerFord = makeMesh('hex_river_stone_5', fordStoneGeo, matCliff);
    centerFord.position.set(0, -0.007, 0);
    centerFord.rotation.y = 0.22;
    animGroup.add(centerFord);

    const sideFord = makeMesh('hex_river_stone_6', fordStoneGeo, matBedrock);
    sideFord.position.set(-0.24, -0.011, riverCenterZ(-0.24) - 0.06);
    sideFord.scale.set(0.76, 0.85, 0.72);
    sideFord.rotation.y = -0.35;
    animGroup.add(sideFord);
    fordStoneGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.042, 0));
    for (let p = 0; p < 4; p++) {
        const px = -0.44 + p * 0.29;
        const pz = (p % 2 === 0 ? 1 : -1) * (L.halfW - 0.02) + riverCenterZ(px);
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matCliff : matBedrock);
        peb.position.set(px, -0.010, pz);
        peb.scale.set(1.2, 0.52, 0.92);
        peb.rotation.y = p * 0.9;
        animGroup.add(peb);
    }
    boulderGeo.dispose();
    pebbleGeo.dispose();

    if (hasWoodenBridge) {
        const plankCount = 7;
        const plankGeo = makeRoundedBox(L.bridgeDeckW, 0.024, 0.088, 0.005, { segments: 2, smoothness: 2.2 });
        for (let i = 0; i < plankCount; i++) {
            const t = i / (plankCount - 1);
            const zPos = -L.bridgeSpanHalfZ + t * (2 * L.bridgeSpanHalfZ);
            const arch = Math.sin(t * Math.PI);
            const yPos = L.bankTopY + arch * L.bridgeArchLift + 0.004;
            const pitch = -Math.cos(t * Math.PI) * 0.24;
            const plank = markNamedPart(makeMesh(`hex_bridge_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
            plank.position.set(0, yPos, zPos);
            plank.rotation.x = pitch;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const stringerGeo = makeRoundedBox(0.032, 0.042, L.bridgeSpanHalfZ * 2.04, 0.006, { segments: 2, smoothness: 2.15 });
        for (const [sTag, sx] of [['l', L.bridgeDeckW * 0.44], ['r', -L.bridgeDeckW * 0.44]]) {
            const str = markNamedPart(makeMesh(`hex_bridge_stringer_${sTag}`, stringerGeo, matWoodDark));
            str.position.set(sx, L.bankTopY + L.bridgeArchLift * 0.48 - 0.014, 0);
            animGroup.add(str);
        }
        stringerGeo.dispose();

        const postGeo = makeRoundedBox(0.036, 0.16, 0.036, 0.006, { segments: 2, smoothness: 2.2 });
        const capBoltGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.018, 6);
        for (const [pi, px, pz] of [
            [1, L.bridgeDeckW * 0.46, L.bridgeSpanHalfZ * 0.88],
            [2, -L.bridgeDeckW * 0.46, L.bridgeSpanHalfZ * 0.88],
            [3, L.bridgeDeckW * 0.46, -L.bridgeSpanHalfZ * 0.88],
            [4, -L.bridgeDeckW * 0.46, -L.bridgeSpanHalfZ * 0.88]
        ]) {
            const post = makeMesh(`hex_bridge_post_${pi}`, postGeo, matWoodDark);
            post.position.set(px, L.bankTopY + 0.068, pz);
            const bolt = makeMesh(`hex_bridge_post_cap_${pi}`, capBoltGeo, matHardware);
            bolt.position.set(px, L.bankTopY + 0.152, pz);
            animGroup.add(post, bolt);
        }
        postGeo.dispose();
        capBoltGeo.dispose();

        const railGeo = makeRoundedBox(0.022, 0.022, L.bridgeSpanHalfZ * 1.82, 0.005, { segments: 2, smoothness: 2.2 });
        for (const [rTag, rx] of [['l', L.bridgeDeckW * 0.46], ['r', -L.bridgeDeckW * 0.46]]) {
            const rail = markNamedPart(makeMesh(`hex_bridge_rail_${rTag}`, railGeo, matWood));
            rail.position.set(rx, L.bankTopY + 0.128, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();
    }

    const lanternX = hasWoodenBridge ? L.bridgeDeckW * 0.46 + 0.045 : 0.24;
    const lanternZ = hasWoodenBridge ? L.bridgeSpanHalfZ * 0.90 : L.halfW + 0.08;
    const lanternBaseY = L.bankTopY;
    const lPostGeo = makeRoundedBox(0.026, 0.22, 0.026, 0.005, { segments: 2, smoothness: 2.2 });
    const lPost = markNamedPart(makeMesh('hex_shore_lantern_post', lPostGeo, matWoodDark));
    lPost.position.set(lanternX, lanternBaseY + 0.095, lanternZ);
    const lArmGeo = makeRoundedBox(0.065, 0.018, 0.020, 0.004, { segments: 2, smoothness: 2.2 });
    const lArm = makeMesh('hex_shore_lantern_arm', lArmGeo, matHardware);
    lArm.position.set(lanternX - 0.022, lanternBaseY + 0.195, lanternZ);
    const lCapGeo = new THREE.ConeGeometry(0.036, 0.032, 6);
    const lCap = makeMesh('hex_shore_lantern_cap', lCapGeo, matHardware);
    lCap.position.set(lanternX - 0.045, lanternBaseY + 0.175, lanternZ);
    const lCoreGeo = makeRoundedBox(0.034, 0.044, 0.034, 0.008, { segments: 2, smoothness: 2.2 });
    const lCore = markNamedPart(makeMesh('hex_shore_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(lanternX - 0.045, lanternBaseY + 0.145, lanternZ);
    animGroup.add(lPost, lArm, lCap, lCore);
    lPostGeo.dispose();
    lArmGeo.dispose();
    lCapGeo.dispose();
    lCoreGeo.dispose();

    if (foliageDensity > 0) {
        const treeSpots = [
            [1, -0.40, 0.48, 1.05],
            [2, 0.42, -0.46, 0.95],
            [3, -0.44, -0.44, 0.88],
            [4, 0.36, 0.50, 0.92]
        ];
        const trunkGeo = new THREE.CylinderGeometry(0.020, 0.030, 0.13, 6);
        const puffGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.28, scaleZ: 1.0 });
        for (let i = 0; i < Math.min(foliageDensity, treeSpots.length); i++) {
            const [ti, tx, tz, tScale] = treeSpots[i];
            const treeY = L.bankTopY;
            const trk = makeMesh(`hex_tree_trunk_${ti}`, trunkGeo, matWoodDark);
            trk.position.set(tx, treeY + 0.045, tz);
            trk.scale.setScalar(tScale);
            const can = makeMesh(`hex_tree_canopy_${ti}`, puffGeo, matFoliage);
            can.position.set(tx, treeY + 0.17 * tScale, tz);
            can.scale.setScalar(tScale);
            can.rotation.y = rand() * Math.PI * 2;
            animGroup.add(trk, can);
        }
        trunkGeo.dispose();
        puffGeo.dispose();

        const reedSpots = [
            [1, -0.36, L.halfW + 0.02],
            [2, 0.34, -L.halfW - 0.02],
            [3, 0.46, L.halfW + 0.03],
            [4, -0.48, -L.halfW - 0.02]
        ];
        for (let r = 0; r < Math.min(foliageDensity + 1, reedSpots.length); r++) {
            const [ri, rx, rz] = reedSpots[r];
            const reed = makeGroundFoliageClump(`hex_reed_clump_${ri}`, matReed, {
                blades: 5, width: 0.055, height: 0.11, tiltDeg: 14, shadow: false
            });
            reed.position.set(rx, -0.006, rz + riverCenterZ(rx));
            reed.rotation.y = rand() * Math.PI * 2;
            animGroup.add(reed);
        }
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_river_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
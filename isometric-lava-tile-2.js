// Asset: isometric_lava_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: hex_tile | Rig: static_diorama | Grid-Locked 1.732m Pointy-Top +Z

export const meta = {
    id: 'isometric_lava_tile',
    name: 'Isometric Lava Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'volcanic_hazard'],
    sceneTags: ['hex', 'tile', 'isometric', 'lava', 'volcanic', 'magma', 'basalt', 'obsidian', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_basalt', options: ['molten_basalt', 'blue_sulfur', 'arcane_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMagmaVent: { type: 'boolean', group: 'structure', default: true },
        hasObsidianBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Molten Basalt Frontier',
            values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 2, spireCount: 4, hasMagmaVent: true, hasObsidianBridge: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Cooling Flats',
            values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 1, spireCount: 2, hasMagmaVent: false, hasObsidianBridge: false, nightMode: false }
        },
        grand_max: {
            label: 'Volcanic Caldera Peak',
            values: { colorway: 'molten_basalt', accentColor: '#FF5E1A', elevationLevel: 4, spireCount: 6, hasMagmaVent: true, hasObsidianBridge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Sulfur Fissure',
            values: { colorway: 'blue_sulfur', accentColor: '#00E5FF', elevationLevel: 3, spireCount: 5, hasMagmaVent: true, hasObsidianBridge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Ash Ridge',
            values: { colorway: 'arcane_ash', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 3, hasMagmaVent: true, hasObsidianBridge: false, nightMode: false }
        }
    },
    relatedAssets: ['volcanic_obsidian_spire', 'volcanic_magma_forge', 'hex_basalt_fortress', 'volcanic_lava_river_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_basalt', 'blue_sulfur', 'arcane_ash'], 'molten_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasMagmaVent = options.hasMagmaVent !== undefined ? Boolean(options.hasMagmaVent) : true;
    const hasObsidianBridge = options.hasObsidianBridge !== undefined ? Boolean(options.hasObsidianBridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasMagmaVent, hasObsidianBridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        molten_basalt: { bedrock: '#26242B', basalt: '#3E3A42', ash: '#5A504E', obsidian: '#1E1C28', smoke: '#6E666C', glow: '#FF6B1A' },
        blue_sulfur: { bedrock: '#222834', basalt: '#353E4D', ash: '#4D5A68', obsidian: '#171E2C', smoke: '#687686', glow: '#00D4FF' },
        arcane_ash: { bedrock: '#2A2230', basalt: '#43384C', ash: '#5F5168', obsidian: '#20182A', smoke: '#746680', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        lowerSkirtH: 0.34,
        capH: 0.06,
        tierH,
        topY,
        fissureW: 0.16,
        bridgeH: 0.036
    });

    const matBedrock = makeMat('mat_lava_bedrock', 'stone_mineral', {
        color: pal.bedrock,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasalt = makeMat('mat_lava_basalt', 'primary_surface', {
        color: pal.basalt,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matAsh = makeMat('mat_lava_ash', 'secondary_trim', {
        color: pal.ash,
        roughness: 0.88,
        metalness: 0.02
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'metal_hardware', {
        color: pal.obsidian,
        roughness: 0.16,
        metalness: 0.22,
        hdrMetalness: 0.42
    });
    const matSmoke = makeMat('mat_lava_smoke', 'cloth_accent', {
        color: pal.smoke,
        roughness: 0.92,
        metalness: 0.0
    });
    const matMagma = makeMat('mat_lava_magma', 'emissive_core', {
        color: glowHex,
        roughness: 0.22,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lava_bedrock) matByName.mat_lava_bedrock.color.set(p.bedrock);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_ash) matByName.mat_lava_ash.color.set(p.ash);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_lava_smoke) matByName.mat_lava_smoke.color.set(p.smoke);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(g);
            setDayEmissive(matByName.mat_lava_magma, g, 0.45);
            setNightEmissive(matByName.mat_lava_magma, g, 1.55);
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

    const clampToHex = (x, z, maxApothem) => {
        const a1 = Math.abs(x);
        const a2 = Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254;
        const m = Math.max(a1, a2);
        if (m <= maxApothem || m < 1e-5) return [x, z];
        const s = maxApothem / m;
        return [x * s, z * s];
    };

    // Dual-strata 1.732m Pointy-Top +Z hex base: lower bedrock (-0.40..-0.06) + upper basalt rim (-0.06..0.0)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.lowerSkirtH, 0.014, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth + L.lowerSkirtH * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R), L.capH, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_basalt_cap', capGeo, matBasalt));
    capMesh.position.set(0, -L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Stepped basalt terraces for elevationLevel 2..4
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.11);
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.016, 0.014, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_basalt_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matBasalt : matBedrock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH - 0.008, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const plateauR = elevationLevel === 1 ? 0.68 : Math.max(0.42, L.R * (0.82 - (elevationLevel - 2) * 0.11) - 0.10);

    // Localized glowing magma fissure channel running across the top plateau
    const fissureSpecs = [
        { name: 'hex_magma_channel_1', x: -0.14, z: -0.10, w: L.fissureW * 0.92, d: plateauR * 0.85, rotY: 0.42 },
        { name: 'hex_magma_channel_2', x: 0.02, z: 0.02, w: L.fissureW * 0.84, d: plateauR * 0.72, rotY: -0.35 },
        { name: 'hex_magma_channel_3', x: 0.16, z: 0.14, w: L.fissureW * 0.76, d: plateauR * 0.68, rotY: 0.55 }
    ];
    for (const fs of fissureSpecs) {
        const [fx, fz] = clampToHex(fs.x * (plateauR / 0.68), fs.z * (plateauR / 0.68), plateauR * 0.62);
        const fGeo = makeRoundedBox(fs.w, 0.022, fs.d, 0.006, { segments: 2, smoothness: 2.2 });
        const fMesh = markNamedPart(makeMesh(fs.name, fGeo, matMagma, false));
        fMesh.position.set(fx, L.topY + 0.004, fz);
        fMesh.rotation.y = fs.rotY;
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // Cooled dark basalt crust slabs breaking up the molten channel
    const crustGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));
    const crustOffsets = [[-0.18, -0.04], [0.10, -0.12], [-0.06, 0.15], [0.20, 0.08]];
    for (let i = 0; i < crustOffsets.length; i++) {
        const [cx, cz] = clampToHex(crustOffsets[i][0] * (plateauR / 0.68), crustOffsets[i][1] * (plateauR / 0.68), plateauR * 0.68);
        const crust = makeMesh(`hex_lava_crust_${i + 1}`, crustGeo, i % 2 === 0 ? matBasalt : matAsh);
        crust.position.set(cx, L.topY + 0.012, cz);
        crust.scale.set(1.25, 0.28, 0.92);
        crust.rotation.set((rand() - 0.5) * 0.08, i * 1.15 + 0.3, (rand() - 0.5) * 0.08);
        animGroup.add(crust);
    }
    crustGeo.dispose();

    // Glowing magma blisters along the fissure seam
    const emberGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 });
    const emberPts = [[-0.08, -0.14], [0.12, 0.06], [-0.14, 0.10]];
    for (let i = 0; i < emberPts.length; i++) {
        const [ex, ez] = clampToHex(emberPts[i][0] * (plateauR / 0.68), emberPts[i][1] * (plateauR / 0.68), plateauR * 0.62);
        const em = makeMesh(`hex_ember_node_${i + 1}`, emberGeo, matMagma, false);
        em.position.set(ex, L.topY + 0.014, ez);
        animGroup.add(em);
    }
    emberGeo.dispose();

    // Faceted hexagonal basalt spires (structure knob: spireCount 2..6)
    const spireColGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeHexPts(0.068), 0.24, 0.008, { axis: 'y', bevelSegments: 1 })
    );
    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2 + 0.52;
        const dist = plateauR * (0.58 + (i % 2) * 0.16);
        const [sx, sz] = clampToHex(Math.cos(ang) * dist, Math.sin(ang) * dist, Math.min(0.66, plateauR * 0.78));
        const hScale = 0.72 + (i % 3) * 0.34;
        const spire = markNamedPart(makeMesh(`hex_basalt_spire_${i + 1}`, spireColGeo, i % 2 === 0 ? matBedrock : matBasalt));
        spire.position.set(sx, L.topY + 0.10 * hScale - 0.02, sz);
        spire.scale.set(0.85 + (i % 2) * 0.25, hScale, 0.85 + ((i + 1) % 2) * 0.25);
        spire.rotation.set((rand() - 0.5) * 0.16, ang, (rand() - 0.5) * 0.16);
        animGroup.add(spire);
    }
    spireColGeo.dispose();

    // Glossy obsidian crystal shards for strong PBR roughness contrast
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.95;
        const dist = plateauR * 0.54;
        const [ox, oz] = clampToHex(Math.cos(ang) * dist, Math.sin(ang) * dist, Math.min(0.64, plateauR * 0.74));
        const shard = makeMesh(`hex_obsidian_shard_${i + 1}`, shardGeo, matObsidian);
        shard.position.set(ox, L.topY + 0.055, oz);
        shard.scale.set(0.62, 1.55 + (i % 2) * 0.35, 0.55);
        shard.rotation.set(0.24 * (i % 2 === 0 ? 1 : -1), ang, -0.18);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // Medium volcanic boulders & perimeter rim stones (strictly inside hex apothem <= 0.72)
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.105, 0)));
    const boulderAngles = [0.22, 2.35, 4.45];
    for (let i = 0; i < boulderAngles.length; i++) {
        const ang = boulderAngles[i];
        const [bx, bz] = clampToHex(Math.cos(ang) * plateauR * 0.66, Math.sin(ang) * plateauR * 0.66, Math.min(0.66, plateauR * 0.76));
        const bMesh = makeMesh(`hex_volcanic_boulder_${i + 1}`, boulderGeo, i === 1 ? matAsh : matBasalt);
        bMesh.position.set(bx, L.topY + 0.035, bz);
        bMesh.scale.set(1.12, 0.68, 0.94);
        bMesh.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const rimGeo = makeFaceted(new THREE.DodecahedronGeometry(0.058, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.16;
        const [px, pz] = clampToHex(Math.cos(pa) * 0.64, Math.sin(pa) * 0.64, 0.68);
        const rimStone = makeMesh(`hex_rim_stone_${p + 1}`, rimGeo, p % 2 === 0 ? matBedrock : matAsh);
        rimStone.position.set(px, 0.012, pz);
        rimStone.scale.set(1.18, 0.52, 0.88);
        rimStone.rotation.y = pa;
        animGroup.add(rimStone);
    }
    rimGeo.dispose();

    // Optional asymmetric volcanic magma vent caldera (offset rear-left so tile_center stays clear)
    if (hasMagmaVent) {
        const [vx, vz] = clampToHex(-0.24 * (plateauR / 0.68), -0.22 * (plateauR / 0.68), Math.min(0.46, plateauR * 0.58));
        const ventProfile = [
            [0, 0],
            [0.19, 0],
            [0.15, 0.08],
            [0.11, 0.17],
            [0.085, 0.19],
            [0.055, 0.145],
            [0, 0.145]
        ];
        const ventGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(ventProfile, 8)));
        const ventMesh = markNamedPart(makeMesh('hex_magma_vent_cone', ventGeo, matBedrock));
        ventMesh.position.set(vx, L.topY - 0.015, vz);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        const coreGeo = makeSmoothBlob(0.062, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 });
        const coreMesh = markNamedPart(makeMesh('hex_magma_vent_core', coreGeo, matMagma, false));
        coreMesh.position.set(vx, L.topY + 0.145, vz);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
        for (let t = 0; t < 4; t++) {
            const ta = (t / 4) * Math.PI * 2 + 0.35;
            const tooth = makeMesh(`hex_vent_rim_tooth_${t + 1}`, toothGeo, matObsidian);
            tooth.position.set(vx + Math.cos(ta) * 0.095, L.topY + 0.175, vz + Math.sin(ta) * 0.095);
            tooth.scale.set(0.75, 1.35, 0.75);
            tooth.rotation.set(0.22, ta, -0.18);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const puffGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.90, scaleZ: 1.05 });
        const puffLow = makeMesh('hex_vent_plume_1', puffGeo, matSmoke, false);
        puffLow.position.set(vx + 0.015, L.topY + 0.24, vz - 0.01);
        puffLow.userData.allowFloat = true;
        const puffHigh = makeMesh('hex_vent_plume_2', puffGeo, matSmoke, false);
        puffHigh.position.set(vx + 0.055, L.topY + 0.34, vz - 0.035);
        puffHigh.scale.set(1.28, 1.08, 1.28);
        puffHigh.userData.allowFloat = true;
        animGroup.add(puffLow, puffHigh);
        puffGeo.dispose();
    }

    // Optional obsidian stepping bridge spanning the central fissure cleanly beneath tile_center
    if (hasObsidianBridge) {
        const spanW = Math.min(0.42, plateauR * 0.78);
        const slabGeo = makeRoundedBox(spanW, L.bridgeH, 0.18, 0.010, { segments: 2, smoothness: 2.3 });
        const slabMesh = markNamedPart(makeMesh('hex_obsidian_bridge_slab', slabGeo, matObsidian));
        slabMesh.position.set(0, L.topY + L.bridgeH * 0.5 + 0.008, 0);
        slabMesh.rotation.y = 0.42;
        animGroup.add(slabMesh);
        slabGeo.dispose();

        const pierGeo = makeRoundedBox(0.09, 0.052, 0.21, 0.012, { segments: 2, smoothness: 2.2 });
        const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
        const cosB = Math.cos(0.42);
        const sinB = Math.sin(0.42);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn < 0 ? 'l' : 'r';
            const dist = spanW * 0.46 * sgn;
            const px = cosB * dist;
            const pz = -sinB * dist;
            const pier = makeMesh(`hex_bridge_pier_${sideTag}`, pierGeo, matBasalt);
            pier.position.set(px, L.topY + 0.012, pz);
            pier.rotation.y = 0.42;
            animGroup.add(pier);

            const pylon = makeMesh(`hex_bridge_pylon_${sideTag}`, pylonGeo, matObsidian);
            pylon.position.set(px - sinB * 0.085, L.topY + 0.052, pz - cosB * 0.085);
            pylon.scale.set(0.75, 1.45, 0.75);
            animGroup.add(pylon);
        }
        pierGeo.dispose();
        pylonGeo.dispose();
    }

    const centerSurfaceY = hasObsidianBridge ? L.topY + L.bridgeH + 0.008 : L.topY;
    addSocket('tile_center', animGroup, [0, centerSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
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
// Asset: cooling_magma_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center
// Sculpted basalt crust plates over a pulsing molten core with asymmetric fumarole vent & obsidian shards.

export const meta = {
    id: 'cooling_magma_rock',
    name: 'Cooling Magma Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'emissive_core', 'night_glow'],
    sceneTags: ['rock', 'magma', 'lava', 'volcanic', 'basalt', 'obsidian', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_ember', options: ['basalt_ember', 'obsidian_crimson', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.5, step: 0.05 },
        hasObsidianCluster: { type: 'boolean', group: 'structure', default: true },
        hasFumaroleVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Ember', values: { colorway: 'basalt_ember', accentColor: '', boulderHeight: 1.15, hasObsidianCluster: true, hasFumaroleVent: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cooled Cinder Mound', values: { colorway: 'basalt_ember', accentColor: '', boulderHeight: 0.85, hasObsidianCluster: false, hasFumaroleVent: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Titan Magma Crag', values: { colorway: 'obsidian_crimson', accentColor: '', boulderHeight: 1.5, hasObsidianCluster: true, hasFumaroleVent: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Night Ember Glow', values: { colorway: 'obsidian_crimson', accentColor: '#FF5A1F', boulderHeight: 1.25, hasObsidianCluster: true, hasFumaroleVent: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sulfur Vent Outcrop', values: { colorway: 'sulfur_ash', accentColor: '#FFAE2B', boulderHeight: 1.0, hasObsidianCluster: false, hasFumaroleVent: true, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['volcanic_obsidian_pillar', 'molten_lava_vent', 'basalt_step_stones', 'charred_ash_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_ember', 'obsidian_crimson', 'sulfur_ash'], 'basalt_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 0.85, 1.5, 1.15);
    const hasObsidianCluster = options.hasObsidianCluster !== undefined ? Boolean(options.hasObsidianCluster) : true;
    const hasFumaroleVent = options.hasFumaroleVent !== undefined ? Boolean(options.hasFumaroleVent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, hasObsidianCluster, hasFumaroleVent, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_ember: {
            ash: '#464247',
            basalt: '#32353D',
            crust: '#453B3D',
            obsidian: '#1B1E28',
            sulfur: '#C7A94A',
            magma: '#FF6A1A',
            ember: '#C93818'
        },
        obsidian_crimson: {
            ash: '#3A353D',
            basalt: '#252730',
            crust: '#3B2D33',
            obsidian: '#141724',
            sulfur: '#B88948',
            magma: '#FF3E24',
            ember: '#A81F1A'
        },
        sulfur_ash: {
            ash: '#57524C',
            basalt: '#3D3B39',
            crust: '#54493F',
            obsidian: '#22242B',
            sulfur: '#D9BC4A',
            magma: '#FF9E2C',
            ember: '#D45B1C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_ember;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        plinthH: 0.16 * S,
        rPlinth: 0.94 * S,
        coreH: boulderHeight * S,
        rCore: 0.56 * S,
        coreY: 0.11 * S + boulderHeight * 0.42 * S,
        calderaY: 0.11 * S + boulderHeight * 0.84 * S,
        rCaldera: 0.23 * S,
        subX: 0.52 * S,
        subZ: 0.30 * S,
        rSub: 0.27 * S,
        ventX: -0.50 * S,
        ventZ: 0.34 * S,
        ventH: 0.46 * S,
        rVent: 0.17 * S
    });

    const matAsh = makeMat('mat_magma_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.92, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_magma_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.54, weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_magma_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.78, metalness: 0.08,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.56
    });
    const matObsidian = makeMat('mat_magma_obsidian', 'glass_clear', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24, hdrMetalness: 0.48,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'cool', aoBottom: 0.68
    });
    const matSulfur = makeMat('mat_magma_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.72, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.62
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: magmaHex, roughness: 0.24, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_magma_ember', 'emissive_core', {
        color: emberHex, roughness: 0.48, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 0.92 : 0.34,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.34,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.92,
        nightUseAccent: true
    });

    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.24] });
    registerMaterialEffect(matEmber, { pulseHz: 0.32, pulseAmpRange: [0.80, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_ember;
        const mHex = rHex(applied.accentColor, p.magma);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_magma_ash) matByName.mat_magma_ash.color.set(p.ash);
        if (matByName.mat_magma_basalt) matByName.mat_magma_basalt.color.set(p.basalt);
        if (matByName.mat_magma_crust) matByName.mat_magma_crust.color.set(p.crust);
        if (matByName.mat_magma_obsidian) matByName.mat_magma_obsidian.color.set(p.obsidian);
        if (matByName.mat_magma_sulfur) matByName.mat_magma_sulfur.color.set(p.sulfur);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core, mHex, 0.72);
            setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
        }
        if (matByName.mat_magma_ember) {
            matByName.mat_magma_ember.color.set(eHex);
            setDayEmissive(matByName.mat_magma_ember, eHex, 0.34);
            setNightEmissive(matByName.mat_magma_ember, eHex, 0.92);
        }
    });

    // 1. Sculpted volcanic ash & scoria plinth (flat ground contact at y = 0)
    const plinthPts = [];
    const plinthSides = 9;
    for (let i = 0; i < plinthSides; i++) {
        const a = (i / plinthSides) * Math.PI * 2;
        const radJitter = 0.88 + 0.16 * Math.sin(a * 2.0 + 0.6) + (rand() - 0.5) * 0.08;
        plinthPts.push([Math.cos(a) * L.rPlinth * radJitter, Math.sin(a) * L.rPlinth * radJitter * 0.92]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(plinthPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.14 * S, cornerSegments: 3, bevelSegments: 2 })
    );
    const plinthMesh = markNamedPart(makeMesh('magma_ash_plinth', plinthGeo, matAsh));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Glowing molten magma inner core (porous implicit blob peeking through crust fissures)
    const hScale = L.coreH / (1.15 * S);
    const coreGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], rx: L.rCore * 0.92, ry: L.coreH * 0.44, rz: L.rCore * 0.88 },
        { op: 'add', pos: [-0.14 * S, 0.12 * S * hScale, -0.08 * S], rx: L.rCore * 0.62, ry: L.coreH * 0.38, rz: L.rCore * 0.60 },
        { op: 'add', pos: [0.16 * S, -0.06 * S * hScale, 0.12 * S], rx: L.rCore * 0.56, ry: L.coreH * 0.32, rz: L.rCore * 0.58 },
        { op: 'sub', pos: [-0.04 * S, L.coreH * 0.46, 0.03 * S], r: L.rCaldera * 0.92 }
    ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.024 * S, noiseFreq: 4.2, seed: 41 });
    const coreMesh = markNamedPart(makeMesh('magma_molten_core', coreGeo, matMagma));
    coreMesh.position.set(0, L.coreY, 0);
    animGroup.add(coreMesh);

    // 3. Chiseled cooling basalt crust plates wrapping the molten core (leaving 3D glowing fissure channels)
    const plateSpecs = [
        { name: 'basalt_plate_front_l', pos: [0.22, 0.36, 0.30], scale: [1.05, 1.15, 0.88], r: 0.28, rot: [0.18, 0.55, -0.14], mat: matBasalt, seed: 11 },
        { name: 'basalt_plate_front_r', pos: [-0.24, 0.32, 0.28], scale: [1.02, 1.10, 0.90], r: 0.29, rot: [0.15, -0.62, 0.16], mat: matCrust, seed: 12 },
        { name: 'basalt_plate_side_l', pos: [0.36, 0.44, -0.04], scale: [0.85, 1.24, 1.05], r: 0.28, rot: [-0.08, 1.48, -0.22], mat: matBasalt, seed: 13 },
        { name: 'basalt_plate_side_r', pos: [-0.36, 0.46, -0.06], scale: [0.88, 1.28, 1.02], r: 0.28, rot: [-0.10, -1.52, 0.20], mat: matBasalt, seed: 14 },
        { name: 'basalt_plate_rear_l', pos: [0.20, 0.42, -0.32], scale: [1.08, 1.22, 0.86], r: 0.29, rot: [-0.20, 2.55, 0.12], mat: matCrust, seed: 15 },
        { name: 'basalt_plate_rear_r', pos: [-0.22, 0.48, -0.30], scale: [1.04, 1.32, 0.90], r: 0.30, rot: [-0.22, -2.48, -0.14], mat: matBasalt, seed: 16 },
        { name: 'basalt_plate_lower_front', pos: [0.02, 0.18, 0.38], scale: [1.22, 0.72, 0.78], r: 0.25, rot: [0.32, 0.06, 0.04], mat: matBasalt, seed: 17 },
        { name: 'basalt_plate_upper_back', pos: [-0.06, 0.72, -0.22], scale: [1.18, 0.94, 0.86], r: 0.27, rot: [-0.36, 0.14, 0.08], mat: matCrust, seed: 18 }
    ];
    const rockMeshes = [coreMesh];
    for (const sp of plateSpecs) {
        const g = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(sp.r * S, {
                wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.8,
                scaleX: sp.scale[0], scaleY: sp.scale[1] * hScale, scaleZ: sp.scale[2], seed: sp.seed
            })),
            0.16
        );
        const m = markNamedPart(makeMesh(sp.name, g, sp.mat));
        m.position.set(
            sp.pos[0] * S,
            L.plinthH * 0.75 + sp.pos[1] * L.coreH,
            sp.pos[2] * S
        );
        m.rotation.set(
            sp.rot[0] + (rand() - 0.5) * 0.06,
            sp.rot[1] + (rand() - 0.5) * 0.08,
            sp.rot[2] + (rand() - 0.5) * 0.06
        );
        animGroup.add(m);
        rockMeshes.push(m);
    }

    // 4. Crown caldera rim & recessed molten magma pool (asymmetric crown focal)
    const calderaX = -0.04 * S;
    const calderaZ = 0.03 * S;
    const poolGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rCaldera * 0.96, -0.02 * S],
        [L.rCaldera * 1.02, 0.015 * S],
        [L.rCaldera * 0.65, 0.032 * S],
        [0, 0.038 * S]
    ], 12);
    const calderaPool = markNamedPart(makeMesh('caldera_magma_pool', poolGeo, matMagma));
    calderaPool.position.set(calderaX, L.calderaY, calderaZ);
    animGroup.add(calderaPool);

    const slagCapGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 4, amp: 0.18, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.05, seed: 25 })),
        0.14
    );
    const slagCap = makeMesh('caldera_slag_cap', slagCapGeo, matCrust);
    slagCap.position.set(calderaX + 0.04 * S, L.calderaY + 0.026 * S, calderaZ - 0.03 * S);
    slagCap.rotation.set(0.08, 0.45, -0.06);
    animGroup.add(slagCap);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.35;
        const rimGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(0.13 * S, { wSeg: 6, hSeg: 4, amp: 0.16, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.92, seed: 30 + i })),
            0.16
        );
        const rim = makeMesh(`caldera_rim_${i + 1}`, rimGeo, i % 2 === 0 ? matBasalt : matCrust);
        rim.position.set(
            calderaX + Math.cos(ang) * L.rCaldera * 1.02,
            L.calderaY + 0.03 * S + (i === 2 ? 0.04 * S : 0),
            calderaZ + Math.sin(ang) * L.rCaldera * 1.02
        );
        rim.rotation.set((rand() - 0.5) * 0.14, -ang, (rand() - 0.5) * 0.14);
        animGroup.add(rim);
        rockMeshes.push(rim);
    }

    // 5. Secondary flanking cooling boulder + ropy pahoehoe lava flows bridging to plinth
    const subCoreGeo = makeSmoothBlob(L.rSub * 0.82, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.02, seed: 51 });
    const subCore = markNamedPart(makeMesh('sub_boulder_core', subCoreGeo, matEmber));
    subCore.position.set(L.subX, L.plinthH + L.rSub * 0.68, L.subZ);
    animGroup.add(subCore);

    for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 0.4;
        const g = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(L.rSub * 0.62, { wSeg: 6, hSeg: 4, amp: 0.16, scaleX: 1.15, scaleY: 0.96, scaleZ: 0.88, seed: 55 + i })),
            0.15
        );
        const plate = makeMesh(`sub_boulder_crust_${i + 1}`, g, i === 1 ? matCrust : matBasalt);
        plate.position.set(
            L.subX + Math.cos(a) * L.rSub * 0.36,
            L.plinthH + L.rSub * (0.58 + (i === 2 ? 0.24 : 0)),
            L.subZ + Math.sin(a) * L.rSub * 0.36
        );
        plate.rotation.set((rand() - 0.5) * 0.2, a, (rand() - 0.5) * 0.2);
        animGroup.add(plate);
    }

    const flowGeo1 = makeTaperedTube([
        [0.14 * S, L.plinthH + L.coreH * 0.36, 0.34 * S],
        [0.28 * S, L.plinthH + L.coreH * 0.20, 0.46 * S],
        [0.42 * S, L.plinthH + 0.06 * S, 0.50 * S],
        [0.54 * S, L.plinthH - 0.02 * S, 0.48 * S]
    ], [0.055 * S, 0.068 * S, 0.062 * S, 0.042 * S], 10, 7, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 1, 0] });
    const flow1 = markNamedPart(makeMesh('pahoehoe_lava_flow_1', flowGeo1, matEmber));
    animGroup.add(flow1);

    const flowGeo2 = makeTaperedTube([
        [-0.12 * S, L.plinthH + L.coreH * 0.32, -0.34 * S],
        [-0.24 * S, L.plinthH + L.coreH * 0.18, -0.48 * S],
        [-0.36 * S, L.plinthH + 0.05 * S, -0.56 * S],
        [-0.44 * S, L.plinthH - 0.02 * S, -0.58 * S]
    ], [0.05 * S, 0.06 * S, 0.052 * S, 0.036 * S], 10, 7, { profile: 'd_trim', aspect: 0.58, normalHint: [0, 1, 0] });
    const flow2 = makeMesh('pahoehoe_lava_flow_2', flowGeo2, matEmber);
    animGroup.add(flow2);

    // 6. Hexagonal basalt prism stubs & grounded cinder pebbles (clamped strictly inside plinth)
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.11 * S, Math.sin(a) * 0.11 * S]);
    }
    const colSpecs = [
        { name: 'basalt_col_1', x: 0.48 * S, z: -0.34 * S, h: 0.36 * S, rx: 0.10, rz: -0.14 },
        { name: 'basalt_col_2', x: 0.60 * S, z: -0.20 * S, h: 0.24 * S, rx: 0.06, rz: -0.18 },
        { name: 'basalt_col_3', x: -0.44 * S, z: -0.40 * S, h: 0.28 * S, rx: -0.12, rz: 0.10 }
    ];
    for (const cs of colSpecs) {
        const cg = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, cs.h, 0.016 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
        const cm = makeMesh(cs.name, cg, matBasalt);
        cm.position.set(cs.x, L.plinthH + cs.h * 0.42, cs.z);
        cm.rotation.set(cs.rx, rand() * Math.PI, cs.rz);
        animGroup.add(cm);
    }

    const pebbleCoords = [
        [0.06 * S, 0.66 * S, 0.095 * S],
        [-0.24 * S, 0.62 * S, 0.082 * S],
        [0.64 * S, 0.06 * S, 0.088 * S],
        [-0.64 * S, -0.08 * S, 0.092 * S],
        [0.14 * S, -0.64 * S, 0.086 * S]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, pr] = pebbleCoords[i];
        const pg = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(pr, { wSeg: 6, hSeg: 4, amp: 0.18, scaleX: 1.25, scaleY: 0.66, scaleZ: 1.05, seed: 70 + i })),
            0.12
        );
        const pm = makeMesh(`cinder_pebble_${i + 1}`, pg, i % 2 === 0 ? matBasalt : matCrust);
        pm.position.set(px, L.plinthH + pr * 0.34, pz);
        pm.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
        animGroup.add(pm);
    }

    // 7. Structure Knob A: Asymmetric glossy obsidian crystal cluster
    if (hasObsidianCluster) {
        const shardSpecs = [
            { x: -0.34 * S, y: L.plinthH + L.coreH * 0.52, z: -0.24 * S, h: 0.44 * S, r: 0.082 * S, rx: -0.28, rz: 0.38 },
            { x: -0.44 * S, y: L.plinthH + L.coreH * 0.36, z: -0.14 * S, h: 0.32 * S, r: 0.064 * S, rx: -0.14, rz: 0.56 },
            { x: -0.24 * S, y: L.plinthH + L.coreH * 0.60, z: -0.32 * S, h: 0.30 * S, r: 0.058 * S, rx: -0.44, rz: 0.18 },
            { x: 0.34 * S, y: L.plinthH + L.coreH * 0.44, z: -0.22 * S, h: 0.34 * S, r: 0.068 * S, rx: -0.26, rz: -0.42 },
            { x: 0.42 * S, y: L.plinthH + L.coreH * 0.28, z: -0.12 * S, h: 0.24 * S, r: 0.052 * S, rx: -0.10, rz: -0.58 }
        ];
        for (let i = 0; i < shardSpecs.length; i++) {
            const ss = shardSpecs[i];
            const sg = bakeConvexEdgeHighlight(
                makeFaceted(makeLatheProfile([
                    [0, -0.08 * S],
                    [ss.r * 0.92, -0.04 * S],
                    [ss.r, ss.h * 0.58],
                    [ss.r * 0.62, ss.h * 0.82],
                    [0, ss.h]
                ], 6)),
                0.22
            );
            const sm = markNamedPart(makeMesh(`obsidian_shard_${i + 1}`, sg, matObsidian));
            sm.position.set(ss.x, ss.y, ss.z);
            sm.rotation.set(ss.rx, i * 0.9, ss.rz);
            animGroup.add(sm);
        }
    }

    // 8. Structure Knob B: Asymmetric fumarole steam vent chimney & sulfur mineral crust
    if (hasFumaroleVent) {
        const ventGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeLatheProfile([
                [0, -0.04 * S],
                [L.rVent * 1.15, -0.02 * S],
                [L.rVent * 0.92, L.ventH * 0.46],
                [L.rVent * 0.68, L.ventH * 0.92],
                [L.rVent * 0.76, L.ventH],
                [L.rVent * 0.44, L.ventH],
                [L.rVent * 0.38, L.ventH * 0.72],
                [0, L.ventH * 0.68]
            ], 8)),
            0.16
        );
        const ventMesh = markNamedPart(makeMesh('fumarole_vent_chimney', ventGeo, matBasalt));
        ventMesh.position.set(L.ventX, L.plinthH - 0.01 * S, L.ventZ);
        ventMesh.rotation.set(0.08, 0.3, 0.12);
        animGroup.add(ventMesh);

        const throatGeo = makeLatheProfile([
            [0, 0],
            [L.rVent * 0.46, 0.01 * S],
            [L.rVent * 0.42, 0.04 * S],
            [0, 0.05 * S]
        ], 8);
        const throatMesh = makeMesh('fumarole_ember_throat', throatGeo, matMagma);
        throatMesh.position.set(L.ventX - 0.045 * S, L.plinthH + L.ventH * 0.84, L.ventZ + 0.03 * S);
        throatMesh.rotation.set(0.08, 0.3, 0.12);
        animGroup.add(throatMesh);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [L.rVent * 0.96, 0.01 * S],
            [L.rVent * 0.82, 0.08 * S],
            [L.rVent * 0.56, 0.09 * S],
            [0, 0.06 * S]
        ], 8);
        const collarMesh = makeMesh('fumarole_sulfur_collar', collarGeo, matSulfur);
        collarMesh.position.set(L.ventX - 0.03 * S, L.plinthH + L.ventH * 0.74, L.ventZ + 0.02 * S);
        collarMesh.rotation.set(0.08, 0.3, 0.12);
        animGroup.add(collarMesh);

        for (let i = 0; i < 2; i++) {
            const sfGeo = makeFaceted(makeSmoothBlob(0.10 * S, { wSeg: 6, hSeg: 4, amp: 0.16, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 84 + i }));
            const sf = makeMesh(`sulfur_deposit_${i + 1}`, sfGeo, matSulfur);
            sf.position.set(
                L.ventX + (i === 0 ? 0.13 * S : -0.10 * S),
                L.plinthH + 0.03 * S,
                L.ventZ + (i === 0 ? 0.08 * S : -0.12 * S)
            );
            animGroup.add(sf);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [calderaX, L.calderaY + 0.06 * S, calderaZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_magma_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rockMeshes, { name: 'col_magma_boulder', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
// Asset: modular_cave_rock_wall_corner | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit (2.000m locked L-corner) | Rig: static_diorama
// Sculpted cave rock strata, concave buttress, overhang stalactites, mine timber shoring & crystal ore vein.

export const meta = {
    id: 'modular_cave_rock_wall_corner',
    name: 'Modular Cave Rock Wall Corner',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_turn_90', 'tiling_wall', 'mine_shoring'],
    sceneTags: ['cave', 'rock', 'wall', 'corner', 'modular', 'mine', 'crystal', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_mine', options: ['granite_mine', 'basalt_cavern', 'ochre_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        strataDensity: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTimberShoring: { type: 'boolean', group: 'structure', default: true },
        hasCrystalVein: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Mine Corner',
            values: { colorway: 'granite_mine', accentColor: '', wallHeight: 3.0, strataDensity: 3, hasTimberShoring: true, hasCrystalVein: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Natural Cavern',
            values: { colorway: 'granite_mine', accentColor: '', wallHeight: 2.6, strataDensity: 2, hasTimberShoring: false, hasCrystalVein: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Basalt Shaft',
            values: { colorway: 'basalt_cavern', accentColor: '#00E5FF', wallHeight: 3.4, strataDensity: 4, hasTimberShoring: true, hasCrystalVein: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Crystal Drift',
            values: { colorway: 'basalt_cavern', accentColor: '#00E5FF', wallHeight: 3.2, strataDensity: 3, hasTimberShoring: true, hasCrystalVein: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Canyon Bend',
            values: { colorway: 'ochre_sandstone', accentColor: '#FF9E2C', wallHeight: 2.8, strataDensity: 4, hasTimberShoring: false, hasCrystalVein: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cave_rock_wall_straight',
        'modular_mine_tunnel_arch',
        'cave_minecart_rail_curve',
        'stylized_glowing_crystal_cluster'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_mine', 'basalt_cavern', 'ochre_sandstone'], 'granite_mine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const strataDensity = clampInt(options.strataDensity, 2, 4, 3);
    const hasTimberShoring = options.hasTimberShoring !== undefined ? Boolean(options.hasTimberShoring) : true;
    const hasCrystalVein = options.hasCrystalVein !== undefined ? Boolean(options.hasCrystalVein) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, strataDensity, hasTimberShoring, hasCrystalVein, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_mine: { rock: '#6B727E', strata: '#505763', ore: '#3E434D', wood: '#8B5E38', iron: '#383F49', brass: '#D4A24C', crystal: '#38D9F5', lantern: '#FF9E2C' },
        basalt_cavern: { rock: '#484E5A', strata: '#343943', ore: '#272B33', wood: '#6E4726', iron: '#2F353E', brass: '#C79642', crystal: '#00E5FF', lantern: '#FF9E2C' },
        ochre_sandstone: { rock: '#A67C58', strata: '#855E3F', ore: '#5D4432', wood: '#7D512C', iron: '#3A3E46', brass: '#D9A74A', crystal: '#FF9E2C', lantern: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_mine;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        rearBackZ: -0.96,
        rearCenterZ: -0.77,
        rearInnerZ: -0.58,
        leftOuterX: -0.96,
        leftCenterX: -0.77,
        leftInnerX: -0.58,
        leftLen: 1.58,
        leftCenterZ: 0.21,
        dadoH: 0.46,
        corniceH: 0.28,
        postSize: 0.14,
        beamH: 0.13,
        beamD: 0.12,
        postRearX: 0.58,
        postLeftZ: 0.58,
        postCornerXZ: -0.45
    });

    const matRock = makeMat('mat_cave_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matStrata = makeMat('mat_cave_strata', 'stone_mineral', {
        color: pal.strata,
        roughness: 0.87,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matOre = makeMat('mat_cave_ore', 'stone_mineral', {
        color: pal.ore,
        roughness: 0.84,
        metalness: 0.06,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matCrystal = makeMat('mat_crystal_ore', 'emissive_core', {
        color: crystalHex,
        roughness: 0.14,
        metalness: 0.16,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lanternHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lanternHex,
        emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: lanternHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('decal_mine_sector', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A922';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 18, 0);
            ctx.lineTo(i + 18 - 22, 26);
            ctx.lineTo(i - 22, 26);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 26);
            ctx.lineTo(i + 18, h - 26);
            ctx.lineTo(i + 18 - 22, h);
            ctx.lineTo(i - 22, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E5A922';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 32, w - 20, h - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.44, w - 44);
        ctx.fillStyle = '#E5A922';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('DRIFT BEND', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_mine;
        const cHex = rHex(applied.accentColor, p.crystal);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_strata) matByName.mat_cave_strata.color.set(p.strata);
        if (matByName.mat_cave_ore) matByName.mat_cave_ore.color.set(p.ore);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.wood);
        if (matByName.mat_mine_iron) matByName.mat_mine_iron.color.set(p.iron);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_crystal_ore) {
            matByName.mat_crystal_ore.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_ore, cHex, 0.28);
            setNightEmissive(matByName.mat_crystal_ore, cHex, 1.45);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lHex);
            setDayEmissive(matByName.mat_lantern_glow, lHex, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, lHex, 1.75);
        }
    });

    // Primary L-corner structural cores (flat x=±1.000m and z=+1.000m mating faces, zero overlap)
    const rearCore = markNamedPart(makeMesh(
        'corner_core_rear',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matRock
    ));
    rearCore.position.set(0, L.wallH * 0.5, L.rearCenterZ);
    animGroup.add(rearCore);

    const leftCore = markNamedPart(makeMesh(
        'corner_core_left',
        makeRoundedBox(L.wallD, L.wallH, L.leftLen, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matRock
    ));
    leftCore.position.set(L.leftCenterX, L.wallH * 0.5, L.leftCenterZ);
    animGroup.add(leftCore);

    // Sculpted 3-tier concave corner rock buttress
    const buttressSpecs = [
        { w: 0.44, h: L.wallH * 0.34, d: 0.44, y: L.wallH * 0.17, xz: -0.52, rotY: 0.14 },
        { w: 0.38, h: L.wallH * 0.36, d: 0.38, y: L.wallH * 0.51, xz: -0.55, rotY: -0.18 },
        { w: 0.42, h: L.wallH * 0.30, d: 0.42, y: L.wallH * 0.83, xz: -0.53, rotY: 0.22 }
    ];
    for (let i = 0; i < buttressSpecs.length; i++) {
        const b = buttressSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w, b.h, b.d, 0.055, 2, 2.3)));
        const bMesh = markNamedPart(makeMesh(`corner_buttress_${i + 1}`, bGeo, i === 1 ? matRock : matStrata));
        bMesh.position.set(b.xz, b.y, b.xz);
        bMesh.rotation.set((rand() - 0.5) * 0.04, b.rotY, (rand() - 0.5) * 0.04);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // Stepped rock dado base plinths (strictly inset inside ±0.985m)
    const dadoRearSpecs = [
        { x: -0.02, w: 0.72, h: L.dadoH, d: 0.20 },
        { x: 0.62, w: 0.68, h: L.dadoH * 0.88, d: 0.18 }
    ];
    for (let i = 0; i < dadoRearSpecs.length; i++) {
        const ds = dadoRearSpecs[i];
        const dGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ds.w, ds.h, ds.d, 0.045, 2, 2.4, 0.88)));
        const dm = markNamedPart(makeMesh(`dado_rear_${i + 1}`, dGeo, matStrata));
        dm.position.set(ds.x, ds.h * 0.5, L.rearInnerZ + ds.d * 0.36);
        dm.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(dm);
        dGeo.dispose();
    }

    const dadoLeftSpecs = [
        { z: -0.02, d: 0.72, h: L.dadoH, w: 0.20 },
        { z: 0.62, d: 0.68, h: L.dadoH * 0.88, w: 0.18 }
    ];
    for (let i = 0; i < dadoLeftSpecs.length; i++) {
        const ds = dadoLeftSpecs[i];
        const dGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ds.w, ds.h, ds.d, 0.045, 2, 2.4, 0.88)));
        const dm = markNamedPart(makeMesh(`dado_left_${i + 1}`, dGeo, matStrata));
        dm.position.set(L.leftInnerX + ds.w * 0.36, ds.h * 0.5, ds.z);
        dm.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(dm);
        dGeo.dispose();
    }

    // Upper cave rock overhang cornice (inset >= 0.012m from ±1.000m)
    const corniceRear = markNamedPart(makeMesh(
        'cornice_rear',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(1.56, L.corniceH, 0.26, 0.04, 2, 2.4, 1.12))),
        matStrata
    ));
    corniceRear.position.set(0.20, L.wallH - L.corniceH * 0.52, L.rearInnerZ + 0.08);
    animGroup.add(corniceRear);

    const corniceLeft = markNamedPart(makeMesh(
        'cornice_left',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.26, L.corniceH, 1.48, 0.04, 2, 2.4, 1.12))),
        matStrata
    ));
    corniceLeft.position.set(L.leftInnerX + 0.08, L.wallH - L.corniceH * 0.52, 0.22);
    animGroup.add(corniceLeft);

    const corniceCorner = markNamedPart(makeMesh(
        'cornice_corner',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46, L.corniceH * 1.15, 0.46, 0.05, 2, 2.3, 1.14))),
        matRock
    ));
    corniceCorner.position.set(-0.48, L.wallH - L.corniceH * 0.54, -0.48);
    corniceCorner.rotation.y = 0.24;
    animGroup.add(corniceCorner);

    // Parametric inner rock strata courses (driven by strataDensity 2..4)
    const bandStart = L.dadoH + 0.16;
    const bandEnd = L.wallH - L.corniceH - 0.18;
    const bandStep = (bandEnd - bandStart) / Math.max(1, strataDensity);
    for (let tier = 0; tier < strataDensity; tier++) {
        const yMid = bandStart + (tier + 0.5) * bandStep;
        const xSlots = tier % 2 === 0 ? [-0.08, 0.56] : [0.18, 0.72];
        for (let j = 0; j < xSlots.length; j++) {
            const wBlk = 0.44 + (rand() * 0.16);
            const hBlk = bandStep * (0.76 + rand() * 0.14);
            const dBlk = 0.11 + rand() * 0.05;
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(wBlk, hBlk, dBlk, 0.032, 1, 2.4)));
            const sm = makeMesh(`strata_rear_${tier + 1}_${j + 1}`, sGeo, (tier + j) % 2 === 0 ? matStrata : matRock);
            sm.position.set(Math.min(xSlots[j], 0.96 - wBlk * 0.5), yMid, L.rearInnerZ + dBlk * 0.34);
            sm.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
            animGroup.add(sm);
            sGeo.dispose();
        }
        const zSlots = tier % 2 === 0 ? [0.16, 0.70] : [-0.06, 0.54];
        for (let j = 0; j < zSlots.length; j++) {
            const dBlk = 0.44 + (rand() * 0.16);
            const hBlk = bandStep * (0.76 + rand() * 0.14);
            const wBlk = 0.11 + rand() * 0.05;
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(wBlk, hBlk, dBlk, 0.032, 1, 2.4)));
            const sm = makeMesh(`strata_left_${tier + 1}_${j + 1}`, sGeo, (tier + j) % 2 === 0 ? matRock : matStrata);
            sm.position.set(L.leftInnerX + wBlk * 0.34, yMid, Math.min(zSlots[j], 0.96 - dBlk * 0.5));
            sm.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
            animGroup.add(sm);
            sGeo.dispose();
        }
    }

    // Back-3/4 exterior rock relief slabs (strictly inside [-0.996, +0.996])
    const outerRearSpecs = [
        { x: -0.44, y: 0.72, w: 0.62, h: 0.52 },
        { x: 0.38, y: 1.48, w: 0.68, h: 0.56 },
        { x: -0.18, y: 2.22, w: 0.66, h: 0.48 }
    ];
    for (let i = 0; i < outerRearSpecs.length; i++) {
        const os = outerRearSpecs[i];
        const oGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(os.w, os.h, 0.055, 0.016, 1, 2.5)));
        const om = makeMesh(`outer_rock_rear_${i + 1}`, oGeo, i % 2 === 0 ? matStrata : matOre);
        om.position.set(os.x, Math.min(os.y, L.wallH - 0.36), L.rearBackZ - 0.008);
        animGroup.add(om);
        oGeo.dispose();
    }

    const outerLeftSpecs = [
        { z: -0.05, y: 0.68, d: 0.58, h: 0.50 },
        { z: 0.54, y: 1.52, d: 0.62, h: 0.54 },
        { z: 0.18, y: 2.24, d: 0.64, h: 0.46 }
    ];
    for (let i = 0; i < outerLeftSpecs.length; i++) {
        const os = outerLeftSpecs[i];
        const oGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.055, os.h, os.d, 0.016, 1, 2.5)));
        const om = makeMesh(`outer_rock_left_${i + 1}`, oGeo, i % 2 === 0 ? matOre : matStrata);
        om.position.set(L.leftOuterX - 0.008, Math.min(os.y, L.wallH - 0.36), os.z);
        animGroup.add(om);
        oGeo.dispose();
    }

    // Hanging overhang stalactites (closed watertight lathe cones)
    const stalPositions = [
        { x: -0.34, z: -0.34, rStal: 0.068, len: 0.34 },
        { x: 0.24, z: -0.44, rStal: 0.056, len: 0.26 },
        { x: 0.72, z: -0.45, rStal: 0.048, len: 0.22 },
        { x: -0.44, z: 0.26, rStal: 0.058, len: 0.28 },
        { x: -0.45, z: 0.72, rStal: 0.046, len: 0.20 }
    ];
    const stalCount = Math.min(stalPositions.length, strataDensity + 1);
    for (let i = 0; i < stalCount; i++) {
        const sp = stalPositions[i];
        const stalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0.04],
            [sp.rStal, 0.02],
            [sp.rStal * 0.58, -sp.len * 0.52],
            [0, -sp.len]
        ], 6)));
        const stal = makeMesh(`stalactite_${i + 1}`, stalGeo, matStrata);
        stal.position.set(sp.x, L.wallH - L.corniceH + 0.02, sp.z);
        stal.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(stal);
        stalGeo.dispose();
    }

    // Grounded corner rubble boulders (embedded cleanly into floor & dado)
    const rubbleSpecs = [
        { x: -0.26, z: -0.24, rBlob: 0.16, sy: 0.64 },
        { x: 0.08, z: -0.34, rBlob: 0.13, sy: 0.58 },
        { x: -0.34, z: 0.14, rBlob: 0.14, sy: 0.62 },
        { x: 0.42, z: -0.40, rBlob: 0.11, sy: 0.55 },
        { x: -0.39, z: 0.48, rBlob: 0.10, sy: 0.56 }
    ];
    for (let i = 0; i < rubbleSpecs.length; i++) {
        const rb = rubbleSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.rBlob, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: 1.15, scaleY: rb.sy, scaleZ: 0.95, seed: 31 + i * 17
        })));
        const rm = makeMesh(`floor_rubble_${i + 1}`, rGeo, i % 2 === 0 ? matOre : matStrata);
        rm.position.set(rb.x, rb.rBlob * rb.sy * 0.62, rb.z);
        rm.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rm);
        rGeo.dispose();
    }

    // Optional mine timber shoring frame, iron gussets, sector placard & hanging safety lantern
    if (hasTimberShoring) {
        const postH = L.wallH - L.corniceH - 0.04;
        const postGeo = makeRoundedBox(L.postSize, postH, L.postSize, 0.012, 1, 2.6);

        const postCorner = markNamedPart(makeMesh('timber_post_corner', postGeo, matWood));
        postCorner.position.set(L.postCornerXZ, postH * 0.5, L.postCornerXZ);
        animGroup.add(postCorner);

        const postRear = markNamedPart(makeMesh('timber_post_rear', postGeo, matWood));
        postRear.position.set(L.postRearX, postH * 0.5, L.postCornerXZ);
        animGroup.add(postRear);

        const postLeft = markNamedPart(makeMesh('timber_post_left', postGeo, matWood));
        postLeft.position.set(L.postCornerXZ, postH * 0.5, L.postLeftZ);
        animGroup.add(postLeft);
        postGeo.dispose();

        // Stepped base iron shoes around posts (stepped +0.024m wider to avoid coplanar Z-fighting)
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.026, 0.14, L.postSize + 0.026, 0.010, 1, 2.8));
        const postCoords = [
            ['corner', L.postCornerXZ, L.postCornerXZ],
            ['rear', L.postRearX, L.postCornerXZ],
            ['left', L.postCornerXZ, L.postLeftZ]
        ];
        for (let i = 0; i < postCoords.length; i++) {
            const [tag, px, pz] = postCoords[i];
            const shoe = makeMesh(`timber_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(px, 0.07, pz);
            animGroup.add(shoe);
        }
        shoeGeo.dispose();

        // Upper lintel beams (stepped slightly narrower than postSize for clean shadow line)
        const beamY = postH - L.beamH * 0.5 - 0.02;
        const beamRearLen = (L.postRearX - L.postCornerXZ) + 0.34;
        const beamRear = markNamedPart(makeMesh(
            'timber_beam_rear',
            makeRoundedBox(beamRearLen, L.beamH, L.beamD, 0.010, 1, 2.6),
            matWood
        ));
        beamRear.position.set((L.postCornerXZ + L.postRearX) * 0.5 + 0.08, beamY, L.postCornerXZ);
        animGroup.add(beamRear);

        const beamLeftLen = (L.postLeftZ - L.postCornerXZ) + 0.34;
        const beamLeft = markNamedPart(makeMesh(
            'timber_beam_left',
            makeRoundedBox(L.beamD, L.beamH, beamLeftLen, 0.010, 1, 2.6),
            matWood
        ));
        beamLeft.position.set(L.postCornerXZ, beamY, (L.postCornerXZ + L.postLeftZ) * 0.5 + 0.08);
        animGroup.add(beamLeft);

        // Diagonal knee braces via makeStrutBetween
        const braceRear = makeStrutBetween(
            'timber_brace_rear',
            [L.postCornerXZ, beamY - 0.46, L.postCornerXZ],
            [L.postCornerXZ + 0.46, beamY, L.postCornerXZ],
            [0.048, 0.048],
            matWood,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        const braceLeft = makeStrutBetween(
            'timber_brace_left',
            [L.postCornerXZ, beamY - 0.46, L.postCornerXZ],
            [L.postCornerXZ, beamY, L.postCornerXZ + 0.46],
            [0.048, 0.048],
            matWood,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(braceRear);
        markNamedPart(braceLeft);

        // Forged iron corner collar & rivets at top joint
        const collar = makeMesh(
            'iron_corner_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.032, 0.16, L.postSize + 0.032, 0.010, 1, 2.8)),
            matIron
        );
        collar.position.set(L.postCornerXZ, beamY, L.postCornerXZ);
        animGroup.add(collar);

        const rBolt = 0.016;
        const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.024, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 2; i++) {
            const b = makeMesh(`iron_rivet_${i + 1}`, boltGeo, matBrass);
            b.position.set(L.postCornerXZ + (i === 0 ? -0.04 : 0.04), beamY, L.postCornerXZ + L.postSize * 0.5 + 0.018);
            animGroup.add(b);
        }
        boltGeo.dispose();

        // Mine sector placard + surface decal on rear timber post
        const placard = markNamedPart(makeMesh(
            'mine_sector_placard',
            makeRoundedBox(0.28, 0.21, 0.022, 0.006, 1, 2.6),
            matIron
        ));
        placard.position.set(L.postRearX, 1.56, L.postCornerXZ + L.postSize * 0.5 + 0.014);
        animGroup.add(placard);
        mountSurfaceDecal('decal_sector_sign', placard, matSectorDecal, [0.25, 0.18], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Hanging miner's brass/iron lantern on corner post
        const hookY = 1.92;
        const hookArm = makeStrutBetween(
            'lantern_hook_arm',
            [L.postCornerXZ, hookY, L.postCornerXZ],
            [L.postCornerXZ + 0.18, hookY + 0.04, L.postCornerXZ + 0.18],
            [0.014, 0.012],
            matIron,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(hookArm);

        const lx = L.postCornerXZ + 0.17;
        const lz = L.postCornerXZ + 0.17;
        const ly = hookY - 0.16;

        const lanternCap = markNamedPart(makeMesh(
            'lantern_cap',
            makeLatheProfile([[0, 0.10], [0.078, 0.05], [0.092, 0.03], [0, 0.03]], 8),
            matBrass
        ));
        lanternCap.position.set(lx, ly, lz);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh(
            'lantern_base',
            makeLatheProfile([[0, -0.09], [0.072, -0.09], [0.082, -0.05], [0, -0.05]], 8),
            matBrass
        );
        lanternBase.position.set(lx, ly, lz);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh(
            'lantern_glass',
            makeLatheProfile([[0, -0.052], [0.058, -0.052], [0.062, 0.032], [0, 0.032]], 8),
            matGlass,
            false
        );
        lanternGlass.position.set(lx, ly, lz);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_core',
            makeFaceted(new THREE.OctahedronGeometry(0.032, 0)),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(lx, ly - 0.008, lz);
        animGroup.add(lanternCore);

        const lanternChain = makeStrutBetween(
            'lantern_chain',
            [lx, hookY + 0.03, lz],
            [lx, ly + 0.09, lz],
            [0.008, 0.008],
            matIron,
            { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(lanternChain);
    }

    // Optional glowing mineral crystal vein embedded in the inner corner rock
    if (hasCrystalVein) {
        const oreBase = markNamedPart(makeMesh(
            'crystal_ore_matrix',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20, {
                wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.8, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.15, seed: 83
            }))),
            matOre
        ));
        oreBase.position.set(-0.36, 1.08, -0.36);
        animGroup.add(oreBase);

        const crystalSpecs = [
            { dx: 0.02, dy: 0.06, dz: 0.04, rCrys: 0.046, len: 0.30, rx: 0.48, ry: 0.72, rz: -0.44 },
            { dx: 0.08, dy: 0.02, dz: -0.02, rCrys: 0.036, len: 0.23, rx: 0.34, ry: 1.12, rz: -0.76 },
            { dx: -0.03, dy: 0.03, dz: 0.09, rCrys: 0.034, len: 0.21, rx: 0.82, ry: 0.28, rz: -0.26 },
            { dx: 0.05, dy: -0.04, dz: 0.06, rCrys: 0.028, len: 0.17, rx: 0.96, ry: 0.78, rz: -0.62 },
            { dx: 0.00, dy: 0.11, dz: 0.01, rCrys: 0.030, len: 0.19, rx: 0.22, ry: 0.65, rz: -0.22 }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cs = crystalSpecs[i];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.03],
                [cs.rCrys, 0],
                [cs.rCrys * 0.84, cs.len * 0.74],
                [0, cs.len]
            ], 6)));
            const cm = markNamedPart(makeMesh(`crystal_spire_${i + 1}`, cGeo, matCrystal));
            cm.position.set(-0.36 + cs.dx, 1.08 + cs.dy, -0.36 + cs.dz);
            cm.rotation.set(cs.rx, cs.ry, cs.rz);
            animGroup.add(cm);
            cGeo.dispose();
        }
    }

    // Standard 2m modular snap sockets + interior wall mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.16, 1.54, L.rearInnerZ + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Dual L-shaped colliders so players can walk freely into the concave corner
    addAutoCollider(rearCore, { name: 'col_cave_rear_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leftCore, { name: 'col_cave_left_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
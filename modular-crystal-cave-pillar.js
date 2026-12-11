// Asset: modular_crystal_cave_pillar | Pack: cave_mining | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_crystal_cave_pillar',
    name: 'Modular Crystal Cave Pillar',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'crystal_vein', 'mine_support'],
    sceneTags: ['cave', 'crystal', 'pillar', 'mining', 'modular', 'underground', 'geode'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_cavern', options: ['amethyst_cavern', 'azure_quartz', 'emerald_mine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        crystalDensity: { type: 'select', group: 'structure', default: 'abundant', options: ['sparse', 'abundant', 'geode_crown'] },
        hasMineBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Mine Pillar', values: { colorway: 'amethyst_cavern', accentColor: '', pillarHeight: 3.0, crystalDensity: 'abundant', hasMineBracing: true, nightMode: false } },
        compact_min: { label: 'Low Bare Cave Column', values: { colorway: 'amethyst_cavern', accentColor: '', pillarHeight: 2.6, crystalDensity: 'sparse', hasMineBracing: false, nightMode: false } },
        grand_max: { label: 'Grand Azure Geode Pillar', values: { colorway: 'azure_quartz', accentColor: '', pillarHeight: 3.6, crystalDensity: 'geode_crown', hasMineBracing: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Cavern Night', values: { colorway: 'amethyst_cavern', accentColor: '#00E5FF', pillarHeight: 3.0, crystalDensity: 'geode_crown', hasMineBracing: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Emerald Stalagmite', values: { colorway: 'emerald_mine', accentColor: '#3FB950', pillarHeight: 3.2, crystalDensity: 'abundant', hasMineBracing: false, nightMode: false } }
    },
    relatedAssets: ['modular_cave_wall_vein', 'modular_mine_rail_tunnel', 'crystal_ore_minecart', 'cave_miner_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_cavern', 'azure_quartz', 'emerald_mine'], 'amethyst_cavern');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 3.6, 3.0);
    const crystalDensity = pick(options.crystalDensity, ['sparse', 'abundant', 'geode_crown'], 'abundant');
    const hasMineBracing = options.hasMineBracing !== undefined ? Boolean(options.hasMineBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, crystalDensity, hasMineBracing, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_cavern: { rock: '#5A6170', rockDark: '#404654', crystal: '#8B5CF6', glow: '#D946EF', wood: '#7D5232', iron: '#3A414A', brass: '#D4A24C', lamp: '#FF9E2C' },
        azure_quartz: { rock: '#536273', rockDark: '#3B4756', crystal: '#2B8AE8', glow: '#00E5FF', wood: '#6E4726', iron: '#363E48', brass: '#C99A49', lamp: '#FF9E2C' },
        emerald_mine: { rock: '#52615A', rockDark: '#3A4741', crystal: '#2EB872', glow: '#3FB950', wood: '#764C2C', iron: '#343B42', brass: '#D4A24C', lamp: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_cavern;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        pillarH: pillarHeight,
        baseH: 0.22,
        baseD: 0.72,
        stepH: 0.14,
        stepW: 1.18,
        stepD: 0.62,
        ceilH: 0.24,
        ceilD: 0.68,
        rBase: 0.36,
        rWaist: 0.23,
        rCapital: 0.38,
        collarY: pillarHeight * 0.56,
        lanternY: pillarHeight * 0.44,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matRock = makeMat('mat_cave_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.pillarH]
    });
    const matRockDark = makeMat('mat_cave_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.pillarH]
    });
    const matCrystal = makeMat('mat_cave_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matCrystalCore = makeMat('mat_cave_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWood = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLampCore = makeMat('mat_mine_lamp_core', 'emissive_core', {
        color: pal.lamp, roughness: 0.12, metalness: 0.05,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.lamp, nightEmissiveIntensity: 1.65
    });

    const decalSectorMat = makeCanvasDecal('decal_mine_sector', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 28) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 12, 0);
            ctx.lineTo(i - 8, 22);
            ctx.lineTo(i - 20, 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.62, w - 36);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_cavern;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_rock_dark) matByName.mat_cave_rock_dark.color.set(p.rockDark);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.wood);
        if (matByName.mat_cave_crystal) {
            matByName.mat_cave_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_cave_crystal, g, 0.06);
            setNightEmissive(matByName.mat_cave_crystal, g, 0.32);
        }
        if (matByName.mat_cave_crystal_core) {
            matByName.mat_cave_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_cave_crystal_core, g, 0.38);
            setNightEmissive(matByName.mat_cave_crystal_core, g, 1.55);
        }
    });

    // 1. Modular 2.000m Grid-Locked Plinth & Ceiling Arch Beam
    const basePlinth = markNamedPart(makeMesh(
        'pillar_base_plinth',
        makeRoundedBox(L.tileW, L.baseH, L.baseD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matRockDark
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseStep = markNamedPart(makeMesh(
        'pillar_base_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.022, { segments: 2, smoothness: 2.5, taper: 0.88 })),
        matRock
    ));
    baseStep.position.set(0, L.baseH + L.stepH * 0.5 - 0.02, 0);
    animGroup.add(baseStep);

    const ceilingBeam = markNamedPart(makeMesh(
        'pillar_ceiling_beam',
        makeRoundedBox(L.tileW, L.ceilH, L.ceilD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matRockDark
    ));
    ceilingBeam.position.set(0, L.pillarH - L.ceilH * 0.5, 0);
    animGroup.add(ceilingBeam);

    const corbelPts = [[0.0, 0.0], [0.46, 0.0], [0.46, -0.10], [0.16, -0.34], [0.0, -0.34]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.54, 0.014, { axis: 'z', cornerRadius: 0.016 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`pillar_ceiling_corbel_${tag}`, corbelGeo, matRock));
        corbel.position.set(sgn * 0.22, L.pillarH - L.ceilH + 0.02, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 2. Sculpted Faceted Stalagmite-Stalactite Rock Column
    const y0 = L.baseH - 0.04;
    const y1 = L.pillarH - L.ceilH + 0.04;
    const spanH = y1 - y0;
    const shaftPts = [
        [0.0, y0],
        [L.rBase * 1.12, y0],
        [L.rBase * 0.96, y0 + spanH * 0.14],
        [L.rWaist * 1.18, y0 + spanH * 0.34],
        [L.rWaist, y0 + spanH * 0.50],
        [L.rWaist * 1.14, y0 + spanH * 0.68],
        [L.rCapital * 0.94, y0 + spanH * 0.86],
        [L.rCapital * 1.12, y1],
        [0.0, y1]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftPts, 8)));
    const shaftMain = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matRock));
    animGroup.add(shaftMain);
    shaftGeo.dispose();

    const ribSpecs = [
        { ang: 0.35, yFrac: 0.28, h: spanH * 0.42, r: 0.11 },
        { ang: 1.95, yFrac: 0.52, h: spanH * 0.46, r: 0.10 },
        { ang: 3.45, yFrac: 0.34, h: spanH * 0.44, r: 0.115 },
        { ang: 5.05, yFrac: 0.64, h: spanH * 0.38, r: 0.105 }
    ];
    for (let i = 0; i < ribSpecs.length; i++) {
        const rs = ribSpecs[i];
        const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -rs.h * 0.5], [rs.r * 0.55, -rs.h * 0.42], [rs.r, -rs.h * 0.12],
            [rs.r * 0.86, rs.h * 0.20], [rs.r * 0.45, rs.h * 0.44], [0, rs.h * 0.5]
        ], 6)));
        const rib = makeMesh(`pillar_rock_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matRockDark : matRock);
        const radOut = L.rWaist * 0.82;
        rib.position.set(Math.cos(rs.ang) * radOut, y0 + spanH * rs.yFrac, Math.sin(rs.ang) * radOut);
        rib.rotation.set((rand() - 0.5) * 0.08, rs.ang, (rand() - 0.5) * 0.08);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 3. Base Rock Boulders & Hanging Stalactites (Strictly inside |x| <= 0.90)
    const boulderSpecs = [
        { x: -0.68, z: 0.16, r: 0.16, sx: 1.25, sy: 0.72, sz: 0.95 },
        { x: 0.64, z: -0.14, r: 0.15, sx: 1.15, sy: 0.68, sz: 1.05 },
        { x: -0.44, z: -0.22, r: 0.13, sx: 1.10, sy: 0.76, sz: 0.90 },
        { x: 0.52, z: 0.20, r: 0.14, sx: 1.20, sy: 0.65, sz: 0.95 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 41 + i * 17
        })));
        const boulder = makeMesh(`pillar_base_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matRock : matRockDark);
        boulder.position.set(b.x, L.baseH + b.r * b.sy * 0.45 - 0.02, b.z);
        animGroup.add(boulder);
        bGeo.dispose();
    }

    const stalSpecs = [
        { x: -0.72, z: 0.12, h: 0.38, r: 0.075 },
        { x: 0.74, z: -0.10, h: 0.34, r: 0.068 }
    ];
    for (let i = 0; i < stalSpecs.length; i++) {
        const st = stalSpecs[i];
        const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -st.h], [st.r * 0.22, -st.h * 0.62], [st.r * 0.68, -st.h * 0.22], [st.r, 0.02], [0, 0.02]
        ], 6)));
        const stal = makeMesh(`pillar_stalactite_${i + 1}`, stGeo, matRockDark);
        stal.position.set(st.x, L.pillarH - L.ceilH + 0.02, st.z);
        animGroup.add(stal);
        stGeo.dispose();
    }

    // 4. Hero Faceted Crystal Clusters & Central Energy Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, y0 + spanH * 0.46, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    }));

    const addCrystalSpire = (name, parent, pos, rot, rPrism, hPrism, isCore) => {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.06], [rPrism * 0.92, -0.04], [rPrism, hPrism * 0.68], [rPrism * 0.68, hPrism * 0.84], [0, hPrism]
        ], 6)));
        const mesh = makeMesh(name, cGeo, isCore ? matCrystalCore : matCrystal);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(mesh);
        cGeo.dispose();
        return mesh;
    };

    // Base crystal cluster (always present; grows with crystalDensity)
    const baseCrystals = [
        { pos: [-0.30, L.baseH + 0.08, 0.24], rot: [0.36, 0.25, 0.42], r: 0.072, h: 0.46, core: true, tier: 0 },
        { pos: [-0.42, L.baseH + 0.04, 0.14], rot: [0.20, 0.80, 0.62], r: 0.056, h: 0.34, core: false, tier: 0 },
        { pos: [0.28, L.baseH + 0.06, -0.22], rot: [-0.38, 0.40, -0.36], r: 0.068, h: 0.42, core: false, tier: 0 },
        { pos: [-0.20, L.baseH + 0.08, 0.30], rot: [0.52, -0.15, 0.18], r: 0.048, h: 0.28, core: false, tier: 1 },
        { pos: [0.38, L.baseH + 0.04, 0.16], rot: [0.28, -0.50, -0.54], r: 0.058, h: 0.36, core: true, tier: 1 },
        { pos: [0.18, L.baseH + 0.06, -0.28], rot: [-0.50, 0.20, -0.16], r: 0.046, h: 0.26, core: false, tier: 1 },
        { pos: [-0.56, L.baseH + 0.02, -0.14], rot: [-0.26, 0.60, 0.58], r: 0.052, h: 0.30, core: false, tier: 2 }
    ];
    const maxTier = crystalDensity === 'sparse' ? 0 : (crystalDensity === 'abundant' ? 1 : 2);
    for (let i = 0; i < baseCrystals.length; i++) {
        const c = baseCrystals[i];
        if (c.tier <= maxTier) {
            addCrystalSpire(`crystal_base_${i + 1}`, animGroup, c.pos, c.rot, c.r, c.h, c.core);
        }
    }

    // Mid-shaft hero geode heart mounted on core_pivot
    const midCrystals = [
        { pos: [0.16, 0.04, 0.15], rot: [0.68, 0.42, -0.58], r: 0.066, h: 0.40, core: true, tier: 0 },
        { pos: [0.18, -0.06, 0.10], rot: [0.46, 0.85, -0.78], r: 0.048, h: 0.28, core: false, tier: 0 },
        { pos: [-0.16, 0.10, -0.14], rot: [-0.66, -0.35, 0.62], r: 0.060, h: 0.36, core: false, tier: 0 },
        { pos: [0.06, 0.14, 0.18], rot: [0.84, 0.12, -0.22], r: 0.044, h: 0.25, core: false, tier: 1 },
        { pos: [-0.18, -0.08, -0.10], rot: [-0.48, -0.70, 0.82], r: 0.050, h: 0.30, core: true, tier: 1 },
        { pos: [-0.14, -0.18, 0.15], rot: [0.76, -0.45, 0.54], r: 0.052, h: 0.32, core: false, tier: 2 },
        { pos: [0.14, 0.20, -0.16], rot: [-0.72, 0.40, -0.56], r: 0.046, h: 0.28, core: false, tier: 2 }
    ];
    for (let i = 0; i < midCrystals.length; i++) {
        const c = midCrystals[i];
        if (c.tier <= maxTier) {
            addCrystalSpire(`crystal_mid_${i + 1}`, corePivot, c.pos, c.rot, c.r, c.h, c.core);
        }
    }

    // Upper capital crystal crown
    const topY = y1 - 0.16;
    const topCrystals = [
        { pos: [-0.24, topY, 0.22], rot: [2.35, 0.30, -0.42], r: 0.060, h: 0.36, core: false, tier: 0 },
        { pos: [0.24, topY, -0.20], rot: [-2.30, -0.25, 0.45], r: 0.056, h: 0.34, core: false, tier: 0 },
        { pos: [0.26, topY - 0.04, 0.20], rot: [2.22, -0.40, 0.48], r: 0.052, h: 0.32, core: true, tier: 1 },
        { pos: [-0.26, topY - 0.04, -0.18], rot: [-2.28, 0.45, -0.50], r: 0.048, h: 0.29, core: false, tier: 1 },
        { pos: [0.0, topY - 0.02, 0.28], rot: [2.15, 0.0, 0.08], r: 0.058, h: 0.38, core: true, tier: 2 },
        { pos: [0.0, topY - 0.02, -0.28], rot: [-2.15, 0.0, -0.08], r: 0.054, h: 0.34, core: false, tier: 2 }
    ];
    for (let i = 0; i < topCrystals.length; i++) {
        const c = topCrystals[i];
        if (c.tier <= maxTier) {
            addCrystalSpire(`crystal_top_${i + 1}`, animGroup, c.pos, c.rot, c.r, c.h, c.core);
        }
    }

    // 5. Optional Mining Timber & Iron Support Bracing + Miner's Lantern
    if (hasMineBracing) {
        const collarR = L.rWaist + 0.055;
        const collarBand = markNamedPart(makeMesh(
            'mine_iron_collar',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [collarR - 0.02, -0.07], [collarR + 0.028, -0.07],
                [collarR + 0.036, -0.04], [collarR + 0.036, 0.04],
                [collarR + 0.028, 0.07], [collarR - 0.02, 0.07]
            ], 12)),
            matIron
        ));
        collarBand.position.set(0, L.collarY, 0);
        animGroup.add(collarBand);

        const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.04, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.26;
            const bolt = makeMesh(`mine_collar_bolt_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(Math.cos(ang) * (collarR + 0.036), L.collarY, Math.sin(ang) * (collarR + 0.036));
            bolt.rotation.set(0, -ang, Math.PI * 0.5);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        // Front sector badge plate with crisp surface decal
        const badgePlate = markNamedPart(makeMesh(
            'mine_sector_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, 0.036, 0.008, 1, 2.5)),
            matIron
        ));
        badgePlate.position.set(0, L.collarY, collarR + 0.046);
        animGroup.add(badgePlate);
        mountSurfaceDecal('mine_sector_decal', badgePlate, decalSectorMat, [0.24, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Diagonal timber & iron mine struts bracing collar to ceiling beam (strictly within |x| <= 0.86)
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `mine_timber_strut_${tag}`,
                [sgn * (collarR - 0.01), L.collarY + 0.02, 0],
                [sgn * 0.80, L.pillarH - L.ceilH + 0.03, 0],
                [0.056, 0.056],
                matWood,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );

            const shoe = makeMesh(`mine_strut_shoe_${tag}`, makeRoundedBox(0.16, 0.10, 0.18, 0.012, 1, 2.6), matIron);
            shoe.position.set(sgn * 0.80, L.pillarH - L.ceilH - 0.02, 0);
            animGroup.add(shoe);
        }

        // Asymmetric hanging miner's lantern on right-front side
        const bracketX = -collarR - 0.12;
        const bracketArm = markNamedPart(makeMesh(
            'lantern_bracket_arm',
            makeRoundedBox(0.24, 0.04, 0.04, 0.008, 1, 2.6),
            matIron
        ));
        bracketArm.position.set(bracketX + 0.06, L.lanternY + 0.24, 0.18);
        bracketArm.rotation.y = 0.42;
        animGroup.add(bracketArm);

        const lampX = bracketX - 0.02;
        const lampZ = 0.23;
        const lampCap = makeMesh(
            'lantern_cap',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0.08], [0.03, 0.06], [0.085, 0.0], [0.075, -0.02], [0, -0.02]
            ], 8)),
            matBrass
        );
        lampCap.position.set(lampX, L.lanternY + 0.14, lampZ);
        animGroup.add(lampCap);

        const lampCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeLatheProfile([[0, -0.07], [0.052, -0.06], [0.058, 0.0], [0.052, 0.06], [0, 0.07]], 8),
            matLampCore,
            false
        ));
        lampCore.position.set(lampX, L.lanternY + 0.05, lampZ);
        animGroup.add(lampCore);

        const lampBase = makeMesh(
            'lantern_base',
            bakeConvexEdgeHighlight(makeLatheProfile([[0, -0.04], [0.068, -0.04], [0.078, 0.01], [0, 0.01]], 8)),
            matIron
        );
        lampBase.position.set(lampX, L.lanternY - 0.03, lampZ);
        animGroup.add(lampBase);
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.pillarH * 0.52, L.rWaist + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.pillarH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(basePlinth, { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMain, { name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(ceilingBeam, { name: 'col_pillar_ceiling', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
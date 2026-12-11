// Asset: reed_hut | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Vinyl chibi marshland reed hut with woven walls, layered thatch roof, recessed doorway, and asymmetric bamboo porch & drying rack.
export const meta = {
    id: 'reed_hut',
    name: 'Reed Hut',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'reed', 'thatch', 'marsh', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_marsh', options: ['golden_marsh', 'sunbaked_ochre', 'moss_bayou'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.15 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_cone', options: ['tiered_cone', 'domed_hive'] },
        hasPorchAndRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Marsh Hut', values: { colorway: 'golden_marsh', accentColor: '', hutRadius: 1.95, roofStyle: 'tiered_cone', hasPorchAndRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Reed Shelter', values: { colorway: 'golden_marsh', accentColor: '', hutRadius: 1.65, roofStyle: 'tiered_cone', hasPorchAndRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Thatch Lodge', values: { colorway: 'sunbaked_ochre', accentColor: '', hutRadius: 2.25, roofStyle: 'tiered_cone', hasPorchAndRack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bayou Lantern Hut', values: { colorway: 'moss_bayou', accentColor: '#FF9E2C', hutRadius: 2.1, roofStyle: 'domed_hive', hasPorchAndRack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Domed Beehive Hut', values: { colorway: 'sunbaked_ochre', accentColor: '#FFBE42', hutRadius: 1.8, roofStyle: 'domed_hive', hasPorchAndRack: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marsh_wooden_dock', 'woven_reed_canoe', 'swamp_totem_lantern', 'marsh_cattail_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_marsh', 'sunbaked_ochre', 'moss_bayou'], 'golden_marsh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.65, 2.25, 1.95);
    const roofStyle = pick(options.roofStyle, ['tiered_cone', 'domed_hive'], 'tiered_cone');
    const hasPorchAndRack = options.hasPorchAndRack !== undefined ? Boolean(options.hasPorchAndRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofStyle, hasPorchAndRack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_marsh: {
            thatch: '#D9AE5B', thatchTrim: '#A97B35', wall: '#C7A46B',
            bamboo: '#8C6239', mud: '#6E5E4F', rope: '#B8894A',
            clay: '#B85D3B', foliage: '#4E8F43', cattail: '#5B3A24', glow: '#FF9E2C'
        },
        sunbaked_ochre: {
            thatch: '#E2B66D', thatchTrim: '#B57F3B', wall: '#D6B483',
            bamboo: '#7E5432', mud: '#8A6F56', rope: '#C99B5B',
            clay: '#C96538', foliage: '#6D9342', cattail: '#664028', glow: '#FFBE42'
        },
        moss_bayou: {
            thatch: '#A99C54', thatchTrim: '#6F7239', wall: '#AE996D',
            bamboo: '#654C32', mud: '#59554A', rope: '#967B4A',
            clay: '#9C583E', foliage: '#3B7A47', cattail: '#4E3422', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_marsh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWall: hutRadius * S,
        rPlinth: (hutRadius + 0.92) * S,
        plinthH: 0.28 * S,
        wallH: 2.05 * S,
        wallTaper: 0.93,
        rRoof: (hutRadius + 0.56) * S,
        roofH: (roofStyle === 'tiered_cone' ? 2.18 : 1.92) * S,
        doorW: 1.06 * S,
        doorH: 1.56 * S,
        hasPorchAndRack: hasPorchAndRack ? 1 : 0
    });

    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', {
        color: pal.thatch, roughness: 0.84, metalness: 0.02,
        microKind: 'woven_basket', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matThatchTrim = makeMat('mat_hut_thatch_trim', 'secondary_trim', {
        color: pal.thatchTrim, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matReedWall = makeMat('mat_hut_reed_wall', 'wood_natural', {
        color: pal.wall, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBamboo = makeMat('mat_hut_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.68, metalness: 0.03
    });
    const matMud = makeMat('mat_hut_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02
    });
    const matRope = makeMat('mat_hut_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClay = makeMat('mat_hut_clay', 'secondary_trim', {
        color: pal.clay, roughness: 0.44, metalness: 0.04
    });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02
    });
    const matCattail = makeMat('mat_hut_cattail', 'wood_natural', {
        color: pal.cattail, roughness: 0.86, metalness: 0.01
    });
    const matIron = makeMat('mat_hut_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_hut_lintel_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.bamboo, primaryColor: '#F3D283', accentColor: pal.clay
        });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.10, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_marsh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_thatch_trim) matByName.mat_hut_thatch_trim.color.set(p.thatchTrim);
        if (matByName.mat_hut_reed_wall) matByName.mat_hut_reed_wall.color.set(p.wall);
        if (matByName.mat_hut_bamboo) matByName.mat_hut_bamboo.color.set(p.bamboo);
        if (matByName.mat_hut_mud) matByName.mat_hut_mud.color.set(p.mud);
        if (matByName.mat_hut_rope) matByName.mat_hut_rope.color.set(p.rope);
        if (matByName.mat_hut_clay) matByName.mat_hut_clay.color.set(p.clay);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.20);
            setNightEmissive(matByName.mat_hut_glow, g, 1.45);
        }
    });

    // 1. Marshland Diorama Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.42],
        [L.rPlinth * 0.96, L.plinthH * 0.92],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 18);
    const plinth = markNamedPart(makeMesh('hut_marsh_plinth', plinthGeo, matMud));
    animGroup.add(plinth);

    const deckGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rWall + 0.34 * S, L.plinthH - 0.01 * S],
        [L.rWall + 0.30 * S, L.plinthH + 0.06 * S],
        [0, L.plinthH + 0.06 * S]
    ], 16);
    const floorDeck = markNamedPart(makeMesh('hut_floor_pad', deckGeo, matBamboo));
    animGroup.add(floorDeck);

    const wallBaseY = L.plinthH + 0.04 * S;

    // 2. Primary Woven Reed Drum & Mud Dado
    const rWallTop = L.rWall * L.wallTaper;
    const wallGeo = makeLatheProfile([
        [0, 0],
        [L.rWall, 0],
        [L.rWall * 0.985, L.wallH * 0.35],
        [L.rWall * 0.955, L.wallH * 0.72],
        [rWallTop, L.wallH],
        [0, L.wallH]
    ], 22);
    const wallMesh = markNamedPart(makeMesh('hut_reed_walls', wallGeo, matReedWall));
    wallMesh.position.set(0, wallBaseY, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.46 * S;
    const dadoGeo = makeLatheProfile([
        [0, 0],
        [L.rWall + 0.07 * S, 0],
        [L.rWall + 0.06 * S, dadoH * 0.76],
        [L.rWall + 0.02 * S, dadoH],
        [0, dadoH]
    ], 20);
    const dadoMesh = makeMesh('hut_mud_dado', dadoGeo, matMud);
    dadoMesh.position.set(0, wallBaseY - 0.01 * S, 0);
    animGroup.add(dadoMesh);

    // 3. Structural Exterior Bamboo Poles & Horizontal Rope Bindings
    const poleCount = 8;
    for (let i = 0; i < poleCount; i++) {
        const ang = (i / poleCount) * Math.PI * 2;
        if (Math.abs(Math.sin(ang)) < 0.34 && Math.cos(ang) > 0.75) continue;
        const rBot = L.rWall + 0.03 * S;
        const rTop = rWallTop + 0.02 * S;
        const jitter = (rand() - 0.5) * 0.025 * S;
        const pBot = [Math.sin(ang) * rBot, wallBaseY - 0.04 * S, Math.cos(ang) * rBot];
        const pTop = [Math.sin(ang) * rTop + jitter, wallBaseY + L.wallH + 0.06 * S, Math.cos(ang) * rTop];
        makeStrutBetween(`hut_bamboo_pole_${i}`, pBot, pTop, [0.062 * S, 0.052 * S], matBamboo, {
            parent: animGroup, embed: 0.02 * S, radialSeg: 8
        });
    }

    for (const [ri, yFrac] of [[1, 0.36], [2, 0.80]]) {
        const yBand = wallBaseY + L.wallH * yFrac;
        const rBand = L.rWall * (1 - (1 - L.wallTaper) * yFrac) + 0.065 * S;
        const pts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            pts.push([Math.sin(a) * rBand, yBand, Math.cos(a) * rBand]);
        }
        const ropeGeo = makeTaperedTube(pts, 0.042 * S, 24, 7, { closed: true });
        animGroup.add(makeMesh(`hut_rope_band_${ri}`, ropeGeo, matRope));
    }

    // 4. Layered Thatch Roof (tiered_cone vs domed_hive)
    const roofBaseY = wallBaseY + L.wallH - 0.14 * S;
    const roofGroup = makeGroup('hut_roof_group');
    animGroup.add(roofGroup);

    if (roofStyle === 'tiered_cone') {
        const tierSpecs = [
            { y0: 0, h: L.roofH * 0.44, rBot: L.rRoof * 1.04, rTop: L.rRoof * 0.72, mat: matThatch },
            { y0: L.roofH * 0.32, h: L.roofH * 0.38, rBot: L.rRoof * 0.82, rTop: L.rRoof * 0.46, mat: matThatchTrim },
            { y0: L.roofH * 0.62, h: L.roofH * 0.38, rBot: L.rRoof * 0.56, rTop: 0.16 * S, mat: matThatch }
        ];
        for (const [ti, t] of tierSpecs.entries()) {
            const skirtGeo = makeLatheProfile([
                [0, t.y0 + 0.06 * S],
                [t.rBot * 0.86, t.y0 + 0.06 * S],
                [t.rBot, t.y0],
                [t.rBot * 0.99, t.y0 + t.h * 0.16],
                [(t.rBot + t.rTop) * 0.49, t.y0 + t.h * 0.56],
                [t.rTop, t.y0 + t.h],
                [0, t.y0 + t.h]
            ], 22);
            const tierMesh = markNamedPart(makeMesh(`hut_thatch_tier_${ti + 1}`, skirtGeo, t.mat));
            tierMesh.position.set(0, roofBaseY, 0);
            roofGroup.add(tierMesh);
        }
    } else {
        const domePts = [[0, 0.06 * S], [L.rRoof * 0.86, 0.06 * S], [L.rRoof, 0]];
        const segs = 10;
        for (let k = 1; k <= segs; k++) {
            const u = k / segs;
            const rU = L.rRoof * Math.pow(Math.cos(u * Math.PI * 0.48), 0.82);
            const yU = L.roofH * Math.sin(u * Math.PI * 0.5);
            domePts.push([Math.max(0.14 * S, rU), yU]);
        }
        domePts.push([0, L.roofH]);
        const domeMesh = markNamedPart(makeMesh('hut_thatch_dome', makeLatheProfile(domePts, 22), matThatch));
        domeMesh.position.set(0, roofBaseY, 0);
        roofGroup.add(domeMesh);

        for (const [bi, uRing] of [[1, 0.24], [2, 0.52], [3, 0.78]]) {
            const rRing = L.rRoof * Math.pow(Math.cos(uRing * Math.PI * 0.48), 0.82) + 0.045 * S;
            const yRing = roofBaseY + L.roofH * Math.sin(uRing * Math.PI * 0.5);
            const ringPts = [];
            for (let k = 0; k < 20; k++) {
                const a = (k / 20) * Math.PI * 2;
                ringPts.push([Math.sin(a) * rRing, yRing, Math.cos(a) * rRing]);
            }
            roofGroup.add(makeMesh(`hut_dome_binder_${bi}`, makeTaperedTube(ringPts, 0.045 * S, 24, 7, { closed: true }), matThatchTrim));
        }
    }

    // Woven Crown Cap & Crossed Bamboo Finials
    const capY = roofBaseY + L.roofH - 0.06 * S;
    const crownCap = markNamedPart(makeMesh('hut_roof_crown_cap', makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.24 * S], [0, 0.28 * S]
    ], 14), matRope));
    crownCap.position.set(0, capY, 0);
    roofGroup.add(crownCap);

    const finialY = capY + 0.24 * S;
    const finial = makeMesh('hut_roof_finial', makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.06 * S, 0.26 * S], [0.11 * S, 0.36 * S], [0, 0.48 * S]
    ], 12), matBamboo);
    finial.position.set(0, finialY, 0);
    roofGroup.add(finial);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hut_crest_pole_${sgn > 0 ? 'l' : 'r'}`,
            [-sgn * 0.14 * S, capY + 0.05 * S, 0],
            [sgn * 0.32 * S, capY + 0.58 * S, 0],
            0.032 * S, matBamboo, { parent: roofGroup, embed: 0.02 * S, radialSeg: 8 }
        );
    }

    // 5. Recessed Front Doorway, Threshold Step & Lintel Medallion (+Z)
    const doorZ = L.rWall + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('hut_door_frame',
        makeRecessedPanel(L.doorW, L.doorH, 0.28 * S, 0.12 * S, 0.18 * S, 0.025 * S), matBamboo));
    doorFrame.position.set(0, wallBaseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('hut_door_leaf',
        makeRoundedBox(L.doorW - 0.26 * S, L.doorH - 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matThatchTrim);
    doorLeaf.position.set(0, wallBaseY + L.doorH * 0.5 - 0.02 * S, doorZ - 0.02 * S);
    animGroup.add(doorLeaf);

    const doorRing = makeMesh('hut_door_handle',
        makeRoundedBox(0.11 * S, 0.11 * S, 0.05 * S, 0.03 * S, 2, 2.5), matIron);
    doorRing.position.set(0.24 * S, wallBaseY + L.doorH * 0.46, doorZ + 0.04 * S);
    animGroup.add(doorRing);

    const lintelRoll = makeMesh('hut_door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26 * S, 0.18 * S, 0.26 * S, 0.06 * S, 2, 2.4)), matRope);
    lintelRoll.position.set(0, wallBaseY + L.doorH + 0.06 * S, doorZ + 0.06 * S);
    animGroup.add(lintelRoll);

    const shieldDiskGeo = makeLatheProfile([
        [0, -0.025 * S], [0.22 * S, -0.025 * S], [0.24 * S, 0], [0.22 * S, 0.025 * S], [0, 0.025 * S]
    ], 16);
    const shieldDisk = makeMesh('hut_lintel_shield', shieldDiskGeo, matBamboo);
    shieldDisk.rotation.x = Math.PI * 0.5;
    shieldDisk.position.set(0, wallBaseY + L.doorH + 0.16 * S, doorZ + 0.19 * S);
    animGroup.add(shieldDisk);
    mountSurfaceDecal('hut_lintel_crest', shieldDisk, crestMat, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const stepSlab = makeMesh('hut_entry_step',
        makeRoundedBox(L.doorW + 0.20 * S, 0.12 * S, 0.44 * S, 0.03 * S, 2, 2.4), matMud);
    stepSlab.position.set(0, L.plinthH + 0.05 * S, Math.min(L.rPlinth - 0.30 * S, L.rWall + 0.30 * S));
    animGroup.add(stepSlab);

    // 6. Framed Windows on Left, Right, and Back (-Z) for 360-Degree & Night Polish
    const winY = wallBaseY + 1.18 * S;
    const rWinWall = L.rWall * (1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH));
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.72 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.48 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winBarGeo = makeRoundedBox(0.48 * S, 0.045 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    for (const [wi, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const wx = Math.sin(ang) * (rWinWall + 0.03 * S);
        const wz = Math.cos(ang) * (rWinWall + 0.03 * S);
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matBamboo);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ang;
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ang) * 0.02 * S, winY, wz + Math.cos(ang) * 0.02 * S);
        wg.rotation.y = ang;
        const wb = makeMesh(`hut_win_bar_${wi}`, winBarGeo, matBamboo);
        wb.position.set(wx + Math.sin(ang) * 0.065 * S, winY, wz + Math.cos(ang) * 0.065 * S);
        wb.rotation.y = ang;
        const ws = makeMesh(`hut_win_sill_${wi}`, winSillGeo, matBamboo);
        ws.position.set(wx + Math.sin(ang) * 0.05 * S, winY - 0.36 * S, wz + Math.cos(ang) * 0.05 * S);
        ws.rotation.y = ang;
        animGroup.add(wf, wg, wb, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winBarGeo.dispose(); winSillGeo.dispose();

    // 7. Back-Left Asymmetric Clay Hearth Flue (Back-3/4 Focal Interest)
    const flueAng = -Math.PI * 0.72;
    const flueR = L.rWall * 0.92;
    const flueX = Math.sin(flueAng) * flueR;
    const flueZ = Math.cos(flueAng) * flueR;
    const hearthBox = markNamedPart(makeMesh('hut_rear_hearth',
        makeRoundedBox(0.64 * S, 0.88 * S, 0.56 * S, 0.07 * S, 2, 2.4, 0.92), matMud));
    hearthBox.position.set(flueX, wallBaseY + 0.44 * S, flueZ);
    hearthBox.rotation.y = flueAng;
    animGroup.add(hearthBox);

    const fluePipe = makeMesh('hut_clay_flue', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.13 * S, 0.78 * S], [0.19 * S, 0.88 * S], [0.17 * S, 0.96 * S], [0, 0.96 * S]
    ], 12), matClay);
    fluePipe.position.set(flueX * 0.96, wallBaseY + 0.82 * S, flueZ * 0.96);
    animGroup.add(fluePipe);

    // 8. Asymmetric Bamboo Porch Awning, Hanging Lantern, Drying Rack & Clay Pot
    if (hasPorchAndRack) {
        const porchZ = Math.min(L.rPlinth - 0.24 * S, L.rWall + 0.68 * S);
        const porchTopY = wallBaseY + L.doorH + 0.18 * S;
        const postX = 0.66 * S;

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`porch_post_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * postX, L.plinthH - 0.02 * S, porchZ],
                [sgn * postX, porchTopY, porchZ],
                0.052 * S, matBamboo, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
            makeStrutBetween(`porch_rafter_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * postX, wallBaseY + L.doorH + 0.36 * S, L.rWall - 0.08 * S],
                [sgn * postX, porchTopY - 0.02 * S, porchZ + 0.14 * S],
                0.042 * S, matBamboo, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
        makeStrutBetween('porch_crossbeam',
            [-postX - 0.14 * S, porchTopY, porchZ],
            [postX + 0.14 * S, porchTopY, porchZ],
            0.046 * S, matBamboo, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
        );

        const awningDepth = (porchZ - L.rWall) + 0.42 * S;
        const awningMesh = markNamedPart(makeMesh('hut_porch_awning',
            makeRoundedBox(1.66 * S, 0.13 * S, awningDepth, 0.04 * S, 2, 2.4), matThatchTrim));
        awningMesh.position.set(0, porchTopY + 0.12 * S, (L.rWall + porchZ) * 0.5 + 0.04 * S);
        awningMesh.rotation.x = 0.24;
        animGroup.add(awningMesh);

        // Hanging Harbor Lantern on Porch Left Beam
        const lantX = postX - 0.16 * S;
        const lantZ = porchZ + 0.02 * S;
        const lantY = porchTopY - 0.30 * S;
        makeStrutBetween('porch_lantern_chain',
            [lantX, porchTopY, lantZ], [lantX, lantY + 0.11 * S, lantZ],
            0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );
        const lantCap = makeMesh('porch_lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.09 * S, 0.08 * S], [0, 0.11 * S]
        ], 10), matIron);
        lantCap.position.set(lantX, lantY + 0.08 * S, lantZ);
        const lantCore = markNamedPart(makeMesh('porch_lantern_glow',
            makeRoundedBox(0.14 * S, 0.17 * S, 0.14 * S, 0.03 * S, 2, 2.5), matGlow, false));
        lantCore.position.set(lantX, lantY, lantZ);
        const lantBase = makeMesh('porch_lantern_base',
            makeRoundedBox(0.17 * S, 0.045 * S, 0.17 * S, 0.015 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, lantY - 0.10 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBase);

        // Woven Clay Storage Jar near Front-Left Corner
        const potAng = 0.72;
        const potR = Math.min(L.rPlinth - 0.34 * S, L.rWall + 0.42 * S);
        const clayPot = markNamedPart(makeMesh('hut_clay_jar', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.25 * S, 0.22 * S], [0.22 * S, 0.44 * S],
            [0.14 * S, 0.54 * S], [0.18 * S, 0.60 * S], [0, 0.60 * S]
        ], 14), matClay));
        clayPot.position.set(Math.sin(potAng) * potR, L.plinthH - 0.01 * S, Math.cos(potAng) * potR);
        animGroup.add(clayPot);

        // Bamboo Reed-Drying Rack on Right Flank (-X)
        const rackX = -(L.rWall + 0.42 * S);
        const clampedRackX = Math.max(-(L.rPlinth - 0.34 * S), rackX);
        const rackZ0 = -0.42 * S, rackZ1 = 0.42 * S, rackH = 1.08 * S;
        makeStrutBetween('rack_post_b', [clampedRackX, L.plinthH - 0.02 * S, rackZ0], [clampedRackX, L.plinthH + rackH, rackZ0], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween('rack_post_f', [clampedRackX, L.plinthH - 0.02 * S, rackZ1], [clampedRackX, L.plinthH + rackH, rackZ1], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween('rack_bar_top', [clampedRackX, L.plinthH + rackH - 0.06 * S, rackZ0 - 0.10 * S], [clampedRackX, L.plinthH + rackH - 0.06 * S, rackZ1 + 0.10 * S], 0.032 * S, matBamboo, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

        const bundleMesh = markNamedPart(makeMesh('hut_dried_reeds',
            makeRoundedBox(0.18 * S, 0.56 * S, 0.64 * S, 0.05 * S, 2, 2.3), matThatch));
        bundleMesh.position.set(clampedRackX - 0.04 * S, L.plinthH + rackH - 0.34 * S, 0);
        bundleMesh.rotation.z = 0.08;
        animGroup.add(bundleMesh);
    }

    // 9. Marshland Cattail Clusters & Smooth Stepping Stones on Plinth Perimeter
    const reedClusters = [
        { ang: -0.62, count: 3 },
        { ang: 1.95, count: 3 },
        { ang: -2.05, count: 2 }
    ];
    for (const [ci, cl] of reedClusters.entries()) {
        const baseR = Math.min(L.rPlinth - 0.28 * S, L.rWall + 0.50 * S);
        const cx = Math.sin(cl.ang) * baseR;
        const cz = Math.cos(cl.ang) * baseR;
        for (let k = 0; k < cl.count; k++) {
            const ox = (rand() - 0.5) * 0.22 * S;
            const oz = (rand() - 0.5) * 0.22 * S;
            const hStalk = (0.65 + rand() * 0.42) * S;
            const leanX = (rand() - 0.5) * 0.14 * S;
            const leanZ = (rand() - 0.5) * 0.14 * S;
            const stalkGeo = makeTaperedTube([
                [cx + ox, L.plinthH - 0.03 * S, cz + oz],
                [cx + ox + leanX * 0.5, L.plinthH + hStalk * 0.55, cz + oz + leanZ * 0.5],
                [cx + ox + leanX, L.plinthH + hStalk, cz + oz + leanZ]
            ], [0.026 * S, 0.014 * S], 6, 6);
            animGroup.add(makeMesh(`marsh_reed_${ci}_${k}`, stalkGeo, matFoliage));

            if (k === 0) {
                const headGeo = makeLatheProfile([
                    [0, 0], [0.042 * S, 0.04 * S], [0.046 * S, 0.16 * S], [0, 0.22 * S]
                ], 8);
                const head = makeMesh(`marsh_cattail_${ci}`, headGeo, matCattail);
                head.position.set(cx + ox + leanX * 0.85, L.plinthH + hStalk * 0.72, cz + oz + leanZ * 0.85);
                animGroup.add(head);
            }
        }
    }

    const rockGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.05 }));
    for (const [ri, ang] of [[1, 1.18], [2, -1.25], [3, 2.55]]) {
        const rr = Math.min(L.rPlinth - 0.30 * S, L.rWall + 0.46 * S);
        const rock = makeMesh(`marsh_rock_${ri}`, rockGeo, matMud);
        rock.position.set(Math.sin(ang) * rr, L.plinthH + 0.05 * S, Math.cos(ang) * rr);
        rock.rotation.y = ang * 1.4;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.rPlinth - 0.15 * S, L.rWall + 0.55 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, finialY + 0.48 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0.76 * S, wallBaseY + 1.25 * S, L.rWall * 0.90 + 0.05 * S], [0, 0.38, 0], {
        accepts: ['prop_small', 'tool']
    });

    addAutoCollider(plinth, { name: 'col_hut_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofGroup], { name: 'col_hut_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
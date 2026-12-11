// Asset: stalactite | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cave stalactite cluster with porous rock cap, dripstone spires, flowstone ribs, crystals, and moss.

export const meta = {
    id: 'stalactite',
    name: 'Cave Stalactite Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'night_glow', 'equippable_sockets'],
    sceneTags: ['stalactite', 'cave', 'rock', 'mineral', 'crystal', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_amber', options: ['limestone_amber', 'glacial_cavern', 'obsidian_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        clusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasCrystalsAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Dripstone', values: { colorway: 'limestone_amber', accentColor: '', spireLength: 1.65, clusterCount: 5, hasCrystalsAndMoss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cave Cluster', values: { colorway: 'limestone_amber', accentColor: '', spireLength: 1.25, clusterCount: 3, hasCrystalsAndMoss: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Obsidian Spire', values: { colorway: 'obsidian_amethyst', accentColor: '', spireLength: 2.15, clusterCount: 7, hasCrystalsAndMoss: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Cavern', values: { colorway: 'glacial_cavern', accentColor: '#00E5FF', spireLength: 1.80, clusterCount: 6, hasCrystalsAndMoss: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Glacial Icicle Ridge', values: { colorway: 'glacial_cavern', accentColor: '#FF9E2C', spireLength: 1.50, clusterCount: 4, hasCrystalsAndMoss: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cave_stalagmite', 'glowing_crystal_cluster', 'cave_moss_boulder', 'underground_water_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_amber', 'glacial_cavern', 'obsidian_amethyst'], 'limestone_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireLength = clamp(options.spireLength, 1.25, 2.15, 1.65);
    const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
    const hasCrystalsAndMoss = options.hasCrystalsAndMoss !== undefined ? Boolean(options.hasCrystalsAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireLength, clusterCount, hasCrystalsAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_amber: { rock: '#6B6E75', drip: '#9E8B76', trim: '#C4A682', moss: '#4C8A52', crystal: '#FFAE42', water: '#8FD3F4' },
        glacial_cavern: { rock: '#5A6D80', drip: '#8EB2C9', trim: '#CBE6F5', moss: '#3E8F85', crystal: '#00E5FF', water: '#B5EEFF' },
        obsidian_amethyst: { rock: '#3B3D47', drip: '#5C586B', trim: '#847899', moss: '#4E7D5B', crystal: '#C94BFF', water: '#A4D8F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const heroLen = spireLength * S;
    const capH = 0.52 * S;
    const capBottomY = heroLen - 0.14 * S;
    const L = strictLayout({
        S,
        heroLen,
        capH,
        capRadius: 0.72 * S,
        capBottomY,
        capCenterY: capBottomY + capH * 0.44,
        capTopY: capBottomY + capH * 0.92,
        rHeroBase: 0.27 * S,
        rHeroMid: 0.145 * S,
        rHeroTip: 0.032 * S,
        heroX: -0.04 * S,
        heroZ: 0.03 * S,
        rDrop: 0.034 * S,
        clusterCount,
        hasCrystalsAndMoss: hasCrystalsAndMoss ? 1 : 0
    });

    const matRock = makeMat('mat_rock_cap', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDripstone = makeMat('mat_dripstone', 'primary_surface', {
        color: pal.drip, roughness: 0.62, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_flowstone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.06
    });
    const matMoss = makeMat('mat_cave_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matCrystal = makeMat('mat_mineral_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.48,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWater = makeMat('mat_water_drop', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_amber;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_rock_cap) matByName.mat_rock_cap.color.set(p.rock);
        if (matByName.mat_dripstone) matByName.mat_dripstone.color.set(p.drip);
        if (matByName.mat_flowstone_trim) matByName.mat_flowstone_trim.color.set(p.trim);
        if (matByName.mat_cave_moss) matByName.mat_cave_moss.color.set(p.moss);
        if (matByName.mat_water_drop) matByName.mat_water_drop.color.set(p.water);
        if (matByName.mat_mineral_crystal) {
            matByName.mat_mineral_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_mineral_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_mineral_crystal, cHex, 1.55);
        }
    });

    const capRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], rx: L.capRadius * 0.96, ry: L.capH * 0.56, rz: L.capRadius * 0.90 },
        { op: 'add', pos: [0.34 * S, -0.04 * S, 0.22 * S], rx: 0.44 * S, ry: 0.24 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.36 * S, 0.02 * S, 0.18 * S], rx: 0.40 * S, ry: 0.26 * S, rz: 0.36 * S },
        { op: 'add', pos: [0.12 * S, 0.04 * S, -0.34 * S], rx: 0.46 * S, ry: 0.25 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.26 * S, -0.03 * S, -0.28 * S], rx: 0.36 * S, ry: 0.22 * S, rz: 0.34 * S },
        { op: 'sub', pos: [0.42 * S, 0.18 * S, 0.32 * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.38 * S, 0.16 * S, -0.30 * S], r: 0.16 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 41 });
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(capRawGeo, true), 0.16, 0.38);
    const ceilingCap = markNamedPart(makeMesh('stalactite_ceiling_cap', capGeo, matRock));
    ceilingCap.position.set(0, L.capCenterY, 0);
    animGroup.add(ceilingCap);

    const strataConfigs = [
        { name: 'strata_shelf_1', pos: [0.18 * S, L.capCenterY + 0.14 * S, -0.08 * S], r: 0.42 * S, sx: 1.25, sy: 0.36, sz: 0.96, rotY: 0.35 },
        { name: 'strata_shelf_2', pos: [-0.22 * S, L.capCenterY + 0.11 * S, 0.14 * S], r: 0.36 * S, sx: 1.10, sy: 0.34, sz: 1.05, rotY: -0.52 }
    ];
    for (const sc of strataConfigs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sc.r, {
            wSeg: 10, hSeg: 7, amp: 0.10, scaleX: sc.sx, scaleY: sc.sy, scaleZ: sc.sz
        }), true), 0.14, 0.40);
        const shelf = makeMesh(sc.name, sGeo, matRock);
        shelf.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        shelf.rotation.set(0.03, sc.rotY, -0.02);
        animGroup.add(shelf);
    }

    const buildSpireProfile = (len, rBase, rMid, rTip, bulgeSeed) => {
        const pts = [[0, 0], [rTip * 0.72, len * 0.015], [rTip, len * 0.045]];
        const steps = 11;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const y = len * (0.06 + 0.88 * t);
            const baseR = rTip + (rMid - rTip) * Math.pow(t, 0.75) + (rBase - rMid) * Math.pow(t, 2.35);
            const ripple = 1.0 + 0.11 * Math.sin(t * Math.PI * 5.0 + bulgeSeed) * (1.0 - 0.35 * t);
            pts.push([baseR * ripple, y]);
        }
        pts.push([rBase * 1.24, len * 0.985]);
        pts.push([0, len]);
        return pts;
    };

    const heroProfile = buildSpireProfile(L.heroLen, L.rHeroBase, L.rHeroMid, L.rHeroTip, 0.4);
    const heroGeo = bakeConvexEdgeHighlight(makeLatheProfile(heroProfile, 14, [1.04, 1.0, 0.96], 44), 0.14, 0.42);
    const heroSpire = markNamedPart(makeMesh('stalactite_hero_spire', heroGeo, matDripstone));
    heroSpire.position.set(L.heroX, 0.04 * S, L.heroZ);
    heroSpire.rotation.set(0.025, 0.18, -0.02);
    animGroup.add(heroSpire);

    const dropGeo = makeLatheProfile([
        [0, 0],
        [L.rDrop * 0.78, L.rDrop * 0.35],
        [L.rDrop, L.rDrop * 0.92],
        [L.rDrop * 0.62, L.rDrop * 1.75],
        [L.rDrop * 0.26, L.rDrop * 2.40],
        [0, L.rDrop * 2.65]
    ], 10);
    const waterDrop = markNamedPart(makeMesh('hero_water_droplet', dropGeo, matWater, false));
    waterDrop.position.set(L.heroX, 0.0, L.heroZ);
    animGroup.add(waterDrop);

    const ribAngles = [0.25, 2.35, 4.35];
    for (let i = 0; i < ribAngles.length; i++) {
        const ang = ribAngles[i];
        const ribPts = [];
        const ribRadii = [];
        const ribH = L.heroLen * (0.58 + 0.08 * (i % 2));
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = L.heroLen - ribH * (1.0 - t) + 0.02 * S;
            const spireT = clamp((y - 0.04 * S) / L.heroLen, 0.05, 0.98, 0.5);
            const rHost = L.rHeroTip + (L.rHeroMid - L.rHeroTip) * Math.pow(spireT, 0.75) + (L.rHeroBase - L.rHeroMid) * Math.pow(spireT, 2.35);
            const rOff = rHost * 0.88;
            ribPts.push([L.heroX + Math.cos(ang) * rOff, y, L.heroZ + Math.sin(ang) * rOff]);
            ribRadii.push((0.024 + 0.042 * Math.pow(t, 1.3)) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 7, { profile: 'd_trim', aspect: 1.25 });
        const ribMesh = makeMesh(`flowstone_rib_${i + 1}`, ribGeo, matTrim);
        animGroup.add(ribMesh);
    }

    const spireSlots = [
        { ang: 0.45, dist: 0.36, lenMul: 0.74, rMul: 0.66 },
        { ang: 2.15, dist: 0.39, lenMul: 0.66, rMul: 0.62 },
        { ang: 3.92, dist: 0.35, lenMul: 0.58, rMul: 0.56 },
        { ang: 5.35, dist: 0.42, lenMul: 0.62, rMul: 0.58 },
        { ang: 1.32, dist: 0.48, lenMul: 0.48, rMul: 0.48 },
        { ang: 3.05, dist: 0.47, lenMul: 0.52, rMul: 0.50 },
        { ang: 4.72, dist: 0.45, lenMul: 0.44, rMul: 0.46 }
    ];
    for (let i = 0; i < clusterCount; i++) {
        const slot = spireSlots[i];
        const sLen = L.heroLen * slot.lenMul;
        const rBase = L.rHeroBase * slot.rMul;
        const rMid = L.rHeroMid * slot.rMul;
        const rTip = Math.max(0.018 * S, L.rHeroTip * slot.rMul);
        const sx = Math.cos(slot.ang) * slot.dist * S;
        const sz = Math.sin(slot.ang) * slot.dist * S;
        const sTopY = L.capCenterY - 0.04 * S;
        const sGeo = bakeConvexEdgeHighlight(makeLatheProfile(buildSpireProfile(sLen, rBase, rMid, rTip, 1.2 + i * 1.1), 10, [1.0, 1.0, 0.95], 45), 0.12, 0.44);
        const spire = markNamedPart(makeMesh(`stalactite_spire_${i + 1}`, sGeo, i % 2 === 0 ? matDripstone : matTrim));
        spire.position.set(sx, sTopY - sLen, sz);
        spire.rotation.set((rand() - 0.5) * 0.08, slot.ang, (rand() - 0.5) * 0.08);
        animGroup.add(spire);

        const colGeo = makeSmoothBlob(rBase * 1.18, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.58, scaleZ: 1.05 });
        const collar = makeMesh(`root_collar_${i + 1}`, colGeo, matTrim);
        collar.position.set(sx, sTopY - 0.06 * S, sz);
        animGroup.add(collar);
    }

    const budCoords = [
        [0.54 * S, L.capBottomY - 0.08 * S, -0.14 * S, 0.24 * S],
        [-0.50 * S, L.capBottomY - 0.06 * S, -0.22 * S, 0.21 * S]
    ];
    for (let b = 0; b < budCoords.length; b++) {
        const [bx, by, bz, bLen] = budCoords[b];
        const budGeo = makeLatheProfile(buildSpireProfile(bLen, 0.085 * S, 0.052 * S, 0.018 * S, 3.0 + b), 8);
        const bud = makeMesh(`drip_bud_${b + 1}`, budGeo, matDripstone);
        bud.position.set(bx, by - bLen * 0.72, bz);
        animGroup.add(bud);
    }

    if (hasCrystalsAndMoss) {
        const crystalDefs = [
            { pos: [0.44 * S, L.capCenterY - 0.06 * S, 0.24 * S], len: 0.34 * S, r: 0.068 * S, rot: [0.32, 0.4, -0.58] },
            { pos: [0.36 * S, L.capCenterY - 0.12 * S, 0.34 * S], len: 0.26 * S, r: 0.054 * S, rot: [0.48, 0.8, -0.42] },
            { pos: [0.50 * S, L.capCenterY + 0.02 * S, 0.14 * S], len: 0.22 * S, r: 0.048 * S, rot: [0.16, 0.2, -0.86] },
            { pos: [0.22 * S, L.capBottomY - 0.14 * S, 0.22 * S], len: 0.20 * S, r: 0.044 * S, rot: [2.42, 0.5, -0.35] },
            { pos: [-0.30 * S, L.capBottomY - 0.10 * S, 0.32 * S], len: 0.18 * S, r: 0.040 * S, rot: [2.58, -0.4, 0.38] }
        ];
        for (let c = 0; c < crystalDefs.length; c++) {
            const cd = crystalDefs[c];
            const cProf = [
                [0, 0],
                [cd.r * 0.85, cd.len * 0.08],
                [cd.r, cd.len * 0.72],
                [cd.r * 0.42, cd.len * 0.90],
                [0, cd.len]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProf, 6), true), 0.22, 0.35);
            const crystal = markNamedPart(makeMesh(`mineral_crystal_${c + 1}`, cGeo, matCrystal));
            crystal.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
            crystal.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
            animGroup.add(crystal);
        }

        const mossDefs = [
            { pos: [-0.42 * S, L.capCenterY + 0.06 * S, -0.22 * S], r: 0.18 * S, sx: 1.35, sy: 0.52, sz: 1.12 },
            { pos: [-0.28 * S, L.capCenterY + 0.12 * S, -0.34 * S], r: 0.15 * S, sx: 1.20, sy: 0.48, sz: 1.05 },
            { pos: [0.12 * S, L.capCenterY + 0.13 * S, -0.40 * S], r: 0.14 * S, sx: 1.25, sy: 0.45, sz: 0.95 }
        ];
        for (let m = 0; m < mossDefs.length; m++) {
            const md = mossDefs[m];
            const mGeo = makeSmoothBlob(md.r, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: md.sx, scaleY: md.sy, scaleZ: md.sz });
            const moss = makeMesh(`cave_moss_pad_${m + 1}`, mGeo, matMoss);
            moss.position.set(md.pos[0], md.pos[1], md.pos[2]);
            animGroup.add(moss);
        }

        const vinePts = [
            [-0.44 * S, L.capCenterY + 0.04 * S, -0.22 * S],
            [-0.50 * S, L.capBottomY - 0.08 * S, -0.24 * S],
            [-0.46 * S, L.capBottomY - 0.28 * S, -0.20 * S],
            [-0.48 * S, L.capBottomY - 0.46 * S, -0.22 * S]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.036 * S, 0.030 * S, 0.022 * S, 0.012 * S], 10, 6);
        const vine = markNamedPart(makeMesh('cave_moss_vine', vineGeo, matMoss));
        animGroup.add(vine);

        const noduleGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.10 });
        for (const [ni, nx, ny, nz] of [
            [1, -0.46 * S, L.capBottomY - 0.12 * S, -0.24 * S],
            [2, -0.45 * S, L.capBottomY - 0.30 * S, -0.20 * S]
        ]) {
            const nod = makeMesh(`glow_nodule_${ni}`, noduleGeo, matCrystal);
            nod.position.set(nx, ny, nz);
            animGroup.add(nod);
        }
        noduleGeo.dispose();
    }

    const fossilDecalMat = makeCanvasDecal('mat_cave_fossil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = 'rgba(72, 64, 58, 0.38)';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let a = 0; a <= Math.PI * 5.2; a += 0.12) {
            const r = (w * 0.04) + (a / (Math.PI * 5.2)) * (w * 0.33);
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (a === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.45)';
        ctx2d.lineWidth = w * 0.012;
        for (let k = 0; k < 10; k++) {
            const a = k * (Math.PI * 2 / 10);
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

    mountSurfaceDecal('cave_mineral_vein_decal', ceilingCap, fossilDecalMat, [0.32 * S, 0.32 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_drip_tip', animGroup, [L.heroX, 0.02 * S, L.heroZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });

    addAutoCollider(ceilingCap, { name: 'col_stalactite_cap', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroSpire, { name: 'col_stalactite_hero', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
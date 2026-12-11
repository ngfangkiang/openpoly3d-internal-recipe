// Asset: alien_glowing_bloom | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent exoplanet bloom with layered lofted petals, flared roots, pulsing core_pivot, and optional satellite spore cluster.
export const meta = {
    id: 'alien_glowing_bloom',
    name: 'Alien Glowing Bloom',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'spore_emitter', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'flora', 'bloom', 'bioluminescent', 'exoplanet', 'nature', 'glowing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyan_nebula', options: ['cyan_nebula', 'magenta_spore', 'amber_pollen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        petalCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasSporeCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Nebula Bloom', values: { colorway: 'cyan_nebula', accentColor: '', stemHeight: 1.55, petalCount: 6, hasSporeCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'cyan_nebula', accentColor: '', stemHeight: 1.15, petalCount: 5, hasSporeCluster: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Canopy Bloom', values: { colorway: 'magenta_spore', accentColor: '', stemHeight: 2.05, petalCount: 8, hasSporeCluster: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'cyan_nebula', accentColor: '#00E5FF', stemHeight: 1.65, petalCount: 6, hasSporeCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Sun-Crown', values: { colorway: 'amber_pollen', accentColor: '#FF9E2C', stemHeight: 1.45, petalCount: 7, hasSporeCluster: false, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'bioluminescent_moss_rock', 'alien_research_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeSmoothBlob, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_nebula', 'magenta_spore', 'amber_pollen'], 'cyan_nebula');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 1.15, 2.05, 1.55);
    const petalCount = clampInt(options.petalCount, 5, 8, 6);
    const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, petalCount, hasSporeCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyan_nebula: {
            rock: '#3D4252', moss: '#265E66', stem: '#2D4F63',
            petalOuter: '#35498E', petalInner: '#5F7BE0', chitin: '#2C3448',
            glow: '#00E5FF', sporeGlass: '#8FF7FF'
        },
        magenta_spore: {
            rock: '#433B4F', moss: '#3B4E5C', stem: '#4B335E',
            petalOuter: '#7E2B6C', petalInner: '#C852A8', chitin: '#332840',
            glow: '#FF3B9A', sporeGlass: '#FFA6D6'
        },
        amber_pollen: {
            rock: '#4A433E', moss: '#3E5E48', stem: '#4E4732',
            petalOuter: '#8F4624', petalInner: '#D67B35', chitin: '#38322C',
            glow: '#FFAE2C', sporeGlass: '#FFE099'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_nebula;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stemHeight,
        petalCount,
        hasSporeCluster: hasSporeCluster ? 1 : 0,
        rMound: 0.72 * S,
        moundH: 0.34 * S,
        stemH: stemHeight * S,
        rStemBase: 0.14 * S,
        rStemTop: 0.085 * S,
        bloomX: 0.06 * S,
        bloomY: (0.28 + stemHeight) * S,
        bloomZ: 0.10 * S,
        calyxH: 0.24 * S,
        rCalyx: 0.22 * S,
        petalLen: 0.68 * S,
        petalW: 0.26 * S,
        sepalLen: 0.36 * S,
        rCore: 0.13 * S,
        leafTipX: -0.58 * S,
        leafTipY: (0.28 + stemHeight * 0.52) * S,
        leafTipZ: -0.22 * S
    });

    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoBottom: 0.56, aoTop: 1.05
    });
    const matStem = makeMat('mat_alien_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.68, metalness: 0.04,
        microKind: 'bark', aoBottom: 0.60, aoTop: 1.06
    });
    const matPetalOuter = makeMat('mat_petal_outer', 'organic_skin', {
        color: pal.petalOuter, roughness: 0.44, metalness: 0.06,
        aoBottom: 0.68, aoTop: 1.08
    });
    const matPetalInner = makeMat('mat_petal_inner', 'secondary_trim', {
        color: pal.petalInner, roughness: 0.36, metalness: 0.08,
        aoBottom: 0.72, aoTop: 1.08
    });
    const matChitin = makeMat('mat_alien_chitin', 'metal_hardware', {
        color: pal.chitin, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCoreGlow = makeMat('mat_bloom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSporeGlass = makeMat('mat_spore_glass', 'glass_clear', {
        color: pal.sporeGlass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.72, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_nebula;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_alien_stem) matByName.mat_alien_stem.color.set(p.stem);
        if (matByName.mat_petal_outer) matByName.mat_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_petal_inner) matByName.mat_petal_inner.color.set(p.petalInner);
        if (matByName.mat_alien_chitin) matByName.mat_alien_chitin.color.set(p.chitin);
        if (matByName.mat_bloom_glow) {
            matByName.mat_bloom_glow.color.set(g);
            setDayEmissive(matByName.mat_bloom_glow, g, 0.35);
            setNightEmissive(matByName.mat_bloom_glow, g, 1.55);
        }
        if (matByName.mat_spore_glass) {
            matByName.mat_spore_glass.color.set(p.sporeGlass);
            setDayEmissive(matByName.mat_spore_glass, g, 0.12);
            setNightEmissive(matByName.mat_spore_glass, g, 0.65);
        }
    });

    // 1. Sculpted Exoplanet Basalt Mound, Moss Cushion & Stepping Stone
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: [L.rMound, 0.22 * S, L.rMound * 0.94] },
        { op: 'add', pos: [0.34 * S, 0.14 * S, 0.24 * S], r: [0.36 * S, 0.16 * S, 0.34 * S] },
        { op: 'add', pos: [-0.36 * S, 0.15 * S, -0.20 * S], r: [0.38 * S, 0.17 * S, 0.32 * S] },
        { op: 'add', pos: [-0.20 * S, 0.13 * S, 0.34 * S], r: [0.32 * S, 0.15 * S, 0.30 * S] },
        { op: 'sub', pos: [0.42 * S, 0.26 * S, -0.34 * S], r: 0.16 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.16 * S, noiseAmp: 0.018 * S, noiseFreq: 3.2, seed: 17 });
    const moundMesh = markNamedPart(makeMesh('alien_mound_base', moundGeo, matRock));
    animGroup.add(moundMesh);

    const mossMesh = markNamedPart(makeMesh('alien_moss_cushion', makeSmoothBlob(0.50 * S, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.09, freq: 2.6,
        scaleX: 1.18, scaleY: 0.38, scaleZ: 1.10, seed: 31
    }), matMoss));
    mossMesh.position.set(-0.02 * S, L.moundH * 0.82, 0.02 * S);
    animGroup.add(mossMesh);

    const rockSpecs = [
        [0.52 * S, 0.12 * S, -0.26 * S, 0.19 * S, 1.2, 0.72, 0.95],
        [-0.50 * S, 0.11 * S, 0.22 * S, 0.17 * S, 1.1, 0.68, 1.15],
        [0.14 * S, 0.11 * S, -0.54 * S, 0.18 * S, 1.25, 0.65, 0.9]
    ];
    for (const [idx, [rx, ry, rz, rad, sx, sy, sz]] of rockSpecs.entries()) {
        const stone = makeMesh(`alien_flank_rock_${idx + 1}`, makeSmoothBlob(rad, {
            wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + idx * 7
        }), matRock);
        stone.position.set(rx, ry, rz);
        stone.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(stone);
    }

    const tabletStone = markNamedPart(makeMesh('alien_lichen_stone', bakeConvexEdgeHighlight(
        makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.035 * S, { segments: 2, smoothness: 2.4, flatY: true })
    ), matRock));
    tabletStone.position.set(0.38 * S, 0.16 * S, 0.42 * S);
    tabletStone.rotation.y = 0.42;
    animGroup.add(tabletStone);

    const lichenDecalMat = makeCanvasDecal('mat_alien_lichen_ring', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.40;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.025;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.58, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rOuter * 0.78, cy + Math.sin(ang) * rOuter * 0.78, w * 0.032, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('alien_lichen_glyph', tabletStone, lichenDecalMat, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Curved Main Stalk, Buttress Roots & Stem Collar Nodes
    const stemPts = [
        [0, 0.14 * S, 0],
        [-0.08 * S, 0.28 * S + L.stemH * 0.28, -0.05 * S],
        [-0.04 * S, 0.28 * S + L.stemH * 0.62, 0.04 * S],
        [L.bloomX * 0.65, 0.28 * S + L.stemH * 0.86, L.bloomZ * 0.78],
        [L.bloomX, L.bloomY + 0.04 * S, L.bloomZ]
    ];
    const stemRadii = [L.rStemBase * 1.25, L.rStemBase * 0.92, L.rStemBase * 0.76, L.rStemTop * 1.05, L.rStemTop * 1.18];
    const mainStem = markNamedPart(makeMesh('alien_main_stem', makeTaperedTube(
        stemPts, stemRadii, lodSeg(18, 12), lodSeg(12, 8), { capEnds: true }
    ), matStem));
    animGroup.add(mainStem);

    const rootAngles = [0.28, 1.85, 3.45, 5.02];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rLen = (0.44 + (ri % 2) * 0.09) * S;
        const rootPts = [
            [ca * 0.06 * S, 0.44 * S, sa * 0.06 * S],
            [ca * (rLen * 0.48), 0.34 * S, sa * (rLen * 0.48)],
            [ca * (rLen * 0.85), 0.22 * S, sa * (rLen * 0.85)],
            [ca * rLen, 0.10 * S, sa * rLen]
        ];
        const rootMesh = makeMesh(`alien_buttress_root_${ri + 1}`, makeTaperedTube(
            rootPts, [0.062 * S, 0.050 * S, 0.036 * S, 0.022 * S], lodSeg(10, 8), lodSeg(8, 6), { capEnds: true }
        ), matStem);
        animGroup.add(rootMesh);
    }

    const ringSpecs = [
        [stemPts[1][0], stemPts[1][1], stemPts[1][2], L.rStemBase * 1.14, 0.075 * S, 0.08],
        [stemPts[2][0], stemPts[2][1], stemPts[2][2], L.rStemBase * 0.98, 0.068 * S, -0.06],
        [stemPts[3][0], stemPts[3][1], stemPts[3][2], L.rStemTop * 1.24, 0.064 * S, 0.10]
    ];
    for (const [idx, [rx, ry, rz, rOut, rH, tiltZ]] of ringSpecs.entries()) {
        const ringGeo = makeLatheProfile([
            [0, -rH * 0.5], [rOut * 0.75, -rH * 0.48], [rOut, 0],
            [rOut * 0.78, rH * 0.48], [0, rH * 0.5]
        ], lodSeg(14, 10));
        const ring = makeMesh(`alien_stem_node_${idx + 1}`, ringGeo, matChitin);
        ring.position.set(rx, ry, rz);
        ring.rotation.z = tiltZ;
        animGroup.add(ring);
    }

    // 3. Asymmetric Broad Mid-Stem Leaf
    const leafPath = [
        [stemPts[2][0] - 0.03 * S, stemPts[2][1], stemPts[2][2]],
        [L.leafTipX * 0.45, stemPts[2][1] + 0.10 * S, L.leafTipZ * 0.45],
        [L.leafTipX * 0.82, L.leafTipY + 0.06 * S, L.leafTipZ * 0.84],
        [L.leafTipX, L.leafTipY - 0.06 * S, L.leafTipZ]
    ];
    const leafProfile = [
        [-1.0, 0.0], [-0.55, 0.24], [0.0, 0.34], [0.55, 0.24],
        [1.0, 0.0], [0.55, -0.18], [0.0, -0.26], [-0.55, -0.18]
    ];
    const leafGeo = makeLoftSurface(leafPath, [
        { t: 0.0, profile: leafProfile, scaleX: 0.045 * S, scaleY: 0.040 * S },
        { t: 0.35, profile: leafProfile, scaleX: 0.19 * S, scaleY: 0.065 * S },
        { t: 0.72, profile: leafProfile, scaleX: 0.15 * S, scaleY: 0.052 * S },
        { t: 1.0, profile: leafProfile, scaleX: 0.025 * S, scaleY: 0.022 * S }
    ], { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [0, 1, 0] });
    const sideLeaf = markNamedPart(makeMesh('alien_side_leaf', leafGeo, matPetalOuter));
    animGroup.add(sideLeaf);

    const leafVein = makeMesh('alien_side_leaf_vein', makeTaperedTube(
        [
            [leafPath[0][0], leafPath[0][1] + 0.015 * S, leafPath[0][2]],
            [leafPath[1][0], leafPath[1][1] + 0.024 * S, leafPath[1][2]],
            [leafPath[2][0], leafPath[2][1] + 0.018 * S, leafPath[2][2]],
            [leafPath[3][0] * 0.94, leafPath[3][1] + 0.008 * S, leafPath[3][2] * 0.94]
        ],
        [0.016 * S, 0.014 * S, 0.010 * S, 0.005 * S], lodSeg(10, 8), 6, { capEnds: true }
    ), matCoreGlow);
    animGroup.add(leafVein);

    // 4. Sculpted Calyx Cup, Guard Sepals & Layered Bioluminescent Petals
    const canopyNodes = [];
    const calyxGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rStemTop * 1.15, -0.04 * S], [L.rCalyx * 0.85, 0.04 * S],
        [L.rCalyx * 1.08, L.calyxH * 0.55], [L.rCalyx * 0.94, L.calyxH],
        [L.rCalyx * 0.58, L.calyxH * 0.90], [0, L.calyxH * 0.82]
    ], lodSeg(16, 12));
    const calyxMesh = markNamedPart(makeMesh('alien_calyx_cup', calyxGeo, matChitin));
    calyxMesh.position.set(L.bloomX, L.bloomY - 0.02 * S, L.bloomZ);
    calyxMesh.rotation.set(0.14, 0, -0.06);
    animGroup.add(calyxMesh);
    canopyNodes.push(calyxMesh);

    const petalCross = [
        [-1.0, 0.04], [-0.55, 0.28], [0.0, 0.36], [0.55, 0.28],
        [1.0, 0.04], [0.55, -0.24], [0.0, -0.34], [-0.55, -0.24]
    ];
    const petalPathLocal = [
        [0, -0.02 * S, 0.06 * S],
        [0, 0.14 * S, L.petalLen * 0.34],
        [0, 0.22 * S, L.petalLen * 0.72],
        [0, 0.11 * S, L.petalLen]
    ];
    const heroPetalGeo = makeLoftSurface(petalPathLocal, [
        { t: 0.0, profile: petalCross, scaleX: L.petalW * 0.36, scaleY: 0.052 * S },
        { t: 0.38, profile: petalCross, scaleX: L.petalW * 0.88, scaleY: 0.068 * S },
        { t: 0.76, profile: petalCross, scaleX: L.petalW * 0.68, scaleY: 0.050 * S },
        { t: 1.0, profile: petalCross, scaleX: L.petalW * 0.12, scaleY: 0.022 * S }
    ], { tubularSeg: lodSeg(10, 8), radialSeg: 8, normalHint: [0, 1, 0] });

    const sepalPathLocal = [
        [0, -0.03 * S, 0.07 * S],
        [0, -0.06 * S, L.sepalLen * 0.52],
        [0, -0.16 * S, L.sepalLen]
    ];
    const sepalGeo = makeLoftSurface(sepalPathLocal, [
        { t: 0.0, profile: petalCross, scaleX: 0.065 * S, scaleY: 0.038 * S },
        { t: 0.55, profile: petalCross, scaleX: 0.095 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: petalCross, scaleX: 0.018 * S, scaleY: 0.018 * S }
    ], { tubularSeg: lodSeg(7, 6), radialSeg: 8, normalHint: [0, 1, 0] });

    const veinGeo = makeTaperedTube([
        [0, 0.015 * S, 0.09 * S],
        [0, 0.168 * S, L.petalLen * 0.34],
        [0, 0.242 * S, L.petalLen * 0.70],
        [0, 0.145 * S, L.petalLen * 0.90]
    ], [0.015 * S, 0.014 * S, 0.010 * S, 0.005 * S], lodSeg(9, 7), 6, { capEnds: true });

    const bloomHead = new THREE.Group();
    bloomHead.name = 'alien_bloom_crown';
    bloomHead.position.set(L.bloomX, L.bloomY + L.calyxH * 0.58, L.bloomZ);
    bloomHead.rotation.set(0.14, 0, -0.06);
    animGroup.add(bloomHead);

    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2;
        const isInner = i % 2 === 1;
        const pMat = isInner ? matPetalInner : matPetalOuter;
        const petalHolder = new THREE.Group();
        petalHolder.name = `petal_sector_${i + 1}`;
        petalHolder.rotation.y = ang;
        petalHolder.rotation.x = isInner ? -0.10 : 0.05;

        const petalMesh = makeMesh(`alien_petal_${i + 1}`, heroPetalGeo, pMat);
        const veinMesh = makeMesh(`alien_petal_vein_${i + 1}`, veinGeo, matCoreGlow, false);
        petalHolder.add(petalMesh, veinMesh);
        bloomHead.add(petalHolder);
        canopyNodes.push(petalMesh);

        const sepalHolder = new THREE.Group();
        sepalHolder.name = `sepal_sector_${i + 1}`;
        sepalHolder.rotation.y = ang + Math.PI / L.petalCount;
        const sepalMesh = makeMesh(`alien_sepal_${i + 1}`, sepalGeo, matStem);
        sepalHolder.add(sepalMesh);
        bloomHead.add(sepalHolder);
    }
    heroPetalGeo.dispose();
    sepalGeo.dispose();
    veinGeo.dispose();

    // 5. Pulsing Bioluminescent Core & Stamen Crown (`core_pivot`)
    const corePivot = mountPivotAtLocal('core_pivot', bloomHead, [0, 0.06 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.65 }
    });

    const coreCollarGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rCore * 1.18, -0.02 * S], [L.rCore * 1.26, 0.04 * S],
        [L.rCore * 0.92, 0.09 * S], [0, 0.06 * S]
    ], lodSeg(14, 10));
    const coreCollar = markNamedPart(makeMesh('bloom_core_collar', coreCollarGeo, matChitin));
    corePivot.add(coreCollar);

    const coreOrb = markNamedPart(makeMesh('bloom_core_orb', makeSmoothBlob(L.rCore, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 3.0,
        scaleX: 1.0, scaleY: 1.16, scaleZ: 1.0, seed: 88
    }), matCoreGlow, false));
    coreOrb.position.set(0, L.rCore * 0.82, 0);
    corePivot.add(coreOrb);
    canopyNodes.push(coreOrb);

    const pollenGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.2, seed: 91 });
    for (let s = 0; s < 5; s++) {
        const sAng = (s / 5) * Math.PI * 2 + 0.35;
        const ca = Math.cos(sAng), sa = Math.sin(sAng);
        const sH = (0.30 + (s % 2) * 0.06) * S;
        const sRad = 0.20 * S;
        const stPts = [
            [ca * 0.06 * S, 0.04 * S, sa * 0.06 * S],
            [ca * (sRad * 0.65), sH * 0.68, sa * (sRad * 0.65)],
            [ca * sRad, sH, sa * sRad]
        ];
        const stamen = makeMesh(`bloom_stamen_${s + 1}`, makeTaperedTube(stPts, [0.014 * S, 0.011 * S, 0.008 * S], 8, 6, { capEnds: true }), matPetalInner);
        const pollen = makeMesh(`bloom_pollen_tip_${s + 1}`, pollenGeo, matCoreGlow, false);
        pollen.position.set(ca * sRad, sH + 0.012 * S, sa * sRad);
        corePivot.add(stamen, pollen);
    }
    pollenGeo.dispose();

    // 6. Optional Satellite Spore Cluster, Buds, Tendrils & Floating Spore Dew
    if (hasSporeCluster) {
        const budSpecs = [
            [-0.42 * S, 0.22 * S, 0.32 * S, -0.58 * S, 0.68 * S, 0.44 * S, 0.11 * S],
            [0.44 * S, 0.20 * S, -0.24 * S, 0.60 * S, 0.58 * S, -0.36 * S, 0.095 * S]
        ];
        for (const [bi, [x0, y0, z0, x1, y1, z1, rBud]] of budSpecs.entries()) {
            const bStem = makeMesh(`alien_bud_stem_${bi + 1}`, makeTaperedTube([
                [x0 * 0.45, y0, z0 * 0.45],
                [(x0 + x1) * 0.5, (y0 + y1) * 0.56, (z0 + z1) * 0.5],
                [x1, y1, z1]
            ], [0.044 * S, 0.032 * S, 0.026 * S], 10, 7, { capEnds: true }), matStem);
            animGroup.add(bStem);

            const budBodyGeo = makeLatheProfile([
                [0, -0.02 * S], [rBud * 0.52, 0.0], [rBud, rBud * 0.92],
                [rBud * 0.72, rBud * 1.72], [0, rBud * 2.05]
            ], lodSeg(12, 8));
            const budBody = markNamedPart(makeMesh(`alien_satellite_bud_${bi + 1}`, budBodyGeo, matPetalOuter));
            budBody.position.set(x1, y1 - 0.01 * S, z1);
            budBody.rotation.set(bi === 0 ? 0.24 : -0.22, 0, bi === 0 ? 0.26 : -0.26);
            animGroup.add(budBody);

            const budTip = makeMesh(`alien_bud_glow_tip_${bi + 1}`, makeSmoothBlob(rBud * 0.42, {
                wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.25, seed: 120 + bi
            }), matCoreGlow, false);
            budTip.position.set(x1 + (bi === 0 ? -0.04 * S : 0.04 * S), y1 + rBud * 1.68, z1 + (bi === 0 ? 0.03 * S : -0.03 * S));
            animGroup.add(budTip);
        }

        for (const [ti, sgn] of [-1, 1].entries()) {
            const tendrilPts = [
                [L.bloomX + sgn * 0.14 * S, L.bloomY + 0.02 * S, L.bloomZ - 0.06 * S],
                [L.bloomX + sgn * 0.34 * S, L.bloomY - 0.18 * S, L.bloomZ - 0.16 * S],
                [L.bloomX + sgn * 0.44 * S, L.bloomY - 0.42 * S, L.bloomZ - 0.04 * S],
                [L.bloomX + sgn * 0.32 * S, L.bloomY - 0.56 * S, L.bloomZ + 0.10 * S],
                [L.bloomX + sgn * 0.24 * S, L.bloomY - 0.48 * S, L.bloomZ + 0.04 * S]
            ];
            const tendril = makeMesh(`alien_curled_tendril_${ti + 1}`, makeTaperedTube(
                tendrilPts, [0.022 * S, 0.017 * S, 0.013 * S, 0.010 * S, 0.007 * S], lodSeg(14, 10), 6, { capEnds: true }
            ), matPetalInner);
            animGroup.add(tendril);
        }

        const sporeGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 155 });
        const sporeCoords = [
            [L.bloomX - 0.22 * S, L.bloomY + 0.62 * S, L.bloomZ + 0.16 * S, 1.0],
            [L.bloomX + 0.26 * S, L.bloomY + 0.74 * S, L.bloomZ - 0.12 * S, 0.82],
            [L.bloomX + 0.04 * S, L.bloomY + 0.88 * S, L.bloomZ + 0.08 * S, 0.68]
        ];
        for (const [si, [sx, sy, sz, sc]] of sporeCoords.entries()) {
            const spore = makeMesh(`alien_floating_spore_${si + 1}`, sporeGeo, matSporeGlass, false);
            spore.position.set(sx, sy, sz);
            spore.scale.setScalar(sc);
            spore.userData.allowFloat = true;
            animGroup.add(spore);
        }
        sporeGeo.dispose();
    }

    // 7. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.25, L.rMound + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('bloom_core_fx', corePivot, [0, L.rCore * 1.8, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('custom_nectar_perch', animGroup, [L.leafTipX * 0.85, L.leafTipY + 0.04 * S, L.leafTipZ * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([moundMesh, mossMesh], { name: 'col_bloom_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyNodes, { name: 'col_bloom_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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
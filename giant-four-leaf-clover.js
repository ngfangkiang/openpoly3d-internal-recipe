// Asset: giant_four_leaf_clover | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama — Giant Four-Leaf Clover with Flared Roots, Heart Leaflets, Dewdrops & Bioluminescent Mushrooms
export const meta = {
    id: 'giant_four_leaf_clover',
    name: 'Giant Four-Leaf Clover',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'canopy_shelter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'flora', 'clover', 'four_leaf_clover', 'giant_plant', 'lucky', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_meadow', options: ['emerald_meadow', 'golden_clover', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.2, step: 0.3 },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasDewAndSprites: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Lucky Clover',
            values: { colorway: 'emerald_meadow', accentColor: '', stemHeight: 3.2, leafSpread: 1.0, hasDewAndSprites: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Meadow Sprout',
            values: { colorway: 'emerald_meadow', accentColor: '', stemHeight: 2.4, leafSpread: 0.85, hasDewAndSprites: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Golden Canopy',
            values: { colorway: 'golden_clover', accentColor: '', stemHeight: 4.2, leafSpread: 1.2, hasDewAndSprites: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Fairy Glade',
            values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', stemHeight: 3.5, leafSpread: 1.05, hasDewAndSprites: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sunlit Clover',
            values: { colorway: 'golden_clover', accentColor: '#FF9E2C', stemHeight: 2.7, leafSpread: 1.15, hasDewAndSprites: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'glowing_mushroom_cluster', 'wooden_garden_bench', 'fairy_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_meadow', 'golden_clover', 'moonlit_jade'], 'emerald_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 2.4, 4.2, 3.2);
    const leafSpread = clamp(options.leafSpread, 0.85, 1.2, 1.0);
    const hasDewAndSprites = options.hasDewAndSprites !== undefined ? Boolean(options.hasDewAndSprites) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, leafSpread, hasDewAndSprites, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_meadow: {
            leaf: '#48A842', leafTrim: '#2E7D32', chevron: '#B8F08A', stem: '#3B8A3E',
            moss: '#5BB048', soil: '#6E4C32', stone: '#7C858F', cap: '#D94E5A', glow: '#FFE066'
        },
        golden_clover: {
            leaf: '#89B834', leafTrim: '#5C8524', chevron: '#F5F29E', stem: '#688F2B',
            moss: '#7AB33C', soil: '#755033', stone: '#868076', cap: '#E88A38', glow: '#FF9E2C'
        },
        moonlit_jade: {
            leaf: '#2B997C', leafTrim: '#1D6B59', chevron: '#8CF2D8', stem: '#227563',
            moss: '#358C74', soil: '#4B4454', stone: '#687382', cap: '#7E57C2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        moundH: 0.26 * S,
        stemH: stemHeight * S,
        rStemBase: 0.19 * S,
        rStemMid: 0.13 * S,
        rStemTop: 0.15 * S,
        stemLeanX: 0.14 * S,
        stemLeanZ: 0.10 * S,
        leafLen: 1.62 * leafSpread * S,
        leafW: 1.46 * leafSpread * S,
        leafThick: 0.13 * S,
        rHub: 0.24 * S,
        hubH: 0.20 * S,
        rDew: 0.095 * S,
        hasDewAndSprites
    });

    const matSoil = makeMat('mat_clover_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_clover_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matMoss = makeMat('mat_clover_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_clover_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.68, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_clover_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matLeafTrim = makeMat('mat_clover_leaf_trim', 'secondary_trim', {
        color: pal.leafTrim, roughness: 0.52, metalness: 0.04
    });
    const matCap = makeMat('mat_clover_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.42, metalness: 0.05
    });
    const matDew = makeMat('mat_clover_dew', 'glass_clear', {
        color: '#E8F9FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_clover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matVeinDecal = makeCanvasDecal('mat_clover_vein_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.strokeStyle = pal.chevron;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.globalAlpha = 0.72;
        ctx2d.lineWidth = w * 0.068;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.42);
        ctx2d.quadraticCurveTo(w * 0.34, h * 0.62, w * 0.50, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.66, h * 0.62, w * 0.82, h * 0.42);
        ctx2d.stroke();
        ctx2d.globalAlpha = 0.42;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.86);
        ctx2d.lineTo(w * 0.50, h * 0.22);
        ctx2d.stroke();
        for (const [sy, ex, ey] of [[0.72, 0.26, 0.54], [0.56, 0.20, 0.34], [0.40, 0.30, 0.20]]) {
            for (const sgn of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.50, h * sy);
                ctx2d.quadraticCurveTo(w * (0.50 + sgn * 0.14), h * (sy - 0.06), w * (0.50 + sgn * (0.50 - ex)), h * ey);
                ctx2d.stroke();
            }
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clover_leaf) matByName.mat_clover_leaf.color.set(p.leaf);
        if (matByName.mat_clover_leaf_trim) matByName.mat_clover_leaf_trim.color.set(p.leafTrim);
        if (matByName.mat_clover_stem) matByName.mat_clover_stem.color.set(p.stem);
        if (matByName.mat_clover_moss) matByName.mat_clover_moss.color.set(p.moss);
        if (matByName.mat_clover_soil) matByName.mat_clover_soil.color.set(p.soil);
        if (matByName.mat_clover_stone) matByName.mat_clover_stone.color.set(p.stone);
        if (matByName.mat_clover_cap) matByName.mat_clover_cap.color.set(p.cap);
        if (matByName.mat_clover_glow) {
            matByName.mat_clover_glow.color.set(g);
            setDayEmissive(matByName.mat_clover_glow, g, 0.24);
            setNightEmissive(matByName.mat_clover_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Diorama Plinth & Moss Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('clover_soil_plinth', makeLatheProfile(plinthProfile, 24), matSoil));
    animGroup.add(plinthMesh);

    const mossProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.90, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.88, L.plinthH + L.moundH * 0.38],
        [L.rPlinth * 0.64, L.plinthH + L.moundH * 0.82],
        [L.rPlinth * 0.32, L.plinthH + L.moundH],
        [0, L.plinthH + L.moundH]
    ];
    const mossMound = markNamedPart(makeMesh('clover_moss_mound', makeLatheProfile(mossProfile, 24), matMoss));
    animGroup.add(mossMound);

    const moundTopY = L.plinthH + L.moundH;

    // Embedded perimeter river pebbles & asymmetric mossy garden boulder
    const pebbleSpecs = [
        { name: 'plinth_pebble_1', r: 0.22 * S, sx: 1.3, sy: 0.72, sz: 1.05, x: -0.78 * S, z: 0.64 * S, ry: 0.4 },
        { name: 'plinth_pebble_2', r: 0.17 * S, sx: 1.15, sy: 0.68, sz: 1.2, x: 0.84 * S, z: -0.58 * S, ry: 1.2 },
        { name: 'plinth_pebble_3', r: 0.15 * S, sx: 1.2, sy: 0.65, sz: 0.95, x: -0.62 * S, z: -0.82 * S, ry: 2.1 },
        { name: 'plinth_hero_stone', r: 0.34 * S, sx: 1.22, sy: 0.92, sz: 1.04, x: 0.72 * S, z: 0.56 * S, ry: -0.5 }
    ];
    for (const ps of pebbleSpecs) {
        const pGeo = makeSmoothBlob(ps.r, { wSeg: 12, hSeg: 10, amp: 0.11, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz });
        const pMesh = makeMesh(ps.name, pGeo, matStone);
        pMesh.position.set(ps.x, L.plinthH + ps.r * ps.sy * 0.48, ps.z);
        pMesh.rotation.set((rand() - 0.5) * 0.10, ps.ry, (rand() - 0.5) * 0.10);
        animGroup.add(pMesh);
    }

    // 2. Hero Flared Stem, Root Buttresses & Botanical Stipule Collars
    const stemPts = [
        [0, L.plinthH * 0.55, 0],
        [L.stemLeanX * 0.18, moundTopY + L.stemH * 0.24, L.stemLeanZ * 0.20],
        [-L.stemLeanX * 0.35, moundTopY + L.stemH * 0.54, L.stemLeanZ * 0.45],
        [L.stemLeanX * 0.48, moundTopY + L.stemH * 0.80, -L.stemLeanZ * 0.15],
        [L.stemLeanX, moundTopY + L.stemH, L.stemLeanZ]
    ];
    const stemRadii = [L.rStemBase * 1.25, L.rStemBase, L.rStemMid, L.rStemMid * 0.94, L.rStemTop];
    const stemMesh = markNamedPart(makeMesh('clover_main_stem', makeTaperedTube(stemPts, stemRadii, 20, 12), matStem));
    animGroup.add(stemMesh);

    const sheathProfile = [
        [0, moundTopY - 0.04 * S],
        [L.rStemBase * 1.75, moundTopY - 0.04 * S],
        [L.rStemBase * 1.52, moundTopY + 0.14 * S],
        [L.rStemBase * 1.12, moundTopY + 0.34 * S],
        [L.rStemBase * 0.92, moundTopY + 0.44 * S],
        [0, moundTopY + 0.44 * S]
    ];
    const stemSheath = makeMesh('clover_stem_sheath', makeLatheProfile(sheathProfile, 16), matLeafTrim);
    animGroup.add(stemSheath);

    const midNodePos = [-L.stemLeanX * 0.32, moundTopY + L.stemH * 0.52, L.stemLeanZ * 0.42];
    const stipuleProfile = [
        [0, -0.05 * S],
        [L.rStemMid * 1.05, -0.05 * S],
        [L.rStemMid * 1.55, 0.05 * S],
        [L.rStemMid * 1.15, 0.14 * S],
        [0, 0.14 * S]
    ];
    const midStipule = makeMesh('clover_mid_stipule', makeLatheProfile(stipuleProfile, 14), matLeafTrim);
    midStipule.position.set(midNodePos[0], midNodePos[1], midNodePos[2]);
    midStipule.rotation.z = 0.08;
    animGroup.add(midStipule);

    // 4 Flared Botanical Root Buttresses (1.6x flare)
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI * 0.5) + 0.32 + (rand() - 0.5) * 0.18;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * L.rStemBase * 0.45, moundTopY + 0.24 * S, sa * L.rStemBase * 0.45],
            [ca * L.rStemBase * 1.85, moundTopY + 0.06 * S, sa * L.rStemBase * 1.85],
            [ca * L.rStemBase * 3.10, L.plinthH + 0.02 * S, sa * L.rStemBase * 3.10]
        ];
        const rootMesh = makeMesh(`clover_root_${ri + 1}`, makeTaperedTube(rootPts, [L.rStemBase * 0.42, L.rStemBase * 0.30, L.rStemBase * 0.12], 10, 8), matStem);
        animGroup.add(rootMesh);
    }

    // 3. Canopy Sway Pivot (Zeroed Rest Pose) + Sculpted Crown Hub + 4 Giant Heart Leaflets
    const stemTopPos = [L.stemLeanX, moundTopY + L.stemH, L.stemLeanZ];
    const canopySwayPivot = markNamedPart(mountPivotAtLocal('canopy_sway_pivot', animGroup, stemTopPos, {
        role: 'canopy_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    }));

    const hubProfile = [
        [0, -0.14 * S],
        [L.rStemTop * 1.05, -0.14 * S],
        [L.rHub * 1.04, -0.02 * S],
        [L.rHub * 0.96, L.hubH * 0.65],
        [L.rHub * 0.55, L.hubH],
        [0, L.hubH]
    ];
    const crownHub = markNamedPart(makeMesh('clover_crown_hub', makeLatheProfile(hubProfile, 16), matLeafTrim));
    canopySwayPivot.add(crownHub);

    // Glowing Lucky Crown Blossom Bud (top-center focal accent)
    const budProfile = [
        [0, L.hubH * 0.72],
        [L.rHub * 0.48, L.hubH * 0.78],
        [L.rHub * 0.58, L.hubH * 1.25],
        [L.rHub * 0.38, L.hubH * 1.72],
        [0, L.hubH * 1.92]
    ];
    const crownBud = markNamedPart(makeMesh('clover_crown_blossom', makeLatheProfile(budProfile, 14), matGlow));
    canopySwayPivot.add(crownBud);

    // Build shared plump heart-shaped leaflet geometry (base at z=0, twin lobes toward +Z)
    const heartPts = [];
    const halfW = L.leafW * 0.5;
    const len = L.leafLen;
    heartPts.push([0, 0.0]);
    heartPts.push([halfW * 0.28, len * 0.14]);
    heartPts.push([halfW * 0.72, len * 0.36]);
    heartPts.push([halfW * 0.98, len * 0.62]);
    heartPts.push([halfW * 0.96, len * 0.84]);
    heartPts.push([halfW * 0.68, len * 0.99]);
    heartPts.push([halfW * 0.30, len * 0.96]);
    heartPts.push([0, len * 0.78]);
    heartPts.push([-halfW * 0.30, len * 0.96]);
    heartPts.push([-halfW * 0.68, len * 0.99]);
    heartPts.push([-halfW * 0.96, len * 0.84]);
    heartPts.push([-halfW * 0.98, len * 0.62]);
    heartPts.push([-halfW * 0.72, len * 0.36]);
    heartPts.push([-halfW * 0.28, len * 0.14]);

    const leafGeo = makeBeveledExtrude(heartPts, L.leafThick, 0.042 * S, {
        axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 3, smoothBevel: true
    });
    leafGeo.computeBoundingBox();
    if (leafGeo.boundingBox && (leafGeo.boundingBox.min.z + leafGeo.boundingBox.max.z) < 0) {
        leafGeo.rotateY(Math.PI);
    }

    const midribGeo = makeTaperedTube(
        [[0, -0.02 * S, -0.04 * S], [0, -L.leafThick * 0.42, len * 0.42], [0, -L.leafThick * 0.24, len * 0.76]],
        [0.058 * S, 0.042 * S, 0.018 * S], 10, 8
    );
    const latVeinLGeo = makeTaperedTube(
        [[0, -L.leafThick * 0.38, len * 0.34], [halfW * 0.44, -L.leafThick * 0.30, len * 0.60], [halfW * 0.66, -L.leafThick * 0.18, len * 0.78]],
        [0.032 * S, 0.024 * S, 0.012 * S], 8, 6
    );
    const latVeinRGeo = makeTaperedTube(
        [[0, -L.leafThick * 0.38, len * 0.34], [-halfW * 0.44, -L.leafThick * 0.30, len * 0.60], [-halfW * 0.66, -L.leafThick * 0.18, len * 0.78]],
        [0.032 * S, 0.024 * S, 0.012 * S], 8, 6
    );
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.18 });

    const leafAzimuths = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let li = 0; li < 4; li++) {
        const leafGroup = makeGroup(`clover_leaf_${li + 1}_group`);
        const az = leafAzimuths[li] + (rand() - 0.5) * 0.08;
        const yStagger = (li % 2 === 0 ? 0.025 : -0.015) * S;
        leafGroup.position.set(Math.sin(az) * L.rHub * 0.42, L.hubH * 0.36 + yStagger, Math.cos(az) * L.rHub * 0.42);
        leafGroup.rotation.order = 'YXZ';
        leafGroup.rotation.set(0.20 + (rand() - 0.5) * 0.07, az, (rand() - 0.5) * 0.06);
        canopySwayPivot.add(leafGroup);

        const leafMesh = markNamedPart(makeMesh(`clover_leaf_${li + 1}`, leafGeo, matLeaf));
        leafGroup.add(leafMesh);

        const midrib = makeMesh(`clover_leaf_${li + 1}_midrib`, midribGeo, matLeafTrim);
        const veinL = makeMesh(`clover_leaf_${li + 1}_vein_l`, latVeinLGeo, matLeafTrim);
        const veinR = makeMesh(`clover_leaf_${li + 1}_vein_r`, latVeinRGeo, matLeafTrim);
        leafGroup.add(midrib, veinL, veinR);

        mountSurfaceDecal(`clover_leaf_${li + 1}_chevron`, leafMesh, matVeinDecal, [L.leafW * 0.64, L.leafLen * 0.54], {
            face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * L.leafLen], parent: leafGroup
        });

        if (L.hasDewAndSprites) {
            const sideSign = li % 2 === 0 ? 1 : -1;
            const dewMesh = makeMesh(`clover_leaf_${li + 1}_dew`, dewGeo, matDew, false);
            dewMesh.position.set(sideSign * halfW * 0.42, L.leafThick * 0.5 + L.rDew * 0.50, len * 0.62);
            dewMesh.rotation.y = (rand() - 0.5) * 0.8;
            leafGroup.add(dewMesh);
        }
    }
    leafGeo.dispose(); midribGeo.dispose(); latVeinLGeo.dispose(); latVeinRGeo.dispose(); dewGeo.dispose();

    // 4. Optional Structure Details: Baby 3-Leaf Clover Sprouts & Bioluminescent Fairy Mushrooms
    if (L.hasDewAndSprites) {
        const miniPts = heartPts.map(([u, v]) => [u * 0.24, v * 0.24]);
        const miniLeafGeo = makeBeveledExtrude(miniPts, 0.045 * S, 0.014 * S, {
            axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2, smoothBevel: true
        });
        miniLeafGeo.computeBoundingBox();
        if (miniLeafGeo.boundingBox && (miniLeafGeo.boundingBox.min.z + miniLeafGeo.boundingBox.max.z) < 0) {
            miniLeafGeo.rotateY(Math.PI);
        }

        const sproutSpecs = [
            { tag: 'l', bx: -0.64 * S, bz: 0.42 * S, tx: -0.84 * S, ty: moundTopY + 0.72 * S, tz: 0.54 * S },
            { tag: 'r', bx: 0.54 * S, bz: -0.58 * S, tx: 0.72 * S, ty: moundTopY + 0.58 * S, tz: -0.74 * S }
        ];
        for (const sp of sproutSpecs) {
            const spStemPts = [
                [sp.bx, L.plinthH * 0.85, sp.bz],
                [(sp.bx + sp.tx) * 0.5, (moundTopY + sp.ty) * 0.52, (sp.bz + sp.tz) * 0.5],
                [sp.tx, sp.ty, sp.tz]
            ];
            const spStem = makeMesh(`baby_clover_stem_${sp.tag}`, makeTaperedTube(spStemPts, [0.045 * S, 0.032 * S, 0.028 * S], 10, 8), matStem);
            animGroup.add(spStem);
            for (let k = 0; k < 3; k++) {
                const az = k * ((Math.PI * 2) / 3) + 0.4;
                const ml = makeMesh(`baby_clover_${sp.tag}_leaf_${k + 1}`, miniLeafGeo, matLeaf);
                ml.position.set(sp.tx, sp.ty + (k * 0.008 * S), sp.tz);
                ml.rotation.order = 'YXZ';
                ml.rotation.set(0.26, az, 0);
                animGroup.add(ml);
            }
        }
        miniLeafGeo.dispose();

        // Asymmetric Fairy Mushroom Cluster near the right-front hero stone
        const mushSpecs = [
            { id: 1, x: 0.44 * S, z: 0.82 * S, h: 0.46 * S, rCap: 0.22 * S, leanX: 0.05 * S, leanZ: 0.04 * S },
            { id: 2, x: 0.68 * S, z: 0.94 * S, h: 0.30 * S, rCap: 0.15 * S, leanX: 0.04 * S, leanZ: 0.05 * S },
            { id: 3, x: -0.46 * S, z: -0.62 * S, h: 0.36 * S, rCap: 0.17 * S, leanX: -0.04 * S, leanZ: -0.04 * S }
        ];
        for (const ms of mushSpecs) {
            const stalkPts = [
                [ms.x, L.plinthH + 0.02 * S, ms.z],
                [ms.x + ms.leanX * 0.5, L.plinthH + ms.h * 0.55, ms.z + ms.leanZ * 0.5],
                [ms.x + ms.leanX, L.plinthH + ms.h, ms.z + ms.leanZ]
            ];
            const stalk = makeMesh(`fairy_mush_stalk_${ms.id}`, makeTaperedTube(stalkPts, [ms.rCap * 0.34, ms.rCap * 0.26, ms.rCap * 0.24], 8, 8), matGlow);
            const capProfile = [
                [0, 0],
                [ms.rCap * 0.96, 0],
                [ms.rCap, ms.rCap * 0.24],
                [ms.rCap * 0.78, ms.rCap * 0.62],
                [ms.rCap * 0.36, ms.rCap * 0.82],
                [0, ms.rCap * 0.86]
            ];
            const cap = makeMesh(`fairy_mush_cap_${ms.id}`, makeLatheProfile(capProfile, 14), matCap);
            cap.position.set(ms.x + ms.leanX, L.plinthH + ms.h - 0.03 * S, ms.z + ms.leanZ);
            cap.rotation.set(ms.leanZ * 1.4, 0, -ms.leanX * 1.4);
            animGroup.add(stalk, cap);
        }
    }

    // 5. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.moundH * 0.35, L.rPlinth * 0.78], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('roof_mount', canopySwayPivot, [0, L.hubH * 1.96, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthMesh, mossMound], { name: 'col_clover_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stemMesh, { name: 'col_clover_stem', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopySwayPivot, { name: 'col_clover_canopy', type: 'box', parentNode: canopySwayPivot, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: giant_clover_leaf | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama Giant Clover Leaf with 3/4-Leaf Structure, Blossom, Ladybug & Dew Understory

export const meta = {
    id: 'giant_clover_leaf',
    name: 'Giant Clover Leaf',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'micro_biome_shelter', 'bioluminescent_dew'],
    sceneTags: ['clover', 'giant_leaf', 'nature', 'foliage', 'forest', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_emerald', options: ['spring_emerald', 'autumn_gold', 'twilight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafCount: { type: 'select', group: 'structure', default: 'three_leaf', options: ['three_leaf', 'four_leaf'] },
        stemHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.2, step: 0.2 },
        hasDewAndSprouts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Clover', values: { season: 'spring_emerald', accentColor: '', leafCount: 'three_leaf', stemHeight: 2.4, hasDewAndSprouts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Clover Shoot', values: { season: 'spring_emerald', accentColor: '', leafCount: 'three_leaf', stemHeight: 1.8, hasDewAndSprouts: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lucky Four-Leaf Giant', values: { season: 'spring_emerald', accentColor: '#FFCE45', leafCount: 'four_leaf', stemHeight: 3.2, hasDewAndSprouts: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dew Clover', values: { season: 'twilight_jade', accentColor: '#00E5FF', leafCount: 'four_leaf', stemHeight: 2.6, hasDewAndSprouts: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Autumn Bare Canopy', values: { season: 'autumn_gold', accentColor: '#FF9E2C', leafCount: 'four_leaf', stemHeight: 2.2, hasDewAndSprouts: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_spotted_mushroom', 'mossy_forest_boulder', 'glowing_fern_cluster', 'fairy_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, bakeConvexEdgeHighlight, inferWorldTerrainRoleProfile,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_emerald', 'autumn_gold', 'twilight_jade'], 'spring_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafCount = pick(options.leafCount, ['three_leaf', 'four_leaf'], 'three_leaf');
    const stemHeight = clamp(options.stemHeight, 1.8, 3.2, 2.4);
    const hasDewAndSprouts = options.hasDewAndSprouts !== undefined ? Boolean(options.hasDewAndSprouts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, leafCount, stemHeight, hasDewAndSprouts, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_emerald: {
            leaf: '#4AA844', vein: '#9CE072', stem: '#3B8238', moss: '#5CB84B',
            soil: '#6E5039', pebble: '#858C96', blossom: '#F582A8', shroomCap: '#E0534A', glow: '#A8FF60'
        },
        autumn_gold: {
            leaf: '#C98A2E', vein: '#F2C96B', stem: '#7A5428', moss: '#7D8A3B',
            soil: '#5E422E', pebble: '#7D7A74', blossom: '#F5B864', shroomCap: '#C8522E', glow: '#FF9E2C'
        },
        twilight_jade: {
            leaf: '#2B8A72', vein: '#7CE8CC', stem: '#225E54', moss: '#2E7363',
            soil: '#484252', pebble: '#6B7285', blossom: '#B788F5', shroomCap: '#7A56D6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);
    const numLeaves = leafCount === 'four_leaf' ? 4 : 3;

    const L = strictLayout({
        S,
        numLeaves,
        hasDewAndSprouts: hasDewAndSprouts ? 1 : 0,
        rPlinth: 1.08 * S,
        plinthH: 0.24 * S,
        mossH: 0.20 * S,
        plinthTopY: 0.22 * S,
        stemH: stemHeight * S,
        rStemBase: 0.145 * S,
        rStemMid: 0.095 * S,
        rStemTop: 0.082 * S,
        stemLeanX: 0.16 * S,
        stemLeanZ: 0.12 * S,
        canopyY: 0.22 * S + stemHeight * S,
        leafLen: (numLeaves === 4 ? 1.18 : 1.28) * S,
        leafW: (numLeaves === 4 ? 1.08 : 1.18) * S,
        leafThick: 0.075 * S,
        rPetiole: 0.13 * S
    });

    const matSoil = makeMat('mat_clover_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_clover_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matStem = makeMat('mat_clover_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.68, metalness: 0.03, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_clover_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin', aoMode: 'warm', aoBottom: 0.72
    });
    const matVein = makeMat('mat_clover_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.48, metalness: 0.03, aoMode: 'warm'
    });
    const matPebble = makeMat('mat_clover_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matBlossom = makeMat('mat_clover_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.42, metalness: 0.03, aoMode: 'warm'
    });
    const matCream = makeMat('mat_clover_cream', 'organic_skin', {
        color: '#FFF4E0', roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matLadybugRed = makeMat('mat_clover_ladybug_red', 'cloth_accent', {
        color: '#D9343A', roughness: 0.18, metalness: 0.08, surfaceFinish: 'glossy'
    });
    const matLadybugDark = makeMat('mat_clover_ladybug_dark', 'metal_hardware', {
        color: '#262930', roughness: 0.26, metalness: 0.25
    });
    const matShroomCap = makeMat('mat_clover_shroom_cap', 'cloth_accent', {
        color: pal.shroomCap, roughness: 0.40, metalness: 0.04, aoMode: 'warm'
    });
    const matDew = makeMat('mat_clover_dew', 'glass_clear', {
        color: '#DDF7FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_clover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.stem, tipColor: pal.vein
    });
    const matGrassTuft = makeMat('mat_clover_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02, aoBottom: 0.50
    });

    const chevronMat = makeCanvasDecal('mat_clover_chevron_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.strokeStyle = 'rgba(232, 255, 198, 0.84)';
        ctx2d.lineWidth = w * 0.085;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.60);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.28, w * 0.82, h * 0.60);
        ctx2d.stroke();

        ctx2d.strokeStyle = 'rgba(248, 255, 224, 0.45)';
        ctx2d.lineWidth = w * 0.025;
        for (let i = -2; i <= 2; i++) {
            const bx = w * 0.50 + i * w * 0.04;
            const by = h * (0.20 + Math.abs(i) * 0.08);
            const tx = w * (0.50 + i * 0.18);
            const ty = h * (0.76 - Math.abs(i) * 0.05);
            ctx2d.beginPath();
            ctx2d.moveTo(bx, by);
            ctx2d.lineTo(tx, ty);
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.02, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clover_leaf) matByName.mat_clover_leaf.color.set(p.leaf);
        if (matByName.mat_clover_vein) matByName.mat_clover_vein.color.set(p.vein);
        if (matByName.mat_clover_stem) matByName.mat_clover_stem.color.set(p.stem);
        if (matByName.mat_clover_moss) matByName.mat_clover_moss.color.set(p.moss);
        if (matByName.mat_clover_soil) matByName.mat_clover_soil.color.set(p.soil);
        if (matByName.mat_clover_pebble) matByName.mat_clover_pebble.color.set(p.pebble);
        if (matByName.mat_clover_blossom) matByName.mat_clover_blossom.color.set(p.blossom);
        if (matByName.mat_clover_shroom_cap) matByName.mat_clover_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_clover_glow) {
            matByName.mat_clover_glow.color.set(g);
            setDayEmissive(matByName.mat_clover_glow, g, 0.20);
            setNightEmissive(matByName.mat_clover_glow, g, 1.45);
        }
    });

    // 1. Miniature Diorama Soil Plinth & Moss Cushion
    const baseGroup = makeGroup('clover_base_group');
    animGroup.add(baseGroup);

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth * 1.00, L.plinthH * 0.28],
        [L.rPlinth * 0.96, L.plinthH * 0.78],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const soilPlinth = markNamedPart(makeMesh('clover_plinth_soil', makeLatheProfile(plinthProfile, lodSeg(16, 10)), matSoil));
    baseGroup.add(soilPlinth);

    const mossCushion = markNamedPart(makeMesh(
        'clover_plinth_moss',
        makeSmoothBlob(L.rPlinth * 0.88, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 2.6, scaleX: 1.0, scaleY: 0.24, scaleZ: 0.96 }),
        matMoss
    ));
    mossCushion.position.set(0, L.plinthH * 0.86, 0);
    baseGroup.add(mossCushion);

    // 2. Main Sweeping Clover Stalk + Flared Root Collar + Stipule Sheaths
    const stemPts = [
        [0, L.plinthH * 0.45, 0],
        [L.stemLeanX * 0.35, L.plinthTopY + L.stemH * 0.28, -L.stemLeanZ * 0.25],
        [L.stemLeanX * 0.92, L.plinthTopY + L.stemH * 0.62, L.stemLeanZ * 0.32],
        [L.stemLeanX * 0.55, L.canopyY - 0.08 * S, L.stemLeanZ * 0.72],
        [L.stemLeanX * 0.42, L.canopyY + 0.04 * S, L.stemLeanZ * 0.76]
    ];
    const stemRadii = [L.rStemBase * 1.35, L.rStemBase, L.rStemMid, L.rStemTop * 1.05, L.rStemTop * 0.88];
    const mainStem = markNamedPart(makeMesh(
        'clover_main_stem',
        makeTaperedTube(stemPts, stemRadii, lodSeg(16, 10), lodSeg(10, 8), { profile: 'round' }),
        matStem
    ));
    baseGroup.add(mainStem);

    const rootCollar = markNamedPart(makeMesh(
        'clover_root_collar',
        makeSmoothBlob(L.rStemBase * 1.55, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.12 }),
        matStem
    ));
    rootCollar.position.set(0, L.plinthTopY + 0.05 * S, 0);
    baseGroup.add(rootCollar);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
        const rLen = (0.42 + rand() * 0.14) * S;
        const rPts = [
            [Math.cos(ang) * L.rStemBase * 0.6, L.plinthTopY + 0.09 * S, Math.sin(ang) * L.rStemBase * 0.6],
            [Math.cos(ang) * rLen * 0.55, L.plinthTopY + 0.06 * S, Math.sin(ang) * rLen * 0.55],
            [Math.cos(ang) * rLen, L.plinthTopY - 0.03 * S, Math.sin(ang) * rLen]
        ];
        const rootTendril = makeMesh(
            `clover_root_${ri + 1}`,
            makeTaperedTube(rPts, [0.062 * S, 0.042 * S, 0.018 * S], lodSeg(8, 6), lodSeg(6, 6)),
            matStem
        );
        baseGroup.add(rootTendril);
    }

    const stipulePts = [
        [0, 0],
        [-0.08 * S, 0.14 * S],
        [-0.05 * S, 0.36 * S],
        [0, 0.48 * S],
        [0.05 * S, 0.36 * S],
        [0.08 * S, 0.14 * S]
    ];
    const stipuleGeo = makeBeveledExtrude(stipulePts, 0.026 * S, 0.008 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
    for (let si = 0; si < 2; si++) {
        const sgn = si === 0 ? 1 : -1;
        const stip = makeMesh(`clover_stipule_${si === 0 ? 'l' : 'r'}`, stipuleGeo, matVein);
        stip.position.set(L.stemLeanX * 0.28 + sgn * L.rStemBase * 0.55, L.plinthTopY + 0.14 * S, -L.stemLeanZ * 0.10);
        stip.rotation.set(0.18, sgn * 0.65, -sgn * 0.34);
        baseGroup.add(stip);
    }
    stipuleGeo.dispose();

    // 3. Giant Clover Canopy (3 or 4 Heart-Shaped Leaflets + Midribs + Lateral Veins + Chevron Decals)
    const canopyAnchor = [L.stemLeanX * 0.42, L.canopyY, L.stemLeanZ * 0.76];
    const canopyGroup = makeGroup('clover_canopy_group');
    canopyGroup.position.set(canopyAnchor[0], canopyAnchor[1], canopyAnchor[2]);
    animGroup.add(canopyGroup);

    const petioleNode = markNamedPart(makeMesh(
        'clover_petiole_node',
        makeSmoothBlob(L.rPetiole, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 1.12, scaleY: 0.82, scaleZ: 1.12 }),
        matStem
    ));
    canopyGroup.add(petioleNode);

    const lw = L.leafW;
    const ll = L.leafLen;
    const heartPts = [
        [0, 0.03 * S],
        [-0.14 * lw, -0.14 * ll],
        [-0.34 * lw, -0.34 * ll],
        [-0.48 * lw, -0.56 * ll],
        [-0.50 * lw, -0.76 * ll],
        [-0.42 * lw, -0.92 * ll],
        [-0.24 * lw, -1.00 * ll],
        [-0.10 * lw, -0.96 * ll],
        [0, -0.84 * ll],
        [0.10 * lw, -0.96 * ll],
        [0.24 * lw, -1.00 * ll],
        [0.42 * lw, -0.92 * ll],
        [0.50 * lw, -0.76 * ll],
        [0.48 * lw, -0.56 * ll],
        [0.34 * lw, -0.34 * ll],
        [0.14 * lw, -0.14 * ll]
    ];
    const leafletGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(heartPts, L.leafThick, 0.032 * S, { cornerRadius: 0.045 * S, cornerSegments: 3, bevelSegments: 2 })
    );

    const baseYaw = numLeaves === 4 ? Math.PI * 0.25 : 0;
    const leafletGroups = [];

    for (let li = 0; li < numLeaves; li++) {
        const yaw = baseYaw + (li / numLeaves) * Math.PI * 2;
        const leafGroup = makeGroup(`clover_leaflet_${li + 1}_group`);
        leafGroup.rotation.y = yaw;
        leafGroup.rotation.x = 0.20 + (li % 2) * 0.04 + (rand() - 0.5) * 0.04;
        leafGroup.rotation.z = (rand() - 0.5) * 0.07;
        canopyGroup.add(leafGroup);
        leafletGroups.push(leafGroup);

        const petioleBridge = makeMesh(
            `clover_petiole_bridge_${li + 1}`,
            makeTaperedTube([[0, -0.01 * S, 0], [0, -0.005 * S, 0.16 * S]], [0.055 * S, 0.040 * S], 6, 8),
            matStem
        );
        leafGroup.add(petioleBridge);

        const leafMesh = markNamedPart(makeMesh(`clover_leaflet_${li + 1}`, leafletGeo, matLeaf));
        leafMesh.position.set(0, 0, 0.08 * S);
        leafMesh.rotation.x = -Math.PI * 0.5;
        leafGroup.add(leafMesh);

        // Top and bottom midrib vein spine for rich top_down and back_34 underside detail
        const topMidrib = makeMesh(
            `clover_midrib_top_${li + 1}`,
            makeTaperedTube(
                [[0, L.leafThick * 0.45, 0.06 * S], [0, L.leafThick * 0.48, ll * 0.44], [0, L.leafThick * 0.42, ll * 0.80]],
                [0.034 * S, 0.022 * S, 0.010 * S],
                8, 6
            ),
            matVein
        );
        const botMidrib = makeMesh(
            `clover_midrib_bot_${li + 1}`,
            makeTaperedTube(
                [[0, -L.leafThick * 0.42, 0.04 * S], [0, -L.leafThick * 0.48, ll * 0.46], [0, -L.leafThick * 0.38, ll * 0.82]],
                [0.044 * S, 0.028 * S, 0.012 * S],
                8, 6
            ),
            matStem
        );
        leafGroup.add(topMidrib, botMidrib);

        for (const sgn of [-1, 1]) {
            const sideVein = makeMesh(
                `clover_vein_${li + 1}_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube(
                    [[0, -L.leafThick * 0.44, ll * 0.34], [sgn * lw * 0.24, -L.leafThick * 0.42, ll * 0.58], [sgn * lw * 0.36, -L.leafThick * 0.36, ll * 0.78]],
                    [0.022 * S, 0.016 * S, 0.008 * S],
                    6, 6
                ),
                matStem
            );
            leafGroup.add(sideVein);
        }

        mountSurfaceDecal(
            `clover_chevron_${li + 1}`,
            leafMesh,
            chevronMat,
            [lw * 0.68, ll * 0.54],
            { face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: leafGroup }
        );
    }
    leafletGeo.dispose();

    // 4. Hero Asymmetric Focal Accent 1: Sweeping Clover Blossom Pom-Pom Stalk
    const blossomPts = [
        [-0.08 * S, L.plinthH * 0.65, 0.04 * S],
        [-0.42 * S, L.plinthTopY + L.stemH * 0.38, 0.26 * S],
        [-0.78 * S, L.plinthTopY + L.stemH * 0.78, 0.46 * S],
        [-0.86 * S, L.plinthTopY + L.stemH * 0.94, 0.50 * S]
    ];
    const blossomStem = markNamedPart(makeMesh(
        'clover_blossom_stem',
        makeTaperedTube(blossomPts, [0.072 * S, 0.056 * S, 0.044 * S, 0.036 * S], lodSeg(12, 8), lodSeg(8, 6)),
        matStem
    ));
    baseGroup.add(blossomStem);

    const bTip = blossomPts[blossomPts.length - 1];
    const blossomGroup = makeGroup('clover_blossom_head_group');
    blossomGroup.position.set(bTip[0], bTip[1], bTip[2]);
    blossomGroup.rotation.set(0.18, 0.35, 0.24);
    baseGroup.add(blossomGroup);

    const calyx = makeMesh('clover_blossom_calyx', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }), matStem);
    blossomGroup.add(calyx);

    const petalGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.95 });
    const petalCrown = markNamedPart(makeMesh('clover_blossom_crown', petalGeo, matBlossom));
    petalCrown.position.set(0, 0.18 * S, 0);
    petalCrown.scale.set(1.22, 1.05, 1.22);
    blossomGroup.add(petalCrown);

    for (let pi = 0; pi < 6; pi++) {
        const pa = (pi / 6) * Math.PI * 2;
        const pMesh = makeMesh(`clover_blossom_floret_${pi + 1}`, petalGeo, pi % 2 === 0 ? matBlossom : matCream);
        pMesh.position.set(Math.cos(pa) * 0.12 * S, 0.10 * S + (pi % 2) * 0.03 * S, Math.sin(pa) * 0.12 * S);
        pMesh.rotation.set(Math.sin(pa) * 0.35, 0, -Math.cos(pa) * 0.35);
        blossomGroup.add(pMesh);
    }
    petalGeo.dispose();

    // 5. Hero Asymmetric Focal Accent 2: Cute Vinyl Ladybug Perched on Front Leaflet
    const bugGroup = makeGroup('clover_ladybug_group');
    bugGroup.position.set(0.18 * lw, L.leafThick * 0.45 + 0.038 * S, ll * 0.56);
    bugGroup.rotation.y = -0.45;
    leafletGroups[0].add(bugGroup);

    const bugShell = markNamedPart(makeMesh(
        'clover_ladybug_shell',
        makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.92, scaleY: 0.68, scaleZ: 1.15 }),
        matLadybugRed
    ));
    const bugHead = makeMesh(
        'clover_ladybug_head',
        makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.92 }),
        matLadybugDark
    );
    bugHead.position.set(0, -0.01 * S, 0.115 * S);
    bugGroup.add(bugShell, bugHead);

    const dotGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });
    for (const [di, dx, dy, dz] of [
        [1, 0.052 * S, 0.048 * S, 0.022 * S],
        [2, -0.052 * S, 0.048 * S, 0.022 * S],
        [3, 0.044 * S, 0.042 * S, -0.048 * S],
        [4, -0.044 * S, 0.042 * S, -0.048 * S]
    ]) {
        const dot = makeMesh(`clover_ladybug_dot_${di}`, dotGeo, matLadybugDark);
        dot.position.set(dx, dy, dz);
        bugGroup.add(dot);
    }
    dotGeo.dispose();

    // 6. Grounded River Pebbles & Understory Grass Tufts (Strictly Clamped Inside Plinth)
    const pebbleGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.64, scaleZ: 1.05 });
    for (const [pbi, px, pz, ps, pyaw] of [
        [1, 0.54 * S, 0.36 * S, 1.05, 0.4],
        [2, -0.48 * S, -0.42 * S, 0.88, 1.7],
        [3, 0.34 * S, -0.56 * S, 0.74, 2.5],
        [4, -0.60 * S, 0.18 * S, 0.68, 0.9]
    ]) {
        const peb = makeMesh(`clover_pebble_${pbi}`, pebbleGeo, matPebble);
        peb.position.set(px, L.plinthTopY + 0.03 * S, pz);
        peb.scale.setScalar(ps);
        peb.rotation.y = pyaw;
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    for (const [gi, gx, gz, gyaw] of [
        [1, 0.42 * S, 0.52 * S, 0.3],
        [2, -0.52 * S, 0.40 * S, 1.4],
        [3, -0.24 * S, -0.58 * S, 2.6],
        [4, 0.58 * S, -0.22 * S, 4.1]
    ]) {
        const tuft = makeGroundFoliageClump(`clover_grass_tuft_${gi}`, matGrassTuft, {
            blades: 5, width: 0.24 * S, height: 0.30 * S, tiltDeg: 24
        });
        tuft.position.set(gx, L.plinthTopY - 0.01 * S, gz);
        tuft.rotation.y = gyaw;
        baseGroup.add(tuft);
    }

    // 7. Conditional Structure: Glowing Morning Dew Drops, Baby Clover Sprouts & Fairy Toadstools
    if (hasDewAndSprouts) {
        const dewGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05 });
        const dewCoreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
        for (let di = 0; di < numLeaves; di++) {
            const dx = (di % 2 === 0 ? -0.18 : 0.16) * lw;
            const dz = (di % 2 === 0 ? 0.66 : 0.44) * ll;
            const dewScale = di === 0 ? 1.12 : (0.78 + (di % 2) * 0.18);
            const dew = makeMesh(`clover_dew_${di + 1}`, dewGeo, matDew, false);
            dew.position.set(dx, L.leafThick * 0.44 + 0.048 * S * dewScale, dz);
            dew.scale.setScalar(dewScale);
            const dewCore = makeMesh(`clover_dew_core_${di + 1}`, dewCoreGeo, matGlow, false);
            dewCore.position.set(dx, L.leafThick * 0.44 + 0.044 * S * dewScale, dz);
            dewCore.scale.setScalar(dewScale);
            leafletGroups[di].add(dew, dewCore);
        }
        dewGeo.dispose();
        dewCoreGeo.dispose();

        // Bioluminescent Fairy Toadstool Cluster in the sheltered understory
        const shroomStemGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.042 * S, 0.12 * S], [0.036 * S, 0.24 * S], [0, 0.25 * S]
        ], lodSeg(10, 8));
        const shroomCapGeo = makeLatheProfile([
            [0, 0.01 * S], [0.145 * S, 0.01 * S], [0.155 * S, 0.05 * S],
            [0.115 * S, 0.115 * S], [0.055 * S, 0.145 * S], [0, 0.152 * S]
        ], lodSeg(12, 8));
        const shroomGillGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.45, scaleZ: 1.2 });

        for (const [mi, mx, mz, mScale, mTilt] of [
            [1, 0.36 * S, 0.14 * S, 1.15, 0.12],
            [2, 0.54 * S, 0.02 * S, 0.82, -0.16],
            [3, 0.24 * S, -0.10 * S, 0.68, 0.18]
        ]) {
            const sGroup = makeGroup(`clover_shroom_${mi}_group`);
            sGroup.position.set(mx, L.plinthTopY - 0.02 * S, mz);
            sGroup.scale.setScalar(mScale);
            sGroup.rotation.z = mTilt;
            baseGroup.add(sGroup);

            const st = makeMesh(`clover_shroom_stem_${mi}`, shroomStemGeo, matCream);
            const cp = markNamedPart(makeMesh(`clover_shroom_cap_${mi}`, shroomCapGeo, matShroomCap));
            cp.position.set(0, 0.21 * S, 0);
            const gl = makeMesh(`clover_shroom_glow_${mi}`, shroomGillGeo, matGlow, false);
            gl.position.set(0, 0.215 * S, 0);
            sGroup.add(st, cp, gl);
        }
        shroomStemGeo.dispose();
        shroomCapGeo.dispose();
        shroomGillGeo.dispose();

        // Baby Clover Sprouts on the mossy plinth
        const miniLeafGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.1, scaleY: 0.32, scaleZ: 1.25 });
        for (const [spi, spx, spz, spH] of [
            [1, -0.32 * S, 0.46 * S, 0.42 * S],
            [2, -0.12 * S, -0.44 * S, 0.34 * S]
        ]) {
            const spStem = makeMesh(
                `clover_sprout_stem_${spi}`,
                makeTaperedTube([[spx, L.plinthTopY - 0.02 * S, spz], [spx * 1.06, L.plinthTopY + spH, spz * 1.04]], [0.026 * S, 0.018 * S], 6, 6),
                matStem
            );
            baseGroup.add(spStem);
            for (let k = 0; k < 3; k++) {
                const ka = (k / 3) * Math.PI * 2 + spi * 0.6;
                const ml = makeMesh(`clover_sprout_leaf_${spi}_${k + 1}`, miniLeafGeo, matLeaf);
                ml.position.set(spx * 1.06 + Math.cos(ka) * 0.085 * S, L.plinthTopY + spH + 0.01 * S, spz * 1.04 + Math.sin(ka) * 0.085 * S);
                ml.rotation.y = -ka + Math.PI * 0.5;
                ml.rotation.x = 0.22;
                baseGroup.add(ml);
            }
        }
        miniLeafGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.62], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [canopyAnchor[0], L.canopyY + 0.14 * S, canopyAnchor[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_clover_base_stem', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_clover_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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
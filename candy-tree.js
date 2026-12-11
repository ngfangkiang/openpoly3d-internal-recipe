// Asset: candy_tree | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Vinyl-chibi swirl candy tree on wafer plinth with branching trunk, cloud-puff canopy & lollipop blooms.

export const meta = {
    id: 'candy_tree',
    name: 'Swirl Candy Tree',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_tree', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'candy', 'fairytale', 'nature', 'lollipop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_mint', options: ['strawberry_mint', 'caramel_berry', 'frost_cotton'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCandyOrnaments: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Mint Hero', values: { colorway: 'strawberry_mint', accentColor: '', trunkHeight: 2.6, canopyTiers: 3, hasCandyOrnaments: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sugar Sapling', values: { colorway: 'strawberry_mint', accentColor: '', trunkHeight: 2.0, canopyTiers: 2, hasCandyOrnaments: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caramel Canopy', values: { colorway: 'caramel_berry', accentColor: '', trunkHeight: 3.4, canopyTiers: 4, hasCandyOrnaments: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Frost Lantern', values: { colorway: 'frost_cotton', accentColor: '#00E5FF', trunkHeight: 2.8, canopyTiers: 3, hasCandyOrnaments: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Berry Tree', values: { colorway: 'caramel_berry', accentColor: '#FF9E2C', trunkHeight: 3.0, canopyTiers: 4, hasCandyOrnaments: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_streetlamp', 'gumdrop_bush_cluster', 'candy_cane_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, seed,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeBranchingTree, makeStrutBetween, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_mint', 'caramel_berry', 'frost_cotton'], 'strawberry_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.0, 3.4, 2.6);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasCandyOrnaments = options.hasCandyOrnaments !== undefined ? Boolean(options.hasCandyOrnaments) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasCandyOrnaments, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_mint: {
            wafer: '#D6A46E', frosting: '#FFF4E8', trunk: '#8A5432',
            canopyA: '#F488A8', canopyB: '#7AD9C0', glaze: '#E5446D',
            sprinkleA: '#FFD166', sprinkleB: '#6EC8FF', glow: '#FF9E2C'
        },
        caramel_berry: {
            wafer: '#C58D54', frosting: '#FBEBD6', trunk: '#6E3E22',
            canopyA: '#A563C8', canopyB: '#F29F67', glaze: '#D93B58',
            sprinkleA: '#FFE066', sprinkleB: '#7CE0A3', glow: '#FFB830'
        },
        frost_cotton: {
            wafer: '#C7B8A8', frosting: '#EEF7FF', trunk: '#6D6584',
            canopyA: '#78C6F2', canopyB: '#E2A6F2', glaze: '#FF5C8D',
            sprinkleA: '#FFF3B0', sprinkleB: '#80F2E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        canopyTiers,
        rPlinthBot: 1.56 * S,
        rPlinthTop: 1.44 * S,
        plinthH: 0.28 * S,
        icingRimH: 0.09 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.30 * S,
        rCanopyMain: 0.82 * S,
        rCanopyUpper: 0.64 * S,
        rCrown: 0.48 * S,
        rLolli: 0.34 * S,
        lolliThick: 0.08 * S,
        rGumdrop: 0.17 * S,
        rLantern: 0.16 * S,
        lanternH: 0.32 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', { color: pal.wafer, roughness: 0.88, metalness: 0.02, weathering: 'none' });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.44, metalness: 0.03 });
    const matTrunk = makeMat('mat_candy_trunk', 'wood_natural', { color: pal.trunk, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'none' });
    const matCanopyA = makeMat('mat_candy_canopy_a', 'primary_surface', { color: pal.canopyA, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matCanopyB = makeMat('mat_candy_canopy_b', 'secondary_trim', { color: pal.canopyB, roughness: 0.42, metalness: 0.04, aoMode: 'warm' });
    const matGlaze = makeMat('mat_candy_glaze', 'cloth_accent', { color: pal.glaze, roughness: 0.16, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.14 });
    const matSprinkleA = makeMat('mat_candy_sprinkle_a', 'cloth_accent', { color: pal.sprinkleA, roughness: 0.22, metalness: 0.06 });
    const matSprinkleB = makeMat('mat_candy_sprinkle_b', 'cloth_accent', { color: pal.sprinkleB, roughness: 0.22, metalness: 0.06 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_candy_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSwirlDecal = makeCanvasDecal('mat_candy_swirl_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        ctx2d.fillStyle = pal.frosting;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.glaze;
        ctx2d.lineWidth = w * 0.085;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = 0; i <= 90; i++) {
            const t = i / 90;
            const ang = t * Math.PI * 6.5;
            const rad = t * rMax * 0.88;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = pal.sprinkleA;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.18, metalness: 0.06, clipCircle: true });

    const matSignDecal = makeCanvasDecal('mat_candy_sign_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trunk, primaryColor: pal.frosting, accentColor: pal.glaze
        });
        ctx2d.fillStyle = pal.frosting;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUGAR', w * 0.5, h * 0.38, w * 0.72);
        ctx2d.fillStyle = pal.sprinkleA;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.fillText('WOODS', w * 0.5, h * 0.64, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_trunk) matByName.mat_candy_trunk.color.set(p.trunk);
        if (matByName.mat_candy_canopy_a) matByName.mat_candy_canopy_a.color.set(p.canopyA);
        if (matByName.mat_candy_canopy_b) matByName.mat_candy_canopy_b.color.set(p.canopyB);
        if (matByName.mat_candy_glaze) matByName.mat_candy_glaze.color.set(p.glaze);
        if (matByName.mat_candy_sprinkle_a) matByName.mat_candy_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_candy_sprinkle_b) matByName.mat_candy_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_candy_lantern_glow) {
            matByName.mat_candy_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_candy_lantern_glow, g, 1.55);
        }
    });

    // 1. Wafer Diorama Plinth & Frosting Meadow Cap
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 0.92, 0],
        [L.rPlinthBot, 0.04 * S],
        [L.rPlinthBot * 0.98, L.plinthH * 0.55],
        [L.rPlinthTop, L.plinthH - 0.02 * S],
        [L.rPlinthTop * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('candy_wafer_plinth', plinthGeo, matWafer));
    animGroup.add(plinthMesh);

    const icingCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinthTop * 0.94, L.plinthH - 0.02 * S],
        [L.rPlinthTop + 0.03 * S, L.plinthH + 0.01 * S],
        [L.rPlinthTop * 0.96, L.plinthH + L.icingRimH * 0.72],
        [L.rPlinthTop * 0.84, L.plinthH + L.icingRimH],
        [0, L.plinthH + L.icingRimH + 0.02 * S]
    ], 24);
    const icingCapMesh = markNamedPart(makeMesh('candy_frosting_cap', icingCapGeo, matFrosting));
    animGroup.add(icingCapMesh);

    const plinthTopY = L.plinthH + L.icingRimH;

    // 2. Branching Caramel Trunk (1.65x Root Flare) + Helical Peppermint Swirl Ribbon
    const trunkBaseY = plinthTopY - 0.03 * S;
    const tree = makeBranchingTree('candy_tree_trunk', matTrunk, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed
    });
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const ribbonY0 = L.trunkH * 0.14;
    const ribbonY1 = L.trunkH * 0.68;
    const stripeGeo = wrapRibbonOnSurface(
        (_y, t) => L.rTrunkBase * (1.08 - 0.38 * t),
        ribbonY0,
        ribbonY1,
        { turns: 2.4, samples: 44, thickness: 0.032 * S, width: 0.095 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap' }
    );
    const stripeMesh = markNamedPart(makeMesh('candy_trunk_swirl_ribbon', stripeGeo, matGlaze));
    tree.group.add(stripeMesh);

    // 3. Layered Cloud-Puff Vinyl Canopies (Mounted on Branch Tips + Upper Tiers)
    const canopyGroup = makeGroup('candy_canopy_group');
    canopyGroup.position.set(0, trunkBaseY, 0);
    animGroup.add(canopyGroup);

    const cCenter = tree.canopyCenter;
    const puffRecords = [];
    const primaryTips = tree.branchTips.slice(0, 6);
    for (let i = 0; i < primaryTips.length; i++) {
        const tip = primaryTips[i];
        const rPuff = L.rCanopyMain * (0.86 + (i % 3) * 0.10);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.2,
            scaleX: 1.18, scaleY: 0.84, scaleZ: 1.14, seed: seed + i * 17
        });
        const puffMat = i % 2 === 0 ? matCanopyA : matCanopyB;
        const puff = makeMesh(`canopy_puff_t1_${i + 1}`, puffGeo, puffMat);
        const px = tip.pos[0] * 0.92;
        const py = tip.pos[1] + rPuff * 0.16;
        const pz = tip.pos[2] * 0.92;
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        canopyGroup.add(puff);
        puffRecords.push({ x: px, y: py, z: pz, r: rPuff });
    }

    // Core central puff bridging branch tips seamlessly
    const corePuffGeo = makeSmoothBlob(L.rCanopyMain * 1.04, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.0,
        scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15, seed: seed + 101
    });
    const corePuff = markNamedPart(makeMesh('canopy_puff_core', corePuffGeo, matCanopyA));
    corePuff.position.set(cCenter[0], cCenter[1] + 0.12 * S, cCenter[2]);
    canopyGroup.add(corePuff);
    puffRecords.push({ x: cCenter[0], y: cCenter[1] + 0.12 * S, z: cCenter[2], r: L.rCanopyMain * 1.04 });

    let topCrownY = cCenter[1] + L.rCanopyMain * 0.86;
    if (L.canopyTiers >= 2) {
        const tier2Count = 4;
        const tier2Y = cCenter[1] + L.rCanopyMain * 0.62;
        const tier2Ring = L.rCanopyMain * 0.68;
        for (let i = 0; i < tier2Count; i++) {
            const ang = (i / tier2Count) * Math.PI * 2 + 0.42;
            const rP = L.rCanopyUpper * (0.90 + (i % 2) * 0.12);
            const pGeo = makeSmoothBlob(rP, {
                wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.3,
                scaleX: 1.14, scaleY: 0.84, scaleZ: 1.12, seed: seed + 200 + i * 13
            });
            const pMesh = makeMesh(`canopy_puff_t2_${i + 1}`, pGeo, i % 2 === 0 ? matCanopyB : matCanopyA);
            const px = cCenter[0] + Math.cos(ang) * tier2Ring;
            const pz = cCenter[2] + Math.sin(ang) * tier2Ring;
            pMesh.position.set(px, tier2Y, pz);
            canopyGroup.add(pMesh);
            puffRecords.push({ x: px, y: tier2Y, z: pz, r: rP });
        }
        topCrownY = tier2Y + L.rCanopyUpper * 0.72;
    }

    if (L.canopyTiers >= 3) {
        const tier3Y = topCrownY + 0.04 * S;
        const tier3Geo = makeSmoothBlob(L.rCrown * 1.12, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.4,
            scaleX: 1.12, scaleY: 0.86, scaleZ: 1.12, seed: seed + 303
        });
        const tier3Mesh = markNamedPart(makeMesh('canopy_puff_t3_crown', tier3Geo, matCanopyA));
        tier3Mesh.position.set(cCenter[0], tier3Y, cCenter[2]);
        canopyGroup.add(tier3Mesh);
        puffRecords.push({ x: cCenter[0], y: tier3Y, z: cCenter[2], r: L.rCrown * 1.12 });
        topCrownY = tier3Y + L.rCrown * 0.82;
    }

    if (L.canopyTiers >= 4) {
        const tier4Y = topCrownY + 0.02 * S;
        const tier4Geo = makeSmoothBlob(L.rCrown * 0.80, {
            wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.5,
            scaleX: 1.06, scaleY: 0.90, scaleZ: 1.06, seed: seed + 404
        });
        const tier4Mesh = makeMesh('canopy_puff_t4_peak', tier4Geo, matCanopyB);
        tier4Mesh.position.set(cCenter[0], tier4Y, cCenter[2]);
        canopyGroup.add(tier4Mesh);
        topCrownY = tier4Y + L.rCrown * 0.64;
    }

    // Whipped Cream Swirl Peak & Glossy Glaze Berry Finial
    const creamPeakGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.36 * S, 0.08 * S],
        [0.24 * S, 0.16 * S],
        [0.26 * S, 0.24 * S],
        [0.14 * S, 0.34 * S],
        [0.05 * S, 0.44 * S],
        [0, 0.48 * S]
    ], 18);
    const creamPeak = markNamedPart(makeMesh('canopy_whipped_crown', creamPeakGeo, matFrosting));
    creamPeak.position.set(cCenter[0], topCrownY - 0.10 * S, cCenter[2]);
    canopyGroup.add(creamPeak);

    const cherryGeo = makeSmoothBlob(0.15 * S, { wSeg: 12, hSeg: 9, amp: 0.04, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.05, seed: seed + 511 });
    const cherryMesh = markNamedPart(makeMesh('canopy_cherry_finial', cherryGeo, matGlaze));
    cherryMesh.position.set(cCenter[0] + 0.04 * S, topCrownY + 0.38 * S, cCenter[2] + 0.03 * S);
    canopyGroup.add(cherryMesh);

    const treeTopWorldY = trunkBaseY + topCrownY + 0.52 * S;

    // Sugar Sprinkle Beads distributed around all 360 deg of canopy for 4-view polish
    const sprinkleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.075 * S, 0.032 * S, 2, 2.4));
    for (let si = 0; si < 10; si++) {
        const rec = puffRecords[si % puffRecords.length];
        const ang = (si / 10) * Math.PI * 2 + 0.3;
        const elev = 0.25 + (si % 3) * 0.24;
        const spMat = si % 3 === 0 ? matGlaze : (si % 2 === 0 ? matSprinkleA : matSprinkleB);
        const sp = makeMesh(`canopy_sprinkle_${si + 1}`, sprinkleGeo, spMat);
        sp.position.set(
            rec.x + Math.cos(ang) * rec.r * 0.96,
            rec.y + Math.sin(elev) * rec.r * 0.62,
            rec.z + Math.sin(ang) * rec.r * 0.96
        );
        sp.rotation.set(rand() * Math.PI, ang + 0.6, rand() * Math.PI);
        canopyGroup.add(sp);
    }
    sprinkleGeo.dispose();

    // 4. Hero Asymmetric Candy Ornaments (Swirl Lollipops, Candy-Cane Hook & Sugar Lantern, Plinth Gumdrops)
    if (hasCandyOrnaments) {
        // 4A. Three Giant Swirl Lollipop Blooms embedded into canopy
        const discPts = [];
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            discPts.push([Math.cos(a) * L.rLolli, Math.sin(a) * L.rLolli]);
        }
        const lolliDiscGeo = makeBeveledExtrude(discPts, L.lolliThick, 0.018 * S, { axis: 'z', bevelSegments: 2 });
        const lolliSlots = [
            { idx: 1, pos: [cCenter[0] + L.rCanopyMain * 0.98, cCenter[1] + 0.34 * S, cCenter[2] + 0.56 * S], rotY: 0.42, tiltZ: -0.28 },
            { idx: 2, pos: [cCenter[0] - L.rCanopyMain * 0.92, cCenter[1] + 0.58 * S, cCenter[2] + 0.38 * S], rotY: -0.52, tiltZ: 0.26 },
            { idx: 3, pos: [cCenter[0] - 0.22 * S, cCenter[1] + 0.48 * S, cCenter[2] - L.rCanopyMain * 1.02], rotY: Math.PI + 0.25, tiltZ: 0.18 }
        ];
        for (const slot of lolliSlots) {
            const lGrp = makeGroup(`lollipop_bloom_${slot.idx}`);
            lGrp.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
            lGrp.rotation.set(0, slot.rotY, slot.tiltZ);
            const stick = makeMesh(`lollipop_stick_${slot.idx}`, makeTaperedTube([[0, -0.44 * S, 0], [0, 0.04 * S, 0]], [0.032 * S, 0.028 * S], 6, 8), matFrosting);
            const disc = makeMesh(`lollipop_disc_${slot.idx}`, lolliDiscGeo, matFrosting);
            disc.position.set(0, L.rLolli * 0.88, 0);
            lGrp.add(stick, disc);
            canopyGroup.add(lGrp);

            const decalDia = L.rLolli * 1.72;
            mountSurfaceDecal(`lollipop_swirl_f_${slot.idx}`, disc, matSwirlDecal, [decalDia, decalDia], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: lGrp });
            mountSurfaceDecal(`lollipop_swirl_b_${slot.idx}`, disc, matSwirlDecal, [decalDia, decalDia], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: lGrp });
        }
        lolliDiscGeo.dispose();

        // 4B. Hero Asymmetric Candy-Cane Bough & Hanging Sugar Lantern (+X/+Z side)
        const hookY = trunkBaseY + L.trunkH * 0.56;
        const hookPts = [
            [0.06 * S, hookY, 0.02 * S],
            [0.44 * S, hookY + 0.18 * S, 0.22 * S],
            [0.78 * S, hookY + 0.34 * S, 0.38 * S],
            [0.92 * S, hookY + 0.28 * S, 0.44 * S],
            [0.94 * S, hookY + 0.12 * S, 0.44 * S]
        ];
        const caneHook = markNamedPart(makeMesh('candy_cane_bough', makeTaperedTube(hookPts, [0.072 * S, 0.062 * S, 0.054 * S, 0.048 * S, 0.042 * S], 18, 10), matFrosting));
        animGroup.add(caneHook);

        const claspGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.05 * S], [0, 0.05 * S]], 12);
        const caneClasp = makeMesh('candy_cane_clasp', claspGeo, matBrass);
        caneClasp.position.set(0.94 * S, hookY + 0.08 * S, 0.44 * S);
        animGroup.add(caneClasp);

        const lantX = 0.94 * S, lantZ = 0.44 * S;
        const lantTopY = hookY - 0.12 * S;
        makeStrutBetween('sugar_lantern_chain', [lantX, hookY + 0.12 * S, lantZ], [lantX, lantTopY + 0.04 * S, lantZ], 0.015 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lantCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.08 * S],
            [L.rLantern * 0.36, 0.14 * S], [0, 0.16 * S]
        ], 8);
        const lantCap = markNamedPart(makeMesh('sugar_lantern_cap', lantCapGeo, matBrass));
        lantCap.position.set(lantX, lantTopY - 0.08 * S, lantZ);
        animGroup.add(lantCap);

        const lantCoreGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.84, L.lanternH * 0.5],
            [L.rLantern * 0.68, L.lanternH], [0, L.lanternH]
        ], 8);
        const lantCore = markNamedPart(makeMesh('sugar_lantern_core', lantCoreGeo, matGlow, false));
        lantCore.position.set(lantX, lantTopY - 0.08 * S - L.lanternH, lantZ);
        animGroup.add(lantCore);

        const lantBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.42, 0], [L.rLantern * 1.05, 0.06 * S], [0, 0.08 * S]
        ], 8);
        const lantBase = makeMesh('sugar_lantern_base', lantBaseGeo, matBrass);
        lantBase.position.set(lantX, lantTopY - 0.14 * S - L.lanternH, lantZ);
        animGroup.add(lantBase);

        for (let ri = 0; ri < 4; ri++) {
            const ra = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rx = lantX + Math.cos(ra) * L.rLantern * 0.90;
            const rz = lantZ + Math.sin(ra) * L.rLantern * 0.90;
            makeStrutBetween(`sugar_lantern_rib_${ri + 1}`, [rx, lantTopY - 0.07 * S, rz], [rx, lantTopY - 0.09 * S - L.lanternH, rz], 0.013 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        // 4C. Grounded Faceted Gumdrops & Fairy Signpost (Strictly Clamped inside Plinth Footprint)
        const gumGeoRaw = makeLatheProfile([
            [0, 0], [L.rGumdrop, 0], [L.rGumdrop * 0.96, L.rGumdrop * 0.55],
            [L.rGumdrop * 0.66, L.rGumdrop * 1.08], [0, L.rGumdrop * 1.24]
        ], 7);
        const gumGeo = bakeConvexEdgeHighlight(makeFaceted(gumGeoRaw));
        const gumSpecs = [
            { x: -0.78 * S, z: 0.66 * S, sc: 1.05, mat: matGlaze },
            { x: -0.96 * S, z: 0.34 * S, sc: 0.78, mat: matSprinkleA },
            { x: 0.84 * S, z: -0.58 * S, sc: 0.96, mat: matCanopyB },
            { x: -0.58 * S, z: -0.82 * S, sc: 0.86, mat: matSprinkleB },
            { x: 0.62 * S, z: 0.86 * S, sc: 0.82, mat: matCanopyA }
        ];
        for (let gi = 0; gi < gumSpecs.length; gi++) {
            const gs = gumSpecs[gi];
            const gm = makeMesh(`plinth_gumdrop_${gi + 1}`, gumGeo, gs.mat);
            gm.position.set(gs.x, plinthTopY - 0.015 * S, gs.z);
            gm.scale.set(gs.sc, gs.sc, gs.sc);
            gm.rotation.y = gi * 1.1;
            animGroup.add(gm);
        }
        gumGeo.dispose();

        // Miniature Candy-Kingdom Signpost on Front-Left Plinth
        const signX = -0.68 * S, signZ = 0.88 * S;
        const signPost = makeMesh('candy_sign_post', makeRoundedBox(0.085 * S, 0.78 * S, 0.085 * S, 0.02 * S, 2, 2.5), matTrunk);
        signPost.position.set(signX, plinthTopY + 0.36 * S, signZ);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('candy_sign_board', makeRoundedBox(0.54 * S, 0.34 * S, 0.075 * S, 0.022 * S, 2, 2.5), matWafer));
        signBoard.position.set(signX + 0.04 * S, plinthTopY + 0.62 * S, signZ + 0.055 * S);
        signBoard.rotation.y = 0.22;
        animGroup.add(signBoard);
        mountSurfaceDecal('candy_sign_plaque', signBoard, matSignDecal, [0.44 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 5. Pastel Frosting Understory Tufts (Always Present for Grounded Diorama Base)
    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.72, scaleZ: 1.18, seed: seed + 701 });
    for (let ti = 0; ti < 4; ti++) {
        const ang = (ti / 4) * Math.PI * 2 + 0.65;
        const rDist = L.rTrunkBase * 1.85;
        const tuft = makeMesh(`plinth_frosting_tuft_${ti + 1}`, tuftGeo, ti % 2 === 0 ? matCanopyB : matCanopyA);
        tuft.position.set(Math.cos(ang) * rDist, plinthTopY + 0.06 * S, Math.sin(ang) * rDist);
        tuft.rotation.y = ang;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.rPlinthTop * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [cCenter[0], treeTopWorldY, cCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_candy_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.group, { name: 'col_candy_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_candy_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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
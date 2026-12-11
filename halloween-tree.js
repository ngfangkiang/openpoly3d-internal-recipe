// Asset: halloween_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi gnarled Halloween diorama tree with flared roots, cloud-puff autumn canopy,
// hanging wrought-iron lantern, carved jack-o'-lantern cluster, and mossy gravestone.

export const meta = {
    id: 'halloween_tree',
    name: 'Spooky Halloween Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_tree', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'halloween', 'spooky', 'autumn', 'pumpkin', 'lantern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_ember', options: ['autumn_ember', 'moonlit_plum', 'witching_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.3 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasLanternAndPumpkins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Ember Tree', values: { colorway: 'autumn_ember', accentColor: '', trunkHeight: 4.4, canopySpread: 1.0, hasLanternAndPumpkins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Spooky Sapling', values: { colorway: 'autumn_ember', accentColor: '', trunkHeight: 3.6, canopySpread: 0.8, hasLanternAndPumpkins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Haunt Oak', values: { colorway: 'moonlit_plum', accentColor: '', trunkHeight: 5.4, canopySpread: 1.25, hasLanternAndPumpkins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Haunt', values: { colorway: 'moonlit_plum', accentColor: '#FF8C1A', trunkHeight: 4.7, canopySpread: 1.05, hasLanternAndPumpkins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Witching Moss Willow', values: { colorway: 'witching_moss', accentColor: '#7CFF4F', trunkHeight: 5.0, canopySpread: 0.85, hasLanternAndPumpkins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_jack_o_lantern', 'gothic_iron_fence_2m', 'haunted_manor_gate', 'spooky_gravestone_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_ember', 'moonlit_plum', 'witching_moss'], 'autumn_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 5.4, 4.4);
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const hasLanternAndPumpkins = options.hasLanternAndPumpkins !== undefined ? Boolean(options.hasLanternAndPumpkins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopySpread, hasLanternAndPumpkins, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_ember: {
            bark: '#4A362C', stone: '#686D78', turf: '#5E6B38',
            canopyMain: '#C84B28', canopyAlt: '#E07B24', pumpkin: '#E86A1C',
            mushroom: '#C93B4B', grassBase: '#4D5C2B', grassTip: '#A98A32', glow: '#FF9E2C'
        },
        moonlit_plum: {
            bark: '#3B3144', stone: '#5F6475', turf: '#3E4859',
            canopyMain: '#5C3778', canopyAlt: '#8B4A9E', pumpkin: '#E36B20',
            mushroom: '#9C4CE0', grassBase: '#333C4D', grassTip: '#7B69A8', glow: '#FF8C1A'
        },
        witching_moss: {
            bark: '#3F3A32', stone: '#636B68', turf: '#3F5D3A',
            canopyMain: '#2E6642', canopyAlt: '#5B8C3B', pumpkin: '#D9641E',
            mushroom: '#5CE07A', grassBase: '#2F4D2D', grassTip: '#76B554', glow: '#7CFF4F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.85 * S,
        plinthH: 0.24 * S,
        turfH: 0.08 * S,
        trunkH: trunkHeight * S,
        rBase: 0.42 * S,
        spread: canopySpread,
        rCrown: 1.08 * canopySpread * S,
        rPumpkin: 0.28 * S,
        rLantern: 0.16 * S,
        lanternH: 0.34 * S
    });

    const matBark = makeMat('mat_tree_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matStone = makeMat('mat_tree_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matTurf = makeMat('mat_tree_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matCanopyMain = makeMat('mat_tree_canopy_main', 'primary_surface', { color: pal.canopyMain, roughness: 0.72, metalness: 0.02 });
    const matCanopyAlt = makeMat('mat_tree_canopy_alt', 'secondary_trim', { color: pal.canopyAlt, roughness: 0.66, metalness: 0.03 });
    const matPumpkin = makeMat('mat_tree_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.44, metalness: 0.04 });
    const matStem = makeMat('mat_tree_stem', 'wood_natural', { color: '#3E5C2E', roughness: 0.76, metalness: 0.02 });
    const matMushroom = makeMat('mat_tree_mushroom', 'cloth_accent', { color: pal.mushroom, roughness: 0.48, metalness: 0.04 });
    const matCream = makeMat('mat_tree_cream', 'secondary_trim', { color: '#EFE5D4', roughness: 0.74, metalness: 0.02 });
    const matIron = makeMat('mat_tree_iron', 'metal_hardware', { color: '#343A44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matHollow = makeMat('mat_tree_hollow', 'stone_mineral', { color: '#1F1820', roughness: 0.92, metalness: 0.01 });
    const matGlow = makeMat('mat_tree_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 17, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrassCard = makeMat('mat_tree_grass_card', 'primary_surface', {
        map: grassTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.01,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const graveDecalMat = makeCanvasDecal('mat_gravestone_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B3F4A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3B3F4A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.44, h * 0.40, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.stone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.53, h * 0.37, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2E323B';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OCT 31', w * 0.5, h * 0.79, w * 0.80);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_turf) matByName.mat_tree_turf.color.set(p.turf);
        if (matByName.mat_tree_canopy_main) matByName.mat_tree_canopy_main.color.set(p.canopyMain);
        if (matByName.mat_tree_canopy_alt) matByName.mat_tree_canopy_alt.color.set(p.canopyAlt);
        if (matByName.mat_tree_pumpkin) matByName.mat_tree_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_tree_mushroom) matByName.mat_tree_mushroom.color.set(p.mushroom);
        if (matByName.mat_tree_glow) {
            matByName.mat_tree_glow.color.set(g);
            setDayEmissive(matByName.mat_tree_glow, g, 0.30);
            setNightEmissive(matByName.mat_tree_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Plinth & Cobble Rim
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.97, L.plinthH * 0.92],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 16);
    const plinthBase = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
    animGroup.add(plinthBase);

    const turfGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.89, 0],
        [L.rPlinth * 0.90, L.turfH * 0.55],
        [L.rPlinth * 0.84, L.turfH],
        [0, L.turfH + 0.03 * S]
    ], 16);
    const plinthTurf = markNamedPart(makeMesh('plinth_turf_cap', turfGeo, matTurf));
    plinthTurf.position.y = L.plinthH - 0.01 * S;
    animGroup.add(plinthTurf);

    const groundY = L.plinthH + L.turfH - 0.01 * S;
    const cobbleGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rCob = L.rPlinth * 0.78;
        const cob = makeMesh(`plinth_cobble_${i + 1}`, cobbleGeo, matStone);
        cob.position.set(Math.cos(ang) * rCob, groundY + 0.02 * S, Math.sin(ang) * rCob);
        cob.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(cob);
    }
    cobbleGeo.dispose();

    // 2. Gnarled Branching Trunk & Flared Roots
    const tree = makeBranchingTree('halloween_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.08,
        seed: 42
    });
    tree.group.position.set(0, groundY - 0.06 * S, 0);
    markNamedPart(tree.group);
    animGroup.add(tree.group);

    // Sculpted Spooky Tree Hollow + Glowing Eyes on Front (+Z) Trunk
    const hollowY = groundY + L.trunkH * 0.32;
    const rTrunkAtHollow = L.rBase * 0.86;
    const hollowRingGeo = makeLatheProfile([
        [0.14 * S, -0.06 * S],
        [0.24 * S, -0.05 * S],
        [0.26 * S, 0.04 * S],
        [0.19 * S, 0.09 * S],
        [0.14 * S, 0.05 * S],
        [0.14 * S, -0.06 * S]
    ], 14, [0.92, 1.0, 1.18]);
    const hollowRing = markNamedPart(makeMesh('trunk_hollow_rim', hollowRingGeo, matBark));
    hollowRing.position.set(0, hollowY, rTrunkAtHollow * 0.88);
    hollowRing.rotation.x = Math.PI * 0.5;
    animGroup.add(hollowRing);

    const hollowBack = makeMesh('trunk_hollow_cavity', makeRoundedBox(0.28 * S, 0.34 * S, 0.12 * S, 0.04 * S, 2, 2.4), matHollow, false);
    hollowBack.position.set(0, hollowY, rTrunkAtHollow * 0.85);
    animGroup.add(hollowBack);

    const eyeGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.65, seed: 5 });
    for (const [ei, sx] of [[-1, -1], [1, 1]].entries()) {
        const eye = makeMesh(`trunk_hollow_eye_${ei === 0 ? 'r' : 'l'}`, eyeGeo, matGlow, false);
        eye.position.set(sx[0] * 0.068 * S, hollowY + 0.025 * S, rTrunkAtHollow * 0.85 + 0.065 * S);
        eye.rotation.z = sx[0] * -0.24;
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // 3. Layered Vinyl-Chibi Cloud-Puff Canopy + Crooked Halloween Twigs
    const canopyGroup = markNamedPart(makeGroup('canopy_cluster'));
    animGroup.add(canopyGroup);

    const tips = tree.branchTips || [];
    const maxPuffs = Math.min(tips.length, 6);
    for (let i = 0; i < maxPuffs; i++) {
        const tip = tips[i];
        const rPuff = (0.76 + (i % 3) * 0.12) * L.spread * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 10, amp: 0.11, freq: 1.8,
            scaleX: 1.18, scaleY: 0.74, scaleZ: 1.14, seed: 101 + i * 13
        });
        const puffMat = i % 2 === 0 ? matCanopyMain : matCanopyAlt;
        const puff = makeMesh(`canopy_puff_${i + 1}`, puffGeo, puffMat);
        puff.position.set(
            tip.pos[0] * 0.92,
            groundY - 0.06 * S + tip.pos[1] + 0.12 * S,
            tip.pos[2] * 0.92
        );
        puff.rotation.set((rand() - 0.5) * 0.16, (i * 1.1), (rand() - 0.5) * 0.16);
        canopyGroup.add(puff);
    }

    const crownGeo = makeSmoothBlob(L.rCrown, {
        wSeg: 14, hSeg: 10, amp: 0.10, freq: 1.7,
        scaleX: 1.15, scaleY: 0.76, scaleZ: 1.12, seed: 77
    });
    const crownPuff = markNamedPart(makeMesh('canopy_crown_puff', crownGeo, matCanopyMain));
    const crownCenterY = groundY - 0.06 * S + tree.canopyCenter[1] + 0.28 * S;
    crownPuff.position.set(tree.canopyCenter[0], crownCenterY, tree.canopyCenter[2]);
    canopyGroup.add(crownPuff);

    const twigDefs = [
        { pts: [[0.55 * S, crownCenterY + 0.12 * S, 0.45 * S], [1.18 * L.spread * S, crownCenterY + 0.42 * S, 0.78 * L.spread * S], [1.42 * L.spread * S, crownCenterY + 0.86 * S, 0.88 * L.spread * S]] },
        { pts: [[-0.62 * S, crownCenterY + 0.05 * S, -0.35 * S], [-1.22 * L.spread * S, crownCenterY + 0.36 * S, -0.68 * L.spread * S], [-1.46 * L.spread * S, crownCenterY + 0.72 * S, -0.82 * L.spread * S]] },
        { pts: [[0.18 * S, crownCenterY + 0.25 * S, -0.58 * S], [0.42 * L.spread * S, crownCenterY + 0.68 * S, -1.06 * L.spread * S], [0.52 * L.spread * S, crownCenterY + 1.04 * S, -1.18 * L.spread * S]] }
    ];
    for (let ti = 0; ti < twigDefs.length; ti++) {
        const twigGeo = makeTaperedTube(twigDefs[ti].pts, [0.065 * S, 0.036 * S, 0.014 * S], 10, 6);
        const twig = makeMesh(`spooky_twig_${ti + 1}`, twigGeo, matBark);
        canopyGroup.add(twig);
    }

    // 4. Understory Grass Clumps & Root Toadstools
    const grassAngles = [0.65, 2.25, 3.85, 5.35];
    for (let gi = 0; gi < grassAngles.length; gi++) {
        const ga = grassAngles[gi];
        const rG = L.rPlinth * 0.56;
        const clump = makeGroundFoliageClump(`understory_grass_${gi + 1}`, matGrassCard, {
            blades: 6, width: 0.44 * S, height: 0.36 * S, tiltDeg: 24, shadow: false
        });
        clump.position.set(Math.cos(ga) * rG, groundY - 0.02 * S, Math.sin(ga) * rG);
        clump.rotation.y = ga;
        animGroup.add(clump);
    }

    const mushStemGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.032 * S, 0.11 * S], [0.026 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const mushCapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.01 * S], [0.105 * S, 0.055 * S], [0.055 * S, 0.095 * S], [0, 0.105 * S]
    ], 12);
    const mushSpots = [
        { x: -0.68 * S, z: 0.52 * S, s: 1.0, tilt: 0.12 },
        { x: -0.84 * S, z: 0.36 * S, s: 0.72, tilt: -0.15 },
        { x: 0.74 * S, z: -0.44 * S, s: 0.88, tilt: 0.10 }
    ];
    for (let mi = 0; mi < mushSpots.length; mi++) {
        const ms = mushSpots[mi];
        const mGrp = makeGroup(`root_mushroom_${mi + 1}`);
        mGrp.position.set(ms.x, groundY - 0.01 * S, ms.z);
        mGrp.rotation.z = ms.tilt;
        const st = makeMesh(`mush_stem_${mi + 1}`, mushStemGeo, matCream);
        const cp = makeMesh(`mush_cap_${mi + 1}`, mushCapGeo, matMushroom);
        cp.position.y = 0.14 * S;
        mGrp.add(st, cp);
        mGrp.scale.setScalar(ms.s);
        animGroup.add(mGrp);
    }
    mushStemGeo.dispose();
    mushCapGeo.dispose();

    // 5. Structure Accent: Hanging Wrought-Iron Lantern, Jack-o'-Lanterns & Mossy Gravestone
    if (hasLanternAndPumpkins) {
        // 5a. Hanging Wrought-Iron Lantern Bridged to Right-Front Trunk Arm
        const armY = groundY + L.trunkH * 0.56;
        const lanternX = 0.92 * S;
        const lanternZ = 0.42 * S;
        const hookGeo = makeTaperedTube([
            [0.12 * S, armY - 0.08 * S, 0.06 * S],
            [0.52 * S, armY + 0.14 * S, 0.24 * S],
            [lanternX, armY + 0.06 * S, lanternZ]
        ], [0.068 * S, 0.044 * S, 0.026 * S], 12, 8);
        const lanternArm = markNamedPart(makeMesh('lantern_branch_arm', hookGeo, matBark));
        animGroup.add(lanternArm);

        const lanternTopY = armY - 0.34 * S;
        makeStrutBetween('lantern_iron_chain', [lanternX, armY + 0.06 * S, lanternZ], [lanternX, lanternTopY + 0.04 * S, lanternZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const lanternGrp = markNamedPart(makeGroup('hanging_iron_lantern'));
        lanternGrp.position.set(lanternX, lanternTopY, lanternZ);
        animGroup.add(lanternGrp);

        const lCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.08 * S], [0.03 * S, 0.13 * S], [0, 0.14 * S]
        ], 8);
        const lCap = makeMesh('lantern_cap', lCapGeo, matIron);
        lanternGrp.add(lCap);

        const lBaseGeo = makeLatheProfile([
            [0, -L.lanternH - 0.06 * S], [L.rLantern * 0.65, -L.lanternH - 0.04 * S],
            [L.rLantern * 1.05, -L.lanternH], [L.rLantern * 1.05, -L.lanternH + 0.04 * S], [0, -L.lanternH + 0.04 * S]
        ], 8);
        const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
        lanternGrp.add(lBase);

        const lCoreGeo = makeLatheProfile([
            [0, -L.lanternH + 0.03 * S], [L.rLantern * 0.68, -L.lanternH + 0.05 * S],
            [L.rLantern * 0.76, -L.lanternH * 0.5], [L.rLantern * 0.66, -0.02 * S], [0, 0]
        ], 10);
        const lCore = makeMesh('lantern_glow_core', lCoreGeo, matGlow, false);
        lanternGrp.add(lCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ca) * L.rLantern * 0.94;
            const cz = Math.sin(ca) * L.rLantern * 0.94;
            makeStrutBetween(`lantern_bar_${ci + 1}`, [cx, 0.01 * S, cz], [cx, -L.lanternH + 0.02 * S, cz], 0.012 * S, matIron, { parent: lanternGrp, embed: 0.015 * S });
        }

        // 5b. Carved Jack-o'-Lantern Cluster (Strictly Inside Plinth Footprint)
        const buildPumpkin = (pName, px, pz, pScale, rotY, hasFace) => {
            const pGrp = markNamedPart(makeGroup(pName));
            pGrp.position.set(px, groundY - 0.02 * S, pz);
            pGrp.rotation.y = rotY;
            const rP = L.rPumpkin * pScale;
            const pH = rP * 1.52;
            const bodyGeo = makeLatheProfile([
                [0, 0],
                [rP * 0.68, 0.02 * pH],
                [rP * 1.02, 0.36 * pH],
                [rP * 1.04, 0.62 * pH],
                [rP * 0.72, 0.94 * pH],
                [rP * 0.28, pH],
                [0, 0.94 * pH]
            ], 14);
            const body = makeMesh(`${pName}_body`, bodyGeo, matPumpkin);
            pGrp.add(body);

            const stemGeo = makeTaperedTube([
                [0, pH * 0.90, 0],
                [0.02 * rP, pH * 1.14, -0.03 * rP],
                [0.14 * rP, pH * 1.24, -0.10 * rP]
            ], [0.16 * rP, 0.11 * rP, 0.06 * rP], 8, 6);
            const stem = makeMesh(`${pName}_stem`, stemGeo, matStem);
            pGrp.add(stem);

            if (hasFace) {
                const faceEyeGeo = makeBeveledExtrude([[-0.18 * rP, -0.10 * rP], [0.18 * rP, -0.10 * rP], [0, 0.18 * rP]], 0.06 * rP, 0.01 * rP, { axis: 'z' });
                for (const sgn of [-1, 1]) {
                    const fe = makeMesh(`${pName}_eye_${sgn > 0 ? 'l' : 'r'}`, faceEyeGeo, matGlow, false);
                    fe.position.set(sgn * 0.34 * rP, pH * 0.60, rP * 0.96);
                    fe.rotation.y = sgn * 0.32;
                    pGrp.add(fe);
                }
                faceEyeGeo.dispose();

                const grinGeo = makeRoundedBox(0.76 * rP, 0.16 * rP, 0.08 * rP, 0.03 * rP, 2, 2.4);
                const grin = makeMesh(`${pName}_grin`, grinGeo, matGlow, false);
                grin.position.set(0, pH * 0.33, rP * 0.97);
                pGrp.add(grin);
            }
            animGroup.add(pGrp);
        };

        buildPumpkin('jack_o_lantern_hero', 0.68 * S, 0.94 * S, 1.05, 0.34, true);
        buildPumpkin('jack_o_lantern_small', 1.12 * S, 0.62 * S, 0.68, 0.72, false);
        buildPumpkin('jack_o_lantern_back', -0.58 * S, -0.96 * S, 0.82, -2.55, true);

        // 5c. Tilted Mossy Gothic Gravestone with 512px Carved Crest Decal
        const gravePts = [
            [-0.28 * S, 0],
            [0.28 * S, 0],
            [0.26 * S, 0.66 * S],
            [0.18 * S, 0.84 * S],
            [0, 0.92 * S],
            [-0.18 * S, 0.84 * S],
            [-0.26 * S, 0.66 * S]
        ];
        const graveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gravePts, 0.16 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const gravestone = markNamedPart(makeMesh('plinth_gravestone', graveGeo, matStone));
        gravestone.position.set(-0.92 * S, groundY - 0.04 * S, 0.66 * S);
        gravestone.rotation.set(-0.04, 0.42, 0.07);
        animGroup.add(gravestone);

        mountSurfaceDecal('gravestone_crest_decal', gravestone, graveDecalMat, [0.42 * S, 0.56 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [tree.canopyCenter[0], crownCenterY + L.rCrown * 0.74, tree.canopyCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthTurf], { name: 'col_tree_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tree.group, canopyGroup], { name: 'col_tree_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: spriggan | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Living-bark forest spirit guardian with vinyl-chibi 4.2x proportions,
// articulated antlers/hood headgear, glowing sap heart-core, and skinned vine tail.
export const meta = {
    id: 'spriggan',
    name: 'Spriggan',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'spriggan', 'forest_spirit', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'birch_blossom', 'burnt_matron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'twig_diadem', 'moss_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Oak', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Sprite', values: { colorway: 'birch_blossom', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'twig_diadem', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Matron', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Burnt Matron', values: { colorway: 'burnt_matron', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'twig_diadem', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Moss Hooded', values: { colorway: 'birch_blossom', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'moss_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gnarled_nature_staff', 'forest_spirit_wings', 'ancient_oak_shrine', 'glowing_sap_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'birch_blossom', 'burnt_matron'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'twig_diadem', 'moss_hood'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: { bark: '#6E4726', heartwood: '#C89B6E', moss: '#3B8C5A', vine: '#4A311C', leaf: '#56A846', metal: '#D4A24C', sap: '#7BFF3A', blush: '#D98A54' },
        birch_blossom: { bark: '#C7BFB2', heartwood: '#E8D2B8', moss: '#4E9A68', vine: '#5E4B3B', leaf: '#E88DA8', metal: '#D8B268', sap: '#00E5FF', blush: '#FF9E99' },
        burnt_matron: { bark: '#36302E', heartwood: '#7A5B47', moss: '#4A3A32', vine: '#262120', leaf: '#8C3B2B', metal: '#B87A3D', sap: '#FF9E2C', blush: '#C95A3B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const sapHex = resolveHex(accentColor, pal.sap);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matBark = makeMat('mat_spriggan_bark', 'wood_natural', { color: pal.bark, roughness: 0.76, metalness: 0.03, microKind: 'bark' });
    const matHeartwood = makeMat('mat_spriggan_heartwood', 'organic_skin', { color: pal.heartwood, roughness: 0.48, metalness: 0.02, microKind: 'wood' });
    const matMoss = makeMat('mat_spriggan_moss', 'cloth_accent', { color: pal.moss, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVine = makeMat('mat_spriggan_vine', 'secondary_trim', { color: pal.vine, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matLeaf = makeMat('mat_spriggan_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.54, metalness: 0.02, aoBottom: 0.72 });
    const matMetal = makeMat('mat_spriggan_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matBlush = makeMat('mat_spriggan_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.02 });
    const matSap = makeMat('mat_spriggan_sap', 'emissive_core', {
        color: sapHex, roughness: 0.12, metalness: 0.10,
        emissive: sapHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: sapHex, dayEmissiveIntensity: 0.30,
        nightEmissive: sapHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_spriggan_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#3A2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = sapHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOut * 0.62);
        ctx.lineTo(cx, cy + rOut * 0.62);
        ctx.moveTo(cx, cy - rOut * 0.15);
        ctx.lineTo(cx - rOut * 0.36, cy - rOut * 0.44);
        ctx.moveTo(cx, cy - rOut * 0.15);
        ctx.lineTo(cx + rOut * 0.36, cy - rOut * 0.44);
        ctx.moveTo(cx, cy + rOut * 0.18);
        ctx.lineTo(cx - rOut * 0.32, cy + rOut * 0.45);
        ctx.moveTo(cx, cy + rOut * 0.18);
        ctx.lineTo(cx + rOut * 0.32, cy + rOut * 0.45);
        ctx.stroke();
        ctx.fillStyle = sapHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOut * 0.62, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: sapHex, dayEmissiveIntensity: 0.18,
        nightEmissive: sapHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const g = rHex(applied.accentColor, p.sap);
        if (matByName.mat_spriggan_bark) matByName.mat_spriggan_bark.color.set(p.bark);
        if (matByName.mat_spriggan_heartwood) matByName.mat_spriggan_heartwood.color.set(p.heartwood);
        if (matByName.mat_spriggan_moss) matByName.mat_spriggan_moss.color.set(p.moss);
        if (matByName.mat_spriggan_vine) matByName.mat_spriggan_vine.color.set(p.vine);
        if (matByName.mat_spriggan_leaf) matByName.mat_spriggan_leaf.color.set(p.leaf);
        if (matByName.mat_spriggan_metal) matByName.mat_spriggan_metal.color.set(p.metal);
        if (matByName.mat_spriggan_blush) matByName.mat_spriggan_blush.color.set(p.blush);
        if (matByName.mat_spriggan_sap) {
            matByName.mat_spriggan_sap.color.set(g);
            setDayEmissive(matByName.mat_spriggan_sap, g, 0.30);
            setNightEmissive(matByName.mat_spriggan_sap, g, 1.45);
        }
        if (matByName.mat_spriggan_rune_decal) {
            setDayEmissive(matByName.mat_spriggan_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_spriggan_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Torso Layered Bark/Moss Anatomy
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matVine);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('spriggan_torso', torsoSpec.makeTorsoGeo(), matBark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.93, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('moss_tunic', tunicGeo, matMoss)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('bark_cuirass', cuirassGeo, matBark));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('vine_belt', beltGeo, matVine));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('vine_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Chest Energy Core (core_pivot)
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreRingGeo = makeLatheProfile([[0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0], [0.040 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const coreRing = makeMesh('heart_core_bezel', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const rCore = 0.030 * S;
    const coreGemGeo = makeSmoothBlob(rCore, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, seed: 11 });
    const coreGem = markNamedPart(makeMesh('heart_core_gem', coreGemGeo, matSap, false));
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Hero Asymmetry: Diagonal Vine Bandolier & Left Hip Herbal Pouch
    const strapGeo = makeTorsoConformedStrap(torsoSpec, [L.torsoW * 0.36, L.torsoH * 0.88, 0], [-L.torsoW * 0.42, 0.11 * S, 0], {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('vine_bandolier', strapGeo, matVine));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_pouch_l', pouchGeo, matVine);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0.06, 0.35, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchBudGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 1.35, seed: 17 });
    const pouchBud = makeMesh('hip_sap_bud_l', pouchBudGeo, matSap, false);
    pouchBud.position.set(pouchPos[0] + 0.022 * S, pouchPos[1] + 0.044 * S, pouchPos[2] + 0.014 * S);
    trunk.torsoPivot.add(pouchBud);
    pouchBudGeo.dispose();

    // Back-View Focal Anchor: Dorsal Bark Crest, Twin Root Spires, Moss/Leaf Clusters & Rune Disc
    const backCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S * buildWidth, 0.24 * S, 0.028 * S, 2.2, 1.2, { oval: 0.78 }), 0.12);
    const backCrest = markNamedPart(makeMesh('back_bark_crest', backCrestGeo, matBark));
    backCrest.position.set(0, trunk.toUpperTorsoY(backCenter[1]), backCenter[2] - 0.008 * S);
    backCrest.rotation.y = Math.PI;
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const rDisc = 0.048 * S;
    const runeDiscGeo = makeLatheProfile([[0, -0.010 * S], [rDisc, -0.010 * S], [rDisc * 0.96, 0.010 * S], [0, 0.010 * S]], 16);
    const runeDisc = makeMesh('back_rune_disc', runeDiscGeo, matMetal);
    runeDisc.rotation.x = Math.PI * 0.5;
    runeDisc.position.set(0, trunk.toUpperTorsoY(backCenter[1] + 0.01 * S), backCenter[2] - 0.024 * S);
    trunk.upperTorsoHost.add(runeDisc);
    runeDiscGeo.dispose();
    mountSurfaceDecal('back_rune_decal', runeDisc, matRuneDecal, [rDisc * 1.72, rDisc * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spirePts = [
            [sgn * 0.065 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), backCenter[2] + 0.012 * S],
            [sgn * 0.125 * S, trunk.toUpperTorsoY(L.torsoH * 0.76), backCenter[2] - 0.055 * S],
            [sgn * 0.155 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), backCenter[2] - 0.095 * S],
            [sgn * 0.120 * S, trunk.toUpperTorsoY(L.torsoH * 1.14), backCenter[2] - 0.075 * S]
        ];
        const spireGeo = makeTaperedTube(spirePts, [0.024 * S, 0.020 * S, 0.014 * S, 0.006 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`back_branch_${tag}`, spireGeo, matBark));
        spireGeo.dispose();

        const sapDropGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 1.4, seed: sgn > 0 ? 23 : 29 });
        const sapDrop = makeMesh(`back_sap_${tag}`, sapDropGeo, matSap, false);
        sapDrop.position.set(sgn * 0.120 * S, trunk.toUpperTorsoY(L.torsoH * 1.14), backCenter[2] - 0.075 * S);
        trunk.upperTorsoHost.add(sapDrop);
        sapDropGeo.dispose();

        const leafClumpGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.20, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.9, seed: sgn > 0 ? 31 : 37 });
        const leafClump = makeMesh(`back_leaf_${tag}`, leafClumpGeo, matLeaf);
        leafClump.position.set(sgn * 0.145 * S, trunk.toUpperTorsoY(L.torsoH * 0.92), backCenter[2] - 0.085 * S);
        leafClump.rotation.set(0.2, sgn * 0.4, (rand() - 0.5) * 0.12);
        trunk.upperTorsoHost.add(leafClump);
        leafClumpGeo.dispose();
    }

    // Skinned Vine Sash Tail (tail_pivot -> tail_1..3_bone)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.055 * S, -(hipSlice.rz + 0.010 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 45], y: [-30, 30], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.020 * S],
        [0.016 * S, -0.10 * S, -0.050 * S],
        [0.028 * S, -0.23 * S, -0.105 * S],
        [0.012 * S, -0.35 * S, -0.140 * S]
    ];
    const tailRig = makeSkinnedTube('spriggan_vine_tail', tailPts, [0.026 * S, 0.022 * S, 0.015 * S, 0.008 * S], matVine, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, -1]
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 35], y: [-25, 25], z: [-20, 20] } });
    }

    // Neck Bridge & Moss Neck Collar
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matHeartwood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S + Math.sin(a * 2) * 0.008 * S), Math.sin(a) * 0.084 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.026 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('neck_moss_collar', collarGeo, matMoss));
    collarGeo.dispose();

    // Head, Stylized Eyes, Blush, Facial Morphs & Articulated Wooden Ears
    const headMesh = markNamedPart(makeMesh('spriggan_head', makeVinylHead(L.headH, 20), matHeartwood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: sapHex, pupilShape: 'slit', highlightStyle: 'star', showLash: true, skinMat: matHeartwood
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.40, seed: sgn > 0 ? 41 : 43 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matHeartwood }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earShape = [[0, -0.022 * S], [0.095 * S, 0.018 * S], [0.040 * S, 0.028 * S], [0, 0.020 * S]];
        const earGeo = makeBeveledExtrude(earShape, 0.014 * S, 0.005 * S, { bevelSegments: 2 });
        const earMesh = makeMesh(`spriggan_ear_${side}`, earGeo, matBark);
        if (sgn < 0) earMesh.rotation.y = Math.PI;
        earMesh.rotation.z = sgn * 0.22;
        earPivot.add(earMesh);
        earGeo.dispose();
    }

    // Hair & Structure-Driven Headgear (antler_crown | twig_diadem | moss_hood)
    if (headgearStyle === 'moss_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matLeaf, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, { style: 'ranger_pointed', expand: 1.07, wallThick: 0.022 * S, faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('spriggan_moss_hood', hoodGeo, matMoss));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 24, 52, 0.028 * S);
        const pinLeafGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.4, scaleY: 0.7, scaleZ: 0.6, seed: 53 });
        const pinLeaf = makeMesh('hood_leaf_pin', pinLeafGeo, matLeaf);
        pinLeaf.position.set(browPinPos[0], browPinPos[1] + L.headH * 0.46, browPinPos[2]);
        pinLeaf.rotation.set(-0.2, 0.3, 0.35);
        trunk.headPivot.add(pinLeaf);
        pinLeafGeo.dispose();

        const pinBudGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 59 });
        const pinBud = makeMesh('hood_sap_pin', pinBudGeo, matSap, false);
        pinBud.position.set(browPinPos[0] + 0.012 * S, browPinPos[1] + L.headH * 0.46 + 0.010 * S, browPinPos[2] + 0.018 * S);
        trunk.headPivot.add(pinBud);
        pinBudGeo.dispose();
    } else if (headgearStyle === 'antler_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matLeaf, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 20, 8, { closed: true });
        trunk.headPivot.add(makeMesh('antler_crown_band', bandGeo, matVine));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 34, 58, -0.010 * S);
            const ry = rootPt[1] + L.headH * 0.46;
            const mainPts = [
                [rootPt[0], ry, rootPt[2]],
                [rootPt[0] + sgn * 0.055 * S, ry + 0.085 * S, rootPt[2] - 0.018 * S],
                [rootPt[0] + sgn * 0.115 * S, ry + 0.175 * S, rootPt[2] - 0.040 * S],
                [rootPt[0] + sgn * 0.085 * S, ry + 0.255 * S, rootPt[2] - 0.025 * S]
            ];
            const mainGeo = makeTaperedTube(mainPts, [0.020 * S, 0.016 * S, 0.012 * S, 0.005 * S], 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`antler_main_${tag}`, mainGeo, matBark)));
            mainGeo.dispose();

            const tinePts = [
                [rootPt[0] + sgn * 0.068 * S, ry + 0.105 * S, rootPt[2] - 0.022 * S],
                [rootPt[0] + sgn * 0.032 * S, ry + 0.165 * S, rootPt[2] + 0.024 * S],
                [rootPt[0] + sgn * 0.018 * S, ry + 0.215 * S, rootPt[2] + 0.032 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.013 * S, 0.009 * S, 0.004 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`antler_tine_${tag}`, tineGeo, matBark));
            tineGeo.dispose();

            const budGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.35, seed: sgn > 0 ? 61 : 67 });
            const budMesh = makeMesh(`antler_bud_${tag}`, budGeo, matSap, false);
            budMesh.position.set(rootPt[0] + sgn * 0.085 * S, ry + 0.255 * S, rootPt[2] - 0.025 * S);
            trunk.headPivot.add(budMesh);
            budGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matLeaf, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const diademPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 48 + Math.cos((az * Math.PI) / 180) * 4, 0.018 * S);
            diademPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const diademGeo = makeTaperedTube(diademPts, 0.012 * S, 20, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('twig_diadem_ring', diademGeo, matMetal)));
        diademGeo.dispose();

        for (const [idx, az] of [-26, 0, 26].entries()) {
            const gp = evalVinylHeadPoint(L.headH, az, 52, 0.026 * S);
            const gGeo = makeSmoothBlob(idx === 1 ? 0.020 * S : 0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.4, seed: 71 + idx });
            const gMesh = makeMesh(`diadem_bud_${idx}`, gGeo, matSap, false);
            gMesh.position.set(gp[0], gp[1] + L.headH * 0.46, gp[2]);
            trunk.headPivot.add(gMesh);
            gGeo.dispose();
        }
        const plumePos = evalVinylHeadPoint(L.headH, 42, 54, 0.024 * S);
        const plumeGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.62, seed: 79 });
        const plumeMesh = makeMesh('diadem_leaf_plume_l', plumeGeo, matLeaf);
        plumeMesh.position.set(plumePos[0], plumePos[1] + L.headH * 0.46, plumePos[2]);
        plumeMesh.rotation.set(-0.2, 0.4, 0.5);
        trunk.headPivot.add(plumeMesh);
        plumeGeo.dispose();
    }

    // Arms, Moss Sleeves, Vine Bracers, Mitten Hands & Tiered Bark Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.65, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`moss_sleeve_${side}`, sleeveGeo, matMoss));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`vine_bracer_${side}`, bracerGeo, matVine));
        bracerGeo.dispose();

        const guardGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.55, scaleY: 1.55, scaleZ: 0.95, seed: sgn > 0 ? 83 : 89 });
        const guardMesh = makeMesh(`bracer_leaf_${side}`, guardGeo, matLeaf);
        guardMesh.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(guardMesh);
        guardGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHeartwood, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`bark_pauldron_${side}`, pGeo, matBark);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const mossPadGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1, seed: sgn > 0 ? 97 : 101 });
            const mossPad = makeMesh(`pauldron_moss_${side}`, mossPadGeo, matMoss);
            mossPad.position.set(sgn * (pW * 0.28), 0.044 * S, -0.008 * S);
            pPivot.add(mossPad);
            mossPadGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornPts = [
                    [sgn * (pW * 0.30), 0.034 * S, 0],
                    [sgn * (pW * 0.64), 0.095 * S, -0.018 * S],
                    [sgn * (pW * 0.80), 0.165 * S, -0.032 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.018 * S, 0.013 * S, 0.005 * S], 10, 6);
                pPivot.add(makeMesh(`pauldron_branch_${side}`, hornGeo, matBark));
                hornGeo.dispose();

                const pBudGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.3, seed: sgn > 0 ? 103 : 107 });
                const pBud = makeMesh(`pauldron_sap_${side}`, pBudGeo, matSap, false);
                pBud.position.set(sgn * (pW * 0.80), 0.165 * S, -0.032 * S);
                pPivot.add(pBud);
                pBudGeo.dispose();
            }
        }
    }

    // Legs, Bark Knee Guards & Root Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.62, yEndFrac: 0.96, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`knee_bark_${side}`, kneeGeo, matVine));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matBark, sole: matVine, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });

        const bootMossGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.44, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_moss_${side}`, bootMossGeo, matMoss));
        bootMossGeo.dispose();
    }

    // Standard & Role-Specific Sockets + Character Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.09 * S, pouchPos[2]], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.075 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_spriggan_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}
// Asset: kitsune_shrine_maiden | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Kitsune Shrine Maiden with Multi-Tailed Sash (Vinyl Chibi · Hybrid Skinned Biped)
// Rig: biped_humanoid (11/15-joint trunk + articulated fox ears, multi-tail fan & flowing obi sash)

export const meta = {
    id: 'kitsune_shrine_maiden',
    name: 'Kitsune Shrine Maiden with Multi-Tailed Sash',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'kitsune', 'shrine_maiden', 'miko', 'mage', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'inari_vermilion', options: ['inari_vermilion', 'moonlight_indigo', 'sakura_dawn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        tailCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 2 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kitsune_mask', options: ['kitsune_mask', 'shrine_crown', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Inari Shrine Maiden', values: { colorway: 'inari_vermilion', accentColor: '', buildWidth: 1.0, tailCount: 3, headgearStyle: 'kitsune_mask', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Miko', values: { colorway: 'inari_vermilion', accentColor: '', buildWidth: 0.88, tailCount: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Five-Tailed Oracle', values: { colorway: 'sakura_dawn', accentColor: '#FF9E2C', buildWidth: 1.12, tailCount: 5, headgearStyle: 'shrine_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Spirit Fox', values: { colorway: 'moonlight_indigo', accentColor: '#00E5FF', buildWidth: 1.0, tailCount: 5, headgearStyle: 'kitsune_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kagura Dancer', values: { colorway: 'sakura_dawn', accentColor: '#FF3B6B', buildWidth: 0.94, tailCount: 3, headgearStyle: 'shrine_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shrine_gohei_wand', 'kitsune_spirit_lantern', 'torii_shrine_gate', 'fox_spirit_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, makeOffsetGroup, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['inari_vermilion', 'moonlight_indigo', 'sakura_dawn'], 'inari_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const rawTails = clampInt(options.tailCount, 1, 5, 3);
    const tailCount = rawTails <= 1 ? 1 : (rawTails <= 3 ? 3 : 5);
    const headgearStyle = pick(options.headgearStyle, ['kitsune_mask', 'shrine_crown', 'bare_ears'], 'kitsune_mask');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, tailCount, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        inari_vermilion: {
            kosode: '#FFF6E8', hakama: '#C93B3B', fur: '#E38B44', furTip: '#FFF5E4',
            hair: '#28232E', skin: '#F5C9AD', gold: '#D8A648', wood: '#5A3624', mask: '#FAF4EB', spirit: '#FF9E2C'
        },
        moonlight_indigo: {
            kosode: '#EEF3FA', hakama: '#2B3E6B', fur: '#CBD4E6', furTip: '#F7FAFF',
            hair: '#222838', skin: '#F0C7B0', gold: '#D4B66A', wood: '#353142', mask: '#F0F4FA', spirit: '#00E5FF'
        },
        sakura_dawn: {
            kosode: '#FFF0F3', hakama: '#B83358', fur: '#F0A894', furTip: '#FFF7F2',
            hair: '#38252E', skin: '#F6CBB0', gold: '#E0AE6A', wood: '#63383B', mask: '#FFF5F6', spirit: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.inari_vermilion;
    const spiritHex = resolveHex(accentColor, pal.spirit);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.218 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.236 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tailLen: 0.62 * S, sashLen: 0.56 * S, rTailBase: 0.052 * S, rTailMid: 0.084 * S, rBell: 0.022 * S
    });

    const matSkin = makeMat('mat_miko_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_miko_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matKosode = makeMat('mat_miko_kosode', 'primary_surface', { color: pal.kosode, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matHakama = makeMat('mat_miko_hakama', 'cloth_accent', { color: pal.hakama, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_kitsune_fur', 'secondary_trim', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth' });
    const matFurTip = makeMat('mat_kitsune_fur_tip', 'secondary_trim', { color: pal.furTip, roughness: 0.90, metalness: 0.02 });
    const matHair = makeMat('mat_miko_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGold = makeMat('mat_shrine_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_geta_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matMask = makeMat('mat_kitsune_mask', 'secondary_trim', { color: pal.mask, roughness: 0.32, metalness: 0.04 });
    const matSpirit = makeMat('mat_foxfire_core', 'emissive_core', {
        color: spiritHex, roughness: 0.12, metalness: 0.10,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.28,
        nightEmissive: spiritHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matOfudaDecal = makeCanvasDecal('mat_ofuda_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6DE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hakama;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.strokeRect(w * 0.09, h * 0.06, w * 0.82, h * 0.88);
        ctx.fillStyle = pal.hakama;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.22, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6DE';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.22, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B2226';
        ctx.lineWidth = Math.max(5, w * 0.055);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.moveTo(w * 0.30, h * 0.48);
        ctx.lineTo(w * 0.70, h * 0.48);
        ctx.moveTo(w * 0.34, h * 0.62);
        ctx.lineTo(w * 0.66, h * 0.66);
        ctx.moveTo(w * 0.32, h * 0.76);
        ctx.lineTo(w * 0.68, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.hakama;
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('INARI', w * 0.5, h * 0.92, w * 0.72);
    }, { width: 256, height: 512, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.inari_vermilion;
        const g = rHex(applied.accentColor, p.spirit);
        if (matByName.mat_miko_kosode) matByName.mat_miko_kosode.color.set(p.kosode);
        if (matByName.mat_miko_hakama) matByName.mat_miko_hakama.color.set(p.hakama);
        if (matByName.mat_kitsune_fur) matByName.mat_kitsune_fur.color.set(p.fur);
        if (matByName.mat_kitsune_fur_tip) matByName.mat_kitsune_fur_tip.color.set(p.furTip);
        if (matByName.mat_miko_hair) matByName.mat_miko_hair.color.set(p.hair);
        if (matByName.mat_shrine_gold) matByName.mat_shrine_gold.color.set(p.gold);
        if (matByName.mat_geta_wood) matByName.mat_geta_wood.color.set(p.wood);
        if (matByName.mat_kitsune_mask) matByName.mat_kitsune_mask.color.set(p.mask);
        if (matByName.mat_foxfire_core) {
            matByName.mat_foxfire_core.color.set(g);
            setDayEmissive(matByName.mat_foxfire_core, g, 0.28);
            setNightEmissive(matByName.mat_foxfire_core, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // ---- Pelvis & Hakama Apron Skirt ----
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matHakama);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontApronGeo = makeSubdividedSheet(pelvisW * 0.88, 0.27 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.84, bottomWidthRatio: 1.18,
        curveZ: 0.045 * S, wrapCurvX: -1.25, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const frontApron = markNamedPart(makeMesh('hakama_apron_front', frontApronGeo, matHakama));
    frontApron.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(frontApron);
    frontApronGeo.dispose();

    const backApronGeo = makeSubdividedSheet(pelvisW * 0.92, 0.28 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 1.22,
        curveZ: -0.055 * S, wrapCurvX: 1.25, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const backApron = markNamedPart(makeMesh('hakama_apron_back', backApronGeo, matHakama));
    backApron.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    trunk.hipsPivot.add(backApron);
    backApronGeo.dispose();

    // ---- Torso, Kosode Kimono, Layered Obi Sash & Hero Asymmetry ----
    const torsoMesh = markNamedPart(makeMesh('miko_torso', torsoSpec.makeTorsoGeo(), matKosode));
    trunk.torsoPivot.add(torsoMesh);

    const kosodeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 20, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miko_kosode', kosodeGeo, matKosode)));
    kosodeGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, 0.165 * S, {
        overOuterGarment: true, thickness: 0.018 * S, hemFlare: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miko_obi_sash', obiGeo, matHakama)));
    obiGeo.dispose();

    const obijimeGeo = makeConformedGarmentShell(torsoSpec, 0.084 * S, 0.106 * S, {
        isTrimBand: true, thickness: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miko_obi_cord', obijimeGeo, matGold)));
    obijimeGeo.dispose();

    // Sculpted kimono V-collar around neck (never makeConformedGarmentShell for narrow neck collars)
    const collarPts = [
        [-0.072 * S, L.torsoH * 0.96, -0.042 * S],
        [-0.078 * S, L.torsoH * 0.91, 0.032 * S],
        [-0.046 * S, L.torsoH * 0.78, L.torsoD * 0.5 + 0.022 * S],
        [0.0, L.torsoH * 0.66, L.torsoD * 0.5 + 0.026 * S],
        [0.046 * S, L.torsoH * 0.78, L.torsoD * 0.5 + 0.022 * S],
        [0.078 * S, L.torsoH * 0.91, 0.032 * S],
        [0.072 * S, L.torsoH * 0.96, -0.042 * S]
    ];
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, lodSeg(20, 14), lodSeg(8, 6), { profile: 'strap', aspect: 0.55 });
    trunk.torsoPivot.add(makeMesh('miko_collar_trim', collarGeo, matHakama));
    collarGeo.dispose();

    // Front Obidome Clasp + Spirit Orb + Asymmetric Left-Offset Hanging Ofuda Talisman
    const claspPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const claspFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const claspFrame = makeMesh('obi_clasp_frame', claspFrameGeo, matGold);
    claspFrame.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(claspFrame);
    claspFrameGeo.dispose();

    const spiritCorePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [claspPos[0], claspPos[1], claspPos[2] + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { bobAmpMeters: 0.0, bobHz: 0.0, spinRpm: 0 }
    });
    const spiritGemGeo = makeLatheProfile([
        [0, -0.019 * S], [0.014 * S, -0.012 * S], [0.020 * S, 0], [0.014 * S, 0.012 * S], [0, 0.019 * S]
    ], lodSeg(12, 8));
    spiritCorePivot.add(markNamedPart(makeMesh('obi_spirit_gem', spiritGemGeo, matSpirit, false)));
    spiritGemGeo.dispose();

    // Asymmetric diagonal sacred cord (Tasuki) from left shoulder to right hip
    const strapStart = [L.torsoW * 0.34, L.torsoH * 0.92, 0.01 * S];
    const strapEnd = [-L.torsoW * 0.44, 0.11 * S, 0.04 * S];
    const tasukiGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.024 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_tasuki_cord', tasukiGeo, matGold)));
    tasukiGeo.dispose();

    // Asymmetric hanging Ofuda talisman plaque on left hip with 256x512 canvas decal
    const ofudaAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0.48, 0.010 * S);
    const ofudaGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.012 * S, 0.003 * S, 2, 2.2);
    const ofudaMesh = markNamedPart(makeMesh('hanging_ofuda_plaque', ofudaGeo, matKosode));
    ofudaMesh.position.set(ofudaAnchor[0], ofudaAnchor[1] - 0.055 * S, ofudaAnchor[2] + 0.008 * S);
    ofudaMesh.rotation.set(-0.08, 0.44, 0.05);
    trunk.torsoPivot.add(ofudaMesh);
    ofudaGeo.dispose();
    mountSurfaceDecal('ofuda_talisman_decal', ofudaMesh, matOfudaDecal, [0.058 * S, 0.132 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Helper for sculpted shrine suzu bells (closed watertight lathe)
    const makeShrineBell = (name, rBell) => {
        const g = makeGroup(name);
        const bGeo = makeLatheProfile([
            [0, -rBell], [rBell * 0.68, -rBell * 0.82], [rBell, -rBell * 0.15],
            [rBell * 0.92, rBell * 0.48], [rBell * 0.42, rBell * 0.92], [0, rBell]
        ], lodSeg(12, 8));
        g.add(makeMesh(`${name}_body`, bGeo, matGold));
        bGeo.dispose();
        const ringGeo = new THREE.TorusGeometry(rBell * 0.96, rBell * 0.14, 6, 12);
        const ring = makeMesh(`${name}_rim`, ringGeo, matHakama, false);
        ring.rotation.x = Math.PI * 0.5;
        g.add(ring);
        ringGeo.dispose();
        return g;
    };

    // ---- Back Focal Anchor: Layered Obi Musubi Bow + Flowing Multi-Tailed Sash ----
    const backObiZ = -(L.torsoD * 0.5 + 0.036 * S);
    const obiKnotGeo = makeRoundedBox(0.105 * S, 0.095 * S, 0.068 * S, 0.024 * S, 2, 2.4);
    const obiKnot = markNamedPart(makeMesh('obi_back_knot', obiKnotGeo, matHakama));
    obiKnot.position.set(0, 0.105 * S, backObiZ);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    const obiRingGeo = new THREE.TorusGeometry(0.054 * S, 0.011 * S, 8, 16);
    const obiRing = makeMesh('obi_knot_cord', obiRingGeo, matGold);
    obiRing.position.set(0, 0.105 * S, backObiZ - 0.012 * S);
    obiRing.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(obiRing);
    obiRingGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.095 * S, 0.044 * S, 0.020 * S, 2, 2.3, 1.12), 0.10);
        const wing = makeMesh(`obi_bow_wing_${side}`, wingGeo, matHakama);
        wing.position.set(sgn * 0.095 * S, 0.115 * S, backObiZ - 0.014 * S);
        wing.rotation.set(0.10, -sgn * 0.34, sgn * 0.22);
        trunk.torsoPivot.add(wing);
        wingGeo.dispose();

        const trimWingGeo = makeRoundedBox(0.125 * S, 0.024 * S, 0.052 * S, 0.008 * S, 2, 2.2);
        const trimWing = makeMesh(`obi_bow_trim_${side}`, trimWingGeo, matGold);
        trimWing.position.set(sgn * 0.092 * S, 0.115 * S, backObiZ - 0.018 * S);
        trimWing.rotation.set(0.10, -sgn * 0.34, sgn * 0.22);
        trunk.torsoPivot.add(trimWing);
        trimWingGeo.dispose();

        // Flowing skinned obi sash ribbons with golden shrine bells
        const sashPivot = makeBonePivot(`sash_${side}_pivot`, trunk.torsoPivot, [sgn * 0.058 * S, 0.072 * S, backObiZ - 0.010 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 40], y: [-24, 24], z: [-22, 22] }
        });
        const sashPts = [
            [0, 0, 0],
            [sgn * 0.048 * S, -L.sashLen * 0.32, -0.075 * S],
            [sgn * 0.096 * S, -L.sashLen * 0.68, -0.145 * S],
            [sgn * 0.125 * S, -L.sashLen, -0.195 * S]
        ];
        const sashRadii = [0.036 * S, 0.044 * S, 0.050 * S, 0.038 * S];
        const sashRig = makeSkinnedTube(`obi_sash_ribbon_${side}`, sashPts, sashRadii, matHakama, {
            boneCount: 3, bonePrefix: `sash_${side}`, parent: sashPivot, pinRoot: true,
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6),
            profile: 'ribbon', aspect: 0.24, widthHint: [1, 0, 0]
        });
        sashRig.bones.forEach((b, idx) => {
            if (idx > 0) {
                registerJoint(b, {
                    role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                    limitsDeg: { x: [-22, 35], y: [-20, 20], z: [-18, 18] }
                });
            }
        });
        const sashBell = makeShrineBell(`sash_bell_${side}`, L.rBell);
        sashBell.position.set(sashRig.tipLocalPos[0], sashRig.tipLocalPos[1] - L.rBell * 0.6, sashRig.tipLocalPos[2]);
        sashRig.tipBone.add(sashBell);
    }

    // ---- Multi-Tailed Kitsune Fan (1, 3, or 5 Skinned Plush Tails on tail_pivot) ----
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.048 * S, -(pelvisD * 0.5 + 0.008 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 32], y: [-35, 35], z: [-18, 18] }
    });

    const tailFanConfigs = tailCount === 1
        ? [{ id: 'c', yawDeg: 0, liftY: 0.04, lenMul: 1.04, rMul: 1.08, droop: -0.02 }]
        : (tailCount === 3
            ? [
                { id: 'c', yawDeg: 0, liftY: 0.08, lenMul: 1.05, rMul: 1.06, droop: 0.04 },
                { id: 'l1', yawDeg: 32, liftY: 0.02, lenMul: 0.96, rMul: 0.96, droop: -0.02 },
                { id: 'r1', yawDeg: -32, liftY: 0.02, lenMul: 0.96, rMul: 0.96, droop: -0.02 }
            ]
            : [
                { id: 'c', yawDeg: 0, liftY: 0.11, lenMul: 1.06, rMul: 1.04, droop: 0.06 },
                { id: 'l1', yawDeg: 25, liftY: 0.06, lenMul: 0.98, rMul: 0.96, droop: 0.02 },
                { id: 'r1', yawDeg: -25, liftY: 0.06, lenMul: 0.98, rMul: 0.96, droop: 0.02 },
                { id: 'l2', yawDeg: 52, liftY: -0.01, lenMul: 0.90, rMul: 0.88, droop: -0.04 },
                { id: 'r2', yawDeg: -52, liftY: -0.01, lenMul: 0.90, rMul: 0.88, droop: -0.04 }
            ]);

    for (const cfg of tailFanConfigs) {
        const yawRad = THREE.MathUtils.degToRad(cfg.yawDeg);
        const dirX = Math.sin(yawRad);
        const dirZ = -Math.cos(yawRad);
        const len = L.tailLen * cfg.lenMul;
        const pts = [
            [dirX * 0.01 * S, 0, 0.018 * S],
            [dirX * len * 0.28, (cfg.droop - 0.06) * S, dirZ * len * 0.28],
            [dirX * len * 0.62, (cfg.liftY + 0.05) * S, dirZ * len * 0.62],
            [dirX * len * 0.88, (cfg.liftY + 0.22) * S, dirZ * len * 0.84],
            [dirX * len * 0.98, (cfg.liftY + 0.34) * S, dirZ * len * 0.90]
        ];
        const radii = [
            L.rTailBase * 0.82 * cfg.rMul,
            L.rTailBase * 1.18 * cfg.rMul,
            L.rTailMid * 1.12 * cfg.rMul,
            L.rTailMid * 0.86 * cfg.rMul,
            0.020 * S * cfg.rMul
        ];
        const tRig = makeSkinnedTube(`kitsune_tail_${cfg.id}`, pts, radii, matFur, {
            boneCount: 3, bonePrefix: `tail_${cfg.id}`, parent: tailPivot, pinRoot: true,
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6), normalHint: [0, 1, 0]
        });
        if (cfg.id === 'c') {
            markNamedPart(tRig.mesh);
            tRig.bones.forEach((b, idx) => {
                if (idx > 0) {
                    registerJoint(b, {
                        role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                        limitsDeg: { x: [-24, 28], y: [-30, 30], z: [-18, 18] }
                    });
                }
            });
        }
        // Plush cream fox tail tip tuft mounted on tipBone
        const rTip = L.rTailMid * 0.68 * cfg.rMul;
        const tipGeo = makeLatheProfile([
            [0, -rTip * 1.0], [rTip * 0.82, -rTip * 0.55], [rTip * 0.96, 0.0],
            [rTip * 0.55, rTip * 0.85], [0, rTip * 1.65]
        ], lodSeg(10, 8));
        const tipMesh = makeMesh(`kitsune_tail_tip_${cfg.id}`, tipGeo, matFurTip);
        tipMesh.position.set(tRig.tipLocalPos[0], tRig.tipLocalPos[1], tRig.tipLocalPos[2]);
        const tan = new THREE.Vector3(tRig.tipTangent[0], tRig.tipTangent[1], tRig.tipTangent[2]).normalize();
        tipMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
        tRig.tipBone.add(tipMesh);
        tipGeo.dispose();
    }

    // ---- Neck, Vinyl Head, Eyes, Blush, Facial Features & Hairstyle ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('miko_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: spiritHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([
            [0, -0.004 * S], [0.022 * S, -0.002 * S], [0.024 * S, 0.002 * S], [0, 0.005 * S]
        ], 10, [1.25, 0.65, 1.0]);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.0015 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, { hasAhoge: true, claspMat: matGold });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    // ---- Articulated Kitsune Fox Ears (ear_l_pivot / ear_r_pivot) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + headCenterY, earPt[2]], {
            role: 'ear_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: side === 'l' ? [-14, 24] : [-24, 14] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-0.14, sgn * 0.22, -sgn * 0.34] });

        const outerEarPts = [[0, -0.012 * S, 0], [sgn * 0.012 * S, 0.068 * S, 0.004 * S], [sgn * 0.016 * S, 0.148 * S, -0.008 * S]];
        const outerEarGeo = makeTaperedTube(outerEarPts, [0.044 * S, 0.036 * S, 0.008 * S], lodSeg(10, 8), lodSeg(8, 6), {
            profile: 'blade_lock', aspect: 0.62, widthHint: [0, 0, 1]
        });
        earOffset.add(markNamedPart(makeMesh(`kitsune_ear_outer_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarPts = [[0, 0.002 * S, 0.014 * S], [sgn * 0.008 * S, 0.056 * S, 0.016 * S], [sgn * 0.012 * S, 0.112 * S, 0.006 * S]];
        const innerEarGeo = makeTaperedTube(innerEarPts, [0.026 * S, 0.020 * S, 0.005 * S], lodSeg(8, 6), lodSeg(6, 6), {
            profile: 'blade_lock', aspect: 0.45, widthHint: [0, 0, 1]
        });
        earOffset.add(makeMesh(`kitsune_ear_fluff_${side}`, innerEarGeo, matFurTip));
        innerEarGeo.dispose();

        // Subtle asymmetric gold ear cuff on left ear only
        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 6, 12);
            const cuff = makeMesh('kitsune_ear_cuff_l', cuffGeo, matGold);
            cuff.position.set(0.020 * S, 0.052 * S, 0.002 * S);
            cuff.rotation.set(Math.PI * 0.42, 0.25, 0.18);
            earOffset.add(cuff);
            cuffGeo.dispose();
        }
    }

    // ---- Headgear Style Knob: Side-Worn Kitsune Mask / Shrine Crown / Bare Ears ----
    if (headgearStyle === 'kitsune_mask') {
        const mPt = evalVinylHeadPoint(L.headH, 54, 34, 0.018 * S);
        const maskGroup = makeGroup('kitsune_temple_mask');
        maskGroup.position.set(mPt[0], mPt[1] + headCenterY, mPt[2]);
        maskGroup.rotation.set(-0.42, 0.88, 0.22);
        trunk.headPivot.add(maskGroup);

        const faceGeo = makeCurvedPatch(0.135 * S, 0.145 * S, 0.016 * S, 3.2 / Math.max(0.05, 0.135 * S), 1.8 / Math.max(0.05, 0.145 * S), { oval: 0.78 });
        maskGroup.add(markNamedPart(makeMesh('kitsune_mask_plate', faceGeo, matMask)));
        faceGeo.dispose();

        const snoutGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.044 * S, 0.016 * S, 2, 2.3, 0.65);
        const snout = makeMesh('kitsune_mask_snout', snoutGeo, matMask);
        snout.position.set(0, -0.032 * S, 0.018 * S);
        snout.rotation.x = 0.24;
        maskGroup.add(snout);
        snoutGeo.dispose();

        for (const sgn of [-1, 1]) {
            const mEarGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.004 * S], [0.012 * S, 0.036 * S], [0, 0.056 * S]], 8);
            const mEar = makeMesh(`mask_ear_${sgn > 0 ? 'l' : 'r'}`, mEarGeo, matMask);
            mEar.position.set(sgn * 0.038 * S, 0.062 * S, -0.004 * S);
            mEar.rotation.z = -sgn * 0.24;
            maskGroup.add(mEar);
            mEarGeo.dispose();

            const mEyeGeo = makeRoundedBox(0.028 * S, 0.011 * S, 0.008 * S, 0.003 * S, 2, 2.2);
            const mEye = makeMesh(`mask_eye_mark_${sgn > 0 ? 'l' : 'r'}`, mEyeGeo, matHakama, false);
            mEye.position.set(sgn * 0.028 * S, 0.010 * S, 0.015 * S);
            mEye.rotation.z = sgn * 0.28;
            maskGroup.add(mEye);
            mEyeGeo.dispose();
        }
        const mMarkGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.008 * S, 0.004 * S, 2, 2.2);
        const mMark = makeMesh('mask_brow_crest', mMarkGeo, matSpirit, false);
        mMark.position.set(0, 0.038 * S, 0.014 * S);
        maskGroup.add(mMark);
        mMarkGeo.dispose();
    } else if (headgearStyle === 'shrine_crown') {
        const crownPts = [-68, -42, -18, 0, 18, 42, 68].map((az) => {
            const p = evalVinylHeadPoint(L.headH, az, 46, 0.020 * S);
            return [p[0], p[1] + headCenterY, p[2]];
        });
        const crownBandGeo = makeTaperedTube(crownPts, 0.012 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'strap', aspect: 0.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('shrine_crown_band', crownBandGeo, matGold)));
        crownBandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 52, 0.026 * S);
        const crestGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.016 * S, 0.008 * S, 2, 2.5, 0.65);
        const crest = makeMesh('shrine_crown_crest', crestGeo, matGold);
        crest.position.set(crestPt[0], crestPt[1] + headCenterY + 0.026 * S, crestPt[2]);
        trunk.headPivot.add(crest);
        crestGeo.dispose();

        const crownGemGeo = makeLatheProfile([[0, -0.016 * S], [0.015 * S, 0], [0, 0.016 * S]], 10);
        const crownGem = makeMesh('shrine_crown_gem', crownGemGeo, matSpirit, false);
        crownGem.position.set(crestPt[0], crestPt[1] + headCenterY + 0.028 * S, crestPt[2] + 0.012 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const bPt = evalVinylHeadPoint(L.headH, sgn * 66, 36, 0.026 * S);
            const bell = makeShrineBell(`crown_bell_${sgn > 0 ? 'l' : 'r'}`, L.rBell * 0.78);
            bell.position.set(bPt[0], bPt[1] + headCenterY - 0.018 * S, bPt[2]);
            trunk.headPivot.add(bell);
        }
    } else {
        // Bare ears mode: sculpted red mizuhiki hair ribbon behind crown
        const ribPt = evalVinylHeadPoint(L.headH, 180, 26, 0.024 * S);
        const bowGeo = makeRoundedBox(0.095 * S, 0.044 * S, 0.028 * S, 0.012 * S, 2, 2.3);
        const bow = makeMesh('hair_mizuhiki_bow', bowGeo, matHakama);
        bow.position.set(ribPt[0], ribPt[1] + headCenterY, ribPt[2]);
        trunk.headPivot.add(bow);
        bowGeo.dispose();
    }

    // ---- Arms, Wide Miko Sleeves, Mitten Hands & Hand Sockets ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matKosode, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperSleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S
        });
        arm.upperAttachFrame.add(makeMesh(`miko_upper_sleeve_${side}`, upperSleeveGeo, matKosode));
        upperSleeveGeo.dispose();

        const wideSleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.86,
            clearance: 0.018 * S, flareTop: 0.016 * S, flareBot: 0.032 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`miko_wide_sleeve_${side}`, wideSleeveGeo, matKosode)));
        wideSleeveGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.89,
            clearance: 0.024 * S, flareTop: 0.026 * S, flareBot: 0.034 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`miko_sleeve_trim_${side}`, cuffTrimGeo, matHakama));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // ---- Legs, Hakama Trouser Cuffs & Tabi-Geta Footwear ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matHakama, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hakamaLegGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.68,
            clearance: 0.016 * S, flareTop: 0.018 * S, flareBot: 0.024 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`hakama_trouser_cuff_${side}`, hakamaLegGeo, matHakama));
        hakamaLegGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matKosode, sole: matWood, hardware: matHakama
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: false, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Sockets + Analytical Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 1.05, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_kitsune_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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
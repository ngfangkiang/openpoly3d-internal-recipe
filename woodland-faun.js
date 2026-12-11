// Asset: woodland_faun | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: sculpted horns, articulated faun ears, skinned tail, cloven hooves, woodland satchel & panpipes

export const meta = {
    id: 'woodland_faun',
    name: 'Woodland Faun',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'faun', 'satyr', 'woodland', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_glade', options: ['spring_glade', 'autumn_grove', 'moonlit_fey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        hornStyle: { type: 'select', group: 'structure', default: 'curved_ram', options: ['curved_ram', 'spiral_stag', 'short_nub'] },
        hasSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Glade', values: { colorway: 'spring_glade', accentColor: '', buildWidth: 1.0, hornStyle: 'curved_ram', hasSatchel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Fawn', values: { colorway: 'spring_glade', accentColor: '', buildWidth: 0.88, hornStyle: 'short_nub', hasSatchel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Stag', values: { colorway: 'autumn_grove', accentColor: '', buildWidth: 1.16, hornStyle: 'spiral_stag', hasSatchel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Fey', values: { colorway: 'moonlit_fey', accentColor: '#00E5FF', buildWidth: 1.0, hornStyle: 'spiral_stag', hasSatchel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Wanderer', values: { colorway: 'autumn_grove', accentColor: '#FF9E2C', buildWidth: 0.94, hornStyle: 'curved_ram', hasSatchel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woodland_panpipes', 'forest_spirit_lantern', 'mossy_oak_shrine', 'fey_leaf_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        snapToSurface, makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_glade', 'autumn_grove', 'moonlit_fey'], 'spring_glade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const hornStyle = pick(options.hornStyle, ['curved_ram', 'spiral_stag', 'short_nub'], 'curved_ram');
    const hasSatchel = options.hasSatchel !== undefined ? Boolean(options.hasSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, hornStyle, hasSatchel, nightMode, scale: S });

    const PALETTES = {
        spring_glade: {
            skin: '#F4C6A8', fur: '#7C5438', furTip: '#533522', tunic: '#3B8C5A', leather: '#5A3A22',
            horn: '#C9B393', hoof: '#2E2623', hair: '#4A2E1E', metal: '#D4A24C', wood: '#9C6B3F',
            leaf: '#56A846', blush: '#FF8A80', gem: '#3FB950'
        },
        autumn_grove: {
            skin: '#F0BEA0', fur: '#6A3F28', furTip: '#442617', tunic: '#B85D3B', leather: '#4A2E1C',
            horn: '#BFA482', hoof: '#261E1B', hair: '#382118', metal: '#E6B84C', wood: '#8A5830',
            leaf: '#D9822B', blush: '#F48C72', gem: '#FF9E2C'
        },
        moonlit_fey: {
            skin: '#E6C4B4', fur: '#434A5E', furTip: '#292E3D', tunic: '#2E475C', leather: '#282D3B',
            horn: '#CBD3E0', hoof: '#1E222B', hair: '#262A34', metal: '#B8C4D0', wood: '#6E5648',
            leaf: '#388E8E', blush: '#E08A9A', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.spring_glade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        hasSatchel
    });

    const matSkin = makeMat('mat_faun_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matFur = makeMat('mat_faun_fur', 'primary_surface', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.72 });
    const matFurTip = makeMat('mat_faun_fur_tip', 'secondary_trim', { color: pal.furTip, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matTunic = makeMat('mat_faun_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_faun_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_faun_horn', 'stone_mineral', { color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone' });
    const matHoof = makeMat('mat_faun_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.34, metalness: 0.08 });
    const matHair = makeMat('mat_faun_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_faun_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matWood = makeMat('mat_faun_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matLeaf = makeMat('mat_faun_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.02 });
    const matBlush = makeMat('mat_faun_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.02 });
    const matGem = makeMat('mat_faun_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const sigilDecalMat = makeCanvasDecal('mat_faun_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3E2616';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.leaf;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.quadraticCurveTo(w * 0.76, h * 0.48, w * 0.5, h * 0.80);
        ctx.quadraticCurveTo(w * 0.24, h * 0.48, w * 0.5, h * 0.20);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_glade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_faun_skin) matByName.mat_faun_skin.color.set(p.skin);
        if (matByName.mat_faun_fur) matByName.mat_faun_fur.color.set(p.fur);
        if (matByName.mat_faun_fur_tip) matByName.mat_faun_fur_tip.color.set(p.furTip);
        if (matByName.mat_faun_tunic) matByName.mat_faun_tunic.color.set(p.tunic);
        if (matByName.mat_faun_leather) matByName.mat_faun_leather.color.set(p.leather);
        if (matByName.mat_faun_horn) matByName.mat_faun_horn.color.set(p.horn);
        if (matByName.mat_faun_hoof) matByName.mat_faun_hoof.color.set(p.hoof);
        if (matByName.mat_faun_hair) matByName.mat_faun_hair.color.set(p.hair);
        if (matByName.mat_faun_metal) matByName.mat_faun_metal.color.set(p.metal);
        if (matByName.mat_faun_wood) matByName.mat_faun_wood.color.set(p.wood);
        if (matByName.mat_faun_leaf) matByName.mat_faun_leaf.color.set(p.leaf);
        if (matByName.mat_faun_blush) matByName.mat_faun_blush.color.set(p.blush);
        if (matByName.mat_faun_gem) {
            matByName.mat_faun_gem.color.set(g);
            setDayEmissive(matByName.mat_faun_gem, g, 0.24);
            setNightEmissive(matByName.mat_faun_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('faun_pelvis_fur', pelvisGeo, matFur));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tuftAngles = [
        { name: 'pelvis_tuft_l', x: pelvisW * 0.44, z: 0.01 * S, dx: 0.035 * S, dz: 0 },
        { name: 'pelvis_tuft_r', x: -pelvisW * 0.44, z: 0.01 * S, dx: -0.035 * S, dz: 0 },
        { name: 'pelvis_tuft_f', x: 0, z: pelvisD * 0.44, dx: 0, dz: 0.03 * S },
        { name: 'pelvis_tuft_b', x: 0, z: -pelvisD * 0.44, dx: 0, dz: -0.03 * S }
    ];
    for (const t of tuftAngles) {
        const tuftGeo = makeTaperedTube(
            [[t.x, 0.055 * S, t.z], [t.x + t.dx * 0.6, -0.01 * S, t.z + t.dz * 0.6], [t.x + t.dx, -0.075 * S, t.z + t.dz]],
            [0.032 * S, 0.026 * S, 0.008 * S], 8, 8, { profile: 'blade_lock', capEnds: true }
        );
        trunk.hipsPivot.add(makeMesh(t.name, tuftGeo, matFurTip));
        tuftGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -pelvisD * 0.45], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, 0.015 * S, -0.075 * S],
        [0, 0.065 * S, -0.155 * S],
        [0, 0.135 * S, -0.195 * S]
    ];
    const tailRig = makeSkinnedTube('faun_tail', tailPts, [0.034 * S, 0.032 * S, 0.026 * S, 0.012 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 30], y: [-35, 35], z: [-18, 18] }
        });
    }
    const tailTipGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.018 * S], [0.020 * S, 0.048 * S], [0, 0.078 * S]], 10);
    const tailTipMesh = makeMesh('faun_tail_tip', tailTipGeo, matFurTip);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTipMesh.rotation.set(-0.55, 0, 0);
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('faun_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('faun_vest', vestGeo, matTunic)));
    vestGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, sgn * 0.42, 0.002 * S);
        const btnGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.012 * S, 0.012 * S], [0, 0.014 * S]], 10);
        const btnMesh = makeMesh(`vest_clasp_${side}`, btnGeo, matMetal);
        btnMesh.position.set(btnPos[0], trunk.toUpperTorsoY(btnPos[1]), btnPos[2]);
        btnMesh.rotation.set(Math.PI * 0.5, 0, 0);
        trunk.upperTorsoHost.add(btnMesh);
        btnGeo.dispose();
    }

    const backPlaquePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.006 * S);
    const backPlaqueGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.018 * S, 0.012 * S, 2, 2.4);
    const backPlaque = makeMesh('faun_back_plaque', backPlaqueGeo, matLeather);
    backPlaque.position.set(backPlaquePos[0], trunk.toUpperTorsoY(backPlaquePos[1]), backPlaquePos[2]);
    trunk.upperTorsoHost.add(backPlaque);
    backPlaqueGeo.dispose();
    mountSurfaceDecal('faun_back_sigil', backPlaque, sigilDecalMat, [0.088 * S, 0.088 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('faun_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('faun_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.003 * S], [0.013 * S, 0.014 * S], [0, 0.017 * S]], 10);
    const beltGem = makeMesh('faun_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    beltGem.rotation.set(Math.PI * 0.5, 0, 0);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.46, 0.014 * S);
    const pouchGroup = makeGroup('faun_herb_pouch_l');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.set(0, 0.18, -0.08);
    const pouchBodyGeo = makeRoundedBox(0.048 * S, 0.095 * S, 0.082 * S, 0.014 * S, 2, 2.3);
    pouchGroup.add(makeMesh('herb_pouch_body', pouchBodyGeo, matLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.088 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('herb_pouch_flap', pouchFlapGeo, matTunic);
    pouchFlap.position.set(0.004 * S, 0.028 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchStudGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.5);
    const pouchStud = makeMesh('herb_pouch_stud', pouchStudGeo, matMetal);
    pouchStud.position.set(0.028 * S, 0.010 * S, 0);
    pouchGroup.add(pouchStud);
    pouchStudGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.068 * S, trunk.toUpperTorsoY(L.torsoH - 0.012 * S) - Math.cos(a) * 0.012 * S, Math.cos(a) * 0.072 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('faun_neck_cord', collarGeo, matLeather));
    collarGeo.dispose();

    const pendantGeo = makeLatheProfile([[0, -0.024 * S], [0.016 * S, -0.006 * S], [0.012 * S, 0.014 * S], [0, 0.024 * S]], 10);
    const pendant = makeMesh('faun_neck_pendant', pendantGeo, matGem, false);
    pendant.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.042 * S), 0.076 * S);
    trunk.upperTorsoHost.add(pendant);
    pendantGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('faun_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'horizontal', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.002 * S], [0.018 * S, 0.006 * S], [0, 0.007 * S]], 10);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.set(Math.PI * 0.5, 0, 0);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + headCenterY, earPt[2]], {
            role: 'ear_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.058 * S, 0.022 * S, -0.016 * S],
            [sgn * 0.118 * S, 0.048 * S, -0.036 * S],
            [sgn * 0.155 * S, 0.064 * S, -0.048 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.028 * S, 0.024 * S, 0.016 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', capEnds: true, widthHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`faun_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const innerEarPts = [
            [sgn * 0.014 * S, 0.004 * S, 0.008 * S],
            [sgn * 0.065 * S, 0.024 * S, -0.006 * S],
            [sgn * 0.115 * S, 0.045 * S, -0.024 * S]
        ];
        const innerEarGeo = makeTaperedTube(innerEarPts, [0.014 * S, 0.011 * S, 0.003 * S], 8, 6, { capEnds: true });
        earPivot.add(makeMesh(`faun_ear_inner_${side}`, innerEarGeo, matBlush, false));
        innerEarGeo.dispose();

        if (side === 'l') {
            const cuffGeo = makeLatheProfile([[0.018 * S, -0.007 * S], [0.026 * S, -0.007 * S], [0.026 * S, 0.007 * S], [0.018 * S, 0.007 * S]], 10);
            const cuffMesh = makeMesh('faun_ear_cuff_l', cuffGeo, matMetal);
            cuffMesh.position.set(0.068 * S, 0.026 * S, -0.018 * S);
            cuffMesh.rotation.set(0.15, 0.25, -Math.PI * 0.36);
            earPivot.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalVinylHeadPoint(L.headH, sgn * 36, 48, -0.018 * S);
        const hBase = [hRoot[0], hRoot[1] + headCenterY, hRoot[2]];
        let hornPts;
        let hornRadii;
        if (hornStyle === 'spiral_stag') {
            hornPts = [
                hBase,
                [hBase[0] + sgn * 0.045 * S, hBase[1] + 0.095 * S, hBase[2] - 0.025 * S],
                [hBase[0] + sgn * 0.115 * S, hBase[1] + 0.175 * S, hBase[2] - 0.065 * S],
                [hBase[0] + sgn * 0.145 * S, hBase[1] + 0.255 * S, hBase[2] - 0.025 * S],
                [hBase[0] + sgn * 0.110 * S, hBase[1] + 0.315 * S, hBase[2] + 0.015 * S]
            ];
            hornRadii = [0.036 * S, 0.029 * S, 0.022 * S, 0.014 * S, 0.005 * S];
        } else if (hornStyle === 'short_nub') {
            hornPts = [
                hBase,
                [hBase[0] + sgn * 0.028 * S, hBase[1] + 0.055 * S, hBase[2] - 0.018 * S],
                [hBase[0] + sgn * 0.048 * S, hBase[1] + 0.098 * S, hBase[2] - 0.055 * S]
            ];
            hornRadii = [0.032 * S, 0.022 * S, 0.007 * S];
        } else {
            hornPts = [
                hBase,
                [hBase[0] + sgn * 0.052 * S, hBase[1] + 0.088 * S, hBase[2] - 0.035 * S],
                [hBase[0] + sgn * 0.120 * S, hBase[1] + 0.105 * S, hBase[2] - 0.115 * S],
                [hBase[0] + sgn * 0.148 * S, hBase[1] + 0.035 * S, hBase[2] - 0.145 * S],
                [hBase[0] + sgn * 0.132 * S, hBase[1] - 0.020 * S, hBase[2] - 0.082 * S]
            ];
            hornRadii = [0.038 * S, 0.032 * S, 0.025 * S, 0.017 * S, 0.007 * S];
        }
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 16, 10, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh(`faun_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const ringGeo = makeLatheProfile([[0, -0.009 * S], [0.038 * S, -0.009 * S], [0.041 * S, 0], [0.038 * S, 0.009 * S], [0, 0.009 * S]], 12);
        const ringMesh = makeMesh(`horn_ring_${side}`, ringGeo, matMetal);
        ringMesh.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
        ringMesh.rotation.set(-0.35, 0, -sgn * 0.42);
        trunk.headPivot.add(ringMesh);
        ringGeo.dispose();

        if (hornStyle === 'spiral_stag') {
            const tinePts = [
                hornPts[2],
                [hornPts[2][0] + sgn * 0.015 * S, hornPts[2][1] + 0.055 * S, hornPts[2][2] + 0.055 * S],
                [hornPts[2][0] + sgn * 0.008 * S, hornPts[2][1] + 0.095 * S, hornPts[2][2] + 0.082 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.016 * S, 0.011 * S, 0.004 * S], 8, 8, { capEnds: true });
            trunk.headPivot.add(makeMesh(`horn_tine_${side}`, tineGeo, matHorn));
            tineGeo.dispose();
            if (side === 'l') {
                const charmGeo = makeLatheProfile([[0, -0.024 * S], [0.016 * S, 0], [0, 0.024 * S]], 8);
                const charmMesh = makeMesh('horn_fey_charm_l', charmGeo, matGem, false);
                charmMesh.position.set(hornPts[2][0] + 0.018 * S, hornPts[2][1] - 0.032 * S, hornPts[2][2] + 0.012 * S);
                trunk.headPivot.add(charmMesh);
                charmGeo.dispose();
            }
        }
    }

    const wreathPts = [];
    for (let i = 0; i <= 16; i++) {
        const az = -180 + (i / 16) * 360;
        const el = 46 + Math.cos((az * Math.PI) / 180) * 6;
        const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
        wreathPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
    }
    const wreathGeo = makeTaperedTube(wreathPts, 0.012 * S, 20, 6, { closed: true });
    trunk.headPivot.add(makeMesh('faun_crown_wreath', wreathGeo, matWood));
    wreathGeo.dispose();

    const leafSpecs = [
        { name: 'crown_leaf_1', az: -16, el: 50, roll: 0.35 },
        { name: 'crown_leaf_2', az: 18, el: 51, roll: -0.30 },
        { name: 'crown_leaf_3', az: -125, el: 44, roll: 0.45 },
        { name: 'crown_leaf_4', az: 132, el: 44, roll: -0.45 }
    ];
    for (const lf of leafSpecs) {
        const lp = evalVinylHeadPoint(L.headH, lf.az, lf.el, 0.026 * S);
        const lGeo = makeTaperedTube([[0, 0, 0], [0, 0.026 * S, 0.008 * S], [0, 0.056 * S, 0.002 * S]], [0.006 * S, 0.022 * S, 0.003 * S], 6, 6, {
            profile: 'blade_lock', capEnds: true
        });
        const lMesh = makeMesh(lf.name, lGeo, matLeaf);
        lMesh.position.set(lp[0], lp[1] + headCenterY, lp[2]);
        lMesh.rotation.set(0.35, (lf.az * Math.PI) / 180, lf.roll);
        trunk.headPivot.add(lMesh);
        lGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.045 * S, rEnd: 0.039 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.44, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cap_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.26, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const studGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const studMesh = makeMesh(`bracer_stud_${side}`, studGeo, matMetal);
        studMesh.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.55, 0);
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.052 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const fetlockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.60, yEndFrac: 0.96, clearance: 0.014 * S, flareTop: 0.005 * S, flareBot: 0.018 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`fetlock_fur_${side}`, fetlockGeo, matFurTip));
        fetlockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const hoofHost = footPivot ?? leg.lowerAttachFrame;
        const ankleY = footPivot ? 0 : -L.lowerLegLen;
        const hoofGroup = makeGroup(`hoof_assembly_${side}`);
        hoofGroup.position.set(0, ankleY, 0);

        const coronetGeo = makeLatheProfile([[0, 0.004 * S], [0.048 * S, 0.004 * S], [0.050 * S, 0.022 * S], [0, 0.022 * S]], 12);
        hoofGroup.add(makeMesh(`hoof_band_${side}`, coronetGeo, matLeather));
        coronetGeo.dispose();

        for (const toeIdx of [-1, 1]) {
            const toeGeo = makeRoundedBox(0.040 * S, L.soleH + 0.012 * S, 0.095 * S, 0.010 * S, 2, 2.4, 0.84);
            const toeMesh = makeMesh(`hoof_cloven_${side}_${toeIdx > 0 ? 'in' : 'out'}`, toeGeo, matHoof);
            toeMesh.position.set(toeIdx * 0.022 * S, -L.soleH * 0.5 + 0.006 * S, 0.022 * S);
            toeMesh.rotation.set(0, toeIdx * 0.08, 0);
            hoofGroup.add(toeMesh);
            toeGeo.dispose();
        }

        const heelGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.046 * S, 0.010 * S, 2, 2.3);
        const heelMesh = makeMesh(`hoof_dewclaw_${side}`, heelGeo, matHoof);
        heelMesh.position.set(0, -L.soleH + 0.022 * S, -0.028 * S);
        hoofGroup.add(heelMesh);
        heelGeo.dispose();

        hoofHost.add(hoofGroup);
    }

    if (hasSatchel) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.36, L.torsoH * 0.90, 0],
            [-L.torsoW * 0.44, 0.06 * S, 0],
            { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('faun_bandolier_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const satchelAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.54, 0.026 * S);
        const satchelGroup = makeGroup('faun_satchel_group');
        satchelGroup.position.set(satchelAnchor[0], satchelAnchor[1], satchelAnchor[2]);
        satchelGroup.rotation.set(0.06, -0.18, 0.10);

        const bagBodyGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.148 * S, 0.016 * S, 2, 2.3);
        const bagBody = markNamedPart(makeMesh('faun_satchel_body', bagBodyGeo, matLeather));
        satchelGroup.add(bagBody);
        bagBodyGeo.dispose();

        const bagFlapGeo = makeRoundedBox(0.076 * S, 0.068 * S, 0.156 * S, 0.012 * S, 2, 2.3);
        const bagFlap = makeMesh('faun_satchel_flap', bagFlapGeo, matTunic);
        bagFlap.position.set(-0.006 * S, 0.038 * S, 0);
        satchelGroup.add(bagFlap);
        bagFlapGeo.dispose();

        const bagClaspGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.024 * S, 0.004 * S, 2, 2.5);
        const bagClasp = makeMesh('faun_satchel_clasp', bagClaspGeo, matMetal);
        bagClasp.position.set(-0.044 * S, 0.008 * S, 0);
        satchelGroup.add(bagClasp);
        bagClaspGeo.dispose();

        const pipesGroup = makeOffsetGroup(satchelGroup, 'faun_panpipes_offset', { rot: [0.22, 0.15, 0.12], pos: [-0.012 * S, 0.085 * S, 0.028 * S] });
        const rReed = 0.0075 * S;
        for (let i = 0; i < 5; i++) {
            const reedH = (0.115 - i * 0.013) * S;
            const reedGeo = makeLatheProfile([[0, 0], [rReed, 0], [rReed, reedH], [0, reedH]], 8);
            const reedMesh = makeMesh(`panpipe_reed_${i + 1}`, reedGeo, matWood);
            reedMesh.position.set(0, -0.025 * S, (i - 2) * (rReed * 2.15));
            pipesGroup.add(reedMesh);
            reedGeo.dispose();
        }
        const bindGeo = makeRoundedBox(rReed * 2.5, 0.016 * S, rReed * 11.2, 0.004 * S, 2, 2.4);
        const bindMesh = makeMesh('panpipe_binding', bindGeo, matMetal);
        bindMesh.position.set(0, 0.012 * S, 0);
        pipesGroup.add(bindMesh);
        bindGeo.dispose();

        trunk.torsoPivot.add(satchelGroup);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_faun_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
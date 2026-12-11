// Asset: lizardfolk_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi reptilian swamp warrior (biped_humanoid + skinned tail + tusked jaw + bone armor)
// Knobs: colorway, accentColor, buildWidth, pauldronsTier, crestStyle, nightMode, scale

export const meta = {
    id: 'lizardfolk_warrior',
    name: 'Lizardfolk Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'tail_physics'],
    sceneTags: ['character', 'lizardfolk', 'warrior', 'beastkin', 'orc_monster', 'fantasy', 'swamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_marsh', options: ['emerald_marsh', 'obsidian_drake', 'sunscale_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        crestStyle: { type: 'select', group: 'structure', default: 'spined_frill', options: ['spined_frill', 'war_horn_crown', 'bone_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Champion', values: { colorway: 'emerald_marsh', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, crestStyle: 'spined_frill', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dune Skirmisher', values: { colorway: 'sunscale_dune', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, crestStyle: 'spined_frill', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Drake Warlord', values: { colorway: 'obsidian_drake', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, crestStyle: 'war_horn_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Stalker', values: { colorway: 'obsidian_drake', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, crestStyle: 'war_horn_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bone Warden', values: { colorway: 'sunscale_dune', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 3, crestStyle: 'bone_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tribal_obsidian_spear', 'bone_buckler_shield', 'swamp_totem_idol', 'lizardfolk_stilt_hut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeLatheProfile, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBonePivot, mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_marsh', 'obsidian_drake', 'sunscale_dune'], 'emerald_marsh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const crestStyle = pick(options.crestStyle, ['spined_frill', 'war_horn_crown', 'bone_helm'], 'spined_frill');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, crestStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_marsh: { scales: '#3B8C5A', belly: '#C8B575', leather: '#5A3A22', bone: '#E8DEC8', metal: '#D4A24C', cloth: '#B83B44', claw: '#3B342C', rune: '#FF9E2C' },
        obsidian_drake: { scales: '#2D5258', belly: '#A89A78', leather: '#2C2E36', bone: '#D8D0C4', metal: '#8E9AA8', cloth: '#9E2F3E', claw: '#24262C', rune: '#00E5FF' },
        sunscale_dune: { scales: '#7C7A3B', belly: '#DFC896', leather: '#6B4226', bone: '#EFE4CE', metal: '#D9A441', cloth: '#2E7D8C', claw: '#443528', rune: '#3FB950' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_marsh;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.56 * S
    });

    const matScales = makeMat('mat_lizard_scales', 'organic_skin', { color: pal.scales, roughness: 0.44, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_lizard_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLeather = makeMat('mat_lizard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_lizard_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_lizard_bone', 'primary_surface', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_lizard_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matClaw = makeMat('mat_lizard_claw', 'secondary_trim', { color: pal.claw, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matOral = makeMat('mat_lizard_oral', 'organic_skin', { color: '#7A2832', roughness: 0.36, metalness: 0.02 });
    const matTeeth = makeMat('mat_lizard_teeth', 'primary_surface', { color: '#F5EFE0', roughness: 0.28, metalness: 0.04 });
    const matRune = makeMat('mat_lizard_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22, nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTribalDecal = makeCanvasDecal('mat_tribal_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2A221B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.10);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.28, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.045;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * r * 0.56, cy - r * 0.22);
            ctx.lineTo(cx + sgn * r * 0.34, cy + r * 0.26);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.12, nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_marsh;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_lizard_scales) matByName.mat_lizard_scales.color.set(p.scales);
        if (matByName.mat_lizard_belly) matByName.mat_lizard_belly.color.set(p.belly);
        if (matByName.mat_lizard_leather) matByName.mat_lizard_leather.color.set(p.leather);
        if (matByName.mat_lizard_bone) matByName.mat_lizard_bone.color.set(p.bone);
        if (matByName.mat_lizard_metal) matByName.mat_lizard_metal.color.set(p.metal);
        if (matByName.mat_lizard_cloth) matByName.mat_lizard_cloth.color.set(p.cloth);
        if (matByName.mat_lizard_claw) matByName.mat_lizard_claw.color.set(p.claw);
        if (matByName.mat_lizard_rune) {
            matByName.mat_lizard_rune.color.set(r);
            setDayEmissive(matByName.mat_lizard_rune, r, 0.22);
            setNightEmissive(matByName.mat_lizard_rune, r, 1.35);
        }
        if (matByName.mat_tribal_emblem) {
            setDayEmissive(matByName.mat_tribal_emblem, r, 0.12);
            setNightEmissive(matByName.mat_tribal_emblem, r, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('lizard_torso', torsoSpec.makeTorsoGeo(), matScales));
    trunk.torsoPivot.add(torsoMesh);

    for (let i = 0; i < 4; i++) {
        const yScute = (0.14 + i * 0.068) * S;
        const sl = torsoSpec.evalAtY(yScute);
        const scuteW = sl.rx * 1.12;
        const scuteGeo = makeCurvedPatch(scuteW, 0.056 * S, 0.014 * S, 1.6 / Math.max(0.05, scuteW), 0.4, { oval: 0.45 });
        const scutePos = torsoSpec.evalSurfaceAt(yScute, 0, 0.004 * S);
        const scute = makeMesh(`belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(scutePos[0], scutePos[1], scutePos[2]);
        trunk.torsoPivot.add(scute);
        scuteGeo.dispose();
    }

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('tribal_cuirass', cuirassGeo, matLeather));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const medY = L.torsoH * 0.68;
    const medPos = torsoSpec.evalOuterSurfaceAt(medY, 0, 0.008 * S);
    const medGeo = makeLatheProfile([[0, -0.008 * S], [0.052 * S, -0.008 * S], [0.056 * S, 0], [0.050 * S, 0.012 * S], [0, 0.012 * S]], 16);
    const medDisc = makeMesh('chest_totem_disc', medGeo, matBone);
    medDisc.rotation.x = Math.PI * 0.5;
    medDisc.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medDisc);
    medGeo.dispose();
    mountSurfaceDecal('chest_totem_decal', medDisc, matTribalDecal, [0.088 * S, 0.088 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('belt_bone_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.10), matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const buckleGem = makeMesh('belt_rune_gem', makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.5), matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.10, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trophy_bandolier', bandolierGeo, matCloth)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.24;
        const fy = (L.torsoH * 0.84) * (1 - t) + (0.14 * S) * t;
        const fangAng = 0.45 * (1 - t) + (-0.82) * t;
        const fPos = torsoSpec.evalOuterSurfaceAt(fy, fangAng, 0.020 * S);
        const fGeo = makeTaperedTube([[0, 0.018 * S, 0], [0.005 * S, -0.006 * S, 0.012 * S], [0.002 * S, -0.032 * S, 0.006 * S]], [0.010 * S, 0.007 * S, 0.002 * S], 8, 8);
        const fang = makeMesh(`bandolier_fang_${i + 1}`, fGeo, matBone);
        fang.position.set(fPos[0], fPos[1], fPos[2]);
        fang.rotation.y = fangAng;
        trunk.torsoPivot.add(fang);
        fGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.018 * S);
    const pouchMesh = makeMesh('hip_trophy_pouch', makeRoundedBox(0.064 * S, 0.082 * S, 0.052 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);

    const frontFlapGeo = makeSubdividedSheet(0.145 * S, 0.21 * S, 0.014 * S, { segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.022 * S, wrapCurvX: 1.1, centered: false });
    const frontFlap = makeMesh('loincloth_front', frontFlapGeo, matCloth);
    frontFlap.position.set(0, 0.048 * S, hipSlice.rz + 0.028 * S);
    trunk.hipsPivot.add(frontFlap);
    frontFlapGeo.dispose();

    const rearFlapGeo = makeSubdividedSheet(0.16 * S, 0.18 * S, 0.014 * S, { segX: 6, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: -0.025 * S, wrapCurvX: -0.9, centered: false });
    const rearFlap = makeMesh('loincloth_rear', rearFlapGeo, matCloth);
    rearFlap.position.set(0, 0.055 * S, -(hipSlice.rz + 0.024 * S));
    trunk.hipsPivot.add(rearFlap);
    rearFlapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ySp = L.torsoH * (0.34 + i * 0.16);
        const bPos = torsoSpec.evalOuterSurfaceAt(ySp, Math.PI, 0.008 * S);
        const spineGeo = makeTaperedTube([[0, 0, 0.012 * S], [0, 0.010 * S, -0.022 * S], [0, 0.024 * S, -0.052 * S]], [0.016 * S, 0.011 * S, 0.003 * S], 8, 8);
        const spine = makeMesh(`dorsal_back_spine_${i + 1}`, spineGeo, matBone);
        spine.position.set(bPos[0], trunk.toUpperTorsoY(bPos[1]), bPos[2]);
        trunk.upperTorsoHost.add(spine);
        spineGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(hipSlice.rz * 0.78)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 30], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.04 * S],
        [0, -0.03 * S, -L.tailLen * 0.30],
        [0, -0.06 * S, -L.tailLen * 0.65],
        [0, -0.01 * S, -L.tailLen]
    ];
    const tailRadii = [0.072 * S, 0.054 * S, 0.034 * S, 0.012 * S];
    const tailRig = makeSkinnedTube('lizard_tail', tailPts, tailRadii, matScales, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, ignoreGroundAlign: true,
        tubularSeg: 18, radialSeg: 10, normalHint: [0, 1, 0], aspect: 1.15
    });
    markNamedPart(tailRig.mesh);
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-18, 22], y: [-32, 32] }
        });
        const rFin = (0.014 - i * 0.003) * S;
        const finGeo = makeTaperedTube([[0, 0.012 * S, 0], [0, 0.048 * S - i * 0.008 * S, -0.024 * S], [0, 0.068 * S - i * 0.012 * S, -0.052 * S]], [rFin, rFin * 0.65, 0.002 * S], 6, 6);
        const fin = makeMesh(`tail_crest_${i + 1}`, finGeo, matBone);
        fin.position.set(0, 0.024 * S - i * 0.006 * S, -0.04 * S);
        tailRig.bones[i].add(fin);
        finGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matScales);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.082 * S, 0, Math.cos(a) * 0.078 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { closed: true });
    const collarMesh = makeMesh('neck_bone_collar', collarGeo, matBone);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('lizard_head', makeVinylHead(L.headH, 20), matScales));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.scales, skinMat: matScales
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const bPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.004 * S);
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4), 0.10);
        const brow = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matScales);
        brow.position.set(bPt[0], L.headH * 0.46 + bPt[1], bPt[2]);
        brow.rotation.set(0.16, sgn * 0.28, -sgn * 0.22);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matScales, lip: matBelly, nose: matScales, oralCavity: matOral, teeth: matTeeth, tongue: matOral
    }, { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' });

    if (crestStyle === 'spined_frill') {
        const crestAngles = [
            { az: 0, el: 52, len: 0.085 * S, r: 0.017 * S },
            { az: 0, el: 78, len: 0.115 * S, r: 0.020 * S },
            { az: 180, el: 72, len: 0.125 * S, r: 0.021 * S },
            { az: 180, el: 44, len: 0.105 * S, r: 0.019 * S },
            { az: 180, el: 16, len: 0.082 * S, r: 0.016 * S }
        ];
        for (let i = 0; i < crestAngles.length; i++) {
            const c = crestAngles[i];
            const p0 = evalVinylHeadPoint(L.headH, c.az, c.el, -0.012 * S);
            const p1 = evalVinylHeadPoint(L.headH, c.az, c.el, c.len * 0.55);
            const p2 = evalVinylHeadPoint(L.headH, c.az, c.el, c.len);
            const spGeo = makeTaperedTube([
                [p0[0], p0[1], p0[2]],
                [p1[0], p1[1] + 0.012 * S, p1[2] - 0.024 * S],
                [p2[0], p2[1] + 0.016 * S, p2[2] - 0.056 * S]
            ], [c.r, c.r * 0.65, 0.003 * S], 8, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
            const spMesh = makeMesh(`head_crest_spine_${i + 1}`, spGeo, matBone);
            spMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const f0 = evalVinylHeadPoint(L.headH, sgn * 84, -6, -0.010 * S);
            const f1 = evalVinylHeadPoint(L.headH, sgn * 96, -2, 0.055 * S);
            const f2 = evalVinylHeadPoint(L.headH, sgn * 108, 4, 0.095 * S);
            const frillGeo = makeTaperedTube([f0, [f1[0], f1[1], f1[2] - 0.022 * S], [f2[0], f2[1] + 0.014 * S, f2[2] - 0.052 * S]], [0.022 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            const frill = makeMesh(`cheek_frill_${sgn > 0 ? 'l' : 'r'}`, frillGeo, matCloth);
            frill.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(frill);
            frillGeo.dispose();
        }
    } else if (crestStyle === 'war_horn_crown') {
        for (const sgn of [-1, 1]) {
            const h0 = evalVinylHeadPoint(L.headH, sgn * 44, 48, -0.015 * S);
            const h1 = [h0[0] + sgn * 0.062 * S, h0[1] + 0.055 * S, h0[2] - 0.052 * S];
            const h2 = [h0[0] + sgn * 0.115 * S, h0[1] + 0.112 * S, h0[2] - 0.125 * S];
            const h3 = [h0[0] + sgn * 0.132 * S, h0[1] + 0.168 * S, h0[2] - 0.165 * S];
            const hornGeo = makeTaperedTube([h0, h1, h2, h3], [0.036 * S, 0.028 * S, 0.017 * S, 0.004 * S], 14, 10);
            const horn = markNamedPart(makeMesh(`war_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            horn.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(horn);
            hornGeo.dispose();

            const ringMesh = makeMesh(`horn_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.031 * S, 0.007 * S, 8, 12), matMetal);
            ringMesh.position.set(h1[0], L.headH * 0.46 + h1[1], h1[2]);
            ringMesh.rotation.set(0.7, sgn * 0.5, 0);
            trunk.headPivot.add(ringMesh);
        }
        const crownBandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -70 + (i / 14) * 140;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.008 * S);
            crownBandPts.push(pt);
        }
        const bandGeo = makeTaperedTube(crownBandPts, 0.013 * S, 16, 8, { profile: 'strap', widthHint: [0, 1, 0] });
        const bandMesh = makeMesh('war_brow_circlet', bandGeo, matMetal);
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();
    } else {
        const helmGeo = makeHelmetShell(L.headH, { style: 'combat_helm', faceOpenHalfWDeg: 54, chinGuard: false, crownRidge: 0.022 * S });
        const helmMesh = markNamedPart(makeMesh('tribal_bone_helm', helmGeo, matBone));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.036 * S),
            evalVinylHeadPoint(L.headH, 0, 86, 0.068 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.064 * S),
            evalVinylHeadPoint(L.headH, 180, 26, 0.042 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.008 * S], 12, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const crestMesh = makeMesh('helm_plume_crest', crestGeo, matCloth);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 44, 0.034 * S);
        const browGem = makeMesh('helm_brow_rune', makeRoundedBox(0.030 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4), matRune, false);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScales, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.56, yEndFrac: 0.72, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bandGeo, matMetal));
        bandGeo.dispose();

        const armSpikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.024 * S, 0.012 * S, -0.022 * S]], [0.011 * S, 0.003 * S], 6, 6);
        const armSpike = makeMesh(`bracer_spike_${side}`, armSpikeGeo, matBone);
        armSpike.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.36, -0.012 * S);
        arm.lowerAttachFrame.add(armSpike);
        armSpikeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matScales, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivet = makeMesh(`pauldron_rivet_${side}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matMetal);
            rivet.position.set(sgn * (pW * 0.36), 0.052 * S, 0.032 * S);
            pPivot.add(rivet);

            if (pauldronsTier >= 3) {
                const tier2Geo = makeCurvedPatch(pW * 0.82, 0.11 * S, 0.020 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.11 * S), { oval: 0.70 });
                const tier2 = makeMesh(`pauldron_lame_${side}`, tier2Geo, matLeather);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                tier2.position.set(sgn * (pW * 0.56), -0.016 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                const pHornGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.042 * S, 0.038 * S, -0.010 * S], [sgn * 0.068 * S, 0.082 * S, -0.018 * S]], [0.016 * S, 0.011 * S, 0.003 * S], 8, 8);
                const pHorn = makeMesh(`pauldron_horn_${side}`, pHornGeo, matBone);
                pHorn.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
                pPivot.add(pHorn);
                pHornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matScales, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matBone));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const bootRes = buildStylizedBoot(side, bootHost, { leather: matLeather, sole: matClaw, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
        if (bootRes && bootRes.group) {
            for (const cIdx of [-1, 0, 1]) {
                const clawGeo = makeTaperedTube([[0, 0, 0], [cIdx * 0.006 * S, -0.004 * S, 0.022 * S], [cIdx * 0.009 * S, -0.014 * S, 0.038 * S]], [0.009 * S, 0.006 * S, 0.002 * S], 6, 6);
                const claw = makeMesh(`boot_claw_${side}_${cIdx + 2}`, clawGeo, matClaw);
                claw.position.set(cIdx * 0.022 * S, -L.lowerLegLen - L.soleH * 0.35 + (footPivot ? L.lowerLegLen : 0), 0.082 * S);
                bootHost.add(claw);
                clawGeo.dispose();
            }
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.04 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}
// Asset: bone_colossus_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi undead colossus boss with sculpted ribcage, dorsal spine, soulfire core,
// articulated ossuary pauldrons, asymmetric bandolier & broken horn, and 3-tier headgear variants.

export const meta = {
    id: 'bone_colossus_boss',
    name: 'Bone Colossus Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_enemy'],
    sceneTags: ['character', 'boss', 'undead', 'skeleton', 'colossus', 'dungeon', 'orc_monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_ivory', options: ['crypt_ivory', 'obsidian_lich', 'ashen_dread'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bone_crown', options: ['bare_skull', 'bone_crown', 'dread_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Colossus', values: { colorway: 'crypt_ivory', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ossuary Husk', values: { colorway: 'ashen_dread', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Overlord', values: { colorway: 'obsidian_lich', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'dread_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Soulfire Lich', values: { colorway: 'obsidian_lich', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ashen Warlord', values: { colorway: 'ashen_dread', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'dread_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ossuary_greatcleaver', 'soulfire_rib_shield', 'necropolis_bone_throne', 'crypt_soul_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_ivory', 'obsidian_lich', 'ashen_dread'], 'crypt_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_skull', 'bone_crown', 'dread_helm'], 'bone_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_ivory: { bone: '#E6DEC8', iron: '#3A414A', brass: '#C89B46', leather: '#4A332A', cloth: '#6E2C3E', marrow: '#262A34', core: '#00E5FF' },
        obsidian_lich: { bone: '#B8B4C2', iron: '#2E333B', brass: '#B5A47A', leather: '#2A2636', cloth: '#4B2E6B', marrow: '#1D2028', core: '#38FF9C' },
        ashen_dread: { bone: '#D8CFC2', iron: '#4E3E36', brass: '#B57C3C', leather: '#3F2A22', cloth: '#8A2E34', marrow: '#2A2424', core: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_ivory;
    const coreHex = resolveHex(accentColor, pal.core);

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
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        pauldronsTier,
        headgearStyle
    });

    const matBone = makeMat('mat_colossus_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72
    });
    const matIron = makeMat('mat_colossus_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matBrass = makeMat('mat_colossus_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35
    });
    const matLeather = makeMat('mat_colossus_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_colossus_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMarrow = makeMat('mat_colossus_marrow', 'stone_mineral', {
        color: pal.marrow, roughness: 0.88, metalness: 0.04, aoBottom: 0.65
    });
    const matCore = makeMat('mat_colossus_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_colossus_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6DEC8';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.05, w * 0.21, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.11, cy + h * 0.06, w * 0.22, h * 0.15);
        ctx.fillStyle = '#1D2028';
        ctx.beginPath();
        ctx.arc(cx - w * 0.08, cy - h * 0.04, w * 0.055, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.08, cy - h * 0.04, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.025, cy + h * 0.03, w * 0.05, h * 0.06);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_ivory;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_colossus_bone) matByName.mat_colossus_bone.color.set(p.bone);
        if (matByName.mat_colossus_iron) matByName.mat_colossus_iron.color.set(p.iron);
        if (matByName.mat_colossus_brass) matByName.mat_colossus_brass.color.set(p.brass);
        if (matByName.mat_colossus_leather) matByName.mat_colossus_leather.color.set(p.leather);
        if (matByName.mat_colossus_cloth) matByName.mat_colossus_cloth.color.set(p.cloth);
        if (matByName.mat_colossus_marrow) matByName.mat_colossus_marrow.color.set(p.marrow);
        if (matByName.mat_colossus_core) {
            matByName.mat_colossus_core.color.set(c);
            setDayEmissive(matByName.mat_colossus_core, c, 0.35);
            setNightEmissive(matByName.mat_colossus_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.76
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.35, 1.0), 0.10);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matBone));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const crestGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.14 * S, 0.02 * S, 2, 2.3, 0.88);
        const crest = makeMesh(`pelvis_crest_${sgn > 0 ? 'l' : 'r'}`, crestGeo, matIron);
        crest.position.set(sgn * (pelvisW * 0.48), 0.04 * S, 0);
        crest.rotation.z = -sgn * 0.18;
        trunk.hipsPivot.add(crest);
        crestGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matMarrow));
    trunk.torsoPivot.add(torsoMesh);

    const ribHeights = [0.22, 0.30, 0.38];
    for (let i = 0; i < ribHeights.length; i++) {
        const ry = ribHeights[i] * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ry - 0.024 * S, ry + 0.024 * S, {
            isTrimBand: true, clearance: 0.008 * S, thickness: 0.016 * S
        });
        const ribMesh = markNamedPart(makeMesh(`rib_arch_${i + 1}`, ribGeo, matBone));
        trunk.torsoPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const chestCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.004 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.20 * S, 0.036 * S, 0.012 * S, 2, 2.4, 1.15), 0.12);
    const sternum = markNamedPart(makeMesh('sternum_plate', sternumGeo, matIron));
    sternum.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), chestCenter[2] - 0.008 * S);
    trunk.upperTorsoHost.add(sternum);
    sternumGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), chestCenter[2] + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    });
    const rCore = 0.036 * S;
    const coreGeo = makeLatheProfile([[0, -rCore * 1.4], [rCore, 0], [0, rCore * 1.4]], 8);
    corePivot.add(markNamedPart(makeMesh('soul_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const barGeo = makeRoundedBox(0.014 * S, 0.095 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const bar = makeMesh(`core_cage_${sgn > 0 ? 'l' : 'r'}`, barGeo, matBrass);
        bar.position.set(sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), chestCenter[2] + 0.014 * S);
        trunk.upperTorsoHost.add(bar);
        barGeo.dispose();
    }

    const backSliceMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const spineRackGeo = makeRoundedBox(0.072 * S, 0.28 * S, 0.032 * S, 0.01 * S, 2, 2.3);
    const spineRack = markNamedPart(makeMesh('dorsal_spine_bracket', spineRackGeo, matIron));
    spineRack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backSliceMid[2] - 0.006 * S);
    trunk.upperTorsoHost.add(spineRack);
    spineRackGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const vy = (0.18 + i * 0.062) * S;
        const bPt = torsoSpec.evalOuterSurfaceAt(vy, Math.PI, 0.002 * S);
        const vGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.012 * S], [0.014 * S, 0.048 * S], [0, 0.068 * S]], 8);
        const vMesh = makeMesh(`dorsal_vertebra_${i + 1}`, vGeo, matBone);
        vMesh.position.set(0, trunk.toUpperTorsoY(vy), bPt[2] - 0.01 * S);
        vMesh.rotation.x = -Math.PI * 0.58;
        trunk.upperTorsoHost.add(vMesh);
        vGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ossuary_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.014 * S], [0.042 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const buckleMesh = markNamedPart(makeMesh('belt_skull_medallion', buckleGeo, matBrass));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(0, bucklePt[1], bucklePt[2] - 0.006 * S);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_skull_emblem', buckleMesh, matMedallion, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        inBackMountSpace: false, strapWidth: 0.044 * S, strapThick: 0.014 * S, clearance: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, frac] of [[1, 0.35], [2, 0.72]]) {
        const cy = (0.11 + (L.torsoH * 0.90 - 0.11) * frac) * S;
        const cAng = -1.05 + (0.55 - (-1.05)) * frac;
        const cPt = torsoSpec.evalOuterSurfaceAt(cy, cAng, 0.018 * S);
        const claspGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const clasp = makeMesh(`bandolier_clasp_${idx}`, claspGeo, matBrass);
        clasp.position.set(cPt[0], cPt[1], cPt[2]);
        clasp.rotation.y = cAng;
        trunk.torsoPivot.add(clasp);
        claspGeo.dispose();
    }

    const relicGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.058 * S, 0.022 * S, 2, 2.4, 0.85);
    const relicMesh = markNamedPart(makeMesh('hip_trophy_relic_r', relicGeo, matBone));
    relicMesh.position.set(-(pelvisW * 0.50 + 0.012 * S), -0.01 * S, 0.03 * S);
    relicMesh.rotation.z = 0.16;
    trunk.hipsPivot.add(relicMesh);
    relicGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.105 * S) + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 40], z: [-18, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.36 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.12,
        curveZ: -0.05 * S, wrapCurvX: 1.1, pleatAmp: 0.01 * S, pleatCount: 3, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('rear_tomb_tabard', tabardGeo, matCloth, {
        boneCount: 3, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    if (tabardRig.mesh) tabardRig.mesh.receiveShadow = false;
    for (let i = 0; i < tabardRig.bones.length; i++) {
        registerJoint(tabardRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 40], z: [-18, 18] }
        });
    }
    tabardGeo.dispose();

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.06, 0.12 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.102 * S, 0.018 * S], [0.088 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('neck_iron_gorget', collarGeo, matIron);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const socketGeo = new THREE.SphereGeometry(rEye * 1.18, 12, 10);
        const socketMesh = makeMesh(`eye_socket_${sgn > 0 ? 'l' : 'r'}`, socketGeo, matMarrow, false);
        snapToSurface(socketMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.52
        });
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: pal.marrow,
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matMarrow, lip: matMarrow, oralCavity: matMarrow, teeth: matBone, tongue: matCore
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: coreHex
    });

    const jawMount = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot;
    addSocket('mouth_fx', jawMount, [0, -0.02 * S, L.headRz * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    const hornSides = [
        { side: 'l', sgn: 1, lenScale: 1.0, broken: false },
        { side: 'r', sgn: -1, lenScale: 0.56, broken: true }
    ];
    for (const hCfg of hornSides) {
        const p0 = evalVinylHeadPoint(L.headH, hCfg.sgn * 48, 46, -0.014 * S);
        const p1 = [p0[0] + hCfg.sgn * 0.08 * S, p0[1] + 0.07 * S * hCfg.lenScale, p0[2] - 0.03 * S];
        const p2 = [p0[0] + hCfg.sgn * 0.13 * S * hCfg.lenScale, p0[1] + 0.16 * S * hCfg.lenScale, p0[2] - 0.07 * S * hCfg.lenScale];
        const hornGeo = makeTaperedTube([p0, p1, p2], [0.032 * S, 0.022 * S, hCfg.broken ? 0.015 * S : 0.005 * S], 12, 10);
        const hornMesh = makeMesh(`skull_horn_${hCfg.side}`, hornGeo, matBone);
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        if (hCfg.broken) {
            const bandGeo = new THREE.TorusGeometry(0.023 * S, 0.006 * S, 8, 12);
            const band = makeMesh('broken_horn_iron_band', bandGeo, matBrass);
            band.position.set(p1[0], p1[1] + L.headH * 0.46, p1[2]);
            band.rotation.set(0.5, 0, hCfg.sgn * 0.7);
            trunk.headPivot.add(band);
            bandGeo.dispose();
        }
    }

    if (headgearStyle === 'bare_skull') {
        const ridgePts = [
            evalVinylHeadPoint(L.headH, 0, 56, -0.005 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.012 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.010 * S),
            evalVinylHeadPoint(L.headH, 180, 26, -0.004 * S)
        ];
        const ridgeGeo = makeTaperedTube(ridgePts, [0.012 * S, 0.020 * S, 0.018 * S, 0.010 * S], 12, 8, { widthHint: [1, 0, 0] });
        const ridgeMesh = markNamedPart(makeMesh('cranial_bone_crest', ridgeGeo, matIron));
        ridgeMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(ridgeMesh);
        ridgeGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const crownY = L.headH * 0.78;
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.90, 0], [L.headRx * 0.96, 0.028 * S], [L.headRx * 0.90, 0.056 * S], [0, 0.056 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('ossuary_crown_band', crownBandGeo, matIron));
        crownBand.position.set(0, crownY, -0.008 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = ((i - 2) / 2) * 1.15;
            const spikeH = (i === 2 ? 0.13 : i === 1 || i === 3 ? 0.095 : 0.072) * S;
            const rSpike = (i === 2 ? 0.022 : 0.016) * S;
            const sGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.55, spikeH * 0.55], [0, spikeH]], 8);
            const sMesh = makeMesh(`crown_spike_${i + 1}`, sGeo, i === 2 ? matBrass : matBone);
            sMesh.position.set(Math.sin(ang) * L.headRx * 0.86, crownY + 0.042 * S, Math.cos(ang) * L.headRz * 0.86 - 0.008 * S);
            sMesh.rotation.z = -Math.sin(ang) * 0.22;
            sMesh.rotation.x = Math.cos(ang) * 0.12;
            trunk.headPivot.add(sMesh);
            sGeo.dispose();
        }

        const cGemGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, 0], [0, 0.022 * S]], 8);
        const cGem = makeMesh('crown_soul_gem', cGemGeo, matCore, false);
        cGem.position.set(0, crownY + 0.032 * S, L.headRz * 0.96);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    } else if (headgearStyle === 'dread_helm') {
        const helmCfg = {
            style: 'combat_helm',
            crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.12,
            faceOpenHalfWDeg: 56, browPeak: 0.024 * S, napeFlare: 0.020 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('dread_warlord_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('dread_helm_visor', visorGeo, matCore, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const finPts = [
            evalVinylHeadPoint(L.headH, 0, 62, 0.025 * S),
            evalVinylHeadPoint(L.headH, 0, 88, 0.072 * S),
            evalVinylHeadPoint(L.headH, 180, 68, 0.068 * S),
            evalVinylHeadPoint(L.headH, 180, 28, 0.026 * S)
        ];
        const finGeo = makeTaperedTube(finPts, [0.014 * S, 0.026 * S, 0.022 * S, 0.012 * S], 12, 8, { widthHint: [1, 0, 0] });
        const finMesh = makeMesh('dread_helm_crest', finGeo, matBrass);
        finMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 0.75;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.38, yEndFrac: 0.72,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_band_${side}`, armBandGeo, matIron));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`ossuary_bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const elbowSpikeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.012 * S, 0.042 * S], [0, 0.068 * S]], 8);
        const elbowSpike = makeMesh(`elbow_spike_${side}`, elbowSpikeGeo, matBone);
        elbowSpike.position.set(sgn * 0.046 * S, -0.028 * S, -0.024 * S);
        elbowSpike.rotation.set(-0.6, 0, -sgn * 1.15);
        arm.lowerAttachFrame.add(elbowSpike);
        elbowSpikeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        const knuckleGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const knuckle = makeMesh(`gauntlet_knuckle_${side}`, knuckleGeo, matBrass);
        knuckle.position.set(mitten.gripLocalPos[0] + sgn * 0.022 * S, mitten.gripLocalPos[1] + 0.012 * S, mitten.gripLocalPos[2]);
        mitten.host.add(knuckle);
        knuckleGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.6 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.72 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matIron);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            capMesh.position.set(sgn * 0.028 * S, 0.018 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = (0.145 + (pauldronsTier - 2) * 0.032) * S;
            const pH = (0.155 + (pauldronsTier - 2) * 0.024) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.8 / pW, 1.5 / pH, { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.84, 0.022 * S, pH * 0.72, 0.008 * S, 2, 2.3);
            const rimMesh = makeMesh(`pauldron_trim_${side}`, rimGeo, matBrass);
            rimMesh.position.set(sgn * (pW * 0.34), 0.046 * S, 0);
            rimMesh.rotation.z = -sgn * 0.34;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            const spikeCount = pauldronsTier >= 3 ? 2 : 1;
            for (let k = 0; k < spikeCount; k++) {
                const sLen = (k === 0 ? 0.13 : 0.095) * S;
                const spGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, sLen * 0.55], [0, sLen]], 8);
                const spMesh = makeMesh(`pauldron_spike_${side}_${k + 1}`, spGeo, matBone);
                spMesh.position.set(sgn * (pW * (0.36 + k * 0.24)), 0.045 * S - k * 0.018 * S, (k === 0 ? 0.01 : -0.025) * S);
                spMesh.rotation.z = -sgn * (0.42 + k * 0.32);
                pPivot.add(spMesh);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * limScale), Math.round(upperSpec.limitsDeg.x[1] * limScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.54,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`ossuary_greave_${side}`, greaveGeo, matIron)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.078 * S, 0.044 * S, 0.018 * S, 2, 2.3, 0.88), 0.10);
        const kneeMesh = makeMesh(`knee_skull_guard_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.02 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matMarrow, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_colossus_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
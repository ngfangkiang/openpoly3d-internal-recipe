// Asset: werewolf | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bipedal werewolf with feral snout, articulated wolf ears, skinned tail, clawed paws, and asymmetric bone/iron pauldron.

export const meta = {
    id: 'werewolf',
    name: 'Werewolf',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'beast_tail', 'articulated_ears'],
    sceneTags: ['character', 'werewolf', 'monster', 'beastkin', 'orc_monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_ash', options: ['timber_ash', 'bloodmoon_obsidian', 'frost_alpha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Timber Stalker', values: { colorway: 'timber_ash', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, hasTail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Pup', values: { colorway: 'timber_ash', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, hasTail: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Frost Alpha', values: { colorway: 'frost_alpha', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, hasTail: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bloodmoon Frenzy', values: { colorway: 'bloodmoon_obsidian', accentColor: '#FF3B6B', buildWidth: 1.18, pauldronsTier: 2, hasTail: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armored Ravager', values: { colorway: 'bloodmoon_obsidian', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 3, hasTail: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['silver_hunter_crossbow', 'cursed_moon_amulet', 'gothic_iron_lantern', 'haunted_forest_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_ash', 'bloodmoon_obsidian', 'frost_alpha'], 'timber_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasTail = options.hasTail !== undefined ? Boolean(options.hasTail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasTail, nightMode, scale: S });

    const PALETTES = {
        timber_ash: {
            fur: '#5B5F68', belly: '#CFC5B2', mane: '#343740', tunic: '#6B4628',
            leather: '#452D1E', metal: '#9EA8B4', bone: '#E6DAC4', nose: '#24272E', eye: '#FF9E2C'
        },
        bloodmoon_obsidian: {
            fur: '#363A46', belly: '#8C8594', mane: '#232630', tunic: '#7A2834',
            leather: '#2E2226', metal: '#B8C4D0', bone: '#E0D4BE', nose: '#1C1E24', eye: '#FF3B6B'
        },
        frost_alpha: {
            fur: '#7D8C9E', belly: '#E6EEF5', mane: '#4A5768', tunic: '#2E4E6E',
            leather: '#4A3A30', metal: '#D4A24C', bone: '#F2ECE0', nose: '#252B34', eye: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.timber_ash;
    const eyeHex = resolveHex(accentColor, pal.eye);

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
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLength: 0.50 * S
    });

    const matFur = makeMat('mat_wolf_fur', 'primary_surface', { color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.70 });
    const matBelly = makeMat('mat_wolf_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMane = makeMat('mat_wolf_mane', 'primary_surface', { color: pal.mane, roughness: 0.50, metalness: 0.04, aoBottom: 0.72 });
    const matTunic = makeMat('mat_wolf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_wolf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBone = makeMat('mat_wolf_bone', 'stone_mineral', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone' });
    const matNose = makeMat('mat_wolf_nose', 'secondary_trim', { color: pal.nose, roughness: 0.16, metalness: 0.08 });
    const matEyeGlow = makeMat('mat_wolf_eye_glow', 'emissive_core', {
        color: eyeHex, roughness: 0.12, metalness: 0.10,
        emissive: eyeHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: eyeHex, dayEmissiveIntensity: 0.30, nightEmissive: eyeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matLunarSigil = makeCanvasDecal('mat_lunar_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1D212B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = eyeHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = eyeHex;
        ctx.beginPath();
        ctx.arc(cx - w * 0.03, cy, rad * 0.52, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx.arc(cx + w * 0.10, cy, rad * 0.42, 1.50 * Math.PI, 0.50 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        for (const ox of [-0.14, 0, 0.14]) {
            ctx.beginPath();
            ctx.moveTo(cx + w * (ox - 0.08), cy - h * 0.22);
            ctx.lineTo(cx + w * (ox + 0.10), cy + h * 0.22);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18,
        emissive: eyeHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: eyeHex, dayEmissiveIntensity: 0.22, nightEmissive: eyeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_ash;
        const eHex = rHex(applied.accentColor, p.eye);
        if (matByName.mat_wolf_fur) matByName.mat_wolf_fur.color.set(p.fur);
        if (matByName.mat_wolf_belly) matByName.mat_wolf_belly.color.set(p.belly);
        if (matByName.mat_wolf_mane) matByName.mat_wolf_mane.color.set(p.mane);
        if (matByName.mat_wolf_tunic) matByName.mat_wolf_tunic.color.set(p.tunic);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_metal) matByName.mat_wolf_metal.color.set(p.metal);
        if (matByName.mat_wolf_bone) matByName.mat_wolf_bone.color.set(p.bone);
        if (matByName.mat_wolf_nose) matByName.mat_wolf_nose.color.set(p.nose);
        if (matByName.mat_wolf_eye_glow) {
            matByName.mat_wolf_eye_glow.color.set(eHex);
            setDayEmissive(matByName.mat_wolf_eye_glow, eHex, 0.30);
            setNightEmissive(matByName.mat_wolf_eye_glow, eHex, 1.40);
        }
        if (matByName.mat_lunar_sigil) {
            setDayEmissive(matByName.mat_lunar_sigil, eHex, 0.22);
            setNightEmissive(matByName.mat_lunar_sigil, eHex, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.78, hipFlare: 0.88
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTunic));
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 88, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wolf_tattered_vest', vestGeo, matTunic)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wolf_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('wolf_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const hipFangPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0.85, 0.006 * S);
    const hipFangGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.006 * S], [0.013 * S, 0.045 * S], [0.005 * S, 0.082 * S], [0, 0.094 * S]], 8);
    const hipFang = makeMesh('belt_trophy_fang', hipFangGeo, matBone);
    hipFang.position.set(hipFangPos[0], hipFangPos[1], hipFangPos[2]);
    hipFang.rotation.set(Math.PI + 0.18, 0, 0.25);
    trunk.torsoPivot.add(hipFang);
    hipFangGeo.dispose();

    const rearPouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI - 0.42, 0.004 * S);
    const rearPouchGeo = makeRoundedBox(0.082 * S, 0.088 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const rearPouch = makeMesh('belt_rear_pouch', rearPouchGeo, matLeather);
    rearPouch.position.set(rearPouchPos[0], rearPouchPos[1], rearPouchPos[2]);
    rearPouch.rotation.y = -0.42;
    trunk.torsoPivot.add(rearPouch);
    rearPouchGeo.dispose();

    for (const [idx, az] of [-0.36, 0, 0.36].entries()) {
        const yTuft = L.torsoH * (idx === 1 ? 0.62 : 0.66);
        const pBase = torsoSpec.evalSurfaceAt(yTuft, az, -0.008 * S);
        const pMid = torsoSpec.evalSurfaceAt(yTuft - 0.055 * S, az * 1.05, 0.024 * S);
        const pTip = torsoSpec.evalSurfaceAt(yTuft - 0.115 * S, az * 1.12, 0.012 * S);
        const tuftGeo = makeTaperedTube([pBase, pMid, pTip], [0.028 * S, 0.036 * S, 0.006 * S], 8, 6, {
            profile: 'blade_lock', aspect: 1.25, widthHint: [1, 0, 0]
        });
        const tuftMesh = makeMesh(`chest_fur_tuft_${idx + 1}`, tuftGeo, matBelly);
        tuftMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(tuftMesh);
        tuftGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('wolf_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const rMed = 0.038 * S;
    const medAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.14, 0.020 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [medAnchor[0], trunk.toUpperTorsoY(medAnchor[1]), medAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const medFrameGeo = makeLatheProfile([
        [0, -0.012 * S], [rMed * 0.88, -0.012 * S], [rMed, -0.004 * S], [rMed, 0.008 * S], [rMed * 0.86, 0.012 * S], [0, 0.012 * S]
    ], 16);
    medFrameGeo.rotateX(Math.PI * 0.5);
    const medFrame = markNamedPart(makeMesh('lunar_medallion_frame', medFrameGeo, matMetal));
    corePivot.add(medFrame);
    medFrameGeo.dispose();
    mountSurfaceDecal('decal_lunar_sigil', medFrame, matLunarSigil, [rMed * 1.56, rMed * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreGemGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleZ: 0.65 });
    const coreGem = makeMesh('lunar_medallion_gem', coreGemGeo, matEyeGlow, false);
    coreGem.position.set(0, -rMed * 0.92, 0.006 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const yBack = L.torsoH * (0.86 - i * 0.15);
        const pRoot = torsoSpec.evalOuterSurfaceAt(yBack, Math.PI, -0.010 * S);
        const pMid = torsoSpec.evalOuterSurfaceAt(yBack - 0.03 * S, Math.PI, 0.032 * S);
        const pTip = torsoSpec.evalOuterSurfaceAt(yBack - 0.08 * S, Math.PI, 0.056 * S);
        const spineTuftGeo = makeTaperedTube([pRoot, pMid, pTip], [0.026 * S, 0.030 * S, 0.006 * S], 8, 6, {
            profile: 'blade_lock', aspect: 1.35, widthHint: [1, 0, 0]
        });
        const spineTuft = makeMesh(`dorsal_mane_tuft_${i + 1}`, spineTuftGeo, matMane);
        spineTuft.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(spineTuft);
        spineTuftGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.52, Math.PI - 0.35, 0.006 * S);
    const backShacklePlate = makeMesh('back_shackle_plate', makeRoundedBox(0.072 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4), matMetal);
    backShacklePlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    backShacklePlate.rotation.y = -0.35;
    trunk.upperTorsoHost.add(backShacklePlate);

    const rChain = 0.024 * S;
    for (let c = 0; c < 2; c++) {
        const linkGeo = new THREE.TorusGeometry(rChain, 0.0065 * S, 7, 14);
        const linkMesh = makeMesh(`back_chain_link_${c + 1}`, linkGeo, matMetal);
        linkMesh.position.set(backPlatePos[0] - c * 0.008 * S, trunk.toUpperTorsoY(backPlatePos[1] - 0.038 * S - c * 0.034 * S), backPlatePos[2] - 0.018 * S);
        linkMesh.rotation.y = c % 2 === 0 ? 0.2 : Math.PI * 0.5;
        trunk.upperTorsoHost.add(linkMesh);
        linkGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.070 * S, 0.12 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + 0.25;
        const rCollar = 0.088 * S;
        const collarTuftGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.25, seed: 31 + k });
        const collarTuft = makeMesh(`neck_ruff_${k + 1}`, collarTuftGeo, k === 0 || k === 5 ? matBelly : matMane);
        collarTuft.position.set(Math.sin(ang) * rCollar, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), Math.cos(ang) * rCollar);
        collarTuft.rotation.set(0.22 * Math.cos(ang), ang, -0.22 * Math.sin(ang));
        trunk.upperTorsoHost.add(collarTuft);
        collarTuftGeo.dispose();
    }

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('wolf_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.mane, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -2, normalOffset: -rEye * 0.22 });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 9, 10, 0.008 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.014 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 36, 13, 0.004 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + headCenterY, bInner[2]],
            [bMid[0], bMid[1] + headCenterY, bMid[2]],
            [bOuter[0], bOuter[1] + headCenterY, bOuter[2]]
        ], [0.016 * S, 0.020 * S, 0.010 * S], 8, 6, { profile: 'd_trim', aspect: 0.8 });
        trunk.headPivot.add(makeMesh(`wolf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matMane));
        browGeo.dispose();

        const cBase = evalVinylHeadPoint(L.headH, sgn * 66, -14, -0.010 * S);
        const cMid = evalVinylHeadPoint(L.headH, sgn * 82, -16, 0.036 * S);
        const cTip = evalVinylHeadPoint(L.headH, sgn * 96, -24, 0.064 * S);
        const cheekGeo = makeTaperedTube([
            [cBase[0], cBase[1] + headCenterY, cBase[2]],
            [cMid[0], cMid[1] + headCenterY, cMid[2]],
            [cTip[0], cTip[1] + headCenterY, cTip[2]]
        ], [0.036 * S, 0.034 * S, 0.007 * S], 8, 6, { profile: 'blade_lock', aspect: 1.2 });
        trunk.headPivot.add(makeMesh(`cheek_ruff_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBelly));
        cheekGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFur, nose: matNose, lip: matLeather, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: roleProfile.mouthStyle === 'tusked_jaw' ? 'tusked_jaw' : 'tusked_jaw'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matMane, { showCap: false, hasTail: true, claspMat: matMetal });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 52, 54, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + headCenterY, earBase[2]], {
            role: 'ear_flap', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-22, 22] }
        });
        const earOuterGeo = makeTaperedTube([
            [0, -0.010 * S, 0],
            [sgn * 0.034 * S, 0.068 * S, -0.010 * S],
            [sgn * 0.064 * S, 0.145 * S, -0.026 * S]
        ], [0.044 * S, 0.032 * S, 0.006 * S], 10, 8, { profile: 'blade_lock', aspect: 1.35, widthHint: [sgn, 0.25, 0] });
        earPivot.add(markNamedPart(makeMesh(`wolf_ear_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube([
            [sgn * 0.006 * S, 0.008 * S, 0.014 * S],
            [sgn * 0.030 * S, 0.062 * S, 0.008 * S],
            [sgn * 0.050 * S, 0.116 * S, -0.004 * S]
        ], [0.024 * S, 0.018 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', aspect: 0.9, widthHint: [sgn, 0.25, 0] });
        earPivot.add(makeMesh(`wolf_ear_inner_${side}`, earInnerGeo, matBelly));
        earInnerGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 7, 14);
            const earRing = makeMesh('wolf_ear_ring_l', earRingGeo, matMetal);
            earRing.position.set(0.044 * S, 0.088 * S, 0.004 * S);
            earRing.rotation.set(0.3, 0.85, 0.15);
            earPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    const rClaw = 0.009 * S;
    const clawGeo = makeLatheProfile([[0, 0], [rClaw, 0.004 * S], [rClaw * 0.72, 0.022 * S], [0, 0.040 * S]], 7);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const shackleGeo = new THREE.TorusGeometry(0.062 * S, 0.010 * S, 8, 16);
        const shackleMesh = makeMesh(`wrist_shackle_${side}`, shackleGeo, matMetal);
        shackleMesh.position.set(0, -L.lowerArmLen * 0.72, 0);
        shackleMesh.rotation.x = Math.PI * 0.5;
        arm.lowerAttachFrame.add(shackleMesh);
        shackleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        for (const [ci, cz] of [-0.020 * S, 0, 0.020 * S].entries()) {
            const cMesh = makeMesh(`hand_claw_${side}_${ci + 1}`, clawGeo, matBone);
            cMesh.position.set(sgn * 0.010 * S, mitten.gripLocalPos[1] - 0.036 * S, cz + 0.012 * S);
            cMesh.rotation.set(Math.PI + 0.35, 0, -sgn * 0.18);
            mitten.host.add(cMesh);
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasPauldronOnSide = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasPauldronOnSide) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rSpike = 0.014 * S;
            const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0.006 * S], [rSpike * 0.55, 0.044 * S], [0, 0.068 * S]], 8);
            for (const [si, sz] of [-0.028 * S, 0.028 * S].entries()) {
                const sp = makeMesh(`pauldron_spike_${side}_${si + 1}`, spikeGeo, matBone);
                sp.position.set(sgn * (pW * 0.42), 0.052 * S, sz);
                sp.rotation.set(sz * 4.2, 0, -sgn * 0.52);
                pPivot.add(sp);
            }
            spikeGeo.dispose();
        } else if (side === 'r') {
            const bandGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.30, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh('armband_leather_r', bandGeo, matLeather));
            bandGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const trouserGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.10, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.016 * S
        });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`torn_trouser_${side}`, trouserGeo, matTunic)));
        trouserGeo.dispose();

        const ankleGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`ankle_wrap_${side}`, ankleGeo, matLeather));
        ankleGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matFur, sole: matNose, hardware: matBone
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, hasToeCap: true, hasBuckle: false, scale: S });

        if (bootRes && bootRes.group) {
            for (const [ti, tx] of [-0.024 * S, 0, 0.024 * S].entries()) {
                const toeClaw = makeMesh(`paw_claw_${side}_${ti + 1}`, clawGeo, matBone);
                toeClaw.position.set(tx, -L.soleH * 0.20, 0.132 * S);
                toeClaw.rotation.set(Math.PI * 0.48 + (rand() - 0.5) * 0.06, 0, 0);
                bootRes.group.add(toeClaw);
            }
        }
    }
    clawGeo.dispose();

    if (hasTail) {
        const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(pelvisD * 0.44)], {
            role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
        });
        const tailRes = makeSkinnedTube('wolf_tail', [
            [0, 0.010 * S, 0.032 * S],
            [0, -0.020 * S, -0.14 * S],
            [0, 0.032 * S, -0.30 * S],
            [0, 0.125 * S, -0.43 * S],
            [0, 0.195 * S, -0.50 * S]
        ], [0.048 * S, 0.074 * S, 0.092 * S, 0.068 * S, 0.018 * S], matFur, {
            boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: false, tubularSeg: 14, radialSeg: 10
        });
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
        }
        const tipTuftGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.55, seed: 77 });
        const tipTuft = makeMesh('wolf_tail_tip', tipTuftGeo, matBelly);
        tipTuft.position.set(0, 0.008 * S, -0.020 * S);
        tailRes.tipBone.add(tipTuft);
        tipTuftGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0.02 * S, 0.15 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.50, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_werewolf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const rigMetrics = {
        legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
        hipHeight: Number(L.hipY.toFixed(4)),
        upperLegLength: Number(L.upperLegLen.toFixed(4)),
        lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
        upperArmLength: Number(L.upperArmLen.toFixed(4)),
        lowerArmLength: Number(L.lowerArmLen.toFixed(4))
    };
    if (hasTail) rigMetrics.tailLength = Number(L.tailLength.toFixed(4));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics
    });
}
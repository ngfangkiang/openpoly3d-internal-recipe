// Asset: troll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character (biped_humanoid, vinyl_chibi)
// Role: orc_monster — Mossback Cave Troll with tusked jaw, articulated ears, skinned tail & tribal rune totem

export const meta = {
    id: 'troll',
    name: 'Mossback Cave Troll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'troll', 'orc', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_troll', options: ['moss_troll', 'cave_granite', 'frost_troll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk', options: ['mohawk', 'bone_crown', 'war_topknot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossback Bruiser', values: { colorway: 'moss_troll', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Cave Scout', values: { colorway: 'moss_troll', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'war_topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Granite Warlord', values: { colorway: 'cave_granite', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Rune Shaman', values: { colorway: 'frost_troll', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crag Ravager', values: { colorway: 'cave_granite', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'war_topknot', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['troll_spiked_club', 'mossy_cave_totem', 'bone_war_shield', 'swamp_bridge_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_troll', 'cave_granite', 'frost_troll'], 'moss_troll');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.32, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk', 'bone_crown', 'war_topknot'], 'mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_troll: {
            skin: '#5E8F56', blush: '#7FA86A', hide: '#5A3A22', cloth: '#943E32',
            bone: '#E6DAC2', metal: '#505864', hair: '#2B3629', stone: '#646E66', rune: '#5CFF4A'
        },
        cave_granite: {
            skin: '#6F7A82', blush: '#848C94', hide: '#4A3628', cloth: '#A35C2E',
            bone: '#DFD4BE', metal: '#C49240', hair: '#282C35', stone: '#545B66', rune: '#FF9E2C'
        },
        frost_troll: {
            skin: '#5C8EA8', blush: '#7BAAC2', hide: '#3A4354', cloth: '#2D588A',
            bone: '#E3EDF2', metal: '#7E8FA1', hair: '#233242', stone: '#6B8292', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_troll;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        rEye: 0.062 * 0.42 * S,
        rNeckTop: 0.062 * S,
        rNeckBot: 0.070 * S,
        rArmTop: 0.070 * S,
        rArmJoint: 0.056 * S,
        rArmEnd: 0.048 * S,
        rLegTop: 0.080 * S,
        rLegJoint: 0.064 * S,
        rLegEnd: 0.054 * S
    });

    const matSkin = makeMat('mat_troll_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBlush = makeMat('mat_troll_blush', 'organic_skin', { color: pal.blush, roughness: 0.46, metalness: 0.02 });
    const matHide = makeMat('mat_troll_hide', 'secondary_trim', { color: pal.hide, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_troll_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_troll_bone', 'stone_mineral', { color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_troll_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_troll_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matStone = makeMat('mat_troll_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRune = makeMat('mat_troll_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matTotemDecal = makeCanvasDecal('mat_troll_totem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#363C42';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.048;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.18);
        ctx.lineTo(cx, cy - r * 0.54);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.18);
        ctx.moveTo(cx - r * 0.34, cy + r * 0.26);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.26);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.52, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_troll;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_troll_skin) matByName.mat_troll_skin.color.set(p.skin);
        if (matByName.mat_troll_blush) matByName.mat_troll_blush.color.set(p.blush);
        if (matByName.mat_troll_hide) matByName.mat_troll_hide.color.set(p.hide);
        if (matByName.mat_troll_cloth) matByName.mat_troll_cloth.color.set(p.cloth);
        if (matByName.mat_troll_bone) matByName.mat_troll_bone.color.set(p.bone);
        if (matByName.mat_troll_metal) matByName.mat_troll_metal.color.set(p.metal);
        if (matByName.mat_troll_hair) matByName.mat_troll_hair.color.set(p.hair);
        if (matByName.mat_troll_stone) matByName.mat_troll_stone.color.set(p.stone);
        if (matByName.mat_troll_rune) {
            matByName.mat_troll_rune.color.set(g);
            setDayEmissive(matByName.mat_troll_rune, g, 0.22);
            setNightEmissive(matByName.mat_troll_rune, g, 1.40);
        }
        if (matByName.mat_troll_totem_decal) {
            setDayEmissive(matByName.mat_troll_totem_decal, g, 0.16);
            setNightEmissive(matByName.mat_troll_totem_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.90, hipFlare: 1.04
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matHide);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('troll_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        openFrontDeg: 86, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_hide_vest', vestGeo, matHide)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_war_belt', beltGeo, matHide)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.028 * S, 0.012 * S, 2, 2.3), 0.10);
    const buckleMesh = makeMesh('troll_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const gemGeo = makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.05, scaleY: 1.2, scaleZ: 0.72, seed: 11 }));
    const gemMesh = makeMesh('troll_belt_rune_gem', gemGeo, matRune, false);
    gemMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.013 * S);
    trunk.torsoPivot.add(gemMesh);
    gemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, sgn * 0.58, 0.004 * S);
        const studGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.010 * S, 0.016 * S], [0, 0.018 * S]], 8);
        const stud = makeMesh(`belt_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBone, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -sgn * 0.55);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const frontFlapGeo = makeSubdividedSheet(0.17 * S, 0.22 * S, 0.016 * S, {
        segX: 5, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.82, curveZ: 0.032 * S, wrapCurvX: 1.0, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const frontFlap = makeMesh('troll_loincloth_front', frontFlapGeo, matCloth);
    frontFlap.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.008 * S);
    trunk.hipsPivot.add(frontFlap);
    frontFlapGeo.dispose();

    const backFlapGeo = makeSubdividedSheet(0.19 * S, 0.20 * S, 0.016 * S, {
        segX: 5, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.88, curveZ: -0.038 * S, wrapCurvX: -0.9, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const backFlap = makeMesh('troll_loincloth_back', backFlapGeo, matCloth);
    backFlap.position.set(0, 0.055 * S, -(pelvisD * 0.5 + 0.008 * S));
    trunk.hipsPivot.add(backFlap);
    backFlapGeo.dispose();

    // Hero Asymmetry 1: Diagonal tribal bandolier strap from left shoulder to right hip + left hip pouch
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.012 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.012 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.052 * S, strapThick: 0.015 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_bandolier', bandGeo, matHide)));
    bandGeo.dispose();

    const pouchGeo = makeRoundedBox(0.088 * S, 0.098 * S, 0.062 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = makeMesh('troll_hip_pouch_l', pouchGeo, matHide);
    pouchMesh.position.set(pelvisW * 0.5 + 0.022 * S, 0.02 * S, 0.02 * S);
    pouchMesh.rotation.set(0, 0.14, -0.10);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('troll_pouch_clasp_l', pouchClaspGeo, matBone, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.052 * S, 0.028 * S, 0.035 * S);
    pouchClasp.rotation.set(0, 0.2, -0.10);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Fang Necklace around neck base
    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rC = 0.084 * S;
        collarPts.push([Math.sin(ang) * rC, trunk.toUpperTorsoY(L.torsoH - 0.015 * S - Math.max(0, Math.cos(ang)) * 0.032 * S), Math.cos(ang) * (rC + 0.012 * S)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 20, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('troll_fang_necklace', collarGeo, matHide));
    collarGeo.dispose();

    for (const [idx, ang] of [-0.42, 0, 0.42].entries()) {
        const fLen = idx === 1 ? 0.058 * S : 0.044 * S;
        const fangGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.004 * S], [0.009 * S, fLen * 0.55], [0.003 * S, fLen * 0.92], [0, fLen]], 8);
        const fang = makeMesh(`necklace_fang_${idx + 1}`, fangGeo, matBone, false);
        fang.position.set(Math.sin(ang) * 0.092 * S, trunk.toUpperTorsoY(L.torsoH - 0.044 * S), Math.cos(ang) * 0.104 * S);
        fang.rotation.set(Math.PI + 0.24, 0, -ang * 0.45);
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();
    }

    // Back-View Focal Anchor: Mossback stone ridge + tribal rune medallion
    const backStoneSpecs = [
        { yFrac: 0.76, x: 0.014 * S, r: 0.068 * S, sX: 1.25, sY: 0.95, sZ: 0.72, rotY: 0.14 },
        { yFrac: 0.54, x: -0.042 * S, r: 0.054 * S, sX: 1.10, sY: 0.92, sZ: 0.68, rotY: -0.22 },
        { yFrac: 0.52, x: 0.052 * S, r: 0.048 * S, sX: 1.05, sY: 0.88, sZ: 0.66, rotY: 0.28 }
    ];
    backStoneSpecs.forEach((st, idx) => {
        const bPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * st.yFrac, Math.PI, -0.006 * S);
        const stGeo = makeFaceted(makeSmoothBlob(st.r, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: st.sX, scaleY: st.sY, scaleZ: st.sZ, seed: 31 + idx * 7 }));
        const stMesh = makeMesh(`back_moss_stone_${idx + 1}`, stGeo, matStone);
        stMesh.position.set(bPt[0] + st.x, trunk.toUpperTorsoY(bPt[1]), bPt[2] - 0.012 * S);
        stMesh.rotation.set(-0.14, st.rotY, (rand() - 0.5) * 0.12);
        trunk.upperTorsoHost.add(stMesh);
        stGeo.dispose();
    });

    const discPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, Math.PI, 0.008 * S);
    const discGeo = makeLatheProfile([[0, -0.012 * S], [0.068 * S, -0.012 * S], [0.072 * S, 0.006 * S], [0.062 * S, 0.014 * S], [0, 0.014 * S]], 16);
    const totemDisc = markNamedPart(makeMesh('back_totem_disc', discGeo, matStone));
    totemDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    totemDisc.position.set(discPos[0], trunk.toUpperTorsoY(discPos[1]), discPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(totemDisc);
    discGeo.dispose();
    mountSurfaceDecal('back_totem_rune', totemDisc, matTotemDecal, [0.105 * S, 0.105 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Skinned Feral Troll Tail (pure Bone->Bone under hipsPivot)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.015 * S, -(pelvisD * 0.44)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 32], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.03 * S, -0.09 * S],
        [0.01 * S, -0.08 * S, -0.20 * S],
        [0.015 * S, -0.05 * S, -0.30 * S]
    ];
    const tailRig = makeSkinnedTube('troll_tail', tailPts, [0.034 * S, 0.026 * S, 0.019 * S, 0.013 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10
    });
    tailRig.bones.forEach((b) => registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } }));
    const tailTuftGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.9, scaleY: 1.0, scaleZ: 1.35, seed: 47 });
    const tailTuft = makeMesh('troll_tail_tuft', tailTuftGeo, matHair, false);
    tailTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] - 0.012 * S);
    tailRig.tipBone.add(tailTuft);
    tailTuftGeo.dispose();

    // Neck & Vinyl Chibi Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('troll_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const bPt0 = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.008 * S);
        const bPt1 = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.014 * S);
        const bPt2 = evalVinylHeadPoint(L.headH, sgn * 38, 12, 0.006 * S);
        const browGeo = makeTaperedTube([
            [bPt0[0], bPt0[1] + L.headH * 0.46, bPt0[2]],
            [bPt1[0], bPt1[1] + L.headH * 0.46, bPt1[2]],
            [bPt2[0], bPt2[1] + L.headH * 0.46, bPt2[2]]
        ], [0.016 * S, 0.022 * S, 0.013 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin));
        browGeo.dispose();

        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.42, seed: 55 + sgn });
        const blushMesh = makeMesh(`cheek_mark_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matBlush, lip: matSkin, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.015 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // Articulated Pointed Troll Ears + Asymmetric Iron Ear Ring (Left Ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_hinge', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.068 * S, 0.012 * S, -0.024 * S],
            [sgn * 0.135 * S, 0.028 * S, -0.056 * S],
            [sgn * 0.185 * S, 0.042 * S, -0.078 * S]
        ], [0.036 * S, 0.030 * S, 0.018 * S, 0.005 * S], 12, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] });
        earPivot.add(markNamedPart(makeMesh(`troll_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
            const earRing = makeMesh('troll_ear_ring_l', ringGeo, matMetal, false);
            earRing.position.set(0.118 * S, 0.016 * S, -0.044 * S);
            earRing.rotation.set(0.35, 0.4, 0.2);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    // Structure Knob: Headgear & Hair Style
    if (headgearStyle === 'mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'war_topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.010 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const hBandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(makeMesh('troll_war_headband', hBandGeo, matCloth));
        hBandGeo.dispose();

        const browStudPt = evalVinylHeadPoint(L.headH, 0, 32, 0.018 * S);
        const browStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.020 * S, 0.008 * S, 2, 2.4), 0.12);
        const browStud = makeMesh('troll_brow_emblem', browStudGeo, matBone, false);
        browStud.position.set(browStudPt[0], browStudPt[1] + L.headH * 0.46, browStudPt[2]);
        trunk.headPivot.add(browStud);
        browStudGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.014 * S);
            crownPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('troll_bone_crown', crownGeo, matBone)));
        crownGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isBroken = side === 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 48, 42, 0.004 * S);
            const hPts = isBroken
                ? [
                    [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                    [hBase[0] + sgn * 0.052 * S, hBase[1] + L.headH * 0.46 + 0.048 * S, hBase[2] + 0.018 * S],
                    [hBase[0] + sgn * 0.072 * S, hBase[1] + L.headH * 0.46 + 0.082 * S, hBase[2] + 0.012 * S]
                ]
                : [
                    [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                    [hBase[0] + sgn * 0.068 * S, hBase[1] + L.headH * 0.46 + 0.056 * S, hBase[2] + 0.022 * S],
                    [hBase[0] + sgn * 0.095 * S, hBase[1] + L.headH * 0.46 + 0.128 * S, hBase[2] + 0.008 * S],
                    [hBase[0] + sgn * 0.078 * S, hBase[1] + L.headH * 0.46 + 0.178 * S, hBase[2] - 0.012 * S]
                ];
            const hRadii = isBroken ? [0.028 * S, 0.022 * S, 0.015 * S] : [0.028 * S, 0.022 * S, 0.014 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hPts, hRadii, 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`troll_crown_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();
        }
    }

    // Arms, Bracers, Pauldrons & Vinyl Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.64, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_strap_${side}`, bicepCuffGeo, matHide));
        bicepCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.28, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matHide)));
        bracerGeo.dispose();

        for (const [sIdx, yFrac] of [0.46, 0.72].entries()) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.003 * S], [0.006 * S, 0.022 * S], [0, 0.028 * S]], 7);
            const spike = makeMesh(`bracer_spike_${side}_${sIdx + 1}`, spikeGeo, matMetal, false);
            spike.position.set(sgn * (L.rArmJoint + 0.012 * S), -L.lowerArmLen * yFrac, 0);
            spike.rotation.set(0, 0, -sgn * Math.PI * 0.5);
            arm.lowerAttachFrame.add(spike);
            spikeGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.10
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.35 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matStone : matHide));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.006 * S], [0.014 * S, 0.052 * S], [0.005 * S, 0.088 * S], [0, 0.098 * S]], 8);
            const pSpike = makeMesh(`pauldron_spike_${side}`, pSpikeGeo, matBone);
            pSpike.position.set(sgn * (pW * 0.44), 0.036 * S, 0);
            pSpike.rotation.set(0, 0, -sgn * 0.55);
            pPivot.add(pSpike);
            pSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, pH * 0.68, 0.020 * S, 2.4 / Math.max(0.05, pW * 0.78), 1.2 / Math.max(0.05, pH * 0.68), { oval: 0.72 }), 0.12);
                const trimPlate = makeMesh(`pauldron_tier3_${side}`, trimGeo, matMetal);
                trimPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
                trimPlate.position.set(sgn * (pW * 0.56), -0.028 * S, 0);
                pPivot.add(trimPlate);
                trimGeo.dispose();
            }
        }
    }

    // Legs, Knee Guards & Heavy Troll Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matHide));
        thighWrapGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.088 * S, 0.018 * S, 8.5, 5.2, { oval: 0.76 }), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matStone);
        kneeGuard.position.set(0, -0.028 * S, L.rLegJoint + 0.012 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matHide, sole: matStone, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Humanoid Sockets + Role Extension
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.01 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    // Analytical Physics Colliders (1-6)
    addAutoCollider(animGroup, { name: 'col_troll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(headMesh, { name: 'col_troll_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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
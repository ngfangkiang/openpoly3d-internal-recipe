// Asset: dwarf_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran | Archetype: humanoid_character | Rig: biped_humanoid (hybrid_skinned)
export const meta = {
    id: 'dwarf_shaman',
    name: 'Dwarf Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'shaman', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_clan', options: ['ember_clan', 'frost_peak', 'moss_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['bare_braids', 'antler_crown', 'shaman_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ember Clan Elder', values: { colorway: 'ember_clan', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Apprentice', values: { colorway: 'moss_elder', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Chieftain', values: { colorway: 'ember_clan', accentColor: '#FF9E2C', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit Ritual', values: { colorway: 'frost_peak', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'shaman_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moss Mystic', values: { colorway: 'moss_elder', accentColor: '#3FB950', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'shaman_hood', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['runic_totem_staff', 'dwarven_spirit_lantern', 'ancestral_rune_shrine', 'mountain_clan_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_clan', 'frost_peak', 'moss_elder'], 'ember_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_braids', 'antler_crown', 'shaman_hood'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ember_clan: {
            robe: '#8C3B2B', trim: '#5A3A22', fur: '#D6C3A5', metal: '#D4A24C',
            skin: '#F0BF9E', hair: '#7A3E24', bone: '#E8DFC8', wood: '#6E4726', gem: '#FF9E2C'
        },
        frost_peak: {
            robe: '#2F5C7A', trim: '#3B322C', fur: '#DCE6EE', metal: '#B8C4D0',
            skin: '#EBC3A8', hair: '#9AA6B4', bone: '#E2EAF0', wood: '#4D5560', gem: '#00E5FF'
        },
        moss_elder: {
            robe: '#3B6E4C', trim: '#523B26', fur: '#C7B698', metal: '#C99A49',
            skin: '#EFC09F', hair: '#4B3626', bone: '#E4DAC2', wood: '#7D5632', gem: '#3FB950'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ember_clan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.60 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.28 * S,
        lowerLegLen: 0.28 * S,
        soleH: 0.044 * S,
        rDrum: 0.145 * S,
        drumDepth: 0.052 * S
    });

    const matSkin = makeMat('mat_shaman_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_shaman_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_shaman_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, microKind: 'metal'
    });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matDrumDecal = makeCanvasDecal('mat_shaman_drum_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#E6D6B8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E321E';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#3B2418';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.32, cy + Math.sin(ang) * r * 0.32);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.76, cy + Math.sin(ang) * r * 0.76);
            ctx.stroke();
        }
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.28, cy);
        ctx.lineTo(cx, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.28, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.72, metalness: 0.02,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matBrowRuneDecal = makeCanvasDecal('mat_shaman_brow_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = gemHex;
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.075;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.68);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.moveTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.stroke();
    }, {
        size: 128, roughness: 0.45, metalness: 0.02,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.trim);
        if (matByName.mat_shaman_fur) matByName.mat_shaman_fur.color.set(p.fur);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_skin) matByName.mat_shaman_skin.color.set(p.skin);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.28);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.40);
        }
        if (matByName.mat_shaman_brow_rune) {
            setDayEmissive(matByName.mat_shaman_brow_rune, g, 0.18);
            setNightEmissive(matByName.mat_shaman_brow_rune, g, 1.05);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_coat', coatGeo, matRobe)));
    coatGeo.dispose();

    const furMantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.66, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S
    });
    const furMantle = markNamedPart(makeMesh('shaman_fur_mantle', furMantleGeo, matFur));
    furMantle.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(furMantle);
    furMantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.019 * S, { scaleX: 1.0, scaleY: 1.25, scaleZ: 0.6, amp: 0.04, seed: 11 });
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.82, 0.014 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.95, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('spirit_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const talY = L.torsoH * (0.64 - i * 0.22);
        const talAng = 0.42 - i * 0.62;
        const talPos = torsoSpec.evalOuterSurfaceAt(talY, talAng, 0.026 * S);
        const talGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const talMesh = makeMesh(`bandolier_talisman_${i + 1}`, talGeo, i === 0 ? matBone : matMetal);
        talMesh.position.set(talPos[0], talPos[1], talPos[2]);
        talMesh.rotation.set(0, talAng, -0.35);
        trunk.torsoPivot.add(talMesh);
        talGeo.dispose();
    }

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.092 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('shaman_belt_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchAnchor[0] + 0.022 * S, pouchAnchor[1] - 0.02 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.036 * S, 0.098 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('shaman_pouch_flap', pouchFlapGeo, matFur);
    pouchFlap.position.set(pouchAnchor[0] + 0.024 * S, pouchAnchor[1] + 0.018 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const charmAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.44, 0.014 * S);
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.030 * S, 0.028 * S], [0.026 * S, 0.056 * S],
        [0.012 * S, 0.072 * S], [0.015 * S, 0.088 * S], [0, 0.090 * S]
    ], 12);
    const spiritBottle = makeMesh('hip_spirit_vial', bottleGeo, matGem, false);
    spiritBottle.position.set(charmAnchor[0] - 0.020 * S, charmAnchor[1] - 0.068 * S, charmAnchor[2]);
    trunk.torsoPivot.add(spiritBottle);
    bottleGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.25 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.12, curveZ: -0.045 * S, wrapCurvX: 1.15, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('shaman_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 34], z: [-14, 14] } });
    }

    const drumCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const drumCenterZ = -(L.torsoD * 0.5 + 0.046 * S);
    const drumGeo = makeLatheProfile([
        [0, -L.drumDepth * 0.5],
        [L.rDrum * 0.94, -L.drumDepth * 0.5],
        [L.rDrum, -L.drumDepth * 0.36],
        [L.rDrum, L.drumDepth * 0.36],
        [L.rDrum * 0.94, L.drumDepth * 0.5],
        [0, L.drumDepth * 0.5]
    ], 20);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('back_shaman_drum', drumGeo, matWood));
    drumMesh.position.set(0, drumCenterY, drumCenterZ);
    trunk.upperTorsoHost.add(drumMesh);
    drumGeo.dispose();

    mountSurfaceDecal('drum_rune_face', drumMesh, matDrumDecal, [L.rDrum * 1.72, L.rDrum * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const drumMountGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.068 * S, 0.012 * S, 2, 2.2);
    const drumMount = makeMesh('back_drum_harness', drumMountGeo, matLeather);
    drumMount.position.set(0, drumCenterY, drumCenterZ + 0.034 * S);
    trunk.upperTorsoHost.add(drumMount);
    drumMountGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + 0.25;
        const studGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8);
        studGeo.rotateX(Math.PI * 0.5);
        const stud = makeMesh(`drum_stud_${i + 1}`, studGeo, matMetal, false);
        stud.position.set(Math.cos(ang) * L.rDrum * 0.90, drumCenterY + Math.sin(ang) * L.rDrum * 0.90, drumCenterZ - L.drumDepth * 0.48);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const stickPts = [
            [sgn * -0.08 * S, drumCenterY - 0.12 * S, drumCenterZ - L.drumDepth * 0.52 - 0.012 * S],
            [sgn * 0.02 * S, drumCenterY + 0.02 * S, drumCenterZ - L.drumDepth * 0.52 - 0.016 * S],
            [sgn * 0.12 * S, drumCenterY + 0.16 * S, drumCenterZ - L.drumDepth * 0.52 - 0.014 * S]
        ];
        const stickGeo = makeTaperedTube(stickPts, [0.008 * S, 0.010 * S, 0.016 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`drum_mallet_${sgn > 0 ? 'l' : 'r'}`, stickGeo, matBone));
        stickGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rBeadRing = 0.092 * S;
    for (let i = 0; i < 9; i++) {
        const ang = -Math.PI * 0.72 + (i / 8) * Math.PI * 1.44;
        const rBead = (i === 4 ? 0.019 : 0.013) * S;
        const beadGeo = makeSmoothBlob(rBead, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.9, amp: 0.05, seed: 20 + i });
        const bead = makeMesh(`necklace_bead_${i + 1}`, beadGeo, i === 4 ? matGem : (i % 2 === 0 ? matBone : matWood), false);
        bead.position.set(Math.sin(ang) * rBeadRing, trunk.toUpperTorsoY(L.torsoH - 0.024 * S - Math.cos(ang) * 0.018 * S), Math.cos(ang) * (rBeadRing + 0.016 * S));
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.2, scaleY: 0.72, scaleZ: 0.45, amp: 0.03, seed: 30 + sgn });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();

        const bInner = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.010 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.014 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 38, 11, 0.010 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + L.headH * 0.46, bInner[2]],
            [bMid[0], bMid[1] + L.headH * 0.46, bMid[2]],
            [bOuter[0], bOuter[1] + L.headH * 0.46, bOuter[2]]
        ], [0.014 * S, 0.018 * S, 0.010 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    mountSurfaceDecal('forehead_rune_mark', headMesh, matBrowRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+z', offsetUV: [0, 0.072 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const beardGeo = makeSmoothBlob(0.145 * S, { scaleX: 1.08, scaleY: 1.18, scaleZ: 0.72, amp: 0.08, freq: 2.2, seed: 42 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.08, L.headRz * 0.62);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const m0 = evalVinylHeadPoint(L.headH, sgn * 5, -16, 0.016 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 26, -18, 0.026 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 48, -24, 0.022 * S);
        const mustGeo = makeTaperedTube([
            [m0[0], m0[1] + L.headH * 0.46, m0[2]],
            [m1[0], m1[1] + L.headH * 0.46, m1[2]],
            [m2[0], m2[1] + L.headH * 0.46, m2[2]]
        ], [0.022 * S, 0.026 * S, 0.012 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`dwarf_mustache_${sgn > 0 ? 'l' : 'r'}`, mustGeo, matHair));
        mustGeo.dispose();

        const side = sgn > 0 ? 'l' : 'r';
        const braidPivot = makeBonePivot(`braid_${side}_pivot`, trunk.headPivot, [sgn * 0.072 * S, L.headH * 0.02, L.headRz * 0.74], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 28], z: [-18, 18] }
        });
        const braidRig = makeSkinnedTube(`dwarf_braid_${side}`, [
            [0, 0.015 * S, 0],
            [sgn * 0.016 * S, -0.095 * S, 0.018 * S],
            [sgn * 0.024 * S, -0.205 * S, 0.012 * S]
        ], [0.032 * S, 0.026 * S, 0.014 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${side}`, parent: braidPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
        for (const b of braidRig.bones) {
            registerJoint(b, { role: 'beard_braid_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-16, 26], z: [-16, 16] } });
        }
        const claspGeo = new THREE.CylinderGeometry(0.024 * S, 0.020 * S, 0.030 * S, 10);
        const clasp = makeMesh(`braid_clasp_${side}`, claspGeo, matMetal);
        clasp.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.024 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(clasp);
        claspGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle || 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle !== 'bare_braids'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'bare_braids') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 28, 0.014 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_brow_band', bandGeo, matLeather)));
        bandGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 28, 0.024 * S);
        const browGemGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65, amp: 0.04, seed: 55 });
        const browGem = makeMesh('brow_band_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'antler_crown') {
        const circPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.018 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.65 });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_antler_circlet', circGeo, matWood)));
        circGeo.dispose();

        const frontPt = evalVinylHeadPoint(L.headH, 0, 34, 0.028 * S);
        const totemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, 0.032 * S, 0.012 * S, 2, 2.3), 0.12);
        const totemMesh = markNamedPart(makeMesh('crown_totem_crest', totemGeo, matBone));
        totemMesh.position.set(frontPt[0], frontPt[1] + L.headH * 0.46 + 0.012 * S, frontPt[2]);
        trunk.headPivot.add(totemMesh);
        totemGeo.dispose();

        const crestGemGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.35, scaleZ: 0.65, amp: 0.04, seed: 61 });
        const crestGem = makeMesh('crown_totem_gem', crestGemGeo, matGem, false);
        crestGem.position.set(frontPt[0], frontPt[1] + L.headH * 0.46 + 0.014 * S, frontPt[2] + 0.018 * S);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 52, 46, 0.010 * S);
            const r0 = [rootPt[0], rootPt[1] + L.headH * 0.46, rootPt[2]];
            const r1 = [r0[0] + sgn * 0.075 * S, r0[1] + 0.095 * S, r0[2] - 0.015 * S];
            const r2 = [r0[0] + sgn * 0.155 * S, r0[1] + 0.215 * S, r0[2] - 0.028 * S];
            const r3 = [r0[0] + sgn * 0.132 * S, r0[1] + 0.305 * S, r0[2] + 0.018 * S];
            const antlerGeo = makeTaperedTube([r0, r1, r2, r3], [0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${side}`, antlerGeo, matBone)));
            antlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                r1,
                [r1[0] + sgn * 0.018 * S, r1[1] + 0.058 * S, r1[2] + 0.048 * S],
                [r1[0] + sgn * 0.012 * S, r1[1] + 0.112 * S, r1[2] + 0.068 * S]
            ], [0.016 * S, 0.011 * S, 0.004 * S], 10, 7);
            trunk.headPivot.add(makeMesh(`antler_tine_${side}`, tineGeo, matBone));
            tineGeo.dispose();

            if (side === 'l') {
                const charmGeo = makeLatheProfile([
                    [0, 0], [0.014 * S, -0.015 * S], [0.018 * S, -0.052 * S], [0.008 * S, -0.088 * S], [0, -0.098 * S]
                ], 8);
                const charm = makeMesh('antler_spirit_feather', charmGeo, matRobe);
                charm.position.set(r2[0], r2[1], r2[2]);
                trunk.headPivot.add(charm);
                charmGeo.dispose();
            }
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.13, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, browPeak: 0.032 * S, tailLength: 0.24 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodFetishPt = evalVinylHeadPoint(L.headH, 0, 44, 0.052 * S);
        const fetishGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.028 * S, 0.010 * S, 2, 2.3);
        const fetish = makeMesh('hood_brow_totem', fetishGeo, matBone);
        fetish.position.set(hoodFetishPt[0], hoodFetishPt[1] + L.headH * 0.46, hoodFetishPt[2]);
        trunk.headPivot.add(fetish);
        fetishGeo.dispose();

        const hoodGemGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65, amp: 0.04, seed: 73 });
        const hoodGem = makeMesh('hood_totem_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(hoodFetishPt[0], hoodFetishPt[1] + L.headH * 0.46, hoodFetishPt[2] + 0.016 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const cuffFurGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.02, yEndFrac: 0.34, clearance: 0.020 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_fur_${side}`, cuffFurGeo, matFur));
        cuffFurGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const wrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.44, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.006 * S });
            arm.upperAttachFrame.add(makeMesh(`shoulder_fur_wrap_${side}`, wrapGeo, matFur));
            wrapGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matWood));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimRimGeo = makeRoundedBox(pW * 0.88, 0.022 * S, 0.135 * S, 0.008 * S, 2, 2.3);
            const trimRim = makeMesh(`pauldron_trim_${side}`, trimRimGeo, matMetal);
            trimRim.position.set(sgn * (pW * 0.32), 0.038 * S, 0);
            trimRim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(trimRim);
            trimRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.38), 0.042 * S, 0],
                    [sgn * (pW * 0.68), 0.105 * S, 0.010 * S],
                    [sgn * (pW * 0.58), 0.175 * S, 0.022 * S]
                ], [0.022 * S, 0.015 * S, 0.005 * S], 10, 8);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();

                const pGemGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.7, amp: 0.04, seed: 80 + sgn });
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.36), 0.052 * S, 0.045 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-32, 32], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.04, yEndFrac: 0.36, clearance: 0.018 * S, flareTop: 0.016 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFur));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.055 * S, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}
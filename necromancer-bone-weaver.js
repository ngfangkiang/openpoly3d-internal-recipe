// Asset: necromancer_bone_weaver | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi Necromancer Bone-Weaver with sculpted ribcage corset, dorsal spine lacing,
// soul-phylactery hip vial, skinned split coattail, and modular bone headgear/pauldrons.

export const meta = {
    id: 'necromancer_bone_weaver',
    name: 'Necromancer Bone-Weaver with Ribcage Corset',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'necromancer', 'mage', 'dark_fantasy', 'bone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ossuary_violet', options: ['ossuary_violet', 'plague_emerald', 'ashen_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_crown', options: ['hood_crown', 'bone_diadem', 'bare_hair'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ossuary Weaver',
            values: { colorway: 'ossuary_violet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Acolyte',
            values: { colorway: 'ossuary_violet', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_hair', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Arch-Lich Matron',
            values: { colorway: 'ashen_crimson', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'hood_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Soul-Fire Ritual',
            values: { colorway: 'plague_emerald', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'bone_diadem', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Bone-Seer',
            values: { colorway: 'ashen_crimson', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'bone_diadem', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ossuary_soul_staff', 'ribcage_phylactery_lantern', 'spectral_grimoire_tome', 'crypt_bone_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ossuary_violet', 'plague_emerald', 'ashen_crimson'], 'ossuary_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_crown', 'bone_diadem', 'bare_hair'], 'hood_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ossuary_violet: {
            robe: '#2F253D', trim: '#1E1A26', bone: '#E6DEC8', metal: '#B89656',
            skin: '#ECD2C6', hair: '#2D2738', soul: '#B46BFF', blush: '#E68A96'
        },
        plague_emerald: {
            robe: '#1F3630', trim: '#192321', bone: '#E0DAC4', metal: '#8F9F8A',
            skin: '#E6CFC2', hair: '#242F2C', soul: '#2CE8A8', blush: '#D98E8E'
        },
        ashen_crimson: {
            robe: '#4B202C', trim: '#231A1F', bone: '#EDE3CD', metal: '#C99A4E',
            skin: '#F0D1C4', hair: '#332228', soul: '#FF3B6B', blush: '#EB8B8E'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ossuary_violet;
    const soulHex = resolveHex(accentColor, pal.soul);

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
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_char_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_char_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_char_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone', aoBottom: 0.74 });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_char_glass', 'glass_clear', { color: '#C8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matSoul = makeMat('mat_char_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.28,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });
    const matRuneDecal = makeCanvasDecal('mat_char_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.42;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.55, cy);
        ctx.lineTo(cx, cy + rOuter * 0.72);
        ctx.lineTo(cx - rOuter * 0.55, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.18,
        nightEmissive: soulHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ossuary_violet;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_blush) matByName.mat_char_blush.color.set(p.blush);
        if (matByName.mat_char_soul) {
            matByName.mat_char_soul.color.set(g);
            setDayEmissive(matByName.mat_char_soul, g, 0.28);
            setNightEmissive(matByName.mat_char_soul, g, 1.4);
        }
        if (matByName.mat_char_rune_decal) {
            setDayEmissive(matByName.mat_char_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_char_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.25
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const corsetLinerGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.18, L.torsoH * 0.84, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const corsetLiner = markNamedPart(makeMesh('ribcage_corset_liner', corsetLinerGeo, matTrim));
    corsetLiner.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetLiner);
    corsetLinerGeo.dispose();

    const sternPts = [0.22, 0.38, 0.56, 0.74, 0.84].map((frac) => {
        const pt = torsoSpec.evalOuterSurfaceAt(L.torsoH * frac, 0, 0.008 * S);
        return [pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]];
    });
    const sternGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        sternPts, [0.016 * S, 0.021 * S, 0.024 * S, 0.028 * S, 0.020 * S], 10, 8,
        { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }
    ), 0.12);
    const sternumMesh = markNamedPart(makeMesh('ribcage_sternum', sternGeo, matBone));
    trunk.upperTorsoHost.add(sternumMesh);
    sternGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.018 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const rCore = 0.022 * S;
    const coreRingGeo = makeRoundedBox(rCore * 2.5, rCore * 2.8, 0.018 * S, 0.007 * S, 2, 2.5);
    const coreRing = makeMesh('sternum_bezel', coreRingGeo, matMetal);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const coreOrbGeo = new THREE.OctahedronGeometry(rCore * 0.92, 1);
    const coreOrb = markNamedPart(makeMesh('soul_core_gem', coreOrbGeo, matSoul, false));
    coreOrb.position.set(0, 0, 0.009 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    const ribFracs = [0.76, 0.61, 0.46, 0.31];
    const ribRadii = [0.0135 * S, 0.0125 * S, 0.0115 * S, 0.0102 * S];
    for (let i = 0; i < ribFracs.length; i++) {
        const yBase = L.torsoH * ribFracs[i];
        const rRib = ribRadii[i];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPts = [];
            const segs = 7;
            for (let k = 0; k <= segs; k++) {
                const u = k / segs;
                const ang = sgn * (0.14 + u * (Math.PI - 0.28));
                const dip = -Math.sin(u * Math.PI) * 0.026 * S + (1 - u) * 0.008 * S;
                const ySample = clamp(yBase + dip, L.torsoH * 0.14, L.torsoH * 0.88, yBase);
                const pt = torsoSpec.evalOuterSurfaceAt(ySample, ang, 0.011 * S);
                ribPts.push([pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]]);
            }
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                ribPts,
                [rRib * 0.72, rRib * 1.05, rRib * 1.12, rRib * 1.08, rRib * 0.98, rRib * 0.90, rRib * 0.82, rRib * 0.68],
                12, 7, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0] }
            ), 0.10);
            trunk.upperTorsoHost.add(makeMesh(`corset_rib_${side}_${i + 1}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    const vertFracs = [0.80, 0.67, 0.54, 0.41, 0.28];
    for (let i = 0; i < vertFracs.length; i++) {
        const vPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * vertFracs[i], Math.PI, 0.010 * S);
        const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.034 * S, 0.008 * S, 2, 2.4, 0.78), 0.10);
        const vMesh = makeMesh(`dorsal_vertebra_${i + 1}`, vGeo, matBone);
        vMesh.position.set(vPt[0], trunk.toUpperTorsoY(vPt[1]), vPt[2] - 0.008 * S);
        vMesh.rotation.x = 0.24;
        trunk.upperTorsoHost.add(vMesh);
        vGeo.dispose();
        if (i < vertFracs.length - 1) {
            const pL = torsoSpec.evalOuterSurfaceAt(L.torsoH * vertFracs[i], Math.PI - 0.26, 0.012 * S);
            const pR = torsoSpec.evalOuterSurfaceAt(L.torsoH * vertFracs[i + 1], Math.PI + 0.26, 0.012 * S);
            const laceGeo = makeTaperedTube(
                [[pL[0], trunk.toUpperTorsoY(pL[1]), pL[2]], [pR[0], trunk.toUpperTorsoY(pR[1]), pR[2]]],
                0.0045 * S, 4, 6
            );
            trunk.upperTorsoHost.add(makeMesh(`corset_lace_${i + 1}`, laceGeo, matMetal, false));
            laceGeo.dispose();
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBone);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', buckleMesh, matRuneDecal, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.016 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.22, -1.05, 0.018 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.028 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    const bandMesh = markNamedPart(makeMesh('bone_bandolier', bandGeo, matTrim));
    trunk.torsoPivot.add(bandMesh);
    bandGeo.dispose();

    for (const [idx, uBead] of [0.32, 0.64].entries()) {
        const bPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.86 - uBead * 0.56), 0.65 - uBead * 1.45, 0.032 * S);
        const beadGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.024 * S, 8);
        const beadMesh = makeMesh(`bandolier_bone_bead_${idx + 1}`, beadGeo, matBone, false);
        beadMesh.position.set(bPt[0], bPt[1], bPt[2]);
        beadMesh.rotation.z = 0.72;
        trunk.torsoPivot.add(beadMesh);
        beadGeo.dispose();
    }

    const phylPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.54, 0.024 * S);
    const phylGroup = new THREE.Group();
    phylGroup.name = 'hip_phylactery_assembly';
    phylGroup.position.set(phylPos[0], phylPos[1] - 0.035 * S, phylPos[2]);
    phylGroup.rotation.z = -0.14;
    trunk.torsoPivot.add(phylGroup);

    const rPhyl = 0.032 * S;
    const phylCapGeo = makeLatheProfile([[0, 0], [rPhyl * 0.9, 0.004 * S], [rPhyl * 0.65, 0.022 * S], [0, 0.026 * S]], 10);
    const phylTop = makeMesh('phylactery_cap_top', phylCapGeo, matMetal);
    phylTop.position.set(0, 0.032 * S, 0);
    phylGroup.add(phylTop);
    const phylBot = makeMesh('phylactery_cap_bot', phylCapGeo, matMetal);
    phylBot.position.set(0, -0.032 * S, 0);
    phylBot.rotation.x = Math.PI;
    phylGroup.add(phylBot);
    phylCapGeo.dispose();

    const phylGlassGeo = new THREE.CylinderGeometry(rPhyl * 0.86, rPhyl * 0.86, 0.068 * S, 12);
    phylGroup.add(makeMesh('phylactery_glass', phylGlassGeo, matGlass, false));
    phylGlassGeo.dispose();

    const phylOrbGeo = new THREE.OctahedronGeometry(rPhyl * 0.52, 1);
    phylGroup.add(markNamedPart(makeMesh('phylactery_soul_orb', phylOrbGeo, matSoul, false)));
    phylOrbGeo.dispose();

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-15, 15] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.36 * S * buildWidth, 0.48 * S, 0.016 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.32,
        curveZ: -0.052 * S, wrapCurvX: 1.25, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('necromancer_coattail', robeSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeSheetGeo.dispose();
    for (let i = 0; i < robeHemRig.bones.length; i++) {
        registerJoint(robeHemRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 35], z: [-15, 15] }
        });
    }

    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.066 * S, 0], [0.074 * S, 0.008 * S], [0.096 * S, 0.056 * S],
        [0.088 * S, 0.064 * S], [0.068 * S, 0.016 * S], [0.066 * S, 0]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('ossuary_high_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), -0.008 * S);
    collarMesh.rotation.x = -0.12;
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: soulHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        blushGeo.scale(1.35, 0.62, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_hair',
        underHelmet: headgearStyle === 'hood_crown',
        claspMat: matBone
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hood_crown') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.032 * S, tailLength: 0.22 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necromancer_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const [idx, azDeg] of [-36, 0, 36].entries()) {
            const p0 = evalVinylHeadPoint(L.headH, azDeg, 50, 0.032 * S);
            const p1 = evalVinylHeadPoint(L.headH, azDeg * 0.85, 64, (azDeg === 0 ? 0.095 : 0.072) * S);
            const spikeGeo = makeTaperedTube(
                [[p0[0], p0[1] + L.headH * 0.46, p0[2]], [p1[0], p1[1] + L.headH * 0.46, p1[2]]],
                [0.015 * S, 0.004 * S], 6, 7
            );
            trunk.headPivot.add(makeMesh(`hood_bone_crown_${idx + 1}`, spikeGeo, matBone));
            spikeGeo.dispose();
        }
        const gemPt = evalVinylHeadPoint(L.headH, 0, 52, 0.046 * S);
        const crownGemGeo = new THREE.OctahedronGeometry(0.016 * S, 0);
        const crownGem = makeMesh('hood_crown_gem', crownGemGeo, matSoul, false);
        crownGem.position.set(gemPt[0], gemPt[1] + L.headH * 0.46, gemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'bone_diadem') {
        const diademPts = [];
        for (let k = -4; k <= 4; k++) {
            const az = k * 17;
            const el = 48 - Math.abs(k) * 2.5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            diademPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const diademGeo = bakeConvexEdgeHighlight(makeTaperedTube(diademPts, 0.012 * S, 14, 8, { profile: 'd_trim' }), 0.12);
        trunk.headPivot.add(markNamedPart(makeMesh('ossuary_bone_diadem', diademGeo, matBone)));
        diademGeo.dispose();

        for (const [idx, azDeg] of [-44, -22, 0, 22, 44].entries()) {
            const p0 = evalVinylHeadPoint(L.headH, azDeg, 47, 0.016 * S);
            const p1 = evalVinylHeadPoint(L.headH, azDeg * 0.9, 64, (azDeg === 0 ? 0.088 : 0.058) * S);
            const prongGeo = makeTaperedTube(
                [[p0[0], p0[1] + L.headH * 0.46, p0[2]], [p1[0], p1[1] + L.headH * 0.46, p1[2]]],
                [0.013 * S, 0.0035 * S], 6, 6
            );
            trunk.headPivot.add(makeMesh(`diadem_bone_prong_${idx + 1}`, prongGeo, matBone));
            prongGeo.dispose();
        }
        const gemPt = evalVinylHeadPoint(L.headH, 0, 49, 0.030 * S);
        const diaGemGeo = new THREE.OctahedronGeometry(0.017 * S, 0);
        const diaGem = makeMesh('diadem_soul_gem', diaGemGeo, matSoul, false);
        diaGem.position.set(gemPt[0], gemPt[1] + L.headH * 0.46, gemPt[2]);
        trunk.headPivot.add(diaGem);
        diaGemGeo.dispose();
    } else {
        const p0 = evalVinylHeadPoint(L.headH, 58, 44, 0.014 * S);
        const p1 = evalVinylHeadPoint(L.headH, 76, 56, 0.056 * S);
        const pinGeo = makeTaperedTube(
            [[p0[0], p0[1] + L.headH * 0.46, p0[2]], [p1[0], p1[1] + L.headH * 0.46, p1[2]]],
            [0.011 * S, 0.004 * S], 6, 7
        );
        trunk.headPivot.add(markNamedPart(makeMesh('bone_hairpin_l', pinGeo, matBone)));
        pinGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.022 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bone_bracer_trim_${side}`, wristRingGeo, matBone));
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`bone_pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_clasp_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.22), 0.032 * S, 0.012 * S);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const [spIdx, zOff] of [-0.028 * S, 0.028 * S].entries()) {
                    const spGeo = makeTaperedTube([
                        [sgn * (pW * 0.28), 0.026 * S, zOff],
                        [sgn * (pW * 0.56), 0.088 * S, zOff * 1.1],
                        [sgn * (pW * 0.44), 0.138 * S, zOff * 0.85]
                    ], [0.014 * S, 0.010 * S, 0.0035 * S], 8, 7);
                    pPivot.add(makeMesh(`pauldron_rib_horn_${side}_${spIdx + 1}`, spGeo, matBone));
                    spGeo.dispose();
                }
                const pGemGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
                const pGem = makeMesh(`pauldron_soul_gem_${side}`, pGemGeo, matSoul, false);
                pGem.position.set(sgn * (pW * 0.36), 0.044 * S, 0.026 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matHair, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.07 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.torsoH * 0.95), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
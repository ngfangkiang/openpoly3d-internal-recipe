// Asset: skeleton_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Skeleton Necromancer with Hybrid Soft-Rigged Robe/Cape, Phylactery Core & Bone Headgear
// Archetype: #1 humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)

export const meta = {
    id: 'skeleton_necromancer',
    name: 'Skeleton Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'emissive_core'],
    sceneTags: ['character', 'skeleton', 'necromancer', 'mage', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lich_violet', options: ['lich_violet', 'plague_emerald', 'blood_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.90, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'bone_crown', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lich Acolyte', values: { colorway: 'lich_violet', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Apprentice', values: { colorway: 'plague_emerald', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archlich Overlord', values: { colorway: 'blood_crypt', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Soulfire Ritual', values: { colorway: 'lich_violet', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Bone Lord', values: { colorway: 'plague_emerald', accentColor: '#39FF88', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['necromancer_skull_staff', 'bone_grimoire_tome', 'soul_phylactery_lantern', 'crypt_summoning_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lich_violet', 'plague_emerald', 'blood_crypt'], 'lich_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'bone_crown', 'bare_skull'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);
    const hasCape = headgearStyle !== 'bare_skull' || pauldronsTier >= 2;

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        lich_violet: { robe: '#35284A', robeTrim: '#523B75', leather: '#2A2233', bone: '#E8DFC8', brass: '#C79B4B', iron: '#3A414A', hollow: '#1F1B26', soul: '#A855F7' },
        plague_emerald: { robe: '#233A33', robeTrim: '#355E50', leather: '#222B27', bone: '#DFD9C0', brass: '#B0A06A', iron: '#343D3B', hollow: '#1A2220', soul: '#39FF88' },
        blood_crypt: { robe: '#4A1E28', robeTrim: '#752D3D', leather: '#2D1B20', bone: '#EAE0CF', brass: '#D4A24C', iron: '#3D3539', hollow: '#24181B', soul: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.lich_violet;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matBone = makeMat('mat_char_bone', 'organic_skin', { color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.72 });
    const matRobe = makeMat('mat_char_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRobeTrim = makeMat('mat_char_robe_trim', 'primary_surface', { color: pal.robeTrim, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matIron = makeMat('mat_char_iron', 'stone_mineral', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matHollow = makeMat('mat_char_hollow', 'secondary_trim', { color: pal.hollow, roughness: 0.90, metalness: 0.02 });
    const matSoul = makeMat('mat_char_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matSoul, { pulseHz: 0.9, pulseAmpRange: [0.85, 1.25] });

    const matSigilDecal = makeCanvasDecal('mat_necro_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.72;
            const py = cy + Math.sin(a) * r * 0.72;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = soulHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        emissive: soulHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.20,
        nightEmissive: soulHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matSkullRune = makeCanvasDecal('mat_skull_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.moveTo(w * 0.26, h * 0.38);
        ctx.lineTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.74, h * 0.38);
        ctx.moveTo(w * 0.32, h * 0.62);
        ctx.lineTo(w * 0.68, h * 0.62);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.30, metalness: 0.05,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.25,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lich_violet;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_robe_trim) matByName.mat_char_robe_trim.color.set(p.robeTrim);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_hollow) matByName.mat_char_hollow.color.set(p.hollow);
        if (matByName.mat_char_soul) {
            matByName.mat_char_soul.color.set(g);
            setDayEmissive(matByName.mat_char_soul, g, 0.35);
            setNightEmissive(matByName.mat_char_soul, g, 1.45);
        }
        if (matByName.mat_necro_sigil) {
            setDayEmissive(matByName.mat_necro_sigil, g, 0.20);
            setNightEmissive(matByName.mat_necro_sigil, g, 0.95);
        }
        if (matByName.mat_skull_rune) {
            setDayEmissive(matByName.mat_skull_rune, g, 0.25);
            setNightEmissive(matByName.mat_skull_rune, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matHollow));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    // Sculpted Ivory Ribcage & Sternum exposed through open-front necromancer robe
    const sternumY = L.torsoH * 0.67;
    const sternumPos = torsoSpec.evalSurfaceAt(sternumY, 0, 0.008 * S);
    const sternumGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.022 * S, 0.009 * S, 2, 2.3, 1.12);
    const sternumMesh = markNamedPart(makeMesh('ribcage_sternum', sternumGeo, matBone));
    sternumMesh.position.set(0, trunk.toUpperTorsoY(sternumY), sternumPos[2]);
    trunk.upperTorsoHost.add(sternumMesh);
    sternumGeo.dispose();

    for (let rIdx = 0; rIdx < 3; rIdx++) {
        const ribY = L.torsoH * (0.52 + rIdx * 0.125);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPts = [
                torsoSpec.evalSurfaceAt(ribY + 0.006 * S, sgn * 0.08, 0.009 * S),
                torsoSpec.evalSurfaceAt(ribY + 0.002 * S, sgn * 0.26, 0.011 * S),
                torsoSpec.evalSurfaceAt(ribY - 0.008 * S, sgn * 0.48, 0.008 * S)
            ];
            const ribLocalPts = ribPts.map((pt) => [pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]]);
            const ribGeo = makeTaperedTube(ribLocalPts, [0.011 * S, 0.013 * S, 0.008 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
            trunk.upperTorsoHost.add(makeMesh(`rib_${side}_${rIdx + 1}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    // Chest Soul Phylactery Core (standard core_pivot)
    const corePos = torsoSpec.evalSurfaceAt(L.torsoH * 0.72, 0, 0.024 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.72), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    });
    const coreFrameGeo = makeLatheProfile([
        [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.044 * S, 0], [0.034 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const coreFrame = makeMesh('phylactery_bezel', coreFrameGeo, matBrass);
    coreFrame.rotation.x = Math.PI * 0.5;
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();

    const coreGemGeo = makeFaceted(makeLatheProfile([
        [0, -0.032 * S], [0.024 * S, -0.006 * S], [0.024 * S, 0.008 * S], [0, 0.034 * S]
    ], 6));
    const coreGem = markNamedPart(makeMesh('phylactery_core_gem', coreGemGeo, matSoul, false));
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Sculpted Spine Vertebrae along back (back-view detail)
    for (let vIdx = 0; vIdx < 4; vIdx++) {
        const vY = L.torsoH * (0.34 + vIdx * 0.145);
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, Math.PI, 0.004 * S);
        const vGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.2);
        const vMesh = makeMesh(`spine_vertebra_${vIdx + 1}`, vGeo, matBone);
        vMesh.position.set(0, trunk.toUpperTorsoY(vY), vPos[2]);
        trunk.upperTorsoHost.add(vMesh);
        vGeo.dispose();
    }

    // Back Necromantic Seal Medallion
    const backMedY = L.torsoH * 0.68;
    const backMedPos = torsoSpec.evalOuterSurfaceAt(backMedY, Math.PI, 0.010 * S);
    const backMedGeo = makeLatheProfile([
        [0, -0.010 * S], [0.068 * S, -0.010 * S], [0.072 * S, 0.002 * S], [0.062 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const backMed = makeMesh('back_sigil_medallion', backMedGeo, matBrass);
    backMed.rotation.x = -Math.PI * 0.5;
    backMed.position.set(0, trunk.toUpperTorsoY(backMedY), backMedPos[2]);
    trunk.upperTorsoHost.add(backMed);
    backMedGeo.dispose();
    mountSurfaceDecal('back_sigil_decal', backMed, matSigilDecal, [0.11 * S, 0.11 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false });

    // Waist Belt, Skull Buckle & Asymmetric Belt Accessories
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.140 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.006 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('belt_skull_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.022 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4), matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    // Hero Asymmetry 1: Diagonal Leather & Bone-Talisman Bandolier
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.032 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let bIdx = 0; bIdx < 3; bIdx++) {
        const t = 0.28 + bIdx * 0.22;
        const beadY = L.torsoH * 0.88 * (1 - t) + 0.11 * S * t;
        const beadAng = 0.62 * (1 - t) + (-0.78) * t;
        const beadPos = torsoSpec.evalOuterSurfaceAt(beadY, beadAng, 0.018 * S);
        const beadGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.007 * S, 2, 2.4);
        const beadMesh = makeMesh(`bandolier_talisman_${bIdx + 1}`, beadGeo, bIdx === 1 ? matSoul : matBone, bIdx !== 1);
        beadMesh.position.set(beadPos[0], beadPos[1], beadPos[2]);
        beadMesh.rotation.y = beadAng;
        trunk.torsoPivot.add(beadMesh);
        beadGeo.dispose();
    }

    // Hero Asymmetry 2: Left Hip Chained Grimoire & Right Hip Soul Vial
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.016 * S);
    const grimoireGeo = makeRoundedBox(0.048 * S, 0.115 * S, 0.092 * S, 0.010 * S, 2, 2.3);
    const grimoireMesh = markNamedPart(makeMesh('belt_grimoire_l', grimoireGeo, matRobeTrim));
    grimoireMesh.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] - 0.042 * S, pouchPos[2]);
    grimoireMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(grimoireMesh);
    grimoireGeo.dispose();

    const grimoireClasp = makeMesh('grimoire_clasp_l', makeRoundedBox(0.056 * S, 0.024 * S, 0.030 * S, 0.005 * S, 2, 2.4), matBrass);
    grimoireClasp.position.set(pouchPos[0] + 0.014 * S, pouchPos[1] - 0.042 * S, pouchPos[2] + 0.036 * S);
    trunk.torsoPivot.add(grimoireClasp);

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.32, 0.014 * S);
    const vialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.006 * S], [0.024 * S, 0.045 * S], [0.012 * S, 0.068 * S], [0.016 * S, 0.082 * S], [0, 0.084 * S]
    ], 10);
    const vialMesh = makeMesh('belt_soul_vial_r', vialGeo, matSoul, false);
    vialMesh.position.set(vialPos[0] - 0.008 * S, vialPos[1] - 0.065 * S, vialPos[2]);
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const vialCap = makeMesh('vial_cap_r', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.020 * S]], 10), matBrass);
    vialCap.position.set(vialPos[0] - 0.008 * S, vialPos[1] + 0.012 * S, vialPos[2]);
    trunk.torsoPivot.add(vialCap);

    // High Collar around Neck Bridge (sculpted lathe, not conformed torso shell)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.082 * S, 0], [0.105 * S, 0.052 * S], [0.095 * S, 0.064 * S], [0.068 * S, 0.042 * S], [0.062 * S, 0]
    ], 16);
    const collarMesh = makeMesh('necro_mantle_collar', collarGeo, matRobeTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Skinned Waist Robe Coattail (robe_hem_pivot -> robe_hem_1..2_bone)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.024 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 40], z: [-18, 18] }
    });
    const skirtGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.28,
        curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('robe_coattail', skirtGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    skirtRig.mesh.receiveShadow = false;
    skirtGeo.dispose();
    for (let i = 0; i < skirtRig.bones.length; i++) {
        registerJoint(skirtRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 35], z: [-15, 15] }
        });
    }

    // Skull Head, Glowing Spectral Eyes, Nasal Cavity, Teeth & Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rimPos = evalVinylHeadPoint(L.headH, sgn * 22, -4, -0.002 * S);
        const rimGeo = makeLatheProfile([
            [0, -0.012 * S], [rEye * 1.48, -0.012 * S], [rEye * 1.56, 0.006 * S], [rEye * 1.25, 0.012 * S], [0, 0.010 * S]
        ], 14);
        const rimMesh = makeMesh(`eye_socket_${sideTag}`, rimGeo, matHollow);
        rimMesh.position.set(rimPos[0], L.headH * 0.46 + rimPos[1], rimPos[2]);
        rimMesh.rotation.set(Math.PI * 0.5, 0, -sgn * 0.36);
        trunk.headPivot.add(rimMesh);
        rimGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: soulHex, scleraColor: pal.hollow,
            pupilShape: 'slit', highlightStyle: 'star', showLash: false, showEyelid: true, eyelidColor: pal.hollow, skinMat: matHollow
        });
        eyeObj.irisMesh.material = matSoul;
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.16 });
    }

    // Nasal Piriform Cavity
    const nosePos = evalVinylHeadPoint(L.headH, 0, -16, 0.002 * S);
    const noseCavGeo = makeFaceted(makeRoundedBox(0.032 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.0, 0.65));
    const noseCav = makeMesh('skull_nasal_cavity', noseCavGeo, matHollow);
    noseCav.position.set(nosePos[0], L.headH * 0.46 + nosePos[1], nosePos[2]);
    trunk.headPivot.add(noseCav);
    noseCavGeo.dispose();

    // Sculpted Skeletal Teeth Row
    const teethMeshes = [];
    for (let tIdx = -2; tIdx <= 2; tIdx++) {
        const az = tIdx * 8.5;
        const tPos = evalVinylHeadPoint(L.headH, az, -33, 0.005 * S);
        const tGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const tMesh = makeMesh(`skull_tooth_${tIdx + 3}`, tGeo, matBone);
        tMesh.position.set(tPos[0], L.headH * 0.46 + tPos[1], tPos[2]);
        tMesh.rotation.y = (az * Math.PI) / 180;
        trunk.headPivot.add(tMesh);
        teethMeshes.push({ mesh: tMesh, partRole: 'teeth_upper' });
        tGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, lip: matHollow, oralCavity: matHollow, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line', extraFeatureMeshes: teethMeshes
    });

    // Headgear Variants: deep_hood | bone_crown | bare_skull
    if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.026 * S, browOverhang: 0.034 * S,
            tailLength: 0.16 * S, tailDroop: 0.06 * S, neckDrapeDrop: 0.04 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necro_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPos = evalVinylHeadPoint(L.headH, 0, 48, 0.038 * S);
        const browPinGeo = makeFaceted(makeRoundedBox(0.042 * S, 0.046 * S, 0.020 * S, 0.007 * S, 2, 2.2));
        const browPin = makeMesh('hood_brow_sigil', browPinGeo, matBrass);
        browPin.position.set(0, L.headH * 0.46 + browPos[1], browPos[2]);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const crownY = L.headH * 0.72;
        const circletGeo = makeLatheProfile([
            [L.headRx * 0.90, -0.024 * S], [L.headRx * 1.06, -0.024 * S], [L.headRx * 1.10, 0.024 * S], [L.headRx * 0.92, 0.024 * S], [L.headRx * 0.90, -0.024 * S]
        ], 20);
        const circletMesh = markNamedPart(makeMesh('bone_crown_band', circletGeo, matIron));
        circletMesh.position.set(0, crownY, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const spikeAngles = [-68, -34, 0, 34, 68];
        for (let sIdx = 0; sIdx < spikeAngles.length; sIdx++) {
            const angDeg = spikeAngles[sIdx];
            const angRad = (angDeg * Math.PI) / 180;
            const isCenter = angDeg === 0;
            const spH = (isCenter ? 0.165 : Math.abs(angDeg) < 40 ? 0.125 : 0.095) * S;
            const spRad = L.headRx * 1.04;
            const spGeo = makeLatheProfile([
                [0, 0], [0.022 * S, 0.006 * S], [0.015 * S, spH * 0.55], [0.004 * S, spH * 0.96], [0, spH]
            ], 8);
            const spMesh = makeMesh(`crown_bone_spike_${sIdx + 1}`, spGeo, matBone);
            spMesh.position.set(Math.sin(angRad) * spRad, crownY + 0.012 * S, Math.cos(angRad) * spRad * 0.94);
            spMesh.rotation.set(Math.cos(angRad) * 0.14, 0, -Math.sin(angRad) * 0.18);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
        const crownGem = makeMesh('crown_soul_gem', makeFaceted(makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.0)), matSoul, false);
        crownGem.position.set(0, crownY + 0.036 * S, L.headRz * 1.08);
        trunk.headPivot.add(crownGem);
    } else {
        mountSurfaceDecal('skull_forehead_rune', headMesh, matSkullRune, [0.11 * S, 0.11 * S], {
            face: '+z', offsetUV: [0, 0.075 * S], surfaceOffset: 0.0045, conformToSurface: true
        });
    }

    // Skinned Arms, Flared Mage Cuffs, Skeletal Mitten Hands & Tiered Bone Pauldrons
    const armLimitsScale = roleProfile.limitsScale || 1.0;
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

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matRobeTrim));
        cuffGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.18, yEndFrac: 0.36, clearance: 0.018 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_${side}`, bandGeo, matBrass));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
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
                limitsDeg: side === 'l' ? { z: [-10, Math.round(42 * armLimitsScale)] } : { z: [-Math.round(42 * armLimitsScale), 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.2);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
            trimMesh.rotation.z = -sgn * 0.35;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let k = 0; k < 2; k++) {
                    const hornH = (k === 0 ? 0.125 : 0.092) * S;
                    const hornGeo = makeLatheProfile([
                        [0, 0], [0.020 * S, 0.006 * S], [0.013 * S, hornH * 0.55], [0.004 * S, hornH * 0.95], [0, hornH]
                    ], 8);
                    const hornMesh = makeMesh(`pauldron_horn_${side}_${k + 1}`, hornGeo, matBone);
                    hornMesh.position.set(sgn * (pW * (0.38 + k * 0.24)), 0.032 * S, (k === 0 ? 0.024 : -0.026) * S);
                    hornMesh.rotation.set((k === 0 ? 0.18 : -0.18), 0, -sgn * (0.48 + k * 0.22));
                    pPivot.add(hornMesh);
                    hornGeo.dispose();
                }
                const pGem = makeMesh(`pauldron_gem_${side}`, makeFaceted(makeRoundedBox(0.026 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.0)), matSoul, false);
                pGem.position.set(sgn * (pW * 0.56), 0.028 * S, 0.036 * S);
                pPivot.add(pGem);
            }
        }
    }

    // Skinned Legs, Skeletal Knee Guards & Stylized Necromancer Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.058 * S, 0.062 * S, 0.030 * S, 0.012 * S, 2, 2.4);
        const kneeMesh = makeMesh(`knee_bone_guard_${side}`, kneeGeo, matBone);
        kneeMesh.position.set(0, -0.018 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHollow, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    // Flowing Necromancer Cape (called AFTER outer robe, belt & collar shells)
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matRobe, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.10 * S,
            bottomWidthRatio: 1.42, pleatAmp: 0.014 * S, pleatCount: 5, claspMat: matBrass
        });
    }

    // Mandatory Humanoid Sockets + Mage/Necromancer Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.045 * S, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH + 0.04 * S), -0.01 * S], [0, 0, 0], {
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
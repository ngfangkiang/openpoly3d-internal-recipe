// Asset: foxkin_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Foxkin Necromancer with articulated ears, skinned fox tail, bone mantle, soul phylactery & hood/crown silhouettes.

export const meta = {
    id: 'foxkin_necromancer',
    name: 'Foxkin Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'necromancer', 'mage', 'foxkin', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soulfire_violet', options: ['soulfire_violet', 'crimson_kitsune', 'frost_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_cape', options: ['hood_cape', 'bone_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soulfire Mystic', values: { colorway: 'soulfire_violet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_cape', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Kitsune', values: { colorway: 'soulfire_violet', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archlich Sovereign', values: { colorway: 'crimson_kitsune', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spectral Ritual', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hood_cape', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bone Crown Oracle', values: { colorway: 'crimson_kitsune', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['soulfire_bone_staff', 'necromancer_grimoire_tome', 'spectral_fox_familiar', 'gothic_ritual_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, makeOffsetGroup, registerJoint, registerStyleUpdater, registerMaterialEffect,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soulfire_violet', 'crimson_kitsune', 'frost_lich'], 'soulfire_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_cape', 'bone_crown', 'none'], 'hood_cape');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        soulfire_violet: {
            robe: '#2D2442', leather: '#241E2E', bone: '#E6DEC8', metal: '#C9A24B',
            skin: '#F3CBB4', fur: '#C86D3B', furTip: '#F7EFE2', innerEar: '#5C3A48',
            hair: '#292238', gem: '#38F2B0', blush: '#E5888A'
        },
        crimson_kitsune: {
            robe: '#3B1E2A', leather: '#26181E', bone: '#EAE1CC', metal: '#D4A24C',
            skin: '#F5CEB8', fur: '#D95D39', furTip: '#FFF6E5', innerEar: '#6E3642',
            hair: '#2E1E24', gem: '#FF3B6B', blush: '#F08A8E'
        },
        frost_lich: {
            robe: '#1F2F42', leather: '#1B222C', bone: '#DDE6EE', metal: '#9EB0C2',
            skin: '#E6C8BC', fur: '#8EA2B8', furTip: '#EEF5FB', innerEar: '#495A6E',
            hair: '#243040', gem: '#00E5FF', blush: '#C98FA6'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.soulfire_violet;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        soleH: 0.044 * S,
        tailLen: 0.56 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matFur = makeMat('mat_char_fur', 'primary_surface', { color: pal.fur, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFurTip = makeMat('mat_char_fur_tip', 'secondary_trim', { color: pal.furTip, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matInnerEar = makeMat('mat_char_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.62, metalness: 0.02 });
    const matRobe = makeMat('mat_char_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_char_bone', 'stone_mineral', { color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_char_glass', 'glass_clear', {
        color: '#CFE8F2', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matGem, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_necro_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B1628';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter * 0.72;
            const py = cy + Math.sin(a) * rOuter * 0.72;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#E6DEC8';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(3, w * 0.025);
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.65);
        ctx.lineTo(cx, cy + rOuter * 0.65);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.1 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soulfire_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_fur) matByName.mat_char_fur.color.set(p.fur);
        if (matByName.mat_char_fur_tip) matByName.mat_char_fur_tip.color.set(p.furTip);
        if (matByName.mat_char_inner_ear) matByName.mat_char_inner_ear.color.set(p.innerEar);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_blush) matByName.mat_char_blush.color.set(p.blush);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.35);
            setNightEmissive(matByName.mat_char_gem, g, 1.55);
        }
        if (matByName.mat_necro_rune_decal) {
            setDayEmissive(matByName.mat_necro_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_necro_rune_decal, g, 1.1);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    // 1st conformed shell: outer necromancer robe tunic with open V-front and flared hem
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.012 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    // 2nd conformed shell: bone-ribbed necromancer gorget/mantle plate
    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.017 * S
    });
    const mantleMesh = markNamedPart(makeMesh('char_bone_mantle', mantleGeo, matBone));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    // 3rd conformed shell: waist obi sash
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_obi_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Brass belt buckle + front robe tabard flap
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.65 });
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Front ornamental bone-trimmed tabard apron
    const tabardGeo = makeRoundedBox(0.11 * S, 0.21 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.82);
    const tabardMesh = makeMesh('char_front_tabard', tabardGeo, matRobe);
    tabardMesh.position.set(0, -0.055 * S, bucklePos[2] - 0.004 * S);
    tabardMesh.rotation.x = -0.06;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.118 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('char_tabard_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.145 * S, bucklePos[2] + 0.003 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    // Energy Core Pivot: floating/cradled Soul Phylactery Amulet on upper chest
    const chestCoreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.012 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [
        chestCoreAnchor[0], trunk.toUpperTorsoY(chestCoreAnchor[1]), chestCoreAnchor[2]
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.003, bobHz: 1.1 }
    });
    const rCore = 0.026 * S;
    const coreRingGeo = makeLatheProfile([
        [rCore * 0.95, -0.008 * S], [rCore * 1.38, -0.006 * S],
        [rCore * 1.42, 0.0], [rCore * 1.38, 0.006 * S],
        [rCore * 0.95, 0.008 * S], [rCore * 0.95, -0.008 * S]
    ], 16);
    const coreRing = makeMesh('chest_phylactery_ring', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, -rCore * 1.05], [rCore * 0.78, -rCore * 0.15],
        [rCore * 0.82, rCore * 0.15], [0, rCore * 1.05]
    ], 8);
    corePivot.add(markNamedPart(makeMesh('chest_soul_crystal', coreCrystalGeo, matGem, false)));
    coreCrystalGeo.dispose();

    // Hero Asymmetry 1: Diagonal leather & bone-bead bandolier across chest (left shoulder to right hip)
    const strapGeo = makeTorsoConformedStrap(torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.03 * S],
        { inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S }
    );
    const bandolierMesh = markNamedPart(makeMesh('asymmetric_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    strapGeo.dispose();

    // Bone prayer beads pinned along the asymmetric bandolier
    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.24;
        const beadY = L.torsoH * (0.82 - u * 0.62);
        const beadAng = (0.48 - u * 1.02);
        const bp = torsoSpec.evalOuterSurfaceAt(beadY, beadAng, 0.018 * S);
        const rBead = 0.015 * S;
        const beadGeo = makeSmoothBlob(rBead, { wSeg: 8, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.85 });
        const bead = makeMesh(`bandolier_bone_bead_${i + 1}`, beadGeo, matBone);
        bead.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(bead);
        beadGeo.dispose();
    }

    // Hero Asymmetry 2: Left-hip Soul Phylactery Lantern (brass cage + glowing soul orb + clear glass)
    const lanternHostPos = [L.hipSpreadX + 0.095 * S, 0.025 * S, 0.035 * S];
    const lanternGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_phylactery_offset', { rot: [0.06, 0.22, -0.14], pos: lanternHostPos });
    const lanternCapGeo = makeLatheProfile([
        [0, -0.056 * S], [0.030 * S, -0.052 * S], [0.036 * S, -0.040 * S],
        [0.026 * S, -0.032 * S], [0, -0.032 * S]
    ], 12);
    lanternGroup.add(makeMesh('phylactery_base_cap', lanternCapGeo, matMetal));
    lanternCapGeo.dispose();

    const lanternTopGeo = makeLatheProfile([
        [0, 0.028 * S], [0.028 * S, 0.028 * S], [0.036 * S, 0.038 * S],
        [0.018 * S, 0.058 * S], [0, 0.064 * S]
    ], 12);
    lanternGroup.add(makeMesh('phylactery_top_cap', lanternTopGeo, matMetal));
    lanternTopGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
        [0, -0.032 * S], [0.028 * S, -0.030 * S], [0.033 * S, 0.0],
        [0.028 * S, 0.028 * S], [0, 0.030 * S]
    ], 12);
    lanternGroup.add(markNamedPart(makeMesh('phylactery_glass_vessel', lanternGlassGeo, matGlass, false)));
    lanternGlassGeo.dispose();

    const rOrb = 0.018 * S;
    const soulOrbGeo = makeSmoothBlob(rOrb, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 7 });
    lanternGroup.add(makeMesh('phylactery_soul_orb', soulOrbGeo, matGem, false));
    soulOrbGeo.dispose();

    // Right-hip Bone-Capped Necromancy Scroll Case (balances silhouette asymmetrically)
    const scrollPos = [-(L.hipSpreadX + 0.092 * S), 0.02 * S, -0.02 * S];
    const scrollOffset = makeOffsetGroup(trunk.hipsPivot, 'hip_scroll_offset', { rot: [0.22, -0.18, 0.16], pos: scrollPos });
    const scrollTubeGeo = makeLatheProfile([
        [0, -0.075 * S], [0.024 * S, -0.075 * S], [0.028 * S, -0.062 * S],
        [0.022 * S, -0.056 * S], [0.022 * S, 0.056 * S], [0.028 * S, 0.062 * S],
        [0.024 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    scrollOffset.add(markNamedPart(makeMesh('hip_scroll_case', scrollTubeGeo, matBone)));
    scrollTubeGeo.dispose();

    // Back-View Focal Anchor: Sculpted Spine Rune Medallion + Circular Rune Decal
    const backMedalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const backMedalGeo = makeLatheProfile([
        [0, -0.012 * S], [0.072 * S, -0.012 * S], [0.078 * S, 0.0],
        [0.068 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const backMedal = markNamedPart(makeMesh('back_spine_medallion', backMedalGeo, matMetal));
    backMedal.position.set(backMedalPos[0], trunk.toUpperTorsoY(backMedalPos[1]), backMedalPos[2]);
    backMedal.rotation.x = -Math.PI * 0.5;
    trunk.upperTorsoHost.add(backMedal);
    backMedalGeo.dispose();

    mountSurfaceDecal('back_rune_seal_decal', backMedal, matRuneDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backMedal
    });

    // Sculpted Neck Column + High Necromancer Collar Ring
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0.0], [0.105 * S, 0.015 * S], [0.122 * S, 0.055 * S],
        [0.106 * S, 0.062 * S], [0.076 * S, 0.022 * S], [0.068 * S, 0.0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('char_high_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush, Facial Morphs & Hair
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'hood_cape',
        underHelmet: headgearStyle === 'hood_cape'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Articulated Foxkin Ears (ear_l_pivot, ear_r_pivot) mounted on headPivot
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 44, 52, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [
            earBase[0], L.headH * 0.46 + earBase[1], earBase[2]
        ], {
            role: 'beastkin_ear', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 20], z: side === 'l' ? [-22, 18] : [-18, 22] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.10, sgn * 0.18, -sgn * 0.28], pos: [0, 0, 0]
        });

        const earOuterGeo = makeTaperedTube(
            [[0, -0.012 * S, 0], [sgn * 0.008 * S, 0.068 * S, 0.004 * S], [sgn * 0.014 * S, 0.148 * S, -0.006 * S], [sgn * 0.016 * S, 0.198 * S, -0.014 * S]],
            [0.056 * S, 0.050 * S, 0.028 * S, 0.007 * S],
            10, 10, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1] }
        );
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[0, 0.008 * S, 0.014 * S], [sgn * 0.006 * S, 0.068 * S, 0.016 * S], [sgn * 0.010 * S, 0.128 * S, 0.006 * S]],
            [0.032 * S, 0.026 * S, 0.008 * S],
            8, 8, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matInnerEar, false));
        earInnerGeo.dispose();

        const earTipGeo = makeTaperedTube(
            [[sgn * 0.012 * S, 0.132 * S, -0.004 * S], [sgn * 0.016 * S, 0.198 * S, -0.014 * S], [sgn * 0.018 * S, 0.222 * S, -0.018 * S]],
            [0.026 * S, 0.012 * S, 0.003 * S],
            6, 8, { profile: 'round' }
        );
        earOffset.add(makeMesh(`fox_ear_tip_${side}`, earTipGeo, matFurTip));
        earTipGeo.dispose();

        // Asymmetric brass ear cuff on left fox ear
        if (side === 'l') {
            const cuffGeo = makeLatheProfile([
                [0.024 * S, -0.007 * S], [0.036 * S, -0.005 * S],
                [0.036 * S, 0.005 * S], [0.024 * S, 0.007 * S], [0.024 * S, -0.007 * S]
            ], 12);
            const earCuff = makeMesh('fox_ear_brass_cuff_l', cuffGeo, matMetal);
            earCuff.position.set(0.012 * S, 0.125 * S, -0.002 * S);
            earCuff.rotation.z = -0.15;
            earOffset.add(earCuff);
            cuffGeo.dispose();
        }
    }

    // Headgear Variants ('hood_cape' | 'bone_crown' | 'none')
    if (headgearStyle === 'hood_cape') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 58, faceTopElevDeg: 40,
            browPeak: 0.022 * S, browOverhang: 0.024 * S, tailLength: 0.16 * S, tailDroop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necro_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const crownHost = makeOffsetGroup(trunk.headPivot, 'bone_crown_offset', { rot: [0.06, 0, 0], pos: [0, L.headH * 0.72, 0.01 * S] });
        const bandGeo = makeLatheProfile([
            [L.headRx * 0.92, -0.016 * S], [L.headRx * 1.05, -0.014 * S],
            [L.headRx * 1.08, 0.016 * S], [L.headRx * 0.92, 0.014 * S], [L.headRx * 0.92, -0.016 * S]
        ], 20, [1.0, 1.0, 0.95]);
        crownHost.add(markNamedPart(makeMesh('necro_bone_crown_band', bandGeo, matMetal)));
        bandGeo.dispose();

        for (let i = -2; i <= 2; i++) {
            const ang = i * 0.34;
            const spireH = (0.115 - Math.abs(i) * 0.022) * S;
            const spireGeo = makeTaperedTube(
                [[0, -0.008 * S, 0], [0, spireH * 0.55, 0.014 * S], [0, spireH, 0.006 * S]],
                [0.016 * S, 0.012 * S, 0.003 * S], 6, 8, { profile: 'd_trim', aspect: 0.8 }
            );
            const spire = makeMesh(`crown_bone_spire_${i + 3}`, spireGeo, matBone);
            spire.position.set(Math.sin(ang) * L.headRx * 1.02, 0.01 * S, Math.cos(ang) * L.headRz * 0.98);
            spire.rotation.y = ang;
            crownHost.add(spire);
            spireGeo.dispose();
        }
        const crownGemGeo = makeLatheProfile([
            [0, -0.026 * S], [0.018 * S, 0], [0, 0.026 * S]
        ], 8);
        const crownGem = makeMesh('crown_soul_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, 0.022 * S, L.headRz * 1.04);
        crownHost.add(crownGem);
        crownGemGeo.dispose();
    }

    // Skinned Arms, Flared Necromancer Sleeves, Vinyl Mitten Hands & Tiered Bone Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.024 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const trimRingGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.78, yEndFrac: 0.96, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_brass_trim_${side}`, trimRingGeo, matMetal));
        trimRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`bone_pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.36), 0.034 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube(
                    [[0, 0, 0], [sgn * 0.042 * S, 0.048 * S, -0.012 * S], [sgn * 0.068 * S, 0.105 * S, -0.028 * S]],
                    [0.018 * S, 0.013 * S, 0.004 * S], 8, 8, { profile: 'round' }
                );
                const horn = makeMesh(`pauldron_bone_horn_${side}`, hornGeo, matBone);
                horn.position.set(sgn * (pW * 0.46), 0.030 * S, -0.012 * S);
                pPivot.add(horn);
                hornGeo.dispose();

                const gemStudGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
                const gemStud = makeMesh(`pauldron_soul_gem_${side}`, gemStudGeo, matGem, false);
                gemStud.position.set(sgn * (pW * 0.36), 0.042 * S, 0.024 * S);
                pPivot.add(gemStud);
                gemStudGeo.dispose();
            }
        }
    }

    // Skinned Legs & Stylized Necromancer Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Articulated Lush Skinned Fox Tail (tail_pivot -> tail_1..3_bone) mounted on hipsPivot
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -0.095 * S], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-40, 40], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.025 * S, -0.14 * S],
        [0.032 * S, 0.045 * S, -0.32 * S],
        [0.058 * S, 0.175 * S, -0.45 * S],
        [0.042 * S, 0.285 * S, -0.49 * S]
    ];
    const tailRadii = [0.046 * S, 0.088 * S, 0.118 * S, 0.092 * S, 0.022 * S];
    const tailRig = makeSkinnedTube('fox_tail_main', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 12
    });
    markNamedPart(tailRig.mesh);
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 30], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.02 * S], [0.064 * S, 0.02 * S], [0.052 * S, 0.075 * S], [0, 0.135 * S]
    ], 10);
    const tailTipMesh = makeMesh('fox_tail_cream_tip', tailTipGeo, matFurTip);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.02 * S, tailRig.tipLocalPos[2] - 0.01 * S);
    tailTipMesh.rotation.set(-0.35, 0, 0.12);
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    // Skinned Necromancer Cape (called AFTER tunic/mantle/belt shells when headgearStyle === 'hood_cape')
    if (headgearStyle === 'hood_cape') {
        buildHumanoidCape(torsoSpec, trunk, matRobe, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.14 * S,
            extraBackClearance: 0.025 * S, claspMat: matMetal, shoulderStrap: true
        });
    }

    // Mandatory + Autonomous Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.025 * S, 0.035 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0.01 * S], [0, 0, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}
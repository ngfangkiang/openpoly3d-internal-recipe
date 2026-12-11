// Asset: magician | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Arcane Magician (4.2x head ratio, hybrid skinned limbs + robe hem, 3 headgear styles)

export const meta = {
    id: 'magician',
    name: 'Arcane Magician',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'magician', 'mage', 'wizard', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_arcane', options: ['royal_arcane', 'crimson_pyromancer', 'astral_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'mage_hood', 'circlet'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Arcane', values: { colorway: 'royal_arcane', accentColor: '', buildWidth: 1.04, headgearStyle: 'pointed_hat', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Apprentice', values: { colorway: 'royal_arcane', accentColor: '', buildWidth: 0.90, headgearStyle: 'circlet', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archmage', values: { colorway: 'crimson_pyromancer', accentColor: '', buildWidth: 1.18, headgearStyle: 'pointed_hat', pauldronsTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Astral Midnight', values: { colorway: 'astral_midnight', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'mage_hood', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Warlock', values: { colorway: 'crimson_pyromancer', accentColor: '#FF9E2C', buildWidth: 0.97, headgearStyle: 'mage_hood', pauldronsTier: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_crystal_staff', 'grimoire_spellbook', 'alchemist_mana_potion', 'wizard_observatory_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_arcane', 'crimson_pyromancer', 'astral_midnight'], 'royal_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'mage_hood', 'circlet'], 'pointed_hat');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        royal_arcane: {
            robe: '#2B4A9E', cloak: '#1E2D5C', inner: '#272C3D', leather: '#523622',
            gold: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', gem: '#00E5FF', sigil: '#FFF3C4'
        },
        crimson_pyromancer: {
            robe: '#A62C3C', cloak: '#4A1D2B', inner: '#2C232A', leather: '#472E1E',
            gold: '#E2B254', skin: '#F2C1A0', hair: '#2B2732', gem: '#FF9E2C', sigil: '#FFE8B8'
        },
        astral_midnight: {
            robe: '#282F58', cloak: '#191D38', inner: '#1F2233', leather: '#332A38',
            gold: '#C4CBD8', skin: '#EBC2A8', hair: '#454C66', gem: '#C85CFF', sigil: '#D9F6FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_arcane;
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
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.066 * 0.42 * S,
        rNeck: 0.058 * S,
        rSigilDisc: 0.072 * S,
        rHalo: 0.24 * S
    });

    const matSkin = makeMat('mat_mage_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_mage_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_mage_robe', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCloak = makeMat('mat_mage_cloak', 'cloth_accent', { color: pal.cloak, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matInner = makeMat('mat_mage_inner', 'secondary_trim', { color: pal.inner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_mage_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mage_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_mage_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_mage_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cloak;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.sigil;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.34 : w * 0.14;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08, nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_arcane;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_cloak) matByName.mat_mage_cloak.color.set(p.cloak);
        if (matByName.mat_mage_inner) matByName.mat_mage_inner.color.set(p.inner);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.leather);
        if (matByName.mat_mage_gold) matByName.mat_mage_gold.color.set(p.gold);
        if (matByName.mat_mage_hair) matByName.mat_mage_hair.color.set(p.hair);
        if (matByName.mat_mage_gem) {
            matByName.mat_mage_gem.color.set(g);
            setDayEmissive(matByName.mat_mage_gem, g, 0.30);
            setNightEmissive(matByName.mat_mage_gem, g, 1.45);
        }
        if (matByName.mat_mage_sigil) {
            setDayEmissive(matByName.mat_mage_sigil, g, 0.08);
            setNightEmissive(matByName.mat_mage_sigil, g, 0.65);
        }
    });

    // 1. Trunk & Pelvis
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matInner);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matInner));
    trunk.torsoPivot.add(torsoMesh);

    // 2. Layered Mage Garments (<= 3 stacked shells)
    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.60, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.016 * S
    });
    const mantleMesh = markNamedPart(makeMesh('mage_mantle_bib', mantleGeo, matCloak));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_waist_sash', sashGeo, matLeather)));
    sashGeo.dispose();

    // Belt buckle + front clasp brooch
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('sash_buckle_frame', makeRoundedBox(0.066 * S, 0.058 * S, 0.020 * S, 0.008 * S, 2, 2.5), matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('sash_buckle_gem', makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0, 0.006 * S);
    const claspFrame = makeMesh('collar_clasp_frame', makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.5), matGold);
    claspFrame.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
    trunk.upperTorsoHost.add(claspFrame);

    const claspGem = makeMesh('collar_clasp_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.2), matGem, false);
    claspGem.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2] + 0.008 * S);
    claspGem.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(claspGem);

    // Sculpted upturned neck collar (lathe around neck_column, not garment shell)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.072 * S, -0.02 * S], [0.092 * S, 0.005 * S],
        [0.105 * S, 0.048 * S], [0.094 * S, 0.056 * S], [0.076 * S, 0.020 * S],
        [0.064 * S, -0.005 * S], [0, -0.005 * S]
    ], 18, [1.06, 1.0, 0.96]);
    const collarMesh = markNamedPart(makeMesh('neck_collar_ring', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Hero Asymmetry #1: Diagonal arcane bandolier with 2 mana vials
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, Math.PI * 0.28, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.34, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const yVial = L.torsoH * (0.64 - i * 0.19);
        const angVial = (0.14 - i * 0.28) * Math.PI;
        const vPos = torsoSpec.evalOuterSurfaceAt(yVial, angVial, 0.018 * S);
        const vialBody = makeMesh(`bandolier_vial_${i + 1}`, new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.046 * S, 8), matGem, false);
        vialBody.position.set(vPos[0], vPos[1], vPos[2]);
        vialBody.rotation.z = 0.42;
        trunk.torsoPivot.add(vialBody);

        const vialCap = makeMesh(`bandolier_vial_cap_${i + 1}`, new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 8), matGold);
        vialCap.position.set(vPos[0] - 0.011 * S, vPos[1] + 0.024 * S, vPos[2]);
        vialCap.rotation.z = 0.42;
        trunk.torsoPivot.add(vialCap);
    }

    // Hero Asymmetry #2: Left-hip scroll case + right-hip spell pouch
    const scrollGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_scroll_offset', { rot: [0.22, 0.14, 0.18], pos: [pelvisW * 0.50, 0.04 * S, 0.01 * S] });
    const scrollTube = markNamedPart(makeMesh('hip_scroll_case', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.19 * S, 10), matLeather));
    scrollGroup.add(scrollTube);
    const scrollCapTop = makeMesh('hip_scroll_cap_t', new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.028 * S, 10), matGold);
    scrollCapTop.position.set(0, 0.088 * S, 0);
    scrollGroup.add(scrollCapTop);
    const scrollCapBot = makeMesh('hip_scroll_cap_b', new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.028 * S, 10), matGold);
    scrollCapBot.position.set(0, -0.088 * S, 0);
    scrollGroup.add(scrollCapBot);

    const pouchGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_pouch_offset', { rot: [0.06, -0.18, -0.10], pos: [-pelvisW * 0.50, 0.045 * S, 0.025 * S] });
    const pouchBody = makeMesh('hip_pouch_r', makeRoundedBox(0.068 * S, 0.082 * S, 0.046 * S, 0.014 * S, 2, 2.3), matLeather);
    pouchGroup.add(pouchBody);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGold);
    pouchClasp.position.set(0, 0.008 * S, 0.024 * S);
    pouchGroup.add(pouchClasp);

    // Back-3/4 Focal Anchor: Sculpted Arcane Sigil Medallion + circular canvas decal
    const backDiscPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.005 * S);
    const sigilDiscGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rSigilDisc, -0.012 * S], [L.rSigilDisc * 1.04, 0],
        [L.rSigilDisc * 0.94, 0.012 * S], [0, 0.012 * S]
    ], 18);
    sigilDiscGeo.rotateX(Math.PI * 0.5);
    const sigilDisc = markNamedPart(makeMesh('back_sigil_disc', sigilDiscGeo, matGold));
    sigilDisc.position.set(0, trunk.toUpperTorsoY(backDiscPos[1]), backDiscPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(sigilDisc);
    sigilDiscGeo.dispose();

    mountSurfaceDecal('back_sigil_decal', sigilDisc, matSigilDecal, [L.rSigilDisc * 1.72, L.rSigilDisc * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Skinned Rear Robe Coattail (robe_hem_1..2_bone)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-16, 16] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.32,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_mesh', robeHemGeo, matCloak, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();

    // 3. Head, Eyes, Blush, Facial Morphs, Hair & Headgear
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.008 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'circlet',
        underHelmet: headgearStyle === 'mage_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pointed_hat') {
        const hatOffset = makeOffsetGroup(trunk.headPivot, 'wizard_hat_offset', {
            rot: [-0.10, 0.08, -0.14],
            pos: [0, L.headH * 0.80, -0.015 * S]
        });
        const brimGeo = makeLatheProfile([
            [0, -0.016 * S], [0.16 * S, -0.016 * S], [0.27 * S, -0.022 * S],
            [0.34 * S, -0.008 * S], [0.35 * S, 0.006 * S], [0.26 * S, 0.016 * S],
            [0.16 * S, 0.030 * S], [0, 0.030 * S]
        ], 24, [1.04, 1.0, 1.08]);
        hatOffset.add(markNamedPart(makeMesh('wizard_hat_brim', brimGeo, matRobe)));
        brimGeo.dispose();

        const crownGeo = makeTaperedTube([
            [0, 0.015 * S, 0],
            [-0.012 * S, 0.13 * S, -0.015 * S],
            [-0.045 * S, 0.25 * S, -0.048 * S],
            [-0.095 * S, 0.34 * S, -0.095 * S],
            [-0.145 * S, 0.31 * S, -0.125 * S]
        ], [0.155 * S, 0.115 * S, 0.070 * S, 0.028 * S, 0.010 * S], 18, 16, { capEnds: true });
        hatOffset.add(markNamedPart(makeMesh('wizard_hat_crown', crownGeo, matRobe)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.014 * S], [0.162 * S, 0.014 * S], [0.166 * S, 0.056 * S],
            [0.148 * S, 0.064 * S], [0, 0.064 * S]
        ], 20);
        hatOffset.add(makeMesh('wizard_hat_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckle = makeMesh('wizard_hat_buckle', makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.007 * S, 2, 2.5), matGold);
        hatBuckle.position.set(0, 0.038 * S, 0.164 * S);
        hatOffset.add(hatBuckle);

        const hatCharm = makeMesh('wizard_hat_charm', makeRoundedBox(0.034 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.2), matGem, false);
        hatCharm.position.set(-0.145 * S, 0.285 * S, -0.125 * S);
        hatCharm.rotation.set(0.2, 0.4, Math.PI * 0.25);
        hatOffset.add(hatCharm);
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.042 * S, tailLength: 0.18 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 0, 52, 0.032 * S);
        const browPin = makeMesh('hood_brow_gem', makeRoundedBox(0.032 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.3), matGem, false);
        browPin.position.set(browPinPos[0], L.headH * 0.46 + browPinPos[1], browPinPos[2]);
        trunk.headPivot.add(browPin);
    } else {
        const circPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 20;
            const el = 34 - Math.abs(i) * 3.5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            circPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, [0.007 * S, 0.010 * S, 0.013 * S, 0.015 * S, 0.017 * S, 0.015 * S, 0.013 * S, 0.010 * S, 0.007 * S], 18, 8, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('arcane_circlet_band', circGeo, matGold)));
        circGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 36, 0.024 * S);
        const circGem = makeMesh('arcane_circlet_gem', makeRoundedBox(0.032 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.2), matGem, false);
        circGem.position.set(crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2]);
        trunk.headPivot.add(circGem);

        for (const sgn of [-1, 1]) {
            const wingPt = evalVinylHeadPoint(L.headH, sgn * 48, 32, 0.020 * S);
            const wing = makeMesh(`circlet_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.056 * S, 0.028 * S, 0.006 * S, 2, 2.3), matGold);
            wing.position.set(wingPt[0], L.headH * 0.46 + wingPt[1], wingPt[2]);
            wing.rotation.set(-0.28, sgn * 0.45, -sgn * 0.35);
            trunk.headPivot.add(wing);
        }
    }

    // 4. Arms, Bell-Sleeve Cuffs, Mitten Hands & Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.024 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matCloak));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.018 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_trim_${side}`, trimGeo, matGold));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matGold);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGem = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.2), matGem, false);
            pGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            pGem.rotation.y = sgn * 0.4;
            pPivot.add(pGem);
        }
    }

    // Tier 3 Archmage Floating Arcane Halo (halo_pivot)
    if (pauldronsTier >= 3) {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH + 0.08 * S), -(L.torsoD * 0.5 + 0.11 * S)
        ], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.018 * S, bobHz: 0.8 }
        });
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.013 * S, 8, 28);
        const haloRing = markNamedPart(makeMesh('arcane_halo_ring', haloRingGeo, matGold, false));
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const nodeGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2);
            const nodeMesh = makeMesh(`arcane_halo_gem_${i + 1}`, nodeGeo, matGem, false);
            nodeMesh.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0);
            nodeMesh.rotation.z = ang + Math.PI * 0.25;
            nodeMesh.userData.allowFloat = true;
            haloPivot.add(nodeMesh);
            nodeGeo.dispose();
        }
    }

    // 5. Legs & Stylized Mage Boots (tightened lower limits for robes)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matInner, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 28], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matInner, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // 6. Standard & Role-Specific Sockets + Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.045 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.02 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), -0.01 * S], [0, 0, 0], {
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
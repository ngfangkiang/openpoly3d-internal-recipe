// Asset: witch | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Arcane Witch with hybrid-skinned limbs & split robe hem, crooked pointed hat / mage hood toggle,
// asymmetric potion bandolier, sternum arcane core brooch, back-belt rune grimoire, and full biped_humanoid socket/morph contracts.

export const meta = {
    id: 'witch',
    name: 'Arcane Witch',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'witch', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_violet', options: ['midnight_violet', 'emerald_coven', 'crimson_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'hooded_cowl', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Witch', values: { colorway: 'midnight_violet', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Bare', values: { colorway: 'midnight_violet', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Archwitch', values: { colorway: 'crimson_moon', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Coven Ritual', values: { colorway: 'emerald_coven', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Herbalist', values: { colorway: 'emerald_coven', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_witch_broom', 'bubbling_witch_cauldron', 'black_cat_familiar', 'spellbook_grimoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeHoodShell, makeTorsoConformedStrap, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_violet', 'emerald_coven', 'crimson_moon'], 'midnight_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'hooded_cowl', 'bare_head'], 'pointed_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_violet: { robe: '#34244F', trim: '#5B3A82', leather: '#2B1F36', metal: '#D4A24C', skin: '#F4C6A8', hair: '#2A2438', gem: '#FF3B6B', vial: '#00E5FF' },
        emerald_coven: { robe: '#1E4D3B', trim: '#2E6F40', leather: '#3B2820', metal: '#D4A24C', skin: '#F2C2A4', hair: '#32241E', gem: '#00E5FF', vial: '#FF9E2C' },
        crimson_moon: { robe: '#5E1D30', trim: '#8C2D46', leather: '#281822', metal: '#E6B84C', skin: '#F4C6A8', hair: '#262A34', gem: '#FF9E2C', vial: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_violet;
    const gemHex = resolveHex(accentColor, pal.gem);
    const vialHex = resolveHex(accentColor, pal.vial);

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
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisD: 0.21 * S
    });

    const matSkin = makeMat('mat_witch_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_witch_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_witch_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_witch_trim', 'cloth_accent', { color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_witch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_witch_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_witch_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPaper = makeMat('mat_witch_paper', 'wood_natural', { color: '#E2C285', roughness: 0.84, metalness: 0.0 });
    const matCork = makeMat('mat_witch_cork', 'wood_natural', { color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matGem = makeMat('mat_witch_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVialLiquid = makeMat('mat_witch_vial_liquid', 'emissive_core', {
        color: vialHex, roughness: 0.14, metalness: 0.10,
        emissive: vialHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: vialHex, dayEmissiveIntensity: 0.22, nightEmissive: vialHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGrimoireSigil = makeCanvasDecal('decal_witch_grimoire', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.13, 0.35, Math.PI * 2 - 0.35);
        ctx.arc(w * 0.56, h * 0.48, w * 0.11, Math.PI * 2 - 0.55, 0.55, true);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        for (const [sx, sy, sr] of [[0.5, 0.20, 0.035], [0.24, 0.48, 0.028], [0.76, 0.48, 0.028], [0.5, 0.76, 0.035]]) {
            ctx.beginPath();
            ctx.arc(w * sx, h * sy, w * sr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.38, metalness: 0.45, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_violet;
        const g = rHex(applied.accentColor, p.gem);
        const v = rHex(applied.accentColor, p.vial);
        if (matByName.mat_witch_robe) matByName.mat_witch_robe.color.set(p.robe);
        if (matByName.mat_witch_trim) matByName.mat_witch_trim.color.set(p.trim);
        if (matByName.mat_witch_leather) matByName.mat_witch_leather.color.set(p.leather);
        if (matByName.mat_witch_metal) matByName.mat_witch_metal.color.set(p.metal);
        if (matByName.mat_witch_hair) matByName.mat_witch_hair.color.set(p.hair);
        if (matByName.mat_witch_gem) {
            matByName.mat_witch_gem.color.set(g);
            setDayEmissive(matByName.mat_witch_gem, g, 0.30);
            setNightEmissive(matByName.mat_witch_gem, g, 1.45);
        }
        if (matByName.mat_witch_vial_liquid) {
            matByName.mat_witch_vial_liquid.color.set(v);
            setDayEmissive(matByName.mat_witch_vial_liquid, v, 0.22);
            setNightEmissive(matByName.mat_witch_vial_liquid, v, 1.25);
        }
        if (matByName.decal_witch_grimoire) {
            setNightEmissive(matByName.decal_witch_grimoire, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('witch_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('witch_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.66, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('witch_corset_bodice', bodiceGeo, matLeather)));
    bodiceGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('witch_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const beltBuckle = makeMesh('belt_buckle_frame', makeRoundedBox(0.062 * S, 0.054 * S, 0.022 * S, 0.010 * S, 2, 2.5), matMetal, false);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    const beltGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.030 * S, 0.026 * S, 0.020 * S, 0.008 * S, 2, 2.2), matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(beltGem);

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const broochRingGeo = makeLatheProfile([
        [0, -0.010 * S], [0.028 * S, -0.010 * S], [0.032 * S, 0], [0.026 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const broochRing = makeMesh('chest_brooch_frame', broochRingGeo, matMetal, false);
    broochRing.rotation.x = Math.PI * 0.5;
    corePivot.add(broochRing);
    broochRingGeo.dispose();

    const broochCrystal = markNamedPart(makeMesh('chest_brooch_crystal', makeRoundedBox(0.030 * S, 0.036 * S, 0.022 * S, 0.009 * S, 2, 2.0), matGem, false));
    broochCrystal.position.set(0, 0, 0.006 * S);
    corePivot.add(broochCrystal);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.106 * S, 0.018 * S], [0.096 * S, 0.046 * S], [0.072 * S, 0.048 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('witch_collar_ruff', collarGeo, matTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.004 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('potion_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialConfigs = [
        { name: 'potion_vial_1', y: L.torsoH * 0.62, ang: 0.24 },
        { name: 'potion_vial_2', y: L.torsoH * 0.42, ang: -0.18 }
    ];
    for (const vc of vialConfigs) {
        const vp = torsoSpec.evalOuterSurfaceAt(vc.y, vc.ang, 0.020 * S);
        const rVial = 0.016 * S;
        const vialBodyGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial * 0.72, -0.026 * S], [rVial, -0.014 * S], [rVial * 0.92, 0.006 * S],
            [rVial * 0.48, 0.018 * S], [rVial * 0.56, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const vialMesh = makeMesh(vc.name, vialBodyGeo, matVialLiquid, false);
        vialMesh.position.set(vp[0], vp[1], vp[2]);
        vialMesh.rotation.set(0.10, vc.ang, -0.22);
        trunk.torsoPivot.add(vialMesh);
        vialBodyGeo.dispose();

        const corkMesh = makeMesh(`${vc.name}_cork`, new THREE.CylinderGeometry(0.008 * S, 0.006 * S, 0.014 * S, 8), matCork, false);
        corkMesh.position.set(0, 0.027 * S, 0);
        vialMesh.add(corkMesh);

        const capBand = makeMesh(`${vc.name}_band`, new THREE.CylinderGeometry(rVial * 0.66, rVial * 0.66, 0.008 * S, 8), matMetal, false);
        capBand.position.set(0, 0.016 * S, 0);
        vialMesh.add(capBand);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.022 * S);
    const hipPouch = markNamedPart(makeMesh('hip_alchemy_pouch', makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3), matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    hipPouch.rotation.z = 0.14;
    trunk.hipsPivot.add(hipPouch);

    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.076 * S, 0.042 * S, 0.094 * S, 0.012 * S, 2, 2.3), matTrim, false);
    pouchFlap.position.set(0.004 * S, 0.032 * S, 0);
    hipPouch.add(pouchFlap);

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(0.036 * S, 0.008 * S, 0);
    hipPouch.add(pouchClasp);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skirtPanelGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.17 * S * buildWidth, 0.22 * S, 0.018 * S, 2.4 / Math.max(0.08, 0.17 * S), 0.6, { oval: 0.35 }), 0.08);
        const skirtPanel = makeMesh(`skirt_flank_${side}`, skirtPanelGeo, matRobe);
        skirtPanel.position.set(sgn * (L.torsoW * 0.42), -0.05 * S, 0.04 * S);
        skirtPanel.rotation.set(-0.18, sgn * 0.68, sgn * 0.16);
        trunk.hipsPivot.add(skirtPanel);
        skirtPanelGeo.dispose();

        const skirtTrim = makeMesh(`skirt_trim_${side}`, makeRoundedBox(0.15 * S * buildWidth, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim, false);
        skirtTrim.position.set(0, -0.096 * S, 0.008 * S);
        skirtPanel.add(skirtTrim);
    }

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-16, 16] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.32,
        curveZ: -0.065 * S, slopeZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.011 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('witch_robe_hem', robeHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();
    for (let i = 0; i < robeHemRig.bones.length; i++) {
        registerJoint(robeHemRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 32], y: [-16, 16], z: [-16, 16] }
        });
    }

    const backGrimoire = markNamedPart(makeMesh('back_rune_grimoire', makeRoundedBox(0.15 * S, 0.19 * S, 0.044 * S, 0.010 * S, 2, 2.4), matLeather));
    backGrimoire.position.set(-0.04 * S, 0.08 * S, -(L.pelvisD * 0.5 + 0.042 * S));
    backGrimoire.rotation.set(0.16, 0.12, -0.18);
    trunk.torsoPivot.add(backGrimoire);

    const grimoirePages = makeMesh('back_grimoire_pages', makeRoundedBox(0.132 * S, 0.172 * S, 0.032 * S, 0.004 * S, 2, 2.6), matPaper, false);
    grimoirePages.position.set(0.010 * S, 0, 0);
    backGrimoire.add(grimoirePages);

    const grimoireClasp = makeMesh('back_grimoire_clasp', makeRoundedBox(0.032 * S, 0.040 * S, 0.052 * S, 0.006 * S, 2, 2.4), matMetal, false);
    grimoireClasp.position.set(0.068 * S, 0, 0);
    backGrimoire.add(grimoireClasp);

    mountSurfaceDecal('grimoire_sigil', backGrimoire, matGrimoireSigil, [0.115 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('witch_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pointed_hat') {
        const hatGroup = markNamedPart(new THREE.Group());
        hatGroup.name = 'witch_pointed_hat';
        hatGroup.position.set(0, L.headH * 0.77, -0.012 * S);
        hatGroup.rotation.set(-0.07, 0.04, -0.09);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.16 * S, -0.010 * S], [0.29 * S, -0.022 * S], [0.39 * S, -0.008 * S],
            [0.41 * S, 0.006 * S], [0.39 * S, 0.018 * S], [0.27 * S, 0.006 * S], [0.17 * S, 0.024 * S], [0, 0.024 * S]
        ], 24);
        hatGroup.add(makeMesh('hat_wide_brim', brimGeo, matRobe));
        brimGeo.dispose();

        const brimPipingGeo = makeLatheProfile([
            [0, 0.002 * S], [0.175 * S, 0.002 * S], [0.195 * S, 0.026 * S], [0.175 * S, 0.068 * S], [0, 0.068 * S]
        ], 20);
        hatGroup.add(makeMesh('hat_ribbon_band', brimPipingGeo, matTrim));
        brimPipingGeo.dispose();

        const hatSpireGeo = makeTaperedTube([
            [0, 0.01 * S, 0],
            [0.015 * S, 0.14 * S, -0.025 * S],
            [0.055 * S, 0.28 * S, -0.075 * S],
            [0.105 * S, 0.37 * S, -0.145 * S],
            [0.145 * S, 0.35 * S, -0.220 * S]
        ], [0.175 * S, 0.125 * S, 0.072 * S, 0.030 * S, 0.010 * S], 18, 14, { capEnds: true });
        hatGroup.add(markNamedPart(makeMesh('hat_crooked_spire', hatSpireGeo, matRobe)));
        hatSpireGeo.dispose();

        const hatBuckle = makeMesh('hat_front_buckle', makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal, false);
        hatBuckle.position.set(0, 0.042 * S, 0.184 * S);
        hatGroup.add(hatBuckle);

        const hatGem = makeMesh('hat_buckle_gem', makeRoundedBox(0.032 * S, 0.028 * S, 0.020 * S, 0.008 * S, 2, 2.1), matGem, false);
        hatGem.position.set(0, 0.042 * S, 0.194 * S);
        hatGroup.add(hatGem);
    } else if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep' });
        const hoodMesh = markNamedPart(makeMesh('witch_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodClasp = makeMesh('hood_brow_pin', makeRoundedBox(0.036 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal, false);
        hoodClasp.position.set(0, L.headH * 0.86, L.headRz * 1.06);
        trunk.headPivot.add(hoodClasp);
    } else {
        for (const sgn of [-1, 1]) {
            const hp = evalVinylHeadPoint(L.headH, sgn * 48, 34, 0.024 * S);
            const pin = makeMesh(`hairpin_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.016 * S, 0.008 * S, 2, 2.2), matMetal, false);
            pin.position.set(hp[0], L.headH * 0.46 + hp[1], hp[2]);
            pin.rotation.set(-0.25, sgn * 0.72, sgn * 0.20);
            trunk.headPivot.add(pin);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.68, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, puffGeo, matTrim));
        puffGeo.dispose();

        const bellCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.28, yEndFrac: 0.92, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.028 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bell_sleeve_cuff_${side}`, bellCuffGeo, matRobe)));
        bellCuffGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.30, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristBandGeo, matMetal));
        wristBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.135 * S), { oval: 0.70 }), 0.10);
            const pMesh = makeMesh(`shoulder_mantle_${side}`, pGeo, matTrim);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`mantle_clasp_${side}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.3), matMetal, false);
            pTrim.position.set(sgn * (pW * 0.24), 0.032 * S, 0.042 * S);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.048 * S, 0.054 * S, 0.022 * S, 0.010 * S, 2, 2.1);
                const finMesh = makeMesh(`mantle_crest_${side}`, finGeo, matGem, false);
                finMesh.position.set(sgn * (pW * 0.52), 0.038 * S, 0);
                finMesh.rotation.z = -sgn * 0.32;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.36, clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_top_cuff_${side}`, sockCuffGeo, matLeather));
        sockCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_witch_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
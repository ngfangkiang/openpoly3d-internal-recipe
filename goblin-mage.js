// Asset: goblin_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Goblin Mage — hybrid skinned biped with articulated goblin ears, crooked wizard hat/hood, rune reliquary & robe coattail.

export const meta = {
    id: 'goblin_mage',
    name: 'Goblin Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_hexer', options: ['swamp_hexer', 'ember_pyro', 'void_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wizard_hat', options: ['wizard_hat', 'mage_hood', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Swamp Hexer',
            values: { colorway: 'swamp_hexer', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'wizard_hat', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Imp',
            values: { colorway: 'swamp_hexer', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Arch-Pyromancer',
            values: { colorway: 'ember_pyro', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'wizard_hat', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Void Nightcaster',
            values: { colorway: 'void_shaman', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Ember Mystic',
            values: { colorway: 'ember_pyro', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'mage_hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['goblin_arcane_staff', 'spellbook_grimoire', 'swamp_alchemy_cauldron', 'dungeon_mana_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_hexer', 'ember_pyro', 'void_shaman'], 'swamp_hexer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wizard_hat', 'mage_hood', 'bare_ears'], 'wizard_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_hexer: {
            skin: '#6DA85B', robe: '#4A3366', sash: '#2E6F40', leather: '#5A3A22',
            brass: '#D4A24C', hair: '#2B303A', wood: '#6E4726', bone: '#E8DEC8', gem: '#00E5FF'
        },
        ember_pyro: {
            skin: '#7BA34B', robe: '#8C2D3A', sash: '#C96A2B', leather: '#4D301E',
            brass: '#E2B24C', hair: '#3B2820', wood: '#5A3A22', bone: '#EFE5CE', gem: '#FF9E2C'
        },
        void_shaman: {
            skin: '#5C967A', robe: '#262D45', sash: '#6C3B8C', leather: '#352B3D',
            brass: '#B8C4D0', hair: '#232732', wood: '#4A3832', bone: '#DDE3EC', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_hexer;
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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78 });
    const matRobe = makeMat('mat_mage_robe', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_mage_sash', 'cloth_accent', { color: pal.sash, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_mage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mage_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matWood = makeMat('mat_mage_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matBone = makeMat('mat_mage_bone', 'stone_mineral', { color: pal.bone, roughness: 0.82, metalness: 0.02, microKind: 'horn_bone' });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.02 });
    const matGlass = makeMat('mat_mage_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGem = makeMat('mat_mage_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#252130';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.68;
            const py = cy + Math.sin(a) * r * 0.68;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_hexer;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_sash) matByName.mat_mage_sash.color.set(p.sash);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.leather);
        if (matByName.mat_mage_brass) matByName.mat_mage_brass.color.set(p.brass);
        if (matByName.mat_mage_hair) matByName.mat_mage_hair.color.set(p.hair);
        if (matByName.mat_mage_wood) matByName.mat_mage_wood.color.set(p.wood);
        if (matByName.mat_mage_bone) matByName.mat_mage_bone.color.set(p.bone);
        if (matByName.mat_mage_gem) {
            matByName.mat_mage_gem.color.set(g);
            setDayEmissive(matByName.mat_mage_gem, g, 0.30);
            setNightEmissive(matByName.mat_mage_gem, g, 1.45);
        }
        if (matByName.mat_rune_decal) {
            setDayEmissive(matByName.mat_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe_tunic', robeGeo, matRobe)));
    robeGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.70, L.torsoH * 0.95, {
        isTrimBand: true, clearance: 0.010 * S, thickness: 0.014 * S
    });
    const mantleMesh = markNamedPart(makeMesh('char_mantle_band', mantleGeo, matSash));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.65 });
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.04 * S],
        [-L.torsoW * 0.38, 0.12 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('arcane_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const rVial = 0.016 * S;
    for (const [idx, vFrac] of [0.58, 0.38].entries()) {
        const vy = L.torsoH * vFrac;
        const vAng = (idx === 0 ? 0.30 : -0.18);
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vAng, 0.022 * S);
        const vialGroup = makeGroup(`potion_vial_${idx + 1}`);
        vialGroup.position.set(vp[0], vp[1], vp[2]);
        vialGroup.rotation.set(0.12, vAng, -0.32);

        const glassGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial * 0.85, -0.024 * S], [rVial, -0.008 * S],
            [rVial * 0.55, 0.014 * S], [rVial * 0.65, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const liquidGeo = makeLatheProfile([
            [0, -0.021 * S], [rVial * 0.68, -0.019 * S], [rVial * 0.78, -0.006 * S], [0, -0.002 * S]
        ], 10);
        const corkGeo = makeLatheProfile([
            [0, 0.020 * S], [rVial * 0.45, 0.020 * S], [rVial * 0.52, 0.034 * S], [0, 0.034 * S]
        ], 8);
        vialGroup.add(makeMesh(`potion_liquid_${idx + 1}`, liquidGeo, matGem, false));
        vialGroup.add(makeMesh(`potion_glass_${idx + 1}`, glassGeo, matGlass, false));
        vialGroup.add(makeMesh(`potion_cork_${idx + 1}`, corkGeo, matWood));
        trunk.torsoPivot.add(vialGroup);
        glassGeo.dispose();
        liquidGeo.dispose();
        corkGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.076 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = makeMesh('belt_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 0.14, 0.12);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const hipScrollPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.46, 0.016 * S);
    const hipScrollGeo = makeLatheProfile([
        [0, -0.068 * S], [0.024 * S, -0.068 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
    ], 10);
    const hipScroll = makeMesh('hip_scroll_r', hipScrollGeo, matBone);
    hipScroll.position.set(hipScrollPos[0], hipScrollPos[1], hipScrollPos[2]);
    hipScroll.rotation.set(0.65, 0, -0.18);
    trunk.torsoPivot.add(hipScroll);
    hipScrollGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.94, 0.36 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        curveZ: -0.05 * S, wrapCurvX: 1.35, pleatAmp: 0.011 * S, pleatCount: 4, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('robe_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    coattailGeo.dispose();
    if (coattailRig && coattailRig.bones) {
        for (let bi = 0; bi < coattailRig.bones.length; bi++) {
            registerJoint(coattailRig.bones[bi], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-18, 18] }
            });
        }
    }

    const backReliquary = makeGroup('back_reliquary_group');
    backReliquary.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.018 * S));
    trunk.upperTorsoHost.add(backReliquary);

    const rScroll = 0.036 * S;
    const backScrollGeo = makeLatheProfile([
        [0, -0.155 * S], [rScroll * 0.92, -0.155 * S], [rScroll, -0.13 * S],
        [rScroll * 0.92, 0], [rScroll, 0.13 * S], [rScroll * 0.92, 0.155 * S], [0, 0.155 * S]
    ], 12);
    const backScroll = markNamedPart(makeMesh('back_spell_scroll', backScrollGeo, matBone));
    backScroll.rotation.set(0, 0, Math.PI * 0.5 - 0.34);
    backScroll.position.set(0, 0.01 * S, -0.022 * S);
    backReliquary.add(backScroll);
    backScrollGeo.dispose();

    for (const endSgn of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.020 * S], [rScroll * 1.15, -0.020 * S], [rScroll * 1.18, 0.018 * S], [0, 0.020 * S]
        ], 10);
        const capMesh = makeMesh(`back_scroll_cap_${endSgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        capMesh.rotation.set(0, 0, Math.PI * 0.5 - 0.34);
        capMesh.position.set(endSgn * 0.145 * S * Math.cos(0.34), 0.01 * S - endSgn * 0.145 * S * Math.sin(0.34), -0.022 * S);
        backReliquary.add(capMesh);
        capGeo.dispose();
    }

    const backDiscGeo = makeLatheProfile([
        [0, -0.014 * S], [0.064 * S, -0.014 * S], [0.068 * S, 0.008 * S], [0.056 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const backDisc = makeMesh('back_rune_disc', backDiscGeo, matBrass);
    backDisc.rotation.set(Math.PI * 0.5, 0, 0);
    backDisc.position.set(0, 0.01 * S, -0.052 * S);
    backReliquary.add(backDisc);
    backDiscGeo.dispose();

    mountSurfaceDecal('decal_back_sigil', backDisc, matRuneDecal, [0.10 * S, 0.10 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: backDisc
    });

    const rOrb = 0.026 * S;
    const backOrbGeo = makeSmoothBlob(rOrb, { wSeg: 12, hSeg: 10, amp: 0.0 });
    const backOrb = makeMesh('back_mana_orb', backOrbGeo, matGem, false);
    backOrb.position.set(0, 0.01 * S, -0.082 * S);
    backReliquary.add(backOrb);
    backOrbGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, -0.028 * S], [0.095 * S, -0.028 * S], [0.105 * S, 0.006 * S], [0.086 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const neckCollar = makeMesh('mage_neck_collar', neckCollarGeo, matSash);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-18, 26] }
        });
        const earGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [sgn * 0.08 * S, 0.015 * S, -0.02 * S],
                [sgn * 0.175 * S, 0.048 * S, -0.048 * S],
                [sgn * 0.245 * S, 0.082 * S, -0.066 * S]
            ],
            [0.036 * S, 0.030 * S, 0.018 * S, 0.004 * S],
            10, 8,
            { profile: 'blade_lock', aspect: 1.55, widthHint: [0, 1, 0], capEnds: true }
        );
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = makeTaperedTube(
                [
                    [0.105 * S, 0.006 * S, -0.026 * S],
                    [0.118 * S, 0.024 * S, -0.032 * S],
                    [0.105 * S, 0.044 * S, -0.028 * S],
                    [0.092 * S, 0.024 * S, -0.022 * S]
                ],
                0.0065 * S, 10, 6, { closed: true }
            );
            earPivot.add(makeMesh('goblin_ear_cuff_l', cuffGeo, matBrass));
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'bare_ears') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'mage_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, crownExpand: 1.15,
            sideExpand: 1.12, backExpand: 1.16, tailLength: 0.24 * S, tailDroop: 0.08 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.65 });
        const browGem = makeMesh('hood_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(0, L.headH * 0.88, L.headRz * 1.12);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hatGroup = makeGroup('wizard_hat_group');
        hatGroup.position.set(0, L.headH * 0.82, -0.01 * S);
        hatGroup.rotation.set(-0.08, 0.05, -0.10);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.016 * S], [0.16 * S, -0.018 * S], [0.28 * S, -0.028 * S],
            [0.37 * S, -0.016 * S], [0.39 * S, 0.002 * S], [0.36 * S, 0.016 * S],
            [0.24 * S, 0.022 * S], [0.17 * S, 0.036 * S], [0, 0.036 * S]
        ], 20);
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_brim', brimGeo, matRobe)));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.018 * S], [0.178 * S, 0.018 * S], [0.184 * S, 0.048 * S],
            [0.172 * S, 0.082 * S], [0, 0.082 * S]
        ], 18);
        hatGroup.add(makeMesh('wizard_hat_band', bandGeo, matLeather));
        bandGeo.dispose();

        const coneGeo = makeTaperedTube(
            [
                [0, 0.04 * S, 0],
                [-0.015 * S, 0.16 * S, -0.018 * S],
                [-0.055 * S, 0.28 * S, -0.068 * S],
                [-0.125 * S, 0.35 * S, -0.145 * S],
                [-0.175 * S, 0.31 * S, -0.215 * S]
            ],
            [0.168 * S, 0.124 * S, 0.078 * S, 0.036 * S, 0.008 * S],
            14, 14, { capEnds: true }
        );
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_cone', coneGeo, matRobe)));
        coneGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4);
        const hatBuckle = makeMesh('wizard_hat_buckle', hatBuckleGeo, matBrass);
        hatBuckle.position.set(0.04 * S, 0.052 * S, 0.176 * S);
        hatBuckle.rotation.set(0, 0.22, 0);
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const hatGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.7 });
        const hatGem = makeMesh('wizard_hat_gem', hatGemGeo, matGem, false);
        hatGem.position.set(0.044 * S, 0.052 * S, 0.188 * S);
        hatGroup.add(hatGem);
        hatGemGeo.dispose();

        const charmGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 8, amp: 0.0 });
        const charmMesh = makeMesh('wizard_hat_tip_charm', charmGeo, matBrass);
        charmMesh.position.set(-0.18 * S, 0.295 * S, -0.225 * S);
        hatGroup.add(charmMesh);
        charmGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.92,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matSash));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.96,
            clearance: 0.022 * S, flareTop: 0.010 * S, flareBot: 0.018 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_trim_${side}`, trimGeo, matBrass));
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
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.75 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 8, amp: 0.0 });
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0.018 * S);
            pPivot.add(pGem);
            pGemGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube(
                    [
                        [sgn * (pW * 0.28), 0.034 * S, -0.01 * S],
                        [sgn * (pW * 0.65), 0.075 * S, -0.025 * S],
                        [sgn * (pW * 0.88), 0.132 * S, -0.038 * S]
                    ],
                    [0.020 * S, 0.013 * S, 0.004 * S],
                    8, 8, { capEnds: true }
                );
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.34,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_wrap_${side}`, kneeWrapGeo, matSash));
        kneeWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matHair, hardware: matBrass, trim: matSash },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, L.headRz * 0.85], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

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
// Asset: master_chef | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Vinyl-chibi culinary hero with pleated toque, layered chef coat, neckerchief, and kitchen gear.

export const meta = {
    id: 'master_chef',
    name: 'Master Chef',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'chef', 'culinary', 'villager', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_bistro', options: ['classic_bistro', 'patisserie_rose', 'midnight_izakaya'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.24, step: 0.06 },
        toqueStyle: { type: 'select', group: 'structure', default: 'tall_pleated', options: ['tall_pleated', 'beret_baker', 'headband'] },
        apronTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bistro Chef', values: { colorway: 'classic_bistro', accentColor: '', buildWidth: 1.06, toqueStyle: 'tall_pleated', apronTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Line Cook Apprentice', values: { colorway: 'classic_bistro', accentColor: '', buildWidth: 0.90, toqueStyle: 'headband', apronTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Executive Chef', values: { colorway: 'classic_bistro', accentColor: '', buildWidth: 1.24, toqueStyle: 'tall_pleated', apronTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Izakaya', values: { colorway: 'midnight_izakaya', accentColor: '#FF9E2C', buildWidth: 1.06, toqueStyle: 'beret_baker', apronTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Patisserie Artisan', values: { colorway: 'patisserie_rose', accentColor: '#FF6B9D', buildWidth: 0.96, toqueStyle: 'beret_baker', apronTier: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chef_cleaver_knife', 'copper_stockpot', 'wooden_prep_table', 'bistro_kitchen_stove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_bistro', 'patisserie_rose', 'midnight_izakaya'], 'classic_bistro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.06);
    const toqueStyle = pick(options.toqueStyle, ['tall_pleated', 'beret_baker', 'headband'], 'tall_pleated');
    const apronTier = clampInt(options.apronTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, toqueStyle, apronTier, nightMode, scale: S });

    const PALETTES = {
        classic_bistro: {
            coat: '#F6F2EA', apron: '#363C46', scarf: '#C93B4B', leather: '#5A3A22',
            wood: '#9C6B3F', metal: '#D4A24C', steel: '#B8C4D0', skin: '#F4C6A8',
            hair: '#3B2820', blush: '#FF8A80', gem: '#FF9E2C', towel: '#EEF2F6'
        },
        patisserie_rose: {
            coat: '#FFF6F0', apron: '#5C4048', scarf: '#D95B7A', leather: '#6E4726',
            wood: '#A87449', metal: '#E2B86B', steel: '#C8D2DC', skin: '#F4C6A8',
            hair: '#5A3828', blush: '#FF8A80', gem: '#FF6B9D', towel: '#FFF0F5'
        },
        midnight_izakaya: {
            coat: '#2E3440', apron: '#1F242D', scarf: '#C84B31', leather: '#3B2820',
            wood: '#8C5E35', metal: '#C4CDD6', steel: '#9AA6B4', skin: '#F0C0A0',
            hair: '#262A34', blush: '#E57A70', gem: '#FF9E2C', towel: '#D8DDE6'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_bistro;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rButton: 0.011 * S
    });

    const matSkin = makeMat('mat_chef_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_chef_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matCoat = makeMat('mat_chef_coat', 'primary_surface', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_chef_apron', 'secondary_trim', { color: pal.apron, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_chef_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTowel = makeMat('mat_chef_towel', 'cloth_accent', { color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_chef_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_chef_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_chef_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_chef_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matHair = makeMat('mat_chef_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_chef_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chef_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.apron;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF', cx, cy - h * 0.08, w * 0.64);
        ctx.fillStyle = gemHex;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.arc(cx + i * w * 0.14, cy + h * 0.16, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_bistro;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chef_coat) matByName.mat_chef_coat.color.set(p.coat);
        if (matByName.mat_chef_apron) matByName.mat_chef_apron.color.set(p.apron);
        if (matByName.mat_chef_scarf) matByName.mat_chef_scarf.color.set(p.scarf);
        if (matByName.mat_chef_towel) matByName.mat_chef_towel.color.set(p.towel);
        if (matByName.mat_chef_leather) matByName.mat_chef_leather.color.set(p.leather);
        if (matByName.mat_chef_brass) matByName.mat_chef_brass.color.set(p.metal);
        if (matByName.mat_chef_hair) matByName.mat_chef_hair.color.set(p.hair);
        if (matByName.mat_chef_gem) {
            matByName.mat_chef_gem.color.set(g);
            setDayEmissive(matByName.mat_chef_gem, g, 0.22);
            setNightEmissive(matByName.mat_chef_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matApron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matApron));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.96, { clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.020 * S });
    const coatMesh = markNamedPart(makeMesh('chef_coat', coatGeo, matCoat));
    trunk.torsoPivot.add(coatMesh);
    coatGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.056 * S, 0],
        [0.072 * S, 0.004 * S],
        [0.076 * S, 0.042 * S],
        [0.070 * S, 0.056 * S],
        [0.058 * S, 0.054 * S],
        [0.056 * S, 0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('chef_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const buttonGeo = makeRoundedBox(L.rButton * 2.0, L.rButton * 2.0, 0.012 * S, 0.004 * S, 2, 2.5);
    for (let row = 0; row < 4; row++) {
        const by = (0.18 + row * 0.062) * S;
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.24, 0.002 * S);
            const btn = makeMesh(`coat_btn_${sgn > 0 ? 'l' : 'r'}_${row}`, buttonGeo, matApron, false);
            btn.position.set(bPos[0], trunk.toUpperTorsoY(bPos[1]), bPos[2]);
            btn.rotation.y = sgn * 0.24;
            trunk.upperTorsoHost.add(btn);
        }
    }
    buttonGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(0.35 * S, 0.44, 0.004 * S);
    const badgeBaseGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const badgeBase = makeMesh('chef_lapel_pin', badgeBaseGeo, matBrass, false);
    badgeBase.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeBase.rotation.set(Math.PI * 0.5, 0, -0.42);
    trunk.upperTorsoHost.add(badgeBase);
    badgeBaseGeo.dispose();

    const badgeGemGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.7 });
    const badgeGem = makeMesh('chef_pin_gem', badgeGemGeo, matGem, false);
    badgeGem.position.set(0, 0.011 * S, 0);
    badgeBase.add(badgeGem);
    badgeGemGeo.dispose();

    const waistBandGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('apron_waist_band', waistBandGeo, matApron)));
    waistBandGeo.dispose();

    const apronSkirtGeo = makeSubdividedSheet(0.34 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 10, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.12,
        curveZ: 0.02 * S, slopeZ: 0.015 * S, wrapCurvX: 1.4, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
    });
    const apronPivot = mountPivotAtLocal('apron_skirt_pivot', trunk.hipsPivot, [0, 0.095 * S, pelvisD * 0.5 + 0.026 * S], {
        role: 'cloth_chain', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    });
    const apronRig = bindAutoSkinByAxis('apron_skirt', apronSkirtGeo, matApron, {
        boneCount: 2, bonePrefix: 'apron_hem', axis: 'y', invert: true, pinRoot: true, parent: apronPivot
    });
    apronRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-10, 10] } }));
    apronSkirtGeo.dispose();

    const pocketGeo = makeRoundedBox(0.15 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const apronPocket = markNamedPart(makeMesh('apron_front_pocket', pocketGeo, matCoat));
    apronPocket.position.set(0, -0.11 * S, 0.012 * S);
    apronPivot.add(apronPocket);
    pocketGeo.dispose();

    mountSurfaceDecal('chef_pocket_crest', apronPocket, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: apronPivot
    });

    const backKnotZ = -(pelvisD * 0.5 + 0.026 * S);
    const bowKnotGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.036 * S, 0.014 * S, 2, 2.5);
    const bowKnot = markNamedPart(makeMesh('apron_back_knot', bowKnotGeo, matApron));
    bowKnot.position.set(0, 0.095 * S, backKnotZ);
    trunk.torsoPivot.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const loopGeo = makeTaperedTube([
            [0, 0.095 * S, backKnotZ],
            [sgn * 0.068 * S, 0.115 * S, backKnotZ - 0.034 * S],
            [sgn * 0.084 * S, 0.082 * S, backKnotZ - 0.042 * S],
            [sgn * 0.022 * S, 0.085 * S, backKnotZ - 0.008 * S]
        ], [0.012 * S, 0.018 * S, 0.016 * S, 0.012 * S], 10, 8, { profile: 'ribbon', aspect: 0.45 });
        trunk.torsoPivot.add(makeMesh(`apron_bow_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matApron));
        loopGeo.dispose();

        const tailGeo = makeTaperedTube([
            [sgn * 0.016 * S, 0.086 * S, backKnotZ - 0.008 * S],
            [sgn * 0.048 * S, -0.01 * S, backKnotZ - 0.032 * S],
            [sgn * 0.062 * S, -0.11 * S, backKnotZ - 0.024 * S]
        ], [0.014 * S, 0.018 * S, 0.022 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
        trunk.torsoPivot.add(makeMesh(`apron_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matApron));
        tailGeo.dispose();
    }

    if (apronTier >= 2) {
        const spoonHandleGeo = makeTaperedTube([
            [-0.048 * S, -0.10 * S, 0.016 * S],
            [-0.060 * S, -0.02 * S, 0.022 * S],
            [-0.068 * S, 0.045 * S, 0.026 * S]
        ], [0.008 * S, 0.009 * S, 0.010 * S], 8, 8);
        apronPivot.add(makeMesh('tasting_spoon_handle', spoonHandleGeo, matWood));
        spoonHandleGeo.dispose();

        const spoonBowlGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.42 });
        const spoonBowl = makeMesh('tasting_spoon_bowl', spoonBowlGeo, matWood);
        spoonBowl.position.set(-0.070 * S, 0.060 * S, 0.027 * S);
        spoonBowl.rotation.z = 0.14;
        apronPivot.add(spoonBowl);
        spoonBowlGeo.dispose();

        const thermGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.12 * S, 8);
        const therm = makeMesh('pocket_thermometer', thermGeo, matSteel);
        therm.position.set(0.046 * S, -0.045 * S, 0.018 * S);
        therm.rotation.z = -0.18;
        apronPivot.add(therm);
        thermGeo.dispose();

        const thermCapGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const thermCap = makeMesh('thermometer_dial', thermCapGeo, matBrass, false);
        thermCap.position.set(0, 0.060 * S, 0);
        therm.add(thermCap);
        thermCapGeo.dispose();

        const towelPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.48, 0.008 * S);
        const towelGeo = makeRoundedBox(0.036 * S, 0.18 * S, 0.088 * S, 0.010 * S, 2, 2.3);
        const towel = markNamedPart(makeMesh('hip_kitchen_towel', towelGeo, matTowel));
        towel.position.set(towelPos[0] + 0.012 * S, towelPos[1] - 0.065 * S, towelPos[2] - 0.01 * S);
        towel.rotation.z = 0.12;
        trunk.torsoPivot.add(towel);
        towelGeo.dispose();

        const stripeGeo = makeRoundedBox(0.040 * S, 0.022 * S, 0.092 * S, 0.004 * S, 2, 2.2);
        const stripe = makeMesh('towel_red_stripe', stripeGeo, matScarf, false);
        stripe.position.set(0, -0.048 * S, 0);
        towel.add(stripe);
        stripeGeo.dispose();
    }

    if (apronTier >= 3) {
        const strapGeo = makeTorsoConformedStrap(torsoSpec, [0.11 * S, L.torsoH * 0.90, 0], [-0.12 * S, 0.10 * S, 0], {
            mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('knife_roll_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const rollGeo = makeLatheProfile([
            [0, -0.14 * S], [0.044 * S, -0.14 * S], [0.048 * S, -0.11 * S],
            [0.048 * S, 0.11 * S], [0.044 * S, 0.14 * S], [0, 0.14 * S]
        ], 16);
        const knifeRoll = markNamedPart(makeMesh('back_knife_roll', rollGeo, matLeather));
        knifeRoll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.062 * S));
        knifeRoll.rotation.z = Math.PI * 0.36;
        trunk.upperTorsoHost.add(knifeRoll);
        rollGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.046 * S, -0.012 * S], [0.053 * S, -0.012 * S], [0.053 * S, 0.012 * S], [0.046 * S, 0.012 * S]
        ], 14);
        for (const offsetY of [-0.075 * S, 0.075 * S]) {
            const band = makeMesh(`roll_strap_${offsetY > 0 ? 'top' : 'bot'}`, bandGeo, matBrass, false);
            band.position.set(0, offsetY, 0);
            knifeRoll.add(band);
        }
        bandGeo.dispose();

        const epGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const ep = makeMesh(`shoulder_epaulette_${sgn > 0 ? 'l' : 'r'}`, epGeo, matScarf);
            ep.position.set(sgn * (L.shoulderHalfW - 0.052 * S), trunk.toUpperTorsoY(L.torsoH * 0.94), 0);
            ep.rotation.z = -sgn * 0.22;
            trunk.upperTorsoHost.add(ep);
        }
        epGeo.dispose();
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', hasFrontDrape: true, hasTail: true, tasselMat: matBrass
    });

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: '#3B2820', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22 });

        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }
    blushGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const p0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.006 * S);
        const p1 = evalVinylHeadPoint(L.headH, sgn * 18, -24, 0.014 * S);
        const p2 = evalVinylHeadPoint(L.headH, sgn * 32, -20, 0.018 * S);
        const p3 = evalVinylHeadPoint(L.headH, sgn * 36, -13, 0.016 * S);
        const mGeo = makeTaperedTube([
            [p0[0], p0[1] + L.headH * 0.46, p0[2]],
            [p1[0], p1[1] + L.headH * 0.46, p1[2]],
            [p2[0], p2[1] + L.headH * 0.46, p2[2]],
            [p3[0], p3[1] + L.headH * 0.46, p3[2]]
        ], [0.016 * S, 0.020 * S, 0.014 * S, 0.006 * S], 10, 8);
        const mMesh = makeMesh(`chef_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push({ mesh: mMesh, partRole: 'beard' });
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: mustacheMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: toqueStyle !== 'headband', hasAhoge: toqueStyle === 'headband'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (toqueStyle === 'tall_pleated') {
        const hatPivot = mountPivotAtLocal('toque_pivot', trunk.headPivot, [0, L.headH * 0.88, -0.01 * S], {
            role: 'hat_tilt', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
        });
        const hatOffset = makeOffsetGroup(hatPivot, 'toque_offset', { rot: [-0.08, 0, -0.10], pos: [0, 0, 0] });

        const bandGeo = makeLatheProfile([
            [0, -0.02 * S], [0.168 * S, -0.02 * S], [0.178 * S, 0.02 * S],
            [0.184 * S, 0.11 * S], [0.168 * S, 0.125 * S], [0, 0.125 * S]
        ], 20, [1.0, 1.0, 0.94]);
        hatOffset.add(markNamedPart(makeMesh('toque_band', bandGeo, matCoat)));
        bandGeo.dispose();

        const trimRingGeo = makeLatheProfile([
            [0.175 * S, 0.008 * S], [0.184 * S, 0.008 * S], [0.186 * S, 0.030 * S], [0.176 * S, 0.030 * S]
        ], 20, [1.0, 1.0, 0.94]);
        hatOffset.add(makeMesh('toque_trim_band', trimRingGeo, matScarf, false));
        trimRingGeo.dispose();

        const crownCoreGeo = makeLatheProfile([
            [0, 0.11 * S], [0.17 * S, 0.11 * S], [0.22 * S, 0.18 * S],
            [0.21 * S, 0.27 * S], [0.13 * S, 0.31 * S], [0, 0.32 * S]
        ], 20, [1.0, 1.0, 0.96]);
        hatOffset.add(markNamedPart(makeMesh('toque_crown_core', crownCoreGeo, matCoat)));
        crownCoreGeo.dispose();

        const puffGeo = makeSmoothBlob(0.095 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.25;
            const puff = makeMesh(`toque_puff_${i}`, puffGeo, matCoat);
            puff.position.set(Math.cos(ang) * 0.125 * S, 0.21 * S + (i % 2) * 0.012 * S, Math.sin(ang) * 0.118 * S);
            hatOffset.add(puff);
        }
        puffGeo.dispose();
    } else if (toqueStyle === 'beret_baker') {
        const beretPivot = mountPivotAtLocal('beret_pivot', trunk.headPivot, [0, L.headH * 0.87, -0.01 * S], {
            role: 'hat_tilt', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
        });
        const beretOffset = makeOffsetGroup(beretPivot, 'beret_offset', { rot: [-0.08, 0, -0.18], pos: [0.018 * S, 0, 0] });

        const beretGeo = makeLatheProfile([
            [0, -0.018 * S], [0.175 * S, -0.018 * S], [0.182 * S, 0.018 * S],
            [0.235 * S, 0.068 * S], [0.220 * S, 0.118 * S], [0.120 * S, 0.145 * S], [0, 0.150 * S]
        ], 20, [1.04, 1.0, 0.98]);
        beretOffset.add(markNamedPart(makeMesh('baker_beret', beretGeo, matApron)));
        beretGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0.145 * S, 0], [0.014 * S, 0.176 * S, -0.008 * S]], [0.012 * S, 0.008 * S], 6, 8);
        beretOffset.add(makeMesh('beret_stem', stemGeo, matScarf));
        stemGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 38, 0.012 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const hbGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('chef_headband', hbGeo, matScarf)));
        hbGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 36, 0.018 * S);
        const knotY = knotPt[1] + L.headH * 0.46;
        for (const sgn of [-1, 1]) {
            const hTailGeo = makeTaperedTube([
                [knotPt[0], knotY, knotPt[2]],
                [sgn * 0.055 * S, knotY - 0.055 * S, knotPt[2] - 0.042 * S],
                [sgn * 0.088 * S, knotY - 0.125 * S, knotPt[2] - 0.058 * S]
            ], [0.014 * S, 0.016 * S, 0.012 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`headband_tail_${sgn > 0 ? 'l' : 'r'}`, hTailGeo, matScarf));
            hTailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`chef_cuff_${side}`, cuffGeo, matApron));
        cuffGeo.dispose();

        const cuffBtnGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const cuffBtn = makeMesh(`cuff_button_${side}`, cuffBtnGeo, matBrass, false);
        cuffBtn.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(cuffBtn);
        cuffBtnGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matApron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['backpack', 'wings', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_chef_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
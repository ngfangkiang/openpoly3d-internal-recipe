// Asset: catfolk_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Catfolk Merchant (4.2x head ratio, feline ears/tail, open velvet coat, bandolier satchel, bazaar pack & lantern)

export const meta = {
    id: 'catfolk_merchant',
    name: 'Catfolk Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'npc_vendor'],
    sceneTags: ['character', 'catfolk', 'merchant', 'fantasy', 'bazaar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ginger_tabby', options: ['ginger_tabby', 'siamese_silk', 'tuxedo_broker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_beret', options: ['feathered_beret', 'merchant_turban', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ginger Bazaar Trader', values: { colorway: 'ginger_tabby', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'feathered_beret', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Peddler', values: { colorway: 'siamese_silk', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Caravan Master', values: { colorway: 'ginger_tabby', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'merchant_turban', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Market Broker', values: { colorway: 'tuxedo_broker', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'merchant_turban', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silk Guild Envoy', values: { colorway: 'siamese_silk', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'feathered_beret', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['merchant_caravan_pack', 'brass_balance_scale', 'coin_pouch_bundle', 'bazaar_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ginger_tabby', 'siamese_silk', 'tuxedo_broker'], 'ginger_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feathered_beret', 'merchant_turban', 'none'], 'feathered_beret');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ginger_tabby: {
            fur: '#D9884B', muzzle: '#F6E3C5', innerEar: '#F2A294', nose: '#C96A6B',
            coat: '#286E6B', sash: '#B83846', leather: '#5A3A22', metal: '#D8A84E',
            wood: '#8A5B36', wicker: '#C49A62', dark: '#2C3038', hair: '#9A4E24',
            eye: '#3DA35D', gem: '#FF9E2C'
        },
        siamese_silk: {
            fur: '#EFE0C8', muzzle: '#634A3B', innerEar: '#DDA09A', nose: '#523830',
            coat: '#344E86', sash: '#D48A34', leather: '#6B4428', metal: '#C8CCD4',
            wood: '#7A4F2C', wicker: '#CBB07A', dark: '#2A2D36', hair: '#4B362A',
            eye: '#2F88E0', gem: '#FF3B6B'
        },
        tuxedo_broker: {
            fur: '#3A404C', muzzle: '#F2EDE4', innerEar: '#E89B96', nose: '#D47B7B',
            coat: '#5A2E4C', sash: '#2D7D5E', leather: '#3C281E', metal: '#D4A24C',
            wood: '#6E4726', wicker: '#A68352', dark: '#22262E', hair: '#262A34',
            eye: '#E6A832', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ginger_tabby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.28 * S * buildWidth, packH: 0.30 * S, packD: 0.14 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02, aoBottom: 0.78 });
    const matMuzzle = makeMat('mat_cat_muzzle', 'primary_surface', { color: pal.muzzle, roughness: 0.48, metalness: 0.02 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.50, metalness: 0.02 });
    const matNose = makeMat('mat_cat_nose', 'organic_skin', { color: pal.nose, roughness: 0.34, metalness: 0.04 });
    const matCoat = makeMat('mat_merch_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_merch_sash', 'cloth_accent', { color: pal.sash, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_merch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_merch_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_merch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matWicker = makeMat('mat_merch_wicker', 'wood_natural', { color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matDark = makeMat('mat_merch_dark', 'secondary_trim', { color: pal.dark, roughness: 0.88, metalness: 0.04 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_merch_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_merch_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF1C2';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.moveTo(cx - r * 0.48, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx - r * 0.44, cy + r * 0.08, r * 0.16, 0, Math.PI);
        ctx.arc(cx + r * 0.44, cy + r * 0.08, r * 0.16, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', cx, cy + r * 0.66, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ginger_tabby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_muzzle) matByName.mat_cat_muzzle.color.set(p.muzzle);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_merch_coat) matByName.mat_merch_coat.color.set(p.coat);
        if (matByName.mat_merch_sash) matByName.mat_merch_sash.color.set(p.sash);
        if (matByName.mat_merch_leather) matByName.mat_merch_leather.color.set(p.leather);
        if (matByName.mat_merch_brass) matByName.mat_merch_brass.color.set(p.metal);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_merch_gem) {
            matByName.mat_merch_gem.color.set(g);
            setDayEmissive(matByName.mat_merch_gem, g, 0.28);
            setNightEmissive(matByName.mat_merch_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matMuzzle));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const sashTrimGeo = makeConformedGarmentShell(torsoSpec, 0.145 * S, 0.185 * S, { isTrimBand: true, thickness: 0.010 * S });
    trunk.torsoPivot.add(makeMesh('merchant_sash_band', sashTrimGeo, matSash));
    sashTrimGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.4), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    for (let i = 0; i < 3; i++) {
        const yBtn = (0.21 + i * 0.068) * S;
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(yBtn, sgn * 0.44, 0.005 * S);
            const btnGeo = makeLatheProfile([[0, -0.004 * S], [0.011 * S, -0.003 * S], [0.012 * S, 0.004 * S], [0, 0.007 * S]], 10);
            const btn = makeMesh(`coat_btn_${sgn > 0 ? 'l' : 'r'}_${i}`, btnGeo, matMetal, false);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.058 * S, 0], [0.082 * S, 0.006 * S], [0.088 * S, 0.028 * S],
        [0.072 * S, 0.044 * S], [0.058 * S, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('merchant_cravat_collar', collarGeo, matSash);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const muzzleBridgePos = evalVinylHeadPoint(L.headH, 0, -18, -0.012 * S);
    const muzzleGeo = makeRoundedBox(0.118 * S, 0.064 * S, 0.068 * S, 0.026 * S, 2, 2.5);
    const muzzleMesh = makeMesh('feline_muzzle_pad', muzzleGeo, matMuzzle);
    muzzleMesh.position.set(muzzleBridgePos[0], L.headH * 0.46 + muzzleBridgePos[1], muzzleBridgePos[2]);
    trunk.headPivot.add(muzzleMesh);
    muzzleGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.003 * S], [0.022 * S, -0.002 * S], [0.022 * S, 0.003 * S], [0, 0.004 * S]], 12);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matInnerEar, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -15, normalOffset: -0.001 * S });
        blushGeo.dispose();

        const tuftBase = evalVinylHeadPoint(L.headH, sgn * 76, -14, -0.012 * S);
        const tuftGeo = makeTaperedTube([
            [tuftBase[0], L.headH * 0.46 + tuftBase[1], tuftBase[2]],
            [tuftBase[0] + sgn * 0.042 * S, L.headH * 0.46 + tuftBase[1] - 0.012 * S, tuftBase[2] + 0.010 * S],
            [tuftBase[0] + sgn * 0.068 * S, L.headH * 0.46 + tuftBase[1] - 0.028 * S, tuftBase[2] + 0.004 * S]
        ], [0.024 * S, 0.018 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matFur));
        tuftGeo.dispose();

        for (let wIdx = 0; wIdx < 2; wIdx++) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 30, -16 - wIdx * 7, -0.004 * S);
            const wGeo = makeTaperedTube([
                [wBase[0], L.headH * 0.46 + wBase[1], wBase[2]],
                [wBase[0] + sgn * 0.056 * S, L.headH * 0.46 + wBase[1] + (0.008 - wIdx * 0.014) * S, wBase[2] + 0.018 * S]
            ], [0.0036 * S, 0.0016 * S], 5, 6);
            trunk.headPivot.add(makeMesh(`whisker_${sgn > 0 ? 'l' : 'r'}_${wIdx}`, wGeo, matDark, false));
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matNose, lip: matDark }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 54, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-18, 18] }
        });
        const outerEarGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.022 * S, 0.058 * S, 0.004 * S],
            [sgn * 0.036 * S, 0.118 * S, -0.004 * S]
        ], [0.044 * S, 0.028 * S, 0.006 * S], 8, 10, { profile: 'blade_lock', widthHint: [0, 0, 1] });
        earPivot.add(markNamedPart(makeMesh(`cat_ear_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarGeo = makeTaperedTube([
            [sgn * 0.004 * S, 0.012 * S, 0.012 * S],
            [sgn * 0.020 * S, 0.056 * S, 0.012 * S],
            [sgn * 0.030 * S, 0.094 * S, 0.004 * S]
        ], [0.024 * S, 0.015 * S, 0.003 * S], 6, 8, { profile: 'blade_lock', widthHint: [0, 0, 1] });
        earPivot.add(makeMesh(`cat_ear_inner_${side}`, innerEarGeo, matInnerEar, false));
        innerEarGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('ear_gold_ring_l', cuffGeo, matMetal, false);
            earRing.position.set(0.038 * S, 0.048 * S, 0.006 * S);
            earRing.rotation.set(0.2, 0.6, 0.3);
            earPivot.add(earRing);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'feathered_beret') {
        const beretGroup = new THREE.Group();
        beretGroup.name = 'merchant_beret_group';
        beretGroup.position.set(0, L.headH * 0.87, -0.010 * S);
        beretGroup.rotation.set(0.06, 0.10, -0.14);
        const beretGeo = makeLatheProfile([
            [0, 0.004 * S], [0.145 * S, 0.004 * S], [0.156 * S, 0.022 * S],
            [0.205 * S, 0.058 * S], [0.175 * S, 0.102 * S], [0.088 * S, 0.122 * S], [0, 0.126 * S]
        ], 20);
        beretGroup.add(markNamedPart(makeMesh('merchant_beret', beretGeo, matCoat)));
        beretGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.142 * S, 0], [0.158 * S, 0.002 * S], [0.160 * S, 0.024 * S], [0.144 * S, 0.026 * S]
        ], 20);
        beretGroup.add(makeMesh('beret_brass_band', bandGeo, matMetal));
        bandGeo.dispose();

        const pinGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const hatPin = makeMesh('beret_brooch', pinGeo, matGem, false);
        hatPin.position.set(0.115 * S, 0.036 * S, 0.112 * S);
        beretGroup.add(hatPin);
        pinGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.22 * S, 0.056 * S, 0.010 * S, { droop: 0.04 * S, curveX: 0.03 * S, side: 'l', style: 'plume_phoenix' });
        const plumeMesh = makeMesh('beret_plume', plumeGeo, matSash);
        plumeMesh.position.set(0.120 * S, 0.044 * S, 0.102 * S);
        plumeMesh.rotation.set(-0.72, 2.65, -0.25);
        beretGroup.add(plumeMesh);
        plumeGeo.dispose();
        trunk.headPivot.add(beretGroup);
    } else if (headgearStyle === 'merchant_turban') {
        const turbanGroup = new THREE.Group();
        turbanGroup.name = 'merchant_turban_group';
        turbanGroup.position.set(0, L.headH * 0.85, -0.006 * S);
        const turbanGeo = makeLatheProfile([
            [0, 0.002 * S], [0.152 * S, 0.002 * S], [0.195 * S, 0.038 * S],
            [0.205 * S, 0.088 * S], [0.162 * S, 0.132 * S], [0.072 * S, 0.150 * S], [0, 0.154 * S]
        ], 20);
        turbanGroup.add(markNamedPart(makeMesh('merchant_turban', turbanGeo, matSash)));
        turbanGeo.dispose();

        const coilGeo = makeTaperedTube([
            [-0.175 * S, 0.036 * S, 0.055 * S], [0, 0.068 * S, 0.198 * S], [0.175 * S, 0.036 * S, 0.055 * S]
        ], [0.022 * S, 0.028 * S, 0.022 * S], 12, 8, { profile: 'strap' });
        turbanGroup.add(makeMesh('turban_front_fold', coilGeo, matCoat));
        coilGeo.dispose();

        const crestBase = makeMesh('turban_jewel_setting', makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4), matMetal);
        crestBase.position.set(0, 0.076 * S, 0.196 * S);
        turbanGroup.add(crestBase);

        const crestGem = makeMesh('turban_jewel_gem', makeRoundedBox(0.024 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.4), matGem, false);
        crestGem.position.set(0, 0.076 * S, 0.206 * S);
        turbanGroup.add(crestGem);
        trunk.headPivot.add(turbanGroup);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.055 * S, -(hipSlice.rz + 0.006 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-48, 48], z: [-28, 28] }
    });
    const tailPts = [
        [0, 0, 0.018 * S],
        [0.010 * S, -0.025 * S, -0.115 * S],
        [0.038 * S, 0.045 * S, -0.235 * S],
        [0.052 * S, 0.175 * S, -0.305 * S],
        [0.034 * S, 0.275 * S, -0.275 * S]
    ];
    const tailRadii = [0.036 * S, 0.032 * S, 0.028 * S, 0.025 * S, 0.015 * S];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    markNamedPart(tailRig.mesh);
    const tailTipGeo = makeLatheProfile([[0, -0.012 * S], [0.020 * S, 0], [0.016 * S, 0.024 * S], [0, 0.038 * S]], 10);
    const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matMuzzle);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const satchelPos = [L.torsoW * 0.46, 0.03 * S, 0.025 * S];
    const satchelBody = markNamedPart(makeMesh('merchant_satchel', makeRoundedBox(0.088 * S, 0.135 * S, 0.132 * S, 0.018 * S, 2, 2.3), matLeather));
    satchelBody.position.set(satchelPos[0], satchelPos[1], satchelPos[2]);
    satchelBody.rotation.set(0, 0.08, -0.14);
    trunk.hipsPivot.add(satchelBody);

    const satchelClasp = makeMesh('satchel_brass_clasp', makeRoundedBox(0.016 * S, 0.034 * S, 0.026 * S, 0.004 * S, 2, 2.4), matMetal, false);
    satchelClasp.position.set(satchelPos[0] + 0.044 * S, satchelPos[1] - 0.010 * S, satchelPos[2] + 0.004 * S);
    satchelClasp.rotation.set(0, 0.08, -0.14);
    trunk.hipsPivot.add(satchelClasp);

    const pouchPos = [-L.torsoW * 0.44, 0.028 * S, 0.055 * S];
    const pouchGeo = makeLatheProfile([
        [0, -0.052 * S], [0.036 * S, -0.046 * S], [0.048 * S, -0.012 * S],
        [0.024 * S, 0.028 * S], [0.032 * S, 0.044 * S], [0, 0.042 * S]
    ], 14);
    const coinPouch = markNamedPart(makeMesh('coin_pouch_r', pouchGeo, matLeather));
    coinPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    coinPouch.rotation.z = 0.16;
    trunk.hipsPivot.add(coinPouch);
    pouchGeo.dispose();

    const pouchTie = makeMesh('coin_pouch_tie', new THREE.TorusGeometry(0.025 * S, 0.005 * S, 8, 12), matMetal, false);
    pouchTie.rotation.x = Math.PI * 0.5;
    pouchTie.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.026 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchTie);

    if (pauldronsTier >= 2) {
        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.78, 0.006 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.25, 0.006 * S);
        const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_bandolier', bandolierGeo, matLeather)));
        bandolierGeo.dispose();

        const rMedallion = 0.032 * S;
        const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, -0.26, 0.018 * S);
        const medGeo = makeLatheProfile([[0, -0.006 * S], [rMedallion, -0.005 * S], [rMedallion, 0.005 * S], [0, 0.006 * S]], 16);
        const medMesh = makeMesh('guild_medallion', medGeo, matMetal);
        medMesh.rotation.set(Math.PI * 0.5, 0, 0);
        medMesh.position.set(medPos[0], medPos[1], medPos[2]);
        trunk.torsoPivot.add(medMesh);
        mountSurfaceDecal('guild_medallion_crest', medMesh, matGuildCrest, [rMedallion * 1.72, rMedallion * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
        });
        medGeo.dispose();

        for (let vIdx = 0; vIdx < 2; vIdx++) {
            const vAng = -0.72 - vIdx * 0.28;
            const vPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, vAng, 0.020 * S);
            const vGeo = makeLatheProfile([
                [0, -0.034 * S], [0.015 * S, -0.030 * S], [0.016 * S, 0.008 * S],
                [0.008 * S, 0.022 * S], [0.010 * S, 0.032 * S], [0, 0.034 * S]
            ], 10);
            const vial = makeMesh(`belt_vial_${vIdx}`, vGeo, vIdx === 0 ? matGem : matGlass, false);
            vial.position.set(vPos[0], vPos[1], vPos[2]);
            trunk.torsoPivot.add(vial);
            vGeo.dispose();
        }

        buildHumanoidScarf(torsoSpec, trunk, matSash, { scale: S, side: 'l', tasselMat: matMetal });

        const packGroup = new THREE.Group();
        packGroup.name = 'merchant_trade_pack';
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.48 + 0.026 * S);
        packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), packZ);

        const basketMesh = markNamedPart(makeMesh('trade_pack_basket', makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.3), matWicker));
        packGroup.add(basketMesh);

        const lidMesh = makeMesh('trade_pack_lid', makeRoundedBox(L.packW + 0.018 * S, 0.036 * S, L.packD + 0.018 * S, 0.012 * S, 2, 2.4), matLeather);
        lidMesh.position.set(0, L.packH * 0.5 + 0.008 * S, 0);
        packGroup.add(lidMesh);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`pack_frame_post_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.packW * 0.44), -L.packH * 0.46, L.packD * 0.44],
                [sgn * (L.packW * 0.44), L.packH * 0.58, L.packD * 0.44],
                0.012 * S, matWood, { parent: packGroup }
            );
            const strapB = makeMesh(`pack_cinch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, L.packH + 0.024 * S, L.packD + 0.028 * S, 0.006 * S, 2, 2.4), matLeather);
            strapB.position.set(sgn * (L.packW * 0.28), 0.004 * S, 0);
            packGroup.add(strapB);
        }

        const rugGeo = makeLatheProfile([
            [0, -L.packW * 0.56], [0.044 * S, -L.packW * 0.55], [0.046 * S, L.packW * 0.55], [0, L.packW * 0.56]
        ], 14);
        const rugRoll = markNamedPart(makeMesh('pack_bazaar_rug', rugGeo, matSash));
        rugRoll.rotation.z = Math.PI * 0.5;
        rugRoll.position.set(0, L.packH * 0.5 + 0.056 * S, -0.006 * S);
        packGroup.add(rugRoll);
        rugGeo.dispose();

        if (pauldronsTier >= 3) {
            const hookArm = makeStrutBetween('lantern_hook_arm',
                [-L.packW * 0.44, L.packH * 0.54, L.packD * 0.40],
                [-L.packW * 0.62, L.packH * 0.66, -L.packD * 0.28],
                0.009 * S, matMetal, { parent: packGroup }
            );
            const rLantern = 0.036 * S;
            const lPos = [-L.packW * 0.62, L.packH * 0.46, -L.packD * 0.28];
            const lanTop = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.15, 0.006 * S], [rLantern * 0.55, 0.032 * S], [0, 0.042 * S]], 10), matMetal);
            lanTop.position.set(lPos[0], lPos[1] + 0.036 * S, lPos[2]);
            packGroup.add(lanTop);

            const lanCore = makeMesh('lantern_glow_core', makeLatheProfile([[0, -0.028 * S], [rLantern * 0.64, -0.022 * S], [rLantern * 0.64, 0.024 * S], [0, 0.030 * S]], 10), matGem, false);
            lanCore.position.set(lPos[0], lPos[1], lPos[2]);
            packGroup.add(lanCore);

            const lanGlass = makeMesh('lantern_glass_shell', makeLatheProfile([[0, -0.034 * S], [rLantern, -0.030 * S], [rLantern, 0.032 * S], [0, 0.036 * S]], 12), matGlass, false);
            lanGlass.position.set(lPos[0], lPos[1], lPos[2]);
            packGroup.add(lanGlass);

            const lanBase = makeMesh('lantern_base', makeLatheProfile([[0, -0.016 * S], [rLantern * 1.05, -0.012 * S], [rLantern * 1.10, 0.004 * S], [0, 0.006 * S]], 10), matMetal);
            lanBase.position.set(lPos[0], lPos[1] - 0.036 * S, lPos[2]);
            packGroup.add(lanBase);

            makeStrutBetween('lantern_chain',
                [-L.packW * 0.62, L.packH * 0.66, -L.packD * 0.28],
                [lPos[0], lPos[1] + 0.072 * S, lPos[2]],
                0.005 * S, matMetal, { parent: packGroup }
            );
            void hookArm;
        }
        trunk.upperTorsoHost.add(packGroup);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.012 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matSash));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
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
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`shoulder_mantle_${side}`, pGeo, pauldronsTier >= 3 ? matMetal : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.50, 0.03 * S, 0.025 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    void roleProfile;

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
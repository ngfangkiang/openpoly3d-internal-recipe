// Asset: fantasy_bard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Fantasy Bard with feathered beret, puffed renaissance sleeves, diagonal bandolier, and back-slung lute.
// Rig: biped_humanoid (lite_11 / standard_15 unified skeleton + 6-channel facial morphs + scarf skinning).

export const meta = {
    id: 'fantasy_bard',
    name: 'Fantasy Bard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'bard', 'minstrel', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'emerald_troubadour', 'midnight_ballad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_cap', options: ['feathered_cap', 'laurel_circlet', 'none'] },
        hasLute: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Minstrel', values: { colorway: 'royal_crimson', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'feathered_cap', hasLute: true, scale: 1.0 } },
        compact_min: { label: 'Nimble Busker', values: { colorway: 'emerald_troubadour', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', hasLute: false, scale: 0.85 } },
        grand_max: { label: 'Court Virtuoso', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'feathered_cap', hasLute: true, scale: 1.2 } },
        night_or_state: { label: 'Midnight Ballad', values: { colorway: 'midnight_ballad', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'laurel_circlet', hasLute: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Poet', values: { colorway: 'emerald_troubadour', accentColor: '#FF4D6D', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'laurel_circlet', hasLute: false, scale: 1.0 } }
    },
    relatedAssets: ['bard_travel_lute', 'feathered_minstrel_hat', 'tavern_hearth_lantern', 'medieval_stage_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween, registerJoint, registerStyleUpdater,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFeatherGeo,
        bakeConvexEdgeHighlight, makeVinylHead,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'emerald_troubadour', 'midnight_ballad'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['feathered_cap', 'laurel_circlet', 'none'], 'feathered_cap');
    const hasLute = options.hasLute !== undefined ? Boolean(options.hasLute) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasLute, scale: S });

    const PALETTES = {
        royal_crimson: {
            doublet: '#B83245', shirt: '#FFF6E5', leather: '#5A3A22', metal: '#D4A24C',
            skin: '#F4C6A8', hair: '#3B2820', wood: '#B5763E', feather: '#2ECC71', gem: '#2ECC71'
        },
        emerald_troubadour: {
            doublet: '#2F7D57', shirt: '#FFF4DE', leather: '#5C3B24', metal: '#E0B050',
            skin: '#F2C4A6', hair: '#4A2E20', wood: '#C8894B', feather: '#FF4D6D', gem: '#FF4D6D'
        },
        midnight_ballad: {
            doublet: '#2F4278', shirt: '#EEF2F8', leather: '#2C313D', metal: '#B8C4D0',
            skin: '#ECC1A5', hair: '#262A34', wood: '#6B4E3D', feather: '#00E5FF', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);
    const featherHex = resolveHex(accentColor, pal.feather);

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
        luteBodyLen: 0.34 * S,
        luteBodyW: 0.24 * S,
        luteNeckLen: 0.30 * S
    });

    const matSkin = makeMat('mat_bard_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_bard_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matShirt = makeMat('mat_bard_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matDoublet = makeMat('mat_bard_doublet', 'cloth_accent', { color: pal.doublet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_bard_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matHair = makeMat('mat_bard_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_bard_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matFeather = makeMat('mat_bard_feather', 'cloth_accent', { color: featherHex, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bard_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_bard_lute_rosette', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B1B12';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.02;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.18, cy + Math.sin(a) * rad * 0.18);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.gem);
        const f = rHex(applied.accentColor, p.feather);
        if (matByName.mat_bard_doublet) matByName.mat_bard_doublet.color.set(p.doublet);
        if (matByName.mat_bard_shirt) matByName.mat_bard_shirt.color.set(p.shirt);
        if (matByName.mat_bard_leather) matByName.mat_bard_leather.color.set(p.leather);
        if (matByName.mat_bard_metal) matByName.mat_bard_metal.color.set(p.metal);
        if (matByName.mat_bard_wood) matByName.mat_bard_wood.color.set(p.wood);
        if (matByName.mat_bard_hair) matByName.mat_bard_hair.color.set(p.hair);
        if (matByName.mat_bard_feather) matByName.mat_bard_feather.color.set(f);
        if (matByName.mat_bard_gem) {
            matByName.mat_bard_gem.color.set(g);
            setDayEmissive(matByName.mat_bard_gem, g, 0.22);
            setNightEmissive(matByName.mat_bard_gem, g, 1.35);
        }
    });

    // 1. Unified Rig Trunk
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // 2. Pelvis, Torso & Layered Renaissance Doublet
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('bard_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const doubletGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bard_doublet', doubletGeo, matDoublet)));
    doubletGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('bard_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.6 });
    const beltGem = makeMesh('bard_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const by = L.torsoH * (0.44 + i * 0.17);
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.24, 0.003 * S);
            const btnGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.4);
            const btn = makeMesh(`doublet_button_${i}_${sgn > 0 ? 'l' : 'r'}`, btnGeo, matMetal, false);
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    // Diagonal Bandolier Strap & Left-Chest Lyre Brooch (Hero Asymmetry)
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.005 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.35, 0.005 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bard_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.012 * S);
    const broochGeo = makeLatheProfile([
        [0, -0.008 * S], [0.026 * S, -0.006 * S], [0.030 * S, 0.002 * S], [0.022 * S, 0.010 * S], [0, 0.012 * S]
    ], 14);
    const broochMesh = makeMesh('bard_chest_brooch', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochMesh.rotation.set(Math.PI * 0.5, 0, -0.35);
    trunk.torsoPivot.add(broochMesh);
    broochGeo.dispose();

    const broochGemGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 });
    const broochGem = makeMesh('bard_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0] + 0.004 * S, broochPos[1], broochPos[2] + 0.012 * S);
    trunk.torsoPivot.add(broochGem);
    broochGemGeo.dispose();

    // Asymmetric Left-Hip Songbook & Scroll Pouch
    const pouchGroup = makeGroup('bard_hip_pouch_group');
    pouchGroup.position.set(pelvisW * 0.49, 0.035 * S, 0.025 * S);
    pouchGroup.rotation.set(0.05, 0.14, -0.08);
    const pouchBodyGeo = makeRoundedBox(0.058 * S, 0.105 * S, 0.092 * S, 0.016 * S, 2, 2.3);
    pouchGroup.add(makeMesh('bard_scroll_pouch', pouchBodyGeo, matLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.066 * S, 0.044 * S, 0.098 * S, 0.012 * S, 2, 2.4);
    const pouchFlap = makeMesh('bard_pouch_flap', pouchFlapGeo, matDoublet);
    pouchFlap.position.set(0.006 * S, 0.032 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('bard_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0.036 * S, 0.012 * S, 0);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.hipsPivot.add(pouchGroup);

    // 3. Neck Column & Sculpted Ruffled Collar
    const rNeck = 0.056 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.108 * S, 0.014 * S], [0.112 * S, 0.030 * S],
        [0.092 * S, 0.042 * S], [0.064 * S, 0.036 * S], [0, 0.034 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('bard_ruff_collar', collarGeo, matShirt));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // 4. Vinyl Head, Eyes, Blush, Facial Morphs & Hairstyle
    const headMesh = markNamedPart(makeMesh('bard_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.4 });
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'upturned_cute' : roleProfile.noseStyle,
        mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle === 'feathered_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // 5. Headgear Variants (Feathered Bard Beret / Golden Laurel Circlet / None)
    if (headgearStyle === 'feathered_cap') {
        const hatGroup = makeGroup('bard_hat_group');
        hatGroup.position.set(0.016 * S, L.headH * 0.84, -0.012 * S);
        hatGroup.rotation.set(-0.14, 0.12, -0.18);

        const beretGeo = makeLatheProfile([
            [0, -0.025 * S], [0.185 * S, -0.022 * S], [0.238 * S, 0.025 * S],
            [0.246 * S, 0.075 * S], [0.195 * S, 0.118 * S], [0.095 * S, 0.132 * S], [0, 0.128 * S]
        ], 20);
        hatGroup.add(markNamedPart(makeMesh('bard_beret_crown', beretGeo, matDoublet)));
        beretGeo.dispose();

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            bandPts.push([Math.cos(a) * 0.205 * S, -0.005 * S, Math.sin(a) * 0.198 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.4 });
        hatGroup.add(makeMesh('bard_hat_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.5), 0.12);
        const hatClasp = makeMesh('bard_hat_clasp', hatClaspGeo, matMetal);
        hatClasp.position.set(0.198 * S, 0.018 * S, 0.068 * S);
        hatClasp.rotation.set(0, 1.18, 0);
        hatGroup.add(hatClasp);
        hatClaspGeo.dispose();

        const hatGemGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.2, scaleZ: 0.6 });
        const hatGem = makeMesh('bard_hat_gem', hatGemGeo, matGem, false);
        hatGem.position.set(0.208 * S, 0.018 * S, 0.072 * S);
        hatGroup.add(hatGem);
        hatGemGeo.dispose();

        const plumePivot = mountPivotAtLocal('hat_plume_pivot', hatGroup, [0.195 * S, 0.025 * S, 0.062 * S], {
            role: 'plume_sway', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-18, 28] }
        });
        const plumeOffset = makeOffsetGroup(plumePivot, 'hat_plume_offset', { rot: [-0.88, 0.55, -0.26], pos: [0, 0, 0] });
        const plumeGeo = makeFeatherGeo(0.29 * S, 0.068 * S, 0.014 * S, {
            segL: 7, ringPts: 6, droop: 0.045 * S, curveX: 0.035 * S, side: 'l', style: 'plume_phoenix'
        });
        plumeOffset.add(markNamedPart(makeMesh('bard_hat_plume', plumeGeo, matFeather)));
        plumeGeo.dispose();

        trunk.headPivot.add(hatGroup);
    } else if (headgearStyle === 'laurel_circlet') {
        const circGroup = makeGroup('bard_laurel_group');
        circGroup.position.set(0, L.headH * 0.68, 0);

        const circPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            circPts.push([Math.cos(a) * L.headRx * 1.04, 0, Math.sin(a) * L.headRz * 1.04]);
        }
        const circGeo = makeTaperedTube(circPts, 0.010 * S, 22, 8, { closed: true, profile: 'd_trim', aspect: 1.2 });
        circGroup.add(markNamedPart(makeMesh('bard_laurel_band', circGeo, matMetal)));
        circGeo.dispose();

        for (const sgn of [-1, 1]) {
            for (let i = 0; i < 3; i++) {
                const az = sgn * (0.48 + i * 0.52);
                const leafGeo = makeFeatherGeo(0.072 * S, 0.028 * S, 0.008 * S, {
                    segL: 5, ringPts: 6, droop: 0.006 * S, side: sgn > 0 ? 'l' : 'r', style: 'avian_organic'
                });
                const leaf = makeMesh(`laurel_leaf_${sgn > 0 ? 'l' : 'r'}_${i}`, leafGeo, matMetal);
                leaf.position.set(Math.sin(az) * L.headRx * 1.04, 0.008 * S + i * 0.006 * S, Math.cos(az) * L.headRz * 1.04);
                leaf.rotation.set(-0.65, az + sgn * 0.35, -sgn * 0.28);
                circGroup.add(leaf);
                leafGeo.dispose();
            }
        }

        const browGemGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.6 });
        const browGem = makeMesh('bard_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(0, 0.012 * S, L.headRz * 1.06);
        circGroup.add(browGem);
        browGemGeo.dispose();

        trunk.headPivot.add(circGroup);
    }

    // 6. Skinned Arms, Puffed Sleeves, Leather Cuffs, Mitten Hands & Tiered Epaulets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.06, yEndFrac: 0.68,
            clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.016 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, puffGeo, matDoublet));
        puffGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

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
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`epaulet_${side}`, pGeo, pauldronsTier === 3 ? matMetal : matDoublet);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(0.045 * S, 0.020 * S, 0.088 * S, 0.008 * S, 2, 2.4);
                const trimMesh = makeMesh(`epaulet_fringe_${side}`, trimGeo, matDoublet);
                trimMesh.position.set(sgn * (pW * 0.56), -0.008 * S, 0);
                trimMesh.rotation.set(0, 0, -sgn * 0.52);
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    // 7. Skinned Legs, Folded Cuff Tops & Stylized Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.36,
            clearance: 0.015 * S, flareTop: 0.018 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matDoublet));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // 8. Jaunty Bard Scarf (Front drape always; flowing back tail when lute is stowed)
    buildHumanoidScarf(torsoSpec, trunk, matDoublet, {
        scale: S, side: 'l', cowlYFrac: 0.85,
        hasFrontDrape: true, hasTail: !hasLute, tasselMat: matMetal
    });

    // 9. Back-Slung Sculpted Bard Lute (Primary Back-3/4 Focal Anchor)
    if (hasLute) {
        const luteGroup = makeGroup('bard_lute_group');
        const backSurfZ = -torsoSpec.evalOuterAtY(L.torsoH * 0.56, 0.018 * S).rz;
        luteGroup.position.set(-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.52), backSurfZ - 0.052 * S);
        luteGroup.rotation.set(0.06, 0.04, -0.52);

        const bodyGeo = makeLatheProfile([
            [0, -L.luteBodyLen * 0.50],
            [L.luteBodyW * 0.28, -L.luteBodyLen * 0.45],
            [L.luteBodyW * 0.48, -L.luteBodyLen * 0.25],
            [L.luteBodyW * 0.50, -L.luteBodyLen * 0.02],
            [L.luteBodyW * 0.42, L.luteBodyLen * 0.24],
            [L.luteBodyW * 0.24, L.luteBodyLen * 0.44],
            [L.luteBodyW * 0.12, L.luteBodyLen * 0.50],
            [0, L.luteBodyLen * 0.50]
        ], 18, [1.0, 1.0, 0.50]);
        const luteBody = markNamedPart(makeMesh('bard_lute_body', bodyGeo, matWood));
        luteGroup.add(luteBody);
        bodyGeo.dispose();

        mountSurfaceDecal('lute_rosette_decal', luteBody, matRosetteDecal, [0.105 * S, 0.105 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.015 * S], conformToSurface: 'auto', parent: luteGroup
        });

        const bridgeGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bridgeMesh = makeMesh('lute_bridge', bridgeGeo, matLeather);
        bridgeMesh.position.set(0, -L.luteBodyLen * 0.24, -L.luteBodyW * 0.26);
        luteGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        const neckGeo = makeRoundedBox(0.048 * S, L.luteNeckLen, 0.024 * S, 0.007 * S, 2, 2.3, 0.80);
        const neckLute = makeMesh('lute_neck', neckGeo, matWood);
        neckLute.position.set(0, L.luteBodyLen * 0.46 + L.luteNeckLen * 0.48, -L.luteBodyW * 0.14);
        luteGroup.add(neckLute);
        neckGeo.dispose();

        const pegboxGeo = makeRoundedBox(0.056 * S, 0.085 * S, 0.028 * S, 0.008 * S, 2, 2.4);
        const pegbox = makeMesh('lute_pegbox', pegboxGeo, matLeather);
        pegbox.position.set(0, L.luteBodyLen * 0.46 + L.luteNeckLen + 0.028 * S, -L.luteBodyW * 0.10);
        pegbox.rotation.set(0.32, 0, 0);
        luteGroup.add(pegbox);
        pegboxGeo.dispose();

        const rPeg = 0.006 * S;
        for (const sgn of [-1, 1]) {
            for (let p = 0; p < 2; p++) {
                const pegGeo = new THREE.CylinderGeometry(rPeg, rPeg * 0.8, 0.032 * S, 6);
                const peg = makeMesh(`lute_peg_${sgn > 0 ? 'l' : 'r'}_${p}`, pegGeo, matMetal, false);
                peg.rotation.set(0, 0, Math.PI * 0.5);
                peg.position.set(sgn * 0.036 * S, L.luteBodyLen * 0.46 + L.luteNeckLen + (0.012 + p * 0.032) * S, -L.luteBodyW * 0.10);
                luteGroup.add(peg);
                pegGeo.dispose();
            }
        }

        const strTopY = L.luteBodyLen * 0.46 + L.luteNeckLen;
        const strBotY = -L.luteBodyLen * 0.24;
        for (const sx of [-0.014 * S, 0, 0.014 * S]) {
            makeStrutBetween(`lute_string_${Math.round(sx * 1000)}`, [sx, strBotY, -L.luteBodyW * 0.275], [sx * 0.72, strTopY, -L.luteBodyW * 0.185], 0.0022 * S, matMetal, {
                embed: 0.004 * S, radialSeg: 5, shadow: false, parent: luteGroup
            });
        }

        const claspGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.032 * S, 0.010 * S, 2, 2.4);
        const luteClasp = makeMesh('lute_strap_clasp', claspGeo, matMetal, false);
        luteClasp.position.set(0, 0.04 * S, L.luteBodyW * 0.22);
        luteGroup.add(luteClasp);
        claspGeo.dispose();

        trunk.upperTorsoHost.add(luteGroup);
    }

    // 10. Mandatory & Role Sockets + Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.035 * S, 0.025 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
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
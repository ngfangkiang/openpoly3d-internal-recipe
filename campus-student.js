// Asset: campus_student | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi campus student with academic blazer, tie, crest, ID lanyard, optional glasses/cap & backpack.

export const meta = {
    id: 'campus_student',
    name: 'Campus Student',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'student', 'school', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'academy_navy', options: ['academy_navy', 'crimson_prep', 'mint_campus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'glasses', options: ['none', 'glasses', 'cap'] },
        hasBackpack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Academy Classic', values: { colorway: 'academy_navy', accentColor: '', buildWidth: 1.0, headgearStyle: 'glasses', hasBackpack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Freshman Light', values: { colorway: 'mint_campus', accentColor: '', buildWidth: 0.88, headgearStyle: 'none', hasBackpack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Varsity Senior', values: { colorway: 'crimson_prep', accentColor: '', buildWidth: 1.16, headgearStyle: 'cap', hasBackpack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Late Study', values: { colorway: 'academy_navy', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'glasses', hasBackpack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Campus Club', values: { colorway: 'crimson_prep', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'cap', hasBackpack: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['student_study_desk', 'campus_backpack', 'classroom_chalkboard', 'college_textbook_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['academy_navy', 'crimson_prep', 'mint_campus'], 'academy_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['none', 'glasses', 'cap'], 'glasses');
    const hasBackpack = options.hasBackpack !== undefined ? Boolean(options.hasBackpack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackpack, nightMode, scale: S });

    const PALETTES = {
        academy_navy: {
            blazer: '#2A3F66', shirt: '#F6F4EE', trousers: '#3B4252', tie: '#C93B4B',
            leather: '#5A3A22', pack: '#2F6FD6', metal: '#D4A24C', skin: '#F4C6A8',
            hair: '#2B303C', blush: '#FF8A80', glow: '#00E5FF', eye: '#3B6FD6'
        },
        crimson_prep: {
            blazer: '#7C2B38', shirt: '#FFF8EE', trousers: '#3E3A3D', tie: '#D4A24C',
            leather: '#4E311E', pack: '#3B4A5E', metal: '#E2B454', skin: '#F2C1A0',
            hair: '#3B2820', blush: '#FF8A80', glow: '#FF9E2C', eye: '#7C3E2A'
        },
        mint_campus: {
            blazer: '#386E66', shirt: '#F7FBF9', trousers: '#49525E', tie: '#E07A48',
            leather: '#6B462B', pack: '#D98B42', metal: '#D4A24C', skin: '#F5CAAE',
            hair: '#322925', blush: '#FF8A80', glow: '#38E8B5', eye: '#2E7D6A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.academy_navy;
    const accentHex = resolveHex(accentColor, pal.glow);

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
        packW: 0.26 * S * buildWidth,
        packH: 0.31 * S,
        packD: 0.13 * S
    });

    const matSkin = makeMat('mat_student_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_student_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matBlazer = makeMat('mat_student_blazer', 'cloth_accent', { color: pal.blazer, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_student_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_student_trousers', 'secondary_trim', { color: pal.trousers, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_student_tie', 'cloth_accent', { color: pal.tie, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_student_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matPack = makeMat('mat_student_pack', 'cloth_accent', { color: pal.pack, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_student_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_student_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFrame = makeMat('mat_student_frame', 'metal_hardware', { color: '#2B303A', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlass = makeMat('mat_student_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_student_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18, nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_student_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.blazer;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.56);
        ctx.quadraticCurveTo(w * 0.50, h * 0.92, w * 0.14, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = w * 0.07;
        ctx.strokeStyle = pal.metal;
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', w * 0.50, h * 0.48, w * 0.52);
    }, { size: 256, roughness: 0.55 });

    const matIdDecal = makeCanvasDecal('decal_student_id', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.blazer;
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS ID', w * 0.50, h * 0.13, w * 0.82);
        ctx.fillStyle = '#DCE6F2';
        ctx.fillRect(w * 0.14, h * 0.32, w * 0.34, h * 0.38);
        ctx.fillStyle = pal.hair;
        ctx.beginPath();
        ctx.arc(w * 0.31, h * 0.45, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.blazer;
        ctx.fillRect(w * 0.21, h * 0.55, w * 0.20, h * 0.14);
        ctx.fillStyle = '#4B5563';
        ctx.fillRect(w * 0.55, h * 0.36, w * 0.32, h * 0.06);
        ctx.fillRect(w * 0.55, h * 0.48, w * 0.28, h * 0.05);
        ctx.fillRect(w * 0.55, h * 0.60, w * 0.24, h * 0.05);
        ctx.fillStyle = pal.tie;
        ctx.fillRect(w * 0.14, h * 0.79, w * 0.72, h * 0.09);
    }, { width: 256, height: 320, roughness: 0.32, transparent: false });

    const matPackBadgeDecal = makeCanvasDecal('decal_pack_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.shirt;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.07;
        ctx.strokeStyle = pal.tie;
        ctx.stroke();
        ctx.fillStyle = pal.blazer;
        ctx.font = `bold ${Math.round(w * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('26', w * 0.5, h * 0.52, w * 0.60);
    }, { size: 256, roughness: 0.60, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.academy_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_student_blazer) matByName.mat_student_blazer.color.set(p.blazer);
        if (matByName.mat_student_shirt) matByName.mat_student_shirt.color.set(p.shirt);
        if (matByName.mat_student_trousers) matByName.mat_student_trousers.color.set(p.trousers);
        if (matByName.mat_student_tie) matByName.mat_student_tie.color.set(p.tie);
        if (matByName.mat_student_leather) matByName.mat_student_leather.color.set(p.leather);
        if (matByName.mat_student_pack) matByName.mat_student_pack.color.set(p.pack);
        if (matByName.mat_student_metal) matByName.mat_student_metal.color.set(p.metal);
        if (matByName.mat_student_hair) matByName.mat_student_hair.color.set(p.hair);
        if (matByName.mat_student_glow) {
            matByName.mat_student_glow.color.set(g);
            setDayEmissive(matByName.mat_student_glow, g, 0.18);
            setNightEmissive(matByName.mat_student_glow, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const blazerGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 38, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    const blazerMesh = markNamedPart(makeMesh('student_blazer', blazerGeo, matBlazer));
    trunk.torsoPivot.add(blazerMesh);
    blazerGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.105 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('student_waist_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.072 * S, 0, 0.002 * S);
    const buckleMesh = makeMesh('belt_buckle', makeRoundedBox(0.048 * S, 0.042 * S, 0.018 * S, 0.007 * S, 2, 2.5), matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    for (let i = 0; i < 3; i++) {
        const by = (0.16 + i * 0.075) * S;
        const bPos = torsoSpec.evalOuterSurfaceAt(by, -0.34, 0.002 * S);
        const btn = makeMesh(`blazer_btn_${i + 1}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 10), matMetal, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const backTabPos = torsoSpec.evalOuterSurfaceAt(0.14 * S, Math.PI, 0.003 * S);
    const backTab = makeMesh('blazer_back_tab', makeRoundedBox(0.11 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBlazer);
    backTab.position.set(backTabPos[0], backTabPos[1], backTabPos[2]);
    trunk.torsoPivot.add(backTab);
    for (const sgn of [-1, 1]) {
        const bTabBtn = makeMesh(`back_tab_btn_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8), matMetal, false);
        bTabBtn.rotation.x = Math.PI * 0.5;
        bTabBtn.position.set(sgn * 0.038 * S, backTabPos[1], backTabPos[2] - 0.008 * S);
        trunk.torsoPivot.add(bTabBtn);
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.074 * S, 0], [0.078 * S, 0.014 * S], [0.068 * S, 0.044 * S], [0.056 * S, 0.046 * S], [0, 0.046 * S]
    ], 18);
    const collarMesh = makeMesh('shirt_collar_ring', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const knotPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, 0, 0.012 * S);
    const tieKnot = makeMesh('neck_tie_knot', makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTie);
    tieKnot.position.set(knotPos[0], trunk.toUpperTorsoY(knotPos[1]), knotPos[2]);
    trunk.upperTorsoHost.add(tieKnot);

    const tiePts = [
        [-0.013 * S, 0.095 * S], [0.013 * S, 0.095 * S],
        [0.023 * S, -0.055 * S], [0, -0.095 * S], [-0.023 * S, -0.055 * S]
    ];
    const tieGeo = makeBeveledExtrude(tiePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const tieBladePos = torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, 0.012 * S);
    const tieBlade = makeMesh('neck_tie_blade', tieGeo, matTie);
    tieBlade.position.set(tieBladePos[0], trunk.toUpperTorsoY(tieBladePos[1]), tieBladePos[2]);
    tieBlade.rotation.x = -0.08;
    trunk.upperTorsoHost.add(tieBlade);
    tieGeo.dispose();

    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.56, 0.002 * S);
    const crestBase = makeMesh('crest_patch_base', makeRoundedBox(0.062 * S, 0.070 * S, 0.014 * S, 0.006 * S, 2, 2.4), matMetal, false);
    crestBase.position.set(crestPos[0], trunk.toUpperTorsoY(crestPos[1]), crestPos[2]);
    crestBase.rotation.y = 0.48;
    trunk.upperTorsoHost.add(crestBase);
    mountSurfaceDecal('crest_emblem_decal', crestBase, matCrestDecal, [0.054 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const lanyardGeo = makeTaperedTube([
        [0.048 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), 0.052 * S],
        [0.015 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), L.torsoD * 0.55],
        [-0.062 * S, trunk.toUpperTorsoY(L.torsoH * 0.34), L.torsoD * 0.56]
    ], 0.0065 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    trunk.upperTorsoHost.add(makeMesh('id_card_lanyard', lanyardGeo, matTie, false));
    lanyardGeo.dispose();

    const idPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.30, -0.44, 0.008 * S);
    const idCard = makeMesh('id_card_badge', makeRoundedBox(0.058 * S, 0.078 * S, 0.012 * S, 0.004 * S, 2, 2.5), matShirt, false);
    idCard.position.set(idPos[0], trunk.toUpperTorsoY(idPos[1]), idPos[2]);
    idCard.rotation.set(0.04, -0.38, -0.06);
    trunk.upperTorsoHost.add(idCard);
    mountSurfaceDecal('id_card_decal', idCard, matIdDecal, [0.050 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.055 * S, -1.35, 0.018 * S);
    const hipPouch = markNamedPart(makeMesh('hip_pencil_pouch', makeRoundedBox(0.054 * S, 0.11 * S, 0.076 * S, 0.014 * S, 2, 2.4), matLeather));
    hipPouch.position.set(pouchPos[0], 0.02 * S, pouchPos[2]);
    trunk.hipsPivot.add(hipPouch);
    const pouchFlap = makeMesh('pouch_flap', makeRoundedBox(0.058 * S, 0.036 * S, 0.080 * S, 0.010 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(pouchPos[0] - 0.004 * S, 0.066 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchFlap);
    const pouchClasp = makeMesh('pouch_clasp', makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(pouchPos[0] - 0.032 * S, 0.052 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);

    if (hasBackpack) {
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.42);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.52);
        const packMain = markNamedPart(makeMesh('campus_backpack', makeRoundedBox(L.packW, L.packH, L.packD, 0.032 * S, 2, 2.35, 0.92), matPack));
        packMain.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packMain);

        const packPocket = makeMesh('pack_front_pocket', makeRoundedBox(L.packW * 0.78, L.packH * 0.42, 0.044 * S, 0.016 * S, 2, 2.4), matPack);
        packPocket.position.set(0, packY - L.packH * 0.22, packZ - L.packD * 0.52);
        trunk.upperTorsoHost.add(packPocket);
        mountSurfaceDecal('pack_patch_decal', packPocket, matPackBadgeDecal, [0.068 * S, 0.068 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const packFlap = makeMesh('pack_top_flap', makeRoundedBox(L.packW * 0.92, 0.062 * S, L.packD * 0.96, 0.020 * S, 2, 2.4), matLeather);
        packFlap.position.set(0, packY + L.packH * 0.42, packZ - 0.006 * S);
        trunk.upperTorsoHost.add(packFlap);

        const handleGeo = makeTaperedTube([
            [-0.042 * S, packY + L.packH * 0.46, packZ],
            [-0.032 * S, packY + L.packH * 0.62, packZ],
            [0.032 * S, packY + L.packH * 0.62, packZ],
            [0.042 * S, packY + L.packH * 0.46, packZ]
        ], 0.011 * S, 10, 8);
        trunk.upperTorsoHost.add(makeMesh('pack_top_handle', handleGeo, matLeather));
        handleGeo.dispose();

        const reflectStrip = makeMesh('pack_reflector_strip', makeRoundedBox(L.packW * 0.56, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matGlow, false);
        reflectStrip.position.set(0, packY + L.packH * 0.14, packZ - L.packD * 0.50);
        trunk.upperTorsoHost.add(reflectStrip);

        const bottleX = L.packW * 0.50 + 0.022 * S;
        const bottlePocket = makeMesh('pack_bottle_pocket', makeRoundedBox(0.056 * S, 0.095 * S, 0.068 * S, 0.014 * S, 2, 2.4), matLeather);
        bottlePocket.position.set(bottleX, packY - L.packH * 0.24, packZ);
        trunk.upperTorsoHost.add(bottlePocket);
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.12 * S], [0.016 * S, 0.145 * S], [0.018 * S, 0.165 * S], [0, 0.165 * S]
        ], 14);
        const bottleMesh = makeMesh('pack_water_bottle', bottleGeo, matMetal);
        bottleMesh.position.set(bottleX + 0.004 * S, packY - L.packH * 0.26, packZ);
        trunk.upperTorsoHost.add(bottleMesh);
        bottleGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strapGeo = makeTorsoConformedStrap(
                torsoSpec,
                [sgn * 0.115 * S * buildWidth, L.torsoH * 0.88, -L.torsoD * 0.34],
                [sgn * 0.132 * S * buildWidth, L.torsoH * 0.18, -L.torsoD * 0.38],
                { mode: 'over_shoulder', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
            );
            const strapMesh = makeMesh(`pack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
            strapMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'cap', underHelmet: headgearStyle === 'cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'glasses') {
        const rRim = rEye * 1.48;
        const headCenterY = L.headH * 0.46;
        for (const sgn of [-1, 1]) {
            const rimPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.024 * S);
            const rimMesh = makeMesh(`glasses_rim_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rRim, 0.0055 * S, 8, 22), matFrame, false);
            rimMesh.position.set(rimPt[0], headCenterY + rimPt[1], rimPt[2]);
            rimMesh.rotation.y = sgn * 0.24;
            trunk.headPivot.add(rimMesh);

            const lensMesh = makeMesh(`glasses_lens_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(rRim * 0.94, rRim * 0.94, 0.004 * S, 18), matGlass, false);
            lensMesh.position.set(rimPt[0], headCenterY + rimPt[1], rimPt[2]);
            lensMesh.rotation.set(Math.PI * 0.5, 0, -sgn * 0.24);
            trunk.headPivot.add(lensMesh);

            const tStart = evalVinylHeadPoint(L.headH, sgn * 42, -2, 0.022 * S);
            const tMid = evalVinylHeadPoint(L.headH, sgn * 84, 5, 0.018 * S);
            const tEnd = evalVinylHeadPoint(L.headH, sgn * 102, -4, 0.012 * S);
            const templeGeo = makeTaperedTube([
                [tStart[0], headCenterY + tStart[1], tStart[2]],
                [tMid[0], headCenterY + tMid[1], tMid[2]],
                [tEnd[0], headCenterY + tEnd[1], tEnd[2]]
            ], 0.0045 * S, 10, 6);
            trunk.headPivot.add(makeMesh(`glasses_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matFrame, false));
            templeGeo.dispose();
        }
        const brPt = evalVinylHeadPoint(L.headH, 0, -2, 0.028 * S);
        const bridge = makeMesh('glasses_bridge', makeRoundedBox(0.044 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2), matFrame, false);
        bridge.position.set(brPt[0], headCenterY + brPt[1], brPt[2]);
        trunk.headPivot.add(bridge);
    } else if (headgearStyle === 'cap') {
        const capCfg = {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.11, sideExpand: 1.06, backExpand: 1.08,
            wallThick: 0.012 * S, frontCutRatio: 0.14, sideCutRatio: 0.08, backCutRatio: 0.02, rimBevel: 0.006 * S
        };
        const capShellGeo = makeHelmetShell(L.headH, capCfg);
        const capShell = markNamedPart(makeMesh('varsity_cap_crown', capShellGeo, matBlazer));
        capShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capShell);
        capShellGeo.dispose();

        const billPt = evalVinylHeadPoint(L.headH, 0, 19, 0.056 * S);
        const billGeo = makeCurvedPatch(0.24 * S, 0.14 * S, 0.012 * S, 1.4 / Math.max(0.05, 0.24 * S), 0.3, { oval: 0.78 });
        const capBill = makeMesh('varsity_cap_bill', billGeo, matTie);
        capBill.rotation.set(-Math.PI * 0.5 + 0.14, 0, 0);
        capBill.position.set(billPt[0], L.headH * 0.46 + billPt[1], billPt[2]);
        trunk.headPivot.add(capBill);
        billGeo.dispose();

        const topBtnPt = evalVinylHeadPoint(L.headH, 0, 90, 0.024 * S);
        const capBtn = makeMesh('varsity_cap_button', new THREE.SphereGeometry(0.014 * S, 10, 8), matMetal, false);
        capBtn.position.set(topBtnPt[0], L.headH * 0.46 + topBtnPt[1], topBtnPt[2]);
        trunk.headPivot.add(capBtn);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBlazer, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.58, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matBlazer));
        sleeveCuffGeo.dispose();

        const shirtCuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.82, yEndFrac: 0.98, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, shirtCuffGeo, matShirt));
        shirtCuffGeo.dispose();

        const cuffBtn = makeMesh(`cuff_btn_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matMetal, false);
        cuffBtn.rotation.z = Math.PI * 0.5;
        cuffBtn.position.set(sgn * 0.050 * S, -L.lowerArmLen * 0.72, -0.012 * S);
        arm.lowerAttachFrame.add(cuffBtn);

        if (side === 'l') {
            const watchBand = makeMesh('smartwatch_band', makeConformedLimbCuff(arm, { yStartFrac: 0.86, yEndFrac: 0.96, clearance: 0.016 * S, flareTop: 0.003 * S, flareBot: 0.003 * S }), matFrame);
            arm.lowerAttachFrame.add(watchBand);
            const watchFace = makeMesh('smartwatch_face', makeRoundedBox(0.026 * S, 0.032 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGlow, false);
            watchFace.position.set(0.052 * S, -L.lowerArmLen * 0.91, 0.012 * S);
            watchFace.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(watchFace);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.56, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`sock_cuff_${side}`, sockGeo, matShirt));
        sockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matFrame, hardware: matMetal }, {
            leg, soleH: L.soleH, bootH: 0.082 * S, scale: S, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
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
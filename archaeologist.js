// Asset: archaeologist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi field archaeologist with swappable explorer headgear, asymmetric satchel strap, and tiered expedition pack.
// Rig: biped_humanoid (11-joint golden skeleton + standard_15 ready, skinned scarf, facial morphs, core_pivot lantern).

export const meta = {
    id: 'archaeologist',
    name: 'Field Archaeologist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'archaeologist', 'explorer', 'adventure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_khaki', options: ['sahara_khaki', 'jungle_expedition', 'tomb_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'fedora', options: ['fedora', 'pith_helmet', 'goggles_only'] },
        fieldPackTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sahara Explorer', values: { colorway: 'sahara_khaki', accentColor: '', buildWidth: 1.0, headgearStyle: 'fedora', fieldPackTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'sahara_khaki', accentColor: '', buildWidth: 0.88, headgearStyle: 'goggles_only', fieldPackTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Expedition', values: { colorway: 'jungle_expedition', accentColor: '', buildWidth: 1.18, headgearStyle: 'pith_helmet', fieldPackTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Tomb Delver (Night)', values: { colorway: 'tomb_raider', accentColor: '#FF9E2C', buildWidth: 1.0, headgearStyle: 'fedora', fieldPackTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Safari Archivist', values: { colorway: 'jungle_expedition', accentColor: '#00E5FF', buildWidth: 0.94, headgearStyle: 'pith_helmet', fieldPackTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['explorer_canvas_backpack', 'ancient_brass_compass', 'archaeology_excavation_brush', 'desert_ruin_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_khaki', 'jungle_expedition', 'tomb_raider'], 'sahara_khaki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['fedora', 'pith_helmet', 'goggles_only'], 'fedora');
    const fieldPackTier = clampInt(options.fieldPackTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, fieldPackTier, nightMode, scale: S });

    const PALETTES = {
        sahara_khaki: {
            shirt: '#DFCFAF', vest: '#A88456', trousers: '#6D5B47', leather: '#5A3A22',
            metal: '#D4A24C', scarf: '#C93B4B', skin: '#F4C6A8', hair: '#3B2820',
            hat: '#7A5434', pith: '#D8C9A4', pack: '#8F7B58', glow: '#FF9E2C', eye: '#3B7A57'
        },
        jungle_expedition: {
            shirt: '#C8C4A6', vest: '#4C6B48', trousers: '#544B3C', leather: '#4A321F',
            metal: '#C8A85A', scarf: '#D97724', skin: '#EBB998', hair: '#2A2420',
            hat: '#584430', pith: '#C2BA96', pack: '#56684A', glow: '#FFB84D', eye: '#4F774B'
        },
        tomb_raider: {
            shirt: '#69727E', vest: '#38424F', trousers: '#2F333B', leather: '#3A2B24',
            metal: '#B8C4D0', scarf: '#2F6FD6', skin: '#F0C2A4', hair: '#262A34',
            hat: '#3D3532', pith: '#7B828C', pack: '#48505C', glow: '#00E5FF', eye: '#2F6FD6'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sahara_khaki;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        fieldPackTier
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
    const matShirt = makeMat('mat_char_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_char_vest', 'cloth_accent', { color: pal.vest, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_char_trousers', 'primary_surface', { color: pal.trousers, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matHat = makeMat('mat_char_hat', 'secondary_trim', { color: pal.hat, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matPith = makeMat('mat_char_pith', 'primary_surface', { color: pal.pith, roughness: 0.84, metalness: 0.02, microKind: 'cork' });
    const matPack = makeMat('mat_char_pack', 'cloth_accent', { color: pal.pack, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_char_rope', 'wood_natural', { color: '#C2A679', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matParchment = makeMat('mat_char_parchment', 'wood_natural', { color: '#EAD8B1', roughness: 0.80, metalness: 0.02 });
    const matGlass = makeMat('mat_char_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_char_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#F7EED8';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A2B1C';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.62, cy + Math.sin(a) * rOuter * 0.62);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.90, cy + Math.sin(a) * rOuter * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.16, cy);
        ctx.lineTo(cx - rOuter * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.16, cy);
        ctx.lineTo(cx - rOuter * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3A2B1C';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rOuter * 0.78, w * 0.25);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_khaki;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_char_shirt) matByName.mat_char_shirt.color.set(p.shirt);
        if (matByName.mat_char_vest) matByName.mat_char_vest.color.set(p.vest);
        if (matByName.mat_char_trousers) matByName.mat_char_trousers.color.set(p.trousers);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_hat) matByName.mat_char_hat.color.set(p.hat);
        if (matByName.mat_char_pith) matByName.mat_char_pith.color.set(p.pith);
        if (matByName.mat_char_pack) matByName.mat_char_pack.color.set(p.pack);
        if (matByName.mat_char_glow) {
            matByName.mat_char_glow.color.set(g);
            setDayEmissive(matByName.mat_char_glow, g, 0.22);
            setNightEmissive(matByName.mat_char_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGem = makeMesh('char_belt_stud', makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, sgn * 0.42, 0.004 * S);
        const pktGroup = new THREE.Group();
        pktGroup.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pktGroup.rotation.y = sgn * 0.36;
        const pktBody = makeMesh(`chest_pocket_${tag}`, makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.4), matVest, false);
        const pktFlap = makeMesh(`chest_pocket_flap_${tag}`, makeRoundedBox(0.072 * S, 0.026 * S, 0.030 * S, 0.006 * S, 2, 2.4), matLeather, false);
        pktFlap.position.set(0, 0.025 * S, 0.004 * S);
        const pktBtn = makeMesh(`chest_pocket_btn_${tag}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matMetal, false);
        pktBtn.rotation.x = Math.PI * 0.5;
        pktBtn.position.set(0, 0.020 * S, 0.018 * S);
        pktGroup.add(pktBody, pktFlap, pktBtn);
        trunk.upperTorsoHost.add(pktGroup);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 1.12, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const strapBucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.52, 0.14, 0.026 * S);
    const strapBuckle = makeMesh('strap_brass_clasp', makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal, false);
    strapBuckle.position.set(strapBucklePos[0], strapBucklePos[1], strapBucklePos[2]);
    strapBuckle.rotation.z = -0.62;
    trunk.torsoPivot.add(strapBuckle);

    const satchelGroup = new THREE.Group();
    satchelGroup.position.set(-(pelvisW * 0.52 + 0.028 * S), 0.04 * S, -0.01 * S);
    satchelGroup.rotation.set(0.06, -0.14, -0.10);
    const satchelBody = markNamedPart(makeMesh('field_satchel', makeRoundedBox(0.082 * S, 0.155 * S, 0.175 * S, 0.018 * S, 2, 2.3), matLeather));
    const satchelFlap = makeMesh('field_satchel_flap', makeRoundedBox(0.088 * S, 0.072 * S, 0.180 * S, 0.014 * S, 2, 2.3), matHat);
    satchelFlap.position.set(-0.006 * S, 0.046 * S, 0);
    const satchelClasp = makeMesh('field_satchel_clasp', makeRoundedBox(0.016 * S, 0.034 * S, 0.028 * S, 0.004 * S, 2, 2.4), matMetal, false);
    satchelClasp.position.set(-0.048 * S, 0.016 * S, 0);
    const scrollGeo = makeLatheProfile([[0, -0.075 * S], [0.020 * S, -0.075 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]], 12);
    const scrollMesh = makeMesh('satchel_scroll', scrollGeo, matParchment, false);
    scrollMesh.rotation.x = Math.PI * 0.5;
    scrollMesh.position.set(0.006 * S, 0.082 * S, 0.020 * S);
    scrollGeo.dispose();
    satchelGroup.add(satchelBody, satchelFlap, satchelClasp, scrollMesh);
    trunk.hipsPivot.add(satchelGroup);

    const pouchL = makeMesh('belt_pouch_l', makeRoundedBox(0.064 * S, 0.086 * S, 0.074 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchL.position.set(pelvisW * 0.52 + 0.014 * S, 0.075 * S, 0.032 * S);
    pouchL.rotation.y = 0.25;
    trunk.hipsPivot.add(pouchL);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.088 * S, 0.020 * S], [0.076 * S, 0.044 * S], [0.062 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt, false);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushMesh = makeMesh(`blush_${tag}`, new THREE.SphereGeometry(0.030 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.25, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'goggles_only',
        underHelmet: headgearStyle !== 'goggles_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'fedora') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'fedora_offset', {
            rot: [-0.08, 0.06, -0.07],
            pos: [0, L.headH * 0.72, -0.008 * S]
        });
        const brimGeo = makeLatheProfile([
            [0, 0.002 * S],
            [0.225 * S, 0.002 * S],
            [0.325 * S, -0.012 * S],
            [0.345 * S, 0.004 * S],
            [0.325 * S, 0.020 * S],
            [0.210 * S, 0.026 * S],
            [0.198 * S, 0.140 * S],
            [0.165 * S, 0.175 * S],
            [0.090 * S, 0.162 * S],
            [0, 0.168 * S]
        ], 24, [1.0, 1.0, 1.08]);
        const fedoraMesh = markNamedPart(makeMesh('explorer_fedora', brimGeo, matHat));
        hatGroup.add(fedoraMesh);
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.024 * S], [0.214 * S, 0.024 * S], [0.216 * S, 0.056 * S], [0, 0.056 * S]
        ], 24, [1.0, 1.0, 1.08]);
        hatGroup.add(makeMesh('fedora_band', bandGeo, matLeather, false));
        bandGeo.dispose();

        const hatPin = makeMesh('fedora_brass_badge', makeRoundedBox(0.018 * S, 0.036 * S, 0.032 * S, 0.005 * S, 2, 2.4), matMetal, false);
        hatPin.position.set(0.210 * S, 0.044 * S, 0.045 * S);
        hatPin.rotation.y = 0.22;
        hatGroup.add(hatPin);
    } else if (headgearStyle === 'pith_helmet') {
        const pithGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.07, crownExpand: 1.12, brimWidth: 0.062 * S, crownRidge: 0.010 * S
        });
        const pithMesh = markNamedPart(makeMesh('pith_helmet', pithGeo, matPith));
        pithMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(pithMesh);
        pithGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0], [0.236 * S, 0], [0.236 * S, 0.026 * S], [0, 0.026 * S]
        ], 24, [1.0, 1.0, 0.96]);
        const pithBand = makeMesh('pith_band', bandGeo, matLeather, false);
        pithBand.position.set(0, L.headH * 0.72, -0.005 * S);
        trunk.headPivot.add(pithBand);
        bandGeo.dispose();

        const ventGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.032 * S, 0.022 * S], [0, 0.026 * S]
        ], 14);
        const ventCap = makeMesh('pith_vent_cap', ventGeo, matMetal, false);
        ventCap.position.set(0, L.headH * 0.99, -0.005 * S);
        trunk.headPivot.add(ventCap);
        ventGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.032 * S);
        const crest = makeMesh('pith_crest_badge', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal, false);
        crest.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        crest.rotation.x = -0.35;
        trunk.headPivot.add(crest);
    } else {
        const goggleGroup = new THREE.Group();
        goggleGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleGroup);

        const strapGeo = makeLatheProfile([
            [0, -0.016 * S], [0.228 * S, -0.016 * S], [0.228 * S, 0.016 * S], [0, 0.016 * S]
        ], 24, [1.0, 1.0, 0.95]);
        const goggleStrap = makeMesh('goggle_head_strap', strapGeo, matLeather, false);
        goggleStrap.position.set(0, L.headH * 0.25, -0.006 * S);
        goggleStrap.rotation.x = -0.18;
        goggleGroup.add(goggleStrap);
        strapGeo.dispose();

        const rLens = 0.044 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pt = evalVinylHeadPoint(L.headH, sgn * 22, 30, 0.016 * S);
            const cupGroup = new THREE.Group();
            cupGroup.position.set(pt[0], pt[1], pt[2]);
            cupGroup.rotation.set(-0.32, sgn * 0.32, 0);
            const bezelGeo = new THREE.CylinderGeometry(rLens, rLens * 1.06, 0.028 * S, 16);
            bezelGeo.rotateX(Math.PI * 0.5);
            const bezel = markNamedPart(makeMesh(`goggle_bezel_${tag}`, bezelGeo, matMetal));
            const lensGeo = new THREE.CylinderGeometry(rLens * 0.80, rLens * 0.80, 0.032 * S, 14);
            lensGeo.rotateX(Math.PI * 0.5);
            const lens = makeMesh(`goggle_lens_${tag}`, lensGeo, matGlass, false);
            cupGroup.add(bezel, lens);
            goggleGroup.add(cupGroup);
        }
        const bridgePt = evalVinylHeadPoint(L.headH, 0, 30, 0.022 * S);
        const bridge = makeMesh('goggle_bridge', makeRoundedBox(0.042 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matLeather, false);
        bridge.position.set(bridgePt[0], bridgePt[1], bridgePt[2]);
        goggleGroup.add(bridge);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`shirt_sleeve_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        const bracerMesh = makeMesh(`wrist_band_${side}`, bracerGeo, matLeather);
        arm.lowerAttachFrame.add(bracerMesh);
        bracerGeo.dispose();

        if (side === 'l') {
            const rCompass = 0.026 * S;
            const compassGeo = makeLatheProfile([
                [0, 0], [rCompass, 0], [rCompass, 0.014 * S], [rCompass * 0.86, 0.016 * S], [0, 0.016 * S]
            ], 14);
            const compassHousing = markNamedPart(makeMesh('wrist_compass_l', compassGeo, matMetal, false));
            compassHousing.position.set(0.046 * S, -L.lowerArmLen * 0.64, 0.014 * S);
            compassHousing.rotation.z = -Math.PI * 0.5;
            arm.lowerAttachFrame.add(compassHousing);
            compassGeo.dispose();
            mountSurfaceDecal('wrist_compass_dial', compassHousing, matCompassDecal, [rCompass * 1.55, rCompass * 1.55], {
                face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: compassHousing
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (fieldPackTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.125 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.10);
            const pMesh = makeMesh(`shoulder_pad_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cargoPkt = makeMesh(`cargo_pocket_${side}`, makeRoundedBox(0.028 * S, 0.092 * S, 0.074 * S, 0.008 * S, 2, 2.4), matVest, false);
        cargoPkt.position.set(sgn * 0.062 * S, -L.upperLegLen * 0.48, 0.008 * S);
        leg.upperAttachFrame.add(cargoPkt);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'r', tasselMat: matMetal });

    if (fieldPackTier >= 2) {
        const packZ = -(L.torsoD * 0.5 + 0.095 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.54);
        const packGroup = new THREE.Group();
        packGroup.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packGroup);

        const packBody = markNamedPart(makeMesh('field_pack_body', makeRoundedBox(0.24 * S, 0.27 * S, 0.145 * S, 0.032 * S, 2, 2.3), matPack));
        const packFlap = makeMesh('field_pack_flap', makeRoundedBox(0.248 * S, 0.095 * S, 0.155 * S, 0.022 * S, 2, 2.3), matLeather);
        packFlap.position.set(0, 0.105 * S, -0.006 * S);
        packGroup.add(packBody, packFlap);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`pack_strap_${tag}`, makeRoundedBox(0.026 * S, 0.22 * S, 0.016 * S, 0.005 * S, 2, 2.4), matLeather, false);
            strap.position.set(sgn * 0.068 * S, -0.01 * S, -0.076 * S);
            const bkl = makeMesh(`pack_buckle_${tag}`, makeRoundedBox(0.034 * S, 0.030 * S, 0.020 * S, 0.004 * S, 2, 2.4), matMetal, false);
            bkl.position.set(sgn * 0.068 * S, 0.042 * S, -0.079 * S);
            packGroup.add(strap, bkl);
        }

        const rRoll = 0.046 * S;
        const rollGeo = makeLatheProfile([
            [0, -0.145 * S], [rRoll, -0.145 * S], [rRoll * 1.04, 0], [rRoll, 0.145 * S], [0, 0.145 * S]
        ], 14);
        const bedroll = markNamedPart(makeMesh('field_bedroll', rollGeo, matVest));
        bedroll.rotation.z = Math.PI * 0.5;
        bedroll.position.set(0, 0.175 * S, 0.008 * S);
        packGroup.add(bedroll);
        rollGeo.dispose();

        const rRope = 0.056 * S;
        const ropeMesh = makeMesh('climbing_rope_coil', new THREE.TorusGeometry(rRope, 0.016 * S, 8, 18), matRope, false);
        ropeMesh.position.set(-0.132 * S, -0.01 * S, -0.012 * S);
        ropeMesh.rotation.set(0.18, Math.PI * 0.5 + 0.15, 0);
        packGroup.add(ropeMesh);

        if (fieldPackTier >= 3) {
            const rTube = 0.028 * S;
            const tubeGeo = makeLatheProfile([
                [0, -0.135 * S], [rTube, -0.135 * S], [rTube, 0.135 * S], [0, 0.135 * S]
            ], 12);
            const mapTube = markNamedPart(makeMesh('ancient_map_tube', tubeGeo, matLeather));
            mapTube.rotation.z = Math.PI * 0.5;
            mapTube.position.set(0, -0.158 * S, -0.010 * S);
            packGroup.add(mapTube);
            tubeGeo.dispose();

            for (const sgn of [-1, 1]) {
                const cap = makeMesh(`map_tube_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(rTube * 1.12, rTube * 1.12, 0.022 * S, 12), matMetal, false);
                cap.rotation.z = Math.PI * 0.5;
                cap.position.set(sgn * 0.132 * S, -0.158 * S, -0.010 * S);
                packGroup.add(cap);
            }

            const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
                0.155 * S, packY - 0.055 * S, packZ - 0.028 * S
            ], { role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] } });

            const rLantern = 0.036 * S;
            const lBase = makeMesh('lantern_base', new THREE.CylinderGeometry(rLantern, rLantern * 1.08, 0.022 * S, 10), matMetal, false);
            lBase.position.set(0, -0.048 * S, 0);
            const lCap = makeMesh('lantern_cap', new THREE.ConeGeometry(rLantern * 1.16, 0.038 * S, 10), matMetal, false);
            lCap.position.set(0, 0.052 * S, 0);
            const lGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(rLantern * 0.86, rLantern * 0.86, 0.078 * S, 12), matGlass, false);
            const lCore = markNamedPart(makeMesh('lantern_flame_core', new THREE.SphereGeometry(rLantern * 0.44, 10, 8), matGlow, false));
            corePivot.add(lBase, lCap, lGlass, lCore);
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear', 'wings'],
        envelope: { buildWidth, pauldronsTier: fieldPackTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.55, 0.08 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.55, 0.06 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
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
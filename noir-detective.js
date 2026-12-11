// Asset: noir_detective | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Noir Detective with trench coat, fedora/deerstalker headgear, skinned coattail & scarf, satchel, and brass badge.
export const meta = {
    id: 'noir_detective',
    name: 'Noir Detective',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'detective', 'noir', 'mystery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_trench', options: ['classic_trench', 'midnight_noir', 'baker_street'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'fedora', options: ['fedora', 'deerstalker', 'bare'] },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Trench', values: { colorway: 'classic_trench', accentColor: '', buildWidth: 1.0, headgearStyle: 'fedora', hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Sleuth', values: { colorway: 'classic_trench', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare', hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Inspector', values: { colorway: 'baker_street', accentColor: '', buildWidth: 1.18, headgearStyle: 'deerstalker', hasScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Noir', values: { colorway: 'midnight_noir', accentColor: '#FF9E2C', buildWidth: 1.06, headgearStyle: 'fedora', hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Baker St. Sleuth', values: { colorway: 'baker_street', accentColor: '#00E5FF', buildWidth: 0.94, headgearStyle: 'deerstalker', hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_magnifying_glass', 'noir_evidence_briefcase', 'victorian_street_lamp', 'detective_office_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeSubdividedSheet,
        makeHelmetShell, bakeConvexEdgeHighlight, makeVinylHead, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_trench', 'midnight_noir', 'baker_street'], 'classic_trench');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['fedora', 'deerstalker', 'bare'], 'fedora');
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasScarf, nightMode, scale: S });

    const PALETTES = {
        classic_trench: { coat: '#C2A278', suit: '#4A3E36', leather: '#5A3A22', scarf: '#8F2D38', shirt: '#FFF6E5', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', glow: '#FF9E2C' },
        midnight_noir: { coat: '#343B48', suit: '#232732', leather: '#2E241E', scarf: '#C93B4B', shirt: '#E5EBF2', metal: '#B8C4D0', skin: '#ECC0A4', hair: '#262A34', glow: '#00E5FF' },
        baker_street: { coat: '#6B5B4A', suit: '#3B4A42', leather: '#4F331E', scarf: '#C48B3B', shirt: '#FFF2DC', metal: '#D4A24C', skin: '#F4C6A8', hair: '#4A3326', glow: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_trench;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_det_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_det_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSuit = makeMat('mat_det_suit', 'primary_surface', { color: pal.suit, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_det_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matScarf = makeMat('mat_det_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_det_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.01 });
    const matMetal = makeMat('mat_det_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_det_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_det_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGlow = makeMat('mat_det_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_det_badge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#B8862D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF0B8';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2610';
        ctx2d.font = `bold ${Math.round(w * 0.34)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PI', cx, cy + w * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_trench;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_det_coat) matByName.mat_det_coat.color.set(p.coat);
        if (matByName.mat_det_suit) matByName.mat_det_suit.color.set(p.suit);
        if (matByName.mat_det_leather) matByName.mat_det_leather.color.set(p.leather);
        if (matByName.mat_det_scarf) matByName.mat_det_scarf.color.set(p.scarf);
        if (matByName.mat_det_shirt) matByName.mat_det_shirt.color.set(p.shirt);
        if (matByName.mat_det_metal) matByName.mat_det_metal.color.set(p.metal);
        if (matByName.mat_det_skin) matByName.mat_det_skin.color.set(p.skin);
        if (matByName.mat_det_hair) matByName.mat_det_hair.color.set(p.hair);
        if (matByName.mat_det_glow) {
            matByName.mat_det_glow.color.set(g);
            setDayEmissive(matByName.mat_det_glow, g, 0.22);
            setNightEmissive(matByName.mat_det_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);

    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const shirtBibPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const shirtBibGeo = makeRoundedBox(0.088 * S, 0.19 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const shirtBib = makeMesh('shirt_bib', shirtBibGeo, matShirt);
    shirtBib.position.set(0, L.torsoH * 0.74, shirtBibPos[2]);
    trunk.torsoPivot.add(shirtBib);
    shirtBibGeo.dispose();

    const tieKnotGeo = makeRoundedBox(0.032 * S, 0.030 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const tieKnot = makeMesh('necktie_knot', tieKnotGeo, matScarf);
    tieKnot.position.set(0, L.torsoH * 0.87, shirtBibPos[2] + 0.012 * S);
    trunk.torsoPivot.add(tieKnot);
    tieKnotGeo.dispose();

    const tieBladeGeo = makeRoundedBox(0.028 * S, 0.18 * S, 0.014 * S, 0.005 * S, 2, 2.4, 0.72);
    const tieBlade = makeMesh('necktie_blade', tieBladeGeo, matScarf);
    tieBlade.position.set(0, L.torsoH * 0.71, shirtBibPos[2] + 0.014 * S);
    trunk.torsoPivot.add(tieBlade);
    tieBladeGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 42, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_trench_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lapPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, sgn * 0.34, 0.004 * S);
        const lapGeo = makeRoundedBox(0.068 * S, 0.16 * S, 0.018 * S, 0.006 * S, 2, 2.4, 1.25);
        const lapel = makeMesh(`trench_lapel_${side}`, lapGeo, matCoat);
        lapel.position.set(lapPos[0], lapPos[1], lapPos[2]);
        lapel.rotation.set(-0.08, sgn * 0.28, -sgn * 0.24);
        trunk.torsoPivot.add(lapel);
        lapGeo.dispose();

        for (let bi = 0; bi < 3; bi++) {
            const by = L.torsoH * (0.28 + bi * 0.14);
            const bPos = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.26, 0.004 * S);
            const btn = makeMesh(`trench_button_${side}_${bi}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 8), matMetal, false);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.44, 0.008 * S);
    const badgeBaseGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.012 * S, 12);
    badgeBaseGeo.rotateX(Math.PI * 0.5);
    const badgeBase = markNamedPart(makeMesh('detective_badge_r', badgeBaseGeo, matMetal, false));
    badgeBase.position.set(badgePos[0], badgePos[1], badgePos[2]);
    badgeBase.rotation.y = -0.34;
    trunk.torsoPivot.add(badgeBase);
    mountSurfaceDecal('detective_badge_decal', badgeBase, matBadgeDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const stormFlapPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, Math.PI, 0.005 * S);
    const stormFlapGeo = makeRoundedBox(L.torsoW * 0.76, 0.13 * S, 0.022 * S, 0.009 * S, 2, 2.4, 0.90);
    const stormFlap = markNamedPart(makeMesh('back_storm_flap', stormFlapGeo, matCoat));
    stormFlap.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.76), stormFlapPos[2]);
    trunk.upperTorsoHost.add(stormFlap);
    stormFlapGeo.dispose();

    const backTabPos = torsoSpec.evalOuterSurfaceAt(0.098 * S, Math.PI, 0.004 * S);
    const backTabGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const backTab = makeMesh('back_belt_tab', backTabGeo, matCoat);
    backTab.position.set(0, 0.098 * S, backTabPos[2]);
    trunk.torsoPivot.add(backTab);
    backTabGeo.dispose();
    for (const sgn of [-1, 1]) {
        const bBtn = makeMesh(`back_tab_btn_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8), matMetal, false);
        bBtn.rotation.x = Math.PI * 0.5;
        bBtn.position.set(sgn * 0.052 * S, 0.098 * S, backTabPos[2] - 0.008 * S);
        trunk.torsoPivot.add(bBtn);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.52, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.048 * S, 0.096 * S, 0.076 * S, 0.012 * S, 2, 2.4);
    const pouch = markNamedPart(makeMesh('hip_notebook_pouch_l', pouchGeo, matLeather));
    pouch.position.set(pouchPos[0], 0.06 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.054 * S, 0.038 * S, 0.080 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matLeather);
    pouchFlap.position.set(pouchPos[0] + 0.003 * S, 0.092 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.014 * S, 0.020 * S, 0.020 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.028 * S, 0.072 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.95, 0.016 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.030 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('satchel_cross_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const satchelPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, -2.35, 0.028 * S);
    const satchelGeo = makeRoundedBox(0.13 * S, 0.14 * S, 0.068 * S, 0.016 * S, 2, 2.4);
    const satchel = markNamedPart(makeMesh('detective_satchel_back', satchelGeo, matLeather));
    satchel.position.set(satchelPos[0], 0.11 * S, satchelPos[2]);
    satchel.rotation.y = -0.32;
    trunk.torsoPivot.add(satchel);
    satchelGeo.dispose();

    const satchelFlapGeo = makeRoundedBox(0.136 * S, 0.066 * S, 0.074 * S, 0.012 * S, 2, 2.4);
    const satchelFlap = makeMesh('satchel_flap_back', satchelFlapGeo, matLeather);
    satchelFlap.position.set(satchelPos[0] - 0.004 * S, 0.148 * S, satchelPos[2] - 0.004 * S);
    satchelFlap.rotation.y = -0.32;
    trunk.torsoPivot.add(satchelFlap);
    satchelFlapGeo.dispose();

    const satchelLens = makeMesh('satchel_clue_lens', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.014 * S, 12), matGlow, false);
    satchelLens.rotation.x = Math.PI * 0.5;
    satchelLens.position.set(satchelPos[0] - 0.012 * S, 0.112 * S, satchelPos[2] - 0.036 * S);
    trunk.torsoPivot.add(satchelLens);

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 34], z: [-15, 15] }
    });
    const coattailGeo = makeSubdividedSheet(L.torsoW * 1.12, 0.34 * S, 0.016 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.18, curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('coat_coattail_back', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.mesh.receiveShadow = false;
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 34], z: [-15, 15] } });
    }
    coattailGeo.dispose();

    const collarPts = [
        [0, -0.018 * S], [0.072 * S, -0.018 * S], [0.084 * S, 0.012 * S],
        [0.078 * S, 0.036 * S], [0.062 * S, 0.036 * S], [0, 0.022 * S]
    ];
    const collarGeo = makeLatheProfile(collarPts, 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.026 * L.headH, 8, 6);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'bare', underHelmet: headgearStyle !== 'bare'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'fedora') {
        const hatGroup = makeGroup('fedora_hat_group');
        hatGroup.position.set(0, L.headH * 0.78, 0);
        hatGroup.rotation.set(-0.07, 0, -0.07);
        trunk.headPivot.add(hatGroup);

        const brimPts = [
            [0, -0.010 * S], [L.headRx * 1.18, -0.012 * S], [L.headRx * 1.46, -0.002 * S],
            [L.headRx * 1.48, 0.012 * S], [L.headRx * 1.15, 0.012 * S], [0, 0.014 * S]
        ];
        const brimGeo = makeLatheProfile(brimPts, 24, [1.0, 1.0, 1.08]);
        hatGroup.add(markNamedPart(makeMesh('fedora_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const crownPts = [
            [0, -0.032 * S], [L.headRx * 0.96, -0.032 * S], [L.headRx * 0.98, 0.020 * S],
            [L.headRx * 0.86, 0.112 * S], [L.headRx * 0.74, 0.138 * S], [L.headRx * 0.36, 0.128 * S], [0, 0.114 * S]
        ];
        const crownGeo = makeLatheProfile(crownPts, 24, [0.98, 1.0, 1.08]);
        hatGroup.add(markNamedPart(makeMesh('fedora_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const bandPts = [
            [0, 0.010 * S], [L.headRx * 1.00, 0.010 * S], [L.headRx * 0.97, 0.044 * S], [0, 0.044 * S]
        ];
        const bandGeo = makeLatheProfile(bandPts, 24, [0.98, 1.0, 1.08]);
        hatGroup.add(makeMesh('fedora_band', bandGeo, matScarf));
        bandGeo.dispose();

        const cardGeo = makeRoundedBox(0.008 * S, 0.044 * S, 0.056 * S, 0.002 * S, 2, 2.2);
        const cardMesh = makeMesh('fedora_press_card', cardGeo, matShirt, false);
        cardMesh.position.set(L.headRx * 0.96, 0.046 * S, 0.04 * S);
        cardMesh.rotation.set(0.10, 0.18, -0.22);
        hatGroup.add(cardMesh);
        cardGeo.dispose();
    } else if (headgearStyle === 'deerstalker') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.08, sideExpand: 1.06, backExpand: 1.06,
            frontCutRatio: 0.24, sideCutRatio: 0.28, backCutRatio: 0.24
        });
        const capMesh = markNamedPart(makeMesh('deerstalker_dome', capGeo, matCoat));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        for (const zSgn of [1, -1]) {
            const billGeo = makeRoundedBox(L.headRx * 1.38, 0.018 * S, 0.11 * S, 0.008 * S, 2, 2.4, 0.86);
            const bill = makeMesh(`deerstalker_bill_${zSgn > 0 ? 'front' : 'rear'}`, billGeo, matCoat);
            bill.position.set(0, L.headH * 0.72, zSgn * (L.headRz * 1.08));
            bill.rotation.x = zSgn * 0.26;
            trunk.headPivot.add(bill);
            billGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const flapGeo = makeRoundedBox(0.022 * S, 0.12 * S, 0.088 * S, 0.008 * S, 2, 2.4);
            const flap = makeMesh(`deerstalker_earflap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matScarf);
            flap.position.set(sgn * (L.headRx * 1.06), L.headH * 0.78, 0);
            flap.rotation.z = sgn * 0.28;
            trunk.headPivot.add(flap);
            flapGeo.dispose();
        }
        const topBtn = makeMesh('deerstalker_top_btn', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.014 * S, 10), matLeather, false);
        topBtn.position.set(0, L.headH * 0.99, 0);
        trunk.headPivot.add(topBtn);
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

        const cuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.68, yEndFrac: 0.96, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`trench_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const epGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.018 * S, 0.046 * S, 0.006 * S, 2, 2.4), 0.10);
        const ep = makeMesh(`trench_epaulette_${side}`, epGeo, matCoat);
        ep.position.set(sgn * (L.shoulderHalfW - 0.042 * S), trunk.toUpperTorsoY(L.torsoH * 0.94), 0);
        ep.rotation.z = -sgn * 0.18;
        trunk.upperTorsoHost.add(ep);
        epGeo.dispose();

        const epBtn = makeMesh(`epaulette_btn_${side}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8), matMetal, false);
        epBtn.position.set(sgn * (L.shoulderHalfW - 0.072 * S), trunk.toUpperTorsoY(L.torsoH * 0.956), 0);
        trunk.upperTorsoHost.add(epBtn);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'tool']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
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
// Asset: pirate_captain | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Pirate Captain with open-front greatcoat, tricorn/bandana headgear, eyepatch, sculpted beard, baldric, and skinned coattails.

export const meta = {
    id: 'pirate_captain',
    name: 'Pirate Captain',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'pirate', 'captain', 'nautical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_corsair', options: ['crimson_corsair', 'navy_admiral', 'cursed_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.9, max: 1.2, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tricorn', options: ['tricorn', 'bandana', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Corsair', values: { colorway: 'crimson_corsair', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'tricorn', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Buccaneer', values: { colorway: 'crimson_corsair', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'bandana', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Admiral', values: { colorway: 'navy_admiral', accentColor: '', buildWidth: 1.2, pauldronsTier: 3, headgearStyle: 'tricorn', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cursed Captain', values: { colorway: 'cursed_ghost', accentColor: '#00E5FF', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'tricorn', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bareheaded Mate', values: { colorway: 'navy_admiral', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_cutlass_blade', 'pirate_flintlock_pistol', 'pirate_shoulder_parrot', 'pirate_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_corsair', 'navy_admiral', 'cursed_ghost'], 'crimson_corsair');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.2, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tricorn', 'bandana', 'none'], 'tricorn');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_corsair: {
            coat: '#9E2A3B', shirt: '#F2E8D5', leather: '#4D311E', sash: '#2B5B6C',
            brass: '#D8A84E', steel: '#B4C0CC', skin: '#F2C2A2', hair: '#2E231D',
            plume: '#FFF4DE', gem: '#FF9E2C', sole: '#262220'
        },
        navy_admiral: {
            coat: '#253B5E', shirt: '#EEF2F6', leather: '#3B281B', sash: '#A83242',
            brass: '#E4BC56', steel: '#C0CCD8', skin: '#F4C6A8', hair: '#3A2C24',
            plume: '#D43F4F', gem: '#FF9E2C', sole: '#23262E'
        },
        cursed_ghost: {
            coat: '#273444', shirt: '#C5D4D8', leather: '#1E242E', sash: '#1F4A4D',
            brass: '#93A8B5', steel: '#7D92A0', skin: '#C8DFD8', hair: '#232A34',
            plume: '#6CE6FF', gem: '#00E5FF', sole: '#181E24'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_corsair;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_pirate_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_pirate_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.5, metalness: 0.0 });
    const matCoat = makeMat('mat_pirate_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_pirate_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.88, metalness: 0.01, microKind: 'cloth' });
    const matSash = makeMat('mat_pirate_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_pirate_leather', 'secondary_trim', { color: pal.leather, roughness: 0.7, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_pirate_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_pirate_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.9, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_pirate_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_pirate_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPlume = makeMat('mat_pirate_plume', 'cloth_accent', { color: pal.plume, roughness: 0.68, metalness: 0.02 });
    const matGem = makeMat('mat_pirate_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const decalCompass = makeCanvasDecal('decal_pirate_compass', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#222831',
            primaryColor: pal.brass,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256, roughness: 0.35, metalness: 0.25, clipCircle: true,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const decalSkull = makeCanvasDecal('decal_pirate_skull', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#23262E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#F5EFE2';
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.28);
        ctx.lineTo(w * 0.75, h * 0.74);
        ctx.moveTo(w * 0.75, h * 0.28);
        ctx.lineTo(w * 0.25, h * 0.74);
        ctx.stroke();
        ctx.fillStyle = '#FFF7E8';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.11, cy + h * 0.08, w * 0.22, h * 0.13);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(cx - w * 0.075, cy - h * 0.04, w * 0.048, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.075, cy - h * 0.04, w * 0.048, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.36, metalness: 0.15, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_corsair;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pirate_coat) matByName.mat_pirate_coat.color.set(p.coat);
        if (matByName.mat_pirate_shirt) matByName.mat_pirate_shirt.color.set(p.shirt);
        if (matByName.mat_pirate_sash) matByName.mat_pirate_sash.color.set(p.sash);
        if (matByName.mat_pirate_leather) matByName.mat_pirate_leather.color.set(p.leather);
        if (matByName.mat_pirate_brass) matByName.mat_pirate_brass.color.set(p.brass);
        if (matByName.mat_pirate_steel) matByName.mat_pirate_steel.color.set(p.steel);
        if (matByName.mat_pirate_skin) matByName.mat_pirate_skin.color.set(p.skin);
        if (matByName.mat_pirate_hair) matByName.mat_pirate_hair.color.set(p.hair);
        if (matByName.mat_pirate_plume) matByName.mat_pirate_plume.color.set(p.plume);
        if (matByName.mat_pirate_sole) matByName.mat_pirate_sole.color.set(p.sole);
        if (matByName.mat_pirate_gem) {
            matByName.mat_pirate_gem.color.set(g);
            setDayEmissive(matByName.mat_pirate_gem, g, 0.22);
            setNightEmissive(matByName.mat_pirate_gem, g, 1.4);
        }
        if (matByName.decal_pirate_compass) {
            setDayEmissive(matByName.decal_pirate_compass, g, 0.08);
            setNightEmissive(matByName.decal_pirate_compass, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('pirate_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 44, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pirate_greatcoat', coatGeo, matCoat)));
    coatGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pirate_waist_sash', sashGeo, matSash)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.06 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.14);
    const buckleMesh = markNamedPart(makeMesh('captain_belt_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGem = makeMesh('buckle_core_gem', makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);

    const rBtn = 0.012 * S;
    const btnGeo = makeLatheProfile([[0, -0.004 * S], [rBtn, -0.004 * S], [rBtn, 0.003 * S], [rBtn * 0.6, 0.008 * S], [0, 0.009 * S]], 10);
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const by = L.torsoH * (0.36 + i * 0.17);
            const bp = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.44, 0.002 * S);
            const btn = makeMesh(`coat_btn_${sgn > 0 ? 'l' : 'r'}_${i}`, btnGeo, matBrass, false);
            btn.position.set(bp[0], bp[1], bp[2]);
            btn.rotation.set(Math.PI * 0.5, sgn * 0.35, 0);
            trunk.torsoPivot.add(btn);
        }
    }
    btnGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.01 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.01 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pirate_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.06, 0.016 * S);
    const baldricClasp = makeMesh('baldric_clasp', makeRoundedBox(0.046 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.5), matBrass, false);
    baldricClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    baldricClasp.rotation.set(0, 0.08, -0.58);
    trunk.torsoPivot.add(baldricClasp);

    for (let i = 0; i < 2; i++) {
        const py = L.torsoH * (0.68 - i * 0.18);
        const pang = 0.34 - i * 0.42;
        const pp = torsoSpec.evalOuterSurfaceAt(py, pang, 0.018 * S);
        const capGeo = makeLatheProfile([[0, -0.022 * S], [0.013 * S, -0.022 * S], [0.014 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.025 * S]], 10);
        const capMesh = makeMesh(`powder_vial_${i}`, capGeo, i === 0 ? matBrass : matSteel, false);
        capMesh.position.set(pp[0], pp[1], pp[2]);
        capMesh.rotation.set(0.12, pang * 0.6, -0.55);
        trunk.torsoPivot.add(capMesh);
        capGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, 1.38, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.09 * S, 0.084 * S, 0.016 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_compass_pouch', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, 0.15, -0.1);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const spyPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.42, 0.02 * S);
    const spyGeo = makeLatheProfile([
        [0, -0.06 * S], [0.018 * S, -0.06 * S], [0.02 * S, -0.01 * S],
        [0.024 * S, 0.04 * S], [0.026 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const spyglass = makeMesh('hip_spyglass', spyGeo, matBrass);
    spyglass.position.set(spyPos[0], spyPos[1], spyPos[2]);
    spyglass.rotation.set(0.35, 0, 0.22);
    trunk.torsoPivot.add(spyglass);
    spyGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.56, 0.008 * S);
    const rBackDisc = 0.056 * S;
    const backDiscGeo = makeLatheProfile([[0, -0.008 * S], [rBackDisc, -0.008 * S], [rBackDisc, 0.008 * S], [rBackDisc * 0.88, 0.012 * S], [0, 0.012 * S]], 16);
    const backDisc = makeMesh('back_compass_medallion', backDiscGeo, matBrass);
    backDisc.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(backSlice.rz + 0.002 * S));
    backDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();
    mountSurfaceDecal('back_compass_face', backDisc, decalCompass, [rBackDisc * 1.65, rBackDisc * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const scrollSlice = torsoSpec.evalOuterAtY(0.11 * S, 0.024 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.105 * S], [0.028 * S, -0.105 * S], [0.03 * S, -0.08 * S],
        [0.029 * S, 0.08 * S], [0.028 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const mapScroll = markNamedPart(makeMesh('back_treasure_scroll', scrollGeo, matShirt));
    mapScroll.position.set(0, 0.11 * S, -(scrollSlice.rz + 0.004 * S));
    mapScroll.rotation.set(0, 0, Math.PI * 0.5 + 0.08);
    trunk.torsoPivot.add(mapScroll);
    scrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bandGeo = makeLatheProfile([[0, -0.012 * S], [0.033 * S, -0.012 * S], [0.033 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const band = makeMesh(`scroll_strap_${sgn > 0 ? 'l' : 'r'}`, bandGeo, matLeather, false);
        band.position.set(sgn * 0.055 * S, 0.11 * S + sgn * 0.004 * S, -(scrollSlice.rz + 0.004 * S));
        band.rotation.set(0, 0, Math.PI * 0.5 + 0.08);
        trunk.torsoPivot.add(band);
        bandGeo.dispose();
    }

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 38], z: [-15, 15] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.96, 0.36 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.28,
        curveZ: -0.055 * S, wrapCurvX: 1.05, pleatAmp: 0.011 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('pirate_coattails', coattailGeo, matCoat, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    for (const bone of coattailRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 35], y: [-15, 15], z: [-15, 15] }
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.082 * S, 0.012 * S], [0.074 * S, 0.048 * S],
        [0.066 * S, 0.052 * S], [0.058 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('pirate_shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('pirate_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: colorway === 'cursed_ghost' ? gemHex : '#3A6B8C',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.01 * S, 0.005 * S, 2, 2.4), matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
    }

    const patchGeo = makeCurvedPatch(0.074 * S, 0.064 * S, 0.012 * S, 2.2 / Math.max(0.05, 0.074 * S), 1.8 / Math.max(0.05, 0.064 * S), { oval: 0.85 });
    const eyepatch = markNamedPart(makeMesh('pirate_eyepatch_r', patchGeo, matLeather));
    snapToSurface(eyepatch, headMesh, {
        parent: trunk.headPivot, azimuthDeg: -22, elevationDeg: -4, normalOffset: rEye * 0.48
    });
    patchGeo.dispose();

    const strapPts = [
        evalVinylHeadPoint(L.headH, -22, -2, 0.014 * S),
        evalVinylHeadPoint(L.headH, -2, 22, 0.011 * S),
        evalVinylHeadPoint(L.headH, 32, 34, 0.01 * S),
        evalVinylHeadPoint(L.headH, 92, 24, 0.01 * S),
        evalVinylHeadPoint(L.headH, 165, 10, 0.01 * S),
        evalVinylHeadPoint(L.headH, -108, 4, 0.01 * S),
        evalVinylHeadPoint(L.headH, -60, -2, 0.011 * S),
        evalVinylHeadPoint(L.headH, -22, -2, 0.014 * S)
    ];
    const patchStrapGeo = makeTaperedTube(strapPts, 0.008 * S, 24, 6, { profile: 'strap', aspect: 0.55 });
    const patchStrap = makeMesh('eyepatch_strap', patchStrapGeo, matLeather, false);
    patchStrap.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(patchStrap);
    patchStrapGeo.dispose();

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.01 * S);
    const beardGeo = makeRoundedBox(0.115 * S, 0.095 * S, 0.072 * S, 0.024 * S, 2, 2.4, 0.72);
    const beardMesh = markNamedPart(makeMesh('captain_beard', beardGeo, matHair));
    beardMesh.position.set(chinPt[0], L.headH * 0.46 + chinPt[1] - 0.018 * S, chinPt[2] - 0.008 * S);
    beardMesh.rotation.set(0.24, 0, 0);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mPts = [
            evalVinylHeadPoint(L.headH, sgn * 4, -27, 0.014 * S),
            evalVinylHeadPoint(L.headH, sgn * 18, -30, 0.018 * S),
            evalVinylHeadPoint(L.headH, sgn * 32, -24, 0.022 * S)
        ];
        const mGeo = makeTaperedTube(mPts, [0.016 * S, 0.014 * S, 0.006 * S], 10, 6, { profile: 'round' });
        const mMesh = makeMesh(`captain_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair, false);
        mMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mMesh);
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle === 'tusked_jaw' ? 'stoic_line' : 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const earPt = evalVinylHeadPoint(L.headH, 92, -16, 0.012 * S);
    const hoopGeo = new THREE.TorusGeometry(0.02 * S, 0.0045 * S, 6, 14);
    const earring = makeMesh('gold_earring_l', hoopGeo, matBrass, false);
    earring.position.set(earPt[0], L.headH * 0.46 + earPt[1] - 0.018 * S, earPt[2]);
    earring.rotation.set(0, Math.PI * 0.5, 0);
    trunk.headPivot.add(earring);
    hoopGeo.dispose();

    if (headgearStyle === 'tricorn') {
        const hatPivot = mountPivotAtLocal('hat_pivot', trunk.headPivot, [0, L.headH * 0.86, 0], {
            role: 'hat_tilt', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-14, 14] }
        });
        const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [-0.06, 0.04, 0.08], pos: [0, 0, 0] });

        const crownGeo = makeLatheProfile([
            [0, -0.02 * S], [L.headRx * 0.96, -0.02 * S], [L.headRx * 1.0, 0.03 * S],
            [L.headRx * 0.9, 0.13 * S], [L.headRx * 0.62, 0.175 * S], [0, 0.185 * S]
        ], 18);
        hatOffset.add(markNamedPart(makeMesh('tricorn_crown', crownGeo, matLeather)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.0], [L.headRx * 1.02, 0.0], [L.headRx * 1.02, 0.036 * S], [0, 0.036 * S]
        ], 18);
        hatOffset.add(makeMesh('tricorn_band', bandGeo, matSash, false));
        bandGeo.dispose();

        const brimAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
        for (let i = 0; i < 3; i++) {
            const ang = brimAngles[i];
            const brimW = 0.34 * S;
            const brimH = 0.155 * S;
            const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(brimW, brimH, 0.018 * S, 2.6 / Math.max(0.05, brimW), 1.2 / Math.max(0.05, brimH), { oval: 0.35 }), 0.1);
            const brimWing = makeMesh(`tricorn_brim_${i}`, brimGeo, matCoat);
            const dist = L.headRx * 1.02;
            brimWing.position.set(Math.sin(ang) * dist, 0.068 * S, Math.cos(ang) * dist);
            brimWing.rotation.set(-0.28, ang, 0);
            hatOffset.add(brimWing);
            brimGeo.dispose();

            const trimGeo = makeRoundedBox(brimW * 0.88, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4);
            const brimTrim = makeMesh(`tricorn_trim_${i}`, trimGeo, matBrass, false);
            brimTrim.position.set(Math.sin(ang) * (dist + 0.012 * S), 0.132 * S, Math.cos(ang) * (dist + 0.012 * S));
            brimTrim.rotation.set(-0.28, ang, 0);
            hatOffset.add(brimTrim);
            trimGeo.dispose();
        }

        const rEmblem = 0.044 * S;
        const embGeo = makeLatheProfile([[0, -0.008 * S], [rEmblem, -0.008 * S], [rEmblem, 0.008 * S], [0, 0.01 * S]], 14);
        const embDisc = makeMesh('tricorn_skull_disc', embGeo, matBrass);
        embDisc.position.set(0, 0.072 * S, L.headRx * 1.12);
        embDisc.rotation.set(Math.PI * 0.5 - 0.25, 0, 0);
        hatOffset.add(embDisc);
        embGeo.dispose();
        mountSurfaceDecal('tricorn_skull_decal', embDisc, decalSkull, [rEmblem * 1.65, rEmblem * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const plumePts = [
            [L.headRx * 0.92, 0.06 * S, 0.02 * S],
            [L.headRx * 1.24, 0.18 * S, -0.04 * S],
            [L.headRx * 1.38, 0.29 * S, -0.14 * S],
            [L.headRx * 1.26, 0.31 * S, -0.26 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.012 * S, 0.036 * S, 0.044 * S, 0.014 * S], 14, 8, {
            profile: 'blade_lock', aspect: 0.38, widthHint: [0, 1, 0]
        });
        hatOffset.add(markNamedPart(makeMesh('tricorn_plume', plumeGeo, matPlume)));
        plumeGeo.dispose();

        const plumeGem = makeMesh('plume_brooch_gem', makeRoundedBox(0.028 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.4), matGem, false);
        plumeGem.position.set(L.headRx * 0.96, 0.065 * S, 0.035 * S);
        plumeGem.rotation.set(0, Math.PI * 0.45, 0);
        hatOffset.add(plumeGem);
    } else if (headgearStyle === 'bandana') {
        const bandGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 0.012 * S, wallThick: 0.01 * S, bottomCutRatio: 0.24
        });
        const bandCap = markNamedPart(makeMesh('pirate_bandana_cap', bandGeo, matSash));
        bandCap.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandCap);
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 162, 16, 0.016 * S);
        const knot = makeMesh('bandana_knot', makeRoundedBox(0.046 * S, 0.042 * S, 0.038 * S, 0.014 * S, 2, 2.4), matSash, false);
        knot.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knot);

        for (let i = 0; i < 2; i++) {
            const tailPts = [
                [knotPt[0], knotPt[1], knotPt[2]],
                [knotPt[0] + (i === 0 ? 0.035 : -0.02) * S, knotPt[1] - 0.06 * S, knotPt[2] - 0.055 * S],
                [knotPt[0] + (i === 0 ? 0.06 : -0.035) * S, knotPt[1] - 0.14 * S, knotPt[2] - 0.08 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.022 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            const tailMesh = makeMesh(`bandana_tail_${i}`, tailGeo, matSash, false);
            tailMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(tailMesh);
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.06 * S, rJoint: 0.05 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.15, yEndFrac: 0.9, clearance: 0.015 * S, flareTop: 0.018 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`coat_cuff_${side}`, cuffGeo, matCoat));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.12, yEndFrac: 0.28, clearance: 0.022 * S, flareTop: 0.014 * S, flareBot: 0.01 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_${side}`, trimGeo, matBrass, false));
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
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });

            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.022 * S, 2.5 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.65 }), 0.14);
            const pMesh = makeMesh(`epaulette_${side}`, pGeo, pauldronsTier === 3 ? matSteel : matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.32), 0.02 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            for (let f = -1; f <= 1; f++) {
                const fringe = makeMesh(`epaulette_fringe_${side}_${f + 1}`, makeRoundedBox(0.022 * S, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.4), matBrass, false);
                fringe.position.set(sgn * (pW * 0.66), -0.012 * S, f * 0.03 * S);
                fringe.rotation.set(0, 0, sgn * 0.16);
                pPivot.add(fringe);
            }

            if (pauldronsTier >= 3) {
                const crestGeo = makeRoundedBox(pW * 0.8, 0.02 * S, 0.036 * S, 0.006 * S, 2, 2.5);
                const crest = makeMesh(`pauldron_crest_${side}`, crestGeo, matBrass, false);
                crest.position.set(sgn * (pW * 0.32), 0.038 * S, 0);
                crest.rotation.set(0, 0, -sgn * 0.36);
                pPivot.add(crest);
                crestGeo.dispose();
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

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.06, yEndFrac: 0.38, clearance: 0.016 * S, flareTop: 0.018 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matLeather));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.56, 0.04 * S, 0.02 * S], [0.25, 0, -0.15], {
        accepts: ['weapon_melee']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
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
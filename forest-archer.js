// Asset: forest_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Ranger/Archer vinyl_chibi humanoid with layered jerkin, bandolier, scarf, headgear & quiver sockets

export const meta = {
    id: 'forest_archer',
    name: 'Forest Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'archer', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_fletcher', options: ['emerald_fletcher', 'autumn_huntsman', 'moonlit_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['ranger_hood', 'feathered_cap', 'bare_hair'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Fletcher', values: { colorway: 'emerald_fletcher', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Scout', values: { colorway: 'emerald_fletcher', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_hair', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marksman', values: { colorway: 'autumn_huntsman', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'feathered_cap', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Sentinel', values: { colorway: 'moonlit_sentinel', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Woodland Huntsman', values: { colorway: 'autumn_huntsman', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'feathered_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_recurve_bow', 'fletched_arrow_quiver', 'archery_target_stand', 'forest_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_fletcher', 'autumn_huntsman', 'moonlit_sentinel'], 'emerald_fletcher');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['ranger_hood', 'feathered_cap', 'bare_hair'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_fletcher: { tunic: '#3B8C5A', scarf: '#2A6341', leather: '#5A3A22', darkLeather: '#3D2616', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', plume: '#C93B4B', gem: '#4ADE80' },
        autumn_huntsman: { tunic: '#A84E32', scarf: '#7A3420', leather: '#5C3A21', darkLeather: '#3B2415', metal: '#DFB04F', skin: '#F2C1A0', hair: '#2C2623', plume: '#FFF6E5', gem: '#FF9E2C' },
        moonlit_sentinel: { tunic: '#2C3B52', scarf: '#1E2A3D', leather: '#333A46', darkLeather: '#20252E', metal: '#9AA7B8', skin: '#EBC2A8', hair: '#262A34', plume: '#5CC8FF', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_fletcher;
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
        soleH: 0.044 * S,
        rEye: 0.065 * 0.42 * S,
        rBlush: 0.024 * S,
        rCollar: 0.068 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_char_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPlume = makeMat('mat_char_plume', 'cloth_accent', { color: pal.plume, roughness: 0.62, metalness: 0.02 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_archer_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.fillStyle = '#2B221B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DFB04F';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.45, cy + rad * 0.45);
        ctx.lineTo(cx + rad * 0.42, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#DFB04F';
        ctx.beginPath();
        ctx.moveTo(cx + rad * 0.52, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.20, cy - rad * 0.44);
        ctx.lineTo(cx + rad * 0.44, cy - rad * 0.20);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_fletcher;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_dark_leather) matByName.mat_char_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_plume) matByName.mat_char_plume.color.set(p.plume);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.22);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const coattailGeo = makeCurvedPatch(pelvisW * 0.92, 0.18 * S, 0.014 * S, 2.2 / Math.max(0.08, pelvisW), 0.7 / (0.18 * S), { segX: 6, segY: 5, oval: 0.45 });
    const coattailMesh = makeMesh('tunic_back_tail', coattailGeo, matTunic);
    coattailMesh.position.set(0, -0.02 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.018 * S));
    coattailMesh.rotation.set(0.18, Math.PI, 0);
    trunk.hipsPivot.add(coattailMesh);
    coattailGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDarkLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    const tunicMesh = markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic));
    trunk.torsoPivot.add(tunicMesh);
    tunicGeo.dispose();

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.008 * S
    });
    const jerkinMesh = markNamedPart(makeMesh('char_leather_jerkin', jerkinGeo, matLeather));
    jerkinMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(jerkinMesh);
    jerkinGeo.dispose();

    mountSurfaceDecal('decal_archer_crest', jerkinMesh, matCrestDecal, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [-0.052 * S, 0.045 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matDarkLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.018 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle_frame', buckleFrameGeo, matMetal, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.007 * S, 2, 2.4);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.89, 0.01 * S],
        [-L.torsoW * 0.42, 0.095 * S, 0.01 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const bandolierClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.26, 0.014 * S);
    const bandolierClaspGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const bandolierClasp = makeMesh('bandolier_clasp', bandolierClaspGeo, matMetal, false);
    bandolierClasp.position.set(bandolierClaspPos[0], bandolierClaspPos[1], bandolierClaspPos[2]);
    bandolierClasp.rotation.set(0, 0.24, -0.68);
    trunk.torsoPivot.add(bandolierClasp);
    bandolierClaspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.38, 0.022 * S);
    const pouchGroup = makeGroup('belt_pouch_l_group');
    pouchGroup.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchGroup.rotation.set(0, 1.38, 0.06);
    const pouchBodyGeo = makeRoundedBox(0.078 * S, 0.088 * S, 0.046 * S, 0.012 * S, 2, 2.3);
    pouchGroup.add(makeMesh('belt_pouch_l', pouchBodyGeo, matLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.084 * S, 0.042 * S, 0.052 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matDarkLeather);
    pouchFlap.position.set(0, 0.028 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0, 0.012 * S, 0.029 * S);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const knifePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.42, 0.018 * S);
    const knifeGroup = makeGroup('belt_dagger_r_group');
    knifeGroup.position.set(knifePos[0], knifePos[1] - 0.025 * S, knifePos[2]);
    knifeGroup.rotation.set(0.28, -1.42, -0.08);
    const sheathGeo = makeRoundedBox(0.036 * S, 0.135 * S, 0.022 * S, 0.008 * S, 2, 2.3, 1.18);
    knifeGroup.add(makeMesh('belt_dagger_sheath_r', sheathGeo, matDarkLeather));
    sheathGeo.dispose();
    const hiltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.004 * S], [0.011 * S, 0.014 * S], [0.012 * S, 0.058 * S], [0.016 * S, 0.068 * S], [0, 0.074 * S]], 10);
    const hiltMesh = makeMesh('belt_dagger_hilt_r', hiltGeo, matMetal);
    hiltMesh.position.set(0, 0.062 * S, 0);
    knifeGroup.add(hiltMesh);
    hiltGeo.dispose();
    trunk.torsoPivot.add(knifeGroup);

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.65, Math.PI, 0.008 * S);
    const backPlateGeo = makeRoundedBox(0.115 * S, 0.125 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backPlate = makeMesh('back_quiver_harness', backPlateGeo, matDarkLeather);
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.65), backPlatePos[2]);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const harnessRingPts = [];
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        harnessRingPts.push([Math.cos(ang) * 0.032 * S, Math.sin(ang) * 0.032 * S, 0]);
    }
    const harnessRingGeo = makeTaperedTube(harnessRingPts, 0.006 * S, 16, 8, { closed: true });
    const harnessRing = makeMesh('back_harness_ring', harnessRingGeo, matMetal, false);
    harnessRing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.65), backPlatePos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(harnessRing);
    harnessRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const rivet = makeMesh(`back_harness_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matMetal, false);
        rivet.position.set(sgn * 0.042 * S, trunk.toUpperTorsoY(L.torsoH * 0.65 + 0.042 * S), backPlatePos[2] - 0.008 * S);
        trunk.upperTorsoHost.add(rivet);
        rivetGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        collarPts.push([Math.cos(ang) * L.rCollar, 0, Math.sin(ang) * (L.rCollar * 0.96)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 20, 8, { closed: true });
    const collarMesh = makeMesh('tunic_collar_ring', collarGeo, matTunic);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(L.rBlush, 10, 8);
        blushGeo.scale(1.25, 0.72, 0.28);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -L.rBlush * 0.06 });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, {
        hasAhoge: headgearStyle === 'bare_hair',
        underHelmet: headgearStyle !== 'bare_hair',
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.09, faceOpenHalfWDeg: 56, tailLength: 0.16 * S, tailDroop: 0.07 * S
        });
        const hoodMesh = markNamedPart(makeMesh('ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const hoodPin = makeMesh('hood_brow_pin', hoodPinGeo, matGem, false);
        hoodPin.position.set(0.088 * S, L.headH * 0.76, L.headRz * 0.92);
        hoodPin.rotation.set(-0.22, 0.35, -0.18);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else if (headgearStyle === 'feathered_cap') {
        const capGroup = makeGroup('feathered_cap_group');
        capGroup.position.set(0, L.headH * 0.78, -0.01 * S);
        capGroup.rotation.set(-0.18, 0.06, -0.14);

        const capCrownGeo = makeLatheProfile([
            [0, -0.01 * S], [L.headRx * 1.06, -0.01 * S], [L.headRx * 1.08, 0.045 * S],
            [L.headRx * 0.88, 0.115 * S], [L.headRx * 0.45, 0.165 * S], [0.025 * S, 0.195 * S], [0, 0.20 * S]
        ], 18, [1.0, 1.0, 1.18]);
        capGroup.add(markNamedPart(makeMesh('archer_cap_crown', capCrownGeo, matTunic)));
        capCrownGeo.dispose();

        const brimPts = [];
        for (let i = 0; i < 20; i++) {
            const ang = (i / 20) * Math.PI * 2;
            brimPts.push([Math.cos(ang) * L.headRx * 1.09, 0.015 * S + Math.cos(ang) * 0.012 * S, Math.sin(ang) * L.headRz * 1.24]);
        }
        const brimGeo = makeTaperedTube(brimPts, 0.022 * S, 24, 8, { closed: true });
        capGroup.add(makeMesh('archer_cap_brim', brimGeo, matDarkLeather));
        brimGeo.dispose();

        const capPinGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const capPin = makeMesh('archer_cap_pin', capPinGeo, matMetal, false);
        capPin.position.set(L.headRx * 1.06, 0.036 * S, 0.04 * S);
        capPin.rotation.y = Math.PI * 0.5;
        capGroup.add(capPin);
        capPinGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.24 * S, 0.048 * S, 0.008 * S, { segL: 6, ringPts: 6, droop: 0.035 * S, curveX: 0.022 * S, side: 'l', style: 'plume_phoenix' });
        const plumeMesh = markNamedPart(makeMesh('archer_cap_plume', plumeGeo, matPlume));
        plumeMesh.position.set(L.headRx * 1.04, 0.038 * S, 0.03 * S);
        plumeMesh.rotation.set(-2.35, 0.22, -0.25);
        capGroup.add(plumeMesh);
        plumeGeo.dispose();

        trunk.headPivot.add(capGroup);
    } else {
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const ang = (i / 20) * Math.PI * 2;
            bandPts.push([Math.cos(ang) * L.headRx * 1.04, 0, Math.sin(ang) * L.headRz * 1.04]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 24, 8, { closed: true, profile: 'strap' });
        const bandMesh = markNamedPart(makeMesh('archer_headband', bandGeo, matLeather));
        bandMesh.position.set(0, L.headH * 0.64, 0);
        bandMesh.rotation.x = -0.16;
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const circletGemGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        const circletGem = makeMesh('headband_gem', circletGemGeo, matGem, false);
        circletGem.position.set(0.082 * S, L.headH * 0.67, L.headRz * 0.96);
        circletGem.rotation.y = 0.36;
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.96, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matScarf));
        sleeveCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: side === 'l' ? 0.14 : 0.34,
            yEndFrac: 0.92,
            clearance: 0.014 * S,
            flareTop: side === 'l' ? 0.012 * S : 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const strapFracList = side === 'l' ? [0.34, 0.66] : [0.58];
        for (const [idx, frac] of strapFracList.entries()) {
            const cuffStrapGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: frac - 0.06, yEndFrac: frac + 0.06, clearance: 0.019 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`bracer_strap_${side}_${idx + 1}`, cuffStrapGeo, matMetal, false));
            cuffStrapGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const buildPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (buildPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / (0.128 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.65, 0.016 * S, 0.056 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal, false);
            pRim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pRim.rotation.z = -sgn * 0.36;
            pPivot.add(pRim);
            pRimGeo.dispose();
        }
    }

    let rightLegUpperBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLegUpperBone = leg.upperBone;

        const kneePadGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.032 * S, 0.012 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matLeather);
        kneePad.position.set(0, -0.02 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', frontAzRad: 0.44, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.55 + 0.018 * S)], [0, Math.PI, -0.22], {
        accepts: ['ammo_quiver']
    });
    if (rightLegUpperBone) {
        addSocket('thigh_holster_r', rightLegUpperBone, [-0.078 * S, -L.upperLegLen * 0.46, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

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
// Asset: infected_winged_harpy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Infected Winged Harpy: Vinyl-chibi bipedal harpy with articulated feathered/membrane wings,
// asymmetric blight spore mutations, sculpted taloned boots, and fanged jaw morphs.

export const meta = {
    id: 'infected_winged_harpy',
    name: 'Infected Winged Harpy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'foldable_wings'],
    sceneTags: ['character', 'harpy', 'monster', 'infected', 'winged', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blight_plume', options: ['blight_plume', 'crimson_rot', 'void_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        wingStyle: { type: 'select', group: 'structure', default: 'feathered_blight', options: ['feathered_blight', 'membrane_rot'] },
        corruptionTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blight Plume', values: { colorway: 'blight_plume', accentColor: '', buildWidth: 1.04, wingStyle: 'feathered_blight', corruptionTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Scourge', values: { colorway: 'blight_plume', accentColor: '', buildWidth: 0.88, wingStyle: 'feathered_blight', corruptionTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Matriarch', values: { colorway: 'crimson_rot', accentColor: '', buildWidth: 1.18, wingStyle: 'feathered_blight', corruptionTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Spore Night', values: { colorway: 'void_spore', accentColor: '#39FF14', buildWidth: 1.04, wingStyle: 'membrane_rot', corruptionTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rotwing Stalker', values: { colorway: 'crimson_rot', accentColor: '#FF3B6B', buildWidth: 0.94, wingStyle: 'membrane_rot', corruptionTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['blight_spore_staff', 'plague_talon_daggers', 'corrupted_nest_shrine', 'toxic_miasma_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage, makeSkinnedWingMembrane, makeFeatherGeo,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blight_plume', 'crimson_rot', 'void_spore'], 'blight_plume');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const wingStyle = pick(options.wingStyle, ['feathered_blight', 'membrane_rot'], 'feathered_blight');
    const corruptionTier = clampInt(options.corruptionTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, wingStyle, corruptionTier, nightMode, scale: S });

    const PALETTES = {
        blight_plume: { skin: '#B8C4B0', plumage: '#3B4A42', covert: '#5C6B50', membrane: '#4A5948', chitin: '#4A3932', bone: '#D6C8AE', metal: '#8E7B58', hair: '#2A3330', spore: '#8CFF2E' },
        crimson_rot: { skin: '#C9B3B0', plumage: '#4D242C', covert: '#7A353B', membrane: '#5E2730', chitin: '#3D2B2A', bone: '#DECBB7', metal: '#B08D57', hair: '#2E2228', spore: '#FF3B6B' },
        void_spore: { skin: '#ABAEC4', plumage: '#2C2942', covert: '#463F66', membrane: '#383059', chitin: '#2A2838', bone: '#C5C2D4', metal: '#8E99A8', hair: '#222233', spore: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.blight_plume;
    const sporeHex = resolveHex(accentColor, pal.spore);
    const isMembrane = wingStyle === 'membrane_rot';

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
        wingHubY: 0.33 * S,
        wingHubZ: -0.135 * S,
        wingScapulaHalfW: 0.088 * S * buildWidth,
        wingHumerusLen: 0.33 * S,
        wingRadiusLen: 0.37 * S,
        wingManusLen: 0.39 * S,
        corruptionTier,
        isMembrane: isMembrane ? 1 : 0
    });

    const matSkin = makeMat('mat_harpy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matPlumage = makeMat('mat_harpy_plumage', 'cloth_accent', { color: pal.plumage, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_harpy_covert', 'primary_surface', { color: pal.covert, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matMembrane = makeMat('mat_harpy_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.72, metalness: 0.03, side: THREE.DoubleSide, microKind: 'hide_wrinkle' });
    const matChitin = makeMat('mat_harpy_chitin', 'secondary_trim', { color: pal.chitin, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone' });
    const matBone = makeMat('mat_harpy_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_harpy_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3 });
    const matHair = makeMat('mat_harpy_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSpore = makeMat('mat_harpy_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.12, metalness: 0.10,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matBlightSigil = makeCanvasDecal('mat_harpy_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = sporeHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = sporeHex;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * w * 0.18, cy + Math.sin(ang) * w * 0.18, w * 0.095, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2422';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blight_plume;
        const g = rHex(applied.accentColor, p.spore);
        if (matByName.mat_harpy_skin) matByName.mat_harpy_skin.color.set(p.skin);
        if (matByName.mat_harpy_plumage) matByName.mat_harpy_plumage.color.set(p.plumage);
        if (matByName.mat_harpy_covert) matByName.mat_harpy_covert.color.set(p.covert);
        if (matByName.mat_harpy_membrane) matByName.mat_harpy_membrane.color.set(p.membrane);
        if (matByName.mat_harpy_chitin) matByName.mat_harpy_chitin.color.set(p.chitin);
        if (matByName.mat_harpy_bone) matByName.mat_harpy_bone.color.set(p.bone);
        if (matByName.mat_harpy_metal) matByName.mat_harpy_metal.color.set(p.metal);
        if (matByName.mat_harpy_hair) matByName.mat_harpy_hair.color.set(p.hair);
        if (matByName.mat_harpy_spore) {
            matByName.mat_harpy_spore.color.set(g);
            setDayEmissive(matByName.mat_harpy_spore, g, 0.28);
            setNightEmissive(matByName.mat_harpy_spore, g, 1.4);
        }
        if (matByName.mat_harpy_sigil) {
            setDayEmissive(matByName.mat_harpy_sigil, g, 0.22);
            setNightEmissive(matByName.mat_harpy_sigil, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPlumage);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.26;
        const skirtFGeo = makeFeatherGeo(0.16 * S, 0.068 * S, 0.012 * S, { droop: 0.02 * S, side: i % 2 === 0 ? 'l' : 'r' });
        const skirtF = makeMesh(`hip_plume_${i + 1}`, skirtFGeo, i % 2 === 0 ? matPlumage : matCovert);
        skirtF.position.set(Math.sin(ang) * pelvisW * 0.44, 0.045 * S, Math.cos(ang) * Math.max(hipSlice.rz, 0.095 * S) * 0.92);
        skirtF.rotation.set(Math.PI * 0.44, ang, 0);
        trunk.hipsPivot.add(skirtF);
        skirtFGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('harpy_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('harpy_plumage_corset', tunicGeo, matCovert)));
    tunicGeo.dispose();

    const bonePlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.88, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const bonePlate = markNamedPart(makeMesh('harpy_sternum_plate', bonePlateGeo, matBone));
    bonePlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bonePlate);
    bonePlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('harpy_belt', beltGeo, matChitin));
    beltGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('harpy_asymmetric_strap', strapGeo, matChitin)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.32, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('harpy_spore_pouch_r', pouchGeo, matChitin);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -1.25, 0.14);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.012 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });
    const coreRingGeo = makeLatheProfile([[0, -0.008 * S], [0.038 * S, -0.008 * S], [0.044 * S, 0], [0.038 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const coreRing = makeMesh('blight_core_bezel', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();
    const coreCrystal = makeMesh('blight_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), matSpore, false);
    coreCrystal.position.set(0, 0, 0.010 * S);
    corePivot.add(coreCrystal);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.006 * S);
    const buckleMesh = makeMesh('harpy_belt_clasp', makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.052 * S, 0], [0.088 * S, 0.008 * S], [0.098 * S, 0.028 * S], [0.084 * S, 0.052 * S], [0.054 * S, 0.046 * S]
    ], 14);
    const collarMesh = makeMesh('harpy_neck_ruff', collarGeo, matPlumage);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('harpy_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: sporeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matChitin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'tusked_jaw'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPt = evalVinylHeadPoint(L.headH, sgn * 86, 8, -0.010 * S);
        const earPlumeGeo = makeFeatherGeo(0.18 * S, 0.052 * S, 0.014 * S, { droop: 0.022 * S, curveX: sgn * 0.025 * S, side: tag });
        const earPlume = makeMesh(`harpy_ear_plume_${tag}`, earPlumeGeo, matCovert);
        earPlume.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
        earPlume.rotation.set(-0.36, Math.PI + sgn * 0.48, sgn * 0.25);
        trunk.headPivot.add(earPlume);
        earPlumeGeo.dispose();

        const hornLenScale = sgn > 0 ? (0.85 + corruptionTier * 0.18) : (0.58 + corruptionTier * 0.12);
        const hornBase = evalVinylHeadPoint(L.headH, sgn * 36, 56, -0.012 * S);
        const hornPts = [
            [hornBase[0], hornBase[1] + L.headH * 0.46, hornBase[2]],
            [hornBase[0] + sgn * 0.055 * S * hornLenScale, hornBase[1] + L.headH * 0.46 + 0.075 * S * hornLenScale, hornBase[2] - 0.045 * S * hornLenScale],
            [hornBase[0] + sgn * 0.088 * S * hornLenScale, hornBase[1] + L.headH * 0.46 + 0.135 * S * hornLenScale, hornBase[2] - 0.115 * S * hornLenScale]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.024 * S, 0.015 * S, 0.005 * S], 10, 8);
        trunk.headPivot.add(markNamedPart(makeMesh(`harpy_horn_${tag}`, hornGeo, matBone)));
        hornGeo.dispose();
    }

    if (corruptionTier >= 2) {
        const crownSporePt = evalVinylHeadPoint(L.headH, -38, 60, 0.004 * S);
        const crownSporeGeo = makeSmoothBlob(0.032 * S, { scaleX: 1.1, scaleY: 0.85, scaleZ: 1.0, amp: 0.12, seed: 17 });
        const crownSpore = makeMesh('head_blight_pustule_r', crownSporeGeo, matSpore, false);
        crownSpore.position.set(crownSporePt[0], crownSporePt[1] + L.headH * 0.46, crownSporePt[2]);
        trunk.headPivot.add(crownSpore);
        crownSporeGeo.dispose();
    }

    const wingHubBone = markNamedPart(makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.wingHubY), L.wingHubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));
    const hubPlateGeo = makeRoundedBox(0.18 * S, 0.20 * S, 0.054 * S, 0.016 * S, 2, 2.5);
    const hubPlate = markNamedPart(makeMesh('wing_dorsal_hub', hubPlateGeo, matChitin));
    wingHubBone.add(hubPlate);
    hubPlateGeo.dispose();
    mountSurfaceDecal('dorsal_blight_sigil', hubPlate, matBlightSigil, [0.11 * S, 0.11 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    const pustuleCount = corruptionTier + 2;
    for (let i = 0; i < pustuleCount; i++) {
        const rPustule = (0.018 + (i % 3) * 0.007) * S;
        const pGeo = makeSmoothBlob(rPustule, { amp: 0.14, freq: 2.2, seed: 40 + i * 7 });
        const pMesh = makeMesh(`dorsal_spore_node_${i + 1}`, pGeo, matSpore, false);
        const px = ((i % 2 === 0 ? 1 : -1) * (0.035 + i * 0.012) + (rand() - 0.5) * 0.014) * S;
        const py = (-0.055 + i * 0.028) * S;
        pMesh.position.set(px, py, -0.022 * S);
        wingHubBone.add(pMesh);
        pGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back',
            wingType: isMembrane ? 'bat_dragon' : 'avian',
            scale: S,
            scapulaHalfW: L.wingScapulaHalfW,
            humerusLength: L.wingHumerusLen,
            radiusLength: L.wingRadiusLen,
            manusLength: L.wingManusLen,
            foldAmount: 0.06
        });
        const sgn = chain.sgn;

        const shCapGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.062 * S, 0.016 * S, 2, 2.5);
        const shCap = makeMesh(`wing_shoulder_cap_${side}`, shCapGeo, matChitin);
        shCap.position.set(sgn * 0.024 * S, 0.018 * S, 0);
        chain.shoulderHost.add(shCap);
        shCapGeo.dispose();

        const elKnuckleGeo = makeRoundedBox(0.054 * S, 0.054 * S, 0.050 * S, 0.014 * S, 2, 2.5);
        chain.elbowHost.add(makeMesh(`wing_elbow_knuckle_${side}`, elKnuckleGeo, matBone));
        elKnuckleGeo.dispose();

        const wrKnuckleGeo = makeRoundedBox(0.046 * S, 0.046 * S, 0.044 * S, 0.012 * S, 2, 2.5);
        const wrSpurGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.038 * S, 0.085 * S, 0.035 * S]], [0.014 * S, 0.004 * S], 8, 6);
        chain.wristHost.add(makeMesh(`wing_wrist_knuckle_${side}`, wrKnuckleGeo, matBone));
        chain.wristHost.add(makeMesh(`wing_wrist_claw_${side}`, wrSpurGeo, matBone));
        wrKnuckleGeo.dispose();
        wrSpurGeo.dispose();

        if (isMembrane) {
            const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.026 * S, 0.020 * S], 10, 8);
            const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.020 * S, 0.015 * S], 10, 8);
            const manGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.015 * S, 0.006 * S], 10, 8);
            chain.shoulderHost.add(makeMesh(`wing_humerus_${side}`, humGeo, matChitin));
            chain.elbowHost.add(makeMesh(`wing_radius_${side}`, radGeo, matChitin));
            chain.wristHost.add(makeMesh(`wing_manus_${side}`, manGeo, matChitin));
            humGeo.dispose();
            radGeo.dispose();
            manGeo.dispose();

            let fIdx = 0;
            for (const spar of chain.fingerSparsInWrist) {
                if (spar.isLeadingEdge) continue;
                fIdx++;
                const ribGeo = makeTaperedTube([spar.start, spar.end], [0.011 * S, 0.004 * S], 8, 6);
                chain.wristHost.add(makeMesh(`wing_finger_rib_${fIdx}_${side}`, ribGeo, matBone));
                ribGeo.dispose();
            }
            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
                scallopDepth: 0.24, camber: 0.036, billow: 0.024, curvesInRootBoneSpace: true, receiveShadow: false
            });
        } else {
            buildAvianWingPlumage(chain, {
                primary: matPlumage,
                covert: matCovert,
                tip: matSpore,
                frame: matChitin
            }, {
                scale: S,
                style: 'avian_organic',
                scapularCount: 3,
                secondaryCount: 6,
                primaryCount: 6
            });
        }

        if (corruptionTier >= 2) {
            const wSporeGeo = makeSmoothBlob(0.024 * S, { amp: 0.14, seed: side === 'l' ? 81 : 93 });
            const wSpore = makeMesh(`wing_blight_blister_${side}`, wSporeGeo, matSpore, false);
            wSpore.position.set(sgn * 0.018 * S, 0.026 * S, -0.016 * S);
            chain.elbowHost.add(wSpore);
            wSporeGeo.dispose();
        }

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.wingRadiusLen * 0.62, 0.26 * S, 0.08 * S], layer: 'character'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matChitin));
        bracerGeo.dispose();

        const shackleGeo = makeLatheProfile([[0.048 * S, 0], [0.062 * S, 0.004 * S], [0.062 * S, 0.024 * S], [0.048 * S, 0.028 * S]], 12);
        const shackleMesh = makeMesh(`wrist_shackle_${side}`, shackleGeo, matMetal);
        shackleMesh.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(shackleMesh);
        shackleGeo.dispose();

        if (corruptionTier >= 3) {
            const spurGeo = makeTaperedTube([[0, -L.lowerArmLen * 0.35, -0.036 * S], [sgn * 0.032 * S, -L.lowerArmLen * 0.20, -0.095 * S]], [0.014 * S, 0.004 * S], 8, 6);
            arm.lowerAttachFrame.add(makeMesh(`forearm_bone_spur_${side}`, spurGeo, matBone));
            spurGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matChitin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (corruptionTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + corruptionTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBone);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                const asymSporeGeo = makeSmoothBlob(0.034 * S, { scaleX: 1.15, scaleY: 0.9, scaleZ: 1.05, amp: 0.15, seed: 55 });
                const asymSpore = makeMesh('pauldron_blight_cluster_l', asymSporeGeo, matSpore, false);
                asymSpore.position.set(pW * 0.36, 0.052 * S, 0.012 * S);
                pPivot.add(asymSpore);
                asymSporeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPlumage, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_chitin_${side}`, greaveGeo, matChitin));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const boot = buildStylizedBoot(side, bootHost, { leather: matChitin, sole: matBone, hardware: matMetal }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });
        if (boot) {
            for (let t = -1; t <= 1; t++) {
                const tx = t * 0.032 * S;
                const clawPts = [
                    [tx, 0.022 * S, 0.095 * S],
                    [tx * 1.18, 0.028 * S, 0.145 * S],
                    [tx * 1.28, 0.006 * S, 0.178 * S]
                ];
                const clawGeo = makeTaperedTube(clawPts, [0.014 * S, 0.009 * S, 0.003 * S], 8, 6);
                boot.group.add(makeMesh(`talon_claw_${side}_${t + 2}`, clawGeo, matBone));
                clawGeo.dispose();
            }
            const dewGeo = makeTaperedTube([[0, 0.036 * S, -0.052 * S], [0, 0.024 * S, -0.105 * S]], [0.011 * S, 0.003 * S], 6, 6);
            boot.group.add(makeMesh(`talon_dewclaw_${side}`, dewGeo, matBone));
            dewGeo.dispose();
        }
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -0.105 * S], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-30, 30] }
    });
    const tailRig = makeSkinnedTube('harpy_tail_plume', [
        [0, 0, 0.02 * S], [0, -0.04 * S, -0.12 * S], [0, -0.12 * S, -0.24 * S]
    ], [0.034 * S, 0.024 * S, 0.014 * S], matPlumage, { boneCount: 2, bonePrefix: 'tail', parent: tailPivot, pinRoot: true });
    for (let tf = -1; tf <= 1; tf++) {
        const tfGeo = makeFeatherGeo(0.22 * S, 0.064 * S, 0.012 * S, { droop: 0.026 * S, side: tf >= 0 ? 'l' : 'r' });
        const tfMesh = makeMesh(`tail_fan_feather_${tf + 2}`, tfGeo, tf === 0 ? matCovert : matPlumage);
        tfMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
        tfMesh.rotation.set(0.22, Math.PI + tf * 0.34, tf * 0.10);
        tailRig.tipBone.add(tfMesh);
        tfGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: corruptionTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(animGroup, { name: 'col_harpy_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            wingSpan: Number(((L.wingScapulaHalfW + L.wingHumerusLen + L.wingRadiusLen + L.wingManusLen) * 2).toFixed(4))
        }
    });
}
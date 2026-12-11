// Asset: wendigo | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: Stag-skull vinyl head, branching antlers, articulated jaw/ears, exposed ribcage, spirit core, clawed mittens, hooved boots.

export const meta = {
    id: 'wendigo',
    name: 'Wendigo',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'wendigo', 'cryptid', 'forest_spirit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_hollow', options: ['frost_hollow', 'ember_blight', 'moss_ancient'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.18, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'broken_rack', 'totem_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Hollow', values: { colorway: 'frost_hollow', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Starved Stalker', values: { colorway: 'moss_ancient', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'broken_rack', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Blight', values: { colorway: 'ember_blight', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'totem_horns', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit Hunt', values: { colorway: 'frost_hollow', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'totem_horns', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Scarred Warden', values: { colorway: 'moss_ancient', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'broken_rack', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bone_ritual_staff', 'cursed_antler_totem', 'frost_pine_shrine', 'forest_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal, makeSkinnedTube, makeSkinnedLimb, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_hollow', 'ember_blight', 'moss_ancient'], 'frost_hollow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'broken_rack', 'totem_horns'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frost_hollow: { hide: '#3A414C', bone: '#EAE2D2', pelt: '#272E38', leather: '#5A3A22', metal: '#C6994E', claw: '#20242C', spirit: '#00E5FF' },
        ember_blight: { hide: '#423332', bone: '#E2D4C0', pelt: '#2E1F1E', leather: '#4D2F20', metal: '#CC7E3B', claw: '#241B1C', spirit: '#FF6A2B' },
        moss_ancient: { hide: '#344238', bone: '#DCE0CB', pelt: '#233126', leather: '#4C3C26', metal: '#98A482', claw: '#1D241E', spirit: '#45E67A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frost_hollow;
    const spiritHex = resolveHex(accentColor, pal.spirit);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.69 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.325 * S, lowerLegLen: 0.325 * S, soleH: 0.044 * S
    });

    const matHide = makeMat('mat_wendigo_hide', 'organic_skin', { color: pal.hide, roughness: 0.72, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matBone = makeMat('mat_wendigo_bone', 'primary_surface', { color: pal.bone, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoBottom: 0.76 });
    const matPelt = makeMat('mat_wendigo_pelt', 'cloth_accent', { color: pal.pelt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wendigo_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHardware = makeMat('mat_wendigo_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matClaw = makeMat('mat_wendigo_claw', 'stone_mineral', { color: pal.claw, roughness: 0.36, metalness: 0.08 });
    const matSpirit = makeMat('mat_wendigo_spirit', 'emissive_core', {
        color: spiritHex, roughness: 0.12, metalness: 0.10,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.28, nightEmissive: spiritHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBrowRune = makeCanvasDecal('mat_wendigo_brow_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2820';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.50, h * 0.82);
        ctx.moveTo(w * 0.32, h * 0.34);
        ctx.lineTo(w * 0.50, h * 0.50);
        ctx.lineTo(w * 0.68, h * 0.34);
        ctx.moveTo(w * 0.36, h * 0.64);
        ctx.lineTo(w * 0.50, h * 0.54);
        ctx.lineTo(w * 0.64, h * 0.64);
        ctx.stroke();
        ctx.fillStyle = spiritHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.32, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.04, nightEmissive: spiritHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_hollow;
        const g = rHex(applied.accentColor, p.spirit);
        if (matByName.mat_wendigo_hide) matByName.mat_wendigo_hide.color.set(p.hide);
        if (matByName.mat_wendigo_bone) matByName.mat_wendigo_bone.color.set(p.bone);
        if (matByName.mat_wendigo_pelt) matByName.mat_wendigo_pelt.color.set(p.pelt);
        if (matByName.mat_wendigo_leather) matByName.mat_wendigo_leather.color.set(p.leather);
        if (matByName.mat_wendigo_hardware) matByName.mat_wendigo_hardware.color.set(p.metal);
        if (matByName.mat_wendigo_claw) matByName.mat_wendigo_claw.color.set(p.claw);
        if (matByName.mat_wendigo_spirit) {
            matByName.mat_wendigo_spirit.color.set(g);
            setDayEmissive(matByName.mat_wendigo_spirit, g, 0.28);
            setNightEmissive(matByName.mat_wendigo_spirit, g, 1.45);
        }
        if (matByName.mat_wendigo_brow_rune) {
            setNightEmissive(matByName.mat_wendigo_brow_rune, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.80 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPelt);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matHide));
    trunk.torsoPivot.add(torsoMesh);

    const loinGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.44, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wendigo_loin_pelt', loinGeo, matPelt)));
    loinGeo.dispose();

    // Sculpted Exposed Ribcage & Sternum Spirit Core
    const ribHeights = [0.54, 0.68, 0.82];
    for (const [idx, yFrac] of ribHeights.entries()) {
        const ribY = L.torsoH * yFrac;
        const ribH = 0.036 * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - ribH * 0.5, ribY + ribH * 0.5, { isTrimBand: true, clearance: 0.008 * S, thickness: 0.015 * S });
        const ribMesh = markNamedPart(makeMesh(`wendigo_rib_${idx}`, ribGeo, matBone));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.68, 0, 0.014 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.175 * S, 0.028 * S, 0.010 * S, 2, 2.4, 1.08), 0.10);
    const sternumMesh = markNamedPart(makeMesh('wendigo_sternum', sternumGeo, matBone));
    sternumMesh.position.set(sternumPos[0], trunk.toUpperTorsoY(sternumPos[1]), sternumPos[2]);
    trunk.upperTorsoHost.add(sternumMesh);
    sternumGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [sternumPos[0], trunk.toUpperTorsoY(sternumPos[1] + 0.012 * S), sternumPos[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const rCore = 0.024 * S;
    const coreGeo = makeLatheProfile([[0, -rCore * 1.25], [rCore, 0], [0, rCore * 1.25]], 8);
    corePivot.add(markNamedPart(makeMesh('wendigo_spirit_core', coreGeo, matSpirit, false)));
    coreGeo.dispose();

    // Belt, Buckle & Asymmetric Totem Pouch
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('wendigo_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('wendigo_belt_buckle', buckleGeo, matHardware);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('wendigo_totem_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -0.35, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchCharmGeo = makeLatheProfile([[0, -0.022 * S], [0.016 * S, 0], [0, 0.022 * S]], 8);
    const pouchCharm = makeMesh('wendigo_pouch_charm', pouchCharmGeo, matBone);
    pouchCharm.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.052 * S, pouchPos[2] + 0.014 * S);
    trunk.torsoPivot.add(pouchCharm);
    pouchCharmGeo.dispose();

    // Asymmetric Diagonal Sinew Bandolier + Bone Talismans
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.115 * S * buildWidth, L.torsoH * 0.90, 0.03 * S],
        [-0.135 * S * buildWidth, 0.10 * S, 0.03 * S],
        { inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('wendigo_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const rBead = 0.015 * S;
    for (const [bIdx, bAng] of [0.28, -0.22].entries()) {
        const bY = L.torsoH * (0.74 - bIdx * 0.24);
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, bAng, 0.016 * S);
        const beadGeo = makeLatheProfile([[0, -rBead * 1.1], [rBead, 0], [0, rBead * 1.1]], 10);
        const bead = makeMesh(`wendigo_bandolier_bead_${bIdx}`, beadGeo, bIdx === 0 ? matHardware : matBone);
        bead.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bead);
        beadGeo.dispose();
    }

    // Back-View Focal Anchor: Dorsal Bone Vertebrae + Skinned Ragged Fur Tail
    for (let v = 0; v < 4; v++) {
        const vY = L.torsoH * (0.34 + v * 0.18);
        const vPos = torsoSpec.evalSurfaceAt(vY, Math.PI, 0.008 * S);
        const vScale = 1.0 - Math.abs(v - 1.5) * 0.12;
        const vertGeo = makeLatheProfile([[0, 0], [0.022 * S * vScale, 0.010 * S], [0.007 * S * vScale, 0.056 * S], [0, 0.064 * S]], 8);
        const vertMesh = makeMesh(`wendigo_spine_${v}`, vertGeo, matBone);
        vertMesh.position.set(vPos[0], trunk.toUpperTorsoY(vPos[1]), vPos[2]);
        vertMesh.rotation.set(-Math.PI * 0.42, 0, 0);
        trunk.upperTorsoHost.add(vertMesh);
        vertGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -(L.torsoD * 0.44)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-35, 35], z: [-25, 25] }
    });
    const tailRig = makeSkinnedTube('wendigo_tail', [
        [0, 0, 0.02 * S],
        [0, -0.05 * S, -0.10 * S],
        [0, -0.14 * S, -0.22 * S],
        [0, -0.19 * S, -0.34 * S]
    ], [0.036 * S, 0.030 * S, 0.022 * S, 0.009 * S], matPelt, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8
    });
    for (const [tIdx, bNode] of tailRig.bones.entries()) {
        if (tIdx > 0) {
            registerJoint(bNode, {
                role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-20, 30], y: [-30, 30], z: [-20, 20] }
            });
        }
    }

    // Neck Bridge & Shaggy Pelt Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matHide);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.095 * S * buildWidth;
    const ruffGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.18, 0.008 * S], [rCollar * 1.24, 0.042 * S],
        [rCollar * 0.92, 0.072 * S], [0.064 * S, 0.076 * S], [0, 0.070 * S]
    ], 16, [1.06, 1.0, 0.96]);
    const ruffMesh = markNamedPart(makeMesh('wendigo_fur_ruff', ruffGeo, matPelt));
    ruffMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(ruffMesh);
    ruffGeo.dispose();

    // Stag-Skull Vinyl Head, Eyes, Brow Rune & Facial Morphs
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const socketGeo = makeLatheProfile([[0, -0.008 * S], [rEye * 1.32, 0], [0, 0.008 * S]], 12);
        const socketRing = makeMesh(`eye_socket_${tag}`, socketGeo, matClaw);
        socketRing.rotation.x = Math.PI * 0.5;
        snapToSurface(socketRing, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.34 });
        socketGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: spiritHex, scleraColor: '#1B1F28',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    mountSurfaceDecal('decal_brow_rune', headMesh, matBrowRune, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.072 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone, nose: matClaw, lip: matClaw, teeth: matBone }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: spiritHex
    });

    // Rear Nape Mane Tufts (Back of Skull: azimuthDeg = 180, never front face)
    for (const [mIdx, azDeg] of [180, 152, -152].entries()) {
        const pRoot = evalVinylHeadPoint(L.headH, azDeg, 36, -0.012 * S);
        const pMid = evalVinylHeadPoint(L.headH, azDeg, 12, 0.036 * S);
        const pTip = evalVinylHeadPoint(L.headH, azDeg, -18, 0.052 * S);
        const maneGeo = makeTaperedTube([
            [pRoot[0], pRoot[1] + headCenterY, pRoot[2]],
            [pMid[0], pMid[1] + headCenterY, pMid[2]],
            [pTip[0], pTip[1] + headCenterY, pTip[2]]
        ], [0.034 * S, 0.026 * S, 0.006 * S], 8, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh(`wendigo_nape_mane_${mIdx}`, maneGeo, matPelt));
        maneGeo.dispose();
    }

    // Articulated Stag Ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 84, 18, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + headCenterY, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: side === 'l' ? { z: [-18, 22], y: [-15, 15] } : { z: [-22, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.068 * S, 0.028 * S, -0.018 * S],
            [sgn * 0.132 * S, 0.056 * S, -0.036 * S]
        ], [0.026 * S, 0.022 * S, 0.005 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`wendigo_ear_${side}`, earGeo, matHide)));
        earGeo.dispose();
    }

    // Towering Branching Antlers (Structure-Driven by headgearStyle)
    const rBeam = 0.022 * S;
    const rTine = 0.014 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isBrokenRight = headgearStyle === 'broken_rack' && side === 'r';
        const isTotem = headgearStyle === 'totem_horns';
        const wideMul = isTotem ? 1.18 : 1.0;
        const basePt = evalVinylHeadPoint(L.headH, sgn * 32, 60, -0.016 * S);
        const bx = basePt[0];
        const by = basePt[1] + headCenterY;
        const bz = basePt[2];

        const mainPts = isBrokenRight ? [
            [bx, by, bz],
            [bx + sgn * 0.055 * S, by + 0.095 * S, bz - 0.018 * S],
            [bx + sgn * 0.112 * S, by + 0.165 * S, bz - 0.008 * S]
        ] : [
            [bx, by, bz],
            [bx + sgn * 0.068 * S * wideMul, by + 0.105 * S, bz - 0.022 * S],
            [bx + sgn * 0.168 * S * wideMul, by + 0.215 * S, bz - 0.010 * S],
            [bx + sgn * 0.218 * S * wideMul, by + 0.345 * S, bz + 0.032 * S]
        ];
        const mainRadii = isBrokenRight ? [rBeam, rBeam * 0.80, rBeam * 0.56] : [rBeam, rBeam * 0.84, rBeam * 0.62, rBeam * 0.24];
        const beamGeo = makeTaperedTube(mainPts, mainRadii, 12, 8);
        trunk.headPivot.add(markNamedPart(makeMesh(`antler_main_${side}`, beamGeo, matBone)));
        beamGeo.dispose();

        // Brow tine
        const browGeo = makeTaperedTube([
            mainPts[1],
            [mainPts[1][0] + sgn * 0.032 * S, mainPts[1][1] + 0.048 * S, mainPts[1][2] + 0.056 * S],
            [mainPts[1][0] + sgn * 0.026 * S, mainPts[1][1] + 0.098 * S, mainPts[1][2] + 0.088 * S]
        ], [rTine, rTine * 0.72, rTine * 0.22], 8, 6);
        trunk.headPivot.add(makeMesh(`antler_brow_${side}`, browGeo, matBone));
        browGeo.dispose();

        if (!isBrokenRight) {
            // Mid royal tine
            const midGeo = makeTaperedTube([
                mainPts[2],
                [mainPts[2][0] + sgn * 0.022 * S, mainPts[2][1] + 0.072 * S, mainPts[2][2] + 0.048 * S],
                [mainPts[2][0] - sgn * 0.012 * S, mainPts[2][1] + 0.142 * S, mainPts[2][2] + 0.072 * S]
            ], [rTine * 0.92, rTine * 0.62, rTine * 0.20], 8, 6);
            trunk.headPivot.add(makeMesh(`antler_mid_${side}`, midGeo, matBone));
            midGeo.dispose();

            // Outer rear tine
            const rearGeo = makeTaperedTube([
                mainPts[2],
                [mainPts[2][0] + sgn * 0.066 * S, mainPts[2][1] + 0.068 * S, mainPts[2][2] - 0.045 * S],
                [mainPts[2][0] + sgn * 0.096 * S, mainPts[2][1] + 0.132 * S, mainPts[2][2] - 0.062 * S]
            ], [rTine * 0.85, rTine * 0.56, rTine * 0.18], 8, 6);
            trunk.headPivot.add(makeMesh(`antler_rear_${side}`, rearGeo, matBone));
            rearGeo.dispose();
        } else {
            // Leather binding collar on scarred broken antler
            const bandGeo = makeLatheProfile([[0, -0.016 * S], [rBeam * 0.96, -0.014 * S], [rBeam * 0.96, 0.014 * S], [0, 0.016 * S]], 10);
            const bandMesh = makeMesh('antler_scar_wrap_r', bandGeo, matLeather);
            bandMesh.position.set(mainPts[2][0], mainPts[2][1], mainPts[2][2]);
            bandMesh.rotation.z = 0.52;
            trunk.headPivot.add(bandMesh);
            bandGeo.dispose();
        }

        // Hanging Spirit Talismans for totem_horns, or asymmetric wrap for antler_crown
        if (isTotem) {
            const hangPt = mainPts[2];
            const cordGeo = makeTaperedTube([
                hangPt,
                [hangPt[0], hangPt[1] - 0.058 * S, hangPt[2]]
            ], [0.005 * S, 0.004 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`antler_cord_${side}`, cordGeo, matLeather));
            cordGeo.dispose();

            const charmGeo = makeLatheProfile([[0, -0.022 * S], [0.015 * S, 0], [0, 0.022 * S]], 8);
            const charmMesh = makeMesh(`antler_talisman_${side}`, charmGeo, matSpirit, false);
            charmMesh.position.set(hangPt[0], hangPt[1] - 0.072 * S, hangPt[2]);
            trunk.headPivot.add(charmMesh);
            charmGeo.dispose();
        } else if (headgearStyle === 'antler_crown' && side === 'l') {
            const wrapGeo = makeLatheProfile([[0, -0.018 * S], [rBeam * 1.12, -0.014 * S], [rBeam * 1.12, 0.014 * S], [0, 0.018 * S]], 10);
            const wrapMesh = makeMesh('antler_sinew_wrap_l', wrapGeo, matHardware);
            wrapMesh.position.set(mainPts[1][0], mainPts[1][1], mainPts[1][2]);
            wrapMesh.rotation.z = -0.58;
            trunk.headPivot.add(wrapMesh);
            wrapGeo.dispose();
        }
    }

    // Skinned Arms, Forearm Wraps, Elbow Spurs, Clawed Mitten Hands & Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHide, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const spurGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.010 * S], [0, 0.058 * S]], 8);
        const spurMesh = makeMesh(`elbow_spur_${side}`, spurGeo, matBone);
        spurMesh.position.set(sgn * 0.022 * S, -0.024 * S, -0.036 * S);
        spurMesh.rotation.set(-Math.PI * 0.58, 0, -sgn * 0.25);
        arm.lowerAttachFrame.add(spurMesh);
        spurGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHide, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        for (const [cIdx, cOffX] of [-0.018 * S, 0, 0.018 * S].entries()) {
            const clawGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0.008 * S], [0, 0.044 * S]], 6);
            const clawMesh = makeMesh(`hand_claw_${side}_${cIdx}`, clawGeo, matClaw);
            clawMesh.position.set(mitten.gripLocalPos[0] + cOffX, mitten.gripLocalPos[1] - 0.028 * S, mitten.gripLocalPos[2] + 0.014 * S);
            clawMesh.rotation.set(Math.PI + 0.22, 0, 0);
            mitten.host.add(clawMesh);
            clawGeo.dispose();
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPelt));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const [sIdx, zOff] of [-0.030 * S, 0.026 * S].entries()) {
                    const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.012 * S], [0, 0.082 * S]], 8);
                    const spikeMesh = makeMesh(`pauldron_spike_${side}_${sIdx}`, spikeGeo, matBone);
                    spikeMesh.position.set(sgn * (pW * 0.42), 0.044 * S, zOff);
                    spikeMesh.rotation.set((sIdx === 0 ? -0.22 : 0.18) + (rand() - 0.5) * 0.06, 0, -sgn * 0.62);
                    pPivot.add(spikeMesh);
                    spikeGeo.dispose();
                }
            }
        }
    }

    // Skinned Legs, Shin Wraps, Knee Bones & Hooved Forest Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matHide, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matLeather));
        shinWrapGeo.dispose();

        const kneeGeo = makeRoundedBox(0.054 * S, 0.058 * S, 0.028 * S, 0.012 * S, 2, 2.3);
        const kneeMesh = makeMesh(`knee_bone_${side}`, kneeGeo, matBone);
        kneeMesh.position.set(0, -0.022 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matClaw, hardware: matBone }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Standard + Role-Specific Sockets & Colliders
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? -0.015 * S : headCenterY - 0.06 * S, 0.16 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_wendigo_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({ name: 'col_wendigo_head', type: 'sphere', parentNode: trunk.headPivot, center: [0, headCenterY + 0.08 * S, 0], radius: 0.24 * S, layer: 'character' });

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
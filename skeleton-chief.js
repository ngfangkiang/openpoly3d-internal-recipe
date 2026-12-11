// Asset: skeleton_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Undead Warlord — Ribcage Cuirass, Articulated Jaw, Soul Core, Horned Crown / War Helm & Skinned Cape
export const meta = {
    id: 'skeleton_chief',
    name: 'Skeleton Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'chief', 'undead', 'boss', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_crypt', options: ['ancient_crypt', 'blood_warlord', 'frost_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crown', options: ['horned_crown', 'war_helm', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Chieftain', values: { colorway: 'ancient_crypt', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bone Raider', values: { colorway: 'ancient_crypt', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'blood_warlord', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Lich', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Iron Cryptguard', values: { colorway: 'blood_warlord', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bone_cleaver_greataxe', 'crypt_kite_shield', 'dungeon_skull_brazier', 'undead_bone_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_crypt', 'blood_warlord', 'frost_lich'], 'ancient_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_crown', 'war_helm', 'bare_skull'], 'horned_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_crypt: { bone: '#E6DCC8', cavity: '#242228', iron: '#3A414A', brass: '#D4A24C', cloth: '#9E2A3A', leather: '#4A3224', soul: '#2EE59D' },
        blood_warlord: { bone: '#DFD2BC', cavity: '#211D22', iron: '#2F333B', brass: '#D99B38', cloth: '#B8293D', leather: '#3B2620', soul: '#FF5A2C' },
        frost_lich: { bone: '#DCE6EE', cavity: '#1D232E', iron: '#465466', brass: '#B4C2D0', cloth: '#344A82', leather: '#2D3542', soul: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_crypt;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.03, microKind: 'horn_bone' });
    const matCavity = makeMat('mat_skel_cavity', 'primary_surface', { color: pal.cavity, roughness: 0.88, metalness: 0.02 });
    const matIron = makeMat('mat_skel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32 });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_skel_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = '#242228';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath(); ctx.arc(cx, cy - r * 0.12, r * 0.44, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(cx - r * 0.24, cy + r * 0.14, r * 0.48, r * 0.28);
        ctx.fillStyle = soulHex;
        ctx.beginPath(); ctx.arc(cx - r * 0.17, cy - r * 0.12, r * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + r * 0.17, cy - r * 0.12, r * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#242228';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.02);
        ctx.lineTo(cx - r * 0.08, cy + r * 0.16);
        ctx.lineTo(cx + r * 0.08, cy + r * 0.16);
        ctx.closePath(); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_crypt;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_cavity) matByName.mat_skel_cavity.color.set(p.cavity);
        if (matByName.mat_skel_iron) matByName.mat_skel_iron.color.set(p.iron);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(g);
            setDayEmissive(matByName.mat_skel_soul, g, 0.35);
            setNightEmissive(matByName.mat_skel_soul, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.82);
    const frontTasset = makeMesh('chief_front_tasset', tassetGeo, matCloth);
    frontTasset.position.set(0, -0.02 * S, Math.max(hipSlice.rz, 0.10 * S) + 0.008 * S);
    trunk.hipsPivot.add(frontTasset);
    tassetGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('skel_torso_core', torsoSpec.makeTorsoGeo(), matCavity));
    trunk.torsoPivot.add(torsoMesh);

    const ribHeights = [0.21 * S, 0.28 * S, 0.35 * S];
    for (const [idx, rY] of ribHeights.entries()) {
        const ribGeo = makeConformedGarmentShell(torsoSpec, rY - 0.017 * S, rY + 0.017 * S, {
            isTrimBand: true, clearance: 0.008 * S, thickness: 0.013 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`rib_band_${idx + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0, 0.014 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.026 * S, 0.009 * S, 2, 2.4, 1.12), 0.10);
    const sternumMesh = markNamedPart(makeMesh('skel_sternum', sternumGeo, matBone));
    sternumMesh.position.set(sternumPos[0], trunk.toUpperTorsoY(sternumPos[1]), sternumPos[2]);
    trunk.upperTorsoHost.add(sternumMesh);
    sternumGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), sternumPos[2] + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreBezelGeo = makeLatheProfile([[0, -0.012 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0.006 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const coreBezel = makeMesh('soul_core_bezel', coreBezelGeo, matBrass);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.1);
    const coreGem = markNamedPart(makeMesh('soul_core_gem', coreGemGeo, matSoul, false));
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
        clearance: 0.015 * S, thickness: 0.015 * S, openFrontDeg: 118, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_war_vest', mantleGeo, matIron)));
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([[0, -0.012 * S], [0.044 * S, -0.012 * S], [0.046 * S, 0.008 * S], [0.038 * S, 0.014 * S], [0, 0.014 * S]], 16);
    const buckleMesh = markNamedPart(makeMesh('chief_belt_medallion', buckleGeo, matBrass));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    mountSurfaceDecal('chief_medallion_crest', buckleMesh, matCrestDecal, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.44, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('chief_relic_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = -Math.PI * 0.45;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.028 * S, 0.008 * S, 2, 2.4, 1.08), 0.10);
    const backPlate = markNamedPart(makeMesh('chief_back_harness', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const spY = L.torsoH * (0.24 + i * 0.18);
        const spPos = torsoSpec.evalOuterSurfaceAt(spY, Math.PI, 0.016 * S);
        const spGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.2);
        const spMesh = makeMesh(`dorsal_vertebra_${i + 1}`, spGeo, matBone);
        spMesh.position.set(0, trunk.toUpperTorsoY(spY), spPos[2] - 0.004 * S);
        trunk.upperTorsoHost.add(spMesh);
        spGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.12 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.056 * S, -0.022 * S], [0.096 * S, -0.018 * S], [0.104 * S, 0.008 * S],
        [0.088 * S, 0.024 * S], [0.058 * S, 0.018 * S]
    ], 16);
    const neckCollar = markNamedPart(makeMesh('chief_gorget_collar', collarGeo, matBrass));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('skel_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: soulHex, scleraColor: pal.cavity,
            pupilShape: 'slit', highlightStyle: 'single', showLash: false,
            showEyelid: true, eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.006 * S);
        const browGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.028 * S, 0.009 * S, 2, 2.3);
        const browMesh = makeMesh(`skull_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBone);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0.12, sgn * 0.24, -sgn * 0.20);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 42, -16, 0.004 * S);
        const cheekGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.036 * S, 0.012 * S, 2, 2.2);
        const cheekMesh = makeMesh(`skull_cheekbone_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.y = sgn * 0.55;
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matCavity, lip: matCavity, oralCavity: matCavity, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'tusked_jaw'
    });

    if (headgearStyle === 'horned_crown') {
        const crownBandGeo = makeLatheProfile([
            [L.headRx * 0.90, 0], [L.headRx * 1.03, 0], [L.headRx * 1.06, 0.044 * S],
            [L.headRx * 0.98, 0.056 * S], [L.headRx * 0.88, 0.044 * S]
        ], 20, [1.0, 1.0, L.headRz / L.headRx]);
        const crownBand = markNamedPart(makeMesh('chief_crown_band', crownBandGeo, matBrass));
        crownBand.position.set(0, L.headH * 0.72, -0.004 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const prongShape = [[-0.022 * S, 0], [0.022 * S, 0], [0.009 * S, 0.088 * S], [-0.009 * S, 0.088 * S]];
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongShape, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
        const prongAngles = [0, 0.65, -0.65, 1.45, -1.45, Math.PI];
        for (const [idx, ang] of prongAngles.entries()) {
            const pMesh = makeMesh(`crown_prong_${idx + 1}`, prongGeo, idx === 0 ? matBrass : matIron);
            const hScale = idx === 0 ? 1.28 : (idx === 5 ? 0.92 : 1.0);
            pMesh.scale.set(1, hScale, 1);
            const rx = L.headRx * 1.01, rz = L.headRz * 1.01;
            pMesh.position.set(Math.sin(ang) * rx, L.headH * 0.76, Math.cos(ang) * rz - 0.004 * S);
            pMesh.rotation.y = ang;
            pMesh.rotation.x = -0.14;
            trunk.headPivot.add(pMesh);
        }
        prongGeo.dispose();

        const crownGemGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.020 * S, 0.008 * S, 2, 2.0);
        const crownGem = makeMesh('crown_soul_gem', crownGemGeo, matSoul, false);
        crownGem.position.set(0, L.headH * 0.81, L.headRz * 1.04);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        const hornLBase = evalVinylHeadPoint(L.headH, 74, 34, -0.010 * S);
        const hornLPts = [
            [hornLBase[0], L.headH * 0.46 + hornLBase[1], hornLBase[2]],
            [hornLBase[0] + 0.075 * S, L.headH * 0.46 + hornLBase[1] + 0.032 * S, hornLBase[2] + 0.015 * S],
            [hornLBase[0] + 0.125 * S, L.headH * 0.46 + hornLBase[1] + 0.115 * S, hornLBase[2] + 0.042 * S],
            [hornLBase[0] + 0.095 * S, L.headH * 0.46 + hornLBase[1] + 0.205 * S, hornLBase[2] + 0.068 * S]
        ];
        const hornLGeo = makeTaperedTube(hornLPts, [0.036 * S, 0.030 * S, 0.020 * S, 0.007 * S], 14, 10);
        trunk.headPivot.add(markNamedPart(makeMesh('chief_horn_l', hornLGeo, matBone)));
        hornLGeo.dispose();

        const hornRBase = evalVinylHeadPoint(L.headH, -74, 34, -0.010 * S);
        const hornRPts = [
            [hornRBase[0], L.headH * 0.46 + hornRBase[1], hornRBase[2]],
            [hornRBase[0] - 0.072 * S, L.headH * 0.46 + hornRBase[1] + 0.028 * S, hornRBase[2] + 0.012 * S],
            [hornRBase[0] - 0.108 * S, L.headH * 0.46 + hornRBase[1] + 0.078 * S, hornRBase[2] + 0.028 * S]
        ];
        const hornRGeo = makeTaperedTube(hornRPts, [0.036 * S, 0.028 * S, 0.022 * S], 10, 10);
        trunk.headPivot.add(markNamedPart(makeMesh('chief_horn_r_chipped', hornRGeo, matBone)));
        hornRGeo.dispose();

        const hornCapGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.007 * S, 2, 2.3);
        const hornCap = makeMesh('chief_horn_r_brass_cap', hornCapGeo, matBrass);
        hornCap.position.set(hornRPts[2][0], hornRPts[2][1], hornRPts[2][2]);
        hornCap.rotation.z = 0.58;
        trunk.headPivot.add(hornCap);
        hornCapGeo.dispose();
    } else if (headgearStyle === 'war_helm') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.09, wallThick: 0.022 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 18, browPeak: 0.018 * S, crownRidge: 0.022 * S
        });
        const helmMesh = markNamedPart(makeMesh('chief_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 48, 0.028 * S),
            evalVinylHeadPoint(L.headH, 0, 84, 0.058 * S),
            evalVinylHeadPoint(L.headH, 180, 66, 0.052 * S),
            evalVinylHeadPoint(L.headH, 180, 18, 0.026 * S)
        ].map(p => [p[0], L.headH * 0.46 + p[1], p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.022 * S, 0.020 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_brass_crest', crestGeo, matBrass)));
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 82, 22, 0.012 * S);
            const hPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.068 * S, L.headH * 0.46 + hBase[1] + 0.036 * S, hBase[2] + 0.024 * S],
                [hBase[0] + sgn * 0.095 * S, L.headH * 0.46 + hBase[1] + 0.125 * S, hBase[2] + 0.058 * S]
            ];
            const hGeo = makeTaperedTube(hPts, [0.028 * S, 0.020 * S, 0.006 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBone));
            hGeo.dispose();
        }
    } else {
        const brandPt = evalVinylHeadPoint(L.headH, 24, 34, 0.006 * S);
        const brandGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const brandMesh = makeMesh('skull_war_rivet_l', brandGeo, matBrass);
        brandMesh.position.set(brandPt[0], L.headH * 0.46 + brandPt[1], brandPt[2]);
        brandMesh.rotation.set(-0.32, 0.36, -0.42);
        trunk.headPivot.add(brandMesh);
        brandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.68, yEndFrac: 0.86, clearance: 0.020 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matBrass));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.84, 0.020 * S, pH * 0.82, 0.006 * S, 2, 2.3);
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matBrass);
            rimMesh.position.set(sgn * (pW * 0.36), 0.040 * S, 0);
            rimMesh.rotation.z = -sgn * 0.38;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3 || side === 'l') {
                const spkCount = pauldronsTier >= 3 ? 2 : 1;
                for (let k = 0; k < spkCount; k++) {
                    const zOff = spkCount === 2 ? (k === 0 ? -0.028 * S : 0.028 * S) : 0;
                    const spkPts = [
                        [sgn * (pW * 0.36), 0.036 * S, zOff],
                        [sgn * (pW * 0.56), 0.105 * S + k * 0.014 * S, zOff * 1.1]
                    ];
                    const spkGeo = makeTaperedTube(spkPts, [0.020 * S, 0.005 * S], 6, 8);
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${k + 1}`, spkGeo, side === 'l' ? matBone : matBrass));
                    spkGeo.dispose();
                }
            }
        }
    }

    const legLimitsX = pauldronsTier >= 3 ? [-24, 24] : [-36, 36];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { ...leg.jointSpecs.upper.limitsDeg, x: legLimitsX } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, 0.034 * S, 0.012 * S, 2, 2.3), 0.10);
        const kneeMesh = markNamedPart(makeMesh(`knee_guard_${side}`, kneeGeo, matIron));
        kneeMesh.position.set(0, -0.020 * S, 0.046 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matLeather, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S,
            claspMat: matBrass, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0.01 * S, L.headRz * 0.65], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_skel_chief_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
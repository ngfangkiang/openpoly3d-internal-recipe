// Asset: skeleton_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi

export const meta = {
    id: 'skeleton_berserker',
    name: 'Skeleton Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'berserker', 'undead', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_bone', options: ['crypt_bone', 'frost_draugr', 'ashen_berserk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['bare_skull', 'horned_helm', 'war_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Berserker', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Raider', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'ashen_berserk', accentColor: '#FF5A2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Draugr', values: { colorway: 'frost_draugr', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'war_mohawk', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mohawk Marauder', values: { colorway: 'ashen_berserk', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['berserker_twin_cleaver', 'bone_spiked_buckler', 'crypt_soul_brazier', 'nordic_burial_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        evalVinylHeadPoint, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_bone', 'frost_draugr', 'ashen_berserk'], 'crypt_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_skull', 'horned_helm', 'war_mohawk'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_bone: { bone: '#E6DCC8', cloth: '#B8323F', leather: '#523622', iron: '#3A414A', brass: '#C89B48', dark: '#262A34', soul: '#FF8A2B' },
        frost_draugr: { bone: '#D6E2EC', cloth: '#2B6E7D', leather: '#3A3E4A', iron: '#465466', brass: '#A8B8C8', dark: '#1F2530', soul: '#00E5FF' },
        ashen_berserk: { bone: '#B8ACA0', cloth: '#C94A29', leather: '#3D2920', iron: '#2E323A', brass: '#B8783E', dark: '#23262E', soul: '#FF483B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_bone;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rEye: 0.068 * 0.42 * S,
        rCore: 0.036 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_skel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matDark = makeMat('mat_skel_dark', 'primary_surface', { color: pal.dark, roughness: 0.86, metalness: 0.04, aoBottom: 0.72 });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matSoul, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    const matBackRuneDecal = makeCanvasDecal('decal_back_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.moveTo(cx - rOuter * 0.36, cy - rOuter * 0.24);
        ctx.lineTo(cx, cy - rOuter * 0.52);
        ctx.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.24);
        ctx.moveTo(cx - rOuter * 0.32, cy + rOuter * 0.18);
        ctx.lineTo(cx + rOuter * 0.32, cy - rOuter * 0.12);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        emissive: soulHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.18, nightEmissive: soulHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_bone;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_iron) matByName.mat_skel_iron.color.set(p.iron);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_dark) matByName.mat_skel_dark.color.set(p.dark);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(sHex);
            setDayEmissive(matByName.mat_skel_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_skel_soul, sHex, 1.45);
        }
        if (matByName.decal_back_rune) {
            setDayEmissive(matByName.decal_back_rune, sHex, 0.18);
            setNightEmissive(matByName.decal_back_rune, sHex, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & tattered berserker loincloth
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_bone', pelvisGeo, matBone));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetFrontGeo = makeRoundedBox(pelvisW * 0.54, 0.22 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.82);
    const tassetFront = makeMesh('loincloth_front', tassetFrontGeo, matCloth);
    tassetFront.position.set(0, -0.055 * S, pelvisD * 0.5 + 0.008 * S);
    tassetFront.rotation.x = -0.10;
    trunk.hipsPivot.add(tassetFront);
    tassetFrontGeo.dispose();

    const tassetBackGeo = makeRoundedBox(pelvisW * 0.62, 0.24 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.86);
    const tassetBack = makeMesh('loincloth_back', tassetBackGeo, matCloth);
    tassetBack.position.set(0, -0.065 * S, -(pelvisD * 0.5 + 0.008 * S));
    tassetBack.rotation.x = 0.12;
    trunk.hipsPivot.add(tassetBack);
    tassetBackGeo.dispose();

    // Ribcage core, sculpted bone ribs, sternum, and dorsal spine
    const torsoCore = markNamedPart(makeMesh('skel_ribcage_core', torsoSpec.makeTorsoGeo(), matDark));
    trunk.torsoPivot.add(torsoCore);

    const ribHeights = [0.22, 0.30, 0.37];
    for (const [idx, frac] of ribHeights.entries()) {
        const yMid = L.torsoH * (0.28 + idx * 0.20);
        const ribH = 0.040 * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, yMid - ribH * 0.5, yMid + ribH * 0.5, {
            isTrimBand: true, clearance: 0.008 * S, thickness: 0.015 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`skel_rib_${idx + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
        const spinePos = torsoSpec.evalSurfaceAt(yMid, Math.PI, 0.016 * S);
        const vertGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.012 * S, 2, 2.3, 0.85);
        const vertMesh = makeMesh(`spine_vertebra_${idx + 1}`, vertGeo, matBone);
        vertMesh.position.set(spinePos[0], spinePos[1], spinePos[2]);
        vertMesh.rotation.x = 0.18;
        trunk.torsoPivot.add(vertMesh);
        vertGeo.dispose();
        void frac;
    }

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0, 0.014 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.17 * S, 0.034 * S, 0.012 * S, 2, 2.4, 1.12), 0.10);
    const sternumMesh = markNamedPart(makeMesh('skel_sternum', sternumGeo, matBone));
    sternumMesh.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternumMesh);
    sternumGeo.dispose();

    // Recessed Soulfire Core crystal in sternum (core_pivot)
    const corePos = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0, 0.028 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const coreCrystal = markNamedPart(makeMesh('soulfire_core', coreGeo, matSoul, false));
    coreCrystal.scale.set(0.85, 1.25, 0.65);
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    // Heavy war belt + iron skull-frame buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('belt_buckle_frame', buckleGeo, matIron);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleBossGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.5);
    const buckleBoss = makeMesh('belt_buckle_boss', buckleBossGeo, matBrass);
    buckleBoss.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleBoss);
    buckleBossGeo.dispose();

    // Hero Asymmetry #1: Diagonal berserker bandolier strap + brass studs + right hip pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -0.82, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.052 * S, strapThick: 0.015 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, u] of [0.28, 0.64].entries()) {
        const yS = L.torsoH * (0.86 - u * 0.68);
        const angS = 0.56 - u * 1.25;
        const pStud = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.022 * S);
        const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 8);
        const stud = makeMesh(`bandolier_stud_${idx + 1}`, studGeo, matBrass);
        stud.position.set(pStud[0], pStud[1], pStud[2]);
        stud.rotation.x = Math.PI * 0.5;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.082 * S, 0.016 * S, 2, 2.4, 0.92);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    // Dedicated Back-View Focal Anchor: Iron War-Harness Plate + Brass War Ring + Rune Decal
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S * buildWidth, 0.21 * S, 0.032 * S, 0.012 * S, 2, 2.3), 0.12);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + 0.008 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 16);
    const backRing = makeMesh('back_war_ring', ringGeo, matBrass);
    backRing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.46), -(backSlice.rz + 0.024 * S));
    backRing.rotation.x = 0.25;
    trunk.upperTorsoHost.add(backRing);
    ringGeo.dispose();

    mountSurfaceDecal('back_rune_emblem', backPlate, matBackRuneDecal, [0.135 * S, 0.135 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Cervical spine neck bridge (prevents neck gap)
    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.08, 0.12 * S, 10);
    const neckMesh = makeMesh('neck_column', neckGeo, matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    for (const [idx, dy] of [-0.018 * S, 0.018 * S].entries()) {
        const collarGeo = new THREE.TorusGeometry(L.rNeck * 1.06, 0.013 * S, 8, 14);
        const collarRing = makeMesh(`cervical_ring_${idx + 1}`, collarGeo, idx === 0 ? matLeather : matBone);
        collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S + dy), 0);
        collarRing.rotation.x = Math.PI * 0.5;
        trunk.upperTorsoHost.add(collarRing);
        collarGeo.dispose();
    }

    // Vinyl Skull Head, Glowing Eyes, Brow Ridges & Articulated Jaw
    const headMesh = markNamedPart(makeMesh('skel_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: L.rEye, irisColor: soulHex, scleraColor: pal.dark,
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.bone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.20 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 21, 14, 0.008 * S);
        const browGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.036 * S, 0.009 * S, 2, 2.3);
        const browMesh = makeMesh(`skull_brow_${side}`, browGeo, matBone);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.18, sgn * 0.28, -sgn * 0.26);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matDark, lip: matDark, oralCavity: matDark, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: soulHex
    });

    // Headgear variants (horned_helm | war_mohawk | bare_skull)
    if (headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.09, crownExpand: 1.11, wallThick: 0.022 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -22, browPeak: 0.020 * S, browOverhang: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('berserker_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 32, 0.024 * S),
            evalVinylHeadPoint(L.headH, 0, 68, 0.038 * S),
            evalVinylHeadPoint(L.headH, 180, 74, 0.036 * S),
            evalVinylHeadPoint(L.headH, 180, 28, 0.024 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.012 * S], 12, 8, { profile: 'd_trim', widthHint: [1, 0, 0] });
        const crestMesh = makeMesh('helm_ridge_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        // Hero Asymmetry #2: Full left Viking horn, battle-broken right horn
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isBroken = side === 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 34, 0.012 * S);
            const hornPts = isBroken
                ? [
                    [hBase[0] - sgn * 0.015 * S, hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, hBase[1] + 0.035 * S, hBase[2] + 0.015 * S],
                    [hBase[0] + sgn * 0.125 * S, hBase[1] + 0.095 * S, hBase[2] + 0.032 * S]
                ]
                : [
                    [hBase[0] - sgn * 0.015 * S, hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.085 * S, hBase[1] + 0.042 * S, hBase[2] + 0.018 * S],
                    [hBase[0] + sgn * 0.155 * S, hBase[1] + 0.125 * S, hBase[2] + 0.042 * S],
                    [hBase[0] + sgn * 0.128 * S, hBase[1] + 0.215 * S, hBase[2] + 0.068 * S]
                ];
            const hornRadii = isBroken ? [0.034 * S, 0.028 * S, 0.022 * S] : [0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 10, { capEnds: true });
            const hornMesh = markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matBone));
            hornMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();

            const ringHGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
            const ringH = makeMesh(`horn_collar_${side}`, ringHGeo, matBrass);
            ringH.position.set(hBase[0] + sgn * 0.014 * S, hBase[1] + L.headH * 0.46 + 0.008 * S, hBase[2]);
            ringH.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ringH);
            ringHGeo.dispose();
        }
    } else if (headgearStyle === 'war_mohawk') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matCloth, { hasTail: true, claspMat: matBrass, showCap: false });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const circletGeo = new THREE.TorusGeometry(L.headRx * 0.99, 0.014 * S, 8, 22);
        const circlet = markNamedPart(makeMesh('war_brow_circlet', circletGeo, matIron));
        circlet.position.set(0, L.headH * 0.62, 0);
        circlet.rotation.x = Math.PI * 0.5 + 0.08;
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.018 * S);
        const browGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.020 * S, 0.008 * S, 2, 2.4);
        const browGem = makeMesh('circlet_clasp', browGemGeo, matBrass);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        // bare_skull: riveted iron cranial patch + zygomatic cheekbone plates
        const patchPt = evalVinylHeadPoint(L.headH, 34, 48, 0.006 * S);
        const patchGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.085 * S, 0.014 * S, 4.2 / S, 3.8 / S, { oval: 0.72 }), 0.10);
        const patchMesh = markNamedPart(makeMesh('skull_iron_patch', patchGeo, matIron));
        patchMesh.position.set(patchPt[0], patchPt[1] + L.headH * 0.46, patchPt[2]);
        patchMesh.rotation.set(-0.62, 0.54, 0.12);
        trunk.headPivot.add(patchMesh);
        patchGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cheekPt = evalVinylHeadPoint(L.headH, sgn * 52, -16, 0.005 * S);
            const cheekGeo = makeRoundedBox(0.044 * S, 0.040 * S, 0.056 * S, 0.014 * S, 2, 2.3);
            const cheekMesh = makeMesh(`skull_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBone);
            cheekMesh.position.set(cheekPt[0], cheekPt[1] + L.headH * 0.46, cheekPt[2]);
            cheekMesh.rotation.y = sgn * 0.52;
            trunk.headPivot.add(cheekMesh);
            cheekGeo.dispose();
        }
    }

    // Skinned Arms, Bracers, Spikes, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.048 * S, rJoint: 0.040 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.30, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armBandGeo, matLeather));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.015 * S, flareTop: 0.011 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        for (const [sIdx, yFrac] of [0.34, 0.62].entries()) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.004 * S], [0.008 * S, 0.022 * S], [0, 0.040 * S]], 8);
            const spike = makeMesh(`bracer_spike_${side}_${sIdx + 1}`, spikeGeo, matBrass);
            spike.position.set(sgn * 0.050 * S, -L.lowerArmLen * yFrac, 0);
            spike.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(spike);
            spikeGeo.dispose();
        }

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12) * (side === 'l' ? 1.06 : 0.96);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeCount = pauldronsTier >= 3 ? 2 : 1;
            for (let k = 0; k < pSpikeCount; k++) {
                const pSpikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.011 * S, 0.038 * S], [0, 0.072 * S]], 8);
                const pSpike = makeMesh(`pauldron_spike_${side}_${k + 1}`, pSpikeGeo, k === 0 ? matBone : matBrass);
                pSpike.position.set(sgn * (pW * (0.34 + k * 0.24)), 0.042 * S - k * 0.014 * S, (k === 0 ? 0.012 : -0.020) * S);
                pSpike.rotation.z = -sgn * (0.38 + k * 0.32 + (rand() - 0.5) * 0.04);
                pPivot.add(pSpike);
                pSpikeGeo.dispose();
            }
        }
    }

    // Skinned Legs, Knee Guards & Berserker Fur-Trimmed Boots
    const legLimitScale = pauldronsTier >= 3 ? 0.82 : roleProfile.limitsScale;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-Math.round(45 * legLimitScale), Math.round(40 * legLimitScale)], y: [-20, 20], z: [-25, 25] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.072 * S, 0.038 * S, 0.014 * S, 2, 2.3), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.020 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matIron
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.026 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, 0, -0.15], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.095 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_skel_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
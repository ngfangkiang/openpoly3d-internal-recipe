// Asset: clinic_doctor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Clinic Doctor
export const meta = {
    id: 'clinic_doctor',
    name: 'Clinic Doctor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'doctor', 'medical', 'clinic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hospital_white', options: ['hospital_white', 'surgical_teal', 'night_clinic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        coatStyle: { type: 'select', group: 'structure', default: 'lab_coat', options: ['lab_coat', 'scrubs_only', 'chief_coat'] },
        headgearStyle: { type: 'select', group: 'structure', default: 'head_mirror', options: ['head_mirror', 'surgical_cap', 'glasses_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinic Physician', values: { colorway: 'hospital_white', accentColor: '', buildWidth: 1.0, coatStyle: 'lab_coat', headgearStyle: 'head_mirror', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Resident Scrubs', values: { colorway: 'surgical_teal', accentColor: '', buildWidth: 0.88, coatStyle: 'scrubs_only', headgearStyle: 'surgical_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Attending', values: { colorway: 'hospital_white', accentColor: '#2F6FD6', buildWidth: 1.16, coatStyle: 'chief_coat', headgearStyle: 'head_mirror', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift ER', values: { colorway: 'night_clinic', accentColor: '#00E5FF', buildWidth: 1.0, coatStyle: 'lab_coat', headgearStyle: 'glasses_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Surgical Lead', values: { colorway: 'surgical_teal', accentColor: '#FF9E2C', buildWidth: 0.96, coatStyle: 'chief_coat', headgearStyle: 'surgical_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_stethoscope_kit', 'hospital_exam_bed', 'clinic_medicine_cart', 'first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, makeOffsetGroup, mountPivotAtLocal, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hospital_white', 'surgical_teal', 'night_clinic'], 'hospital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const coatStyle = pick(options.coatStyle, ['lab_coat', 'scrubs_only', 'chief_coat'], 'lab_coat');
    const headgearStyle = pick(options.headgearStyle, ['head_mirror', 'surgical_cap', 'glasses_only'], 'head_mirror');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, coatStyle, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        hospital_white: { coat: '#EFF4F8', scrubs: '#2B8C99', trim: '#384352', metal: '#C4D0DC', skin: '#F4C6A8', hair: '#3B2820', accent: '#E0475B', sole: '#495464' },
        surgical_teal: { coat: '#E6F2F3', scrubs: '#237A82', trim: '#2E3B46', metal: '#B8C6D4', skin: '#F2C1A0', hair: '#2B303C', accent: '#2F6FD6', sole: '#3A4652' },
        night_clinic: { coat: '#DCE4EE', scrubs: '#27466E', trim: '#252C38', metal: '#B4C2D0', skin: '#ECC0A2', hair: '#262A34', accent: '#00E5FF', sole: '#2B3240' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.hospital_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const hasCoat = coatStyle !== 'scrubs_only';
    const isChief = coatStyle === 'chief_coat';

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_doc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_doc_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matCoat = makeMat('mat_doc_coat', 'primary_surface', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matScrubs = makeMat('mat_doc_scrubs', 'cloth_accent', { color: pal.scrubs, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_doc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.04, microKind: 'rubber' });
    const matSole = makeMat('mat_doc_sole', 'secondary_trim', { color: pal.sole, roughness: 0.72, metalness: 0.03, microKind: 'rubber' });
    const matMetal = makeMat('mat_doc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_doc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_doc_glass', 'glass_clear', { color: '#AEE4FA', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false });
    const matEmissive = makeMat('mat_doc_emissive', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22, nightEmissive: accentHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matIdDecal = makeCanvasDecal('mat_doc_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.scrubs;
        ctx.fillRect(0, 0, w, h * 0.28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CLINIC MD', w * 0.5, h * 0.20, w * 0.86);
        ctx.fillStyle = '#D9E4EC';
        ctx.fillRect(w * 0.12, h * 0.36, w * 0.34, h * 0.42);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.62, h * 0.40, w * 0.14, h * 0.34);
        ctx.fillRect(w * 0.52, h * 0.50, w * 0.34, h * 0.14);
        ctx.fillStyle = '#4A5568';
        ctx.fillRect(w * 0.12, h * 0.84, w * 0.76, h * 0.06);
    }, { size: 256, roughness: 0.36, transparent: false });

    const matBackEmblem = makeCanvasDecal('mat_doc_back_emblem', (ctx, w, h) => {
        ctx.fillStyle = pal.scrubs;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.41, h * 0.24, w * 0.18, h * 0.52);
        ctx.fillRect(w * 0.24, h * 0.41, w * 0.52, h * 0.18);
    }, { size: 256, roughness: 0.58, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hospital_white;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_doc_coat) matByName.mat_doc_coat.color.set(p.coat);
        if (matByName.mat_doc_scrubs) matByName.mat_doc_scrubs.color.set(p.scrubs);
        if (matByName.mat_doc_trim) matByName.mat_doc_trim.color.set(p.trim);
        if (matByName.mat_doc_sole) matByName.mat_doc_sole.color.set(p.sole);
        if (matByName.mat_doc_metal) matByName.mat_doc_metal.color.set(p.metal);
        if (matByName.mat_doc_emissive) {
            matByName.mat_doc_emissive.color.set(aHex);
            setDayEmissive(matByName.mat_doc_emissive, aHex, 0.22);
            setNightEmissive(matByName.mat_doc_emissive, aHex, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matScrubs);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matScrubs));
    trunk.torsoPivot.add(torsoMesh);

    const vNeckPts = [
        [-0.072 * S, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0.015 * S],
        [-0.056 * S, trunk.toUpperTorsoY(L.torsoH - 0.038 * S), L.torsoD * 0.44],
        [0, trunk.toUpperTorsoY(L.torsoH - 0.088 * S), L.torsoD * 0.51],
        [0.056 * S, trunk.toUpperTorsoY(L.torsoH - 0.038 * S), L.torsoD * 0.44],
        [0.072 * S, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0.015 * S]
    ];
    const vNeckGeo = makeTaperedTube(vNeckPts, 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
    trunk.upperTorsoHost.add(makeMesh('scrub_vneck_trim', vNeckGeo, matCoat));
    vNeckGeo.dispose();

    if (hasCoat) {
        const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
            clearance: 0.015 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.016 * S, hemFlare: 0.022 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('lab_coat_body', coatGeo, matCoat)));
        coatGeo.dispose();

        const collarPts = [
            [-0.078 * S, trunk.toUpperTorsoY(L.torsoH - 0.065 * S), L.torsoD * 0.48],
            [-0.088 * S, trunk.toUpperTorsoY(L.torsoH + 0.002 * S), 0.02 * S],
            [0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), -0.078 * S],
            [0.088 * S, trunk.toUpperTorsoY(L.torsoH + 0.002 * S), 0.02 * S],
            [0.078 * S, trunk.toUpperTorsoY(L.torsoH - 0.065 * S), L.torsoD * 0.48]
        ];
        const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 18, 8, { profile: 'strap', aspect: 0.52 });
        trunk.upperTorsoHost.add(makeMesh('lab_coat_collar', collarGeo, matCoat));
        collarGeo.dispose();

        const coatTailPivot = makeBonePivot('coat_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.024 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 34], z: [-14, 14] }
        });
        const tailLen = (isChief ? 0.36 : 0.30) * S;
        const tailGeo = makeSubdividedSheet(L.torsoW * 0.98, tailLen, 0.014 * S, {
            segX: 8, segY: 6, topWidthRatio: 0.94, bottomWidthRatio: 1.14, curveZ: -0.036 * S, wrapCurvX: 1.35, centered: false
        });
        const tailRig = bindAutoSkinByAxis('lab_coat_tail', tailGeo, matCoat, {
            boneCount: 2, bonePrefix: 'coat_tail', axis: 'y', invert: true, pinRoot: true, parent: coatTailPivot
        });
        tailRig.mesh.receiveShadow = false;
        tailGeo.dispose();

        const backBeltY = 0.11 * S;
        const backSlice = torsoSpec.evalOuterAtY(backBeltY, 0.008 * S);
        const backStrapGeo = makeRoundedBox(backSlice.rx * 1.15, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const backStrap = makeMesh('coat_back_halfbelt', backStrapGeo, matCoat);
        backStrap.position.set(0, backBeltY, -(backSlice.rz + 0.002 * S));
        trunk.torsoPivot.add(backStrap);
        backStrapGeo.dispose();

        const rButton = 0.011 * S;
        for (const sgn of [-1, 1]) {
            const btn = makeMesh(`coat_back_btn_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(rButton, rButton, 0.010 * S, 10), matMetal);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(sgn * backSlice.rx * 0.44, backBeltY, -(backSlice.rz + 0.011 * S));
            trunk.torsoPivot.add(btn);
        }

        const btnRows = isChief ? [0.16, 0.25] : [0.20];
        for (let i = 0; i < btnRows.length; i++) {
            const bPos = torsoSpec.evalOuterSurfaceAt(btnRows[i] * S, 0.22, 0.004 * S);
            const fBtn = makeMesh(`coat_front_btn_${i}`, new THREE.CylinderGeometry(rButton, rButton, 0.009 * S, 10), matMetal);
            fBtn.rotation.x = Math.PI * 0.5;
            fBtn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(fBtn);
        }

        if (isChief) {
            for (const sgn of [-1, 1]) {
                const epGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.4);
                const ep = makeMesh(`chief_epaulette_${sgn > 0 ? 'l' : 'r'}`, epGeo, matScrubs);
                ep.position.set(sgn * (L.torsoW * 0.44), trunk.toUpperTorsoY(L.torsoH * 0.93), 0);
                ep.rotation.z = -sgn * 0.16;
                trunk.upperTorsoHost.add(ep);
                epGeo.dispose();
            }
        }
    } else {
        const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.014 * S });
        trunk.torsoPivot.add(makeMesh('scrub_waist_belt', beltGeo, matTrim));
        beltGeo.dispose();
    }

    const backMedY = L.torsoH * 0.68;
    const backMedSlice = torsoSpec.evalOuterAtY(backMedY, 0.005 * S);
    const backMedGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.008 * S], [0.048 * S, 0.011 * S], [0, 0.011 * S]], 16);
    const backMed = makeMesh('back_clinic_patch', backMedGeo, matCoat);
    backMed.rotation.x = -Math.PI * 0.5;
    backMed.position.set(0, trunk.toUpperTorsoY(backMedY), -(backMedSlice.rz + 0.001 * S));
    trunk.upperTorsoHost.add(backMed);
    backMedGeo.dispose();
    mountSurfaceDecal('back_clinic_emblem', backMed, matBackEmblem, [0.086 * S, 0.086 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.42, 0.006 * S);
    const pocketGeo = makeRoundedBox(0.064 * S, 0.072 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const pocket = markNamedPart(makeMesh('chest_pocket_l', pocketGeo, hasCoat ? matCoat : matScrubs));
    pocket.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
    pocket.rotation.y = 0.34;
    trunk.upperTorsoHost.add(pocket);
    pocketGeo.dispose();

    const penGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.058 * S], [0.002 * S, 0.068 * S], [0, 0.068 * S]], 8);
    const pen1 = makeMesh('pocket_pen_blue', penGeo, matScrubs);
    pen1.position.set(-0.012 * S, 0.018 * S, 0.004 * S);
    pen1.rotation.z = 0.14;
    pocket.add(pen1);
    const pen2 = makeMesh('pocket_penlight', penGeo, matMetal);
    pen2.position.set(0.012 * S, 0.022 * S, 0.004 * S);
    pen2.rotation.z = -0.10;
    pocket.add(pen2);
    penGeo.dispose();

    const penTip = makeMesh('penlight_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matEmissive, false);
    penTip.position.set(0, 0.067 * S, 0);
    pen2.add(penTip);

    const badgeGeo = makeRoundedBox(0.050 * S, 0.066 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    const badge = makeMesh('doctor_id_badge', badgeGeo, matCoat);
    badge.position.set(0.006 * S, -0.018 * S, 0.014 * S);
    badge.rotation.z = -0.08;
    pocket.add(badge);
    badgeGeo.dispose();
    mountSurfaceDecal('doctor_id_decal', badge, matIdDecal, [0.044 * S, 0.058 * S], { face: '+z', surfaceOffset: 0.0045 });

    const pagerPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.012 * S);
    const pagerGeo = makeRoundedBox(0.028 * S, 0.054 * S, 0.062 * S, 0.008 * S, 2, 2.4);
    const pager = markNamedPart(makeMesh('hip_pager_r', pagerGeo, matTrim));
    pager.position.set(pagerPos[0], pagerPos[1], pagerPos[2]);
    trunk.torsoPivot.add(pager);
    pagerGeo.dispose();
    const pagerLed = makeMesh('hip_pager_led', makeRoundedBox(0.012 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.4), matEmissive, false);
    pagerLed.position.set(-0.012 * S, 0.016 * S, 0);
    pager.add(pagerLed);

    const stethZFront = torsoSpec.evalOuterAtY(L.torsoH * 0.72, 0.014 * S).rz;
    const stethPts = [
        [0.084 * S, trunk.toUpperTorsoY(L.torsoH * 0.44), stethZFront + 0.006 * S],
        [0.094 * S, trunk.toUpperTorsoY(L.torsoH * 0.76), stethZFront * 0.74],
        [0.082 * S, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0.015 * S],
        [0, trunk.toUpperTorsoY(L.torsoH + 0.020 * S), -0.074 * S],
        [-0.082 * S, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0.015 * S],
        [-0.092 * S, trunk.toUpperTorsoY(L.torsoH * 0.76), stethZFront * 0.74],
        [-0.078 * S, trunk.toUpperTorsoY(L.torsoH * 0.50), stethZFront + 0.004 * S]
    ];
    const stethGeo = makeTaperedTube(stethPts, 0.010 * S, 24, 8, { profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('stethoscope_tube', stethGeo, matTrim)));
    stethGeo.dispose();

    const rBell = 0.024 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell, 0.010 * S], [rBell * 0.65, 0.016 * S], [0, 0.016 * S]], 14);
    const stethBell = makeMesh('stethoscope_chestpiece', bellGeo, matMetal);
    stethBell.rotation.x = Math.PI * 0.5;
    stethBell.position.set(0.084 * S, trunk.toUpperTorsoY(L.torsoH * 0.42), stethZFront + 0.008 * S);
    trunk.upperTorsoHost.add(stethBell);
    bellGeo.dispose();

    for (const sgn of [-1, 1]) {
        const earArmPts = [
            [-0.078 * S, trunk.toUpperTorsoY(L.torsoH * 0.50), stethZFront + 0.004 * S],
            [(-0.078 + sgn * 0.018) * S, trunk.toUpperTorsoY(L.torsoH * 0.43), stethZFront + 0.008 * S],
            [(-0.078 + sgn * 0.022) * S, trunk.toUpperTorsoY(L.torsoH * 0.38), stethZFront + 0.005 * S]
        ];
        const earArmGeo = makeTaperedTube(earArmPts, 0.005 * S, 8, 6);
        trunk.upperTorsoHost.add(makeMesh(`stethoscope_earpiece_${sgn > 0 ? 'l' : 'r'}`, earArmGeo, matMetal));
        earArmGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.scrubs, pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'vinyl_button' : 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'glasses_only',
        underHelmet: headgearStyle === 'surgical_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const glassesGroup = new THREE.Group();
    glassesGroup.name = 'clinic_glasses';
    glassesGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(glassesGroup);

    const rLens = 0.044 * S;
    const bridgePt = evalVinylHeadPoint(L.headH, 0, -3, 0.022 * S);
    const bridgeGeo = makeRoundedBox(0.032 * S, 0.007 * S, 0.007 * S, 0.002 * S, 2, 2.2);
    const bridgeMesh = makeMesh('glasses_bridge', bridgeGeo, matTrim, false);
    bridgeMesh.position.set(bridgePt[0], bridgePt[1], bridgePt[2]);
    glassesGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.022 * S);
        const rim = makeMesh(`glasses_rim_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rLens, 0.0045 * S, 8, 20), matTrim, false);
        rim.position.set(lensPt[0], lensPt[1], lensPt[2]);
        rim.rotation.y = sgn * 0.16;
        glassesGroup.add(rim);

        const lensGeo = new THREE.CylinderGeometry(rLens * 0.94, rLens * 0.94, 0.004 * S, 16);
        const lens = makeMesh(`glasses_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        rim.add(lens);

        const templeStart = evalVinylHeadPoint(L.headH, sgn * 44, -3, 0.022 * S);
        const templeMid = evalVinylHeadPoint(L.headH, sgn * 72, -1, 0.016 * S);
        const templeEnd = evalVinylHeadPoint(L.headH, sgn * 96, -6, 0.008 * S);
        const templeGeo = makeTaperedTube([templeStart, templeMid, templeEnd], 0.0042 * S, 8, 6);
        glassesGroup.add(makeMesh(`glasses_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matTrim, false));
        templeGeo.dispose();
    }

    if (headgearStyle === 'head_mirror') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const el = 28 - Math.cos((az * Math.PI) / 180) * 6;
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.011 * S, 28, 8, { profile: 'strap', aspect: 0.45, closed: true });
        const bandMesh = makeMesh('head_mirror_strap', bandGeo, matTrim);
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const mAnchor = evalVinylHeadPoint(L.headH, 14, 24, 0.018 * S);
        const mirrorPivot = mountPivotAtLocal('head_mirror_pivot', trunk.headPivot, [mAnchor[0], L.headH * 0.46 + mAnchor[1], mAnchor[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-45, 25], y: [-30, 30] }
        });
        const mirrorOffset = makeOffsetGroup(mirrorPivot, 'head_mirror_offset', { rot: [-0.12, 0.22, -0.06] });

        const rMirror = 0.052 * S;
        const dishGeo = makeLatheProfile([[0, 0], [rMirror, 0], [rMirror, 0.008 * S], [rMirror * 0.88, 0.013 * S], [0, 0.010 * S]], 18);
        const dishMesh = markNamedPart(makeMesh('head_mirror_dish', dishGeo, matMetal));
        dishMesh.rotation.x = Math.PI * 0.5;
        dishMesh.position.set(0, 0.018 * S, 0.016 * S);
        mirrorOffset.add(dishMesh);
        dishGeo.dispose();

        const eyeHole = makeMesh('head_mirror_aperture', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.015 * S, 12), matTrim, false);
        eyeHole.rotation.x = Math.PI * 0.5;
        eyeHole.position.set(0, 0.018 * S, 0.022 * S);
        mirrorOffset.add(eyeHole);
    } else if (headgearStyle === 'surgical_cap') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.13, sideExpand: 1.07, backExpand: 1.10,
            frontCutRatio: 0.34, sideCutRatio: 0.28, backCutRatio: 0.22, wallThick: 0.012 * S
        });
        const capMesh = markNamedPart(makeMesh('surgical_cap', capGeo, matScrubs));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tieBase = evalVinylHeadPoint(L.headH, 180 + sgn * 8, 12, 0.024 * S);
            const tieTip = evalVinylHeadPoint(L.headH, 180 + sgn * 20, -4, 0.042 * S);
            const tieGeo = makeTaperedTube([tieBase, tieTip], [0.009 * S, 0.005 * S], 8, 6, { profile: 'strap', aspect: 0.45 });
            const tieMesh = makeMesh(`cap_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matScrubs);
            tieMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(tieMesh);
            tieGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, hasCoat ? matCoat : matScrubs, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, makeConformedLimbCuff(arm, {
            clearance: 0.013 * S, flareTop: 0.007 * S, flareBot: 0.006 * S, yStartFrac: 0.62, yEndFrac: 0.96
        }), hasCoat ? matCoat : matScrubs));

        if (side === 'l') {
            const watchBand = makeMesh('doctor_watch_band', new THREE.TorusGeometry(0.045 * S, 0.007 * S, 8, 16), matTrim, false);
            watchBand.rotation.x = Math.PI * 0.5;
            watchBand.position.set(0, -L.lowerArmLen * 0.84, 0);
            arm.lowerAttachFrame.add(watchBand);
            const watchFace = makeMesh('doctor_watch_face', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.008 * S, 12), matMetal, false);
            watchFace.rotation.z = Math.PI * 0.5;
            watchFace.position.set(0.046 * S, -L.lowerArmLen * 0.84, 0);
            arm.lowerAttachFrame.add(watchFace);
        }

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
        const leg = makeSkinnedLimb(`leg_${side}`, matScrubs, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matCoat, sole: matSole, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasBuckle: false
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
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
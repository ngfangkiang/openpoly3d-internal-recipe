// Asset: zombie_nurse | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Zombie Nurse — Hybrid-Skinned Biped with Vintage Cap/Bandage/Visor & Bio-Serum Pack

export const meta = {
    id: 'zombie_nurse',
    name: 'Zombie Nurse',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'nurse', 'undead', 'horror', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_ward', options: ['vintage_ward', 'quarantine_bio', 'night_shift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'nurse_cap', options: ['nurse_cap', 'bandage_wrap', 'surgical_visor'] },
        hasMedicalPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Ward', values: { colorway: 'vintage_ward', accentColor: '', buildWidth: 1.0, headgearStyle: 'nurse_cap', hasMedicalPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clinic Intern', values: { colorway: 'vintage_ward', accentColor: '', buildWidth: 0.88, headgearStyle: 'bandage_wrap', hasMedicalPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Quarantine Matron', values: { colorway: 'quarantine_bio', accentColor: '', buildWidth: 1.16, headgearStyle: 'surgical_visor', hasMedicalPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Bio', values: { colorway: 'night_shift', accentColor: '#39FF14', buildWidth: 1.0, headgearStyle: 'nurse_cap', hasMedicalPack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Triage Drifter', values: { colorway: 'quarantine_bio', accentColor: '#FF3B6B', buildWidth: 0.94, headgearStyle: 'bandage_wrap', hasMedicalPack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_hospital_gurney', 'bio_serum_syringe', 'zombie_doctor', 'quarantine_medicine_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetVisor, makeOffsetGroup, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, makeTorsoConformedStrap,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_ward', 'quarantine_bio', 'night_shift'], 'vintage_ward');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['nurse_cap', 'bandage_wrap', 'surgical_visor'], 'nurse_cap');
    const hasMedicalPack = options.hasMedicalPack !== undefined ? Boolean(options.hasMedicalPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasMedicalPack, nightMode, scale: S });

    const PALETTES = {
        vintage_ward: {
            skin: '#A7BCA3', dress: '#E6E2D6', trim: '#4A656B', cross: '#C93B4B',
            bandage: '#DCD5C2', leather: '#4B3A32', metal: '#B0BCC6', hair: '#2A2D36',
            sole: '#262930', blush: '#8A6A7C', iris: '#D8E868', bio: '#56F06A'
        },
        quarantine_bio: {
            skin: '#9DB29E', dress: '#CFE0D8', trim: '#3D4E4A', cross: '#E69A28',
            bandage: '#D4D6C8', leather: '#3B3F3B', metal: '#A5B2BD', hair: '#2E2838',
            sole: '#22282B', blush: '#7E6478', iris: '#FF9E2C', bio: '#39FF14'
        },
        night_shift: {
            skin: '#9CA5B8', dress: '#3B4C66', trim: '#252E3D', cross: '#E03E5A',
            bandage: '#C8CFD8', leather: '#2B2836', metal: '#B8C4D0', hair: '#222534',
            sole: '#1D202A', blush: '#756282', iris: '#00E5FF', bio: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vintage_ward;
    const bioHex = resolveHex(accentColor, pal.bio);
    const crossHex = resolveHex(accentColor, pal.cross);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.188 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rNeck: 0.055 * S, rEye: 0.066 * 0.42 * S, rVial: 0.032 * S,
        packW: 0.21 * S, packH: 0.24 * S, packD: 0.105 * S
    });

    const matSkin = makeMat('mat_nurse_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matLip = makeMat('mat_nurse_lip', 'organic_skin', { color: '#6E5A68', roughness: 0.48, metalness: 0.02 });
    const matBlush = makeMat('mat_nurse_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.01 });
    const matDress = makeMat('mat_nurse_dress', 'primary_surface', { color: pal.dress, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_nurse_trim', 'cloth_accent', { color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCross = makeMat('mat_nurse_cross', 'cloth_accent', { color: crossHex, roughness: 0.74, metalness: 0.03 });
    const matBandage = makeMat('mat_nurse_bandage', 'secondary_trim', { color: pal.bandage, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_nurse_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_nurse_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_nurse_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_nurse_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matGlass = makeMat('mat_nurse_glass', 'glass_clear', {
        color: '#BCE6F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBioGlow = makeMat('mat_nurse_bio', 'emissive_core', {
        color: bioHex, roughness: 0.12, metalness: 0.10,
        emissive: bioHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: bioHex, dayEmissiveIntensity: 0.28, nightEmissive: bioHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('decal_nurse_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F4EA';
        ctx.strokeStyle = '#3A464D';
        ctx.lineWidth = w * 0.04;
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = crossHex;
        ctx.fillRect(w * 0.22, h * 0.24, w * 0.14, h * 0.42);
        ctx.fillRect(w * 0.14, h * 0.38, w * 0.30, h * 0.14);
        ctx.fillStyle = '#2F3A42';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('WARD 4', w * 0.50, h * 0.44, w * 0.40);
        ctx.fillStyle = '#6A7680';
        ctx.fillRect(w * 0.50, h * 0.56, w * 0.36, h * 0.07);
        ctx.fillRect(w * 0.50, h * 0.69, w * 0.28, h * 0.07);
    }, { width: 256, height: 192, roughness: 0.55 });

    const capCrossDecalMat = makeCanvasDecal('decal_cap_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = crossHex;
        ctx.fillRect(w * 0.38, h * 0.16, w * 0.24, h * 0.68);
        ctx.fillRect(w * 0.16, h * 0.38, w * 0.68, h * 0.24);
    }, { size: 256, roughness: 0.65 });

    const gaugeDecalMat = makeCanvasDecal('decal_pack_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#EFEBD8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#303840';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, -Math.PI * 0.35, Math.PI * 0.22);
        ctx.stroke();
        ctx.strokeStyle = '#2A3038';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2A3038';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_ward;
        const bHex = rHex(applied.accentColor, p.bio);
        const cHex = rHex(applied.accentColor, p.cross);
        if (matByName.mat_nurse_skin) matByName.mat_nurse_skin.color.set(p.skin);
        if (matByName.mat_nurse_dress) matByName.mat_nurse_dress.color.set(p.dress);
        if (matByName.mat_nurse_trim) matByName.mat_nurse_trim.color.set(p.trim);
        if (matByName.mat_nurse_cross) matByName.mat_nurse_cross.color.set(cHex);
        if (matByName.mat_nurse_bandage) matByName.mat_nurse_bandage.color.set(p.bandage);
        if (matByName.mat_nurse_leather) matByName.mat_nurse_leather.color.set(p.leather);
        if (matByName.mat_nurse_metal) matByName.mat_nurse_metal.color.set(p.metal);
        if (matByName.mat_nurse_hair) matByName.mat_nurse_hair.color.set(p.hair);
        if (matByName.mat_nurse_bio) {
            matByName.mat_nurse_bio.color.set(bHex);
            setDayEmissive(matByName.mat_nurse_bio, bHex, 0.28);
            setNightEmissive(matByName.mat_nurse_bio, bHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis, Torso & Layered Nurse Uniform ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDress);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const skirtHemGeo = makeRoundedBox(pelvisW * 1.24, 0.135 * S, Math.max(hipSlice.rz * 2, 0.21 * S) * 1.24, 0.048 * S, 2, 2.4, 0.84);
    const skirtHem = markNamedPart(makeMesh('nurse_skirt_hem', skirtHemGeo, matDress));
    skirtHem.position.set(0, -0.025 * S, 0);
    trunk.hipsPivot.add(skirtHem);
    skirtHemGeo.dispose();

    const skirtTrimGeo = makeRoundedBox(pelvisW * 1.26, 0.024 * S, Math.max(hipSlice.rz * 2, 0.21 * S) * 1.26, 0.010 * S, 2, 2.4, 1.0);
    const skirtTrim = makeMesh('nurse_skirt_trim', skirtTrimGeo, matTrim);
    skirtTrim.position.set(0, -0.082 * S, 0);
    trunk.hipsPivot.add(skirtTrim);
    skirtTrimGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const dressGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('nurse_dress', dressGeo, matDress)));
    dressGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('nurse_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.6), 0.12);
    const buckle = makeMesh('nurse_belt_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Front chest pocket + Ward 4 ID badge decal (asymmetric left chest)
    const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.36, 0.004 * S);
    const pocketGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const chestPocket = makeMesh('nurse_chest_pocket', pocketGeo, matDress);
    chestPocket.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
    chestPocket.rotation.y = 0.34;
    trunk.upperTorsoHost.add(chestPocket);
    pocketGeo.dispose();
    mountSurfaceDecal('nurse_badge_decal', chestPocket, badgeDecalMat, [0.054 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Diagonal triage bandolier strap + right-hip medical pouch (Hero Asymmetry)
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.38, L.torsoH * 0.90, 0.02 * S],
        [L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.030 * S, strapThick: 0.009 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('triage_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.44, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.074 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_med_pouch', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = 0.08;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(-0.026 * S, 0.010 * S, 0);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Back-waist nurse apron bow & twin ribbons (dedicated back_34 focal anchor)
    const bowPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, Math.PI, 0.008 * S);
    const bowKnotGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.030 * S, 0.012 * S, 2, 2.4);
    const bowKnot = markNamedPart(makeMesh('apron_bow_knot', bowKnotGeo, matDress));
    bowKnot.position.set(bowPos[0], bowPos[1], bowPos[2]);
    trunk.torsoPivot.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const loopGeo = makeRoundedBox(0.072 * S, 0.044 * S, 0.026 * S, 0.014 * S, 2, 2.4, 0.85);
        const loopMesh = makeMesh(`apron_bow_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matDress);
        loopMesh.position.set(sgn * 0.044 * S, 0.004 * S, -0.008 * S);
        loopMesh.rotation.set(0.12, -sgn * 0.28, sgn * 0.16);
        bowKnot.add(loopMesh);
        loopGeo.dispose();

        const ribGeo = makeTaperedTube([
            [sgn * 0.016 * S, -0.006 * S, -0.004 * S],
            [sgn * 0.042 * S, -0.075 * S, -0.026 * S],
            [sgn * 0.056 * S, -0.145 * S, -0.040 * S]
        ], [0.018 * S, 0.022 * S, 0.016 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
        bowKnot.add(makeMesh(`apron_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matDress));
        ribGeo.dispose();
    }

    // ---- Neck Bridge, Sculpted Collar & Stethoscope ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.012 * S], [0.094 * S, 0.032 * S], [0.074 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const collarMesh = makeMesh('nurse_collar', collarGeo, matDress);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const stethPts = [
        [-0.082 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), L.torsoD * 0.56],
        [-0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.88), L.torsoD * 0.34],
        [-0.076 * S, trunk.toUpperTorsoY(L.torsoH * 0.99), -0.045 * S],
        [0, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.086 * S],
        [0.076 * S, trunk.toUpperTorsoY(L.torsoH * 0.99), -0.045 * S],
        [0.086 * S, trunk.toUpperTorsoY(L.torsoH * 0.86), L.torsoD * 0.36],
        [0.074 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), L.torsoD * 0.58]
    ];
    const stethGeo = makeTaperedTube(stethPts, 0.010 * S, 20, 8, { profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('nurse_stethoscope', stethGeo, matTrim)));
    stethGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const stethBell = makeMesh('stethoscope_bell', bellGeo, matMetal);
    stethBell.position.set(-0.082 * S, trunk.toUpperTorsoY(L.torsoH * 0.63), L.torsoD * 0.57);
    stethBell.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(stethBell);
    bellGeo.dispose();

    const earTipGeo = new THREE.SphereGeometry(0.013 * S, 8, 8);
    const earTip = makeMesh('stethoscope_eartip', earTipGeo, matMetal, false);
    earTip.position.set(0.074 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), L.torsoD * 0.58);
    trunk.upperTorsoHost.add(earTip);
    earTipGeo.dispose();

    // ---- Head, Undead Vinyl Face, Hair & Headgear ----
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: sgn > 0 ? bioHex : pal.iris,
            pupilShape: 'round', highlightStyle: 'single', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    // Asymmetric stitched cheek plaster on right cheek
    const plasterGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.008 * S, 0.004 * S, 2, 2.4);
    const cheekPlaster = makeMesh('cheek_plaster_r', plasterGeo, matBandage, false);
    snapToSurface(cheekPlaster, headMesh, { parent: trunk.headPivot, azimuthDeg: -36, elevationDeg: -16, normalOffset: 0.002 * S, rollDeg: 18 });
    plasterGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { hasAhoge: true, partXRatio: 0.22 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'nurse_cap') {
        const capPivot = makeOffsetGroup(trunk.headPivot, 'nurse_cap_offset', { rot: [0.06, 0.05, -0.12], pos: [0.012 * S, L.headH * 0.89, 0.02 * S] });
        const capPts = [
            [-0.145 * S, 0], [-0.115 * S, 0.088 * S], [-0.042 * S, 0.118 * S],
            [0.042 * S, 0.118 * S], [0.115 * S, 0.088 * S], [0.145 * S, 0]
        ];
        const capWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
        const capWing = markNamedPart(makeMesh('nurse_cap_crown', capWingGeo, matDress));
        capWing.position.set(0, -0.010 * S, -0.018 * S);
        capPivot.add(capWing);
        capWingGeo.dispose();

        const capBandGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.056 * S, 0.010 * S, 2, 2.4);
        const capBand = makeMesh('nurse_cap_band', capBandGeo, matTrim);
        capBand.position.set(0, 0.004 * S, -0.004 * S);
        capPivot.add(capBand);
        capBandGeo.dispose();

        mountSurfaceDecal('nurse_cap_cross_decal', capWing, capCrossDecalMat, [0.068 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], conformToSurface: 'auto' });

        for (const sgn of [-1, 1]) {
            const pinGeo = makeRoundedBox(0.034 * S, 0.009 * S, 0.012 * S, 0.003 * S, 2, 2.5);
            const pin = makeMesh(`cap_hairpin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matMetal, false);
            pin.position.set(sgn * 0.118 * S, -0.008 * S, 0.014 * S);
            pin.rotation.z = -sgn * 0.24;
            capPivot.add(pin);
            pinGeo.dispose();
        }
    } else if (headgearStyle === 'bandage_wrap') {
        const wrapHost = makeOffsetGroup(trunk.headPivot, 'bandage_wrap_offset', { rot: [0.08, 0, -0.08], pos: [0, L.headH * 0.64, 0] });
        const rHeadband = L.headRx * 1.07;
        for (let b = 0; b < 2; b++) {
            const yOff = (b - 0.5) * 0.040 * S;
            const ringPts = [];
            for (let i = 0; i < 16; i++) {
                const ang = (i / 16) * Math.PI * 2;
                ringPts.push([Math.sin(ang) * rHeadband, yOff + Math.cos(ang * 2) * 0.008 * S, Math.cos(ang) * L.headRz * 1.08]);
            }
            const wrapGeo = makeTaperedTube(ringPts, 0.022 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0] });
            wrapHost.add(markNamedPart(makeMesh(`head_bandage_${b + 1}`, wrapGeo, matBandage)));
            wrapGeo.dispose();
        }
        const tailGeo = makeTaperedTube([
            [rHeadband * 0.86, 0.01 * S, -L.headRz * 0.68],
            [rHeadband * 1.04, -0.06 * S, -L.headRz * 0.92],
            [rHeadband * 0.96, -0.15 * S, -L.headRz * 1.02]
        ], [0.022 * S, 0.020 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1] });
        wrapHost.add(makeMesh('head_bandage_tail', tailGeo, matBandage));
        tailGeo.dispose();
    } else if (headgearStyle === 'surgical_visor') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            bandPts.push([Math.sin(ang) * L.headRx * 1.08, L.headH * 0.66, Math.cos(ang) * L.headRz * 1.08]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 24, 8, { profile: 'strap', aspect: 0.55, closed: true, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('visor_headband', bandGeo, matTrim)));
        bandGeo.dispose();

        const lampGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.030 * S, 0.018 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]
        ], 14);
        const lampHousing = makeMesh('surgical_headlamp', lampGeo, matMetal);
        lampHousing.position.set(0, L.headH * 0.68, L.headRz * 1.06);
        lampHousing.rotation.x = Math.PI * 0.5;
        trunk.headPivot.add(lampHousing);
        lampGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 12);
        const lampLens = makeMesh('surgical_headlamp_lens', lampLensGeo, matBioGlow, false);
        lampLens.position.set(0, 0.026 * S, 0);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.66, L.headRz * 0.45], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
        });
        const visorOff = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            style: 'open_face', visorStyle: 'riot_shield',
            expand: 1.14, faceOpenHalfWDeg: 62, faceTopElevDeg: 28, faceBotElevDeg: -30,
            pivotOrigin: [0, L.headH * 0.20, L.headRz * 0.45]
        });
        visorOff.add(markNamedPart(makeMesh('surgical_face_shield', visorGeo, matGlass, false)));
        visorGeo.dispose();
    }

    // ---- Arms, Puffed Sleeves, Bandage Cuffs & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.045 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.66, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.016 * S
        });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`nurse_sleeve_${side}`, sleeveGeo, matDress)));
        sleeveGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: side === 'l' ? 0.18 : 0.56, yEndFrac: 0.88,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`forearm_wrap_${side}`, cuffGeo, side === 'l' ? matBandage : matTrim));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // ---- Legs, Socks, Asymmetric Shin Bandage & Nurse Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.78, clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`nurse_sock_${side}`, sockGeo, side === 'l' ? matBandage : matDress));
        sockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Optional Back Bio-Serum Medical Pack (`hasMedicalPack`) ----
    if (hasMedicalPack) {
        const packZ = -(L.torsoD * 0.52 + L.packD * 0.44);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4), 0.10);
        const medPack = markNamedPart(makeMesh('bio_med_pack', packGeo, matTrim));
        medPack.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(medPack);
        packGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`pack_mount_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.058 * S, packY + 0.04 * S, -L.torsoD * 0.36],
                [sgn * 0.058 * S, packY + 0.04 * S, packZ + L.packD * 0.28],
                0.016 * S, matMetal, { embed: 0.014 * S, parent: trunk.upperTorsoHost });
        }

        const handleGeo = makeTaperedTube([
            [-0.055 * S, L.packH * 0.44, 0], [-0.045 * S, L.packH * 0.66, 0],
            [0.045 * S, L.packH * 0.66, 0], [0.055 * S, L.packH * 0.44, 0]
        ], 0.011 * S, 12, 8);
        medPack.add(makeMesh('pack_carry_handle', handleGeo, matMetal));
        handleGeo.dispose();

        const gaugeBezelGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
        ], 16);
        const gaugeBezel = makeMesh('pack_pressure_gauge', gaugeBezelGeo, matMetal);
        gaugeBezel.position.set(0, L.packH * 0.24, -L.packD * 0.48);
        gaugeBezel.rotation.x = -Math.PI * 0.5;
        medPack.add(gaugeBezel);
        gaugeBezelGeo.dispose();
        mountSurfaceDecal('pack_gauge_dial', gaugeBezel, gaugeDecalMat, [0.052 * S, 0.052 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });

        for (const sgn of [-1, 1]) {
            const vx = sgn * 0.054 * S;
            const vy = -0.024 * S;
            const vz = -L.packD * 0.52;
            const coreGeo = new THREE.CylinderGeometry(L.rVial * 0.68, L.rVial * 0.68, 0.115 * S, 12);
            const coreMesh = makeMesh(`serum_core_${sgn > 0 ? 'l' : 'r'}`, coreGeo, matBioGlow, false);
            coreMesh.position.set(vx, vy, vz);
            medPack.add(coreMesh);
            coreGeo.dispose();

            const glassGeo = new THREE.CylinderGeometry(L.rVial, L.rVial, 0.135 * S, 14);
            const glassMesh = makeMesh(`serum_vial_${sgn > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
            glassMesh.position.set(vx, vy, vz);
            medPack.add(glassMesh);
            glassGeo.dispose();

            for (const endSgn of [-1, 1]) {
                const capGeo = makeLatheProfile([
                    [0, 0], [L.rVial * 1.16, 0], [L.rVial * 1.16, 0.018 * S], [L.rVial * 0.92, 0.024 * S], [0, 0.024 * S]
                ], 14);
                const cap = makeMesh(`serum_cap_${sgn > 0 ? 'l' : 'r'}_${endSgn > 0 ? 't' : 'b'}`, capGeo, matMetal);
                cap.position.set(vx, vy + endSgn * 0.068 * S - (endSgn > 0 ? 0.004 * S : 0.020 * S), vz);
                medPack.add(cap);
                capGeo.dispose();
            }
        }

        const ivTubeGeo = makeTaperedTube([
            [-0.054 * S, packY + 0.06 * S, packZ - L.packD * 0.45],
            [-0.125 * S, packY + 0.14 * S, packZ + 0.03 * S],
            [-0.132 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), 0.02 * S],
            [-0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.78), L.torsoD * 0.52]
        ], 0.009 * S, 16, 8);
        trunk.upperTorsoHost.add(makeMesh('bio_iv_tube', ivTubeGeo, matBioGlow, false));
        ivTubeGeo.dispose();
    }

    // ---- Mandatory & Role-Specific Sockets + Analytical Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.04 * S, 0.04 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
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
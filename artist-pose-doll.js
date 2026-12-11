// Asset: artist_pose_doll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi wooden BJD artist pose doll with exposed ball joints, proportion dial & studio sash.
export const meta = {
    id: 'artist_pose_doll',
    name: 'Artist Pose Doll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'pose_doll', 'mannequin', 'studio', 'wooden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beechwood_studio', options: ['beechwood_studio', 'walnut_atelier', 'porcelain_bjd'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        jointHardwareTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasStudioSash: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Beechwood Studio', values: { colorway: 'beechwood_studio', accentColor: '', buildWidth: 1.0, jointHardwareTier: 2, hasStudioSash: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Lay Figure', values: { colorway: 'beechwood_studio', accentColor: '', buildWidth: 0.88, jointHardwareTier: 1, hasStudioSash: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Atelier', values: { colorway: 'walnut_atelier', accentColor: '', buildWidth: 1.18, jointHardwareTier: 3, hasStudioSash: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Porcelain Calibration', values: { colorway: 'porcelain_bjd', accentColor: '#00E5FF', buildWidth: 1.0, jointHardwareTier: 3, hasStudioSash: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Study', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', buildWidth: 0.94, jointHardwareTier: 2, hasStudioSash: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_studio_easel', 'artist_drafting_stool', 'charcoal_sketch_palette', 'articulated_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beechwood_studio', 'walnut_atelier', 'porcelain_bjd'], 'beechwood_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const jointHardwareTier = clampInt(options.jointHardwareTier, 1, 3, 2);
    const hasStudioSash = options.hasStudioSash !== undefined ? Boolean(options.hasStudioSash) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, jointHardwareTier, hasStudioSash, nightMode, scale: S });

    const PALETTES = {
        beechwood_studio: { wood: '#C99A6B', joint: '#8E5F36', dark: '#5C3A1E', metal: '#D4A24C', fabric: '#3B7A5E', gem: '#FF9E2C', woodRough: 0.68 },
        walnut_atelier: { wood: '#7D5130', joint: '#4E311C', dark: '#362114', metal: '#E0B45A', fabric: '#A83B4B', gem: '#FF9E2C', woodRough: 0.66 },
        porcelain_bjd: { wood: '#EFEAE0', joint: '#B2AAA0', dark: '#525964', metal: '#B8C4D0', fabric: '#2F6FD6', gem: '#00E5FF', woodRough: 0.42 }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beechwood_studio;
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
        rShoulderBall: 0.056 * S,
        rElbowBall: 0.044 * S,
        rWristBall: 0.034 * S,
        rHipBall: 0.064 * S,
        rKneeBall: 0.052 * S,
        rAnkleBall: 0.040 * S,
        rNeckBall: 0.058 * S,
        rWaistBall: 0.072 * S
    });

    const matWoodPrimary = makeMat('mat_doll_wood', 'wood_natural', {
        color: pal.wood, roughness: pal.woodRough, metalness: 0.03,
        aoBottom: 0.78, microKind: 'wood'
    });
    const matWoodJoint = makeMat('mat_doll_joint', 'secondary_trim', {
        color: pal.joint, roughness: 0.54, metalness: 0.04,
        aoBottom: 0.74, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_doll_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.76, metalness: 0.03,
        aoBottom: 0.72, microKind: 'wood'
    });
    const matMetal = makeMat('mat_doll_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matFabric = makeMat('mat_doll_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_doll_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('mat_doll_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F7EFE2';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4A3525';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8E5F36';
        ctx.lineWidth = w * 0.02;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.62 : r * 0.74;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.45, cy);
        ctx.lineTo(cx + r * 0.45, cy);
        ctx.moveTo(cx, cy - r * 0.45);
        ctx.lineTo(cx, cy + r * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#362114';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1:4', cx, cy + r * 0.38, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beechwood_studio;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doll_wood) {
            matByName.mat_doll_wood.color.set(p.wood);
            setBasePbr(matByName.mat_doll_wood, { roughness: p.woodRough });
        }
        if (matByName.mat_doll_joint) matByName.mat_doll_joint.color.set(p.joint);
        if (matByName.mat_doll_dark) matByName.mat_doll_dark.color.set(p.dark);
        if (matByName.mat_doll_metal) matByName.mat_doll_metal.color.set(p.metal);
        if (matByName.mat_doll_fabric) matByName.mat_doll_fabric.color.set(p.fabric);
        if (matByName.mat_doll_core) {
            matByName.mat_doll_core.color.set(g);
            setDayEmissive(matByName.mat_doll_core, g, 0.20);
            setNightEmissive(matByName.mat_doll_core, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_block', pelvisGeo, matWoodPrimary));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const waistBall = makeMesh('waist_joint_ball', new THREE.SphereGeometry(L.rWaistBall, 14, 12), matWoodJoint);
    waistBall.position.set(0, L.torsoLocalY, 0);
    trunk.hipsPivot.add(waistBall);

    const waistRingGeo = makeLatheProfile([
        [0, 0], [L.rWaistBall * 1.18, 0], [L.rWaistBall * 1.24, 0.012 * S],
        [L.rWaistBall * 1.18, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const waistRing = makeMesh('waist_collar_ring', waistRingGeo, matMetal);
    waistRing.position.set(0, L.torsoLocalY - 0.012 * S, 0);
    trunk.hipsPivot.add(waistRing);
    waistRingGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('doll_torso', torsoSpec.makeTorsoGeo(), matWoodPrimary));
    trunk.torsoPivot.add(torsoMesh);

    const chestBlockGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.006 * S, thickness: 0.014 * S
    });
    const chestBlock = markNamedPart(makeMesh('doll_ribcage_block', chestBlockGeo, matWoodPrimary));
    chestBlock.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestBlock);
    chestBlockGeo.dispose();

    const waistBandGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.012 * S
    });
    trunk.torsoPivot.add(makeMesh('doll_waist_band', waistBandGeo, matWoodJoint));
    waistBandGeo.dispose();

    const discPts = [];
    const rMedallion = 0.052 * S;
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        discPts.push([Math.cos(a) * rMedallion, Math.sin(a) * rMedallion]);
    }
    const bezelGeo = makeBeveledExtrude(discPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.004 * S);
    const chestBezel = markNamedPart(makeMesh('chest_medallion_bezel', bezelGeo, matMetal));
    chestBezel.position.set(chestFrontPos[0], trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2]);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('chest_proportion_dial', chestBezel, dialDecalMat, [rMedallion * 1.62, rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestFrontPos[0], trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2] + 0.012 * S
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });
    const corePip = makeMesh('chest_core_pip', new THREE.SphereGeometry(0.011 * S, 10, 8), matGem, false);
    corePivot.add(corePip);

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const spinePlateGeo = makeRoundedBox(0.072 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', spinePlateGeo, matWoodJoint));
    spinePlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const rivet = makeMesh(`back_spine_rivet_${i + 1}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matMetal, false);
        rivet.position.set(0, trunk.toUpperTorsoY(L.torsoH * (0.40 + i * 0.18)), backPos[2] - 0.015 * S);
        trunk.upperTorsoHost.add(rivet);
    }

    const keyHubGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const keyHub = makeMesh('back_tension_housing', keyHubGeo, matMetal);
    keyHub.rotation.x = -Math.PI * 0.5;
    keyHub.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), backPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(keyHub);
    keyHubGeo.dispose();

    const tensionKeyPivot = mountPivotAtLocal('tension_key_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.torsoH * 0.72), backPos[2] - 0.032 * S
    ], { role: 'tension_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });
    const keyStem = makeMesh('tension_key_stem', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 8), matMetal);
    keyStem.rotation.x = Math.PI * 0.5;
    tensionKeyPivot.add(keyStem);
    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.046 * S, 0.034 * S, 0.010 * S, 0.004 * S, 2, 2.3);
        const wing = makeMesh(`tension_key_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matMetal);
        wing.position.set(sgn * 0.028 * S, 0, -0.012 * S);
        tensionKeyPivot.add(wing);
        wingGeo.dispose();
    }
    const backKeyPip = makeMesh('back_key_pip', new THREE.SphereGeometry(0.009 * S, 8, 6), matGem, false);
    backKeyPip.position.set(0, 0, -0.018 * S);
    tensionKeyPivot.add(backKeyPip);

    if (jointHardwareTier >= 3) {
        const lumbarRingGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0, 0.016 * S]
        ], 16);
        const lumbarDial = makeMesh('back_lumbar_dial', lumbarRingGeo, matMetal);
        lumbarDial.rotation.x = -Math.PI * 0.5;
        lumbarDial.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.28), backPos[2] - 0.006 * S);
        trunk.upperTorsoHost.add(lumbarDial);
        lumbarRingGeo.dispose();
    }

    const neckBall = makeMesh('neck_joint_ball', new THREE.SphereGeometry(L.rNeckBall, 14, 12), matWoodJoint);
    neckBall.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.005 * S), 0);
    trunk.upperTorsoHost.add(neckBall);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 12), matWoodPrimary);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.014 * S], [0.068 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const neckCollar = makeMesh('neck_collar_ring', neckCollarGeo, matWoodDark);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('doll_head', makeVinylHead(L.headH, 20), matWoodPrimary));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.wood, skinMat: matWoodPrimary
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWoodPrimary }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    const headCenterY = L.headH * 0.46;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.006 * S);
        const earGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const earDisc = makeMesh(`head_ear_disc_${side}`, earGeo, matWoodJoint);
        earDisc.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        earDisc.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
        trunk.headPivot.add(earDisc);
        earGeo.dispose();

        const earPin = makeMesh(`head_ear_pin_${side}`, new THREE.SphereGeometry(0.014 * S, 10, 8), matMetal, false);
        earPin.position.set(earPt[0] + sgn * 0.022 * S, headCenterY + earPt[1], earPt[2]);
        trunk.headPivot.add(earPin);
    }

    const crownPt = evalVinylHeadPoint(L.headH, 0, 90, -0.004 * S);
    const crownStudGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.026 * S, 0.014 * S], [0, 0.016 * S]
    ], 14);
    const crownStud = makeMesh('head_crown_stud', crownStudGeo, matMetal);
    crownStud.position.set(crownPt[0], headCenterY + crownPt[1], crownPt[2]);
    trunk.headPivot.add(crownStud);
    crownStudGeo.dispose();

    const meridianPts = [];
    for (let i = 0; i <= 7; i++) {
        const el = 78 - i * 13;
        const p = evalVinylHeadPoint(L.headH, 180, el, 0.004 * S);
        meridianPts.push([p[0], headCenterY + p[1], p[2]]);
    }
    const meridianGeo = makeTaperedTube(meridianPts, [0.010 * S, 0.012 * S, 0.012 * S, 0.008 * S], 14, 8, {
        profile: 'd_trim', widthHint: [1, 0, 0]
    });
    trunk.headPivot.add(makeMesh('head_loomis_arc_back', meridianGeo, matWoodJoint));
    meridianGeo.dispose();

    const pencilHost = evalVinylHeadPoint(L.headH, -88, 10, 0.012 * S);
    const pencilShaft = makeMesh('artist_pencil_shaft', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.22 * S, 6), matFabric);
    pencilShaft.position.set(pencilHost[0] - 0.012 * S, headCenterY + pencilHost[1] + 0.010 * S, pencilHost[2] - 0.005 * S);
    pencilShaft.rotation.set(1.18, 0.14, 0.08);
    trunk.headPivot.add(pencilShaft);

    const pencilTip = makeMesh('artist_pencil_tip', new THREE.ConeGeometry(0.010 * S, 0.032 * S, 6), matWoodPrimary);
    pencilTip.position.set(pencilHost[0] - 0.022 * S, headCenterY + pencilHost[1] + 0.056 * S, pencilHost[2] + 0.105 * S);
    pencilTip.rotation.set(1.18, 0.14, 0.08);
    trunk.headPivot.add(pencilTip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shoulderY = trunk.toUpperTorsoY(L.shoulderLocalY);
        const shoulderBall = makeMesh(`shoulder_ball_${side}`, new THREE.SphereGeometry(L.rShoulderBall, 14, 12), matWoodJoint);
        shoulderBall.position.set(sgn * L.shoulderHalfW, shoulderY, 0);
        trunk.upperTorsoHost.add(shoulderBall);

        const arm = makeSkinnedLimb(`arm_${side}`, matWoodPrimary, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, shoulderY, 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.70, yEndFrac: 0.94,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_collar_${side}`, upperCuffGeo, matWoodJoint));
        upperCuffGeo.dispose();

        const elbowBall = makeMesh(`elbow_ball_${side}`, new THREE.SphereGeometry(L.rElbowBall, 12, 10), matWoodJoint);
        arm.lowerBone.add(elbowBall);

        const lowerCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.34,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`forearm_cuff_${side}`, lowerCuffGeo, matWoodDark));
        lowerCuffGeo.dispose();

        if (jointHardwareTier >= 2) {
            const shoulderBolt = makeMesh(`shoulder_bolt_${side}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 8), matMetal, false);
            shoulderBolt.rotation.z = Math.PI * 0.5;
            shoulderBolt.position.set(sgn * (L.shoulderHalfW + L.rShoulderBall * 0.88), shoulderY, 0);
            trunk.upperTorsoHost.add(shoulderBolt);

            const elbowBolt = makeMesh(`elbow_bolt_${side}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 8), matMetal, false);
            elbowBolt.rotation.z = Math.PI * 0.5;
            elbowBolt.position.set(sgn * (L.rElbowBall * 0.90), 0, 0);
            arm.lowerBone.add(elbowBolt);
        }

        if (jointHardwareTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), shoulderY + 0.036 * S, 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.018 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`shoulder_caliper_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const wristHost = handPivot ?? arm.lowerAttachFrame;
        const wristBall = makeMesh(`wrist_ball_${side}`, new THREE.SphereGeometry(L.rWristBall, 12, 10), matWoodJoint);
        if (!handPivot) {
            wristBall.position.set(arm.endInAttachFrame[0], arm.endInAttachFrame[1], arm.endInAttachFrame[2]);
        }
        wristHost.add(wristBall);

        const mitten = buildVinylMittenHand(side, wristHost, matWoodPrimary, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipBall = makeMesh(`hip_ball_${side}`, new THREE.SphereGeometry(L.rHipBall, 14, 12), matWoodJoint);
        hipBall.position.set(sgn * L.hipSpreadX, 0, 0);
        trunk.hipsPivot.add(hipBall);

        const leg = makeSkinnedLimb(`leg_${side}`, matWoodPrimary, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.70, yEndFrac: 0.94,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_collar_${side}`, thighCuffGeo, matWoodJoint));
        thighCuffGeo.dispose();

        const kneeBall = makeMesh(`knee_ball_${side}`, new THREE.SphereGeometry(L.rKneeBall, 12, 10), matWoodJoint);
        leg.lowerBone.add(kneeBall);

        const shinCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.34,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_collar_${side}`, shinCuffGeo, matWoodDark));
        shinCuffGeo.dispose();

        if (jointHardwareTier >= 2) {
            const kneeBolt = makeMesh(`knee_bolt_${side}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 8), matMetal, false);
            kneeBolt.rotation.z = Math.PI * 0.5;
            kneeBolt.position.set(sgn * (L.rKneeBall * 0.90), 0, 0);
            leg.lowerBone.add(kneeBolt);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const ankleHost = footPivot ?? leg.lowerAttachFrame;
        const ankleBall = makeMesh(`ankle_ball_${side}`, new THREE.SphereGeometry(L.rAnkleBall, 12, 10), matWoodJoint);
        if (!footPivot) {
            ankleBall.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
        }
        ankleHost.add(ankleBall);

        buildStylizedBoot(side, ankleHost, {
            leather: matWoodPrimary, sole: matWoodDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: jointHardwareTier >= 2 });
    }

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_tool_pouch_l', hipPouchGeo, matWoodDark));
    hipPouch.position.set(pelvisW * 0.50 + 0.020 * S, 0.025 * S, 0.018 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const hipClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal, false);
    hipClasp.position.set(pelvisW * 0.50 + 0.048 * S, 0.036 * S, 0.024 * S);
    trunk.hipsPivot.add(hipClasp);

    if (hasStudioSash) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.34, L.torsoH * 0.88, 0.01 * S],
            [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
            { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.042 * S, strapThick: 0.009 * S }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('studio_measure_strap', strapGeo, matFabric)));
        strapGeo.dispose();

        const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.55, 0.024 * S);
        const strapClasp = makeMesh('studio_strap_clasp', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal, false);
        strapClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
        trunk.torsoPivot.add(strapClasp);

        buildHumanoidScarf(torsoSpec, trunk, matFabric, { scale: S, side: 'l', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: jointHardwareTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52 + 0.032 * S, 0.035 * S, 0.018 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_doll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
// Asset: articulated_wooden_manikin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artist's wooden manikin with exposed BJD ball joints, brass tension hardware, and studio accessories.
// Supports lite_11 & standard_15 biped_humanoid rigs, 6-channel facial morphs, and blind-plug sockets.

export const meta = {
    id: 'articulated_wooden_manikin',
    name: 'Articulated Wooden Manikin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'manikin', 'wooden', 'artisan', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_natural', options: ['beech_natural', 'walnut_atelier', 'ebony_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        jointHardwareTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasStudioGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural Beech Atelier', values: { colorway: 'beech_natural', accentColor: '', buildWidth: 1.0, jointHardwareTier: 2, hasStudioGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Lay Figure', values: { colorway: 'beech_natural', accentColor: '', buildWidth: 0.88, jointHardwareTier: 1, hasStudioGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Walnut Figure', values: { colorway: 'walnut_atelier', accentColor: '', buildWidth: 1.18, jointHardwareTier: 3, hasStudioGear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ebony Studio Night', values: { colorway: 'ebony_lacquer', accentColor: '#00E5FF', buildWidth: 1.0, jointHardwareTier: 3, hasStudioGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sculpted Walnut Bare', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', buildWidth: 0.94, jointHardwareTier: 2, hasStudioGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['artist_wooden_easel', 'brass_drafting_caliper', 'studio_sketch_stool', 'charcoal_pencil_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_natural', 'walnut_atelier', 'ebony_lacquer'], 'beech_natural');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const jointHardwareTier = clampInt(options.jointHardwareTier, 1, 3, 2);
    const hasStudioGear = options.hasStudioGear !== undefined ? Boolean(options.hasStudioGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, jointHardwareTier, hasStudioGear, nightMode, scale: S });

    const PALETTES = {
        beech_natural: {
            woodPrimary: '#C99A6B', woodInlay: '#DFBA8F', woodDark: '#6E4726',
            metal: '#D4A24C', strap: '#E8DCC8', leather: '#5A3A22',
            iris: '#4A2F1B', blush: '#D97B66', gem: '#FF9E2C'
        },
        walnut_atelier: {
            woodPrimary: '#845938', woodInlay: '#A4754F', woodDark: '#472D1A',
            metal: '#C9984A', strap: '#D2C6B2', leather: '#3E2718',
            iris: '#2E1D12', blush: '#B8624E', gem: '#FF9E2C'
        },
        ebony_lacquer: {
            woodPrimary: '#3D424C', woodInlay: '#5A6170', woodDark: '#262A32',
            metal: '#B8C4D0', strap: '#C93B4B', leather: '#2A2D36',
            iris: '#1F232B', blush: '#9C5A5A', gem: '#00E5FF'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beech_natural;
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
        rWaistBall: 0.072 * S,
        rHipBall: 0.064 * S,
        rShoulderBall: 0.056 * S,
        rElbowBall: 0.046 * S,
        rWristBall: 0.036 * S,
        rKneeBall: 0.054 * S,
        rMedallion: 0.052 * S
    });

    const matWoodPrimary = makeMat('mat_wood_primary', 'wood_natural', {
        color: pal.woodPrimary, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', aoBottom: 0.72
    });
    const matWoodInlay = makeMat('mat_wood_inlay', 'primary_surface', {
        color: pal.woodInlay, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'wood', aoBottom: 0.76
    });
    const matWoodDark = makeMat('mat_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', aoBottom: 0.68
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matStrap = makeMat('mat_studio_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_studio_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
    });
    const matBlush = makeMat('mat_wood_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.54, metalness: 0.02
    });
    const matGlow = makeMat('mat_calibration_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalChest = makeCanvasDecal('mat_decal_chest_protractor', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#F2E5CF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? rOuter * 0.66 : rOuter * 0.76;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.88, cy + Math.sin(a) * rOuter * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#B85D3B';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.52, cy);
        ctx.lineTo(cx + rOuter * 0.52, cy);
        ctx.moveTo(cx, cy - rOuter * 0.52);
        ctx.lineTo(cx, cy + rOuter * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#472D1A';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1:1', cx, cy + rOuter * 0.34, rOuter * 0.72);
    }, { size: 512, roughness: 0.42, metalness: 0.05, clipCircle: true });

    const matDecalBack = makeCanvasDecal('mat_decal_back_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#472D1A';
        ctx.lineWidth = w * 0.035;
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.fillStyle = '#472D1A';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.40, w * 0.72);
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('FIG. 01 · MMXXVI', w * 0.5, h * 0.66, w * 0.72);
    }, { width: 256, height: 192, roughness: 0.65, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_natural;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.woodPrimary);
        if (matByName.mat_wood_inlay) matByName.mat_wood_inlay.color.set(p.woodInlay);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_studio_strap) matByName.mat_studio_strap.color.set(p.strap);
        if (matByName.mat_studio_leather) matByName.mat_studio_leather.color.set(p.leather);
        if (matByName.mat_wood_blush) matByName.mat_wood_blush.color.set(p.blush);
        if (matByName.mat_calibration_gem) {
            matByName.mat_calibration_gem.color.set(g);
            setDayEmissive(matByName.mat_calibration_gem, g, 0.18);
            setNightEmissive(matByName.mat_calibration_gem, g, 1.35);
        }
    });

    const makeLatheSphereGeo = (r, seg = 14) => {
        const pts = [[0, -r]];
        const steps = 8;
        for (let i = 1; i < steps; i++) {
            const a = -Math.PI * 0.5 + (i / steps) * Math.PI;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        pts.push([0, r]);
        return makeLatheProfile(pts, seg);
    };

    const makeCirclePts = (r, count = 16) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    // Pelvis & exposed wooden waist ball joint
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisMesh = markNamedPart(makeMesh('pelvis_block', pelvisGeo, matWoodPrimary));
    pelvisMesh.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisMesh);
    pelvisGeo.dispose();

    const pelvisTrimGeo = makeRoundedBox(pelvisW * 0.86, 0.036 * S, pelvisD * 0.86, 0.012 * S, 2, 2.4, 1.0);
    const pelvisTrim = makeMesh('pelvis_lower_cap', pelvisTrimGeo, matWoodDark);
    pelvisTrim.position.set(0, -0.046 * S, 0);
    trunk.hipsPivot.add(pelvisTrim);
    pelvisTrimGeo.dispose();

    const waistBallGeo = makeLatheSphereGeo(L.rWaistBall, 14);
    const waistBall = markNamedPart(makeMesh('waist_ball_joint', waistBallGeo, matWoodDark));
    waistBall.position.set(0, L.torsoLocalY + 0.005 * S, 0);
    trunk.hipsPivot.add(waistBall);
    waistBallGeo.dispose();

    const waistRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rWaistBall * 1.08, -0.012 * S],
        [L.rWaistBall * 1.14, 0], [L.rWaistBall * 1.08, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const waistRing = makeMesh('waist_brass_ring', waistRingGeo, matBrass);
    waistRing.position.set(0, L.torsoLocalY + 0.005 * S, 0);
    trunk.hipsPivot.add(waistRing);
    waistRingGeo.dispose();

    // Sculpted wooden ribcage torso & conformed chest planes
    const torsoMesh = markNamedPart(makeMesh('manikin_torso', torsoSpec.makeTorsoGeo(), matWoodPrimary));
    trunk.torsoPivot.add(torsoMesh);

    const waistCollarGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, 0.095 * S, {
        isTrimBand: true, clearance: 0.007 * S, thickness: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('torso_waist_collar', waistCollarGeo, matWoodDark)));
    waistCollarGeo.dispose();

    const chestPlaneGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const chestPlane = markNamedPart(makeMesh('torso_chest_plane', chestPlaneGeo, matWoodInlay));
    chestPlane.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlane);
    chestPlaneGeo.dispose();

    // Chest circular calibration protractor medallion + decal
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.003 * S);
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCirclePts(L.rMedallion, 16), 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const chestMedallion = markNamedPart(makeMesh('chest_medallion_frame', medGeo, matBrass));
    chestMedallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    mountSurfaceDecal('chest_protractor_decal', chestMedallion, matDecalChest, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const gemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, 0, 0.004 * S);
    const chestGemGeo = makeLatheSphereGeo(0.018 * S, 10);
    const chestGem = makeMesh('chest_plumb_gem', chestGemGeo, matGlow, false);
    chestGem.position.set(gemPos[0], trunk.toUpperTorsoY(gemPos[1]), gemPos[2]);
    trunk.upperTorsoHost.add(chestGem);
    chestGemGeo.dispose();

    // Dedicated back-view focal anchor: dorsal spine plate, brass stand-rod boss, tension dial & maker stamp
    const backUpperPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.004 * S);
    const backPlateGeo = makeRoundedBox(0.145 * S * buildWidth, 0.16 * S, 0.022 * S, 0.007 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('back_spine_plate', backPlateGeo, matWoodInlay));
    backPlate.position.set(0, trunk.toUpperTorsoY(backUpperPos[1]), backUpperPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('back_maker_decal', backPlate, matDecalBack, [0.115 * S * buildWidth, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backBossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.28, Math.PI, 0.002 * S);
    const bossGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.024 * S, 0.016 * S],
        [0.026 * S, 0.038 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const backRodBoss = markNamedPart(makeMesh('back_stand_rod_boss', bossGeo, matBrass));
    backRodBoss.rotation.x = -Math.PI * 0.5;
    backRodBoss.position.set(0, trunk.toUpperTorsoY(backBossPos[1]), backBossPos[2] + 0.008 * S);
    trunk.upperTorsoHost.add(backRodBoss);
    bossGeo.dispose();

    const backGemGeo = makeLatheSphereGeo(0.013 * S, 10);
    const backDialGem = makeMesh('back_tension_gem', backGemGeo, matGlow, false);
    backDialGem.position.set(0, trunk.toUpperTorsoY(backUpperPos[1] + 0.056 * S), backUpperPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backDialGem);
    backGemGeo.dispose();

    // Neck dowel, clavicle ring & exposed neck ball joint
    const neckCollarGeo = makeLatheProfile([
        [0, -0.014 * S], [0.082 * S, -0.014 * S], [0.076 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const neckCollar = makeMesh('clavicle_socket_ring', neckCollarGeo, matWoodDark);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, -0.058 * S], [0.058 * S, -0.058 * S], [0.050 * S, 0], [0.054 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matWoodPrimary);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const neckBallGeo = makeLatheSphereGeo(0.054 * S, 12);
    const neckBall = makeMesh('neck_ball_joint', neckBallGeo, matWoodDark);
    neckBall.position.set(0, 0.012 * S, 0);
    trunk.headPivot.add(neckBall);
    neckBallGeo.dispose();

    // Sculpted vinyl-chibi wooden manikin head + anatomical planes + eyes + 6-channel morphs
    const headMesh = markNamedPart(makeMesh('manikin_head', makeVinylHead(L.headH, 20), matWoodPrimary));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, scleraColor: '#F3E6D3',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true,
            showEyelid: true, eyelidColor: pal.woodPrimary, skinMat: matWoodPrimary
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheSphereGeo(0.022 * S, 10);
        const blush = makeMesh(`cheek_stain_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.scale.set(1.25, 0.65, 0.35);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matWoodPrimary, nose: matWoodInlay, lip: matWoodDark
    }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    // Sagittal wooden centerline strip over crown & occiput (never entering face below el=46 deg)
    const crownPts = [];
    for (const [az, el] of [[0, 48], [0, 68], [0, 88], [180, 74], [180, 48], [180, 20]]) {
        const p = evalVinylHeadPoint(L.headH, az, el, 0.005 * S);
        crownPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
    }
    const crownRibGeo = makeTaperedTube(crownPts, [0.009 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S], 14, 8, {
        profile: 'd_trim', widthHint: [1, 0, 0]
    });
    trunk.headPivot.add(makeMesh('head_centerline_rib', crownRibGeo, matWoodDark));
    crownRibGeo.dispose();

    const crownPlugGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.032 * S, 0.016 * S], [0, 0.018 * S]
    ], 14);
    const crownPlug = makeMesh('head_crown_dowel', crownPlugGeo, matBrass);
    crownPlug.position.set(0, L.headH * 0.91, 0);
    trunk.headPivot.add(crownPlug);
    crownPlugGeo.dispose();

    // Turned wooden ear discs + brass temple pins
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.003 * S);
        const earGeo = makeLatheProfile([
            [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.038 * S, 0.004 * S],
            [0.028 * S, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const earDisc = makeMesh(`head_ear_disc_${side}`, earGeo, matWoodInlay);
        earDisc.rotation.z = -sgn * Math.PI * 0.5;
        earDisc.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
        trunk.headPivot.add(earDisc);
        earGeo.dispose();

        const earPinGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.012 * S, 0.010 * S], [0, 0.011 * S]
        ], 10);
        const earPin = makeMesh(`head_ear_pin_${side}`, earPinGeo, matBrass);
        earPin.rotation.z = -sgn * Math.PI * 0.5;
        earPin.position.set(earPt[0] + sgn * 0.010 * S, earPt[1] + L.headH * 0.46, earPt[2]);
        trunk.headPivot.add(earPin);
        earPinGeo.dispose();
    }

    // Articulated arms with exposed wooden ball joints, turned wooden sleeves & mitten hands
    const rPin = 0.015 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWoodPrimary, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.048 * S, rJoint: 0.040 * S, rEnd: 0.034 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const shBallGeo = makeLatheSphereGeo(L.rShoulderBall, 12);
        arm.upperAttachFrame.add(makeMesh(`shoulder_ball_${side}`, shBallGeo, matWoodDark));
        shBallGeo.dispose();

        const upArmGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.82,
            clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_wood_${side}`, upArmGeo, matWoodInlay));
        upArmGeo.dispose();

        const elBallGeo = makeLatheSphereGeo(L.rElbowBall, 12);
        arm.lowerAttachFrame.add(makeMesh(`elbow_ball_${side}`, elBallGeo, matWoodDark));
        elBallGeo.dispose();

        const foreArmGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.82,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.003 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`forearm_wood_${side}`, foreArmGeo, matWoodInlay));
        foreArmGeo.dispose();

        const wrBallGeo = makeLatheSphereGeo(L.rWristBall, 10);
        const wristBall = makeMesh(`wrist_ball_${side}`, wrBallGeo, matWoodDark);
        wristBall.position.set(arm.endInAttachFrame[0], arm.endInAttachFrame[1], arm.endInAttachFrame[2]);
        arm.lowerAttachFrame.add(wristBall);
        wrBallGeo.dispose();

        if (jointHardwareTier >= 2) {
            const elPinGeo = makeLatheProfile([[0, -0.008 * S], [rPin, -0.008 * S], [rPin * 0.82, 0.010 * S], [0, 0.010 * S]], 10);
            const elPin = makeMesh(`elbow_pin_${side}`, elPinGeo, matBrass);
            elPin.rotation.z = -sgn * Math.PI * 0.5;
            elPin.position.set(sgn * (L.rElbowBall * 0.86), 0, 0);
            arm.lowerAttachFrame.add(elPin);
            elPinGeo.dispose();

            const shPinGeo = makeLatheProfile([[0, -0.008 * S], [rPin * 1.15, -0.008 * S], [rPin * 0.92, 0.011 * S], [0, 0.011 * S]], 10);
            const shPin = makeMesh(`shoulder_pin_${side}`, shPinGeo, matBrass);
            shPin.rotation.z = -sgn * Math.PI * 0.5;
            shPin.position.set(sgn * (L.rShoulderBall * 0.88), 0, 0);
            arm.upperAttachFrame.add(shPin);
            shPinGeo.dispose();
        }

        if (jointHardwareTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / pW, 1.4 / (0.128 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matWoodDark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const cuffRingGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.80,
                clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`forearm_brass_ring_${side}`, cuffRingGeo, matBrass));
            cuffRingGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWoodPrimary, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Articulated legs with hip/knee ball joints, turned wooden sleeves & sculpted wooden feet
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipBallGeo = makeLatheSphereGeo(L.rHipBall, 12);
        const hipBall = makeMesh(`hip_ball_${side}`, hipBallGeo, matWoodDark);
        hipBall.position.set(sgn * L.hipSpreadX, 0, 0);
        trunk.hipsPivot.add(hipBall);
        hipBallGeo.dispose();

        const leg = makeSkinnedLimb(`leg_${side}`, matWoodPrimary, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.84,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_wood_${side}`, thighGeo, matWoodInlay));
        thighGeo.dispose();

        const kneeBallGeo = makeLatheSphereGeo(L.rKneeBall, 12);
        leg.lowerAttachFrame.add(makeMesh(`knee_ball_${side}`, kneeBallGeo, matWoodDark));
        kneeBallGeo.dispose();

        const shinGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.003 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wood_${side}`, shinGeo, matWoodInlay));
        shinGeo.dispose();

        if (jointHardwareTier >= 2) {
            const knPinGeo = makeLatheProfile([[0, -0.009 * S], [rPin * 1.1, -0.009 * S], [rPin * 0.88, 0.011 * S], [0, 0.011 * S]], 10);
            const knPin = makeMesh(`knee_pin_${side}`, knPinGeo, matBrass);
            knPin.rotation.z = -sgn * Math.PI * 0.5;
            knPin.position.set(sgn * (L.rKneeBall * 0.88), 0, 0);
            leg.lowerAttachFrame.add(knPin);
            knPinGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matWoodPrimary, sole: matWoodDark, hardware: matBrass
        }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: jointHardwareTier >= 2
        });
    }

    // Hero Asymmetry: studio measuring-tape cross-strap, left hip tool pouch & right waist wingnut
    if (hasStudioGear) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.36, L.torsoH * 0.90, 0.015 * S],
            [-L.torsoW * 0.42, 0.08 * S, 0.015 * S],
            { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.009 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('studio_cross_strap', strapGeo, matStrap)));
        strapGeo.dispose();

        const pouchGeo = makeRoundedBox(0.056 * S, 0.11 * S, 0.082 * S, 0.014 * S, 2, 2.3);
        const hipPouch = markNamedPart(makeMesh('hip_tool_pouch_l', pouchGeo, matLeather));
        hipPouch.position.set(pelvisW * 0.5 + 0.016 * S, 0.015 * S, 0.018 * S);
        hipPouch.rotation.z = -0.10;
        trunk.hipsPivot.add(hipPouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.036 * S, 0.004 * S, 2, 2.5);
        const pouchClasp = makeMesh('hip_pouch_clasp', claspGeo, matBrass);
        pouchClasp.position.set(pelvisW * 0.5 + 0.042 * S, 0.038 * S, 0.018 * S);
        trunk.hipsPivot.add(pouchClasp);
        claspGeo.dispose();

        const stylusGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.115 * S], [0.002 * S, 0.145 * S], [0, 0.145 * S]
        ], 8);
        const stylus = makeMesh('charcoal_stylus', stylusGeo, matWoodDark);
        stylus.position.set(pelvisW * 0.5 + 0.018 * S, 0.015 * S, 0.032 * S);
        stylus.rotation.set(0.16, 0, -0.14);
        trunk.hipsPivot.add(stylus);
        stylusGeo.dispose();

        const wingnutGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const waistWingnut = makeMesh('waist_tension_wingnut_r', wingnutGeo, matBrass);
        waistWingnut.position.set(-(L.rWaistBall + 0.016 * S), L.torsoLocalY + 0.005 * S, 0.012 * S);
        trunk.hipsPivot.add(waistWingnut);
        wingnutGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.06 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: jointHardwareTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.02 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_manikin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
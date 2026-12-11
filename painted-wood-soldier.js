// Asset: painted_wood_soldier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi painted wooden toy soldier with articulated brass wind-up key, headgear variants & 11/15-bone hybrid rig.

export const meta = {
    id: 'painted_wood_soldier',
    name: 'Painted Wood Soldier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'soldier', 'toy', 'wood', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_scarlet', options: ['royal_scarlet', 'hussar_cobalt', 'emerald_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shako_plume', options: ['shako_plume', 'bearskin_tall', 'officer_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Scarlet Guard', values: { colorway: 'royal_scarlet', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'shako_plume', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cadet Figurine', values: { colorway: 'emerald_guard', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'officer_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Grenadier', values: { colorway: 'hussar_cobalt', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'bearskin_tall', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Sentry', values: { colorway: 'royal_scarlet', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'shako_plume', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hussar Bearskin', values: { colorway: 'hussar_cobalt', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'bearskin_tall', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_toy_drum', 'brass_cavalry_saber', 'holiday_nutcracker_sentry_box', 'clockwork_hobby_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_scarlet', 'hussar_cobalt', 'emerald_guard'], 'royal_scarlet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['shako_plume', 'bearskin_tall', 'officer_cap'], 'shako_plume');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_scarlet: {
            tunic: '#C93B4B', trim: '#FFF6E5', darkWood: '#2B303C', trousers: '#2A3548',
            brass: '#D4A24C', skinWood: '#F2C9A2', hair: '#3B2820', blush: '#FF8A80',
            plume: '#FFF6E5', gem: '#FF9E2C'
        },
        hussar_cobalt: {
            tunic: '#2F6FD6', trim: '#F6EFE2', darkWood: '#4A3120', trousers: '#242B38',
            brass: '#E0B252', skinWood: '#F4CFA8', hair: '#2D2420', blush: '#FF8A80',
            plume: '#C93B4B', gem: '#00E5FF'
        },
        emerald_guard: {
            tunic: '#3B8C5A', trim: '#FFF6E5', darkWood: '#3E281B', trousers: '#2C333B',
            brass: '#D4A24C', skinWood: '#F0C49A', hair: '#3A261B', blush: '#FF8A80',
            plume: '#E6B84C', gem: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_scarlet;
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
        soleH: 0.044 * S
    });

    const matWoodSkin = makeMat('mat_soldier_wood_skin', 'organic_skin', { color: pal.skinWood, roughness: 0.44, metalness: 0.02, microKind: 'wood' });
    const matTunic = makeMat('mat_soldier_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.56, metalness: 0.04, microKind: 'wood' });
    const matTrim = makeMat('mat_soldier_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_soldier_trousers', 'primary_surface', { color: pal.trousers, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_soldier_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoBottom: 0.72 });
    const matLacquer = makeMat('mat_soldier_lacquer', 'secondary_trim', { color: '#232730', roughness: 0.18, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18 });
    const matBrass = makeMat('mat_soldier_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_soldier_hair', 'primary_surface', { color: pal.hair, roughness: 0.52, metalness: 0.03, aoBottom: 0.72 });
    const matBlush = makeMat('mat_soldier_blush', 'decal_ui', { color: pal.blush, roughness: 0.46, metalness: 0.02 });
    const matPlume = makeMat('mat_soldier_plume', 'cloth_accent', { color: pal.plume, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_soldier_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_soldier_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B303C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? w * 0.27 : w * 0.12;
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_scarlet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_soldier_tunic) matByName.mat_soldier_tunic.color.set(p.tunic);
        if (matByName.mat_soldier_trim) matByName.mat_soldier_trim.color.set(p.trim);
        if (matByName.mat_soldier_trousers) matByName.mat_soldier_trousers.color.set(p.trousers);
        if (matByName.mat_soldier_dark_wood) matByName.mat_soldier_dark_wood.color.set(p.darkWood);
        if (matByName.mat_soldier_brass) matByName.mat_soldier_brass.color.set(p.brass);
        if (matByName.mat_soldier_wood_skin) matByName.mat_soldier_wood_skin.color.set(p.skinWood);
        if (matByName.mat_soldier_hair) matByName.mat_soldier_hair.color.set(p.hair);
        if (matByName.mat_soldier_plume) matByName.mat_soldier_plume.color.set(p.plume);
        if (matByName.mat_soldier_gem) {
            matByName.mat_soldier_gem.color.set(g);
            setDayEmissive(matByName.mat_soldier_gem, g, 0.22);
            setNightEmissive(matByName.mat_soldier_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('soldier_torso', torsoSpec.makeTorsoGeo(), matTrousers));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('soldier_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.068 * S, 0.142 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('soldier_belt', beltGeo, matLacquer)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('soldier_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.010 * S], [0.016 * S, -0.006 * S], [0.014 * S, 0.008 * S], [0, 0.012 * S]], 12);
    const beltGem = makeMesh('soldier_belt_gem', beltGemGeo, matGem, false);
    beltGem.rotation.x = Math.PI * 0.5;
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const froggingYs = [0.21 * S, 0.285 * S, 0.36 * S];
    for (let i = 0; i < froggingYs.length; i++) {
        const fy = froggingYs[i];
        const fSlice = torsoSpec.evalOuterAtY(fy, 0.004 * S);
        const halfSpan = fSlice.rx * (0.56 + i * 0.05);
        const barPts = [
            [-halfSpan, fy, fSlice.cz + fSlice.rz * 0.86],
            [0, fy, fSlice.cz + fSlice.rz + 0.008 * S],
            [halfSpan, fy, fSlice.cz + fSlice.rz * 0.86]
        ];
        const frogGeo = makeTaperedTube(barPts, 0.010 * S, 10, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
        trunk.torsoPivot.add(makeMesh(`soldier_frogging_${i + 1}`, frogGeo, matBrass));
        frogGeo.dispose();

        for (const [bIdx, bSgn] of [-1, 1].entries()) {
            const btnPos = torsoSpec.evalOuterSurfaceAt(fy, bSgn * 0.38, 0.006 * S);
            const btnGeo = makeLatheProfile([[0, -0.008 * S], [0.013 * S, -0.004 * S], [0.011 * S, 0.006 * S], [0, 0.009 * S]], 10);
            const btn = makeMesh(`soldier_button_${i + 1}_${bIdx === 0 ? 'r' : 'l'}`, btnGeo, matBrass);
            btn.rotation.x = Math.PI * 0.5;
            btn.rotation.z = -bSgn * 0.34;
            btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.68, 0.008 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0.86, 0.008 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('soldier_cross_sash', sashGeo, matTrim)));
    sashGeo.dispose();

    const sashMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, -0.22, 0.015 * S);
    const sashMedGeo = makeLatheProfile([[0, -0.008 * S], [0.026 * S, -0.005 * S], [0.024 * S, 0.007 * S], [0, 0.010 * S]], 14);
    const sashMed = makeMesh('soldier_sash_medallion', sashMedGeo, matBrass);
    sashMed.rotation.x = Math.PI * 0.5;
    sashMed.rotation.z = 0.22;
    sashMed.position.set(sashMedPos[0], sashMedPos[1], sashMedPos[2]);
    trunk.torsoPivot.add(sashMed);
    sashMedGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.32, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.088 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('soldier_hip_pouch', pouchGeo, matLacquer));
    pouchMesh.position.set(pouchPos[0] + 0.014 * S, pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.092 * S, 0.010 * S, 2, 2.4);
    const flapMesh = makeMesh('soldier_pouch_flap', flapGeo, matTrim);
    flapMesh.position.set(pouchPos[0] + 0.017 * S, pouchPos[1] + 0.030 * S, pouchPos[2]);
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('soldier_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.044 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.055 * S, -(hipSlice.rz + 0.020 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 32], z: [-14, 14] }
    });
    const coattailGeo = makeSubdividedSheet(L.torsoW * 0.84, 0.22 * S, 0.014 * S, {
        segX: 6, segY: 5, topWidthRatio: 0.88, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.007 * S, pleatCount: 2, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('soldier_coattail', coattailGeo, matTunic, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    if (coattailRig && coattailRig.mesh) markNamedPart(coattailRig.mesh);
    coattailGeo.dispose();

    const rCollar = 0.076 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.06, 0], [rCollar * 1.08, 0.018 * S],
        [rCollar * 0.98, 0.054 * S], [rCollar * 0.92, 0.062 * S], [0, 0.062 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('soldier_collar', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const windupZ = -(L.torsoD * 0.50 + 0.022 * S);
    const windupY = trunk.toUpperTorsoY(L.torsoH * 0.52);
    const escutcheonGeo = makeLatheProfile([[0, -0.012 * S], [0.042 * S, -0.008 * S], [0.036 * S, 0.010 * S], [0, 0.014 * S]], 14);
    const escutcheon = makeMesh('windup_escutcheon', escutcheonGeo, matBrass);
    escutcheon.rotation.x = -Math.PI * 0.5;
    escutcheon.position.set(0, windupY, windupZ + 0.012 * S);
    trunk.upperTorsoHost.add(escutcheon);
    escutcheonGeo.dispose();

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, windupY, windupZ], {
        role: 'windup_key', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const keyShaftGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.015 * S, 0.022 * S], [0.012 * S, 0.098 * S], [0.022 * S, 0.112 * S], [0, 0.118 * S]
    ], 12);
    const keyShaft = markNamedPart(makeMesh('windup_key_shaft', keyShaftGeo, matBrass));
    keyShaft.rotation.x = -Math.PI * 0.5;
    keyShaft.position.set(0, 0, 0.018 * S);
    windupPivot.add(keyShaft);
    keyShaftGeo.dispose();

    for (const [kIdx, kSgn] of [-1, 1].entries()) {
        const wingPts = [
            [0, 0, -0.082 * S],
            [kSgn * 0.068 * S, 0.044 * S, -0.095 * S],
            [kSgn * 0.092 * S, 0, -0.102 * S],
            [kSgn * 0.068 * S, -0.044 * S, -0.095 * S],
            [0, 0, -0.082 * S]
        ];
        const keyWingGeo = makeTaperedTube(wingPts, 0.012 * S, 16, 8, { closed: true, profile: 'round' });
        windupPivot.add(makeMesh(`windup_key_wing_${kIdx === 0 ? 'r' : 'l'}`, keyWingGeo, matBrass));
        keyWingGeo.dispose();
    }
    const keyGemGeo = makeLatheProfile([[0, -0.008 * S], [0.016 * S, -0.004 * S], [0.014 * S, 0.008 * S], [0, 0.012 * S]], 12);
    const keyGem = makeMesh('windup_key_gem', keyGemGeo, matGem, false);
    keyGem.rotation.x = -Math.PI * 0.5;
    keyGem.position.set(0, 0, -0.102 * S);
    windupPivot.add(keyGem);
    keyGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matWoodSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('soldier_head', makeVinylHead(L.headH, 20), matWoodSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#2B4C7E', pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matWoodSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const rBlush = 0.048 * L.headH;
        const blushGeo = makeLatheProfile([[0, -0.003 * S], [rBlush, -0.002 * S], [rBlush * 0.88, 0.003 * S], [0, 0.004 * S]], 12);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    const mustacheMeshes = [];
    for (const [mIdx, sgn] of [-1, 1].entries()) {
        const p0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.008 * S);
        const p1 = evalVinylHeadPoint(L.headH, sgn * 22, -24, 0.014 * S);
        const p2 = evalVinylHeadPoint(L.headH, sgn * 40, -18, 0.018 * S);
        const p3 = evalVinylHeadPoint(L.headH, sgn * 46, -10, 0.022 * S);
        const mPts = [p0, p1, p2, p3].map((p) => [p[0], p[1] + headCenterY, p[2]]);
        const mGeo = makeTaperedTube(mPts, [0.018 * S, 0.020 * S, 0.013 * S, 0.006 * S], 12, 8, { profile: 'round' });
        const mMesh = makeMesh(`soldier_mustache_${mIdx === 0 ? 'r' : 'l'}`, mGeo, matHair);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push({ mesh: mMesh, partRole: 'beard' });
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWoodSkin, lip: matTunic, nose: matWoodSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line', extraFeatureMeshes: mustacheMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    const hatBaseY = headCenterY + L.headH * 0.28;
    const rHatBase = L.headRx * 0.96;
    if (headgearStyle === 'shako_plume') {
        const shakoGeo = makeLatheProfile([
            [0, 0], [rHatBase, 0], [rHatBase * 1.02, 0.04 * S],
            [rHatBase * 1.12, 0.24 * S], [rHatBase * 1.08, 0.26 * S], [0, 0.265 * S]
        ], 20);
        const shakoMesh = markNamedPart(makeMesh('soldier_shako_crown', shakoGeo, matDarkWood));
        shakoMesh.position.set(0, hatBaseY, 0);
        trunk.headPivot.add(shakoMesh);
        shakoGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0], [rHatBase * 1.14, 0], [rHatBase * 1.15, 0.036 * S], [0, 0.036 * S]
        ], 20);
        const bandMesh = makeMesh('soldier_shako_band', bandGeo, matBrass);
        bandMesh.position.set(0, hatBaseY + 0.195 * S, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const visorGeo = makeCurvedPatch(rHatBase * 1.55, 0.095 * S, 0.014 * S, 2.2 / Math.max(0.05, rHatBase * 1.55), 0.35, { oval: 0.78 });
        const visorMesh = makeMesh('soldier_shako_visor', visorGeo, matLacquer);
        visorMesh.rotation.x = Math.PI * 0.42;
        visorMesh.position.set(0, hatBaseY + 0.015 * S, L.headRz * 0.96);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const badgeGeo = makeLatheProfile([[0, -0.008 * S], [0.044 * S, -0.005 * S], [0.042 * S, 0.008 * S], [0, 0.010 * S]], 16);
        const badgeMesh = makeMesh('soldier_shako_badge', badgeGeo, matBrass);
        badgeMesh.rotation.x = Math.PI * 0.5;
        badgeMesh.position.set(0, hatBaseY + 0.125 * S, rHatBase * 1.04);
        trunk.headPivot.add(badgeMesh);
        badgeGeo.dispose();

        mountSurfaceDecal('soldier_shako_emblem', badgeMesh, matEmblemDecal, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
        });

        const plumeGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.01 * S], [0.046 * S, 0.06 * S],
            [0.040 * S, 0.12 * S], [0.016 * S, 0.16 * S], [0, 0.175 * S]
        ], 14);
        const plumeMesh = makeMesh('soldier_shako_plume', plumeGeo, matPlume);
        plumeMesh.position.set(0, hatBaseY + 0.255 * S, rHatBase * 0.58);
        plumeMesh.rotation.x = 0.14;
        trunk.headPivot.add(plumeMesh);
        plumeGeo.dispose();
    } else if (headgearStyle === 'bearskin_tall') {
        const bearskinGeo = makeLatheProfile([
            [0, 0], [rHatBase * 1.04, 0], [rHatBase * 1.12, 0.12 * S],
            [rHatBase * 1.14, 0.28 * S], [rHatBase * 0.96, 0.36 * S], [0, 0.38 * S]
        ], 20);
        const bearskinMesh = markNamedPart(makeMesh('soldier_bearskin_hat', bearskinGeo, matDarkWood));
        bearskinMesh.position.set(0, hatBaseY - 0.01 * S, 0);
        trunk.headPivot.add(bearskinMesh);
        bearskinGeo.dispose();

        const plateGeo = makeRoundedBox(0.088 * S, 0.105 * S, 0.022 * S, 0.014 * S, 2, 2.5);
        const plateMesh = makeMesh('soldier_bearskin_plate', plateGeo, matBrass);
        plateMesh.position.set(0, hatBaseY + 0.105 * S, rHatBase * 1.08);
        trunk.headPivot.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('soldier_bearskin_emblem', plateMesh, matEmblemDecal, [0.070 * S, 0.070 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
        });

        const cordPts = [
            [-rHatBase * 1.04, hatBaseY + 0.12 * S, 0.02 * S],
            [-rHatBase * 0.60, hatBaseY + 0.04 * S, rHatBase * 1.06],
            [0, hatBaseY + 0.02 * S, rHatBase * 1.14],
            [rHatBase * 0.60, hatBaseY + 0.04 * S, rHatBase * 1.06],
            [rHatBase * 1.04, hatBaseY + 0.12 * S, 0.02 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.011 * S, 14, 8, { profile: 'round' });
        trunk.headPivot.add(makeMesh('soldier_bearskin_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const sidePlumeGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0.02 * S], [0.036 * S, 0.09 * S], [0.024 * S, 0.16 * S], [0, 0.19 * S]
        ], 12);
        const sidePlume = makeMesh('soldier_bearskin_plume', sidePlumeGeo, matPlume);
        sidePlume.position.set(rHatBase * 1.06, hatBaseY + 0.14 * S, 0.03 * S);
        sidePlume.rotation.z = -0.18;
        trunk.headPivot.add(sidePlume);
        sidePlumeGeo.dispose();
    } else {
        const capGeo = makeLatheProfile([
            [0, 0], [rHatBase * 0.98, 0], [rHatBase * 1.02, 0.055 * S],
            [rHatBase * 1.16, 0.115 * S], [rHatBase * 1.06, 0.135 * S], [0, 0.145 * S]
        ], 20);
        const capMesh = markNamedPart(makeMesh('soldier_officer_cap', capGeo, matTunic));
        capMesh.position.set(0, hatBaseY + 0.005 * S, 0);
        capMesh.rotation.x = -0.08;
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const capBandGeo = makeLatheProfile([
            [0, 0], [rHatBase * 1.04, 0], [rHatBase * 1.04, 0.040 * S], [0, 0.040 * S]
        ], 20);
        const capBand = makeMesh('soldier_cap_band', capBandGeo, matLacquer);
        capBand.position.set(0, hatBaseY + 0.008 * S, 0);
        capBand.rotation.x = -0.08;
        trunk.headPivot.add(capBand);
        capBandGeo.dispose();

        const capVisorGeo = makeCurvedPatch(rHatBase * 1.60, 0.10 * S, 0.014 * S, 2.1 / Math.max(0.05, rHatBase * 1.60), 0.32, { oval: 0.78 });
        const capVisor = makeMesh('soldier_cap_visor', capVisorGeo, matLacquer);
        capVisor.rotation.x = Math.PI * 0.40;
        capVisor.position.set(0, hatBaseY + 0.016 * S, L.headRz * 0.98);
        trunk.headPivot.add(capVisor);
        capVisorGeo.dispose();

        const capBadgeGeo = makeLatheProfile([[0, -0.006 * S], [0.036 * S, -0.004 * S], [0.034 * S, 0.006 * S], [0, 0.008 * S]], 14);
        const capBadge = makeMesh('soldier_cap_badge', capBadgeGeo, matBrass);
        capBadge.rotation.x = Math.PI * 0.5;
        capBadge.position.set(0, hatBaseY + 0.082 * S, rHatBase * 1.02);
        trunk.headPivot.add(capBadge);
        capBadgeGeo.dispose();

        mountSurfaceDecal('soldier_cap_emblem', capBadge, matEmblemDecal, [0.058 * S, 0.058 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_${side}`, cuffTrimGeo, matBrass));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWoodSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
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
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const epBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, 0.024 * S, 0.088 * S, 0.009 * S, 2, 2.4), 0.12);
            const epBoard = markNamedPart(makeMesh(`epaulet_board_${side}`, epBoardGeo, matBrass));
            epBoard.position.set(sgn * (pW * 0.34), 0.016 * S, 0);
            epBoard.rotation.z = -sgn * 0.16;
            pPivot.add(epBoard);
            epBoardGeo.dispose();

            const epDiscGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.050 * S, 0.020 * S], [0.040 * S, 0.026 * S], [0, 0.028 * S]], 14);
            const epDisc = makeMesh(`epaulet_disc_${side}`, epDiscGeo, matBrass);
            epDisc.position.set(sgn * (pW * 0.66), 0.002 * S, 0);
            epDisc.rotation.z = -sgn * 0.24;
            pPivot.add(epDisc);
            epDiscGeo.dispose();

            if (pauldronsTier >= 3) {
                const fringeGeo = makeLatheProfile([
                    [0, -0.052 * S], [0.054 * S, -0.050 * S], [0.056 * S, -0.010 * S],
                    [0.048 * S, 0.004 * S], [0, 0.004 * S]
                ], 14);
                const fringe = makeMesh(`epaulet_fringe_${side}`, fringeGeo, matTrim);
                fringe.position.set(sgn * (pW * 0.68), 0.002 * S, 0);
                fringe.rotation.z = -sgn * 0.24;
                pPivot.add(fringe);
                fringeGeo.dispose();
            }
        }
    }

    const legLimitScale = roleProfile.limitsScale || 0.85;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * legLimitScale), Math.round(36 * legLimitScale)], y: [-18, 18], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const gaiterGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.10, yEndFrac: 0.42, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, gaiterGeo, matBrass));
        gaiterGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLacquer, sole: matDarkWood, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_soldier_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
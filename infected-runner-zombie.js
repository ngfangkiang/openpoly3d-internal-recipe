// Asset: infected_runner_zombie | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Infected Runner Zombie · Hybrid Skinned Biped · 6-Channel Facial Morphs + Articulated Jaw
export const meta = {
    id: 'infected_runner_zombie',
    name: 'Infected Runner Zombie',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'infected', 'runner', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_sprinter', options: ['bio_sprinter', 'quarantine_breach', 'plague_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.12, step: 0.04 },
        infectionStage: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'matted_hair', options: ['matted_hair', 'torn_hood', 'crack_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio Sprinter', values: { colorway: 'bio_sprinter', accentColor: '', buildWidth: 0.94, infectionStage: 2, headgearStyle: 'matted_hair', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fresh Turn', values: { colorway: 'bio_sprinter', accentColor: '', buildWidth: 0.86, infectionStage: 1, headgearStyle: 'matted_hair', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Stalker', values: { colorway: 'quarantine_breach', accentColor: '', buildWidth: 1.12, infectionStage: 3, headgearStyle: 'crack_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Plague Night', values: { colorway: 'plague_night', accentColor: '#FF3B6B', buildWidth: 0.94, infectionStage: 3, headgearStyle: 'torn_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quarantine Hood', values: { colorway: 'quarantine_breach', accentColor: '#FF9E2C', buildWidth: 1.02, infectionStage: 2, headgearStyle: 'torn_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['biohazard_quarantine_barricade', 'infected_brute_tank', 'hazmat_field_medic', 'cracked_bio_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor, makeHoodShell, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_sprinter', 'quarantine_breach', 'plague_night'], 'bio_sprinter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.12, 0.94);
    const infectionStage = clampInt(options.infectionStage, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['matted_hair', 'torn_hood', 'crack_visor'], 'matted_hair');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, infectionStage, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        bio_sprinter: {
            jacket: '#C98A32', pants: '#343A46', strap: '#5A3A22', bandage: '#DDD4BE',
            metal: '#5E6874', skin: '#9EB396', wound: '#7D3B42', hair: '#2B2826',
            spore: '#7CFF3B', helmet: '#46505A', bibBg: '#F4EEE0', bibInk: '#252932'
        },
        quarantine_breach: {
            jacket: '#3B7A7A', pants: '#2D3544', strap: '#4E3929', bandage: '#E2DCCB',
            metal: '#B8A26A', skin: '#99ABB3', wound: '#8C3A44', hair: '#252A34',
            spore: '#FF9E2C', helmet: '#445C5C', bibBg: '#F6F1E2', bibInk: '#1F2A33'
        },
        plague_night: {
            jacket: '#3B344D', pants: '#262A34', strap: '#3F2B35', bandage: '#CFC6B4',
            metal: '#98A4B3', skin: '#A39DB5', wound: '#7A2E46', hair: '#23242E',
            spore: '#FF3B6B', helmet: '#343044', bibBg: '#E9E2EC', bibInk: '#241E2E'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.bio_sprinter;
    const sporeHex = resolveHex(accentColor, pal.spore);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.055 * S,
        rEye: 0.064 * 0.42 * S
    });

    const matSkin = makeMat('mat_zombie_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'warm' });
    const matWound = makeMat('mat_zombie_wound', 'organic_skin', { color: pal.wound, roughness: 0.38, metalness: 0.04 });
    const matCavity = makeMat('mat_zombie_cavity', 'organic_skin', { color: '#381B22', roughness: 0.68, metalness: 0.02 });
    const matTeeth = makeMat('mat_zombie_teeth', 'organic_skin', { color: '#E8DFC5', roughness: 0.34, metalness: 0.04 });
    const matJacket = makeMat('mat_runner_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_runner_pants', 'primary_surface', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBandage = makeMat('mat_runner_bandage', 'cloth_accent', { color: pal.bandage, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matStrap = makeMat('mat_runner_strap', 'secondary_trim', { color: pal.strap, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_runner_sole', 'secondary_trim', { color: '#2B3038', roughness: 0.78, metalness: 0.03, microKind: 'rubber' });
    const matMetal = makeMat('mat_runner_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3 });
    const matHelmet = makeMat('mat_runner_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48 });
    const matVisor = makeMat('mat_runner_visor', 'glass_clear', { color: '#78D2E8', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.68, depthWrite: false });
    const matHair = makeMat('mat_zombie_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSpore = makeMat('mat_bio_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.14, metalness: 0.08,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matSpore, { pulseHz: 1.4, pulseAmpRange: [0.7, 1.35] });

    const matBackBib = makeCanvasDecal('mat_runner_bib_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.bibBg;
        ctx.fillRect(24, 32, w - 48, h - 64);
        ctx.strokeStyle = pal.bibInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(32, 40, w - 64, h - 80);
        ctx.fillStyle = sporeHex;
        ctx.fillRect(38, 46, w - 76, 56);
        ctx.fillStyle = pal.bibInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QUARANTINE', w * 0.5, 74, w - 96);
        ctx.font = 'bold 124px sans-serif';
        ctx.fillText('047', w * 0.5, h * 0.54, w - 96);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SECTOR-4 RUN', w * 0.5, h - 78, w - 96);
    }, { width: 512, height: 384, roughness: 0.82, metalness: 0.02, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_sprinter;
        const g = rHex(applied.accentColor, p.spore);
        if (matByName.mat_zombie_skin) matByName.mat_zombie_skin.color.set(p.skin);
        if (matByName.mat_zombie_wound) matByName.mat_zombie_wound.color.set(p.wound);
        if (matByName.mat_runner_jacket) matByName.mat_runner_jacket.color.set(p.jacket);
        if (matByName.mat_runner_pants) matByName.mat_runner_pants.color.set(p.pants);
        if (matByName.mat_runner_bandage) matByName.mat_runner_bandage.color.set(p.bandage);
        if (matByName.mat_runner_strap) matByName.mat_runner_strap.color.set(p.strap);
        if (matByName.mat_runner_metal) matByName.mat_runner_metal.color.set(p.metal);
        if (matByName.mat_runner_helmet) matByName.mat_runner_helmet.color.set(p.helmet);
        if (matByName.mat_zombie_hair) matByName.mat_zombie_hair.color.set(p.hair);
        if (matByName.mat_bio_spore) {
            matByName.mat_bio_spore.color.set(g);
            setDayEmissive(matByName.mat_bio_spore, g, 0.30);
            setNightEmissive(matByName.mat_bio_spore, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.84 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.04 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('zombie_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    const jacketMesh = markNamedPart(makeMesh('runner_jacket', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('waist_belt', beltGeo, matStrap));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.054 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.085 * S, 0.082 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_supply_pouch', pouchGeo, matStrap));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.56, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.10 * S, -0.02 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bio_chest_strap', strapGeo, matStrap)));
    strapGeo.dispose();

    const tagPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.42, 0.016 * S);
    const tagGeo = makeRoundedBox(0.044 * S, 0.062 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const idTag = makeMesh('quarantine_id_tag', tagGeo, matBandage, false);
    idTag.position.set(tagPos[0], tagPos[1], tagPos[2]);
    idTag.rotation.set(0, 0.36, 0.12);
    trunk.torsoPivot.add(idTag);
    tagGeo.dispose();

    mountSurfaceDecal('runner_bib_back', jacketMesh, matBackBib, [0.17 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
    });

    const rCollar = 0.072 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar, 0.006 * S], [rCollar + 0.016 * S, 0.028 * S],
        [rCollar + 0.008 * S, 0.056 * S], [rCollar - 0.006 * S, 0.052 * S], [0, 0.046 * S]
    ], 16);
    const collarMesh = makeMesh('jacket_collar', collarGeo, matJacket);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headGeo = makeVinylHead(L.headH, 20);
    const headMesh = markNamedPart(makeMesh('zombie_head', headGeo, matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);
    headGeo.dispose();

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: sporeHex, scleraColor: '#DCE4D0',
            pupilShape: 'slit', highlightStyle: 'single', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, lip: matWound, nose: matWound, oralCavity: matCavity, teeth: matTeeth, tongue: matWound },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    if (headgearStyle === 'matted_hair') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPt = evalVinylHeadPoint(L.headH, -36, 38, 0.008 * S);
        const browBandGeo = makeRoundedBox(0.088 * S, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const browBand = makeMesh('forehead_bandage', browBandGeo, matBandage, false);
        browBand.position.set(bandPt[0], L.headH * 0.46 + bandPt[1], bandPt[2]);
        browBand.rotation.set(-0.28, -0.58, 0.22);
        trunk.headPivot.add(browBand);
        browBandGeo.dispose();
    } else if (headgearStyle === 'torn_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 0.022 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, browOverhang: 0.026 * S, tailLength: 0.16 * S, foldAmp: 0.012 * S
        });
        const hoodMesh = markNamedPart(makeMesh('runner_torn_hood', hoodGeo, matJacket));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.02 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 58, faceTopElevDeg: 32, faceBotElevDeg: -26, chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('quarantine_helm', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('cracked_goggle_visor', visorGeo, matVisor, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    }

    if (infectionStage >= 2) {
        const crownClusters = [
            { az: -42, el: 56, rSpore: 0.026 * S, name: 'head_spore_a' },
            { az: -26, el: 64, rSpore: 0.019 * S, name: 'head_spore_b' }
        ];
        for (const sc of crownClusters) {
            const pt = evalVinylHeadPoint(L.headH, sc.az, sc.el, headgearStyle === 'matted_hair' ? 0.018 * S : 0.032 * S);
            const sGeo = makeSmoothBlob(sc.rSpore, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleY: 1.15 });
            const sMesh = makeMesh(sc.name, sGeo, matSpore, false);
            sMesh.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(sMesh);
            sGeo.dispose();
        }
    }

    const sporeSpecs = infectionStage === 1
        ? [{ y: 0.34, ang: -2.55, rSpore: 0.022 * S }]
        : infectionStage === 2
            ? [
                { y: 0.36, ang: -2.62, rSpore: 0.028 * S },
                { y: 0.30, ang: -2.88, rSpore: 0.022 * S },
                { y: 0.24, ang: 2.95, rSpore: 0.020 * S }
            ]
            : [
                { y: 0.38, ang: -2.58, rSpore: 0.034 * S },
                { y: 0.31, ang: -2.84, rSpore: 0.026 * S },
                { y: 0.24, ang: 2.94, rSpore: 0.024 * S },
                { y: 0.34, ang: 2.52, rSpore: 0.028 * S },
                { y: 0.18, ang: -3.02, rSpore: 0.020 * S }
            ];
    for (const [idx, sp] of sporeSpecs.entries()) {
        const pt = torsoSpec.evalOuterSurfaceAt(sp.y * S, sp.ang, 0.008 * S);
        const sGeo = makeSmoothBlob(sp.rSpore, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8, scaleZ: 1.25, seed: 17 + idx * 9 });
        const sMesh = makeMesh(`dorsal_spore_${idx + 1}`, sGeo, idx % 2 === 0 ? matSpore : matWound, false);
        sMesh.position.set(pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]);
        trunk.upperTorsoHost.add(sMesh);
        sGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armMat = side === 'l' ? matJacket : matSkin;
        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        const relaxedArmLimits = { x: [-125, 65], y: [-50, 50], z: side === 'l' ? [-25, 110] : [-110, 25] };
        registerJoint(arm.upperBone, { ...arm.jointSpecs.upper, limitsDeg: relaxedArmLimits });
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffMat = side === 'l' ? matBandage : matJacket;
        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: side === 'l' ? 'lower' : 'upper',
            yStartFrac: side === 'l' ? 0.18 : 0.05,
            yEndFrac: side === 'l' ? 0.72 : 0.58,
            clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.008 * S
        });
        const cuffHost = side === 'l' ? arm.lowerAttachFrame : arm.upperAttachFrame;
        cuffHost.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, cuffMat));
        cuffGeo.dispose();

        if (side === 'r') {
            const wristTagGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.86,
                clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(makeMesh('wrist_restraint_r', wristTagGeo, matMetal));
            wristTagGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (infectionStage >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            if (side === 'l') {
                const pW = 0.115 * S * (0.88 + infectionStage * 0.08);
                const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.02 * S, 2.7 / Math.max(0.05, pW), 1.35 / Math.max(0.05, 0.125 * S), { oval: 0.75 }), 0.12);
                const pMesh = markNamedPart(makeMesh('runner_shoulder_pad_l', pGeo, matStrap));
                pMesh.rotation.set(-Math.PI * 0.5, 0, -0.40);
                pMesh.position.set(pW * 0.34, 0.02 * S, 0);
                pPivot.add(pMesh);
                pGeo.dispose();
            } else {
                const clusterGeo = makeSmoothBlob(0.052 * S * (0.85 + infectionStage * 0.12), { wSeg: 12, hSeg: 10, amp: 0.22, freq: 3.1, scaleX: 1.2, scaleY: 0.9, seed: 42 });
                const clusterMesh = markNamedPart(makeMesh('infected_shoulder_mass_r', clusterGeo, matWound));
                clusterMesh.position.set(-0.044 * S, 0.018 * S, 0.008 * S);
                pPivot.add(clusterMesh);
                clusterGeo.dispose();

                const pustuleGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, seed: 73 });
                const pustuleMesh = makeMesh('infected_shoulder_spore_r', pustuleGeo, matSpore, false);
                pustuleMesh.position.set(-0.068 * S, 0.042 * S, 0.026 * S);
                pPivot.add(pustuleMesh);
                pustuleGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const sprintLegLimits = { x: [-52, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] };
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: sprintLegLimits });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'l') {
            const kneeWrapGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44,
                clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
            });
            leg.lowerAttachFrame.add(makeMesh('shin_bandage_l', kneeWrapGeo, matBandage));
            kneeWrapGeo.dispose();
        } else {
            const monitorGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.78,
                clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
            });
            leg.lowerAttachFrame.add(makeMesh('quarantine_ankle_cuff_r', monitorGeo, matMetal));
            monitorGeo.dispose();

            const ledGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
            const ledMesh = makeMesh('ankle_cuff_beacon_r', ledGeo, matSpore, false);
            ledMesh.position.set(-0.056 * S, -L.lowerLegLen * 0.67, 0.016 * S);
            leg.lowerAttachFrame.add(ledMesh);
            ledGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side, footPivot ?? leg.lowerAttachFrame,
            { leather: matJacket, sole: matSole, hardware: matBandage },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    if (infectionStage >= 3) {
        buildHumanoidScarf(torsoSpec, trunk, matBandage, {
            scale: S, side: 'r', tailLen: 0.34 * S, tailWidth: 0.075 * S, tasselMat: matWound
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: infectionStage, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.12 * S], [0, 0, 0], {
            accepts: ['vfx_breath', 'vfx_status']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
// Asset: hooved_animal_legs | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted digitigrade hooved animal legs with articulated hip/hock/fetlock joints,
// layered fur tufts, forged horseshoes, optional leather harness, and anatomy plinth.

export const meta = {
    id: 'hooved_animal_legs',
    name: 'Hooved Animal Legs',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'anatomical_study'],
    sceneTags: ['hooved', 'animal', 'legs', 'anatomy', 'satyr', 'ungulate', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_faun', options: ['chestnut_faun', 'ivory_stag', 'obsidian_ram'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legHeight: { type: 'number', group: 'proportion', default: 0.96, min: 0.82, max: 1.12, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        harnessTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chestnut Anatomy Study', values: { colorway: 'chestnut_faun', accentColor: '', legHeight: 0.96, hasPedestal: true, harnessTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Stag Legs', values: { colorway: 'ivory_stag', accentColor: '', legHeight: 0.82, hasPedestal: false, harnessTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Ram Showcase', values: { colorway: 'obsidian_ram', accentColor: '', legHeight: 1.12, hasPedestal: true, harnessTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Lab Specimen', values: { colorway: 'obsidian_ram', accentColor: '#00E5FF', legHeight: 0.98, hasPedestal: true, harnessTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Faun Greaves', values: { colorway: 'chestnut_faun', accentColor: '#FF9E2C', legHeight: 1.04, hasPedestal: false, harnessTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['equine_skull_study', 'satyr_horn_crown', 'leather_ranger_belt', 'anatomy_display_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeConformedLimbCuff, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_faun', 'ivory_stag', 'obsidian_ram'], 'chestnut_faun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legHeight = clamp(options.legHeight, 0.82, 1.12, 0.96);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const harnessTier = clampInt(options.harnessTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legHeight, hasPedestal, harnessTier, nightMode, scale: S });

    const PALETTES = {
        chestnut_faun: { coat: '#7E4E2D', fur: '#53321C', hoof: '#2B2420', leather: '#6B4226', metal: '#D4A24C', plinth: '#262B35', glow: '#FF9E2C' },
        ivory_stag: { coat: '#DDD4C3', fur: '#B5A58B', hoof: '#3A3532', leather: '#7A5230', metal: '#C8B078', plinth: '#2B303A', glow: '#3FB950' },
        obsidian_ram: { coat: '#383D49', fur: '#232730', hoof: '#181A20', leather: '#4B3629', metal: '#98A6B8', plinth: '#1E222B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_faun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.14 * S : 0;
    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: plinthHVal,
        plinthD: 0.62 * S,
        groundY: plinthHVal,
        hipY: plinthHVal + legHeight * S,
        hipSpreadX: 0.155 * S,
        pelvisW: 0.42 * S,
        pelvisH: 0.18 * S,
        pelvisD: 0.28 * S,
        rThighTop: 0.105 * S,
        rHockJoint: 0.068 * S,
        rCannonEnd: 0.050 * S
    });

    const matCoat = makeMat('mat_hoof_coat', 'organic_skin', { color: pal.coat, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFur = makeMat('mat_hoof_fur', 'cloth_accent', { color: pal.fur, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matHoof = makeMat('mat_hoof_keratin', 'secondary_trim', { color: pal.hoof, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone', hdrClearcoat: 0.35 });
    const matLeather = makeMat('mat_hoof_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_hoof_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPlinth = makeMat('mat_hoof_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matGlow = makeMat('mat_hoof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_faun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoof_coat) matByName.mat_hoof_coat.color.set(p.coat);
        if (matByName.mat_hoof_fur) matByName.mat_hoof_fur.color.set(p.fur);
        if (matByName.mat_hoof_keratin) matByName.mat_hoof_keratin.color.set(p.hoof);
        if (matByName.mat_hoof_leather) matByName.mat_hoof_leather.color.set(p.leather);
        if (matByName.mat_hoof_metal) matByName.mat_hoof_metal.color.set(p.metal);
        if (matByName.mat_hoof_plinth) matByName.mat_hoof_plinth.color.set(p.plinth);
        if (matByName.mat_hoof_glow) {
            matByName.mat_hoof_glow.color.set(g);
            setDayEmissive(matByName.mat_hoof_glow, g, 0.25);
            setNightEmissive(matByName.mat_hoof_glow, g, 1.40);
        }
    });

    // 1. Optional Museum / Anatomy Display Plinth
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH * 0.72, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.36, 0);
        animGroup.add(plinth);

        const plinthDeck = markNamedPart(makeMesh('showcase_plinth_deck', makeRoundedBox(L.plinthW * 0.90, L.plinthH * 0.34, L.plinthD * 0.88, 0.020 * S, 2, roleProfile.smoothness), matMetal));
        plinthDeck.position.set(0, L.plinthH * 0.83, 0);
        animGroup.add(plinthDeck);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('anatomy_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.5), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0.005 * S, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_anatomy_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F4F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('UNGULATE LIMB STUDY', 32, 68, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('DIGITIGRADE · HOCK + HOOF', 32, 114, w - 64);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('anatomy_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearVent = makeMesh('plinth_rear_plate', makeRecessedPanel(L.plinthW * 0.50, L.plinthH * 0.46, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S), matPlinth);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.36, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const stanchionCollar = makeMesh('stanchion_base_collar', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.032 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 16), matMetal);
        stanchionCollar.position.set(0, L.plinthH - 0.008 * S, -0.20 * S);
        animGroup.add(stanchionCollar);

        const stanchionArm = makeMesh('pelvis_stanchion', makeTaperedTube([
            [0, L.plinthH, -0.20 * S],
            [0, L.plinthH + (L.hipY - L.plinthH) * 0.55, -0.21 * S],
            [0, L.hipY - 0.06 * S, -0.17 * S],
            [0, L.hipY - 0.01 * S, -0.07 * S]
        ], [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 16, 10), matMetal);
        animGroup.add(stanchionArm);
    }

    // 2. Sculpted Pelvis & Haunch Root Assembly
    const hipsPivot = markNamedPart(makeBonePivot('hips_pivot', animGroup, [0, L.hipY, 0], {
        role: 'pelvis_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-25, 25], z: [-15, 15] }
    }));

    const pelvisCore = markNamedPart(makeMesh('pelvis_core', makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.065 * S, 3, 2.35, 0.90), matCoat));
    pelvisCore.position.set(0, 0.02 * S, 0);
    hipsPivot.add(pelvisCore);

    const pelvisCrest = makeMesh('pelvis_waist_cap', makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.175 * S, 0.022 * S], [0.150 * S, 0.044 * S], [0, 0.044 * S]
    ], 18, [1.12, 1.0, 0.74]), matFur);
    pelvisCrest.position.set(0, L.pelvisH * 0.5 + 0.004 * S, 0);
    hipsPivot.add(pelvisCrest);

    const sacrumBack = makeMesh('pelvis_sacrum_back', makeSmoothBlob(0.125 * S, { wSeg: 12, hSeg: 10, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.92, amp: 0.05, seed: 17 }), matCoat);
    sacrumBack.position.set(0, 0.01 * S, -L.pelvisD * 0.34);
    hipsPivot.add(sacrumBack);

    const tailBase = markNamedPart(makeMesh('tail_tuft_base', makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.92, amp: 0.08, seed: 31 }), matFur));
    tailBase.position.set(0, 0.045 * S, -L.pelvisD * 0.52);
    tailBase.rotation.set(0.45, 0.08, -0.06);
    hipsPivot.add(tailBase);

    const tailTip = makeMesh('tail_tuft_tip', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 8, scaleX: 0.78, scaleY: 1.25, scaleZ: 0.84, amp: 0.08, seed: 47 }), matCoat);
    tailTip.position.set(0.006 * S, 0.095 * S, -L.pelvisD * 0.60);
    tailTip.rotation.set(0.68, 0.12, -0.10);
    hipsPivot.add(tailTip);

    // 3. Articulated Digitigrade Hooved Legs (Left +X / Right -X)
    const deg = Math.PI / 180;
    const restX = -18;
    const lowerX = 38;
    const ankleX = -20;
    const a1 = restX * deg;
    const a2 = (restX + lowerX) * deg;
    const a3 = (restX + lowerX + ankleX) * deg;
    const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
    const legOriginY = -0.025 * S;
    const totalDrop = (L.hipY + legOriginY - L.groundY - 0.055 * S) / Math.max(0.6, cosSum);

    const haunchGeo = makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 10, scaleX: 0.92, scaleY: 1.18, scaleZ: 1.15, amp: 0.05, seed: 11 });
    const thighTuftGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.88, amp: 0.09, seed: 23 });
    const tendonGeo = makeRoundedBox(0.034 * S, totalDrop * 0.24, 0.044 * S, 0.012 * S, 2, 2.3, 0.78);
    const fetlockTuftGeo = makeSmoothBlob(0.040 * S, { wSeg: 10, hSeg: 8, scaleX: 0.86, scaleY: 1.45, scaleZ: 0.94, amp: 0.10, seed: 37 });
    const coronetGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.052 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const dewclawGeo = makeRoundedBox(0.020 * S, 0.030 * S, 0.024 * S, 0.007 * S, 1, 2.2, 0.65);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const haunch = makeMesh(`hip_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (L.hipSpreadX * 0.86), -0.01 * S, -0.015 * S);
        hipsPivot.add(haunch);

        const leg = makeSkinnedLimb(`leg_${side}`, matCoat, {
            digitigrade: true,
            upperLen: totalDrop * 0.42,
            lowerLen: totalDrop * 0.36,
            tarsusLen: totalDrop * 0.22,
            rTop: L.rThighTop,
            rJoint: L.rHockJoint,
            rEnd: L.rCannonEnd,
            chubbyFlare: 0.20,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * L.hipSpreadX, legOriginY, 0.01 * S],
            restAngleXDeg: restX,
            lowerBendXDeg: lowerX,
            ankleBendXDeg: ankleX,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            ankleBoneName: `ankle_${side}_pivot`,
            parent: hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        // Shaggy thigh fur tufts on upperAttachFrame
        const tuftF = makeMesh(`thigh_fur_front_${side}`, thighTuftGeo, matFur);
        tuftF.position.set(sgn * 0.058 * S, -totalDrop * 0.16, 0.052 * S);
        tuftF.rotation.set(0.18 + (rand() - 0.5) * 0.08, sgn * 0.25, sgn * -0.14);
        leg.upperAttachFrame.add(tuftF);

        const tuftB = makeMesh(`thigh_fur_back_${side}`, thighTuftGeo, matFur);
        tuftB.position.set(sgn * 0.044 * S, -totalDrop * 0.22, -0.068 * S);
        tuftB.rotation.set(-0.22 + (rand() - 0.5) * 0.08, sgn * -0.18, sgn * -0.10);
        leg.upperAttachFrame.add(tuftB);

        // Sculpted Achilles / gaskin tendon ridge at the hock (back-3/4 silhouette)
        const tendon = makeMesh(`hock_tendon_${side}`, tendonGeo, matFur);
        tendon.position.set(0, -totalDrop * 0.14, -0.056 * S);
        tendon.rotation.set(0.12, 0, 0);
        leg.lowerAttachFrame.add(tendon);

        // Fetlock feathering tufts + rear dewclaw + coronet band on ankleBone
        const fetlockBack = makeMesh(`fetlock_tuft_back_${side}`, fetlockTuftGeo, matFur);
        fetlockBack.position.set(0, leg.footLocalPos[1] + 0.068 * S, -0.044 * S);
        fetlockBack.rotation.set(-0.28 + (rand() - 0.5) * 0.06, 0, 0);
        leg.ankleBone.add(fetlockBack);

        const fetlockSide = makeMesh(`fetlock_tuft_side_${side}`, fetlockTuftGeo, matFur);
        fetlockSide.position.set(sgn * 0.036 * S, leg.footLocalPos[1] + 0.058 * S, -0.012 * S);
        fetlockSide.rotation.set(-0.14, sgn * 0.22, sgn * -0.18);
        leg.ankleBone.add(fetlockSide);

        const dewclaw = makeMesh(`dewclaw_${side}`, dewclawGeo, matHoof);
        dewclaw.position.set(0, leg.footLocalPos[1] + 0.072 * S, -0.054 * S);
        dewclaw.rotation.set(-0.42, 0, 0);
        leg.ankleBone.add(dewclaw);

        const coronet = makeMesh(`coronet_ring_${side}`, coronetGeo, matFur);
        coronet.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.036 * S, leg.footLocalPos[2] + 0.004 * S);
        coronet.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(coronet);

        // Sculpted ungulate hoof planted flat on groundY
        const hoof = makeSculptedPawOrHoof(`hoof_${side}`, 'equine_hoof', {
            primary: matCoat, claw: matHoof, trim: matFur, trimDark: matHoof
        }, { scale: S });
        hoof.position.set(...leg.footLocalPos);
        hoof.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(hoof);

        // Tier >= 1: Forged U-shaped horseshoe + leather fetlock strap
        if (harnessTier >= 1) {
            const shoeCurve = makeTaperedTube([
                [-0.042 * S, -0.048 * S, -0.032 * S],
                [-0.052 * S, -0.048 * S, 0.016 * S],
                [0, -0.048 * S, 0.060 * S],
                [0.052 * S, -0.048 * S, 0.016 * S],
                [0.042 * S, -0.048 * S, -0.032 * S]
            ], 0.011 * S, 14, 8, { profile: 'rect', normalHint: [0, 1, 0], aspect: 0.72 });
            const shoe = markNamedPart(makeMesh(`horseshoe_${side}`, shoeCurve, matMetal));
            hoof.add(shoe);

            const fetStrap = makeMesh(`fetlock_strap_${side}`, makeLatheProfile([
                [0, 0], [0.058 * S, 0], [0.062 * S, 0.016 * S], [0.058 * S, 0.034 * S], [0, 0.034 * S]
            ], 14), matLeather);
            fetStrap.position.set(0, leg.footLocalPos[1] + 0.095 * S, 0);
            leg.ankleBone.add(fetStrap);

            const fetClasp = makeMesh(`fetlock_clasp_${side}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.4), matMetal);
            fetClasp.position.set(sgn * 0.058 * S, leg.footLocalPos[1] + 0.112 * S, 0.010 * S);
            leg.ankleBone.add(fetClasp);
        }

        // Tier >= 2: Conformed gaskin greave + hock armor plate
        if (harnessTier >= 2) {
            const greaveGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78,
                clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 14
            });
            const greave = markNamedPart(makeMesh(`cannon_greave_${side}`, greaveGeo, matLeather));
            leg.lowerAttachFrame.add(greave);

            const hockGuard = makeMesh(`hock_guard_${side}`, makeRoundedBox(0.084 * S, 0.092 * S, 0.048 * S, 0.016 * S, 2, 2.4, 0.85), matMetal);
            hockGuard.position.set(0, -totalDrop * 0.06, 0.058 * S);
            leg.lowerAttachFrame.add(hockGuard);

            const hockRivet = makeMesh(`hock_rivet_${side}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow);
            hockRivet.position.set(0, -totalDrop * 0.06, 0.084 * S);
            leg.lowerAttachFrame.add(hockRivet);
        }
    }
    haunchGeo.dispose();
    thighTuftGeo.dispose();
    tendonGeo.dispose();
    fetlockTuftGeo.dispose();
    coronetGeo.dispose();
    dewclawGeo.dispose();

    // 4. Optional Pelvis Harness, Asymmetric Pouch & Core Rune Gem
    if (harnessTier >= 1) {
        const belt = markNamedPart(makeMesh('waist_belt', makeRoundedBox(L.pelvisW + 0.032 * S, 0.068 * S, L.pelvisD + 0.032 * S, 0.022 * S, 2, 2.45), matLeather));
        belt.position.set(0, L.pelvisH * 0.28, 0);
        hipsPivot.add(belt);

        const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', makeRecessedPanel(0.115 * S, 0.092 * S, 0.032 * S, 0.016 * S, 0.014 * S, 0.006 * S), matMetal));
        buckleFrame.position.set(0, L.pelvisH * 0.28, L.pelvisD * 0.5 + 0.018 * S);
        hipsPivot.add(buckleFrame);

        // Hero asymmetric hip pouch on right side (-X)
        const pouchBody = markNamedPart(makeMesh('belt_pouch_r', makeRoundedBox(0.072 * S, 0.115 * S, 0.095 * S, 0.018 * S, 2, 2.35), matLeather));
        pouchBody.position.set(-(L.pelvisW * 0.5 + 0.038 * S), -0.01 * S, 0.02 * S);
        pouchBody.rotation.set(0.06, 0, -0.10);
        hipsPivot.add(pouchBody);

        const pouchClasp = makeMesh('belt_pouch_clasp_r', makeRoundedBox(0.018 * S, 0.032 * S, 0.026 * S, 0.005 * S, 1, 2.4), matMetal);
        pouchClasp.position.set(-(L.pelvisW * 0.5 + 0.074 * S), -0.01 * S, 0.02 * S);
        hipsPivot.add(pouchClasp);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hipsPivot, [0, L.pelvisH * 0.28, L.pelvisD * 0.5 + 0.034 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        corePivot.add(makeMesh('belt_core_gem', gemGeo, matGlow, false));
        gemGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.hipY + L.pelvisH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hooved_legs_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
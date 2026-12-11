// Asset: surgeon | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl Chibi Chief Surgeon | Rig: biped_humanoid (hybrid_skinned)
// Features: Scrubs, optional lab coat, stethoscope, surgical cap/loupes/headlamp visor, nitrile gloves & clogs

export const meta = {
    id: 'surgeon',
    name: 'Surgeon',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'surgeon', 'doctor', 'medical', 'hospital', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'surgical_teal', options: ['surgical_teal', 'emergency_navy', 'pediatric_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'surgical_cap_loupes', options: ['surgical_cap_loupes', 'headlamp_visor', 'bare_hair'] },
        hasLabCoat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'OR Chief', values: { colorway: 'surgical_teal', accentColor: '', buildWidth: 1.0, headgearStyle: 'surgical_cap_loupes', hasLabCoat: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Resident Intern', values: { colorway: 'pediatric_sage', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare_hair', hasLabCoat: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Senior Attending', values: { colorway: 'emergency_navy', accentColor: '', buildWidth: 1.18, headgearStyle: 'headlamp_visor', hasLabCoat: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night ER Shift', values: { colorway: 'emergency_navy', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'headlamp_visor', hasLabCoat: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scrubs Only', values: { colorway: 'surgical_teal', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'surgical_cap_loupes', hasLabCoat: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['surgical_operating_table', 'medical_instrument_tray', 'hospital_iv_stand', 'surgical_shadowless_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['surgical_teal', 'emergency_navy', 'pediatric_sage'], 'surgical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['surgical_cap_loupes', 'headlamp_visor', 'bare_hair'], 'surgical_cap_loupes');
    const hasLabCoat = options.hasLabCoat !== undefined ? Boolean(options.hasLabCoat) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasLabCoat, nightMode, scale: S });

    const PALETTES = {
        surgical_teal: { scrubs: '#2E8B8B', coat: '#EEF4F7', glove: '#8FD8E8', trim: '#333C48', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#362620', led: '#00E5FF', mask: '#D8F1F6' },
        emergency_navy: { scrubs: '#2B4C7E', coat: '#F3F6F9', glove: '#7EB3EB', trim: '#28303B', metal: '#BAC5D0', skin: '#F1C1A1', hair: '#262A34', led: '#FF9E2C', mask: '#DCEAF8' },
        pediatric_sage: { scrubs: '#4B946E', coat: '#F6F4EC', glove: '#A6DEC2', trim: '#37423D', metal: '#D4A24C', skin: '#EBBFA2', hair: '#4A3124', led: '#3FB950', mask: '#E0F5EA' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.surgical_teal;
    const ledHex = resolveHex(accentColor, pal.led);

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

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matScrubs = makeMat('mat_char_scrubs', 'cloth_accent', { color: pal.scrubs, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCoat = makeMat('mat_char_coat', 'primary_surface', { color: pal.coat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMask = makeMat('mat_char_mask', 'cloth_accent', { color: pal.mask, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlove = makeMat('mat_char_glove', 'secondary_trim', { color: pal.glove, roughness: 0.44, metalness: 0.04, microKind: 'rubber' });
    const matTrim = makeMat('mat_char_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_char_glass', 'glass_clear', { color: '#9BE0FA', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.46, depthWrite: false });
    const matLed = makeMat('mat_char_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.scrubs;
        ctx.fillRect(0, 0, w, h * 0.26);
        ctx.fillStyle = '#E53E3E';
        ctx.fillRect(w * 0.68, h * 0.36, w * 0.10, h * 0.34);
        ctx.fillRect(w * 0.56, h * 0.48, w * 0.34, h * 0.10);
        ctx.fillStyle = '#CBD5E0';
        ctx.fillRect(w * 0.12, h * 0.36, w * 0.34, h * 0.34);
        ctx.fillStyle = '#2D3748';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MD', w * 0.5, h * 0.90, w * 0.84);
    }, { size: 256, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.surgical_teal;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_char_scrubs) matByName.mat_char_scrubs.color.set(p.scrubs);
        if (matByName.mat_char_coat) matByName.mat_char_coat.color.set(p.coat);
        if (matByName.mat_char_mask) matByName.mat_char_mask.color.set(p.mask);
        if (matByName.mat_char_glove) matByName.mat_char_glove.color.set(p.glove);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_led) {
            matByName.mat_char_led.color.set(g);
            setDayEmissive(matByName.mat_char_led, g, 0.25);
            setNightEmissive(matByName.mat_char_led, g, 1.45);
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

    const scrubTunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('scrub_tunic', scrubTunicGeo, matScrubs)));
    scrubTunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('scrub_waist_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleMesh = makeMesh('belt_buckle', makeRoundedBox(0.052 * S, 0.042 * S, 0.018 * S, 0.007 * S, 2, 2.5), matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    if (hasLabCoat) {
        const coatGeo = makeConformedGarmentShell(torsoSpec, 0.005 * S, L.torsoH * 0.93, {
            overOuterGarment: true, openFrontDeg: 52, clearance: 0.012 * S, thickness: 0.015 * S, lapelFlare: 0.016 * S, hemFlare: 0.025 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('lab_coat_shell', coatGeo, matCoat)));
        coatGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lapelGeo = makeTaperedTube([
                torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, sgn * 0.42, 0.006 * S),
                torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, sgn * 0.46, 0.012 * S),
                torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.52, sgn * 0.42, 0.008 * S)
            ], [0.014 * S, 0.018 * S, 0.012 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
            trunk.torsoPivot.add(makeMesh(`coat_lapel_${side}`, lapelGeo, matCoat));
            lapelGeo.dispose();

            const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.24, sgn * 0.72, 0.004 * S);
            const pocketMesh = makeMesh(`coat_pocket_${side}`, makeRoundedBox(0.072 * S, 0.082 * S, 0.020 * S, 0.008 * S, 2, 2.4), matCoat);
            pocketMesh.position.set(pPos[0], pPos[1], pPos[2]);
            pocketMesh.rotation.y = sgn * 0.65;
            trunk.torsoPivot.add(pocketMesh);
        }

        const backBeltGeo = makeTaperedTube([
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI - 0.62, 0.006 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI, 0.010 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI + 0.62, 0.006 * S)
        ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 1.6 });
        trunk.torsoPivot.add(makeMesh('coat_back_vent_strap', backBeltGeo, matCoat));
        backBeltGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI + sgn * 0.42, 0.010 * S);
            const btnGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.010 * S]], 10);
            const btn = makeMesh(`coat_back_btn_${side}`, btnGeo, matMetal, false);
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            btn.rotation.x = -Math.PI * 0.5;
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    const chestPktPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.52, 0.004 * S);
    const chestPocket = makeMesh('chest_pocket_l', makeRoundedBox(0.068 * S, 0.072 * S, 0.018 * S, 0.006 * S, 2, 2.4), hasLabCoat ? matCoat : matScrubs);
    chestPocket.position.set(chestPktPos[0], chestPktPos[1], chestPktPos[2]);
    chestPocket.rotation.y = 0.45;
    trunk.torsoPivot.add(chestPocket);

    for (const [idx, xOff] of [-0.014 * S, 0.012 * S].entries()) {
        const penGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.056 * S], [0, 0.062 * S]], 8);
        const pen = makeMesh(`pocket_pen_${idx + 1}`, penGeo, idx === 0 ? matMetal : matLed, false);
        pen.position.set(chestPktPos[0] + xOff, chestPktPos[1] + 0.012 * S, chestPktPos[2] + 0.004 * S);
        pen.rotation.z = idx === 0 ? 0.08 : -0.10;
        trunk.torsoPivot.add(pen);
        penGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, -0.50, 0.010 * S);
    const badgeCard = makeMesh('id_badge_card', makeRoundedBox(0.056 * S, 0.074 * S, 0.010 * S, 0.004 * S, 2, 2.4), matCoat, false);
    badgeCard.position.set(badgePos[0], badgePos[1], badgePos[2]);
    badgeCard.rotation.y = -0.42;
    trunk.torsoPivot.add(badgeCard);
    mountSurfaceDecal('id_badge_decal', badgeCard, matBadgeDecal, [0.048 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const badgeClip = makeMesh('id_badge_clip', makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal, false);
    badgeClip.position.set(badgePos[0], badgePos[1] + 0.040 * S, badgePos[2] - 0.002 * S);
    badgeClip.rotation.y = -0.42;
    trunk.torsoPivot.add(badgeClip);

    const pagerPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.012 * S);
    const pagerBody = makeMesh('belt_pager_body', makeRoundedBox(0.058 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.4), matTrim);
    pagerBody.position.set(pagerPos[0], pagerPos[1], pagerPos[2]);
    pagerBody.rotation.y = -1.25;
    trunk.torsoPivot.add(pagerBody);

    const pagerLed = makeMesh('belt_pager_led', makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4), matLed, false);
    pagerLed.position.set(0, 0.004 * S, 0.014 * S);
    pagerBody.add(pagerLed);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.32, 0.012 * S);
    const beltPouch = makeMesh('belt_pouch_l', makeRoundedBox(0.064 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.4), matTrim);
    beltPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    beltPouch.rotation.y = 1.32;
    trunk.torsoPivot.add(beltPouch);

    const backPackPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.014 * S);
    const backPack = makeMesh('back_battery_pack', makeRoundedBox(0.096 * S, 0.072 * S, 0.038 * S, 0.010 * S, 2, 2.4), matTrim);
    backPack.position.set(backPackPos[0], backPackPos[1], backPackPos[2]);
    trunk.torsoPivot.add(backPack);

    const backPackLed = makeMesh('back_pack_led', makeRoundedBox(0.030 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4), matLed, false);
    backPackLed.position.set(0, 0.014 * S, -0.018 * S);
    backPack.add(backPackLed);

    const backKnotPos = torsoSpec.evalOuterSurfaceAt(0.22 * S, Math.PI, 0.008 * S);
    const backKnot = makeMesh('back_scrub_tie_knot', makeRoundedBox(0.042 * S, 0.030 * S, 0.024 * S, 0.009 * S, 2, 2.4), matScrubs);
    backKnot.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
    trunk.torsoPivot.add(backKnot);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tailGeo = makeTaperedTube([
            [backKnotPos[0] + sgn * 0.010 * S, backKnotPos[1] - 0.006 * S, backKnotPos[2] - 0.004 * S],
            [backKnotPos[0] + sgn * 0.032 * S, backKnotPos[1] - 0.065 * S, backKnotPos[2] - 0.022 * S],
            [backKnotPos[0] + sgn * 0.045 * S, backKnotPos[1] - 0.135 * S, backKnotPos[2] - 0.034 * S]
        ], [0.012 * S, 0.015 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
        trunk.torsoPivot.add(makeMesh(`back_scrub_tie_${side}`, tailGeo, matScrubs));
        tailGeo.dispose();
    }

    const neckTopY = trunk.toUpperTorsoY(L.torsoH + 0.015 * S);
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, neckTopY, 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vCollarGeo = makeTaperedTube([
            [0, trunk.toUpperTorsoY(L.torsoH * 0.80), L.torsoD * 0.50 + 0.022 * S],
            [sgn * 0.062 * S, trunk.toUpperTorsoY(L.torsoH * 0.93), L.torsoD * 0.34],
            [sgn * 0.070 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.020 * S],
            [0, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.068 * S]
        ], 0.012 * S, 12, 6, { profile: 'd_trim' });
        trunk.upperTorsoHost.add(makeMesh(`scrub_v_collar_${side}`, vCollarGeo, matMask));
        vCollarGeo.dispose();
    }

    const stethZOff = hasLabCoat ? 0.028 * S : 0.016 * S;
    const stethBackGeo = makeTaperedTube([
        [0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), L.torsoD * 0.44 + stethZOff],
        [0.092 * S, trunk.toUpperTorsoY(L.torsoH * 0.95), L.torsoD * 0.16],
        [0.065 * S, trunk.toUpperTorsoY(L.torsoH * 1.01), -0.072 * S],
        [0, trunk.toUpperTorsoY(L.torsoH * 1.00), -0.088 * S],
        [-0.065 * S, trunk.toUpperTorsoY(L.torsoH * 1.01), -0.072 * S],
        [-0.092 * S, trunk.toUpperTorsoY(L.torsoH * 0.95), L.torsoD * 0.16],
        [-0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), L.torsoD * 0.44 + stethZOff]
    ], 0.010 * S, 24, 8);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('steth_tube_drape', stethBackGeo, matTrim)));
    stethBackGeo.dispose();

    const stethTailGeo = makeTaperedTube([
        [-0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), L.torsoD * 0.44 + stethZOff],
        [-0.104 * S, trunk.toUpperTorsoY(L.torsoH * 0.44), L.torsoD * 0.46 + stethZOff],
        [-0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.30), L.torsoD * 0.45 + stethZOff]
    ], 0.009 * S, 10, 8);
    trunk.upperTorsoHost.add(makeMesh('steth_chest_lead', stethTailGeo, matTrim));
    stethTailGeo.dispose();

    const rBell = 0.024 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell, 0.012 * S], [rBell * 0.52, 0.020 * S], [0, 0.020 * S]], 14);
    const stethBell = makeMesh('steth_chestpiece_bell', bellGeo, matMetal);
    stethBell.position.set(-0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.28), L.torsoD * 0.46 + stethZOff);
    stethBell.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(stethBell);
    bellGeo.dispose();

    const stethYHub = makeMesh('steth_y_hub', makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal, false);
    stethYHub.position.set(0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), L.torsoD * 0.44 + stethZOff);
    trunk.upperTorsoHost.add(stethYHub);

    for (const [idx, xOff] of [-0.016 * S, 0.016 * S].entries()) {
        const earStemGeo = makeTaperedTube([
            [0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.71), L.torsoD * 0.44 + stethZOff],
            [0.095 * S + xOff, trunk.toUpperTorsoY(L.torsoH * 0.56), L.torsoD * 0.46 + stethZOff]
        ], 0.0055 * S, 8, 6);
        trunk.upperTorsoHost.add(makeMesh(`steth_earpiece_${idx + 1}`, earStemGeo, matMetal, false));
        earStemGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: ledHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const blushGeo = makeCurvedPatch(0.044 * S, 0.022 * S, 0.005 * S, 2.0, 2.0, { oval: 0.9 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_hair') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const neckMaskGeo = makeTaperedTube([
            [-0.072 * S, trunk.toUpperTorsoY(L.torsoH * 0.99), 0.010 * S],
            [-0.050 * S, trunk.toUpperTorsoY(L.torsoH * 0.96), 0.076 * S],
            [0, trunk.toUpperTorsoY(L.torsoH * 0.95), 0.090 * S],
            [0.050 * S, trunk.toUpperTorsoY(L.torsoH * 0.96), 0.076 * S],
            [0.072 * S, trunk.toUpperTorsoY(L.torsoH * 0.99), 0.010 * S]
        ], 0.016 * S, 14, 8, { profile: 'strap', aspect: 1.5 });
        trunk.upperTorsoHost.add(makeMesh('neck_mask_rest', neckMaskGeo, matMask));
        neckMaskGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'dome_helm', expand: 0.016 * S, crownExpand: 0.024 * S, sideExpand: 0.016 * S,
            backExpand: 0.020 * S, wallThick: 0.012 * S, faceOpenHalfWDeg: 64, faceTopElevDeg: 26, faceBotElevDeg: -48
        };
        const capGeo = makeHelmetShell(L.headH, helmCfg);
        const capMesh = markNamedPart(makeMesh('surgical_scrub_cap', capGeo, matScrubs));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const capBackPt = evalVinylHeadPoint(L.headH, 180, -2, 0.024 * S);
        const capKnot = makeMesh('cap_tie_knot', makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.4), matScrubs);
        capKnot.position.set(capBackPt[0], L.headH * 0.46 + capBackPt[1], capBackPt[2]);
        trunk.headPivot.add(capKnot);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cTailGeo = makeTaperedTube([
                [capBackPt[0] + sgn * 0.008 * S, L.headH * 0.46 + capBackPt[1], capBackPt[2]],
                [capBackPt[0] + sgn * 0.028 * S, L.headH * 0.46 + capBackPt[1] - 0.045 * S, capBackPt[2] - 0.018 * S]
            ], [0.010 * S, 0.007 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`cap_tie_${side}`, cTailGeo, matScrubs));
            cTailGeo.dispose();
        }

        const maskCenterPt = evalVinylHeadPoint(L.headH, 0, -24, 0.016 * S);
        const maskGeo = makeCurvedPatch(0.185 * S, 0.118 * S, 0.014 * S, 5.4, 2.2, { oval: 0.35 });
        const maskMesh = markNamedPart(makeMesh('surgical_mask', maskGeo, matMask));
        maskMesh.position.set(maskCenterPt[0], L.headH * 0.46 + maskCenterPt[1], maskCenterPt[2]);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pMask = evalVinylHeadPoint(L.headH, sgn * 36, -22, 0.014 * S);
            const pEar = evalVinylHeadPoint(L.headH, sgn * 84, -8, 0.012 * S);
            const strapGeo = makeTaperedTube([
                [pMask[0], L.headH * 0.46 + pMask[1], pMask[2]],
                [pEar[0], L.headH * 0.46 + pEar[1], pEar[2]]
            ], 0.0045 * S, 8, 6);
            trunk.headPivot.add(makeMesh(`mask_strap_${side}`, strapGeo, matCoat, false));
            strapGeo.dispose();
        }

        if (headgearStyle === 'surgical_cap_loupes') {
            const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.024 * S);
            const bridgeMesh = makeMesh('loupe_bridge', makeRoundedBox(0.068 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTrim, false);
            bridgeMesh.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
            trunk.headPivot.add(bridgeMesh);

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const eyePt = evalVinylHeadPoint(L.headH, sgn * 22, -3, 0.026 * S);
                const templePt = evalVinylHeadPoint(L.headH, sgn * 78, 2, 0.018 * S);

                const frameMesh = makeMesh(`loupe_frame_${side}`, makeRoundedBox(0.074 * S, 0.052 * S, 0.012 * S, 0.012 * S, 2, 2.4), matTrim, false);
                frameMesh.position.set(eyePt[0], L.headH * 0.46 + eyePt[1], eyePt[2]);
                frameMesh.rotation.y = sgn * 0.24;
                trunk.headPivot.add(frameMesh);

                const templeGeo = makeTaperedTube([
                    [eyePt[0] + sgn * 0.032 * S, L.headH * 0.46 + eyePt[1] + 0.008 * S, eyePt[2]],
                    [templePt[0], L.headH * 0.46 + templePt[1], templePt[2]]
                ], 0.006 * S, 8, 6);
                trunk.headPivot.add(makeMesh(`loupe_temple_${side}`, templeGeo, matTrim, false));
                templeGeo.dispose();

                const rBarrel = 0.016 * S;
                const barrelGeo = makeLatheProfile([[0, 0], [rBarrel, 0], [rBarrel * 0.92, 0.036 * S], [0, 0.036 * S]], 12);
                const barrel = makeMesh(`loupe_barrel_${side}`, barrelGeo, matMetal);
                barrel.position.set(eyePt[0], L.headH * 0.46 + eyePt[1] - 0.004 * S, eyePt[2] + 0.004 * S);
                barrel.rotation.set(Math.PI * 0.5 + 0.16, 0, -sgn * 0.14);
                trunk.headPivot.add(barrel);
                barrelGeo.dispose();

                const rLens = 0.013 * S;
                const lensGeo = makeLatheProfile([[0, 0], [rLens, 0], [rLens, 0.006 * S], [0, 0.008 * S]], 12);
                const lens = makeMesh(`loupe_lens_${side}`, lensGeo, matGlass, false);
                lens.position.set(0, 0.036 * S, 0);
                barrel.add(lens);
                lensGeo.dispose();
            }
        } else {
            const lampPt = evalVinylHeadPoint(L.headH, 0, 26, 0.034 * S);
            const lampHousing = makeMesh('headlamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.4), 0.12), matTrim);
            lampHousing.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
            trunk.headPivot.add(lampHousing);

            const rLamp = 0.016 * S;
            const lampBezelGeo = makeLatheProfile([[0, 0], [rLamp * 1.25, 0], [rLamp * 1.15, 0.016 * S], [0, 0.016 * S]], 12);
            const lampBezel = makeMesh('headlamp_bezel', lampBezelGeo, matMetal, false);
            lampBezel.position.set(0, 0, 0.018 * S);
            lampBezel.rotation.x = Math.PI * 0.5;
            lampHousing.add(lampBezel);
            lampBezelGeo.dispose();

            const lampLedGeo = makeLatheProfile([[0, 0], [rLamp * 0.85, 0], [rLamp * 0.85, 0.006 * S], [0, 0.008 * S]], 12);
            const lampLed = makeMesh('headlamp_led', lampLedGeo, matLed, false);
            lampLed.position.set(0, 0.014 * S, 0);
            lampBezel.add(lampLed);
            lampLedGeo.dispose();

            const visorPivotRel = [0, L.headH * 0.10, L.headRz * 0.52];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotRel[0], L.headH * 0.46 + visorPivotRel[1], visorPivotRel[2]
            ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] } });
            const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.06, 0, 0] });
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotRel });
            visorOffset.add(markNamedPart(makeMesh('splash_visor', visorGeo, matGlass, false)));
            visorGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, hasLabCoat ? matCoat : matScrubs, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.94, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, hasLabCoat ? matCoat : matScrubs));
        sleeveCuffGeo.dispose();

        const gloveCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`glove_cuff_${side}`, gloveCuffGeo, matGlove));
        gloveCuffGeo.dispose();

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.80, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(makeMesh('wrist_watch_band', watchBandGeo, matTrim, false));
            watchBandGeo.dispose();

            const watchFace = makeMesh('wrist_watch_face', makeRoundedBox(0.024 * S, 0.026 * S, 0.012 * S, 0.005 * S, 2, 2.4), matMetal, false);
            watchFace.position.set(0.056 * S, -L.lowerArmLen * 0.74, 0.014 * S);
            arm.lowerAttachFrame.add(watchFace);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGlove, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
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

        const pantCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        leg.lowerAttachFrame.add(makeMesh(`pant_cuff_${side}`, pantCuffGeo, matScrubs));
        pantCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matCoat, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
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
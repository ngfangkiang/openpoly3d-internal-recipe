// Asset: business_executive | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi humanoid executive with tailored attire tiers, eyewear, ID badge decal, and smartwatch.
export const meta = {
    id: 'business_executive',
    name: 'Business Executive',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'business', 'executive', 'office', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_boardroom', options: ['navy_boardroom', 'charcoal_ceo', 'camel_founder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.16, step: 0.06 },
        attireStyle: { type: 'select', group: 'structure', default: 'suit_blazer', options: ['shirt_vest', 'suit_blazer', 'trench_coat'] },
        eyewearStyle: { type: 'select', group: 'structure', default: 'glasses', options: ['none', 'glasses', 'smart_glasses'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boardroom Navy', values: { colorway: 'navy_boardroom', accentColor: '', buildWidth: 1.0, attireStyle: 'suit_blazer', eyewearStyle: 'glasses', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Startup Vest', values: { colorway: 'camel_founder', accentColor: '', buildWidth: 0.90, attireStyle: 'shirt_vest', eyewearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Executive Overcoat', values: { colorway: 'charcoal_ceo', accentColor: '', buildWidth: 1.14, attireStyle: 'trench_coat', eyewearStyle: 'glasses', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Deal', values: { colorway: 'charcoal_ceo', accentColor: '#00E5FF', buildWidth: 1.02, attireStyle: 'suit_blazer', eyewearStyle: 'smart_glasses', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Founder Trench', values: { colorway: 'camel_founder', accentColor: '#D4A24C', buildWidth: 0.96, attireStyle: 'trench_coat', eyewearStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['executive_leather_briefcase', 'modern_executive_desk', 'ergonomic_leather_chair', 'corporate_glass_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSubdividedSheet,
        makeVinylHead, evalVinylHeadPoint, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_boardroom', 'charcoal_ceo', 'camel_founder'], 'navy_boardroom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.0);
    const attireStyle = pick(options.attireStyle, ['shirt_vest', 'suit_blazer', 'trench_coat'], 'suit_blazer');
    const eyewearStyle = pick(options.eyewearStyle, ['none', 'glasses', 'smart_glasses'], 'glasses');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, attireStyle, eyewearStyle, nightMode, scale: S });

    const PALETTES = {
        navy_boardroom: {
            suit: '#263650', coat: '#1E2C42', shirt: '#F2F5FA', tie: '#B8323E',
            leather: '#4B2F1D', sole: '#262930', metal: '#D4A24C', skin: '#F4C6A8',
            hair: '#2E2522', eye: '#3B5978', glow: '#FF9E2C'
        },
        charcoal_ceo: {
            suit: '#323742', coat: '#242832', shirt: '#EDF1F7', tie: '#2F6FD6',
            leather: '#282322', sole: '#1E2128', metal: '#C4CDD8', skin: '#F1C1A1',
            hair: '#262A34', eye: '#41638A', glow: '#00E5FF'
        },
        camel_founder: {
            suit: '#8B6A4A', coat: '#735439', shirt: '#FAF5EB', tie: '#2E7D5B',
            leather: '#54351F', sole: '#2C2724', metal: '#D8A84E', skin: '#F4C8AA',
            hair: '#3D2A20', eye: '#5C4430', glow: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.navy_boardroom;
    const tieHex = resolveHex(accentColor, pal.tie);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.235 * S,
        pelvisD: 0.21 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.042 * S
    });

    const matSkin = makeMat('mat_exec_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_exec_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matSuit = makeMat('mat_exec_suit', 'primary_surface', {
        color: attireStyle === 'trench_coat' ? pal.coat : pal.suit,
        roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrouser = makeMat('mat_exec_trouser', 'primary_surface', {
        color: pal.suit, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShirt = makeMat('mat_exec_shirt', 'secondary_trim', {
        color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTie = makeMat('mat_exec_tie', 'cloth_accent', {
        color: tieHex, roughness: 0.54, metalness: 0.04, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_exec_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matSole = makeMat('mat_exec_sole', 'stone_mineral', {
        color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_exec_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_exec_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matGlass = makeMat('mat_exec_glass', 'glass_clear', {
        color: '#9AD6F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_exec_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matIdBadgeDecal = makeCanvasDecal('mat_exec_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.suit;
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EXEC PASS', w * 0.5, h * 0.15, w * 0.86);
        ctx.fillStyle = '#DCE4EE';
        ctx.fillRect(w * 0.14, h * 0.29, w * 0.34, h * 0.36);
        ctx.fillStyle = pal.suit;
        ctx.beginPath();
        ctx.arc(w * 0.31, h * 0.42, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(w * 0.20, h * 0.52, w * 0.22, h * 0.13);
        ctx.fillStyle = '#2B3442';
        ctx.fillRect(w * 0.54, h * 0.34, w * 0.32, h * 0.06);
        ctx.fillStyle = tieHex;
        ctx.fillRect(w * 0.54, h * 0.45, w * 0.24, h * 0.05);
        ctx.fillStyle = '#7A8699';
        ctx.fillRect(w * 0.54, h * 0.55, w * 0.28, h * 0.04);
        ctx.fillStyle = '#1E242E';
        for (let i = 0; i < 14; i++) {
            const bw = (i % 3 === 0) ? 7 : 4;
            ctx.fillRect(w * 0.14 + i * (w * 0.052), h * 0.74, bw, h * 0.16);
        }
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_boardroom;
        const tHex = rHex(applied.accentColor, p.tie);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exec_suit) matByName.mat_exec_suit.color.set(applied.attireStyle === 'trench_coat' ? p.coat : p.suit);
        if (matByName.mat_exec_trouser) matByName.mat_exec_trouser.color.set(p.suit);
        if (matByName.mat_exec_shirt) matByName.mat_exec_shirt.color.set(p.shirt);
        if (matByName.mat_exec_tie) matByName.mat_exec_tie.color.set(tHex);
        if (matByName.mat_exec_leather) matByName.mat_exec_leather.color.set(p.leather);
        if (matByName.mat_exec_metal) matByName.mat_exec_metal.color.set(p.metal);
        if (matByName.mat_exec_emissive) {
            matByName.mat_exec_emissive.color.set(gHex);
            setDayEmissive(matByName.mat_exec_emissive, gHex, 0.22);
            setNightEmissive(matByName.mat_exec_emissive, gHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrouser);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('exec_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const openDeg = attireStyle === 'shirt_vest' ? 28 : (attireStyle === 'trench_coat' ? 32 : 40);
    const outerClear = attireStyle === 'shirt_vest' ? 0.012 * S : 0.016 * S;
    const outerThick = attireStyle === 'shirt_vest' ? 0.014 * S : (attireStyle === 'trench_coat' ? 0.020 * S : 0.017 * S);
    const outerGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        openFrontDeg: openDeg,
        clearance: outerClear,
        thickness: outerThick,
        lapelFlare: attireStyle === 'shirt_vest' ? 0.006 * S : 0.016 * S,
        hemFlare: attireStyle === 'trench_coat' ? 0.026 * S : 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('exec_outer_garment', outerGeo, matSuit)));
    outerGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.112 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('exec_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.078 * S, 0, 0.003 * S);
    const beltBuckle = makeMesh('exec_belt_buckle', makeRoundedBox(0.052 * S, 0.042 * S, 0.020 * S, 0.007 * S, 2, 2.5), matMetal);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    for (const [idx, ang] of [-0.35, 0.35].entries()) {
        const kp = torsoSpec.evalOuterSurfaceAt(0.078 * S, ang, 0.002 * S);
        const keeper = makeMesh(`belt_keeper_${idx}`, makeRoundedBox(0.016 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.4), matLeather);
        keeper.position.set(kp[0], kp[1], kp[2]);
        keeper.rotation.y = ang;
        trunk.torsoPivot.add(keeper);
    }

    const rBtn = 0.009 * S;
    if (attireStyle === 'shirt_vest') {
        for (let i = 0; i < 3; i++) {
            const by = (0.145 + i * 0.068) * S;
            const bp = torsoSpec.evalOuterSurfaceAt(by, 0.04, 0.002 * S);
            const btn = makeMesh(`vest_btn_${i}`, new THREE.CylinderGeometry(rBtn, rBtn, 0.008 * S, 8), matMetal);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bp[0], bp[1], bp[2]);
            trunk.torsoPivot.add(btn);
        }
        const backP = torsoSpec.evalOuterSurfaceAt(0.155 * S, Math.PI, 0.002 * S);
        const cinch = makeMesh('back_cinch_strap', makeRoundedBox(0.14 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4), matLeather);
        cinch.position.set(backP[0], backP[1], backP[2]);
        trunk.torsoPivot.add(cinch);
        const cinchBuckle = makeMesh('back_cinch_buckle', makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        cinchBuckle.position.set(backP[0], backP[1], backP[2] - 0.006 * S);
        trunk.torsoPivot.add(cinchBuckle);
    } else {
        for (const sgn of [-1, 1]) {
            const lp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, sgn * 0.34, 0.004 * S);
            const lapel = makeMesh(`jacket_lapel_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.165 * S, 0.018 * S, 0.006 * S, 2, 2.5, 1.15), matSuit);
            lapel.position.set(lp[0], trunk.toUpperTorsoY(lp[1]), lp[2]);
            lapel.rotation.set(-0.08, sgn * 0.28, -sgn * 0.24);
            trunk.upperTorsoHost.add(lapel);

            const fp = torsoSpec.evalOuterSurfaceAt(0.135 * S, sgn * 0.56, 0.003 * S);
            const flap = makeMesh(`jacket_pocket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4), matSuit);
            flap.position.set(fp[0], fp[1], fp[2]);
            flap.rotation.y = sgn * 0.54;
            trunk.torsoPivot.add(flap);
        }

        const btnRows = attireStyle === 'trench_coat' ? [0.16, 0.24] : [0.15, 0.225];
        const btnCols = attireStyle === 'trench_coat' ? [-0.20, 0.20] : [0.06];
        for (const [ri, yFrac] of btnRows.entries()) {
            for (const [ci, ang] of btnCols.entries()) {
                const bp = torsoSpec.evalOuterSurfaceAt(yFrac * S, ang, 0.003 * S);
                const btn = makeMesh(`coat_btn_${ri}_${ci}`, new THREE.CylinderGeometry(rBtn, rBtn, 0.009 * S, 8), matMetal);
                btn.rotation.x = Math.PI * 0.5;
                btn.position.set(bp[0], bp[1], bp[2]);
                trunk.torsoPivot.add(btn);
            }
        }

        const pktP = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.71, 0.56, 0.004 * S);
        const chestWelt = makeMesh('chest_welt_l', makeRoundedBox(0.058 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4), matSuit);
        chestWelt.position.set(pktP[0], trunk.toUpperTorsoY(pktP[1]), pktP[2]);
        chestWelt.rotation.y = 0.54;
        trunk.upperTorsoHost.add(chestWelt);

        const pocketSq = makeMesh('pocket_square_l', makeRoundedBox(0.042 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.3, 0.72), matTie);
        pocketSq.position.set(pktP[0] + 0.004 * S, trunk.toUpperTorsoY(pktP[1] + 0.015 * S), pktP[2] + 0.002 * S);
        pocketSq.rotation.set(0, 0.54, -0.14);
        trunk.upperTorsoHost.add(pocketSq);

        const pinP = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.79, 0.36, 0.012 * S);
        const lapelPin = makeMesh('lapel_pin_l', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 8), matEmissive, false);
        lapelPin.rotation.x = Math.PI * 0.5;
        lapelPin.position.set(pinP[0], trunk.toUpperTorsoY(pinP[1]), pinP[2]);
        trunk.upperTorsoHost.add(lapelPin);

        const backYokeP = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, Math.PI, 0.004 * S);
        const backYoke = makeMesh('back_tailored_yoke', makeRoundedBox(L.torsoW * 0.78, 0.11 * S, 0.018 * S, 0.007 * S, 2, 2.4), matSuit);
        backYoke.position.set(backYokeP[0], trunk.toUpperTorsoY(backYokeP[1]), backYokeP[2]);
        trunk.upperTorsoHost.add(backYoke);

        const backVentP = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.004 * S);
        const backVent = makeMesh('back_vent_trim', makeRoundedBox(0.022 * S, 0.15 * S, 0.014 * S, 0.005 * S, 2, 2.4), matSuit);
        backVent.position.set(backVentP[0], backVentP[1], backVentP[2]);
        trunk.torsoPivot.add(backVent);

        if (attireStyle === 'trench_coat') {
            for (const sgn of [-1, 1]) {
                const ep = makeMesh(`epaulette_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.088 * S, 0.016 * S, 0.040 * S, 0.006 * S, 2, 2.4), matSuit);
                ep.position.set(sgn * (L.shoulderHalfW - 0.048 * S), trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
                ep.rotation.z = -sgn * 0.16;
                trunk.upperTorsoHost.add(ep);
            }
            const coatPivot = makeBonePivot('coat_hem_pivot', trunk.hipsPivot, [0, 0.04 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
                role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 28] }
            });
            const coatTailGeo = makeSubdividedSheet(L.torsoW * 0.92, 0.34 * S, 0.014 * S, {
                segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.18,
                curveZ: -0.045 * S, wrapCurvX: 1.1, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
            });
            const coatTailRig = bindAutoSkinByAxis('coat_tail_hem', coatTailGeo, matSuit, {
                boneCount: 3, bonePrefix: 'coat_hem', axis: 'y', invert: true, pinRoot: true, parent: coatPivot
            });
            for (const b of coatTailRig.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 24], z: [-12, 12] } });
            }
            coatTailGeo.dispose();
        }
    }

    const badgeAnchor = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.008 * S);
    const badgeClip = makeMesh('id_badge_clip', makeRoundedBox(0.018 * S, 0.032 * S, 0.022 * S, 0.004 * S, 2, 2.4), matMetal);
    badgeClip.position.set(badgeAnchor[0], badgeAnchor[1] + 0.026 * S, badgeAnchor[2]);
    trunk.torsoPivot.add(badgeClip);

    const badgeCard = markNamedPart(makeMesh('id_badge_card', makeRoundedBox(0.012 * S, 0.088 * S, 0.062 * S, 0.004 * S, 2, 2.4), matLeather));
    badgeCard.position.set(badgeAnchor[0] + 0.004 * S, badgeAnchor[1] - 0.024 * S, badgeAnchor[2]);
    badgeCard.rotation.z = 0.08;
    trunk.torsoPivot.add(badgeCard);
    mountSurfaceDecal('id_badge_face', badgeCard, matIdBadgeDecal, [0.052 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.0045 });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollarIn = 0.058 * S;
    const rCollarOut = 0.074 * S;
    const collarGeo = makeLatheProfile([
        [rCollarIn, 0], [rCollarOut, 0], [rCollarOut + 0.004 * S, 0.038 * S],
        [rCollarIn + 0.002 * S, 0.044 * S], [rCollarIn, 0]
    ], 18);
    const collarMesh = makeMesh('shirt_collar_ring', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cTip = makeMesh(`collar_tip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4, 0.72), matShirt);
        cTip.position.set(sgn * 0.034 * S, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0.064 * S);
        cTip.rotation.set(0.18, sgn * 0.36, -sgn * 0.28);
        trunk.upperTorsoHost.add(cTip);
    }

    const tieTopP = torsoSpec.evalSurfaceAt(L.torsoH - 0.025 * S, 0, 0.010 * S);
    const tieKnot = makeMesh('exec_tie_knot', makeRoundedBox(0.036 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.5, 1.25), matTie);
    tieKnot.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), tieTopP[2] + 0.004 * S);
    trunk.upperTorsoHost.add(tieKnot);

    const tieMidP = torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0, 0.012 * S);
    const tieBlade = markNamedPart(makeMesh('exec_tie_blade', makeRoundedBox(0.046 * S, 0.22 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.76), matTie));
    tieBlade.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), tieMidP[2] + 0.004 * S);
    tieBlade.rotation.x = 0.06;
    trunk.upperTorsoHost.add(tieBlade);

    const tieClip = makeMesh('exec_tie_clip', makeRoundedBox(0.042 * S, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.4), matMetal);
    tieClip.position.set(0.004 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), tieMidP[2] + 0.010 * S);
    trunk.upperTorsoHost.add(tieClip);

    const headMesh = markNamedPart(makeMesh('exec_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.006 * S, 2, 2.5);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (eyewearStyle !== 'none') {
        const headCy = L.headH * 0.46;
        const eyeFrontL = evalVinylHeadPoint(L.headH, 22, -4, 0.016 * S);
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.018 * S);
        const earPtL = evalVinylHeadPoint(L.headH, 86, -2, 0.008 * S);
        const frameMat = eyewearStyle === 'smart_glasses' ? matSole : matMetal;

        const bridge = makeMesh('glasses_bridge', makeRoundedBox(0.036 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4), frameMat);
        bridge.position.set(0, headCy + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridge);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rimW = 0.078 * S;
            const rimH = 0.056 * S;
            const cx = sgn * eyeFrontL[0];
            const cy = headCy + eyeFrontL[1];
            const cz = eyeFrontL[2];

            const topBar = makeMesh(`glasses_top_${tag}`, makeRoundedBox(rimW, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4), frameMat);
            topBar.position.set(cx, cy + rimH * 0.46, cz);
            trunk.headPivot.add(topBar);

            const botBar = makeMesh(`glasses_bot_${tag}`, makeRoundedBox(rimW * 0.94, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.4), frameMat);
            botBar.position.set(cx, cy - rimH * 0.46, cz);
            trunk.headPivot.add(botBar);

            for (const [si, sx] of [-0.46, 0.46].entries()) {
                const sideBar = makeMesh(`glasses_side_${tag}_${si}`, makeRoundedBox(0.009 * S, rimH, 0.010 * S, 0.003 * S, 2, 2.4), frameMat);
                sideBar.position.set(cx + sx * rimW, cy, cz);
                trunk.headPivot.add(sideBar);
            }

            const lens = makeMesh(`glasses_lens_${tag}`, makeRoundedBox(rimW * 0.86, rimH * 0.82, 0.005 * S, 0.002 * S, 2, 2.4), matGlass, false);
            lens.position.set(cx, cy, cz);
            trunk.headPivot.add(lens);

            const templeLen = Math.max(0.08 * S, Math.abs(cz - earPtL[2]));
            const temple = makeMesh(`glasses_temple_${tag}`, makeRoundedBox(0.009 * S, 0.011 * S, templeLen, 0.003 * S, 2, 2.4), frameMat);
            temple.position.set(sgn * (earPtL[0] + 0.002 * S), headCy + earPtL[1], (cz + earPtL[2]) * 0.5);
            trunk.headPivot.add(temple);
        }

        if (eyewearStyle === 'smart_glasses') {
            const hudNode = makeMesh('smart_glasses_hud', makeRoundedBox(0.018 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4), matEmissive, false);
            hudNode.position.set(-eyeFrontL[0] - 0.044 * S, headCy + eyeFrontL[1] + 0.016 * S, eyeFrontL[2] - 0.008 * S);
            trunk.headPivot.add(hudNode);
        }
    }

    const sleeveMat = attireStyle === 'shirt_vest' ? matShirt : matSuit;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, sleeveMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const cufflink = makeMesh(`cufflink_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8), matMetal);
        cufflink.rotation.z = Math.PI * 0.5;
        cufflink.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.82, 0);
        arm.lowerAttachFrame.add(cufflink);

        if (side === 'l') {
            const watchStrapGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.93, clearance: 0.015 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(makeMesh('smartwatch_strap', watchStrapGeo, matLeather));
            watchStrapGeo.dispose();

            const watchBezel = makeMesh('smartwatch_bezel', makeRoundedBox(0.016 * S, 0.032 * S, 0.036 * S, 0.005 * S, 2, 2.4), matMetal);
            watchBezel.position.set(0.052 * S, -L.lowerArmLen * 0.86, 0.012 * S);
            arm.lowerAttachFrame.add(watchBezel);

            const watchFace = makeMesh('smartwatch_face', makeRoundedBox(0.006 * S, 0.024 * S, 0.028 * S, 0.003 * S, 2, 2.4), matEmissive, false);
            watchFace.position.set(0.058 * S, -L.lowerArmLen * 0.86, 0.012 * S);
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
        const leg = makeSkinnedLimb(`leg_${side}`, matTrouser, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hemGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.009 * S });
        leg.lowerAttachFrame.add(makeMesh(`trouser_hem_${side}`, hemGeo, matTrouser));
        hemGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, bootH: 0.11 * S, hasToeCap: true, hasBuckle: true, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_exec_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
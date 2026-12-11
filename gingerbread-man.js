// Asset: gingerbread_man | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Gingerbread Man with piped royal icing, gumdrop buttons, festive headgear & wafer pauldrons.

export const meta = {
    id: 'gingerbread_man',
    name: 'Gingerbread Man',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'holiday', 'gingerbread', 'candy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_spiced', options: ['classic_spiced', 'cocoa_fudge', 'frosted_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'santa_cap', options: ['none', 'santa_cap', 'chef_toque'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Baker', values: { colorway: 'classic_spiced', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'santa_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Cookie', values: { colorway: 'classic_spiced', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Wafer Knight', values: { colorway: 'cocoa_fudge', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'chef_toque', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Gumdrop Glow', values: { colorway: 'frosted_mint', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'santa_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastry Chef', values: { colorway: 'cocoa_fudge', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'chef_toque', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['candy_cane_staff', 'gingerbread_house_cottage', 'peppermint_buckler_shield', 'festive_hot_cocoa_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_spiced', 'cocoa_fudge', 'frosted_mint'], 'classic_spiced');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['none', 'santa_cap', 'chef_toque'], 'santa_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_spiced: { cookie: '#B86F38', icing: '#FFF6E5', candy: '#C93B4B', trim: '#5A3A22', brass: '#D4A24C', gumdrop: '#3B8C5A', frosting: '#EEF5FB', blush: '#FF8A80' },
        cocoa_fudge: { cookie: '#6F4026', icing: '#F8ECDC', candy: '#D94B3D', trim: '#3B2216', brass: '#E2B454', gumdrop: '#FF9E2C', frosting: '#F5EFE6', blush: '#E57373' },
        frosted_mint: { cookie: '#C2814B', icing: '#E8FBF7', candy: '#2F6FD6', trim: '#2E5B54', brass: '#D4A24C', gumdrop: '#00E5FF', frosting: '#EEF8FA', blush: '#FF8A80' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_spiced;
    const gumHex = resolveHex(accentColor, pal.gumdrop);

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

    const matCookie = makeMat('mat_ginger_cookie', 'organic_skin', { color: pal.cookie, roughness: 0.78, metalness: 0.02, microKind: 'cork', aoBottom: 0.76 });
    const matIcing = makeMat('mat_ginger_icing', 'primary_surface', { color: pal.icing, roughness: 0.34, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.24 });
    const matCandy = makeMat('mat_ginger_candy', 'cloth_accent', { color: pal.candy, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_ginger_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_ginger_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.38 });
    const matFrosting = makeMat('mat_ginger_frosting', 'stone_mineral', { color: pal.frosting, roughness: 0.88, metalness: 0.02 });
    const matBlush = makeMat('mat_ginger_blush', 'organic_skin', { color: pal.blush, roughness: 0.44, metalness: 0.02 });
    const matGumdrop = makeMat('mat_ginger_gumdrop', 'emissive_core', {
        color: gumHex, roughness: 0.10, metalness: 0.12,
        emissive: gumHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gumHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gumHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPeppermintDecal = makeCanvasDecal('decal_peppermint_swirl', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            ctx.fillStyle = i % 2 === 0 ? '#C93B4B' : '#3B8C5A';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            for (let k = 0; k <= 16; k++) {
                const t = k / 16;
                const ang = a0 + t * 1.15;
                ctx.lineTo(cx + Math.cos(ang) * r * t, cy + Math.sin(ang) * r * t);
            }
            for (let k = 16; k >= 0; k--) {
                const t = k / 16;
                const ang = a0 + 0.34 + t * 1.15;
                ctx.lineTo(cx + Math.cos(ang) * r * t, cy + Math.sin(ang) * r * t);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_spiced;
        const g = rHex(applied.accentColor, p.gumdrop);
        if (matByName.mat_ginger_cookie) matByName.mat_ginger_cookie.color.set(p.cookie);
        if (matByName.mat_ginger_icing) matByName.mat_ginger_icing.color.set(p.icing);
        if (matByName.mat_ginger_candy) matByName.mat_ginger_candy.color.set(p.candy);
        if (matByName.mat_ginger_trim) matByName.mat_ginger_trim.color.set(p.trim);
        if (matByName.mat_ginger_brass) matByName.mat_ginger_brass.color.set(p.brass);
        if (matByName.mat_ginger_frosting) matByName.mat_ginger_frosting.color.set(p.frosting);
        if (matByName.mat_ginger_gumdrop) {
            matByName.mat_ginger_gumdrop.color.set(g);
            setDayEmissive(matByName.mat_ginger_gumdrop, g, 0.18);
            setNightEmissive(matByName.mat_ginger_gumdrop, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCookie);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipTrimPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const waveY = 0.055 * S + Math.sin(a * 8) * 0.008 * S;
        hipTrimPts.push([Math.sin(a) * (pelvisW * 0.505), waveY, Math.cos(a) * (pelvisD * 0.505)]);
    }
    const hipTrimGeo = makeTaperedTube(hipTrimPts, 0.012 * S, 24, 8, { closed: true });
    trunk.hipsPivot.add(makeMesh('pelvis_icing_band', hipTrimGeo, matIcing));
    hipTrimGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCookie));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 68, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matCandy)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const gumBtnYs = [L.torsoH * 0.72, L.torsoH * 0.53, L.torsoH * 0.34];
    const rButton = 0.025 * S;
    for (let i = 0; i < gumBtnYs.length; i++) {
        const bp = torsoSpec.evalSurfaceAt(gumBtnYs[i], 0, 0.003 * S);
        const btnMat = i === 1 ? matGumdrop : (i === 0 ? matCandy : matGumdrop);
        const btnGeo = new THREE.SphereGeometry(rButton, 12, 10);
        btnGeo.scale(1.0, 1.0, 0.62);
        const btn = makeMesh(`gumdrop_btn_${i + 1}`, btnGeo, btnMat);
        btn.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(rButton * 1.02, 0.006 * S, 8, 16);
        const ring = makeMesh(`gumdrop_ring_${i + 1}`, ringGeo, matIcing, false);
        ring.position.set(bp[0], bp[1], bp[2] - 0.002 * S);
        trunk.torsoPivot.add(ring);
        ringGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('candy_bandolier', sashGeo, matIcing)));
    sashGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.52, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.086 * S, 0.016 * S, 2, 2.4);
    const pouch = markNamedPart(makeMesh('hip_cookie_pouch_l', pouchGeo, matTrim));
    pouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.038 * S, 0.092 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matCandy);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.030 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = new THREE.SphereGeometry(0.012 * S, 8, 8);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.038 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const neckY = trunk.toUpperTorsoY(L.torsoH + 0.015 * S);
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matCookie);
    neckMesh.position.set(0, neckY, 0);
    trunk.upperTorsoHost.add(neckMesh);

    const bowPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0, 0.012 * S);
    const bowY = trunk.toUpperTorsoY(bowPos[1]);
    const bowKnotGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const bowKnot = markNamedPart(makeMesh('bowtie_knot', bowKnotGeo, matCandy));
    bowKnot.position.set(0, bowY, bowPos[2]);
    trunk.upperTorsoHost.add(bowKnot);
    bowKnotGeo.dispose();
    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.012 * S, 2, 2.4, 0.78);
        const wing = makeMesh(`bowtie_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCandy);
        wing.position.set(sgn * 0.044 * S, bowY, bowPos[2] - 0.002 * S);
        wing.rotation.set(0, -sgn * 0.18, sgn * 0.10);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, Math.PI, 0.014 * S);
    const backY = trunk.toUpperTorsoY(backPos[1]);
    const backPackGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.058 * S, 0.018 * S, 2, 2.4);
    const backPack = markNamedPart(makeMesh('back_wafer_pack', backPackGeo, matTrim));
    backPack.position.set(0, backY, backPos[2] - 0.010 * S);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    const rDisc = 0.088 * S;
    const discGeo = makeLatheProfile([
        [0, -0.018 * S], [rDisc * 0.90, -0.018 * S], [rDisc, -0.009 * S],
        [rDisc, 0.009 * S], [rDisc * 0.90, 0.018 * S], [0, 0.018 * S]
    ], 20);
    const backDisc = markNamedPart(makeMesh('back_peppermint_disc', discGeo, matIcing));
    backDisc.rotation.x = Math.PI * 0.5;
    backDisc.position.set(0, backY + 0.01 * S, backPos[2] - 0.042 * S);
    trunk.upperTorsoHost.add(backDisc);
    discGeo.dispose();

    mountSurfaceDecal('back_peppermint_decal', backDisc, matPeppermintDecal, [rDisc * 1.72, rDisc * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const tailGeo = makeTaperedTube([
            [sgn * 0.032 * S, backY - 0.065 * S, backPos[2] - 0.025 * S],
            [sgn * 0.055 * S, backY - 0.135 * S, backPos[2] - 0.048 * S],
            [sgn * 0.072 * S, backY - 0.205 * S, backPos[2] - 0.062 * S]
        ], [0.016 * S, 0.020 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
        trunk.upperTorsoHost.add(makeMesh(`back_ribbon_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matCandy));
        tailGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matCookie));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const headCenter = makeGroup('head_center_frame');
    headCenter.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headCenter);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#2B1B14', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.cookie, skinMat: matCookie
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        blushGeo.scale(1.25, 0.72, 0.50);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.005 * S });
        blushGeo.dispose();

        const browPts = [
            evalVinylHeadPoint(L.headH, sgn * 13, 18, 0.005 * S),
            evalVinylHeadPoint(L.headH, sgn * 22, 23, 0.006 * S),
            evalVinylHeadPoint(L.headH, sgn * 32, 16, 0.004 * S)
        ];
        const browGeo = makeTaperedTube(browPts, [0.011 * S, 0.014 * S, 0.009 * S], 10, 8);
        headCenter.add(makeMesh(`brow_icing_${sgn > 0 ? 'l' : 'r'}`, browGeo, matIcing, false));
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matCookie, lip: matIcing, nose: matGumdrop }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const icingHair = buildStylizedHairstyle(L.headH, 'ahoge_classic', matIcing, {
        hasAhoge: headgearStyle === 'none', underHelmet: headgearStyle !== 'none'
    });
    headCenter.add(icingHair.group);

    const hollyAnchor = evalVinylHeadPoint(L.headH, -48, 34, 0.006 * S);
    const rBerry = 0.018 * S;
    for (let i = 0; i < 2; i++) {
        const bGeo = new THREE.SphereGeometry(rBerry, 10, 8);
        const bMesh = makeMesh(`holly_berry_${i + 1}`, bGeo, matCandy);
        bMesh.position.set(hollyAnchor[0] - i * 0.016 * S, hollyAnchor[1] + i * 0.014 * S, hollyAnchor[2] + 0.008 * S);
        headCenter.add(bMesh);
        bGeo.dispose();
    }
    for (const sgn of [-1, 1]) {
        const leafGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.010 * S, 0.005 * S, 2, 2.2, 0.65);
        const leaf = makeMesh(`holly_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matGumdrop);
        leaf.position.set(hollyAnchor[0] - 0.018 * S, hollyAnchor[1] + sgn * 0.024 * S, hollyAnchor[2] - 0.006 * S);
        leaf.rotation.set(0.2, -0.65, sgn * 0.55);
        headCenter.add(leaf);
        leafGeo.dispose();
    }

    if (headgearStyle === 'santa_cap') {
        const hatGroup = makeGroup('santa_cap_group');
        hatGroup.rotation.set(-0.08, 0, -0.14);
        headCenter.add(hatGroup);

        const brimPts = [];
        for (let i = 0; i <= 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            brimPts.push([Math.sin(a) * L.headRx * 0.96, L.headH * 0.27, Math.cos(a) * L.headRz * 0.96]);
        }
        const brimGeo = makeTaperedTube(brimPts, 0.036 * S, 24, 10, { closed: true });
        hatGroup.add(markNamedPart(makeMesh('santa_hat_brim', brimGeo, matFrosting)));
        brimGeo.dispose();

        const coneGeo = makeTaperedTube([
            [0, L.headH * 0.24, 0],
            [0.035 * S, L.headH * 0.55, -0.025 * S],
            [0.145 * S, L.headH * 0.72, -0.065 * S],
            [0.235 * S, L.headH * 0.54, -0.090 * S]
        ], [L.headRx * 0.88, L.headRx * 0.58, L.headRx * 0.26, 0.018 * S], 16, 14);
        hatGroup.add(markNamedPart(makeMesh('santa_hat_cone', coneGeo, matCandy)));
        coneGeo.dispose();

        const pomGeo = makeSmoothBlob(0.048 * S, { amp: 0.14, freq: 3.2, seed: 11 });
        const pom = makeMesh('santa_hat_pom', pomGeo, matFrosting);
        pom.position.set(0.245 * S, L.headH * 0.50, -0.092 * S);
        hatGroup.add(pom);
        pomGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const bell = makeMesh('santa_hat_bell', bellGeo, matBrass);
        bell.position.set(0.235 * S, L.headH * 0.43, -0.065 * S);
        hatGroup.add(bell);
        bellGeo.dispose();
    } else if (headgearStyle === 'chef_toque') {
        const toqueGroup = makeGroup('chef_toque_group');
        toqueGroup.rotation.set(-0.04, 0, 0.08);
        headCenter.add(toqueGroup);

        const bandGeo = makeLatheProfile([
            [0, L.headH * 0.25], [L.headRx * 0.90, L.headH * 0.25],
            [L.headRx * 0.94, L.headH * 0.45], [0, L.headH * 0.45]
        ], 20);
        toqueGroup.add(markNamedPart(makeMesh('chef_toque_band', bandGeo, matIcing)));
        bandGeo.dispose();

        const ribGeo = makeLatheProfile([
            [0, L.headH * 0.28], [L.headRx * 0.96, L.headH * 0.28],
            [L.headRx * 0.97, L.headH * 0.35], [0, L.headH * 0.35]
        ], 20);
        toqueGroup.add(makeMesh('chef_toque_ribbon', ribGeo, matCandy));
        ribGeo.dispose();

        const crownGeo = makeSmoothBlob(L.headRx * 0.72, { amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.12, seed: 21 });
        const crown = markNamedPart(makeMesh('chef_toque_crown', crownGeo, matFrosting));
        crown.position.set(0, L.headH * 0.56, 0);
        toqueGroup.add(crown);
        crownGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.4;
            const puffGeo = makeSmoothBlob(0.095 * S, { amp: 0.09, freq: 2.8, seed: 30 + i });
            const puff = makeMesh(`chef_toque_puff_${i + 1}`, puffGeo, matFrosting);
            puff.position.set(Math.cos(a) * L.headRx * 0.62, L.headH * 0.53, Math.sin(a) * L.headRz * 0.58);
            toqueGroup.add(puff);
            puffGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCookie, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        }), matIcing));

        arm.lowerAttachFrame.add(makeMesh(`icing_cuff_${side}`, makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), matIcing));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCookie, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.86, 0.112 * S, 0.014 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.78 });
            const pTrim = makeMesh(`pauldron_icing_${side}`, pTrimGeo, matIcing);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pTrim.position.set(sgn * (pW * 0.34), 0.032 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const candyGemGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
                candyGemGeo.scale(1.0, 0.58, 1.0);
                const candyGem = makeMesh(`pauldron_candy_${side}`, candyGemGeo, matGumdrop);
                candyGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
                candyGem.rotation.z = -sgn * 0.38;
                pPivot.add(candyGem);
                candyGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCookie, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(`leg_icing_cuff_${side}`, makeConformedLimbCuff(leg, {
            yStartFrac: 0.14, yEndFrac: 0.42, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), matIcing));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matIcing, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_gingerbread_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
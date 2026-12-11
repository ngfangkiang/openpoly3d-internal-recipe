// Asset: neon_club_dj | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Neon Club DJ (4.2x head ratio, open bomber, over-ear cue headphones/cyber visor, back synth-pack)
// Rig: biped_humanoid (lite_11 / standard_15 ready), 6-channel facial morphs, hand/head/back/belt sockets.

export const meta = {
    id: 'neon_club_dj',
    name: 'Neon Club DJ',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dj', 'music', 'cyber', 'streetwear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_pulse', options: ['cyber_pulse', 'sunset_vinyl', 'mint_arcade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'headphones_shades', options: ['headphones_shades', 'headphones_only', 'visor_helm'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Club Headliner',
            values: { colorway: 'cyber_pulse', accentColor: '', buildWidth: 1.0, headgearStyle: 'headphones_shades', pauldronsTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bedroom Mixer',
            values: { colorway: 'mint_arcade', accentColor: '', buildWidth: 0.88, headgearStyle: 'headphones_only', pauldronsTier: 1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Festival Titan',
            values: { colorway: 'sunset_vinyl', accentColor: '', buildWidth: 1.18, headgearStyle: 'headphones_shades', pauldronsTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Afterhours Neon',
            values: { colorway: 'cyber_pulse', accentColor: '#FF3B6B', buildWidth: 1.0, headgearStyle: 'visor_helm', pauldronsTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cyber Deck Rider',
            values: { colorway: 'mint_arcade', accentColor: '#00E5FF', buildWidth: 0.94, headgearStyle: 'visor_helm', pauldronsTier: 3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['neon_dj_booth', 'stage_speaker_tower', 'studio_cue_headphones', 'cyber_street_dancer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_pulse', 'sunset_vinyl', 'mint_arcade'], 'cyber_pulse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['headphones_shades', 'headphones_only', 'visor_helm'], 'headphones_shades');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        cyber_pulse: {
            jacket: '#2B3245', tee: '#DCE4F0', joggers: '#2E3440',
            trim: '#3D4659', metal: '#B8C4D0', vinyl: '#222630',
            skin: '#F4C6A8', hair: '#262A34', blush: '#FF8A80',
            neon: '#00E5FF', neonAlt: '#FF3B6B'
        },
        sunset_vinyl: {
            jacket: '#7A2E4D', tee: '#F5E9D6', joggers: '#36292B',
            trim: '#4D2B38', metal: '#D4A24C', vinyl: '#241F22',
            skin: '#F2C1A0', hair: '#3B2820', blush: '#FF8A80',
            neon: '#FF9E2C', neonAlt: '#FF3B6B'
        },
        mint_arcade: {
            jacket: '#286B6B', tee: '#E6EEF2', joggers: '#2A3038',
            trim: '#1F4B4F', metal: '#C2CEDB', vinyl: '#1F252B',
            skin: '#EFC0A0', hair: '#232732', blush: '#FF8A80',
            neon: '#39FF88', neonAlt: '#00E5FF'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.cyber_pulse;
    const neonHex = resolveHex(accentColor, pal.neon);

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
        soleH: 0.046 * S,
        packW: 0.24 * S,
        packH: 0.26 * S,
        packD: 0.088 * S
    });

    const matSkin = makeMat('mat_dj_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_dj_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matHair = makeMat('mat_dj_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matJacket = makeMat('mat_dj_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matTee = makeMat('mat_dj_tee', 'cloth_accent', { color: pal.tee, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matJoggers = makeMat('mat_dj_joggers', 'cloth_accent', { color: pal.joggers, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_dj_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'rubber' });
    const matVinyl = makeMat('mat_dj_vinyl', 'secondary_trim', { color: pal.vinyl, roughness: 0.34, metalness: 0.12, microKind: 'rubber' });
    const matMetal = makeMat('mat_dj_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
        color: neonHex, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matNeon = makeMat('mat_dj_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.10,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalEq = makeCanvasDecal('mat_dj_decal_eq', (ctx, w, h) => {
        ctx.fillStyle = '#181C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        const bars = [0.42, 0.78, 0.58, 0.92, 0.66, 0.84, 0.48, 0.72];
        const barW = (w - 96) / bars.length;
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * (h * 0.52);
            const bx = 48 + i * barW + 4;
            const by = h * 0.74 - bh;
            ctx.fillStyle = i % 2 === 0 ? neonHex : pal.neonAlt;
            ctx.fillRect(bx, by, barW - 8, bh);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DJ // 128 BPM', w * 0.5, h * 0.90, w - 64);
    }, {
        size: 512, roughness: 0.24, metalness: 0.08, transparent: false,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.18,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matDecalVinyl = makeCanvasDecal('mat_dj_decal_vinyl', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx.fillStyle = '#1B1E26';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#333B4C';
        ctx.lineWidth = 3;
        for (let r = rOuter * 0.48; r < rOuter * 0.94; r += 12) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = neonHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181C26';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.28, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_pulse;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_dj_jacket) matByName.mat_dj_jacket.color.set(p.jacket);
        if (matByName.mat_dj_tee) matByName.mat_dj_tee.color.set(p.tee);
        if (matByName.mat_dj_joggers) matByName.mat_dj_joggers.color.set(p.joggers);
        if (matByName.mat_dj_trim) matByName.mat_dj_trim.color.set(p.trim);
        if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
        if (matByName.mat_dj_glass) matByName.mat_dj_glass.color.set(nHex);
        if (matByName.mat_dj_neon) {
            matByName.mat_dj_neon.color.set(nHex);
            setDayEmissive(matByName.mat_dj_neon, nHex, 0.35);
            setNightEmissive(matByName.mat_dj_neon, nHex, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matJoggers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('dj_torso_tee', torsoSpec.makeTorsoGeo(), matTee));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 48, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dj_bomber_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.095 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('dj_waist_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.062 * S, 0, 0.002 * S);
    const buckleMesh = makeMesh('dj_belt_buckle', makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    const buckleLed = makeMesh('dj_buckle_led', makeRoundedBox(0.038 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.4), matNeon, false);
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleLed);

    // Sculpted bomber collar around neck column
    const rCollarIn = 0.064 * S;
    const rCollarOut = 0.088 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollarOut, 0], [rCollarOut * 1.04, 0.024 * S],
        [rCollarOut * 0.96, 0.056 * S], [rCollarIn, 0.056 * S], [0, 0.048 * S]
    ], 16);
    const collarMesh = makeMesh('dj_bomber_collar', collarGeo, matTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Hero Asymmetry 1: Diagonal crossbody DJ sling strap + clip + left-hip mini sampler pouch
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.36, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.032 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('dj_crossbody_strap', strapGeo, matTrim)));
    strapGeo.dispose();

    const clipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.24, 0.016 * S);
    const clipMesh = makeMesh('dj_strap_clip', makeRoundedBox(0.042 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal, false);
    clipMesh.position.set(clipPos[0], clipPos[1], clipPos[2]);
    clipMesh.rotation.set(0, 0.24, -0.58);
    trunk.torsoPivot.add(clipMesh);

    const samplerMesh = markNamedPart(makeMesh('dj_hip_sampler', makeRoundedBox(0.048 * S, 0.095 * S, 0.078 * S, 0.012 * S, 2, 2.4), matVinyl));
    samplerMesh.position.set(pelvisW * 0.5 + 0.014 * S, 0.035 * S, 0.02 * S);
    trunk.hipsPivot.add(samplerMesh);
    const samplerPad = makeMesh('dj_sampler_led', makeRoundedBox(0.010 * S, 0.044 * S, 0.044 * S, 0.003 * S, 2, 2.4), matNeon, false);
    samplerPad.position.set(pelvisW * 0.5 + 0.037 * S, 0.038 * S, 0.02 * S);
    trunk.hipsPivot.add(samplerPad);

    // Dedicated Back-View Focal Anchor: Portable DJ Synth-Pack with recessed EQ bay & mini vinyl disc
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.packW, L.packH, L.packD, 0.022 * S, 0.014 * S, 0.014 * S, { upAxis: '-z' }), 0.12);
    const packMesh = markNamedPart(makeMesh('dj_back_synth_pack', packGeo, matVinyl));
    packMesh.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    mountSurfaceDecal('decal_pack_eq', packMesh, matDecalEq, [L.packW * 0.72, L.packH * 0.46], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.042 * S], insideRecess: true, recessDepth: 0.014 * S, parent: trunk.upperTorsoHost
    });

    const rBackDisc = 0.056 * S;
    const discGeo = makeLatheProfile([[0, 0], [rBackDisc, 0], [rBackDisc, 0.012 * S], [rBackDisc * 0.92, 0.016 * S], [0, 0.016 * S]], 20);
    const discMesh = makeMesh('dj_back_vinyl_disc', discGeo, matMetal);
    discMesh.rotation.x = -Math.PI * 0.5;
    discMesh.position.set(0, packY + L.packH * 0.22, packZ - L.packD * 0.48);
    trunk.upperTorsoHost.add(discMesh);
    discGeo.dispose();
    mountSurfaceDecal('decal_back_vinyl', discMesh, matDecalVinyl, [rBackDisc * 1.72, rBackDisc * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const antGeo = new THREE.CylinderGeometry(0.005 * S, 0.009 * S, 0.075 * S, 8);
        const ant = makeMesh(`dj_pack_antenna_${sgn > 0 ? 'l' : 'r'}`, antGeo, matMetal, false);
        ant.position.set(sgn * L.packW * 0.34, packY + L.packH * 0.5 + 0.026 * S, packZ);
        trunk.upperTorsoHost.add(ant);
        antGeo.dispose();
        const tip = makeMesh(`dj_pack_tip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.5), matNeon, false);
        tip.position.set(sgn * L.packW * 0.34, packY + L.packH * 0.5 + 0.064 * S, packZ);
        trunk.upperTorsoHost.add(tip);
    }

    // Neck & Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('dj_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: neonHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.5), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    // Headgear variants
    if (headgearStyle === 'visor_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'open_face', expand: 1.12, crownExpand: 1.16, sideExpand: 1.14,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -22
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('dj_cyber_helmet', helmGeo, matVinyl));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('dj_cyber_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const rPod = 0.058 * S;
        const podGeo = makeLatheProfile([[0, 0], [rPod, 0], [rPod * 1.04, 0.026 * S], [rPod * 0.86, 0.044 * S], [0, 0.044 * S]], 16);
        for (const sgn of [-1, 1]) {
            const podPos = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.032 * S);
            const pod = makeMesh(`dj_helm_earpod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matMetal);
            pod.position.set(podPos[0], headCenterY + podPos[1], podPos[2]);
            pod.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(pod);
            const ring = makeMesh(`dj_helm_led_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rPod * 0.72, 0.006 * S, 8, 20), matNeon, false);
            ring.position.set(podPos[0] + sgn * 0.042 * S, headCenterY + podPos[1], podPos[2]);
            ring.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ring);
        }
        podGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        // Over-ear DJ Cue Headphones
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const ang = -Math.PI * 0.5 + t * Math.PI;
            const az = ang >= 0 ? 90 : -90;
            const el = 90 - Math.abs(ang) * (180 / Math.PI);
            const pt = evalVinylHeadPoint(L.headH, az, Math.max(-2, el), 0.044 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.020 * S, 18, 10, { profile: 'strap', aspect: 1.85, normalHint: [0, 0, 1] });
        trunk.headPivot.add(markNamedPart(makeMesh('dj_headphone_band', bandGeo, matVinyl)));
        bandGeo.dispose();

        const rCup = 0.068 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.94, 0], [rCup * 1.02, 0.022 * S],
            [rCup * 0.96, 0.048 * S], [rCup * 0.78, 0.058 * S], [0, 0.058 * S]
        ], 18);
        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 90, -4, 0.016 * S);
            const cup = markNamedPart(makeMesh(`dj_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matVinyl));
            cup.position.set(earPos[0], headCenterY + earPos[1], earPos[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);

            const capRing = makeMesh(`dj_earcup_led_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rCup * 0.68, 0.007 * S, 8, 20), matNeon, false);
            capRing.position.set(earPos[0] + sgn * 0.056 * S, headCenterY + earPos[1], earPos[2]);
            capRing.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(capRing);

            mountSurfaceDecal(`decal_earcup_${sgn > 0 ? 'l' : 'r'}`, cup, matDecalVinyl, [rCup * 1.24, rCup * 1.24], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.headPivot
            });
        }
        cupGeo.dispose();

        // Hero Asymmetry 2: Left-side boom cue microphone
        const micStart = evalVinylHeadPoint(L.headH, 90, -12, 0.046 * S);
        const micMid = evalVinylHeadPoint(L.headH, 58, -22, 0.048 * S);
        const micEnd = evalVinylHeadPoint(L.headH, 24, -26, 0.036 * S);
        const micGeo = makeTaperedTube([
            [micStart[0], headCenterY + micStart[1], micStart[2]],
            [micMid[0], headCenterY + micMid[1], micMid[2]],
            [micEnd[0], headCenterY + micEnd[1], micEnd[2]]
        ], [0.008 * S, 0.006 * S, 0.006 * S], 10, 8);
        trunk.headPivot.add(makeMesh('dj_boom_mic_arm', micGeo, matMetal, false));
        micGeo.dispose();
        const micTip = makeMesh('dj_boom_mic_tip', makeRoundedBox(0.024 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.5), matTrim, false);
        micTip.position.set(micEnd[0], headCenterY + micEnd[1], micEnd[2]);
        trunk.headPivot.add(micTip);

        if (headgearStyle === 'headphones_shades') {
            const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.028 * S);
            const shadesBar = makeMesh('dj_shades_brow', makeRoundedBox(0.24 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4), matNeon, false);
            shadesBar.position.set(0, headCenterY + bridgePt[1] + 0.024 * S, bridgePt[2] + 0.006 * S);
            trunk.headPivot.add(shadesBar);

            const shadesLens = markNamedPart(makeMesh('dj_shades_lens', makeRoundedBox(0.23 * S, 0.062 * S, 0.016 * S, 0.008 * S, 2, 2.4), matGlass, false));
            shadesLens.position.set(0, headCenterY + bridgePt[1] - 0.004 * S, bridgePt[2] + 0.002 * S);
            trunk.headPivot.add(shadesLens);

            for (const sgn of [-1, 1]) {
                const tFront = [sgn * 0.112 * S, headCenterY + bridgePt[1] + 0.014 * S, bridgePt[2]];
                const tRear = evalVinylHeadPoint(L.headH, sgn * 84, 2, 0.022 * S);
                const templeGeo = makeTaperedTube([tFront, [tRear[0], headCenterY + tRear[1], tRear[2]]], 0.007 * S, 6, 6);
                trunk.headPivot.add(makeMesh(`dj_shades_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matVinyl, false));
                templeGeo.dispose();
            }
        }
    }

    // Arms, Bomber Cuffs, Mitten Hands & Optional Tech Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`dj_sleeve_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        if (side === 'l') {
            const watchMesh = makeMesh('dj_wrist_midi', makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4), matNeon, false);
            watchMesh.position.set(0.044 * S, -L.lowerArmLen * 0.72, 0);
            arm.lowerAttachFrame.add(watchMesh);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`dj_pauldron_${side}`, pGeo, matVinyl);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pStrip = makeMesh(`dj_pauldron_led_${side}`, makeRoundedBox(pW * 0.66, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), matNeon, false);
            pStrip.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
            pStrip.rotation.z = -sgn * 0.42;
            pPivot.add(pStrip);

            if (pauldronsTier >= 3) {
                const fin = makeMesh(`dj_pauldron_fin_${side}`, makeRoundedBox(0.018 * S, 0.054 * S, 0.064 * S, 0.005 * S, 2, 2.4), matMetal);
                fin.position.set(sgn * (pW * 0.52), 0.048 * S, 0);
                fin.rotation.z = -sgn * 0.32;
                pPivot.add(fin);
            }
        }
    }

    // Legs & Chunky High-Top Sneakers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matJoggers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const joggerCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.62, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`dj_jogger_cuff_${side}`, joggerCuffGeo, matTrim));
        joggerCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matJacket, sole: matTee, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + L.packD * 0.96)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.042 * S, 0.035 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_dj_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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